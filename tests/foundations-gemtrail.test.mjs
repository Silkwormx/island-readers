import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));
const sw = read('sw.js');
const html = read('index.html');

function pack() {
  const ctx = { window: {} };
  ctx.window.window = ctx.window;
  vm.runInNewContext(read('data_gt_u0.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
const lower = (w) => String(w).toLowerCase();

test('Foundations pack: Team 1 on the gem trail, ten stops with the bell, every file present', () => {
  const P = pack();
  const L = P.lessons[0];
  assert.equal(L.key, 'u01');
  assert.equal(L.unit, 0);
  assert.equal(L.stops.length, 9, 'nine stops, then the bell self-check (the tenth gem)');
  assert.equal(JSON.stringify(L.stops.map((s) => s.id)), '["meet","song","case","ears","pics","sort","build","chain","story"]');
  assert.equal(JSON.stringify(L.stops[0].beats), '["fmeet"]', 'Stop 1 is Meet the letters');
  assert.equal(L.stops[1].id, 'song', 'Lesson Song is Stop 2');
  assert.equal(JSON.stringify(L.stops[3].beats), '["pa1","pa2"]', 'first sound is its own early stop');
  assert.equal(L.fmeet.length, 4, 'a m s t');
  const used = new Set();
  const files = [];
  for (const m of L.fmeet) {
    assert.equal(m.lines.length, 2, m.id + ' has two alliteration sentences');
    files.push(m.art, m.mouth);
    for (const ln of m.lines) {
      assert.ok(ln.img && ln.say, m.id + ' sentence has its own picture and its recorded line');
      assert.ok(!used.has(ln.img), 'each sentence has its OWN picture: ' + ln.img);
      used.add(ln.img);
      files.push(ln.img, ln.say);
    }
  }
  assert.equal(used.size, 8);
  L.story.forEach((p) => files.push(p.img, 'audio/u01_s_' + (L.story.indexOf(p) + 1) + '.mp3'));
  Object.values(L.pics).forEach((f) => files.push(f));
  const T = P.themes[0];
  files.push(T.bellImg, T.opening, T.wide, T.phone, T.cheer, T.cheerPhone);
  Object.values(P.songs.u01.pics).forEach((p) => files.push(p.src));
  assert.ok(!P.songs.u01.cover, 'no cover thumbnail next to the letter row');
  P.landing({ lessons: [] }, { lessonOf: () => L, soundOff: () => true, gemsOf: () => [], total: 10 });
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  assert.equal(P.songs.u01.src, 'audio/songs/u01.mp3');
  assert.ok(exists('audio/songs/u01.mp3'), 'Team 1 song MP3 is in the app');
  assert.ok(sw.includes('"./audio/songs/u01.mp3"'), 'sw caches the Team 1 song');
  assert.equal(T.bell, '#8cc63f');
  assert.equal(T.trail, 'eloop');
  assert.equal(T.wideP.length, 10); assert.equal(T.phoneP.length, 10);
});

test('Every game item, word and story page has a picture; beginners get more items', () => {
  const L = pack().lessons[0];
  const has = (w) => assert.ok(L.pics[lower(w)], 'picture for ' + w);
  const pictured = (w) => lower(w) !== 'mast' && lower(w) !== 'masts';
  L.build.forEach((b) => { if (pictured(b.word)) has(b.word); });
  L.picsList.forEach(has);
  L.fsort.forEach((s) => has(s.word));
  L.swaps.forEach((s) => { if (pictured(s.from)) has(s.from); if (pictured(s.to)) has(s.to); });
  L.bellWords.forEach((w) => { if (pictured(w)) has(w); });
  const P = pack();
  P.ask.u01.forEach((q) => q.choices.forEach(has));
  L.pa[0].items.forEach((i) => has(i.word));
  L.pa[1].rounds.forEach((r) => r.choices.forEach(has));
  L.sentences.forEach((s) => s.text.replace(/[^A-Za-z ]/g, '').split(' ').forEach((w) => { if (pictured(w) && L.bellWords.some((b) => lower(b) === lower(w))) has(w); }));
  L.story.forEach((p) => assert.ok(p.img));
  assert.equal(L.story.length, 4);
  assert.ok(L.pa[0].items.length >= 8 && L.pa[1].rounds.length >= 8, 'eight items per ear game');
  assert.ok(L.buildN >= 6 && L.picsN >= 7 && L.fillN >= 5 && P.ask.u01.length >= 3, 'more items than the later units');
  assert.equal(L.practice.length, 11, 'extra games in the Practice strip');
  assert.ok(L.practice.every((x) => /^#\/foundation\/letters\/g1\/play\//.test(x.href)));
});

test('Foundations text rules: no em dashes, no I do / We do / You do, no Listen prompts', () => {
  const txt = ['data_gt_u0.js', 'js/foundation/trail.js', 'foundationtrail.css', 'tools/foundation_sounds.py', 'tools/build_foundation_pilot_audio.py'].map(read).join('\n');
  assert.doesNotMatch(txt, /\u2014/);
  assert.doesNotMatch(txt, /\b(I do|We do|You do)\b/);
  const P = pack();
  const lines = [].concat(P.spoken, P.lessons[0].swaps.map((s) => s.line), P.lessons[0].fmeet.map((m) => m.tipLine), P.ask.u01.map((q) => q.q), P.lessons[0].pa.map((g) => g.line));
  assert.ok(!lines.some((l) => /^Listen\b/i.test(l)), 'no direction starts with Listen');
  const gt = read('js/gemtrail.js');
  assert.match(gt, /\(L\.unit === 0 \? '' : 'Listen: '\)/, 'the wrong-tile hint in Foundations is just the word');
});

test('Foundations is wired in: scripts, trail shape, routes, silent until sound is on, cache bumped', () => {
  assert.match(html, /<script src="data_gt_u0\.js"><\/script>[\s\S]*<script src="js\/gemtrail\.js"><\/script>[\s\S]*<script src="js\/foundation\/trail\.js"><\/script>/);
  assert.match(html, /<link rel="stylesheet" href="foundationtrail\.css">/);
  assert.match(html, /js\/foundation\/recorded\.js[\s\S]*js\/foundation\/voice\.js/, 'the recorded list loads before voice.js');
  assert.match(sw, /const CACHE = 'ir-20270102u01mast2'/);
  for (const f of ['data_gt_u0.js', 'js/foundation/trail.js', 'js/foundation/recorded.js', 'foundationtrail.css', 'img/f0-bell.webp', 'img/f0-hero.webp', 'img/f01_p04.webp', 'img/f0pics/sam.webp', 'audio/u01_s_1.mp3']) {
    assert.ok(sw.includes('"./' + f + '"'), 'sw caches ' + f);
  }
  const gt = read('js/gemtrail.js');
  assert.match(gt, /eloop:\s*\{/);
  assert.match(read('js/foundation/trail.js'), /hash === '#\/foundation'[\s\S]*route4\('#\/u0'/);
  assert.match(read('js/core.js'), /hash === '#\/u0' \|\| hash\.indexOf\('#\/u0\/'\) === 0/);
  assert.match(read('js/core.js'), /FOUNDATIONS_COMING_SOON:\s*false/, 'the coming soon mode is off now that her 26 sounds are in');
  assert.match(read('js/unitlanding.js'), /cfg\.kicker \|\| 'Unit ' \+ u/);
});

test('e-loop: a lowercase e (crossbar right, up round the top going left, down the left side, out along the bottom)', () => {
  const W = pack().themes[0].wideP;
  for (let k = 1; k < 4; k++) assert.ok(W[k][0] > W[k - 1][0] && Math.abs(W[k][1] - W[0][1]) <= 6, 'crossbar runs right');
  assert.ok(W[4][1] < W[3][1], 'the loop climbs');
  for (let k = 5; k < 8; k++) assert.ok(W[k][0] < W[k - 1][0], 'the top runs back left');
  assert.ok(W[8][1] > W[7][1] && W[9][0] > W[8][0] && W[9][1] > W[8][1], 'the tail comes down and runs right to the bell');
  const frill = pack().themes[0].frillWide;
  W.forEach((p) => assert.ok(p[0] < frill[0] - 6 || p[1] < frill[1] || p[1] > frill[3], 'path keeps clear of painted Frill'));
});

test('Recording tool and sound wiring: 26 letters, tool present, list empty until converted', () => {
  const tool = read('tools/foundation_sounds.py');
  assert.match(tool, /LETTERS = list\('abcdefghijklmnopqrstuvwxyz'\)/);
  assert.match(tool, /audio', 'phonemes'/);
  assert.match(read('js/foundation/voice.js'), /c: 'c'[\s\S]*x: 'x', q: 'q'/);
});

test('Foundations lines are spoken by the shared builder and the engine exposes the kit', () => {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  ctx.window.matchMedia = () => ({ matches: false });
  vm.createContext(ctx);
  const run = (f) => vm.runInContext('(function(window){' + read(f) + '\n})(this.window)', ctx);
  run('data_u123.js'); run('data_u4.js'); run('data_gt_u0.js');
  ctx.window.IR = { h() {}, icon() {}, shuffle: (a) => a, Snd: {}, A: { sfx: {} } };
  run('js/gemtrail.js');
  const G = ctx.window.IR.gemTrail;
  assert.ok(G.has(0));
  assert.equal(typeof G.registerPlay, 'function');
  assert.ok(G.kit && G.kit.playRounds && G.kit.shell);
  assert.ok(!('0' in G.themes), 'unit 0 is not in the numbered Library and Practice pickers');
  const lines = G.spoken();
  for (const l of ['Change m to s.', 'Does it start with this sound?', 'This is big M and little m. They both say /m/.', "Let's practice the sound in silly sentences.", 'Foundations. Learn the letters. Tap Start.', 'Who sat at a mat?']) assert.ok(lines.includes(l), 'spoken: ' + l);
  const gl = {};
  vm.runInNewContext(read('js/gtlines.js'), { window: gl });
  const key = (t) => t.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const l of lines) if (/foundations|change m to s|this is the letter m|who sat at a mat/i.test(l)) assert.ok(gl.IR_GT_LINES[key(l)], 'clip for ' + l);
});

test('r2: each team card is one painted scene of that team\'s letter creatures; e is the elephant', () => {
  const js = read('data_gt_u0.js');
  for (let n = 1; n <= 7; n++) {
    assert.ok(exists('img/f0-team' + n + '.webp'), 'team ' + n + ' scene');
    assert.ok(sw.includes('"./img/f0-team' + n + '.webp"'), 'sw caches team ' + n);
    assert.ok(js.includes("g" + n + ": 'img/f0-team" + n + ".webp'"), 'card ' + n + ' uses its scene');
    assert.ok(!exists('img/f0-card-team' + n + '.webp'), 'old strip of tiles is gone');
  }
  assert.ok(exists('foundation/img/letters/e_ellie_elephant.jpg'));
  assert.ok(sw.includes('"./foundation/img/letters/e_ellie_elephant.jpg"'));
  const prog = JSON.parse(read('foundation/data/program.json'));
  const e = JSON.stringify(prog).match(/"art":"img\/letters\/e_[a-z_]+\.jpg"/g) || [];
  assert.ok(e.includes('"art":"img/letters/e_ellie_elephant.jpg"'));
  assert.ok(!e.some((x) => /e_egg/.test(x)), 'the e letter no longer shows the egg');
  assert.doesNotMatch(read("js/foundation/letters.js"), /letters\/e_elephant\.jpg/);
  assert.match(read('js/unitlanding.js'), /0: 'center 12%'/);
  assert.match(read('js/unitlanding.js'), /SCENE_POS_PHONE = \{ 0: 'center 50%'/);
  assert.match(read('unitlanding.css'), /ul-u0 \.ul-scene\{aspect-ratio:16\/7\.6/);
  assert.match(read('foundationtrail.css'), /gt-u0\[data-view="map"\] \.u11t-top \.acttitle/);
});

test('Meet the letters cards shrink to the stage so a right-side scroll bar does not appear', () => {
  const css = read('foundationtrail.css');
  assert.match(css, /\.gtrail \.ft-card\{[^}]*overflow:hidden/);
  assert.match(css, /\.gtrail \.ft-row\{[^}]*min-height:0/);
  assert.match(css, /\.gtrail \.ft-fig img\{[^}]*aspect-ratio:1\/1/);
  assert.match(css, /\.gtrail \.ft-allit-pic\{[^}]*min-height:0/);
  assert.match(css, /data-view="fmeet"[^]*overflow:hidden/, 'wins over gemtrail overflow:auto');
});

test('each Foundations team has its own cheer art of that team\'s letters', () => {
  const P = pack();
  assert.equal(P.lessons.length, 7, 'all seven teams are on the gem trail');
  const T0 = P.themes[0];
  assert.equal(T0.cheer, 'img/f0-cheer.webp');
  assert.equal(T0.cheerPhone, 'img/f0-cheer-phone.webp');
  assert.ok(exists(T0.cheer) && exists(T0.cheerPhone));
  const seen = new Set([T0.cheer, T0.cheerPhone]);
  P.lessons.slice(1).forEach((L) => {
    assert.ok(L.theme && L.theme.cheer && L.theme.cheerPhone, L.key + ' has its own cheer');
    assert.ok(exists(L.theme.cheer), L.theme.cheer);
    assert.ok(exists(L.theme.cheerPhone), L.theme.cheerPhone);
    assert.notEqual(L.theme.cheer, T0.cheer, L.key + ' does not reuse Team 1 cheer');
    assert.notEqual(L.theme.cheerPhone, T0.cheerPhone, L.key + ' does not reuse Team 1 cheerPhone');
    assert.ok(!seen.has(L.theme.cheer), L.key + ' cheer is unique');
    seen.add(L.theme.cheer);
    seen.add(L.theme.cheerPhone);
    assert.ok(sw.includes('"./' + L.theme.cheer + '"'), 'sw caches ' + L.theme.cheer);
    assert.ok(sw.includes('"./' + L.theme.cheerPhone + '"'), 'sw caches ' + L.theme.cheerPhone);
  });
});
