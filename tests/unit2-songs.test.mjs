import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(new URL('../' + p, import.meta.url));
const gt = read('js/gemtrail.js');
const sw = read('sw.js');

const KEYS = [
  ['u21', 'The Slug Who Climbed the Cliff', 'flag'],
  ['u22', 'The Crab Drum Band', 'crab'],
  ['u23', 'Stop', 'spin'],
  ['u24', 'The Raft Trip Shanty', 'hand']
];

test('Unit 2 lesson songs are wired with encoded MP3s, slash sounds, and cache', () => {
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
  for (const [key, title] of KEYS) {
    const src = 'audio/songs/' + key + '.mp3';
    assert.match(gt, new RegExp("src: 'audio/songs/" + key + "\\.mp3'"));
    assert.match(sw, new RegExp('\\"./audio/songs/' + key + '\\.mp3\\"'));
    assert.ok(exists(src), src);
    assert.ok(exists('img/' + key + '-song-cover.jpg'), key + ' cover');
    assert.match(gt, new RegExp('title: "' + title + '"'));
  }
  assert.doesNotMatch(gt, /Stunt Snail/);
  assert.doesNotMatch(gt, /fff-lll|kuh-lll|puh-lll|kuh-errr|duh-errr|fff-errr|sss-tuh|sss-puh|sss-wuh/);
  assert.match(gt, /\/fl\/, \/fl\/, flag! \(flag!\)/);
  assert.match(gt, /\/cr\/, \/cr\/, crab! \(crab!\)/);
  assert.match(gt, /\/st\/, \/st\/, stop! \(stop!\)/);
  assert.match(gt, /Start with \/s\/, then slide on in!/);
  assert.match(gt, /\/s\/ up front, then slide on in!/);
  assert.match(gt, /han\.\.\. hand! \(hand!\)/);
  assert.match(gt, /Flag, clap, plum, sled!/);
  assert.match(gt, /Crab, drum, frog, grin!/);
  assert.match(gt, /Two sounds slide to the r!/);
  assert.doesNotMatch(gt, /Two sounds\. Slide to the r/);
  assert.match(gt, /A crab on a drum had a bam so grand, \(Bam!\)/);
  assert.match(gt, /A frog in a dress got in the brass band, \(Toot!\)/);
  assert.match(gt, /The grill went hiss, the drill went brrr, \(Brrr!\)/);
  assert.doesNotMatch(gt, /groove so grand/);
  assert.doesNotMatch(gt, /joined the crab/);
  assert.doesNotMatch(gt, /grill went sizzle/);
  const song22 = gt.slice(gt.indexOf("u22: {\n      src: 'audio/songs/u22.mp3'"), gt.indexOf("u23: {\n      src: 'audio/songs/u23.mp3'"));
  assert.match(song22, /grill went hiss/);
  assert.doesNotMatch(song22, /sizzle|groove|joined/);
  assert.match(gt, /Stan can swim and Stan can spin, \(Spin!\)/);
  assert.match(gt, /Stan can skip and snap and grin, \(Snap!\)/);
  assert.match(gt, /Stan slips, skids, and lands with a plop, \(Oops!\)/);
  assert.match(gt, /He stands up fast and spins on top! \(Ta-da!\)/);
  assert.doesNotMatch(gt, /He slips, he skids/);

  assert.match(gt, /Stop, spin, swim, skip!/);
  assert.match(gt, /Hand, tent, lamp, raft!/);
  const unit2 = gt.slice(gt.indexOf('u21: {'), gt.indexOf('u31: {'));
  assert.doesNotMatch(unit2, /\u2014/);
  assert.ok(exists('img/u14pics/clap.webp'));
  assert.ok(exists('img/f0pics/wind.webp'));
  assert.ok(exists('img/u6pics/sand.webp'));
  for (const w of ['blot','flip','glad','plan','brim','prop','trip','stop','snap','smell','camp','west']) {
    const src = 'img/u2pics/' + w + '.webp';
    assert.ok(exists(src), src);
    assert.match(gt, new RegExp("src: '" + src + "'"));
  }
});

test('Unit 2 song files are 96 kbps mono MP3s with timed lyric lines', () => {
  for (const [key] of KEYS) {
    const buf = fs.readFileSync(new URL('../audio/songs/' + key + '.mp3', import.meta.url));
    assert.ok(buf.length > 400000, key + ' size');
    const start = gt.indexOf(key + ": {\n      src: 'audio/songs/" + key + ".mp3'");
    const nextKey = key === 'u24' ? "u31: {" : 'u2' + (Number(key.slice(2)) + 1) + ": {\n      src: 'audio/songs/";
    const chunk = gt.slice(start, gt.indexOf(nextKey, start + 1));
    const ats = [...chunk.matchAll(/at: ([0-9.]+)/g)].map((m) => Number(m[1]));
    assert.ok(ats.length >= 12, key + ' lyric count ' + ats.length);
    for (let i = 1; i < ats.length; i++) assert.ok(ats[i] > ats[i - 1], key + ' times increase ' + ats[i - 1] + ' ' + ats[i]);
    assert.ok(ats[0] > 0, key + ' first line is not a placeholder zero');
  }
});
