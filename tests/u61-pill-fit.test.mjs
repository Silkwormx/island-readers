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

async function withPage(fn) {
  const port = 8796;
  const debug = 9336;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], root.pathname);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-u61-pill-fit', 'about:blank'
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
    const ev = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
      return r.result.value;
    };
    const open = async (hash, width, height) => {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 }, sessionId);
      await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/?fit=' + Date.now() + hash }, sessionId);
      const t0 = Date.now();
      while (Date.now() - t0 < 10000) {
        if (await ev(`!!document.querySelector('.s1-ses, .s1-replay, .u11t-choice, .ir-wordbox, .s1-choice, .s1-word')`)) break;
        await new Promise((r) => setTimeout(r, 80));
      }
      await ev(`document.fonts && document.fonts.ready`);
      await new Promise((r) => setTimeout(r, 250));
    };
    await fn({ ev, open, send, sessionId });
    bws.close();
  } finally {
    server.kill('SIGTERM');
    chrome.kill('SIGTERM');
  }
}

const PILL_SEL = '.s1-choice, .s1-word, .s1-ses-pill, .u11t-choice, .ir-wordbox, .gt-bin, .gt-tile';

const measurePills = `(() => {
  const bad = [];
  const vw = window.innerWidth;
  document.querySelectorAll(${JSON.stringify(PILL_SEL)}).forEach((el) => {
    const wordNode = el.querySelector('.s1-ctext, .s1-wtext') || [...el.childNodes].find((n) => n.nodeType === 1 && !(n.classList && n.classList.contains('irnum')) && n.tagName !== 'IMG') || el;
    const word = (el.dataset.w || el.dataset.choice || el.dataset.word || wordNode.textContent || '').replace(/\\s+/g, ' ').trim();
    if (!word || word.length > 20) return;
    const box = el.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) return;
    const range = document.createRange();
    range.selectNodeContents(wordNode);
    const tr = range.getBoundingClientRect();
    const group = el.closest('.s1-group, .s1-ses-bin, .u11t-card, .s1-check');
    const host = group ? group.getBoundingClientRect() : null;
    const textOut = tr.left < box.left - 0.8 || tr.right > box.right + 0.8;
    const pillOut = box.left < -1 || box.right > vw + 1;
    const groupOut = host && (box.left < host.left - 1.5 || box.right > host.right + 1.5);
    const clip = getComputedStyle(el).overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1;
    if (textOut || pillOut || groupOut || clip) {
      bad.push({
        word, textOut, pillOut, groupOut: !!groupOut, clip,
        box: [+box.left.toFixed(1), +box.right.toFixed(1)],
        text: [+tr.left.toFixed(1), +tr.right.toFixed(1)],
        host: host ? [+host.left.toFixed(1), +host.right.toFixed(1)] : null
      });
    }
  });
  return bad;
})()`;

test('cache bumped for the Unit 6.1 pill and boxes fit', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20270102wordpics2'/);
  assert.match(read('stop1_direct.css'), /\.s1-ses-syl\{/);
  assert.match(read('js/stop1_direct.js'), /s1-ses-syl-base/);
});

test('Unit 6.1 word choice pills keep every word inside the pill on phone and desktop', async () => {
  await withPage(async ({ ev, open }) => {
    const problems = [];
    for (const [width, height, tag] of [[390, 844, 'phone'], [1366, 768, 'desktop']]) {
      await open('#/u6/u61/trail/0', width, height);
      await ev(`document.querySelector('.ir-forward') && document.querySelector('.ir-forward').click()`);
      await new Promise((r) => setTimeout(r, 400));
      for (let n = 0; n < 8; n++) {
        const built = await ev(`(document.querySelector('.s1-builder') || {}).dataset && document.querySelector('.s1-builder').dataset.built`);
        if (built === '6') break;
        await ev(`document.querySelector('.s1-btile.is-target') && document.querySelector('.s1-btile.is-target').click()`);
        const t1 = Date.now();
        while (Date.now() - t1 < 4500) {
          const next = await ev(`(document.querySelector('.s1-builder') || {}).dataset && document.querySelector('.s1-builder').dataset.built`);
          if (next && next !== built) break;
          await new Promise((r) => setTimeout(r, 80));
        }
      }
      const words = await ev(`[...document.querySelectorAll('.s1-word')].map((w) => w.dataset.word)`);
      assert.ok(words.includes('dishes') && words.includes('foxes') && words.includes('boxes'), tag + ' Beat 2 filled -es words: ' + words.join(','));
      let bad = await ev(measurePills);
      if (bad.length) problems.push(tag + ' beat2 ' + JSON.stringify(bad));

      await ev(`document.querySelector('.ir-forward') && document.querySelector('.ir-forward').click()`);
      await new Promise((r) => setTimeout(r, 400));
      bad = await ev(measurePills);
      if (bad.length) problems.push(tag + ' beat3 ' + JSON.stringify(bad));

      for (let stop = 1; stop <= 9; stop++) {
        await open('#/u6/u61/trail/' + stop, width, height);
        for (let i = 0; i < 8; i++) {
          bad = await ev(measurePills);
          if (bad.length) problems.push(tag + ' trail/' + stop + ' r' + i + ' ' + JSON.stringify(bad));
          const clicked = await ev(`(() => { const n = document.querySelector('.ir-forward'); if (!n) return false; n.click(); return true; })()`);
          if (!clicked) break;
          await new Promise((r) => setTimeout(r, 280));
          const hash = await ev(`location.hash`);
          if (!String(hash).includes('/trail/' + stop)) break;
        }
      }
    }
    assert.deepEqual(problems, []);
  });
});

test('Unit 6.1 Stop 1 boxes beat dots sit under box and es', async () => {
  await withPage(async ({ ev, open }) => {
    for (const [width, height, tag] of [[390, 844, 'phone'], [1366, 768, 'desktop']]) {
      await open('#/u6/u61/trail/0', width, height);
      const ready = Date.now();
      while (Date.now() - ready < 10000) {
        if (await ev(`!!document.querySelector('.s1-replay')`)) break;
        await new Promise((r) => setTimeout(r, 80));
      }
      await ev(`document.querySelector('.s1-replay').click()`);
      const t0 = Date.now();
      while (Date.now() - t0 < 35000) {
        const stage = await ev(`(document.querySelector('.s1-ses') || {}).dataset && document.querySelector('.s1-ses').dataset.stage`);
        if (stage === 'beats' || stage === 'beats-pulse' || stage === 'boxes-hold') break;
        await new Promise((r) => setTimeout(r, 80));
      }
      await new Promise((r) => setTimeout(r, 150));
      const align = await ev(`(() => {
        const base = document.querySelector('.s1-ses-base');
        const hiss = document.querySelector('.s1-ses-hissend');
        const tile = document.querySelector('.s1-ses-tile');
        const cols = [...document.querySelectorAll('.s1-ses-beatcol')];
        const dots = [...document.querySelectorAll('.s1-ses-beat')];
        const mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
        const boxLeft = base.getBoundingClientRect().left;
        const boxRight = hiss.getBoundingClientRect().right;
        const boxMid = (boxLeft + boxRight) / 2;
        const esMid = mid(tile);
        return {
          stage: document.querySelector('.s1-ses').dataset.stage,
          word: (base.textContent || '') + (hiss.textContent || '') + (tile.textContent || ''),
          labs: cols.map((c) => (c.querySelector('.s1-ses-beatlab') || {}).textContent),
          dBox: Math.abs(mid(dots[0]) - boxMid),
          dEs: Math.abs(mid(dots[1]) - esMid),
          boxMid, esMid, dot1: mid(dots[0]), dot2: mid(dots[1])
        };
      })()`);
      assert.ok(['beats', 'beats-pulse', 'boxes-hold'].includes(align.stage), tag + ' reached boxes beats, got ' + align.stage);
      assert.equal(align.word, 'boxes', tag + ' shows boxes');
      assert.deepEqual(align.labs, ['box', 'es']);
      assert.ok(align.dBox <= 8, tag + ' first dot under box, delta ' + align.dBox);
      assert.ok(align.dEs <= 8, tag + ' second dot under es, delta ' + align.dEs);
    }
  });
});
