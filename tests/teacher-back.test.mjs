import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const root = new URL('..', import.meta.url);
function start(cmd, args) { return spawn(cmd, args, { cwd: root.pathname, stdio: 'ignore' }); }
async function waitFor(url) {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(url); if (r.ok) return; } catch (e) {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('did not start ' + url);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('Teacher mode Back: lesson steps, games, story pages, trail stops, Left arrow, no double gems, student mode hides it', async () => {
  const port = 8795;
  const debug = 9335;
  const server = start('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1']);
  const chrome = start('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio',
    '--remote-debugging-port=' + debug, '--user-data-dir=/tmp/chrome-teacher-back', 'about:blank'
  ]);
  try {
    await waitFor('http://127.0.0.1:' + port + '/');
    await waitFor('http://127.0.0.1:' + debug + '/json/version');
    const version = await (await fetch('http://127.0.0.1:' + debug + '/json/version')).json();
    const ws = new WebSocket(version.webSocketDebuggerUrl);
    let seq = 0;
    const pending = new Map();
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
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
    await new Promise((ok) => ws.addEventListener('open', ok));
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Runtime.enable', {}, sessionId);
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }, sessionId);
    const ev = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId);
      if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400));
      return r.result.value;
    };
    const open = async (hash) => {
      await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/index.html' + hash }, sessionId);
      const t0 = Date.now();
      while (Date.now() - t0 < 9000) {
        if (await ev(`location.hash.indexOf(${JSON.stringify(hash.slice(1))}) >= 0 && !!document.querySelector('.screen')`)) break;
        await sleep(80);
      }
      await sleep(500);
    };
    const key = (k) => send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: 37 }, sessionId)
      .then(() => send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: 37 }, sessionId));
    /* visible Back pill, not the "Back to ..." leave links */
    const backInfo = `(() => {
      const b = window.IR.visibleStepBack();
      if (!b) return null;
      const r = b.getBoundingClientRect();
      const nx = [...document.querySelectorAll('.lesson-nav .btn.next, .u11t-nav .ir-forward')].filter((n) => n.getClientRects().length && !n.hidden)[0];
      return { text: (b.innerText || b.getAttribute('aria-label') || '').trim(), h: Math.round(r.height), left: Math.round(r.left), nextLeft: nx ? Math.round(nx.getBoundingClientRect().left) : null };
    })()`;
    const clickBack = `window.IR.visibleStepBack().click()`;
    const count = `((document.querySelector('.qcount, .llround') || {}).textContent || '').trim()`;
    const nextClick = `(() => { const n = [...document.querySelectorAll('.lesson-nav .btn.next, .u11t-nav .ir-forward')].filter((x) => x.getClientRects().length)[0]; n.hidden = false; n.click(); })()`;

    /* 1. Foundations game (shared stepScreen): Back returns to the previous item. */
    await open('#/foundation/letters/g2/find');
    let info = await ev(backInfo);
    assert.ok(info && /back/i.test(info.text), 'Foundations game has a Back pill');
    assert.ok(info.nextLeft == null || info.left < info.nextLeft, 'Back sits left of Next');
    assert.match(await ev(count), /Round 1 of/, 'starts on round 1');
    await ev(nextClick); await sleep(400);
    assert.match(await ev(count), /Round 2 of/, 'Next moved to round 2');
    await ev(`window.__sid = window.IR.Snd.id; 0`);
    await ev(clickBack); await sleep(400);
    assert.match(await ev(count), /Round 1 of/, 'Back returned to round 1');
    assert.ok(await ev(`window.IR.Snd.id > window.__sid`), 'Back stopped the audio');
    /* Left arrow does the same */
    await ev(nextClick); await sleep(400);
    await key('ArrowLeft'); await sleep(500);
    assert.match(await ev(count), /Round 1 of/, 'Left arrow went back');
    /* Back from the first item leaves to the previous place without error */
    await ev(clickBack); await sleep(500);
    assert.ok(/#\/foundation\/letters\/g2$/.test(await ev('location.hash')), 'first-item Back goes to the team page');

    /* 2. Unit game (shared u123 step): answer right, then Back, and the previous item replays. */
    await open('#/u2/u21/hear');
    info = await ev(backInfo);
    assert.ok(info && /back/i.test(info.text), 'Unit game has a Back pill');
    await ev(`(() => { const L = window.IR_DATA_U123.lessons.find((l) => l.key === 'u21'); const w = L.hear[0].word; const b = document.querySelector('.choice[data-w="' + w + '"]'); b.click(); })()`);
    await sleep(3500);
    assert.match(await ev(count), /2 of/, 'a right answer moved on');
    await ev(clickBack); await sleep(500);
    assert.match(await ev(count), /1 of/, 'Back returned to item 1');
    /* Back during the "Yes" sound must not let the old round advance again (item 2 -> Back -> still item 1). */
    await ev(`(() => { const L = window.IR_DATA_U123.lessons.find((l) => l.key === 'u21'); document.querySelector('.choice[data-w="' + L.hear[0].word + '"]').click(); })()`);
    await sleep(3500);
    assert.match(await ev(count), /2 of/, 'on item 2 again');
    await ev(`(() => { const L = window.IR_DATA_U123.lessons.find((l) => l.key === 'u21'); document.querySelector('.choice[data-w="' + L.hear[1].word + '"]').click(); })()`);
    await sleep(60);
    await ev(clickBack); await sleep(3500);
    assert.match(await ev(count), /1 of/, 'Back during the ding lands on item 1 and stays there');

    /* 3. Story page (heart words, then the pages): Back is there, and steps back a page. */
    await open('#/u2/u21/read');
    info = await ev(backInfo);
    assert.ok(info && /back/i.test(info.text), 'Story step has a Back pill');

    /* 4. Foundations letter story page. */
    await open('#/foundation/letters/g2/lesson/p/story');
    info = await ev(backInfo);
    assert.ok(info && /back/i.test(info.text), 'Foundations story page has Back');
    assert.ok(info.left < info.nextLeft, 'story Back sits opposite Next');
    await ev(clickBack); await sleep(500);
    assert.ok(/lesson\/p$/.test(await ev('location.hash')), 'story Back goes to the letter page');

    /* 5. Gem trail stop: Back is visible, Left arrow works, and Back from the gem screen cannot award a second gem. */
    await open('#/u2/u21/trail/1');
    info = await ev(backInfo);
    assert.ok(info && /back/i.test(info.text), 'trail stop has a Back pill');
    assert.ok(info.h >= 44, 'trail Back is 44px tall for the board, got ' + info.h);
    await ev(`localStorage.removeItem('ir_gt_u21_prog'); 0`);
    const finishStop = async () => {
      for (let i = 0; i < 40; i++) {
        if (await ev(`/You got a gem|Gem safe/.test(document.body.innerText)`)) return;
        await ev(`document.querySelector('.u11t-nav .ir-forward').click()`); await sleep(250);
      }
      throw new Error('never reached the gem screen');
    };
    await finishStop();
    assert.deepEqual(await ev(`JSON.parse(localStorage.getItem('ir_gt_u21_prog') || '[]')`), ['song'], 'one gem after finishing the stop');
    assert.match(await ev(`document.body.innerText`), /You got a gem/, 'gem screen showing');
    await ev(clickBack); await sleep(800);
    assert.ok(/trail\/1/.test(await ev('location.hash')), 'still on the stop');
    assert.ok(!(await ev(`/You got a gem|Gem safe/.test(document.body.innerText)`)), 'the last step of the stop is back on screen');
    await finishStop();
    assert.deepEqual(await ev(`JSON.parse(localStorage.getItem('ir_gt_u21_prog') || '[]')`), ['song'], 'finishing again does not add a second gem');
    assert.match(await ev(`document.body.innerText`), /Gem safe/, 'second pass says Gem safe');

    /* 6. Student mode: no Back, Left arrow does nothing. */
    await open('#/foundation/letters/g2/find');
    await ev(`window.IR.MODE = 'student'; window.IR.syncStepBack(); 0`);
    assert.equal(await ev(backInfo), null, 'student mode hides Back');
    await ev(nextClick); await sleep(400);
    await key('ArrowLeft'); await sleep(500);
    assert.match(await ev(count), /Round 2 of/, 'student mode Left arrow stays put');
    ws.close();
  } finally {
    chrome.kill();
    server.kill();
  }
});
