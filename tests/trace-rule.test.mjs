import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('u5.2 and oi/oy build stops can open Trace and Build, and a wrong spelling shows the rule', () => {
  const swap = read('js/spellswap.js');
  const games = read('js/spellgames.js');
  assert.match(swap, /"u53":\{"words":\["have","give","love","glove","come","some","done","none"\]/);
  assert.match(swap, /"u151":\{"words":\["coin","boy","join","toy","soil","joy"\]/);
  assert.match(games, /IR\.spellSwap\.play\(ctx, 'trace'\)/);
  assert.match(swap, /status\.textContent = sortRule\(L\)/);
  assert.match(swap, /Listen again and try the other spelling/);
  assert.match(games, /Listen again\. Tap the sound that spells this part\./);
});
