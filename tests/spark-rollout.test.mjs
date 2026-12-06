import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(root + p, 'utf8');

/* SPARK rollout after the Unit 2 sample (Dec 7, 2026). Add each upgraded deck here. */
const DECKS = [
  { key: 'u62', dir: 'materials/unit6/slides/u62/', song: '#/u6/u62/trail/song', own: /On your own/ },
  ...['u11', 'u12', 'u13', 'u14'].map((k) => ({ key: k, dir: 'materials/unit1/slides/' + k + '/', song: '#/u1/' + k + '/trail/song', own: /Unit 1 independent workbook, page \d+/ })),
  ...['u31', 'u32'].map((k) => ({ key: k, dir: 'materials/unit3/slides/' + k + '/', song: '#/u3/' + k + '/trail/song', own: /Unit 3 independent workbook, page \d+/ }))
];

test('rolled-out SPARK decks: 3 days, SPARK order, notes, games, song stop, own practice', () => {
  for (const D of DECKS) {
    const man = JSON.parse(read(D.dir + 'manifest.json'));
    const key = D.key;
    assert.equal(man.format, 'spark', key);
    assert.equal(man.slides.length, man.count, key);
    assert.ok(man.days.length <= 3 && man.days.length >= 1, key + ' days');
    assert.equal(man.days[man.days.length - 1].end, man.count);
    let reveals = 0; let timers = 0; let songs = 0;
    man.slides.forEach((file, i) => {
      assert.ok(existsSync(root + D.dir + file), D.dir + file);
      const ex = man.extras[String(i + 1)];
      assert.ok(ex && ex.notes && ex.notes.length > 40, key + ' slide ' + (i + 1) + ' needs teacher notes');
      assert.ok(!/[\u2013\u2014]/.test(ex.notes), key + ' slide ' + (i + 1) + ' has a dash');
      if (ex.reveal) { reveals++; assert.ok(existsSync(root + D.dir + ex.reveal), D.dir + ex.reveal); }
      if (ex.timer) timers++;
      if (ex.link) { songs++; assert.equal(ex.link.href, D.song); }
    });
    assert.ok(reveals >= 4, key + ' reveals');
    assert.equal(timers, man.days.length, key + ' one Beat the Timer per day');
    assert.equal(songs, man.days.length, key + ' one Song Stop per day');
    for (const d of man.days) {
      const notes = man.slides.slice(d.start - 1, d.end).map((_, j) => man.extras[String(d.start + j)].notes);
      assert.ok(notes[0].startsWith('Set Up'), key + ' day ' + d.day + ' starts with Set Up');
      assert.ok(notes.some((n) => n.startsWith('Reflect') && D.own.test(n)), key + ' day ' + d.day + ' Reflect points to independent practice');
      assert.ok(notes[notes.length - 1].startsWith('Kudos'), key + ' day ' + d.day + ' ends with Kudos');
      assert.ok(notes.some((n) => /Error correction/.test(n)), key + ' day ' + d.day + ' error correction');
    }
  }
});

test('the slide player opens every rolled-out deck, and Song Stop links reach a song', () => {
  const s = read('js/screens.js');
  for (const D of DECKS) assert.ok(s.includes(D.key), D.key + ' is routed');
  assert.match(read('js/u11trail.js'), /rest === 'song'/);
  assert.match(read('js/gemtrail.js'), /beats \|\| \[\]\)\.indexOf\('song'\)/);
});
