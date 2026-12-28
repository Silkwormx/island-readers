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
  vm.runInNewContext(read('data_gt_u15.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u15.js'), ctx);
  return ctx.window.IR_DATA_U15;
}

test('Unit 15 pack: u151, u152, u153 (oi/oy, ou as in out, ow as in cow) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u151","u152","u153"]');
  const files = [];
  for (const L of P.lessons) {
    assert.ok(L.routine, L.key + ' uses the IR-30 routine');
    assert.equal(L.pa.length, 2, L.key + ' two sound games');
    for (const g of L.pa) {
      const n = (g.items || g.rounds).length;
      assert.ok(n >= 4 && n <= 6, L.key + ' ' + g.title + ' has 4 to 6 items');
      (g.rounds || []).forEach((r) => r.choices.forEach((c) => assert.ok((g.pics || L.pics)[c], 'pic for ' + c)));
      (g.items || []).forEach((it) => {
        const src = (g.pics && g.pics[it.word]) || (L.pics && L.pics[it.word]);
        assert.ok(src && exists(src), L.key + ' ' + g.title + ' has a picture for ' + it.word);
      });
    }
    assert.equal(L.story.length, 6, L.key + ' six story pages');
    L.story.forEach((p) => { files.push(p.img, p.audio); });
    L.meet.forEach((m) => { files.push('audio/' + m.audio + '.mp3'); if (m.mouth) files.push(m.mouth); (m.sounds || []).forEach((s) => files.push(s)); });
    assert.ok(L.meet.every((m) => !m.mode), L.key + ' has no I do / We do / You do tag');
    assert.ok(L.meet.every((m) => !/^((I|We|You) do)[.:]/i.test(m.text || '')), L.key + ' teaching line does not announce a phase');
    Object.values(L.pics).forEach((f) => files.push(f));
    assert.equal(L.sentences.length, 4);
    assert.ok(L.practice && /^#\/u15\/u15\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  for (const k of ['u151', 'u152', 'u153']) {
    const s = P.songs[k];
    assert.equal(s.src, null, k + ' song waits for the MP3');
    assert.ok(exists(s.cover.src), s.cover.src);
  }
  for (const f of ['audio/snd/oi.mp3', 'audio/snd/ow.mp3', 'audio/ul_u15.mp3', 'unit15-songs.md']) assert.ok(exists(f), f);
  const txt = read('data_gt_u15.js') + read('data_u15.js') + read('unit15-songs.md');
  assert.doesNotMatch(txt, /\u2014/);
  assert.doesNotMatch(txt, /\bfat\b/i);
});

test('Unit 15 intro, lyrics and 15.2 stay ou-only (no ow-as-cow words)', () => {
  const P = pack();
  assert.equal(P.themes[15].intro, 'Unit 15. Sliding Vowels. Tap a lesson.');
  assert.doesNotMatch(P.themes[15].intro, /Tap Start/);
  const s151 = P.songs.u151.lyrics.map((row) => row.text).join('\n');
  const s152 = P.songs.u152.lyrics.map((row) => row.text).join('\n');
  const s153 = P.songs.u153.lyrics.map((row) => row.text).join('\n');
  assert.match(s151, /\/oi\//);
  assert.match(s151, /I dropped my coin in the soil by the boy/);
  assert.match(s152, /o-u says \/ow\//);
  assert.match(s152, /We found it at last on the arm of the couch/);
  assert.match(s153, /o-w says \/ow\//);
  assert.match(s153, /How now, brown cow|A brown cow howled in the middle of town/);
  const L2 = JSON.stringify(P.lessons.find((L) => L.key === 'u152')) + JSON.stringify(P.songs.u152) + JSON.stringify(P.ask.u152);
  for (const w of ['down', 'town', 'cow', 'howl', 'clown', 'crown', 'brown', 'owl', 'flower']) {
    assert.doesNotMatch(L2, new RegExp('\\b' + w + '\\b', 'i'), '15.2 should not teach ' + w);
  }
});

test('Unit 15 is wired in: scripts, yellow theme, the new swoop trail, cache bumped', () => {
  assert.match(html, /<script src="data_u15\.js"><\/script>/);
  assert.match(html, /<script src="data_gt_u15\.js"><\/script>[\s\S]*<script src="js\/gemtrail\.js"><\/script>/);
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail'/);
  for (const f of ['data_u15.js', 'data_gt_u15.js', 'img/u15-trail-wide.webp', 'img/u15-trail-phone.webp', 'img/u15-bell.webp', 'img/u15-hero.webp', 'img/u15pics/coin.webp', 'img/u151-song-cover.jpg', 'img/sky/stops/u15.webp', 'audio/ul_u15.mp3']) {
    assert.ok(exists(f), f);
    assert.ok(sw.includes('"./' + f + '"'), 'sw caches ' + f);
  }
  const T = pack().themes[15];
  assert.equal(T.bell, '#f2c21b');
  assert.equal(T.trail, 'swoop');
  assert.equal(T.wideP.length, 10); assert.equal(T.phoneP.length, 10);
  const W = T.wideP;
  assert.ok(W[9][1] < Math.min(...W.slice(0, 9).map((p) => p[1])), 'bells at the top');
  assert.match(gt, /swoop:\s*\{/);
  assert.match(gt, /15:\s*'swoop'/);
  assert.match(read('js/screens.js'), /yellow:\s*'#f2c21b'/);
  assert.match(read('js/unitlanding.js'), /15:\s*'img\/u15-hero\.webp'/);
});

test('Unit 15 older games, slides and printables: audio, 3 days, slides, PDFs', () => {
  const D = old();
  assert.equal(D.lessons.length, 3);
  const bare = (w) => String(w).toLowerCase().replace(/[^a-z]/g, '');
  for (const l of D.lessons) {
    assert.equal(l.days.length, 3, l.key);
    assert.equal(l.story.length, 6, l.key);
    assert.ok(exists('img/cover_' + l.key + '.webp'));
    for (const w of l.bellWords.concat(l.words)) assert.ok(exists('audio/w_' + bare(w) + '.mp3'), w);
    for (const m of l.meet) assert.ok(exists('audio/u1012_p_' + m.audio + '.mp3'), m.audio);
    for (const f of ['chant_' + l.key, 'p_fish_' + l.key, 'p_which_' + l.key, 'chain_' + l.key + '_a', 'chain_' + l.key + '_b']) assert.ok(exists('audio/u1012_' + f + '.mp3'), f);
    for (const ch of l.chains) for (let i = 1; i < ch.length; i++) assert.ok(exists('audio/chg_' + bare(ch[i - 1]) + '_' + bare(ch[i]) + '.mp3'));
    const man = JSON.parse(read('materials/unit15/slides/' + l.key + '/manifest.json'));
    const slides = man.slides || man;
    assert.ok(slides.length >= 20, l.key + ' slides');
    for (const d of [1, 2, 3]) assert.ok(exists('materials/unit15/Lesson' + l.n + '_Day' + d + '_Practice.pdf'), l.n + ' day ' + d);
  }
  assert.ok(exists('materials/unit15/Unit15_Independent_Worksheets.pdf'));
});

test('Unit 15 lessons have the 9 gem-trail stops and speak the routine', () => {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  ctx.window.matchMedia = () => ({ matches: false });
  vm.createContext(ctx);
  const run = (f) => vm.runInContext('(function(window){' + read(f) + '\n})(this.window)', ctx);
  run('data_u123.js'); run('data_u4.js'); run('data_gt_u15.js');
  ctx.window.IR = { h() {}, icon() {}, shuffle: (a) => a, Snd: {}, A: { sfx: {} } };
  run('js/gemtrail.js');
  const G = ctx.window.IR.gemTrail;
  assert.ok(G.has(15));
  const lines = G.spoken();
  assert.ok(lines.length > 20);
  assert.ok(!lines.some((l) => /^Listen\b/.test(l)), 'no line starts with Listen');
});
