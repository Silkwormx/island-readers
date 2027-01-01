import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('final nt is taught in Unit 2 ending blends, and the board can split VC and blend words', () => {
  const lesson = read('data_u123.js');
  const u24 = lesson.slice(lesson.indexOf('"n": "2.4"'), lesson.indexOf('"n": "2.4"') + 900);
  assert.match(u24, /"unit": 2/);
  assert.match(u24, /Ending blends/);
  assert.match(u24, /"nt"/);
  const board = read('js/soundboard.js');
  assert.match(board, /T\('nt', 2, 'tent'\)/);
  assert.match(board, /T\('st', 2, 'stop'\)/);
  assert.match(board, /Skip beginning/);
  assert.match(board, /indexOf\(v\.g\)/);
  assert.doesNotMatch(board, /indexOf\(v\.g, 1\)/);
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

test('ant, at, stop, and cake are buildable on the Blending Board', async (t) => {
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
  const dbgPort = 9880 + Math.floor(Math.random() * 40);
  const userDir = fs.mkdtempSync('/tmp/ir-blend-');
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
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.text || 'evaluate failed');
    return out.result.value;
  };

  await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html#/home' });
  await waitFor(() => evaluate('!!(window.IR && IR.teacherMode && IR.soundBoard)'));
  await evaluate(`IR.teacherMode.set(true); localStorage.setItem('ir_soundboard_upto', '3');`);
  await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?b=1#/soundboard' });
  await waitFor(() => evaluate('!!document.querySelector(".sb-skip")'));

  const splits = await evaluate(`({
    ant: IR.soundBoard.splitWord('ant'),
    at: IR.soundBoard.splitWord('at'),
    stop: IR.soundBoard.splitWord('stop'),
    cake: IR.soundBoard.splitWord('cake')
  })`);
  assert.equal(splits.ant.b, '');
  assert.equal(splits.ant.v, 'a');
  assert.equal(splits.ant.e, 'nt');
  assert.equal(splits.at.e, 't');
  assert.equal(splits.stop.b, 'st');
  assert.equal(splits.cake.silent, true);
  assert.equal(splits.cake.e, 'k');

  const built = await evaluate(`(() => {
    const tap = (sel) => { const el = document.querySelector(sel); if (!el) throw new Error('missing ' + sel); el.click(); };
    const word = () => document.querySelector('.sb-stage').dataset.word;
    const clear = () => tap('[data-act="clear"]');
    tap('.sb-skip');
    tap('.sb-col-sand .sb-tile[data-g="a"]');
    tap('.sb-col-wood:last-of-type .sb-tile[data-g="nt"], .sb-col .sb-tile[data-col="e"][data-g="nt"]');
    const antBlend = word();
    const tileLab = document.querySelector('.sb-gbar[data-g="nt"]');
    clear();
    tap('.sb-skip');
    tap('.sb-tile[data-col="v"][data-g="a"]');
    tap('.sb-tile[data-col="e"][data-g="n"]');
    tap('.sb-tile[data-col="e"][data-g="t"]');
    const antLetters = word();
    clear();
    tap('.sb-skip');
    tap('.sb-tile[data-col="v"][data-g="a"]');
    tap('.sb-tile[data-col="e"][data-g="t"]');
    const at = word();
    clear();
    tap('.sb-tile[data-col="b"][data-g="st"]');
    tap('.sb-tile[data-col="v"][data-g="o"]');
    tap('.sb-tile[data-col="e"][data-g="p"]');
    const stop = word();
    const say = document.querySelector('.sb-sayword');
    return {
      antBlend, antLetters, at, stop,
      say: say && say.textContent,
      sayLab: say && say.getAttribute('aria-label'),
      tileLab: tileLab && tileLab.getAttribute('aria-label'),
      skipOn: document.querySelector('.sb-skip').getAttribute('aria-pressed'),
      hasNt: !!document.querySelector('.sb-tile[data-col="e"][data-g="nt"]')
    };
  })()`);
  assert.equal(built.hasNt, true);
  assert.equal(built.antBlend, 'ant');
  assert.equal(built.antLetters, 'ant');
  assert.equal(built.at, 'at');
  assert.equal(built.stop, 'stop');
  assert.equal(built.say, 'stop');
  assert.equal(built.sayLab, 'Read stop');
  assert.equal(built.tileLab, 'Hear nt');

  await evaluate(`(() => {
    const sel = document.querySelector('.sb-level');
    sel.value = '5';
    sel.dispatchEvent(new Event('change'));
  })()`);
  const cake = await evaluate(`(() => {
    const tap = (sel) => { const el = document.querySelector(sel); if (!el) throw new Error('missing ' + sel); el.click(); };
    tap('[data-act="clear"]');
    tap('.sb-tile[data-col="b"][data-g="c"]');
    tap('.sb-tile[data-col="v"][data-g="a"]');
    tap('.sb-tile[data-col="e"][data-g="k"]');
    const tog = document.querySelector('.sb-toggle');
    if (tog && tog.hidden) throw new Error('silent e hidden');
    if (tog && tog.getAttribute('aria-pressed') !== 'true') tog.click();
    tap('.sb-etile');
    return { word: document.querySelector('.sb-stage').dataset.word, silent: !!document.querySelector('.sb-gbar.is-silent') };
  })()`);
  assert.equal(cake.word, 'cake');
  assert.equal(cake.silent, true);
  ws.close();
});
