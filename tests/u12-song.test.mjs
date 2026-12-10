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
  assert.match(gt, /beats: \['song', 'where'\]/);
  assert.match(gt, /word: 'itch'/);
  assert.match(gt, /word: 'igloo'/);
  assert.match(gt, /word: 'octopus'/);
  assert.match(gt, /word: 'otter'/);
  assert.match(gt, /word: 'pig'/);
  assert.match(gt, /word: 'frog'/);
  assert.match(gt, /Where is the ih sound\?/);
  assert.match(gt, /Where is the ah sound\?/);
  assert.match(sw, /const CACHE = 'ir-20261213ub3'/);
  assert.match(sw, /u12_short_io\.mp3/);
  assert.ok(fs.existsSync(new URL('../audio/songs/u12_short_io.mp3', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../img/u12-igloo.jpg', import.meta.url)));
});

test('correct-answer surprises are occasional, CSS-only, and skip reduced motion', () => {
  assert.match(gt, /SURPRISE_ART/);
  assert.match(gt, /img\/frill\.webp/);
  assert.match(gt, /img\/zip\.webp/);
  assert.match(gt, /surpriseNext = 3 \+ Math\.floor\(Math\.random\(\) \* 3\)/);
  assert.match(gt, /if \(surpriseJust\)/);
  assert.match(gt, /gt-surprise/);
  assert.match(gt, /peek-tl/);
  assert.match(gt, /wave-bl/);
  assert.match(gt, /slide-l/);
  assert.match(css, /@keyframes gt-peek/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  const reduce = css.slice(css.lastIndexOf('@media (prefers-reduced-motion:reduce)'));
  assert.match(reduce, /gt-surprise/);
  assert.match(reduce, /display:none/);
});

test('pageNav shows Home only on unit pages', () => {
  const screens = read('js/screens.js');
  assert.match(screens, /if \(up === '#\/home'\) return h\('div', \{ class: 'pagenav' \}, homeButton\(\)\)/);
  assert.match(screens, /Back to Unit/);
  assert.match(screens, /IR\.backToLabel\(up\)/);
  assert.match(gt, /const trailLabel = word \+ ' Trail'/);
  assert.match(gt, /const gamesLabel = word \+ ' Games'/);
});
