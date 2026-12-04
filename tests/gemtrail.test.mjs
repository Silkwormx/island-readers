import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const gt = read('js/gemtrail.js');
const css = read('gemtrail.css');
const u11css = read('u11trail.css');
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

test('every gem trail starts on the left and moves right on the first pass', () => {
  const blocks = [...gt.matchAll(/wideP:\s*(\[[\s\S]*?\]\])\s*,\s*phoneP:\s*(\[[\s\S]*?\]\])/g)];
  assert.ok(blocks.length >= 1, 'path points found');
  for (const m of blocks) {
    const wide = JSON.parse(m[1]);
    const phone = JSON.parse(m[2]);
    assert.ok(wide[0][0] < 40, 'wide path starts on the left: ' + wide[0]);
    assert.ok(phone[0][0] < 40, 'phone path starts on the left: ' + phone[0]);
    assert.ok(wide[1][0] > wide[0][0], 'wide first step is rightward');
    assert.ok(phone[1][0] > phone[0][0], 'phone first step is rightward');
  }
});

test('every answer choice uses a large classroom number badge', () => {
  assert.match(gt, /function badge\(n\) \{ return IR\.numBadge\(n\); \}/);
  assert.match(gt, /badge\(n \+ 1\)/);
  assert.match(gt, /badge\(1\).*Yes/);
  assert.match(gt, /badge\(2\).*No/);
  assert.match(css, /Classroom number badges/);
  assert.match(css, /\.gtrail \.irnum\{width:3\.8rem/);
  assert.match(u11css, /left:50%;bottom:\.28rem/);
  assert.match(css, /left:50%;top:auto;right:auto;bottom:\.28rem;transform:translateX\(-50%\)/);
  assert.doesNotMatch(u11css, /\.u11trail \.irnum\{[^}]*top:-/);
});

test('Unit 3 trail labels say digraph and sit above a bottom stop so the g is not clipped', () => {
  assert.doesNotMatch(gt, /diaraph|diagraph/i);
  assert.doesNotMatch(css, /diaraph|diagraph/i);
  assert.match(gt, /p\.y > 82 \? ' is-above'/);
  assert.match(css, /\.gt-stoplabel\.is-above/);
  if (/unit:\s*3/.test(gt) || /Unit 3/.test(gt)) {
    assert.match(gt, /Meet the digraph/);
  }
});

