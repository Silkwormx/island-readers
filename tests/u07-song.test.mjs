import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const data = read('data_gt_u0.js');
const sw = read('sw.js');
const start = data.indexOf('u07: {\n        src:');
const end = data.indexOf('review:', start);
const block = data.slice(start, end);

test('Team 7 Vee and Zee is wired with lyrics that match the sung words', () => {
  assert.ok(start > 0, 'u07 song block');
  assert.match(sw, /"\.\/audio\/songs\/u07\.mp3"/);
  assert.ok(exists('audio/songs/u07.mp3'), 'u07.mp3');
  assert.match(block, /src: 'audio\/songs\/u07\.mp3'/);
  assert.match(block, /title: 'Vee and Zee'/);
  assert.match(block, /letters: \['v', 'z'\]/);
  assert.doesNotMatch(block, /cover:/);
  for (const line of [
    'Two last letters, hey hey hey!', 'Vee and Zee come out to play!', 'Vee starts van!', 'Top teeth on your lip!',
    'Zee says zzz!', 'Buzz like a bee, zzz!', 'v-v-van!', 'v-v-vet!', 'v-v-vest!', 'Feel your lip go buzz, you bet!',
    'zzz, zzz, zip!', 'zzz, zzz, zebra!', 'zzz, zzz, zigzag!', 'Teeth together, buzz along!',
    'Van! Say the start!', 'Zip! Say the start!', 'Vet! Say the start!', 'Zebra! Say the start!',
    'v-v-van, zzz-zip, v-v-vet, zzz-zoom!', 'Now you know them! Yeah!'
  ]) assert.ok(block.includes(line), line);
  assert.doesNotMatch(block, /[\u2014\u2013]/);
  assert.doesNotMatch(block, /The v z Song/);
  const ats = [...block.matchAll(/at: ([0-9.]+)/g)].map((m) => Number(m[1]));
  assert.ok(ats.length >= 20, 'lyric count ' + ats.length);
  assert.ok(ats[0] > 0);
  for (let i = 1; i < ats.length; i++) assert.ok(ats[i] > ats[i - 1], 'times increase ' + ats[i - 1] + ' ' + ats[i]);
  assert.ok(ats[ats.length - 1] < 62.4, 'last line inside the song');
  assert.ok(ats[ats.length - 2] >= 54, 'ending list starts after the break');
  assert.match(block, /Two last letters, hey hey hey!/);
  for (const m of block.matchAll(/src: picOf\('([a-z]+)'\)/g)) assert.ok(exists(m[1] === 'van' ? 'foundation/img/story/single-van.jpg' : m[1] === 'vet' ? 'foundation/img/objects/vet.jpg' : m[1] === 'zip' ? 'img/u9pics/zipper.webp' : 'img/f0pics/' + m[1] + '.webp'), m[1]);
});
