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
        u.lang = 'en-US'; u.rate = 1.0;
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
    if (/^[bcdfgpst][lr]$|^s[bcdfgklmnptw]$/.test(bare) || /^(nd|nt|mp|ft|lt|nk|sk)$/.test(bare)) {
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
    [1, 'cat map hat bag pig sit dog log sun cup hen bed jam net rug fox bus cap mop top pot fan nap bug mud hut web van zip kid gum bat dig hot tub at an in on up it am ant'],
    [1, 'bell doll hill kiss mess puff jazz'],
    [2, 'flag frog drum crab lamp hand nest stop swim tent clap sled plum spin trip skip plan glad drop slip grin snack smell dress and'],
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
      const at = w.indexOf(v.g);
      if (at < 0) continue;
      const b = w.slice(0, at), e = w.slice(at + v.g.length);
      const beginOk = !b || BEGIN.some((x) => x.g === b);
      let ends = null;
      if (!e) ends = [];
      else if (END.some((x) => x.g === e)) ends = [e];
      else if (e.length === 2 && END.some((x) => x.g === e[0]) && END.some((x) => x.g === e[1])) ends = [e[0], e[1]];
      if (beginOk && ends && (b || e || silent)) return { b, v: v.g, e, ends, silent, word };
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
    if (u <= 1) return true;
    const here = (IR.trailPlace && IR.trailPlace().here) || 1;
    if (here > 0 && u === here) return true;
    const st = unitState();
    return !!(st[u] && st[u].done);
  }
  const UPTO_KEY = 'ir_soundboard_upto';
  function hereUnit() {
    try {
      const here = IR.trailPlace && IR.trailPlace().here;
      if (typeof here === 'number' && here >= 0 && here <= 22) return here;
    } catch (e) { /* trailPlace not ready */ }
    return 1;
  }
  function readUpto() {
    try {
      const v = localStorage.getItem(UPTO_KEY);
      if (v === 'all') return 'all';
      if (v != null && v !== '') {
        const n = parseInt(v, 10);
        if (n >= 0 && n <= 22) return n;
      }
    } catch (e) { /* storage blocked */ }
    return hereUnit();
  }
  function saveUpto(v) {
    try { localStorage.setItem(UPTO_KEY, String(v)); } catch (e) { /* storage blocked */ }
  }
  function taughtThrough(u, upto) {
    return upto === 'all' || u <= upto;
  }
  function uptoText(upto) {
    if (upto === 'all') return 'Sounds up to All sounds';
    if (upto === 0) return 'Sounds up to Foundations';
    const name = UNIT_NAMES[upto] || '';
    return 'Sounds up to Unit ' + upto + (name ? ': ' + name : '');
  }
  function studentTabs(active) {
    const tab = (id, label, href) => {
      const b = h('button', { class: 'sb-tab' + (active === id ? ' is-on' : ''), type: 'button', role: 'tab', 'aria-selected': active === id ? 'true' : 'false' }, label);
      b.addEventListener('click', () => { if (location.hash !== href) location.hash = href; });
      return b;
    };
    return h('div', { class: 'sb-tabs', role: 'tablist', 'aria-label': 'Sound Wall or Build Words' },
      tab('wall', 'Sound Wall', '#/soundboard'),
      tab('build', 'Build Words', '#/soundboard/build'));
  }

  /* ======================= Blending Board (Teacher Mode and Student Mode) ======================= */
  function blendingBoard() {
    const student = !isTeacher();
    const state = { upto: student ? 'all' : readUpto(), b: null, v: null, ends: [], silent: false, showE: false, lastWord: '' };
    const stage = h('div', { class: 'sb-stage', 'aria-live': 'polite', 'aria-label': 'Word stage' });
    const note = h('p', { class: 'sb-note', 'aria-live': 'polite' }, 'Tap tiles to build a word.');
    const cols = h('div', { class: 'sb-cols' });
    const uptoHead = student ? null : h('p', { class: 'sb-upto' }, uptoText(state.upto));

    const levelSel = h('select', { class: 'sb-level', 'aria-label': 'Sounds up to' });
    levelSel.append(h('option', { value: '0' }, 'Foundations'));
    for (let u = 1; u <= 22; u++) levelSel.append(h('option', { value: String(u) }, 'Unit ' + u));
    levelSel.append(h('option', { value: 'all' }, 'All sounds'));
    levelSel.value = String(state.upto);
    levelSel.addEventListener('change', () => {
      state.upto = levelSel.value === 'all' ? 'all' : parseInt(levelSel.value, 10);
      saveUpto(state.upto);
      state.b = state.v = null;
      state.ends = [];
      state.silent = false;
      if (uptoHead) uptoHead.textContent = uptoText(state.upto);
      syncSilentToggle();
      drawCols(); drawStage();
    });
    function boardShows(u) {
      return student ? learnedSound(u) : taughtThrough(u, state.upto);
    }

    const eToggle = h('button', { class: 'sb-toggle', type: 'button', 'aria-pressed': 'false' }, 'Silent e: off');
    eToggle.addEventListener('click', () => {
      state.showE = !state.showE;
      if (!state.showE) state.silent = false;
      eToggle.setAttribute('aria-pressed', state.showE ? 'true' : 'false');
      eToggle.textContent = 'Silent e: ' + (state.showE ? 'on' : 'off');
      eToggle.classList.toggle('is-on', state.showE);
      drawCols(); drawStage();
    });
    function syncSilentToggle() {
      const open = boardShows(5);
      eToggle.hidden = !open;
      if (!open) {
        state.showE = false;
        state.silent = false;
        eToggle.setAttribute('aria-pressed', 'false');
        eToggle.textContent = 'Silent e: off';
        eToggle.classList.remove('is-on');
      }
    }

    function endingOn(g) { return state.ends.indexOf(g) >= 0; }
    function tapEnding(item) {
      const g = item.g;
      const at = state.ends.indexOf(g);
      if (at >= 0) state.ends.splice(at, 1);
      else if (g.length > 1) state.ends = [g];
      else if (state.ends.length === 1 && state.ends[0].length === 1) state.ends = [state.ends[0], g];
      else state.ends = [g];
    }
    function tile(item, col) {
      const on = col === 'e' ? endingOn(item.g) : state[col] === item.g;
      const learned = student && learnedSound(item.u);
      const b = h('button', { class: 'sb-tile' + (on ? ' is-on' : '') + (learned ? ' is-learned' : ''), 'data-learned': student ? (learned ? '1' : '0') : null, type: 'button', 'data-g': item.g, 'data-col': col,
        'aria-pressed': on ? 'true' : 'false', 'aria-label': item.g + ', as in ' + item.w }, item.g);
      b.addEventListener('click', () => {
        if (col === 'e') tapEnding(item);
        else state[col] = on ? null : item.g;
        state.lastWord = '';
        playSound(item.s);
        drawCols(); drawStage();
        const built = word();
        if (student && state.v && built && (state.b || state.ends.length || state.silent)) {
          note.textContent = built;
          sayWord(built);
        } else note.textContent = state.b ? 'Tap tiles to build a word.' : 'Beginning is optional. Tap skip, or tap a beginning sound.';
      });
      return b;
    }
    function skipTile() {
      const on = !state.b;
      const b = h('button', { class: 'sb-tile sb-skip' + (on ? ' is-on' : ''), type: 'button', 'data-g': '', 'data-col': 'b', 'data-skip': '1',
        'aria-pressed': on ? 'true' : 'false', 'aria-label': 'Skip beginning' }, 'skip');
      b.addEventListener('click', () => {
        state.b = null;
        state.lastWord = '';
        drawCols(); drawStage();
        note.textContent = 'Beginning skipped. Tap a vowel to start the word.';
      });
      return b;
    }
    function column(title, list, col, kind) {
      const shown = list.filter((x) => boardShows(x.u));
      const tiles = shown.map((x) => tile(x, col));
      if (col === 'b') tiles.unshift(skipTile());
      return h('section', { class: 'sb-col sb-col-' + kind, 'aria-label': title },
        h('h2', { class: 'sb-col-title' }, title),
        col === 'b' ? h('p', { class: 'sb-col-hint' }, 'Optional') : null,
        h('div', { class: 'sb-tiles' }, tiles));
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
      state.ends.forEach((g) => p.push({ g, col: 'e' }));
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
        t.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (x.col !== 'silent') playSound(soundKey(x.g, x.col));
          t.classList.add('is-lit');
          setTimeout(() => t.classList.remove('is-lit'), 500);
        });
        stage.append(t);
      });
      const built = word();
      if (built) {
        const say = h('button', { class: 'sb-sayword', type: 'button', 'aria-label': 'Read ' + built }, built);
        say.addEventListener('click', (ev) => { ev.stopPropagation(); sayWord(built); });
        stage.append(say);
      }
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
      const avail = [];
      if (state.b) avail.push('b');
      if (state.v) avail.push('v');
      if (state.ends.length) avail.push('e');
      if (!avail.length) { note.textContent = 'Tap some tiles first.'; return; }
      const col = avail[Math.floor(Math.random() * avail.length)];
      if (col === 'e') {
        const cur = state.ends.join('');
        const list = END.filter((x) => boardShows(x.u) && x.g !== cur);
        if (!list.length) return;
        const pick = list[Math.floor(Math.random() * list.length)];
        state.ends = [pick.g];
        playSound(pick.s);
      } else {
        const list = (col === 'b' ? BEGIN : VOWEL).filter((x) => boardShows(x.u) && x.g !== state[col]);
        if (!list.length) return;
        const pick = list[Math.floor(Math.random() * list.length)];
        state[col] = pick.g;
        playSound(pick.s);
      }
      drawCols(); drawStage();
      note.textContent = 'One part changed. Blend it!';
    }
    function randomWord() {
      const shown = (g, list) => list.some((x) => x.g === g && boardShows(x.u));
      const usable = (w) => {
        const s = splitWord(w);
        if (!s) return null;
        if (s.b && !shown(s.b, BEGIN)) return null;
        if (!shown(s.v, VOWEL)) return null;
        let ends = s.ends || [];
        if (ends.length === 1 && ends[0].length > 1 && !shown(ends[0], END)) {
          const pair = ends[0];
          if (pair.length === 2 && shown(pair[0], END) && shown(pair[1], END)) ends = [pair[0], pair[1]];
          else return null;
        } else if (!ends.every((g) => shown(g, END))) return null;
        return { b: s.b, v: s.v, ends, silent: s.silent };
      };
      const pool = BANK.filter((x) => boardShows(x.u) && x.w !== state.lastWord && usable(x.w));
      if (!pool.length) { note.textContent = 'No words for this level yet.'; return; }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const s = usable(pick.w);
      state.b = s.b || null; state.v = s.v; state.ends = s.ends || []; state.silent = s.silent;
      if (s.silent && !state.showE) { state.showE = true; eToggle.setAttribute('aria-pressed', 'true'); eToggle.textContent = 'Silent e: on'; eToggle.classList.add('is-on'); }
      state.lastWord = pick.w;
      drawCols(); drawStage();
      note.textContent = 'Read the word, then tap Blend It!';
    }
    function clear() {
      state.b = state.v = null; state.ends = []; state.silent = false; state.lastWord = '';
      drawCols(); drawStage();
      note.textContent = 'Tap tiles to build a word.';
    }

    const actions = h('div', { class: 'sb-actions' },
      h('button', { class: 'sb-btn sb-blend', type: 'button', onclick: blendIt }, 'Blend It!'),
      h('button', { class: 'sb-btn', type: 'button', 'data-act': 'swap', onclick: swap }, 'Swap'),
      h('button', { class: 'sb-btn', type: 'button', 'data-act': 'random', onclick: randomWord }, 'Random Real Word'),
      h('button', { class: 'sb-btn sb-clear', type: 'button', 'data-act': 'clear', onclick: clear }, 'Clear'));

    syncSilentToggle();
    const sandbar = h('div', { class: 'sb-sandbar' }, stage);
    sandbar.addEventListener('click', () => { const w = word(); if (w) sayWord(w); });
    page('sb-board ' + (student ? 'sb-student-board' : 'sb-teacher'),
      topBar('#/home', 'Home'),
      student ? studentTabs('build') : null,
      h('header', { class: 'sb-head' },
        h('p', { class: 'sb-kicker' }, student ? 'Build, swap and blend words' : 'Teacher Mode'),
        h('h1', null, student ? 'Build Words' : 'Island Blending Board'),
        uptoHead,
        h('img', { class: 'sb-mascot', src: 'img/zipA.webp', alt: '' })),
      h('div', { class: 'sb-tools' }, student ? null : h('label', { class: 'sb-level-lab' }, h('span', null, 'Sounds up to:'), levelSel), eToggle),
      sandbar,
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
    const unlocked = (u) => learnedSound(u);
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
      studentTabs('wall'),
      h('header', { class: 'sb-head' },
        h('p', { class: 'sb-kicker' }, open + ' of ' + total + ' sounds open'),
        h('h1', null, 'Island Sound Wall'),
        open < total ? h('p', { class: 'sw-more' }, 'More sounds unlock as you finish units') : null),
      card,
      wall);
    cardMsg(open === 0 ? 'More sounds unlock as you finish units' : 'Tap a glowing shell to hear its sound.');
  }

  function render() {
    if (isTeacher()) { blendingBoard(); return; }
    if (/^#\/soundboard\/build\/?$/.test(location.hash || '')) blendingBoard();
    else soundWall();
  }
  function route(hash) {
    if (/^#\/soundboard(?:\/build)?\/?$/.test(hash)) { render(); return true; }
    return false;
  }
  function entryLabel() { return isTeacher() ? 'Sound Board' : 'Sound Wall'; }
  IR.soundBoard = { render, route, lessonProgress, unitState, playSound, sayWord, splitWord, BANK, PICS, UNIT_NAMES, isTeacher, FAMILIES, entryLabel };
  IR.soundBoardRoute = route;

  /* Re-draw if the grown-up switches mode while this page is open. */
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('.tm-switch') && /^#\/soundboard/.test(location.hash)) setTimeout(render, 0);
  }, true);
})();
