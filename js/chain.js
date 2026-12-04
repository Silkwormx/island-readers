/* Letter-change word chain, shared by ng, nk, Unit 5, and Unit 6.
   A short worked example comes first (the caller picks words that match the lesson).
   Then each step shows the start word, the sound that changes, and numbered choices. */
(function () {
  'use strict';
  const IR = window.IR;
  const { h, sleep, shuffle, icon, Snd } = IR;

  function changedAt(fromParts, toParts) {
    const n = Math.max(fromParts.length, toParts.length);
    for (let i = 0; i < n; i++) if (fromParts[i] !== toParts[i]) return i;
    return 0;
  }

  function changeSrc(from, to) {
    return 'audio/chg_' + String(from).toLowerCase() + '_' + String(to).toLowerCase() + '.mp3';
  }

  IR.changeLine = function (from, to) {
    return 'Change ' + from + ' to ' + to + '.';
  };
  IR.chainGeneral = function (line) {
    const s = String(line || 'Change one sound.').replace(/\s+to make (a|the) new word\.?$/i, '.');
    return /[.!?]$/.test(s) ? s : s + '.';
  };
  IR.chainInstr = function (line, from, to, first) {
    const specific = IR.changeLine(from, to);
    if (!first) return specific;
    return IR.chainGeneral(line) + ' ' + specific;
  };

  IR.runLetterChain = function (ctx, opts) {
    const words = opts.words || [];
    const split = opts.split;
    const say = opts.say;
    const distractors = opts.distractors || ['a', 'e', 'i', 'o', 'u', 's', 't', 'n', 'p', 'r', 'm', 'd', 'k', 'b', 'h'];
    const model = opts.model || {
      from: 'cap', to: 'cape',
      audioA: 'audio/chain_model_a.mp3',
      audioB: 'audio/chain_model_b.mp3'
    };
    const rule = opts.promptAudio || 'audio/p_chain_rule.mp3';
    let r = 1;
    let token = 0;
    let ruled = false;
    const stage = ctx.stage;
    const line = opts.line || 'Change one letter to make a new word.';
    const steps = Math.max(1, words.length - 1);

    function slotsFor(parts, idx, emptyOk) {
      const n = parts.length;
      const els = [];
      for (let i = 0; i < n; i++) {
        const ch = parts[i] || '';
        els.push(h('span', { class: 'wtile chainslot' + (i === idx ? ' glow' : '') + (ch ? '' : ' empty') }, ch || (emptyOk ? '' : '?')));
      }
      return els;
    }

    async function modelStep() {
      const my = ++token;
      ctx.setInstr(IR.chainGeneral(line), opts.promptKey || null);
      if (ctx.count) ctx.count(0, steps);
      stage.innerHTML = '';
      const a = split(model.from);
      const b = split(model.to);
      const idx = changedAt(a, b);
      const boxes = slotsFor(a, idx, true);
      if (b.length > a.length) boxes.push(h('span', { class: 'wtile chainslot glow empty' }, ''));
      const sayLine = h('p', { class: 'bigprompt' }, 'This is ' + model.from + '.');
      const go = h('button', { class: 'btn big primary', type: 'button' }, 'Your turn', icon('next'));
      go.addEventListener('click', () => { token++; Snd.stop(); round(); });
      const again = h('button', { class: 'btn', type: 'button' }, icon('replay'), 'Watch again');
      again.addEventListener('click', () => { token++; Snd.stop(); modelStep(); });
      stage.append(h('div', { class: 'activity chainact' },
        h('div', { class: 'chainwho' }, h('img', { src: 'img/frill.webp', alt: '' }), h('b', null, 'Frill')),
        sayLine,
        h('p', { class: 'chainfrom' }, model.from),
        h('div', { class: 'chainslots' }, ...boxes),
        h('div', { class: 'row center' }, again, go)));
      ctx.setBack(() => false);
      ctx.setNext(() => { token++; Snd.stop(); round(); return true; });
      if (!ruled) { ruled = true; await IR.sayItem(ctx, rule, null); }
      if (my !== token || !ctx.scr.ok()) return;
      if (model.audioA) await Snd.play(model.audioA);
      if (my !== token || !ctx.scr.ok()) return;
      await sleep(200);
      if (my !== token || !ctx.scr.ok()) return;
      const next = boxes[idx] || boxes[boxes.length - 1];
      if (next) next.classList.add('coach-glow');
      sayLine.textContent = 'Your turn. What changed?';
    }

    function round() {
      if (r >= words.length) { if (ctx.count) ctx.count(steps, steps); ctx.progress(1); ctx.finish(); return; }
      const my = ++token;
      const from = words[r - 1];
      const to = words[r];
      const a = split(from);
      const b = split(to);
      const idx = changedAt(a, b);
      const need = b[idx];
      let misses = 0;
      ctx.progress((r - 1) / steps);
      if (ctx.count) ctx.count(r, steps);
      ctx.setInstr(IR.chainInstr(line, from, to, r === 1 && !opts.skipModel), opts.promptKey || null);
      stage.innerHTML = '';
      const status = h('p', { class: 'status', 'aria-live': 'polite' }, 'The highlighted box is the one that changes.');
      const n = Math.max(a.length, b.length);
      const slotEls = [];
      for (let i = 0; i < n; i++) {
        const ch = a[i] || '';
        slotEls.push(h('span', { class: 'wtile chainslot' + (i === idx ? ' glow' : '') + (ch ? '' : ' empty') }, ch));
      }
      const ending = /^(s|es|ed|ing|ng|nk|sh|ch|th|ck)$/;
      const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
      const graphemes = ending.test(need)
        ? ['s', 'es', 'ed', 'ing', 'ng', 'nk', 'sh', 'ch', 'th'].filter((x) => ending.test(x))
        : letters;
      const others = shuffle(graphemes.filter((x) => x !== need && b.indexOf(x) < 0)).slice(0, 3);
      const clip = changeSrc(from, to);
      const pool = h('div', { class: 'chainopts' });
      const spoken = clip;
      shuffle([need].concat(others)).forEach((t, i) => {
        const btn = h('button', { class: 'wtile chainpick', type: 'button', 'data-t': t, 'aria-label': (i + 1) + ', ' + t },
          IR.numBadge(i + 1), h('span', { class: 'chainletter' }, t));
        btn.addEventListener('pointerup', () => pick(t, btn));
        btn.addEventListener('click', () => pick(t, btn));
        pool.append(btn);
      });
      const again = h('button', { class: 'btn big', type: 'button', onclick: () => Snd.play(spoken, { manual: true }) }, icon('replay'), 'Hear it again');
      stage.append(h('div', { class: 'activity chainact' },
        h('p', { class: 'bigprompt changeline' }, IR.changeLine(from, to)),
        h('p', { class: 'chainfrom' }, from),
        h('div', { class: 'chainslots' }, ...slotEls),
        h('div', { class: 'row center' }, again),
        pool,
        status));
      if (ctx.armReveal) ctx.armReveal(need, (root) => root.querySelector('[data-t="' + String(need).replace(/"/g, '') + '"]'));
      ctx.setBack(() => { if (r > 1) { r--; round(); return true; } modelStep(); return true; });
      ctx.setNext(() => { if (r < words.length - 1) { r++; round(); return true; } return false; });
      if (!ruled) { ruled = true; IR.sayItem(ctx, rule, clip); }
      else Snd.play(clip);

      async function pick(t, btn) {
        if (pool.dataset.lock || my !== token) return;
        if (btn.dataset.hit) return;
        btn.dataset.hit = '1';
        if (t === need) {
          pool.dataset.lock = '1';
          slotEls[idx].textContent = need;
          slotEls[idx].classList.remove('empty');
          slotEls[idx].classList.add('right');
          btn.classList.add('right');
          status.textContent = 'Yes! ' + to;
          if (opts.ding) await opts.ding(to);
          if (!ctx.scr.ok() || my !== token) return;
          r++;
          await sleep(500);
          if (ctx.scr.ok() && my === token) round();
        } else {
          if (ctx.miss) ctx.miss();
          const correct = [...pool.children].find((el) => el.dataset.t === need);
          const stepName = await IR.coachMiss({
            key: 'chain-' + r,
            wrongEl: btn,
            correctEl: correct,
            statusEl: status,
            replay: () => (opts.tryAgain ? opts.tryAgain(to) : say(to))
          });
          btn.dataset.hit = '';
          if (stepName === 'model') IR.againLater(words, r);
        }
      }
    }

    if (opts.skipModel) round();
    else modelStep();
  };
})();
