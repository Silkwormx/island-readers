import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { test } from 'node:test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const exists = (p) => existsSync(join(ROOT, p));
const gt = read('js/gemtrail.js');

function pack() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_gt_u17.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u17.js'), ctx);
  return ctx.window.IR_DATA_U17;
}

test('Unit 17 pack: u171, u172 (soft c, soft g) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u171","u172"]');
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
    assert.ok(L.meet.every((m) => !/^Listen\b/i.test(m.text || '')), L.key + ' teaching line does not start with Listen');
    Object.values(L.pics).forEach((f) => files.push(f));
    assert.equal(L.sentences.length, 4);
    assert.ok(L.practice && /^#\/u17\/u17\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[17];
  assert.equal(T.name, 'Soft c and g');
  assert.equal(T.intro, 'Unit 17. Soft c and g. Tap a lesson.');
  assert.equal(T.trail, 'crescent');
  assert.equal(T.bell, '#5fb4ec');
  assert.ok(T.intro.indexOf('Start') < 0);
  assert.ok(exists('img/u17-hero.webp'));
  assert.ok(exists('img/u17-trail-wide.webp'));
  assert.ok(exists('img/u17-trail-phone.webp'));
  assert.ok(exists('img/u17-cheer.webp'));
  assert.ok(exists('img/u17-cheer-phone.webp'));
  assert.ok(exists('img/u17-bell.webp'));
  for (const L of P.lessons) {
    const sg = P.songs[L.key];
    assert.equal(sg.src, null);
    assert.ok(sg.title);
    assert.ok(exists(sg.cover.src));
  }
});

test('Unit 17 old games pack has the same two lessons and no Listen openers on meet', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u171","u172"]');
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
  });
});

test('Unit 17 trail shape crescent is registered and not swoop, saw, ridge, or zed', () => {
  assert.match(gt, /crescent:\s*\{/);
  assert.match(gt, /17:\s*'crescent'/);
  assert.doesNotMatch(gt, /17:\s*'swoop'/);
  assert.doesNotMatch(gt, /17:\s*'saw'/);
  assert.doesNotMatch(gt, /17:\s*'ridge'/);
  assert.doesNotMatch(gt, /17:\s*'zed'/);
});

test('Unit 17 Frill box covers her hem, and the walker hides when a stone sits at her feet', () => {
  const T = pack().themes[17];
  // Wide stop 1 is at her feet; the box must reach far enough left that a
  // generous hit test treats that stone as on Frill, so the walker hides.
  assert.ok(T.frillWide[0] <= 56, 'frillWide left edge covers the ice beside her');
  assert.ok(T.frillWide[1] <= 26);
  assert.ok(T.frillWide[2] >= 99);
  assert.ok(T.frillWide[3] >= 96);
  assert.ok(T.frillPhone[0] <= 50);
  assert.ok(T.frillPhone[3] >= 96);
  assert.match(gt, /if \(frill && boxHit\(stones\[i\], frill, 8\)\) return null;/);
  assert.match(gt, /if \(!p\) \{ marker.style.visibility = 'hidden'; return; \}/);
});

test('Unit 17 service worker cache is bumped', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail';/);
});
