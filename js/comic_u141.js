/* IR-139 prototype: Unit 14 Lesson 1 (u141) Stop 1 as a 6-panel Frill and Zip Mission Comic.
   Only u141 Stop 1 uses it (js/gemtrail.js meet() hands off here). Voice: Edge TTS Jenny (en-US-JennyNeural, rate -8%).
   The /aw/ sound inside the narration is the app's recorded phoneme clip audio/snd/aw.mp3. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd } = IR;
  const A = 'audio/comics/u141/';
  const IMG = 'img/comics/u141/';
  const AW = 'audio/snd/aw.mp3';
  const SFX = (IR.A && IR.A.sfx) || {};
  const TILES = ['aw', 'au', 'augh'];
  const WORDS = ['paw', 'claw', 'haul', 'Paul'];
  /* Panel 3 visual position demo: each tile lights its column, and the spelling pops into its spot in each word. */
  const POS = [
    { tile: 'aw', label: 'End', words: [['p', 'aw', ''], ['cl', 'aw', ''], ['cr', 'aw', 'l']] },
    { tile: 'au', label: 'Middle', words: [['h', 'au', 'l'], ['P', 'au', 'l']] },
    { tile: 'augh', label: 'Special', words: [['c', 'augh', 't'], ['t', 'augh', 't']] }
  ];
  function teamWord(w) {
    const i = w.toLowerCase().indexOf('a');
    const len = w.toLowerCase().slice(i, i + 4) === 'augh' ? 4 : 2;
    return [w.slice(0, i), w.slice(i, i + len), w.slice(i + len)];
  }
  const CHANT = 'A bear with a big paw saw a crab with a claw!';

  function progKey(L) { return 'ir_gt_' + L.key + '_prog'; }
  function markStop1(L) {
    let g = [];
    try { const p = JSON.parse(localStorage.getItem(progKey(L)) || '[]'); if (Array.isArray(p)) g = p; } catch (e) { g = []; }
    if (g.indexOf('meet') < 0 && g.indexOf(0) < 0) { g.push('meet'); try { localStorage.setItem(progKey(L), JSON.stringify(g)); } catch (e) { /* ignore */ } }
  }
  function sparkle(host, n) {
    if (!host || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    for (let i = 0; i < (n || 8); i++) {
      const s = h('i', { class: 'mc-spark', 'aria-hidden': 'true' });
      const a = (i / (n || 8)) * Math.PI * 2;
      s.style.setProperty('--dx', Math.round(Math.cos(a) * 60) + 'px');
      s.style.setProperty('--dy', Math.round(Math.sin(a) * 60) + 'px');
      host.append(s);
      setTimeout(() => s.remove(), 1200);
    }
  }
  const speakerIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function bubble(text, who, cls) {
    return h('div', { class: 'mc-bubble is-' + who + (cls ? ' ' + cls : '') }, text);
  }

  function comic(ctx) {
    const L = ctx.L;
    const kit = IR.gemTrail && IR.gemTrail.kit;
    if (!kit) { ctx.prev(); return; }
    let panel = 0;
    const charged = {};
    const read = {};
    let unlockedSaid = false;
    let chantSpans = [];

    function fwd() { return document.querySelector('.screen.u11trail .ir-forward'); }
    function setNext(on) {
      const f = fwd();
      if (!f) return;
      f.disabled = !on;
      f.classList.toggle('mc-locked', !on);
      f.setAttribute('aria-disabled', on ? 'false' : 'true');
    }
    function playSeq(list) { Snd.stop(); return Snd.seq(list, 160); }

    function show() {
      const n = panel;
      const view = kit.shell(ctx.app, L, {
        title: 'Mission Comic', view: 'comic', count: (n + 1) + ' of 6',
        onNext() {
          if (n === 5) { start(); return; }
          if ((n === 2 && !allCharged()) || (n === 4 && !allRead())) return;
          panel = n + 1; show();
        },
        onBack() { if (n > 0) { panel = n - 1; show(); } else ctx.prev(); }
      });
      view.scr && view.scr.el;
      const screen = ctx.app.querySelector('.screen.u11trail');
      if (screen) screen.classList.add('mc-screen');
      const card = h('div', { class: 'mc-card', 'data-panel': String(n + 1) });
      const art = h('div', { class: 'mc-art' }, h('img', { src: IMG + 'p' + (n + 1) + '.webp', alt: ALT[n], draggable: 'false' }));
      const replay = h('button', { class: 'mc-replay', type: 'button', 'aria-label': 'Replay', html: speakerIcon });
      art.append(replay);
      const dots = h('div', { class: 'mc-dots', 'aria-hidden': 'true' });
      for (let i = 0; i < 6; i++) dots.append(h('span', { class: 'mc-dot' + (i === n ? ' is-on' : '') + (i < n ? ' is-done' : '') }));
      card.append(art);
      const body = h('div', { class: 'mc-body' });
      card.append(body, dots);
      view.stage.append(card);

      let replayFn = () => Snd.play(A + 'p' + (n + 1) + '.mp3');
      const bubbles = BUBBLES[n] || [];
      bubbles.forEach((b) => art.append(bubble(b[0], b[1], b[2])));

      if (n === 2) {
        const row = h('div', { class: 'mc-tiles', role: 'group', 'aria-label': 'Sound tiles' });
        TILES.forEach((t) => {
          const tile = h('button', { class: 'mc-tile' + (charged[t] ? ' is-lit' : ''), type: 'button', 'aria-label': t.split('').join(' ') + ' says aw' }, t);
          tile.addEventListener('click', () => {
            charged[t] = 1;
            tile.classList.add('is-lit');
            sparkle(tile, 8);
            Snd.stop();
            Snd.seq([AW, SFX.tap].filter(Boolean), 60);
            row.dispatchEvent(new CustomEvent('mc-lit', { detail: t }));
            if (allCharged()) {
              row.classList.add('is-charged');
              sparkle(row, 14);
              setNext(true);
              setTimeout(() => { if (view.scr.ok() && allCharged()) playSeq([SFX.ding, A + 'p3_charged.mp3'].filter(Boolean)); }, 650);
            }
          });
          row.append(tile);
        });
        art.append(row);
        const pos = h('div', { class: 'mc-pos', role: 'group', 'aria-label': 'Where each spelling sits' });
        const cols = {};
        POS.forEach((g) => {
          const col = h('div', { class: 'mc-poscol is-' + g.tile + (charged[g.tile] ? ' is-on' : ''), 'data-tile': g.tile });
          col.append(h('div', { class: 'mc-poslabel' }, h('span', { class: 'mc-team' }, g.tile), h('span', { class: 'mc-poswhere' }, g.label)));
          const wl = h('div', { class: 'mc-poswords' });
          g.words.forEach(([a, t, z]) => {
            /* z after aw (crawl, lawn): the l or n pops in and glows right after aw, showing "or before l or n". */
            const tail = z && g.tile === 'aw' ? h('span', { class: 'mc-postail' }, z) : z;
            wl.append(h('span', { class: 'mc-posword' }, a, h('span', { class: 'mc-team mc-posslot' }, t), tail));
          });
          col.append(wl);
          cols[g.tile] = col;
          pos.append(col);
        });
        body.append(pos);
        row.addEventListener('mc-lit', (e) => {
          const col = cols[e.detail];
          if (!col) return;
          col.classList.remove('is-on');
          void col.offsetWidth;
          col.classList.add('is-on', 'is-anim');
          setTimeout(() => col.classList.remove('is-anim'), 2200);
        });
      }

      if (n === 3) {
        const line = h('p', { class: 'mc-chant' });
        chantSpans = [];
        CHANT.split(/(\s+)/).forEach((tok) => {
          if (/^\s+$/.test(tok)) { line.append(tok); return; }
          const clean = tok.toLowerCase().replace(/[^a-z]/g, '');
          const isAw = /aw/.test(clean);
          const sp = h('span', { class: 'mc-cw' + (isAw ? ' is-aw' : '') });
          if (isAw) {
            const i = clean.indexOf('aw');
            sp.append(tok.slice(0, i), h('span', { class: 'mc-team' }, tok.slice(i, i + 2)), tok.slice(i + 2));
            chantSpans.push(sp);
          } else sp.append(tok);
          line.append(sp);
          if (clean === 'saw') line.append(h('br', { class: 'mc-chantbr' }));
        });
        body.append(line);
        const chantBtn = h('button', { class: 'mc-chantbtn', type: 'button' }, h('span', { html: speakerIcon, class: 'mc-chantico' }), 'Chant!');
        chantBtn.addEventListener('click', () => chantPlay());
        body.append(chantBtn);
      }

      if (n === 4) {
        const row = h('div', { class: 'mc-groups', role: 'group', 'aria-label': 'Try it words' });
        const mk = (w) => {
          const [a, t, z] = teamWord(w);
          const b = h('button', { class: 'mc-word' + (read[w] ? ' is-read' : ''), type: 'button' },
            h('span', { class: 'mc-star', 'aria-hidden': 'true' }, '\u2605'),
            h('span', { class: 'mc-wtext' }, a, h('span', { class: 'mc-team' }, t), z));
          b.addEventListener('click', async () => {
            read[w] = 1;
            b.classList.add('is-read', 'is-pop');
            setTimeout(() => b.classList.remove('is-pop'), 500);
            sparkle(b, 6);
            Snd.stop();
            await Snd.seq([A + 'w_' + w.toLowerCase() + '.mp3', SFX.tap].filter(Boolean), 80);
            if (allRead() && !unlockedSaid) {
              unlockedSaid = true;
              setNext(true);
              sparkle(row, 14);
              if (view.scr.ok()) playSeq([SFX.done, A + 'p5_done.mp3'].filter(Boolean));
            } else if (allRead()) setNext(true);
          });
          return b;
        };
        [['aw', 'End', ['paw', 'claw']], ['au', 'Middle', ['haul', 'Paul']]].forEach(([t, label, ws]) => {
          const g = h('div', { class: 'mc-group is-' + t });
          g.append(h('div', { class: 'mc-glabel' }, h('span', { class: 'mc-team' }, t), h('span', { class: 'mc-gwhere' }, label)));
          const wr = h('div', { class: 'mc-gwords' });
          ws.forEach((w) => wr.append(mk(w)));
          g.append(wr);
          row.append(g);
        });
        body.append(row);
      }

      if (n === 5) {
        /* v4: one bottom bar on Panel 6: < Back | Read Again | Start Mission! (no separate button row). */
        const nav = screen && screen.querySelector('.u11t-nav');
        if (nav) {
          nav.classList.add('mc-nav6');
          const rep = nav.querySelector('.ir-repeat');
          if (rep) {
            const again = rep.cloneNode(true); /* drop the shell's audio-repeat handler */
            again.classList.add('mc-again6');
            again.setAttribute('aria-label', 'Read Again');
            const lab = [...again.childNodes].find((c) => c.nodeType === 3 && c.textContent.trim());
            if (lab) lab.textContent = 'Read Again'; else again.append('Read Again');
            again.addEventListener('click', () => { Snd.stop(); panel = 0; show(); });
            rep.replaceWith(again);
          }
          const f6 = nav.querySelector('.ir-forward');
          if (f6) {
            f6.classList.remove('mc-hide');
            f6.classList.add('mc-start6');
            f6.disabled = false;
            f6.setAttribute('aria-label', 'Start Mission!');
            [...f6.childNodes].forEach((c) => { if (c.nodeType === 3) c.textContent = ''; });
            f6.prepend(document.createTextNode('Start Mission!'));
          }
        }
      }

      function chantPlay() {
        Snd.stop();
        chantSpans.forEach((s) => s.classList.remove('is-glow'));
        Snd.play(A + 'p4.mp3');
        chantSpans.forEach((s, i) => setTimeout(() => { if (view.scr.ok()) s.classList.add('is-glow'); }, 1300 + i * 520));
      }
      if (n === 3) replayFn = () => chantPlay();

      replay.addEventListener('click', () => { Snd.unlocked = true; replayFn(); });
      view.setReplay(replayFn);

      /* gates */
      if (n === 2) setNext(allCharged());
      else if (n === 4) setNext(allRead());
      else setNext(true);

      if (n === 3) setTimeout(() => { if (view.scr.ok()) chantPlay(); }, 50);
      else Snd.play(A + 'p' + (n + 1) + '.mp3');
      if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
    }
    function allCharged() { return TILES.every((t) => charged[t]); }
    function allRead() { return WORDS.every((w) => read[w]); }
    function start() {
      Snd.stop();
      markStop1(L);
      location.hash = '#/u' + L.unit + '/' + L.key + '/trail/1';
    }
    show();
  }

  const ALT = [
    'A crab with a big claw holds up the shiny bell key it swiped. Frill and Zip look shocked.',
    'Zip dances and offers the crab a tiny twig. The crab holds the key and is not impressed. Frill facepalms.',
    'Frill and Zip watch a golden swirl of sparkles.',
    'A bear shows its big paw and a crab shows its claw, while Frill and Zip laugh.',
    'Frill and Zip cheer on the beach.',
    'Frill and Zip celebrate with golden sparkles as the crab drops the bell key near the trail bell.'
  ];
  const BUBBLES = [
    [["Hey! That's the bell key!", 'frill', 'b1a'], ['Not again.', 'zip', 'b1b']],
    [['A twig? Pfft.', 'crab', 'b2a'], ['Okay, new plan.', 'zip', 'b2b']],
    [],
    [],
    [['Tap and read!', 'zip', 'b5a']],
    [["Key's back. Let's go!", 'frill', 'b6a']]
  ];

  IR.u141Comic = comic;
})();
