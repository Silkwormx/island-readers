/* IR-142: data-driven Stop 1 Frill and Zip Mission Comics for Units 1 to 5, Lesson 1 (u11, u21, u31, u41, u51).
   Generalized from the approved Unit 14 prototype (Draft PR #242). Each comic is one entry in COMICS below.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate -8%, pitch +0Hz). Isolated sounds use the app's recorded phoneme clips. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd } = IR;
  const SFX = (IR.A && IR.A.sfx) || {};

  /* ---------------- comic data ---------------- */
  const COMICS = {
    u11: {
      unit: 1, focus: 'Short a',
      tiles: ['a'],
      demo: [
        { tile: 'a', label: 'Middle', kind: 'slot', words: [['m', 'a', 't'], ['s', 'a', 't'], ['n', 'a', 'p']] }
      ],
      panel4: { kind: 'chant', text: 'A fat cat sat on a mat!', mark: ['a'], brk: 'sat' },
      groups: [
        { team: 'at', where: 'a then t', words: ['mat', 'sat'] },
        { team: 'an', where: 'a then n', words: ['fan', 'pan'] },
        { team: 'ap', where: 'a then p', words: ['map', 'nap'] }
      ],
      mark: 'a',
      bubbles: [
        [["That\u2019s our mat.", 'frill', 'u1b1a'], ['Nom.', 'friend', 'u1b1b']],
        [['A leaf? No.', 'friend', 'u1b2a'], ['Okay, new plan.', 'zip', 'u1b2b']],
        [], [],
        [['Tap and read!', 'zip', 'b5a']],
        [["Mat\u2019s back. Let\u2019s go!", 'frill', 'b6a']]
      ],
      alt: [
        'A chubby pufferfish sits on the picnic mat eating a rice ball while Frill and Zip stare at him.',
        'Zip offers the pufferfish a leaf. The pufferfish says no. Frill is exasperated.',
        'Frill and Zip look up at the open sky.',
        'A fat orange cat sits happily on a straw mat while Frill and Zip laugh.',
        'Frill and Zip cheer on the picnic mat while the pufferfish floats away in the water.',
        'Frill and Zip head up the trail toward the gong, and the pufferfish waves goodbye.'
      ]
    },
    u21: {
      unit: 2, focus: 'L-blends',
      tiles: ['bl', 'cl', 'fl', 'gl', 'pl', 'sl'],
      demo: [
        { tile: 'bl', label: 'Start', kind: 'pair', words: [['', 'bl', 'ot']] },
        { tile: 'cl', label: 'Start', kind: 'pair', words: [['', 'cl', 'ap'], ['', 'cl', 'ip']] },
        { tile: 'fl', label: 'Start', kind: 'pair', words: [['', 'fl', 'ag'], ['', 'fl', 'ip']] },
        { tile: 'gl', label: 'Start', kind: 'pair', words: [['', 'gl', 'ad']] },
        { tile: 'pl', label: 'Start', kind: 'pair', words: [['', 'pl', 'um'], ['', 'pl', 'ug']] },
        { tile: 'sl', label: 'Start', kind: 'pair', words: [['', 'sl', 'ug'], ['', 'sl', 'ip']] }
      ],
      panel4: { kind: 'chant', text: 'Glad clams clap on a flat cliff!', mark: ['bl', 'cl', 'fl', 'gl', 'pl', 'sl'], brk: 'clap' },
      groups: [
        { team: 'fl', where: 'Start', words: ['flag', 'flip'] },
        { team: 'cl', where: 'Start', words: ['clap', 'clip'] },
        { team: 'sl', where: 'Start', words: ['slug', 'slip'] }
      ],
      mark: 'blend',
      bubbles: [
        [['So close.', 'zip', 'u2b1a'], ['Not even close.', 'frill', 'u2b1b']],
        [['It is a leaf, Zip.', 'frill', 'u2b2a']],
        [], [],
        [['Tap and read!', 'zip', 'b5a']],
        [['Flag is up. Go, go!', 'zip', 'b6a']]
      ],
      alt: [
        'Zip jumps for a small red flag snagged high in a palm tree and misses while Frill watches.',
        'Zip pokes at the stuck flag with a long palm leaf that is far too short. Frill facepalms.',
        'Frill and Zip look up at the open sky on the clifftop.',
        'Three little clams clap their shells on a flat rock while Frill and Zip laugh.',
        'The red flag flies on a bamboo pole while Frill and Zip cheer.',
        'Frill and Zip head up the clifftop trail toward the red bell, past the waving flag.'
      ]
    },
    u31: {
      unit: 3, focus: 'sh, ch, th',
      tiles: ['sh', 'ch', 'th'],
      demo: [
        { tile: 'sh', label: 'One sound', kind: 'pair', words: [['', 'sh', 'ip'], ['fi', 'sh', '']] },
        { tile: 'ch', label: 'One sound', kind: 'pair', words: [['', 'ch', 'ip'], ['mu', 'ch', '']] },
        { tile: 'th', label: 'One sound', kind: 'pair', words: [['', 'th', 'in'], ['ma', 'th', '']] }
      ],
      panel4: { kind: 'chant', text: 'A fresh fish flips in a dish!', mark: ['sh', 'ch', 'th'], brk: 'flips' },
      groups: [
        { team: 'sh', where: 'quiet', words: ['ship', 'fish'] },
        { team: 'ch', where: 'quick', words: ['chip', 'chop'] },
        { team: 'th', where: 'tongue out', words: ['thin', 'math'] }
      ],
      mark: 'digraph',
      bubbles: [
        [['Shh. Listen.', 'frill', 'u3b1a']],
        [['LOUDER?', 'zip', 'u3b2a'], ['It said shh. Again.', 'frill', 'u3b2b']],
        [], [],
        [['Tap and read!', 'zip', 'b5a']],
        [['Shh. Mission time.', 'frill', 'b6a']]
      ],
      alt: [
        'Zip holds a big pink conch shell while Frill listens with a finger on her lips, by a red-roofed beach shed.',
        'Zip shouts into the conch shell while Frill covers her ears, unimpressed.',
        'Frill and Zip stand on the beach with a conch shell between them, looking up at the open sky.',
        'Zip sits in a little wooden boat on the sand wearing a paper hat while Frill laughs.',
        'Zip listens quietly to the conch shell while Frill smiles with a finger on her lips.',
        'Frill and Zip head along the beach trail toward the coral shell bell.'
      ]
    },
    u41: {
      unit: 4, focus: 'ng',
      tiles: ['ang', 'ing', 'ong', 'ung'],
      demo: [
        { tile: 'ang', label: 'Glued', kind: 'glue', words: [['b', 'ang', ''], ['s', 'ang', '']] },
        { tile: 'ing', label: 'Glued', kind: 'glue', words: [['k', 'ing', ''], ['r', 'ing', '']] },
        { tile: 'ong', label: 'Glued', kind: 'glue', words: [['s', 'ong', ''], ['l', 'ong', '']] },
        { tile: 'ung', label: 'Glued', kind: 'glue', words: [['h', 'ung', '']] }
      ],
      panel4: { kind: 'chant', text: 'The king sang a long song!', mark: ['ang', 'ing', 'ong', 'ung'], brk: 'sang' },
      groups: [
        { team: 'ang', where: 'Glued', words: ['bang', 'sang'] },
        { team: 'ing', where: 'Glued', words: ['king', 'ring'] },
        { team: 'ong', where: 'Glued', words: ['song', 'long'] },
        { team: 'ung', where: 'Glued', words: ['hung'] }
      ],
      mark: 'ng',
      bubbles: [
        [['The bell is stuck.', 'frill', 'u4b1a'], ['My twigs now.', 'friend', 'u4b1b']],
        [['Banana?', 'zip', 'u4b2a'], ['Nope.', 'friend', 'u4b2b']],
        [], [],
        [['Tap and read!', 'zip', 'b5a']],
        [['Ding! Let\u2019s go!', 'zip', 'b6a']]
      ],
      alt: [
        'A little monkey sits by the big orange bell that hangs from a branch, holding twigs, while Frill and Zip look up.',
        'The monkey stuffs more twigs into the bell while Zip offers a banana and Frill sighs.',
        'Frill and Zip stand by the river, looking up at the open sky.',
        'A happy frog sings beside a small gong while Frill and Zip clap along.',
        'The orange bell is clean again and the monkey holds his twigs while Frill and Zip cheer.',
        'The orange bell rings as Frill and Zip head along the river trail, and the monkey waves.'
      ]
    },
    u51: {
      unit: 5, focus: 'Silent e',
      tiles: ['a_e', 'i_e', 'o_e', 'u_e'],
      demo: [
        { tile: 'a_e', label: 'a says a', kind: 'vce', words: [['cap', 'cape'], ['tap', 'tape']] },
        { tile: 'i_e', label: 'i says i', kind: 'vce', words: [['kit', 'kite'], ['pin', 'pine']] },
        { tile: 'o_e', label: 'o says o', kind: 'vce', words: [['hop', 'hope']] },
        { tile: 'u_e', label: 'u says u', kind: 'vce', words: [['cub', 'cube'], ['tub', 'tube']] }
      ],
      panel4: { kind: 'beat', text: 'Cap is not a cape.', mark: [], vceLine: true },
      groups: [
        { team: 'a_e', where: 'a says a', words: ['cake', 'cape'] },
        { team: 'i_e', where: 'i says i', words: ['kite', 'bike'] },
        { team: 'o_e', where: 'o says o', words: ['bone', 'rope'] },
        { team: 'u_e', where: 'u says u', words: ['cube', 'mule'] }
      ],
      mark: 'vce',
      bubbles: [
        [['I can glide!', 'zip', 'u5b1a'], ['Bold.', 'frill', 'u5b1b']],
        [['Splat.', 'zip', 'u5b2a'], ['My cake.', 'frill', 'u5b2b']],
        [], [],
        [['Tap and read!', 'zip', 'b5a']],
        [['Cape on. Let\u2019s go!', 'zip', 'b6a']]
      ],
      alt: [
        'Zip wears a red cape and poses proudly on a grassy hill.',
        'Zip lands face first in a cake on a picnic mat.',
        'Frill and Zip stand on the beach, looking up at the open sky.',
        'Frill gasps at her squashed cake while Zip sits in it.',
        'Zip sits happily on the picnic mat with cake on his face.',
        'Zip naps in his red cape on the picnic mat while Frill smiles.'
      ]
    }
  };

  /* ---------------- helpers ---------------- */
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
  function bubble(text, who, cls) { return h('div', { class: 'mc-bubble is-' + who + (cls ? ' ' + cls : '') }, text); }
  function tileLabel(t) { return t.replace('_e', ' e').split('').filter((c) => c !== ' ').join(' '); }

  /* Split a word into [before, team, after] for highlighting, by comic type. */
  function splitWord(w, C) {
    const low = w.toLowerCase();
    if (C.mark === 'a') { const i = low.indexOf('a'); return i < 0 ? [w, '', ''] : [w.slice(0, i), w.slice(i, i + 1), w.slice(i + 1)]; }
    if (C.mark === 'blend') return ['', w.slice(0, 2), w.slice(2)];
    if (C.mark === 'digraph') {
      const m = /(sh|ch|th)/.exec(low);
      return m ? [w.slice(0, m.index), w.slice(m.index, m.index + 2), w.slice(m.index + 2)] : [w, '', ''];
    }
    if (C.mark === 'ng') {
      const m = /[aiou]ng/.exec(low);
      return m ? [w.slice(0, m.index), w.slice(m.index, m.index + 3), w.slice(m.index + 3)] : [w, '', ''];
    }
    if (C.mark === 'vce') {
      const m = /([aiou])([^aeiou])e$/.exec(low);
      if (!m) return [w, '', ''];
      return [w.slice(0, m.index), w.slice(m.index, m.index + 1), w.slice(m.index + 1, m.index + 2), w.slice(m.index + 2)];
    }
    return [w, '', ''];
  }
  function markedWord(w, C) {
    const p = splitWord(w, C);
    if (C.mark === 'vce' && p.length === 4) {
      return [p[0], h('span', { class: 'mc-team' }, p[1]), p[2], h('span', { class: 'mc-esilent' }, p[3])];
    }
    return [p[0], h('span', { class: 'mc-team' }, p[1]), p[2]];
  }

  /* ---------------- engine ---------------- */
  function comic(ctx, key, shellFn) {
    const C = COMICS[key];
    const L = ctx.L || { key: key, unit: C.unit };
    const kit = IR.gemTrail && IR.gemTrail.kit;
    const shell = shellFn || (kit && kit.shell);
    if (!C || !shell) { ctx.prev(); return; }
    const A = 'audio/comics/' + key + '/';
    const IMG = 'img/comics/' + key + '/';
    let panel = 0;
    const charged = {};
    const read = {};
    let unlockedSaid = false;
    let chantSpans = [];
    const WORDS = [];
    C.groups.forEach((g) => g.words.forEach((w) => WORDS.push(w)));

    function fwd() { return document.querySelector('.screen.u11trail .ir-forward'); }
    function setNext(on) {
      const f = fwd();
      if (!f) return;
      f.disabled = !on;
      f.classList.toggle('mc-locked', !on);
      f.setAttribute('aria-disabled', on ? 'false' : 'true');
    }
    function playSeq(list) { Snd.stop(); return Snd.seq(list, 160); }
    function allCharged() { return C.tiles.every((t) => charged[t]); }
    function allRead() { return WORDS.every((w) => read[w]); }

    function show() {
      const n = panel;
      const view = shell(ctx.app, L, {
        title: 'Mission Comic', view: 'comic', count: (n + 1) + ' of 6',
        onNext() {
          if (n === 5) { start(); return; }
          if ((n === 2 && !allCharged()) || (n === 4 && !allRead())) return;
          panel = n + 1; show();
        },
        onBack() { if (n > 0) { panel = n - 1; show(); } else ctx.prev(); }
      });
      const screen = ctx.app.querySelector('.screen.u11trail');
      if (screen) screen.classList.add('mc-screen', 'mc-' + key);
      /* Header: unit, lesson number and the lesson's own sound focus go inside the top pill
         ("Unit 1 · Lesson 1 · Short a · Stop 1 of 10").
         No separate focus line above the "Mission Comic" title. */
      const pill = screen && screen.querySelector('.gt-stopmark');
      const pillText = pill && pill.querySelector('.gt-stoptext');
      if (pillText) {
        const m = /Stop\s+(\d+)\s+of\s+(\d+)/.exec(pillText.textContent || '');
        const tail = m ? ('Stop ' + m[1] + ' of ' + m[2]) : 'Stop 1';
        pillText.textContent = 'Unit ' + C.unit + ' \u00b7 Lesson 1 \u00b7 ' + C.focus + ' \u00b7 ' + tail;
        pill.setAttribute('aria-label', pillText.textContent);
        pill.classList.add('mc-pill');
      }
      const where = screen && screen.querySelector('.u11t-top .gt-where');
      if (where) where.remove();
      const p4 = C.panel4 || {};
      const card = h('div', { class: 'mc-card' + (n === 3 && p4.kind !== 'chant' ? ' mc-is-beat' : ''), 'data-panel': String(n + 1) });
      const art = h('div', { class: 'mc-art' }, h('img', { src: IMG + 'p' + (n + 1) + '.webp', alt: C.alt[n], draggable: 'false' }));
      const replay = h('button', { class: 'mc-replay', type: 'button', 'aria-label': 'Replay', html: speakerIcon });
      art.append(replay);
      const dots = h('div', { class: 'mc-dots', 'aria-hidden': 'true' });
      for (let i = 0; i < 6; i++) dots.append(h('span', { class: 'mc-dot' + (i === n ? ' is-on' : '') + (i < n ? ' is-done' : '') }));
      card.append(art);
      const body = h('div', { class: 'mc-body' });
      card.append(body, dots);
      view.stage.append(card);

      let replayFn = () => Snd.play(A + 'p' + (n + 1) + '.mp3');
      (C.bubbles[n] || []).forEach((b) => art.append(bubble(b[0], b[1], b[2])));

      if (n === 2) {
        const row = h('div', { class: 'mc-tiles' + (C.tiles.length > 4 ? ' mc-many' : '') + (C.tiles.length === 1 ? ' mc-one' : ''), role: 'group', 'aria-label': 'Sound tiles' });
        C.tiles.forEach((t) => {
          const tile = h('button', { class: 'mc-tile' + (charged[t] ? ' is-lit' : ''), type: 'button', 'aria-label': tileLabel(t) }, t);
          tile.addEventListener('click', () => {
            charged[t] = 1;
            tile.classList.add('is-lit');
            sparkle(tile, 8);
            Snd.stop();
            Snd.seq([A + 't_' + t.replace('_', '') + '.mp3', SFX.tap].filter(Boolean), 60);
            row.dispatchEvent(new CustomEvent('mc-lit', { detail: t }));
            if (allCharged()) {
              row.classList.add('is-charged');
              sparkle(row, 14);
              setNext(true);
              setTimeout(() => { if (view.scr.ok() && allCharged()) playSeq([SFX.ding, A + 'p3_charged.mp3'].filter(Boolean)); }, 900);
            }
          });
          row.append(tile);
        });
        art.append(row);
        const pos = h('div', { class: 'mc-pos' + (C.demo.length === 4 ? ' mc-cols4' : '') + (C.demo.length > 4 ? ' mc-cols6' : ''), role: 'group', 'aria-label': 'Where the spelling sits' });
        const cols = {};
        C.demo.forEach((g) => {
          const col = h('div', { class: 'mc-poscol is-' + g.kind + (charged[g.tile] ? ' is-on' : ''), 'data-tile': g.tile });
          col.append(h('div', { class: 'mc-poslabel' }, h('span', { class: 'mc-team' }, g.tile), h('span', { class: 'mc-poswhere' }, g.label)));
          const wl = h('div', { class: 'mc-poswords' });
          g.words.forEach((wd) => wl.append(demoWord(g.kind, wd)));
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
          setTimeout(() => col.classList.remove('is-anim'), 2400);
        });
      }

      if (n === 3) {
        const line = h('p', { class: p4.kind === 'chant' ? 'mc-chant' : 'mc-beat' });
        chantSpans = [];
        String(p4.text || '').split(/(\s+)/).forEach((tok) => {
          if (/^\s+$/.test(tok)) { line.append(tok); return; }
          const clean = tok.toLowerCase().replace(/[^a-z]/g, '');
          const parts = splitWord(tok, C);
          const hit = p4.vceLine ? /^(cap|cape)$/.test(clean) : !!(parts[1] && (p4.mark || []).some((m) => C.mark === 'vce' ? /[aiou][^aeiou]e$/.test(clean) : parts[1].toLowerCase() === m || (C.mark === 'a' && m === 'a')));
          const sp = h('span', { class: 'mc-cw' + (hit ? ' is-aw' : '') });
          if (hit && p4.vceLine) {
            /* Minimal pair: the a glows in cap; in cape the a glows and the silent e pops in. */
            if (clean === 'cap') sp.append('c', h('span', { class: 'mc-team mc-beata' }, 'a'), 'p');
            else sp.append('c', h('span', { class: 'mc-team mc-beata' }, 'a'), 'p', h('span', { class: 'mc-esilent mc-beate' }, 'e'));
            chantSpans.push(sp);
          } else if (hit) { markedWord(tok, C).forEach((x) => sp.append(x)); chantSpans.push(sp); } else sp.append(tok);
          line.append(sp);
          if (p4.brk && clean === p4.brk) line.append(h('br', { class: 'mc-chantbr' }));
        });
        body.append(line);
        if (p4.kind === 'chant') {
          const chantBtn = h('button', { class: 'mc-chantbtn', type: 'button' }, h('span', { html: speakerIcon, class: 'mc-chantico' }), 'Chant!');
          chantBtn.addEventListener('click', () => chantPlay());
          body.append(chantBtn);
        }
      }

      if (n === 4) {
        const row = h('div', { class: 'mc-groups' + (C.groups.length === 4 ? ' mc-g4' : '') + (C.groups.length === 3 ? ' mc-g3' : ''), role: 'group', 'aria-label': 'Try it words' });
        C.groups.forEach((g) => {
          const box = h('div', { class: 'mc-group' });
          box.append(h('div', { class: 'mc-glabel' }, h('span', { class: 'mc-team' }, g.team), h('span', { class: 'mc-gwhere' }, g.where)));
          const wr = h('div', { class: 'mc-gwords' });
          g.words.forEach((w) => wr.append(mkWord(w, row, view)));
          box.append(wr);
          row.append(box);
        });
        body.append(row);
      }

      if (n === 5) {
        /* One bottom bar on Panel 6: < Back | Read Again | Start Mission! (no separate button row). */
        const nav = screen && screen.querySelector('.u11t-nav');
        if (nav) {
          nav.classList.add('mc-nav6');
          const rep = nav.querySelector('.ir-repeat');
          if (rep) {
            const again = rep.cloneNode(true);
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
      if (n === 3 && p4.kind === 'chant') replayFn = () => chantPlay();

      replay.addEventListener('click', () => { Snd.unlocked = true; replayFn(); });
      view.setReplay(replayFn);

      if (n === 2) setNext(allCharged());
      else if (n === 4) setNext(allRead());
      else setNext(true);

      if (n === 3 && p4.kind === 'chant') setTimeout(() => { if (view.scr.ok()) chantPlay(); }, 50);
      else Snd.play(A + 'p' + (n + 1) + '.mp3');
      if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
    }

    function mkWord(w, row, view) {
      const b = h('button', { class: 'mc-word' + (read[w] ? ' is-read' : ''), type: 'button' },
        h('span', { class: 'mc-star', 'aria-hidden': 'true' }, '\u2605'),
        h('span', { class: 'mc-wtext' }, ...markedWord(w, C)));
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
    }

    function start() {
      Snd.stop();
      ctx.next();
    }
    show();
  }

  /* Panel 3 demo words */
  function demoWord(kind, wd) {
    if (kind === 'vce') {
      const [shortW, longW] = wd;
      const m = /^(.*?)([aiou])([^aeiou])$/.exec(shortW);
      const short = m ? [m[1], h('span', { class: 'mc-short' }, m[2]), m[3]] : [shortW];
      const lm = /^(.*?)([aiou])([^aeiou])(e)$/.exec(longW);
      const long = lm ? [lm[1], h('span', { class: 'mc-team mc-vbit mc-vlong' }, lm[2]), lm[3], h('span', { class: 'mc-ebit mc-eadd' }, lm[4])] : [longW];
      return h('span', { class: 'mc-posword mc-vce' }, h('span', { class: 'mc-vshort' }, ...short), h('span', { class: 'mc-arrow' }, '\u2192'), h('span', { class: 'mc-vlongw' }, ...long));
    }
    const [a, t, z] = wd;
    if (kind === 'pair') {
      return h('span', { class: 'mc-posword' }, a, h('span', { class: 'mc-team mc-posslot mc-pair' }, h('span', { class: 'mc-pa' }, t[0]), h('span', { class: 'mc-pb' }, t[1])), z);
    }
    if (kind === 'glue') {
      /* The vowel stays visible; n and g pop in and glue together beside it (bang: b + ang). */
      return h('span', { class: 'mc-posword' }, a, h('span', { class: 'mc-team mc-gluev' }, t[0]), h('span', { class: 'mc-team mc-posslot mc-pair mc-glueng' }, h('span', { class: 'mc-pa' }, t[1]), h('span', { class: 'mc-pb' }, t[2])), z);
    }
    return h('span', { class: 'mc-posword' }, a, h('span', { class: 'mc-team mc-posslot' }, t), z);
  }

  IR.missionComics = {
    keys: Object.keys(COMICS),
    has(key) { return !!COMICS[key]; },
    open(ctx, key, shellFn) { comic(ctx, key || (ctx.L && ctx.L.key), shellFn); }
  };
})();
