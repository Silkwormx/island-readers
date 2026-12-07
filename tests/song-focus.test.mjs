import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const gt = read('js/gemtrail.js');
const u11 = read('js/u11trail.js');
const css = read('gemtrail.css');
const song = gt.slice(gt.indexOf('    song(ctx) {'), gt.indexOf('    where(ctx) {'));

test('song pages show at most three pictures, only for the line being sung', () => {
  assert.match(song, /\.slice\(0, 3\)/);
  assert.match(song, /ids\.slice\(-3\)/);
  assert.match(song, /showPics\(picsFor\(i\)\)/);
  assert.doesNotMatch(song, /seenPics/);
  assert.match(song, /picRow\.hidden = !\(m === 'focus' && HAS_PICS\)/);
});

test('finished lines clear while singing and every line comes back at the end', () => {
  for (const src of [song, u11]) {
    assert.match(src, /is-focus/);
    assert.match(src, /function showAllLyrics\(\)/);
    assert.match(src, /addEventListener\('ended', \(\) => \{\s*playing = false;\s*showAllLyrics\(\);/);
    assert.match(src, /function fitLines\(\)/);
    assert.doesNotMatch(src, /function centerCurrent/);
  }
});

test('short a song only shows its pictures on the lines that name them', () => {
  assert.match(u11, /startRow\.hidden = sec !== 'start'/);
  assert.match(u11, /MID_PICS\.slice\(0, 3\)/);
});

test('song CSS keeps pictures in their own row and the lyric box scrollable at the end', () => {
  const block = css.slice(css.indexOf('IR-50 song pages'));
  assert.match(block, /\.u11t-songpics\{[^}]*flex-wrap:nowrap[^}]*position:static/);
  assert.doesNotMatch(block, /\.u11t-songpic[^{]*\{[^}]*position:absolute/);
  assert.match(block, /\.u11t-lyrics\.is-list\{overflow-y:auto/);
  assert.match(block, /\.u11t-lyric\.is-cut\{display:none!important\}/);
  assert.match(block, /prefers-reduced-motion:reduce\)\{[^}]*animation:none/);
});
