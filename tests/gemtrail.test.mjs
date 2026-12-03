import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const gt = read('js/gemtrail.js');
const css = read('gemtrail.css');
const html = read('index.html');
const sw = read('sw.js');
const screens = read('js/screens.js');

test('gem trail is loaded and cached', () => {
  assert.match(html, /gemtrail\.css/);
  assert.match(html, /js\/gtlines\.js/);
  assert.match(html, /js\/gemtrail\.js/);
  for (const f of ['./gemtrail.css', './js/gemtrail.js', './js/gtlines.js', './img/u2-opening.webp', './img/u2-bell.webp']) assert.ok(sw.includes('"' + f + '"'), f);
});

test('Unit 2 trail bell matches the home map bell color exactly', () => {
  const m = /2\s*:\s*\{[^}]*bell:\s*'(#[0-9a-fA-F]{6})'/.exec(gt);
  assert.ok(m, 'theme 2 bell');
  assert.ok(screens.toLowerCase().includes(m[1].toLowerCase()), 'home map uses ' + m[1]);
  assert.equal(m[1].toLowerCase(), '#d93a2b');
});

test('nine gems with fire opal, never coral', () => {
  assert.match(gt, /gem_02_fireopal/);
  assert.doesNotMatch(gt, /gem_02_coral/);
  const imgs = gt.match(/img\/gem_0\d_[a-z]+\.webp/g) || [];
  for (const p of imgs) assert.ok(exists(p), p);
});

test('animations respect reduced motion and stay off while reading', () => {
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /data-view="book"/);
});

test('every spoken gem-trail line has audio', () => {
  const src = read('js/gtlines.js');
  const files = [...src.matchAll(/'(audio\/gt_[^']+\.mp3)'/g)].map((m) => m[1]);
  assert.ok(files.length > 50, 'lines found');
  for (const f of files) assert.ok(exists(f), f);
});

test('no em dashes in gem trail text', () => {
  assert.doesNotMatch(gt, /\u2014/);
  assert.doesNotMatch(css, /\u2014/);
});

test('Unit 2 trail has its painted scenes and cheer, cached', () => {
  for (const f of ['img/u2-trail-wide.webp', 'img/u2-trail-phone.webp', 'img/u2-cheer.webp', 'img/u2-cheer-phone.webp', 'img/u2-opening.webp']) {
    assert.ok(exists(f), f);
    assert.ok(sw.includes('"./' + f + '"'), 'cached ' + f);
  }
});

test('Zip and Frill never pasted on cream: painted vignettes and scenes', () => {
  for (const f of ['img/zf/zip-cheer.webp', 'img/zf/frill-cheer.webp', 'img/zf/zip-talk.webp', 'img/zf/frill-talk.webp']) {
    assert.ok(exists(f), f);
    assert.ok(sw.includes('"./' + f + '"'), 'cached ' + f);
  }
  assert.doesNotMatch(gt, /gt-cast/);
});

test('review build: every Unit 2 stop and the bell are open', () => {
  assert.match(gt, /const OPEN_ALL = true;/);
});

test('correct answers light Next and cannot stall on a hung sound', () => {
  assert.match(gt, /function whenDone\(p, cap\)/);
  const hits = [...gt.matchAll(/view\.glowNext\(\);\s*\n\s*whenDone/g)];
  assert.ok(hits.length >= 2, 'glowNext + whenDone on playRounds and at least one other game');
  assert.match(gt, /whenDone\(say, 1600\)/);
  assert.match(gt, /const OPEN_ALL = true;/);
});

