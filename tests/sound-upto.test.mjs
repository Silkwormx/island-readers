import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);

function listen(server) {
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
}
async function waitFor(fn, ms = 8000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try { const v = await fn(); if (v) return v; } catch (e) { /* retry */ }
    await delay(100);
  }
  throw new Error('timeout');
}

test('Teacher board Sounds up to Unit 3 hides Unit 4 and later sounds', async (t) => {
  if (!fs.existsSync('/usr/bin/google-chrome') && !fs.existsSync('/usr/local/bin/google-chrome')) {
    t.skip('Chrome is not installed');
    return;
  }
  const site = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = url === '/' ? '/index.html' : url;
    fs.readFile(new URL('.' + rel, root), (err, buf) => {
      if (err) { res.writeHead(404); res.end('missing'); return; }
      res.writeHead(200);
      res.end(buf);
    });
  });
  const sitePort = await listen(site);
  const dbgPort = 9777 + Math.floor(Math.random() * 60);
  const userDir = fs.mkdtempSync('/tmp/ir-upto-');
  const chromeBin = fs.existsSync('/usr/local/bin/google-chrome') ? '/usr/local/bin/google-chrome' : '/usr/bin/google-chrome';
  const chrome = spawn(chromeBin, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=' + dbgPort, '--user-data-dir=' + userDir, 'about:blank'], { stdio: 'ignore' });
  t.after(async () => {
    chrome.kill('SIGKILL');
    site.close();
    await delay(150);
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch (e) { /* */ }
  });
  const version = await waitFor(async () => {
    const r = await fetch('http://127.0.0.1:' + dbgPort + '/json/version');
    return r.ok ? r.json() : null;
  });
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
  let nextId = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const slot = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) slot.reject(new Error(msg.error.message));
      else slot.resolve(msg.result);
    }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const session = (method, params = {}) => send(method, params, sessionId);
  await session('Runtime.enable');
  await session('Page.enable');
  const evaluate = async (expression) => {
    const out = await session('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.text);
    return out.result.value;
  };

  await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html#/home' });
  await waitFor(() => evaluate('!!(window.IR && IR.teacherMode)'));
  await evaluate(`IR.teacherMode.set(true); localStorage.removeItem('ir_soundboard_upto');`);
  await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?u=1#/soundboard' });
  await waitFor(() => evaluate('!!document.querySelector(".sb-level")'));
  const initial = await evaluate(`(() => {
    const sel = document.querySelector('.sb-level');
    const label = document.querySelector('.sb-level-lab span');
    const tiles = [...document.querySelectorAll('.sb-tile')].map((t) => t.dataset.g);
    const opts = [...sel.options].map((o) => o.value + ':' + o.textContent);
    return {
      label: label && label.textContent,
      value: sel && sel.value,
      here: IR.trailPlace().here,
      head: (document.querySelector('.sb-upto') || {}).textContent,
      saved: localStorage.getItem('ir_soundboard_upto'),
      hasNg: tiles.includes('ng'),
      hasSh: tiles.includes('sh'),
      hasAll: opts.includes('all:All sounds')
    };
  })()`);
  assert.equal(initial.label, 'Sounds up to:');
  assert.equal(initial.here, 1);
  assert.equal(initial.value, '1');
  assert.equal(initial.head, 'Sounds up to Unit 1: Short Vowels');
  assert.equal(initial.saved, null);
  assert.equal(initial.hasNg, false);
  assert.equal(initial.hasAll, true);

  const filtered = await evaluate(`(() => {
    const sel = document.querySelector('.sb-level');
    sel.value = '3';
    sel.dispatchEvent(new Event('change'));
    const tiles = [...document.querySelectorAll('.sb-tile')].map((t) => t.dataset.g);
    const later = ['ng', 'nk', 'tch', 'dge', 'ar', 'or', 'ai', 'ee', 'oa', 'oo', 'aw', 'oi', 'ou'];
    return { saved: localStorage.getItem('ir_soundboard_upto'), hasSh: tiles.includes('sh'), later: later.filter((g) => tiles.includes(g)), silent: !!document.querySelector('.sb-etile') };
  })()`);
  assert.equal(filtered.saved, '3');
  assert.equal(filtered.hasSh, true);
  assert.deepEqual(filtered.later, []);
  assert.equal(filtered.silent, false);

  await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?u=2#/soundboard' });
  await waitFor(() => evaluate('!!document.querySelector(".sb-level")'));
  assert.equal(await evaluate('document.querySelector(".sb-level").value'), '3');
  ws.close();
});
