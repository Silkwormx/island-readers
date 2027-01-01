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
  const UNIT_SENTENCES = [
    'Reading is a tough job, and it takes hard work!',
    'Just like any job, you can earn things for your work.',
    'Talk with your parents about what you can earn for each group of stickers you finish.'
  ];
  const UNIT_MESSAGE = UNIT_SENTENCES.join(' ');
  const UNIT_LEVELS = [
    { level: 1, from: 1, to: 11, prizes: [{ after: 5, from: 1, to: 5 }, { after: 11, from: 6, to: 11 }] },
    { level: 2, from: 12, to: 22, prizes: [{ after: 16, from: 12, to: 16 }, { after: 22, from: 17, to: 22 }] }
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
      sentences: UNIT_SENTENCES.slice(),
      columns: UNIT_LEVELS.map((level) => ({
        heading: 'Level ' + level.level,
        level: level.level,
        from: level.from,
        to: level.to,
        stops: unitStops(level.from, level.to),
        prizes: level.prizes.map((prize) => ({
          after: prize.after,
          from: prize.from,
          to: prize.to,
          label: 'Big prize for Units ' + prize.from + '-' + prize.to + ':'
        }))
      }))
    };
  }

  function sticker() {
    return h('span', { class: 'sc-sticker', 'aria-hidden': 'true' });
  }
  function titleSpan(title) {
    if (title === 'Soft c and g') {
      return h('span', { class: 'sc-title' }, 'Soft c ', h('span', { class: 'sc-nowrap' }, 'and g'));
    }
    if (title === 'Short Vowels & Floss') {
      return h('span', { class: 'sc-title' }, h('span', { class: 'sc-nowrap' }, 'Short Vowels'), ' ', h('span', { class: 'sc-break' }, '& Floss'));
    }
    if (title === 'Long A & E Teams') {
      return h('span', { class: 'sc-title' }, h('span', { class: 'sc-nowrap' }, 'Long A & E'), ' ', h('span', { class: 'sc-break' }, 'Teams'));
    }
    if (title === 'Long O & I Teams') {
      return h('span', { class: 'sc-title' }, h('span', { class: 'sc-nowrap' }, 'Long O & I'), ' ', h('span', { class: 'sc-break' }, 'Teams'));
    }
    if (title === 'Big Endings') {
      return h('span', { class: 'sc-title' }, 'Big ', h('span', { class: 'sc-break' }, 'Endings'));
    }
    if (title === 'Suffix Spelling Rules') {
      return h('span', { class: 'sc-title' }, 'Suffix Spelling ', h('span', { class: 'sc-break' }, 'Rules'));
    }
    if (title === 'More Bossy R') {
      return h('span', { class: 'sc-title' }, 'More ', h('span', { class: 'sc-nowrap' }, 'Bossy R'));
    }
    return h('span', { class: 'sc-title' }, title);
  }
  function stopBlock(stop, index, beforePrize) {
    const side = index % 2 === 0 ? 'l' : 'r';
    return h('div', { class: 'sc-stop sc-side-' + side + (beforePrize ? ' sc-before-prize' : ''), 'data-stop': stop.id },
      h('img', { class: 'sc-island', src: stop.img, alt: '', 'data-island': stop.id }),
      h('div', { class: 'sc-copy' },
        h('b', { class: 'sc-kicker' }, stop.kicker),
        titleSpan(stop.title)),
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
  function prizeStop(prize) {
    return h('div', {
      class: 'sc-prize',
      'data-prize': prize.from + '-' + prize.to
    },
      h('img', { class: 'sc-prizeart', src: 'img/print/chest.webp', alt: '', 'data-prizeart': prize.from + '-' + prize.to }),
      h('div', { class: 'sc-prizecopy' },
        h('b', { class: 'sc-prizelabel' }, prize.label),
        h('span', { class: 'sc-prizeline', 'aria-hidden': 'true' }, '\u00a0')));
  }
  function levelColumn(column) {
    const path = h('div', { class: 'sc-path', 'data-path': String(column.level) });
    let bridgeIndex = 0;
    let unitIndex = 0;
    column.stops.forEach((stop) => {
      if (path.childNodes.length) path.append(bridgeImg(bridgeIndex++));
      const prize = column.prizes.find((item) => item.after === stop.n);
      path.append(stopBlock(stop, unitIndex++, !!prize));
      if (prize) {
        path.append(bridgeImg(bridgeIndex++));
        path.append(prizeStop(prize));
      }
    });
    return h('section', {
      class: 'sc-col sc-col-l' + column.level,
      'data-col': column.heading,
      'data-level': String(column.level),
      'data-range': column.from + '-' + column.to
    },
      h('h2', { class: 'sc-colhead' }, column.heading),
      path);
  }
  function messageColumn(spec) {
    return h('aside', { class: 'sc-message', 'data-message': '1' },
      h('div', { class: 'sc-messagecopy' },
        ...spec.sentences.map((sentence) => h('p', { class: 'sc-sentence' }, sentence))),
      h('div', { class: 'sc-messageart', 'aria-hidden': 'true' },
        h('img', { class: 'sc-zipfull', src: 'img/zip.webp', alt: '' }),
        h('img', { class: 'sc-frillfull', src: 'img/frill.webp', alt: '' })));
  }

  function fittedArt(img) {
    const box = img.getBoundingClientRect();
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh || !box.width || !box.height) {
      return { left: box.left, top: box.top, w: box.width, h: box.height };
    }
    const scale = Math.min(box.width / nw, box.height / nh);
    const w = nw * scale;
    const hgt = nh * scale;
    return { left: box.left + (box.width - w) / 2, top: box.bottom - hgt, w: w, h: hgt };
  }
  function plateauRim(img) {
    if (img._plateau) return img._plateau;
    const w = img.naturalWidth;
    const hgt = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = hgt;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    const data = g.getImageData(0, 0, w, hgt).data;
    const runs = [];
    let y0 = hgt;
    let y1 = 0;
    for (let y = 0; y < hgt; y += 2) {
      let bestL = 0;
      let bestR = -1;
      let bestLen = 0;
      let runS = -1;
      const stride = y * w * 4;
      for (let x = 0; x < w; x += 2) {
        const op = data[stride + x * 4 + 3] > 48;
        if (op && runS < 0) runS = x;
        if (!op && runS >= 0) {
          const len = x - runS;
          if (len > bestLen) { bestLen = len; bestL = runS; bestR = x - 2; }
          runS = -1;
        }
      }
      if (runS >= 0) {
        const len = w - runS;
        if (len > bestLen) { bestLen = len; bestL = runS; bestR = w - 2; }
      }
      if (bestLen > 0) { if (y < y0) y0 = y; y1 = y; }
      runs.push({ y: y, l: bestL, r: bestR, len: bestLen });
    }
    const span = Math.max(1, y1 - y0);
    let maxl = 1;
    const sm = runs.map((row, i) => {
      let s = 0;
      let n = 0;
      for (let k = Math.max(0, i - 2); k <= Math.min(runs.length - 1, i + 2); k++) { s += runs[k].len; n++; }
      const v = s / n;
      if (v > maxl) maxl = v;
      return v;
    });
    const wide = (i) => runs[i].y > y0 + span * 0.40 && sm[i] > maxl * 0.62;
    let bestSeg = null;
    for (let i = 0; i < runs.length; i++) {
      if (!wide(i)) continue;
      let j = i;
      while (j < runs.length && wide(j)) j++;
      if (!bestSeg || j - i > bestSeg[1] - bestSeg[0]) bestSeg = [i, j];
      i = j - 1;
    }
    let rim = { left: 0.22, right: 0.78, fy: 0.6, ok: false };
    if (bestSeg) {
      const row = runs[Math.min(bestSeg[1] - 1, bestSeg[0] + 3)];
      const inset = Math.max(8, Math.round(row.len * 0.08));
      rim = { left: (row.l + inset) / w, right: (row.r - inset) / w, fy: row.y / hgt, ok: row.len > w * 0.35 };
    }
    if (rim.ok) img._plateau = rim;
    return rim;
  }
  function grassPoint(img, towardRight) {
    const fit = fittedArt(img);
    const rim = img.naturalWidth ? plateauRim(img) : { left: 0.28, right: 0.72, fy: 0.6 };
    const fx = towardRight ? rim.right : rim.left;
    return { x: fit.left + fit.w * fx, y: fit.top + fit.h * rim.fy };
  }
  function chestPoint(img, towardRight) {
    const box = img.getBoundingClientRect();
    return {
      x: box.left + box.width * (towardRight ? 0.7 : 0.3),
      y: box.top + box.height * 0.18
    };
  }
  function chestVisible(img) {
    const box = img.getBoundingClientRect();
    const nw = img.naturalWidth || 1;
    const nh = img.naturalHeight || 1;
    const scale = Math.min(box.width / nw, box.height / nh);
    const w = nw * scale;
    const hgt = nh * scale;
    const left = box.left + (box.width - w) / 2;
    const top = box.top + (box.height - hgt) / 2;
    return { left: left, top: top, w: w, h: hgt, right: left + w, bottom: top + hgt * 0.82 };
  }
  function prizeExitPoint(img, towardRight) {
    const prize = img.closest('.sc-prize');
    const box = (prize || img).getBoundingClientRect();
    const chest = chestVisible(img);
    return {
      x: chest.left + chest.w * (towardRight ? 0.62 : 0.38),
      y: box.bottom - 1
    };
  }
  function anchorFor(node, towardRight) {
    if (node.classList.contains('sc-prizeart') || node.classList.contains('sc-prize')) {
      const art = node.classList.contains('sc-prizeart') ? node : node.querySelector('.sc-prizeart');
      return chestPoint(art, towardRight);
    }
    return grassPoint(node, towardRight);
  }
  function clipBridgeByY(bridge, cutY, keepBelow) {
    const dh = bridge.offsetHeight;
    const dw = bridge.offsetWidth;
    const parent = bridge.offsetParent ? bridge.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
    const cs = getComputedStyle(bridge);
    const nums = (cs.transform || '').match(/matrix\(([^)]+)\)/);
    if (!nums || !dh || !dw) return;
    const p = nums[1].split(',').map(Number);
    const originY = parent.top + bridge.offsetTop;
    function screenY(lx, ly) {
      return originY + p[1] * lx + p[3] * ly + p[5];
    }
    function keep(y) { return keepBelow ? y >= cutY : y <= cutY; }
    const corners = [[0, 0], [dw, 0], [dw, dh], [0, dh]];
    const kept = [];
    corners.forEach((pt, i) => {
      const next = corners[(i + 1) % 4];
      const y1 = screenY(pt[0], pt[1]);
      const y2 = screenY(next[0], next[1]);
      if (keep(y1)) kept.push(pt);
      if ((y1 - cutY) * (y2 - cutY) < 0) {
        const t = (cutY - y1) / (y2 - y1);
        kept.push([pt[0] + (next[0] - pt[0]) * t, pt[1] + (next[1] - pt[1]) * t]);
      }
    });
    if (kept.length < 3) {
      bridge.style.display = 'none';
      return;
    }
    bridge.style.clipPath = 'polygon(' + kept.map((pt) => ((pt[0] / dw) * 100).toFixed(2) + '% ' + ((pt[1] / dh) * 100).toFixed(2) + '%').join(', ') + ')';
  }
  function inkRect(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    return box.width && box.height ? box : el.getBoundingClientRect();
  }
  function lineRects(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 0 && rect.height > 0);
    return rects.length ? rects : [el.getBoundingClientRect()];
  }
  function bridgeHitsLines(bridge, el) {
    return lineRects(el).some((rect) => bridgeHits(bridge, rect));
  }
  function bridgeAlpha(bridge) {
    const w = Math.max(1, Math.round(bridge.offsetWidth));
    const h = Math.max(1, Math.round(bridge.offsetHeight));
    const key = w + 'x' + h;
    if (bridge._alpha && bridge._alpha.key === key) return bridge._alpha;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    g.drawImage(bridge, 0, 0, w, h);
    bridge._alpha = { key: key, w: w, h: h, data: g.getImageData(0, 0, w, h).data };
    return bridge._alpha;
  }
  function bridgeHits(bridge, target) {
    if (!bridge || bridge.style.display === 'none') return false;
    const t = target.getBoundingClientRect ? target.getBoundingClientRect() : target;
    const r = bridge.getBoundingClientRect();
    const pad = 3;
    if (r.right < t.left - pad || t.right + pad < r.left || r.bottom < t.top - pad || t.bottom + pad < r.top) return false;
    const cs = getComputedStyle(bridge);
    const nums = (cs.transform || '').match(/matrix\(([^)]+)\)/);
    if (!nums) return true;
    const p = nums[1].split(',').map(Number);
    const parent = bridge.offsetParent ? bridge.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
    const originX = parent.left + bridge.offsetLeft;
    const originY = parent.top + bridge.offsetTop;
    const alpha = bridgeAlpha(bridge);
    for (let y = 0; y < alpha.h; y += 1) {
      for (let x = 0; x < alpha.w; x += 1) {
        if (alpha.data[(y * alpha.w + x) * 4 + 3] < 40) continue;
        const px = originX + p[0] * x + p[2] * y + p[4];
        const py = originY + p[1] * x + p[3] * y + p[5];
        if (px >= t.left - pad && px <= t.right + pad && py >= t.top - pad && py <= t.bottom + pad) return true;
      }
    }
    return false;
  }
  function placeSpan(bridge, start, end, box, hang, maxH) {
    const left = start.x <= end.x ? start : end;
    const right = start.x <= end.x ? end : start;
    const dx = right.x - left.x;
    const dy = right.y - left.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 12) {
      bridge.style.display = 'none';
      return false;
    }
    const tuck = Math.min(18, dist * 0.12);
    const dw = dist + tuck * 2;
    const dh = Math.min(maxH, dw * (bridge.naturalHeight / bridge.naturalWidth));
    const ang = Math.atan2(dy, dx);
    bridge.style.display = 'block';
    bridge.style.position = 'absolute';
    bridge.style.left = '0';
    bridge.style.top = '0';
    bridge.style.margin = '0';
    bridge.style.maxWidth = 'none';
    bridge.style.clipPath = '';
    bridge.style.width = dw.toFixed(2) + 'px';
    bridge.style.height = dh.toFixed(2) + 'px';
    bridge.style.transformOrigin = '0 0';
    bridge.style.transform = 'translate(' + (left.x - box.left).toFixed(2) + 'px,' + (left.y - box.top).toFixed(2) + 'px) rotate(' + ang.toFixed(4) + 'rad) translate(' + (-tuck).toFixed(2) + 'px,' + (-dh * hang).toFixed(2) + 'px)';
    bridge.setAttribute('data-aspect', (dw / dh).toFixed(3));
    return true;
  }
  function bridgeBlocked(bridge, path) {
    const stops = path.querySelectorAll('.sc-stop');
    for (let i = 0; i < stops.length; i++) {
      const stop = stops[i];
      if (bridgeHits(bridge, stop.querySelector('.sc-sticker'))) return true;
      if (bridgeHitsLines(bridge, stop.querySelector('.sc-kicker'))) return true;
      if (bridgeHitsLines(bridge, stop.querySelector('.sc-title'))) return true;
    }
    return false;
  }
  function clearBridge(bridge, start, end, box, path, hang, maxH) {
    const shifts = [0, 6, 10, 14, -6, -10, 18, 22, -14, 26, -18];
    const hangs = [hang, hang + 0.14, hang + 0.24, Math.max(0.2, hang - 0.12), hang + 0.34, Math.max(0.12, hang - 0.22)];
    const inward = start.x <= end.x ? 1 : -1;
    const slides = [0, 6, 10, 14, 18];
    for (let s = 0; s < shifts.length; s++) {
      for (let d = 0; d < slides.length; d++) {
        for (let h = 0; h < hangs.length; h++) {
          const a = { x: start.x + inward * slides[d], y: start.y + shifts[s] };
          const b = { x: end.x - inward * slides[d], y: end.y + shifts[s] };
          if (!placeSpan(bridge, a, b, box, hangs[h], maxH)) return;
          if (!bridgeBlocked(bridge, path)) return;
        }
      }
    }
    placeSpan(bridge, start, end, box, hang, maxH);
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
        if (!aEl || !bEl || !bridge.naturalWidth) {
          bridge.style.display = 'none';
          return;
        }
        const aGuess = aEl.getBoundingClientRect();
        const bGuess = bEl.getBoundingClientRect();
        const aRight = (aGuess.left + aGuess.right) / 2 <= (bGuess.left + bGuess.right) / 2;
        const prizeLink = aEl.classList.contains('sc-prizeart') || bEl.classList.contains('sc-prizeart');
        const start = aEl.classList.contains('sc-prizeart') ? prizeExitPoint(aEl, aRight) : (bEl.classList.contains('sc-prizeart') ? grassPoint(aEl, aRight) : anchorFor(aEl, aRight));
        const end = bEl.classList.contains('sc-prizeart') ? chestPoint(bEl, !aRight) : anchorFor(bEl, !aRight);
        if (bEl.classList.contains('sc-prizeart')) {
          const fit = fittedArt(aEl);
          start.y = Math.max(start.y, fit.top + fit.h * 0.78);
        }
        const incomingPrize = prizeLink && bEl.classList.contains('sc-prizeart');
        if (prizeLink) {
          bridge.setAttribute('data-prize-bridge', incomingPrize ? 'in' : 'out');
          bridge.style.zIndex = incomingPrize ? '5' : '5';
        }
        const outgoingPrize = prizeLink && aEl.classList.contains('sc-prizeart');
        const hang = incomingPrize ? 0.18 : (outgoingPrize ? 0.36 : 0.42);
        const maxH = incomingPrize ? 26 : (outgoingPrize ? 32 : 30);
        if (!placeSpan(bridge, start, end, box, hang, maxH)) return;
        if (!prizeLink && bridgeBlocked(bridge, path)) clearBridge(bridge, start, end, box, path, hang, maxH);
        if (prizeLink) {
          const prize = (aEl.classList.contains('sc-prizeart') ? aEl : bEl).closest('.sc-prize');
          const label = prize && prize.querySelector('.sc-prizelabel');
          const line = prize && prize.querySelector('.sc-prizeline');
          const chest = prize && prize.querySelector('.sc-prizeart');
          if (chest && incomingPrize) {
            const chestBox = chest.getBoundingClientRect();
            const labelTop = label ? label.getBoundingClientRect().top : chestBox.bottom;
            clipBridgeByY(bridge, Math.min(chestBox.top + chestBox.height * 0.46, labelTop - 1), false);
          }
          const hitsWriting = () => bridge.style.display !== 'none' && ((label && bridgeHits(bridge, label)) || (line && bridgeHits(bridge, line)));
          if (outgoingPrize && (hitsWriting() || bridgeBlocked(bridge, path))) {
            const shifts = [0, 4, 8, -4, 12, -8];
            const hangs = [hang, hang + 0.12, Math.max(0.16, hang - 0.1), hang + 0.22];
            let cleared = false;
            for (let s = 0; s < shifts.length && !cleared; s++) {
              for (let h = 0; h < hangs.length && !cleared; h++) {
                const a = { x: start.x, y: start.y + shifts[s] };
                const b = { x: end.x, y: end.y + shifts[s] };
                if (!placeSpan(bridge, a, b, box, hangs[h], maxH)) break;
                if (!hitsWriting() && !bridgeBlocked(bridge, path)) cleared = true;
              }
            }
            if (!cleared) placeSpan(bridge, start, end, box, hang, maxH);
          }
          if (hitsWriting()) {
            bridge.style.display = 'none';
            bridge.setAttribute('data-omitted', '1');
          }
        }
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
      'data-letters': team.letters.join('')
    },
      h('div', { class: 'sc-cartbody', style: 'background:' + CART_COLORS[(team.n - 1) % CART_COLORS.length] },
        h('b', { class: 'sc-cartteam' }, team.kicker),
        h('div', { class: 'sc-lettergrid' }, ...team.letters.map(letterSpot))),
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
      h('img', { class: 'sc-bm-art', src: 'img/sky/stops/f.webp', alt: '' }),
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
    return h('div', {
      id: 'sticker-print',
      class: 'stickerchart sc-units',
      'data-chart': 'units'
    }, head, h('div', { class: 'sc-board' },
      levelColumn(spec.columns[0]),
      messageColumn(spec),
      levelColumn(spec.columns[1])));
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
