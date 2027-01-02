import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

const LESSONS = [
  { key: 'u111', unit: 11, hash: '#/u11/u111/trail/0' },
  { key: 'u112', unit: 11, hash: '#/u11/u112/trail/0' },
  { key: 'u121', unit: 12, hash: '#/u12/u121/trail/0' },
  { key: 'u122', unit: 12, hash: '#/u12/u122/trail/0' },
  { key: 'u123', unit: 12, hash: '#/u12/u123/trail/0' },
  { key: 'u131', unit: 13, hash: '#/u13/u131/trail/0' },
  { key: 'u132', unit: 13, hash: '#/u13/u132/trail/0' },
  { key: 'u133', unit: 13, hash: '#/u13/u133/trail/0' },
  { key: 'u142', unit: 14, hash: '#/u14/u142/trail/0' },
  { key: 'u151', unit: 15, hash: '#/u15/u151/trail/0' },
  { key: 'u152', unit: 15, hash: '#/u15/u152/trail/0' },
  { key: 'u153', unit: 15, hash: '#/u15/u153/trail/0' },
  { key: 'u161', unit: 16, hash: '#/u16/u161/trail/0' },
  { key: 'u162', unit: 16, hash: '#/u16/u162/trail/0' },
  { key: 'u163', unit: 16, hash: '#/u16/u163/trail/0' }
];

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
  const start = blob.indexOf(key + ': {');
  assert.ok(start >= 0, key + ' config');
  const next = blob.indexOf('\n    u', start + 4);
  return blob.slice(start, next > start ? next : start + 8000);
}

test('cache bumped and Units 11-16 Stop 1 lessons use the sync engine except u141', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20270102wordpics2'/);
  const data = read('js/data_stop1_u11_16.js');
  assert.doesNotMatch(data, /\bu141:\s*\{/);
  const direct = read('js/stop1_direct.js');
  const u141Start = direct.indexOf('u141: {');
  const u141End = direct.indexOf('\n  };', u141Start);
  assert.ok(u141Start >= 0 && u141End > u141Start, 'u141 config');
  assert.doesNotMatch(direct.slice(u141Start, u141End), /b1Anim: 'sync'/);
  for (const L of LESSONS) {
    const slice = lessonSlice('js/data_stop1_u11_16.js', L.key);
    assert.match(slice, /b1Anim: 'sync'/, L.key + ' uses sync animation');
    assert.match(slice, /b1Cues:/, L.key + ' has narration cues');
    assert.match(slice, /b1Examples:/, L.key + ' has sequenced examples');
    const block = slice.slice(slice.indexOf('b1Examples:'), slice.indexOf('b1Cues:'));
    const pics = [...block.matchAll(/word: '([^']+)', pic: '([^']+)'/g)];
    assert.ok(pics.length >= 3, L.key + ' has multiple lesson-matched examples');
    for (const m of pics) {
      assert.ok(exists(m[2]), L.key + ' ' + m[1] + ' picture ' + m[2]);
      assert.ok(exists('audio/w_' + m[1] + '.mp3'), L.key + ' ' + m[1] + ' word audio');
    }
  }
  assert.match(data, /word: 'eight', pic: 'img\/stop1\/eight\.webp'/);
  assert.match(data, /word: 'vein', pic: 'img\/stop1\/vein\.webp'/);
  assert.match(data, /word: 'sleigh', pic: 'img\/stop1\/sleigh\.webp'/);
  assert.match(data, /word: 'weigh', pic: 'img\/stop1\/weigh\.webp'/);
  assert.match(data, /word: 'new', pic: 'img\/stop1\/new\.webp'/);
  assert.match(data, /word: 'thought', pic: 'img\/stop1\/thought\.webp'/);
  assert.match(data, /word: 'tough', pic: 'img\/stop1\/tough\.webp'/);
  assert.match(data, /word: 'veil', pic: 'img\/stop1\/veil\.webp'/);
  assert.match(data, /word: 'flew', pic: 'img\/stop1\/flew\.webp'/);
  assert.match(data, /word: 'dew', pic: 'img\/stop1\/dew\.webp'/);
  assert.match(data, /word: 'dough', pic: 'img\/stop1\/dough\.webp'/);
  assert.match(data, /word: 'cough', pic: 'img\/stop1\/cough\.webp'/);
  assert.doesNotMatch(data, /word: 'vein', pic: 'img\/u16pics\/vein\.webp'/);
  assert.doesNotMatch(data, /word: 'sleigh', pic: 'img\/u16pics\/sleigh\.webp'/);
  assert.doesNotMatch(data, /word: 'eight', pic: 'img\/u16pics\/eight\.webp'/);
  assert.doesNotMatch(data, /word: 'new', pic: 'img\/u16pics\/new\.webp'/);
  assert.doesNotMatch(data, /word: 'veil', pic: 'img\/u16pics\/veil\.webp'/);
  assert.doesNotMatch(data, /word: 'flew', pic: 'img\/u16pics\/flew\.webp'/);
  assert.doesNotMatch(data, /word: 'dew', pic: 'img\/u16pics\/dew\.webp'/);
  assert.doesNotMatch(data, /word: 'dough', pic: 'img\/u16pics\/dough\.webp'/);
  assert.doesNotMatch(data, /word: 'cough', pic: 'img\/u16pics\/cough\.webp'/);
});

async function withBrowser(fn) {
  const port = 8800;
  const debug = 9340;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], root.pathname);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-stop1-b3', 'about:blank'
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
  await ctx.send('Page.navigate', { url: 'http://127.0.0.1:' + ctx.port + '/?b3=' + Date.now() + hash }, ctx.sessionId);
  const t0 = Date.now();
  while (Date.now() - t0 < 10000) {
    if (await ctx.ev(`!!document.querySelector('.s1-sync')`)) break;
    await new Promise((r) => setTimeout(r, 80));
  }
  assert.equal(await ctx.ev(`!!document.querySelector('.s1-sync')`), true, 'sync board for ' + hash);
}

function overflowExpr() {
  return `(() => {
    const bad = [];
    const nodes = document.querySelectorAll('.s1-why, .s1-why-text, .s1-why-slot, .s1-tile, .s1-sync-team, .s1-sync-bin, .s1-sync-binwhere, .s1-sync-pill, .s1-sync-chip, .s1-sync-side, .s1-word, .s1-gwhere, .s1-choice');
    nodes.forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 2) bad.push((el.className || el.tagName) + ':' + (el.textContent || '').trim().slice(0, 40));
    });
    if (document.documentElement.scrollWidth > innerWidth + 2) bad.push('page-x');
    return bad;
  })()`;
}

test('Units 11-16 Stop 1 sync stages, Repeat, pictures, overflow, and console stay clean', async () => {
  await withBrowser(async (ctx) => {
    for (const L of LESSONS) {
      await openLesson(ctx, L.hash, 1366, 768, false);
      await ctx.ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);
      const seen = new Set();
      const words = new Set();
      const t0 = Date.now();
      let stage = '';
      while (Date.now() - t0 < 36000) {
        stage = await ctx.ev(`(document.querySelector('.s1-sync') || {}).dataset && document.querySelector('.s1-sync').dataset.stage`);
        if (stage) seen.add(stage);
        const word = await ctx.ev(`((document.querySelector('.s1-sync-word') || {}).innerText || '').replace(/\\s+/g, '')`);
        if (word) words.add(word);
        const pics = await ctx.ev(`([...document.querySelectorAll('.s1-sync-pic img, .s1-sync-chip img, .s1-sync-side img')].filter((img) => img.getAttribute('src') && img.complete).map((img) => ({ src: img.getAttribute('src'), ok: img.naturalWidth > 8 })))`);
        for (const pic of pics || []) assert.equal(pic.ok, true, L.key + ' image loaded ' + pic.src);
        if (stage === 'done') break;
        await new Promise((r) => setTimeout(r, 90));
      }
      assert.ok(seen.has('intro') || seen.has('team') || seen.has('sound') || seen.has('example'), L.key + ' advanced synced stages: ' + [...seen].join(','));
      assert.ok(seen.has('example') || seen.has('sort') || seen.has('compare') || seen.has('done'), L.key + ' showed lesson examples: ' + [...seen].join(','));
      assert.ok(words.size >= 2, L.key + ' sequenced more than the first example: ' + [...words].join(','));
      const overflowDesk = await ctx.ev(overflowExpr());
      assert.deepEqual(overflowDesk, [], L.key + ' desktop overflow ' + overflowDesk.join(' | '));
      await ctx.ev(`document.querySelector('.ir-repeat') && document.querySelector('.ir-repeat').click()`);
      const resetAt = Date.now();
      let resetStage = '';
      while (Date.now() - resetAt < 2500) {
        resetStage = await ctx.ev(`document.querySelector('.s1-sync') && document.querySelector('.s1-sync').dataset.stage`);
        if (resetStage === 'intro' || resetStage === 'team') break;
        await new Promise((r) => setTimeout(r, 50));
      }
      assert.ok(resetStage === 'intro' || resetStage === 'team', L.key + ' Repeat resets animation, got ' + resetStage);
      const errors = await ctx.ev(`window.__s1errs || []`);
      assert.deepEqual(errors, [], L.key + ' console errors');

      await openLesson(ctx, L.hash, 390, 844, true);
      await ctx.ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);
      const phoneSeen = new Set();
      const phoneT0 = Date.now();
      let phoneStage = '';
      while (Date.now() - phoneT0 < 36000) {
        phoneStage = await ctx.ev(`(document.querySelector('.s1-sync') || {}).dataset && document.querySelector('.s1-sync').dataset.stage`);
        if (phoneStage) phoneSeen.add(phoneStage);
        const overflowPhoneNow = await ctx.ev(overflowExpr());
        assert.deepEqual(overflowPhoneNow, [], L.key + ' phone overflow at ' + phoneStage + ': ' + overflowPhoneNow.join(' | '));
        if (phoneStage === 'done') break;
        await new Promise((r) => setTimeout(r, 120));
      }
      assert.ok(phoneSeen.has('example') || phoneSeen.has('sort') || phoneSeen.has('compare') || phoneSeen.has('done'), L.key + ' phone showed examples: ' + [...phoneSeen].join(','));
    }
  });
});
