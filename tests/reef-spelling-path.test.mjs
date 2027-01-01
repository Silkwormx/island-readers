import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('Reef Spelling Path is a letter frame with a chunk box, not coral gates', () => {
  const js = read('js/spellgames.js');
  const css = read('spellgames.css');
  const reef = js.slice(js.indexOf('function reefPath'), js.indexOf('function buildStop'));
  assert.match(reef, /title: 'Reef Spelling Path'/);
  assert.match(reef, /Tap the missing spelling\./);
  assert.match(reef, /sg-letterframe/);
  assert.match(reef, /sg-chunkbox/);
  assert.match(reef, /K\.pic/);
  assert.match(reef, /sg-reefpath/);
  assert.doesNotMatch(reef, /sg-gate/);
  assert.doesNotMatch(js, /ART\.gate|coral gates/);
  assert.doesNotMatch(css, /\.sg-gate/);
  assert.match(css, /\.sg-chunkbox/);
  assert.match(reef, /wobble\(tile\)/);
  assert.match(reef, /fillBlank\(it\.answer\)/);
  assert.match(reef, /K\.sayText\(it\.word\)/);
  assert.match(reef, /sg-chunkbubble/);
  assert.match(reef, /is-flying/);
  assert.match(reef, /pointerdown/);
  assert.match(css, /sg-bubblebob/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /\.sg-chunkbubble\{animation:none/);
});

test('every trail build stop reaches Reef Spelling Path through spellGames.reefPath', () => {
  const games = read('js/spellgames.js');
  const u11 = read('js/u11trail.js');
  assert.match(games, /tidePool\(ctx, \(\) => reefPath\(ctx, \(\) => ctx\.next\(\)\)\)/);
  assert.match(games, /play\(ctx, 'trace'\)/);
  assert.match(games, /registerPlay\('build', buildStop\)/);
  assert.match(u11, /IR\.spellGames\.reefPath/);
});
