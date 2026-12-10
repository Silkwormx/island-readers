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
      const wait = IR.sleep ? IR.sleep(700) : new Promise(function (r) { setTimeout(r, 700); });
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
