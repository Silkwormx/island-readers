/* IR-143: Island Sound Board.
   Teacher Mode: a live Blending Board (#/soundboard) with island wood and sand grapheme columns, a sand bar word stage,
   Blend It!, Swap, Random Real Word (only words taught up to the chosen unit) and Clear.
   Student Mode: an unlockable Island Sound Wall (#/soundboard) grouped by sound family. Sounds from units the child has
   started or finished glow warm and unlocked. Foundations and Unit 1 are open from the start.
   Original Okinawa island design. Frill and Zip only. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd, A } = IR;

  const isTeacher = () => !!(IR.teacherMode && IR.teacherMode.isOn && IR.teacherMode.isOn());

  const UNIT_NAMES = {
    0: 'Foundations', 1: 'Short Vowels', 2: 'Blends', 3: 'Digraphs', 4: 'Glued Sounds', 5: 'Silent e', 6: 'Endings',
    7: 'Syllables', 8: 'Tricky Sounds', 9: 'Bossy R', 10: 'More Bossy R', 11: 'Long A and E Teams', 12: 'Long O and I Teams',
    13: 'The oo Sounds', 14: 'The au Sounds', 15: 'Sliding Vowels', 16: 'Tricky Teams', 17: 'Soft c and g', 18: 'Silent Letters',
    19: 'Suffixes', 20: 'Suffix Spelling Rules', 21: 'Prefixes', 22: 'Big Endings'
  };

  /* ---------- lesson progress (read only) ----------
     Gem trails save gems per lesson in localStorage: ir_gt_<lesson>_prog, and Unit 1 Lesson 1 saves ir_u11_prog.
     A lesson counts as finished when its list holds 'bell'. */
  function lessonUnit(key) {
    if (/^u0\d$/.test(key)) return 0;
    const m = /^u(\d+)$/.exec(key);
    if (!m) return null;
    const d = m[1];
    if (d.length <= 2) return parseInt(d[0], 10);
    return parseInt(d.slice(0, d.length - 1), 10);
  }
  function readList(k) {
    try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function lessonProgress() {
    const out = [];
    let keys = [];
    try { keys = Object.keys(localStorage); } catch (e) { keys = []; }
    keys.forEach((k) => {
      let lesson = null;
      const m = /^ir_gt_([a-z0-9]+)_prog$/.exec(k);
      if (m) lesson = m[1];
      else if (k === 'ir_u11_prog') lesson = 'u11';
      if (!lesson) return;
      const unit = lessonUnit(lesson);
      if (unit == null) return;
      const g = readList(k);
      out.push({ lesson, unit, started: g.length > 0, done: g.indexOf('bell') >= 0, gems: g.length });
    });
    return out;
  }
  function unitState() {
    const st = {};
    for (let u = 0; u <= 22; u++) st[u] = { started: false, done: false, finished: 0 };
    lessonProgress().forEach((p) => {
      const s = st[p.unit]; if (!s) return;
      if (p.started) s.started = true;
      if (p.done) s.finished++;
    });
    const lessonsIn = (u) => (IR.gemTrail && IR.gemTrail.lessonsIn ? IR.gemTrail.lessonsIn(u).length : 0);
    for (let u = 0; u <= 22; u++) {
      const n = lessonsIn(u);
      st[u].done = n > 0 ? st[u].finished >= n : st[u].finished > 0;
    }
    st[0].started = true; st[1].started = true; /* open from the start, so the wall is rewarding right away */
    return st;
  }

  /* ---------- sounds ----------
     Recorded clips first: Justine's letter sounds in audio/phonemes, the sound clips in audio/snd.
     A blend plays its letter sounds one after another. Anything with no recording uses a clean speechSynthesis fallback. */
  const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const SND = {
    ch: 'audio/snd/ch.mp3', ar: 'audio/snd/ar.mp3', or: 'audio/snd/or.mp3', er: 'audio/snd/er.mp3', ir: 'audio/snd/er.mp3', ur: 'audio/snd/er.mp3',
    air: 'audio/snd/air.mp3', ear: 'audio/snd/ear.mp3', aw: 'audio/snd/aw.mp3', au: 'audio/snd/aw.mp3', oi: 'audio/snd/oi.mp3', oy: 'audio/snd/oi.mp3',
    ow_out: 'audio/snd/ow.mp3', ou: 'audio/snd/ow.mp3',
    a_e: 'audio/snd/long_a.mp3', ai: 'audio/snd/long_a.mp3', ay: 'audio/snd/long_a.mp3',
    e_e: 'audio/snd/long_e.mp3', ee: 'audio/snd/long_e.mp3', ea: 'audio/snd/long_e.mp3',
    i_e: 'audio/snd/long_i.mp3', igh: 'audio/snd/long_i.mp3', ie: 'audio/snd/long_i.mp3',
    o_e: 'audio/snd/long_o.mp3', oa: 'audio/snd/long_o.mp3',
    oo: 'audio/snd/oo_long.mp3', 'oo ': 'audio/snd/oo_short.mp3'
  };
  const SAY = {
    sh: 'shh', th: 'thh', wh: 'wh', ck: 'k', ng: 'nng', nk: 'nk', tch: 'ch', dge: 'j', x: 'ks',
    a: 'ah', e: 'eh', i: 'ih', o: 'ahw', u: 'uh'
  };
  function speak(text) {
    return new Promise((resolve) => {
      try {
        if (!window.speechSynthesis) return resolve(false);
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.85;
        const v = window.speechSynthesis.getVoices().find((x) => /^en-US/.test(x.lang));
        if (v) u.voice = v;
        let done = false;
        const fin = (ok) => { if (!done) { done = true; resolve(ok); } };
        u.onend = () => fin(true); u.onerror = () => fin(false);
        window.speechSynthesis.speak(u);
        setTimeout(() => fin(true), 2200);
      } catch (e) { resolve(false); }
    });
  }
  function playClip(src) {
    Snd.manual = true;
    const p = Snd.play(src, { manual: true });
    Snd.manual = false;
    return Promise.resolve(p);
  }
  async function playSound(g) {
    const key = String(g || '');
    const bare = key.trim();
    if (LETTERS.indexOf(bare) >= 0 && bare !== 'x' && bare !== 'q') {
      const ok = await playClip('audio/phonemes/' + bare + '.mp3');
      if (ok !== false) return true;
    }
    if (SND[key] || SND[bare]) {
      const ok = await playClip(SND[key] || SND[bare]);
      if (ok !== false) return true;
    }
    if (bare === 'q') return playSound('k');
    if (/^[bcdfgpst][lr]$|^s[bcdfgklmnptw]$/.test(bare) || bare === 'nk') {
      Snd.manual = true;
      const ok = await Snd.seq(bare.split('').map((c) => 'audio/phonemes/' + c + '.mp3'), 30);
      Snd.manual = false;
      if (ok !== false) return true;
    }
    return speak(SAY[bare] || bare);
  }
  const wordClipExists = {};
  async function hasWordClip(w) {
    if (w in wordClipExists) return wordClipExists[w];
    try { const r = await fetch(A.word(w), { method: 'HEAD' }); wordClipExists[w] = r.ok; } catch (e) { wordClipExists[w] = false; }
    return wordClipExists[w];
  }
  async function sayWord(w) {
    if (!w) return false;
    if (await hasWordClip(w)) {
      const ok = await playClip(A.word(w));
      if (ok !== false) return true;
    }
    return speak(w);
  }

  const PICS = {
    cat: 'img/u1pics/cat.webp', map: 'img/u1pics/map.webp', pig: 'img/u1pics/pig.webp', bell: 'img/u1pics/bell.webp', cap: 'img/u1pics/cap.webp',
    mop: 'img/u1pics/mop.webp', doll: 'img/u1pics/doll.webp', hill: 'img/u1pics/hill.webp', sun: 'foundation/img/objects/sun.jpg',
    hen: 'foundation/img/objects/hen.jpg', bed: 'foundation/img/objects/bed.jpg', cup: 'foundation/img/objects/cup.jpg', bag: 'foundation/img/objects/bag.jpg',
    hat: 'foundation/img/objects/hat.jpg', log: 'foundation/img/objects/log.jpg', fox: 'foundation/img/objects/fox.jpg', dog: 'img/f0pics/dog.webp',
    net: 'img/f0pics/net.webp', rug: 'img/f0pics/rug.webp', apple: 'foundation/img/objects/apple.jpg',
    flag: 'img/u2pics/flag.webp', crab: 'img/u2pics/crab.webp', frog: 'img/u2pics/frog.webp', drum: 'img/u2pics/drum.webp', nest: 'img/u2pics/nest.webp',
    lamp: 'img/u2pics/lamp.webp', hand: 'img/u2pics/hand.webp', sled: 'img/u2pics/sled.webp', tent: 'img/u2pics/tent.webp',
    ship: 'img/u3pics/ship.webp', fish: 'img/u3pics/fish.webp', duck: 'img/u3pics/duck.webp', sock: 'img/u3pics/sock.webp', rock: 'img/u3pics/rock.webp',
    bath: 'img/u3pics/bath.webp', shell: 'img/u3pics/shell.webp', moth: 'img/u3pics/moth.webp', chin: 'img/u3pics/chin.webp',
    king: 'img/u4pics/king.webp', ring: 'img/u4pics/ring.webp', song: 'img/u4pics/song.webp', sink: 'img/u4pics/sink.webp', wing: 'img/u4pics/wing.webp',
    kite: 'img/u5pics/kite.webp', bone: 'img/u5pics/bone.webp', cane: 'img/u5pics/cane.webp', rope: 'img/u6pics/rope.webp',
    match: 'img/u8pics/match.webp', bridge: 'img/u8pics/bridge.webp', child: 'img/u8pics/child.webp',
    shark: 'img/u9pics/shark.webp', corn: 'img/u9pics/corn.webp', bird: 'img/u9pics/bird.webp', girl: 'img/u9pics/girl.webp',
    chair: 'img/u10pics/chair.webp', rain: 'img/u11pics/rain.webp', leaf: 'img/u11pics/leaf.webp', bee: 'img/u11pics/bee.webp',
    boat: 'img/u12pics/boat.webp', pie: 'img/u12pics/pie.webp', moon: 'img/u13pics/moon.webp', book: 'img/u13pics/book.webp',
    saw: 'img/u14pics/saw.webp', bread: 'img/u14pics/bread.webp', coin: 'img/u15pics/coin.webp', cow: 'img/u15pics/cow.webp', cloud: 'img/u15pics/cloud.webp'
  };

  /* ---------- Blending Board data ---------- */
  const T = (g, u, w, s) => ({ g, u, w, s: s || g });
  const BEGIN = [
    T('b', 0, 'bag'), T('c', 0, 'cat'), T('d', 0, 'dog'), T('f', 0, 'fox'), T('g', 0, 'gum'), T('h', 0, 'hat'), T('j', 0, 'jam'), T('k', 0, 'kid'),
    T('l', 0, 'log'), T('m', 0, 'map'), T('n', 0, 'net'), T('p', 0, 'pig'), T('r', 0, 'rug'), T('s', 0, 'sun'), T('t', 0, 'top'), T('v', 0, 'vest'),
    T('w', 0, 'web'), T('y', 0, 'yak'), T('z', 0, 'zip'),
    T('bl', 2, 'black'), T('cl', 2, 'clap'), T('fl', 2, 'flag'), T('gl', 2, 'glad'), T('pl', 2, 'plum'), T('sl', 2, 'sled'),
    T('br', 2, 'brim'), T('cr', 2, 'crab'), T('dr', 2, 'drum'), T('fr', 2, 'frog'), T('gr', 2, 'grin'), T('tr', 2, 'trip'),
    T('sc', 2, 'scab'), T('sk', 2, 'skip'), T('sm', 2, 'smell'), T('sn', 2, 'snap'), T('sp', 2, 'spin'), T('st', 2, 'stop'), T('sw', 2, 'swim'),
    T('sh', 3, 'ship'), T('ch', 3, 'chin'), T('th', 3, 'bath'), T('wh', 3, 'whip')
  ];
  const VOWEL = [
    T('a', 1, 'cat'), T('i', 1, 'pig'), T('o', 1, 'dog'), T('u', 1, 'sun'), T('e', 1, 'hen'),
    T('ar', 9, 'shark'), T('or', 9, 'corn'), T('er', 9, 'fern'), T('ir', 9, 'bird'), T('ur', 9, 'turn'),
    T('ai', 11, 'rain'), T('ay', 11, 'play'), T('ee', 11, 'bee'), T('ea', 11, 'leaf'),
    T('oa', 12, 'boat'), T('igh', 12, 'light'), T('ie', 12, 'pie'),
    T('oo', 13, 'moon'), T('aw', 14, 'saw'), T('oi', 15, 'coin'), T('oy', 15, 'boy'), T('ou', 15, 'cloud'), T('ow', 15, 'cow', 'ow_out')
  ];
  const END = [
    T('b', 1, 'crab'), T('d', 1, 'bed'), T('f', 1, 'leaf'), T('g', 1, 'bag'), T('k', 1, 'book'), T('l', 1, 'girl'), T('m', 0, 'jam'), T('n', 1, 'hen'), T('p', 1, 'map'), T('s', 1, 'bus'), T('t', 0, 'hat'), T('x', 1, 'fox'),
    T('ff', 1, 'puff', 'f'), T('ll', 1, 'bell', 'l'), T('ss', 1, 'kiss', 's'), T('zz', 1, 'jazz', 'z'),
    T('nd', 2, 'hand'), T('mp', 2, 'lamp'), T('nt', 2, 'tent'), T('ft', 2, 'gift'), T('st', 2, 'nest'), T('lt', 2, 'belt'), T('sk', 2, 'desk'),
    T('sh', 3, 'fish'), T('ch', 3, 'beach'), T('th', 3, 'bath'), T('ck', 3, 'duck'),
    T('ng', 4, 'king'), T('nk', 4, 'sink'),
    T('tch', 8, 'match'), T('dge', 8, 'bridge')
  ];
  const WORDS = [
    [1, 'cat map hat bag pig sit dog log sun cup hen bed jam net rug fox bus cap mop top pot fan nap bug mud hut web van zip kid gum bat dig hot tub'],
    [1, 'bell doll hill kiss mess puff jazz'],
    [2, 'flag frog drum crab lamp hand nest stop swim tent clap sled plum spin trip skip plan glad drop slip grin snack smell dress'],
    [3, 'ship fish shop chin duck sock rock bath moth shell dish wish chop chip path whip thick'],
    [4, 'king ring song sink wing sing long pink bank thank'],
    [5, 'cake bike kite home bone rope cube tube cane cape ride'],
    [8, 'match bridge'],
    [9, 'shark corn bird girl turn fern'],
    [11, 'rain bee leaf'],
    [12, 'boat pie light'],
    [13, 'moon book'],
    [14, 'saw'],
    [15, 'coin cow']
  ];
  const BANK = [];
  WORDS.forEach(([u, list]) => list.split(' ').forEach((w) => BANK.push({ w, u })));

  const byLen = (arr) => arr.slice().sort((a, b) => b.g.length - a.g.length);
  function splitWord(word) {
    let w = word;
    let silent = false;
    if (w.length >= 4 && /[aeiou][^aeiou]e$/.test(w)) { silent = true; w = w.slice(0, -1); }
    for (const v of byLen(VOWEL)) {
      const at = w.indexOf(v.g, 1);
      if (at < 1) continue;
      const b = w.slice(0, at), e = w.slice(at + v.g.length);
      if (BEGIN.some((x) => x.g === b) && (!e || END.some((x) => x.g === e))) return { b, v: v.g, e, silent, word };
    }
    return null;
  }

  function topBar(backHref, backLabel) {
    return h('div', { class: 'sb-top' },
      h('button', { class: 'sb-back', type: 'button', 'aria-label': backLabel, onclick: () => { Snd.stop(); location.hash = backHref; } },
        h('span', { 'aria-hidden': 'true' }, '\u2039'), h('span', null, backLabel)));
  }
  function page(cls, ...kids) {
    IR.newScreen();
    const app = document.getElementById('app');
    app.innerHTML = '';
    app.append(h('div', { class: 'screen sb-screen ' + cls }, h('div', { class: 'sb-wrap' }, ...kids)));
  }


  /* Dec 23 2026: shrink the grapheme tiles just enough that every column fits in the space left on screen. */
  function fitBoardTiles(cols) {
    if (!cols || !cols.isConnected) return;
    const tiles = Array.from(cols.querySelectorAll('.sb-tile'));
    tiles.forEach((t) => { t.style.height = ''; t.style.fontSize = ''; t.style.minWidth = ''; });
    const phone = window.innerWidth <= 760;
    let hgt = phone ? 42 : 56;
    const fits = () => Array.from(cols.querySelectorAll('.sb-col')).every((c) => {
      const box = c.querySelector('.sb-tiles');
      return !box || box.scrollHeight <= box.clientHeight + 1;
    }) && cols.scrollHeight <= cols.clientHeight + 1;
    let guard = 0;
    while (!fits() && hgt > 18 && guard++ < 40) {
      hgt -= 2;
      tiles.forEach((t) => {
        t.style.height = hgt + 'px';
        t.style.fontSize = Math.max(15, Math.round(hgt * 0.56)) + 'px';
        t.style.minWidth = Math.round(hgt * 0.92) + 'px';
      });
    }
  }

  /* Student Mode: the highest unit the child has started or finished sets the starting word level (at least Unit 1). */
  function studentLevel() {
    const st = unitState();
    let top = 1;
    for (let u = 2; u <= 15; u++) if (st[u] && (st[u].started || st[u].done)) top = u;
    return top;
  }
  function learnedSound(u) {
    const st = unitState();
    return u <= 1 || !!(st[u] && (st[u].started || st[u].done));
  }

  /* ======================= Blending Board (Teacher Mode and Student Mode) ======================= */
  function blendingBoard() {
    const student = !isTeacher();
    const state = { level: student ? studentLevel() : 5, b: null, v: null, e: null, silent: false, showE: false, lastWord: '' };
    const stage = h('div', { class: 'sb-stage', 'aria-live': 'polite', 'aria-label': 'Word stage' });
    const note = h('p', { class: 'sb-note', 'aria-live': 'polite' }, 'Tap tiles to build a word.');
    const cols = h('div', { class: 'sb-cols' });

    const levelSel = h('select', { class: 'sb-level', 'aria-label': 'Unit level for Random Real Word and tiles' });
    for (let u = 1; u <= 15; u++) levelSel.append(h('option', { value: String(u) }, 'Up to Unit ' + u + ': ' + UNIT_NAMES[u]));
    levelSel.value = String(state.level);
    levelSel.addEventListener('change', () => { state.level = parseInt(levelSel.value, 10); drawCols(); });

    const eToggle = h('button', { class: 'sb-toggle', type: 'button', 'aria-pressed': 'false' }, 'Silent e: off');
    eToggle.addEventListener('click', () => {
      state.showE = !state.showE;
      if (!state.showE) state.silent = false;
      eToggle.setAttribute('aria-pressed', state.showE ? 'true' : 'false');
      eToggle.textContent = 'Silent e: ' + (state.showE ? 'on' : 'off');
      eToggle.classList.toggle('is-on', state.showE);
      drawCols(); drawStage();
    });

    function tile(item, col) {
      const on = state[col] === item.g;
      const learned = student && learnedSound(item.u);
      const b = h('button', { class: 'sb-tile' + (on ? ' is-on' : '') + (learned ? ' is-learned' : ''), 'data-learned': student ? (learned ? '1' : '0') : null, type: 'button', 'data-g': item.g, 'data-col': col,
        'aria-pressed': on ? 'true' : 'false', 'aria-label': item.g + ', as in ' + item.w }, item.g);
      b.addEventListener('click', () => {
        state[col] = on ? null : item.g;
        state.lastWord = '';
        playSound(item.s);
        drawCols(); drawStage();
        note.textContent = 'Tap tiles to build a word.';
      });
      return b;
    }
    function column(title, list, col, kind) {
      const shown = list.filter((x) => x.u <= state.level);
      return h('section', { class: 'sb-col sb-col-' + kind, 'aria-label': title },
        h('h2', { class: 'sb-col-title' }, title),
        h('div', { class: 'sb-tiles' }, shown.map((x) => tile(x, col))));
    }
    function drawCols() {
      cols.innerHTML = '';
      cols.append(column('Beginning', BEGIN, 'b', 'wood'), column('Vowel', VOWEL, 'v', 'sand'), column('Ending', END, 'e', 'wood'));
      cols.classList.toggle('has-e', state.showE);
      if (state.showE) {
        const eb = h('button', { class: 'sb-tile sb-etile' + (state.silent ? ' is-on' : ''), type: 'button', 'aria-pressed': state.silent ? 'true' : 'false', 'aria-label': 'Silent e' }, 'e', h('small', null, 'silent'));
        eb.addEventListener('click', () => { state.silent = !state.silent; drawCols(); drawStage(); });
        cols.append(h('section', { class: 'sb-col sb-col-e', 'aria-label': 'Silent e' }, h('h2', { class: 'sb-col-title' }, 'Silent e'), h('div', { class: 'sb-tiles' }, eb)));
      }
      fitBoardTiles(cols);
    }
    function parts() {
      const p = [];
      if (state.b) p.push({ g: state.b, col: 'b' });
      if (state.v) p.push({ g: state.v, col: 'v' });
      if (state.e) p.push({ g: state.e, col: 'e' });
      if (state.showE && state.silent) p.push({ g: 'e', col: 'silent' });
      return p;
    }
    function word() { return parts().map((p) => p.g).join(''); }
    function soundKey(g, col) {
      const list = col === 'b' ? BEGIN : col === 'v' ? VOWEL : END;
      const it = list.find((x) => x.g === g);
      return it ? it.s : g;
    }
    function drawStage() {
      stage.innerHTML = '';
      const p = parts();
      stage.dataset.word = word();
      if (!p.length) { stage.append(h('span', { class: 'sb-stage-empty' }, 'Build a word here')); return; }
      p.forEach((x) => {
        const t = h('button', { class: 'sb-gbar' + (x.col === 'silent' ? ' is-silent' : ''), type: 'button', 'data-g': x.g, 'aria-label': x.col === 'silent' ? 'Silent e' : 'Hear ' + x.g }, x.g);
        t.addEventListener('click', () => { if (x.col !== 'silent') playSound(soundKey(x.g, x.col)); t.classList.add('is-lit'); setTimeout(() => t.classList.remove('is-lit'), 500); });
        stage.append(t);
      });
    }

    let blending = false;
    async function blendIt() {
      const w = word();
      if (!w || blending) { if (!w) note.textContent = 'Tap some tiles first.'; return; }
      blending = true;
      const bars = Array.from(stage.querySelectorAll('.sb-gbar'));
      const p = parts();
      stage.classList.add('is-blending');
      for (let i = 0; i < bars.length; i++) {
        bars.forEach((b) => b.classList.remove('is-sweep'));
        bars[i].classList.add('is-sweep');
        if (p[i].col !== 'silent') await Promise.race([playSound(soundKey(p[i].g, p[i].col)), IR.sleep(900)]);
        await IR.sleep(120);
      }
      bars.forEach((b) => b.classList.remove('is-sweep'));
      stage.classList.add('is-read');
      await sayWord(w);
      await IR.sleep(400);
      stage.classList.remove('is-blending', 'is-read');
      const real = BANK.find((x) => x.w === w);
      note.textContent = real ? w + ' is a real word.' : 'Blend it again, or tap Swap to change one part.';
      blending = false;
    }
    function swap() {
      const avail = ['b', 'v', 'e'].filter((c) => state[c]);
      if (!avail.length) { note.textContent = 'Tap some tiles first.'; return; }
      const col = avail[Math.floor(Math.random() * avail.length)];
      const list = (col === 'b' ? BEGIN : col === 'v' ? VOWEL : END).filter((x) => x.u <= state.level && x.g !== state[col]);
      if (!list.length) return;
      const pick = list[Math.floor(Math.random() * list.length)];
      state[col] = pick.g;
      playSound(pick.s);
      drawCols(); drawStage();
      note.textContent = 'One part changed. Blend it!';
    }
    function randomWord() {
      const pool = BANK.filter((x) => x.u <= state.level && x.w !== state.lastWord && splitWord(x.w));
      if (!pool.length) { note.textContent = 'No words for this level yet.'; return; }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const s = splitWord(pick.w);
      state.b = s.b; state.v = s.v; state.e = s.e || null; state.silent = s.silent;
      if (s.silent && !state.showE) { state.showE = true; eToggle.setAttribute('aria-pressed', 'true'); eToggle.textContent = 'Silent e: on'; eToggle.classList.add('is-on'); }
      state.lastWord = pick.w;
      drawCols(); drawStage();
      note.textContent = 'Read the word, then tap Blend It!';
    }
    function clear() {
      state.b = state.v = state.e = null; state.silent = false; state.lastWord = '';
      drawCols(); drawStage();
      note.textContent = 'Tap tiles to build a word.';
    }

    const actions = h('div', { class: 'sb-actions' },
      h('button', { class: 'sb-btn sb-blend', type: 'button', onclick: blendIt }, 'Blend It!'),
      h('button', { class: 'sb-btn', type: 'button', 'data-act': 'swap', onclick: swap }, 'Swap'),
      h('button', { class: 'sb-btn', type: 'button', 'data-act': 'random', onclick: randomWord }, 'Random Real Word'),
      h('button', { class: 'sb-btn sb-clear', type: 'button', 'data-act': 'clear', onclick: clear }, 'Clear'));

    page('sb-board ' + (student ? 'sb-student-board' : 'sb-teacher'),
      topBar('#/home', 'Home'),
      h('header', { class: 'sb-head' },
        h('p', { class: 'sb-kicker' }, student ? 'Build, swap and blend words' : 'Teacher Mode'),
        h('h1', null, 'Island Blending Board'),
        h('img', { class: 'sb-mascot', src: 'img/zipA.webp', alt: '' })),
      h('div', { class: 'sb-tools' }, h('label', { class: 'sb-level-lab' }, h('span', null, 'Word level'), levelSel), eToggle),
      h('div', { class: 'sb-sandbar' }, stage),
      note,
      actions,
      cols);
    drawCols(); drawStage();
    requestAnimationFrame(() => fitBoardTiles(cols));
    const onResize = () => { if (cols.isConnected) fitBoardTiles(cols); else window.removeEventListener('resize', onResize); };
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitBoardTiles(cols));
  }

  /* ======================= Student Mode: Island Sound Wall ======================= */
  const CONS_WORD = { b: 'bag', c: 'cat', d: 'dog', f: 'fox', g: 'gum', h: 'hat', j: 'jam', k: 'kid', l: 'log', m: 'map', n: 'net', p: 'pig', r: 'rug', s: 'sun', t: 'top', v: 'vest', w: 'web', y: 'yak', z: 'zip' };
  const FAMILIES = [
    { id: 'short', name: 'Short Vowels', items: [T('a', 1, 'apple'), T('e', 1, 'hen'), T('i', 1, 'pig'), T('o', 1, 'dog'), T('u', 1, 'sun')] },
    { id: 'cons', name: 'Consonants', items: 'bcdfghjklmnprstvwyz'.split('').map((c) => T(c, 0, CONS_WORD[c])) },
    { id: 'digraph', name: 'Digraphs', items: [T('sh', 3, 'ship'), T('ch', 3, 'chin'), T('th', 3, 'bath'), T('wh', 3, 'whip'), T('ck', 3, 'duck'), T('ng', 4, 'king'), T('nk', 4, 'sink'), T('tch', 8, 'match'), T('dge', 8, 'bridge')] },
    { id: 'blend', name: 'Blends', items: [T('bl', 2, 'black'), T('cl', 2, 'clap'), T('fl', 2, 'flag'), T('gl', 2, 'glad'), T('pl', 2, 'plum'), T('sl', 2, 'sled'), T('br', 2, 'brim'), T('cr', 2, 'crab'), T('dr', 2, 'drum'), T('fr', 2, 'frog'), T('gr', 2, 'grin'), T('tr', 2, 'trip'), T('sk', 2, 'skip'), T('sp', 2, 'spin'), T('st', 2, 'stop'), T('sw', 2, 'swim'), T('nd', 2, 'hand'), T('mp', 2, 'lamp'), T('nt', 2, 'tent')] },
    { id: 'silent', name: 'Long Vowels and Silent e', items: [T('a_e', 5, 'cake'), T('i_e', 5, 'kite'), T('o_e', 5, 'home'), T('u_e', 5, 'cube'), T('e_e', 5, 'these')] },
    { id: 'r', name: 'R-Controlled', items: [T('ar', 9, 'shark'), T('or', 9, 'corn'), T('er', 9, 'fern'), T('ir', 9, 'bird'), T('ur', 9, 'turn'), T('air', 10, 'chair')] },
    { id: 'team', name: 'Vowel Teams', items: [T('ai', 11, 'rain'), T('ay', 11, 'play'), T('ee', 11, 'bee'), T('ea', 11, 'leaf'), T('oa', 12, 'boat'), T('igh', 12, 'light'), T('oo', 13, 'moon'), T('aw', 14, 'saw'), T('oi', 15, 'coin'), T('ou', 15, 'cloud')] }
  ];
  function label(g) { return g.replace('_', ''); }

  function soundWall() {
    const st = unitState();
    const unlocked = (u) => u <= 1 || !!(st[u] && (st[u].started || st[u].done));
    let open = 0, total = 0;
    const cardMsg = (msg) => {
      card.innerHTML = '';
      card.append(h('img', { class: 'sw-frill', src: 'img/frill.webp', alt: '' }), h('p', { class: 'sw-card-text' }, msg));
    };
    const card = h('div', { class: 'sw-card', 'aria-live': 'polite' });
    let token = 0;
    async function show(item) {
      const mine = ++token;
      card.innerHTML = '';
      const pic = PICS[item.w];
      card.append(
        h('span', { class: 'sw-card-g' }, label(item.g)),
        pic ? h('img', { class: 'sw-card-pic', src: pic, alt: item.w }) : null,
        h('span', { class: 'sw-card-word' }, item.w),
        IR.speakerBtn(() => playSound(item.s).then(() => IR.sleep(200)).then(() => sayWord(item.w)), 'Hear ' + label(item.g) + ' and ' + item.w + ' again'));
      await playSound(item.s);
      if (mine !== token) return;
      await IR.sleep(250);
      if (mine !== token) return;
      await sayWord(item.w);
    }
    const wall = h('div', { class: 'sw-wall' });
    FAMILIES.forEach((f) => {
      const grid = h('div', { class: 'sw-shells' });
      f.items.forEach((item) => {
        total++;
        const on = unlocked(item.u);
        if (on) open++;
        const unitLab = item.u === 0 ? 'Foundations' : 'Unit ' + item.u;
        const b = h('button', { class: 'sw-shell' + (on ? ' is-open' : ' is-locked'), type: 'button', 'data-g': item.g, 'data-open': on ? '1' : '0',
          'aria-label': on ? label(item.g) + ', as in ' + item.w : 'A shell that opens in ' + unitLab },
          on ? h('span', { class: 'sw-g' }, label(item.g)) : h('span', { class: 'sw-lock', 'aria-hidden': 'true' }, h('span', { class: 'sw-lock-u' }, item.u === 0 ? 'F' : String(item.u))));
        b.addEventListener('click', () => {
          if (!on) { token++; cardMsg('This shell opens in ' + unitLab + '.'); return; }
          wall.querySelectorAll('.sw-shell.is-pick').forEach((x) => x.classList.remove('is-pick'));
          b.classList.add('is-pick');
          show(item);
        });
        grid.append(b);
      });
      wall.append(h('section', { class: 'sw-family', 'aria-label': f.name }, h('h2', { class: 'sw-family-name' }, f.name), grid));
    });
    page('sb-student',
      topBar('#/home', 'Home'),
      h('header', { class: 'sb-head' },
        h('p', { class: 'sb-kicker' }, open + ' of ' + total + ' sounds open'),
        h('h1', null, 'Island Sound Wall')),
      card,
      wall);
    cardMsg('Tap a glowing shell to hear its sound.');
  }

  /* Dec 23 2026: Student Mode and Teacher Mode share the same Island Blending Board. */
  function render() {
    blendingBoard();
  }
  function route(hash) {
    if (/^#\/soundboard\/?$/.test(hash)) { render(); return true; }
    return false;
  }
  IR.soundBoard = { render, route, lessonProgress, unitState, playSound, sayWord, splitWord, BANK, PICS, UNIT_NAMES, isTeacher, FAMILIES };
  IR.soundBoardRoute = route;

  /* Re-draw if the grown-up switches mode while this page is open. */
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('.tm-switch') && /^#\/soundboard/.test(location.hash)) setTimeout(render, 0);
  }, true);

  /* ---------- entry points: Home Word Games menu and the Word Games page ---------- */
  function entryLabel() { return 'Sound Board'; }
  function addMenuCard() {
    document.querySelectorAll('.sidecards.sidecards-units:not(.sbunits)').forEach((grid) => {
      const lab = entryLabel();
      let card = grid.querySelector('.sb-entry-card');
      if (!card) {
        card = h('a', { class: 'sidecard sb-entry-card', href: '#/soundboard' },
          h('span', { class: 'sidecard-pic sb-entry-pic', 'aria-hidden': 'true' }, h('span', { class: 'sb-entry-shells' }, h('i', null, 'sh'), h('i', null, 'o'), h('i', null, 'p'))),
          h('span', { class: 'sidecard-name sb-entry-name' }, lab),
          h('span', { class: 'sidecard-sub sb-entry-sub' }, ''));
        grid.insertBefore(card, grid.firstChild);
      }
      card.querySelector('.sb-entry-name').textContent = lab;
      card.querySelector('.sb-entry-sub').textContent = 'Build and blend words';
      card.setAttribute('aria-label', lab + '. Open the ' + lab + '.');
    });
  }
  function addPickerCard() {
    if (!/^#\/practice\/?$/.test(location.hash || '')) return;
    const first = document.querySelector('#app .ir-unitpick-card');
    const host = first && first.parentElement;
    if (!host) return;
    const lab = entryLabel();
    let card = host.querySelector('.sb-entry-pick');
    if (!card) {
      card = h('a', { class: 'sb-entry-pick', href: '#/soundboard' }, h('span', { class: 'sb-entry-shells', 'aria-hidden': 'true' }, h('i', null, 'sh'), h('i', null, 'o'), h('i', null, 'p')), h('span', { class: 'sb-entry-picktext' }, h('b', null, lab), h('span', null, '')));
      host.insertBefore(card, host.firstChild);
    }
    card.querySelector('b').textContent = lab;
    card.querySelector('.sb-entry-picktext span').textContent = 'Build, swap and blend words on the island sand bar';
  }
  let queued = false;
  function scan() { queued = false; addMenuCard(); addPickerCard(); }
  function queue() { if (queued) return; queued = true; requestAnimationFrame(scan); }
  function start() { new MutationObserver(queue).observe(document.body, { childList: true, subtree: true }); queue(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
