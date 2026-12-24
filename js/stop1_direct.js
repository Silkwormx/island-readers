/* IR-149 prototype: Stop 1 Direct Instruction board (I Do, We Do, You Do) for Unit 1 Lesson 1 (u11, Short a)
   and Unit 14 Lesson 1 (u141, aw, au, augh). Replaces the Mission Comic on these two lessons only.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate -8%, pitch +0Hz) for directions and words.
   Isolated sounds ALWAYS play Justine's real recorded clips: audio/phonemes/a.mp3 (short a) and audio/snd/aw.mp3 (/aw/).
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
      keyPic: 'foundation/img/objects/apple.jpg', keyWord: 'apple', keyAudio: 'audio/w_apple.mp3',
      b1: [A + 'b1_u11_a.mp3', SHORT_A, A + 'b1_u11_b.mp3'],
      b1cap: 'Your mission today is this sound: /a/. The letter a says this sound. Tap the big a to hear it again.',
      b2: [A + 'b2_u11.mp3'],
      b2cap: 'Short a can be at the start of a word, or in the middle. Tap each word to read it.',
      groups: [
        { team: 'a', where: 'Start of a word', pic: 'foundation/img/objects/apple.jpg', words: [['at', 'audio/w_at.mp3'], ['am', 'audio/w_am.mp3'], ['ant', 'audio/fw_ant.mp3']] },
        { team: 'a', where: 'Middle of a word', pic: 'img/u1pics/cat.webp', words: [['cat', 'audio/w_cat.mp3'], ['mat', 'audio/w_mat.mp3'], ['map', 'audio/w_map.mp3'], ['fan', 'audio/w_fan.mp3']] }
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
      b1: [A + 'b1_u141_a.mp3', AW, A + 'b1_u141_b.mp3'],
      b1cap: 'Your mission today is this sound: /aw/. This sound can be spelled aw, au, or augh. Tap each tile to hear it again.',
      b2: [A + 'b2_u141.mp3'],
      b2cap: 'Look where each spelling sits. aw goes at the end, or before n or l. au goes at the start or in the middle. augh is a special team. Tap each word to read it.',
      groups: [
        { team: 'aw', where: 'End, or before n or l', pic: 'img/u14pics/paw.webp', words: [['paw', 'audio/w_paw.mp3'], ['claw', 'audio/w_claw.mp3'], ['saw', 'audio/w_saw.mp3'], ['dawn', 'audio/w_dawn.mp3']] },
        { team: 'au', where: 'Start or middle', pic: null, words: [['haul', 'audio/w_haul.mp3'], ['Paul', 'audio/comics/u141/w_paul.mp3'], ['launch', 'audio/w_launch.mp3']] },
        { team: 'augh', where: 'Special team', pic: null, words: [['caught', 'audio/w_caught.mp3'], ['taught', 'audio/w_taught.mp3']] }
      ],
      checks: [
        { kind: 'hear', answer: 'paw', audio: 'audio/w_paw.mp3', choices: [['paw', 'audio/w_paw.mp3'], ['haul', 'audio/w_haul.mp3'], ['caught', 'audio/w_caught.mp3']] },
        { kind: 'hear', answer: 'haul', audio: 'audio/w_haul.mp3', choices: [['claw', 'audio/w_claw.mp3'], ['haul', 'audio/w_haul.mp3'], ['launch', 'audio/w_launch.mp3']] },
        { kind: 'frame', answer: 'aw', before: 'p', after: '', pic: 'img/u14pics/paw.webp', audio: 'audio/w_paw.mp3', word: 'paw', tiles: ['aw', 'au', 'augh'] }
      ]
    }
  };

  const speakerIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function teacherOn() { return !!(document.body && document.body.classList.contains('teacher-mode')); }
  function split(w, team) {
    const i = w.toLowerCase().indexOf(team.toLowerCase());
    if (i < 0) return [w, '', ''];
    return [w.slice(0, i), w.slice(i, i + team.length), w.slice(i + team.length)];
  }
  function marked(w, team) {
    const p = split(w, team);
    return [p[0], h('span', { class: 's1-team' }, p[1]), p[2]];
  }
  function seq(list, gap) { Snd.stop(); return Snd.seq(list.filter(Boolean), gap == null ? 220 : gap); }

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

    function show() {
      const n = beat;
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
        const m = /Stop\s+(\d+)\s+of\s+(\d+)/.exec(pillText.textContent || '');
        const tail = m ? ('Stop ' + m[1] + ' of ' + m[2]) : 'Stop 1';
        pillText.textContent = 'Unit ' + C.unit + ' \u00b7 Lesson 1 \u00b7 ' + C.focus + ' \u00b7 ' + tail;
        pill.setAttribute('aria-label', pillText.textContent);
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
      const guides = h('div', { class: 's1-guides' });
      const frill = h('img', { class: 's1-guide s1-frill', src: 'img/zf/frill-cheer.webp', alt: 'Frill', draggable: 'false' });
      const zip = h('img', { class: 's1-guide s1-zip', src: 'img/zf/zip-cheer.webp', alt: 'Zip', draggable: 'false' });
      function bounce() {
        [frill, zip].forEach((g) => { g.classList.remove('is-bounce'); void g.offsetWidth; g.classList.add('is-bounce'); });
      }

      if (n === 0) {
        replayList = C.b1; caption = C.b1cap;
        const mid = h('div', { class: 's1-meet' });
        const replay = h('button', { class: 's1-replay', type: 'button', 'aria-label': 'Hear the mission again', html: speakerIcon });
        replay.addEventListener('click', () => { Snd.unlocked = true; seq(replayList); });
        const tiles = h('div', { class: 's1-tiles', role: 'group', 'aria-label': 'Sound tiles' });
        C.tiles.forEach((t) => {
          const tile = h('button', { class: 's1-tile' + (tapped[t.t] ? ' is-lit' : ''), type: 'button', 'data-tile': t.t, 'aria-label': 'Sound tile ' + t.label.split('').join(' ') }, t.label);
          tile.addEventListener('click', () => {
            tapped[t.t] = 1;
            tile.classList.add('is-lit', 'is-glow');
            setTimeout(() => tile.classList.remove('is-glow'), 900);
            bounce();
            Snd.stop();
            Snd.play(C.sound); /* Justine's real recorded sound */
          });
          tiles.append(tile);
        });
        const kw = h('button', { class: 's1-keyword', type: 'button', 'aria-label': 'Keyword picture: ' + C.keyWord },
          h('img', { src: C.keyPic, alt: C.keyWord, draggable: 'false' }),
          h('span', { class: 's1-kw-word' }, ...marked(C.keyWord, C.tiles[0].t === 'a' ? 'a' : 'aw')));
        kw.addEventListener('click', () => { Snd.stop(); Snd.seq([C.keyAudio, C.sound], 200); });
        mid.append(replay, tiles, kw);
        guides.append(frill, mid, zip);
        body.append(guides);
      }

      if (n === 1) {
        replayList = C.b2; caption = C.b2cap;
        const groups = h('div', { class: 's1-groups s1-groups-' + C.groups.length });
        C.groups.forEach((g) => {
          const card2 = h('div', { class: 's1-group', 'data-team': g.team });
          card2.append(h('div', { class: 's1-ghead' },
            g.pic ? h('img', { class: 's1-gpic', src: g.pic, alt: '', draggable: 'false' }) : null,
            h('div', { class: 's1-glabel' }, h('span', { class: 's1-gteam' }, g.team), h('span', { class: 's1-gwhere' }, g.where))));
          const wl = h('div', { class: 's1-gwords' });
          g.words.forEach(([w, src]) => {
            const b = h('button', { class: 's1-word' + (read[w] ? ' is-read' : ''), type: 'button', 'data-word': w },
              h('span', { class: 's1-star', 'aria-hidden': 'true' }, '\u2605'),
              h('span', { class: 's1-wtext' }, ...marked(w, g.team)));
            b.addEventListener('click', () => {
              read[w] = 1;
              b.classList.add('is-read', 'is-lit');
              setTimeout(() => b.classList.remove('is-lit'), 900);
              Snd.stop(); Snd.play(src);
            });
            wl.append(b);
          });
          card2.append(wl);
          groups.append(card2);
        });
        body.append(groups);
        const mini = h('div', { class: 's1-miniguides', 'aria-hidden': 'true' },
          h('img', { class: 's1-guide s1-frill', src: 'img/zf/frill-talk.webp', alt: '', draggable: 'false' }),
          h('img', { class: 's1-guide s1-zip', src: 'img/zf/zip-talk.webp', alt: '', draggable: 'false' }));
        body.append(mini);
      }

      if (n === 2) {
        const q = C.checks[checkIdx];
        caption = q.kind === 'frame' ? 'Tap the spelling that finishes the word.' : 'Listen. Tap the word you hear.';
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
          prompt.append(h('div', { class: 's1-frame' }, q.before, frameSlot, q.after));
          replayList = [A + 'b3_frame.mp3'];
        } else {
          replayList = [A + 'b3_listen.mp3', q.audio];
        }
        hear.addEventListener('click', () => { Snd.unlocked = true; seq(q.kind === 'frame' ? replayList : [q.audio], 200); });
        wrap.append(prompt);
        const row = h('div', { class: 's1-choices', role: 'group', 'aria-label': 'Choices' });
        const opts = q.kind === 'frame' ? q.tiles.map((t) => [t, null]) : q.choices;
        let locked = checkDone[checkIdx];
        opts.forEach(([label, src], i) => {
          const b = h('button', { class: 's1-choice' + (q.kind === 'frame' ? ' is-tile' : ''), type: 'button', 'data-choice': label },
            teacherOn() ? h('span', { class: 's1-num', 'aria-hidden': 'true' }, String(i + 1)) : null,
            h('span', { class: 's1-ctext' }, ...(q.kind === 'frame' ? [label] : marked(label, teamOf(label, C)))));
          if (locked && label === q.answer) b.classList.add('is-right');
          b.addEventListener('click', async () => {
            if (locked) { if (src) { Snd.stop(); Snd.play(src); } return; }
            if (label === q.answer) {
              locked = true;
              checkDone[checkIdx] = true;
              b.classList.add('is-right');
              if (frameSlot) { frameSlot.textContent = label; frameSlot.classList.add('is-filled'); }
              bounce();
              prog.children[checkIdx].classList.add('is-done');
              Snd.stop();
              await Snd.seq([SFX.ding, q.audio, A + 'fb_right.mp3'].filter(Boolean), 150);
              if (!view.scr.ok()) return;
              if (checkIdx < C.checks.length - 1) {
                setTimeout(() => { if (view.scr.ok() && beat === 2) { checkIdx += 1; show(); } }, 500);
              } else {
                finishBar(screen);
                setTimeout(() => { if (view.scr.ok()) Snd.play(A + 'fb_done.mp3'); }, 200);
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
        const g = h('div', { class: 's1-checkguides', 'aria-hidden': 'true' }, frill, wrap, zip);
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

      const replayFn = () => seq(replayList);
      view.setReplay(replayFn);
      setTimeout(() => { if (view.scr.ok()) replayFn(); }, 80);
      if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
    }

    function teamOf(w, C) {
      const low = w.toLowerCase();
      if (C.unit === 1) return 'a';
      if (low.indexOf('augh') >= 0) return 'augh';
      if (low.indexOf('aw') >= 0) return 'aw';
      return 'au';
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
        again.addEventListener('click', () => { Snd.stop(); beat = 0; checkIdx = 0; checkDone[0] = checkDone[1] = checkDone[2] = false; show(); });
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

  IR.stop1Direct = { has(key) { return !!LESSONS[key]; }, open: open };
})();
