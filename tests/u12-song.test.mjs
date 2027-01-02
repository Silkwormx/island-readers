import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const gt = read('js/gemtrail.js');
const sw = read('sw.js');
const css = read('gemtrail.css');

test('lesson 1.2 song uses real letters, not phonetic spellings, and a where-game for i and o', () => {
  assert.match(gt, /audio\/songs\/u12_short_io\.mp3/);
  assert.match(gt, /img\/u12-igloo\.jpg/);
  assert.match(gt, /foundation\/img\/mouths\/mouth_i\.jpg/);
  assert.match(gt, /foundation\/img\/mouths\/mouth_o\.jpg/);
  assert.match(gt, /I says \/i\/! \(\/i\/!\)/);
  assert.match(gt, /O says \/o\/! \(\/o\/!\)/);
  assert.match(gt, /\/i\/, \/i\/, \/i\/! \(\/i\/, \/i\/, \/i\/!\)/);
  assert.match(gt, /\/o\/, \/o\/, \/o\/! \(\/o\/, \/o\/, \/o\/!\)/);
  assert.doesNotMatch(gt, /I says i! \(i!\)/);
  assert.doesNotMatch(gt, /awh/);
  assert.doesNotMatch(gt, /It, it, it!/);
  assert.match(gt, /id: 'meet', name: 'Meet the sounds', beats: \['meet'\]/);
  assert.match(gt, /id: 'song', name: 'Find the sounds', beats: \['song', 'where'\]/);
  assert.match(gt, /word: 'itch'/);
  assert.match(gt, /word: 'igloo'/);
  assert.match(gt, /word: 'octopus'/);
  assert.match(gt, /word: 'otter'/);
  assert.match(gt, /word: 'pig'/);
  assert.match(gt, /word: 'frog'/);
  assert.match(gt, /Where is the ih sound\?/);
  assert.match(gt, /Where is the ah sound\?/);
  assert.match(sw, /const CACHE = 'ir-20270102wordpics2'/);
  assert.match(sw, /u12_short_io\.mp3/);
  assert.ok(fs.existsSync(new URL('../audio/songs/u12_short_io.mp3', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../img/u12-igloo.jpg', import.meta.url)));
});

test('correct-answer cheers use one shared Zip or Frill celebration and respect reduced motion', () => {
  assert.match(gt, /function cheerBuddy\(screen\)/);
  assert.match(gt, /IR\.zipShow\.celebrate/);
  const show = read('js/zip-show.js');
  assert.match(show, /function celebrate\(host\)/);
  assert.match(show, /lastCheer/);
  assert.match(show, /prefers-reduced-motion/);
  const zcss = read('zip-show.css');
  assert.match(zcss, /\.zc-cheer\{/);
  assert.match(zcss, /prefers-reduced-motion:reduce/);
  assert.match(zcss, /\.zc-cheer,\.zc-cheer img,\.zc-bits\{animation:none/);
});

test('pageNav shows Home only on unit pages', () => {
  const screens = read('js/screens.js');
  assert.match(screens, /if \(up === '#\/home'\) return h\('div', \{ class: 'pagenav' \}, homeButton\(\)\)/);
  assert.match(screens, /Back to Unit/);
  assert.match(screens, /IR\.backToLabel\(up\)/);
  assert.doesNotMatch(gt, /goTile\('trail'/);
  assert.match(gt, /const gamesLabel = word \+ ' Games'/);
});
