/* Independent student placement test (#/placement). K-2 and older struggling readers can take it alone with headphones:
   every prompt is a pre-made Ava clip in audio/placement/ (Web Speech only if a clip fails to load), the student taps an answer,
   and feedback is always warm and neutral (never a red X, "wrong", or a live score).
   Adaptive: 8 skill bands from Foundations to Unit 22, 4 tap items each. A band is ready with 3 or 4 right.
   The test stops when a band is not ready, or when two bands in a row are shaky (exactly 2 right), so early readers never face
   words far above their level. A skip-ahead start that is not ready steps back one band at a time.
   The result saves to the active reader profile (IR.S().placement). Nothing is recorded or sent.
   The grown-up island hop stays at #/placement/grownup and the classic quick check at #/placement/classic. */
(function () {
  'use strict';
  const IR = window.IR; const { h, icon, Snd } = IR;
  const D = IR.placementStudentData; const E = IR.placementEngine;
  const FRILL = 'img/placement/frill.webp';
  const READY = 3;          /* 3 or 4 of 4: ready */

  /* ---------- audio ---------- */
  let token = 0;
  function hush() { token++; try { Snd.stop(); } catch (e) { /* */ } try { speechSynthesis.cancel(); } catch (e) { /* */ } }
  function tts(text) {
    return new Promise((resolve) => {
      try {
        if (!window.speechSynthesis) return resolve(false);
        const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.95;
        let done = false; const fin = () => { if (!done) { done = true; resolve(true); } };
        u.onend = u.onerror = fin; speechSynthesis.cancel(); speechSynthesis.speak(u);
        setTimeout(fin, 1500 + text.length * 90);
      } catch (e) { resolve(false); }
    });
  }
  /* Play an Ava clip; fall back to the device voice only if the MP3 fails. Resolves when done (or cancelled). */
  async function say(src, fallbackText) {
    hush(); const me = token;
    let ok = false;
    try { ok = await Snd.play(src, { manual: true }); } catch (e) { ok = false; }
    if (me !== token) return false;
    if (!ok && fallbackText) ok = await tts(fallbackText);
    return ok;
  }
  function chime() { try { new Audio(IR.A && IR.A.sfx ? IR.A.sfx.ding : 'audio/sfx_ding.mp3').play().catch(() => {}); } catch (e) { /* */ } }

  /* ---------- saved result (shared with the grown-up placement) ---------- */
  function savedRecord() { const s = IR.S(); return (s && s.placement) || null; }
  function saveRecord(rec) {
    const s = IR.S(); const prev = s.placement; const hist = (prev && prev.history) || [];
    if (prev && prev.start) hist.unshift({ at: prev.at, start: prev.start });
    rec.history = hist.slice(0, 5); s.placement = rec; IR.save();
  }
  const unitName = (n) => (E && E.unit ? E.unit(n).name : '');
  function startLabel(st) {
    if (!st) return '';
    if (st.team) return 'Foundations, Team ' + st.team;
    if (st.beyond) return 'Unit 22: ' + unitName(22) + ' (review)';
    return 'Unit ' + st.unit + ': ' + unitName(st.unit);
  }

  /* ---------- adaptive routing (pure) ----------
     bands: { [bandIndex]: { right, of, answers } }. Called after band `current` is finished.
     Returns { stop:true, reason } or { next:bandIndex, back:boolean }. */
  function route(bands, current, startBand) {
    const r = bands[current];
    const checked = (b) => Object.prototype.hasOwnProperty.call(bands, b);
    if (r.right < READY) {
      /* Not ready. If the band before it was never checked (skip ahead, or stepping back), check it first. */
      if (current > 0 && !checked(current - 1)) return { next: current - 1, back: true };
      return { stop: true, reason: 'band' };
    }
    /* Two shaky bands in a row (3 of 4 each, side by side): stop and firm them up. */
    if (r.right === READY && ((checked(current - 1) && bands[current - 1].right === READY) || (checked(current + 1) && bands[current + 1].right === READY))) return { stop: true, reason: 'shaky' };
    /* Ready: go on to the next band if it has not been checked. */
    if (current + 1 < D.BANDS.length && !checked(current + 1)) return { next: current + 1, back: false };
    return { stop: true, reason: 'finished' };
  }

  /* Recommended start from the band results. */
  function recommend(bands) {
    const idx = Object.keys(bands).map(Number).sort((a, b) => a - b);
    /* First checked band that is not ready (2 or fewer of 4). */
    for (const b of idx) if (bands[b].right < READY) return Object.assign({}, D.BANDS[b].start);
    /* Two shaky bands in a row (3 of 4 each): start at the first of them. */
    for (let k = 1; k < idx.length; k++) {
      const a = idx[k - 1], b = idx[k];
      if (b === a + 1 && bands[a].right === READY && bands[b].right === READY) return Object.assign({}, D.BANDS[a].start);
    }
    /* One shaky band (3 of 4) with no later band fully ready: start there to firm it up. */
    for (const b of idx) {
      if (bands[b].right === READY) {
        const later = idx.filter((x) => x > b);
        if (!later.length || later.some((x) => bands[x].right < 4)) return Object.assign({}, D.BANDS[b].start);
      }
    }
    const last = idx[idx.length - 1];
    if (last === D.BANDS.length - 1) return { unit: 22, beyond: true };
    return Object.assign({}, D.BANDS[last + 1].start);
  }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function render(app, openStart) {
    IR.newScreen(); hush();
    const root = h('div', { class: 'screen placement ipt' });
    app.append(root);
    const home = () => { hush(); location.hash = '#/home'; };

    function navPill(label, fn) {
      return h('button', { class: 'btn ipt-nav', type: 'button', onclick: fn }, label);
    }
    function show(opts, ...kids) {
      opts = opts || {};
      root.innerHTML = '';
      const bar = h('div', { class: 'ipt-top' }, navPill(opts.backLabel || 'Home', opts.back || home), opts.trail || h('span', { class: 'ipt-sp' }));
      root.append(bar, h('div', { class: 'ipt-main' + (opts.cls ? ' ' + opts.cls : '') }, ...kids.filter((k) => k != null && k !== false)));
      try { window.scrollTo(0, 0); } catch (e) { /* */ }
    }
    const go = (label, onclick, cls) => h('button', { class: 'btn big ipt-go' + (cls ? ' ' + cls : ''), type: 'button', onclick }, label);
    const plain = (label, onclick) => h('button', { class: 'btn big ipt-plain', type: 'button', onclick }, label);
    const frill = (cls) => h('img', { class: 'ipt-frill ' + (cls || ''), src: FRILL, alt: 'Frill the sea slug' });

    /* ---------- intro ---------- */
    function intro() {
      hush();
      const last = savedRecord();
      let startPick = 'begin';
      const picks = D.STARTS.map((s) => h('button', { class: 'ipt-pick', type: 'button', 'aria-pressed': s.id === 'begin' ? 'true' : 'false', 'data-start': s.id, onclick: (ev) => {
        startPick = s.id;
        picks.forEach((p) => p.setAttribute('aria-pressed', p === ev.currentTarget ? 'true' : 'false'));
      } }, s.label));
      show({},
        h('div', { class: 'ipt-introhead' }, frill('big'),
          h('div', { class: 'ipt-introtext' },
            h('h1', { class: 'ipt-title' }, 'Placement Test'),
            h('p', { class: 'ipt-lead' }, 'Listen and tap. Find the best place to start!'))),
        h('div', { class: 'ipt-startrow', role: 'group', 'aria-label': 'Where to start the test' }, ...picks),
        h('div', { class: 'ipt-row' }, go('Start', () => {
          const s = D.STARTS.filter((x) => x.id === startPick)[0] || D.STARTS[0];
          begin(s);
        }),
          last && last.start ? plain(last.kind === 'student' ? 'Last results' : 'Last summary', () => { if (last.kind === 'student') results(last); else location.hash = '#/placement/grownup'; }) : null),
        h('div', { class: 'ipt-grown' },
          h('p', null, h('b', null, 'For grown-ups: '), 'Students can take this test on their own with headphones. It usually takes 5 to 10 minutes. Answers are never marked wrong on screen. Results and a skill breakdown appear at the end.'),
          h('p', { class: 'ipt-links' },
            h('a', { href: '#/placement/grownup' }, 'Grown-up island hop (sit together)'),
            h('span', { 'aria-hidden': 'true' }, ' \u00b7 '),
            h('a', { href: '#/placement/classic' }, 'Classic quick check'))));
      say(D.audioFor('intro'), D.LINES.intro.join(' '));
    }

    /* ---------- test state ---------- */
    let st = null;
    function begin(s) {
      st = { at: new Date().toISOString(), startId: s.id, startBand: s.band, band: s.band, bands: {}, itemInBand: 0, order: [], done: 0, planned: 0 };
      st.planned = D.BANDS.length - s.band;
      const first = s.id === 'g1' ? 'start_g1' : s.id === 'g2' ? 'start_g2' : null;
      startBand(st.band, first);
    }
    function bandItems(b) { return D.ITEMS.filter((it) => it.band === b); }
    function startBand(b, preLine) {
      st.band = b; st.itemInBand = 0;
      st.bands[b] = { right: 0, of: 0, answers: [] };
      st.orders = bandItems(b).map((it) => shuffle(it.choices));   /* shuffle each item's own choices */
      if (preLine) say(D.audioFor(preLine), '').then(() => item());
      else item();
    }

    /* progress trail: one island per band; Frill sits on the current band. No scores shown. */
    function trail() {
      const total = D.BANDS.length;
      const ol = h('ol', { class: 'ipt-trail', 'aria-label': 'Placement trail' });
      for (let b = 0; b < total; b++) {
        const checked = st.bands[b] && st.bands[b].of >= 4;
        const now = b === st.band;
        const li = h('li', { class: (now ? 'now' : checked ? 'past' : 'later') },
          h('span', { class: 'ipt-isle', 'aria-hidden': 'true' }));
        if (now) li.append(h('img', { class: 'ipt-trailfrill', src: FRILL, alt: '' }));
        ol.append(li);
      }
      return h('div', { class: 'ipt-trailwrap' }, ol);
    }

    function speaker(fn) {
      return h('button', { class: 'ipt-hear', type: 'button', 'aria-label': 'Hear it again', onclick: fn }, icon('speaker'), h('span', { class: 'ipt-hearlbl' }, 'Hear it again'));
    }

    function item() {
      const items = bandItems(st.band);
      const it = items[st.itemInBand];
      const choices = st.orders[st.itemInBand];
      const play = () => say(D.audioFor(it.id), D.promptText(it));
      let picked = false;
      const tiles = choices.map((c) => h('button', { class: 'ipt-tile' + (it.type === 'missing' ? ' chunk' : ''), type: 'button', 'data-choice': c, onclick: (ev) => {
        if (picked) return; picked = true;
        ev.currentTarget.classList.add('chosen');
        answer(it, c, ev.currentTarget);
      } }, c));
      const stage = h('div', { class: 'ipt-stage ' + it.type });
      if (it.type === 'picture') stage.append(h('img', { class: 'ipt-pic', src: it.pic, alt: 'Picture' }));
      if (it.type === 'missing') stage.append(h('div', { class: 'ipt-gap', lang: 'en', 'aria-label': 'Word with a missing part' }, ...it.shown.split('').map((ch) => ch === '_' ? h('span', { class: 'ipt-blank' }, '') : h('span', null, ch))));
      if (it.type === 'listen') stage.append(frill('mid'));
      const praise = h('div', { class: 'ipt-praise', 'aria-live': 'polite' });
      st.praiseEl = praise;
      show({ backLabel: 'Home', back: home, trail: trail(), cls: 'item' },
        /* Voice-first: no written instruction line. Jenny's voice and the big speaker button carry the prompt. */
        h('div', { class: 'ipt-ask voicefirst' }, speaker(play)),
        stage,
        h('div', { class: 'ipt-tiles n' + choices.length }, ...tiles),
        praise);
      setTimeout(play, 300);
    }

    function answer(it, pick, tile) {
      const ok = pick === D.answerOf(it);
      const b = st.bands[st.band];
      b.of++; if (ok) b.right++;
      b.answers.push({ id: it.id, word: it.word, answer: D.answerOf(it), pick, ok });
      st.done++;
      hush(); chime();
      const p = D.PRAISE[st.done % D.PRAISE.length];
      if (st.praiseEl) st.praiseEl.textContent = p;
      say(D.audioFor('praise' + ((st.done % D.PRAISE.length) + 1)), p);
      setTimeout(() => next(), 1150);
    }

    function next() {
      st.itemInBand++;
      if (st.itemInBand < 4) return item();
      const r = route(st.bands, st.band, st.startBand);
      if (r.stop) return finish(r.reason);
      if (r.back) { st.planned++; return bridge('back', () => startBand(r.next)); }
      return bridge('next', () => startBand(r.next));
    }

    function bridge(kind, then) {
      show({ cls: 'bridge', trail: trail() }, frill('big cheer'),
        h('h1', { class: 'ipt-title' }, kind === 'back' ? 'Let\u2019s try some other words.' : 'Great work!'),
        h('p', { class: 'ipt-lead' }, 'Keep going along the islands.'),
        go('Next', () => then()));
      say(D.audioFor(kind), D.LINES[kind].join(' '));
    }

    function finish(reason) {
      const start = recommend(st.bands);
      const rec = { kind: 'student', at: st.at, start, startId: st.startId, startBand: st.startBand, reason, bands: st.bands };
      saveRecord(rec);
      show({ cls: 'bridge', noTrail: true }, frill('big cheer'),
        h('h1', { class: 'ipt-title' }, 'All done!'),
        h('p', { class: 'ipt-lead' }, 'Great reading today! Please show your grown-up.'),
        go('See results', () => results(rec)));
      say(D.audioFor('done'), D.LINES.done.join(' ')).then(() => { try { new Audio('audio/sfx_done.mp3').play().catch(() => {}); } catch (e) { /* */ } });
    }

    /* ---------- results (for the teacher or parent) ---------- */
    function bandStatus(rec, b) {
      const r = rec.bands[b];
      if (!r) return { text: b < rec.startBand ? 'Not checked (skipped ahead)' : 'Not checked (test stopped before this)', cls: 'none', right: null };
      const shaky = r.right === READY;   /* 3 of 4 */
      if (r.right >= 4) return { text: '4/4 Ready', cls: 'ready', right: r.right };
      if (shaky) return { text: '3/4 Almost ready', cls: 'almost', right: r.right };
      return { text: r.right + '/4 Start here', cls: 'start', right: r.right };
    }
    function summaryText(rec) {
      const lines = ['Island Readers placement test', 'Date: ' + new Date(rec.at).toLocaleDateString(), 'Start here: ' + startLabel(rec.start), ''];
      D.BANDS.forEach((B, b) => {
        const s = bandStatus(rec, b);
        const r = rec.bands[b];
        const missed = r ? r.answers.filter((a) => !a.ok).map((a) => a.word + ' (tapped ' + a.pick + ')') : [];
        lines.push(B.label + ' (' + B.sub + '): ' + s.text + (missed.length ? '. Missed: ' + missed.join(', ') : ''));
      });
      return lines.join('\n');
    }
    function results(rec) {
      hush();
      const s = rec.start;
      const pic = s.team ? h('div', { class: 'ipt-teampic' }, 'a m s t') : h('img', { class: 'ipt-unitpic', src: 'img/units/tile' + String(s.unit).padStart(2, '0') + '.webp', alt: '' });
      const line = s.beyond ? 'Every band was ready. Start with Unit 22 as a review, then enjoy reading stories.'
        : s.team ? 'Start with Foundations letter sounds and short words.'
        : 'This is the best place to begin learning.';
      const list = h('div', { class: 'ipt-bands' });
      D.BANDS.forEach((B, b) => {
        const bs = bandStatus(rec, b);
        const r = rec.bands[b];
        const det = h('details', { class: 'ipt-band ' + bs.cls });
        det.append(h('summary', null,
          h('span', { class: 'ipt-bandname' }, h('b', null, B.label), h('small', null, B.sub)),
          h('span', { class: 'ipt-bandres' }, bs.text)));
        if (r) {
          det.append(h('ul', { class: 'ipt-answers' }, ...r.answers.map((a) => h('li', null,
            h('span', { class: 'ipt-aw' }, a.word), h('span', { class: 'ipt-ap' }, a.ok ? 'Read correctly' : 'Tapped ' + a.pick)))));
        } else det.append(h('p', { class: 'ipt-fine' }, bs.text + '.'));
        list.append(det);
      });
      const note = h('p', { class: 'ipt-copied', 'aria-live': 'polite' });
      const sum = h('div', { class: 'ipt-sum' },
        h('p', { class: 'ipt-kicker' }, 'For the grown-up'),
        h('div', { class: 'ipt-start' }, pic, h('div', null, h('p', { class: 'ipt-kicker2' }, 'Start here'), h('h1', { class: 'ipt-title' }, startLabel(s)), h('p', { class: 'ipt-lead' }, line))),
        h('div', { class: 'ipt-row noprint' },
          go(s.team ? 'Go to Foundations' : 'Go to Unit ' + s.unit, () => { hush(); openStart(s); })),
        h('h2', { class: 'ipt-h2' }, 'Skill breakdown'),
        h('p', { class: 'ipt-fine' }, 'Tap a row to see each word. A band is ready with 3 or 4 of 4.'),
        list,
        h('div', { class: 'ipt-row noprint' },
          plain('Print summary', () => window.print()),
          plain('Copy summary', async () => {
            const t = summaryText(rec);
            try { await navigator.clipboard.writeText(t); note.textContent = 'Summary copied.'; }
            catch (e) { note.textContent = 'Copy is not available here. Use Print summary instead.'; }
          }),
          plain('Retake', () => intro())),
        note,
        h('p', { class: 'ipt-links noprint' }, h('a', { href: '#/placement/grownup' }, 'Grown-up island hop'), h('span', { 'aria-hidden': 'true' }, ' \u00b7 '), h('a', { href: '#/placement/classic' }, 'Classic quick check')));
      show({ cls: 'results', back: () => intro() }, sum);
    }

    intro();
  }
  IR.placementStudent = { render, route, recommend };
})();
