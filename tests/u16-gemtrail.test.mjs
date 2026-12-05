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
  vm.runInNewContext(read('data_gt_u16.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
function old() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data_u16.js'), ctx);
  return ctx.window.IR_DATA_U16;
}

test('Unit 16 pack: u161, u162, u163 (ei/eigh, ew, ough) on the gem trail, every file present', () => {
  const P = pack();
  assert.equal(JSON.stringify(P.lessons.map((L) => L.key)), '["u161","u162","u163"]');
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
    assert.ok(L.practice && /^#\/u16\/u16\d\//.test(L.practice[0].href));
    assert.equal(P.ask[L.key].length, 2);
  }
  for (const f of files) assert.ok(exists(f), 'missing ' + f);
  const T = P.themes[16];
  assert.equal(T.name, 'Tricky Teams');
  assert.equal(T.intro, 'Unit 16. Tricky Teams. Tap a lesson.');
  assert.equal(T.trail, 'ridge');
  assert.equal(T.bell, '#2fa84f');
  assert.ok(T.intro.indexOf('Start') < 0);
  assert.ok(exists('img/u16-hero.webp'));
  assert.ok(exists('img/u16-trail-wide.webp'));
  assert.ok(exists('img/u16-trail-phone.webp'));
  assert.ok(exists('img/u16-cheer.webp'));
  assert.ok(exists('img/u16-cheer-phone.webp'));
  assert.ok(exists('img/u16-bell.webp'));
  for (const L of P.lessons) {
    const sg = P.songs[L.key];
    assert.equal(sg.src, null);
    assert.ok(sg.title);
    assert.ok(exists(sg.cover.src));
  }
});

test('Unit 16 old games pack has the same three lessons and no Listen openers on meet', () => {
  const D = old();
  assert.equal(JSON.stringify(D.lessons.map((L) => L.key)), '["u161","u162","u163"]');
  D.lessons.forEach((L) => {
    assert.ok(L.meet.every((m) => !m.mode));
    assert.ok(L.story.length === 6);
  });
});

test('Unit 16 trail shape ridge is registered and not swoop, saw, or zed', () => {
  assert.match(gt, /ridge:\s*\{/);
  assert.match(gt, /16:\s*'ridge'/);
  assert.doesNotMatch(gt, /16:\s*'swoop'/);
  assert.doesNotMatch(gt, /16:\s*'saw'/);
  assert.doesNotMatch(gt, /16:\s*'zed'/);
});
