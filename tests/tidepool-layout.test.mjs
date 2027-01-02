import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);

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

test('Tide Pool Spell-Up shows every answer tile on phone and centers the game on wide screens', async (t) => {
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
  const dbgPort = 9810 + Math.floor(Math.random() * 40);
  const userDir = fs.mkdtempSync('/tmp/ir-tide-layout-');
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
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.text);
    return out.result.value;
  };
  await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html#/home' });
  await waitFor(() => evaluate('!!(window.IR && IR.gemTrail && IR.gemTrail.picSrc)'));
  const sizes = [[390, 844, true], [1366, 768, false], [1920, 1080, false]];
  for (const [width, height, mobile] of sizes) {
    await session('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await evaluate(`(() => {
      // Keep the layout sweep quiet while rendering every word.
      const kit = IR.gemTrail.kit;
      if (!window.__tideSoundMuted) {
        try { kit.sayText = () => Promise.resolve(); } catch (e) { /* read only */ }
        HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
        window.__tideSoundMuted = true;
      }
      location.hash = '#/u8/u81/trail/4';
    })()`);
    await waitFor(() => evaluate(`!!document.querySelector('.sg-tidecard')`));
    await delay(250);
    const report = await evaluate(`(() => {
      const bad = [];
      const units = new Set();
      let checked = 0;
      const rect = (e) => e.getBoundingClientRect();
      for (let u = 0; u <= 22; u++) {
        for (const L of IR.gemTrail.lessonsIn(u) || []) {
          const original = L.build || [];
          for (const b of original) {
            const word = String(b.word || '');
            if (!IR.gemTrail.picSrc(word)) continue;
            // Wider screens only need the longest word in each lesson.
            if (innerWidth > 800 && word.length < Math.max(...original.filter((x) => IR.gemTrail.picSrc(String(x.word))).map((x) => String(x.word).length))) continue;
            L.build = [b];
            try {
              IR.spellGames.tidePool({ app: document.getElementById('app'), L, next() {}, prev() {} }, () => {});
            } finally { L.build = original; }
            const card = document.querySelector('.screen .sg-tidecard');
            if (!card) { bad.push(L.key + ' ' + word + ': no card'); continue; }
            const screen = card.closest('.screen');
            const stage = card.closest('.u11t-stage');
            const tiles = [...card.querySelectorAll('.sg-tile')];
            const s = rect(stage), c = rect(card);
            const count = screen.querySelector('.qcount');
            const bottom = Math.min(innerHeight, s.bottom, c.bottom, count ? rect(count).top : innerHeight);
            const problems = [];
            if (tiles.length !== 2) problems.push('expected 2 tiles, got ' + tiles.length);
            for (const tile of tiles) {
              const r = rect(tile);
              if (r.width < 44 || r.height < 44) problems.push('small tile');
              if (r.left < Math.max(0, s.left, c.left) - 1 || r.right > Math.min(innerWidth, s.right, c.right) + 1 ||
                  r.top < Math.max(0, s.top, c.top) - 1 || r.bottom + 3 > bottom + 1) {
                problems.push('tile ' + tile.dataset.w + ' at ' + Math.round(r.top) + '-' + Math.round(r.bottom) + ', visible until ' + Math.round(bottom));
              }
            }
            const pic = rect(card.querySelector('.sg-picbox'));
            if (pic.top < s.top - 1 || pic.bottom > bottom + 1) problems.push('picture clipped');
            if (innerWidth > 800) {
              const dock = screen.querySelector('.lessondock');
              const left = dock ? rect(dock).right : 0;
              if (Math.abs((c.left + c.right) / 2 - (left + innerWidth) / 2) > 4) problems.push('card not centered');
            }
            // A wrong answer adds a longer hint above the picture.
            const hint = card.querySelector('.sg-rule');
            if (hint) {
              hint.textContent = 'Listen again. Tap the sound that spells this part.';
              const hintedCard = rect(card);
              for (const tile of tiles) {
                const r = rect(tile);
                if (r.bottom + 3 > Math.min(innerHeight, rect(stage).bottom, hintedCard.bottom, count ? rect(count).top : innerHeight) + 1) {
                  problems.push('tile clipped with hint');
                  break;
                }
              }
            }
            if (problems.length) bad.push(L.key + ' ' + word + ': ' + problems.join(', '));
            checked++;
            units.add(u);
          }
        }
      }
      return { checked, units: [...units], bad };
    })()`);
    t.diagnostic(width + 'x' + height + ': ' + report.checked + ' words in ' + report.units.length + ' units, ' + report.bad.length + ' failed');
    assert.ok(report.checked > 60, 'checked all units');
    assert.equal(report.units.length, 23);
    assert.deepEqual(report.bad, []);
  }
  ws.close();
});
