import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('service worker cache is ir-20261228progresstrail and storyread.js is listed', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  assert.doesNotMatch(sw, /const CACHE = 'ir-20261208sd1'/);
  assert.ok(sw.includes('"./js/storyread.js"'));
  assert.match(read('index.html'), /<script src="js\/storyread\.js"><\/script>/);
});

test('auto read is off until turned on, and the choice is kept in localStorage', () => {
  const store = Object.create(null);
  const localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); }
  };
  const buttons = [];
  const document = {
    querySelectorAll(sel) { return sel === '.ir-story-auto' ? buttons : []; },
    addEventListener() {}
  };
  const IR = {
    h(tag, attrs) {
      const el = { tag, attrs, classList: { toggle() {} }, textContent: '', setAttribute() {}, addEventListener(ev, fn) { el.onclick = fn; } };
      buttons.push(el);
      return el;
    },
    S() { return { settings: {} }; },
    Snd: { stop() {} }
  };
  const window = { IR, AudioContext: undefined };
  vm.runInNewContext(read('js/storyread.js'), { window, document, localStorage, location: { hash: '' } });
  assert.equal(IR.storyAutoOn(), false);
  IR.storyAutoSet(true);
  assert.equal(store['ir-story-auto'], '1');
  assert.equal(IR.storyAutoOn(), true);
  IR.storyAutoSet(false);
  assert.equal(IR.storyAutoOn(), false);
  const b = IR.storyAutoButton();
  assert.equal(b.textContent, 'Auto off');
  b.onclick();
  assert.equal(IR.storyAutoOn(), true);
  assert.equal(b.textContent, 'Auto on');
});

test('next story stays in unit order and the star is synthesized, not a file', () => {
  const store = Object.create(null);
  const localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); }
  };
  const document = { querySelectorAll() { return []; }, addEventListener() {} };
  const IR = { h() { return {}; }, S() { return { settings: {} }; }, Snd: { stop() {} } };
  vm.runInNewContext(read('js/storyread.js'), { window: { IR }, document, localStorage, location: { hash: '' } });
  IR.storyLane('gt', () => [
    { id: 'u61', unit: 6, title: 'Lunch', href: '#/u6/u61/story' },
    { id: 'u62', unit: 6, title: 'Kite', href: '#/u6/u62/story' },
    { id: 'u63', unit: 6, title: 'Stick', href: '#/u6/u63/story' },
    { id: 'u71', unit: 7, title: 'Sunset', href: '#/u7/u71/story' }
  ]);
  assert.equal(IR.storyNext('gt', 'u61').id, 'u62');
  assert.equal(IR.storyNext('gt', 'u62').href, '#/u6/u62/story'.replace('u62', 'u63'));
  assert.equal(IR.storyNext('gt', 'u63'), null);
  assert.equal(IR.storyLabel({ lane: 'gt', id: 'u61', lastPage: true, more: false, chain: true }), 'Next story');
  assert.equal(IR.storyLabel({ lane: 'gt', id: 'u61', lastPage: true, more: true, chain: true }), 'Next');
  assert.equal(IR.storyLabel({ lane: 'gt', id: 'u61', lastPage: false, more: false, chain: true }), 'Next');
  assert.equal(IR.storyLabel({ lane: 'gt', id: 'u63', lastPage: true, more: false, chain: true }), 'Next');
  const src = read('js/storyread.js');
  const star = src.slice(src.indexOf('IR.storyStar = function'), src.indexOf('document.addEventListener'));
  assert.match(star, /AudioContext|webkitAudioContext/);
  assert.doesNotMatch(star, /\.mp3|new Audio|Snd\.play/);
  assert.equal(src.includes('\u2014'), false);
});

test('auto turns a page only when the setting is on, and the star plays only into the next story', async () => {
  const store = Object.create(null);
  const localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); }
  };
  const document = { querySelectorAll() { return []; }, addEventListener() {} };
  let left = null;
  const IR = {
    h() { return {}; },
    S() { return { settings: {} }; },
    Snd: { stop() {} },
    sleep(ms) { return new Promise((r) => setTimeout(r, ms)); },
    storyStar() { return Promise.resolve('star'); }
  };
  const sandbox = { window: { IR }, document, localStorage, location: { hash: '#/u6/u61/story' } };
  vm.runInNewContext(read('js/storyread.js'), sandbox);
  IR.storyLane('gt', () => [
    { id: 'u61', unit: 6, title: 'Lunch', href: '#/u6/u61/story' },
    { id: 'u62', unit: 6, title: 'Kite', href: '#/u6/u62/story' }
  ]);
  const spec = (last) => ({
    lane: 'gt', id: 'u61', lastPage: last, more: false, chain: true,
    goPage() { left = 'page'; },
    finish() { left = 'finish'; }
  });
  IR.storyTurn(spec(false), false);
  assert.equal(left, 'page');
  left = null;
  IR.storyTurn(spec(true), false);
  assert.equal(sandbox.location.hash, '#/u6/u62/story');
  sandbox.location.hash = '#/u6/u61/story';
  let advanced = false;
  await IR.storyAfterPage(true, () => true, () => { advanced = true; });
  assert.equal(advanced, false);
  IR.storyAutoSet(true);
  await IR.storyAfterPage(true, () => true, () => { advanced = true; });
  assert.equal(advanced, true);
  await IR.storyAfterPage(false, () => true, () => { advanced = 'blocked'; });
  assert.notEqual(advanced, 'blocked');
  sandbox.location.hash = '#/u6/u61/story';
  await IR.storyTurn(spec(true), true);
  assert.equal(sandbox.location.hash, '#/u6/u62/story');
});

test('every story reader calls the shared next and auto path', () => {
  ['js/gemtrail.js', 'js/u11trail.js', 'js/u123.js', 'js/u789.js', 'js/u1012.js', 'js/u6.js', 'js/lessons.js', 'js/nk.js', 'js/u5.js', 'js/foundation/letters.js'].forEach((f) => {
    const src = read(f);
    assert.match(src, /storyTurn|storyAfterPage|storyLeave|storyLane/, f);
  });
  const gt = read('js/gemtrail.js');
  const block = gt.slice(gt.indexOf('function readStory'), gt.indexOf('function runStop'));
  assert.match(block, /view\.setReplay\(\(\) => \{ Snd\.stop\(\); return play\(\); \}\)/);
  assert.match(block, /IR\.storyTurn\(pageSpec\(\), false\)/);
  assert.match(block, /IR\.storyTurn\(pageSpec\(\), true\)/);
  assert.match(gt, /storyLane\('gt'/);
  assert.match(read('js/foundation/letters.js'), /storyLane\('fsg'/);
  assert.match(read('js/u11trail.js'), /storyLane\('u11book'/);
});
