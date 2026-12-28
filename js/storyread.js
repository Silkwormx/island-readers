/* One path for every story: Next story in unit order, and Auto.
   Pages still read themselves once and wait for Next.
   Auto is off until it is turned on, and this device remembers the choice.
   Auto is the only way a page turns on its own.
   A jump into the next story plays a short star made here (no sound file). */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const KEY = 'ir-story-auto';
  const lanes = Object.create(null);

  function paint(b) {
    const on = IR.storyAutoOn();
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = on ? 'Auto on' : 'Auto off';
    b.setAttribute('aria-label', on
      ? 'Auto is on. Pages turn on their own. Tap to wait for Next.'
      : 'Auto is off. Pages wait for Next. Tap to read on and turn pages.');
  }

  IR.storyLane = function (name, listFn) { lanes[name] = listFn; };

  IR.storyAutoOn = function () {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  };

  IR.storyAutoSet = function (on) {
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* storage blocked */ }
    document.querySelectorAll('.ir-story-auto').forEach(paint);
  };

  IR.storyAutoButton = function () {
    const b = IR.h('button', { class: 'ir-story-auto', type: 'button' });
    b.addEventListener('click', function () { IR.storyAutoSet(!IR.storyAutoOn()); });
    paint(b);
    return b;
  };

  IR.storyMount = function (nav) {
    if (!nav) nav = document.querySelector('.u11t-nav, .lesson-nav.storynav, .lesson-nav');
    if (!nav || nav.querySelector(':scope > .ir-story-auto')) return nav && nav.querySelector(':scope > .ir-story-auto');
    const b = IR.storyAutoButton();
    const next = nav.querySelector('.ir-forward, .btn.next');
    if (next) nav.insertBefore(b, next);
    else nav.append(b);
    return b;
  };

  IR.storyUnmount = function (nav) {
    const root = nav || document;
    root.querySelectorAll('.ir-story-auto').forEach(function (b) { b.remove(); });
  };

  function listOf(lane) {
    const fn = lanes[lane];
    if (!fn) return [];
    try { return fn() || []; } catch (e) { return []; }
  }

  IR.storyNext = function (lane, id) {
    const list = listOf(lane);
    const i = list.findIndex(function (x) { return x && x.id === id; });
    if (i < 0) return null;
    const cur = list[i];
    for (let k = i + 1; k < list.length; k++) {
      const n = list[k];
      if (!n || !n.href) continue;
      if (cur.unit != null && n.unit != null && n.unit !== cur.unit) return null;
      return n;
    }
    return null;
  };

  /* Dec 20 2026: a story opened from the home page Story Books (the library routes) gets its own end card.
     Order is the Story Books order: Foundations, the Lesson 1.1 books, then Units 1 to 22.
     Lesson trail stories pass onDone and never use this. */
  IR.storyLibraryMode = function () {
    const hsh = String(location.hash || '');
    if (/^#\/library\/(?!u\d+\/?$)[^/]+\/?$/.test(hsh)) return true;
    return /^#\/u\d+\/[^/]+\/story\/?$/.test(hsh);
  };

  IR.storyLibraryList = function () {
    const gt = (IR.gemTrail && IR.gemTrail.books) ? (IR.gemTrail.books() || []) : [];
    const u11 = ((IR.u11Trail && IR.u11Trail.books) || []).map(function (b) {
      return { id: b.id, unit: 1, title: b.title, href: '#/library/' + b.id };
    });
    const pick = function (b) { return { id: b.id, unit: b.unit, title: b.title, href: b.href }; };
    return gt.filter(function (b) { return b.unit === 0; }).map(pick)
      .concat(u11)
      .concat(gt.filter(function (b) { return b.unit !== 0; }).map(pick));
  };

  IR.storyLibraryNext = function (id) {
    const list = IR.storyLibraryList();
    const i = list.findIndex(function (x) { return x.id === id; });
    if (i < 0) return null;
    for (let k = i + 1; k < list.length; k++) if (list[k] && list[k].href) return list[k];
    return null;
  };

  IR.hubHome = function (hub) {
    try { sessionStorage.setItem('ir-home-hub', hub || 'books'); } catch (e) { /* storage blocked */ }
    return '#/home';
  };

  IR.setHubOrigin = function (hub) {
    try {
      if (hub) sessionStorage.setItem('ir-hub-from', hub);
      else sessionStorage.removeItem('ir-hub-from');
    } catch (e) { /* storage blocked */ }
  };

  IR.hubOrigin = function () {
    try { return sessionStorage.getItem('ir-hub-from') || ''; } catch (e) { return ''; }
  };

  IR.storyLibraryBack = function () {
    return IR.hubHome('books');
  };

  /* Unit and lesson pill for a story opened from Story Books. Same look as the trail header, without stop dots or Stop X of Y. */
  IR.storyLessonMark = function (place) {
    place = place || {};
    const h = IR.h;
    const parts = [];
    if (Number(place.unit) === 0) parts.push('Foundations');
    else if (place.unit != null && place.unit !== '') parts.push('Unit ' + place.unit);
    if (place.lesson != null && place.lesson !== '') parts.push('Lesson ' + place.lesson);
    const focus = String(place.lessonName || place.focus || '').trim()
      .replace(/^Unit\s+\d+\s*[:\u00b7]\s*/i, '')
      .replace(/^Lesson\s+\d+\s*[:\u00b7]\s*/i, '');
    if (focus) parts.push(focus);
    const label = parts.join(' \u00b7 ') || 'Story';
    const shown = label.replace(/\b(Unit|Lesson|Team) (\d+)\b/g, '$1\u00a0$2');
    return h('div', { class: 'gt-stopmark is-lesson', 'aria-label': label },
      h('span', { class: 'gt-stoptext' }, shown));
  };

  IR.storyLessonPlace = function (L) {
    L = L || {};
    let lesson = '';
    if (L.n != null && IR.kidLesson) lesson = IR.kidLesson(L.n);
    else if (L.n != null) lesson = String(L.n);
    return { unit: L.unit, lesson: lesson, lessonName: L.name || L.lessonName || '' };
  };

  /* The top pill on a Story Books story says Back to Story Books and returns to the Story Books dropdown. */
  IR.storyLibraryTopBack = function (screen, unit) {
    if (!screen) return;
    const old = screen.querySelector('.u11t-unit');
    if (!old) return;
    const btn = old.cloneNode(true);
    btn.classList.add('ir-lib-back');
    btn.setAttribute('aria-label', 'Back to Story Books');
    if (btn.lastChild) btn.lastChild.textContent = 'Back to Story Books';
    old.replaceWith(btn);
    btn.addEventListener('click', function () {
      if (IR.Snd) IR.Snd.stop();
      location.hash = IR.storyLibraryBack(unit);
    });
    if (!screen.querySelector('.gt-stopmark') && IR.storyLessonMark) {
      const bar = screen.querySelector('.u11t-bar');
      if (bar) bar.append(IR.storyLessonMark(screen._irLessonPlace || { unit: unit }));
    }
  };

  /* End card for a Story Books story: two equal buttons side by side, Read Again (replay icon) and Next Story.
     The last story shows only Read Again, centered. Back to Story Books stays on the top-left pill only.
     The bottom-bar Next story pill is hidden on the end card, since the card has its own Next Story button. */
  const REPLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M20.5 3.6v5.2h-5.2"/></svg>';
  IR.storyLibraryEnd = function (view, o) {
    if (!view || !view.stage) return;
    const h = IR.h;
    const next = IR.storyLibraryNext(o.id);
    const acts = h('div', { class: 'ir-libend' + (next ? '' : ' is-last') });
    const row = h('div', { class: 'ir-libend-row' });
    const again = h('button', { class: 'btn ir-libagain', type: 'button', 'aria-label': 'Read Again' },
      h('span', { class: 'ir-libreplay', html: REPLAY_SVG }),
      h('span', { class: 'ir-libagain-lab' }, 'Read Again'));
    again.addEventListener('click', function () { if (IR.Snd) IR.Snd.stop(); if (o.again) o.again(); });
    row.append(again);
    if (next) {
      const nb = h('button', { class: 'btn primary ir-libnext', type: 'button', 'aria-label': 'Next Story: ' + next.title },
        h('span', { class: 'ir-libnext-lab' }, 'Next Story', h('span', { class: 'ir-libnext-arrow', 'aria-hidden': 'true' }, ' →')),
        h('span', { class: 'ir-libnext-title' }, next.title));
      nb.addEventListener('click', function () {
        if (IR.Snd) IR.Snd.stop();
        try { window.scrollTo(0, 0); } catch (e) { /* no scroll */ }
        if (location.hash !== next.href) location.hash = next.href;
        else if (o.again) o.again();
      });
      row.append(nb);
    }
    acts.append(row);
    const book = view.stage.querySelector('.u11t-book') || view.stage;
    book.classList.add('ir-libend-book');
    book.append(acts);
    /* Keep the new buttons above the bottom bar: shrink the picture until they fit. */
    const fitEnd = function () {
      const img = book.querySelector('.u11t-scene');
      if (!img || !book.clientHeight) return;
      img.style.maxHeight = '';
      let guard = 0;
      while (book.scrollHeight > book.clientHeight + 1 && img.offsetHeight > 56 && guard++ < 40) {
        img.style.maxHeight = Math.max(56, img.offsetHeight - 14) + 'px';
      }
    };
    fitEnd();
    const pic = book.querySelector('.u11t-scene');
    if (pic && !pic.complete) pic.addEventListener('load', fitEnd, { once: true });
    setTimeout(fitEnd, 60);
    setTimeout(fitEnd, 400);
    if (!view.stage._irLibEndResize) {
      view.stage._irLibEndResize = true;
      window.addEventListener('resize', function () { if (book.isConnected) fitEnd(); });
    }
    IR.storyLibraryTopBack(view.screen, o.unit);
    if (view.screen) {
      const fwd = view.screen.querySelector('.ir-forward');
      if (fwd) { fwd.classList.add('ir-libend-hidefwd'); fwd.style.display = 'none'; fwd.setAttribute('aria-hidden', 'true'); fwd.tabIndex = -1; }
    }
  };

  IR.storyLabel = function (o) {
    o = o || {};
    if (!o.lastPage || o.more || o.chain === false) return 'Next';
    return IR.storyNext(o.lane, o.id) ? 'Next story' : 'Next';
  };

  /* Manual Next never plays the star. Auto plays it only when the next tap would open another story. */
  IR.storyTurn = function (o, auto) {
    o = o || {};
    const nextStory = o.chain === false ? null : IR.storyNext(o.lane, o.id);
    if (!o.lastPage) { if (o.goPage) o.goPage(); return Promise.resolve(false); }
    /* Story Books stories: Auto never jumps into the next story. It stops on "The end." card,
       and the reader taps Next Story to go on. */
    const libStory = !!(IR.storyLibraryMode && IR.storyLibraryMode());
    /* Story Books stories with questions after the last page: Auto turns on to the first question and waits there. */
    if (auto && o.lastPage && o.more && libStory) { if (o.goPage) o.goPage(); return Promise.resolve(false); }
    if (auto && o.lastPage && !o.more && libStory) {
      if (o.mark) o.mark();
      if (o.finish) o.finish();
      return Promise.resolve(false);
    }
    if (auto && nextStory) { if (o.mark) o.mark(); return IR.storyLeave(nextStory, true); }
    if (auto && !o.more && o.finish) { o.finish(); return Promise.resolve(false); }
    if (auto) return Promise.resolve(false);
    if (o.more) { if (o.goPage) o.goPage(); return Promise.resolve(false); }
    if (nextStory) { if (o.mark) o.mark(); return IR.storyLeave(nextStory, false); }
    if (o.finish) o.finish();
    return Promise.resolve(false);
  };

  IR.storyLeave = function (next, withStar) {
    if (!next || !next.href) return Promise.resolve(false);
    if (IR.Snd) IR.Snd.stop();
    const go = function () {
      if ((location.hash || '') !== next.href) location.hash = next.href;
    };
    if (!withStar) { go(); return Promise.resolve(true); }
    return Promise.resolve(IR.storyStar()).then(go, go);
  };

  IR.storyAfterPage = function (played, alive, advance) {
    return Promise.resolve(played).then(function (ok) {
      if (!alive() || ok === false || !IR.storyAutoOn()) return ok;
      const wait = IR.sleep ? IR.sleep(350) : new Promise(function (r) { setTimeout(r, 350); });
      return wait.then(function () {
        if (!alive() || !IR.storyAutoOn()) return ok;
        advance();
        return ok;
      });
    });
  };

  function starMuted() {
    if (IR.foundationsSoundOff && IR.foundationsSoundOff()) return true;
    try {
      const s = IR.S && IR.S();
      if (s && s.settings && s.settings.sfxMute) return true;
    } catch (e) { /* keep the sound */ }
    return false;
  }

  /* A few high pings and a soft shimmer. Original, about three quarters of a second. */
  IR.storyStar = function () {
    if (starMuted()) return Promise.resolve(false);
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve(false);
    let ctx;
    try { ctx = IR._starAC || (IR._starAC = new AC()); } catch (e) { return Promise.resolve(false); }
    const resume = ctx.state === 'suspended' && ctx.resume ? ctx.resume() : Promise.resolve();
    return Promise.resolve(resume).then(function () {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.2, now + 0.02);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.82);
      master.connect(ctx.destination);
      [880, 1174.7, 1568, 1318.5, 1760].forEach(function (freq, i) {
        const t = now + i * 0.09;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i % 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t + 0.12);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.32, t + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        osc.connect(g);
        g.connect(master);
        osc.start(t);
        osc.stop(t + 0.22);
      });
      const dur = 0.7;
      const buf = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * dur)), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 3800;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.07, now);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(master);
      noise.start(now);
      noise.stop(now + dur);
      return new Promise(function (r) { setTimeout(function () { r(true); }, 780); });
    }).catch(function () { return false; });
  };

  document.addEventListener('pointerdown', function () {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = IR._starAC || (IR._starAC = new AC());
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    } catch (e) { /* no WebAudio */ }
  }, true);
})();
