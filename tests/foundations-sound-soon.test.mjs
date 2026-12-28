import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

test('Foundations sound is behind one flag and the cache is bumped', () => {
  const core = read('js/core.js');
  const sw = read('sw.js');
  assert.match(core, /FOUNDATIONS_COMING_SOON:\s*false/);
  assert.match(core, /foundationsSoundOff/);
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  assert.doesNotMatch(sw, /const CACHE = 'ir-20261204zb'/);
});

test('Home still opens Foundations and is not a coming-soon wall', () => {
  const screens = read('js/screens.js');
  const start = screens.indexOf("id: 'foundations'");
  assert.ok(start > 0);
  const tile = screens.slice(start, start + 800);
  assert.match(tile, /location\.hash = '#\/foundation'/);
  assert.doesNotMatch(tile, /Coming soon/);
  assert.doesNotMatch(tile, /Sound coming soon/);
  assert.doesNotMatch(screens.slice(screens.indexOf('function homeScreen'), screens.indexOf("id: 'foundations'")), /FOUNDATIONS_COMING_SOON/);
  assert.match(screens, /classList\.toggle\('fs-sound-off'/);
});

test('Foundations page stays open, grays letter pictures, and labels Sound coming soon', () => {
  const letters = read('js/foundation/letters.js');
  const css = read('foundation/foundation.css');
  const page = letters.slice(letters.indexOf('function foundationPage'), letters.indexOf('function paintStep'));
  assert.match(page, /Sound coming soon/);
  assert.match(page, /fs-sound-soon-label/);
  assert.match(page, /is-sound-soon/);
  assert.match(page, /onclick: \(\) => \{ if \(open\) \{ Snd\.stop\(\); location\.hash = '#\/foundation\/letters\/' \+ group\.id; \}/);
  assert.doesNotMatch(page, /Foundations is coming soon/);
  assert.match(css, /body\.fs-sound-off \.fs-setpic img/);
  assert.match(css, /grayscale/);
  assert.match(css, /\.fs-sound-soon-label/);
});

test('Letter sounds, words, instructions and slides are muted when the flag is on', () => {
  const voice = read('js/foundation/voice.js');
  const letters = read('js/foundation/letters.js');
  const day1 = read('js/foundation/day1.js');
  assert.match(voice, /function soundOff\(\) \{ return !!\(IR\.foundationsSoundOff && IR\.foundationsSoundOff\(\)\); \}/);
  assert.match(voice, /Snd\.play = function \(src, opts\) \{\s*if \(soundOff\(\)\) return Promise\.resolve\(false\);/);
  assert.match(voice, /function device\(text, rate\) \{\s*if \(soundOff\(\)\) return Promise\.resolve\(false\);/);
  assert.match(voice, /function line\(text, who\) \{\s*if \(soundOff\(\)\) return Promise\.resolve\(false\);/);
  assert.match(voice, /function word\(w\) \{\s*if \(soundOff\(\)\) return Promise\.resolve\(false\);/);
  assert.match(voice, /function phoneme\(key\) \{\s*if \(soundOff\(\)\) return Promise\.resolve\(false\);/);
  assert.match(letters, /function playPhoneme\(key\) \{\s*if \(IR\.foundationsSoundOff && IR\.foundationsSoundOff\(\)\) return Promise\.resolve\(false\);/);
  assert.match(letters, /if \(IR\.foundationsSoundOff && IR\.foundationsSoundOff\(\)\) \{\s*soundSoon\(el, L && L\.id\);/);
  assert.match(day1, /function say\(text\) \{\s*if \(IR\.foundationsSoundOff && IR\.foundationsSoundOff\(\)\) return Promise\.resolve\(\);/);
});

test('foundationsSoundOff is true only on Foundations routes when the flag is on', () => {
  const core = read('js/core.js');
  const calls = [];
  const ctx = {
    window: {},
    document: { querySelector() { return null; }, body: { append() {}, classList: { toggle() {}, add() {} } } },
    location: { hash: '#/home' },
    Audio: class { addEventListener() {} removeEventListener() {} play() { return Promise.resolve(); } pause() {} },
    requestAnimationFrame() { return 0; },
    cancelAnimationFrame() {},
    setInterval() { return 1; },
    clearInterval() {},
    setTimeout() { return 1; },
    clearTimeout() {},
    console,
    localStorage: { getItem() { return null; }, setItem() {} }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.document.documentElement = { classList: { add() {}, toggle() {} } };
  vm.runInNewContext(core, ctx);
  const IR = ctx.window.IR;
  assert.equal(IR.FOUNDATIONS_COMING_SOON, false);
  /* Her 26 letter sounds are in, so the flag is off. The mute switch still works when it is turned back on. */
  ctx.location.hash = '#/foundation/letters/g1';
  assert.equal(IR.foundationsSoundOff(), false);
  ctx.location.hash = '#/u0';
  assert.equal(IR.foundationsSoundOff(), false);
  IR.FOUNDATIONS_COMING_SOON = true;
  assert.equal(typeof IR.foundationsSoundOff, 'function');
  ctx.location.hash = '#/home';
  assert.equal(IR.foundationsSoundOff(), false);
  ctx.location.hash = '#/u1/u11/meet';
  assert.equal(IR.foundationsSoundOff(), false);
  ctx.location.hash = '#/foundation';
  assert.equal(IR.foundationsSoundOff(), true);
  ctx.location.hash = '#/foundation/letters/g1';
  assert.equal(IR.foundationsSoundOff(), true);
  ctx.location.hash = '#/foundation/slides/g2/3';
  assert.equal(IR.foundationsSoundOff(), true);
  ctx.location.hash = '#/foundation/sample/meet';
  assert.equal(IR.foundationsSoundOff(), true);
  /* IR-35: the Foundations gem trail (#/u0) is silent too, but Unit 1 to 13 routes and #/u10 are not. */
  ctx.location.hash = '#/u0';
  assert.equal(IR.foundationsSoundOff(), true);
  ctx.location.hash = '#/u0/u01/trail/3';
  assert.equal(IR.foundationsSoundOff(), true);
  ctx.location.hash = '#/u10/u101';
  assert.equal(IR.foundationsSoundOff(), false);
  IR.FOUNDATIONS_COMING_SOON = false;
  ctx.location.hash = '#/foundation/letters/g1';
  assert.equal(IR.foundationsSoundOff(), false);
});
