/* Printable sticker charts for My Progress. One renderer, two data sets. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const h = IR.h;
  const UNIT_NAMES = [null, 'Short Vowels & Floss', 'Blends', 'Digraphs', 'Glued Sounds', 'Silent e', 'Endings', 'Syllables', 'Tricky Sounds', 'Bossy R', 'More Bossy R', 'Long A & E Teams', 'Long O & I Teams', 'The oo Sounds', 'The au Sounds', 'Sliding Vowels', 'Tricky Teams', 'Soft c and g', 'Silent Letters', 'Suffixes', 'Suffix Spelling Rules', 'Prefixes', 'Big Endings'];
  const BRIDGES = [
    'img/sky/bridges/bridge-v1.webp',
    'img/sky/bridges/bridge-v2.webp',
    'img/sky/bridges/bridge-v3.webp',
    'img/sky/bridges/bridge-v4.webp',
    'img/sky/bridges/bridge-v5.webp'
  ];
  const FALLBACK_TEAMS = [
    { n: 1, letters: ['a', 'm', 's', 't'] },
    { n: 2, letters: ['p', 'f', 'i', 'n'] },
    { n: 3, letters: ['o', 'd', 'c', 'u'] },
    { n: 4, letters: ['g', 'b', 'e', 'k'] },
    { n: 5, letters: ['h', 'r', 'l', 'w'] },
    { n: 6, letters: ['j', 'y', 'x', 'q'] },
    { n: 7, letters: ['v', 'z'] }
  ];

  function unitIsland(n) {
    return 'img/sky/stops/u' + String(n).padStart(2, '0') + '.webp';
  }
  function unitStops(from, to) {
    const stops = [];
    for (let n = from; n <= to; n++) {
      stops.push({
        id: 'u' + n,
        kicker: 'Unit ' + n,
        title: UNIT_NAMES[n],
        img: unitIsland(n)
      });
    }
    return stops;
  }
  function foundationTeams() {
    const groups = (IR.letters && IR.letters.GROUPS) || FALLBACK_TEAMS;
    return groups.map((g) => ({
      id: 'g' + g.n,
      n: g.n,
      kicker: 'Team ' + g.n,
      title: g.letters.join(' '),
      letters: g.letters.slice()
    }));
  }
  function chartSpec(kind) {
    if (kind === 'foundations') {
      return {
        kind: 'foundations',
        layout: 'train',
        heading: 'Foundations',
        sub: 'Island Readers',
        teams: foundationTeams()
      };
    }
    return {
      kind: 'units',
      layout: 'columns',
      heading: 'Island Readers',
      sub: 'Sticker Chart',
      columns: [
        { heading: 'Level 1', stops: unitStops(1, 11) },
        { heading: 'Level 2', stops: unitStops(12, 22) }
      ]
    };
  }

  function sticker() {
    return h('span', { class: 'sc-sticker', 'aria-hidden': 'true' });
  }
  function islandImg(stop) {
    return h('img', { class: 'sc-island', src: stop.img, alt: '', width: 220, height: 240 });
  }
  function bridgeImg(i, extra) {
    return h('img', {
      class: 'sc-bridge' + (extra ? ' ' + extra : ''),
      src: BRIDGES[i % BRIDGES.length],
      alt: '',
      'aria-hidden': 'true'
    });
  }
  function stopBlock(stop) {
    return h('div', { class: 'sc-stop', 'data-stop': stop.id },
      islandImg(stop),
      h('div', { class: 'sc-copy' },
        h('b', { class: 'sc-kicker' }, stop.kicker),
        h('span', { class: 'sc-title' }, stop.title)),
      sticker());
  }
  function column(col) {
    const bits = [h('h2', { class: 'sc-colhead' }, col.heading)];
    col.stops.forEach((stop, i) => {
      bits.push(stopBlock(stop));
      if (i < col.stops.length - 1) bits.push(bridgeImg(i));
    });
    return h('section', { class: 'sc-col', 'data-col': col.heading }, ...bits);
  }
  function letterSpot(letter) {
    return h('div', { class: 'sc-letterspot', 'data-letter': letter },
      h('span', { class: 'sc-letter' }, letter),
      sticker());
  }
  function trainCart(team) {
    return h('div', { class: 'sc-cart', 'data-team': String(team.n), 'data-letters': team.letters.join('') },
      h('b', { class: 'sc-cartteam' }, team.kicker),
      h('div', { class: 'sc-lettergrid' }, ...team.letters.map(letterSpot)),
      h('span', { class: 'sc-wheel sc-wheel-l', 'aria-hidden': 'true' }),
      h('span', { class: 'sc-wheel sc-wheel-r', 'aria-hidden': 'true' }));
  }
  function trainEngine() {
    return h('div', { class: 'sc-engine', 'data-engine': '1' },
      h('img', { class: 'sc-zip', src: 'img/zipA.webp', alt: '', width: 180, height: 220 }),
      h('span', { class: 'sc-stack', 'aria-hidden': 'true' }),
      h('span', { class: 'sc-wheel sc-wheel-l', 'aria-hidden': 'true' }),
      h('span', { class: 'sc-wheel sc-wheel-r', 'aria-hidden': 'true' }));
  }
  function coupling() {
    return h('span', { class: 'sc-couple', 'aria-hidden': 'true' });
  }
  function trainLine(teams) {
    const bits = [trainEngine(), coupling()];
    teams.forEach((team, i) => {
      bits.push(trainCart(team));
      if (i < teams.length - 1) bits.push(coupling());
    });
    return h('div', { class: 'sc-trainline' }, ...bits);
  }
  function bookmarkBack() {
    /* Printed upside down, not mirrored. Folding the back panel behind the front
       and turning the bookmark over along the long edge brings this panel upright. */
    return h('div', { class: 'sc-bm-back' },
      h('div', { class: 'sc-bm-backinner' },
        h('p', { class: 'sc-bm-brand' }, 'Island Readers'),
        h('p', { class: 'sc-bm-title' }, 'Foundations'),
        h('p', { class: 'sc-name' }, 'Name ', h('span', { class: 'sc-nameline' }, '\u00a0'))));
  }
  function bookmark(teams, n) {
    return h('section', { class: 'sc-bookmark', 'data-bookmark': String(n) },
      h('div', { class: 'sc-bm-front' }, trainLine(teams)),
      h('div', { class: 'sc-fold' }, h('span', null, 'fold')),
      bookmarkBack());
  }
  function bookmarkSheet(teams) {
    return h('div', { class: 'sc-bookmarks' },
      bookmark(teams, 1),
      h('div', { class: 'sc-cut' }, h('span', null, 'cut')),
      bookmark(teams, 2));
  }
  function buildStickerChart(kind) {
    const spec = chartSpec(kind);
    if (spec.layout === 'train') {
      return h('div', {
        id: 'sticker-print',
        class: 'stickerchart sc-foundations',
        'data-chart': 'foundations'
      }, bookmarkSheet(spec.teams));
    }
    const head = h('header', { class: 'sc-head' },
      h('div', { class: 'sc-brand' },
        h('p', { class: 'sc-kickerhead' }, spec.sub),
        h('h1', { class: 'sc-heading' }, spec.heading)),
      h('p', { class: 'sc-name' }, 'Name ', h('span', { class: 'sc-nameline' }, '\u00a0')));
    return h('div', {
      id: 'sticker-print',
      class: 'stickerchart sc-units',
      'data-chart': 'units'
    }, head, h('div', { class: 'sc-cols' }, ...spec.columns.map(column)));
  }

  function waitForImages(root) {
    const imgs = Array.from(root.querySelectorAll('img'));
    return Promise.all(imgs.map((img) => {
      if (img.complete && img.naturalWidth) return Promise.resolve();
      return new Promise((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    }));
  }

  let printing = false;
  function cleanupPrint() {
    printing = false;
    document.documentElement.classList.remove('print-stickers');
    const sheet = document.getElementById('sticker-print');
    if (sheet) sheet.remove();
  }
  function armCleanup() {
    window.addEventListener('afterprint', cleanupPrint, { once: true });
    const mq = window.matchMedia ? window.matchMedia('print') : null;
    /* iPad/iPhone Safari often skip afterprint. The chart stays off-screen, so a late cleanup is safe. */
    const onFocus = () => {
      setTimeout(() => {
        if (printing && !(mq && mq.matches)) cleanupPrint();
      }, 600);
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('afterprint', () => window.removeEventListener('focus', onFocus), { once: true });
  }

  async function printStickerChart(kind) {
    cleanupPrint();
    printing = true;
    const sheet = buildStickerChart(kind === 'foundations' ? 'foundations' : 'units');
    document.documentElement.classList.add('print-stickers');
    document.body.append(sheet);
    try { await waitForImages(sheet); } catch (e) { /* print anyway */ }
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e2) { /* ignore */ }
    }
    armCleanup();
    window.print();
  }

  IR.stickerChart = {
    UNIT_NAMES: UNIT_NAMES,
    chartSpec: chartSpec,
    build: buildStickerChart,
    print: printStickerChart,
    foundationTeams: foundationTeams
  };
  IR.printStickerChart = printStickerChart;
})();
