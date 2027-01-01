/* IR-132: Student Mode "Say It Out Loud!" read-aloud microphone check.
   Free and private to the device: uses the browser's built-in speech recognition
   (SpeechRecognition / webkitSpeechRecognition) and a Web Audio chime. No paid APIs.
   Appears in Student Mode on Stop 1 example words and on the finish-bell words.
   Setting: Settings > Microphone. Default ON when the browser can listen, OFF when it cannot. The mic never blocks the lesson. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const h = IR.h;

  /* ---------- setting ---------- */
  function studentMode() {
    if (IR.teacherMode && typeof IR.teacherMode.isOn === 'function') return !IR.teacherMode.isOn();
    return IR.MODE !== 'teacher';
  }
  const kidMode = studentMode;
  function enabled() {
    const s = (IR.S() && IR.S().settings) || {};
    if (typeof s.readAloudMic === 'boolean') return s.readAloudMic;
    return !!SR();
  }
  function setEnabled(on) {
    const S = IR.S();
    if (!S.settings) S.settings = {};
    S.settings.readAloudMic = !!on;
    IR.save();
  }

  /* ---------- matching ---------- */
  /* True homophones only. Letter names and near-misses such as bun for bone are not accepted. */
  const HOMOPHONES = [
    ['sea', 'see'], ['sun', 'son'], ['one', 'won'], ['to', 'too', 'two'], ['for', 'four'],
    ['be', 'bee'], ['red', 'read'], ['blue', 'blew'], ['by', 'buy', 'bye'], ['no', 'know'],
    ['hi', 'high'], ['ate', 'eight'], ['tail', 'tale'], ['mail', 'male'], ['sail', 'sale'],
    ['night', 'knight'], ['right', 'write'], ['new', 'knew'], ['hear', 'here'],
    ['pair', 'pear'], ['bear', 'bare'], ['wood', 'would'], ['made', 'maid'], ['meet', 'meat'],
    ['week', 'weak'], ['road', 'rode'], ['hole', 'whole'], ['hour', 'our'],
    ['flour', 'flower'], ['plain', 'plane'], ['wait', 'weight'], ['hair', 'hare'],
    ['deer', 'dear'], ['peace', 'piece'], ['break', 'brake'], ['wrap', 'rap'],
    ['knot', 'not'], ['which', 'witch'], ['some', 'sum'], ['way', 'weigh']
  ];
  const HOMO = {};
  HOMOPHONES.forEach((g, i) => g.forEach((w) => { (HOMO[w] = HOMO[w] || []).push(i); }));
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u2019']/g, "'").replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function sameWord(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    const ga = HOMO[a], gb = HOMO[b];
    if (ga && gb && ga.some((x) => gb.indexOf(x) >= 0)) return true;
    /* Plurals and small endings the recognizer sometimes adds or drops are not accepted; keep it exact plus homophones. */
    return false;
  }
  /* Success only when a recognized alternative is the target word, or a true homophone, after case and punctuation are removed. */
  function matches(transcript, target) {
    const t = norm(target);
    const said = norm(transcript);
    if (!t || !said) return false;
    if (sameWord(said, t)) return true;
    const words = said.split(' ').filter(Boolean);
    return words.length === 1 && sameWord(words[0], t);
  }
  function anyMatch(resultList, target) {
    if (!resultList || !resultList.length) return false;
    for (let i = 0; i < resultList.length; i++) {
      const res = resultList[i];
      if (!res) continue;
      const n = Math.min(res.length || 0, 5);
      for (let j = 0; j < n; j++) if (res[j] && matches(res[j].transcript, target)) return true;
    }
    return false;
  }
  function finalResults(ev) {
    const list = (ev && ev.results) || [];
    const out = [];
    for (let i = 0; i < list.length; i++) if (list[i] && list[i].isFinal) out.push(list[i]);
    return out;
  }

  /* ---------- chime: warm bright marimba / bell triad (C6, E6, G6, C7) ---------- */
  let AC = null;
  function chime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      AC = AC || new Ctx();
      if (AC.state === 'suspended' && AC.resume) AC.resume();
      const now = AC.currentTime + 0.01;
      const notes = [1046.5, 1318.5, 1568.0, 2093.0];
      notes.forEach((f, i) => {
        const t = now + i * 0.085;
        [[1, 0.22], [3.01, 0.05]].forEach(([mult, vol]) => {
          const o = AC.createOscillator(), g = AC.createGain();
          o.type = 'sine';
          o.frequency.value = f * mult;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t + (mult === 1 ? 0.75 : 0.3));
          o.connect(g); g.connect(AC.destination);
          o.start(t); o.stop(t + 0.8);
        });
      });
      window.__irReadAloudChimes = (window.__irReadAloudChimes || 0) + 1;
      return true;
    } catch (e) { return false; }
  }

  const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
  function modelWord(w) {
    try { IR.Snd.stop(); } catch (e) { /* */ }
    const key = String(w).toLowerCase().replace(/[^a-z]/g, '');
    return IR.sayWord ? IR.sayWord(key) : Promise.resolve(false);
  }

  const MIC_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="5" width="14" height="24" rx="7" fill="#fff"/><path d="M11 22a13 13 0 0 0 26 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M24 35v7M17 42h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>';

  /* ---------- one round: read each word out loud ---------- */
  function round(host, opts) {
    const words = (opts.words || []).filter(Boolean);
    let idx = 0, rec = null, state = 'idle', timer = 0, dead = false, tries = 0;
    const card = h('div', { class: 'ra-card', 'data-ra': 'ready' });
    host.append(card);

    function stopRec() {
      clearTimeout(timer);
      if (rec) { const r = rec; rec = null; try { r.onresult = r.onend = r.onerror = null; r.abort(); } catch (e) { /* */ } }
    }
    function alive() { return !dead && card.isConnected; }

    function draw(kind, msg) {
      state = kind;
      card.dataset.ra = kind;
      card.innerHTML = '';
      const w = words[idx];
      const head = h('p', { class: 'ra-title' }, 'Say It Out Loud!');
      const count = words.length > 1 ? h('p', { class: 'ra-count' }, 'Word ' + (idx + 1) + ' of ' + words.length) : null;
      const word = h('p', { class: 'ra-word' }, String(w));
      card.append(head); if (count) card.append(count); card.append(word);
      const supported = !!SR();
      if (kind === 'matched') {
        card.append(h('div', { class: 'ra-star', 'aria-hidden': 'true' }, '\u2605'), h('p', { class: 'ra-msg ra-good', role: 'status' }, 'Great reading!'));
        return;
      }
      if (kind === 'nomicsupport' || !supported) {
        card.dataset.ra = 'nomicsupport';
        card.append(h('p', { class: 'ra-msg', role: 'status' }, "Mic isn't available on this device, so read it out loud and tap I Read It!"));
        card.append(h('div', { class: 'ra-row' }, hearBtn(w), confirmBtn(true)));
        return;
      }
      const mic = h('button', { class: 'ra-mic' + (kind === 'listening' ? ' is-listening' : ''), type: 'button', 'aria-label': 'Tap Mic and Read' },
        h('span', { class: 'ra-micicon', html: MIC_SVG }),
        h('span', { class: 'ra-miclabel' }, kind === 'listening' ? 'Listening...' : 'Tap Mic & Read'));
      const waves = h('span', { class: 'ra-waves', 'aria-hidden': 'true' }, h('span'), h('span'), h('span'), h('span'), h('span'));
      mic.append(waves);
      mic.addEventListener('click', () => { if (state === 'listening') { stopRec(); draw('idle'); } else listen(); });
      card.append(mic);
      if (kind === 'listening') card.append(h('p', { class: 'ra-msg', role: 'status' }, 'I am listening. Read the word!'));
      else if (kind === 'retry') card.append(h('p', { class: 'ra-msg ra-try', role: 'status' }, msg || 'Try again'));
      else if (kind === 'denied') card.append(h('p', { class: 'ra-msg', role: 'status' }, 'The mic is turned off. Read the word out loud, then tap the bell to check.'));
      else card.append(h('p', { class: 'ra-msg' }, 'Read the word, then tap the mic.'));
      const row = h('div', { class: 'ra-row' });
      if (kind === 'retry' || kind === 'denied') row.append(hearBtn(w));
      card.append(row);
    }
    function hearBtn(w) {
      const b = h('button', { class: 'ra-btn ra-hear', type: 'button' }, 'Hear the word');
      b.addEventListener('click', () => { stopRec(); if (state === 'listening') draw('idle'); modelWord(w); });
      return b;
    }
    function confirmBtn(primary) {
      const b = h('button', { class: 'ra-btn ra-confirm' + (primary ? ' is-primary' : ' is-subtle'), type: 'button' }, 'I read it!');
      b.addEventListener('click', () => { stopRec(); success('self'); });
      return b;
    }

    function success() {
      if (!alive() || state === 'matched') return;
      stopRec();
      chime();
      draw('matched');
      setTimeout(() => {
        if (!alive()) return;
        idx++; tries = 0;
        if (idx >= words.length) { dead = true; card.remove(); if (opts.onDone) opts.onDone(); }
        else draw('idle');
      }, 1400);
    }
    function miss(msg) {
      if (!alive() || state === 'matched') return;
      stopRec();
      tries++;
      draw('retry', msg);
    }
    function listen() {
      const Ctor = SR();
      if (!Ctor) { draw('nomicsupport'); return; }
      stopRec();
      try { IR.Snd.stop(); } catch (e) { /* */ }
      let r;
      try { r = new Ctor(); } catch (e) { draw('nomicsupport'); return; }
      rec = r;
      r.lang = 'en-US';
      r.interimResults = true;
      r.maxAlternatives = 5;
      r.continuous = false;
      let got = false, heardAny = false;
      const target = words[idx];
      r.onresult = (ev) => {
        if (rec !== r || got) return;
        const list = ev.results || [];
        const finals = finalResults(ev);
        heardAny = heardAny || finals.length > 0;
        if (!finals.length) return;
        if (anyMatch(finals, target)) { got = true; success(); return; }
        got = true; miss('Try again');
      };
      r.onerror = (ev) => {
        if (rec !== r || got) return;
        got = true;
        const err = ev && ev.error;
        if (err === 'not-allowed' || err === 'service-not-allowed') { stopRec(); draw('denied'); return; }
        if (err === 'audio-capture') { stopRec(); draw('nomicsupport'); return; }
        miss();
      };
      r.onend = () => { if (rec !== r || got) return; got = true; miss('Try again'); };
      draw('listening');
      try { r.start(); } catch (e) { miss(); return; }
      timer = setTimeout(() => { if (rec === r && !got) { got = true; miss(); } }, 8000);
    }

    draw(SR() ? 'idle' : 'nomicsupport');
    const onHash = () => { dead = true; stopRec(); window.removeEventListener('hashchange', onHash); };
    window.addEventListener('hashchange', onHash);
    return { stop: onHash };
  }

  /* Full trail step: draws the round on its own screen using the trail shell. */
  function step(view, words, onDone) {
    view.stage.innerHTML = '';
    const wrap = h('div', { class: 'u11t-card ra-stage' });
    view.stage.append(wrap);
    round(wrap, { words: words, onDone: onDone });
  }

  /* Settings toggle row. */
  function settingsToggle() {
    const on = enabled();
    const b = h('button', { class: 'gulink ra-setting' + (on ? ' is-on' : ''), type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false' },
      h('span', null, 'Microphone'), h('span', { class: 'ra-switch', 'aria-hidden': 'true' }, on ? 'On' : 'Off'));
    b.addEventListener('click', () => {
      const next = !enabled();
      setEnabled(next);
      b.classList.toggle('is-on', next);
      b.setAttribute('aria-checked', next ? 'true' : 'false');
      b.querySelector('.ra-switch').textContent = next ? 'On' : 'Off';
    });
    return b;
  }

  /* Success praise only. Same star card as the old matched overlay. Never used as the before-reading prompt. */
  function praise(word, onDone) {
    const back = h('div', { class: 'ra-overlay ra-praise', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Great reading: ' + word });
    const card = h('div', { class: 'ra-card', 'data-ra': 'matched' },
      h('p', { class: 'ra-title' }, 'Say It Out Loud!'),
      h('p', { class: 'ra-word' }, String(word)),
      h('div', { class: 'ra-star', 'aria-hidden': 'true' }, '\u2605'),
      h('p', { class: 'ra-msg ra-good', role: 'status' }, 'Great reading!'));
    back.append(card);
    document.body.append(back);
    chime();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      back.remove();
      if (onDone) onDone();
    };
    window.addEventListener('hashchange', () => { finished = true; back.remove(); }, { once: true });
    setTimeout(finish, 1400);
    return back;
  }

  /* One short listen for a single word. The finish-bell card uses this inline before any praise. */
  function listenOnce(word, hooks) {
    hooks = hooks || {};
    const Ctor = SR();
    if (!Ctor) { if (hooks.onUnavailable) hooks.onUnavailable('unsupported'); return { stop() {} }; }
    let rec = null, got = false, timer = 0;
    const stop = () => {
      clearTimeout(timer);
      if (!rec) return;
      const r = rec; rec = null;
      try { r.onresult = r.onend = r.onerror = null; r.abort(); } catch (e) { /* */ }
    };
    let r;
    try { r = new Ctor(); } catch (e) { if (hooks.onUnavailable) hooks.onUnavailable('unsupported'); return { stop: stop }; }
    rec = r;
    r.lang = 'en-US';
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.continuous = false;
    const heardText = (finals) => {
      const res = finals[0];
      const alt = res && res[0];
      return alt && alt.transcript ? String(alt.transcript).trim() : '';
    };
    r.onresult = (ev) => {
      if (rec !== r || got) return;
      const finals = finalResults(ev);
      if (!finals.length) return;
      const heard = heardText(finals);
      if (!heard) { got = true; stop(); if (hooks.onSilence) hooks.onSilence(); return; }
      if (anyMatch(finals, word)) { got = true; stop(); if (hooks.onMatch) hooks.onMatch(heard); return; }
      got = true; stop(); if (hooks.onRetry) hooks.onRetry(heard);
    };
    r.onerror = (ev) => {
      if (rec !== r || got) return;
      got = true;
      const err = ev && ev.error;
      stop();
      if (err === 'not-allowed' || err === 'service-not-allowed' || err === 'audio-capture') {
        if (hooks.onUnavailable) hooks.onUnavailable(err === 'audio-capture' ? 'unsupported' : 'denied');
        return;
      }
      if (hooks.onSilence) hooks.onSilence();
    };
    r.onend = () => { if (rec !== r || got) return; got = true; stop(); if (hooks.onSilence) hooks.onSilence(); };
    try { if (hooks.onListen) hooks.onListen(); r.start(); } catch (e) { if (hooks.onSilence) hooks.onSilence(); return { stop: stop }; }
    timer = setTimeout(() => { if (rec === r && !got) { got = true; stop(); if (hooks.onSilence) hooks.onSilence(); } }, 6000);
    return { stop: stop };
  }
  IR.readAloud = { praise, enabled, setEnabled, studentMode, kidMode, matches, listenOnce, round, step, settingsToggle, chime, supported: () => !!SR(), homophones: HOMOPHONES };
})();
