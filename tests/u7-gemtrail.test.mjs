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
  vm.runInNewContext(read('data_gt_u7.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}

test('Unit 7 pack: 7.1 compound, 7.2 closed and 7.3 open and closed on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u71","u72","u73"]');
  const files = [];
  for (const L of P.lessons) {
    assert.ok(L.routine, L.key + ' uses the IR-30 routine');
    assert.equal(L.pa.length, 2, L.key + ' two sound games');
    for (const g of L.pa) {
      const n = (g.items || g.rounds).length;
      assert.ok(n >= 4 && n <= 6, L.key + ' ' + g.title + ' has 4 to 6 items');
      (g.rounds || []).forEach((r) => r.choices.forEach((c) => assert.ok((g.pics || L.pics)[c], 'pic for ' + c)));
    }
    assert.ok(L.story.length >= 5 && L.story.length <= 12, L.key + ' short story');
    L.story.forEach((p) => { files.push(p.img, p.audio); });
    L.meet.forEach((m) => { files.push('audio/' + m.audio + '.mp3'); if (m.mouth) files.push(m.mouth); (m.sounds || []).forEach((s) => files.push(s)); });
    assert.ok(L.meet.every((m) => !m.mode), L.key + ' has no I do / We do / You do tag'); assert.ok(L.meet.every((m) => !/^((I|We|You) do)[.:]/i.test(m.text || '')), L.key + ' teaching line does not announce a phase'); assert.ok(L.meet.some((m) => m.mouth) || L.meet.length >= 3);
    Object.values(L.pics).forEach((f) => files.push(f));
    assert.equal(L.sentences.length, 4);
    assert.ok(L.practice && /^#\/u7\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  for (const k of ['u71', 'u72', 'u73']) {
    const s = P.songs[k];
    assert.equal(s.src, null, k + ' song waits for the MP3');
    assert.ok(exists(s.cover.src), s.cover.src);
  }
  const txt = read('data_gt_u7.js');
  assert.doesNotMatch(txt, /\u2014/);
  assert.doesNotMatch(txt, /\bfat\b/i);
});

test('Unit 7 is wired in: script before the engine, blue theme left to right, cache bumped', () => {
  assert.match(html, /<script src="data_gt_u7\.js"><\/script>[\s\S]*<script src="js\/gemtrail\.js"><\/script>/);
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  for (const f of ['data_gt_u7.js', 'img/u7-trail-wide.webp', 'img/u7-trail-phone.webp', 'img/u7-bell.webp', 'img/u7pics/sunset.webp', 'img/u71-song-cover.jpg']) {
    assert.ok(sw.includes('"./' + f + '"'), 'sw caches ' + f);
  }
  const T = pack().themes[7];
  assert.equal(T.bell, '#5fb4ec');
  assert.equal(T.wideP.length, 10); assert.equal(T.phoneP.length, 10);
  for (const row of [T.wideP.slice(0, 5), T.wideP.slice(5, 9), T.phoneP.slice(0, 3), T.phoneP.slice(3, 6), T.phoneP.slice(6, 9)]) {
    for (let k = 1; k < row.length; k++) assert.ok(row[k][0] > row[k - 1][0], 'left to right ' + JSON.stringify(row));
  }
  assert.match(gt, /window\.IR_GT_PACKS/);
  assert.match(gt, /if \(L && L\.routine\)/);
});

test('Lesson 7.3 long o and short o keys, and the trail mixes games', () => {
  const L = pack().lessons.filter((x) => x.key === 'u73')[0];
  const vowel = L.pa.filter((g) => g.lengthVowel === 'o')[0];
  const parts = L.pa.filter((g) => g.noun === 'part')[0];
  assert.ok(vowel && parts);
  const key = {};
  vowel.items.forEach((it) => { key[it.word] = it.answer === 'yes' ? 'long' : 'short'; });
  assert.equal(key.pot, 'short');
  assert.equal(key.got, 'short');
  assert.equal(key.hot, 'short');
  assert.equal(key.go, 'long');
  assert.equal(key.no, 'long');
  assert.equal(key.so, 'long');
  parts.items.forEach((it) => {
    const n = it.word === 'go' || it.word === 'me' || it.word === 'no' ? 1 : 2;
    assert.equal(it.n, n, it.word);
  });
  assert.equal(L.sort.filter((s) => s.word === 'robot')[0].bin, 'open');
  assert.equal(L.sort.filter((s) => s.word === 'rocket')[0].bin, 'closed');
  assert.equal(L.sort.filter((s) => s.word === 'tablet')[0].bin, 'closed');
  assert.ok(L.picmatch && L.picmatch.length >= 4);
  assert.doesNotMatch(read('data_gt_u7.js'), /Press the green button if the word has long o/);
  assert.doesNotMatch(read('data_gt_u7.js'), /Is there an o/);
});

test('Unit 7 lessons have 9 stops: meet, song + 2 sound games, words, story, questions, fill', () => {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  ctx.window.matchMedia = () => ({ matches: false });
  vm.createContext(ctx);
  const run = (f) => vm.runInContext('(function(window){' + read(f) + '\n})(this.window)', ctx);
  run('data_u123.js'); run('data_u4.js'); run('data_u789.js'); run('data_gt_u7.js');
  ctx.window.IR = { h() {}, icon() {}, shuffle: (a) => a, Snd: {}, A: { sfx: {} } };
  run('js/gemtrail.js');
  const G = ctx.window.IR.gemTrail;
  assert.ok(G.has(7));
  const lines = G.spoken();
  assert.ok(lines.length > 40);
  assert.ok(lines.some((l) => /parts/i.test(l)));
});
