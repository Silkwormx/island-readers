import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const sw = read('sw.js');
const core = read('js/core.js');
const screens = read('js/screens.js');
const story = read('js/storyread.js');
const css = read('hometiles.css');

test('cache is ir-20261228chestfilter and story clips skip trail gap seeking', () => {
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
  assert.match(core, /_s_\\d/);
  assert.match(core, /canSeekTo/);
  assert.match(story, /IR\.storyLessonMark/);
  assert.match(story, /IR\.hubHome/);
  assert.match(screens, /hub: 'books'/);
  assert.match(screens, /hub: 'songs'/);
  assert.match(screens, /hub: 'games'/);
  assert.match(css, /\.sbstory\{\s*display:flex;flex-direction:column/);
  assert.match(css, /object-fit:contain/);
  assert.match(css, /overflow-wrap:anywhere/);
  const booksFill = screens.slice(screens.indexOf("hub: 'books'"), screens.indexOf("hub: 'songs'"));
  const songsFill = screens.slice(screens.indexOf("hub: 'songs'"), screens.indexOf("hub: 'games'"));
  const gamesFill = screens.slice(screens.indexOf("hub: 'games'"), screens.indexOf('const tabs'));
  [booksFill, songsFill, gamesFill].forEach((fill) => {
    assert.doesNotMatch(fill, /sbnest-all/);
    assert.doesNotMatch(fill, /See all/);
  });
});

function chromeSession(port) {
  const chrome = spawn('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-first-run', '--autoplay-policy=no-user-gesture-required',
    '--user-data-dir=/tmp/chrome-story-hub-' + process.pid + '-' + port,
    '--remote-debugging-port=' + port, 'about:blank'
  ], { stdio: 'ignore' });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  return (async () => {
    for (let i = 0; i < 40; i++) {
      try { await fetch('http://127.0.0.1:' + port + '/json/version'); break; } catch (e) { await sleep(100); }
    }
    const info = await (await fetch('http://127.0.0.1:' + port + '/json/version')).json();
    const ws = new WebSocket(info.webSocketDebuggerUrl);
    await new Promise((ok) => ws.addEventListener('open', ok));
    let seq = 0;
    const pending = new Map();
    const errors = [];
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params && msg.params.type === 'error') {
        errors.push((msg.params.args || []).map((a) => a.value || a.description || '').join(' '));
      }
      if (msg.method === 'Runtime.exceptionThrown') {
        errors.push(String((msg.params.exceptionDetails && msg.params.exceptionDetails.text) || 'exception'));
      }
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      }
    });
    const send = (method, params, sessionId) => new Promise((res, rej) => {
      const id = ++seq;
      pending.set(id, { res, rej });
      const body = { id, method, params: params || {} };
      if (sessionId) body.sessionId = sessionId;
      ws.send(JSON.stringify(body));
    });
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Runtime.enable', {}, sessionId);
    async function evalJs(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId);
      if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 500));
      return r.result.value;
    }
    return {
      chrome, errors, sleep, evalJs,
      async size(w, h) {
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 }, sessionId);
      },
      async go(hash) {
        await send('Page.navigate', { url: 'http://127.0.0.1:' + (port === 9466 ? 8766 : 8767) + '/index.html?r=' + Date.now() + hash }, sessionId);
        await sleep(1100);
      }
    };
  })();
}

const SNAP = `(() => {
  const vis = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      text: (el.innerText || '').replace(/\\s+/g, ' ').trim(),
      top: r.top, left: r.left, right: r.right, bottom: r.bottom, w: r.width, h: r.height,
      shown: r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'
    };
  };
  const clip = (el) => {
    if (!el) return true;
    const cs = getComputedStyle(el);
    if (cs.overflow !== 'visible' && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)) return true;
    if (cs.textOverflow === 'ellipsis') return true;
    const box = el.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(el);
    return [...range.getClientRects()].some((r) => r.width > 0 && (r.right > box.right + 2 || r.left < box.left - 2));
  };
  return {
    hash: location.hash,
    title: (document.querySelector('h1,h2.acttitle,h2') || {}).innerText || '',
    back: vis(document.querySelector('.u11t-unit, .ir-lib-back, .pageback')),
    pill: vis(document.querySelector('.gt-stopmark')),
    stopUnder: vis(document.querySelector('.gt-stopunder')),
    dots: !!document.querySelector('.gt-stopdots'),
    dropOpen: !!document.querySelector('.sidedrop.is-open'),
    units: [...document.querySelectorAll('.sbunit, .sidecards-unit')].map((el) => (el.innerText || '').replace(/\\s+/g, ' ').trim()),
    stories: [...document.querySelectorAll('.sbstory')].map((el) => {
      const pic = el.querySelector('.sbstory-pic');
      const lesson = el.querySelector('.sbstory-lesson');
      const title = el.querySelector('.sbstory-title');
      const pr = pic ? pic.getBoundingClientRect() : null;
      const lr = lesson ? lesson.getBoundingClientRect() : null;
      const tr = title ? title.getBoundingClientRect() : null;
      return {
        lesson: lesson ? lesson.textContent.trim() : '',
        title: title ? title.textContent.trim() : '',
        stacked: !!(pr && tr && pr.bottom <= tr.top + 1 && (!lr || pr.bottom <= lr.top + 1)),
        clipLesson: clip(lesson),
        clipTitle: clip(title),
        picFit: pic ? getComputedStyle(pic.querySelector('img')).objectFit : ''
      };
    }),
    audio: (() => { const a = document.querySelector('audio'); return a ? { src: (a.currentSrc || '').split('/').pop(), t: a.currentTime, rate: a.playbackRate } : null; })()
  };
})()`;

test('trail Page 1 narration advances instead of restarting, and Story Books stories show the unit lesson header', async () => {
  const server = spawn('python3', ['-m', 'http.server', '8766', '--bind', '127.0.0.1'], { cwd: new URL('..', import.meta.url).pathname, stdio: 'ignore' });
  for (let i = 0; i < 30; i++) {
    try { await fetch('http://127.0.0.1:8766/index.html'); break; } catch (e) { await new Promise((r) => setTimeout(r, 100)); }
  }
  const session = await chromeSession(9466);
  try {
    await session.size(1366, 768);
    await session.go('#/u9/u91/trail/7');
    let maxT = 0;
    let resets = 0;
    let prev = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < 4500) {
      const a = await session.evalJs(`(() => { const a = document.querySelector('audio'); return a ? a.currentTime : 0; })()`);
      if (a + 0.05 < prev) resets += 1;
      prev = a;
      if (a > maxT) maxT = a;
      await session.sleep(120);
    }
    assert.ok(maxT > 2.4, 'Unit 9 trail Page 1 should keep reading past the first sentence, got ' + maxT);
    assert.equal(resets, 0, 'Unit 9 trail Page 1 rewound ' + resets + ' times');

    await session.go('#/u9/u91/story');
    const book = await session.evalJs(SNAP);
    assert.equal(book.back && book.back.text, 'Back to Story Books');
    assert.ok(book.back && book.back.shown, 'Back to Story Books is visible');
    assert.ok(book.pill && /Unit 9/.test(book.pill.text) && /Lesson 1/.test(book.pill.text), 'story header names Unit 9 Lesson 1: ' + (book.pill && book.pill.text));
    assert.equal(book.stopUnder, null);
    assert.equal(/Stop \\d+ of/.test(book.pill.text), false);
    assert.equal(book.dots, false);
    assert.equal(book.audio && book.audio.src, 'u91_s_1.mp3');
    assert.equal(book.audio && book.audio.rate, 1);

    await session.evalJs(`document.querySelector('.u11t-unit').click()`);
    await session.sleep(900);
    const home = await session.evalJs(SNAP);
    assert.equal(home.hash, '#/home');
    assert.equal(home.dropOpen, true, 'Back from a Story Books story reopens the Story Books dropdown');

    await session.go('#/u8/u81/story');
    const u8 = await session.evalJs(SNAP);
    assert.ok(u8.pill && /Unit 8/.test(u8.pill.text), 'Unit 8 Story Books story keeps the unit header');
    assert.equal(u8.back && u8.back.text, 'Back to Story Books');

    await session.go('#/u9/u91/trail/7');
    const trail = await session.evalJs(SNAP);
    assert.ok(trail.pill && /Unit 9/.test(trail.pill.text) && /Lesson 1/.test(trail.pill.text));
    assert.ok(trail.stopUnder && /Stop \d+ of/.test(trail.stopUnder.text), 'trail story still shows the stop number');
    assert.equal(session.errors.length, 0, 'console errors: ' + session.errors.join(' | '));
  } finally {
    server.kill('SIGTERM');
    session.chrome.kill('SIGKILL');
  }
});

test('Story Books, Songs and Word Games dropdowns keep every unit visible and story cards stack without clipped words', async () => {
  const server = spawn('python3', ['-m', 'http.server', '8767', '--bind', '127.0.0.1'], { cwd: new URL('..', import.meta.url).pathname, stdio: 'ignore' });
  for (let i = 0; i < 30; i++) {
    try { await fetch('http://127.0.0.1:8767/index.html'); break; } catch (e) { await new Promise((r) => setTimeout(r, 100)); }
  }
  const session = await chromeSession(9467);
  try {
    for (const [w, h] of [[1366, 768], [390, 844]]) {
      await session.size(w, h);
      await session.go('#/home');
      await session.evalJs(`(() => { const b = document.querySelector('.sidedrop-tab[aria-label="Story Books"]'); if (!b) throw new Error('Story Books tab missing'); b.click(); })()`);
      await session.sleep(400);
      await session.evalJs(`(() => { const open = document.querySelector('.sidedrop.is-open'); const b = [...(open ? open.querySelectorAll('.sbunit') : [])].find((el) => /Unit 9/.test(el.innerText)); if (!b) throw new Error('Unit 9 card missing'); b.click(); })()`);
      await session.sleep(400);
      const books = await session.evalJs(SNAP);
      assert.equal(books.hash, '#/home');
      assert.ok(books.units.some((t) => /Unit 8/.test(t)), w + ' Story Books still shows Unit 8');
      assert.ok(books.units.some((t) => /Unit 9/.test(t)), w + ' Story Books still shows Unit 9');
      assert.ok(books.units.some((t) => /Unit 10/.test(t)), w + ' Story Books still shows Unit 10');
      assert.ok(books.stories.length >= 4, w + ' Unit 9 stories are listed in the dropdown');
      const seeAll = await session.evalJs(`document.querySelectorAll('.sidedrop.is-open .sbnest-all, .sidedrop.is-open a').length && [...document.querySelectorAll('.sidedrop.is-open a, .sidedrop.is-open button')].some((el) => /See all|Open Unit/i.test(el.innerText || ''))`);
      assert.equal(seeAll, false, w + ' expanded Story Books unit has no See all tag');
      books.stories.forEach((s) => {
        assert.equal(s.stacked, true, w + ' story card is not stacked: ' + s.title);
        assert.equal(s.clipLesson, false, w + ' lesson clipped: ' + s.lesson);
        assert.equal(s.clipTitle, false, w + ' title clipped: ' + s.title);
        assert.equal(s.picFit, 'contain');
        assert.ok(s.title.length > 0);
      });

      await session.go('#/home');
      await session.evalJs(`(() => { const b = document.querySelector('.sidedrop-tab[aria-label="Songs"]'); if (!b) throw new Error('Songs tab missing'); b.click(); })()`);
      await session.sleep(400);
      const songs = await session.evalJs(SNAP);
      assert.ok(songs.units.some((t) => /Unit 9/.test(t)) && songs.units.some((t) => /Unit 8/.test(t)), w + ' Songs dropdown lists more than one unit');

      await session.go('#/home');
      await session.evalJs(`(() => { const b = document.querySelector('.sidedrop-tab[aria-label="Word Games"]'); if (!b) throw new Error('Word Games tab missing'); b.click(); })()`);
      await session.sleep(400);
      await session.evalJs(`(() => { const open = document.querySelector('.sidedrop.is-open'); const b = [...(open ? open.querySelectorAll('.sbunit') : [])].find((el) => /Unit 9/.test(el.innerText)); if (!b) throw new Error('Word Games Unit 9 card missing'); b.click(); })()`);
      await session.sleep(400);
      const games = await session.evalJs(SNAP);
      assert.equal(games.hash, '#/home');
      assert.ok(games.units.some((t) => /Unit 8/.test(t)) && games.units.some((t) => /Unit 10/.test(t)), w + ' Word Games still shows the other units');
      const gameCards = await session.evalJs(`document.querySelectorAll('.sidedrop.is-open .sbstory').length`);
      assert.ok(gameCards >= 1, w + ' Unit 9 games expand inside the dropdown');
      const gameSeeAll = await session.evalJs(`[...document.querySelectorAll('.sidedrop.is-open a, .sidedrop.is-open button')].some((el) => /See all|Open Unit/i.test(el.innerText || ''))`);
      assert.equal(gameSeeAll, false, w + ' expanded Word Games unit has no See all tag');
    }
    assert.equal(session.errors.length, 0, 'console errors: ' + session.errors.join(' | '));
  } finally {
    server.kill('SIGTERM');
    session.chrome.kill('SIGKILL');
  }
});
