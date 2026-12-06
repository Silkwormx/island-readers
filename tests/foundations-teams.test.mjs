import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

/* IR-35 overnight: Teams 2 to 7 on the gem trail, each built like the approved Team 1 trail. */
const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const exists = (p) => fs.existsSync(new URL(p, root));
const sw = read('sw.js');
function pack() {
  const ctx = { window: {} };
  ctx.window.window = ctx.window;
  vm.runInNewContext(read('data_gt_u0.js'), ctx);
  return ctx.window.IR_GT_PACKS[0];
}
const P = pack();
const TEAMS = ['a m s t', 'p f i n', 'o d c u', 'g b e k', 'h r l w', 'j y x q', 'v z'];
const teams = P.lessons.filter((L) => L.key !== 'u01');
const lower = (w) => String(w).toLowerCase();
const bare = (w) => lower(w).replace(/[^a-z]/g, '');

test('Teams 2 to 7: at least Team 2 is on its own trail', () => {
  assert.ok(teams.length >= 1);
  teams.forEach((L) => assert.equal(L.key, 'u0' + L.n));
});

for (const L of teams) {
  const n = Number(L.n);
  const taught = TEAMS.slice(0, n).join('').replace(/ /g, '');
  const hearts = L.heart.map((h) => h.w);
  const readable = (w) => { const b = bare(w); return !b || hearts.includes(b) || b === 'a' || L.newWords.includes(b) || [...b].every((c) => taught.includes(c)); };

  test('Team ' + n + ': same ten stops as Team 1, own letters, every file present', () => {
    assert.equal(JSON.stringify(L.stops.map((s) => s.id)), '["meet","song","build","pics","sort","chain","story","ask","fill"]');
    assert.equal(JSON.stringify(L.stops[1].beats), '["song","pa1","pa2"]');
    assert.equal(L.fmeet.map((m) => m.id).join(' '), TEAMS[n - 1]);
    const files = [];
    const used = new Set();
    L.fmeet.forEach((m) => {
      assert.equal(m.lines.length, 2);
      files.push(m.art, m.mouth);
      m.lines.forEach((ln) => { assert.ok(!used.has(ln.img), 'own picture per line'); used.add(ln.img); files.push(ln.img); });
      assert.ok(/^[A-Z]/.test(m.lines[0].text) && /[!.]$/.test(m.lines[0].text));
    });
    L.story.forEach((p) => files.push(p.img));
    Object.values(L.pics).forEach((f) => files.push(f));
    files.push(L.theme.wide, L.theme.phone);
    const liveSongs = { u02: 'Cowabunga', u04: 'Gee Says Guh', u05: 'Huff and Growl', u06: 'Jay Says Juh', u07: 'Vee and Zee' };
    if (liveSongs[L.key]) {
      const sg = P.songs[L.key];
      assert.equal(sg.src, 'audio/songs/' + L.key + '.mp3');
      assert.equal(sg.title, liveSongs[L.key]);
      assert.ok(!sg.cover, 'no cover thumbnail next to the letter row');
      files.push(sg.src);
      Object.values(sg.pics).forEach((pic) => files.push(pic.src));
    } else {
      files.push(P.songs[L.key].cover.src);
      assert.equal(P.songs[L.key].src, null, 'song placeholder');
      assert.equal(P.songs[L.key].title, 'The ' + TEAMS[n - 1] + ' Song');
    }
    for (const f of files) { assert.ok(exists(f), 'missing ' + f); assert.ok(sw.includes('"./' + f + '"'), 'sw caches ' + f); }
    assert.ok(P.teach[L.key].slides.endsWith('/g' + n));
    assert.ok(exists(P.teach[L.key].files[0].href));
  });

  test('Team ' + n + ': a picture for every item, same counts as Team 1 or more', () => {
    const has = (w) => assert.ok(L.pics[lower(w)] && exists(L.pics[lower(w)]), 'picture for ' + w);
    L.build.forEach((b) => has(b.word));
    L.picsList.forEach(has);
    L.fsort.forEach((s) => has(s.word));
    L.swaps.forEach((s) => { has(s.from); has(s.to); });
    L.bellWords.forEach(has);
    P.ask[L.key].forEach((q) => q.choices.forEach(has));
    L.pa[0].items.forEach((i) => has(i.word));
    L.pa[1].rounds.forEach((r) => r.choices.forEach(has));
    assert.ok(L.pa[0].items.length >= 8 && L.pa[1].rounds.length >= 8);
    assert.ok(L.build.length >= 6 && L.picsList.length >= 7 && L.sentences.length >= 5 && P.ask[L.key].length >= 3);
    assert.equal(L.story.length, 4);
    assert.equal(L.practice.length, 11);
    assert.ok(L.practice.every((x) => x.href.indexOf('#/foundation/letters/g' + n + '/play/') === 0));
    L.pa[1].rounds.forEach((r) => assert.equal(r.answer, r.choices[0]));
    L.pa[1].rounds.forEach((r) => { const s = r.say[0].match(/(\w)\.mp3$/)[1]; assert.equal(r.choices.filter((c) => c[0] === s).length, 1, 'one match per round'); });
    L.fsort.forEach((s) => assert.equal(s.word[0], s.bin));
  });

  test('Team ' + n + ': decodable with taught letters and heart words only', () => {
    const texts = [].concat(L.story.map((p) => p.text), L.sentences.map((s) => s.text), L.bellWords, L.build.map((b) => b.word),
      L.swaps.map((s) => s.from + ' ' + s.to), P.ask[L.key].map((q) => q.choices.join(' ')), P.ask[L.key].map((q) => q.line));
    texts.join(' ').split(/\s+/).forEach((w) => assert.ok(readable(w), 'Team ' + n + ' word not decodable yet: ' + w));
    L.swaps.forEach((s) => { const d = [...s.from].filter((c, i) => c !== s.to[i]).length; assert.ok(d <= 1 || s.line.startsWith('Take off') || s.line.startsWith('Add')); });
  });

  test('Team ' + n + ': own trail shape and scenery, no Frill, no banned text', () => {
    const others = teams.filter((x) => x !== L).map((x) => x.theme.trail);
    assert.ok(L.theme.trail !== 'eloop' && !others.includes(L.theme.trail), 'distinct path shape');
    assert.ok(read('js/gemtrail.js').includes(L.theme.trail + ': {'));
    assert.equal(L.theme.frillWide, null);
    const txt = JSON.stringify(L) + JSON.stringify(P.ask[L.key]) + JSON.stringify(P.songs[L.key].lyrics);
    assert.doesNotMatch(txt, /\u2014/);
    assert.doesNotMatch(txt, /\b(I do|We do|You do)\b/);
    assert.doesNotMatch(txt, /"Listen/);
  });
}

test('Landing: every built team card opens its own trail', () => {
  const cfg = { lessons: [] };
  P.landing(cfg, { lessonOf: (k) => P.lessons.find((x) => x.key === k), soundOff: () => true, gemsOf: () => [], total: 10 });
  assert.equal(cfg.lessons.length, 7);
  teams.forEach((L) => assert.equal(cfg.lessons[Number(L.n) - 1].href, '#/u0/' + L.key));
});

test('Draft lyrics for Teams 2 to 7 live in the notes, not in the app', () => {
  assert.ok(!exists('foundations_lyrics_teams2-7.md'));
});
