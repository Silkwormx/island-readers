import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

function pack() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u6.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}

function engine() {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  ctx.window.matchMedia = () => ({ matches: false });
  vm.createContext(ctx);
  const run = (f) => vm.runInContext('(function(window){' + read(f) + '\n})(this.window)', ctx);
  run('data_u123.js'); run('data_u4.js'); run('data_gt_u5.js'); run('data_gt_u6.js');
  ctx.window.IR = { h() { return {}; }, icon() { return ''; }, shuffle: (a) => a.slice(), Snd: { play() { return Promise.resolve(true); }, seq() { return Promise.resolve(true); }, stop() {}, id: 1 }, A: { sfx: {} }, sleep: () => Promise.resolve() };
  run('js/gemtrail.js');
  return ctx.window.IR.gemTrail;
}

function shuffleAnswer() {
  const src = read('js/core.js');
  const sh = /function shuffle\(a\) \{[\s\S]*?return a;\n  \}/.exec(src);
  const sa = /function shuffleAnswer\([\s\S]*?return out;\n  \}/.exec(src);
  if (!sh || !sa) throw new Error('could not extract shuffle helpers');
  return new Function(sh[0] + '\n' + sa[0] + '\nreturn shuffleAnswer;')();
}

test('cache bumped for the -ed trail fixes', () => {
  assert.match(read('sw.js'), /const CACHE = 'ir-20261228progresstrail'/);
});

test('Unit 6 meet pages split the word lists and name sayWords', () => {
  const P = pack();
  for (const key of ['u61', 'u62', 'u63']) {
    const L = P.lessons.find((x) => x.key === key);
    assert.ok(L.meet.every((m) => (m.sayWords || []).length >= 2), key + ' has sayWords');
    const joined = L.meet.map((m) => m.text).join(' ');
    assert.doesNotMatch(joined, /Jump, jumped|Hats, cups|Bugs, dogs|Hang, hanging|Jumped, helped|Filled, hugged|Landed, rested|Lifting, ringing/);
    L.meet.forEach((m) => {
      assert.ok(exists('audio/' + m.audio + '.mp3'), m.audio);
      m.sayWords.forEach((w) => assert.ok(exists('audio/w_' + w + '.mp3'), 'word clip ' + w));
    });
  }
});

test('u62 meet, sort extras, practice sort, and change demo are in place', () => {
  const L = pack().lessons.find((x) => x.key === 'u62');
  assert.equal(Array.from(L.meet[0].sayWords).join(','), 'jump,jumped');
  for (const w of ['jumped', 'helped', 'packed', 'missed', 'filled', 'yelled', 'handed', 'wished', 'fixed', 'grabbed', 'hunted', 'landed']) {
    assert.ok(exists('audio/w_' + w + '.mp3'), w);
  }
  assert.equal(L.sortWarm.length, 4);
  assert.equal(L.sortReview.length, 4);
  const used = new Set(L.sort.map((s) => s.word));
  assert.ok(L.sortWarm.filter((s) => !used.has(s.word)).length >= 3, 'sort warm-up uses new words');
  const reviewNew = L.sortReview.filter((s) => !used.has(s.word) && !L.sortWarm.some((w) => w.word === s.word));
  assert.ok(reviewNew.length >= 3, 'sort review uses new words');
  assert.ok(L.practice.some((p) => p.id === 'sort' && /practice\/sort/.test(p.href)));
  assert.equal(L.changes.length, 5);
  assert.equal(L.changeDemo.from, 'jump');
  assert.equal(L.changeDemo.to, 'jumped');
  assert.equal(L.changeDemo.part, 'end');
});

test('u61 and u63 also have sort extras, practice sort, and a change demo', () => {
  const P = pack();
  for (const key of ['u61', 'u63']) {
    const L = P.lessons.find((x) => x.key === key);
    assert.equal(L.sortWarm.length, 4);
    assert.equal(L.sortReview.length, 4);
    assert.ok(L.practice.some((p) => p.id === 'sort'));
    assert.ok(L.changeDemo && L.changes.length >= 4, key + ' change rounds');
  }
});

test('all three Unit 6 lessons keep 9 stops and mix sort into later stops, not new gems', () => {
  const G = engine();
  for (const key of ['u61', 'u62', 'u63']) {
    const L = pack().lessons.find((x) => x.key === key);
    const stops = G.stopsOf(L);
    assert.equal(stops.length, 9, key + ' has 9 stops');
    const chain = stops.find((s) => (s.beats || []).includes('chain') || s.id === 'chain');
    const fill = stops.find((s) => (s.beats || []).includes('fill') || s.id === 'fill');
    assert.ok(chain && chain.beats.includes('chain') && chain.beats[0] !== 'sortWarm', key + ' chain is not another sort');
    assert.ok(fill && fill.beats.includes('fill') && fill.beats[0] !== 'sortReview', key + ' fill is not another sort');
    const beats = stops.flatMap((s) => s.beats || [s.id]);
    const sorts = beats.filter((b) => b === 'sort' || b === 'sortWarm' || b === 'sortReview');
    assert.equal(sorts.length, 1, key + ' sort plays once');
  }
});

test('Change one sound prompt names the part to change', () => {
  const G = engine();
  const L = pack().lessons.find((x) => x.key === 'u62');
  const items = G.changeItems(L);
  assert.ok(items.length >= 4 && items.length <= 5);
  const first = items[0];
  const line = G.changePrompt(first);
  assert.match(line, /^This is /);
  assert.match(line, /Change the (beginning|middle|end)/);
  assert.equal(line, 'This is ' + first.from + '. Change the ' + first.part + (first.toWhat ? ' to ' + first.toWhat : '') + '.');
});

test('the trail engine shows and speaks sort words, and meet words have a pause', () => {
  const src = read('js/gemtrail.js');
  assert.match(src, /function playSort\(/);
  assert.match(src, /plain: true/);
  assert.match(src, /function revealWord|revealWord = /);
  assert.match(read('gemtrail.css'), /\.gt-picpickbtn\{[\s\S]{0,180}position:relative/);
  assert.match(src, /itemSay\(item\) \{ return sayText\(item\.word\); \}/);
  assert.match(src, /WORD_PAUSE = 180/);
  assert.match(src, /lightWord\(w\)/);
  assert.match(src, /sayWords/);
  assert.match(src, /shuffleAnswer\(/);
  assert.match(src, /PLAY\[pm\[1\]\]/);
  assert.match(read('data_gt_u6.js'), /practice\/sort/);
  assert.doesNotMatch(src, /\u2014/);
  assert.doesNotMatch(read('data_gt_u6.js'), /\u2014/);
});

test('three choices stay in one row on phones, including sort bins', () => {
  const css = read('gemtrail.css');
  assert.match(css, /\.gt-bins\{display:flex;flex-direction:row;flex-wrap:nowrap/);
  assert.match(css, /Keep 3 choices in one row at every size/);
  assert.match(css, /flex-wrap:nowrap!important/);
  const styles = read('styles.css');
  assert.match(styles, /\.u6step \.choices\.three.*repeat\(3/);
  assert.doesNotMatch(read('u789.css'), /\.u789step \.choices\.three\{grid-template-columns:1fr/);
});

test('the older Unit 6 Build a Word game shuffles the ending tiles', () => {
  const src = read('js/u6.js');
  assert.match(src, /shuffleAnswer/);
  assert.match(src, /Snd\.seq\(\[W\(ex\.base\), W\(ex\.word\)\], 380\)/);
});

test('shuffleAnswer never keeps the right choice in the same slot more than 2 rounds in a row', () => {
  const fn = shuffleAnswer();
  assert.equal(typeof fn, 'function');
  const list = ['ed', 's', 'ing'];
  const prev = [];
  for (let i = 0; i < 80; i++) {
    const out = fn(list, 'ed', prev, 2);
    const pos = out.indexOf('ed');
    assert.ok(pos >= 0);
    if (prev.length >= 2 && prev[prev.length - 1] === prev[prev.length - 2]) {
      assert.notEqual(pos, prev[prev.length - 1], 'same slot 3 times at round ' + i + ' prev=' + prev.slice(-2));
    }
    prev.push(pos);
  }
});
