/* Every Tide Pool / Reef build word has a picture, or is on the explicit no-picture allowlist. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('gate has a picture, and the no-picture allowlist is explicit', () => {
  assert.match(read('js/gemtrail.js'), /gate: 'img\/u5pics\/gate\.webp'/);
  assert.ok(fs.existsSync(new URL('img/u5pics/gate.webp', root)));
  assert.match(read('js/tidepics.js'), /IR_TIDE_NOPIC/);
  assert.match(read('js/spellgames.js'), /sg-picspeaker/);
});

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

test('every spelling-game build word has a picture or is on the allowlist', async (t) => {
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
  const dbgPort = 9810 + Math.floor(Math.random() * 40);
  const userDir = fs.mkdtempSync('/tmp/ir-pics-');
  const chromeBin = fs.existsSync('/usr/local/bin/google-chrome') ? '/usr/local/bin/google-chrome' : '/usr/bin/google-chrome';
  const chrome = spawn(chromeBin, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=' + dbgPort, '--user-data-dir=' + userDir, 'about:blank'], { stdio: 'ignore' });
  t.after(async () => {
    chrome.kill('SIGKILL');
    site.close();
    await delay(120);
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
  await waitFor(() => evaluate('!!(window.IR && IR.gemTrail && IR.gemTrail.picSrc)'));
  const report = await evaluate(`(() => {
    const lessons = [];
    for (let u = 0; u <= 22; u++) (IR.gemTrail.lessonsIn(u) || []).forEach((L) => lessons.push(L));
    const nopic = new Set(window.IR_TIDE_NOPIC || []);
    const missing = [];
    const seen = {};
    lessons.forEach((L) => (L.build || []).forEach((b) => {
      const w = String(b && b.word || '').toLowerCase().replace(/[^a-z]/g, '');
      if (!w || seen[w]) return;
      seen[w] = 1;
      if (!IR.gemTrail.picSrc(w) && !nopic.has(w)) missing.push(w);
    }));
    return { gate: IR.gemTrail.picSrc('gate'), farm: IR.gemTrail.picSrc('farm'), missing };
  })()`);
  assert.equal(report.gate, 'img/u5pics/gate.webp');
  assert.equal(report.farm, 'img/tidepics/farm.webp');
  assert.deepEqual(report.missing, []);
  ws.close();
});
