/* Slideshow and printable PDFs that are on disk.
   A lesson file is materials/unitN/Lesson{n}_Slides.pdf, or the same stem
   with a middle word, such as Lesson6.2_ed_Independent_Practice.pdf
   or Lesson6.2_ed_Teacher_Notes.pdf. Lesson 6.20 does not match lesson 6.2.
   Teacher Notes is listed only when that PDF is in this inventory.
   The button is "Slides & Printables" on the unit page, the lesson map, and the trail stops. */
(function () {
  const LIST = [
    'materials/unit1/Lesson1.1_Assessments.pdf',
    'materials/unit1/Lesson1.1_Independent_Practice.pdf',
    'materials/unit1/Lesson1.1_Slides.pdf',
    'materials/unit1/Lesson1.1_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.2_Assessments.pdf',
    'materials/unit1/Lesson1.2_Independent_Practice.pdf',
    'materials/unit1/Lesson1.2_Slides.pdf',
    'materials/unit1/Lesson1.2_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.3_Assessments.pdf',
    'materials/unit1/Lesson1.3_Independent_Practice.pdf',
    'materials/unit1/Lesson1.3_Slides.pdf',
    'materials/unit1/Lesson1.3_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.4_Assessments.pdf',
    'materials/unit1/Lesson1.4_Independent_Practice.pdf',
    'materials/unit1/Lesson1.4_Slides.pdf',
    'materials/unit1/Lesson1.4_Teacher_Guide.pdf',
    'materials/unit10/Lesson10.1_Assessments.pdf',
    'materials/unit10/Lesson10.1_Independent_Practice.pdf',
    'materials/unit10/Lesson10.1_Slides.pdf',
    'materials/unit10/Lesson10.1_Teacher_Guide.pdf',
    'materials/unit10/Lesson10.2_Assessments.pdf',
    'materials/unit10/Lesson10.2_Independent_Practice.pdf',
    'materials/unit10/Lesson10.2_Slides.pdf',
    'materials/unit10/Lesson10.2_Teacher_Guide.pdf',
    'materials/unit11/Lesson11.1_Slides.pdf',
    'materials/unit11/Lesson11.1_Teacher_Guide.pdf',
    'materials/unit11/Lesson11.2_Slides.pdf',
    'materials/unit11/Lesson11.2_Teacher_Guide.pdf',
    'materials/unit12/Lesson12.1_Slides.pdf',
    'materials/unit12/Lesson12.1_Teacher_Guide.pdf',
    'materials/unit12/Lesson12.2_Slides.pdf',
    'materials/unit12/Lesson12.2_Teacher_Guide.pdf',
    'materials/unit12/Lesson12.3_Slides.pdf',
    'materials/unit12/Lesson12.3_Teacher_Guide.pdf',
    'materials/unit13/Lesson13.1_Slides.pdf',
    'materials/unit13/Lesson13.1_Teacher_Guide.pdf',
    'materials/unit13/Lesson13.2_Slides.pdf',
    'materials/unit13/Lesson13.2_Teacher_Guide.pdf',
    'materials/unit13/Lesson13.3_Slides.pdf',
    'materials/unit13/Lesson13.3_Teacher_Guide.pdf',
    'materials/unit14/Lesson14.1_Slides.pdf',
    'materials/unit14/Lesson14.1_Teacher_Guide.pdf',
    'materials/unit14/Lesson14.2_Slides.pdf',
    'materials/unit14/Lesson14.2_Teacher_Guide.pdf',
    'materials/unit15/Lesson15.1_Slides.pdf',
    'materials/unit15/Lesson15.1_Teacher_Guide.pdf',
    'materials/unit15/Lesson15.2_Slides.pdf',
    'materials/unit15/Lesson15.2_Teacher_Guide.pdf',
    'materials/unit15/Lesson15.3_Slides.pdf',
    'materials/unit15/Lesson15.3_Teacher_Guide.pdf',
    'materials/unit16/Lesson16.1_Slides.pdf',
    'materials/unit16/Lesson16.1_Teacher_Guide.pdf',
    'materials/unit16/Lesson16.2_Slides.pdf',
    'materials/unit16/Lesson16.2_Teacher_Guide.pdf',
    'materials/unit16/Lesson16.3_Slides.pdf',
    'materials/unit16/Lesson16.3_Teacher_Guide.pdf',
    'materials/unit17/Lesson17.1_Slides.pdf',
    'materials/unit17/Lesson17.1_Teacher_Guide.pdf',
    'materials/unit17/Lesson17.2_Slides.pdf',
    'materials/unit17/Lesson17.2_Teacher_Guide.pdf',
    'materials/unit18/Lesson18.1_Slides.pdf',
    'materials/unit18/Lesson18.1_Teacher_Guide.pdf',
    'materials/unit18/Lesson18.2_Slides.pdf',
    'materials/unit18/Lesson18.2_Teacher_Guide.pdf',
    'materials/unit19/Lesson19.1_Slides.pdf',
    'materials/unit19/Lesson19.1_Teacher_Guide.pdf',
    'materials/unit19/Lesson19.2_Slides.pdf',
    'materials/unit19/Lesson19.2_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.1_Assessments.pdf',
    'materials/unit2/Lesson2.1_Independent_Practice.pdf',
    'materials/unit2/Lesson2.1_Slides.pdf',
    'materials/unit2/Lesson2.1_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.2_Assessments.pdf',
    'materials/unit2/Lesson2.2_Independent_Practice.pdf',
    'materials/unit2/Lesson2.2_Slides.pdf',
    'materials/unit2/Lesson2.2_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.3_Assessments.pdf',
    'materials/unit2/Lesson2.3_Independent_Practice.pdf',
    'materials/unit2/Lesson2.3_Slides.pdf',
    'materials/unit2/Lesson2.3_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.4_Assessments.pdf',
    'materials/unit2/Lesson2.4_Independent_Practice.pdf',
    'materials/unit2/Lesson2.4_Slides.pdf',
    'materials/unit2/Lesson2.4_Teacher_Guide.pdf',
    'materials/unit20/Lesson20.1_Slides.pdf',
    'materials/unit20/Lesson20.1_Teacher_Guide.pdf',
    'materials/unit20/Lesson20.2_Slides.pdf',
    'materials/unit20/Lesson20.2_Teacher_Guide.pdf',
    'materials/unit20/Lesson20.3_Slides.pdf',
    'materials/unit20/Lesson20.3_Teacher_Guide.pdf',
    'materials/unit21/Lesson21.1_Slides.pdf',
    'materials/unit21/Lesson21.1_Teacher_Guide.pdf',
    'materials/unit21/Lesson21.2_Slides.pdf',
    'materials/unit21/Lesson21.2_Teacher_Guide.pdf',
    'materials/unit22/Lesson22.1_Slides.pdf',
    'materials/unit22/Lesson22.1_Teacher_Guide.pdf',
    'materials/unit22/Lesson22.2_Slides.pdf',
    'materials/unit22/Lesson22.2_Teacher_Guide.pdf',
    'materials/unit22/Lesson22.3_Slides.pdf',
    'materials/unit22/Lesson22.3_Teacher_Guide.pdf',
    'materials/unit3/Lesson3.1_Assessments.pdf',
    'materials/unit3/Lesson3.1_Independent_Practice.pdf',
    'materials/unit3/Lesson3.1_Slides.pdf',
    'materials/unit3/Lesson3.1_Teacher_Guide.pdf',
    'materials/unit3/Lesson3.2_Assessments.pdf',
    'materials/unit3/Lesson3.2_Independent_Practice.pdf',
    'materials/unit3/Lesson3.2_Slides.pdf',
    'materials/unit3/Lesson3.2_Teacher_Guide.pdf',
    'materials/unit4/Lesson4.1_Assessments.pdf',
    'materials/unit4/Lesson4.1_Independent_Practice.pdf',
    'materials/unit4/Lesson4.1_Slides.pdf',
    'materials/unit4/Lesson4.1_Teacher_Guide.pdf',
    'materials/unit4/Lesson4.2_Assessments.pdf',
    'materials/unit4/Lesson4.2_Independent_Practice.pdf',
    'materials/unit4/Lesson4.2_Slides.pdf',
    'materials/unit4/Lesson4.2_Teacher_Guide.pdf',
    'materials/unit5/Lesson5.1_Assessments.pdf',
    'materials/unit5/Lesson5.1_Independent_Practice.pdf',
    'materials/unit5/Lesson5.1_Slides.pdf',
    'materials/unit5/Lesson5.1_Teacher_Guide.pdf',
    'materials/unit5/Lesson5.2_Assessments.pdf',
    'materials/unit5/Lesson5.2_Independent_Practice.pdf',
    'materials/unit5/Lesson5.2_Slides.pdf',
    'materials/unit5/Lesson5.2_Teacher_Guide.pdf',
    'materials/unit6/Lesson6.1_Assessments.pdf',
    'materials/unit6/Lesson6.1_Independent_Practice.pdf',
    'materials/unit6/Lesson6.1_Slides.pdf',
    'materials/unit6/Lesson6.1_Teacher_Guide.pdf',
    'materials/unit6/Lesson6.2_Slides.pdf',
    'materials/unit6/Lesson6.2_ed_Assessments.pdf',
    'materials/unit6/Lesson6.2_ed_Independent_Practice.pdf',
    'materials/unit6/Lesson6.2_ed_Teacher_Guide.pdf',
    'materials/unit6/Lesson6.3_Assessments.pdf',
    'materials/unit6/Lesson6.3_Independent_Practice.pdf',
    'materials/unit6/Lesson6.3_Slides.pdf',
    'materials/unit6/Lesson6.3_Teacher_Guide.pdf',
    'materials/unit7/Lesson7.1_Assessments.pdf',
    'materials/unit7/Lesson7.1_Independent_Practice.pdf',
    'materials/unit7/Lesson7.1_Slides.pdf',
    'materials/unit7/Lesson7.1_Teacher_Guide.pdf',
    'materials/unit7/Lesson7.2_Assessments.pdf',
    'materials/unit7/Lesson7.2_Independent_Practice.pdf',
    'materials/unit7/Lesson7.2_Slides.pdf',
    'materials/unit7/Lesson7.2_Teacher_Guide.pdf',
    'materials/unit7/Lesson7.3_Assessments.pdf',
    'materials/unit7/Lesson7.3_Independent_Practice.pdf',
    'materials/unit7/Lesson7.3_Slides.pdf',
    'materials/unit7/Lesson7.3_Teacher_Guide.pdf',
    'materials/unit8/Lesson8.1_Assessments.pdf',
    'materials/unit8/Lesson8.1_Independent_Practice.pdf',
    'materials/unit8/Lesson8.1_Slides.pdf',
    'materials/unit8/Lesson8.1_Teacher_Guide.pdf',
    'materials/unit8/Lesson8.2_Assessments.pdf',
    'materials/unit8/Lesson8.2_Independent_Practice.pdf',
    'materials/unit8/Lesson8.2_Slides.pdf',
    'materials/unit8/Lesson8.2_Teacher_Guide.pdf',
    'materials/unit8/Lesson8.3_Assessments.pdf',
    'materials/unit8/Lesson8.3_Independent_Practice.pdf',
    'materials/unit8/Lesson8.3_Slides.pdf',
    'materials/unit8/Lesson8.3_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.1_Assessments.pdf',
    'materials/unit9/Lesson9.1_Independent_Practice.pdf',
    'materials/unit9/Lesson9.1_Slides.pdf',
    'materials/unit9/Lesson9.1_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.2_Assessments.pdf',
    'materials/unit9/Lesson9.2_Independent_Practice.pdf',
    'materials/unit9/Lesson9.2_Slides.pdf',
    'materials/unit9/Lesson9.2_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.3_Assessments.pdf',
    'materials/unit9/Lesson9.3_Independent_Practice.pdf',
    'materials/unit9/Lesson9.3_Slides.pdf',
    'materials/unit9/Lesson9.3_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.4_Assessments.pdf',
    'materials/unit9/Lesson9.4_Independent_Practice.pdf',
    'materials/unit9/Lesson9.4_Slides.pdf',
    'materials/unit9/Lesson9.4_Teacher_Guide.pdf'
  ];
  const HAVE = {};
  LIST.forEach(function (p) { HAVE[p] = 1; });
  const LABEL = 'Slides & Printables';
  const KINDS = [
    { suffix: '_Slides.pdf', label: 'Slideshow' },
    { suffix: '_Teacher_Notes.pdf', label: 'Teacher Notes' },
    { suffix: '_Independent_Practice.pdf', label: 'Independent Practice' },
    { suffix: '_Teacher_Guide.pdf', label: 'Teacher Guide' },
    { suffix: '_Assessments.pdf', label: 'Assessments' }
  ];
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.6" y="7.2" width="14.2" height="11.2" rx="1.8" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M7.2 7.2V5.8A1.8 1.8 0 0 1 9 4h10.2A1.8 1.8 0 0 1 21 5.8v9.4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>';
  function stem(unit, n) { return 'materials/unit' + unit + '/Lesson' + n; }
  function filesFor(unit, n, paths) {
    if (n == null || n === '') return [];
    const base = stem(unit, n);
    const src = paths || LIST;
    const out = [];
    KINDS.forEach(function (k) {
      src.forEach(function (p) {
        /* stem + '_' so Lesson 6.2 matches Lesson6.2_ed_... and not Lesson6.20. */
        if (p.indexOf(base + '_') !== 0) return;
        if (!p.endsWith(k.suffix)) return;
        if (!paths && !HAVE[p]) return;
        out.push({ label: k.label, href: p });
      });
    });
    return out;
  }
  function hrefFor(files, label) {
    const hit = files.filter(function (f) { return f.label === label; })[0];
    return hit ? hit.href : '';
  }
  function api() {
    const IR = window.IR;
    if (!IR) return;
    IR.slidePdf = function (unit, n) { return hrefFor(filesFor(unit, n), 'Slideshow'); };
    IR.slideLinks = function (unit, n, paths) {
      const files = filesFor(unit, n, paths);
      return {
        slideshow: hrefFor(files, 'Slideshow'),
        notes: hrefFor(files, 'Teacher Notes'),
        practice: hrefFor(files, 'Independent Practice'),
        guide: hrefFor(files, 'Teacher Guide'),
        assessments: hrefFor(files, 'Assessments'),
        files: files
      };
    };
    const FILE_ORDER = ['Slideshow', 'Teacher Notes', 'Independent Practice', 'Teacher Guide', 'Assessments', 'Word List', 'Teacher-led checks', 'All teacher-led checks', 'Daily practice sheets', 'Independent worksheets'];
    function clearName(label, href) {
      const path = String(href || '');
      if (/Teacher_Led_Checks_Combined/.test(path)) return 'All teacher-led checks';
      if (/Teacher_Led_Checks/.test(path)) return 'Teacher-led checks';
      if (/WordList/.test(path)) return 'Word List';
      if (label === 'Teacher pack' || label === 'Teacher Slides') return '';
      return label || '';
    }
    /* Old checks and older worksheet sets are replaced by Assessments and Independent Practice.
       They are left out of the panel only where the new kit exists. The files stay on disk. */
    const OLD_KINDS = ['Teacher-led checks', 'All teacher-led checks', 'Daily practice sheets', 'Independent worksheets'];
    function hasKit(files) {
      return files.some(function (f) { return f.label === 'Assessments'; }) &&
        files.some(function (f) { return f.label === 'Independent Practice'; });
    }
    function byKind(files) {
      files.sort(function (a, b) {
        const ia = FILE_ORDER.indexOf(a.label);
        const ib = FILE_ORDER.indexOf(b.label);
        return (ia < 0 ? FILE_ORDER.length : ia) - (ib < 0 ? FILE_ORDER.length : ib);
      });
      return files;
    }
    /* focusN puts that lesson's card first. A file used by more than one lesson,
       and any hub file that no lesson already lists, sits on one unit card at the end.
       When a lesson has an in-app deck, Slideshow opens that deck. The PDF is a small print link. */
    IR.slideDecks = function (unit, lessons, focusN, hubFiles) {
      const rows = [];
      (lessons || []).forEach(function (L) {
        const files = filesFor(unit, L.n).slice();
        let pdf = '';
        const deck = L.slides && String(L.slides).charAt(0) === '#' ? String(L.slides) : '';
        if (deck) {
          const slidePdf = files.filter(function (f) { return f.label === 'Slideshow'; })[0];
          if (slidePdf) {
            pdf = slidePdf.href;
            files.splice(files.indexOf(slidePdf), 1);
          }
          files.push({ label: 'Slideshow', href: deck });
        }
        const kit = hasKit(files);
        function add(label, href) {
          const name = clearName(label, href);
          if (kit && OLD_KINDS.indexOf(name) >= 0) return;
          if (!name || !href || files.some(function (f) { return f.href === href || f.label === name; })) return;
          files.push({ label: name, href: href });
        }
        (L.more || []).forEach(function (f) { if (f) add(f.label || f.title, f.href); });
        byKind(files);
        rows.push({ L: L, files: files, pdf: pdf });
      });
      const count = {};
      rows.forEach(function (row) {
        row.files.forEach(function (f) {
          if (f.href.charAt(0) === '#') return;
          count[f.href] = (count[f.href] || 0) + 1;
        });
      });
      const shared = [];
      const seenShared = {};
      function keepShared(f) {
        if (!f || !f.href || seenShared[f.href]) return;
        seenShared[f.href] = 1;
        shared.push(f);
      }
      const out = [];
      rows.forEach(function (row) {
        const files = [];
        row.files.forEach(function (f) {
          if (f.href.charAt(0) !== '#' && count[f.href] > 1) { keepShared(f); return; }
          files.push(f);
        });
        if (!files.length) return;
        const L = row.L;
        const pic = L.art || L.pic || (L.pages && L.pages[0]) || '';
        byKind(files);
        out.push({
          n: L.n, title: L.title || ('Lesson ' + L.n), pic: pic,
          href: files[0].href, pdf: row.pdf || '', files: files
        });
      });
      if (focusN != null && focusN !== '') {
        const key = String(focusN);
        out.sort(function (a, b) { return (String(a.n) === key ? 0 : 1) - (String(b.n) === key ? 0 : 1); });
      }
      (hubFiles || []).forEach(function (f) {
        if (!f || !f.href) return;
        const href = f.href;
        const listed = rows.some(function (row) { return row.files.some(function (x) { return x.href === href; }); });
        if (listed) return;
        const hubName = clearName(f.label || f.title, href) || (f.label || f.title);
        if (rows.some(function (row) { return hasKit(row.files); }) && OLD_KINDS.indexOf(hubName) >= 0) return;
        keepShared({ label: hubName, href: href });
      });
      if (shared.length) {
        byKind(shared);
        out.push({
          n: '', title: Number(unit) === 0 ? 'Foundations' : ('Unit ' + unit), pic: '',
          href: shared[0].href, files: shared
        });
      }
      return out;
    };
    /* One mint button. Hidden when this unit has none of these files.
       The pop-up is picture cards for the lessons that do have files. */
    IR.materialsButton = function (unit, lessons, wrapClass, focusN, hubFiles) {
      const decks = IR.slideDecks(unit, lessons, focusN, hubFiles);
      const h = IR.h;
      if (!decks.length || !h) return null;
      const btn = h('button', {
        class: 'gt-slideshow ul-slideshow', type: 'button',
        'aria-expanded': 'false', 'aria-label': 'Slides and Printables'
      }, h('span', { class: 'ico', html: ICON }), h('span', null, LABEL));
      const panel = h('div', { class: 'ul-slidepop', hidden: '' });
      /* One calm card: a short picture, the lesson name, a 2x2 grid of tiles and a small Print slides link. Only the current lesson shows;
         the other lessons of the unit sit behind one small "Other lessons" toggle. */
      /* Bold name plus a small second line, so each tile says what it opens. */
      const SHORT = {
        'Slideshow': ['Slideshow', 'teach on screen'],
        'Teacher Guide': ['Teacher Guide', 'lesson plan + slide tips'],
        'Independent Practice': ['Worksheets', '3 days of pages'],
        'Assessments': ['Tests & Tracker', 'pretest, midpoint, end']
      };
      const GRID = ['Teacher Guide', 'Independent Practice', 'Assessments'];
      function openLink(cls, f, d, text) {
        const external = String(f.href).charAt(0) !== '#';
        const link = h('a', {
          class: cls, href: f.href,
          target: external ? '_blank' : null,
          rel: external ? 'noopener' : null,
          'aria-label': d.title + '. ' + f.label + '.'
        }, text);
        if (!external) link.addEventListener('click', function () {
          const Snd = IR.Snd;
          if (Snd && Snd.stop) Snd.stop();
        });
        return link;
      }
      function makeCard(d, compact) {
        const card = h('div', { class: 'ul-slidecard' + (compact ? ' compact' : '') });
        if (d.pic && !compact) card.append(h('span', { class: 'ul-slidecard-pic' }, h('img', { src: d.pic, alt: '' })));
        card.append(h('span', { class: 'ul-slidecard-name' }, d.title));
        const kit = d.files.some(function (f) { return GRID.indexOf(f.label) >= 0; });
        const show = d.files.filter(function (f) { return f.label === 'Slideshow'; })[0];
        if (kit) {
          /* 2x2 grid of four equal tiles: Slideshow (opens the in-app slideshow), Teacher Guide, Worksheets, Tests and Tracker. */
          const grid = d.files.filter(function (f) { return GRID.indexOf(f.label) >= 0; });
          grid.sort(function (x, y) { return GRID.indexOf(x.label) - GRID.indexOf(y.label); });
          if (show) grid.unshift(show);
          const g = h('div', { class: 'ul-slidegrid tiles' });
          grid.forEach(function (f) {
            const pair = SHORT[f.label];
            const link = openLink('ul-slidelink' + (f.label === 'Slideshow' ? ' ul-slidetile-main' : ''), f, d, '');
            if (pair) link.append(h('b', null, pair[0]), h('small', null, pair[1]));
            else link.textContent = f.label;
            link.setAttribute('aria-label', d.title + '. ' + (pair ? pair[0] + ', ' + pair[1] : f.label) + '.');
            g.append(link);
          });
          card.append(g);
        } else {
          const main = show || d.files[0];
          if (main) card.append(openLink('ul-slidemain', main, d, main.label === 'Slideshow' ? 'Slideshow' : main.label));
          const grid = d.files.filter(function (f) { return f !== main; });
          if (grid.length) {
            const g = h('div', { class: 'ul-slidegrid' });
            grid.forEach(function (f) { g.append(openLink('ul-slidelink', f, d, f.label)); });
            card.append(g);
          }
        }
        if (d.pdf) {
          card.append(h('a', {
            class: 'ul-slidepdf', href: d.pdf, target: '_blank', rel: 'noopener',
            'aria-label': d.title + '. Print slides, PDF.'
          }, 'Print slides'));
        }
        return card;
      }
      const lessonCards = decks.filter(function (d) { return d.n !== '' && d.n != null; });
      const sharedCards = decks.filter(function (d) { return d.n === '' || d.n == null; });
      const shown = lessonCards.length ? lessonCards : sharedCards;
      panel.append(makeCard(shown[0], false));
      const others = shown.slice(1);
      if (others.length) {
        const more = h('div', { class: 'ul-slidemore', hidden: '' });
        others.forEach(function (d) { more.append(makeCard(d, true)); });
        const tog = h('button', { class: 'ul-slidetoggle', type: 'button', 'aria-expanded': 'false' }, 'Other lessons \u25BE');
        tog.addEventListener('click', function (e) {
          e.stopPropagation();
          const open = more.hidden;
          more.hidden = !open;
          tog.setAttribute('aria-expanded', open ? 'true' : 'false');
          tog.textContent = open ? 'Other lessons \u25B4' : 'Other lessons \u25BE';
        });
        panel.append(tog, more);
      }
      const wrap = h('div', { class: wrapClass || 'ul-slidewrap' }, btn);
      /* On the page, not inside the trail, so the map cannot paint over it. */
      document.body.appendChild(panel);
      function setOpen(open) {
        panel.hidden = !open;
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) return;
        if (panel.parentNode !== document.body) document.body.appendChild(panel);
        const r = btn.getBoundingClientRect();
        let top = r.bottom + 8;
        const title = document.querySelector('.gtrail[data-view="map"] .acttitle');
        if (title) {
          const tr = title.getBoundingClientRect();
          if (tr.width > 0 && tr.bottom > r.bottom && tr.left < r.right && tr.right > r.left) top = tr.bottom + 6;
        }
        const phone = window.innerWidth <= 800;
        panel.style.top = Math.round(top) + 'px';
        if (phone) {
          panel.style.left = '8px';
          panel.style.right = '8px';
          panel.style.width = 'auto';
        } else {
          panel.style.left = 'auto';
          panel.style.right = Math.round(Math.max(8, window.innerWidth - r.right)) + 'px';
          panel.style.width = '';
        }
      }
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(panel.hidden);
      });
      document.addEventListener('click', function (e) {
        if (!wrap.contains(e.target) && !panel.contains(e.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
      window.addEventListener('hashchange', function () { panel.remove(); });
      return wrap;
    };
    IR.slidePdfList = LIST;
  }
  if (window.IR) api();
  else window.addEventListener('DOMContentLoaded', api);
})();
