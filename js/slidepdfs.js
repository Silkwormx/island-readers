/* Slideshow and printable PDFs that are on disk.
   A lesson file is materials/unitN/Lesson{n}_Slides.pdf, or the same stem
   with a middle word, such as Lesson6.2_ed_Independent_Practice.pdf
   or Lesson6.2_ed_Teacher_Notes.pdf. Lesson 6.20 does not match lesson 6.2.
   Teacher Notes is listed only when that PDF is in this inventory.
   The button is "Slides & Printables" on the unit page, the lesson map, and the trail stops. */
(function () {
  const LIST = [
    'materials/Units1-10_Student_Phonics_Skill_Map.pdf',
    'materials/Units11-22_Student_Phonics_Skill_Map.pdf',
    'materials/unit1/Lesson1.1_Independent_Practice.pdf',
    'materials/unit1/Lesson1.1_Slides.pdf',
    'materials/unit1/Lesson1.1_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.1_Teacher_Notes.pdf',
    'materials/unit1/Lesson1.2_Independent_Practice.pdf',
    'materials/unit1/Lesson1.2_Slides.pdf',
    'materials/unit1/Lesson1.2_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.2_Teacher_Notes.pdf',
    'materials/unit1/Lesson1.3_Independent_Practice.pdf',
    'materials/unit1/Lesson1.3_Slides.pdf',
    'materials/unit1/Lesson1.3_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.3_Teacher_Notes.pdf',
    'materials/unit1/Lesson1.4_Independent_Practice.pdf',
    'materials/unit1/Lesson1.4_Slides.pdf',
    'materials/unit1/Lesson1.4_Teacher_Guide.pdf',
    'materials/unit1/Lesson1.4_Teacher_Notes.pdf',
    'materials/unit1/Unit1_Assessment_Pack.pdf',
    'materials/unit10/Lesson10.1_Independent_Practice.pdf',
    'materials/unit10/Lesson10.1_Slides.pdf',
    'materials/unit10/Lesson10.1_Teacher_Guide.pdf',
    'materials/unit10/Lesson10.1_Teacher_Notes.pdf',
    'materials/unit10/Lesson10.2_Independent_Practice.pdf',
    'materials/unit10/Lesson10.2_Slides.pdf',
    'materials/unit10/Lesson10.2_Teacher_Guide.pdf',
    'materials/unit10/Lesson10.2_Teacher_Notes.pdf',
    'materials/unit10/Unit10_Assessment_Pack.pdf',
    'materials/unit11/Lesson11.1_Slides.pdf',
    'materials/unit11/Lesson11.1_Teacher_Guide.pdf',
    'materials/unit11/Lesson11.2_Slides.pdf',
    'materials/unit11/Lesson11.2_Teacher_Guide.pdf',
    'materials/unit11/Unit11_Assessment_Pack.pdf',
    'materials/unit12/Lesson12.1_Slides.pdf',
    'materials/unit12/Lesson12.1_Teacher_Guide.pdf',
    'materials/unit12/Lesson12.2_Slides.pdf',
    'materials/unit12/Lesson12.2_Teacher_Guide.pdf',
    'materials/unit12/Lesson12.3_Slides.pdf',
    'materials/unit12/Lesson12.3_Teacher_Guide.pdf',
    'materials/unit12/Unit12_Assessment_Pack.pdf',
    'materials/unit13/Lesson13.1_Slides.pdf',
    'materials/unit13/Lesson13.1_Teacher_Guide.pdf',
    'materials/unit13/Lesson13.2_Slides.pdf',
    'materials/unit13/Lesson13.2_Teacher_Guide.pdf',
    'materials/unit13/Lesson13.3_Slides.pdf',
    'materials/unit13/Lesson13.3_Teacher_Guide.pdf',
    'materials/unit13/Unit13_Assessment_Pack.pdf',
    'materials/unit14/Lesson14.1_Slides.pdf',
    'materials/unit14/Lesson14.1_Teacher_Guide.pdf',
    'materials/unit14/Lesson14.2_Slides.pdf',
    'materials/unit14/Lesson14.2_Teacher_Guide.pdf',
    'materials/unit14/Unit14_Assessment_Pack.pdf',
    'materials/unit15/Lesson15.1_Slides.pdf',
    'materials/unit15/Lesson15.1_Teacher_Guide.pdf',
    'materials/unit15/Lesson15.2_Slides.pdf',
    'materials/unit15/Lesson15.2_Teacher_Guide.pdf',
    'materials/unit15/Lesson15.3_Slides.pdf',
    'materials/unit15/Lesson15.3_Teacher_Guide.pdf',
    'materials/unit15/Unit15_Assessment_Pack.pdf',
    'materials/unit16/Lesson16.1_Slides.pdf',
    'materials/unit16/Lesson16.1_Teacher_Guide.pdf',
    'materials/unit16/Lesson16.2_Slides.pdf',
    'materials/unit16/Lesson16.2_Teacher_Guide.pdf',
    'materials/unit16/Lesson16.3_Slides.pdf',
    'materials/unit16/Lesson16.3_Teacher_Guide.pdf',
    'materials/unit16/Unit16_Assessment_Pack.pdf',
    'materials/unit17/Lesson17.1_Slides.pdf',
    'materials/unit17/Lesson17.1_Teacher_Guide.pdf',
    'materials/unit17/Lesson17.2_Slides.pdf',
    'materials/unit17/Lesson17.2_Teacher_Guide.pdf',
    'materials/unit17/Unit17_Assessment_Pack.pdf',
    'materials/unit18/Lesson18.1_Slides.pdf',
    'materials/unit18/Lesson18.1_Teacher_Guide.pdf',
    'materials/unit18/Lesson18.2_Slides.pdf',
    'materials/unit18/Lesson18.2_Teacher_Guide.pdf',
    'materials/unit18/Unit18_Assessment_Pack.pdf',
    'materials/unit19/Lesson19.1_Slides.pdf',
    'materials/unit19/Lesson19.1_Teacher_Guide.pdf',
    'materials/unit19/Lesson19.2_Slides.pdf',
    'materials/unit19/Lesson19.2_Teacher_Guide.pdf',
    'materials/unit19/Unit19_Assessment_Pack.pdf',
    'materials/unit2/Lesson2.1_Independent_Practice.pdf',
    'materials/unit2/Lesson2.1_Slides.pdf',
    'materials/unit2/Lesson2.1_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.1_Teacher_Notes.pdf',
    'materials/unit2/Lesson2.2_Independent_Practice.pdf',
    'materials/unit2/Lesson2.2_Slides.pdf',
    'materials/unit2/Lesson2.2_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.2_Teacher_Notes.pdf',
    'materials/unit2/Lesson2.3_Independent_Practice.pdf',
    'materials/unit2/Lesson2.3_Slides.pdf',
    'materials/unit2/Lesson2.3_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.3_Teacher_Notes.pdf',
    'materials/unit2/Lesson2.4_Independent_Practice.pdf',
    'materials/unit2/Lesson2.4_Slides.pdf',
    'materials/unit2/Lesson2.4_Teacher_Guide.pdf',
    'materials/unit2/Lesson2.4_Teacher_Notes.pdf',
    'materials/unit2/Unit2_Assessment_Pack.pdf',
    'materials/unit20/Lesson20.1_Slides.pdf',
    'materials/unit20/Lesson20.1_Teacher_Guide.pdf',
    'materials/unit20/Lesson20.2_Slides.pdf',
    'materials/unit20/Lesson20.2_Teacher_Guide.pdf',
    'materials/unit20/Lesson20.3_Slides.pdf',
    'materials/unit20/Lesson20.3_Teacher_Guide.pdf',
    'materials/unit20/Unit20_Assessment_Pack.pdf',
    'materials/unit21/Lesson21.1_Slides.pdf',
    'materials/unit21/Lesson21.1_Teacher_Guide.pdf',
    'materials/unit21/Lesson21.2_Slides.pdf',
    'materials/unit21/Lesson21.2_Teacher_Guide.pdf',
    'materials/unit21/Unit21_Assessment_Pack.pdf',
    'materials/unit22/Lesson22.1_Slides.pdf',
    'materials/unit22/Lesson22.1_Teacher_Guide.pdf',
    'materials/unit22/Lesson22.2_Slides.pdf',
    'materials/unit22/Lesson22.2_Teacher_Guide.pdf',
    'materials/unit22/Lesson22.3_Slides.pdf',
    'materials/unit22/Lesson22.3_Teacher_Guide.pdf',
    'materials/unit22/Unit22_Assessment_Pack.pdf',
    'materials/unit3/Lesson3.1_Independent_Practice.pdf',
    'materials/unit3/Lesson3.1_Slides.pdf',
    'materials/unit3/Lesson3.1_Teacher_Guide.pdf',
    'materials/unit3/Lesson3.1_Teacher_Notes.pdf',
    'materials/unit3/Lesson3.2_Independent_Practice.pdf',
    'materials/unit3/Lesson3.2_Slides.pdf',
    'materials/unit3/Lesson3.2_Teacher_Guide.pdf',
    'materials/unit3/Lesson3.2_Teacher_Notes.pdf',
    'materials/unit3/Unit3_Assessment_Pack.pdf',
    'materials/unit4/Lesson4.1_Independent_Practice.pdf',
    'materials/unit4/Lesson4.1_Slides.pdf',
    'materials/unit4/Lesson4.1_Teacher_Guide.pdf',
    'materials/unit4/Lesson4.1_Teacher_Notes.pdf',
    'materials/unit4/Lesson4.2_Independent_Practice.pdf',
    'materials/unit4/Lesson4.2_Slides.pdf',
    'materials/unit4/Lesson4.2_Teacher_Guide.pdf',
    'materials/unit4/Lesson4.2_Teacher_Notes.pdf',
    'materials/unit4/Unit4_Assessment_Pack.pdf',
    'materials/unit5/Lesson5.1_Independent_Practice.pdf',
    'materials/unit5/Lesson5.1_Slides.pdf',
    'materials/unit5/Lesson5.1_Teacher_Guide.pdf',
    'materials/unit5/Lesson5.1_Teacher_Notes.pdf',
    'materials/unit5/Lesson5.2_Independent_Practice.pdf',
    'materials/unit5/Lesson5.2_Slides.pdf',
    'materials/unit5/Lesson5.2_Teacher_Guide.pdf',
    'materials/unit5/Lesson5.2_Teacher_Notes.pdf',
    'materials/unit5/Unit5_Assessment_Pack.pdf',
    'materials/unit6/Lesson6.1_Independent_Practice.pdf',
    'materials/unit6/Lesson6.1_Slides.pdf',
    'materials/unit6/Lesson6.1_Teacher_Guide.pdf',
    'materials/unit6/Lesson6.1_Teacher_Notes.pdf',
    'materials/unit6/Lesson6.2_Slides.pdf',
    'materials/unit6/Lesson6.2_ed_Independent_Practice.pdf',
    'materials/unit6/Lesson6.2_ed_Teacher_Guide.pdf',
    'materials/unit6/Lesson6.2_ed_Teacher_Notes.pdf',
    'materials/unit6/Lesson6.3_Independent_Practice.pdf',
    'materials/unit6/Lesson6.3_Slides.pdf',
    'materials/unit6/Lesson6.3_Teacher_Guide.pdf',
    'materials/unit6/Lesson6.3_Teacher_Notes.pdf',
    'materials/unit6/Unit6_Assessment_Pack.pdf',
    'materials/unit7/Lesson7.1_Independent_Practice.pdf',
    'materials/unit7/Lesson7.1_Slides.pdf',
    'materials/unit7/Lesson7.1_Teacher_Guide.pdf',
    'materials/unit7/Lesson7.1_Teacher_Notes.pdf',
    'materials/unit7/Lesson7.2_Independent_Practice.pdf',
    'materials/unit7/Lesson7.2_Slides.pdf',
    'materials/unit7/Lesson7.2_Teacher_Guide.pdf',
    'materials/unit7/Lesson7.2_Teacher_Notes.pdf',
    'materials/unit7/Lesson7.3_Independent_Practice.pdf',
    'materials/unit7/Lesson7.3_Slides.pdf',
    'materials/unit7/Lesson7.3_Teacher_Guide.pdf',
    'materials/unit7/Lesson7.3_Teacher_Notes.pdf',
    'materials/unit7/Unit7_Assessment_Pack.pdf',
    'materials/unit8/Lesson8.1_Independent_Practice.pdf',
    'materials/unit8/Lesson8.1_Slides.pdf',
    'materials/unit8/Lesson8.1_Teacher_Guide.pdf',
    'materials/unit8/Lesson8.1_Teacher_Notes.pdf',
    'materials/unit8/Lesson8.2_Independent_Practice.pdf',
    'materials/unit8/Lesson8.2_Slides.pdf',
    'materials/unit8/Lesson8.2_Teacher_Guide.pdf',
    'materials/unit8/Lesson8.2_Teacher_Notes.pdf',
    'materials/unit8/Lesson8.3_Independent_Practice.pdf',
    'materials/unit8/Lesson8.3_Slides.pdf',
    'materials/unit8/Lesson8.3_Teacher_Guide.pdf',
    'materials/unit8/Lesson8.3_Teacher_Notes.pdf',
    'materials/unit8/Unit8_Assessment_Pack.pdf',
    'materials/unit9/Lesson9.1_Independent_Practice.pdf',
    'materials/unit9/Lesson9.1_Slides.pdf',
    'materials/unit9/Lesson9.1_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.1_Teacher_Notes.pdf',
    'materials/unit9/Lesson9.2_Independent_Practice.pdf',
    'materials/unit9/Lesson9.2_Slides.pdf',
    'materials/unit9/Lesson9.2_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.2_Teacher_Notes.pdf',
    'materials/unit9/Lesson9.3_Independent_Practice.pdf',
    'materials/unit9/Lesson9.3_Slides.pdf',
    'materials/unit9/Lesson9.3_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.3_Teacher_Notes.pdf',
    'materials/unit9/Lesson9.4_Independent_Practice.pdf',
    'materials/unit9/Lesson9.4_Slides.pdf',
    'materials/unit9/Lesson9.4_Teacher_Guide.pdf',
    'materials/unit9/Lesson9.4_Teacher_Notes.pdf',
    'materials/unit9/Unit9_Assessment_Pack.pdf'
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
    const FILE_ORDER = ['Slideshow', 'Teacher Notes', 'Independent Practice', 'Teacher Guide', 'Assessments', 'Tests', 'Skill Tracker', 'Word List', 'Teacher-led checks', 'All teacher-led checks', 'Daily practice sheets', 'Independent worksheets'];
    function clearName(label, href) {
      const path = String(href || '');
      if (/Teacher_Led_Checks_Combined/.test(path)) return 'All teacher-led checks';
      if (/Teacher_Led_Checks/.test(path)) return 'Teacher-led checks';
      if (/Unit\d+_Assessment_Pack\.pdf$/.test(path)) return 'Tests';
      if (/Student_Phonics_Skill_Map\.pdf$/.test(path)) return 'Skill Tracker';
      if (/WordList/.test(path)) return 'Word List';
      if (label === 'Teacher pack' || label === 'Teacher Slides') return '';
      return label || '';
    }
    /* Old checks and older worksheet sets are replaced by Assessments and Independent Practice.
       They are left out of the panel only where the new kit exists. The files stay on disk. */
    const OLD_KINDS = ['Teacher-led checks', 'All teacher-led checks', 'Daily practice sheets', 'Independent worksheets'];
    function hasKit(files) {
      return (files.some(function (f) { return f.label === 'Assessments' || f.label === 'Teacher Guide'; })) &&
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
      const unitPack = 'materials/unit' + unit + '/Unit' + unit + '_Assessment_Pack.pdf';
      if (HAVE[unitPack]) keepShared({ label: 'Tests', href: unitPack });
      const skillMap = Number(unit) >= 11 && Number(unit) <= 22
        ? 'materials/Units11-22_Student_Phonics_Skill_Map.pdf'
        : 'materials/Units1-10_Student_Phonics_Skill_Map.pdf';
      if (Number(unit) >= 1 && Number(unit) <= 22 && HAVE[skillMap]) keepShared({ label: 'Skill Tracker', href: skillMap });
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
    function materialsParts(unit, lessons, focusN, hubFiles) {
      const decks = IR.slideDecks(unit, lessons, focusN, hubFiles);
      const h = IR.h;
      if (!decks.length || !h) return null;
      /* IR-100: calm, organized layout.
         Lesson view (focusN set): this lesson's three items as clear rows, Slideshow, Teacher Guide, Worksheets,
         each with one short line. Other files and other lessons sit quietly below.
         Unit view: one row per lesson, with the lesson name and the same three buttons lined up.
         Unit-wide files sit in their own section at the end. */
      const focusMode = focusN != null && focusN !== '';
      const INFO = {
        'Slideshow': ['Slideshow', 'Teach this lesson on the screen'],
        'Teacher Guide': ['Teacher Guide', 'The lesson plan and tips for each slide'],
        'Independent Practice': ['Worksheets', 'Pages your child does on their own'],
        'Assessments': ['Tests and Tracker', 'Pretest and end check'],
        'Teacher Notes': ['Teacher Notes', 'Notes for teaching this lesson'],
        'Word List': ['Word List', 'Words to practice']
      };
      const MAIN = ['Slideshow', 'Teacher Guide', 'Independent Practice'];
      const BTN = { 'Slideshow': 'Slideshow', 'Teacher Guide': 'Teacher Guide', 'Independent Practice': 'Worksheets' };
      function kindOf(label) {
        if (/practice sheets$/i.test(label)) return 'sheets';
        return label;
      }
      function pick(d, label) { return d.files.filter(function (f) { return f.label === label; })[0] || null; }
      function link(cls, f, d, text, name) {
        const external = String(f.href).charAt(0) !== '#';
        const a = h('a', {
          class: cls, href: f.href,
          target: external ? '_blank' : null,
          rel: external ? 'noopener' : null,
          'aria-label': d.title + '. ' + (name || f.label) + '.'
        }, text);
        if (!external) a.addEventListener('click', function () {
          const Snd = IR.Snd;
          if (Snd && Snd.stop) Snd.stop();
        });
        return a;
      }
      function heading(d) {
        const n = d.n == null ? '' : String(d.n);
        if (!n) return d.title;
        if (Number(unit) === 0 || /^Team\b/.test(d.title || '')) return d.title;
        return 'Lesson ' + n;
      }
      function extrasOf(d) {
        return d.files.filter(function (f) { return MAIN.indexOf(f.label) < 0 && !(d.pdf && f.href === d.pdf); });
      }
      function extraLinks(d, cls) {
        const box = h('div', { class: cls });
        extrasOf(d).forEach(function (f) {
          const name = f.label === 'Assessments' ? 'Tests and Tracker' : f.label;
          box.append(link('ul-tmextra', f, d, name, name));
        });
        return box.childNodes.length ? box : null;
      }
      /* Lesson view: one clear row per item. */
      function lessonPanel(d) {
        const card = h('section', { class: 'ul-tmfocus' });
        const head = h('header', { class: 'ul-tmhead' }, h('span', { class: 'ul-tmnum' }, heading(d)));
        if (heading(d) !== d.title) head.append(h('span', { class: 'ul-tmsub' }, d.title));
        card.append(head);
        const list = h('div', { class: 'ul-tmrows' });
        const mains = MAIN.map(function (k) { return pick(d, k); }).filter(Boolean);
        if (!mains.length && d.files.length) mains.push(d.files[0]);
        mains.forEach(function (f, i) {
          let info = INFO[f.label];
          if (!info && kindOf(f.label) === 'sheets') info = ['Worksheets', 'Pages to practice at home'];
          if (!info) info = [f.label === 'Slideshow' ? 'Slideshow' : f.label, ''];
          const row = link('ul-tmrow' + (f.label === 'Slideshow' || i === 0 ? ' is-main' : ''), f, d, '', info[0]);
          row.append(h('span', { class: 'ul-tmtext' }, h('b', null, info[0]), info[1] ? h('small', null, info[1]) : null));
          row.append(h('span', { class: 'ul-tmgo', 'aria-hidden': 'true' }, '\u203A'));
          list.append(row);
        });
        card.append(list);
        const used = {};
        mains.forEach(function (f) { used[f.href] = 1; });
        const rest = d.files.filter(function (f) { return !used[f.href] && MAIN.indexOf(f.label) < 0 && !(d.pdf && f.href === d.pdf); });
        const ex = h('div', { class: 'ul-tmextras' });
        rest.forEach(function (f) {
          const name = f.label === 'Assessments' ? 'Tests and Tracker' : f.label;
          ex.append(link('ul-tmextra', f, d, name, name));
        });
        if (ex.childNodes.length) card.append(ex);
        return card;
      }
      /* Unit view: one row per lesson. */
      function lessonRow(d) {
        const row = h('div', { class: 'ul-tmlesson' });
        const name = h('div', { class: 'ul-tmname' }, h('span', { class: 'ul-tmnum' }, heading(d)));
        if (heading(d) !== d.title) name.append(h('span', { class: 'ul-tmsub' }, d.title));
        row.append(name);
        const btns = h('div', { class: 'ul-tmbtns' });
        const mains = MAIN.map(function (k) { return pick(d, k); });
        const kitRow = !!(mains[1] || mains[2]);
        if (kitRow) {
          mains.forEach(function (f, i) {
            const label = BTN[MAIN[i]];
            if (f) btns.append(link('ul-tmbtn' + (i === 0 ? ' is-main' : ''), f, d, label, label));
            else btns.append(h('span', { class: 'ul-tmbtn is-empty', 'aria-hidden': 'true' }));
          });
        }
        const manyLoose = !kitRow && d.files.length > 2 && !!pick(d, 'Slideshow');
        if (!kitRow && !manyLoose) {
          d.files.forEach(function (f, i) {
            const label = kindOf(f.label) === 'sheets' ? 'Worksheets' : f.label;
            btns.append(link('ul-tmbtn' + (i === 0 ? ' is-main' : ''), f, d, label, f.label));
          });
          btns.classList.add('is-few');
        }
        if (manyLoose) {
          btns.append(link('ul-tmbtn is-main', pick(d, 'Slideshow'), d, 'Slideshow', 'Slideshow'));
          btns.classList.add('is-one');
        }
        row.append(btns);
        if (kitRow) {
          const ex = extraLinks(d, 'ul-tmextras is-row');
          if (ex) row.append(ex);
        } else if (manyLoose) {
          const box = h('div', { class: 'ul-tmextras is-row' });
          d.files.forEach(function (f) {
            if (f.label === 'Slideshow' || (d.pdf && f.href === d.pdf)) return;
            box.append(link('ul-tmextra', f, d, f.label, f.label));
          });
          if (box.childNodes.length) row.append(box);
        }
        return row;
      }
      function sharedSection(d) {
        const sec = h('section', { class: 'ul-tmshared' }, h('h3', { class: 'ul-tmsharedhead' }, 'For the whole ' + (Number(unit) === 0 ? 'Foundations' : 'unit')));
        const box = h('div', { class: 'ul-tmextras' });
        d.files.forEach(function (f) { box.append(link('ul-tmextra', f, d, f.label)); });
        sec.append(box);
        return sec;
      }
      const btn = makeButton();
      const panel = h('div', { class: 'ul-slidepop', hidden: '' });
      const lessonCards = decks.filter(function (d) { return d.n !== '' && d.n != null; });
      const sharedCards = decks.filter(function (d) { return d.n === '' || d.n == null; });
      panel.classList.add('ul-tmcalm');
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Slides and Printables');
      const unitName = Number(unit) === 0 ? 'Foundations' : ('Unit ' + unit);
      if (focusMode && lessonCards.length) {
        panel.append(lessonPanel(lessonCards[0]));
        const others = lessonCards.slice(1);
        if (others.length) {
          const more = h('div', { class: 'ul-tmmore', hidden: '' });
          others.slice().sort(function (a, b) { return parseFloat(a.n) - parseFloat(b.n); }).forEach(function (d) { more.append(lessonRow(d)); });
          const tog = h('button', { class: 'ul-slidetoggle ul-tmtoggle', type: 'button', 'aria-expanded': 'false' }, 'Other lessons in ' + unitName);
          tog.addEventListener('click', function (e) {
            e.stopPropagation();
            const open = more.hidden;
            more.hidden = !open;
            tog.setAttribute('aria-expanded', open ? 'true' : 'false');
          });
          panel.append(tog, more);
        }
      } else {
        panel.append(h('header', { class: 'ul-tmhead is-unit' }, h('span', { class: 'ul-tmnum' }, unitName), h('span', { class: 'ul-tmsub' }, 'Slides and Printables')));
        const listWrap = h('div', { class: 'ul-tmlist' });
        (lessonCards.length ? lessonCards : []).forEach(function (d) { listWrap.append(lessonRow(d)); });
        if (listWrap.childNodes.length) panel.append(listWrap);
      }
      sharedCards.forEach(function (d) { panel.append(sharedSection(d)); });
      /* IR-100 v3: a clear Close button in a sticky header at the top of the menu. */
      const closeBtn = h('button', { class: 'ul-tmclose', type: 'button', 'aria-label': 'Close' },
        h('span', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>' }));
      const closeBar = h('div', { class: 'ul-tmclosebar' }, closeBtn);
      panel.prepend(closeBar);
      function button(wrapClass) {
      const wrap = h('div', { class: wrapClass || 'ul-slidewrap' }, btn);
      closeBtn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(false); btn.focus(); });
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
      }
      function unitList() {
        const box = h('div', { class: 'ul-tmcalm tm-unitlist' });
        const listWrap = h('div', { class: 'ul-tmlist' });
        lessonCards.forEach(function (d) { listWrap.append(lessonRow(d)); });
        if (listWrap.childNodes.length) box.append(listWrap);
        sharedCards.forEach(function (d) { box.append(sharedSection(d)); });
        return box;
      }
      return { button: button, unitList: unitList };
    }
    function makeButton() {
      const h = IR.h;
      return h('button', {
        class: 'gt-slideshow ul-slideshow', type: 'button',
        'aria-expanded': 'false', 'aria-label': 'Slides and Printables'
      }, h('span', { class: 'ico', html: ICON }), h('span', null, LABEL));
    }
    IR.materialsButton = function (unit, lessons, wrapClass, focusN, hubFiles) {
      const parts = materialsParts(unit, lessons, focusN, hubFiles);
      return parts ? parts.button(wrapClass) : null;
    };
    /* IR-100: the same unit list (lesson rows plus unit-wide files) for the All Teacher Guides and Printables page. */
    IR.materialsUnitList = function (unit, lessons, hubFiles) {
      const parts = materialsParts(unit, lessons, '', hubFiles);
      return parts ? parts.unitList() : null;
    };
    IR.slidePdfList = LIST;
  }
  if (window.IR) api();
  else window.addEventListener('DOMContentLoaded', api);
})();
