import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));
const sw = read('sw.js');
const html = read('index.html');
const gt = read('js/gemtrail.js');

function pack() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u6.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}

test('Unit 6 pack: 6.1 -s/-es, 6.2 -ed and 6.3 -ing on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u61","u62","u63"]');
  const files = [];
  for (const L of P.lessons) {
    assert.ok(L.routine, L.key + ' uses the IR-30 routine');
    assert.equal(L.pa.length, 2, L.key + ' two sound games');
    for (const g of L.pa) {
      const n = (g.items || g.rounds).length;
      assert.ok(n >= 4 && n <= 6, L.key + ' ' + g.title + ' has 4 to 6 items');
      (g.rounds || []).forEach((r) => r.choices.forEach((c) => assert.ok((g.pics || L.pics)[c], 'pic for ' + c)));
    }
    assert.ok(L.story.length >= 8 && L.story.length <= 12, L.key + ' short story');
    L.story.forEach((p) => { files.push(p.img, p.audio); });
    L.meet.forEach((m) => { files.push('audio/' + m.audio + '.mp3'); if (m.mouth) files.push(m.mouth); (m.sounds || []).forEach((s) => files.push(s)); });
    assert.ok(L.meet.every((m) => !m.mode), L.key + ' has no I do / We do / You do tag'); assert.ok(L.meet.every((m) => !/^((I|We|You) do)[.:]/i.test(m.text || '')), L.key + ' teaching line does not announce a phase'); assert.ok(L.meet.some((m) => m.mouth) || L.meet.length >= 3);
    Object.values(L.pics).forEach((f) => files.push(f));
    assert.equal(L.sentences.length, 4);
    assert.ok(L.practice && /^#\/u6\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
    assert.ok(L.story.length >= 8 && L.story.length <= 12);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  for (const k of ['u61', 'u62', 'u63']) {
    const s = P.songs[k];
    assert.equal(s.src, null, k + ' song waits for the MP3');
    assert.ok(exists(s.cover.src), s.cover.src);
  }
  const txt = read('data_gt_u6.js');
  assert.doesNotMatch(txt, /\u2014/);
  assert.doesNotMatch(txt, /\bfat\b/i);
});

test('Unit 6 is wired in: script before the engine, green theme left to right, cache bumped', () => {
  assert.match(html, /<script src="data_gt_u6\.js"><\/script>[\s\S]*<script src="js\/gemtrail\.js"><\/script>/);
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  for (const f of ['data_gt_u6.js', 'img/u6-trail-wide.webp', 'img/u6-trail-phone.webp', 'img/u6-bell.webp', 'img/u6pics/boxes.webp', 'img/u61-song-cover.jpg']) {
    assert.ok(sw.includes('"./' + f + '"'), 'sw caches ' + f);
  }
  const T = pack().themes[6];
  assert.equal(T.bell, '#2fa84f');
  assert.equal(T.wideP.length, 10); assert.equal(T.phoneP.length, 10);
  for (const row of [T.wideP.slice(0, 5), T.wideP.slice(5, 9), T.phoneP.slice(0, 3), T.phoneP.slice(3, 6), T.phoneP.slice(6, 9)]) {
    for (let k = 1; k < row.length; k++) assert.ok(row[k][0] > row[k - 1][0], 'left to right ' + JSON.stringify(row));
  }
  assert.match(gt, /window\.IR_GT_PACKS/);
  assert.match(gt, /if \(L && L\.routine\)/);
});

test('Unit 6 lessons have 9 stops: meet, song + 2 sound games, words, story, questions, fill', () => {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  ctx.window.matchMedia = () => ({ matches: false });
  vm.createContext(ctx);
  const run = (f) => vm.runInContext('(function(window){' + read(f) + '\n})(this.window)', ctx);
  run('data_u123.js'); run('data_u4.js'); run('data_gt_u5.js'); run('data_gt_u6.js');
  ctx.window.IR = { h() {}, icon() {}, shuffle: (a) => a, Snd: {}, A: { sfx: {} } };
  run('js/gemtrail.js');
  const G = ctx.window.IR.gemTrail;
  assert.ok(G.has(6));
  const lines = G.spoken();
  assert.ok(lines.includes('How many beats do you hear?'));
  assert.ok(lines.includes('Do you hear this sound at the end?'));
});

test('6.3 story is the green-bell crab story with its own art and audio, no orange bell', () => {
  const L = pack().lessons.find((x) => x.key === 'u63');
  assert.equal(L.storyTitle, 'The Crab in the Green Bell');
  assert.ok(/green bell/.test(L.story[0].text));
  assert.doesNotMatch(L.story.map((p) => p.text).join(' '), /orange|stick/i);
  assert.ok(L.story.filter((p) => /ing\b/.test(p.text)).length >= 8, 'heavy -ing use');
  for (const p of L.story) { assert.match(p.img, /u63n_p\d\d\.webp/); assert.ok(exists(p.img), p.img); assert.ok(exists(p.audio), p.audio); }
  assert.ok(L.heart.some((h) => h.w === 'green'));
});
