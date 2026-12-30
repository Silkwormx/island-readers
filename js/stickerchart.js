/* Printable sticker charts for My Progress. One renderer, two data sets. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const h = IR.h;
  const UNIT_NAMES = [null, 'Short Vowels & Floss', 'Blends', 'Digraphs', 'Glued Sounds', 'Silent e', 'Endings', 'Syllables', 'Tricky Sounds', 'Bossy R', 'More Bossy R', 'Long A & E Teams', 'Long O & I Teams', 'The oo Sounds', 'The au Sounds', 'Sliding Vowels', 'Tricky Teams', 'Soft c and g', 'Silent Letters', 'Suffixes', 'Suffix Spelling Rules', 'Prefixes', 'Big Endings'];
  const BRIDGES = [
    'img/print/bridges/bridge-v1.webp',
    'img/print/bridges/bridge-v2.webp',
    'img/print/bridges/bridge-v3.webp',
    'img/print/bridges/bridge-v4.webp',
    'img/print/bridges/bridge-v5.webp'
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
  const CART_COLORS = ['#F6D2C4', '#F8E4B5', '#D7EDC8', '#D3E7F6', '#E5D7F4', '#F7D4E3', '#D4EFEA'];
  const UNIT_MESSAGE = 'Reading is a tough job, and it takes hard work! Just like any job, you can earn things for your work. Talk with your parents about what you can earn for each group of stickers you finish.';
  const UNIT_GROUPS = [
    { level: 1, from: 1, to: 5, half: 'top' },
    { level: 2, from: 12, to: 16, half: 'top' },
    { level: 1, from: 6, to: 11, half: 'bottom' },
    { level: 2, from: 17, to: 22, half: 'bottom' }
  ];

  function unitIsland(n) {
    return 'img/print/stops/u' + String(n).padStart(2, '0') + '.webp';
  }
  function unitStops(from, to) {
    const stops = [];
    for (let n = from; n <= to; n++) {
      stops.push({
        id: 'u' + n,
        n: n,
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
      message: UNIT_MESSAGE,
      columns: [
        { heading: 'Level 1', stops: unitStops(1, 11) },
        { heading: 'Level 2', stops: unitStops(12, 22) }
      ],
      groups: UNIT_GROUPS.map((g) => ({
        level: g.level,
        heading: 'Level ' + g.level,
        from: g.from,
        to: g.to,
        half: g.half,
        prize: 'Big prize for Units ' + g.from + '-' + g.to + ':',
        stops: unitStops(g.from, g.to)
      }))
    };
  }

  function sticker() {
    return h('span', { class: 'sc-sticker', 'aria-hidden': 'true' });
  }
  function stopBlock(stop, index) {
    const side = index % 2 === 0 ? 'l' : 'r';
    return h('div', { class: 'sc-stop sc-side-' + side, 'data-stop': stop.id },
      h('img', { class: 'sc-island', src: stop.img, alt: '', 'data-island': stop.id }),
      h('div', { class: 'sc-copy' },
        h('b', { class: 'sc-kicker' }, stop.kicker),
        h('span', { class: 'sc-title' }, stop.title)),
      sticker());
  }
  function bridgeImg(i) {
    return h('img', {
      class: 'sc-bridge',
      src: BRIDGES[i % BRIDGES.length],
      alt: '',
      'aria-hidden': 'true',
      'data-bridge': String(i)
    });
  }
  function prizeBox(group) {
    const lastLeft = ((group.to - group.from) % 2) === 0;
    return h('div', {
      class: 'sc-prize' + (lastLeft ? ' sc-prize-end-r' : ' sc-prize-end-l'),
      'data-prize': group.from + '-' + group.to
    },
      h('img', { class: 'sc-prizeart', src: 'img/print/chest.webp', alt: '', 'data-prizeart': group.from + '-' + group.to }),
      h('div', { class: 'sc-prizecopy' },
        h('b', { class: 'sc-prizelabel' }, group.prize),
        h('span', { class: 'sc-prizeline', 'aria-hidden': 'true' }, '\u00a0')));
  }
  function groupBox(group) {
    const path = h('div', { class: 'sc-path' });
    group.stops.forEach((stop, i) => {
      path.append(stopBlock(stop, i));
      path.append(bridgeImg(i));
    });
    path.append(prizeBox(group));
    return h('section', {
      class: 'sc-col sc-col-l' + group.level + ' sc-half-' + group.half,
      'data-col': group.heading,
      'data-level': String(group.level),
      'data-range': group.from + '-' + group.to
    },
      h('h2', { class: 'sc-colhead' }, group.heading),
      path);
  }

  function edgeToward(rect, tx, ty, pull, yBias) {
    const cx = (rect.left + rect.right) / 2;
    const cy = (rect.top + rect.bottom) / 2 + (yBias || 0) * rect.height;
    const dx = tx - cx;
    const dy = ty - cy;
    const rx = Math.max(8, rect.width * 0.46);
    const ry = Math.max(8, rect.height * 0.42);
    const scale = 1 / Math.max(0.001, Math.hypot(dx / rx, dy / ry));
    const reach = Math.max(0.62, 1 - pull);
    return { x: cx + dx * scale * reach, y: cy + dy * scale * reach };
  }
  function layoutBridges(root) {
    if (!root) return;
    root.querySelectorAll('.sc-path').forEach((path) => {
      const box = path.getBoundingClientRect();
      if (box.width < 8 || box.height < 8) return;
      const nodes = [...path.querySelectorAll('.sc-island, .sc-prizeart')];
      const bridges = [...path.querySelectorAll('.sc-bridge')];
      bridges.forEach((bridge, i) => {
        const aEl = nodes[i];
        const bEl = nodes[i + 1];
        if (!aEl || !bEl) return;
        const a = aEl.getBoundingClientRect();
        const b = bEl.getBoundingClientRect();
        const toPrize = bEl.classList.contains('sc-prizeart');
        const ac = { x: (a.left + a.right) / 2, y: (a.top + a.bottom) / 2 };
        const bc = { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 };
        let start;
        let end;
        if (toPrize) {
          start = { x: ac.x, y: a.bottom - a.height * 0.04 };
          end = { x: bc.x, y: b.top + 2 };
        } else {
          start = edgeToward(a, bc.x, bc.y, 0.18, 0.22);
          end = edgeToward(b, ac.x, ac.y, 0.18, -0.12);
        }
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const len = Math.max(22, Math.hypot(dx, dy));
        const ang = Math.atan2(dy, dx) * 180 / Math.PI;
        const bh = Math.max(14, Math.min(26, len * 0.16));
        bridge.style.position = 'absolute';
        bridge.style.left = (((start.x - box.left) / box.width) * 100) + '%';
        bridge.style.top = (((start.y - box.top - bh / 2) / box.height) * 100) + '%';
        bridge.style.width = ((len / box.width) * 100) + '%';
        bridge.style.height = ((bh / box.height) * 100) + '%';
        bridge.style.margin = '0';
        bridge.style.transformOrigin = '0 50%';
        bridge.style.transform = 'rotate(' + ang + 'deg)';
        bridge.style.zIndex = '0';
      });
    });
    root.setAttribute('data-laid', '1');
  }

  function letterSpot(letter) {
    return h('div', { class: 'sc-letterspot', 'data-letter': letter },
      h('span', { class: 'sc-letter' }, letter),
      sticker());
  }
  function trainCart(team) {
    return h('div', {
      class: 'sc-cart',
      'data-team': String(team.n),
      'data-letters': team.letters.join(''),
      style: 'background:' + CART_COLORS[(team.n - 1) % CART_COLORS.length]
    },
      h('b', { class: 'sc-cartteam' }, team.kicker),
      h('div', { class: 'sc-lettergrid' }, ...team.letters.map(letterSpot)),
      h('span', { class: 'sc-wheel sc-wheel-l', 'aria-hidden': 'true' }),
      h('span', { class: 'sc-wheel sc-wheel-r', 'aria-hidden': 'true' }));
  }
  function trainEngine() {
    return h('div', { class: 'sc-engine', 'data-engine': '1' },
      h('span', { class: 'sc-cowcatcher', 'aria-hidden': 'true' }),
      h('span', { class: 'sc-boiler', 'aria-hidden': 'true' },
        h('span', { class: 'sc-chimney', 'aria-hidden': 'true' }),
        h('span', { class: 'sc-dome', 'aria-hidden': 'true' })),
      h('span', { class: 'sc-cab' },
        h('span', { class: 'sc-window' },
          h('img', { class: 'sc-zip', src: 'img/print/zip.webp', alt: '', width: 120, height: 150 }))),
      h('span', { class: 'sc-wheel sc-wheel-l', 'aria-hidden': 'true' }),
      h('span', { class: 'sc-wheel sc-wheel-m', 'aria-hidden': 'true' }),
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
    return h('div', { class: 'sc-trainline' }, h('div', { class: 'sc-track', 'aria-hidden': 'true' }), ...bits);
  }
  function bookmarkBack() {
    return h('div', { class: 'sc-bm-back' },
      h('img', { class: 'sc-bm-art', src: 'img/print/stops/f.webp', alt: '' }),
      h('div', { class: 'sc-bm-backcopy' },
        h('p', { class: 'sc-bm-brand' }, 'Island Readers'),
        h('p', { class: 'sc-bm-title' }, 'Foundations'),
        h('p', { class: 'sc-name' }, 'Name ', h('span', { class: 'sc-nameline' }, '\u00a0'))));
  }
  function bookmark(teams, n) {
    return h('section', { class: 'sc-bookmark', 'data-bookmark': String(n) },
      h('div', { class: 'sc-bm-front' }, trainLine(teams)),
      h('div', { class: 'sc-fold', 'data-fold': '1' }, h('span', null, 'fold')),
      bookmarkBack());
  }
  function bookmarkSheet(teams) {
    return h('div', { class: 'sc-bookmarks' },
      bookmark(teams, 1),
      h('div', { class: 'sc-cut', 'data-cut': '1' }, h('span', null, 'cut')),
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
    const top = spec.groups.filter((g) => g.half === 'top');
    const bottom = spec.groups.filter((g) => g.half === 'bottom');
    return h('div', {
      id: 'sticker-print',
      class: 'stickerchart sc-units',
      'data-chart': 'units'
    }, head, h('div', { class: 'sc-board' },
      h('div', { class: 'sc-half sc-half-top' }, ...top.map(groupBox)),
      h('p', { class: 'sc-message' }, spec.message),
      h('div', { class: 'sc-half sc-half-bottom' }, ...bottom.map(groupBox))));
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
    const onFocus = () => {
      setTimeout(() => {
        if (printing && !(mq && mq.matches)) cleanupPrint();
      }, 600);
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('afterprint', () => window.removeEventListener('focus', onFocus), { once: true });
  }
  function relayoutForPrint() {
    const sheet = document.getElementById('sticker-print');
    if (!sheet || !sheet.classList.contains('sc-units')) return;
    const stop = sheet.querySelector('.sc-stop');
    if (stop && getComputedStyle(stop).display !== 'flex') {
      requestAnimationFrame(relayoutForPrint);
      return;
    }
    layoutBridges(sheet);
  }
  if (window.matchMedia) {
    const printMq = window.matchMedia('print');
    const onPrintChange = () => { if (printMq.matches) relayoutForPrint(); };
    if (printMq.addEventListener) printMq.addEventListener('change', onPrintChange);
    else if (printMq.addListener) printMq.addListener(onPrintChange);
  }

  async function prepareChart(kind) {
    const sheet = buildStickerChart(kind === 'foundations' ? 'foundations' : 'units');
    document.documentElement.classList.add('print-stickers');
    document.body.append(sheet);
    try { await waitForImages(sheet); } catch (e) { /* print anyway */ }
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e2) { /* ignore */ }
    }
    if (sheet.classList.contains('sc-units')) layoutBridges(sheet);
    return sheet;
  }

  async function printStickerChart(kind) {
    cleanupPrint();
    printing = true;
    await prepareChart(kind);
    window.addEventListener('beforeprint', relayoutForPrint);
    armCleanup();
    window.addEventListener('afterprint', () => window.removeEventListener('beforeprint', relayoutForPrint), { once: true });
    relayoutForPrint();
    window.print();
    relayoutForPrint();
  }

  IR.stickerChart = {
    UNIT_NAMES: UNIT_NAMES,
    UNIT_MESSAGE: UNIT_MESSAGE,
    chartSpec: chartSpec,
    build: buildStickerChart,
    print: printStickerChart,
    prepare: prepareChart,
    layoutBridges: layoutBridges,
    foundationTeams: foundationTeams
  };
  IR.printStickerChart = printStickerChart;
})();
