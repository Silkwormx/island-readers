/* IR-33: every unit home page (Units 1-12) uses one shared landing renderer (approved mockup c7). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const exists = (f) => fs.existsSync(new URL('../' + f, import.meta.url));

test('one shared landing renderer is loaded and precached', () => {
  const html = read('index.html');
  const sw = read('sw.js');
  assert.match(html, /unitlanding\.css/);
  assert.ok(html.indexOf('js/gemtrail.js') < html.indexOf('js/unitlanding.js'));
  for (const f of ['./unitlanding.css', './js/unitlanding.js', './js/landinglines.js']) assert.ok(sw.includes(f), f);
  for (let u = 1; u <= 12; u++) { assert.ok(exists('audio/ul_u' + u + '.mp3'), 'ul_u' + u); assert.ok(sw.includes('./audio/ul_u' + u + '.mp3')); }
});

test('the landing follows c7: banner ribbon, tappable cards, bottom unit tiles, one materials button', () => {
  const ul = read('js/unitlanding.js');
  assert.match(ul, /IR\.unitLanding = function/);
  for (const c of ['ul-ribbon', 'ul-card', 'ul-gems', 'is-next', 'materialsButton']) assert.match(ul, new RegExp(c));
  assert.doesNotMatch(ul, /slidesPill|printPill|teacher-controls/);
  assert.match(ul, /sidebar\(u, null, 'home'\)/);
  assert.doesNotMatch(ul, /class: 'ul-strips'/);
  assert.doesNotMatch(ul, />\s*Start\s*</);
  assert.doesNotMatch(ul, /'Open'/);
  assert.doesNotMatch(ul, /\u2014/);
  /* Every lesson card art file is on disk. */
  for (const m of ul.matchAll(/'(img\/[\w-]+\.webp)'/g)) assert.ok(exists(m[1]), m[1]);
});

test('all unit root routes go through the shared landing, old pickers are gone', () => {
  const gt = read('js/gemtrail.js');
  assert.match(gt, /function opening\(app, u\) \{ unitLandingFor\(app, u\); \}/);
  assert.doesNotMatch(gt, /IR_GT_OLD_OPENING/);
  for (const f of ['js/u5.js', 'js/u6.js', 'js/u123.js', 'js/u789.js', 'js/u1012.js']) assert.match(read(f), /IR\.gemTrail\.opening\(app, /, f);
  assert.doesNotMatch(read('styles.css'), /lessontab:nth-child\(3\)\) \.uimg/);
});
