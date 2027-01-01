/* Every spelling sort uses key-word headings, empty tap boxes, and no picture on the word being sorted. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

function keyPlain(mark) {
  return String(mark || '').replace(/\[([^\]]+)\]|\{([^}]+)\}/g, (_, a, b) => String(a || b).replace(/\*$/, '')).replace(/\|/g, '');
}

test('sort stop uses the key-word slot board, and the sorted word has no picture', () => {
  const gt = read('js/gemtrail.js');
  const ss = read('js/spellswap.js');
  const css = read('spellswap.css');
  assert.match(gt, /sort\(ctx\) \{[\s\S]*IR\.spellSwap\.play\(ctx, 'sort'\)/);
  assert.match(ss, /function playSortBoard/);
  assert.match(ss, /ss-sortslot/);
  assert.match(ss, /Tap an empty box under the right sound/);
  assert.match(ss, /ss-keypic/);
  assert.match(ss, /ss-keyhear/);
  const board = ss.slice(ss.indexOf('function playSortBoard'), ss.indexOf('function play(ctx, forced, g)'));
  assert.equal(board.includes('ss-pic'), false);
  assert.equal(board.includes('ss-art'), false);
  assert.match(board, /speakerBtn/);
  assert.match(css, /\.ss-sortslot \{[^}]*min-height:3\.2rem/);
  assert.match(css, /\.ss-sortslot \{ min-height:3\.4rem/);
});

test('u151 is in the sort list, and no sort key word is also a word in that sort', () => {
  const ss = read('js/spellswap.js');
  assert.match(ss, /function keyForBin/);
  assert.match(ss, /u151/);
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u15.js'), ctx);
  const L = ctx.window.IR_GT_PACKS[0].lessons.filter((x) => x.key === 'u151')[0];
  assert.ok(L.sort.some((x) => x.word === 'boil'));
  const packed = ss.match(/const DATA = (\{.*?\});\n  const LINES/s);
  const data = JSON.parse(packed[1]);
  assert.ok(data.S.u151, 'u151 sort pack');
  for (const [key, spec] of Object.entries(data.S)) {
    const items = spec.items.map((x) => String(x[0]).toLowerCase());
    for (const bin of spec.bins) {
      const plain = keyPlain(bin[2] || '').toLowerCase();
      if (!plain) continue;
      assert.equal(items.includes(plain), false, key + ' key word ' + plain + ' is also a sort word');
    }
  }
  const sortWords = L.sort.map((x) => x.word.toLowerCase());
  assert.ok(sortWords.includes('boil'));
  assert.ok(sortWords.includes('oil'));
});
