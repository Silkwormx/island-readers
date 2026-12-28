import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('..', import.meta.url);
const read = (rel) => fs.readFileSync(new URL(rel, root), 'utf8');

function loadData() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data.js'), ctx);
  return ctx.window.IR_DATA;
}

function bootChest() {
  const D = loadData();
  const S = { heart: {}, settings: { autoplay: false } };
  const saved = { n: 0, json: '' };
  const IR = {
    D,
    S: () => S,
    save: () => { saved.n += 1; saved.json = JSON.stringify(S); },
    h: () => ({ append() {}, addEventListener() {}, classList: { add() {}, toggle() {} }, setAttribute() {}, querySelector() { return null; }, querySelectorAll() { return []; } }),
    $$: () => [],
    sleep: async () => {},
    shuffle: (a) => a.slice(),
    icon: () => ({}),
    Snd: { stop() {}, play: async () => true, seq: async () => true },
    A: { word: (w) => 'audio/w_' + w + '.mp3', sfx: { ding: '', tryagain: '', done: '', tap: '' } },
    sayWord: async () => {},
    speakerBtn: () => ({ classList: { add() {} }, addEventListener() {} }),
    newScreen: () => ({ ok: () => true }),
    isDone: () => false,
    ui: { backButton: () => ({}), homeButton: () => ({ classList: { add() {} } }) },
    chestSVG: () => '',
    celebration: () => ({}),
    ding: async () => {},
    tryAgain: async () => {}
  };
  const window = { IR };
  vm.runInNewContext(read('js/chest.js'), {
    window,
    document: { addEventListener() {}, body: {}, createElement() { return IR.h(); } },
    location: { hash: '#/chest1' },
    MutationObserver: class { observe() {} disconnect() {} }
  });
  return { IR: window.IR, S, saved, D };
}

function gamePools(chest) {
  return {
    flip: chest.rounds('flip', chest.ROUND.flip, chest.pool()),
    catch: chest.rounds('catch', chest.ROUND.catch, chest.pool()),
    find: chest.rounds('find', chest.ROUND.find, chest.pool()),
    pop: chest.rounds('pop', chest.ROUND.pop, chest.pool()),
    build: chest.rounds('build', chest.ROUND.build, chest.poolOf(2, 4)),
    missing: chest.rounds('missing', chest.ROUND.missing, chest.poolOf(2, 5)),
    spell: chest.rounds('spell', chest.ROUND.spell, chest.poolOf(3, 6)),
    sort: chest.sortWords().words,
    sentence: chest.fillPool(),
    trace: chest.rounds('trace', chest.ROUND.trace, chest.pool())
  };
}

function wordsFromSentence(items) {
  const out = [];
  for (const it of items) {
    out.push(it.ans);
    for (const c of it.choices || []) out.push(c);
  }
  return out;
}

test('chest word chips can be toggled, restored, and kept in local state', () => {
  const chestSrc = read('js/chest.js');
  const css = read('styles.css');
  const sw = read('sw.js');
  assert.match(chestSrc, /Tap a word to remove it from the games \(or tap again to add it back\)\./);
  assert.match(chestSrc, /Restore all/);
  assert.match(chestSrc, /words in games/);
  assert.match(chestSrc, /Hear ' \+ w/);
  assert.match(chestSrc, /MIN_ACTIVE = 4/);
  assert.match(css, /\.wchip\.is-off/);
  assert.match(css, /text-decoration:line-through/);
  assert.match(css, /\.restoreall/);
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);

  const { IR, S, saved } = bootChest();
  const chest = IR.chests[1];
  assert.equal(chest.activeWords().length, chest.WORDS.length);
  const word = chest.WORDS[0];
  const off = chest.toggleWord(word);
  assert.equal(off.ok, true);
  assert.equal(off.on, false);
  assert.equal(chest.activeWords().includes(word), false);
  assert.equal(chest.excludedWords().includes(word), true);
  assert.equal(!!S.chest1.off[word], true);
  assert.equal(saved.n > 0, true);
  assert.match(saved.json, new RegExp('"off":\\{"' + word + '"'));

  const on = chest.toggleWord(word);
  assert.equal(on.ok, true);
  assert.equal(on.on, true);
  assert.equal(chest.activeWords().includes(word), true);
  assert.equal(!!S.chest1.off[word], false);

  chest.toggleWord(chest.WORDS[1]);
  chest.toggleWord(chest.WORDS[2]);
  assert.equal(chest.excludedWords().length, 2);
  chest.restoreWords();
  assert.equal(chest.activeWords().length, chest.WORDS.length);
  assert.equal(chest.excludedWords().length, 0);
  assert.equal(Object.keys(S.chest1.off).length, 0);
});

test('minimum-word guard keeps at least four active words', () => {
  const { IR } = bootChest();
  const chest = IR.chests[1];
  const keep = chest.WORDS.slice(0, chest.MIN_ACTIVE);
  for (const w of chest.WORDS) {
    if (!keep.includes(w)) chest.toggleWord(w);
  }
  assert.equal(chest.activeWords().length, chest.MIN_ACTIVE);
  const blocked = chest.toggleWord(keep[0]);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.reason, 'min');
  assert.equal(chest.activeWords().length, chest.MIN_ACTIVE);
  assert.equal(chest.activeWords().includes(keep[0]), true);
});

test('all 10 chest games draw only from the active word pool', () => {
  const { IR } = bootChest();
  for (let n = 1; n <= 8; n++) {
    const chest = IR.chests[n];
    const removed = chest.WORDS.slice(0, 8);
    removed.forEach((w) => chest.toggleWord(w));
    const active = new Set(chest.activeWords().map((w) => w.toLowerCase()));
    const banned = new Set(removed.map((w) => w.toLowerCase()));
    const pools = gamePools(chest);
    for (const [game, list] of Object.entries(pools)) {
      const words = game === 'sentence' ? wordsFromSentence(list) : list;
      assert.equal(words.length > 0, true, 'chest ' + n + ' ' + game + ' has words');
      for (const w of words) {
        const key = String(w).toLowerCase();
        if (chest.WORDS.some((x) => x.toLowerCase() === key)) {
          assert.equal(banned.has(key), false, 'chest ' + n + ' ' + game + ' surfaced removed word ' + w);
          assert.equal(active.has(key), true, 'chest ' + n + ' ' + game + ' used inactive word ' + w);
        }
      }
    }
    const boards = chest.sortBoards();
    assert.equal(boards.length > 0, true);
    boards.forEach((b) => {
      [...b.A.words, ...b.B.words].forEach((w) => {
        assert.equal(banned.has(String(w).toLowerCase()), false, 'sort board ' + b.id + ' ' + w);
      });
    });
    chest.restoreWords();
  }
});

test('word sort and sentence fill-in stay playable when few words remain', () => {
  const { IR } = bootChest();
  const chest = IR.chests[1];
  const keep = ['an', 'as', 'ask', 'by'];
  chest.WORDS.forEach((w) => { if (!keep.includes(w)) chest.toggleWord(w); });
  assert.equal(chest.activeWords().slice().sort().join(','), keep.slice().sort().join(','));
  const sort = chest.sortWords();
  assert.equal(sort.words.length > 0, true);
  sort.words.forEach((w) => assert.equal(keep.includes(w), true, w));
  const fill = chest.fillPool();
  assert.equal(fill.length > 0, true);
  fill.forEach((it) => {
    assert.equal(it.choices.length > 0, true);
    it.choices.forEach((c) => {
      const hit = chest.WORDS.find((w) => w.toLowerCase() === String(c).toLowerCase());
      if (hit) assert.equal(keep.includes(hit), true, c);
    });
  });
  assert.equal(chest.poolOf(2, 4).length > 0, true);
  assert.equal(chest.rounds('flip', 6, chest.pool()).length, 4);
});

async function getJson(url) {
  const res = await fetch(url);
  return res.json();
}

async function waitFor(fn, ms = 8000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try { const v = await fn(); if (v) return v; } catch (e) { /* retry */ }
    await delay(100);
  }
  throw new Error('timeout');
}

function listen(server) {
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
}

test('browser: chest chips toggle, persist, guard the minimum, and keep games on active words', async (t) => {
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
      const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', mp3: 'audio/mpeg', woff2: 'font/woff2' };
      res.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  const sitePort = await listen(site);
  const dbgPort = 9222 + Math.floor(Math.random() * 200);
  const userDir = fs.mkdtempSync('/tmp/ir-chest-');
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

  const version = await waitFor(() => getJson('http://127.0.0.1:' + dbgPort + '/json/version'));
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
  let nextId = 0;
  const pending = new Map();
  const errors = [];
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      errors.push(msg.params.exceptionDetails.text || 'exception');
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      errors.push((msg.params.args || []).map((a) => a.value || a.description || '').join(' '));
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
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.text + ' ' + (out.exceptionDetails.exception && out.exceptionDetails.exception.description || ''));
    return out.result.value;
  };
  const goto = async (hash) => {
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html' + hash });
    await waitFor(() => evaluate('document.readyState === "complete" && !!window.IR && !!IR.chests'));
    await delay(250);
  };

  await goto('#/chest1');
  await evaluate('localStorage.clear(); location.reload()');
  await waitFor(() => evaluate('document.readyState === "complete" && !!window.IR && !!IR.chests'));
  await delay(300);
  await evaluate('location.hash = "#/chest1"');
  await waitFor(() => evaluate('!!document.querySelector(".wordsec .wchip")'));

  const helper = await evaluate('document.querySelector(".wordsec .ugrp-t small").textContent');
  assert.match(helper, /Tap a word to remove it from the games/);
  const speakers = await evaluate('document.querySelectorAll(".wchip .chipspk").length');
  assert.equal(speakers, 50);

  const removed = ['about', 'after', 'an'];
  for (const w of removed) {
    await evaluate('document.querySelector(\'.wchip[data-w="' + w + '"] .wcard\').click()');
  }
  const ui = await evaluate(`({
    count: document.querySelector('.wordfilter-count').textContent,
    restore: !!document.querySelector('.restoreall'),
    off: [...document.querySelectorAll('.wchip.is-off')].map((e) => e.dataset.w),
    strike: getComputedStyle(document.querySelector('.wchip.is-off .wtext')).textDecorationLine
  })`);
  assert.equal(ui.count, '47 of 50 words in games');
  assert.equal(ui.restore, true);
  assert.deepEqual(ui.off.sort(), removed.slice().sort());
  assert.match(ui.strike, /line-through/);

  await evaluate('document.querySelector(\'.wchip[data-w="about"] .chipspk\').click()');
  const stillOff = await evaluate('document.querySelector(\'.wchip[data-w="about"]\').dataset.on');
  assert.equal(stillOff, '0');

  await session('Page.reload');
  await waitFor(() => evaluate('document.readyState === "complete" && !!window.IR && !!document.querySelector(".wordsec .wchip")'));
  await delay(250);
  const persisted = await evaluate('[...document.querySelectorAll(".wchip.is-off")].map((e) => e.dataset.w).sort()');
  assert.deepEqual(persisted, removed.slice().sort());

  const games = ['flip', 'catch', 'find', 'pop', 'build', 'missing', 'spell', 'sort', 'sentence', 'trace'];
  for (const game of games) {
    if (game === 'spell') {
      await evaluate('location.hash = "#/chest1/spell"');
      await waitFor(() => evaluate('!!document.querySelector(".levelcard")'));
      await evaluate('document.querySelector(\'.levelcard[data-mode="sort"]\').click()');
    } else {
      await evaluate('location.hash = "#/chest1/' + game + '"');
    }
    await waitFor(() => evaluate('!!(window.IR && IR._chestRound && IR._chestRound.length)'));
    const seen = await evaluate(`(() => {
      const round = (IR._chestRound || []).map((x) => typeof x === 'string' ? x : x.ans);
      const vis = [...document.querySelectorAll('[data-w], .bigword, .bchip, .peekword')].map((e) => e.dataset.w || e.textContent.trim()).filter(Boolean);
      const choices = [...document.querySelectorAll('.sentchoices .wcard')].map((e) => e.dataset.w);
      return { round, vis, choices };
    })()`);
    const banned = new Set(removed);
    for (const w of seen.round.concat(seen.vis, seen.choices)) {
      assert.equal(banned.has(String(w).toLowerCase()) || banned.has(w), false, game + ' showed removed word ' + w);
    }
  }

  await evaluate('location.hash = "#/chest1"');
  await waitFor(() => evaluate('!!document.querySelector(".restoreall")'));
  await evaluate('document.querySelector(".restoreall").click()');
  const restored = await evaluate('document.querySelector(".wordfilter-count").textContent + "|" + document.querySelectorAll(".wchip.is-off").length + "|" + !!document.querySelector(".restoreall")');
  assert.equal(restored, '50 of 50 words in games|0|false');

  const left = await evaluate('IR.chests[1].WORDS.slice()');
  for (const w of left.slice(4)) {
    await evaluate('IR.chests[1].toggleWord(' + JSON.stringify(w) + ')');
  }
  await evaluate('location.hash = "#/home"');
  await delay(80);
  await evaluate('location.hash = "#/chest1"');
  await waitFor(() => evaluate('document.querySelectorAll(".wchip.is-on").length === 4'));
  await evaluate('document.querySelector(".wchip.is-on .wcard").click()');
  const note = await evaluate('document.querySelector(".wordfilter-note") && document.querySelector(".wordfilter-note").textContent');
  assert.match(note, /Keep at least 4 words/);
  const stillFour = await evaluate('IR.chests[1].activeWords().length');
  assert.equal(stillFour, 4);

  const realErrors = errors.filter((e) => e && !/net::ERR_|Failed to load resource|404|AbortError|NotAllowedError|play\(\)/i.test(e));
  assert.deepEqual(realErrors, []);
  ws.close();
});
