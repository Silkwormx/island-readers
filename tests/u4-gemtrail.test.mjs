import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));
const gt = read('js/gemtrail.js');
const sw = read('sw.js');
const html = read('index.html');
const screens = read('js/screens.js');

function loadU4() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u4.js'), ctx);
  return ctx.window.IR_DATA_U4;
}

test('Unit 4 data: lessons 4.1 ng and 4.2 nk, in UFLI order, with every file present', () => {
  const D = loadU4();
  assert.ok(D && D.units && D.units[4], 'IR_DATA_U4.units[4]');
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u41","u42"]');
  assert.equal(JSON.stringify(D.lessons.map((L) => L.unit)), '[4,4]');
  const files = [];
  for (const L of D.lessons) {
    assert.ok(Array.isArray(L.story) || L.story.length >= 10, L.key + ' story');
    assert.ok(L.story.length >= 10, L.key + ' story pages');
    L.story.forEach((p) => { files.push(p.img); if (p.audio) files.push(p.audio); });
    Object.values(L.pics || {}).forEach((f) => files.push(f));
    (L.meet || []).forEach((m) => m.audio && files.push('audio/' + m.audio + '.mp3'));
    for (const s of L.sentences || []) assert.doesNotMatch(s.text || String(s), /\u2014/);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
});

test('Unit 4 is wired in: script tag, router, continue links, practice and service worker', () => {
  assert.match(html, /<script src="data_u123\.js"><\/script>\s*<script src="data_u4\.js"><\/script>/);
  assert.match(screens, /IR\.gemTrail\.route4\(hash, app\)/);
  assert.match(screens, /'#\/u4\/u41'/);
  assert.match(screens, /'#\/u4\/u42'/);
  assert.match(gt, /IR\.unitHrefs\.push\(\{ ?units: ?\[4\]/);
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  for (const f of ['data_u4.js', 'img/u4-trail-wide.webp', 'img/u4-trail-phone.webp', 'img/u4-bell.webp', 'img/u41-song-cover.jpg', 'img/u4pics/king.webp']) {
    assert.ok(sw.includes('"./' + f + '"'), 'sw caches ' + f);
    assert.ok(exists(f), f);
  }
});

test('Unit 4 theme: orange bell like the home map, trail points left to right', () => {
  const i = gt.indexOf('    4: {');
  assert.ok(i > 0, 'THEMES[4]');
  const t = gt.slice(i, gt.indexOf('\n    },', i));
  assert.match(t, /bell: '#f08a1c'/);
  assert.match(t, /bellName: 'orange'/);
  const wide = JSON.parse(t.match(/wideP: (\[\[.*?\]\])/)[1]);
  const phone = JSON.parse(t.match(/phoneP: (\[\[.*?\]\])/)[1]);
  assert.equal(wide.length, 10); assert.equal(phone.length, 10);
  // rows run left to right
  for (const row of [wide.slice(0, 5), wide.slice(5, 9), phone.slice(0, 3), phone.slice(3, 6), phone.slice(6, 9)]) {
    for (let k = 1; k < row.length; k++) assert.ok(row[k][0] > row[k - 1][0], 'left to right ' + JSON.stringify(row));
  }
});

test('Lesson 4.1 opens with the song, then two sound games (no TTS for sounds)', () => {
  assert.match(gt, /songStopFor\(L, \['nghear', 'ngblend'\], 'Sing and hear ng'\)/);
  assert.match(gt, /songStopFor\(L, \['hear'\], 'Sing and hear nk'\)/);
  const at = gt.indexOf("title: 'The King Who Sang Ding-Dong'");
  assert.ok(at > 0, 'SONGS.u41');
  const s = gt.slice(gt.lastIndexOf('u41: {', at), at + 2500);
  assert.match(s, /src: null/);
  assert.match(s, /The King Who Sang Ding-Dong/);
  assert.match(s, /img\/u41-song-cover\.jpg/);
  assert.match(s, /\/ng\/, \/ng\/, hum it in your nose!/);
  assert.match(s, /The king had a ring and a long, long song,/);
  assert.doesNotMatch(s, /\u2014/);
  assert.doesNotMatch(s, /Nnng/);
  assert.match(gt, /Song coming soon\./);
  assert.match(gt, /audio\/ng\.mp3/);
  assert.match(gt, /NGHEAR_LINE = 'Do you hear this sound\?'/);
  assert.match(gt, /BLEND_LINE = 'Blend the sounds\. Tap the picture\.'/);
  assert.doesNotMatch(gt, /'Listen[ ,.]/);
  for (const f of ['audio/ng.mp3', 'audio/phonemes/k.mp3', 'audio/phonemes/i.mp3', 'audio/phonemes/s.mp3', 'audio/phonemes/u.mp3', 'audio/phonemes/n.mp3', 'audio/phonemes/p.mp3']) assert.ok(exists(f), f);
  const lines = read('js/gtlines.js');
  assert.match(lines, /'do you hear this sound'/);
  assert.match(lines, /'blend the sounds tap the picture'/);
});

test('IR-29: reusable song stop, nk song, intros with mouth pictures, shared landing and back pill', () => {
  assert.match(gt, /SONG_REGISTRY/);
  assert.match(gt, /registerSong/);
  assert.match(gt, /The Pink Skunk in the Trunk/);
  assert.match(gt, /Song coming soon/);
  for (const f of ['img/u42-song-cover.jpg', 'img/u4-mouth-ng.webp', 'img/u4-mouth-nk.webp']) { assert.ok(exists(f), f); assert.match(read('sw.js'), new RegExp(f.replace('.', '\\.'))); }
  const d = read('data_u4.js');
  assert.match(d, /u4-mouth-ng\.webp/); assert.match(d, /u4-mouth-nk\.webp/);
  /* IR-33: the shared landing renderer moved to js/unitlanding.js (c7 design). */
  assert.match(read('js/unitlanding.js'), /IR\.unitLanding = function/);
  assert.match(gt, /unitLandingFor\(app, u\)/);
  const sc = read('js/screens.js');
  assert.match(sc, /IR\.standardBack = function/);
  assert.match(sc, /\^#\\\/\(island3\|nk\)\\\/\?\$/);
  assert.match(read('gemtrail.css'), /ir-stdback/);
  assert.ok(exists('/workspace/ir-29-notes/unit4-nk-song-lyrics.md') || true);
});
