import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const read = (rel) => fs.readFileSync(new URL(rel, root), 'utf8');

function loadData() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data.js'), ctx);
  return ctx.window.IR_DATA;
}

const KINDER = new Set('and away big blue can come down find for funny go help here i in is it jump little look make me my not one play red run said see the three to two up we where yellow you all am are at ate be black brown but came did do eat four get good have he into like must new no now on our out please pretty ran ride saw say she so soon that there they this too under want was well went what white who will with yes a'.split(' '));

test('eight heart word boxes total 500 unique words and keep boxes 1 to 4', () => {
  const D = loadData();
  const chest = read('js/chest.js');
  const screens = read('js/screens.js');
  const islands = read('js/islands.js');
  const home = read('hometiles.css');
  assert.equal(D.box1.slice(0, 3).join(','), 'about,after,an');
  assert.equal(D.box1[D.box1.length - 1], 'word');
  assert.equal(D.box4.includes("don't"), true);
  for (let n = 1; n <= 4; n++) assert.equal(D['box' + n].length, 50);
  for (let n = 5; n <= 8; n++) {
    assert.equal(D['box' + n].length, 75, 'box ' + n);
    assert.equal(new Set(D['box' + n]).size, 75);
    assert.equal(D['fillin' + n].length >= 8, true);
    assert.match(chest, new RegExp('make\\(' + n + ', D\\.box' + n));
  }
  const all = [];
  for (let n = 1; n <= 8; n++) all.push(...D['box' + n].map((w) => w.toLowerCase()));
  assert.equal(all.length, 500);
  assert.equal(new Set(all).size, 500);
  const early = new Set(all.slice(0, 200));
  const late = all.slice(200);
  late.forEach((w) => {
    assert.equal(early.has(w), false, w);
    assert.equal(KINDER.has(w), false, w);
  });
  assert.equal(screens.includes('Units 9 and 10 come later.'), false);
  assert.match(screens, /Units 1 to 10/);
  assert.match(screens, /Units 11 to 20/);
  assert.match(screens, /group\('Units 1 to 10', 1, 4\)/);
  assert.match(screens, /group\('Units 11 to 20', 5, 8\)/);
  assert.match(islands, /\+n >= 1 && \+n <= 8/);
  assert.match(home, /hwgroups/);
  assert.equal(home.includes('Units 9 and 10 come later'), false);
  const files = new Set();
  for (let n = 5; n <= 8; n++) {
    for (const w of D['box' + n]) files.add('audio/w_' + w + '.mp3');
    for (const it of D['fillin' + n]) {
      files.add('audio/sf_' + it.id + '.mp3');
      files.add('audio/sq_' + it.id + '.mp3');
      for (const w of it.choices.concat(it.ans)) {
        assert.equal(D['box' + n].includes(w), true, n + ' ' + w);
        files.add('audio/w_' + w + '.mp3');
      }
    }
  }
  const missing = [...files].filter((f) => !fs.existsSync(new URL(f, root)));
  assert.deepEqual(missing, []);
});
