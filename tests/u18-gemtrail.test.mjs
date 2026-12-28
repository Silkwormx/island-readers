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
  vm.runInNewContext(read('data_gt_u18.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u18.js'), ctx);
  return ctx.window.IR_DATA_U18;
}

test('Unit 18 pack: u181, u182 (kn wr, mb gn gh) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u181","u182"]');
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
    assert.ok(L.practice && /^#\/u18\/u18\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[18];
  assert.equal(T.name, 'Silent Letters');
  assert.equal(T.intro, 'Unit 18. Silent Letters. Tap a lesson.');
  assert.equal(T.trail, 'hook');
  assert.equal(T.bell, '#1f3f8f');
  assert.ok(T.intro.indexOf('Start') < 0);
  assert.ok(exists('img/u18-hero.webp'));
  assert.ok(exists('img/u18-trail-wide.webp'));
  assert.ok(exists('img/u18-trail-phone.webp'));
  assert.ok(exists('img/u18-cheer.webp'));
  assert.ok(exists('img/u18-cheer-phone.webp'));
  assert.ok(exists('img/u18-bell.webp'));
  for (const L of P.lessons) {
    const sg = P.songs[L.key];
    assert.equal(sg.src, null);
    assert.ok(sg.title);
    assert.ok(exists(sg.cover.src));
  }
});

test('Unit 18 old games pack has the same two lessons and no Listen openers on meet', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u181","u182"]');
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
  });
});

test('Unit 18 trail shape hook is registered and not swoop, saw, ridge, crescent, or zed', () => {
  assert.match(gt, /hook:\s*\{/);
  assert.match(gt, /18:\s*'hook'/);
  assert.doesNotMatch(gt, /18:\s*'swoop'/);
  assert.doesNotMatch(gt, /18:\s*'saw'/);
  assert.doesNotMatch(gt, /18:\s*'ridge'/);
  assert.doesNotMatch(gt, /18:\s*'crescent'/);
  assert.doesNotMatch(gt, /18:\s*'zed'/);
});

test('Unit 18 Frill stands in the open left of the hook, not on early stops', () => {
  const T = pack().themes[18];
  assert.ok(T.frillWide[0] <= 8);
  assert.ok(T.frillWide[2] <= 50, 'Frill stays in the open left of the hook');
  assert.ok(T.frillPhone[2] <= 52);
  assert.match(gt, /if \(frill && boxHit\(stones\[i\], frill, 8\)\) return null;/);
  assert.match(gt, /if \(!p\) \{ marker.style.visibility = 'hidden'; return; \}/);
});

test('Unit 18 service worker cache is bumped', () => {
  const sw = read('sw.js');
  assert.match(sw, /const CACHE = 'ir-20261228progresstrail';/);
});

test('Unit 18 songs have no audio yet and use the approved titles', () => {
  const P = pack();
  assert.equal(P.songs.u181.title, 'The Wrong Knot');
  assert.equal(P.songs.u182.title, 'The Climbing Lamb');
  assert.equal(P.songs.u181.src, null);
  assert.equal(P.songs.u182.src, null);
});

test('Unit 18 mini walker hides at phone stop 1 beside painted Zip, and the hook ends at the bells', () => {
  const T = pack().themes[18];
  assert.equal(T.zipPhone.length, 4);
  assert.equal(T.zipWide.length, 4);
  assert.match(gt, /const zb = isWide \? T\.zipWide : T\.zipPhone;/);
  assert.match(gt, /if \(zipArt && boxHit\(stones\[i\], zipArt, 8\)\) return null;/);
  const z = { x0: T.zipPhone[0], y0: T.zipPhone[1], x1: T.zipPhone[2], y1: T.zipPhone[3] };
  const m = /hook:\s*\{[^}]*phone:\s*(\[\[[^\n]*?\]\]),\s*\n\s*wide:\s*(\[\[.*?\]\])/s.exec(gt);
  assert.ok(m, 'hook points found');
  const phone = JSON.parse(m[1]);
  const s1 = phone[0], r = 4.6;
  assert.ok(s1[0] - r < z.x1 + 8 && s1[1] + r > z.y0 - 8, 'stop 1 sits beside painted Zip, so the walker hides there');
  assert.equal(phone.length, 10);
  assert.equal(JSON.parse(m[2]).length, 10);
});

test('Unit 18 bell art has a transparent background like the other bells', () => {
  const b = readFileSync(join(ROOT, 'img/u18-bell.webp'));
  assert.equal(b.toString('ascii', 0, 4), 'RIFF');
  assert.ok(b.includes(Buffer.from('ALPH')) || b.includes(Buffer.from('VP8L')), 'bell webp has alpha');
});
