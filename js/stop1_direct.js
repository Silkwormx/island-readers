/* IR-149 prototype: Stop 1 Direct Instruction board (I Do, We Do, You Do) for Unit 1 Lesson 1 (u11, Short a)
   and Unit 14 Lesson 1 (u141, aw, au, augh). Replaces the Mission Comic on these two lessons only.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate -2%, pitch +0Hz; IR-154 eased back a notch from IR-153's +2% to a natural, comfortable pace, still brisker than the old -8%) for directions and words.
   Isolated sounds ALWAYS play the app's existing clean sound clips: audio/phonemes/a.mp3 (short a) and audio/snd/aw.mp3 (/aw/).
   Jenny never pronounces an isolated phoneme: lines that introduce a sound are sequenced around the human clip. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd } = IR;
  const SFX = (IR.A && IR.A.sfx) || {};
  const A = 'audio/stop1/';
  const SHORT_A = 'audio/phonemes/a.mp3';
  const AW = 'audio/snd/aw.mp3';

  const LESSONS = {
    u11: {
      unit: 1, focus: 'Short a', sound: SHORT_A,
      tiles: [{ t: 'a', label: 'a' }],
      keyPic: 'img/stop1/apple.webp', keyWord: 'apple', keyAudio: 'audio/w_apple.mp3',
      b1Anim: 'sync',
      b1Examples: [
        { word: 'apple', pic: 'img/stop1/apple.webp', audio: 'audio/w_apple.mp3', team: 'a', pre: '', post: 'pple', beats: ['a', 'pp', 'le'], g: 0 },
        { word: 'ant', pic: 'img/stop1/ant.webp', audio: 'audio/fw_ant.mp3', team: 'a', pre: '', post: 'nt', beats: ['a', 'n', 't'], g: 0 },
        { word: 'cat', pic: 'img/u1pics/cat.webp', audio: 'audio/w_cat.mp3', team: 'a', pre: 'c', post: 't', beats: ['c', 'a', 't'], g: 1 },
        { word: 'map', pic: 'img/u1pics/map.webp', audio: 'audio/w_map.mp3', team: 'a', pre: 'm', post: 'p', beats: ['m', 'a', 'p'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.28, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.38, stage: 'example', ex: 0 }
      ],
      /* Living Letters: each sound team, its letters, and the live sample word it hops into. */
      live: [
        { team: 'a', letters: ['a'], pre: '', post: 'pple', word: 'apple', pic: 'img/stop1/apple.webp', audio: 'audio/w_apple.mp3' }
      ],
      b1: [A + 'b1_u11_a.mp3', SHORT_A, A + 'b1_u11_b.mp3'],
      b1cap: "Short a says /a/, like in apple.",
      why: "Short a at the start or middle.",
      whySlots: true,
      b2: [A + 'b2_u11_build.mp3'],
      b2cap: "Tap a to finish each word.",
      buildTiles: ['a'],
      build: [
        { pre: '', team: 'a', post: 't', word: 'at', audio: 'audio/w_at.mp3', g: 0 },
        { pre: '', team: 'a', post: 'nt', word: 'ant', audio: 'audio/fw_ant.mp3', g: 0 },
        { pre: '', team: 'a', post: 'm', word: 'am', audio: 'audio/w_am.mp3', g: 0 },
        { pre: 'c', team: 'a', post: 't', word: 'cat', audio: 'audio/w_cat.mp3', g: 1 },
        { pre: 'm', team: 'a', post: 't', word: 'mat', audio: 'audio/w_mat.mp3', g: 1 },
        { pre: 'm', team: 'a', post: 'p', word: 'map', audio: 'audio/w_map.mp3', g: 1 }
      ],
      groups: [
        { team: 'a', where: 'Start of a word', pic: 'img/stop1/ant.webp', words: [] },
        { team: 'a', where: 'Middle of a word', pic: 'img/u1pics/cat.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'ant', audio: 'audio/fw_ant.mp3', choices: [['ant', 'audio/fw_ant.mp3'], ['map', 'audio/w_map.mp3'], ['cat', 'audio/w_cat.mp3']] },
        { kind: 'hear', answer: 'map', audio: 'audio/w_map.mp3', choices: [['fan', 'audio/w_fan.mp3'], ['map', 'audio/w_map.mp3'], ['sat', 'audio/w_sat.mp3']] },
        { kind: 'hear', answer: 'sat', audio: 'audio/w_sat.mp3', choices: [['tap', 'audio/w_tap.mp3'], ['mat', 'audio/w_mat.mp3'], ['sat', 'audio/w_sat.mp3']] }
      ]
    },
    u141: {
      unit: 14, focus: 'aw, au, augh', sound: AW,
      tiles: [{ t: 'aw', label: 'aw' }, { t: 'au', label: 'au' }, { t: 'augh', label: 'augh' }],
      keyPic: 'img/u14pics/paw.webp', keyWord: 'paw', keyAudio: 'audio/w_paw.mp3',
      live: [
        { team: 'aw', letters: ['a', 'w'], pre: 'p', post: '', word: 'paw', pic: 'img/u14pics/paw.webp', audio: 'audio/w_paw.mp3' },
        { team: 'au', letters: ['a', 'u'], pre: 'h', post: 'l', word: 'haul', pic: 'img/stop1/haul.webp', audio: 'audio/w_haul.mp3' },
        { team: 'augh', letters: ['a', 'u', 'g', 'h'], pre: 'c', post: 't', word: 'caught', pic: 'img/stop1/caught.webp', audio: 'audio/w_caught.mp3' }
      ],
      b1: [A + 'b1_u141_a.mp3', AW, A + 'b1_u141_b.mp3'],
      b1cap: "This sound is /aw/. English words do not end in u! So au goes in the middle like haul, or at the start like August. aw goes at the end or before n or l like paw, and augh goes before t like caught.",
      why: "aw goes at the end.",
      whySlots: true,
      whyByTeam: {"aw": "aw goes at the end.", "au": "au goes in the middle.", "augh": "augh goes before t."},
      b2: [A + 'b2_u141_build.mp3'],
      b2cap: "Tap aw, au, or augh to finish each word.",
      buildTiles: ['aw', 'au', 'augh'],
      build: [
        { pre: 'p', team: 'aw', post: '', word: 'paw', audio: 'audio/w_paw.mp3', g: 0 },
        { pre: 'cl', team: 'aw', post: '', word: 'claw', audio: 'audio/w_claw.mp3', g: 0 },
        { pre: 'h', team: 'au', post: 'l', word: 'haul', audio: 'audio/w_haul.mp3', g: 1 },
        { pre: 'l', team: 'au', post: 'nch', word: 'launch', audio: 'audio/w_launch.mp3', g: 1 },
        { pre: 'c', team: 'augh', post: 't', word: 'caught', audio: 'audio/w_caught.mp3', g: 2 },
        { pre: 't', team: 'augh', post: 't', word: 'taught', audio: 'audio/w_taught.mp3', g: 2 }
      ],
      groups: [
        { team: 'aw', where: 'End or before n, l', pic: 'img/u14pics/paw.webp', words: [] },
        { team: 'au', where: 'Start or middle', pic: 'img/stop1/haul.webp', words: [] },
        { team: 'augh', where: 'Special team', pic: 'img/stop1/caught.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'paw', audio: 'audio/w_paw.mp3', choices: [['paw', 'audio/w_paw.mp3'], ['haul', 'audio/w_haul.mp3'], ['caught', 'audio/w_caught.mp3']] },
        { kind: 'hear', answer: 'haul', audio: 'audio/w_haul.mp3', choices: [['claw', 'audio/w_claw.mp3'], ['haul', 'audio/w_haul.mp3'], ['launch', 'audio/w_launch.mp3']] },
        { kind: 'frame', answer: 'aw', before: 'p', after: '', pic: 'img/u14pics/paw.webp', audio: 'audio/w_paw.mp3', word: 'paw', tiles: ['aw', 'au', 'augh'] }
      ]
    }
  };

  const speakerIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* IR-165: the on-screen rule pill is one short kid line (about 8 words or fewer). The full "why" stays in
     Jenny's spoken Beat 1 narration. Where position matters, three slots (Beginning, Middle, End) show where
     the spelling sits in the word on screen, and lessons with a rule per spelling show only the rule for
     the spelling currently on screen. */
  function posOf(LV) {
    if (!LV) return null;
    if (LV.vce) return 'end';
    const pre = LV.pre || '';
    const post = LV.post || '';
    if (!pre && post) return 'start';
    if (pre && !post) return 'end';
    if (pre && post) return 'middle';
    return null;
  }
  function whyTextFor(C, LV) {
    if (C.whyByTeam && LV && C.whyByTeam[LV.team]) return C.whyByTeam[LV.team];
    return C.why;
  }
  function makeWhy(C, LV) {
    const box = h('div', { class: 's1-why' });
    if (C.whySlots) {
      const slots = h('div', { class: 's1-why-slots', 'aria-hidden': 'true' });
      [['start', 'Beginning'], ['middle', 'Middle'], ['end', 'End']].forEach((p) => {
        slots.append(h('span', { class: 's1-why-slot', 'data-pos': p[0] }, p[1]));
      });
      box.append(slots);
    }
    box.append(h('span', { class: 's1-why-text' }, whyTextFor(C, LV)));
    return box;
  }
  function fillWhy(box, C, LV) {
    const t = box.querySelector('.s1-why-text');
    if (t) t.textContent = whyTextFor(C, LV);
    const pos = posOf(LV);
    box.querySelectorAll('.s1-why-slot').forEach((el) => el.classList.toggle('is-on', el.dataset.pos === pos));
  }

  function teacherOn() { return !!(document.body && document.body.classList.contains('teacher-mode')); }
  function split(w, team) {
    const i = w.toLowerCase().indexOf(team.toLowerCase());
    if (i < 0) return [w, '', ''];
    return [w.slice(0, i), w.slice(i, i + team.length), w.slice(i + team.length)];
  }
  function marked(w, team) {
    const vce = /^([aeiou])_e$/i.exec(String(team || ''));
    if (vce) {
      const m = new RegExp('^(.*?)(' + vce[1] + ')([^aeiou]+)(e)$', 'i').exec(w);
      if (m) return [m[1], h('span', { class: 's1-team' }, m[2]), m[3], h('span', { class: 's1-team' }, m[4])];
    }
    const p = split(w, team);
    if (!p[1]) return [w];
    return [p[0], h('span', { class: 's1-team' }, p[1]), p[2]];
  }
  function soundOf(LV, C) {
    const s = (LV && LV.sound) || (C && C.sound);
    if (!s) return [];
    return Array.isArray(s) ? s.filter(Boolean) : [s];
  }
  function playSound(list) {
    if (!list || !list.length) return;
    if (list.length === 1) { Snd.play(list[0], { keep: true }); return; }
    Snd.seq(list, 90);
  }
  function seq(list, gap) { Snd.stop(); return Snd.seq(list.filter(Boolean), gap == null ? 70 : gap); }
  function reducedMotion() {
    return !!(document.body && document.body.classList.contains('calm'))
      || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function open(ctx, key) {
    const C = LESSONS[key];
    const L = ctx.L || { key: key, unit: C.unit };
    const kit = IR.gemTrail && IR.gemTrail.kit;
    if (!C || !kit) { ctx.prev(); return; }
    let beat = 0;
    const tapped = {};
    const read = {};
    let checkIdx = 0;
    const checkDone = [false, false, false];
    let capsOn = false;
    let built = 0;
    let liveStart = null;
    let playBeat1 = null;
    let bounce2 = () => {};
    const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));
    const SETTLE_MS = 350; /* IR-154: brief settle pause after a slide/beat change before Jenny speaks */
    /* Word clips keep a quiet tail after the spoken word. Wait until the ending has finished,
       including the /s/ or /ɪz/ hiss on words like boxes and foxes, then skip only leftover silence.
       An 800 ms cap cut those endings off before the extra beat finished. */
    function wordSpoken(done) {
      return new Promise((resolve) => {
        let settled = false;
        const fin = (v) => { if (settled) return; settled = true; resolve(v); };
        Promise.resolve(done).then(fin, () => fin(false));
        const t0 = Date.now();
        const iv = setInterval(() => {
          if (settled) { clearInterval(iv); return; }
          const a = Snd.el;
          if (!a) return;
          const d = a.duration;
          const t = a.currentTime || 0;
          if (isFinite(d) && d > 0) {
            const cutAt = Math.max(1.12, d - 0.78);
            if (a.ended || t >= Math.min(d - 0.02, cutAt)) { clearInterval(iv); fin(true); }
          } else if (Date.now() - t0 > 2800) {
            clearInterval(iv); fin(true);
          }
        }, 40);
      });
    }
    /* IR-153: gentle pulse on Next right when a beat finishes, so kids see it is ready (no auto-advance). */
    function pulseNext() {
      const f = ctx.app.querySelector('.u11t-nav .ir-forward');
      if (!f) return;
      f.classList.add('u11t-ready');
      f.classList.remove('s1-nextpulse'); void f.offsetWidth; f.classList.add('s1-nextpulse');
    }

    function show() {
      const n = beat;
      playBeat1 = null;
      const view = kit.shell(ctx.app, L, {
        title: "Today's Mission", view: 'stop1di', count: (n + 1) + ' of 3',
        onNext() {
          if (n === 2) { if (checkDone.every(Boolean)) start(); return; }
          if (n < 2) { beat = n + 1; show(); }
        },
        onBack() { if (n > 0) { beat = n - 1; show(); } else ctx.prev(); }
      });
      const screen = ctx.app.querySelector('.screen.u11trail');
      if (screen) screen.classList.add('s1-screen', 's1-' + key);
      /* Approved top pill: "Unit 1 · Lesson 1 · Short a · Stop 1 of 10". No floating kicker line above the title. */
      const pill = screen && screen.querySelector('.gt-stopmark');
      const pillText = pill && pill.querySelector('.gt-stoptext');
      if (pillText) {
        const lnum = C.lesson || (L && L.n && String(L.n).split('.')[1]) || 1;
        /* IR-165: keep each middle dot glued to the words before it, so a wrapped phone line never starts with a dot. */
        const pillLabel = 'Unit\u00a0' + C.unit + ' \u00b7 Lesson\u00a0' + lnum + ' \u00b7 ' + C.focus;
        pillText.textContent = '';
        ['Unit\u00a0' + C.unit + '\u00a0\u00b7', 'Lesson\u00a0' + lnum + '\u00a0\u00b7', C.focus].forEach((part, i) => {
          pillText.append(h('span', { class: 's1-pillpart' }, (i ? ' ' : '') + part));
        });
        pill.setAttribute('aria-label', pillLabel);
      }
      const where = screen && screen.querySelector('.u11t-top .gt-where');
      if (where) where.remove();

      const card = h('div', { class: 'u11t-card s1-card', 'data-beat': String(n + 1) });
      const steps = h('div', { class: 's1-steps', 'aria-hidden': 'true' });
      [['1', 'I do'], ['2', 'We do'], ['3', 'You do']].forEach((s, i) => {
        steps.append(h('span', { class: 's1-step' + (i === n ? ' is-now' : '') + (i < n ? ' is-done' : '') },
          h('b', null, s[0]), teacherOn() ? h('span', { class: 's1-stepname' }, s[1]) : null));
      });
      card.append(steps);
      const body = h('div', { class: 's1-body' });
      card.append(body);
      view.stage.append(card);

      let replayList = [];
      let caption = '';
      /* IR-150: the pasted-on Zip and Frill stickers are removed from Stop 1 (Justine, Dec 24).
         The lesson keyword illustrations carry the visuals instead. */
      const guides = h('div', { class: 's1-guides' });
      function bounce() { /* no character stickers to bounce */ }

      if (n === 0 && C.b1Anim === 'ses') {
        replayList = C.b1; caption = C.b1cap;
        const mid = h('div', { class: 's1-meet s1-live s1-sesmeet' });
        const replay = h('button', { class: 's1-replay', type: 'button', 'aria-label': 'Watch and hear the sound again', html: speakerIcon });
        const board = h('div', { class: 's1-ses', 'data-stage': 'intro', 'aria-live': 'off' });
        const ends = h('div', { class: 's1-ses-ends' },
          h('span', { class: 's1-ses-end', 'data-end': 's' }, h('span', { class: 's1-glyph' }, '-s')),
          h('span', { class: 's1-ses-end', 'data-end': 'es' }, h('span', { class: 's1-glyph' }, '-es')));
        const picWrap = h('div', { class: 's1-ses-pic' });
        const picImg = h('img', { alt: '', draggable: 'false' });
        const picBadge = h('span', { class: 's1-ses-badge', 'aria-hidden': 'true' }, '\u2605');
        picWrap.append(picImg, picBadge);
        const baseEl = h('span', { class: 's1-ses-base' });
        const hissEl = h('span', { class: 's1-ses-hissend' });
        const tileEl = h('span', { class: 's1-ses-tile' }, h('span', { class: 's1-glyph' }, ''));
        const beatLab1 = h('b', { class: 's1-ses-beatlab' }, 'box');
        const beatLab2 = h('b', { class: 's1-ses-beatlab' }, 'es');
        const beatCol1 = h('span', { class: 's1-ses-beatcol', 'data-part': 'box' }, h('i', { class: 's1-ses-beat' }), beatLab1);
        const beatCol2 = h('span', { class: 's1-ses-beatcol', 'data-part': 'es' }, h('i', { class: 's1-ses-beat' }), beatLab2);
        const sylBase = h('span', { class: 's1-ses-syl s1-ses-syl-base', 'data-part': 'box' },
          h('span', { class: 's1-ses-syltop' }, baseEl, hissEl), beatCol1);
        const sylEnd = h('span', { class: 's1-ses-syl s1-ses-syl-end', 'data-part': 'es' }, tileEl, beatCol2);
        const build = h('div', { class: 's1-ses-build' }, sylBase, sylEnd);
        const wave = h('div', { class: 's1-ses-wave', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i'), h('i'));
        const capEl = h('p', { class: 's1-ses-cap' });
        const chips = h('div', { class: 's1-ses-chips', 'aria-hidden': 'true' });
        ['s', 'x', 'sh', 'ch', 'z'].forEach((ch) => chips.append(h('span', { class: 's1-ses-chip', 'data-hiss': ch }, ch)));
        const bins = h('div', { class: 's1-ses-bins' });
        const binS = h('div', { class: 's1-ses-bin', 'data-bin': 's' },
          h('div', { class: 's1-ses-binhead' }, h('span', { class: 's1-ses-binteam' }, '-s'), h('span', { class: 's1-ses-binwhere' }, 'Add -s')),
          h('div', { class: 's1-ses-binwords' }));
        const binEs = h('div', { class: 's1-ses-bin', 'data-bin': 'es' },
          h('div', { class: 's1-ses-binhead' }, h('span', { class: 's1-ses-binteam' }, '-es'), h('span', { class: 's1-ses-binwhere' }, 'Add -es')),
          h('div', { class: 's1-ses-binwords' }));
        bins.append(binS, binEs);
        const teach = h('div', { class: 's1-ses-teach' }, picWrap, h('div', { class: 's1-ses-wordcol' }, build));
        board.append(ends, teach, chips, wave, capEl, bins);
        let whyBox = null;
        let sesGen = 0;
        let hissLit = {};
        const tiles = h('div', { class: 's1-tiles', role: 'group', 'aria-label': 'Sound tiles' });

        function setWhy(team) {
          if (!whyBox) return;
          fillWhy(whyBox, C, team ? { team: team } : C.live[0]);
        }
        function setPic(src, alt) {
          if (src) {
            picImg.src = src; picImg.alt = alt || ''; picImg.hidden = false; picBadge.hidden = true;
          } else {
            picImg.removeAttribute('src'); picImg.alt = ''; picImg.hidden = true; picBadge.hidden = false;
          }
        }
        function setWord(pre, hiss, team, snapped) {
          const base = pre || '';
          if (hiss && base.slice(-hiss.length) === hiss) {
            baseEl.textContent = base.slice(0, -hiss.length);
            hissEl.textContent = hiss;
            hissEl.hidden = false;
          } else {
            baseEl.textContent = base;
            hissEl.textContent = '';
            hissEl.hidden = true;
          }
          tileEl.querySelector('.s1-glyph').textContent = snapped ? (team || '') : '';
          tileEl.hidden = !snapped;
          tileEl.classList.toggle('is-snap', !!snapped);
          tileEl.classList.toggle('is-es', team === 'es');
          board.classList.toggle('is-snapped', !!snapped);
          beatLab1.textContent = base || 'box';
          beatLab2.textContent = team === 'es' ? 'es' : (team || 's');
        }
        function lightHiss(which) {
          if (which) hissLit[which] = 1;
          chips.querySelectorAll('.s1-ses-chip').forEach((el) => {
            el.classList.toggle('is-on', !!hissLit[el.dataset.hiss]);
            el.classList.toggle('is-now', el.dataset.hiss === which);
          });
        }
        function clearBins() {
          binS.querySelector('.s1-ses-binwords').innerHTML = '';
          binEs.querySelector('.s1-ses-binwords').innerHTML = '';
        }
        function resetSes() {
          sesGen += 1;
          hissLit = {};
          clearBins();
          lightHiss('');
          ends.querySelectorAll('.s1-ses-end').forEach((el) => el.classList.remove('is-on', 'is-now'));
          applyCue({ stage: 'intro' });
        }
        function applyCue(cue) {
          if (!cue || !board.isConnected) return;
          const stage = cue.stage || 'intro';
          board.setAttribute('data-stage', stage);
          if (cue.lit) {
            ends.querySelectorAll('.s1-ses-end').forEach((el) => {
              if (el.dataset.end === cue.lit) el.classList.add('is-on', 'is-now');
              else el.classList.remove('is-now');
            });
          }
          if (stage === 'intro') {
            capEl.textContent = '';
            setWhy('s');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.remove('is-now'));
          } else if (stage === 'base-s') {
            setPic('img/u6pics/rocks.webp', 'rocks');
            setWord('rock', '', 's', false);
            capEl.textContent = 'Most words add s.';
            setWhy('s');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === 's'));
          } else if (stage === 'snap-s' || stage === 'rocks-hold') {
            setPic('img/u6pics/rocks.webp', 'rocks');
            setWord('rock', '', 's', true);
            capEl.textContent = 'Most words add s.';
            setWhy('s');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === 's'));
          } else if (stage === 'cats-base') {
            setPic('img/u1pics/cat.webp', 'cats');
            setWord('cat', '', 's', false);
            capEl.textContent = 'Most words add s.';
            setWhy('s');
          } else if (stage === 'snap-cats' || stage === 'cats-hiss') {
            setPic('img/u1pics/cat.webp', 'cats');
            setWord('cat', '', 's', true);
            capEl.textContent = 'Most words add s.';
            setWhy('s');
            board.classList.toggle('is-hisspulse', stage === 'cats-hiss');
          } else if (stage === 'hiss') {
            capEl.textContent = 'Hissing ends add es.';
            setWhy('es');
            lightHiss(cue.hiss || '');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === 'es'));
          } else if (stage === 'base-es') {
            setPic('img/u6pics/boxes.webp', 'boxes');
            setWord('box', 'x', 'es', false);
            capEl.textContent = 'Hissing ends add es.';
            setWhy('es');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === 'es'));
          } else if (stage === 'snap-es' || stage === 'beats' || stage === 'beats-pulse' || stage === 'boxes-hold') {
            setPic('img/u6pics/boxes.webp', 'boxes');
            setWord('box', 'x', 'es', true);
            capEl.textContent = 'Hissing ends add es.';
            setWhy('es');
            board.classList.toggle('is-beatpulse', stage === 'beats' || stage === 'beats-pulse' || stage === 'boxes-hold');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === 'es'));
          } else if (stage === 'sort' || stage === 'sort-show' || stage === 'sort-snap' || stage === 'sort-beat' || stage === 'done') {
            setWhy(stage === 'done' ? 'es' : (board.dataset.sortTeam || 's'));
          }
          if (stage !== 'cats-hiss') board.classList.remove('is-hisspulse');
          if (stage !== 'beats' && stage !== 'beats-pulse' && stage !== 'boxes-hold' && stage !== 'sort-beat') board.classList.remove('is-beatpulse');
        }
        function applyClipCues(clip, t) {
          (C.b1Cues || []).forEach((cue) => {
            if (cue.clip === clip && t + 0.001 >= cue.at) applyCue(cue);
          });
        }
        function addBinWord(item) {
          const bin = item.g === 1 ? binEs : binS;
          const words = bin.querySelector('.s1-ses-binwords');
          if (words.querySelector('[data-word="' + item.word + '"]')) return;
          const pill = h('span', { class: 's1-ses-pill', 'data-word': item.word },
            item.pre, h('span', { class: 's1-ses-pillend' }, item.team));
          words.append(pill);
        }
        async function runSort(gen) {
          applyCue({ stage: 'sort' });
          board.setAttribute('data-stage', 'sort');
          const list = C.b1Sort || [];
          for (let i = 0; i < list.length; i++) {
            if (gen !== sesGen || !board.isConnected) return false;
            const item = list[i];
            board.dataset.sortTeam = item.team;
            setPic(item.pic, item.word);
            setWord(item.pre, item.hiss || '', item.team, false);
            capEl.textContent = item.team === 'es' ? 'Hissing ends add es.' : 'Most words add s.';
            setWhy(item.team);
            board.setAttribute('data-stage', 'sort-show');
            tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === item.team));
            await sleepMs(reducedMotion() ? 40 : 280);
            if (gen !== sesGen || !board.isConnected) return false;
            setWord(item.pre, item.hiss || '', item.team, true);
            board.setAttribute('data-stage', 'sort-snap');
            if (item.team === 'es') {
              board.classList.add('is-beatpulse');
              board.setAttribute('data-stage', 'sort-beat');
            }
            const ok = await Snd.play(item.audio, { keep: true });
            if (gen !== sesGen || !board.isConnected) return false;
            if (ok === false) return false;
            addBinWord(item);
            board.classList.remove('is-beatpulse');
            await sleepMs(reducedMotion() ? 30 : 160);
          }
          if (gen !== sesGen || !board.isConnected) return false;
          board.setAttribute('data-stage', 'done');
          capEl.textContent = 'Hissing ends add es.';
          return true;
        }

        C.live.forEach((LV) => {
          const tile = h('button', { class: 's1-tile' + (tapped[LV.team] ? ' is-lit' : ''), type: 'button', 'data-tile': LV.team, 'aria-label': 'Sound tile ' + LV.team.split('').join(' ') }, h('span', { class: 's1-glyph' }, LV.team));
          tile.addEventListener('click', () => {
            tapped[LV.team] = 1;
            tile.classList.add('is-lit', 'is-glow');
            setTimeout(() => tile.classList.remove('is-glow'), 900);
            Snd.stop();
            sesGen += 1;
            if (LV.team === 's') applyCue({ stage: 'snap-s' });
            else applyCue({ stage: 'beats' });
            playSound(soundOf(LV, C));
          });
          tiles.append(tile);
        });

        playBeat1 = () => {
          Snd.stop();
          resetSes();
          const gen = sesGen;
          const list = (C.b1 || []).filter(Boolean);
          const gap = C.b1Gap == null ? 70 : C.b1Gap;
          return (async () => {
            const id = Snd.id;
            for (let i = 0; i < list.length; i++) {
              if (gen !== sesGen || Snd.id !== id) return false;
              const ok = await Snd.play(list[i], {
                keep: true,
                onTime: (t) => { if (gen === sesGen) applyClipCues(i, t); }
              });
              if (gen !== sesGen || Snd.id !== id) return false;
              if (ok === false) return false;
              applyClipCues(i, 999);
              await sleepMs(gap);
            }
            if (gen !== sesGen) return false;
            return runSort(gen);
          })();
        };
        function replayAll() {
          Snd.unlocked = true;
          playBeat1();
        }
        replay.addEventListener('click', replayAll);
        mid.append(replay, board, C.why ? makeWhy(C, C.live[0]) : null, tiles);
        whyBox = mid.querySelector('.s1-why');
        guides.append(mid);
        body.append(guides);
        liveStart = () => { resetSes(); };
      } else if (n === 0 && C.b1Anim === 'sync') {
        replayList = C.b1; caption = C.b1cap;
        const mid = h('div', { class: 's1-meet s1-live s1-syncmeet' });
        const replay = h('button', { class: 's1-replay', type: 'button', 'aria-label': 'Watch and hear the sound again', html: speakerIcon });
        const board = h('div', { class: 's1-sync', 'data-stage': 'intro', 'aria-live': 'off' });
        const teams = h('div', { class: 's1-sync-teams' });
        (C.live || []).forEach((LV) => {
          teams.append(h('span', { class: 's1-sync-team', 'data-team': LV.team }, h('span', { class: 's1-glyph' }, LV.team)));
        });
        const picWrap = h('div', { class: 's1-sync-pic' });
        const picImg = h('img', { alt: '', draggable: 'false', hidden: true });
        picWrap.append(picImg);
        const wordBtn = h('button', { class: 's1-sync-word', type: 'button', 'aria-label': 'Hear the example word' });
        const beats = h('div', { class: 's1-sync-beats', 'aria-hidden': 'true' });
        const teach = h('div', { class: 's1-sync-teach' }, picWrap, h('div', { class: 's1-sync-wordcol' }, wordBtn, beats));
        const compare = h('div', { class: 's1-sync-compare' });
        const bins = h('div', { class: 's1-sync-bins' });
        const chips = h('div', { class: 's1-sync-chips', role: 'group', 'aria-label': 'Example words' });
        board.append(teams, teach, compare, bins, chips);
        let whyBox = null;
        let syncGen = 0;
        let shownEx = {};
        let currentEx = null;
        const tiles = h('div', { class: 's1-tiles', role: 'group', 'aria-label': 'Sound tiles' });
        const examples = C.b1Examples || [];
        const binDefs = C.b1Bins || [];
        /* Compound and syllable lessons used to park leftover word parts (set/top, kin/bit)
           as sound-team tiles. Join mode keeps those parts on the board only as the two
           pieces of the word currently being taught. */
        const joinMode = C.b1Join || '';
        if (joinMode) {
          board.classList.add('is-join');
          mid.classList.add('is-join');
        }

        function beatGroups(ex) {
          if (ex && ex.beats && ex.beats.length) return ex.beats;
          const groups = [];
          String((ex && ex.pre) || '').split('').forEach((ch) => { if (ch) groups.push(ch); });
          const team = String((ex && ex.team) || '');
          if (team) {
            if (ex && ex.blend) team.split('').forEach((ch) => groups.push(ch));
            else groups.push(team);
          }
          String((ex && ex.post) || '').split('').forEach((ch) => { if (ch) groups.push(ch); });
          return groups.length ? groups : [String((ex && ex.word) || '')];
        }
        function setWhy(team) {
          if (!whyBox) return;
          fillWhy(whyBox, C, team ? { team: team } : (C.live && C.live[0]));
        }
        function lightTeam(team) {
          teams.querySelectorAll('.s1-sync-team').forEach((el) => {
            el.classList.toggle('is-on', !!team && el.dataset.team === team);
            el.classList.toggle('is-now', !!team && el.dataset.team === team);
          });
          tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', !!team && t.dataset.tile === team));
        }
        function joinParts(ex) {
          const beats = beatGroups(ex);
          if (beats.length >= 2) return beats;
          return [ex && ex.pre, ex && ex.team, ex && ex.post].filter(Boolean);
        }
        function exampleForLive(idx) {
          const LV = (C.live || [])[idx || 0] || (C.live || [])[0];
          return examples.find((ex) => LV && ex.word === LV.word) || examples[idx || 0] || examples[0] || null;
        }
        function renderJoin(ex, joined) {
          currentEx = ex || null;
          wordBtn.innerHTML = '';
          beats.innerHTML = '';
          beats.hidden = true;
          if (!ex) {
            picImg.removeAttribute('src'); picImg.alt = ''; picImg.hidden = true;
            wordBtn.hidden = true;
            return;
          }
          if (ex.pic) { picImg.src = ex.pic; picImg.alt = ex.word; picImg.hidden = false; }
          else { picImg.removeAttribute('src'); picImg.alt = ''; picImg.hidden = true; }
          wordBtn.hidden = false;
          wordBtn.setAttribute('aria-label', 'Hear ' + ex.word);
          const parts = joinParts(ex);
          const row = h('span', { class: 's1-sync-join' + (joined ? ' is-joined' : ' is-apart') });
          parts.forEach((part, i) => {
            if (i) row.append(h('span', { class: 's1-sync-joinop', 'aria-hidden': 'true' }, joinMode === 'syllable' ? '\u00b7' : '+'));
            row.append(h('span', { class: 's1-sync-joinpart' }, part));
          });
          if (joined) {
            row.append(h('span', { class: 's1-sync-joinequals' },
              h('span', { class: 's1-sync-joineq', 'aria-hidden': 'true' }, '='),
              h('span', { class: 's1-sync-joinword' }, ex.word)));
          }
          wordBtn.append(row);
        }
        function renderExample(ex) {
          if (joinMode) {
            renderJoin(ex, !!ex);
            return;
          }
          currentEx = ex || null;
          wordBtn.innerHTML = '';
          beats.innerHTML = '';
          if (!ex) {
            picImg.removeAttribute('src'); picImg.alt = ''; picImg.hidden = true;
            wordBtn.hidden = true;
            return;
          }
          if (ex.pic) { picImg.src = ex.pic; picImg.alt = ex.word; picImg.hidden = false; }
          else { picImg.removeAttribute('src'); picImg.alt = ''; picImg.hidden = true; }
          wordBtn.hidden = false;
          wordBtn.setAttribute('aria-label', 'Hear ' + ex.word);
          beats.hidden = true;
          beatGroups(ex).forEach((g) => {
            const part = String(g).toLowerCase();
            const team = String(ex.team || '').toLowerCase();
            const vce = /^([aeiou])_e$/.exec(team);
            const teamish = part === team
              || (ex.blend && team.indexOf(part) >= 0)
              || (vce && (part === vce[1] || part === 'e'));
            wordBtn.append(h('span', { class: 's1-sync-col' },
              h('span', { class: 's1-sync-part' + (teamish ? ' is-team' : '') }, g),
              h('span', { class: 's1-sync-beatcol', 'aria-hidden': 'true' }, h('i', { class: 's1-sync-beat' }))));
          });
        }
        function addChip(ex) {
          if (!ex || chips.querySelector('[data-word="' + ex.word + '"]')) return;
          const chip = h('button', { class: 's1-sync-chip', type: 'button', 'data-word': ex.word, 'aria-label': 'Hear ' + ex.word },
            ex.pic ? h('img', { src: ex.pic, alt: '', draggable: 'false' }) : null,
            h('span', null, ex.word));
          chip.addEventListener('click', () => { Snd.stop(); Snd.play(ex.audio); });
          chips.append(chip);
        }
        function markChip(word) {
          chips.querySelectorAll('.s1-sync-chip').forEach((el) => el.classList.toggle('is-now', el.dataset.word === word));
        }
        function clearBins() {
          bins.innerHTML = '';
          binDefs.forEach((b) => {
            bins.append(h('div', { class: 's1-sync-bin', 'data-bin': String(b.g) },
              h('div', { class: 's1-sync-binhead' },
                h('span', { class: 's1-sync-binteam' }, b.team),
                h('span', { class: 's1-sync-binwhere' }, b.where)),
              h('div', { class: 's1-sync-binwords' })));
          });
        }
        function addBinWord(ex) {
          const bin = bins.querySelector('.s1-sync-bin[data-bin="' + ex.g + '"] .s1-sync-binwords');
          if (!bin || bin.querySelector('[data-word="' + ex.word + '"]')) return;
          const pill = h('button', { class: 's1-sync-pill', type: 'button', 'data-word': ex.word, 'aria-label': 'Hear ' + ex.word }, ex.word);
          pill.addEventListener('click', () => { Snd.stop(); Snd.play(ex.audio); });
          bin.append(pill);
        }
        function fillCompare() {
          compare.innerHTML = '';
          const picks = [];
          binDefs.forEach((b) => {
            const hit = examples.find((ex) => ex.g === b.g);
            if (hit) picks.push(hit);
          });
          picks.slice(0, 2).forEach((ex) => {
            const bin = binDefs.find((b) => b.g === ex.g);
            const card = h('button', { class: 's1-sync-side', type: 'button', 'data-word': ex.word, 'aria-label': 'Hear ' + ex.word },
              ex.pic ? h('img', { src: ex.pic, alt: ex.word, draggable: 'false' }) : null,
              h('span', { class: 's1-sync-sideword' }, ex.word),
              h('span', { class: 's1-sync-sideteam' }, (bin && bin.team) || ex.team));
            card.addEventListener('click', () => { Snd.stop(); Snd.play(ex.audio); });
            compare.append(card);
          });
        }
        function resetSync() {
          syncGen += 1;
          shownEx = {};
          currentEx = null;
          chips.innerHTML = '';
          compare.innerHTML = '';
          clearBins();
          lightTeam('');
          applyCue({ stage: 'intro' });
        }
        function applyCue(cue) {
          if (!cue || !board.isConnected) return;
          const stage = cue.stage || 'intro';
          board.setAttribute('data-stage', stage);
          if (stage === 'intro') {
            if (joinMode) renderJoin(examples[0] || null, false);
            else renderExample(null);
            lightTeam(cue.team || '');
            setWhy(cue.team || (C.live[0] && C.live[0].team));
          } else if (stage === 'team' || stage === 'sound') {
            const LV = C.live[cue.live || 0] || C.live[0];
            if (joinMode) renderJoin(exampleForLive(cue.live || 0), false);
            lightTeam(LV && LV.team);
            setWhy(LV && LV.team);
            if (stage === 'sound') board.classList.add('is-soundpulse');
            else board.classList.remove('is-soundpulse');
          } else if (stage === 'example') {
            const ex = examples[cue.ex || 0];
            if (ex) {
              shownEx[ex.word] = 1;
              renderExample(ex);
              addChip(ex);
              markChip(ex.word);
              lightTeam(ex.team);
              setWhy(ex.team);
            }
            board.classList.remove('is-soundpulse');
          } else if (stage === 'compare') {
            fillCompare();
            setWhy((C.live[0] && C.live[0].team) || '');
            board.classList.remove('is-soundpulse');
          } else if (stage === 'sort' || stage === 'done') {
            board.classList.remove('is-soundpulse');
          }
          if (stage !== 'sound') board.classList.remove('is-soundpulse');
        }
        function applyClipCues(clip, t) {
          (C.b1Cues || []).forEach((cue) => {
            if (cue.clip === clip && t + 0.001 >= cue.at) applyCue(cue);
          });
        }
        async function runAfterNarration(gen) {
          const leftover = examples.filter((ex) => !shownEx[ex.word]);
          if (binDefs.length) {
            applyCue({ stage: binDefs.length === 2 ? 'compare' : 'sort' });
            if (board.dataset.stage === 'compare') await sleepMs(reducedMotion() ? 40 : 700);
            if (gen !== syncGen || !board.isConnected) return false;
            board.setAttribute('data-stage', 'sort');
            const list = leftover.length ? leftover : examples;
            for (let i = 0; i < list.length; i++) {
              if (gen !== syncGen || !board.isConnected) return false;
              const ex = list[i];
              shownEx[ex.word] = 1;
              renderExample(ex);
              addChip(ex);
              markChip(ex.word);
              lightTeam(ex.team);
              setWhy(ex.team);
              board.setAttribute('data-stage', 'sort');
              const ok = await Snd.play(ex.audio, { keep: true });
              if (gen !== syncGen || !board.isConnected) return false;
              if (ok === false) return false;
              addBinWord(ex);
              await sleepMs(reducedMotion() ? 30 : 160);
            }
            examples.forEach((ex) => addBinWord(ex));
            board.setAttribute('data-stage', 'done');
            return true;
          }
          for (let i = 0; i < leftover.length; i++) {
            if (gen !== syncGen || !board.isConnected) return false;
            const ex = leftover[i];
            shownEx[ex.word] = 1;
            renderExample(ex);
            addChip(ex);
            markChip(ex.word);
            lightTeam(ex.team);
            setWhy(ex.team);
            board.setAttribute('data-stage', 'example');
            const ok = await Snd.play(ex.audio, { keep: true });
            if (gen !== syncGen || !board.isConnected) return false;
            if (ok === false) return false;
            await sleepMs(reducedMotion() ? 30 : 180);
          }
          board.setAttribute('data-stage', leftover.length || shownEx[examples[0] && examples[0].word] ? 'done' : 'example');
          return true;
        }

        wordBtn.addEventListener('click', () => {
          if (!currentEx) return;
          Snd.stop();
          Snd.play(currentEx.audio);
        });
        picWrap.addEventListener('click', () => {
          if (!currentEx) return;
          Snd.stop();
          Snd.play(currentEx.audio);
        });

        if (!joinMode) {
          C.live.forEach((LV) => {
            const tile = h('button', { class: 's1-tile' + (tapped[LV.team] ? ' is-lit' : ''), type: 'button', 'data-tile': LV.team, 'aria-label': 'Sound tile ' + LV.team.split('').join(' ') }, h('span', { class: 's1-glyph' }, LV.team));
            tile.addEventListener('click', () => {
              tapped[LV.team] = 1;
              tile.classList.add('is-lit', 'is-glow');
              setTimeout(() => tile.classList.remove('is-glow'), 900);
              Snd.stop();
              syncGen += 1;
              applyCue({ stage: 'sound', live: C.live.indexOf(LV) });
              playSound(soundOf(LV, C));
            });
            tiles.append(tile);
          });
        }

        playBeat1 = () => {
          Snd.stop();
          resetSync();
          const gen = syncGen;
          const list = (C.b1 || []).filter(Boolean);
          const gap = C.b1Gap == null ? 70 : C.b1Gap;
          return (async () => {
            const id = Snd.id;
            for (let i = 0; i < list.length; i++) {
              if (gen !== syncGen || Snd.id !== id) return false;
              const ok = await Snd.play(list[i], {
                keep: true,
                onTime: (t) => { if (gen === syncGen) applyClipCues(i, t); }
              });
              if (gen !== syncGen || Snd.id !== id) return false;
              if (ok === false) return false;
              applyClipCues(i, 999);
              await sleepMs(gap);
            }
            if (gen !== syncGen) return false;
            return runAfterNarration(gen);
          })();
        };
        function replayAll() {
          Snd.unlocked = true;
          playBeat1();
        }
        replay.addEventListener('click', replayAll);
        if (joinMode) mid.append(replay, board, C.why ? makeWhy(C, C.live[0]) : null);
        else mid.append(replay, board, C.why ? makeWhy(C, C.live[0]) : null, tiles);
        whyBox = mid.querySelector('.s1-why');
        guides.append(mid);
        body.append(guides);
        if (joinMode) resetSync();
        liveStart = () => { resetSync(); };
      } else if (n === 0) {
        replayList = C.b1; caption = C.b1cap;
        const mid = h('div', { class: 's1-meet s1-live' });
        const replay = h('button', { class: 's1-replay', type: 'button', 'aria-label': 'Watch and hear the sound again', html: speakerIcon });
        let liveIdx = 0;
        let whyBox = null;
        let liveTimers = [];
        const stage = h('div', { class: 's1-stage', 'data-phase': 'start', 'aria-live': 'off' });
        const spark = h('div', { class: 's1-spark', 'aria-hidden': 'true' });
        for (let i = 0; i < 8; i++) spark.append(h('i', { style: '--i:' + i }));

        function clearLive() { liveTimers.forEach(clearTimeout); liveTimers = []; }
        function later(ms, fn) { liveTimers.push(setTimeout(() => { if (stage.isConnected) fn(); }, ms)); }
        function setPhase(p) { stage.setAttribute('data-phase', p); }

        /* Build the stage for one sound team: separate letters, the fused team tile, then the sample word + picture. */
        function buildStage(LV) {
          stage.innerHTML = '';
          const lets = h('div', { class: 's1-lets', 'data-n': String(LV.letters.length) });
          LV.letters.forEach((ch, i) => {
            const side = LV.letters.length === 1 ? 'top' : (i < LV.letters.length / 2 ? 'left' : 'right');
            lets.append(h('span', { class: 's1-let', 'data-from': side, style: '--k:' + i }, h('span', { class: 's1-glyph' }, ch)));
          });
          const fuse = h('div', { class: 's1-fuse' }, h('span', { class: 's1-glyph' }, LV.team));
          const word = h('button', { class: 's1-liveword', type: 'button', 'aria-label': 'Keyword: ' + LV.word },
            h('span', { class: 's1-lw-pic' }, LV.pic
              ? h('img', { src: LV.pic, alt: LV.word, draggable: 'false' })
              : h('span', { class: 's1-lw-badge', 'aria-hidden': 'true' }, '\u2605')),
            h('span', { class: 's1-lw-text' }, ...(LV.vce
              ? [LV.pre ? h('span', { class: 's1-lw-part' }, LV.pre) : null,
                 h('span', { class: 's1-lw-team' }, LV.vce[0]),
                 LV.mid ? h('span', { class: 's1-lw-part' }, LV.mid) : null,
                 h('span', { class: 's1-lw-team' }, LV.vce[1])]
              : [LV.pre ? h('span', { class: 's1-lw-part' }, LV.pre) : null,
                 h('span', { class: 's1-lw-team' }, LV.team),
                 LV.post ? h('span', { class: 's1-lw-part' }, LV.post) : null])));
          word.addEventListener('click', () => { Snd.stop(); Snd.seq([LV.audio].concat(soundOf(LV, C)), 200); });
          stage.append(lets, fuse, spark, word);
          stage.setAttribute('data-team', LV.team);
          if (whyBox) fillWhy(whyBox, C, LV);
        }

        /* Kinetic sequence: letters hop in (squash and stretch), bump, sparkle burst, fuse into one glowing team,
           then the team bounces into the sample word beside its keyword picture. */
        function runLive(idx, withSound) {
          clearLive();
          liveIdx = idx;
          const LV = C.live[idx];
          buildStage(LV);
          setPhase('start');
          void stage.offsetWidth;
          setPhase('hop');
          const tBump = LV.letters.length === 1 ? 460 : 520;
          later(tBump, () => setPhase('bump'));
          later(tBump + 260, () => {
            setPhase('fuse');
            if (withSound) { playSound(soundOf(LV, C)); }
            bounce();
          });
          later(tBump + 780, () => setPhase('word'));
          tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === LV.team));
        }

        const tiles = h('div', { class: 's1-tiles', role: 'group', 'aria-label': 'Sound tiles' });
        C.live.forEach((LV, i) => {
          const tile = h('button', { class: 's1-tile' + (tapped[LV.team] ? ' is-lit' : ''), type: 'button', 'data-tile': LV.team, 'aria-label': 'Sound tile ' + LV.team.split('').join(' ') }, h('span', { class: 's1-glyph' }, LV.team));
          tile.addEventListener('click', () => {
            tapped[LV.team] = 1;
            tile.classList.add('is-lit', 'is-glow');
            setTimeout(() => tile.classList.remove('is-glow'), 900);
            Snd.stop();
            runLive(i, true); /* plays the app's existing clean isolated sound clip as the letters fuse */
          });
          tiles.append(tile);
        });
        /* Speaker: replay the mission narration (split around the sound clip) and restart the living letters,
           timed so the letters fuse right as the sound clip plays. */
        function replayAll() {
          Snd.unlocked = true;
          /* IR-150: build the stage once and run the synced hop once (no silent first pass). */
          const fuseAt = C.b1FuseMs || 1150;
          syncedLive(0, Math.max(350, fuseAt - 220));
          later(fuseAt, () => { setPhase('fuse'); bounce(); });
          later(fuseAt + 780, () => setPhase('word'));
          if (playBeat1) playBeat1(); else seq(replayList, C.b1Gap);
        }
        playBeat1 = () => {
          Snd.stop();
          const list = (C.b1 || []).filter(Boolean);
          const gap = C.b1Gap == null ? 70 : C.b1Gap;
          const switchClip = C.b1SwitchClip;
          const switchAt = C.b1SwitchAt;
          const switchLive = C.b1SwitchLive;
          return (async () => {
            const id = Snd.id;
            let switched = false;
            const goLive = (idx) => {
              if (idx == null || idx === liveIdx || !C.live[idx]) return;
              runLive(idx, false);
            };
            for (let i = 0; i < list.length; i++) {
              if (Snd.id !== id) return false;
              const opts = { keep: true };
              if (switchClip === i && switchAt != null && switchLive != null) {
                opts.onTime = (t) => {
                  if (!switched && t >= switchAt) { switched = true; goLive(switchLive); }
                };
              }
              const ok = await Snd.play(list[i], opts);
              if (Snd.id !== id) return false;
              if (ok === false) return false;
              await sleepMs(gap);
            }
            if (!switched && switchLive != null) goLive(switchLive);
            return true;
          })();
        };
        replay.addEventListener('click', replayAll);
        mid.append(replay, stage, C.why ? makeWhy(C, C.live[0]) : null, tiles);
        whyBox = mid.querySelector('.s1-why');
        guides.append(mid);
        body.append(guides);
        /* Narration-synced Living Letters: build the stage once, hop once, fuse right as the sound clip plays.
           (Before IR-150 this called runLive(0, false) and then reset, which started the hop twice.) */
        function syncedLive(idx, bumpAt) {
          clearLive();
          liveIdx = idx;
          const LV = C.live[idx];
          buildStage(LV);
          tiles.querySelectorAll('.s1-tile').forEach((t) => t.classList.toggle('is-now', t.dataset.tile === LV.team));
          setPhase('start'); void stage.offsetWidth; setPhase('hop');
          later(bumpAt, () => setPhase('bump'));
        }
        const fuseAt = C.b1FuseMs || 1150;
        liveStart = () => {
          syncedLive(0, Math.max(350, fuseAt - 220));
          later(fuseAt, () => { setPhase('fuse'); bounce(); });
          later(fuseAt + 780, () => setPhase('word'));
        };
      }

      if (n === 1) {
        const total = C.build.length;
        const complete = built >= total;
        replayList = complete ? [A + 'b2_complete.mp3'] : C.b2;
        caption = complete ? 'Chart complete! Tap any word to read it again.' : C.b2cap;

        const builder = h('div', { class: 's1-builder' + (complete ? ' is-complete' : ''), 'data-built': String(built) });
        if (complete) {
          builder.append(h('div', { class: 's1-chartdone' }, h('span', { class: 's1-cdstar', 'aria-hidden': 'true' }, '\u2605'), 'Chart complete!', h('span', { class: 's1-cdstar', 'aria-hidden': 'true' }, '\u2605')));
        } else {
          const W = C.build[built];
          const dots = h('div', { class: 's1-bdots', 'aria-hidden': 'true' });
          for (let i = 0; i < total; i++) dots.append(h('span', { class: 's1-bdot' + (i < built ? ' is-done' : '') + (i === built ? ' is-now' : '') }));
          const slot = h('span', { class: 's1-bslot', 'data-len': String(W.team.length), 'aria-label': 'empty sound spot' });
          const frame = h('div', { class: 's1-bframe' },
            W.pre ? h('span', { class: 's1-bpart' }, h('span', { class: 's1-glyph' }, W.pre)) : null, slot, W.post ? h('span', { class: 's1-bpart' }, h('span', { class: 's1-glyph' }, W.post)) : null);
          const bt = h('div', { class: 's1-btiles', role: 'group', 'aria-label': 'Sound tiles' });
          let busy = false;
          C.buildTiles.forEach((t) => {
            const right = t === W.team;
            const tile = h('button', { class: 's1-btile' + (right ? ' is-target' : ''), type: 'button', 'data-tile': t, 'aria-label': 'Sound tile ' + t.split('').join(' ') }, h('span', { class: 's1-glyph' }, t));
            tile.addEventListener('click', async () => {
              if (busy) return;
              if (!right) {
                /* Wrong tile: gentle wiggle, nothing is placed, so a misspelled word never shows. */
                tile.classList.remove('is-wrong'); void tile.offsetWidth; tile.classList.add('is-wrong');
                setTimeout(() => tile.classList.remove('is-wrong'), 600);
                Snd.stop(); Snd.play(SFX.tryagain);
                return;
              }
              busy = true;
              Snd.stop();
              /* Gentle chime on its own audio element (fire-and-forget) so it overlaps the snap and never delays Jenny's word.
                 Started inside the tap so phones allow it to play. The shared chime file itself is unchanged. */
              if (SFX.ding) { try { const ch = new Audio(SFX.ding); ch.volume = 0.8; const cp = ch.play(); if (cp && cp.catch) cp.catch(() => {}); } catch (e) { /* chime is optional */ } }
              /* The tile flies up and snaps into the empty sound spot. */
              const fly = tile.cloneNode(true);
              fly.className = 's1-btile s1-fly';
              const a0 = tile.getBoundingClientRect(), b0 = slot.getBoundingClientRect();
              fly.style.left = a0.left + 'px'; fly.style.top = a0.top + 'px';
              fly.style.width = a0.width + 'px'; fly.style.height = a0.height + 'px';
              document.body.append(fly);
              const dx = (b0.left + b0.width / 2) - (a0.left + a0.width / 2);
              const dy = (b0.top + b0.height / 2) - (a0.top + a0.height / 2);
              const sc = Math.min(1, (b0.height * 0.95) / a0.height);
              try {
                await fly.animate([
                  { transform: 'translate(0,0) scale(1)' },
                  { transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 26) + 'px) scale(' + (1 + sc) / 2 + ')' },
                  { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')' }
                ], { duration: 240, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' }).finished;
              } catch (e) { /* animation cancelled */ }
              fly.remove();
              if (!slot.isConnected) return;
              slot.replaceChildren(h('span', { class: 's1-glyph' }, W.team));
              slot.classList.add('is-filled');
              frame.classList.add('is-done');
              bounce2();
              /* IR-153: Jenny reads the finished word ~120 ms after the snap (was 220 ms). */
              await sleepMs(75);
              if (!slot.isConnected) return;
              const wordDone = Snd.play(W.audio);
              const spoken = wordSpoken(wordDone);
              /* IR-153: give kids a quick ~280 ms beat to see the completed word, then hop it into its group
                 while Jenny says it (was: wait for the whole word clip incl. ~1.1 s silent tail + 250 ms). */
              await sleepMs(190);
              if (!frame.isConnected) return;
              /* The finished word hops down into its categorized bucket. */
              const card = makeWord(W);
              const dest = buckets[W.g];
              /* Fill the next empty slot of this word's category in place, so the chart never jumps. */
              const next = dest.querySelector('.s1-wordslot.is-empty');
              if (next) next.replaceWith(card); else dest.append(card);
              dest.querySelectorAll('.s1-wordslot.is-next').forEach((e) => e.classList.remove('is-next'));
              const from = frame.getBoundingClientRect(), to = card.getBoundingClientRect();
              card.classList.add('is-read');
              try {
                await card.animate([
                  { transform: 'translate(' + ((from.left + from.width / 2) - (to.left + to.width / 2)) + 'px,' + ((from.top + from.height / 2) - (to.top + to.height / 2)) + 'px) scale(1.25)', opacity: .2 },
                  { transform: 'translate(0,-8px) scale(1.06)', opacity: 1, offset: .8 },
                  { transform: 'translate(0,0) scale(1)', opacity: 1 }
                ], { duration: 220, easing: 'cubic-bezier(.3,.7,.3,1)' }).finished;
              } catch (e) { /* */ }
              built += 1;
              /* Never move on before Jenny has finished saying the word. */
              await spoken;
              if (built >= total) {
                await sleepMs(80);
                if (view.scr.ok() && beat === 1) { show(); Snd.play(A + 'b2_complete.mp3'); }
                return;
              }
              await sleepMs(35);
              if (view.scr.ok() && beat === 1) show();
            });
            bt.append(tile);
          });
          builder.append(dots, frame, bt);
        }
        body.append(builder);

        const groups = h('div', { class: 's1-groups s1-groups-' + C.groups.length + (complete ? ' is-complete' : '') });
        const buckets = [];
        function makeWord(W) {
          const g = C.groups[W.g];
          const b = h('button', { class: 's1-word is-read', type: 'button', 'data-word': W.word },
            h('span', { class: 's1-wtext' }, ...marked(W.word, W.mark || g.mark || g.team)));
          b.addEventListener('click', () => {
            read[W.word] = 1;
            b.classList.add('is-read', 'is-lit');
            setTimeout(() => b.classList.remove('is-lit'), 900);
            Snd.stop(); Snd.play(W.audio);
          });
          return b;
        }
        C.groups.forEach((g, gi) => {
          const card2 = h('div', { class: 's1-group', 'data-team': g.team, 'data-g': String(gi) });
          card2.append(h('div', { class: 's1-ghead' },
            g.pic ? h('img', { class: 's1-gpic', src: g.pic, alt: '', draggable: 'false' }) : h('span', { class: 's1-gpic s1-gbadge', 'aria-hidden': 'true' }, '\u2605'),
            h('div', { class: 's1-glabel' }, h('span', { class: 's1-gteam' }, g.team), h('span', { class: 's1-gwhere' }, g.where))));
          const wl = h('div', { class: 's1-gwords' });
          /* IR-150: from the start of Beat 2 every category shows one slot per word that belongs in it
             (filled words first, then soft dashed empty word boxes), so kids see how many words go in each box. */
          const mine = C.build.map((W, i) => [W, i]).filter(([W]) => W.g === gi);
          let firstEmpty = true;
          mine.forEach(([W, i]) => {
            if (i < built) { wl.append(makeWord(W)); return; }
            const isNext = !complete && firstEmpty && W === C.build[built];
            firstEmpty = false;
            wl.append(h('span', { class: 's1-wordslot is-empty' + (isNext ? ' is-next' : ''), 'aria-hidden': 'true' }));
          });
          buckets.push(wl);
          card2.append(wl);
          groups.append(card2);
        });
        body.append(groups);
        bounce2 = bounce;
        if (complete) setTimeout(() => { if (view.scr.ok() && beat === 1) pulseNext(); }, 30);
      }

      if (n === 2) {
        const q = C.checks[checkIdx];
        caption = q.kind === 'frame' ? 'Tap the spelling that finishes the word.' : 'Tap the word you hear.';
        const wrap = h('div', { class: 's1-check' });
        const prog = h('div', { class: 's1-cdots', 'aria-hidden': 'true' });
        checkDone.forEach((d, i) => prog.append(h('span', { class: 's1-cdot' + (d ? ' is-done' : '') + (i === checkIdx ? ' is-now' : '') })));
        wrap.append(prog);
        const prompt = h('div', { class: 's1-prompt' });
        const hear = h('button', { class: 's1-replay s1-hear', type: 'button', 'aria-label': 'Hear it again', html: speakerIcon });
        prompt.append(hear);
        let frameSlot = null;
        if (q.kind === 'frame') {
          prompt.append(h('img', { class: 's1-qpic', src: q.pic, alt: q.word, draggable: 'false' }));
          frameSlot = h('span', { class: 's1-slot' }, '');
          prompt.append(h('div', { class: 's1-frame' }, q.before ? h('span', { class: 's1-bpart' }, h('span', { class: 's1-glyph' }, q.before)) : null, frameSlot, q.after ? h('span', { class: 's1-bpart' }, h('span', { class: 's1-glyph' }, q.after)) : null));
          replayList = [A + 'b3_frame.mp3'];
        } else {
          /* IR-153: the direction is spoken once, on the first item only; later items say just the target word. */
          replayList = checkIdx === 0 ? [A + 'b3_listen.mp3', q.audio] : [q.audio];
        }
        hear.addEventListener('click', () => { Snd.unlocked = true; seq(q.kind === 'frame' ? replayList : [q.audio], 200); });
        wrap.append(prompt);
        const row = h('div', { class: 's1-choices', role: 'group', 'aria-label': 'Choices' });
        const opts = q.kind === 'frame' ? q.tiles.map((t) => [t, null]) : q.choices;
        let locked = checkDone[checkIdx];
        opts.forEach(([label, src], i) => {
          const b = h('button', { class: 's1-choice' + (q.kind === 'frame' ? ' is-tile' : ''), type: 'button', 'data-choice': label },
            h('span', { class: 'irnum s1-num', 'aria-hidden': 'true' }, String(i + 1)),
            h('span', { class: 's1-ctext' }, ...(q.kind === 'frame' ? [h('span', { class: 's1-glyph' }, label)] : marked(label, teamOf(label, C)))));
          if (locked && label === q.answer) b.classList.add('is-right');
          b.addEventListener('click', async () => {
            if (locked) { if (src) { Snd.stop(); Snd.play(src); } return; }
            if (label === q.answer) {
              locked = true;
              checkDone[checkIdx] = true;
              b.classList.add('is-right');
              if (frameSlot) { frameSlot.replaceChildren(h('span', { class: 's1-glyph' }, label)); frameSlot.classList.add('is-filled'); }
              bounce();
              prog.children[checkIdx].classList.add('is-done');
              Snd.stop();
              /* IR-150: Jenny says the spoken praise ("Yes. You got it.") only on the first correct check;
                 the 2nd and 3rd correct checks get just the crisp chime plus the word, so it never feels repetitive. */
              const firstPraise = checkDone.filter(Boolean).length === 1;
              /* IR-153: chime, then the word; move on once the word is spoken (skip its ~1.1 s silent tail), then
                 the crisp first-only praise clip audio/stop1/praise_right.mp3 ("Yes, you got it!"). */
              if (SFX.ding) { try { const ch = new Audio(SFX.ding); ch.volume = 0.8; const cp = ch.play(); if (cp && cp.catch) cp.catch(() => {}); } catch (e) {} }
              await wordSpoken(Snd.play(q.audio, { keep: true }));
              if (!view.scr.ok()) return;
              if (firstPraise) { await sleepMs(50); await Snd.play(A + 'praise_right.mp3', { keep: true }); }
              if (!view.scr.ok()) return;
              if (checkIdx < C.checks.length - 1) {
                setTimeout(() => { if (view.scr.ok() && beat === 2) { checkIdx += 1; show(); } }, 140);
              } else {
                finishBar(screen);
                pulseNext();
                setTimeout(() => { if (view.scr.ok()) Snd.play(A + 'fb_done.mp3'); }, 90);
              }
            } else {
              b.classList.add('is-try');
              setTimeout(() => b.classList.remove('is-try'), 600);
              Snd.stop();
              await Snd.seq([SFX.tryagain, A + 'fb_try.mp3'].filter(Boolean), 120);
              if (view.scr.ok()) Snd.seq(q.kind === 'frame' ? [A + 'b3_frame.mp3'] : [q.audio], 200);
            }
          });
          row.append(b);
        });
        wrap.append(row);
        const g = h('div', { class: 's1-checkguides' }, wrap);
        body.append(g);
        if (checkDone.every(Boolean)) finishBar(screen);
      }

      /* Teacher Mode: optional captions, off by default. Student Mode stays voice first. */
      if (teacherOn()) {
        const cap = h('p', { class: 's1-caption', hidden: !capsOn }, caption);
        const tog = h('button', { class: 's1-captog', type: 'button', 'aria-pressed': capsOn ? 'true' : 'false' }, capsOn ? 'Captions on' : 'Captions off');
        tog.addEventListener('click', () => {
          capsOn = !capsOn;
          cap.hidden = !capsOn;
          tog.setAttribute('aria-pressed', capsOn ? 'true' : 'false');
          tog.textContent = capsOn ? 'Captions on' : 'Captions off';
        });
        card.append(h('div', { class: 's1-caprow' }, tog), cap);
      }

      const replayFn = () => (n === 0 && playBeat1 ? playBeat1() : seq(replayList, n === 0 ? C.b1Gap : undefined));
      view.setReplay(replayFn);
      /* IR-154: a small settle pause (~350 ms, was 80 ms) after a Stop 1 beat/slide appears before Jenny starts talking.
         Beat 1's Living Letters start in this same timer, so hop to bump to fuse to word stays synced with the narration. */
      setTimeout(() => {
        if (!view.scr.ok()) return;
        if (n === 0 && liveStart) liveStart();
        if (!(n === 1 && built > 0)) {
          const played = replayFn();
          if (n === 0 && played && played.then) played.then((ok) => { if (ok !== false && view.scr.ok() && beat === 0) pulseNext(); });
        }
      }, C.settleMs != null ? C.settleMs : SETTLE_MS);
      if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
    }

    function teamOf(w, C) {
      const low = w.toLowerCase();
      if (key === 'u11') return 'a';
      if (key === 'u141') {
        if (low.indexOf('augh') >= 0) return 'augh';
        if (low.indexOf('aw') >= 0) return 'aw';
        return 'au';
      }
      const list = (C.matchTeams || C.buildTiles || []).slice().sort((a, b) => b.length - a.length);
      for (let i = 0; i < list.length; i++) {
        const t = list[i];
        const vce = /^([aeiou])_e$/i.exec(t);
        if (vce && new RegExp(vce[1] + '[^aeiou]+e$', 'i').test(low)) return t;
        if (low.indexOf(t.toLowerCase()) >= 0) return t;
      }
      return list[0] || '';
    }

    /* One single bottom row when the check is done: < Back | Review | Start Trail! */
    function finishBar(screen) {
      const nav = screen && screen.querySelector('.u11t-nav');
      if (!nav) return;
      nav.classList.add('s1-navdone');
      const rep = nav.querySelector('.ir-repeat');
      if (rep && !rep.classList.contains('s1-review')) {
        const again = rep.cloneNode(true);
        again.classList.add('s1-review');
        again.setAttribute('aria-label', 'Review');
        const lab = [...again.childNodes].find((c) => c.nodeType === 3 && c.textContent.trim());
        if (lab) lab.textContent = 'Review'; else again.append('Review');
        again.addEventListener('click', () => { Snd.stop(); beat = 0; built = 0; checkIdx = 0; checkDone[0] = checkDone[1] = checkDone[2] = false; show(); });
        rep.replaceWith(again);
      }
      const f = nav.querySelector('.ir-forward');
      if (f) {
        f.classList.add('s1-start');
        f.disabled = false;
        f.setAttribute('aria-label', 'Start Trail!');
        [...f.childNodes].forEach((c) => { if (c.nodeType === 3) c.textContent = ''; });
        f.prepend(document.createTextNode('Start Trail!'));
      }
    }

    function start() {
      Snd.stop();
      if (key === 'u141') {
        /* Same exit as the Unit 14 comic: mark Stop 1 done and go on to Stop 2 (trail/1). */
        let g = [];
        try { const p = JSON.parse(localStorage.getItem('ir_gt_' + L.key + '_prog') || '[]'); if (Array.isArray(p)) g = p; } catch (e) { g = []; }
        if (g.indexOf('meet') < 0 && g.indexOf(0) < 0) { g.push('meet'); try { localStorage.setItem('ir_gt_' + L.key + '_prog', JSON.stringify(g)); } catch (e) { /* ignore */ } }
        location.hash = '#/u' + C.unit + '/' + key + '/trail/1';
        return;
      }
      ctx.next();
    }
    show();
  }

  IR.stop1Direct = { has(key) { return !!LESSONS[key]; }, register(map) { if (map) Object.assign(LESSONS, map); }, open: open };
})();
