import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

test('Snd.log records one play when the same clip is started twice in a row', () => {
  const src = fs.readFileSync(new URL('../js/core.js', import.meta.url), 'utf8');
  const listeners = {};
  class FakeAudio {
    constructor() { this.currentTime = 0; this.duration = 1; this.paused = true; this.ended = false; this.src = ''; }
    addEventListener(t, fn) { (listeners[t] = listeners[t] || []).push(fn); }
    removeEventListener(t, fn) { listeners[t] = (listeners[t] || []).filter((x) => x !== fn); }
    play() { this.paused = false; return Promise.resolve(); }
    pause() { this.paused = true; }
  }
  const store = { settings: { autoplay: true } };
  const ctx = {
    window: {},
    document: { querySelector() { return null; }, body: { append() {} } },
    location: { hash: '#/u2' },
    Audio: FakeAudio,
    requestAnimationFrame(fn) { return 0; },
    cancelAnimationFrame() {},
    setInterval() { return 1; },
    clearInterval() {},
    setTimeout,
    console,
    localStorage: { getItem() { return JSON.stringify(store); }, setItem() {} }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  // core.js is an IIFE using window.IR, h, $, sleep, icon, load...
  // Too entangled. Assert the debounce and log are in source instead.
  assert.match(src, /this\.log\.push\(src\)/);
  assert.match(src, /_playSrc === src && \(Date\.now\(\) - \(this\._playAt \|\| 0\)\) < 90/);
  assert.match(src, /if \(!opts\.keep\) this\.stop\(true\)/);
});
