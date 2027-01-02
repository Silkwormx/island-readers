import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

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

test('teacher sets one class unit for Home and Sound Board without removing progress', async (t) => {
  if (!fs.existsSync('/usr/bin/google-chrome') && !fs.existsSync('/usr/local/bin/google-chrome')) {
    t.skip('Chrome is not installed');
    return;
  }
  const site = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = url === '/' ? '/index.html' : url;
    const file = new URL('.' + rel, root);
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end('missing'); return; }
      const ext = rel.split('.').pop();
      const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', mp3: 'audio/mpeg', woff2: 'font/woff2', jpg: 'image/jpeg' };
      res.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  const sitePort = await listen(site);
  const dbgPort = 9333 + Math.floor(Math.random() * 200);
  const userDir = fs.mkdtempSync('/tmp/ir-place-');
  const chromeBin = fs.existsSync('/usr/local/bin/google-chrome') ? '/usr/local/bin/google-chrome' : '/usr/bin/google-chrome';
  const chrome = spawn(chromeBin, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=' + dbgPort, '--user-data-dir=' + userDir, 'about:blank'
  ], { stdio: 'ignore' });
  t.after(async () => {
    chrome.kill('SIGKILL');
    site.close();
    await delay(200);
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch (e) { /* chrome may still be writing */ }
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
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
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
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.text + ' ' + ((out.exceptionDetails.exception && out.exceptionDetails.exception.description) || ''));
    return out.result.value;
  };
  let homeVisit = 0;
  const openHome = async () => {
    homeVisit += 1;
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?place=' + homeVisit + '#/home' });
    await waitFor(() => evaluate('!!(window.IR && IR.trailPlace && document.querySelector(".herechip, #foundations"))'));
    await delay(200);
  };

  const marker = () => evaluate(`(() => {
    const card = [...document.querySelectorAll('.tcard')].find((c) => [...c.querySelectorAll('.herechip')].some((e) => !e.classList.contains('soonchip')));
    return card ? card.getAttribute('data-id') : null;
  })()`);
  const go = async (hash, selector) => {
    await evaluate(`location.hash = ${JSON.stringify(hash)}`);
    await waitFor(() => evaluate(`location.hash === ${JSON.stringify(hash)} && !!document.querySelector(${JSON.stringify(selector)})`));
    await delay(150);
  };
  const openSettings = async () => {
    await evaluate(`(() => { const p = document.querySelector('.homedrop-settings-panel'); if (!p || p.hidden) document.querySelector('.homedrop-settings').click(); })()`);
  };
  const choose = async (selector, value) => {
    if (selector === '.tm-class-select') await openSettings();
    await evaluate(`(() => { const s = document.querySelector(${JSON.stringify(selector)}); s.value = ${JSON.stringify(value)}; s.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await delay(150);
  };
  const protectedData = () => evaluate(`(() => {
    const out = {};
    for (const k of ['ir_gt_u161_prog', 'ir_gt_u212_prog', 'ir_u11_prog', 'ir_test_stickers']) out[k] = localStorage.getItem(k);
    const s = IR.S();
    out.progress = s.progress;
    out.placement = s.placement || null;
    out.sticker = s.sticker;
    return out;
  })()`);

  await openHome();
  const exceptions = [];
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails.text);
  });

  await evaluate(`(() => {
    localStorage.clear(); sessionStorage.clear();
    localStorage.setItem('ir_gt_u161_prog', JSON.stringify(['meet']));
    localStorage.setItem('ir_u11_prog', JSON.stringify(['meet']));
    localStorage.setItem('ir_test_stickers', JSON.stringify(['unit1']));
    IR.S().progress.activities = {};
    IR.S().placement = null;
    IR.S().sticker = true;
    IR.save();
    IR.teacherMode.set(false);
  })()`);
  await openHome();
  assert.equal(await marker(), 'u16');
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.tm-class-unit')).display"), 'none');

  await evaluate("localStorage.setItem('ir_home_last_unit', '16')");
  await go('#/u3', '#app');
  await openHome();
  assert.equal(await marker(), 'u16', 'opening a unit alone does not move the marker');

  const before = await protectedData();
  await evaluate('IR.teacherMode.set(true)');
  await openSettings();
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.tm-class-unit')).display"), 'flex');
  assert.equal(await evaluate("document.querySelector('.tm-class-select').value"), 'auto');

  await choose('.tm-class-select', '3');
  assert.equal(await marker(), 'u3');
  assert.equal(await evaluate("document.querySelectorAll('#app > *').length"), 1);
  assert.equal(await evaluate("localStorage.getItem('ir_soundboard_upto')"), '3');
  assert.deepEqual(await protectedData(), before);

  await go('#/soundboard', '.sb-level');
  assert.equal(await evaluate("document.querySelector('.sb-level').value"), '3');
  await choose('.sb-level', '8');
  await openHome();
  assert.equal(await marker(), 'u8');

  await evaluate("localStorage.setItem('ir_gt_u212_prog', JSON.stringify(['meet']))");
  await openHome();
  assert.equal(await marker(), 'u8', 'later lesson progress does not override the teacher');
  await evaluate("localStorage.removeItem('ir_gt_u212_prog')");

  await evaluate('IR.teacherMode.set(false)');
  await openHome();
  assert.equal(await marker(), 'u8', 'students see the same class unit');
  await evaluate('IR.teacherMode.set(true)');

  await go('#/soundboard', '.sb-level');
  await choose('.sb-level', 'all');
  await openHome();
  assert.equal(await marker(), 'u8', 'All sounds keeps the chosen class unit');
  await go('#/soundboard', '.sb-level');
  assert.equal(await evaluate("document.querySelector('.sb-level').value"), 'all');

  await openHome();
  await choose('.tm-class-select', '0');
  assert.equal(await marker(), 'foundations');
  await go('#/soundboard', '.sb-level');
  assert.equal(await evaluate("document.querySelector('.sb-level').value"), '0');

  await openHome();
  await choose('.tm-class-select', 'auto');
  assert.equal(await marker(), 'u16');
  assert.equal(await evaluate("localStorage.getItem('ir_soundboard_upto')"), null);
  assert.deepEqual(await protectedData(), before);

  await evaluate("localStorage.setItem('ir_soundboard_upto', '5')");
  await openHome();
  assert.equal(await marker(), 'u5', 'a previously saved Sound Board unit is shared');
  await evaluate("localStorage.setItem('ir_soundboard_upto', '99')");
  assert.equal(await evaluate('IR.trailPlace().here'), 16, 'invalid saved value falls back to progress');

  assert.deepEqual(exceptions, []);
  ws.close();
});
