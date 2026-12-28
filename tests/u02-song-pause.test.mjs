import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const data = read('data_gt_u0.js');
const gt = read('js/gemtrail.js');
const u11 = read('js/u11trail.js');
const sw = read('sw.js');

const u02 = data.slice(data.indexOf("u02: {"), data.indexOf("u04: {"));

test('Cowabunga lyrics keep the p f i n words and time each line to the recording', () => {
  assert.match(u02, /title: 'Cowabunga'/);
  assert.match(u02, /letters: \['p', 'f', 'i', 'n'\]/);
  for (const word of ['pig', 'pin', 'pan', 'fish', 'insect', 'inchworm', 'nest', 'newt', 'Cowabunga']) {
    assert.match(u02, new RegExp(word));
  }
  assert.match(u02, /Now you know them!/);
  const at = [...u02.matchAll(/at: ([0-9.]+)/g)].map((m) => Number(m[1]));
  assert.equal(at.length, 19);
  for (let i = 1; i < at.length; i++) assert.ok(at[i] > at[i - 1], 'line times stay in order');
  assert.ok(at[0] >= 2.8 && at[0] <= 3.1, 'first line waits for the first sung beat');
  const pan = u02.match(/\/p\/, \/p\/, pan!', at: ([0-9.]+)/);
  const pin = u02.match(/\/p\/, \/p\/, pin!', at: ([0-9.]+)/);
  assert.ok(pan && pin);
  assert.ok(Number(pan[1]) < 13.4, 'pan lights up when pan is sung, not after');
  assert.ok(Number(pan[1]) > Number(pin[1]));
});

test('Cowabunga gives inchworm a worm picture and newt a newt picture', () => {
  assert.match(u02, /inchworm: \{ src: 'img\/u9pics\/worm\.webp'/);
  assert.match(u02, /inchworm!.*at: 28\.80, pics: \['inchworm'\]/);
  assert.match(u02, /newt: \{ src: 'img\/f0pics\/newt\.webp'/);
  assert.doesNotMatch(u02, /u13pics\/newt\.webp/);
});

test('every live song waits about two seconds after the song before the next step talks', () => {
  assert.match(gt, /const AFTER_SONG_MS = 1800;/);
  assert.match(gt, /function markSongEnded\(\)/);
  assert.match(gt, /function holdAfterSong\(\)/);
  assert.match(gt, /function waitAfterSong\(/);
  assert.match(gt, /markSongEnded\(\);\s*if \(view\.scr\.ok\(\)\) view\.glowNext\(\);/);
  assert.match(gt, /holdAfterSong\(\); unhook\(\); ctx\.next\(\);/);
  assert.match(gt, /waitAfterSong\(\(\) => \{/);
  assert.match(gt, /if \(!view\.scr\.ok\(\)\) return;/);
  assert.match(u11, /IR\.markSongEnded\(\)/);
  assert.match(u11, /IR\.holdAfterSong\(\)/);
  assert.match(u11, /IR\.waitAfterSong/);
});

test('service worker cache is ir-20261228progresstrail', () => {
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
});
