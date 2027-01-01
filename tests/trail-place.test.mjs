import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('trail placement is not hard-coded to Unit 4', () => {
  const screens = read('js/screens.js');
  const fn = screens.slice(screens.indexOf('function trailPlace()'), screens.indexOf('function unitStatus('));
  assert.match(fn, /lessonState/);
  assert.doesNotMatch(fn, /here = 4/);
  assert.doesNotMatch(fn, /islandDone\('i3'\)/);
  assert.doesNotMatch(fn, /u51_check/);
  assert.match(screens, /IR\.trailPlace = trailPlace/);
  assert.match(screens, /const hereUnit = place\.here/);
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

test('here follows real unit progress: fresh Unit 1, Unit 1 done -> 2, through 14 -> 15, playing u151 -> 15', async (t) => {
  if (!fs.existsSync('/usr/bin/google-chrome') && !fs.existsSync('/usr/local/bin/google-chrome')) {
    t.skip('Chrome is not installed');
    return;
  }
  const site = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = url === '/' ? '/index.html' : url;
    const file = new URL('.' + rel, root);
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end('missing'); return; }
      const ext = rel.split('.').pop();
      const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', mp3: 'audio/mpeg', woff2: 'font/woff2', jpg: 'image/jpeg' };
      res.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  const sitePort = await listen(site);
  const dbgPort = 9333 + Math.floor(Math.random() * 200);
  const userDir = fs.mkdtempSync('/tmp/ir-place-');
  const chromeBin = fs.existsSync('/usr/local/bin/google-chrome') ? '/usr/local/bin/google-chrome' : '/usr/bin/google-chrome';
  const chrome = spawn(chromeBin, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=' + dbgPort, '--user-data-dir=' + userDir, 'about:blank'
  ], { stdio: 'ignore' });
  t.after(async () => {
    chrome.kill('SIGKILL');
    site.close();
    await delay(200);
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch (e) { /* chrome may still be writing */ }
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
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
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
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.text + ' ' + ((out.exceptionDetails.exception && out.exceptionDetails.exception.description) || ''));
    return out.result.value;
  };
  let homeVisit = 0;
  const openHome = async () => {
    homeVisit += 1;
    await session('Page.navigate', { url: 'http://127.0.0.1:' + sitePort + '/index.html?place=' + homeVisit + '#/home' });
    await waitFor(() => evaluate('!!(window.IR && IR.trailPlace && document.querySelector(".herechip, #foundations"))'));
    await delay(200);
  };

  await openHome();
  await evaluate('localStorage.clear(); sessionStorage.clear();');
  await openHome();
  const fresh = await evaluate('IR.trailPlace()');
  assert.equal(fresh.here, 1, 'fresh profile is Unit 1');
  const freshChip = await evaluate(`(() => {
    const here = [...document.querySelectorAll('.tcard')].find((c) => c.querySelector('.herechip') && !c.querySelector('.soonchip'));
    return here ? here.getAttribute('data-n') : '';
  })()`);
  assert.equal(freshChip, '1');

  await evaluate(`(() => {
    const finish = (u) => {
      IR.gemTrail.lessonsIn(u).forEach((L) => {
        const ids = IR.gemTrail.stopIds(L.key).concat(['bell']);
        const key = L.key === 'u11' ? 'ir_u11_prog' : ('ir_gt_' + L.key + '_prog');
        localStorage.setItem(key, JSON.stringify(ids));
      });
    };
    finish(1);
  })()`);
  await openHome();
  assert.equal((await evaluate('IR.trailPlace()')).here, 2);
  assert.equal(await evaluate(`document.querySelector('.tcard[data-n="2"] .herechip') && document.querySelector('.tcard[data-n="2"] .herechip').textContent`), 'You are here');

  await evaluate(`(() => {
    for (let u = 1; u <= 14; u++) {
      IR.gemTrail.lessonsIn(u).forEach((L) => {
        const ids = IR.gemTrail.stopIds(L.key).concat(['bell']);
        const key = L.key === 'u11' ? 'ir_u11_prog' : ('ir_gt_' + L.key + '_prog');
        localStorage.setItem(key, JSON.stringify(ids));
      });
    }
  })()`);
  await openHome();
  assert.equal((await evaluate('IR.trailPlace()')).here, 15);

  await evaluate('localStorage.clear(); sessionStorage.clear();');
  await evaluate(`localStorage.setItem('ir_gt_u151_prog', JSON.stringify(['meet']))`);
  await openHome();
  assert.equal((await evaluate('IR.trailPlace()')).here, 15);
  assert.equal(await evaluate(`document.querySelector('.tcard[data-n="15"] .herechip') && document.querySelector('.tcard[data-n="15"] .herechip').textContent`), 'You are here');
  ws.close();
});
