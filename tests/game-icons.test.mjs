import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

const THUMBS = [
  'meet', 'fmeet', 'case', 'ears', 'fpics', 'fsort', 'fbuild', 'fchain', 'ffill',
  'pics', 'sort', 'build', 'chain', 'fill', 'ask', 'hear', 'listen', 'shortlong',
  'chain-end', 'yesno', 'picmatch', 'satchel', 'spell', 'read',
  'chest-flip', 'chest-catch', 'chest-find', 'chest-pop', 'chest-build',
  'chest-missing', 'chest-spell', 'chest-sort', 'chest-sentence', 'chest-trace',
  'll-pop', 'll-feed', 'll-catch', 'll-hunt', 'll-build', 'll-ears', 'll-flash',
  'll-match', 'll-sound', 'll-sort', 'll-count', 'll-find', 'll-case', 'll-first',
  'll-zip', 'll-review'
];

test('game menus no longer point at cream SVG icons', () => {
  const files = ['js/gemtrail.js', 'js/screens.js', 'js/chest.js', 'js/foundation/letters.js', 'js/foundation/day1.js'];
  for (const file of files) {
    const src = read(file);
    assert.doesNotMatch(src, /foundation\/img\/games\/icons\/[^"' ]+\.svg/, file);
    assert.doesNotMatch(src, /(?:pic|icon|img)\s*[:=]\s*['"][^'"]+\.svg['"]/, file + ' still assigns an SVG game icon');
  }
  assert.match(read('js/screens.js'), /img\/home-tiles\/word-games\.webp/);
  assert.match(read('js/gemtrail.js'), /pic: gameThumb\(u, st\.id\)/);
  assert.match(read('tools/game-thumbs.mjs'), /img\/game-thumbs/);
  for (const name of THUMBS) {
    assert.match(read('tools/game-thumbs.mjs'), new RegExp("id: '" + name + "'"), 'thumbnail script captures ' + name);
  }
});

test('every menu game thumbnail is a real screen crop', () => {
  for (const name of THUMBS) {
    const path = 'img/game-thumbs/' + name + '.webp';
    assert.ok(exists(path), path);
    assert.ok(fs.statSync(new URL(path, root)).size > 1200, path + ' is too small to be a screen crop');
  }
});

test('service worker caches the game screen thumbnails', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20270102wordpics2'/);
  for (const name of THUMBS) {
    assert.ok(sw.includes('./img/game-thumbs/' + name + '.webp'), name);
  }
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

async function withPage(t, fn) {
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
  const dbgPort = 9800 + Math.floor(Math.random() * 80);
  const userDir = fs.mkdtempSync('/tmp/ir-icons-');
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
    if (out.exceptionDetails) throw new Error((out.exceptionDetails.exception && out.exceptionDetails.exception.description) || out.exceptionDetails.text);
    return out.result.value;
  };
  try {
    await fn({ session, evaluate, sitePort });
  } finally {
    ws.close();
  }
}

function assertThumbs(pics, where) {
  assert.ok(pics.length > 0, where + ' has game cards');
  pics.forEach((src) => {
    assert.doesNotMatch(src, /\.svg(\?|$)/, where + ' still uses an SVG game icon: ' + src);
    assert.match(src, /img\/game-thumbs\/[a-z0-9-]+\.webp$/, where + ' card is not a screen thumbnail: ' + src);
  });
}

test('Home Word Games, unit Games, lesson Games, chest, and letter games use screen thumbnails', async (t) => {
  await withPage(t, async ({ session, evaluate, sitePort }) => {
    const open = async (hash) => {
      await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html' + hash });
      await waitFor(() => evaluate('!!(window.IR && document.querySelector(".screen"))'));
      await delay(250);
    };

    await open('#/home');
    await waitFor(() => evaluate('!!document.querySelector("[data-hub=games], .homeside")'));
    const homePics = await evaluate(`(async () => {
      if (IR.homeHub && IR.homeHub.games) IR.homeHub.games.openDrop();
      await new Promise((r) => setTimeout(r, 200));
      const panel = IR.homeHub.games.querySelector('.sidedrop-panel');
      const pics = [];
      const units = [...panel.querySelectorAll('.sbunit')];
      for (const unit of units) {
        unit.click();
        await new Promise((r) => setTimeout(r, 180));
        pics.push(...[...panel.querySelectorAll('.sbnest img')].map((img) => img.getAttribute('src')));
      }
      return pics;
    })()`);
    assertThumbs(homePics, 'Home Word Games');

    const unitPics = [];
    for (const u of [0, 1, 5, 6, 15, 22]) {
      await open('#/u' + u);
      const pics = await evaluate(`(async () => {
        const tab = document.querySelector('[data-btn="games"]');
        if (tab) tab.click();
        await new Promise((r) => setTimeout(r, 250));
        const team = document.querySelector('.fg-team');
        if (team) team.open = true;
        await new Promise((r) => setTimeout(r, 120));
        return [...document.querySelectorAll('.unitside-panel:not([hidden]) .sidecard-pic img, .unitside-panel:not([hidden]) .sbstory-pic img')].map((img) => img.getAttribute('src'));
      })()`);
      assertThumbs(pics, 'Unit ' + u + ' Games');
      unitPics.push(...pics);
    }
    assert.ok(unitPics.length > 20, 'unit Games rows list the games');

    await open('#/u5/u51/trail/2');
    await waitFor(() => evaluate('!!document.querySelector(".lessondock [data-btn=games]")'));
    const lessonPics = await evaluate(`(async () => {
      const tab = document.querySelector('.lessondock [data-btn="games"]');
      if (tab) tab.click();
      await new Promise((r) => setTimeout(r, 250));
      return [...document.querySelectorAll('.lessondock .unitside-panel:not([hidden]) .sidecard-pic img')].map((img) => img.getAttribute('src'));
    })()`);
    assertThumbs(lessonPics, 'Lesson Games');

    await open('#/chest1');
    const chestPics = await evaluate(`[...document.querySelectorAll('.chesttile img')].map((img) => img.getAttribute('src'))`);
    assertThumbs(chestPics, 'Chest games');

    await open('#/foundation/letters/g1/games');
    const letterPics = await evaluate(`[...document.querySelectorAll('.ll-gamecard img')].map((img) => img.getAttribute('src'))`);
    assertThumbs(letterPics, 'Letter games');
  });
});
