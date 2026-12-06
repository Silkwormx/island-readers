import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(root + p, 'utf8');

test('Unit 2 SPARK decks: 3 days, notes on every slide, reveals, timers, song stop', () => {
  for (const key of ['u21', 'u22', 'u23', 'u24']) {
    const dir = 'materials/unit2/slides/' + key + '/';
    const man = JSON.parse(read(dir + 'manifest.json'));
    assert.equal(man.format, 'spark', key);
    assert.equal(man.slides.length, man.count, key);
    assert.ok(man.days.length <= 3 && man.days.length >= 1, key + ' days');
    assert.equal(man.days[0].start, 1);
    assert.equal(man.days[man.days.length - 1].end, man.count);
    let reveals = 0; let timers = 0; let songs = 0;
    man.slides.forEach((file, i) => {
      assert.ok(existsSync(root + dir + file), dir + file);
      const ex = man.extras[String(i + 1)];
      assert.ok(ex && ex.notes && ex.notes.length > 40, key + ' slide ' + (i + 1) + ' needs teacher notes');
      assert.ok(!/[\u2013\u2014]/.test(ex.notes), key + ' slide ' + (i + 1) + ' has a dash');
      if (ex.reveal) { reveals++; assert.ok(existsSync(root + dir + ex.reveal), dir + ex.reveal); }
      if (ex.timer) { timers++; assert.ok(ex.timer >= 10 && ex.timer <= 60); }
      if (ex.link) { songs++; assert.equal(ex.link.href, '#/u2/' + key + '/trail/song'); }
    });
    assert.ok(reveals >= 4, key + ' reveals');
    assert.equal(timers, man.days.length, key + ' one Beat the Timer per day');
    assert.equal(songs, man.days.length, key + ' one Song Stop per day');
    for (const d of man.days) {
      const notes = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)].notes);
      assert.ok(notes[0].startsWith('Set Up'), key + ' day ' + d.day + ' starts with Set Up');
      assert.ok(notes.some((n) => n.startsWith('Reflect') && /workbook, page \d+/.test(n)), key + ' day ' + d.day + ' Reflect points to the workbook');
      assert.ok(notes[notes.length - 1].startsWith('Kudos'), key + ' day ' + d.day + ' ends with Kudos');
      assert.ok(notes.some((n) => /Error correction/.test(n)), key + ' day ' + d.day + ' error correction');
    }
  }
});

test('slide player reads SPARK extras and the trail has a song route', () => {
  const s = read('js/screens.js');
  for (const bit of ['man.extras', 'slide-reveal', 'slide-notesbtn', 'slide-timer', 'slide-link', 'prefers-reduced-motion']) assert.ok(s.includes(bit), bit);
  const g = read('js/gemtrail.js');
  assert.match(g, /t === 'song'/);
  const css = read('styles.css');
  assert.match(css, /\.slide-notes\{/);
  assert.match(css, /@media \(prefers-reduced-motion:reduce\)\{\.slide-img\.fx-pop/);
});
