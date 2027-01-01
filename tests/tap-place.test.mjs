/* Tap to place is the only way to move a piece. A game must not require a drag. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

const GAME_FILES = [
  'js/board.js', 'js/spellswap.js', 'js/spellgames.js', 'js/u11trail.js', 'js/gemtrail.js',
  'js/u5.js', 'js/u6.js', 'js/u123.js', 'js/u789.js', 'js/u1012.js', 'js/lessons.js',
  'js/lessons2.js', 'js/nk_acts.js', 'js/foundation/letters.js', 'js/chest.js'
];

test('games do not require drag, HTML5 draggable, or a drag instruction', () => {
  for (const file of GAME_FILES) {
    const src = read(file);
    assert.equal(/draggable\s*[:=]\s*['"]?true/.test(src), false, file + ' sets draggable');
    assert.equal(src.includes('Tap or drag'), false, file + ' still says Tap or drag');
    assert.equal(src.includes('Drag the'), false, file + ' still says Drag the');
    assert.equal(src.includes('Drag to'), false, file + ' still says Drag to');
    assert.equal(src.includes("classList.add('dragging')"), false, file + ' still starts a drag');
    assert.equal(src.includes('is-dragging'), false, file + ' still starts a drag');
    if (file !== 'js/foundation/letters.js' && file !== 'js/chest.js') {
      assert.equal(src.includes('setPointerCapture'), false, file + ' still captures a pointer for drag');
    }
  }
  const board = read('js/board.js');
  assert.match(board, /slot\.addEventListener\('click'/);
  assert.match(board, /Tap-to-place/);
  const trace = read('js/spellswap.js');
  assert.match(trace, /Tap a letter, then tap its slot/);
  assert.match(trace, /tile\.addEventListener\('click'/);
  assert.doesNotMatch(trace, /pointermove/);
});
