import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const data = read('data_gt_u0.js');
const sw = read('sw.js');
const start = data.indexOf('u06: {');
const end = data.indexOf('u07: {', start);
const block = data.slice(start, end);

test('Team 6 Jay Says Juh is wired with slash sounds and a fresh cache', () => {
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  assert.match(sw, /"\.\/audio\/songs\/u06\.mp3"/);
  assert.ok(exists('audio/songs/u06.mp3'), 'u06.mp3');
  assert.match(block, /src: 'audio\/songs\/u06\.mp3'/);
  assert.match(block, /title: 'Jay Says Juh'/);
  assert.doesNotMatch(block, /cover:/);
  assert.match(block, /J says \/j\/! \(\/j\/!\)/);
  assert.match(block, /Y says \/y\/! \(\/y\/!\)/);
  assert.match(block, /X says \/ks\/! \(\/ks\/!\)/);
  assert.match(block, /Q says \/kw\/! \(\/kw\/!\)/);
  assert.match(block, /\/j\/, \/j\/, jam!/);
  assert.match(block, /\/j\/, \/j\/, jet!/);
  assert.match(block, /\/y\/, \/y\/, yak!/);
  assert.match(block, /\/y\/, \/y\/, yo-yo!/);
  assert.match(block, /Fox! Hear the end\?/);
  assert.match(block, /Box! Hear the end\?/);
  assert.match(block, /Six! Hear the end\?/);
  assert.match(block, /\/kw\/, \/kw\/, queen!/);
  assert.match(block, /\/kw\/, \/kw\/, quilt!/);
  assert.match(block, /Now you know them!/);
  assert.match(block, /Whoa-oh!/);
  assert.doesNotMatch(block, /\u2014/);
  assert.doesNotMatch(block, /The j y x q Song/);
  const ats = [...block.matchAll(/at: ([0-9.]+)/g)].map((m) => Number(m[1]));
  assert.ok(ats.length >= 16, 'lyric count ' + ats.length);
  assert.ok(ats[0] > 0, 'first line is not a placeholder zero');
  for (let i = 1; i < ats.length; i++) {
    assert.ok(ats[i] > ats[i - 1], 'times increase ' + ats[i - 1] + ' ' + ats[i]);
  }
  for (const src of [
    'img/u6pics/boxes.webp',
    'foundation/img/objects/fox.jpg',
    'foundation/img/objects/jam.jpg',
    'foundation/img/objects/jet.jpg',
    'img/f0pics/queen.webp',
    'img/f0pics/quilt.webp',
    'foundation/img/objects/six.jpg',
    'foundation/img/objects/yak.jpg',
    'img/f0pics/yo-yo.webp'
  ]) assert.ok(exists(src), src);
});
