import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

const LESSONS = [
  { key: 'u171', unit: 17, hash: '#/u17/u171/trail/0' },
  { key: 'u172', unit: 17, hash: '#/u17/u172/trail/0' },
  { key: 'u181', unit: 18, hash: '#/u18/u181/trail/0' },
  { key: 'u182', unit: 18, hash: '#/u18/u182/trail/0' },
  { key: 'u191', unit: 19, hash: '#/u19/u191/trail/0' },
  { key: 'u192', unit: 19, hash: '#/u19/u192/trail/0' },
  { key: 'u201', unit: 20, hash: '#/u20/u201/trail/0' },
  { key: 'u202', unit: 20, hash: '#/u20/u202/trail/0' },
  { key: 'u203', unit: 20, hash: '#/u20/u203/trail/0' },
  { key: 'u211', unit: 21, hash: '#/u21/u211/trail/0' },
  { key: 'u212', unit: 21, hash: '#/u21/u212/trail/0' },
  { key: 'u221', unit: 22, hash: '#/u22/u221/trail/0' },
  { key: 'u222', unit: 22, hash: '#/u22/u222/trail/0' },
  { key: 'u223', unit: 22, hash: '#/u22/u223/trail/0' }
];

const TEAMS = [
  { key: 'u01', hash: '#/u0/u01/trail/0' },
  { key: 'u02', hash: '#/u0/u02/trail/0' },
  { key: 'u03', hash: '#/u0/u03/trail/0' },
  { key: 'u04', hash: '#/u0/u04/trail/0' },
  { key: 'u05', hash: '#/u0/u05/trail/0' },
  { key: 'u06', hash: '#/u0/u06/trail/0' },
  { key: 'u07', hash: '#/u0/u07/trail/0' }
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

test('cache bumped and Units 17-22 plus Foundations Stop 1 use synced teaching', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20270102wordpics2'/);
  const data = read('js/data_stop1_u17_22.js');
  for (const L of LESSONS) {
    const slice = lessonSlice('js/data_stop1_u17_22.js', L.key);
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
  assert.match(data, /word: 'place', pic: 'img\/stop1\/place\.webp'/);
  assert.match(data, /word: 'wrap', pic: 'img\/stop1\/wrap\.webp'/);
  assert.match(data, /word: 'write', pic: 'img\/stop1\/write\.webp'/);
  assert.match(data, /word: 'wrong', pic: 'img\/stop1\/wrong\.webp'/);
  assert.match(data, /word: 'knock', pic: 'img\/stop1\/knock\.webp'/);
  assert.match(data, /word: 'playing', pic: 'img\/stop1\/playing\.webp'/);
  assert.doesNotMatch(data, /word: 'place', pic: 'img\/u17pics\/place\.webp'/);
  const u203 = lessonSlice('js/data_stop1_u17_22.js', 'u203');
  assert.doesNotMatch(u203.slice(u203.indexOf('b1Examples:'), u203.indexOf('b1Cues:')), /trying/);
  const trail = read('js/foundation/trail.js');
  const meet = trail.slice(trail.indexOf('function fmeet'), trail.indexOf('function fsort'));
  assert.match(meet, /data-stage/);
  assert.match(meet, /setStage\('letter'\)/);
  assert.match(meet, /setStage\('picture'\)/);
  assert.match(meet, /setStage\('sound'\)/);
  assert.match(meet, /IR\.voice\.phoneme\(m\.id\)/);
  assert.match(meet, /view\.setReplay\(\(\) => \{ Snd\.stop\(\); return play\(\); \}\)/);
  for (const team of TEAMS) {
    for (const id of ['a', 'm', 's', 't', 'p', 'f', 'i', 'n', 'o', 'd', 'c', 'u', 'g', 'b', 'e', 'k', 'h', 'r', 'l', 'w', 'j', 'y', 'x', 'q', 'v', 'z']) {
      assert.ok(exists('audio/phonemes/' + id + '.mp3'), 'phoneme ' + id);
    }
    assert.ok(team.key);
  }
});

async function withBrowser(fn) {
  const port = 8814;
  const debug = 9354;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], root.pathname);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-stop1-b4', 'about:blank'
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
  await ctx.send('Page.navigate', { url: 'http://127.0.0.1:' + ctx.port + '/?b4=' + Date.now() + hash }, ctx.sessionId);
  const t0 = Date.now();
  while (Date.now() - t0 < 10000) {
    if (await ctx.ev(`!!document.querySelector('.s1-sync')`)) break;
    await new Promise((r) => setTimeout(r, 80));
  }
  assert.equal(await ctx.ev(`!!document.querySelector('.s1-sync')`), true, 'sync board for ' + hash);
}

async function openMeet(ctx, hash, w, h, mobile) {
  await ctx.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile }, ctx.sessionId);
  await ctx.send('Page.navigate', { url: 'http://127.0.0.1:' + ctx.port + '/?b4f=' + Date.now() + hash }, ctx.sessionId);
  const t0 = Date.now();
  while (Date.now() - t0 < 12000) {
    if (await ctx.ev(`!!document.querySelector('.ft-letter')`)) break;
    await new Promise((r) => setTimeout(r, 80));
  }
  assert.equal(await ctx.ev(`!!document.querySelector('.ft-letter')`), true, 'meet letters for ' + hash);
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

function meetOverflowExpr() {
  return `(() => {
    const bad = [];
    const nodes = document.querySelectorAll('.ft-card, .ft-letter, .ft-pair, .ft-fig, .ft-sound, .ft-sayline, .ft-big, .ft-biglet');
    nodes.forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 2) bad.push((el.className || el.tagName) + ':' + (el.textContent || '').trim().slice(0, 40));
    });
    if (document.documentElement.scrollWidth > innerWidth + 2) bad.push('page-x');
    if (document.documentElement.scrollHeight > innerHeight + 2) bad.push('page-y');
    return bad;
  })()`;
}

test('Units 17-22 Stop 1 sync stages, Repeat, pictures, overflow, and console stay clean', async () => {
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

test('Foundations Teams 1-7 Meet the letters sync, Repeat, pictures, overflow, and console stay clean', async () => {
  await withBrowser(async (ctx) => {
    for (const team of TEAMS) {
      for (const view of [{ w: 1366, h: 768, mobile: false, name: 'desktop' }, { w: 390, h: 844, mobile: true, name: 'phone' }]) {
        await openMeet(ctx, team.hash, view.w, view.h, view.mobile);
        const seen = new Set();
        const boot = await ctx.ev(`(document.querySelector('.ft-letter') || {}).dataset && document.querySelector('.ft-letter').dataset.stage`);
        if (boot) seen.add(boot);
        await ctx.ev(`document.querySelector('.ir-repeat') && document.querySelector('.ir-repeat').click()`);
        const t0 = Date.now();
        let stage = '';
        while (Date.now() - t0 < 16000) {
          stage = await ctx.ev(`(document.querySelector('.ft-letter') || {}).dataset && document.querySelector('.ft-letter').dataset.stage`);
          if (stage) seen.add(stage);
          const pics = await ctx.ev(`([...document.querySelectorAll('.ft-letter img')].filter((img) => img.getAttribute('src') && img.complete).map((img) => ({ src: img.getAttribute('src'), ok: img.naturalWidth > 8 })))`);
          for (const pic of pics || []) assert.equal(pic.ok, true, team.key + ' ' + view.name + ' image loaded ' + pic.src);
          const overflow = await ctx.ev(meetOverflowExpr());
          assert.deepEqual(overflow, [], team.key + ' ' + view.name + ' overflow at ' + stage + ': ' + overflow.join(' | '));
          if (seen.has('letter') && seen.has('picture') && (seen.has('sound') || seen.has('tip'))) break;
          if (!(await ctx.ev(`!!document.querySelector('.ft-letter')`))) break;
          await new Promise((r) => setTimeout(r, 80));
        }
        assert.ok(seen.has('letter'), team.key + ' ' + view.name + ' started on the letter: ' + [...seen].join(','));
        assert.ok(seen.has('picture'), team.key + ' ' + view.name + ' highlighted the keyword picture: ' + [...seen].join(','));
        assert.ok(seen.has('sound') || seen.has('tip'), team.key + ' ' + view.name + ' highlighted the sound cue: ' + [...seen].join(','));
        const taps = await ctx.ev(`document.querySelectorAll('.ft-letter .ft-biglet').length`);
        assert.equal(taps, 2, team.key + ' letter tiles stay tappable');
        await ctx.ev(`document.querySelector('.ft-letter .ft-biglet') && document.querySelector('.ft-letter .ft-biglet').click()`);
        await ctx.ev(`document.querySelector('.ir-repeat') && document.querySelector('.ir-repeat').click()`);
        const resetAt = Date.now();
        let resetStage = '';
        while (Date.now() - resetAt < 2500) {
          resetStage = await ctx.ev(`document.querySelector('.ft-letter') && document.querySelector('.ft-letter').dataset.stage`);
          if (resetStage === 'letter') break;
          await new Promise((r) => setTimeout(r, 50));
        }
        assert.equal(resetStage, 'letter', team.key + ' ' + view.name + ' Repeat replays from the start, got ' + resetStage);
        const errors = await ctx.ev(`window.__s1errs || []`);
        assert.deepEqual(errors, [], team.key + ' ' + view.name + ' console errors');
      }
    }
  });
});
