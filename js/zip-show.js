/* Action scenes for independent lessons.
   Zip (and sometimes Frill) does something different on each step.
   Short prompts rotate with the step. The same scene and the same prompt
   never show twice in a row. Spoken prompts are Frill's recorded line
   (en-US-AriaNeural), from tools/build_foundation_audio.py. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;

  const SCENES = [
    { id: 'listen', src: 'img/zip-show/listen.webp', who: 'Zip', motion: 'tilt', alt: 'Zip holds a hand to his ear' },
    { id: 'point', src: 'img/zip-show/point.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip points at the letter' },
    { id: 'think', src: 'img/zip-show/think.webp', who: 'Zip', motion: 'tilt', alt: 'Zip thinks, finger on his chin' },
    { id: 'cheer', src: 'img/zip-show/cheer.webp', who: 'Zip', motion: 'hop', alt: 'Zip cheers with both arms up' },
    { id: 'dance', src: 'img/zip-show/dance.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip dances' },
    { id: 'surprise', src: 'img/zip-show/surprise.webp', who: 'Zip', motion: 'in', alt: 'Zip looks surprised' },
    { id: 'drum', src: 'img/zip-show/drum.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip drums the sound' },
    { id: 'apple', src: 'img/zip-show/apple.webp', who: 'Zip', motion: 'in', alt: 'Zip bites an apple' },
    { id: 'surf', src: 'img/zip-show/surf.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip surfs a wave' },
    { id: 'dig', src: 'img/zip-show/dig.webp', who: 'Zip', motion: 'in', alt: 'Zip digs in the sand' },
    { id: 'banyan', src: 'img/zip-show/banyan.webp', who: 'Zip', motion: 'in', alt: 'Zip climbs the banyan' },
    { id: 'bell', src: 'img/zip-show/bell.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip rings the bell' },
    { id: 'splash', src: 'img/zip-show/splash.webp', who: 'Zip', motion: 'hop', alt: 'Zip splashes in a tide pool' },
    { id: 'juggle', src: 'img/zip-show/juggle.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip juggles shells' },
    { id: 'shell', src: 'img/zip-show/shell.webp', who: 'Zip', motion: 'in', alt: 'Zip holds up a shell' },
    { id: 'mouth', src: 'img/zip-show/mouth.webp', who: 'Zip', motion: 'tilt', alt: 'Zip points at his mouth' },
    { id: 'wave', src: 'img/zipA.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip waves' },
    /* Frill actions keep the approved v4 B body: upright, wavy skirt foot, calm smile. */
    { id: 'frill-wave', src: 'img/zip-show/frill-wave.webp', who: 'Frill', motion: 'slide', alt: 'Frill waves' },
    { id: 'frill-glide', src: 'img/zip-show/frill-glide.webp', who: 'Frill', motion: 'slide', alt: 'Frill glides on the sand' },
    { id: 'frill-peek', src: 'img/zip-show/frill-peek.webp', who: 'Frill', motion: 'in', alt: 'Frill peeks from behind a rock' },
    { id: 'frill-cheer', src: 'img/zip-show/frill-cheer.webp', who: 'Frill', motion: 'hop', alt: 'Frill cheers' },
    { id: 'frill-shell', src: 'img/zip-show/frill-shell.webp', who: 'Frill', motion: 'in', alt: 'Frill holds a shell' },
    { id: 'frill-highfive', src: 'img/zip-show/frill-highfive.webp', who: 'both', motion: 'hop', alt: 'Zip and Frill high-five' },
    { id: 'mangrove', src: 'img/zip-show/mangrove.webp', who: 'Zip', motion: 'in', alt: 'Zip climbs the mangrove roots' },
    { id: 'snake', src: 'img/zip-show/snake.webp', who: 'Zip', motion: 'wiggle', alt: 'Zip meets a sea snake' },
    { id: 'turtle', src: 'img/zip-show/turtle.webp', who: 'Zip', motion: 'in', alt: 'Zip walks with a sea turtle' }
  ];
  const BY_ID = {};
  SCENES.forEach((scene) => { BY_ID[scene.id] = scene; });
  const FRILL_ACTS = ['frill-wave', 'frill-glide', 'frill-peek', 'frill-cheer', 'frill-shell', 'frill-highfive'];

  const PROMPTS = {
    listen: ['Ears on!', 'Hear this one.', 'Listen close.'],
    say: ['Your turn!', 'Say it with me!', 'You say it.'],
    mouth: ['Watch my mouth', 'Look at the mouth.'],
    find: ['Can you find it?', 'Look for it.', 'Which one?'],
    teach: ['Teach me!', 'Show me.', 'You know this.'],
    cheer: ['Nice!', 'Yes!'],
    blend: ['Blend it fast!', 'Snap them together.', 'Put the sounds together.'],
    think: ['Picture the word.', 'Think of it.'],
    keyword: ['Picture the word.', 'Ears on!', 'Think of it.']
  };
  const POOLS = {
    listen: ['listen', 'drum', 'shell', 'surprise'],
    say: ['point', 'dance', 'mouth', 'wave'],
    mouth: ['mouth', 'point'],
    find: ['dig', 'banyan', 'bell'],
    teach: ['think', 'listen', 'wave'],
    cheer: ['frill-highfive', 'frill-cheer', 'cheer', 'dance'],
    blend: ['juggle', 'drum', 'cheer'],
    think: ['think', 'shell'],
    keyword: ['surf', 'dig', 'banyan', 'bell', 'splash', 'juggle']
  };
  /* One scene per letter so a keyword step can match the sound, and neighbors differ. */
  const LETTER = {
    a: 'apple', m: 'mangrove', s: 'snake', t: 'turtle',
    p: 'splash', f: 'surf', i: 'think', n: 'shell',
    o: 'dig', d: 'banyan', c: 'bell', u: 'juggle',
    g: 'drum', b: 'dance', e: 'surprise', k: 'point',
    h: 'cheer', r: 'listen', l: 'frill-shell', w: 'surf',
    j: 'juggle', y: 'apple', x: 'dig', q: 'think',
    v: 'banyan', z: 'dance'
  };

  let state = blank();
  function blank() { return { scene: '', prompt: '', n: 0, cursor: {} }; }
  function reset() { state = blank(); }

  function planBeat(id) {
    const row = /^([a-z])-(meet|word|silly|turn|pop)$/.exec(id || '');
    if (row) {
      const kind = { meet: 'listen', word: 'keyword', silly: 'say', turn: 'say', pop: 'listen' }[row[2]];
      const hint = { meet: 'Ears on!', word: 'Picture the word.', silly: 'Say it with me!', turn: 'Your turn!', pop: 'Hear this one.' }[row[2]];
      return { kind: kind, key: row[1], hint: hint };
    }
    if (String(id).indexOf('blend') === 0) return { kind: 'blend', key: '', hint: 'Blend it fast!' };
    if (id === 'find') return { kind: 'find', key: '', hint: 'Can you find it?' };
    if (id === 'zip') return { kind: 'teach', key: '', hint: 'Teach me!' };
    if (id === 'review' || id === 'read') return { kind: 'cheer', key: '', hint: 'Nice!' };
    return { kind: 'listen', key: '', hint: 'Ears on!' };
  }

  function take(list, cursorKey, last) {
    const start = state.cursor[cursorKey] || 0;
    for (let i = 0; i < list.length; i++) {
      const item = list[(start + i) % list.length];
      if (item !== last) {
        state.cursor[cursorKey] = (start + i + 1) % list.length;
        return item;
      }
    }
    return list[0];
  }

  function sceneId(opts) {
    const letterScene = opts.kind === 'keyword' && LETTER[opts.key];
    if (letterScene && letterScene !== state.scene) return letterScene;
    if (opts.kind !== 'keyword' && state.n > 0 && state.n % 5 === 4) {
      const frill = take(FRILL_ACTS, 's:frill', state.scene);
      if (frill !== state.scene) return frill;
    }
    const pool = POOLS[opts.kind] || POOLS.listen;
    const id = take(pool, 's:' + opts.kind, state.scene);
    if (id !== state.scene) return id;
    for (let i = 0; i < SCENES.length; i++) {
      if (SCENES[i].id !== state.scene) return SCENES[i].id;
    }
    return id;
  }

  function promptFor(opts) {
    const list = PROMPTS[opts.kind] || PROMPTS.listen;
    if (opts.hint && opts.hint !== state.prompt && list.indexOf(opts.hint) >= 0) return opts.hint;
    return take(list, 'p:' + (opts.kind || 'listen'), state.prompt);
  }

  function pick(opts) {
    opts = opts || {};
    const id = sceneId(opts);
    const scene = BY_ID[id] || SCENES[0];
    const prompt = promptFor(opts);
    const step = state.n;
    state.scene = scene.id;
    state.prompt = prompt;
    state.n += 1;
    const celebrate = scene.motion === 'hop' || scene.id === 'frill-highfive' || scene.id === 'frill-cheer' || scene.id === 'cheer';
    let surprise = '';
    if (!celebrate && scene.who === 'Zip') {
      if (step % 5 === 3) surprise = 'peek';
      else if (step % 5 === 1) surprise = 'shell';
      else if (step % 4 === 2) surprise = 'wag';
    }
    let enter = 'pop';
    if (scene.motion === 'slide' || surprise === 'wag') enter = scene.motion === 'slide' ? 'slide' : 'wag';
    else if (celebrate) enter = 'hop';
    else if (step % 3 === 1) enter = 'slide';
    return {
      id: scene.id,
      src: scene.src,
      pair: scene.pair || '',
      alt: scene.alt,
      who: scene.who,
      motion: scene.motion,
      enter: enter,
      surprise: surprise,
      celebrate: celebrate,
      prompt: prompt
    };
  }

  function speak(text) {
    if (IR.voice && IR.voice.line) IR.voice.line(text, 'Frill');
  }

  function figure(choice) {
    const h = IR.h;
    const who = choice.who === 'both' ? 'Zip and Frill' : choice.who;
    const art = choice.pair
      ? h('span', { class: 'zs-pair' },
        h('img', { class: 'zs-art', src: choice.src, alt: 'Zip' }),
        h('img', { class: 'zs-art', src: choice.pair, alt: 'Frill' }))
      : h('img', { class: 'zs-art', src: choice.src, alt: choice.alt });
    const say = h('button', {
      class: 'zs-say',
      type: 'button',
      'aria-label': who + ' says: ' + choice.prompt,
      onclick: () => speak(choice.prompt)
    }, choice.prompt);
    const extra = [];
    if (choice.surprise === 'peek') extra.push(h('img', { class: 'zs-peekimg', src: 'img/zip-show/frill-peek.webp', alt: '' }));
    if (choice.surprise === 'shell') extra.push(h('span', { class: 'zs-shell', 'aria-hidden': 'true' }));
    if (choice.celebrate) extra.push(h('span', { class: 'zs-bits', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i'), h('i')));
    return h('div', {
      class: 'zs zs-' + (choice.enter || 'pop') + (choice.celebrate ? ' zs-celebrate' : '') + (choice.who === 'Frill' ? ' zs-frill' : ''),
      'data-scene': choice.id,
      'data-prompt': choice.prompt,
      'data-surprise': choice.surprise || ''
    }, art, ...extra, say);
  }

  function retarget(root, opts) {
    const choice = pick(opts);
    if (!root || !root.querySelector) return choice;
    const old = root.querySelector('.zs');
    if (!old) return choice;
    old.replaceWith(figure(choice));
    return choice;
  }

  /* Right-answer celebration shared by the trails, Feed Zip, and lesson games.
     Zip and Frill take turns. The same move never plays twice in a row.
     Spots move around the page (corners, sides, top and bottom edges), never the
     same spot twice in a row, and never over the question, choices or buttons.
     Only every few correct answers (2 or 3), so it stays a small surprise.
     No spoken praise. About a second. Reduced motion keeps a still picture. */
  const CHEERS = [
    { id: 'dance', src: 'img/zip-show/dance.webp', cls: 'zc-dance', who: 'zip' },
    { id: 'spin', src: 'img/zip-show/cheer.webp', cls: 'zc-spin', who: 'zip' },
    { id: 'jump', src: 'img/zip-show/frill-shell.webp', cls: 'zc-jump', who: 'frill' },
    { id: 'wave', src: 'img/zipA.webp', cls: 'zc-wave', who: 'zip' },
    { id: 'surf', src: 'img/zip-show/surf.webp', cls: 'zc-surf', who: 'zip' },
    { id: 'gem', src: 'img/zip-show/frill-cheer.webp', cls: 'zc-gem', who: 'frill' },
    { id: 'peek-l', src: 'img/zip-show/frill-peek.webp', cls: 'zc-peek', who: 'frill' },
    { id: 'peek-r', src: 'img/zip-show/surprise.webp', cls: 'zc-peek', who: 'zip' },
    { id: 'peek-t', src: 'img/zip-show/frill-wave.webp', cls: 'zc-peek', who: 'frill' }
  ];
  /* Corners and edges of the screen. Positions are worked out in pixels at show time. */
  const SPOTS = ['top-left', 'top-right', 'left-mid', 'right-mid', 'bottom-left', 'bottom-right', 'left-upper', 'right-upper', 'left-lower', 'right-lower', 'top-mid-left', 'top-mid-right', 'bottom-mid-left', 'bottom-mid-right'];
  let lastCheer = '';
  let lastSpot = '';
  let rightCount = 0;
  let nextCheerAt = 1;

  function visibleScreens() {
    return [...document.querySelectorAll('.screen')].filter((s) => s.getClientRects().length && getComputedStyle(s).visibility !== 'hidden');
  }
  /* Things the cheer must not cover: choices, buttons, pictures, words, prompts. */
  function blockers() {
    const out = [];
    const sel = 'button, a, input, select, img, svg, canvas, h1, h2, h3, p, b, .ir-wordbox, .u11t-choice, .gt-tile, .gt-bin, [class*="word"], [class*="tile"], [class*="choice"], [class*="pic"], [class*="slot"]';
    [document.body].forEach((s) => {
      s.querySelectorAll(sel).forEach((el) => {
        if (el.closest('.screen') && !el.closest('.screen').getClientRects().length) return;
        if (el.closest('.zc-cheer, .gt-surprise, [aria-hidden="true"], [hidden]')) return;
        const r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) return;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || Number(cs.opacity) === 0) return;
        /* Skip big wrappers that hold other content; their children are checked instead. */
        if (el.querySelector('button, img, .ir-wordbox') && r.width > innerWidth * 0.6) return;
        /* Text lines are often full-width boxes with the words centered. Use the words, not the box. */
        if (/^(P|H1|H2|H3|B)$/.test(el.tagName) && !el.querySelector('img, button, svg')) {
          const rects = textRects(el);
          if (rects.length) { rects.forEach((t) => out.push(t)); return; }
        }
        out.push(r);
      });
    });
    return out;
  }
  function textRects(el) {
    const out = [];
    try {
      const range = document.createRange();
      range.selectNodeContents(el);
      [...range.getClientRects()].forEach((t) => { if (t.width >= 2 && t.height >= 2) out.push(t); });
    } catch (e) { /* fall back to the box */ }
    return out;
  }
  function overlapArea(a, b, pad) {
    const x = Math.min(a.right + pad, b.right) - Math.max(a.left - pad, b.left);
    const y = Math.min(a.bottom + pad, b.bottom) - Math.max(a.top - pad, b.top);
    return x > 0 && y > 0 ? x * y : 0;
  }
  function spotPoint(id, w, h) {
    const vw = innerWidth, vh = innerHeight;
    const m = Math.max(14, Math.round(Math.min(vw, vh) * 0.02)); /* room for spins and tilts */
    const jump = 30; /* room for the hop and sparkles above the picture */
    const top = m + jump + (vh < 520 ? 4 : 0);
    const bottom = vh - h - m;
    const left = m;
    const right = vw - w - m;
    const midY = Math.round((vh - h) / 2);
    const upperY = Math.round(top + (midY - top) * 0.5);
    const lowerY = Math.round(midY + (bottom - midY) * 0.5);
    const qL = Math.round(vw * 0.24 - w / 2);
    const qR = Math.round(vw * 0.76 - w / 2);
    const map = {
      'top-left': [left, top], 'top-right': [right, top],
      'left-mid': [left, midY], 'right-mid': [right, midY],
      'bottom-left': [left, bottom], 'bottom-right': [right, bottom],
      'left-upper': [left, upperY], 'right-upper': [right, upperY],
      'left-lower': [left, lowerY], 'right-lower': [right, lowerY],
      'top-mid-left': [qL, top], 'top-mid-right': [qR, top],
      'bottom-mid-left': [qL, bottom], 'bottom-mid-right': [qR, bottom]
    };
    return map[id];
  }
  function placeCheer(el, size) {
    const blocks = blockers();
    const ids = SPOTS.filter((s) => s !== lastSpot);
    /* Shuffle so the same route does not repeat. */
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
    const overlapAt = (x, y, w, h) => {
      const box = { left: x - 12, top: y - 30, right: x + w + 12, bottom: y + h + 6 };
      let overlap = 0;
      blocks.forEach((b) => { overlap += overlapArea(box, b, 2); });
      return overlap;
    };
    /* Leave room for spins, waves and hops that swing past the box. */
    const ex = 28, et = 32, eb = 12;
    const clampX = (x, w) => Math.max(ex, Math.min(innerWidth - w - ex, x));
    const clampY = (y, h) => Math.max(et, Math.min(innerHeight - h - eb, y));
    /* Try the planned size first, then a little smaller, so small screens still find a clear spot. */
    const scales = [1, 0.86, 0.74, 0.62];
    let pick = null, same = null, fallback = null, fallbackOverlap = Infinity;
    for (const sc of scales) {
      const w = Math.round(size.w * sc), h = Math.round(size.h * sc);
      for (const id of ids) {
        const p = spotPoint(id, w, h);
        const x = clampX(p[0], w), y = clampY(p[1], h);
        const overlap = overlapAt(x, y, w, h);
        if (overlap === 0) { pick = { id, x, y, w, h }; break; }
        if (overlap < fallbackOverlap) { fallbackOverlap = overlap; fallback = { id, x, y, w, h }; }
      }
      if (pick) break;
      /* Grid search for any clear spot near an edge. */
      const cands = [];
      for (let y = et; y <= innerHeight - h - eb; y += 12) {
        for (let x = ex; x <= innerWidth - w - ex; x += 12) {
          const edge = Math.min(x, y, innerWidth - w - x, innerHeight - h - y);
          cands.push({ x, y, edge });
        }
      }
      cands.sort((a, b) => a.edge - b.edge);
      for (const c of cands) {
        const overlap = overlapAt(c.x, c.y, w, h);
        if (overlap === 0) {
          const cx = c.x + w / 2, cy = c.y + h / 2;
          const id = (cy < innerHeight / 3 ? 'top' : cy > innerHeight * 2 / 3 ? 'bottom' : 'mid') + '-' + (cx < innerWidth / 2 ? 'left' : 'right');
          if (id !== lastSpot) { pick = { id, x: c.x, y: c.y, w, h }; break; }
          if (!same) same = { id, x: c.x, y: c.y, w, h };
        } else if (overlap < fallbackOverlap) { fallbackOverlap = overlap; fallback = { id: 'grid', x: c.x, y: c.y, w, h }; }
      }
      if (pick) break;
    }
    const best = pick || same || fallback;
    el.style.width = best.w + 'px';
    el.style.height = best.h + 'px';
    el.style.left = Math.round(best.x) + 'px';
    el.style.top = Math.round(best.y) + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    el.setAttribute('data-spot', best.id);
    lastSpot = best.id;
    return best.id;
  }

  function celebrate(host) {
    if (!host || !host.appendChild) return null;
    document.querySelectorAll('.zc-cheer').forEach((c) => c.remove());
    /* Occasional: one cheer every 2 or 3 correct answers. */
    rightCount += 1;
    if (rightCount < nextCheerAt) return null;
    nextCheerAt = rightCount + 2 + (Math.random() < 0.5 ? 0 : 1);
    let i = Math.floor(Math.random() * CHEERS.length);
    if (CHEERS[i].id === lastCheer) i = (i + 1) % CHEERS.length;
    const move = CHEERS[i];
    lastCheer = move.id;
    const reduce = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.body.classList.contains('calm');
    const spark = !reduce && Math.random() < 0.4;
    const el = IR.h('div', {
      class: 'zc-cheer zc-' + move.who + ' ' + move.cls + (spark ? ' zc-spark' : '') + (reduce ? ' zc-still' : ''),
      'data-cheer': move.id,
      'data-who': move.who,
      'aria-hidden': 'true'
    }, IR.h('img', { src: move.src, alt: '' }));
    if (spark) el.append(IR.h('span', { class: 'zc-bits', 'aria-hidden': 'true' }, IR.h('i'), IR.h('i'), IR.h('i'), IR.h('i')));
    document.body.append(el);
    const small = Math.min(innerWidth, innerHeight);
    const base = Math.max(64, Math.min(100, small * 0.15));
    const px = move.who === 'zip' ? Math.round(base * 1.28) : Math.round(base);
    placeCheer(el, { w: px, h: px });
    setTimeout(() => { if (el.parentNode) el.remove(); }, reduce ? 700 : 1300);
    return move.id;
  }

  IR.zipShow = {
    SCENES: SCENES,
    PROMPTS: PROMPTS,
    LETTER: LETTER,
    reset: reset,
    planBeat: planBeat,
    pick: pick,
    next: pick,
    figure: figure,
    retarget: retarget,
    celebrate: celebrate,
    state: function () { return { scene: state.scene, prompt: state.prompt, n: state.n }; }
  };
})();
