/* IR-135: three animated spelling games on the lesson trails (Dec 23, 2026).
   Tide Pool Spell-Up   replaces Build a word: hear the word, tap its sound tiles in order; each right tile fills a tide pool.
   Reef Spelling Path   follows it on the same Build a word stop: Frill swims to coral gates; pick the spelling chunk that completes the word.
   Frill's Lantern Chain replaces Change one sound / Swap a letter: each lantern changes one sound; tap the tile that makes the new word.
   Science of Reading: encoding and word chaining only. Wrong picks never build or show a misspelled word; the tile just wobbles.
   No timers, no lives, no leaderboards. Choice tiles carry .irnum badges and data-choice-idx for numbered Teacher Mode choices.
   Original Frill (img/frill.webp) and Zip (img/zip.webp) come from the app's standard art paths. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.gemTrail || !IR.gemTrail.kit || !IR.gemTrail.registerPlay) return;
  const K = IR.gemTrail.kit;
  const { h, icon, shuffle, Snd } = IR;
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ---------- small helpers ---------- */
  function svg(markup, cls) {
    const box = h('span', { class: 'sg-art' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' });
    box.innerHTML = '<svg xmlns="' + SVGNS + '" viewBox="0 0 64 64" focusable="false">' + markup + '</svg>';
    return box;
  }
  const ART = {
    star: '<path d="M32 5 L39.5 23.5 L59 24.5 L44 37 L49 56 L32 45.5 L15 56 L20 37 L5 24.5 L24.5 23.5 Z" fill="#F5A45D" stroke="#C9702F" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="31" r="3" fill="#FFD9A8"/><circle cx="25" cy="33" r="1.8" fill="#7A3E12"/><circle cx="39" cy="33" r="1.8" fill="#7A3E12"/><path d="M28 37 Q32 40.5 36 37" stroke="#7A3E12" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    fish: '<path d="M8 32 L20 22 L20 42 Z" fill="#F28C5A" stroke="#B9542B" stroke-width="2" stroke-linejoin="round"/><ellipse cx="36" cy="32" rx="18" ry="12" fill="#FFC46B" stroke="#C9782F" stroke-width="2.5"/><path d="M34 20 Q38 12 44 20" fill="#F28C5A" stroke="#B9542B" stroke-width="2"/><path d="M30 32 Q36 27 42 32 Q36 37 30 32Z" fill="#FFF1D6" opacity=".8"/><circle cx="46" cy="29" r="2.4" fill="#2B2540"/><circle cx="46.8" cy="28.2" r=".8" fill="#fff"/>',
    shell: '<path d="M32 56 C10 52 6 30 18 16 C24 10 40 10 46 16 C58 30 54 52 32 56Z" fill="#F7B6C8" stroke="#C46A86" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 54 L32 16 M32 54 L20 20 M32 54 L44 20 M32 54 L12 30 M32 54 L52 30" stroke="#C46A86" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M25 57 L39 57 L36 61 L28 61 Z" fill="#F7B6C8" stroke="#C46A86" stroke-width="2"/>',
    jelly: '<path d="M14 34 C14 14 50 14 50 34 Z" fill="#B9A6F0" stroke="#7A63C9" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 35 Q17 46 22 56 M28 35 Q31 46 26 57 M36 35 Q33 46 38 57 M44 35 Q47 46 42 56" stroke="#7A63C9" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="26" cy="28" r="2" fill="#2B2540"/><circle cx="38" cy="28" r="2" fill="#2B2540"/><path d="M29 31 Q32 33.5 35 31" stroke="#2B2540" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    gate: '<path d="M10 60 L10 30 C10 8 54 8 54 30 L54 60" fill="none" stroke="#F08A78" stroke-width="9" stroke-linecap="round"/><path d="M10 60 L10 30 C10 8 54 8 54 30 L54 60" fill="none" stroke="#FFC2B3" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/><circle cx="16" cy="22" r="3" fill="#FFD1C4"/><circle cx="48" cy="22" r="3" fill="#FFD1C4"/><circle cx="32" cy="12" r="3" fill="#FFD1C4"/>'
  };
  const CREATURES = ['star', 'fish', 'shell', 'jelly'];

  function frillImg(cls) { return h('img', { class: 'sg-frill' + (cls ? ' ' + cls : ''), src: 'img/frill.webp', alt: '', 'aria-hidden': 'true' }); }

  function speaker(fn, label) { return K.speakerBtn(fn, label || 'Hear the word'); }

  function choiceBtn(text, n, cls) {
    return h('button', {
      class: 'u11t-choice sg-tile' + (cls ? ' ' + cls : ''), type: 'button',
      'data-w': text, 'data-n': String(n + 1), 'data-choice-idx': String(n), 'aria-label': (n + 1) + '. ' + text
    }, K.badge(n + 1), h('span', { class: 'sg-tiletxt' }, text));
  }

  function wobble(el) { if (!el) return; el.classList.remove('sg-wobble'); void el.offsetWidth; el.classList.add('sg-wobble'); }

  function streakPill() {
    const n = h('b', { class: 'sg-streakn' }, '0');
    const pill = h('div', { class: 'sg-streak', 'aria-live': 'polite' }, h('span', { class: 'sg-streaklab' }, 'In a row'), n);
    pill.set = (v) => { n.textContent = String(v); pill.classList.remove('sg-pop'); void pill.offsetWidth; if (v > 0) pill.classList.add('sg-pop'); };
    return pill;
  }

  function bubbles(host, n) {
    if (K.reduced() || !host) return;
    for (let i = 0; i < (n || 7); i++) {
      const b = h('i', { class: 'sg-bubble', 'aria-hidden': 'true' });
      b.style.left = (8 + Math.random() * 84) + '%';
      b.style.animationDelay = (i * 70) + 'ms';
      b.style.setProperty('--s', (0.5 + Math.random() * 0.9).toFixed(2));
      host.append(b);
      setTimeout(() => b.remove(), 1800);
    }
  }

  /* Page audio: the spoken direction once on the first item, then the word. Repeat says the direction and the word. */
  function startAudio(view, first, dir, word) {
    const sayWord = () => K.sayText(word);
    const withDir = () => (dir ? K.sayText(dir).then(() => (view.scr.ok() ? sayWord() : null)) : sayWord());
    view.setReplay(withDir);
    const begin = () => { if (!view.scr.ok()) return false; return first && dir ? withDir() : sayWord(); };
    const later = IR.waitAfterSong ? (fn) => IR.waitAfterSong(fn) : (fn) => fn();
    later(() => { if (!view.scr.ok()) return; if (IR.startPageAudio) IR.startPageAudio(begin); else begin(); });
  }

  const lc = (s) => String(s == null ? '' : s).toLowerCase();

  /* ---------- grapheme chunks (sh, ai, igh, ck stay together) ---------- */
  const GRAPHS = ['augh', 'eigh', 'ough', 'igh', 'tch', 'dge', 'ck', 'sh', 'ch', 'th', 'wh', 'ph', 'ng', 'nk', 'qu',
    'ai', 'ay', 'ee', 'ea', 'ey', 'oa', 'oe', 'ow', 'oo', 'ew', 'ui', 'ue', 'oi', 'oy', 'ou', 'aw', 'au', 'ie',
    'ar', 'or', 'er', 'ir', 'ur', 'kn', 'wr', 'mb', 'gn', 'gh'];
  function chunksOf(word, L) {
    const w = String(word);
    const lower = w.toLowerCase();
    const teams = GRAPHS.concat((L && L.focus) || []).map(lc).filter((t) => /^[a-z]{2,}$/.test(t)).sort((a, b) => b.length - a.length);
    const out = [];
    let i = 0;
    while (i < lower.length) {
      const t = teams.find((g) => lower.startsWith(g, i));
      const len = t ? t.length : 1;
      out.push(w.slice(i, i + len));
      i += len;
    }
    return out;
  }

  function buildList(L) { return (L.build || []).slice(0, Math.min(L.buildN || 6, 6)); }

  /* ---------- Tide Pool Spell-Up ---------- */
  function tidePool(ctx, done) {
    const L = ctx.L;
    const list = buildList(L);
    if (!list.length) { done(); return; }
    let i = 0;
    let streak = 0;
    function show() {
      if (i >= list.length) { done(); return; }
      const b = list[i];
      const word = String(b.word);
      const chunks = chunksOf(word, L);
      const view = K.shell(ctx.app, L, {
        title: 'Tide Pool Spell-Up', view: 'spellup', count: (i + 1) + ' of ' + list.length,
        onNext() { i++; show(); }, onBack() { if (i > 0) { i--; show(); } else ctx.prev(); }
      });
      let step = 0;
      let locked = false;
      let missed = false;
      const pill = streakPill();
      pill.querySelector('.sg-streakn').textContent = String(streak);
      const pools = h('button', { class: 'sg-pools', type: 'button', 'aria-label': 'Hear the word' });
      chunks.forEach(() => pools.append(h('span', { class: 'sg-pool' },
        h('span', { class: 'sg-water', 'aria-hidden': 'true' }),
        h('span', { class: 'sg-pooltxt' }, '\u00a0'),
        h('span', { class: 'sg-creature' }))));
      pools.addEventListener('click', () => { Snd.stop(); K.sayText(word); });
      const frill = h('div', { class: 'sg-tidefrill', 'aria-hidden': 'true' }, frillImg());
      const scene = h('div', { class: 'sg-scene sg-tidescene' }, pools, frill);
      const row = h('div', { class: 'u11t-choices sg-tiles' });
      const pic = K.pic(word, 'u11t-pic sg-pic');
      const dir = 'Hear the word. Tap the sounds in order to spell it.';
      const ask = h('div', { class: 'u11t-ask sg-ask' }, speaker(() => K.sayText(word)), h('p', { class: 'u11t-prompt' }, dir), pill);

      function distractors(k) {
        const want = lc(chunks[k]);
        const pool = [];
        list.forEach((o) => chunksOf(o.word, L).forEach((c) => pool.push(c)));
        [b.altA, b.altB].forEach((c) => { if (c && c.length === chunks[k].length) pool.push(c); });
        const same = pool.filter((c) => lc(c) !== want && c.length === chunks[k].length);
        const any = pool.filter((c) => lc(c) !== want);
        const pick = shuffle(same.length ? same : any)[0] || (want === 'a' ? 'e' : 'a');
        /* Keep the tile's case like the word (Sam starts with S). */
        return chunks[k][0] !== want[0] ? pick.charAt(0).toUpperCase() + pick.slice(1) : pick;
      }
      function drawTiles() {
        row.innerHTML = '';
        const want = chunks[step];
        const tiles = shuffle([want, distractors(step)]);
        tiles.forEach((t, n) => {
          const tile = choiceBtn(t, n);
          tile.addEventListener('click', () => {
            if (locked) return;
            if (lc(t) !== lc(want)) {
              missed = true;
              wobble(tile);
              const ok = row.querySelector('[data-w="' + want + '"]');
              if (ok) ok.classList.add('u11t-hint');
              Snd.stop();
              K.sayText(word);
              return;
            }
            row.querySelectorAll('.u11t-hint').forEach((x) => x.classList.remove('u11t-hint'));
            Snd.play(K.SFX.tap);
            const pool = pools.children[step];
            pool.querySelector('.sg-pooltxt').textContent = t;
            pool.querySelector('.sg-creature').append(svg(ART[CREATURES[(i + step) % CREATURES.length]]));
            pool.classList.add('is-full');
            step++;
            if (step < chunks.length) { drawTiles(); return; }
            locked = true;
            row.innerHTML = '';
            scene.classList.add('is-done');
            if (!missed) streak++; else streak = 0;
            pill.set(streak);
            if (!K.reduced()) K.sparkle(pools, 10);
            Snd.play(K.SFX.ding);
            K.goAfterRight(view, () => { i++; show(); }, K.sayText(word));
          });
          row.append(tile);
        });
      }
      drawTiles();
      const side = h('div', { class: 'sg-tideside' }, pic, h('div', { class: 'sg-tidecol' }, scene, row));
      const card = h('div', { class: 'u11t-card sg-card sg-tidecard' + (pic ? ' has-pic' : '') }, ask, side);
      view.stage.append(card);
      startAudio(view, i === 0, dir, word);
    }
    show();
  }

  /* ---------- Reef Spelling Path ---------- */
  /* Real spellings only: a distractor chunk must come from a real lesson word, never a phonetic spelling like shun. */
  const LESSON_WORDS = (function () {
    const set = {};
    const add = (w) => { if (typeof w === 'string') { const k = lc(w).replace(/[^a-z]/g, ''); if (k) set[k] = 1; } else if (w && typeof w.w === 'string') add(w.w); };
    const packs = [window.IR_DATA_U123, window.IR_DATA_U4].concat(window.IR_GT_PACKS || []);
    packs.forEach((p) => ((p && p.lessons) || []).forEach((l) => {
      ['bellWords', 'choiceWords', 'picsList', 'heart', 'newWords', 'fishYes', 'fishNo'].forEach((f) => (l[f] || []).forEach(add));
      Object.keys(l.pics || {}).forEach(add);
      (l.build || []).forEach((b) => add(b.word));
      (l.chains || []).forEach((c) => c.forEach(add));
      (l.hear || []).forEach((x) => { add(x.word); (x.choices || []).forEach(add); });
      (l.sort || []).forEach((x) => add(x.word));
      (l.changes || []).forEach((c) => { add(c.from); add(c.to); });
      (l.swaps || []).forEach((c) => { add(c.from); add(c.to); });
    }));
    return set;
  })();
  const PHONETIC = { shun: 1, cher: 1, mint: 1, chur: 1 };
  function realChunk(c) {
    const k = lc(c);
    if (PHONETIC[k]) return false;
    if (!k) return false;
    return Object.keys(LESSON_WORDS).some((w) => w.indexOf(k) >= 0);
  }

  function reefItem(L, b) {
    const word = String(b.word);
    const lower = lc(word);
    const a = String(b.a), bb = String(b.b);

    let span = null;
    const f = (L.focus || []).map(lc).filter((x) => /^[a-z]+$/.test(x)).sort((x, y) => y.length - x.length);
    const kind = L.focusKind;
    const find = (pred) => { for (const x of f) { const at = lower.indexOf(x); if (at >= 0 && pred(at, x)) return [at, at + x.length]; } return null; };
    /* The missing chunk is the lesson's focus spelling: the vowel, blend, digraph, glued sound, ending or prefix this lesson teaches. */
    if (kind === 'letters') span = /^[a-z]/.test(lower) ? [0, 1] : null;
    else if (kind === 'vowel') {
      for (const x of f) { const at = lower.indexOf(x); if (at > 0) { span = [at, at + x.length]; break; } }
      if (!span) { const at = lower.slice(1).search(/[aeiou]/); if (at >= 0) span = [at + 1, at + 2]; }
    }
    else if (kind === 'blend' || kind === 'prefix') span = find((at) => at === 0);
    else if (kind === 'endblend') span = find((at, x) => at > 0 && at + x.length === lower.length);
    else if (kind === 'suffix') {
      span = find((at, x) => at > 0 && at + x.length === lower.length);
      /* Spelling-rule endings (hopping, baking, happier): the ending starts at the suffix itself. */
      if (!span) { const m = /(iest|ies|ied|ier|ily|est|ing|ed|er|es)$/.exec(lower); if (m && m.index > 1) span = [m.index, lower.length]; }
    }
    else if (kind === 'vce') {
      const m = /([aeiou])([b-df-hj-np-tv-z])e$/.exec(lower);
      if (m) span = [m.index, lower.length];
    } else if (kind === 'syllable') span = [0, a.length];
    else span = find(() => true);
    if (!span && f.indexOf(lc(bb)) >= 0) span = [a.length, a.length + bb.length];
    if (!span && f.indexOf(lc(a)) >= 0) span = [0, a.length];
    if (!span) span = [a.length, a.length + bb.length];
    const answer = word.slice(span[0], span[1]);
    const cands = [];
    const push = (c) => { if (c && lc(c) !== lc(answer) && cands.map(lc).indexOf(lc(c)) < 0 && realChunk(c)) cands.push(String(c)); };
    (L.focus || []).forEach((x) => { if (/^[a-z]+$/.test(lc(x)) && lc(x).length === answer.length) push(x); });
    (L.focus || []).forEach((x) => { if (/^[a-z]+$/.test(lc(x))) push(x); });
    if (L.focusKind !== 'suffix' && L.focusKind !== 'prefix') (L.build || []).forEach((o) => { [o.a, o.b, o.altA, o.altB].forEach((c) => { if (c && c.length === answer.length) push(c); }); });
    if (L.focusKind !== 'suffix' && L.focusKind !== 'prefix') [b.altA, b.altB].forEach(push);
    ['a', 'e', 'i', 'o', 'u', 's', 'y'].forEach(push);
    const same = cands.filter((c) => c.length === answer.length);
    const others = (same.length ? same : cands).slice(0, 2);
    return { word: word, span: span, answer: answer, choices: [answer].concat(others) };
  }

  function reefPath(ctx, done) {
    const L = ctx.L;
    const list = buildList(L).slice(0, 4);
    if (!list.length) { done(); return; }
    const items = list.map((b) => reefItem(L, b));
    let i = 0;
    let streak = 0;
    function show() {
      if (i >= items.length) { done(); return; }
      const it = items[i];
      const view = K.shell(ctx.app, L, {
        title: 'Reef Spelling Path', view: 'reefpath', count: (i + 1) + ' of ' + items.length,
        onNext() { i++; show(); }, onBack() { if (i > 0) { i--; show(); } else ctx.prev(); }
      });
      let locked = false;
      let missed = false;
      const pill = streakPill();
      pill.querySelector('.sg-streakn').textContent = String(streak);
      const N = items.length;
      const path = h('div', { class: 'sg-reef', style: '--n:' + N });
      path.append(h('div', { class: 'sg-reefsand', 'aria-hidden': 'true' }));
      const gates = [];
      for (let g = 0; g < N; g++) {
        const gate = h('div', { class: 'sg-gate' + (g < i ? ' is-open' : ''), style: '--g:' + g }, svg(ART.gate, 'sg-gateart'), h('span', { class: 'sg-gateword' }, g < i ? items[g].word : ''));
        gates.push(gate);
        path.append(gate);
      }
      const frill = h('div', { class: 'sg-reefrill', style: '--at:' + i, 'aria-hidden': 'true' }, h('span', { class: 'sg-bob' }, frillImg()));
      path.append(frill);
      const word = h('button', { class: 'sg-reefword', type: 'button', 'aria-label': 'Hear the word' });
      const fillBlank = (text) => {
        word.innerHTML = '';
        word.append(h('span', null, it.word.slice(0, it.span[0])));
        const blank = h('span', { class: 'sg-blank' + (text ? ' is-in' : '') });
        if (text) blank.textContent = text; else for (let k = 0; k < it.answer.length; k++) blank.append(h('i', { class: 'sg-blankbar' }));
        word.append(blank, h('span', null, it.word.slice(it.span[1])));
      };
      fillBlank('');
      word.addEventListener('click', () => { Snd.stop(); K.sayText(it.word); });
      const row = h('div', { class: 'u11t-choices sg-tiles' });
      shuffle(it.choices).forEach((c, n) => {
        const tile = choiceBtn(c, n, 'sg-chunk');
        tile.addEventListener('click', () => {
          if (locked) return;
          if (lc(c) !== lc(it.answer)) {
            missed = true;
            wobble(tile);
            const ok = [...row.children].find((x) => lc(x.dataset.w) === lc(it.answer));
            if (ok) ok.classList.add('u11t-hint');
            Snd.stop();
            K.sayText(it.word);
            return;
          }
          locked = true;
          row.querySelectorAll('.u11t-hint').forEach((x) => x.classList.remove('u11t-hint'));
          fillBlank(it.answer);
          gates[i].classList.add('is-open');
          gates[i].querySelector('.sg-gateword').textContent = it.word;
          bubbles(gates[i], 8);
          Snd.play(K.SFX.tap);
          frill.style.setProperty('--at', String(i + 1));
          frill.classList.add('is-swimming');
          if (!missed) streak++; else streak = 0;
          pill.set(streak);
          setTimeout(() => { if (view.scr.ok()) Snd.play(K.SFX.ding); }, 500);
          K.goAfterRight(view, () => { i++; show(); }, K.sayText(it.word));
        });
        row.append(tile);
      });
      const dir = 'Tap the missing letters to spell the word.';
      const ask = h('div', { class: 'u11t-ask sg-ask' }, speaker(() => K.sayText(it.word)), h('p', { class: 'u11t-prompt' }, dir), pill);
      view.stage.append(h('div', { class: 'u11t-card sg-card sg-reefcard' }, ask, path, word, row));
      startAudio(view, i === 0, dir, it.word);
    }
    show();
  }

  function buildStop(ctx) {
    tidePool(ctx, () => reefPath(ctx, () => ctx.next()));
  }

  /* ---------- Frill's Lantern Chain ---------- */
  function chunkDiff(a, b, L) {
    /* Compare two words sound chunk by sound chunk (sh, ck, ai stay whole). Returns the changed chunks of b, or null. */
    const A = chunksOf(lc(a), L), B = chunksOf(lc(b), L);
    let p = 0;
    while (p < A.length && p < B.length && A[p] === B[p]) p++;
    let s = 0;
    while (s < A.length - p && s < B.length - p && A[A.length - 1 - s] === B[B.length - 1 - s]) s++;
    const midA = A.slice(p, A.length - s), midB = B.slice(p, B.length - s);
    const start = B.slice(0, p).join('').length;
    const answer = midB.join('');
    return { chunksA: midA.length, chunksB: midB.length, span: [start, start + answer.length], answer: String(b).slice(start, start + answer.length), old: midA.join('') };
  }
  function lanternWords(L) {
    const chains = (L.chains || []).filter((c) => c && c.length >= 2);
    if (chains.length) {
      const c = chains.slice().sort((x, y) => y.length - x.length)[0];
      return c.slice(0, 5);
    }
    if (L.swaps && L.swaps.length) {
      /* Foundations swaps: walk from one swap to the next that starts with the same word, so each lantern changes one letter. */
      let best = [];
      L.swaps.forEach((first) => {
        const seq = [first.from, first.to];
        let cur = first.to;
        for (let guard = 0; guard < 6 && seq.length < 5; guard++) {
          const nx = L.swaps.find((s) => s.from === cur && seq.indexOf(s.to) < 0);
          if (!nx) break;
          seq.push(nx.to); cur = nx.to;
        }
        if (seq.length > best.length) best = seq;
      });
      return best;
    }
    if (L.key === 'u11') return ['mat', 'map', 'man', 'pan', 'pat'];
    return [];
  }
  function lanternSteps(L) {
    const words = lanternWords(L);
    const steps = [];
    const vocab = words.concat(L.bellWords || [], (L.build || []).map((b) => b.word)).map(String);
    for (let k = 1; k < words.length; k++) {
      const from = String(words[k - 1]), to = String(words[k]);
      const d = chunkDiff(from, to, L);
      if (!d.chunksA && !d.chunksB) continue;
      const cands = [];
      const push = (c) => { if (c && cands.map(lc).indexOf(lc(c)) < 0) cands.push(String(c)); };
      if (d.chunksA <= 1 && d.chunksB === 1) {
        /* One sound changed or added: tiles are the sound chunks. */
        const answer = d.answer;
        const add = (c) => { if (c && lc(c) !== lc(answer)) push(c); };
        if (d.old) add(d.old);
        if (d.chunksA === 0) {
          /* A sound was added at the end (tall to taller): offer the lesson's other endings. */
          (L.focus || []).forEach((x) => { if (/^[a-z]+$/.test(lc(x))) add(x); });
          ['s', 'ed', 'ing', 'er', 'est', 'ly'].forEach((x) => { if (x.length === answer.length) add(x); });
        }
        const pool = [];
        vocab.forEach((w) => chunksOf(w, L).forEach((c) => { if (c.length === answer.length) pool.push(c); }));
        shuffle(pool).forEach(add);
        steps.push({ from: from, to: to, span: d.span, answer: answer, whole: false, choices: [answer].concat(cands.slice(0, 2)) });
      } else {
        /* Two sounds change, or a sound is taken away: tiles are whole real words, so no partial or wrong spelling shows. */
        const add = (c) => { if (lc(c) !== lc(to) && lc(c) !== lc(from)) push(c); };
        shuffle(vocab).forEach(add);
        steps.push({ from: from, to: to, span: [0, to.length], answer: to, whole: true, choices: [to].concat(cands.slice(0, 2)) });
      }
    }
    return { words: words, steps: steps };
  }

  function lanternNode(text, lit, cls) {
    const el = h('div', { class: 'sg-lantern' + (lit ? ' is-lit' : '') + (cls ? ' ' + cls : '') },
      h('span', { class: 'sg-lstring', 'aria-hidden': 'true' }),
      h('span', { class: 'sg-lcap', 'aria-hidden': 'true' }),
      h('span', { class: 'sg-lbody' }, h('span', { class: 'sg-lword' }, text || '')),
      h('span', { class: 'sg-lcap sg-lcapb', 'aria-hidden': 'true' }),
      h('span', { class: 'sg-ltassel', 'aria-hidden': 'true' }));
    return el;
  }

  function lanternChain(ctx) {
    const L = ctx.L;
    const data = lanternSteps(L);
    if (!data.steps.length) { ctx.next(); return; }
    const words = data.words;
    const steps = data.steps;
    let i = 0;
    let streak = 0;
    function show() {
      if (i >= steps.length) { ctx.next(); return; }
      const st = steps[i];
      const view = K.shell(ctx.app, L, {
        title: "Frill's Lantern Chain", view: 'lanterns', count: (i + 1) + ' of ' + steps.length,
        onNext() { i++; show(); }, onBack() { if (i > 0) { i--; show(); } else ctx.prev(); }
      });
      let locked = false;
      let missed = false;
      const pill = streakPill();
      pill.querySelector('.sg-streakn').textContent = String(streak);
      const row = h('div', { class: 'sg-lanternrow', style: '--n:' + words.length });
      row.append(h('div', { class: 'sg-lanternline', 'aria-hidden': 'true' }));
      const lanterns = words.map((w, k) => {
        const lit = k <= i;
        const node = lanternNode(lit ? w : '', lit, k === i + 1 ? 'is-next' : '');
        if (k === i + 1) {
          const body = node.querySelector('.sg-lword');
          body.innerHTML = '';
          body.append(h('span', null, st.to.slice(0, st.span[0])), h('span', { class: 'sg-blank sg-lblank' }, h('i', { class: 'sg-blankbar' })), h('span', null, st.to.slice(st.span[1])));
        }
        row.append(node);
        return node;
      });
      const frill = h('div', { class: 'sg-lanternfrill', 'aria-hidden': 'true' }, frillImg());
      const scene = h('div', { class: 'sg-scene sg-beach' }, row, frill);
      const tiles = h('div', { class: 'u11t-choices sg-tiles' });
      shuffle(st.choices).forEach((c, n) => {
        const label = c;
        const tile = choiceBtn(label, n);
        const wantKey = st.whole ? lc(st.to) : lc(st.answer);
        tile.addEventListener('click', () => {
          if (locked) return;
          if (lc(label) !== wantKey) {
            missed = true;
            wobble(tile);
            const ok = [...tiles.children].find((x) => lc(x.dataset.w) === wantKey);
            if (ok) ok.classList.add('u11t-hint');
            Snd.stop();
            K.sayText(st.to);
            return;
          }
          locked = true;
          tiles.querySelectorAll('.u11t-hint').forEach((x) => x.classList.remove('u11t-hint'));
          const target = lanterns[i + 1];
          const body = target.querySelector('.sg-lword');
          body.innerHTML = '';
          body.textContent = st.to;
          target.classList.add('is-lit', 'is-lighting');
          target.classList.remove('is-next');
          if (!K.reduced()) K.sparkle(target, 6);
          Snd.play(K.SFX.tap);
          if (!missed) streak++; else streak = 0;
          pill.set(streak);
          const last = i === steps.length - 1;
          if (last) { scene.classList.add('is-alllit'); setTimeout(() => { if (view.scr.ok()) Snd.play(K.SFX.ding); }, 350); }
          else setTimeout(() => { if (view.scr.ok()) Snd.play(K.SFX.ding); }, 250);
          K.goAfterRight(view, () => { i++; show(); }, K.sayText(st.to));
        });
        tiles.append(tile);
      });
      const dir = L.unit === 0 ? 'Change one letter. Tap the new word.' : 'Change one sound. Tap the new word.';
      const ask = h('div', { class: 'u11t-ask sg-ask' }, speaker(() => K.sayText(st.to)), h('p', { class: 'u11t-prompt' }, dir), pill);
      view.stage.append(h('div', { class: 'u11t-card sg-card sg-lanterncard' }, ask, scene, tiles));
      startAudio(view, i === 0, dir, st.to);
    }
    show();
  }

  IR.gemTrail.registerPlay('build', buildStop);
  IR.gemTrail.registerPlay('chain', lanternChain);
  IR.gemTrail.registerPlay('fchain', lanternChain);
  IR.spellGames = { tidePool: tidePool, reefPath: reefPath, buildStop: buildStop, lanternChain: lanternChain, lanternSteps: lanternSteps, reefItem: reefItem, chunksOf: chunksOf };
})();
