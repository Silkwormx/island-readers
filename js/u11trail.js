/* Unit 1, short a: a sample guided trail. Other units stay on their own routes.
   Inside a stop the child only has Home and Repeat. The stop moves itself.
   Teacher mode (html.teach) also shows Back and Next.
   Every answer choice wears a number badge so a class can call the number. */
(function () {
  'use strict';
  const IR = window.IR;
  const PACK = window.IR_DATA_U123;
  if (!IR || !PACK) return;
  const { h, icon, shuffle, Snd } = IR;
  const SFX = IR.A.sfx;
  /* Flip to false when the kid build should hide Next. Activities still auto-advance. */
  const PREVIEW_NEXT = true;
  const READ_KEY = 'ir_u11_read';
  const PROG_KEY = 'ir_u11_prog';
  const SESS_KEY = 'ir_u11_trail';
  const SIT_KEY = 'ir_u11_sit';
  /* Research dosage. One place for the numbers. */
  const DOSE = {
    groupMin: 6,
    groupMax: 10,
    groupDefault: 8,
    heartMin: 3,
    heartMax: 5,
    heartMissedMax: 3,
    compMin: 2,
    compMax: 3,
    sittingMin: 4,
    sittingMax: 6,
    sittingDefault: 5,
    recapMin: 3,
    recapMax: 5,
    firstTryGem: 0.9,
    longerPerSitting: 1
  };
  const ACC_KEY = 'ir_u11_acc';
  const SEEN_KEY = 'ir_u11_seen';
  const LONG_KEY = 'ir_u11_long';
  const FOCUS = '#C95A10';
  const REC = { a: 1, m: 1, n: 1, p: 1, s: 1, t: 1 };
  let timer = 0;

  const SVG = {
    tree: '<svg viewBox="0 0 200 120" aria-hidden="true"><path d="M100 110 V48" stroke="#6b4a2e" stroke-width="8" stroke-linecap="round"/><path d="M100 78 C70 90 40 70 28 96 M100 70 C130 88 160 66 176 94 M100 60 C76 40 48 48 36 30 M100 56 C128 34 162 42 174 24" fill="none" stroke="#7d5a38" stroke-width="3"/><ellipse cx="100" cy="36" rx="46" ry="22" fill="#3f7d45"/><ellipse cx="78" cy="42" rx="28" ry="16" fill="#4e9454"/><ellipse cx="126" cy="40" rx="30" ry="16" fill="#2f6a3a"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>'
  };
  const PICS = {
    mat: { kind: 'img', src: 'img/u11-mat.jpg', alt: 'A mat' },
    pan: { kind: 'img', src: 'img/u11-pan.jpg', alt: 'A pan' },
    map: { kind: 'img', src: 'img/u11-map.jpg', alt: 'A map' },
    man: { kind: 'img', src: 'img/u11-man.jpg', alt: 'A man' },
    fan: { kind: 'img', src: 'img/u11-fan.jpg', alt: 'A fan' },
    samsat: { kind: 'img', src: 'img/u11-sam-sat.jpg', alt: 'Sam sat at a mat' },
    sammap: { kind: 'img', src: 'img/u11-sam-map.jpg', alt: 'Sam taps a map' },
    sampan: { kind: 'img', src: 'img/u11-sam-pan.jpg', alt: 'Sam taps a pan' },
    samfan: { kind: 'img', src: 'img/u11-sam-fan.jpg', alt: 'Sam taps a fan' },
    mansat: { kind: 'img', src: 'img/u11-man-sat.jpg', alt: 'A man sat at a mat' },
    pamsat: { kind: 'img', src: 'img/u11-pam-sat.jpg', alt: 'Pam sat at a mat' },
    ant: { kind: 'img', src: 'foundation/img/objects/ant.jpg', alt: 'An ant' },
    apple: { kind: 'img', src: 'foundation/img/objects/apple.jpg', alt: 'An apple' },
    cat: { kind: 'img', src: 'img/u1pics/cat.webp', alt: 'A cat' },
    cap: { kind: 'img', src: 'img/u5_c_cap.webp', alt: 'A cap' },
    hat: { kind: 'img', src: 'foundation/img/objects/hat.jpg', alt: 'A hat' },
    nap: { kind: 'img', src: 'img/u11-sam-nap.jpg', alt: 'A nap' }
  };
  const POSE = {
    zip: 'img/zip-show/listen.webp',
    point: 'img/zip-show/point.webp',
    apple: 'img/zf/zip-apple.webp',
    cheer: 'img/zip-show/cheer.webp',
    nap: 'img/zip-show/think.webp',
    tap: 'img/zip-show/drum.webp',
    surf: 'img/zip-show/surf.webp',
    bell: 'img/zip-show/bell.webp',
    frill: 'img/zip-show/frill-wave.webp',
    frillcheer: 'img/zip-show/frill-cheer.webp',
    both: 'img/zip-show/frill-highfive.webp'
  };

  const TWIST_LINES = [
    { line: 'Sam sat at a mat.', art: 'img/u11-sam-sat.jpg' },
    { line: 'Pam sat at a mat.', art: 'img/u11-pam-sat.jpg' },
    { line: 'A man sat at a mat.', art: 'img/u11-man-sat.jpg' }
  ];
  const CHANT_LINES = [
    { line: 'Mat. Map. Man.', art: 'img/u11-man.jpg' },
    { line: 'Sat. Sap. Sam.', art: 'img/u11-sam-sat.jpg' },
    { line: 'Tap. Tap. Pan.', art: 'img/u11-sam-pan.jpg' },
    { line: 'Pam sat. Sam sat.', art: 'img/u11-sam-pam.jpg' }
  ];
  /* Hear the sound, match and sort, build, read a sentence, then the stories. */
  const STOPS = [
    { id: 'listen', name: 'Find the sound', gem: 'img/gem_01_ruby.webp', gemName: 'ruby', beats: ['song', 'where', 'linechant'] },
    { id: 'pics', name: 'Picture and sentence', gem: 'img/gem_03_amber.webp', gemName: 'amber', beats: ['picsent', 'twist'] },
    { id: 'sort', name: 'Sort', gem: 'img/gem_05_emerald.webp', gemName: 'emerald', beats: ['sort'] },
    /* IR-135: Build a word plays Tide Pool Spell-Up then Reef Spelling Path; Pack the satchel ends with Frill's Lantern Chain. Stop ids stay, so saved gems keep their stops. */
    { id: 'spell', name: 'Build a word', gem: 'img/gem_02_fireopal.webp', gemName: 'fire opal', beats: ['buildword', 'reef'] },
    { id: 'satchel', name: 'Spell the words', gem: 'img/gem_08_amethyst.webp', gemName: 'amethyst', beats: ['satchel', 'chant', 'lanterns'] },
    { id: 'read', name: 'Read and choose', gem: 'img/gem_06_aquamarine.webp', gemName: 'aquamarine', beats: ['fill'] },
    { id: 'book-map-pan', name: 'Sam and a map', gem: 'img/gem_04_topaz.webp', gemName: 'topaz', beats: ['book', 'ask'], book: 'map-pan' },
    { id: 'book-fat-fan', name: 'Pam and a fan', gem: 'img/gem_07_sapphire.webp', gemName: 'sapphire', beats: ['book', 'ask'], book: 'fat-fan' },
    { id: 'book-tap-map', name: 'Pat and a map', gem: 'img/gem_09_rosequartz.webp', gemName: 'rose quartz', beats: ['book', 'ask'], book: 'tap-map' }
  ];
  const OLD_STOPS = ['listen', 'spell', 'pics', 'sort', 'satchel', 'book-map-pan', 'book-fat-fan', 'book-tap-map', 'read'];

  const BOOKS = [
    {
      id: 'map-pan', title: 'Sam and a map', at: 2, thumb: 'img/u11-sam-hello.jpg',
      blurb: 'I tap a map. Sam sat at a mat.',
      pages: [
        { line: 'I am Sam.', art: 'img/u11-sam-hello.jpg', hello: true, alt: 'Sam waves hello to Zip and Frill' },
        { line: 'I tap a map.', art: 'img/u11-sam-map.jpg', alt: 'Sam taps a map' },
        { line: 'Sam sat at a mat.', art: 'img/u11-sam-sat.jpg', alt: 'Sam sat at a mat' },
        { line: 'A man sat at a mat.', art: 'img/u11-man-sat.jpg', alt: 'A man sat at a mat' },
        { line: 'Pam sat at a mat.', art: 'img/u11-pam-sat.jpg', alt: 'Pam sat at a mat' },
        { line: 'Sam sat. Pam sat.', art: 'img/u11-sam-pam.jpg', alt: 'Sam and Pam sat' },
        { line: 'I nap at a mat.', art: 'img/u11-sam-nap.jpg', alt: 'Sam naps at a mat' }
      ],
      ask: [
        { q: 'What does Sam tap?', line: 'I tap a map.', who: 'img/u11-sam-hello.jpg', choices: ['map', 'mat', 'man'], answer: 'map' },
        { q: 'What does Sam sit on?', line: 'Sam sat at a mat.', who: 'img/u11-sam-hello.jpg', choices: ['mat', 'map', 'fan'], answer: 'mat' }
      ]
    },
    {
      id: 'fat-fan', title: 'Pam and a fan', at: 4, thumb: 'img/u11-pam-hello.jpg',
      blurb: 'I tap a fan. Pam sat at a mat.',
      pages: [
        { line: 'I am Pam.', art: 'img/u11-pam-hello.jpg', hello: true, alt: 'Pam waves hello to Zip and Frill' },
        { line: 'I tap a fan.', art: 'img/u11-pam-fan.jpg', alt: 'Pam taps a fan' },
        { line: 'Pam sat at a mat.', art: 'img/u11-pam-sat.jpg', alt: 'Pam sat at a mat' },
        { line: 'A man sat.', art: 'img/u11-man-sat.jpg', alt: 'A man sat' },
        { line: 'Pat sat at a mat.', art: 'img/u11-pat-sat.jpg', alt: 'Pat sat at a mat' },
        { line: 'Pam sat. Sam sat.', art: 'img/u11-sam-pam.jpg', alt: 'Pam and Sam sat' },
        { line: 'I nap.', art: 'img/u11-pam-nap.jpg', alt: 'Pam naps' }
      ],
      ask: [
        { q: 'What does Pam tap?', line: 'I tap a fan.', who: 'img/u11-pam-hello.jpg', choices: ['fan', 'pan', 'map'], answer: 'fan' },
        { q: 'What does Pam sit on?', line: 'Pam sat at a mat.', who: 'img/u11-pam-hello.jpg', choices: ['mat', 'map', 'fan'], answer: 'mat' }
      ]
    },
    {
      id: 'tap-map', title: 'Pat and a map', at: 5, thumb: 'img/u11-pat-sat.jpg',
      blurb: 'Pat sat at a mat. I tap a map.',
      pages: [
        { line: 'Pat sat at a mat.', art: 'img/u11-pat-sat.jpg', alt: 'Pat sat at a mat' },
        { line: 'I tap a map.', art: 'img/u11-pat-map.jpg', alt: 'Pat taps a map' },
        { line: 'I tap a pan.', art: 'img/u11-pat-pan.jpg', alt: 'Pat taps a pan' },
        { line: 'A man sat at a mat.', art: 'img/u11-man-sat.jpg', alt: 'A man sat at a mat' },
        { line: 'Pat sat. Pam sat.', art: 'img/u11-pat-pam.jpg', alt: 'Pat and Pam sat' },
        { line: 'I sat at a mat.', art: 'img/u11-pat-sat.jpg', alt: 'Pat sat at a mat' }
      ],
      ask: [
        { q: 'Pat taps a map. What else does Pat tap?', line: 'I tap a pan.', who: 'img/u11-pat-sat.jpg', choices: ['pan', 'fan', 'mat'], answer: 'pan' },
        { q: 'What does Pat sit on?', line: 'Pat sat at a mat.', who: 'img/u11-pat-sat.jpg', choices: ['mat', 'map', 'fan'], answer: 'mat' }
      ]
    }
  ];

  const BUILDS = {
    satchel: {
      title: 'Pack the satchel', scene: 'satchel', done: 'Packed.',
      steps: [
        { line: 'I tap a', blank: true, pic: 'map', say: 'I tap a blank', full: 'I tap a map.', choices: ['map', 'mat', 'fan'], answer: 'map', part: 'map' },
        { line: 'I tap a', blank: true, pic: 'fan', say: 'I tap a blank', full: 'I tap a fan.', choices: ['fan', 'pan', 'map'], answer: 'fan', part: 'fan' },
        { line: 'I tap a', blank: true, pic: 'mat', say: 'I tap a blank', full: 'I tap a mat.', choices: ['mat', 'map', 'fan'], answer: 'mat', part: 'mat' }
      ]
    },
    raft: {
      title: 'Build a raft', scene: 'raft', done: 'The raft is set.',
      steps: [
        { line: 'A man sat at a', blank: true, say: 'A man sat at a blank', choices: ['mat', 'map', 'fan'], answer: 'mat', part: 'mat' },
        { line: 'I tap a fan.', say: 'I tap a fan.', choices: ['fan', 'pan', 'map'], answer: 'fan', part: 'fan' },
        { line: 'I tap a map.', say: 'I tap a map.', choices: ['map', 'mat', 'fan'], answer: 'map', part: 'map' }
      ]
    },
    tree: {
      title: 'Light the tree', scene: 'tree', done: 'Lit.',
      steps: [
        { line: 'I tap. I tap.', say: 'I tap. I tap.', choices: ['tap', 'pat', 'fan'], answer: 'tap', part: 'l1' },
        { line: 'Pat sat at a', blank: true, say: 'Pat sat at a', choices: ['mat', 'map', 'fan'], answer: 'mat', part: 'l2' },
        { line: 'I tap a pan.', say: 'I tap a pan.', choices: ['pan', 'map', 'mat'], answer: 'pan', part: 'l3' }
      ]
    }
  };

  function W(w) { return 'audio/w_' + String(w).toLowerCase().replace(/[^a-z]/g, '') + '.mp3'; }
  function lineKey(text) {
    return String(text).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* The sentence read after a story question is answered: its own clip at the direction pace (data_ask_lines.js), else the line clip. */
  function sayAnswer(text) {
    const c = window.IR_ASK_LINES && IR_ASK_LINES[lineKey(text)];
    return c ? Snd.play(c) : sayText(text);
  }
  /* Last resort for a line with no recording: say the words one by one. A word with no clip is skipped (Snd.seq used to stop there and leave the rest silent). */
  function seqSoft(files) {
    Snd.stop(); const id = Snd.id;
    return (async () => {
      for (const f of files) {
        if (Snd.id !== id) return false;
        await Snd.play(f, { keep: true });
        if (Snd.id !== id) return false;
        await IR.sleep(70);
      }
      return true;
    })();
  }
  function sayText(text) {
    const key = lineKey(text);
    const clip = window.IR_U11_LINES && IR_U11_LINES[key];
    if (clip) return Snd.play(clip);
    if (window.console && console.warn) console.warn('u11 line has no clip:', key);
    const files = String(text).replace(/\bblank\b/gi, '').split(/\s+/).filter(Boolean).map(W);
    return files.length ? seqSoft(files) : Promise.resolve(false);
  }
  function partsOf(word) {
    const letters = String(word).toLowerCase().replace(/[^a-z]/g, '').split('');
    const files = [];
    const missing = [];
    letters.forEach((ch) => {
      if (REC[ch]) files.push('audio/phonemes/' + ch + '.mp3');
      else missing.push(ch);
    });
    files.push(W(word));
    return { files: files, missing: missing };
  }
  /* A hint says the word once. Saying it twice, 350 ms apart, sounded like an echo (fixed in the gem trails Dec 6, here Dec 7). */
  function cueWord(word) { return sayText(word); }
  /* Audio play() promises never resolve if another clip stops them, so a cap keeps the game moving. */
  function whenDone(p, cap) {
    return new Promise((resolve) => {
      let done = false;
      const fin = () => { if (done) return; done = true; resolve(); };
      setTimeout(fin, cap);
      Promise.resolve(p).then(fin, fin);
    });
  }
  /* After a correct answer, the next slide comes in about 0.75s in both
     student and teacher (smart board) mode. Next can skip at once. */
  const AFTER_RIGHT = 750;
  /* Wait for the spoken answer, then a short pause. A hung, muted, or stopped clip still advances. */
  const SAID_CAP = 8000;
  function goAfterRight(view, fn, said) {
    let moved = false;
    const go = () => { if (moved || !view.scr.ok()) return; moved = true; fn(); };
    view.setNext(go);
    if (!said) { view.auto(AFTER_RIGHT, go); return go; }
    const t0 = Date.now();
    const gen = Snd.cancelGen || 0;
    whenDone(said, SAID_CAP).then(() => {
      if (moved || !view.scr.ok()) return;
      if ((Snd.cancelGen || 0) !== gen) return;
      view.auto(Math.max(250, AFTER_RIGHT - (Date.now() - t0)), go);
    });
    return go;
  }
  /* Heart words in Unit 1: I and a (a word by itself says /u/). The heart sits ABOVE the word. */
  const HEART = { i: 1, a: 1 };
  /* Only these words mark letter a as the short a /ae/ sound.
     Not say, yawn, laugh, start, wide, or the article a. */
  const SHORT_A_WORDS = {
    aa: 1, ant: 1, and: 1, apple: 1, ask: 1, at: 1, am: 1, an: 1,
    cat: 1, cap: 1, clap: 1,
    flat: 1, fan: 1,
    ha: 1, hat: 1,
    mat: 1, map: 1, man: 1,
    nap: 1,
    sat: 1, sam: 1, sap: 1,
    tap: 1, tan: 1,
    pam: 1, pan: 1, pat: 1
  };
  function shortAMarks(tok) {
    const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
    if (!SHORT_A_WORDS[bare]) return null;
    const marks = {};
    for (let i = 0; i < bare.length; i++) if (bare[i] === 'a') marks[i] = 1;
    return marks;
  }
  /* Isolated sounds in lyrics are written /a/, /i/, /o/, /e/, /u/. Highlight the whole slash pair. */
  function appendLyricTok(parent, tok, marksFn, cls) {
    const s = String(tok);
    const re = /\/[aeiouAEIOU]\//g;
    let last = 0;
    let m;
    let found = false;
    while ((m = re.exec(s))) {
      found = true;
      if (m.index > last) parent.append(s.slice(last, m.index));
      const opts = { class: cls + ' u11t-sound' };
      if (cls === 'u11t-aa' || cls === 'a') opts.style = 'color:' + FOCUS;
      parent.append(h('span', opts, m[0]));
      last = m.index + m[0].length;
    }
    if (found) {
      if (last < s.length) parent.append(s.slice(last));
      return;
    }
    if (marksFn === shortAMarks) return appendShortA(parent, tok, cls);
    const marks = marksFn(tok);
    if (!marks) { parent.append(tok); return; }
    let buf = '';
    let hit = false;
    let li = 0;
    function flush() {
      if (!buf) return;
      if (hit) parent.append(h('span', { class: cls, style: 'color:' + FOCUS }, buf));
      else parent.append(buf);
      buf = '';
    }
    for (let i = 0; i < tok.length; i++) {
      const isLetter = /[A-Za-z]/.test(tok[i]);
      const next = !!(isLetter && marks[li]);
      if (buf && next !== hit) flush();
      hit = next;
      buf += tok[i];
      if (isLetter) li++;
    }
    flush();
  }
  function appendShortA(parent, tok, cls) {
    const marks = shortAMarks(tok);
    if (!marks) { parent.append(tok); return; }
    let buf = '';
    let hit = false;
    let li = 0;
    function flush() {
      if (!buf) return;
      if (hit) {
        const opts = { class: cls };
        if (cls === 'a') opts.style = 'color:' + FOCUS;
        parent.append(h('span', opts, buf));
      } else parent.append(buf);
      buf = '';
    }
    for (let i = 0; i < tok.length; i++) {
      const isLetter = /[A-Za-z]/.test(tok[i]);
      const next = !!(isLetter && marks[li]);
      if (buf && next !== hit) flush();
      hit = next;
      buf += tok[i];
      if (isLetter) li++;
    }
    flush();
  }
  function heartWord(tok) {
    return h('span', { class: 'u11t-hw', 'aria-label': tok.replace(/[^A-Za-z]/g, '') + ', heart word' },
      h('span', { class: 'u11t-hwmark', 'aria-hidden': 'true' }, '\u2665'),
      h('span', { class: 'u11t-hwtext' }, tok));
  }
  function wordNode(w) {
    const s = String(w);
    const box = h('span', { class: 'u11t-wd' });
    const parts = s.split(/(\s+)/);
    const multi = parts.filter((t) => /\S/.test(t)).length > 1;
    parts.forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { box.append(tok); return; }
      const bare = tok.replace(/[^A-Za-z]/g, '');
      if (multi && HEART[bare.toLowerCase()] && bare.length === 1) { box.append(heartWord(tok)); return; }
      appendShortA(box, tok, 'a');
    });
    return box;
  }
  function picNode(id, cls) {
    const p = PICS[id];
    if (!p) return null;
  if (p.kind === 'img') return h('img', { class: cls || 'u11t-pic', src: p.src, alt: p.alt });
  return h('span', { class: 'u11t-svg' + (cls ? ' ' + cls : ''), html: p.svg });
  }
  function badge(n) { return IR.numBadge(n); }
  function speakerBtn(fn, label) {
    const b = h('button', { class: 'u11t-spk', type: 'button', 'aria-label': label || 'Hear the word' }, icon('speaker'));
    b.addEventListener('click', () => { Snd.stop(); Promise.resolve(fn()); });
    return b;
  }
  function hearPrompt(text, fn, label) {
    return h('div', { class: 'u11t-ask' }, speakerBtn(fn, label || 'Hear the word'), h('p', { class: 'u11t-prompt' }, text));
  }
  function demo() { return !!(IR.DEMO_UNLOCK_ALL); }
  function asIds(gems) {
    if (!gems.some((n) => typeof n === 'number')) return gems;
    const ids = [];
    gems.forEach((n) => {
      if (n === OLD_STOPS.length || n === 'bell') { if (ids.indexOf('bell') < 0) ids.push('bell'); return; }
      const id = OLD_STOPS[n];
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    return ids;
  }
  function held(gems, i) {
    if (i === STOPS.length) return gems.indexOf('bell') >= 0;
    const id = STOPS[i] && STOPS[i].id;
    return !!(id && gems.indexOf(id) >= 0);
  }
  function load() {
    let gems = [];
    let moveFrom = null;
    try { const g = JSON.parse(localStorage.getItem(PROG_KEY) || '[]'); if (Array.isArray(g)) gems = g; } catch (e) { /* ignore */ }
    if (gems.some((n) => typeof n === 'number')) {
      gems = asIds(gems);
      try { localStorage.setItem(PROG_KEY, JSON.stringify(gems)); } catch (e) { /* ignore */ }
    }
    try { const s = JSON.parse(sessionStorage.getItem(SESS_KEY) || '{}'); moveFrom = s.moveFrom; } catch (e) { /* ignore */ }
    return { gems: gems, moveFrom: moveFrom };
  }
  function save(st) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(st.gems || [])); } catch (e) { /* ignore */ }
    try { sessionStorage.setItem(SESS_KEY, JSON.stringify({ moveFrom: st.moveFrom == null ? null : st.moveFrom })); } catch (e) { /* ignore */ }
  }
  function sitting() {
    try { return parseInt(sessionStorage.getItem(SIT_KEY) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function setSitting(n) {
    try { sessionStorage.setItem(SIT_KEY, String(n)); } catch (e) { /* ignore */ }
  }
  function longerCount() {
    try { return parseInt(sessionStorage.getItem(LONG_KEY) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function reserveLonger() {
    const n = longerCount();
    if (n >= DOSE.longerPerSitting) return false;
    try { sessionStorage.setItem(LONG_KEY, String(n + 1)); } catch (e) { /* ignore */ }
    return true;
  }
  function allGemsIn(gems) {
    for (let i = 0; i < STOPS.length; i++) if (!held(gems || [], i)) return false;
    return true;
  }
  function afterStop() {
    const st = load();
    /* Only the final gong stop after every gem is earned. Length alone is not enough
       (a padded or repeated list must not skip ahead). Always return to the trail map,
       never the unit page. */
    if (allGemsIn(st.gems)) { location.hash = '#/u1/u11/trail/end'; return; }
    if (sitting() >= DOSE.sittingDefault) { location.hash = '#/u1/u11/trail/bye'; return; }
    location.hash = '#/u1/u11';
  }
  function reads() {
    try { return JSON.parse(localStorage.getItem(READ_KEY) || '') || {}; }
    catch (e) { return {}; }
  }
  function markRead(id) {
    const r = reads();
    r[id] = 1;
    try { localStorage.setItem(READ_KEY, JSON.stringify(r)); } catch (e) { /* ignore */ }
  }
  function markerIndex(gems) {
    for (let i = 0; i < STOPS.length; i++) if (!held(gems, i)) return i;
    return STOPS.length;
  }
  function takeJump() {
    try {
      const raw = sessionStorage.getItem('ir_u11_jump');
      if (!raw) return null;
      sessionStorage.removeItem('ir_u11_jump');
      return JSON.parse(raw);
    } catch (e) { return null; }
  }
  function teacherPlan() {
    return {
      slides: '#/teachers/slides/u11',
      days: [{ label: 'Day 1' }, { label: 'Day 2' }, { label: 'Day 3' }],
      files: [
        { title: 'Teacher guide (lesson plan and slide tips)', href: 'materials/unit1/Lesson1.1_Teacher_Guide.pdf' },
        { title: 'Worksheets (3 days)', href: 'materials/unit1/Lesson1.1_Independent_Practice.pdf' },
        { title: 'Tests', href: 'materials/unit1/Unit1_Assessment_Pack.pdf' },
        { title: 'Word List', href: 'materials/unit1/Lesson1.1_WordList.pdf' }
      ]
    };
  }
  /* Kids never see a recording note. */
  function recNote() { return null; }

  function songStopIndex() {
    const at = STOPS.findIndex((st) => st.id === 'song' || (st.beats || []).indexOf('song') >= 0);
    return at < 0 ? 0 : at;
  }
  function stopMark(info, labelText) {
    if (!info) return null;
    const dots = h('span', { class: 'gt-stopdots', 'aria-hidden': 'true' });
    for (let i = 0; i < info.total; i++) {
      dots.append(h('span', { class: 'gt-stopdot' + (i + 1 < info.n ? ' is-got' : '') + (i + 1 === info.n ? ' is-now' : '') }));
    }
    const label = labelText || ('Stop ' + info.n + ' of ' + info.total);
    /* IR-150: the main lesson pill stays short (Unit, Lesson, sound focus). The "Stop X of N" count
       moves to a small muted label right under the Return to Trail button. */
    const pillLabel = String(label).replace(/\s*[\u00b7,]\s*Stop\s+\d+\s+of\s+\d+\s*$/, '') || label;
    /* Keep "Unit 14" and "Lesson 1" together when the pill wraps on phones. */
    const pillShown = pillLabel.replace(/\b(Unit|Lesson|Team) (\d+)\b/g, '$1\u00a0$2');
    return h('div', { class: 'gt-stopmark', 'data-stop': String(info.n), 'data-stops': String(info.total), 'aria-label': label },
      dots, h('span', { class: 'gt-stoptext' }, pillShown));
  }
  function stepCount(t, info) {
    const s = t || '';
    if (info && /^\d+ of \d+$/.test(s)) return 'Step ' + s;
    return s;
  }

  function shell(app, o) {
    const scr = IR.newScreen();
    app.querySelectorAll(':scope > .screen.u11trail').forEach((el) => el.remove());
    clearTimeout(timer);
    let doNext = () => { if (o.onNext) o.onNext(); };
    let doBack = () => { if (o.onBack) o.onBack(); };
    let replay = () => {};
    const stage = h('div', { class: 'u11t-stage' });
    const stopInfo = (IR.trailStopInfo && IR.trailStopInfo(location.hash, songStopIndex())) || null;
    const stopLabel = stopInfo && IR.trailStopLabel ? IR.trailStopLabel({ unit: 1, lesson: 1, unitName: 'Short Vowels', lessonName: 'Short a' }, stopInfo) : '';
    const countEl = h('p', { class: 'qcount' }, stepCount(o.count || '', stopInfo));
    const hubFrom = (IR.hubOrigin && IR.hubOrigin()) || '';
    const fromGames = hubFrom === 'games' && o.view !== 'map' && /\/trail(\/|$)/.test(location.hash || '');
    const libStory = !!(IR.storyLibraryMode && IR.storyLibraryMode()) && (o.view === 'book' || o.view === 'book-ask');
    const onStop = o.view !== 'map' && !fromGames && (!!stopInfo || /\/trail(\/|$)/.test(location.hash || ''));
    const trailLab = o.unitLabel || (fromGames ? 'Back to Word Games' : (o.view === 'map' ? 'Back to Unit' : (onStop ? 'Return to Trail' : IR.backToLabel(1))));
    const unitBtn = h('button', {
      class: 'u11t-unit' + (onStop ? ' is-trail-return' : ''), type: 'button',
      'aria-label': trailLab
    }, icon('back'), trailLab);
    const home = h('button', { class: 'u11t-home', type: 'button', 'aria-label': 'Home' }, icon('home'), 'Home');
    const back = h('button', { class: 'ir-btn ir-back', type: 'button', 'aria-label': 'Back' }, icon('back'), 'Back');
    const repeat = h('button', { class: 'ir-btn ir-repeat', type: 'button', 'aria-label': 'Repeat' }, icon('replay'), 'Repeat');
    const forward = h('button', { class: 'ir-btn ir-forward', type: 'button', 'aria-label': 'Next' }, 'Next', icon('next'));
    let screen = null;
    function go(dest) {
      /* Back to Unit / Back to Unit 1 leaves at once. Earned gems stay saved. */
      Snd.stop();
      clearTimeout(timer);
      location.hash = dest;
    }
    unitBtn.addEventListener('click', () => {
      if (fromGames && IR.hubHome) { go(IR.hubHome('games')); return; }
      go(o.unitTo || (o.view === 'map' ? '#/u1' : '#/u1/u11'));
    });
    home.addEventListener('click', () => go('#/home'));
    back.addEventListener('click', () => { Snd.stop(); clearTimeout(timer); doBack(); });
    forward.addEventListener('click', () => { Snd.stop(); clearTimeout(timer); doNext(); });
    repeat.addEventListener('click', () => {
      if (IR._pageAudioPending) return;
      Snd.stop();
      Snd.hideFallback();
      Snd.unlocked = true;
      Snd.manual = true;
      Promise.resolve(replay()).then(() => { Snd.manual = false; }, () => { Snd.manual = false; });
    });
    const corner = o.corner || 'unit';
    const stopUnder = (corner !== 'home' && stopInfo && !fromGames) ? h('span', { class: 'gt-stopunder', 'aria-hidden': 'true' }, 'Stop ' + stopInfo.n + ' of ' + stopInfo.total) : null;
    const lessonMark = (libStory || fromGames) && IR.storyLessonMark
      ? IR.storyLessonMark({ unit: 1, lesson: 1, lessonName: 'Short a' })
      : null;
    const bar = h('div', { class: 'u11t-bar' + (corner === 'home' ? ' is-home' : ' is-unit') },
      corner === 'home' ? home : (stopUnder ? h('div', { class: 'gt-returnstack' }, unitBtn, stopUnder) : unitBtn), (corner !== 'home' && stopInfo && !fromGames) ? stopMark(stopInfo, stopLabel) : lessonMark);
    const top = h('div', { class: 'u11t-top' }, h('h2', { class: 'acttitle' }, o.title || ''));
    if (o.teach) top.append(h('div', { class: 'u11t-teach' }, IR.teacherBox(teacherPlan())));
    const showNext = o.alwaysNext || (PREVIEW_NEXT && o.preview !== false);
    const nav = h('div', { class: 'lesson-nav ir-controls u11t-nav teacher-controls' }, back, repeat, forward);
    if ((o.view === 'book' || o.view === 'book-ask') && IR.storyMount) IR.storyMount(nav);
    screen = h('div', { class: 'screen u11trail' + (o.gemChant ? ' gtrail' : '') + (showNext ? ' u11t-preview' : ''), 'data-view': o.gemChant ? 'chant' : (o.view || '') },
      bar, top, stage, countEl, nav);
    Snd.hideFallback();
    app.append(screen);
    const ctx = {
      stage: stage,
      scr: scr,
      setNext(fn) { doNext = () => { clearTimeout(timer); if (fn) fn(); }; },
      finish() { doNext(); }
    };
    if (IR.teach) IR.teach.mount(ctx, screen);
    return {
      scr: scr,
      stage: stage,
      setCount(t) { countEl.textContent = stepCount(t || '', stopInfo); },
      setReplay(fn) { replay = fn || (() => {}); },
      setNext(fn) { ctx.setNext(() => { if (fn) fn(); return true; }); },
      setBack(fn) { doBack = () => { if (fn) fn(); }; },
      setForward(label) {
        const t = label || 'Next';
        if (forward.firstChild && forward.firstChild.nodeType === 3) forward.firstChild.textContent = t;
        forward.setAttribute('aria-label', t);
      },
      auto(ms, fn) {
        clearTimeout(timer);
        timer = setTimeout(() => { if (scr.ok()) fn(); }, ms);
      },
      arm(text) { if (ctx.armReveal) ctx.armReveal(text); },
      glowNext() { forward.classList.add('u11t-ready'); },
      screen: screen
    };
  }

  function trailWide() { return window.matchMedia('(min-width: 900px)').matches; }
  function pts() {
    if (!trailWide()) {
      return [
        { x: 34, y: 90 }, { x: 68, y: 80 }, { x: 32, y: 70 }, { x: 70, y: 60 }, { x: 30, y: 50 },
        { x: 68, y: 40 }, { x: 32, y: 30 }, { x: 66, y: 21 }, { x: 36, y: 13 }, { x: 64, y: 6 }
      ];
    }
    /* Horizontal W from 00a064b: across the banyan, gem at the lower left. */
    return [
      { x: 8, y: 74 }, { x: 17, y: 40 }, { x: 27, y: 76 }, { x: 37, y: 38 }, { x: 47, y: 78 },
      { x: 57, y: 36 }, { x: 67, y: 76 }, { x: 77, y: 38 }, { x: 87, y: 72 }, { x: 94, y: 32 }
    ];
  }
  function controlsFor(list) {
    const segs = [];
    const bowBase = 7;
    for (let i = 1; i < list.length; i++) {
      const a = list[i - 1];
      const b = list[i];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const bow = bowBase * (i % 2 ? 1 : -1);
      segs.push({ a: a, b: b, c: { x: mx + (-dy / len) * bow, y: my + (dx / len) * bow * 0.45 } });
    }
    return segs;
  }
  function curve(list) {
    const segs = controlsFor(list);
    let d = 'M ' + list[0].x + ' ' + list[0].y;
    segs.forEach((s) => { d += ' Q ' + s.c.x + ' ' + s.c.y + ' ' + s.b.x + ' ' + s.b.y; });
    return d;
  }
  function quad(a, c, b, t) {
    const u = 1 - t;
    return {
      x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
      y: u * u * a.y + 2 * u * t * c.y + t * t * b.y
    };
  }
  function walkPair(marker, list, fromI, toI, scr) {
    const dest = list[toI];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function idleAt(p) {
      marker.classList.remove('is-walk');
      marker.classList.add('is-idle');
      marker.style.left = p.x + '%';
      marker.style.top = p.y + '%';
    }
    if (reduce || fromI === toI) { idleAt(dest); return; }
    const segs = controlsFor(list);
    const samples = [];
    const dir = toI > fromI ? 1 : -1;
    for (let i = fromI; i !== toI; i += dir) {
      const seg = segs[dir > 0 ? i : i - 1];
      const n = 28;
      for (let s = 0; s <= n; s++) {
        const t = dir > 0 ? s / n : 1 - s / n;
        samples.push(quad(seg.a, seg.c, seg.b, t));
      }
    }
    marker.classList.add('is-walk');
    const ms = 1800;
    const t0 = performance.now();
    function frame(now) {
      if (!scr.ok()) return;
      const u = Math.min(1, (now - t0) / ms);
      const eased = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const p = samples[Math.min(samples.length - 1, Math.round(eased * (samples.length - 1)))];
      marker.style.left = p.x + '%';
      marker.style.top = p.y + '%';
      if (u < 1) requestAnimationFrame(frame);
      else idleAt(dest);
    }
    requestAnimationFrame(frame);
  }

  function map(app) {
    comicDone = false; /* IR-142: Stop 1 shows the Mission Comic again next time it opens from the trail. */
    /* The gem trail engine draws the Unit 1 map now (sidebar, bronze gong, walk and gem animations). */
    if (IR.gemTrail && IR.gemTrail.mapExt) { IR.gemTrail.mapExt(app, 'u11'); return; }
    const st = load();
    const here = markerIndex(st.gems);
    const list = pts();
    const view = shell(app, {
      title: 'Short a',
      view: 'map',
      corner: 'unit',
      preview: false,
      confirm: false,
      teach: true,
      count: st.gems.length + ' of ' + (STOPS.length + 1) + ' gems',
      onNext() { if (here >= STOPS.length) location.hash = '#/u1/u11/trail/end'; else location.hash = '#/u1/u11/trail/' + here; },
      onBack() { location.hash = '#/u1'; }
    });
    view.setReplay(() => sayText('Tap the next stop on the trail.'));
    const d = curve(list);
    const gems = h('div', { class: 'u11t-gembar', 'aria-label': st.gems.length + ' gems collected' });
    STOPS.forEach((stop, i) => {
      const got = held(st.gems, i);
      gems.append(h('span', { class: 'u11t-gemslot' + (got ? ' got' : '') }, got ? h('img', { src: stop.gem, alt: '' }) : null));
    });
    const goldGot = held(st.gems, STOPS.length);
    gems.append(h('span', { class: 'u11t-gemslot' + (goldGot ? ' got' : '') }, goldGot ? h('img', { src: 'img/gem_10_gold.webp', alt: '' }) : null));
    const board = h('div', { class: 'u11t-map' },
      h('div', { class: 'u11t-path', html:
        '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="' + d + '" fill="none" stroke="#4a2e16" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#f3d7a1" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#b67a3c" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="1.8 2.2"/>' +
        '</svg>' }));
    list.forEach((p, i) => {
      if (i >= STOPS.length) return;
      const stop = STOPS[i];
      const done = held(st.gems, i);
      const locked = IR.studentLocks() && !done && i > here;
      const face = h('span', { class: 'u11t-stop-face' });
      if (done) face.append(h('img', { src: stop.gem, alt: '' }));
      else if (locked) face.append(h('span', { class: 'u11t-lock', html: SVG.lock }));
      else face.append(h('span', null, String(i + 1)));
      const btn = h('button', {
        class: 'u11t-stop' + (done ? ' is-done' : '') + (locked ? ' is-locked' : '') + (!locked && !done && i === here ? ' is-now' : ''),
        type: 'button',
        style: 'left:' + p.x + '%;top:' + p.y + '%',
        'aria-label': (locked ? 'Locked. ' : '') + stop.name
      }, face);
      if (!locked) btn.addEventListener('click', () => {
        if (!done && sitting() >= DOSE.sittingDefault && !PREVIEW_NEXT) { location.hash = '#/u1/u11/trail/bye'; return; }
        if (!done && stop.book && longerCount() >= DOSE.longerPerSitting && !PREVIEW_NEXT) { location.hash = '#/u1/u11/trail/bye'; return; }
        location.hash = '#/u1/u11/trail/' + i;
      });
      else btn.addEventListener('click', () => IR.stillLocked(btn));
      board.append(btn);
    });
    const endP = list[STOPS.length];
    const endLocked = IR.studentLocks() && here < STOPS.length;
    const endWon = held(st.gems, STOPS.length);
    const end = h('button', {
      class: 'u11t-end' + (endLocked ? ' is-locked' : '') + (endWon ? ' is-won' : ''),
      type: 'button',
      style: 'left:' + endP.x + '%;top:' + endP.y + '%',
      'aria-label': endLocked ? 'Bells. Locked until the gems are in.' : (endWon ? 'Gold gem earned. Bells' : 'Bells. Earn a gold gem.')
    }, h('span', { class: 'u11t-stop-face' }, endLocked ? h('span', { class: 'u11t-lock', html: SVG.lock }) : h('img', { src: 'img/bell_lit.png', alt: '' })),
      endWon ? h('span', { class: 'u11t-gemslot gt-endgem got' }, h('img', { src: 'img/gem_10_gold.webp', alt: '' })) : null);
    if (!endLocked) end.addEventListener('click', () => { location.hash = '#/u1/u11/trail/end'; });
    else end.addEventListener('click', () => IR.stillLocked(end));
    board.append(end);
    if (st.moveFrom != null) { st.moveFrom = null; save(st); }
    view.stage.append(h('div', { class: 'u11t-mapwrap' }, gems, board));
    view.setReplay(() => sayText('Tap the next stop on the trail.'));
  }

  let comicDone = false;
  function runStop(app, si, beat, startStep, warmed, stats) {
    const stop = STOPS[si];
    if (!stop) { map(app); return; }
    stats = stats || { firstOk: 0, firstN: 0, missed: [] };
    const jump = takeJump();
    if (jump && jump.stop === si) {
      if (jump.beat != null) beat = jump.beat;
      if (jump.step != null) startStep = jump.step;
    }
    if (beat >= stop.beats.length) { finishStop(app, si, stats); return; }
    const kind = stop.beats[beat];
    /* IR-142: Unit 1 Lesson 1 Stop 1 opens with the Frill and Zip Mission Comic, then the song and the rest of the stop. */
    /* IR-149 prototype: Unit 1 Lesson 1 Stop 1 opens with the Direct Instruction board (js/stop1_direct.js). */
    if (si === 0 && beat === 0 && kind === 'song' && !comicDone && IR.stop1Direct && IR.stop1Direct.has('u11') && IR.gemTrail && IR.gemTrail.kit) {
      IR.stop1Direct.open({
        app: app,
        L: { key: 'u11', unit: 1, n: '1.1', name: 'Short a' },
        next() { comicDone = true; runStop(app, 0, 0, startStep, warmed, stats); },
        prev() { map(app); }
      }, 'u11');
      return;
    }
    if (si === 0 && beat === 0 && kind === 'song' && !comicDone && IR.missionComics && IR.missionComics.has('u11') && IR.gemTrail && IR.gemTrail.kit) {
      IR.missionComics.open({
        app: app,
        L: { key: 'u11', unit: 1, n: '1.1', name: 'Short a' },
        next() { comicDone = true; runStop(app, 0, 0, startStep, warmed, stats); },
        prev() { map(app); }
      }, 'u11');
      return;
    }
    if (si === 0) comicDone = true;
    const ctx = {
      app: app,
      stop: stop,
      si: si,
      beat: beat,
      startStep: startStep || 0,
      stats: stats,
      next() {
        if (beat + 1 >= stop.beats.length) finishStop(app, si, stats);
        else runStop(app, si, beat + 1, 0, true, stats);
      },
      prev() { if (beat > 0) runStop(app, si, beat - 1, 0, true, stats); else map(app); }
    };
    (PLAY[kind] || map)(ctx);
  }

  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore */ }
  }
  function seenGame(id) { return !!loadJson(SEEN_KEY)[id]; }
  function markSeen(id) { const s = loadJson(SEEN_KEY); s[id] = 1; saveJson(SEEN_KEY, s); }
  function recentMissed() {
    const book = loadJson(ACC_KEY);
    const out = [];
    Object.keys(book).forEach((k) => (book[k].missed || []).forEach((w) => { if (out.indexOf(w) < 0) out.push(w); }));
    return out.slice(0, DOSE.heartMissedMax);
  }
  function finishStop(app, si, stats) {
    const book = loadJson(ACC_KEY);
    book[STOPS[si].id] = { firstOk: stats.firstOk, firstN: stats.firstN, missed: stats.missed.slice(), at: Date.now() };
    saveJson(ACC_KEY, book);
    const rate = stats.firstN ? stats.firstOk / stats.firstN : 1;
    if (rate < DOSE.firstTryGem && stats.missed.length) {
      const recap = [];
      while (recap.length < DOSE.recapMin) recap.push(stats.missed[recap.length % stats.missed.length]);
      runRecap(app, recap.slice(0, DOSE.recapMax), () => celebrate(app, si));
      return;
    }
    celebrate(app, si);
  }
  function runRecap(app, words, done) {
    const items = words.map((word) => ({
      word: word, answer: word,
      choices: shuffle([word].concat(shuffle(['mat', 'map', 'man', 'sat', 'pan', 'fan', 'tap'].filter((w) => w !== word)).slice(0, 2)))
    }));
    playRounds({ app: app, stats: null, next: done, prev: () => map(app) }, {
      title: 'Tap the word', view: 'recap', items: items, track: false,
      speak(item) { return sayText(item.word); },
      render(item, status, hit) {
        return h('div', { class: 'u11t-card' },
          hearPrompt('Tap the word.', () => sayText(item.word || item.answer)),
          choiceRow(item.choices, (w, b) => hit(w === item.answer, b)),
          status);
      }
    });
  }

  function celebrate(app, si) {
    const stop = STOPS[si];
    const st = load();
    const before = markerIndex(st.gems);
    const fresh = !held(st.gems, si);
    if (fresh) {
      st.gems.push(STOPS[si] ? STOPS[si].id : si);
      setSitting(sitting() + 1);
    }
    st.moveFrom = before;
    save(st);
    if (IR.gemTrail && IR.gemTrail.celebrateExt) { IR.gemTrail.celebrateExt(app, 'u11', si, fresh, afterStop); return; }
    const view = shell(app, {
      title: fresh ? 'Stop clear' : 'Already passed',
      view: 'gem',
      confirm: false,
      count: st.gems.length + ' of ' + (STOPS.length + 1) + ' gems',
      onNext() { afterStop(); },
      onBack() { afterStop(); }
    });
    const prize = fresh ? stop.gemName.charAt(0).toUpperCase() + stop.gemName.slice(1) + '.' : 'Gem safe.';
    view.stage.append(h('div', { class: 'u11t-celebrate' },
      h('img', { class: 'prize', src: stop.gem, alt: '' }),
      h('p', { class: 'u11t-line' }, prize)));
    Snd.seq([SFX.ding, SFX.done], 120);
    view.setReplay(() => Snd.seq([SFX.ding, SFX.done], 120));
    view.auto(2200, afterStop);
  }

  function goodbye(app) {
    const view = shell(app, {
      title: 'See you next time',
      view: 'bye',
      confirm: false,
      count: load().gems.length + ' of ' + (STOPS.length + 1) + ' gems',
      onNext() { location.hash = '#/u1/u11'; }
    });
    view.stage.append(h('div', { class: 'u11t-card' },
      h('p', { class: 'u11t-line' }, 'Great job, see you next time.')));
    view.setReplay(() => Snd.play(SFX.done));
    Snd.play(SFX.done);
  }

  function warmUp(app, si, done) {
    const bank = ['mat', 'map', 'man', 'sat', 'pan', 'fan', 'tap', 'pat'];
    const sets = [
      ['mat'],
      ['mat', 'sat'],
      ['map', 'fan'],
      ['mat', 'pan'],
      ['fan', 'map'],
      ['sat', 'tap']
    ];
    const words = sets[si] || ['mat'];
    const items = words.map((word) => ({
      word: word,
      answer: word,
      choices: shuffle([word].concat(shuffle(bank.filter((w) => w !== word)).slice(0, 2)))
    }));
    playRounds({ app: app, next: done, prev: () => map(app) }, {
      title: 'Warm-up',
      view: 'warm',
      items: items,
      speak(item) { return sayText(item.word); },
      render(item, status, hit) {
        return h('div', { class: 'u11t-card' },
          hearPrompt('Tap the word.', () => sayText(item.word || item.answer)),
          choiceRow(item.choices, (w, b) => hit(w === item.answer, b)),
          status);
      }
    });
  }

  function hintThen(view, word, pic, again) {
    view.stage.innerHTML = '';
    const bits = partsOf(word);
    view.stage.append(h('div', { class: 'u11t-card' },
      pic ? picNode(pic) : null,
      h('p', { class: 'u11t-letter', style: 'font-size:clamp(2.4rem,8vw,4rem)' }, wordNode(word)),
      recNote(bits.missing)));
    view.setReplay(() => sayText(word));
    sayText(word);
    view.auto(1400, again);
  }

  function playRounds(ctx, o) {
    const view = shell(ctx.app, {
      title: o.title,
      view: o.view,
      count: '',
      home: '#/u1/u11',
      onNext() { ctx.next(); },
      onBack() { ctx.prev(); }
    });
    const queue = o.items.map((item) => Object.assign({ again: 0 }, item));
    let i = 0;
    let locked = false;
    function round() {
      if (!view.scr.ok()) return;
      if (i >= queue.length) { ctx.next(); return; }
      locked = false;
      const item = queue[i];
      /* First visit: model on the real item (picture, sentence, choices), not a Watch card
         that only shows a word and can stall if the demo line's audio never finishes. */
      if (o.game && i === 0 && !item.again && !seenGame(o.game)) {
        markSeen(o.game);
        item.guide = true;
      }
      view.setCount((i + 1) + ' of ' + queue.length);
      view.stage.innerHTML = '';
      view.arm(item.answer || item.word);
      const goOn = () => {
        if (!view.scr.ok()) return;
        i++;
        if (i >= queue.length) ctx.next();
        else round();
      };
      view.setNext(goOn);
      view.setBack(() => { if (i > 0) { i--; round(); } else ctx.prev(); });
      const status = h('p', { class: 'u11t-status' }, '\u00a0');
      const body = o.render(item, status, function hit(ok, btn) {
        if (locked) return;
        const ans = item.answer || item.word;
        if (!ok) {
          locked = true;
          if (!item.touched && ctx.stats && !item.again) {
            item.touched = true;
            item.wasWrong = true;
            ctx.stats.firstN++;
            if (ctx.stats.missed.indexOf(ans) < 0) ctx.stats.missed.push(ans);
          }
          const rightBtn = view.stage.querySelector('[data-w="' + ans + '"]');
          if (rightBtn) rightBtn.classList.add('right');
          status.textContent = ans;
          const release = () => { if (view.scr.ok()) { locked = false; status.textContent = 'Tap ' + ans; } };
          view.setReplay(() => cueWord(ans));
          whenDone(cueWord(ans), 2500).then(release);
          return;
        }
        if (!item.touched && ctx.stats && !item.again) {
          item.touched = true;
          ctx.stats.firstN++;
          ctx.stats.firstOk++;
        }
        locked = true;
        if (btn) btn.classList.add('right');
        if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
        status.textContent = 'Yes. ' + ans;
        if (item.wasWrong && !item.again) {
          queue.splice(Math.min(queue.length, i + 3), 0, { word: item.word, answer: ans, line: item.line, before: item.before, after: item.after, pic: item.pic, choices: item.choices, say: item.say, yes: item.yes, again: 1 });
        }
        goAfterRight(view, goOn, sayText(item.full || item.line || item.say || ans));
      });
      view.stage.append(body);
      if (item.guide) {
        /* First visit models the direction. Do not print or glow the answer. */
        const st = view.stage.querySelector('.u11t-status');
        if (st) st.textContent = o.demo || 'Tap the word that fits.';
      }
      const playItem = () => (o.speak ? o.speak(item) : sayText(item.say || item.word || item.line || ''));
      const first = (i === 0 && !item.again);
      view.setReplay(() => (o.demo ? sayText(o.demo).then(() => playItem()) : playItem()));
      const begin = () => {
        if (!view.scr.ok()) return false;
        if (first && o.demo) return whenDone(sayText(o.demo), 2500).then(() => { if (view.scr.ok()) return playItem(); });
        return playItem();
      };
      if (IR.startPageAudio) IR.startPageAudio(begin);
      else begin();
    }
    round();
    return view;
  }

  function choiceRow(words, onPick) {
    const row = h('div', { class: 'u11t-choices' });
    words.forEach((w, n) => {
      const b = h('button', {
        class: 'u11t-choice', type: 'button', 'data-n': String(n + 1), 'data-w': w,
        'aria-label': (n + 1) + '. ' + w
      }, badge(n + 1), wordNode(w));
      b.addEventListener('click', () => onPick(w, b, n + 1));
      row.append(b);
    });
    return row;
  }

  const PLAY = {
    song(ctx) {
      const SONG_SRC = 'audio/songs/u11_short_a.mp3';
      /* Times are seconds into the trimmed ~30s cut (chorus, verse 1, chorus). */
      const CUT_END = 30.65;
      const LYRICS = [
        { text: 'Open wide, say /a/! (/a/!)', section: 'chorus', at: 2.30 },
        { text: 'Open wide, say /a/! (/a/!)', section: 'chorus', at: 4.64 },
        { text: 'Like a yawn, like a laugh,', section: 'chorus', at: 7.12 },
        { text: '/a/, /a/, /a/! (/a/, /a/, /a/!)', section: 'chorus', at: 9.28 },
        { text: 'Ant and apple start with /a/.', section: 'start', at: 12.24 },
        { text: '/a/, /a/, /a/! (/a/, /a/, /a/!)', section: 'start', at: 14.44 },
        { text: 'Open wide and say it, ha!', section: 'start', at: 16.56 },
        { text: '/a/, /a/, /a/! (/a/, /a/, /a/!)', section: 'start', at: 19.56 },
        { text: 'Open wide, say /a/! (/a/!)', section: 'chorus', at: 21.88 },
        { text: 'Open wide, say /a/! (/a/!)', section: 'chorus', at: 24.22 },
        { text: 'Like a yawn, like a laugh,', section: 'chorus', at: 26.34 },
        { text: '/a/, /a/, /a/! (/a/, /a/, /a/!)', section: 'chorus', at: 28.94 }
      ].filter((row) => (row.at || 0) < CUT_END);
      const START_PICS = [
        { id: 'ant', word: 'ant' },
        { id: 'apple', word: 'apple' }
      ];
      const MID_PICS = [
        { id: 'cat', word: 'cat' },
        { id: 'cap', word: 'cap' },
        { id: 'nap', word: 'nap' },
        { id: 'map', word: 'map' }
      ];
      const view = shell(ctx.app, {
        title: 'Open Wide, Say /a/', view: 'song', count: '',
        home: '#/u1/u11', alwaysNext: true,
        onNext() { ctx.next(); },
        onBack() { ctx.prev(); }
      });
      const audio = new Audio(SONG_SRC);
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      let available = true;
      let playing = false;
      let cur = 0;
      const origStop = Snd.stop.bind(Snd);
      let hooked = true;
      function haltSong() {
        playing = false;
        try { audio.pause(); } catch (e) { /* */ }
        syncPlayBtn();
      }
      Snd.stop = function (internal) {
        haltSong();
        return origStop(internal);
      };
      function unhook() {
        if (!hooked) return;
        hooked = false;
        haltSong();
        try { audio.removeAttribute('src'); audio.load(); } catch (e) { /* */ }
        if (Snd.stop === Snd.stop) { /* keep */ }
        Snd.stop = origStop;
      }
      const watch = setInterval(function () {
        if (!view.scr.ok()) { clearInterval(watch); unhook(); }
      }, 300);
      const playBtn = h('button', {
        class: 'u11t-songplay', type: 'button', 'aria-label': 'Play song'
      }, icon('play'));
      const status = h('p', { class: 'u11t-songstatus' }, '');
      const lyricBox = h('div', { class: 'u11t-lyrics', 'aria-live': 'polite' });
      const lyricScroll = h('div', { class: 'u11t-lyricsscroll' });
      lyricBox.append(lyricScroll);
      const startRow = h('div', { class: 'u11t-songpics is-start', hidden: true });
      const midRow = h('div', { class: 'u11t-songpics is-mid', hidden: true });
      START_PICS.forEach((p) => {
        startRow.append(h('div', { class: 'u11t-songpic' },
          h('img', { src: PICS[p.id].src, alt: PICS[p.id].alt }),
          h('p', null, wordNode(p.word))));
      });
      MID_PICS.slice(0, 3).forEach((p) => {
        midRow.append(h('div', { class: 'u11t-songpic' },
          h('img', { src: PICS[p.id].src, alt: PICS[p.id].alt }),
          h('p', null, wordNode(p.word))));
      });
      function lyricBits(text) {
        const box = h('span', { class: 'u11t-lyricin' });
        String(text).split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { box.append(tok); return; }
          const word = h('span', { class: 'u11t-lw' });
          appendLyricTok(word, tok, shortAMarks, 'u11t-aa');
          box.append(word);
        });
        return box;
      }
      LYRICS.forEach((row, i) => {
        lyricScroll.append(h('p', { class: 'u11t-lyric', 'data-i': String(i) }, lyricBits(row.text)));
      });
      function syncPlayBtn() {
        playBtn.innerHTML = '';
        playBtn.append(icon(playing ? 'pause' : 'play'));
        playBtn.setAttribute('aria-label', playing ? 'Pause song' : 'Play song');
        playBtn.classList.toggle('is-on', playing);
        playBtn.disabled = !available;
      }
      /* Same rules as the other song pages: while playing, only the line being sung and the next lines show,
         pictures (three at most, in their own row) belong to the current line, and the whole lyric list
         comes back when the song ends. */
      function setMode(m) {
        lyricBox.classList.toggle('is-focus', m === 'focus');
        lyricBox.classList.toggle('is-list', m !== 'focus');
        if (m !== 'focus') { startRow.hidden = true; midRow.hidden = true; }
      }
      function paint(i) {
        cur = i;
        setMode('focus');
        lyricBox.scrollTop = 0;
        lyricBox.querySelectorAll('.u11t-lyric').forEach((el, n) => {
          const d = n - i;
          el.classList.toggle('is-on', d === 0);
          el.classList.toggle('is-p1', d === -1);
          for (let k = 1; k <= 4; k++) el.classList.toggle('is-n' + k, d === k);
        });
        const sec = LYRICS[i] && LYRICS[i].section;
        startRow.hidden = sec !== 'start';
        midRow.hidden = sec !== 'middle';
        startRow.classList.toggle('is-in', sec === 'start');
        midRow.classList.toggle('is-in', sec === 'middle');
        fitLines();
      }
      /* Drop any upcoming (or dim past) line that would not fully fit, so a line is never cut in half. */
      function fitLines() {
        if (!lyricBox.classList.contains('is-focus')) return;
        const lines = Array.from(lyricBox.querySelectorAll('.u11t-lyric'));
        lines.forEach((el) => el.classList.remove('is-cut'));
        const room = lyricBox.getBoundingClientRect().bottom;
        lines.forEach((el) => {
          if (el.classList.contains('is-on') || getComputedStyle(el).display === 'none') return;
          if (el.getBoundingClientRect().bottom > room + 0.5) el.classList.add('is-cut');
        });
      }
      function fitList() {
        if (!lyricBox.classList.contains('is-list')) { lyricBox.style.removeProperty('--lyric'); return; }
        const nav = view.screen && view.screen.querySelector('.u11t-nav');
        const top = lyricBox.getBoundingClientRect().top;
        const limit = nav ? nav.getBoundingClientRect().top : window.innerHeight;
        const room = Math.max(64, Math.floor(limit - top - 14));
        lyricBox.style.maxHeight = room + 'px';
        lyricBox.style.overflowX = 'hidden';
        lyricBox.style.overflowY = 'hidden';
        lyricBox.style.paddingBottom = '0px';
        const lines = lyricScroll.querySelectorAll('.u11t-lyric');
        const apply = (px) => { lines.forEach((el) => { el.style.fontSize = px + 'px'; el.style.lineHeight = '1.16'; el.style.padding = '0'; }); };
        let px = Math.min(window.innerWidth < 720 ? 17 : 22, Math.max(12, Math.floor(room / 11)));
        apply(px);
        let guard = 0;
        while (lyricScroll.scrollHeight > room - 2 && px > 12 && guard++ < 24) {
          px -= 1;
          apply(px);
        }
        if (lyricScroll.scrollHeight > room - 2) {
          lyricBox.style.overflowY = 'auto';
          lyricBox.style.paddingBottom = '14px';
        }
      }
      function showAllLyrics() {
        setMode('list');
        lyricBox.querySelectorAll('.u11t-lyric').forEach((el) => {
          el.classList.remove('is-on', 'is-p1', 'is-n1', 'is-n2', 'is-n3', 'is-n4');
        });
        lyricBox.scrollTop = 0;
        fitList();
        requestAnimationFrame(() => { if (view.scr.ok()) fitList(); });
      }
      const onSongResize = () => { if (!view.scr.ok()) { window.removeEventListener('resize', onSongResize); return; } fitList(); };
      window.addEventListener('resize', onSongResize);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (view.scr.ok()) fitList(); });
      function lineAt() {
        const t = audio.currentTime || 0;
        let i = 0;
        for (let n = 0; n < LYRICS.length; n++) {
          if ((LYRICS[n].at || 0) <= t) i = n;
        }
        return i;
      }
      audio.addEventListener('timeupdate', () => { if (view.scr.ok() && playing) paint(lineAt()); });
      audio.addEventListener('ended', () => {
        playing = false;
        showAllLyrics();
        syncPlayBtn();
        if (IR.markSongEnded) IR.markSongEnded();
        if (view.scr.ok()) view.glowNext();
      });
      audio.addEventListener('error', () => {
        available = false;
        playing = false;
        status.textContent = 'The song file is not in the app yet.';
        syncPlayBtn();
      });
      function startSong() {
        if (!available || !view.scr.ok()) return Promise.resolve(false);
        Snd.stop();
        Snd.hideFallback();
        Snd.unlocked = true;
        const p = audio.play();
        playing = true;
        syncPlayBtn();
        status.textContent = '';
        paint(lineAt());
        if (p && p.then) {
          return p.then(() => true, () => {
            playing = false;
            available = audio.error ? false : available;
            if (!available) status.textContent = 'The song file is not in the app yet.';
            if (!available) showAllLyrics();
            syncPlayBtn();
            return false;
          });
        }
        return Promise.resolve(true);
      }
      playBtn.addEventListener('click', () => {
        if (!available) return;
        if (playing) { haltSong(); return; }
        startSong();
      });
      view.setReplay(() => {
        if (!available) return Promise.resolve(false);
        try { audio.currentTime = 0; } catch (e) { /* */ }
        paint(0);
        return startSong();
      });
      view.setNext(() => { if (IR.holdAfterSong) IR.holdAfterSong(); unhook(); ctx.next(); });
      view.setBack(() => { unhook(); ctx.prev(); });
      view.stage.append(h('div', { class: 'u11t-card u11t-song' },
        h('div', { class: 'u11t-songhead' },
          h('img', { class: 'u11t-mouth', src: 'foundation/img/mouths/mouth_a.jpg', alt: 'Mouth for short a' }),
          h('span', { class: 'u11t-letter' }, 'a'),
          h('img', { class: 'u11t-cover', src: 'img/u11-song-cover.jpg', alt: 'Open Wide, Say /a/' })),
        playBtn,
        status,
        startRow,
        midRow,
        lyricBox));
      syncPlayBtn();
      setMode('list');
      if (window.ResizeObserver) new ResizeObserver(() => { if (view.scr.ok()) fitLines(); }).observe(lyricBox);
    },
    where(ctx) {
      /* IR-151: the old demo clip said "Where is the AA sound? Beginning, middle, or end?".
         Now Jenny says "Where is the" + the clean short a sound + "sound?". Short a is only
         at the beginning or the middle of these words, so there are 2 choices. */
      const WHERE_PROMPT = ['audio/stop6/where_is_the.mp3', 'audio/phonemes/a.mp3', 'audio/stop6/sound.mp3'];
      const WORD_PAUSE = 300;
      const items = [
        { word: 'ant', pos: 'beginning', pic: 'ant' },
        { word: 'ask', pos: 'beginning' },
        { word: 'apple', pos: 'beginning', pic: 'apple' },
        { word: 'cat', pos: 'middle', pic: 'cat' },
        { word: 'map', pos: 'middle', pic: 'map' },
        { word: 'hat', pos: 'middle', pic: 'hat' }
      ];
      const view = shell(ctx.app, {
        title: 'Where is the sound?', view: 'where', count: '',
        home: '#/u1/u11',
        onNext() { ctx.next(); },
        onBack() { ctx.prev(); }
      });
      let i = 0;
      let locked = false;
      /* IR-151: 'ask' gets its own gently padded clip on this stop (audio/stop6/ask.mp3); other words keep their clips. */
      function sayWhereWord(word) { return word === 'ask' ? Snd.play('audio/stop6/ask.mp3') : sayText(word); }
      function posIcon(place) {
        const marks = ['beginning', 'middle'];
        const row = h('span', { class: 'u11t-posicon', 'aria-hidden': 'true' });
        marks.forEach((m) => {
          row.append(h('i', { class: 'u11t-posbox' + (m === place ? ' is-on' : '') }));
        });
        return row;
      }
      function goOn() {
        if (!view.scr.ok()) return;
        i++;
        if (i >= items.length) ctx.next();
        else round();
      }
      function round() {
        if (!view.scr.ok()) return;
        if (i >= items.length) { ctx.next(); return; }
        locked = false;
        const item = items[i];
        const first = i === 0;
        view.setCount((i + 1) + ' of ' + items.length);
        view.stage.innerHTML = '';
        view.arm(item.pos);
        view.setNext(goOn);
        view.setBack(() => { if (i > 0) { i--; round(); } else ctx.prev(); });
        const status = h('p', { class: 'u11t-status' }, '\u00a0');
        const places = ['beginning', 'middle'];
        const row = h('div', { class: 'u11t-choices u11t-wherechoices u11t-where2' });
        places.forEach((place, n) => {
          const b = h('button', {
            class: 'u11t-choice u11t-wherebtn', type: 'button',
            'data-n': String(n + 1), 'data-w': place,
            'aria-label': (n + 1) + '. ' + place
          }, badge(n + 1), posIcon(place), h('span', { class: 'u11t-wherelabel' }, place.charAt(0).toUpperCase() + place.slice(1)));
          b.addEventListener('click', () => hit(place === item.pos, b));
          row.append(b);
        });
        const pic = item.pic ? picNode(item.pic, 'u11t-pic u11t-wherepic') : null;
        view.stage.append(h('div', { class: 'u11t-card u11t-where' },
          pic,
          h('p', { class: 'u11t-line' }, wordNode(item.word)),
          hearPrompt('Where is the a sound?', () => sayWhereWord(item.word)),
          row, status));
        function hit(ok, btn) {
          if (locked) return;
          if (!ok) {
            locked = true;
            if (ctx.stats) {
              ctx.stats.firstN++;
              if (ctx.stats.missed.indexOf(item.word) < 0) ctx.stats.missed.push(item.word);
            }
            const rightBtn = view.stage.querySelector('[data-w="' + item.pos + '"]');
            if (rightBtn) rightBtn.classList.add('right');
            status.textContent = item.pos.charAt(0).toUpperCase() + item.pos.slice(1);
            const release = () => { if (view.scr.ok()) { locked = false; } };
            view.setReplay(() => sayWhereWord(item.word));
            whenDone(sayWhereWord(item.word), 2500).then(release);
            return;
          }
          if (ctx.stats) { ctx.stats.firstN++; ctx.stats.firstOk++; }
          locked = true;
          if (btn) btn.classList.add('right');
          if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
          status.textContent = 'Yes. ' + item.pos;
          goAfterRight(view, goOn, sayWhereWord(item.word));
        }
        const playWord = () => sayWhereWord(item.word);
        view.setReplay(playWord);
        function sayWherePrompt() {
          Snd.stop(); const id = Snd.id;
          return (async () => {
            for (let n = 0; n < WHERE_PROMPT.length; n++) {
              if (Snd.id !== id) return false;
              await Snd.play(WHERE_PROMPT[n], { keep: true });
              if (Snd.id !== id) return false;
              if (n < WHERE_PROMPT.length - 1) await IR.sleep(90);
            }
            return true;
          })();
        }
        /* A short breathing pause before the word, so it does not jump in right after the prompt or the screen change. */
        const wordAfterPause = () => IR.sleep(WORD_PAUSE).then(() => { if (view.scr.ok()) return playWord(); });
        if (first) (IR.waitAfterSong || ((fn) => fn()))(() => {
          if (!view.scr.ok()) return;
          whenDone(sayWherePrompt(), 4500).then(() => { if (view.scr.ok()) wordAfterPause(); });
        });
        else wordAfterPause();
      }
      round();
    },
    match(ctx) {
      const items = [
        { word: 'mat', pic: 'mat', choices: shuffle(['mat', 'map', 'man']) },
        { word: 'fan', pic: 'fan', choices: shuffle(['fan', 'tan', 'pan']) },
        { word: 'man', pic: 'man', choices: shuffle(['man', 'map', 'mat']) },
        { word: 'pan', pic: 'pan', choices: shuffle(['pan', 'pat', 'nap']) }
      ].slice(0, 3);
      playRounds(ctx, {
        title: 'Match the picture', view: 'match', game: 'match', demo: 'Tap the word for the picture.', items: items,
        speak(item) { return sayText(item.word); },
        render(item, status, hit) {
          const row = choiceRow(item.choices, (w, b) => hit(w === item.word, b));
          return h('div', { class: 'u11t-card' }, picNode(item.pic), row, status);
        }
      });
    },
    review(ctx) {
      const words = ctx.stop.review || ['mat', 'sat'];
      const bank = ['mat', 'map', 'man', 'sat', 'pan', 'fan', 'tap', 'pat', 'nap'];
      const items = words.map((word) => ({
        word: word, answer: word,
        choices: shuffle([word].concat(shuffle(bank.filter((w) => w !== word)).slice(0, 2)))
      }));
      playRounds(ctx, {
        title: 'Warm-up', view: 'review', items: items,
        speak(item) { return sayText(item.word); },
        render(item, status, hit) {
          return h('div', { class: 'u11t-card' },
            hearPrompt('Tap the word.', () => sayText(item.word || item.answer)),
            choiceRow(item.choices, (w, b) => hit(w === item.answer, b)),
            status);
        }
      });
    },
    heart(ctx) {
      const base = [
        { word: 'I', answer: 'I', choices: shuffle(['I', 'a', 'am']) },
        { word: 'a', answer: 'a', choices: shuffle(['a', 'I', 'at']) },
        { word: 'I', answer: 'I', choices: shuffle(['I', 'am', 'a']) },
        { word: 'a', answer: 'a', choices: shuffle(['a', 'at', 'an']) }
      ].slice(0, DOSE.heartMax);
      while (base.length < DOSE.heartMin) base.push({ word: 'a', answer: 'a', choices: shuffle(['a', 'I', 'at']) });
      const extra = recentMissed().slice(0, Math.min(DOSE.heartMissedMax, DOSE.groupMax - (base.length + DOSE.compMin + 2)));
      const bank = ['mat', 'map', 'man', 'sat', 'pan', 'fan', 'tap'];
      extra.forEach((word) => base.push({
        word: word, answer: word,
        choices: shuffle([word].concat(shuffle(bank.filter((w) => w !== word)).slice(0, 2)))
      }));
      playRounds(ctx, {
        title: 'Heart words', view: 'heart', items: base,
        speak(item) { return sayText(item.word); },
        render(item, status, hit) {
          return h('div', { class: 'u11t-card' },
            hearPrompt('Tap the word.', () => sayText(item.word || item.answer)),
            choiceRow(item.choices, (w, b) => hit(w === item.answer, b)),
            status);
        }
      });
    },
    fill(ctx) {
      const items = [
        { line: 'Sam sat at a mat.', answer: 'mat', pic: 'samsat', before: 'Sam sat at a', after: '.', ask: 'Sam sat at a blank', choices: shuffle(['mat', 'map', 'fan']) },
        { line: 'A man sat at a mat.', answer: 'mat', pic: 'mansat', before: 'A man sat at a', after: '.', ask: 'A man sat at a blank', choices: shuffle(['mat', 'map', 'fan']) },
        { line: 'I tap a map.', answer: 'tap', pic: 'sammap', before: 'I', after: 'a map.', ask: 'I blank a map', choices: shuffle(['tap', 'pat', 'fan']) },
        { line: 'I tap a pan.', answer: 'pan', pic: 'sampan', before: 'I tap a', after: '.', ask: 'I tap a blank', choices: shuffle(['pan', 'map', 'mat']) },
        { line: 'I tap a fan.', answer: 'fan', pic: 'samfan', before: 'I tap a', after: '.', ask: 'I tap a blank', choices: shuffle(['fan', 'pan', 'map']) },
        { line: 'Pam sat at a mat.', answer: 'mat', pic: 'pamsat', before: 'Pam sat at a', after: '.', ask: 'Pam sat at a blank', choices: shuffle(['mat', 'map', 'fan']) }
      ];
      playRounds(ctx, {
        title: 'Read and choose', view: 'fill', game: 'fill', demo: 'Read. Tap the missing word.', items: items,
        speak(item) { return sayText(item.ask); },
        render(item, status, hit) {
          /* The picture stays hidden (a ? card) until the right word is tapped. */
          const pn = picNode(item.pic, 'u11t-pic u11t-bigpic');
          /* IR-97: show the sentence picture from the start, like the other lessons' Read and choose. */
          const frame = pn ? h('div', { class: 'gt-fillframe' }, pn) : null;
          const row = choiceRow(item.choices, (w, b) => {
            if (w === item.answer && frame) { frame.classList.remove('is-hidden'); frame.removeAttribute('aria-hidden'); }
            hit(w === item.answer, b);
          });
          return h('div', { class: 'u11t-card u11t-picsent' }, frame,
            h('p', { class: 'u11t-sent' }, wordNode(item.before), h('span', { class: 'gt-blankwrap' }, h('span', { class: 'u11t-blank' }, '\u00a0')), wordNode(item.after)),
            row, status);
        }
      });
    },
    picsent(ctx) {
      const items = [
        { line: 'Sam sat at a mat.', answer: 'mat', pic: 'samsat', before: 'Sam sat at a', after: '.', ask: 'Sam sat at a blank', choices: shuffle(['mat', 'map', 'fan']) },
        { line: 'I tap a pan.', answer: 'pan', pic: 'sampan', before: 'I tap a', after: '.', ask: 'I tap a blank', choices: shuffle(['pan', 'map', 'mat']) },
        { line: 'I tap a map.', answer: 'map', pic: 'sammap', before: 'I tap a', after: '.', ask: 'I tap a blank', choices: shuffle(['map', 'mat', 'fan']) },
        { line: 'I tap a fan.', answer: 'fan', pic: 'samfan', before: 'I tap a', after: '.', ask: 'I tap a blank', choices: shuffle(['fan', 'pan', 'map']) },
        { line: 'I tap a mat.', answer: 'mat', pic: 'samsat', before: 'I tap a', after: '.', ask: 'I tap a blank', choices: shuffle(['mat', 'map', 'pan']) },
        { line: 'Pam sat at a mat.', answer: 'mat', pic: 'pamsat', before: 'Pam sat at a', after: '.', ask: 'Pam sat at a blank', choices: shuffle(['mat', 'map', 'fan']) }
      ];
      playRounds(ctx, {
        title: 'Picture and sentence', view: 'picsent', game: 'picsent', demo: 'Look at the picture. Tap the missing word.', items: items,
        speak(item) { return sayText(item.ask); },
        render(item, status, hit) {
          const row = choiceRow(item.choices, (w, b) => hit(w === item.answer, b));
          return h('div', { class: 'u11t-card u11t-picsent' }, picNode(item.pic, 'u11t-pic u11t-bigpic'),
            h('p', { class: 'u11t-prompt' }, 'Look at the picture. Tap the missing word.'),
            h('p', { class: 'u11t-sent' }, wordNode(item.before), h('span', { class: 'gt-blankwrap' }, h('span', { class: 'u11t-blank' }, '\u00a0')), wordNode(item.after)),
            row, status);
        }
      });
    },
    yesno(ctx) {
      const L = PACK.lessons.filter((x) => x.key === 'u11')[0];
      if (L && IR.spellSwap && IR.spellSwap.play({ app: ctx.app, L: L, stats: ctx.stats, next: () => ctx.next(), prev: () => ctx.prev() }, 'sort')) return;
      const items = [
        { word: 'sat', yes: true, answer: 'Yes' },
        { word: 'man', yes: false, answer: 'No' }
      ];
      const view = shell(ctx.app, {
        title: 'Yes or No', view: 'yesno', count: '',
        home: '#/u1/u11',
        onNext() { ctx.next(); },
        onBack() { ctx.prev(); }
      });
      const queue = items.map((item) => Object.assign({ again: 0 }, item));
      let i = 0;
      let locked = false;
      function round() {
        if (i >= queue.length) { ctx.next(); return; }
        locked = false;
        const item = queue[i];
        view.setCount((i + 1) + ' of ' + queue.length);
        view.stage.innerHTML = '';
        view.arm(item.answer);
        const goOn = () => { i++; if (i >= queue.length) ctx.next(); else round(); };
        view.setNext(goOn);
        view.setBack(() => { if (i > 0) { i--; round(); } else ctx.prev(); });
        const status = h('p', { class: 'u11t-status' }, '\u00a0');
        function pick(yes, btn, yesBtn, noBtn) {
          if (locked) return;
          const ok = yes === item.yes;
          if (!ok) {
            locked = true;
            if (!item.touched && ctx.stats && !item.again) {
              item.touched = true;
              item.wasWrong = true;
              ctx.stats.firstN++;
              if (ctx.stats.missed.indexOf(item.word) < 0) ctx.stats.missed.push(item.word);
            }
            (item.yes ? yesBtn : noBtn).classList.add('right');
            status.textContent = (item.yes ? 'Yes. ' : 'No. ') + item.word;
            cueWord(item.word).then(() => { if (view.scr.ok()) { locked = false; status.textContent = 'Tap ' + (item.yes ? 'Yes' : 'No'); } });
            return;
          }
          if (!item.touched && ctx.stats && !item.again) {
            item.touched = true;
            ctx.stats.firstN++;
            ctx.stats.firstOk++;
          }
          locked = true;
          if (btn) btn.classList.add('right');
          if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
          status.textContent = 'Yes. ' + item.word;
          if (item.wasWrong && !item.again) {
            queue.splice(Math.min(queue.length, i + 3), 0, { word: item.word, yes: item.yes, answer: item.answer, again: 1 });
          }
          goAfterRight(view, goOn, sayText(item.word));
        }
        const yes = h('button', { class: 'u11t-yes', type: 'button', 'data-n': '1', 'aria-label': '1. Yes' }, badge(1), 'Yes');
        const no = h('button', { class: 'u11t-no', type: 'button', 'data-n': '2', 'aria-label': '2. No' }, badge(2), 'No');
        yes.addEventListener('click', () => pick(true, yes, yes, no));
        no.addEventListener('click', () => pick(false, no, yes, no));
        view.stage.append(h('div', { class: 'u11t-card' },
          h('p', { class: 'u11t-line' }, wordNode('mat')),
          h('p', { class: 'u11t-letter', style: 'font-size:clamp(2.2rem,8vw,3.4rem)' }, wordNode(item.word)),
          h('div', { class: 'u11t-yn' }, yes, no),
          status));
        view.setReplay(() => sayText('mat ' + item.word));
        sayText('mat ' + item.word);
      }
      round();
    },
    comp(ctx) {
      const items = [
        { line: 'A man sat at a mat.', choices: shuffle(['man', 'Pam', 'Sam']), answer: 'man' },
        { line: 'I tap a pan.', choices: shuffle(['pan', 'map', 'fan']), answer: 'pan' }
      ];
      playRounds(ctx, {
        title: 'Tap the match', view: 'comp', items: items,
        speak(item) { return sayText(item.line); },
        render(item, status, hit) {
          const row = choiceRow(item.choices, (w, b) => hit(w === item.answer, b));
          return h('div', { class: 'u11t-card' }, h('p', { class: 'u11t-line' }, wordNode(item.line)), row, status);
        }
      });
    },
    drag(ctx) { dragGame(ctx); },
    satchel(ctx) {
      const L = PACK.lessons.filter((x) => x.key === 'u11')[0];
      if (L && IR.spellSwap && IR.spellSwap.play({ app: ctx.app, L: L, stats: ctx.stats, next: () => ctx.next(), prev: () => ctx.prev() }, 'build')) return;
      buildGame(ctx, BUILDS.satchel);
    },
    reef(ctx) {
      const L = PACK.lessons.filter((x) => x.key === 'u11')[0];
      if (!IR.spellGames || !L) { ctx.next(); return; }
      IR.spellGames.reefPath({ app: ctx.app, L: L, next: () => ctx.next(), prev: () => ctx.prev() }, () => ctx.next());
    },
    lanterns(ctx) {
      const L = PACK.lessons.filter((x) => x.key === 'u11')[0];
      if (!IR.spellGames || !L) { ctx.next(); return; }
      IR.spellGames.lanternChain({ app: ctx.app, L: L, next: () => ctx.next(), prev: () => ctx.prev() });
    },
    sort(ctx) {
      /* Sort by the word ending: -at like mat, or -an like fan. Read the word, tap its basket. */
      const bins = [
        { key: 'at', word: 'mat', pic: 'mat' },
        { key: 'an', word: 'fan', pic: 'fan' }
      ];
      const bank = shuffle([
        { word: 'sat', answer: 'at' }, { word: 'pat', answer: 'at' }, { word: 'at', answer: 'at' }, { word: 'mat', answer: 'at' },
        { word: 'pan', answer: 'an' }, { word: 'man', answer: 'an' }, { word: 'tan', answer: 'an' }, { word: 'fan', answer: 'an' }
      ]);
      const items = bank.map((item) => Object.assign({ say: item.word, full: item.word }, item));
      playRounds(ctx, {
        title: 'Sort the words', view: 'sort', game: 'sort', demo: 'Read the word. Does it end like mat or like fan?', items: items,
        speak() { return Promise.resolve(true); },
        render(item, status, hit) {
          const row = h('div', { class: 'u11t-choices u11t-sort' });
          bins.forEach((bin, n) => {
            const b = h('button', {
              class: 'u11t-choice u11t-sortbtn', type: 'button', 'data-n': String(n + 1), 'data-w': bin.key,
              'aria-label': (n + 1) + '. Ends like ' + bin.word
            }, badge(n + 1), picNode(bin.pic),
              h('span', { class: 'u11t-binword' }, bin.word.slice(0, 1), h('span', { class: 'u11t-rime' }, bin.word.slice(1))));
            b.addEventListener('click', () => {
              if (bin.key === item.answer) card.replaceChildren(wordNode(item.word));
              hit(bin.key === item.answer, b);
            });
            row.append(b);
          });
          const card = h('div', { class: 'u11t-sortword' }, item.word);
          return h('div', { class: 'u11t-card' },
            h('p', { class: 'u11t-prompt' }, 'Ends like mat or like fan?'),
            card, row, status);
        }
      });
    },
    buildword(ctx) {
      const LW = PACK.lessons.filter((x) => x.key === 'u11')[0];
      if (IR.spellGames && LW) { IR.spellGames.tidePool({ app: ctx.app, L: LW, next: () => ctx.next(), prev: () => ctx.prev() }, () => ctx.next()); return; }
      const words = [
        { w: 'mat', pic: 'mat' }, { w: 'sat', pic: 'samsat' }, { w: 'map', pic: 'map' },
        { w: 'pan', pic: 'pan' }, { w: 'tap', pic: 'sampan' }, { w: 'man', pic: 'man' }
      ];
      let i = 0;
      function show() {
        if (i >= words.length) { ctx.next(); return; }
        const word = words[i].w;
        const letters = word.split('');
        let mix = shuffle(letters.slice());
        if (mix.join('') === word && mix.length > 1) mix = mix.slice(1).concat(mix[0]);
        const view = shell(ctx.app, {
          title: 'Build a word', view: 'buildword', count: (i + 1) + ' of ' + words.length,
          home: '#/u1/u11',
          onNext() { i++; show(); },
          onBack() { if (i > 0) { i--; show(); } else ctx.prev(); }
        });
        let step = 0;
        let locked = false;
        let missed = false;
        const status = h('p', { class: 'u11t-status' }, '\u00a0');
        /* Tap the boxes any time to hear the word. */
        const slots = h('button', { class: 'u11t-slots', type: 'button', 'aria-label': 'Hear the word' });
        letters.forEach(() => slots.append(h('span', { class: 'u11t-slot' }, '\u00a0')));
        slots.addEventListener('click', () => sayText(word));
        const row = h('div', { class: 'u11t-choices' });
        const tiles = [];
        mix.forEach((ch, n) => {
          const b = h('button', {
            class: 'u11t-choice', type: 'button', 'data-n': String(n + 1), 'data-l': ch,
            'aria-label': (n + 1) + '. ' + ch
          }, badge(n + 1), ch);
          tiles.push(b);
          b.addEventListener('click', () => {
            if (locked || b.disabled) return;
            if (ch !== letters[step]) {
              if (!missed && ctx.stats) {
                missed = true;
                ctx.stats.firstN++;
                if (ctx.stats.missed.indexOf(word) < 0) ctx.stats.missed.push(word);
              }
              b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge');
              const want = tiles.filter((t) => !t.disabled && t.dataset.l === letters[step])[0];
              if (want) want.classList.add('u11t-hint');
              status.textContent = 'Listen: ' + word;
              sayText(word);
              return;
            }
            tiles.forEach((t) => t.classList.remove('u11t-hint'));
            b.disabled = true;
            Snd.play(SFX.tap);
            slots.children[step].textContent = ch;
            if (ch === 'a') slots.children[step].classList.add('a');
            step++;
            if (step < letters.length) return;
            locked = true;
            slots.classList.add('done');
            if (!missed && ctx.stats) {
              ctx.stats.firstN++;
              ctx.stats.firstOk++;
            }
            status.textContent = word;
            if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
            goAfterRight(view, () => { i++; show(); }, sayText(word));
          });
          row.append(b);
        });
        const spk = h('button', { class: 'u11t-spk', type: 'button', 'aria-label': 'Hear the word' }, icon('speaker'));
        spk.addEventListener('click', () => sayText(word));
        view.stage.append(h('div', { class: 'u11t-card u11t-build' },
          picNode(words[i].pic, 'u11t-pic'),
          h('div', { class: 'u11t-ask' }, spk, h('p', { class: 'u11t-prompt' }, 'Tap the letters to make the word.')),
          slots, row, status));
        view.setReplay(() => sayText(word));
        sayText(word);
      }
      show();
    },
    raft(ctx) { buildGame(ctx, BUILDS.raft); },
    tree(ctx) { buildGame(ctx, BUILDS.tree); },
    twist(ctx) {
      runLines(ctx.app, {
        title: 'Tongue twister', view: 'twist', pose: POSE.frill, ms: 2400, lines: TWIST_LINES,
        done() { ctx.next(); }, back() { ctx.prev(); }
      });
    },
    linechant(ctx) {
      const pack = window.IR_STOP1_CHANTS && IR_STOP1_CHANTS.u11;
      const lines = (pack && pack.lines) || [];
      const pics = (pack && pack.pics) || [];
      if (!lines.length) { ctx.next(); return; }
      let i = 0;
      const hearts = { i: 1, a: 1 };
      let raDone = false;
      function show() {
        if (i >= lines.length) {
          /* IR-132: Kid Mode read-aloud mic check on the Lesson 1.1 short a words. */
          if (!raDone && IR.readAloud && IR.readAloud.enabled()) {
            raDone = true;
            const view = shell(ctx.app, {
              title: 'Find the sound', gemChant: true, count: '',
              onNext() { ctx.next(); }, onBack() { i = Math.max(0, lines.length - 1); show(); }
            });
            IR.readAloud.step(view, ['mat', 'map', 'man', 'pan'], () => ctx.next());
            return;
          }
          ctx.next(); return;
        }
        const line = lines[i];
        const view = shell(ctx.app, {
          title: 'Find the sound', gemChant: true, count: (i + 1) + ' of ' + lines.length,
          onNext() { i++; show(); },
          onBack() { if (i > 0) { i--; show(); } else ctx.prev(); }
        });
        const intro = (i === 0) ? ((pack && pack.intro) || "Let's do some rhymes that use the sound!") : '';
        const bits = [];
        if (pics[i]) {
          const img = h('img', { class: 'gt-chantpic', src: pics[i], alt: line });
          img.addEventListener('error', () => { img.hidden = true; });
          bits.push(img);
        }
        const lineEl = h('p', { class: 'gt-chantline' });
        const buttons = String(line).split(/\s+/).filter(Boolean).map((tok, wi) => {
          const bare = tok.replace(/[^A-Za-z']/g, '');
          const low = bare.toLowerCase();
          let node;
          if (hearts[low]) {
            node = h('span', { class: 'u11t-hw' }, h('span', { class: 'u11t-hwmark', 'aria-hidden': 'true' }, '\u2665'), h('span', { class: 'u11t-hwtext' }, tok));
          } else {
            const bitsw = [];
            for (let c = 0; c < tok.length; c++) {
              if (/[Aa]/.test(tok[c])) bitsw.push(h('span', { class: 'gt-chunk', style: 'color:#C95A10' }, tok[c]));
              else bitsw.push(tok[c]);
            }
            node = h('span', null, ...bitsw);
          }
          const btn = h('button', { class: 'gt-chantw', type: 'button' }, node);
          btn.addEventListener('click', () => { Snd.stop(); if (low) Snd.play(W(low)); });
          if (wi > 0) lineEl.append(' ');
          lineEl.append(btn);
          return btn;
        });
        bits.push(lineEl);
        view.stage.append(h('div', { class: 'u11t-card gt-chant' + (intro ? ' gt-chant-first' : '') }, ...bits));
        let tok = 0;
        const play = () => {
          const mine = ++tok;
          buttons.forEach((b) => b.classList.remove('is-on'));
          lineEl.classList.remove('is-read');
          Snd.stop();
          const gtKey = (t) => String(t).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
          return (async () => {
            if (intro && window.IR_GT_LINES && IR_GT_LINES[gtKey(intro)]) {
              await Snd.play(IR_GT_LINES[gtKey(intro)]);
              if (mine !== tok || !view.scr.ok()) return false;
              await new Promise((r) => setTimeout(r, 140));
            }
            const fullClip = window.IR_GT_LINES && IR_GT_LINES[gtKey(line)];
            if (fullClip) {
              await Snd.play(fullClip);
              if (mine !== tok || !view.scr.ok()) return false;
            } else {
              for (const btn of buttons) {
                if (mine !== tok || !view.scr.ok()) return false;
                buttons.forEach((b) => b.classList.remove('is-on'));
                btn.classList.add('is-on');
                const word = (btn.textContent || '').replace(/[^A-Za-z]/g, '').toLowerCase();
                if (word) await Snd.play(W(word));
                await new Promise((r) => setTimeout(r, 180));
              }
            }
            if (mine !== tok || !view.scr.ok()) return false;
            buttons.forEach((b) => b.classList.remove('is-on'));
            lineEl.classList.add('is-read');
            return true;
          })();
        };
        view.setReplay(play);
        play().then((ok) => { if (ok && view.scr.ok()) view.glowNext && view.glowNext(); });
      }
      show();
    },
    chant(ctx) {
      runLines(ctx.app, {
        title: 'Chant', view: 'chant', poses: [POSE.tap, POSE.frill], ms: 2200, lines: CHANT_LINES,
        done() { ctx.next(); }, back() { ctx.prev(); }
      });
    },
    book(ctx) {
      const book = BOOKS.filter((b) => b.id === ctx.stop.book)[0];
      if (!book) { ctx.next(); return; }
      const passed = held(load().gems, ctx.si);
      if (!passed && !reserveLonger() && !PREVIEW_NEXT) { goodbye(ctx.app); return; }
      const mode = (ctx.stop.beats || []).indexOf('ask') >= 0 ? 'pages' : 'all';
      readBook(ctx.app, book, '#/u1/u11', () => ctx.next(), mode, () => ctx.prev());
    },
    ask(ctx) {
      const book = BOOKS.filter((b) => b.id === ctx.stop.book)[0];
      if (!book) { ctx.next(); return; }
      readBook(ctx.app, book, '#/u1/u11', () => ctx.next(), 'ask', () => ctx.prev());
    }
  };

  function dragGame(ctx) {
    const words = shuffle(['mat', 'map', 'pan', 'man']);
    const pics = shuffle(['mat', 'map', 'pan', 'man']);
    const view = shell(ctx.app, {
      title: 'Drag to the picture', view: 'drag', count: '0 of 4',
      home: '#/u1/u11',
      onNext() { ctx.next(); },
      onBack() { ctx.prev(); }
    });
    const placed = {};
    let picked = '';
    let left = 4;
    const later = [];
    const bank = h('div', { class: 'u11t-bank' });
    const grid = h('div', { class: 'u11t-pics' });
    const status = h('p', { class: 'u11t-status' }, 'Drag the word to its picture.');
    const note = h('div');
    function finishIf() {
      if (left > 0) return;
      if (later.length) {
        later.splice(0).forEach((word) => {
          placed[word] = 0;
          left++;
          const tile = bank.querySelector('[data-word="' + word + '"]');
          if (tile) { tile.classList.remove('gone'); tile.dataset.wrong = ''; }
          const cap = grid.querySelector('[data-pic="' + word + '"] .snapped');
          if (cap) cap.remove();
        });
        status.textContent = 'One more time.';
        return;
      }
      if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
      goAfterRight(view, () => ctx.next());
    }
    function snap(word, tile) {
      if (!tile.dataset.touched && ctx.stats) {
        tile.dataset.touched = '1';
        ctx.stats.firstN++;
        if (tile.dataset.wrong) {
          if (ctx.stats.missed.indexOf(word) < 0) ctx.stats.missed.push(word);
        } else ctx.stats.firstOk++;
      }
      if (tile.dataset.wrong && !tile.dataset.requeued) {
        tile.dataset.requeued = '1';
        later.push(word);
      }
      placed[word] = 1;
      left--;
      tile.classList.add('gone');
      const pic = grid.querySelector('[data-pic="' + word + '"]');
      if (pic) pic.append(h('span', { class: 'snapped' }, wordNode(word)));
      view.setCount((4 - left) + ' of 4');
      const sound = partsOf(word);
      note.innerHTML = '';
      if (sound.missing.length) note.append(recNote(sound.missing));
      status.textContent = word;
      Snd.seq(sound.files, 180).then(() => finishIf());
    }
    function wrong(word, tile) {
      tile.dataset.wrong = '1';
      if (!tile.dataset.touched && ctx.stats) {
        tile.dataset.touched = '1';
        ctx.stats.firstN++;
        if (ctx.stats.missed.indexOf(word) < 0) ctx.stats.missed.push(word);
      }
      status.textContent = word;
      const pic = grid.querySelector('[data-pic="' + word + '"]');
      if (pic) {
        pic.classList.add('is-hot');
        setTimeout(() => pic.classList.remove('is-hot'), 900);
      }
      const sound = partsOf(word);
      note.innerHTML = '';
      if (sound.missing.length) note.append(recNote(sound.missing));
      cueWord(word);
    }
    function dropOn(word, picId, tile) {
      if (placed[word]) return;
      if (picId === word) snap(word, tile);
      else wrong(word, tile);
    }
    function draw() {
      view.stage.innerHTML = '';
      grid.innerHTML = '';
      bank.innerHTML = '';
      pics.forEach((id, n) => {
        const hit = h('div', {
          class: 'u11t-pichit', 'data-pic': id, role: 'button', tabindex: '0',
          'aria-label': (n + 1) + '. Picture of ' + id
        }, badge(n + 1), picNode(id, 'u11t-pic'));
        if (placed[id]) hit.append(h('span', { class: 'snapped' }, wordNode(id)));
        hit.addEventListener('click', () => {
          if (!picked || placed[picked]) return;
          const tile = bank.querySelector('[data-word="' + picked + '"]');
          dropOn(picked, id, tile);
          picked = '';
          bank.querySelectorAll('.picked').forEach((el) => el.classList.remove('picked'));
        });
        grid.append(hit);
      });
      words.forEach((w, n) => {
        const tile = h('div', {
          class: 'u11t-tile' + (placed[w] ? ' gone' : ''),
          'data-word': w, 'data-n': String(n + 1), role: 'button', tabindex: '0',
          'aria-label': (n + 1) + '. ' + w
        }, badge(n + 1), wordNode(w));
        let pid = null, sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
        tile.addEventListener('pointerdown', (e) => {
          if (placed[w]) return;
          pid = e.pointerId;
          sx = e.clientX; sy = e.clientY;
          const r = tile.getBoundingClientRect();
          ox = r.left; oy = r.top;
          moved = false;
          try { tile.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        });
        tile.addEventListener('pointermove', (e) => {
          if (e.pointerId !== pid) return;
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (!moved && Math.hypot(dx, dy) < 8) return;
          if (!moved) {
            moved = true;
            tile.classList.add('dragging');
            tile.style.width = rWidth(tile) + 'px';
          }
          tile.style.left = (ox + (e.clientX - sx)) + 'px';
          tile.style.top = (oy + (e.clientY - sy)) + 'px';
        });
        tile.addEventListener('pointerup', (e) => {
          if (e.pointerId !== pid) return;
          pid = null;
          const was = moved;
          moved = false;
          tile.classList.remove('dragging');
          tile.style.left = '';
          tile.style.top = '';
          tile.style.width = '';
          if (!was) {
            picked = picked === w ? '' : w;
            bank.querySelectorAll('.u11t-tile').forEach((el) => el.classList.toggle('picked', el === tile && picked === w));
            return;
          }
          tile.style.pointerEvents = 'none';
          const el = document.elementFromPoint(e.clientX, e.clientY);
          tile.style.pointerEvents = '';
          const pic = el && el.closest ? el.closest('[data-pic]') : null;
          if (pic) dropOn(w, pic.dataset.pic, tile);
        });
        tile.addEventListener('pointercancel', () => {
          pid = null;
          tile.classList.remove('dragging');
          tile.style.left = '';
          tile.style.top = '';
          tile.style.width = '';
        });
        bank.append(tile);
      });
      view.stage.append(h('div', { class: 'u11t-drag' }, grid, bank, status, note));
      view.setCount((4 - left) + ' of 4');
    }
    function rWidth(tile) { return tile.getBoundingClientRect().width; }
    view.setReplay(() => sayText(words.join(' ')));
    view.setNext(() => ctx.next());
    view.setBack(() => ctx.prev());
    draw();
  }

  function buildScene(kind) {
    if (kind === 'satchel') {
      return h('div', { class: 'u11-scene u11-satchel', 'data-scene': 'satchel' },
        h('img', { class: 'satchel-art', src: 'img/u11-satchel.jpg', alt: 'An open satchel' }),
        h('img', { class: 'pack map', 'data-part': 'map', src: 'img/u11-map.jpg', alt: '' }),
        h('img', { class: 'pack fan', 'data-part': 'fan', src: 'img/u11-fan.jpg', alt: '' }),
        h('img', { class: 'pack mat', 'data-part': 'mat', src: PICS.mat.src, alt: '' }));
    }
    if (kind === 'raft') {
      return h('div', { class: 'u11-scene', 'data-scene': 'raft' },
        h('div', { class: 'water' }),
        h('img', { class: 'deckmat', 'data-part': 'mat', src: PICS.mat.src, alt: '' }),
        h('div', { class: 'raftbox' }),
        h('img', { class: 'sailpic', 'data-part': 'fan', src: 'img/u11-fan.jpg', alt: '' }),
        h('img', { class: 'pinmap', 'data-part': 'map', src: 'img/u11-map.jpg', alt: '' }));
    }
    return h('div', { class: 'u11-scene', 'data-scene': 'tree' },
      h('span', { class: 'banyan', html: SVG.tree }),
      h('span', { class: 'lantern l1', 'data-part': 'l1' }),
      h('span', { class: 'lantern l2', 'data-part': 'l2' }),
      h('span', { class: 'lantern l3', 'data-part': 'l3' }));
  }

  function buildGame(ctx, spec) {
    spec = {
      title: spec.title, scene: spec.scene, done: spec.done,
      steps: spec.steps.map((s) => Object.assign({}, s))
    };
    const view = shell(ctx.app, {
      title: spec.title, view: spec.scene, count: '',
      home: '#/u1/u11',
      onNext() { ctx.next(); },
      onBack() { ctx.prev(); }
    });
    let step = ctx.startStep || 0;
    let locked = false;
    const done = {};
    for (let k = 0; k < step; k++) if (spec.steps[k]) done[spec.steps[k].part] = 1;
    const scene = buildScene(spec.scene);
    function paintParts() {
      scene.querySelectorAll('[data-part]').forEach((el) => {
        el.classList.toggle('is-on', !!done[el.dataset.part]);
      });
    }
    function finale() {
      scene.classList.add('finale');
      view.stage.innerHTML = '';
      view.setCount(spec.steps.length + ' of ' + spec.steps.length);
      view.stage.append(h('div', { class: 'u11-build', 'data-finale': spec.scene },
        scene,
        h('p', { class: 'u11t-line' }, spec.done)));
      paintParts();
      step = spec.steps.length;
      paintParts();
      Snd.seq([SFX.ding, SFX.done], 140);
      view.setReplay(() => Snd.seq([SFX.ding, SFX.done], 140));
      let left = false;
      const leave = () => { if (left || !view.scr.ok()) return; left = true; ctx.next(); };
      view.setNext(leave);
      view.auto(2800, leave);
    }
    function round() {
      if (step >= spec.steps.length) { finale(); return; }
      locked = false;
      const item = spec.steps[step];
      view.setCount((step + 1) + ' of ' + spec.steps.length);
      view.arm(item.answer);
      view.setNext(() => { step++; if (step >= spec.steps.length) finale(); else round(); });
      view.setBack(() => { if (step > 0) { step--; round(); } else ctx.prev(); });
      const status = h('p', { class: 'u11t-status' }, '\u00a0');
      const choices = shuffle(item.choices.slice());
      const row = choiceRow(choices, (w, b) => {
        if (locked) return;
        if (w !== item.answer) {
          locked = true;
          if (!item.touched && ctx.stats && !item.again) {
            item.touched = true;
            item.wasWrong = true;
            ctx.stats.firstN++;
            if (ctx.stats.missed.indexOf(item.answer) < 0) ctx.stats.missed.push(item.answer);
          }
          const rightBtn = row.querySelector('[data-w="' + item.answer + '"]');
          if (rightBtn) rightBtn.classList.add('right');
          status.textContent = item.answer;
          cueWord(item.answer).then(() => { if (view.scr.ok()) { locked = false; status.textContent = 'Tap ' + item.answer; } });
          return;
        }
        if (!item.touched && ctx.stats && !item.again) {
          item.touched = true;
          ctx.stats.firstN++;
          ctx.stats.firstOk++;
        }
        if (item.wasWrong && !item.again) {
          spec.steps.splice(Math.min(spec.steps.length, step + 3), 0, { line: 'Tap ' + item.answer + '.', say: item.answer, choices: item.choices, answer: item.answer, again: 1 });
        }
        locked = true;
        b.classList.add('right');
        if (item.part) done[item.part] = 1;
        step++;
        paintParts();
        status.textContent = item.answer;
        if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
        sayText(item.full || item.answer);
        goAfterRight(view, () => {
          if (step >= spec.steps.length) finale();
          else round();
        });
      });
      const prompt = item.blank
        ? h('p', { class: 'u11t-sent' }, wordNode(item.line), h('span', { class: 'gt-blankwrap' }, h('span', { class: 'u11t-blank' }, '\u00a0')))
        : h('p', { class: 'u11t-line' }, wordNode(item.line));
      view.stage.innerHTML = '';
      view.stage.append(h('div', { class: 'u11-build', 'data-step': String(step) },
        item.pic ? h('div', { class: 'u11t-buildrow' }, scene, picNode(item.pic, 'u11t-pic u11t-itempic')) : scene,
        prompt, row, status));
      paintParts();
      view.setReplay(() => sayText(item.say || item.line));
      sayText(item.say || item.line);
    }
    round();
  }

  function readBook(app, book, backHash, onDone, mode, onBack) {
    mode = mode || 'all';
    let i = 0;
    let pageTok = 0;
    const pages = mode === 'ask' ? [] : book.pages;
    let ask = mode === 'pages' ? [] : book.ask.map((q) => Object.assign({}, q));
    function len() { return pages.length + ask.length; }
    /* Story Books (library) stories: end card with Next Story, and Back returns to Story Books. */
    const libMode = !onDone && !!(IR.storyLibraryMode && IR.storyLibraryMode());
    if (libMode) backHash = IR.storyLibraryBack(1);
    function libNext() { return libMode && IR.storyLibraryNext ? IR.storyLibraryNext(book.id) : null; }
    function libTop(view) { if (libMode && IR.storyLibraryTopBack) IR.storyLibraryTopBack(view.screen, 1); }
    function pageSpec() {
      return {
        lane: 'u11book', id: book.id, lastPage: i >= pages.length - 1, more: ask.length > 0, chain: libMode ? false : !onDone,
        goPage() { i++; show(); },
        finish() { markRead(book.id); if (libMode) { i = len(); show(); return; } if (onDone) onDone(); else location.hash = backHash; },
        mark() { markRead(book.id); }
      };
    }
    function showEnd(nextStory) {
      const last = pages[pages.length - 1] || {};
      const view = shell(app, {
        title: book.title, view: 'book', count: '', home: backHash, alwaysNext: true,
        onNext() { IR.storyLeave(nextStory, false); },
        onBack() { i = Math.max(0, len() - 1); show(); }
      });
      if (view.setForward) view.setForward('Next story');
      view.stage.append(h('div', { class: 'u11t-book' },
        last.art ? h('div', { class: 'u11t-page' }, h('img', { class: 'u11t-scene', src: last.art, alt: '' })) : null,
        h('p', { class: 'u11t-line' }, 'The end.')));
      if (libMode && IR.storyLibraryEnd) IR.storyLibraryEnd(view, { id: book.id, unit: 1, again() { ask = mode === 'pages' ? [] : book.ask.map((q) => Object.assign({}, q)); i = 0; show(); } });
      if (IR.fitStoryPage) IR.fitStoryPage(view.stage);
    }
    function afterBook(auto) {
      markRead(book.id);
      if (libMode) { showEnd(libNext()); return; }
      const nextStory = !onDone && IR.storyNext ? IR.storyNext('u11book', book.id) : null;
      if (nextStory && auto) { IR.storyLeave(nextStory, true); return; }
      if (nextStory) { showEnd(nextStory); return; }
      if (onDone) onDone(); else location.hash = backHash;
    }
    function show() {
      if (i < pages.length) showPage();
      else if (i < len()) showAsk();
      else afterBook(false);
    }
    /* Each page reads itself once at a normal pace, then waits for Next. It turns on its own only when Auto is on. */
    function showPage() {
      const page = pages[i];
      const view = shell(app, {
        title: book.title, view: 'book', count: (i + 1) + ' of ' + len(),
        home: backHash, alwaysNext: true,
        onNext() { pageTok++; if (libMode && i >= pages.length - 1 && !ask.length) { i++; show(); return; } if (IR.storyTurn) IR.storyTurn(pageSpec(), false); else { i++; show(); } },
        onBack() { pageTok++; if (i > 0) { i--; show(); } else if (onBack) onBack(); else location.hash = backHash; }
      });
      if (view.setForward && IR.storyLabel) view.setForward(IR.storyLabel(pageSpec()));
      if (libMode && i >= pages.length - 1 && !ask.length && view.setForward) view.setForward('Next');
      libTop(view);
      const scene = h('div', { class: 'u11t-page' + (page.hello ? ' is-hello' : '') },
        h('img', { class: 'u11t-scene', src: page.art, alt: page.alt || '' }));
      if (page.hello) scene.append(h('p', { class: 'u11t-bubble', 'aria-hidden': 'true' }, page.line));
      view.stage.append(h('div', { class: 'u11t-book' },
        scene,
        h('p', { class: 'u11t-line' }, wordNode(page.line))));
      if (IR.fitStoryPage) IR.fitStoryPage(view.stage);
      view.setReplay(() => { Snd.stop(); return sayText(page.line); });
      const again = view.screen.querySelector('.ir-repeat');
      if (again) again.addEventListener('click', () => { pageTok++; }, true);
      /* Play once on the next frames so the tap that opened this page cannot
         unlock a second copy of the same clip (that sounded like an echo). */
      Snd.stop();
      const my = ++pageTok;
      const start = (IR.afterOpenTap || ((fn) => new Promise((r) => requestAnimationFrame(() => r(fn())))))(() => {
        if (!view.scr.ok()) return false;
        return sayText(page.line).then((ok) => { if (view.scr.ok() && my === pageTok) view.glowNext(); return ok; });
      });
      if (IR.storyAfterPage && IR.storyTurn) IR.storyAfterPage(start, () => view.scr.ok() && my === pageTok, () => IR.storyTurn(pageSpec(), true));
    }
    /* Questions after the story: the question is read aloud, and every answer is a picture with its word. */
    function showAsk() {
      const q = ask[i - pages.length];
      const lastQ = i >= len() - 1;
      const view = shell(app, {
        title: book.title, view: 'book-ask', count: (i + 1) + ' of ' + len(),
        home: backHash,
        onNext() {
          pageTok++;
          if (!lastQ) { i++; show(); return; }
          if (libMode) { i++; show(); return; }
          const nextStory = !onDone && IR.storyNext ? IR.storyNext('u11book', book.id) : null;
          if (nextStory) { markRead(book.id); IR.storyLeave(nextStory, false); return; }
          afterBook(false);
        },
        onBack() { pageTok++; if (i > 0) { i--; show(); } else if (onBack) onBack(); else location.hash = backHash; }
      });
      libTop(view);
      if (libMode && lastQ && view.setForward) view.setForward('Next');
      else if (lastQ && view.setForward && IR.storyLabel) view.setForward(IR.storyLabel({ lane: 'u11book', id: book.id, lastPage: true, more: false, chain: !onDone }));
      let locked = false;
      const status = h('p', { class: 'u11t-status' }, '\u00a0');
      const choices = shuffle(q.choices.slice());
      function draw() {
        view.stage.innerHTML = '';
        view.arm(q.answer);
        const row = h('div', { class: 'u11t-choices u11t-sort u11t-askrow' });
        choices.forEach((w, n) => {
          const b = h('button', {
            class: 'u11t-choice u11t-sortbtn', type: 'button', 'data-n': String(n + 1), 'data-w': w,
            'aria-label': (n + 1) + '. ' + w
          }, badge(n + 1), picNode(w), wordNode(w));
          b.addEventListener('click', () => pick(w, b));
          row.append(b);
        });
        function pick(w, b) {
          if (locked) return;
          if (w !== q.answer) {
            locked = true;
            const rightBtn = row.querySelector('[data-w="' + q.answer + '"]');
            if (rightBtn) rightBtn.classList.add('right');
            status.textContent = q.line;
            if (!q.again) {
              q.again = 1;
              const at = (i - pages.length) + 3;
              ask.splice(Math.min(ask.length, at), 0, Object.assign({}, q));
            }
            whenDone(sayAnswer(q.line), 1600).then(() => { if (view.scr.ok()) locked = false; });
            return;
          }
          locked = true;
          b.classList.add('right');
          status.textContent = q.line;
          if (IR.gemTrail && IR.gemTrail.cheer) IR.gemTrail.cheer(view.screen);
          goAfterRight(view, () => { i++; show(); }, sayAnswer(q.line));
        }
        const spk = h('button', { class: 'u11t-spk', type: 'button', 'aria-label': 'Hear the question' }, icon('speaker'));
        spk.addEventListener('click', () => sayText(q.q));
        view.stage.append(h('div', { class: 'u11t-card u11t-askcard' },
          h('div', { class: 'u11t-ask' }, q.who ? h('img', { class: 'u11t-who', src: q.who, alt: '' }) : null, spk,
            h('p', { class: 'u11t-prompt' }, q.q)),
          row, status));
      }
      view.setReplay(() => { Snd.stop(); return sayText(q.q); });
      view.setBack(() => { if (i > 0) { i--; show(); } });
      draw();
      Snd.stop();
      (IR.afterOpenTap || ((fn) => new Promise((r) => requestAnimationFrame(() => r(fn())))))(() => {
        if (view.scr.ok()) sayText(q.q);
      });
    }
    show();
  }

  /* Chants and tongue twisters: each line reads itself, then waits for Next. */
  function runLines(app, o) {
    const lines = o.lines;
    let i = 0;
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      if (o.done) o.done();
      else location.hash = o.home || '#/u1/u11';
    }
    function show() {
      const last = i === lines.length - 1;
      const view = shell(app, {
        title: o.title, view: o.view, count: (i + 1) + ' of ' + lines.length,
        home: o.home || '#/u1/u11', alwaysNext: true,
        onNext() { if (!last) { i++; show(); } else finish(); },
        onBack() { if (i > 0) { i--; show(); } else if (o.back) o.back(); else finish(); }
      });
      const line = lines[i].line || lines[i];
      const art = lines[i].art || 'img/u11-forest-wide.jpg';
      view.stage.append(h('div', { class: 'u11t-book' },
        h('div', { class: 'u11t-page' }, h('img', { class: 'u11t-scene', src: art, alt: '' })),
        h('p', { class: 'u11t-line' }, wordNode(line))));
      view.setReplay(() => { Snd.stop(); return sayText(line); });
      /* Play once on the next frame so the tap that opened this page cannot
         unlock a second copy of the same clip (that sounded like an echo). */
      Snd.stop();
      requestAnimationFrame(() => {
        if (!view.scr.ok()) return;
        sayText(line).then(() => { if (view.scr.ok()) view.glowNext(); });
      });
    }
    show();
  }
  function libraryBooks() {
    const got = reads();
    const u11 = BOOKS.map((book) => ({
      id: book.id,
      title: book.title,
      thumb: book.thumb || 'img/u11-book.jpg',
      blurb: book.blurb,
      unit: 1,
      lessonLabel: 'Lesson 1.1 \u00b7 Short a',
      href: '#/library/' + book.id,
      read: !!got[book.id]
    }));
    return u11.concat(IR.gemTrail ? IR.gemTrail.books() : []);
  }
  function libraryRow(book) {
    const row = h('button', {
      class: 'u11t-librow', type: 'button',
      'aria-label': (book.lessonLabel ? book.lessonLabel + '. ' : '') + book.title + (book.read ? '. Read.' : '. Not read yet.')
    },
      h('img', { src: book.thumb, alt: '' }),
      h('span', null,
        book.lessonLabel ? h('span', { class: 'u11t-liblevel' }, book.lessonLabel) : null,
        h('b', null, book.title),
        h('span', { class: 'u11t-libblurb' }, book.blurb)),
      book.read ? h('span', { class: 'u11t-check' }, icon('check')) : h('span'));
    row.addEventListener('click', () => { location.hash = book.href; });
    return row;
  }
  function libraryPicker(app) {
    IR.newScreen();
    const themes = (IR.gemTrail && IR.gemTrail.themes) || {};
    const units = Object.keys(themes).map((k) => +k).sort((a, b) => a - b);
    const list = h('div', { class: 'ir-unitpick' });
    units.forEach((u) => {
      const T = themes[u] || {};
      const n = libraryBooks().filter((b) => b.unit === u).length;
      const card = h('a', {
        class: 'ir-unitpick-card', href: '#/library/u' + u,
        style: '--bell:' + (T.bell || '#CD7F32'),
        'aria-label': 'Unit ' + u + '. ' + (T.name || '') + '. ' + n + (n === 1 ? ' story.' : ' stories.')
      },
        h('span', { class: 'ir-unitpick-bell', 'aria-hidden': 'true' }),
        h('span', { class: 'ir-unitpick-n' }, String(u)),
        h('span', { class: 'ir-unitpick-txt' }, h('b', null, 'Unit ' + u + ' \u00b7 ' + (T.name || '')), h('span', null, n + (n === 1 ? ' story' : ' stories') + (T.sounds ? '. ' + T.sounds : ''))));
      list.append(card);
    });
    app.append(h('div', { class: 'screen home simplepage' },
      h('div', { class: 'mwrap' },
        h('div', { class: 'gtop' }, IR.ui.pageNav('#/home')),
        h('h1', null, 'Story Books'),
        h('p', { class: 'calm' }, 'Pick a unit to see only that unit\'s stories.'),
        list)));
  }
  function libraryUnit(app, u) {
    const books = libraryBooks().filter((b) => b.unit === u);
    const T = (IR.gemTrail && IR.gemTrail.themes && IR.gemTrail.themes[u]) || {};
    const side = IR.gemTrail && IR.gemTrail.sidebar ? IR.gemTrail.sidebar(u, null, 'library') : null;
    IR.newScreen();
    const list = h('div', { class: 'u11t-lib' });
    books.forEach((book) => list.append(libraryRow(book)));
    if (!books.length) list.append(h('p', { class: 'calm' }, 'Stories for this unit will be here.'));
    const back = h('button', {
      class: 'u11t-unit ir-lib-back', type: 'button', 'aria-label': 'Back to Story Books'
    }, IR.icon('back'), 'Back to Story Books');
    back.addEventListener('click', () => { Snd.stop(); location.hash = IR.storyLibraryBack ? IR.storyLibraryBack() : '#/home'; });
    const main = h('div', { class: 'gt-main gt-scroll' },
      h('div', { class: 'u11t-bar is-unit' }, back),
      h('div', { class: 'gt-practop' },
        h('p', { class: 'gt-where' }, (IR.gemTrail && IR.gemTrail.placeLabel && IR.gemTrail.placeLabel(u, null)) || (u === 0 ? 'Foundations: Learn the letters' : ('Unit ' + u + (T.name ? ': ' + T.name : '')))),
        h('h1', null, 'Story Books'),
        h('p', null, 'Stories from ' + (u === 0 ? 'Foundations' : ('Unit ' + u + (T.name ? ' \u00b7 ' + T.name : ''))) + '.')),
      list);
    const screen = h('div', {
      class: 'screen u11trail gtrail gt-library' + (side ? ' gt-hasside' : '') + ' gt-u' + u,
      style: '--bell:' + (T.bell || '#CD7F32') + ';--bellDark:' + (T.bellDark || '#7a4413') + ';--bellSoft:' + (T.bellSoft || '#f6e3cf')
    }, side, main);
    app.append(screen);
  }
  function library(app, hash) {
    const rest = String(hash || '').replace(/^#\/library\/?/, '');
    const unitM = /^u(\d+)$/.exec(rest);
    if (!rest) { libraryPicker(app); return; }
    if (unitM) { libraryUnit(app, +unitM[1]); return; }
    const book = BOOKS.filter((b) => b.id === rest)[0];
    if (book) { readBook(app, book, '#/library/u1'); return; }
    const fromTrail = libraryBooks().filter((b) => b.id === rest)[0];
    if (fromTrail && fromTrail.href) { location.hash = fromTrail.href; return; }
    libraryPicker(app);
  }

  /* The end of the trail: ring the bells. Each bell says a word from the unit. A short, happy finish. */
  function endPrize(app) {
    if (IR.gemTrail && IR.gemTrail.endExt) { IR.gemTrail.endExt(app, 'u11'); return; }
    const view = shell(app, {
      title: 'Ring the bells', view: 'end', confirm: false, count: load().gems.length + ' of ' + (STOPS.length + 1) + ' gems',
      onNext() { location.hash = '#/u1/u11'; },
      onBack() { location.hash = '#/u1/u11'; }
    });
    const words = ['mat', 'map', 'man', 'pan', 'fan'];
    let rung = 0;
    const cheer = h('div', { class: 'u11t-bellcheer', hidden: true },
      h('img', { src: 'img/u11-zip-frill-cheer.png', alt: 'Zip and Frill cheer' }),
      h('p', { class: 'u11t-line' }, 'You rang every bell!'));
    const bells = h('div', { class: 'u11t-bells u11t-belltap' });
    words.forEach((w, n) => {
      const b = h('button', { class: 'u11t-bell', type: 'button', 'data-n': String(n + 1), 'aria-label': (n + 1) + '. Ring the ' + w + ' bell' },
        badge(n + 1), h('img', { src: 'img/bell_lit.png', alt: '' }), h('span', { class: 'u11t-bellword' }, wordNode(w)));
      b.addEventListener('click', () => {
        b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring');
        Snd.play(SFX.ding).then(() => sayText(w));
        if (b.classList.contains('rung')) return;
        b.classList.add('rung');
        rung++;
        if (rung === words.length) {
          setTimeout(() => {
            if (!view.scr.ok()) return;
            const st = load();
            if (!held(st.gems, STOPS.length)) { st.gems.push('bell'); save(st); }
            if (view.setCount) view.setCount(st.gems.length + ' of ' + (STOPS.length + 1) + ' gems');
            cheer.hidden = false;
            Snd.seq([SFX.ding, SFX.gong, SFX.done], 160).then(() => sayText('You rang every bell! You can read short a words.'));
            view.glowNext();
          }, 1400);
        }
      });
      bells.append(b);
    });
    view.stage.append(h('div', { class: 'u11t-card u11t-endcard' },
      h('p', { class: 'u11t-prompt' }, 'Tap each bell. Read its word.'),
      bells, cheer));
    const intro = () => sayText('You got all the gems! Tap each bell and read its word.');
    view.setReplay(intro);
    Snd.seq([SFX.ding, SFX.done], 160).then(intro);
  }
  function openFind(app, id) {
    const longer = id === 'chant' || id.indexOf('book:') === 0;
    if (longer) {
      let n = 0;
      try { n = parseInt(sessionStorage.getItem(LONG_KEY) || '0', 10) || 0; } catch (e) { n = 0; }
      if (n >= DOSE.longerPerSitting) { goodbye(app); return; }
      try { sessionStorage.setItem(LONG_KEY, String(n + 1)); } catch (e) { /* ignore */ }
    }
    if (id === 'twist') {
      runLines(app, { title: 'Tongue twister', view: 'twist', pose: POSE.frill, ms: 2400, lines: TWIST_LINES });
      return;
    }
    if (id === 'chant') {
      runLines(app, { title: 'Chant', view: 'chant', poses: [POSE.tap, POSE.frill], ms: 2200, lines: CHANT_LINES });
      return;
    }
    if (id.indexOf('book:') === 0) {
      const book = BOOKS.filter((b) => b.id === id.slice(5))[0];
      if (!book) { map(app); return; }
      const si = STOPS.findIndex((s) => s.book === book.id);
      if (si >= 0 && markerIndex(load().gems) < si) { map(app); return; }
      readBook(app, book, '#/u1/u11');
      return;
    }
    map(app);
  }

  IR.u11Trail = {
    wants(sub) { return !sub || sub === 'trail' || sub.indexOf('trail/') === 0; },
    open(app, L, sub) {
      const rest = (sub || '').replace(/^trail\/?/, '');
      if (!rest) { map(app); return; }
      if (rest === 'end') { endPrize(app); return; }
      if (rest === 'bye') { goodbye(app); return; }
      if (rest === 'song') { runStop(app, 0, 0, 0); return; }   /* Song Stop slide: stop 1 opens with the song */
      const find = /^find\/(.+)$/.exec(rest);
      if (find) { openFind(app, find[1]); return; }
      const m = /^(\d+)$/.exec(rest);
      if (m) {
        const si = parseInt(m[1], 10);
        const here = markerIndex(load().gems);
        if (si > here && IR.studentLocks()) { map(app); return; }
        runStop(app, si, 0, 0);
        return;
      }
      map(app);
    },
    library: library,
    song: (ctx) => PLAY.song(ctx),
    books: BOOKS,
    /* Read by js/gemtrail.js: this trail's stops and saved gems. */
    ext: {
      stops: STOPS.map((x) => ({ id: x.id, name: x.name, beats: x.beats || [x.id] })),   /* IR-84: keep beats so the Unit 1 Songs list finds the Lesson 1.1 song */
      gems() { return load().gems; },
      save(g) { const st = load(); st.gems = Array.isArray(g) ? g.slice() : []; save(st); },
      setFrom(v) { const st = load(); st.moveFrom = v; save(st); },
      takeFrom() { const st = load(); const f = st.moveFrom; if (f != null) { st.moveFrom = null; save(st); } return f == null ? null : f; }
    }
  };
  if (IR.storyLane) IR.storyLane('u11book', function () {
    return BOOKS.map(function (b) {
      return { id: b.id, unit: 1, title: b.title, href: '#/library/' + b.id };
    });
  });
})();
