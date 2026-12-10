/* Shared unit landing (IR-33, Dec 2026). The first screen when any unit 1 to 14 opens.
   Approved design "c7": Home pill top left; Slides (teacher only) and Printables pills top right;
   a full-width unit scene with a cream ribbon (bell, "Unit N · Title", sounds, round speaker);
   tappable lesson cards (story scene, number, gems, next-lesson highlight); then a matching
   sea-glass pair: Stories (that unit's Library) and Practice (that unit's review games).
   js/gemtrail.js unitLandingFor() gathers the data and calls IR.unitLanding(app, cfg). */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd } = IR;

  /* A painted scene from each lesson's own story, with Zip and Frill in it. */
  const CARD_ART = {
    u11: 'img/u11_p06.webp',
    u12: 'img/u12_p05.webp',
    u13: 'img/u13_p06.webp',
    u14: 'img/u14_p06.webp',
    u21: 'img/u21_p06.webp',
    u22: 'img/u22_p06.webp',
    u23: 'img/u23_p06.webp',
    u24: 'img/u24_art5.webp',
    u31: 'img/u31_p06.webp',
    u32: 'img/u32_p06.webp',
    u41: 'img/ng_p08.webp',
    u42: 'img/nk_p10.webp',
    u51: 'img/u51g_p8.webp',
    u53: 'img/u53g_p7.webp',
    u61: 'img/u61_p10.webp',
    u62: 'img/u62_p09.webp',
    u63: 'img/u63n_p10.webp',
    u71: 'img/u71_p03.webp',
    u72: 'img/u72_p06.webp',
    u73: 'img/u73_p06.webp',
    u81: 'img/u81_p06.webp',
    u82: 'img/u82_p06.webp',
    u83: 'img/u83_p05.webp',
    u91: 'img/u91_p05.webp',
    u92: 'img/u92_p05.webp',
    u93: 'img/u93_p04.webp',
    u94: 'img/u94_p05.webp',
    u101: 'img/u101_p04.webp',
    u102: 'img/u102_p04.webp',
    u111: 'img/u111_p06.webp',
    u112: 'img/u112_p03.webp',
    u121: 'img/u121_p06.webp',
    u122: 'img/u122_p04.webp',
    u123: 'img/u123_p05.webp',
    u131: 'img/u131_p06.webp',
    u132: 'img/u132_p04.webp',
    u133: 'img/u133_p05.webp',
    u141: 'img/u141_p05.webp',
    u142: 'img/u142_p04.webp',
    u151: 'img/u151_p06.webp',
    u152: 'img/u152_p05.webp',
    u153: 'img/u153_p06.webp',
    u161: 'img/u161_p06.webp',
    u162: 'img/u162_p05.webp',
    u163: 'img/u163_p06.webp',
    u171: 'img/u171_p06.webp',
    u172: 'img/u172_p06.webp',
    u181: 'img/u181_p06.webp',
    u182: 'img/u182_p06.webp',
    u191: 'img/u191_p06.webp',
    u192: 'img/u192_p06.webp',
    u201: 'img/u201_p06.webp',
    u202: 'img/u202_p06.webp',
    u203: 'img/u203_p06.webp',
    u211: 'img/u211_p06.webp',
    u212: 'img/u212_p01.webp',
    u221: 'img/u221_p01.webp',
    u222: 'img/u222_p01.webp',
    u223: 'img/u223_p01.webp'
  };
  /* Story thumbnails for the Stories strip: the story's first page, unless that page has no characters
     (the old orange bell) or is the cat picture. */
  const STORY_THUMB = { u12: null, u14: 'img/u14_p06.webp', u15: 'img/u153_p06.webp', u16: 'img/u163_p06.webp', u17: 'img/u172_p06.webp', u18: 'img/u182_p06.webp', u19: 'img/u192_p06.webp', u20: 'img/u203_p06.webp' };
  const GAME_THUMBS = ['foundation/img/games/build.jpg', 'foundation/img/games/sort.jpg', 'foundation/img/games/hunt.jpg'];
  /* Where each unit scene is cropped on wide screens, so the ribbon sits below Zip's and Frill's faces. */
  const SCENE_POS = { 0: 'center 12%', 2: 'center 62%', 7: 'center 30%', 8: 'center 30%', 9: 'center 10%', 10: 'center 40%', 11: 'center 35%', 12: 'center 35%', 13: 'center 35%', 14: 'center 30%', 15: 'center 28%', 16: 'center 30%', 17: 'center 32%', 18: 'center 18%', 19: 'center 18%', 20: 'center 12%', 21: 'center 22%', 22: 'center 40%' };
  const SCENE_POS_PHONE = { 0: 'center 50%', 7: 'center 12%', 8: 'center 4%', 9: 'center 6%', 10: 'center 20%', 11: 'center 12%', 12: 'center 6%', 13: 'center 10%', 14: 'center 20%', 15: 'center 18%', 16: 'center 16%', 17: 'center 14%', 18: 'center 14%', 19: 'center 14%', 20: 'center 14%', 21: 'center 14%', 22: 'center 14%' };
  /* IR-33: Units 7 to 12 each get their own landing hero (own setting, time of day and Zip and Frill moment).
     The trail keeps its own cheer images; only the landing banner uses these. */
  const HERO = {
    7: 'img/u7-hero.webp', 8: 'img/u8-hero.webp', 9: 'img/u9-hero.webp',
    10: 'img/u10-hero.webp', 11: 'img/u11-hero.webp', 12: 'img/u12-hero.webp',
    0: 'img/f0-hero.webp', 13: 'img/u13-hero.webp', 14: 'img/u14-hero.webp', 15: 'img/u15-hero.webp',
    16: 'img/u16-hero.webp',
    17: 'img/u17-hero.webp',
    18: 'img/u18-hero.webp',
    19: 'img/u19-hero.webp',
    20: 'img/u20-hero.webp',
    21: 'img/u21-hero.webp',
    22: 'img/u22-hero.webp'
  };
  /* Heroes whose picture differs from the trail cheer carry their own alt text. */
  const HERO_ALT = {
    17: 'Zip and Frill skate hand in hand on sparkly ice by the sea, with the dancing prince, two racing mice, and the friendly giant holding his green gem.',
    18: 'Zip holds a crate tied with a neat knot, a wren on his goggles, as Frill gives a thumbs-up; the lamb climbs to the sign while the gnome and the little ghost picnic on the hill.',
    21: 'Zip and Frill open a wooden treasure chest on a sandy beach, under a vine-wrapped wooden arch hung with a row of six bells, red, orange, yellow, green, blue and purple, with a rainbow over the sea.',
    22: 'Zip and Frill stand on a grassy seaside hill under a wooden arch with two gold bells, while golden ribbons swirl and the sun sets over the sea. Frill waves.'
  };

  const NS = 'http://www.w3.org/2000/svg';
  function svg(markup) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = markup;
    return s;
  }
  const ICONS = {
    slides: '<rect x="3.6" y="7.2" width="14.2" height="11.2" rx="1.8" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M7.2 7.2V5.8A1.8 1.8 0 0 1 9 4h10.2A1.8 1.8 0 0 1 21 5.8v9.4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
    print: '<path d="M7 3.5h10v5H7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 9h16v7.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 16.5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 17.5V21h8v-3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',
    speaker: '<path d="M3.5 9.5h4l5-4.2v13.4l-5-4.2h-4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.6 5.9a9 9 0 010 12.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    book: '<path d="M4 5.5C6.5 4 9.5 4 12 5.8 14.5 4 17.5 4 20 5.5V19c-2.5-1.4-5.5-1.4-8 .4-2.5-1.8-5.5-1.8-8-.4z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M12 5.8V19.4" stroke="currentColor" stroke-width="2"/>',
    gamepad: '<rect x="2.4" y="7.8" width="19.2" height="10.4" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.1 11v4.2M6 13.1h4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.15" cy="12.15" r="1.1" fill="currentColor"/><circle cx="17.45" cy="14.2" r="1.1" fill="currentColor"/>'
  };
  /* Unit 21: six solid bells in rainbow order (never a striped bell). */
  const RAIN_BELL_COLORS = ['#d93a2b', '#f08a1c', '#f2c21b', '#2fa84f', '#5fb4ec', '#8e3fc9'];
  const RAIN_BELL_PATH = 'M8 1.2a.85.85 0 0 1 .85.85v.3A4.5 4.5 0 0 1 13.1 6.8v2.2l1.15 1.8H1.75L2.9 9V6.8A4.5 4.5 0 0 1 7.15 2.35v-.3A.85.85 0 0 1 8 1.2z';
  function rainBellsMarkup() {
    let g = '';
    RAIN_BELL_COLORS.forEach((c, i) => {
      g += '<g transform="translate(' + (i * 6.1) + ',0) scale(0.38)"><path fill="' + c + '" stroke="#5a4632" stroke-width=".7" d="' + RAIN_BELL_PATH + '"/><circle cx="8" cy="13.15" r="1.15" fill="' + c + '" stroke="#5a4632" stroke-width=".6"/></g>';
    });
    return g;
  }
  function rainBellsSvg() {
    return '<svg viewBox="0 0 36.6 16" aria-hidden="true">' + rainBellsMarkup() + '</svg>';
  }
  function bellSvg(fill, edge, rainbow) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('aria-hidden', 'true');
    if (rainbow) {
      s.setAttribute('viewBox', '0 0 36.6 16');
      s.innerHTML = rainBellsMarkup();
      return s;
    }
    s.setAttribute('viewBox', '0 0 16 16');
    s.innerHTML = '<path fill="' + fill + '" stroke="' + edge + '" stroke-width=".55" d="M8 1.2a.85.85 0 0 1 .85.85v.3A4.5 4.5 0 0 1 13.1 6.8v2.2l1.15 1.8H1.75L2.9 9V6.8A4.5 4.5 0 0 1 7.15 2.35v-.3A.85.85 0 0 1 8 1.2z"/><circle cx="8" cy="13.15" r="1.15" fill="' + fill + '" stroke="' + edge + '" stroke-width=".45"/>';
    return s;
  }
  function go(href) {
    return () => { if (Snd && Snd.stop) Snd.stop(); location.hash = href; };
  }
  function pill(label, iconName, cls) {
    return h('button', { class: 'ul-pill' + (cls ? ' ' + cls : ''), type: 'button' },
      h('span', { class: 'ico' }, svg(ICONS[iconName])), h('span', null, label));
  }
  /* A pill that opens a short list of links under it (Printables with several files, Slides for every lesson). */
  function popPill(wrapCls, button, items) {
    const wrap = h('div', { class: 'ul-popwrap ' + wrapCls });
    const list = h('div', { class: 'ul-pop', hidden: '' }, ...items);
    button.setAttribute('aria-expanded', 'false');
    function onDoc(e) { if (!wrap.contains(e.target)) setOpen(false); }
    function onKey(e) { if (e.key === 'Escape') setOpen(false); }
    function setOpen(open) {
      list.hidden = !open;
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.classList.toggle('is-open', open);
      document.removeEventListener('click', onDoc);
      document.removeEventListener('keydown', onKey);
      if (open) { document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey); }
    }
    button.addEventListener('click', (e) => { e.stopPropagation(); setOpen(list.hidden); });
    wrap.append(button, list);
    return wrap;
  }
  /* Slides: teacher only. Opens this unit's slideshow list (the Teacher Slides each lesson had before).
     It sits in .teacher-controls, so it is hidden in a student build (no teacher-controls class on <html>). */
  function slidesPill(cfg) {
    const decks = [];
    if (cfg.hub && cfg.hub.slides) decks.push({ title: 'Unit ' + cfg.unit + ' slides', href: cfg.hub.slides });
    cfg.lessons.forEach((L) => { if (L.slides && !decks.some((d) => d.href === L.slides)) decks.push({ title: L.deckLabel || ('Lesson ' + L.n + ' \u00b7 ' + L.title), href: L.slides }); });
    if (!decks.length) return null;
    const btn = pill('Slides', 'slides', 'ul-slides');
    btn.setAttribute('aria-label', 'Slides, this unit\u2019s slideshows');
    if (decks.length === 1) {
      btn.addEventListener('click', go(decks[0].href));
      return h('div', { class: 'ul-popwrap teacher-controls' }, btn);
    }
    return popPill('teacher-controls', btn, decks.map((d) => h('a', { class: 'ul-poplink', href: d.href, onclick: () => { if (Snd && Snd.stop) Snd.stop(); } }, d.title)));
  }
  /* Printables: same files as before (the unit's teacher box). */
  function printPill(cfg) {
    const files = (cfg.hub && cfg.hub.files) || [];
    const btn = pill('Printables', 'print', 'ul-print');
    if (!files.length) {
      btn.disabled = true;
      btn.classList.add('is-soon');
      btn.setAttribute('aria-label', 'Printables. Coming soon');
      return h('div', { class: 'ul-popwrap' }, btn);
    }
    return popPill('', btn, files.map((f) => h('a', { class: 'ul-poplink' + (f.small ? ' tmsmall' : ''), href: f.href, target: '_blank', rel: 'noopener' }, f.title)));
  }
  function lessonArt(L) {
    return L.art || CARD_ART[L.key] || (L.pages && (L.pages[L.pages.length - 1] || L.pages[0])) || 'img/pick_review.webp';
  }
  function storyThumbs(cfg) {
    const out = [];
    cfg.lessons.forEach((L) => {
      const t = Object.prototype.hasOwnProperty.call(STORY_THUMB, L.key) ? STORY_THUMB[L.key] : (L.pages && L.pages[0]);
      if (t && out.indexOf(t) < 0) out.push(t);
    });
    cfg.lessons.forEach((L) => { const a = lessonArt(L); if (out.length < 3 && out.indexOf(a) < 0) out.push(a); });
    return out.slice(0, 3);
  }
  function strip(cls, iconName, title, sub, thumbs, href) {
    const b = h('button', { class: 'ul-strip ' + cls, type: 'button', 'aria-label': title + ', ' + sub },
      h('span', { class: 'ul-strip-ico', 'aria-hidden': 'true' }, svg(ICONS[iconName])),
      h('span', { class: 'ul-strip-txt' }, h('h2', null, title), h('p', null, sub)),
      h('span', { class: 'ul-strip-thumbs', 'aria-hidden': 'true' }, ...thumbs.map((src) => h('img', { src: src, alt: '', loading: 'lazy' }))));
    b.addEventListener('click', () => {
      /* Practice opens this unit's games here. It does not go to the old review layout. */
      if (cls === 'ul-practice') {
        const games = document.querySelector('[data-btn="games"]');
        if (games) { if (Snd && Snd.stop) Snd.stop(); games.click(); return; }
      }
      go(href)();
    });
    return b;
  }

  IR.unitLanding = function (app, cfg) {
    IR.newScreen();
    const u = cfg.unit;
    const gems = cfg.gems || [];
    let next = -1;
    for (let i = 0; i < cfg.lessons.length; i++) { if ((cfg.lessons[i].done || 0) < (cfg.lessons[i].total || 0)) { next = i; break; } }

    const spk = h('button', { class: 'ul-spk', type: 'button', 'aria-label': 'Hear this' }, h('span', { class: 'ico' }, svg(ICONS.speaker)));
    spk.addEventListener('click', () => {
      if (Snd && Snd.stop) Snd.stop();
      const clip = window.IR_LANDING_LINES && window.IR_LANDING_LINES[u];
      if (clip && Snd && Snd.play) Snd.play(clip);
      else if (cfg.say) cfg.say((cfg.kicker || 'Unit ' + u) + '. ' + cfg.name + '.');
    });
    const wide = window.matchMedia && window.matchMedia('(min-width: 801px)').matches;
    const pos = (wide ? SCENE_POS[u] : SCENE_POS_PHONE[u]) || '';
    const banner = h('div', { class: 'ul-banner' },
      h('img', { class: 'ul-scene', src: HERO[u] || cfg.scene, alt: HERO_ALT[u] || cfg.sceneAlt || '', style: pos ? 'object-position:' + pos : null }),
      h('div', { class: 'ul-ribbon' + (String(cfg.sounds || '').length > 34 ? ' is-long' : '') }, spk,
        h('div', { class: 'ul-ribbon-txt' },
          h('h1', null, h('span', { class: 'ul-bell' }, bellSvg(cfg.bell || '#CD7F32', cfg.bellDark || '#5a4632', !!cfg.rainbow)), (cfg.kicker || 'Unit ' + u) + ': ' + cfg.name),
          cfg.sounds ? h('p', null, cfg.sounds) : null)));

    const cards = h('div', { class: 'ul-lessons ul-n' + cfg.lessons.length });
    cfg.lessons.forEach((L, i) => {
      const got = L.done || 0;
      const total = L.total || 0;
      const gemImg = gems.length ? gems[Math.max(0, Math.min(gems.length - 1, got - 1))] : '';
      const card = h('button', {
        class: 'ul-card' + (i === next ? ' is-next' : '') + (total && got >= total ? ' is-done' : ''),
        type: 'button',
        'aria-label': 'Lesson ' + (i + 1) + ', ' + L.title + (L.note ? ', ' + L.note : '') + (total ? ', ' + got + ' of ' + total + ' gems' : '')
      },
        h('span', { class: 'ul-img' }, h('img', { src: lessonArt(L), alt: '', loading: i < 4 ? 'eager' : 'lazy' })),
        h('span', { class: 'ul-body' },
          h('span', { class: 'ul-n' }, String(i + 1)),
          h('span', { class: 'ul-title' }, L.title),
          L.note ? h('span', { class: 'ul-note' }, L.note) : null,
          total ? h('span', { class: 'ul-gems' }, gemImg ? h('img', { src: gemImg, alt: '', class: got ? '' : 'is-dim' }) : null, got + '/' + total) : null));
      card.addEventListener('click', go(L.href));
      cards.append(card);
    });

    const strips = h('div', { class: 'ul-strips' },
      strip('ul-stories', 'book', 'Stories', 'Read the books again', storyThumbs(cfg), cfg.library || '#/library/u' + u),
      strip('ul-practice', 'gamepad', 'Practice', 'Games from every lesson', GAME_THUMBS, cfg.review || '#/u' + u + '/review'));

    const where = (cfg.kicker || (u === 0 ? 'Foundations' : 'Unit ' + u)) + ': ' + cfg.name;
    const side = IR.gemTrail && IR.gemTrail.sidebar ? IR.gemTrail.sidebar(u, null, 'home') : null;
    const screen = h('div', {
      class: 'screen unitlanding ul-u' + u + (side ? ' ul-hasside' : ''),
      style: '--bell:' + (cfg.bell || '#CD7F32') + ';--bellDark:' + (cfg.bellDark || '#7a4413') + ';--bellSoft:' + (cfg.bellSoft || '#f6e3cf')
    },
      side,
      h('div', { class: 'ul-col' },
        h('header', { class: 'ul-top' }, IR.ui.pageNav('#/home'), h('p', { class: 'ul-where' }, where), h('div', { class: 'ul-tools' }, slidesPill(cfg), printPill(cfg))),
        banner,
        h('div', { class: 'ul-main' }, cards, strips)));
    app.append(screen);
    if (IR.teach) IR.teach.sync();
  };
  IR.unitLanding.cardArt = CARD_ART;
})();
