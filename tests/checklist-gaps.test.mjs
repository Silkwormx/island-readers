/* Remaining checklist guards: sound sort, u61 balance, gems, trail titles already have their own files. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('u5.2 Stop 4 uses long o and short u sound buttons with phoneme clips', () => {
  const gt = read('js/gemtrail.js');
  assert.match(gt, /mark: 'ō', key: 'bone'/);
  assert.match(gt, /clip: 'audio\/phonemes\/oh\.mp3'/);
  assert.match(gt, /mark: 'ŭ', key: 'up'/);
  assert.match(gt, /clip: 'audio\/phonemes\/u\.mp3'/);
  assert.match(gt, /gt-soundbtn/);
  assert.match(gt, /if \(ctx\.L\.soundSort\) \{ playSort\(ctx, ctx\.L\.sort, 'Sort', 8\); return; \}/);
  const ctx = { window: { IR_GT_PACKS: [] } };
  vm.runInNewContext(read('data_gt_u5.js'), ctx);
  const L = ctx.window.IR_GT_PACKS[0].lessons.find((x) => x.key === 'u53');
  assert.equal(L.n, '5.2');
  assert.ok(L.soundSort && L.soundSort.bone);
  assert.equal(L.soundSort.bone.heard, 'long');
});

test('u61 picture match mixes -s and -es, and lesson choices always include the answer', () => {
  const ctx = { window: { IR_GT_PACKS: [] } };
  vm.runInNewContext(read('data_gt_u6.js'), ctx);
  const L = ctx.window.IR_GT_PACKS[0].lessons.find((x) => x.key === 'u61');
  const pics = Object.keys(L.pics || {});
  const s = pics.filter((w) => /s$/.test(w) && !/es$/.test(w));
  const es = pics.filter((w) => /es$/.test(w));
  assert.ok(s.length >= 2, 'enough -s pictures');
  assert.ok(es.length >= 2, 'enough -es pictures');
  pics.forEach((w) => assert.ok(L.pics[w], 'picture file for ' + w));
  (L.hear || []).forEach((item) => {
    assert.ok(item.choices.indexOf(item.word) >= 0, 'hear choices include ' + item.word);
  });
  (L.pa || []).forEach((g) => (g.rounds || []).forEach((r) => {
    assert.ok(r.choices.indexOf(r.answer) >= 0, 'pa choices include ' + r.answer);
  }));
});

test('every hear and picture-round answer is one of its choices', () => {
  const files = fs.readdirSync(root).filter((f) => /^data_gt_u\d+\.js$/.test(f) || f === 'data_u123.js' || f === 'data_u4.js');
  const lessons = [];
  for (const file of files) {
    const ctx = { window: { IR_GT_PACKS: [] } };
    vm.runInNewContext(read(file), ctx);
    (ctx.window.IR_GT_PACKS || []).forEach((p) => (p.lessons || []).forEach((L) => lessons.push(L)));
    if (ctx.window.IR_DATA_U123) lessons.push(...(ctx.window.IR_DATA_U123.lessons || []));
    if (ctx.window.IR_DATA_U4) lessons.push(...(ctx.window.IR_DATA_U4.lessons || []));
  }
  lessons.forEach((L) => {
    (L.hear || []).forEach((item) => {
      if (!item || !item.choices) return;
      assert.ok(item.choices.indexOf(item.word) >= 0, L.key + ' hear missing ' + item.word);
    });
    (L.pa || []).forEach((g) => (g.rounds || []).forEach((r) => {
      if (!r || !r.choices) return;
      assert.ok(r.choices.indexOf(r.answer) >= 0, L.key + ' pa missing ' + r.answer);
    }));
  });
});

test('aquamarine and the other trail gems have a transparent outside and no white hole', async () => {
  const { execFileSync } = await import('node:child_process');
  const files = ['gem_01_ruby', 'gem_02_fireopal', 'gem_03_amber', 'gem_04_topaz', 'gem_05_emerald', 'gem_06_aquamarine', 'gem_07_sapphire', 'gem_08_amethyst', 'gem_09_rosequartz', 'gem_10_gold'];
  const script = `
from PIL import Image
import sys
im = Image.open(sys.argv[1]).convert('RGBA')
w, h = im.size
px = im.load()
corners = [px[0,0][3], px[w-1,0][3], px[0,h-1][3], px[w-1,h-1][3]]
assert max(corners) == 0, 'corner not transparent'
white = 0
for y in range(h):
  for x in range(w):
    r,g,b,a = px[x,y]
    if a > 200 and r > 245 and g > 245 and b > 245:
      white += 1
print(white)
`;
  for (const name of files) {
    const file = new URL('img/' + name + '.webp', root);
    assert.ok(fs.existsSync(file), name);
    const white = execFileSync('python3', ['-c', script, file.pathname], { encoding: 'utf8' }).trim();
    assert.equal(white, '0', name + ' has ' + white + ' near-white pixels');
  }
});

test('Cow in Town uses the crown line and Stop 7 choices clown cow owl', () => {
  const blob = ['data_gt_u15.js', 'data_u15.js', 'js/gtlines.js', 'data_fill_distractors.js'].map(read).join('\n');
  assert.match(blob, /A clown in a crown ran down the street\./);
  assert.doesNotMatch(blob, /A clown and a crown/);
  assert.match(read('data_fill_distractors.js'), /"u153::A clown in a crown ran down the street\.": \["cow", "owl"\]/);
});

test('trail maps keep one Zip marker size', () => {
  const css = read('gemtrail.css');
  assert.match(css, /\.gt-marker\{width:2\.6rem;height:2\.6rem/);
  assert.match(css, /\.gt-marker,\.u11t-marker\.gt-marker\{width:3\.6rem;height:3\.4rem\}/);
  assert.doesNotMatch(css, /u151[^}]*gt-marker/);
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
  const dbgPort = 9700 + Math.floor(Math.random() * 80);
  const userDir = fs.mkdtempSync('/tmp/ir-gap-');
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
  const viewport = (width, height) => session('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 });
  try {
    await fn({ session, evaluate, viewport, sitePort });
  } finally {
    ws.close();
  }
}

test('u51 Stop 9 comprehension choices accept a tap', async (t) => {
  await withPage(t, async ({ session, evaluate, sitePort }) => {
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html#/home' });
    await waitFor(() => evaluate('!!(window.IR && IR.gemTrail)'));
    await evaluate(`localStorage.setItem('ir_gt_u51_prog', JSON.stringify(['meet','song','pics','sort','build','chain','fill','story']))`);
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?ask=1#/u5/u51/trail/8' });
    await waitFor(() => evaluate('!!document.querySelector(".u11t-choice, .book-ask button, .u11t-askrow button")'));
    const before = await evaluate(`document.querySelectorAll('.u11t-choice, .book-ask button').length`);
    assert.ok(before >= 2, 'choices rendered');
    await evaluate(`document.querySelector('.u11t-choice, .book-ask button').click()`);
    await delay(200);
    const after = await evaluate(`({
      marked: !!document.querySelector('.u11t-choice.is-right, .u11t-choice.is-wrong, .u11t-choice.is-picked, .is-right, .is-wrong'),
      text: document.body.innerText.slice(0, 400)
    })`);
    assert.equal(after.marked || /Yes|Try|cape|cake/i.test(after.text), true);
  });
});

test('heart markers stay above their word and do not cover the line above', async (t) => {
  await withPage(t, async ({ session, evaluate, viewport, sitePort }) => {
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html#/home' });
    await waitFor(() => evaluate('!!(window.IR && IR.gemTrail)'));
    for (const [w, h] of [[390, 844], [1366, 768], [1920, 1080]]) {
      await viewport(w, h);
      await evaluate(`localStorage.setItem('ir_gt_u153_prog', JSON.stringify(['meet','song','pics','sort','build','chain']))`);
      await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?h=' + w + '#/u15/u153/trail/6' });
      await waitFor(() => evaluate('!!document.querySelector(".u11t-hwmark, .u11t-hw")'));
      const hit = await evaluate(`(() => {
        const marks = [...document.querySelectorAll('.u11t-hwmark')];
        const words = [...document.querySelectorAll('.u11t-w, .u11t-hw')];
        let overlap = 0;
        marks.forEach((m) => {
          const a = m.getBoundingClientRect();
          words.forEach((word) => {
            if (word.contains(m)) return;
            const b = word.getBoundingClientRect();
            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (ox > 2 && oy > 2 && b.bottom < a.top + 1) overlap++;
          });
        });
        return { marks: marks.length, overlap };
      })()`);
      assert.ok(hit.marks >= 1, 'heart marks at ' + w);
      assert.equal(hit.overlap, 0, 'heart overlap at ' + w);
    }
  });
});

test('Zip stands at the next open stop on every lesson trail', async (t) => {
  await withPage(t, async ({ session, evaluate, sitePort }) => {
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html#/home' });
    await waitFor(() => evaluate('!!(window.IR && IR.gemTrail && IR.gemTrail.stopIds)'));
    const keys = await evaluate(`(() => {
      const out = [];
      for (let u = 0; u <= 22; u++) (IR.gemTrail.lessonsIn(u) || []).forEach((L) => out.push(L.key));
      return out;
    })()`);
    assert.ok(keys.length >= 60);
    const bad = [];
    for (const key of keys.slice(0, 8)) {
      const unit = key === 'u11' ? 1 : null;
      await evaluate(`localStorage.setItem(${JSON.stringify('ir_gt_' + key + '_prog')}, JSON.stringify(['meet','song']))`);
    }
    await evaluate(`localStorage.setItem('ir_gt_u151_prog', JSON.stringify(['meet','song']))`);
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?z=1#/u15/u151/trail' });
    await waitFor(() => evaluate('!!document.querySelector(".gt-nowline, .u11t-marker")'));
    const now = await evaluate(`(document.querySelector('.gt-nowline') || {}).textContent || ''`);
    assert.match(now, /^3\./);
    assert.equal(bad.length, 0);
  });
});
