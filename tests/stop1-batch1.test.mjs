import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

const LESSONS = [
  { key: 'u11', unit: 1, hash: '#/u1/u11/trail/0' },
  { key: 'u12', unit: 1, hash: '#/u1/u12/trail/0' },
  { key: 'u13', unit: 1, hash: '#/u1/u13/trail/0' },
  { key: 'u14', unit: 1, hash: '#/u1/u14/trail/0' },
  { key: 'u21', unit: 2, hash: '#/u2/u21/trail/0' },
  { key: 'u22', unit: 2, hash: '#/u2/u22/trail/0' },
  { key: 'u23', unit: 2, hash: '#/u2/u23/trail/0' },
  { key: 'u24', unit: 2, hash: '#/u2/u24/trail/0' },
  { key: 'u31', unit: 3, hash: '#/u3/u31/trail/0' },
  { key: 'u32', unit: 3, hash: '#/u3/u32/trail/0' },
  { key: 'u41', unit: 4, hash: '#/u4/u41/trail/0' },
  { key: 'u42', unit: 4, hash: '#/u4/u42/trail/0' }
];

const PICS = [
  { word: 'hanging', pic: 'img/act/hanging.webp', file: 'js/data_stop1_u6_10.js', hash: '#/u6/u63/trail/0' },
  { word: 'me', pic: 'img/stop1/me.webp', file: 'js/data_stop1_u6_10.js', hash: '#/u7/u73/trail/0', tile: 'e' },
  { word: 'find', pic: 'img/stop1/find.webp', file: 'js/data_stop1_u6_10.js', hash: '#/u8/u83/trail/0', tile: 'ind' },
  { word: 'day', pic: 'img/stop1/day.webp', file: 'js/data_stop1_u11_16.js', hash: '#/u11/u111/trail/0', tile: 'ay' },
  { word: 'out', pic: 'img/stop1/out.webp', file: 'js/data_stop1_u11_16.js', hash: '#/u15/u152/trail/0' },
  { word: 'put', pic: 'img/stop1/put.webp', file: 'js/data_stop1_u11_16.js', hash: '#/u13/u131/trail/0', tile: 'u' },
  { word: 'gym', pic: 'img/stop1/gym.webp', file: 'js/data_stop1_u17_22.js', hash: '#/u17/u172/trail/0', tile: 'gy' },
  { word: 'crying', pic: 'img/stop1/crying.webp', file: 'js/data_stop1_u17_22.js', hash: '#/u20/u203/trail/0', tile: 'ing' }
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

test('cache bumped and reusable Stop 1 sync engine is wired', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20270102wordpics2'/);
  const src = read('js/stop1_direct.js');
  const css = read('stop1_direct.css');
  assert.match(src, /C\.b1Anim === 'sync'/);
  assert.match(src, /b1Examples/);
  assert.match(src, /b1Cues/);
  assert.match(src, /function resetSync\(/);
  assert.match(src, /runAfterNarration/);
  assert.match(src, /onTime: \(t\) => \{ if \(gen === syncGen\) applyClipCues/);
  assert.match(css, /\.s1-sync\[data-stage="example"\]/);
  assert.match(css, /\.s1-sync-beatcol/);
  assert.match(css, /\.s1-sync-compare/);
  const u11 = read('js/stop1_direct.js');
  const rest = read('js/data_stop1_u1_5.js');
  for (const L of LESSONS) {
    const blob = L.key === 'u11' ? u11 : rest;
    const start = blob.indexOf(L.key + ': {');
    assert.ok(start >= 0, L.key + ' config');
    const slice = blob.slice(start, start + 3500);
    assert.match(slice, /b1Anim: 'sync'/, L.key + ' uses sync animation');
    assert.match(slice, /b1Cues:/, L.key + ' has narration cues');
    assert.match(slice, /b1Examples:/, L.key + ' has sequenced examples');
  }
});

test('the 8 Stop 1 pictures exist and match their lesson words', () => {
  for (const item of PICS) {
    assert.ok(exists(item.pic), item.pic);
    const src = read(item.file);
    assert.match(src, new RegExp("word: '" + item.word + "'[\\s\\S]{0,180}pic: '" + item.pic.replace(/\./g, '\\.') + "'"));
    assert.doesNotMatch(src, new RegExp("word: '" + item.word + "'[\\s\\S]{0,80}pic: ''"));
  }
  assert.doesNotMatch(read('js/data_stop1_u6_10.js'), /word: 'hanging', pic: 'img\/u6pics\/rope\.webp'/);
  assert.doesNotMatch(read('js/data_stop1_u6_10.js'), /word: 'me', pic: 'img\/u7pics\/menu\.webp'/);
  assert.doesNotMatch(read('js/data_stop1_u6_10.js'), /word: 'find', pic: 'img\/u8pics\/gold\.webp'/);
  assert.doesNotMatch(read('js/data_stop1_u11_16.js'), /word: 'day', pic: 'img\/u11pics\/hay\.webp'/);
  assert.doesNotMatch(read('js/data_stop1_u11_16.js'), /word: 'out', pic: 'img\/u15pics\/cloud\.webp'/);
});

async function withBrowser(fn) {
  const port = 8796;
  const debug = 9336;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], root.pathname);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-stop1-b1', 'about:blank'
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
  await ctx.send('Page.navigate', { url: 'http://127.0.0.1:' + ctx.port + '/?b1=' + Date.now() + hash }, ctx.sessionId);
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

test('Units 1-4 Stop 1 sync stages, Repeat, pictures, overflow, and console stay clean', async () => {
  await withBrowser(async (ctx) => {
    await ctx.send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false }, ctx.sessionId);
    for (const L of LESSONS) {
      await openLesson(ctx, L.hash, 1366, 768, false);
      await ctx.ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);
      const seen = new Set();
      const words = new Set();
      const t0 = Date.now();
      let stage = '';
      while (Date.now() - t0 < 28000) {
        stage = await ctx.ev(`(document.querySelector('.s1-sync') || {}).dataset && document.querySelector('.s1-sync').dataset.stage`);
        if (stage) seen.add(stage);
        const word = await ctx.ev(`((document.querySelector('.s1-sync-word') || {}).innerText || '').replace(/\\s+/g, '')`);
        if (word) words.add(word);
        if (stage === 'done') break;
        await new Promise((r) => setTimeout(r, 90));
      }
      assert.ok(seen.has('intro') || seen.has('team') || seen.has('sound') || seen.has('example'), L.key + ' advanced synced stages: ' + [...seen].join(','));
      assert.ok(seen.has('example') || seen.has('sort') || seen.has('compare') || seen.has('done'), L.key + ' showed lesson examples: ' + [...seen].join(','));
      assert.ok(words.size >= 2, L.key + ' sequenced more than the first example: ' + [...words].join(','));
      const overflowDesk = await ctx.ev(overflowExpr());
      assert.deepEqual(overflowDesk, [], L.key + ' desktop overflow ' + overflowDesk.join(' | '));
      const chips = await ctx.ev(`document.querySelectorAll('.s1-sync-chip, .s1-sync-pill, .s1-sync-word').length`);
      assert.ok(chips >= 1, L.key + ' example tiles');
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
      while (Date.now() - phoneT0 < 28000) {
        phoneStage = await ctx.ev(`(document.querySelector('.s1-sync') || {}).dataset && document.querySelector('.s1-sync').dataset.stage`);
        if (phoneStage) phoneSeen.add(phoneStage);
        const overflowPhoneNow = await ctx.ev(overflowExpr());
        assert.deepEqual(overflowPhoneNow, [], L.key + ' phone overflow at ' + phoneStage + ': ' + overflowPhoneNow.join(' | '));
        if (phoneStage === 'done') break;
        await new Promise((r) => setTimeout(r, 120));
      }
      assert.ok(phoneSeen.has('example') || phoneSeen.has('sort') || phoneSeen.has('compare') || phoneSeen.has('done'), L.key + ' phone showed examples: ' + [...phoneSeen].join(','));
    }

    await ctx.send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false }, ctx.sessionId);
    for (const item of PICS) {
      const ok = await ctx.ev(`(async () => {
        const img = new Image();
        img.src = ${JSON.stringify('/' + item.pic)};
        await img.decode();
        return img.naturalWidth > 8 && img.naturalHeight > 8;
      })()`);
      assert.equal(ok, true, item.word + ' picture loads');
      await ctx.send('Page.navigate', { url: 'http://127.0.0.1:' + ctx.port + '/?pic=' + Date.now() + item.hash }, ctx.sessionId);
      const tPic = Date.now();
      while (Date.now() - tPic < 10000) {
        if (await ctx.ev(`!!document.querySelector('.s1-tile, .s1-liveword, .s1-stage')`)) break;
        await new Promise((r) => setTimeout(r, 80));
      }
      const isSync = await ctx.ev(`!!document.querySelector('.s1-sync')`);
      if (isSync) {
        await ctx.ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);
      } else if (item.tile) {
        const clicked = await ctx.ev(`(() => { const t = document.querySelector('.s1-tile[data-tile="${item.tile}"]'); if (!t) return false; t.click(); return true; })()`);
        assert.equal(clicked, true, item.word + ' tile');
      } else {
        await ctx.ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);
      }
      const tWord = Date.now();
      let shown = null;
      while (Date.now() - tWord < 28000) {
        shown = await ctx.ev(`(() => {
          const syncWord = ((document.querySelector('.s1-sync-word') || {}).innerText || '').replace(/\\s+/g, '');
          const liveWord = ((document.querySelector('.s1-lw-text') || {}).innerText || '').replace(/\\s+/g, '');
          const img = document.querySelector('.s1-sync-pic img') || document.querySelector('.s1-lw-pic img');
          return { word: syncWord || liveWord, src: img && img.getAttribute('src'), w: img && img.naturalWidth, h: img && img.naturalHeight };
        })()`);
        if (shown && shown.word === item.word && shown.src === item.pic && shown.w > 8) break;
        await new Promise((r) => setTimeout(r, 80));
      }
      assert.equal(shown && shown.word, item.word, item.word + ' lesson word');
      assert.equal(shown && shown.src, item.pic, item.word + ' lesson picture');
      assert.ok(shown && shown.w > 8 && shown.h > 8, item.word + ' picture rendered');
    }
  });
});
