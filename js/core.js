/* Island Readers sample: core helpers (state, audio, DOM, icons). No frameworks. */
(function () {
  'use strict';
  const D = window.IR_DATA;
  const KEY = 'ir_sample_ng_v1';
  const KIDS_KEY = 'ir_kids_v1';
  const KID_PICS = { zip: 'img/zipA.webp', frill: 'img/frill.webp', apple: 'foundation/img/letters/a_apple.jpg', turtle: 'foundation/img/letters/t_tama_sea_turtle.jpg' };
  const CHUNK_COLORS = { ang: '#D9502B', ing: '#0E8584', ong: '#6B45B8', ung: '#A06A00' };

  /* ---------- small DOM helpers ---------- */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function kidLesson(code) {
    const m = /\.(\d+)\s*$/.exec(String(code || ''));
    return m ? String(+m[1]) : String(code || '');
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  /* Shuffle answer choices so the right one does not sit in the same slot more than maxStreak rounds in a row. */
  function shuffleAnswer(list, answer, prevSlots, maxStreak) {
    const items = list.slice();
    const max = maxStreak == null ? 2 : maxStreak;
    const prev = prevSlots || [];
    let last = prev.length ? prev[prev.length - 1] : -1;
    let streak = 0;
    for (let i = prev.length - 1; i >= 0; i--) { if (prev[i] === last) streak++; else break; }
    let out = shuffle(items);
    let pos = out.indexOf(answer);
    if (items.length > 1 && streak >= max && pos === last && last >= 0) {
      let j = 0;
      for (; j < out.length; j++) if (j !== pos) break;
      if (j < out.length) { const tmp = out[pos]; out[pos] = out[j]; out[j] = tmp; pos = j; }
    }
    return out;
  }
  /* Teaching clip first, then each model word with a pause, lighting it on screen.
     sayFn plays through Snd.play, which calls stop() and bumps Snd.id by one. That bump is expected.
     A second bump means Repeat or a new screen cancelled the list, so the rest stays quiet. */
  function playMeetTeach(audioSrc, words, sayFn, lightFn) {
    const pause = 380;
    Snd.stop();
    let token = Snd.id;
    return (async () => {
      await Snd.play(audioSrc, { keep: true });
      if (Snd.id !== token) return false;
      for (const w of (words || [])) {
        if (Snd.id !== token) return false;
        if (lightFn) lightFn(w);
        const before = Snd.id;
        await sayFn(w);
        if (Snd.id > before + 1) return false;
        token = Snd.id;
        await sleep(pause);
        if (Snd.id !== token) return false;
      }
      return true;
    })();
  }
  /* One word list for every lesson: equal cream boxes, one row, each word once. */
  function wordBoxes(words, opts) {
    opts = opts || {};
    const row = h('div', { class: 'ir-wordrow' + (opts.extra ? ' ' + opts.extra : ''), role: 'list' });
    const seen = {};
    (words || []).forEach((raw) => {
      const w = String(raw == null ? '' : raw).trim();
      const key = w.toLowerCase();
      if (!w || seen[key]) return;
      seen[key] = 1;
      const b = h('button', {
        class: 'ir-wordbox', type: 'button', 'data-w': w, role: 'listitem',
        'aria-label': 'Hear ' + w
      });
      if (opts.node) b.append(opts.node(w));
      else b.textContent = w;
      b.addEventListener('click', () => {
        row.querySelectorAll('.ir-wordbox').forEach((el) => el.classList.remove('is-on'));
        b.classList.add('is-on');
        if (opts.onTap) opts.onTap(w, b);
      });
      row.append(b);
    });
    return row;
  }
  function lightWordBox(row, w) {
    if (!row) return;
    row.querySelectorAll('.ir-wordbox').forEach((el) => el.classList.toggle('is-on', el.getAttribute('data-w') === String(w)));
  }
  function fitWordRow(row) {
    if (!row || !row.querySelectorAll) return;
    const boxes = row.querySelectorAll('.ir-wordbox');
    if (!boxes.length || !row.clientWidth) return;
    const gap = 8;
    const each = (row.clientWidth - gap * (boxes.length - 1)) / boxes.length;
    let longest = 1;
    boxes.forEach((b) => { longest = Math.max(longest, (b.textContent || '').replace(/\s+/g, '').length); });
    let size = Math.max(12, Math.min(44, (each - 18) / Math.max(longest, 1) / 0.62));
    boxes.forEach((b) => { b.style.fontSize = size.toFixed(1) + 'px'; });
    let guard = 0;
    while (guard++ < 10) {
      let over = false;
      boxes.forEach((b) => { if (b.scrollWidth > b.clientWidth + 1) over = true; });
      if (!over || size <= 12) break;
      size = Math.max(12, size - 1.5);
      boxes.forEach((b) => { b.style.fontSize = size.toFixed(1) + 'px'; });
    }
  }
  /* Scale a lesson card to the visible stage so pictures and words are not clipped. */
  function fitStage(stage) {
    if (!stage || !stage.querySelector) return;
    stage.querySelectorAll('.ir-wordrow').forEach(fitWordRow);
    const card = stage.querySelector(':scope > .u11t-card');
    if (!card) return;
    const view = stage.closest('[data-view]');
    const v = view ? view.getAttribute('data-view') : '';
    if (v === 'map' || v === 'song' || v === 'book' || v === 'open') return;
    card.style.zoom = '1';
    const avail = stage.clientHeight;
    const need = card.scrollHeight;
    if (avail > 48 && need > avail + 1) card.style.zoom = String(Math.max(0.56, Math.min(1, (avail - 2) / need)));
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function colorWord(w) {
    const m = /(ang|ing|ong|ung)$/.exec(w);
    if (!m) return document.createTextNode(w);
    const s = h('span', null, w.slice(0, m.index), h('span', { class: 'chunk', style: 'color:' + CHUNK_COLORS[m[1]] }, m[1]));
    return s;
  }

  /* ---------- icons ---------- */
  const ICON = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    starOutline: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></g></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 018 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 2.8l1.5 2.5 2.9-.6.7 2.9 2.7 1.2-1 2.8 1.9 2.2-2.2 1.9.2 3-3 .2-1.5 2.5-2.7-1.2-2.7 1.2-1.5-2.5-3-.2.2-3-2.2-1.9 1.9-2.2-1-2.8 2.7-1.2.7-2.9 2.9.6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.5h4l5-4.2v13.4l-5-4.2h-4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.6 5.9a9 9 0 010 12.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.6" fill="currentColor"/><circle cx="4.5" cy="12" r="1.6" fill="currentColor"/><circle cx="4.5" cy="18" r="1.6" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6.5 12 11V8a5 5 0 1 1-5 5H5a7 7 0 1 0 7-8z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 2.8 11.4h2.6V20h5v-5.6h3.2V20h5v-8.6h2.6z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.4 15.4L21 21" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 11.2v5.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.25" fill="currentColor"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.3" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.6 4 5v13c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V5c-3-.4-6 0-8 1.5z" fill="currentColor"/><path d="M12 6.5v13" stroke="#fff8e8" stroke-width="1.6"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bucket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1.8 11.2a2 2 0 01-2 1.8H7.8a2 2 0 01-2-1.8z" fill="currentColor"/><path d="M7 8a5 5 0 0110 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    badge: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 38L12 60l12-5 8 7 8-7 12 5-8-22z" fill="#E8603C"/><circle cx="32" cy="26" r="22" fill="#F4B63F" stroke="#B87800" stroke-width="3"/><circle cx="32" cy="26" r="15" fill="#FFE08A" stroke="#B87800" stroke-width="2"/><path d="M32 15l3.2 6.6 7.2.9-5.3 5 1.4 7.2L32 31.2l-6.5 3.5 1.4-7.2-5.3-5 7.2-.9z" fill="#E8603C"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6.5l11-2.2V16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="6.6" cy="18.2" rx="3" ry="2.4" fill="currentColor"/><ellipse cx="17.6" cy="16.2" rx="3" ry="2.4" fill="currentColor"/></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="3" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="3" y="13" width="8" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor"/></svg>'
  };
  function icon(name, cls) { return h('span', { class: 'ico ' + (cls || ''), html: ICON[name] }); }


  /* ---------- end-of-lesson / end-of-check celebration: Zip + Frill bounce, confetti stars, text only ("Great job!") ---------- */
  const reduced = () => document.body.classList.contains('calm') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function celebration(big) {
    const still = reduced();
    const wrap = h('div', { class: 'celeb' + (big ? ' big' : '') + (still ? ' still' : ''), 'aria-hidden': 'true' });
    const cols = ['#F4B63F', '#E8603C', '#1FA6A6', '#7E57C2', '#E0457B', '#2E9E6B'];
    const n = big ? 28 : 14;
    for (let i = 0; i < n; i++) {
      const st = h('span', { class: 'cstar', style: 'left:' + (4 + (i * 97 / n + (i % 3) * 3)) % 96 + '%;animation-delay:' + ((i % 7) * 0.12).toFixed(2) + 's;animation-duration:' + (2.2 + (i % 5) * 0.25).toFixed(2) + 's;color:' + cols[i % cols.length] + ';--s:' + (0.7 + (i % 4) * 0.22).toFixed(2) }, icon('star'));
      wrap.append(st);
    }
    const nu = /^#\/(lesson|check|result|island3)/.test(location.hash);   /* ng lesson: new Zip (A) and Frill (C) */
    wrap.append(h('div', { class: 'dancers' }, h('img', { class: 'dz', src: nu ? 'img/zipA.webp' : 'img/zip.webp', alt: '' }), h('img', { class: 'df', src: nu ? 'img/frillC.webp' : 'img/frill.webp', alt: '' })));
    return wrap;
  }

  /* ---------- persistent state (localStorage, with in-memory fallback) ---------- */
  const blank = () => ({
    v: 2, lessons: {}, check: { best: null, last: null, attempts: 0 }, sticker: false, badge: false,
    streak: { count: 0, last: null, restWeek: null }, heart: {}, reads: {}, settings: { calm: false, openAll: false, autoplay: true },
    /* The one clean progress record (ready for future per-student tracking; no accounts yet): activities[id] = { id, stars, completed, firstCompletedAt, lastCompletedAt, attempts } */
    progress: { v: 1, studentId: null, unit: 'island3-ng', activities: {}, updatedAt: null }
  });
  let mem = null;
  let kidsBook = null;
  function readBook() {
    try {
      const raw = localStorage.getItem(KIDS_KEY);
      if (!raw) return null;
      const book = JSON.parse(raw);
      if (!book || !book.kids || !book.active || !book.kids[book.active]) return null;
      return book;
    } catch (e) { return null; }
  }
  function writeBook() {
    if (!kidsBook) return;
    try { localStorage.setItem(KIDS_KEY, JSON.stringify(kidsBook)); } catch (e) { /* storage blocked */ }
  }
  function load() {
    try {
      kidsBook = readBook();
      if (kidsBook) {
        const s = migrate(Object.assign(blank(), kidsBook.kids[kidsBook.active].state || {}));
        if (s._migratedAutoplay) { delete s._migratedAutoplay; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e2) { /* ignore */ } }
        return s;
      }
      const r = localStorage.getItem(KEY);
      const s = migrate(Object.assign(blank(), r ? JSON.parse(r) : {}));
      kidsBook = { v: 1, active: 'default', kids: { default: { id: 'default', name: 'My reader', pic: 'zip', state: s } } };
      writeBook();
      if (s._migratedAutoplay) { delete s._migratedAutoplay; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e2) { /* ignore */ } }
      return s;
    } catch (e) { /* ignore */ }
    return mem || blank();
  }
  function migrate(s) {          /* older saves (before the progress record) get one built from their lessons / check result */
    if (!s.progress || !s.progress.activities) s.progress = blank().progress;
    const now = new Date().toISOString();
    for (const id in s.lessons) if (s.lessons[id] && s.lessons[id].done && !s.progress.activities[id]) s.progress.activities[id] = { id, stars: s.lessons[id].stars || 1, completed: true, firstCompletedAt: now, lastCompletedAt: now, attempts: s.lessons[id].tries || 1 };
    if (s.check && s.check.last != null && !s.progress.activities.check) s.progress.activities.check = { id: 'check', stars: s.check.best >= 9 ? 3 : s.check.best >= 7 ? 2 : 1, completed: true, firstCompletedAt: now, lastCompletedAt: now, attempts: s.check.attempts || 1 };
    if (!s.settings) s.settings = { calm: false, openAll: false, autoplay: true };
    /* v1 saves have no autoplay flag, or it was left off. Turn it on once so lessons speak on their own, the same as Unit 4. */
    if ((s.v || 1) < 2) { s.settings.autoplay = true; s.v = 2; s._migratedAutoplay = true; }
    else if (s.settings.autoplay == null) { s.settings.autoplay = true; s._migratedAutoplay = true; }
    return s;
  }
  let S = load();
  function save() {
    mem = S;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked: keep in memory */ }
    if (kidsBook && kidsBook.kids[kidsBook.active]) {
      kidsBook.kids[kidsBook.active].state = S;
      writeBook();
    }
  }
  function kidList() {
    if (!kidsBook) return [];
    return Object.keys(kidsBook.kids).map((id) => {
      const kid = kidsBook.kids[id];
      return { id: id, name: kid.name, pic: kid.pic || 'zip', active: id === kidsBook.active };
    });
  }
  function kidPic(pic) { return KID_PICS[pic] || KID_PICS.zip; }
  function useKid(id) {
    if (!kidsBook || !kidsBook.kids[id] || id === kidsBook.active) return false;
    kidsBook.kids[kidsBook.active].state = S;
    kidsBook.active = id;
    S = migrate(Object.assign(blank(), kidsBook.kids[id].state || {}));
    save();
    applySettings();
    return true;
  }
  function addKid(name, pic) {
    const clean = String(name || '').replace(/[^A-Za-z' -]/g, '').trim().slice(0, 16);
    if (!clean || !kidsBook) return null;
    const id = 'k' + Date.now().toString(36);
    kidsBook.kids[kidsBook.active].state = S;
    kidsBook.kids[id] = { id: id, name: clean, pic: KID_PICS[pic] ? pic : 'zip', state: blank() };
    kidsBook.active = id;
    S = kidsBook.kids[id].state;
    save();
    applySettings();
    return id;
  }
  function kidActivityCount(id) {
    const kid = kidsBook && kidsBook.kids[id];
    if (!kid) return 0;
    const st = id === kidsBook.active ? S : (kid.state || {});
    const acts = (st.progress && st.progress.activities) || {};
    return Object.keys(acts).filter((key) => acts[key] && acts[key].completed).length;
  }
  function progressCsv() {
    const cell = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const rows = [['child', 'picture', 'activity', 'stars', 'completed', 'first_completed', 'last_completed', 'attempts']];
    kidList().forEach((kid) => {
      const st = kid.id === kidsBook.active ? S : (kidsBook.kids[kid.id].state || {});
      const acts = (st.progress && st.progress.activities) || {};
      const keys = Object.keys(acts);
      if (!keys.length) rows.push([kid.name, kid.pic, '', '', '', '', '', '']);
      keys.forEach((aid) => {
        const a = acts[aid] || {};
        rows.push([kid.name, kid.pic, aid, a.stars || 0, a.completed ? 'yes' : 'no', a.firstCompletedAt || '', a.lastCompletedAt || '', a.attempts || 0]);
      });
    });
    return rows.map((row) => row.map(cell).join(',')).join('\n');
  }
  /* One call records a completed activity (a skipped or unfinished one is never recorded). */
  function recordActivity(id, stars) {
    const now = new Date().toISOString(); const P = S.progress; const prev = P.activities[id];
    P.activities[id] = { id, stars: Math.max(prev ? prev.stars : 0, stars || 1), completed: true, firstCompletedAt: prev ? prev.firstCompletedAt : now, lastCompletedAt: now, attempts: (prev ? prev.attempts : 0) + 1 };
    P.updatedAt = now; save();
  }
  const isDone = (id) => !!(S.progress.activities[id] && S.progress.activities[id].completed);
  const activityStars = (id) => (S.progress.activities[id] ? S.progress.activities[id].stars : 0);
  const progressRecord = () => JSON.parse(JSON.stringify(S.progress));
  function resetAll() { S = blank(); save(); applySettings(); }
  function dayNum(d) { return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000); }
  function isoWeekKey(d) {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dn = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dn);
    const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return t.getUTCFullYear() + '-' + Math.ceil(((t - y0) / 86400000 + 1) / 7);
  }
  /* Zip's Streak: one free rest day each week never breaks it. */
  function touchStreak() {
    const now = new Date(); const today = dayNum(now); const st = S.streak;
    if (st.last == null) { st.count = 1; }
    else {
      const diff = today - st.last;
      if (diff === 0) { /* already counted today */ }
      else if (diff === 1) st.count += 1;
      else if (diff === 2 && st.restWeek !== isoWeekKey(now)) { st.count += 1; st.restWeek = isoWeekKey(now); }
      else st.count = 1;
    }
    st.last = today; save();
  }
  function streakInfo() {
    const st = S.streak; if (st.last == null) return { count: 0, active: false };
    const diff = dayNum(new Date()) - st.last;
    return { count: st.count, active: diff <= 2 };
  }
  function totalStars() { let n = 0; for (const k in S.progress.activities) n += S.progress.activities[k].stars || 0; return n; }
  function applySettings() { document.body.classList.toggle('calm', !!S.settings.calm); }

  /* ---------- audio: recorded voice only ----------
     ONE shared <audio> element is reused for everything (iOS/Android only need the first tap to unlock it; a brand-new Audio()
     per sound is blocked by Safari when it starts outside a tap, which silenced Story Time, the Check and long chains).
     play() rejections are never swallowed: they show a small "Sound off? Tap to enable" button that unlocks and replays. */
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  /* Slow instruction clips (story pace, ~1.55 s pause) and the speed that brings them to the normal direction pace. */
  /* Dec 21 voice swap: the new voice clips are already at the normal direction pace, so no speed-up. */
  const SLOW_INSTR = {};
  /* Trail pace (Dec 16): many direction and teaching clips have a long silent gap (about 0.7 to 1.5 s)
     between sentences, which made lesson trails drag. On lesson trail stops, skip the middle of each listed
     gap and leave a natural pause of about GAP_KEEP seconds. The voice itself is not changed.
     Story pages, songs, word clips and isolated sounds keep their recorded pacing. Story clips stay off
     this skip: the shared player is often not seekable on the first story page, and a failed seek rewound
     that page to the start so it never finished. */
  const GAP_KEEP = 0.14;
  function trailGaps(src) {
    try {
      if (!window.IR_NARR_GAPS || !/^#\/u\d+\/u\d+(?:\/(?:trail(?:\/.*)?)?)?$/.test(location.hash || '')) return null;
      const key = String(src || '').replace(/^.*?audio\//, '').replace(/[?#].*$/, '').replace(/\.mp3$/, '');
      if (/(?:^|\/)(?:nk_|u\d+_?)?s_\d/.test(key) || /_s_\d/.test(key)) return null;
      return IR_NARR_GAPS[key] || null;
    } catch (e) { return null; }
  }
  function canSeekTo(a, dest) {
    try {
      if (!a || !a.seekable || !a.seekable.length) return false;
      for (let i = 0; i < a.seekable.length; i++) {
        if (dest >= a.seekable.start(i) - 0.01 && dest <= a.seekable.end(i) + 0.01) return true;
      }
    } catch (e) { return false; }
    return false;
  }
  const Snd = {
    el: null, id: 0, unlocked: false, last: null, blocked: false, log: [], pending: null, manual: false,
    init() {
      if (this.el) return this.el;
      const a = document.createElement('audio'); a.preload = 'auto'; a.setAttribute('playsinline', ''); a.style.display = 'none';
      document.body.append(a); this.el = a;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ }
      const unlock = () => {
        const again = this.pending; this.pending = null;
        if (again) { this.unlocked = true; again(); return; }
        if (this.unlocked) return; this.unlocked = true;
        if (!this.playing) { try { a.src = SILENT; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* */ } }
      };
      ['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, unlock, true));
      return a;
    },
    stop(internal) {
      this.id++; this.playing = false;
      if (!internal) this.cancelGen = (this.cancelGen || 0) + 1;
      /* A stopped clip must settle its play() promise. Leaving it hanging froze auto-advance until a long cap. */
      if (this._finPlay) { const fin = this._finPlay; this._finPlay = null; try { fin(false); } catch (e) { /* */ } }
      try { if (window.IR && IR.Hl) IR.Hl.stop(); } catch (e) { /* */ }
      if (this.el) { try { this.el.pause(); } catch (e) { /* */ } }
      $$('.playing').forEach((e) => e.classList.remove('playing')); $$('.vtile.lit').forEach((e) => e.classList.remove('lit'));
    },
    showFallback() {
      this.blocked = true; if ($('#soundfix')) return;
      /* Teacher materials and lesson screens keep one quiet control row, with no sound-off toast. */
      if (/^#\/teachers/.test(location.hash) || /^#\/u([1-9]|1[0-9]|2[0-2])(\/|$)/.test(location.hash) || /^#\/library/.test(location.hash) || /^#\/foundation/.test(location.hash) || document.querySelector('.tmscreen, .u123step, .u789step, .u6step, .u5step, .u1012step, .nkstep, .llstep, .slidecalm, .u11trail')) return;
      const b = h('button', { id: 'soundfix', class: 'soundfix', type: 'button', 'aria-label': 'Sound is off. Tap to turn sound on.' }, icon('speaker'), 'Sound off? Tap to enable');
      b.addEventListener('click', () => { const l = this.last; b.remove(); this.blocked = false; this.unlocked = true; if (l) l(); });
      document.body.append(b);
    },
    hideFallback() { this.blocked = false; const b = $('#soundfix'); if (b) b.remove(); },
    /* Resolves true when it finished, false on error, mute, or when another sound stops it. */
    play(src, opts) {
      opts = opts || {};
      const auto = load().settings.autoplay !== false;
      if (!opts.manual && !this.manual && !auto) return Promise.resolve(false);
      if (src && !opts.keep && !opts.manual && this._playSrc === src && (Date.now() - (this._playAt || 0)) < 90) {
        return this._playWait || Promise.resolve(true);
      }
      const a = this.init();
      if (!opts.keep) this.stop(true);
      this._playSrc = src;
      this._playAt = Date.now();
      const id = this.id; this.log.push(src); this.last = () => this.play(src, opts);
      const wait = new Promise((resolve) => {
        let done = false, raf = 0, timer = 0, gapTimer = 0, lastT = -1, stuck = 0;
        const gaps = trailGaps(src);
        const cleanup = () => { done = true; cancelAnimationFrame(raf); clearInterval(timer); clearInterval(gapTimer); ['ended', 'error', 'playing'].forEach((e, i) => a.removeEventListener(e, hs[i])); };
        const fin = (ok) => { if (done) return; cleanup(); this.playing = false; if (this._finPlay === fin) this._finPlay = null; resolve(ok); };
        this._finPlay = fin;
        const hs = [() => { if (this.id === id) fin(true); }, () => { if (this.id === id) fin(false); }, () => { this.hideFallback(); }];
        a.addEventListener('ended', hs[0]); a.addEventListener('error', hs[1]); a.addEventListener('playing', hs[2]);
        this.playing = true;
        try { a.src = src; a.currentTime = 0; } catch (e) { /* */ }
        /* Dec 13 stopgap: a few trail instructions were recorded at the slow story pace with a long pause.
           Play just those a bit faster (pitch kept) so they match the other directions. Remove after the voice swap. */
        try {
          const rel = String(src || '').replace(/^.*?audio\//, 'audio/');
          const fast = SLOW_INSTR[rel];
          const KEEP_PACE = /^(audio\/gt_ring_the_(bell|gong)_kokoro\.mp3|audio\/p_(i1|i3|i5|i5b|i7|p_check|p_silly)\.mp3)$/;
          const autoBrisk = !fast && !KEEP_PACE.test(rel) && /^audio\/(gt_|p_|t1\/)/.test(rel) ? 1.07 : 1;
          a.preservesPitch = true; a.webkitPreservesPitch = true;
          a.playbackRate = fast || autoBrisk;
        } catch (e) { /* */ }
        /* Read-along: light up each word as it is spoken (js/wordhl.js). Does nothing without timings. */
        try { if (window.IR && IR.Hl && !opts.noHl) IR.Hl.start(src, a, () => this.id === id && !done); } catch (e) { /* */ }
        if (opts.onTime) { const tick = () => { if (done || this.id !== id) return; opts.onTime(a.currentTime); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }
        /* watchdog: 'ended' is not reliable on every device; also detect a stalled or never-started element */
        timer = setInterval(() => {
          if (this.id !== id) { cleanup(); return; }
          const d = a.duration;
          /* Do not stop early. A 30ms cutoff was clipping the last consonant. Files keep a quiet tail, and playback runs until the end. */
          if (a.ended || (isFinite(d) && d > 0 && a.currentTime >= d - 0.01)) return fin(true);
          if (a.currentTime === lastT && !a.paused) stuck += 100; else if (a.currentTime !== lastT) stuck = 0;
          if (a.paused && a.currentTime === 0) stuck += 100;
          lastT = a.currentTime; if (stuck > 6000) { this.showFallback(); fin(false); }
        }, 100);
        if (gaps) {
          gapTimer = setInterval(() => {
            if (done || this.id !== id) { clearInterval(gapTimer); return; }
            const t = a.currentTime;
            for (let i = 0; i < gaps.length; i++) {
              const g0 = gaps[i][0], g1 = gaps[i][1];
              if (t >= g0 && t < g1 - GAP_KEEP - 0.03) {
                const dest = g1 - GAP_KEEP;
                /* A seek on a clip that is not ready rewinds to 0 and the page sounds stuck. Leave the gap if the seek cannot land. */
                if (!canSeekTo(a, dest)) break;
                const before = a.currentTime;
                try { a.currentTime = dest; } catch (e) { /* */ }
                if (a.currentTime < before + 0.05) break;
                break;
              }
            }
          }, 30);
        }
        let p; try { p = a.play(); } catch (e) { p = Promise.reject(e); }
        if (p && p.catch) p.catch((e) => {
          if (this.id !== id) return;
          if (e && e.name === 'AbortError') { fin(false); return; }
          /* The tap that opened the screen already happened. Replay on the next (or this) gesture, the same way Unit 4 unlocks audio. */
          this.pending = () => this.play(src, opts);
          if (!this.unlocked) this.showFallback();
          fin(false);
        });
      });
      this._playWait = wait;
      return wait;
    },
    async seq(list, gap) {
      this.stop(); const id = this.id;
      for (const s of list) {
        if (this.id !== id) return false;
        const ok = await this.play(s, { keep: true });
        if (this.id !== id) return false;
        if (ok === false) return false;
        await sleep(gap == null ? 60 : gap);
      }
      return true;
    }
  };
  const A = {
    word: (w) => 'audio/w_' + w + '.mp3',
    prompt: (id) => 'audio/p_' + id + '.mp3',
    chunk: (c) => 'audio/' + c + '.mp3',
    sfx: { ding: 'audio/sfx_ding.mp3', tryagain: 'audio/sfx_try.mp3', done: 'audio/sfx_done.mp3', gong: 'audio/sfx_gong.mp3', tap: 'audio/sfx_tap.mp3' },
    ng: 'audio/ng.mp3',   /* legacy synthetic clip: NOT played anywhere any more (rule: no computer-made isolated sounds) */
    phoneme: (g) => 'audio/phonemes/' + g + '.mp3'   /* future human recordings drop in here */
  };
  /* Phoneme hook: plays audio/phonemes/<g>.mp3 ONLY if a real recording exists. Otherwise silent (resolves false). */
  /* Add a grapheme here (e.g. 'ng') once its human recording is saved as audio/phonemes/<g>.mp3. Empty = nothing plays. */
  const PHONEMES_RECORDED = [];
  function hasPhoneme(g) { return Promise.resolve(PHONEMES_RECORDED.indexOf(g) >= 0); }
  function playPhoneme(g) { return hasPhoneme(g).then((ok) => (ok ? Snd.play(A.phoneme(g)) : false)); }
  function sayWord(w) { return Snd.play(A.word(w)); }
  const ding = (w) => Snd.seq(w ? [A.sfx.ding, A.word(w)] : [A.sfx.ding], 45);
  const tryAgain = (w) => Snd.seq(w ? [A.sfx.tryagain, w] : [A.sfx.tryagain], 90);

  /* One calm miss path for every game. 1 try again, 2 a hint, 3 Zip models and the child taps the answer. */
  const coachCounts = new Map();
  function coachReduce() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function coachCorrect(el) {
    if (!el) return null;
    return typeof el === 'function' ? el() : el;
  }
  function coachMiss(opts) {
    opts = opts || {};
    const key = opts.key || 'round';
    const wrong = opts.wrongEl;
    const n = (coachCounts.get(key) || 0) + 1;
    coachCounts.set(key, n);
    const correct = coachCorrect(opts.correctEl);
    const status = opts.statusEl;
    if (wrong && wrong.classList) wrong.classList.add('tried', 'coach-grey', 'coach-off');
    const reduce = coachReduce();
    function glow(hold) {
      if (!correct || !correct.classList) return;
      correct.classList.add(hold ? 'coach-model' : 'coach-glow');
      if (!hold && !reduce) setTimeout(() => { if (correct.classList) correct.classList.remove('coach-glow'); }, 900);
      if (!hold && reduce) correct.classList.remove('coach-glow');
    }
    if (n === 1) {
      if (status) status.textContent = 'Try again.';
      return Snd.play(A.sfx.tryagain).then(() => 'retry');
    }
    if (n === 2) {
      if (status) status.textContent = 'Try again.';
      glow(false);
      return Snd.play(A.sfx.tryagain).then(() => (opts.replay ? opts.replay() : null)).then(() => 'hint');
    }
    if (correct && correct.classList) correct.classList.add('coach-model');
    if (status) status.textContent = 'My turn.';
    const play = opts.model || opts.replay;
    return Snd.play(A.sfx.tryagain).then(() => (play ? play() : null)).then(() => {
      if (status) status.textContent = 'Your turn.';
      return 'model';
    });
  }
  function coachReset(key) { if (key) coachCounts.delete(key); }
  async function coachTiles(opts) {
    opts = opts || {};
    if (opts.clear) opts.clear();
    const step = await coachMiss({
      key: opts.key,
      wrongEl: opts.wrongEl,
      correctEl: opts.correctEl,
      statusEl: opts.statusEl,
      replay: opts.replay,
      model: opts.model || opts.replay
    });
    if (step === 'model' && opts.list) againLater(opts.list, opts.index);
    return step;
  }
  function againLater(list, index) {
    if (!list || index < 0 || index >= list.length) return;
    const item = list[index];
    const copy = item && typeof item === 'object' ? Object.assign({ _later: 1 }, item) : item;
    if (index >= list.length - 1) { list.push(copy); return; }
    const gap = 2 + (index % 2);
    list.splice(Math.min(list.length, index + 1 + gap), 0, copy);
  }

  /* screen token so async flows stop when the child leaves */
  let screenId = 0;
  function newScreen() { screenId++; Snd.stop(); const id = screenId; return { ok: () => id === screenId }; }

  function speakerBtn(onClick, label) {
    const b = h('button', { class: 'speaker', type: 'button', 'aria-label': label || 'Hear it' }, icon('speaker'));
    b.addEventListener('click', () => {
      b.classList.add('playing');
      Snd.manual = true;
      let r; try { r = onClick(); } finally { Snd.manual = false; }
      Promise.resolve(r).finally(() => b.classList.remove('playing'));
    });
    return b;
  }

  window.IR = { celebration, ding, tryAgain, coachMiss, coachTiles, coachReset, againLater, D, S: () => S, save, resetAll, load, h, $, $$, sleep, shuffle, shuffleAnswer, playMeetTeach, wordBoxes, lightWordBox, fitWordRow, fitStage, pick, colorWord, icon, ICON, CHUNK_COLORS, kidLesson,
    kidList, kidPic, useKid, addKid, kidActivityCount, progressCsv, KID_PICS,
    touchStreak, streakInfo, recordActivity, isDone, activityStars, progressRecord, totalStars, applySettings, Snd, A, sayWord, newScreen, speakerBtn, hasPhoneme, playPhoneme,
    DEMO_UNLOCK_ALL: false,
    /* Dec 6 2026: 'teacher' (this build) opens every stop, lesson and bell. A later student-mode button sets MODE = 'student',
       and only then do stops lock in order. Nothing is locked while IR.studentLocks() is false. */
    MODE: 'teacher',
    /* When true, Foundations stays open but plays no audio (letter sounds, words, songs, instructions, slides). Flip to false to turn sound back on. */
    FOUNDATIONS_COMING_SOON: false,
    /* Repeat/Next sit in .teacher-controls. Set false (and drop the html class) for a student build. */
    teacherControls: true };
  window.IR.foundationsSoundOff = function () {
    if (!window.IR.FOUNDATIONS_COMING_SOON) return false;
    const hash = (typeof location !== 'undefined' && location.hash || '').split('?')[0];
    /* IR-35: the Foundations trail lives at #/u0 and is silent until the flag is off too. */
    return hash === '#/foundation' || hash.indexOf('#/foundation/') === 0 || hash === '#/u0' || hash.indexOf('#/u0/') === 0;
  };
  if (window.IR.teacherControls) document.documentElement.classList.add('teacher-controls');
  /* Locks only apply in student mode (not built yet). Teacher mode and the demo unlock everything. */
  window.IR.studentLocks = function () { return window.IR.MODE === 'student' && !window.IR.DEMO_UNLOCK_ALL; };
  /* Dec 7 2026: Back in Teacher mode and the demo. Every lesson step, game item, story page and trail stop can step back
     and replay the previous one. Student mode (future, locked) stays forward-only: IR.canStepBack() is false there and
     html.ir-can-back is off, so every .stepback / .ir-back / .storyback pill is hidden. Going back always stops the audio first. */
  window.IR.canStepBack = function () { return !window.IR.studentLocks(); };
  window.IR.syncStepBack = function () { document.documentElement.classList.toggle('ir-can-back', window.IR.canStepBack()); };
  window.IR.syncStepBack();
  /* One Back pill, the same look as the Back pill on story pages. fn() steps back; the sound is stopped first. */
  window.IR.stepBackBtn = function (fn, label) {
    return h('button', { class: 'btn big back stepback', type: 'button', 'aria-label': label || 'Back',
      onclick: function () { Snd.stop(); if (typeof fn === 'function') fn(); } }, icon('back'), 'Back');
  };
  /* Left arrow = Back, in Teacher mode only. Slide players and anything else that already uses the arrows wins:
     they call preventDefault on this same keydown, so this checks after they have run. */
  window.IR.visibleStepBack = function () {
    const list = document.querySelectorAll('.stepback, .storyback, .u11t-nav .ir-back, .teachbar .teachback');
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.disabled || b.hidden || !b.getClientRects().length) continue;
      if (getComputedStyle(b).visibility === 'hidden') continue;
      return b;
    }
    return null;
  };
  if (document.addEventListener) document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    if (!window.IR.canStepBack()) return;
    const t = e.target;
    if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    setTimeout(function () {
      if (e.defaultPrevented) return;
      const b = window.IR.visibleStepBack();
      if (b) { e.preventDefault(); b.click(); }
    }, 0);
  });
  /* A locked button is never silent: a short, gentle message on screen and spoken. */
  window.IR.STILL_LOCKED = 'This one is still locked.';
  window.IR.stillLocked = function (btn) {
    Snd.stop();
    $$('.toast').forEach((t) => t.remove());
    const t = h('div', { class: 'toast toast-locked', role: 'status' }, window.IR.STILL_LOCKED);
    document.body.append(t); setTimeout(() => t.remove(), 2600);
    if (btn) { btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge'); }
    const clip = (window.IR_GT_LINES && window.IR_GT_LINES['this one is still locked']) || 'audio/gt_this_one_is_still_locked.mp3';
    return Snd.play(clip, { manual: true });
  };
  /* Dec 6 2026: the pill that used to say "Back to Trail" now names the unit
     (or Foundations, or a review pack). The destination is unchanged. */
  window.IR.backToLabel = function (place) {
    if (place && typeof place === 'object') {
      const pack = place.packName || place.reviewName;
      if (pack) return 'Back to ' + pack;
      if (place.kicker && Number(place.unit) === 0) return 'Back to ' + place.kicker;
      if (place.unit != null) place = place.unit;
    }
    const s = String(place == null ? '' : place);
    if (/foundation/i.test(s) || s === '0' || /^#\/u0(\/|$)/.test(s)) return 'Back to Foundations';
    const m = /^#\/u(\d+)/.exec(s) || /^(?:unit\s*)?(\d+)$/i.exec(s);
    if (m) return Number(m[1]) === 0 ? 'Back to Foundations' : 'Back to Unit ' + Number(m[1]);
    if (/^#\/(island3|nk|review3)(\/|$)/.test(s) || s === '4') return 'Back to Unit 4';
    if (/^#\/review5/.test(s)) return 'Back to Unit 5';
    if (/review reef/i.test(s) || /^#\/(reef\d*|review-reef)/.test(s)) return 'Back to Review Reef';
    if (s && s.charAt(0) !== '#') return 'Back to ' + s;
    return 'Back to Unit';
  };
  /* Hash of an open gem-trail stop, or null when a game is opened off the trail
     (Word Games, Practice, the Songs index, the trail map). Song stops pass songIndex. */
  window.IR.trailStopInfo = function (hash, songIndex) {
    const src = hash || (typeof location !== 'undefined' ? location.hash : '') || '';
    const m = /#\/u\d+\/u\d+\/trail\/(end|song|\d+)(?:\/|$|\?)/.exec(src);
    if (!m) return null;
    const total = 10;
    const tok = m[1];
    if (tok === 'end') return { n: total, total: total, i: total - 1, kind: 'bell' };
    if (tok === 'song') {
      const i = (songIndex == null || songIndex < 0) ? 0 : songIndex;
      return { n: Math.min(i + 1, total), total: total, i: i, kind: 'song' };
    }
    const i = parseInt(tok, 10);
    if (!isFinite(i) || i < 0) return null;
    const n = Math.min(i + 1, total);
    return { n: n, total: total, i: Math.min(i, total - 1), kind: n === total ? 'bell' : 'stop' };
  };
  /* "Unit 6: Endings, Stop 4 of 10" or "Foundations: Team o d c u, Stop 3 of 10". */
  window.IR.trailStopLabel = function (place, info) {
    if (!info) return '';
    const tail = 'Stop ' + info.n + ' of ' + info.total;
    if (!place) return tail;
    if (Number(place.unit) === 0) {
      let team = String(place.lessonName || place.name || '').trim();
      team = team.replace(/^Team\s+\d+\s*:\s*/i, 'Team ');
      if (!/^Team\b/i.test(team)) team = team ? 'Team ' + team : 'Team';
      return 'Foundations: ' + team + ', ' + tail;
    }
    /* IR-140 v4: the pill names the unit, the lesson, and that lesson's own sound focus:
       "Unit 14 \u00b7 Lesson 2 \u00b7 ea (bread) \u00b7 Stop 3 of 10". */
    const lessonFocus = String(place.lessonName || '').trim();
    let focus = (lessonFocus || String(place.unitName || place.name || '').trim())
      .replace(/^Unit\s+\d+\s*[:\u00b7]\s*/i, '')
      .replace(/^Lesson\s+\d+\s*[:\u00b7]\s*/i, '')
      .replace(/^\d+\.\d+\s*[:\u00b7]?\s*/, '')
      .trim();
    const parts = ['Unit ' + place.unit];
    if (place.lesson != null && place.lesson !== '') parts.push('Lesson ' + place.lesson);
    if (focus) parts.push(focus);
    parts.push(tail);
    return parts.join(' \u00b7 ');
  };
})();
