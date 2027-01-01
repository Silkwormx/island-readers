import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));

const ICONS = [
  'addend', 'bell', 'blend', 'bridge', 'build', 'case', 'catch', 'chain-end', 'chain',
  'check', 'choice', 'count', 'ending', 'feed', 'find', 'first', 'fish', 'flash',
  'hear', 'hunt', 'magic', 'matchword', 'pop', 'read', 'review', 'rhyme', 'scramble',
  'shortlong', 'sort', 'sound', 'storycheck', 'tapend', 'zip', 'flip', 'missing', 'trace'
];

test('every game icon file is a cream storybook SVG', () => {
  for (const name of ICONS) {
    const path = 'foundation/img/games/icons/' + name + '.svg';
    assert.ok(exists(path), path);
    const svg = read(path);
    assert.match(svg, /viewBox="0 0 64 64"/);
    assert.match(svg, /fill="#FFF1E2"/);
    assert.doesNotMatch(svg, /Pip|Gigi/);
  }
});

test('lesson cards, trail games, Foundations, and chest games map to descriptive icons', () => {
  const screens = read('js/screens.js');
  const gemtrail = read('js/gemtrail.js');
  const letters = read('js/foundation/letters.js');
  const chest = read('js/chest.js');
  assert.match(screens, /match: 'matchword\.svg'/);
  assert.match(screens, /which: 'choice\.svg'/);
  assert.match(screens, /sort: 'sort\.svg'/);
  assert.match(screens, /'Match the picture': 'matchword\.svg'/);
  assert.match(screens, /chain-end\.svg/);
  assert.match(gemtrail, /scramble: 'foundation\/img\/games\/icons\/scramble\.svg'/);
  assert.match(gemtrail, /feed: 'foundation\/img\/games\/icons\/zip\.svg'/);
  assert.match(gemtrail, /chain-end\.svg/);
  assert.match(letters, /match: 'foundation\/img\/games\/icons\/matchword\.svg'/);
  assert.match(chest, /foundation\/img\/games\/icons\/flip\.svg/);
  assert.match(chest, /foundation\/img\/games\/icons\/trace\.svg/);
  assert.match(chest, /class: 'chestgames'/);
  assert.match(chest, /class: 'chesttile'/);
  assert.doesNotMatch(chest, /stopcard gamestop/);
  assert.match(read('styles.css'), /\.chestgames\{[^}]*display:grid/);
  assert.match(read('styles.css'), /\.chesttile\{[^}]*aspect-ratio:1\/1/);
});

test('unit game cards use real game-screen thumbnails', () => {
  const gemtrail = read('js/gemtrail.js');
  for (const name of ['pics', 'sort', 'build', 'ask', 'fill']) {
    assert.ok(exists('img/game-thumbs/' + name + '.webp'), name);
    assert.match(gemtrail, new RegExp("img/game-thumbs/" + name + "\\.webp"));
  }
  assert.match(read('js/screens.js'), /img\/home-tiles\/word-games\.webp/);
});

test('service worker caches the redesigned game icons', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20270101board'/);
  for (const name of ICONS) {
    assert.ok(sw.includes('./foundation/img/games/icons/' + name + '.svg'), name);
  }
});
