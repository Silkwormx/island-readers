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

test('Unit 6.1 Stop 1 Beat 1 animation is wired to narration cues and sort bins', () => {
  const src = read('js/stop1_direct.js');
  const cfg = read('js/data_stop1_u6_10.js');
  const css = read('stop1_direct.css');
  assert.match(cfg, /b1Anim: 'ses'/);
  assert.match(cfg, /b1Cues:/);
  assert.match(cfg, /b1Sort:/);
  assert.match(cfg, /word: 'rocks'/);
  assert.match(cfg, /word: 'cats'/);
  assert.match(cfg, /word: 'hats'/);
  assert.match(cfg, /word: 'boxes'/);
  assert.match(cfg, /word: 'foxes'/);
  assert.match(cfg, /word: 'dishes'/);
  assert.match(cfg, /word: 'wishes'/);
  assert.match(src, /C\.b1Anim === 'ses'/);
  assert.match(src, /applyClipCues/);
  assert.match(src, /onTime: \(t\) => \{ if \(gen === sesGen\) applyClipCues/);
  assert.match(src, /function resetSes\(/);
  assert.match(src, /runSort/);
  assert.match(src, /data-bin': 's'/);
  assert.match(src, /Add -s/);
  assert.match(src, /Add -es/);
  assert.match(src, /prefers-reduced-motion/);
  assert.match(css, /\.s1-ses\[data-stage="hiss"\]/);
  assert.match(css, /\.s1-ses-bins/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(read('sw.js'), /const CACHE = 'ir-20261228chestfilter'/);
});

test('Unit 6.1 Stop 1 animation stages advance and Repeat resets them', async () => {
  const port = 8794;
  const debug = 9334;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], root.pathname);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-u61-anim', 'about:blank'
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
    await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false }, sessionId);
    await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/?anim=' + Date.now() + '#/u6/u61/trail/0' }, sessionId);
    const t0 = Date.now();
    while (Date.now() - t0 < 10000) {
      if (await ev(`!!document.querySelector('.s1-ses')`)) break;
      await new Promise((r) => setTimeout(r, 80));
    }
    assert.equal(await ev(`!!document.querySelector('.s1-ses')`), true, 'Stop 1 animation board');
    await ev(`window.__u61errs = []; window.addEventListener('error', (e) => window.__u61errs.push(String(e.message || e.error || 'error')));`);
    await ev(`document.querySelector('.s1-replay') && document.querySelector('.s1-replay').click()`);

    const seen = new Set();
    const waitStage = async (want, ms) => {
      const startAt = Date.now();
      while (Date.now() - startAt < ms) {
        const stage = await ev(`(document.querySelector('.s1-ses') || {}).dataset && document.querySelector('.s1-ses').dataset.stage`);
        if (stage) seen.add(stage);
        if (want.includes(stage)) return stage;
        await new Promise((r) => setTimeout(r, 80));
      }
      throw new Error('did not reach ' + want.join('|') + ' from ' + [...seen].join(','));
    };

    await waitStage(['snap-s', 'cats-base', 'snap-cats'], 9000);
    await waitStage(['hiss'], 12000);
    const hissWait = Date.now();
    let hissOn = 0;
    while (Date.now() - hissWait < 5000) {
      hissOn = await ev(`document.querySelectorAll('.s1-ses-chip.is-on').length`);
      if (hissOn >= 1) break;
      await new Promise((r) => setTimeout(r, 80));
    }
    assert.ok(hissOn >= 1, 'hissing chips light up');
    await waitStage(['snap-es', 'beats', 'beats-pulse', 'boxes-hold'], 12000);
    await waitStage(['sort', 'sort-show', 'sort-snap', 'sort-beat', 'done'], 12000);

    const beforeRepeat = await ev(`document.querySelector('.s1-ses').dataset.stage`);
    assert.notEqual(beforeRepeat, 'intro');
    await ev(`document.querySelector('.ir-repeat').click()`);
    const resetAt = Date.now();
    let resetStage = '';
    while (Date.now() - resetAt < 2500) {
      resetStage = await ev(`document.querySelector('.s1-ses').dataset.stage`);
      if (resetStage === 'intro') break;
      await new Promise((r) => setTimeout(r, 50));
    }
    assert.equal(resetStage, 'intro', 'Repeat resets the animation to the start');
    const leftover = await ev(`document.querySelectorAll('.s1-ses-pill').length`);
    assert.equal(leftover, 0, 'Repeat clears sorted example pills');
    const errors = await ev(`window.__u61errs || []`);
    assert.deepEqual(errors, []);
    bws.close();
  } finally {
    server.kill('SIGTERM');
    chrome.kill('SIGTERM');
  }
});
