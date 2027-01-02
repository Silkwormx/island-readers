import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

function start(cmd, args, cwd) {
  return spawn(cmd, args, { cwd, stdio: 'ignore' });
}

async function waitFor(url, tries = 50) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url); if (r.ok) return; } catch (e) {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('server did not start: ' + url);
}

function lessonSlice(file, key) {
  const blob = read(file);
  const startAt = blob.indexOf(key + ': {');
  assert.ok(startAt >= 0, key + ' config');
  const next = blob.indexOf('\n    u', startAt + 4);
  return blob.slice(startAt, next > startAt ? next : startAt + 5000);
}

test('cache bumped and compound/syllable Stop 1 lessons use join teaching', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20270102wordpics2'/);
  const src = read('js/stop1_direct.js');
  const css = read('stop1_direct.css');
  assert.match(src, /const joinMode = C\.b1Join/);
  assert.match(src, /function renderJoin\(/);
  assert.match(src, /if \(!joinMode\)/);
  assert.match(css, /\.s1-sync\.is-join/);
  assert.match(css, /\.s1-sync-joinpart/);
  const u71 = lessonSlice('js/data_stop1_u6_10.js', 'u71');
  const u72 = lessonSlice('js/data_stop1_u6_10.js', 'u72');
  assert.match(u71, /b1Join: 'compound'/);
  assert.match(u72, /b1Join: 'syllable'/);
  assert.match(u71, /beats: \['sun', 'set'\]/);
  assert.match(u71, /beats: \['lap', 'top'\]/);
  assert.doesNotMatch(read('js/data_stop1_u6_10.js'), /u73:[\s\S]{0,400}b1Join:/);
});

async function withBrowser(fn) {
  const port = 8799;
  const debug = 9339;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], root.pathname);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-stop1-compound', 'about:blank'
  ], root.pathname);
  try {
    await waitFor('http://127.0.0.1:' + port + '/');
    await waitFor('http://127.0.0.1:' + debug + '/json/version');
    const version = await (await fetch('http://127.0.0.1:' + debug + '/json/version')).json();
    const bws = new WebSocket(version.webSocketDebuggerUrl);
    let id = 0; const pending = new Map();
    const send = (method, params = {}, sessionId) => {
      const msg = { id: ++id, method, params };
      if (sessionId) msg.sessionId = sessionId;
      bws.send(JSON.stringify(msg));
      return new Promise((resolve, reject) => pending.set(msg.id, { resolve, reject }));
    };
    await new Promise((resolve, reject) => { bws.addEventListener('open', resolve); bws.addEventListener('error', reject); });
    bws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id); pending.delete(msg.id);
        if (msg.error) p.reject(new Error(JSON.stringify(msg.error))); else p.resolve(msg.result);
      }
    });
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Runtime.enable', {}, sessionId);
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__s1errs = []; window.addEventListener('error', (e) => window.__s1errs.push(String(e.message || e.error || 'error')));` }, sessionId);
    const ev = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
      return r.result.value;
    };
    await fn({ send, ev, sessionId, port });
    bws.close();
  } finally {
    server.kill('SIGTERM');
    chrome.kill('SIGTERM');
  }
}

async function openLesson(ctx, hash, w, h, mobile) {
  await ctx.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile }, ctx.sessionId);
  await ctx.send('Page.navigate', { url: 'http://127.0.0.1:' + ctx.port + '/?compound=' + Date.now() + hash }, ctx.sessionId);
  const t0 = Date.now();
  while (Date.now() - t0 < 10000) {
    if (await ctx.ev(`!!document.querySelector('.s1-sync-joinpart')`)) break;
    await new Promise((r) => setTimeout(r, 80));
  }
  assert.equal(await ctx.ev(`!!document.querySelector('.s1-sync.is-join')`), true, 'join board for ' + hash);
}

function boardState() {
  return `(() => {
    const tiles = [...document.querySelectorAll('.s1-tile')].map((t) => t.textContent.trim());
    const teams = [...document.querySelectorAll('.s1-sync-team')].map((t) => t.textContent.trim());
    const parts = [...document.querySelectorAll('.s1-sync-joinpart')].map((t) => t.textContent.trim());
    const whole = ((document.querySelector('.s1-sync-joinword') || {}).textContent || '').trim();
    const word = ((document.querySelector('.s1-sync-word') || {}).innerText || '').replace(/\\s+/g, ' ').trim();
    const stage = (document.querySelector('.s1-sync') || {}).dataset && document.querySelector('.s1-sync').dataset.stage;
    const tilesVisible = !!(document.querySelector('.s1-tiles') && getComputedStyle(document.querySelector('.s1-tiles')).display !== 'none' && document.querySelector('.s1-tile'));
    const overflow = [];
    document.querySelectorAll('.s1-why, .s1-why-text, .s1-sync-joinpart, .s1-sync-joinword, .s1-sync-chip, .s1-sync-bin, .s1-sync-pill').forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 2) overflow.push((el.className || el.tagName) + ':' + (el.textContent || '').trim().slice(0, 40));
    });
    if (document.documentElement.scrollWidth > innerWidth + 2) overflow.push('page-x');
    return { stage, tiles, teams, parts, whole, word, tilesVisible, overflow, errs: window.__s1errs || [] };
  })()`;
}

const CASES = [
  {
    key: 'u71',
    hash: '#/u7/u71/trail/0',
    orphans: ['set', 'top'],
    introParts: ['sun', 'set'],
    firstJoin: 'sun + set = sunset',
    laterWhole: 'laptop'
  },
  {
    key: 'u72',
    hash: '#/u7/u72/trail/0',
    orphans: ['kin', 'bit'],
    introParts: ['nap', 'kin'],
    firstJoin: 'nap · kin = napkin',
    laterWhole: 'rabbit'
  }
];

test('compound and syllable Stop 1 keep part words tied to the word they build', async () => {
  await withBrowser(async (ctx) => {
    for (const C of CASES) {
      for (const view of [{ w: 1366, h: 768, mobile: false, tag: 'desktop' }, { w: 390, h: 844, mobile: true, tag: 'phone' }]) {
        await openLesson(ctx, C.hash, view.w, view.h, view.mobile);
        const intro = await ctx.ev(boardState());
        assert.deepEqual(intro.tiles, [], C.key + ' ' + view.tag + ' has no leftover bottom tiles');
        assert.equal(intro.tilesVisible, false, C.key + ' ' + view.tag + ' hides sound-tile row');
        assert.deepEqual(intro.parts, C.introParts, C.key + ' ' + view.tag + ' intro shows the two small parts');
        for (const orphan of C.orphans) {
          assert.equal(intro.tiles.includes(orphan), false, C.key + ' leftover tile ' + orphan);
        }
        assert.deepEqual(intro.overflow, [], C.key + ' ' + view.tag + ' intro overflow ' + intro.overflow.join(' | '));

        await ctx.ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);
        const seenJoin = new Set();
        const seenWhole = new Set();
        const t0 = Date.now();
        let stage = '';
        while (Date.now() - t0 < 28000) {
          const st = await ctx.ev(boardState());
          stage = st.stage;
          if (st.word) seenJoin.add(st.word);
          if (st.whole) seenWhole.add(st.whole);
          assert.deepEqual(st.tiles, [], C.key + ' ' + view.tag + ' leftover tiles during ' + stage);
          assert.equal(st.tilesVisible, false, C.key + ' ' + view.tag + ' tiles stayed hidden during ' + stage);
          if (st.parts.length) {
            assert.ok(st.parts.length >= 2, C.key + ' ' + view.tag + ' parts stay paired: ' + st.parts.join('+'));
            if (st.whole) assert.equal(st.parts.join(''), st.whole, C.key + ' parts build ' + st.whole);
          }
          assert.deepEqual(st.overflow, [], C.key + ' ' + view.tag + ' overflow at ' + stage + ': ' + st.overflow.join(' | '));
          if (stage === 'done' || (C.key === 'u72' && stage === 'sort' && seenWhole.has(C.laterWhole) && Date.now() - t0 > 14000)) break;
          await new Promise((r) => setTimeout(r, 90));
        }
        assert.ok([...seenJoin].some((w) => w.indexOf(C.firstJoin) >= 0), C.key + ' ' + view.tag + ' showed ' + C.firstJoin + ' in ' + [...seenJoin].join(' | '));
        assert.ok(seenWhole.has(C.laterWhole), C.key + ' ' + view.tag + ' later showed ' + C.laterWhole + ': ' + [...seenWhole].join(','));
        const errors = await ctx.ev(`window.__s1errs || []`);
        assert.deepEqual(errors, [], C.key + ' ' + view.tag + ' console errors');
      }
    }
  });
});
