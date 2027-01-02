/* Foundations gem trail (IR-35): the stops that are special to "Learn the letters".
   The engine (js/gemtrail.js) runs every other stop. This file adds three beats through IR.gemTrail.registerPlay:
     fmeet   meet the letters: for each letter a creature + mouth page, then two alliteration pages, each with its own picture
     fsort   first letter sort: a picture and its word, tap the letter it starts with
     fchain  swap a letter: a picture and its word change into another picture and word
   Every item has a picture. The spoken direction plays on the first question only; a right answer moves on by itself.
   Letter sounds come from Justine's recordings through IR.voice.phoneme (silent until a sound is in the app). */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.gemTrail || !IR.gemTrail.registerPlay) return;
  const { h, shuffle, Snd } = IR;
  const K = () => IR.gemTrail.kit;
  const sleep = (ms) => (IR.sleep ? IR.sleep(ms) : Promise.resolve());
  const soon = () => !!(IR.foundationsSoundOff && IR.foundationsSoundOff());

  function pagesOf(L) {
    const out = [];
    L.fmeet.forEach((m) => {
      out.push({ kind: 'letter', m: m });
      /* The silly-sentence intro is said only with the first alliteration. Later ones are just the sentence. */
      m.lines.forEach((ln, i) => out.push({ kind: 'allit', m: m, ln: ln, n: i + 1, intro: i === 0 }));
    });
    return out;
  }
  function funnyLine(m) {
    return m.funny || "Let's practice the sound in silly sentences.";
  }
  /* "Moles make mighty mud mountains." with the first letter of every word colored. */
  function allitLine(text, id) {
    const box = h('span', { class: 'ft-sentence-in' });
    String(text).split(/(\s+)/).forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { box.append(tok); return; }
      const at = tok.search(/[A-Za-z]/);
      if (at >= 0 && tok[at].toLowerCase() === id) {
        box.append(tok.slice(0, at), h('span', { class: 'ft-hit', style: 'color:' + K().FOCUS }, tok[at]), tok.slice(at + 1));
      } else box.append(tok);
    });
    return box;
  }

  function lineClip(text) {
    const key = String(text).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
    return (window.IR_GT_LINES && IR_GT_LINES[key]) || (window.IR_U11_LINES && IR_U11_LINES[key]) || '';
  }
  function sayTimed(text, onTime) {
    const clip = lineClip(text);
    if (clip) return Snd.play(clip, onTime ? { onTime: onTime } : undefined);
    return K().sayText(text);
  }

  function fmeet(ctx) {
    const L = ctx.L;
    const k = K();
    const pages = pagesOf(L);
    let n = 0;
    let raDone = false;
    let meetGen = 0;
    function show() {
      if (n >= pages.length) {
        /* IR-132: Kid Mode read-aloud mic check on this team's words (Foundations Stop 1 teaches letters). */
        const raWords = (L.bellWords || []).filter((w) => /^[A-Za-z]+$/.test(String(w))).slice(0, 4);
        if (!raDone && raWords.length && IR.readAloud && IR.readAloud.enabled()) {
          raDone = true;
          const view = k.shell(ctx.app, L, {
            title: k.stopName(L, 0), view: 'readaloud', count: '',
            onNext() { ctx.next(); }, onBack() { n = Math.max(0, pages.length - 1); show(); }
          });
          IR.readAloud.step(view, raWords, () => ctx.next());
          return;
        }
        ctx.next(); return;
      }
      const pg = pages[n];
      const m = pg.m;
      const view = k.shell(ctx.app, L, {
        title: k.stopName(L, 0), view: 'fmeet', count: (n + 1) + ' of ' + pages.length,
        onNext() { n++; show(); }, onBack() { if (n > 0) { n--; show(); } else ctx.prev(); }
      });
      let play;
      if (pg.kind === 'letter') {
        const hearLetter = () => { Snd.stop(); IR.voice.phoneme(m.id); };
        const chip = h('button', { class: 'ft-sound', type: 'button', 'aria-label': 'Hear the sound of ' + m.id },
          h('b', null, '/' + m.id + '/'), soon() ? h('span', { class: 'ft-soon' }, 'Sound coming soon') : null);
        chip.addEventListener('click', hearLetter);
        const big = h('button', { class: 'ft-biglet', type: 'button', style: 'color:' + k.FOCUS, 'aria-label': 'Hear the sound of big ' + m.id.toUpperCase() }, m.id.toUpperCase());
        const little = h('button', { class: 'ft-biglet', type: 'button', 'aria-label': 'Hear the sound of little ' + m.id }, m.id);
        big.addEventListener('click', hearLetter);
        little.addEventListener('click', hearLetter);
        const card = h('div', { class: 'u11t-card ft-card ft-letter', 'data-stage': 'letter' },
          h('p', { class: 'ft-big ft-pair' }, big, h('span', { class: 'ft-and' }, 'and'), little),
          h('p', { class: 'ft-sayline' }, m.say),
          h('div', { class: 'ft-row' },
            h('figure', { class: 'ft-fig ft-fig-key' }, h('img', { class: 'ft-creature', src: m.art, alt: m.name }), h('figcaption', null, m.name)),
            h('figure', { class: 'ft-fig ft-fig-mouth' }, h('img', { class: 'ft-mouth', src: m.mouth, alt: 'A mouth saying ' + m.id }), h('figcaption', null, m.tip))),
          chip);
        view.stage.append(card);
        const setStage = (stage) => { if (card.isConnected) card.setAttribute('data-stage', stage); };
        /* The clip says "this sound", then Justine's recording plays the real sound.
           Letter, keyword picture, then mouth and sound cue light in that order. */
        play = () => {
          const gen = ++meetGen;
          if (!startGen.n) startGen.n = gen;
          const live = () => gen === meetGen && view.scr.ok() && card.isConnected;
          setStage('letter');
          return sayTimed(m.say, (t) => { if (live() && t >= 2.70) setStage('picture'); })
            .then(() => {
              if (!live()) return null;
              setStage('picture');
              return sleep(320);
            })
            .then(() => {
              if (!live()) return null;
              setStage('sound');
              return IR.voice.phoneme(m.id);
            })
            .then(() => (live() ? sleep(250) : null))
            .then(() => {
              if (!live()) return null;
              setStage('tip');
              return sayTimed(m.tipLine);
            });
        };
      } else {
        const intro = pg.intro ? funnyLine(m) : '';
        view.stage.append(h('div', { class: 'u11t-card ft-card ft-allit' + (intro ? ' ft-allit-first' : '') },
          h('div', { class: 'ft-allit-pic' },
            h('img', { class: 'ft-allit-img', src: pg.ln.img, alt: pg.ln.text }),
            h('span', { class: 'ft-chip', 'aria-hidden': 'true' }, m.big)),
          h('p', { class: 'ft-sentence' }, allitLine(pg.ln.text, m.id))));
        const sentence = () => (pg.ln.say ? Snd.play(pg.ln.say) : k.sayText(pg.ln.text));
        /* IR-88: the short intro, then straight into the sentence. Only the first alliteration of each letter. */
        play = () => intro
          ? k.sayText(intro).then(() => (view.scr.ok() ? sleep(150) : null))
            .then(() => (view.scr.ok() ? sentence() : null))
          : sentence();
      }
      /* Do not call the same play() used for Repeat in this turn: the opening tap
         can also hit Repeat and start a second copy (an echo). */
      view.setReplay(() => { Snd.stop(); return play(); });
      const startGen = { n: 0 };
      const start = IR.startPageAudio ? IR.startPageAudio(play)
        : (Snd.stop(), (IR.afterOpenTap || ((fn) => Promise.resolve(fn())))(() => (view.scr.ok() ? play() : false)));
      Promise.resolve(start).then(() => {
        if (!view.scr.ok()) return;
        /* Repeat starts a newer play. Do not let the stopped first play turn the page. */
        if (pg.kind === 'letter' && startGen.n && startGen.n !== meetGen) return;
        view.glowNext();
        view.auto(520, () => { n++; show(); });
      });
    }
    show();
  }

  function fsort(ctx) {
    const L = ctx.L;
    const k = K();
    const bins = L.bins.slice(0, 4);
    /* Mixed review (all teams): each round shows the right letter plus three letters from other teams. */
    const binsFor = (item) => {
      if (!L.mixSort) return bins;
      const all = L.bins.map((b) => b.id).filter((id) => id !== item.answer);
      return shuffle([item.answer].concat(shuffle(all).slice(0, 3))).map((id) => ({ id: id, label: id }));
    };
    const items = shuffle(L.fsort.slice()).map((s) => ({ answer: s.bin, word: s.word }));
    k.playRounds(ctx, {
      title: L.mixSort ? 'First letter sort' : k.stopName(L, 4), view: 'fsort', items: items,
      instr() { return L.sortPrompt; },
      itemSay(item) { return k.sayText(item.word); },
      after(item) { return k.sayText(item.word); },
      hint(item) { return k.cueWord(item.word); },
      hintText(item) { return item.word; },
      yesText(item) { return item.word; },
      render(item, status, hit) {
        const row = h('div', { class: 'gt-bins ft-bins' });
        binsFor(item).forEach((bn, i) => {
          const b = h('button', { class: 'u11t-choice gt-bin', type: 'button', 'data-w': bn.id, 'aria-label': (i + 1) + '. ' + bn.label }, k.badge(i + 1), h('span', { class: 'gt-chunk' }, bn.label));
          b.addEventListener('click', () => { if (bn.id === item.answer && wordEl) wordEl.replaceChildren(k.wordNode(item.word, L)); hit(bn.id === item.answer, b); });
          row.append(b);
        });
        const wordRow = IR.wordBoxes([item.word], { node: (w) => k.wordNode(w, L, { plain: true }), onTap: () => { Snd.stop(); k.sayText(item.word); } });
        const wordEl = wordRow.querySelector('.ir-wordbox');
        return h('div', { class: 'u11t-card gt-sortcard ft-sortcard' },
          k.pic(item.word, 'u11t-pic u11t-bigpic ft-sortpic'),
          h('div', { class: 'u11t-ask' }, k.speakerBtn(() => k.sayText(item.word), 'Hear the word'), wordRow),
          h('p', { class: 'u11t-prompt' }, L.sortPrompt),
          row, status);
      }
    });
  }

  function fchain(ctx) {
    const L = ctx.L;
    const k = K();
    const pool = Array.from(new Set(L.swaps.map((s) => s.to).concat(L.swaps.map((s) => s.from))));
    const items = L.swaps.map((s) => ({ from: s.from, line: s.line, answer: s.to,
      choices: shuffle([s.to].concat(shuffle(pool.filter((w) => w !== s.to && w !== s.from)).slice(0, 2))) }));
    k.playRounds(ctx, {
      title: 'Swap a letter', view: 'fchain', items: items,
      speak(item, first) { return first ? k.sayText('Change one letter.').then(() => k.sayText(item.line)) : k.sayText(item.line); },
      render(item, status, hit, first) {
        return h('div', { class: 'u11t-card ft-chaincard' },
          k.picSrc(item.from) ? k.pic(item.from, 'u11t-pic ft-chainpic') : null,
          h('div', { class: 'gt-chainfrom ft-chainfrom' },
            h('span', { class: 'gt-chainwas' }, k.wordNode(item.from, L)), h('span', { class: 'gt-arrow', 'aria-hidden': 'true' }, '\u2192'), h('span', { class: 'gt-chainq' }, '?')),
          h('div', { class: 'u11t-ask' }, k.speakerBtn(() => k.sayText(item.line), 'Hear it again'), h('p', { class: 'u11t-prompt' }, (first ? 'Change one letter. ' : '') + item.line)),
          k.choiceRow(L, item.choices, (w, b) => hit(w === item.answer, b), true), status);
      }
    });
  }

  /* #/foundation is now the Foundations landing (seven team cards). The older team pages stay at #/foundation/letters/gN. */
  const prevRoute = IR.foundationRoute;
  IR.foundationRoute = function (hash, app) {
    if (hash === '#/foundation' || hash === '#/foundation/') return IR.gemTrail.route4('#/u0', app);
    return prevRoute ? prevRoute(hash, app) : false;
  };
  /* Match the big letter to the little letter. Choices sit in one row. A tap says the little letter, then the sound. */
  function fcase(ctx) {
    const L = ctx.L;
    const k = K();
    const letters = (L.fmeet || []).map((m) => m.id);
    /* Mixed review (all teams): two letters from each team, so the game stays a short review. */
    const ask = L.mixCase ? (L.mixCaseLetters || letters) : letters;
    const items = shuffle(ask.map((id) => {
      const meta = L.fmeet.filter((m) => m.id === id)[0] || {};
      const wrong = shuffle(letters.filter((x) => x !== id)).slice(0, 2);
      return { id: id, prompt: id.toUpperCase(), answer: id, art: meta.art || '', choices: shuffle([id].concat(wrong)) };
    }));
    const hearBig = (item) => k.sayText('Big ' + item.prompt + '.').then(() => (IR.voice && IR.voice.phoneme ? IR.voice.phoneme(item.id) : null));
    const hearLittle = (id) => k.sayText('Little ' + id + '.').then(() => (IR.voice && IR.voice.phoneme ? IR.voice.phoneme(id) : null));
    k.playRounds(ctx, {
      title: 'Big and little', view: 'fcase', items: items,
      speak(item, first) {
        return first ? k.sayText('Tap the little letter.').then(() => hearBig(item)) : hearBig(item);
      },
      after(item) { return hearLittle(item.answer); },
      hint(item) { return hearLittle(item.answer); },
      hintText(item) { return item.answer; },
      yesText(item) { return item.answer; },
      render(item, status, hit) {
        const row = h('div', { class: 'u11t-choices ft-caserow' });
        item.choices.forEach((ch, i) => {
          const b = h('button', {
            class: 'u11t-choice ft-casebtn', type: 'button', 'data-w': ch,
            'aria-label': (i + 1) + '. little ' + ch
          }, k.badge(i + 1), h('span', { class: 'ft-caselet' }, ch));
          b.addEventListener('click', () => hit(ch === item.answer, b));
          row.append(b);
        });
        const big = h('button', { class: 'ft-bigbtn', type: 'button', 'aria-label': 'Hear big ' + item.prompt },
          h('span', { class: 'ft-biglet', style: 'color:' + k.FOCUS }, item.prompt));
        big.addEventListener('click', () => { Snd.stop(); hearBig(item); });
        return h('div', { class: 'u11t-card ft-card ft-casecard' },
          item.art ? h('img', { class: 'ft-casepic', src: item.art, alt: '' }) : null,
          h('p', { class: 'ft-big ft-pair' }, big),
          h('p', { class: 'u11t-prompt' }, 'Tap the little letter.'),
          row, status);
      }
    });
  }

  IR.gemTrail.registerPlay('fmeet', fmeet);
  IR.gemTrail.registerPlay('fsort', fsort);
  IR.gemTrail.registerPlay('fchain', fchain);
  IR.gemTrail.registerPlay('fcase', fcase);
})();
