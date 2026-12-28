import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const gt = read('js/gemtrail.js');
const sw = read('sw.js');
const u11 = read('js/u11trail.js');

test('lesson 1.3 song is uncut, uses /e/ and /u/, and has a where-game', () => {
  assert.match(gt, /L\.key === 'u13'/);
  assert.match(gt, /name: 'Find the sounds', beats: \['meet', 'song', 'where'\]/);
  assert.match(gt, /audio\/songs\/u1_short_e_u\.mp3/);
  assert.match(gt, /foundation\/img\/mouths\/mouth_u_short\.jpg/);
  assert.match(gt, /cover: \{ src: 'foundation\/img\/objects\/pup\.jpg'/);
  assert.match(gt, /\/e\/, \/e\/, \/e\/! Like a wobbly egg!/);
  assert.match(gt, /\/u\/, \/u\/, \/u\/! Like a big tug, ugh!/);
  assert.match(gt, /A pup in a tub got stuck in the mud, \(\/u\/!\)/);
  assert.match(gt, /Ted the hen said, "Get the net!" \(\/e\/!\)/);
  assert.match(gt, /The pup got out, now that was fun!/);
  assert.doesNotMatch(gt, /Eh, eh, eh!/);
  assert.doesNotMatch(gt, /Uh, uh, uh!/);
  assert.match(gt, /word: 'egg'/);
  assert.match(gt, /word: 'Ed'/);
  assert.match(gt, /word: 'up'/);
  assert.match(gt, /word: 'bed'/);
  assert.match(gt, /word: 'bug'/);
  assert.match(gt, /word: 'mud'/);
  assert.match(gt, /Where is the short e sound, as in bed\?/);
  assert.match(gt, /Where is the short u sound, as in mud\?/);
  assert.match(sw, /const CACHE = 'ir-20261228chestfilter'/);
  assert.match(sw, /u1_short_e_u\.mp3/);
  const song = fs.readFileSync(new URL('../audio/songs/u1_short_e_u.mp3', import.meta.url));
  assert.ok(song.length > 900000, 'full uncut song should be the new file');
  assert.ok(fs.existsSync(new URL('../foundation/img/mouths/mouth_u_short.jpg', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../audio/w_ed.mp3', import.meta.url)));
});

test('all unit 1 song lyrics write isolated sounds as /a/ /i/ /o/ /e/ /u/', () => {
  assert.match(u11, /Open wide, say \/a\/! \(\/a\/!\)/);
  assert.match(gt, /I says \/i\/! \(\/i\/!\)/);
  assert.match(gt, /O says \/o\/! \(\/o\/!\)/);
  assert.match(gt, /\/e\/, \/e\/, \/e\/! Like a wobbly egg!/);
  assert.doesNotMatch(u11, /say aa! \(aa!\)/);
  assert.doesNotMatch(gt, /I says i! \(i!\)/);
});
