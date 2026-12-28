import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const gt = read('js/gemtrail.js');
const sw = read('sw.js');

test('lesson 1.4 floss song is the first stop, uncut, with real-letter lyrics', () => {
  assert.match(gt, /L\.key === 'u14'/);
  assert.match(gt, /name: 'Double it up', beats: \['meet', 'song'\]/);
  assert.match(gt, /audio\/songs\/u1_floss\.mp3/);
  assert.match(gt, /img\/u14-song-cover\.jpg/);
  assert.match(gt, /Short vowel, then F, L, S, Z,/);
  assert.match(gt, /At the end of a little word,/);
  assert.match(gt, /A puff of wind, a hill so tall,/);
  assert.match(gt, /Puff has two Fs, hill has two Ls!/);
  assert.match(gt, /Kiss and mess and fuzz, you see,/);
  assert.match(gt, /Floss, floss, floss! Double it up!/);
  assert.match(gt, /puff: 'ff', hill: 'll', kiss: 'ss', mess: 'ss', fuzz: 'zz', floss: 'ss'/);
  assert.doesNotMatch(gt, /Listen to the song/);
  assert.match(gt.slice(gt.indexOf("src: 'audio/songs/u1_floss.mp3'"), gt.indexOf("src: 'audio/songs/u1_floss.mp3'") + 400), /cutEnd: null/);
  assert.match(gt, /cutEnd: null/);
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
  assert.match(sw, /u1_floss\.mp3/);
  assert.match(sw, /u14-song-cover\.jpg/);
  const song = fs.readFileSync(new URL('../audio/songs/u1_floss.mp3', import.meta.url));
  assert.ok(song.length > 1000000, 'full uncut song should be the original file');
  assert.ok(fs.existsSync(new URL('../img/u14-song-cover.jpg', import.meta.url)));
});
