/* IR-143: Faded-Trace Sound-Box Spelling.
   Science of Reading spelling practice with Elkonin sound boxes (one box per sound).
   Three fading steps: 1 Full Trace (soft ghost letters in every box), 2 Light Trace (only the first sound shows),
   3 Independent (clean blank boxes). The child taps grapheme tiles in order.
   A wrong tile only wiggles and a soft hint plays. A wrong spelling is never locked into a box, so K-2 kids never see a misspelling.
   Routes: #/trace (level picker inside), #/trace/<unit>. Also reachable as #/trace/<unit>/<lesson> so a trail lesson can link to it.
   Individual results are saved only in Student Mode (never from Teacher Mode smart board use). */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd, A, shuffle } = IR;
  const isTeacher = () => !!(IR.teacherMode && IR.teacherMode.isOn && IR.teacherMode.isOn());
  const SB = () => IR.soundBoard || {};

  /* word, picture, graphemes (one per sound), unit that teaches every spelling in the word */
  const W = (w, pic, parts, u) => ({ w, pic, parts, u });
  const WORDS = [
    W('cat', 'img/u1pics/cat.webp', ['c', 'a', 't'], 1), W('map', 'img/u1pics/map.webp', ['m', 'a', 'p'], 1),
    W('pig', 'img/u1pics/pig.webp', ['p', 'i', 'g'], 1), W('sun', 'foundation/img/objects/sun.jpg', ['s', 'u', 'n'], 1),
    W('hen', 'foundation/img/objects/hen.jpg', ['h', 'e', 'n'], 1), W('dog', 'img/f0pics/dog.webp', ['d', 'o', 'g'], 1),
    W('bed', 'foundation/img/objects/bed.jpg', ['b', 'e', 'd'], 1), W('cup', 'foundation/img/objects/cup.jpg', ['c', 'u', 'p'], 1),
    W('hat', 'foundation/img/objects/hat.jpg', ['h', 'a', 't'], 1), W('bag', 'foundation/img/objects/bag.jpg', ['b', 'a', 'g'], 1),
    W('log', 'foundation/img/objects/log.jpg', ['l', 'o', 'g'], 1), W('fox', 'foundation/img/objects/fox.jpg', ['f', 'o', 'x'], 1),
    W('bell', 'img/u1pics/bell.webp', ['b', 'e', 'll'], 1), W('doll', 'img/u1pics/doll.webp', ['d', 'o', 'll'], 1),
    W('frog', 'img/u2pics/frog.webp', ['f', 'r', 'o', 'g'], 2), W('flag', 'img/u2pics/flag.webp', ['f', 'l', 'a', 'g'], 2),
    W('crab', 'img/u2pics/crab.webp', ['c', 'r', 'a', 'b'], 2), W('drum', 'img/u2pics/drum.webp', ['d', 'r', 'u', 'm'], 2),
    W('nest', 'img/u2pics/nest.webp', ['n', 'e', 's', 't'], 2), W('lamp', 'img/u2pics/lamp.webp', ['l', 'a', 'm', 'p'], 2),
    W('hand', 'img/u2pics/hand.webp', ['h', 'a', 'n', 'd'], 2), W('sled', 'img/u2pics/sled.webp', ['s', 'l', 'e', 'd'], 2),
    W('ship', 'img/u3pics/ship.webp', ['sh', 'i', 'p'], 3), W('fish', 'img/u3pics/fish.webp', ['f', 'i', 'sh'], 3),
    W('duck', 'img/u3pics/duck.webp', ['d', 'u', 'ck'], 3), W('sock', 'img/u3pics/sock.webp', ['s', 'o', 'ck'], 3),
    W('rock', 'img/u3pics/rock.webp', ['r', 'o', 'ck'], 3), W('bath', 'img/u3pics/bath.webp', ['b', 'a', 'th'], 3),
    W('shell', 'img/u3pics/shell.webp', ['sh', 'e', 'll'], 3), W('moth', 'img/u3pics/moth.webp', ['m', 'o', 'th'], 3),
    W('king', 'img/u4pics/king.webp', ['k', 'i', 'ng'], 4), W('ring', 'img/u4pics/ring.webp', ['r', 'i', 'ng'], 4),
    W('song', 'img/u4pics/song.webp', ['s', 'o', 'ng'], 4), W('sink', 'img/u4pics/sink.webp', ['s', 'i', 'nk'], 4),
    W('wing', 'img/u4pics/wing.webp', ['w', 'i', 'ng'], 4),
    W('kite', 'img/u5pics/kite.webp', ['k', 'i_e', 't', 'e'], 5), W('bone', 'img/u5pics/bone.webp', ['b', 'o_e', 'n', 'e'], 5),
    W('cane', 'img/u5pics/cane.webp', ['c', 'a_e', 'n', 'e'], 5), W('rope', 'img/u6pics/rope.webp', ['r', 'o_e', 'p', 'e'], 5),
    W('match', 'img/u8pics/match.webp', ['m', 'a', 'tch'], 8), W('bridge', 'img/u8pics/bridge.webp', ['b', 'r', 'i', 'dge'], 8),
    W('shark', 'img/u9pics/shark.webp', ['sh', 'ar', 'k'], 9), W('corn', 'img/u9pics/corn.webp', ['c', 'or', 'n'], 9),
    W('bird', 'img/u9pics/bird.webp', ['b', 'ir', 'd'], 9), W('girl', 'img/u9pics/girl.webp', ['g', 'ir', 'l'], 9),
    W('chair', 'img/u10pics/chair.webp', ['ch', 'air'], 10),
    W('rain', 'img/u11pics/rain.webp', ['r', 'ai', 'n'], 11), W('leaf', 'img/u11pics/leaf.webp', ['l', 'ea', 'f'], 11),
    W('bee', 'img/u11pics/bee.webp', ['b', 'ee'], 11),
    W('boat', 'img/u12pics/boat.webp', ['b', 'oa', 't'], 12), W('pie', 'img/u12pics/pie.webp', ['p', 'ie'], 12),
    W('moon', 'img/u13pics/moon.webp', ['m', 'oo', 'n'], 13), W('book', 'img/u13pics/book.webp', ['b', 'oo ', 'k'], 13),
    W('saw', 'img/u14pics/saw.webp', ['s', 'aw'], 14), W('coin', 'img/u15pics/coin.webp', ['c', 'oi', 'n'], 15)
  ];
  const LEVELS = [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15];
  const STEPS = [
    { id: 'full', name: 'Full Trace', hint: 'Trace the soft letters.' },
    { id: 'light', name: 'Light Trace', hint: 'The first sound is your hint.' },
    { id: 'solo', name: 'Sound Boxes', hint: 'Map each sound to its box.' }
  ];
  const ROUNDS = 6; /* 2 rounds per step */

  const shown = (g) => g.trim().replace('_', '');
  function boxLabel(g) {
    /* silent e is its own last box and is drawn with a small line under it */
    return g;
  }
  function playClip(src) {
    Snd.manual = true;
    const p = Snd.play(src, { manual: true });
    Snd.manual = false;
    return Promise.resolve(p);
  }
  function sayWord(w) { return SB().sayWord ? SB().sayWord(w) : playClip(A.word(w)); }
  function playSound(g) { return SB().playSound ? SB().playSound(g) : Promise.resolve(false); }

  function pool(level) {
    let list = WORDS.filter((x) => x.u <= level);
    const focus = WORDS.filter((x) => x.u === level);
    if (focus.length >= 3) list = focus.concat(list.filter((x) => x.u < level).slice(0, 4));
    return list;
  }

  /* ---------- saved results: Student Mode only ---------- */
  const KEY = 'ir_faded_trace_v1';
  function saveResult(level, firstTry, total) {
    if (isTeacher()) return;
    try {
      const all = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
      const r = all[level] || { plays: 0, best: 0, of: total };
      r.plays++; r.best = Math.max(r.best || 0, firstTry); r.of = total; r.last = firstTry; r.at = new Date().toISOString();
      all[level] = r;
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) { /* storage blocked */ }
  }

  function topBar(label, go) {
    return h('div', { class: 'sb-top' },
      h('button', { class: 'sb-back', type: 'button', 'aria-label': label, onclick: () => { Snd.stop(); go(); } },
        h('span', { 'aria-hidden': 'true' }, '\u2039'), h('span', null, label)));
  }
  function page(cls, ...kids) {
    IR.newScreen();
    const app = document.getElementById('app');
    app.innerHTML = '';
    const scr = h('div', { class: 'screen sb-screen ft-screen ' + cls }, h('div', { class: 'sb-wrap' }, ...kids));
    app.append(scr);
    return scr;
  }

  function picker(level) {
    const grid = h('div', { class: 'ft-levels' });
    LEVELS.forEach((u) => {
      const name = (SB().UNIT_NAMES || {})[u] || '';
      grid.append(h('button', { class: 'ft-level' + (u === level ? ' is-on' : ''), type: 'button', onclick: () => { location.hash = '#/trace/' + u; } },
        h('b', null, 'Unit ' + u), h('span', null, name)));
    });
    page('ft-pick',
      topBar('Home', () => { location.hash = '#/home'; }),
      h('header', { class: 'sb-head' }, h('p', { class: 'sb-kicker' }, 'Sound boxes'), h('h1', null, 'Trace and Spell')),
      h('p', { class: 'sb-note' }, 'Pick a unit. Words use only sounds taught up to that unit.'),
      grid);
  }

  function game(level, backHash) {
    const words = shuffle(pool(level)).slice(0, ROUNDS);
    while (words.length < ROUNDS) words.push(shuffle(pool(level))[0]);
    let round = 0, firstTry = 0, missedThis = false, pos = 0, locked = false;
    const screen = { el: null };

    const stepBar = h('ol', { class: 'ft-steps', 'aria-label': 'Steps' });
    const dots = h('div', { class: 'ft-dots', 'aria-label': 'Rounds' });
    const picWrap = h('div', { class: 'ft-picwrap' });
    const boxes = h('div', { class: 'ft-boxes', 'aria-label': 'Sound boxes' });
    const tiles = h('div', { class: 'ft-tiles', 'aria-label': 'Letter tiles' });
    const msg = h('p', { class: 'ft-msg', 'aria-live': 'polite' });
    const nextBtn = h('button', { class: 'sb-btn sb-blend ft-next', type: 'button', hidden: true }, 'Next');

    const scr = page('ft-game',
      topBar(backHash ? 'Back' : 'Units', () => { location.hash = backHash || '#/trace'; }),
      h('header', { class: 'sb-head ft-head' }, h('p', { class: 'sb-kicker' }, 'Unit ' + level + ' spelling'), h('h1', null, 'Trace and Spell')),
      stepBar, dots,
      h('div', { class: 'ft-prompt' }, picWrap, IR.speakerBtn(() => sayWord(words[round].w), 'Hear the word again')),
      boxes, msg, tiles,
      h('div', { class: 'sb-actions' }, nextBtn));
    screen.el = scr;
    scr.dataset.level = String(level);

    const stepOf = (r) => Math.min(2, Math.floor(r / 2));

    function drawSteps() {
      stepBar.innerHTML = '';
      STEPS.forEach((s, i) => stepBar.append(h('li', { class: 'ft-step' + (i === stepOf(round) ? ' is-now' : '') + (i < stepOf(round) ? ' is-done' : ''), 'data-step': s.id }, h('span', { class: 'ft-step-n' }, String(i + 1)), s.name)));
      dots.innerHTML = '';
      for (let i = 0; i < ROUNDS; i++) dots.append(h('span', { class: 'ft-dot' + (i < round ? ' is-done' : '') + (i === round ? ' is-now' : '') }));
    }

    function drawRound() {
      const it = words[round];
      const step = STEPS[stepOf(round)];
      pos = 0; missedThis = false; locked = false;
      scr.dataset.step = step.id;
      scr.dataset.word = it.w;
      scr.dataset.round = String(round + 1);
      drawSteps();
      picWrap.innerHTML = '';
      picWrap.append(h('img', { class: 'ft-pic', src: it.pic, alt: 'Picture to spell' }));
      boxes.innerHTML = '';
      boxes.style.setProperty('--n', String(it.parts.length));
      it.parts.forEach((g, i) => {
        const silent = i === it.parts.length - 1 && g === 'e' && it.parts.length === 4 && /_e$/.test(it.parts[1]);
        const box = h('div', { class: 'ft-box' + (silent ? ' is-silent' : ''), 'data-i': String(i) });
        if (step.id === 'full') box.append(h('span', { class: 'ft-ghost', 'aria-hidden': 'true' }, shown(g)));
        if (step.id === 'light' && i === 0) box.append(h('span', { class: 'ft-ghost ft-ghost-first', 'aria-hidden': 'true' }, shown(g)));
        boxes.append(box);
      });
      /* tiles: the needed graphemes plus a few sound-alike distractors, all real spellings */
      const need = Array.from(new Set(it.parts.map((g) => g.trim())));
      const extras = shuffle(DISTRACT.filter((d) => need.indexOf(d) < 0 && distractOk(d, level))).slice(0, Math.max(2, 5 - need.length));
      tiles.innerHTML = '';
      shuffle(need.concat(extras)).forEach((g) => {
        const t = h('button', { class: 'ft-tile', type: 'button', 'data-g': g }, g);
        t.addEventListener('click', () => tap(t, g));
        tiles.append(t);
      });
      msg.textContent = step.hint;
      nextBtn.hidden = true;
      sayWord(it.w);
    }

    function tap(tile, g) {
      if (locked) return;
      const it = words[round];
      const want = it.parts[pos].trim();
      if (g === want) {
        const box = boxes.children[pos];
        box.querySelectorAll('.ft-ghost').forEach((x) => x.remove());
        box.append(h('span', { class: 'ft-letter' }, g));
        box.classList.add('is-filled');
        if (!box.classList.contains('is-silent')) playSound(it.parts[pos]);
        pos++;
        if (pos >= it.parts.length) finishWord();
      } else {
        missedThis = true;
        tile.classList.remove('is-wiggle');
        void tile.offsetWidth;
        tile.classList.add('is-wiggle');
        setTimeout(() => tile.classList.remove('is-wiggle'), 600);
        playClip(A.sfx.tap).then(() => playSound(it.parts[pos]));
        msg.textContent = 'Listen to the sound and try again.';
      }
    }

    function finishWord() {
      locked = true;
      const it = words[round];
      if (!missedThis) firstTry++;
      boxes.classList.add('is-done');
      msg.textContent = it.w;
      msg.classList.add('is-word');
      playClip(A.sfx.ding).then(() => IR.sleep(120)).then(() => sayWord(it.w));
      if (round >= ROUNDS - 1) {
        nextBtn.textContent = 'Finish';
      } else nextBtn.textContent = 'Next';
      nextBtn.hidden = false;
      setTimeout(() => { try { nextBtn.focus({ preventScroll: true }); } catch (e) { /* */ } }, 50);
    }

    nextBtn.addEventListener('click', () => {
      boxes.classList.remove('is-done');
      msg.classList.remove('is-word');
      if (round >= ROUNDS - 1) { done(); return; }
      round++;
      drawRound();
    });

    function done() {
      saveResult(level, firstTry, ROUNDS);
      page('ft-done',
        topBar('Units', () => { location.hash = '#/trace'; }),
        h('header', { class: 'sb-head' }, h('p', { class: 'sb-kicker' }, 'Unit ' + level + ' spelling'), h('h1', null, 'Great spelling!')),
        h('img', { class: 'ft-cheer', src: 'img/frill.webp', alt: '' }),
        h('p', { class: 'ft-score' }, firstTry + ' of ' + ROUNDS + ' words spelled on the first try'),
        h('div', { class: 'sb-actions' },
          h('button', { class: 'sb-btn sb-blend', type: 'button', onclick: () => game(level, backHash) }, 'Play again'),
          h('button', { class: 'sb-btn', type: 'button', onclick: () => { location.hash = '#/trace'; } }, 'Pick a unit')));
      playClip(A.sfx.done);
    }

    drawRound();
  }

  const DISTRACT = ['a', 'e', 'i', 'o', 'u', 'b', 'd', 'g', 'm', 'n', 'p', 't', 's', 'sh', 'ch', 'th', 'ck', 'ng', 'ee', 'ai', 'oa'];
  function distractOk(d, level) {
    if (['sh', 'ch', 'th', 'ck'].indexOf(d) >= 0) return level >= 3;
    if (d === 'ng') return level >= 4;
    if (['ee', 'ai'].indexOf(d) >= 0) return level >= 11;
    if (d === 'oa') return level >= 12;
    return true;
  }

  function route(hash) {
    let m = /^#\/trace\/?$/.exec(hash);
    if (m) { picker(0); return true; }
    m = /^#\/trace\/(\d+)(?:\/(u\d+))?\/?$/.exec(hash);
    if (m) {
      const u = parseInt(m[1], 10);
      const level = LEVELS.filter((x) => x <= u).pop() || 1;
      game(level, m[2] ? '#/u' + u + '/' + m[2] : '');
      return true;
    }
    return false;
  }
  IR.fadedTraceRoute = route;
  IR.fadedTrace = { route, WORDS, LEVELS, href: (u, lesson) => '#/trace/' + u + (lesson ? '/' + lesson : '') };

  /* Entry on the Word Games page, next to the unit cards. */
  function addPickerCard() {
    if (!/^#\/practice\/?$/.test(location.hash || '')) return;
    const first = document.querySelector('#app .ir-unitpick-card');
    const host = first && first.parentElement;
    if (!host || host.querySelector('.ft-entry-pick')) return;
    const card = h('a', { class: 'sb-entry-pick ft-entry-pick', href: '#/trace' },
      h('span', { class: 'ft-entry-boxes', 'aria-hidden': 'true' }, h('i', null, ''), h('i', null, ''), h('i', null, '')),
      h('span', { class: 'sb-entry-picktext' }, h('b', null, 'Trace and Spell'), h('span', null, 'Sound boxes with fading traces, for any unit')));
    const after = host.querySelector('.sb-entry-pick');
    if (after) after.after(card); else host.insertBefore(card, host.firstChild);
  }
  let queued = false;
  function queue() { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; addPickerCard(); }); }
  function start() { new MutationObserver(queue).observe(document.body, { childList: true, subtree: true }); queue(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
