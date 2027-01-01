import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('Home header opens the Sound Wall, and Word Games no longer injects a card', () => {
  const board = read('js/soundboard.js');
  const screens = read('js/screens.js');
  const home = screens.slice(screens.indexOf('function homeScreen()'), screens.indexOf('function gemScreen()'));
  assert.doesNotMatch(board, /addMenuCard|addPickerCard|MutationObserver/);
  assert.match(home, /href: '#\/soundboard'/);
  assert.match(home, /Sound/);
  assert.doesNotMatch(home, /sb-entry-card/);
  assert.doesNotMatch(home, /soundTab/);
  assert.doesNotMatch(read('js/gemtrail.js'), /goTile\('sound'/);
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

test('Home header button opens #/soundboard in both modes, and the unit grid still opens a unit', async (t) => {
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
  const dbgPort = 9666 + Math.floor(Math.random() * 80);
  const userDir = fs.mkdtempSync('/tmp/ir-sound-');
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
  const openHome = async (tag) => {
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?' + tag + '#/home' });
    await waitFor(() => evaluate('!!document.querySelector(".homejump-btn")'));
  };

  await openHome('teacher');
  await evaluate('IR.teacherMode.set(true)');
  await openHome('teacher2');
  const teacher = await evaluate(`(() => {
    const btn = document.querySelector('.homejump-btn');
    const games = [...document.querySelectorAll('.hometab')].find((b) => /Word Games/.test(b.getAttribute('aria-label') || ''));
    if (games) games.click();
    return {
      label: btn && btn.getAttribute('aria-label'),
      href: btn && btn.getAttribute('href'),
      jump: /Jump to unit/.test(document.body.innerText),
      menuLink: !!document.querySelector('.sb-entry-card[href="#/soundboard"]'),
      units: document.querySelectorAll('.bellgrid .tcard[data-n]').length
    };
  })()`);
  assert.equal(teacher.label, 'Sound Board');
  assert.equal(teacher.href, '#/soundboard');
  assert.equal(teacher.jump, false);
  assert.equal(teacher.menuLink, false);
  assert.equal(teacher.units, 22);

  await evaluate('IR.teacherMode.set(false)');
  await openHome('student');
  const student = await evaluate(`(() => {
    const btn = document.querySelector('.homejump-btn');
    return { label: btn && btn.getAttribute('aria-label'), href: btn && btn.getAttribute('href') };
  })()`);
  assert.equal(student.label, 'Sound Wall');
  assert.equal(student.href, '#/soundboard');

  await evaluate(`document.querySelector('.bellgrid .tcard[data-n="2"]').click()`);
  await waitFor(() => evaluate(`location.hash.indexOf('#/u2') === 0`));
  assert.match(await evaluate('location.hash'), /^#\/u2/);
  ws.close();
});
