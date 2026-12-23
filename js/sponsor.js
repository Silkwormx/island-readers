/* IR-143: Sponsor Code cohort tracking.
   An optional sponsor code (for example chevron, trimmed and case-insensitive) can be typed in the Settings menu
   or arrive as ?sponsor=chevron in the link. It is saved on this device as localStorage ir_sponsor_code.
   #/sponsor-impact shows an anonymous Sponsor Impact Summary: cohort code, classroom lessons taught (Teacher Mode,
   counted separately), Student Mode lessons and units completed, Student Mode phonics accuracy and mastery.
   No student names and no personal data. Copy Summary and Export JSON for sponsor updates. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, Snd } = IR;
  const KEY = 'ir_sponsor_code';
  const TEACHER_KEY = 'ir_sponsor_teacher_lessons_v1';
  const isTeacher = () => !!(IR.teacherMode && IR.teacherMode.isOn && IR.teacherMode.isOn());

  function clean(v) {
    return String(v == null ? '' : v).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32);
  }
  function get() { try { return clean(localStorage.getItem(KEY)); } catch (e) { return ''; } }
  function set(v) {
    const c = clean(v);
    try { if (c) localStorage.setItem(KEY, c); else localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    refreshBadges();
    return c;
  }
  /* Capture ?sponsor=code from the link, before or after the hash. */
  function capture() {
    try {
      const all = location.search + '&' + (location.hash.split('?')[1] || '');
      const m = /[?&]sponsor=([^&#]*)/.exec(all);
      if (m) {
        const c = clean(decodeURIComponent(m[1].replace(/\+/g, ' ')));
        if (c) set(c);
        /* Drop sponsor from the address so a later change or removal in Settings is not undone by a reload. */
        try {
          const q = new URLSearchParams(location.search); q.delete('sponsor');
          let hs = location.hash;
          if (hs.indexOf('?') >= 0) { const hp = new URLSearchParams(hs.split('?')[1]); hp.delete('sponsor'); hs = hs.split('?')[0] + (hp.toString() ? '?' + hp.toString() : ''); }
          history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q.toString() : '') + hs);
        } catch (e2) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
  }
  capture();

  /* ---------- Teacher Mode: aggregate classroom lessons taught (counted separately) ---------- */
  function teacherLog() { try { return JSON.parse(localStorage.getItem(TEACHER_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function countTeacherLesson() {
    if (!isTeacher()) return;
    const hs = location.hash || '';
    const m = /^#\/u(\d+)\/(u\d+)(?:\/(trail|meet|song)?)?$/.exec(hs) || /^#\/foundation\/?$/.exec(hs);
    if (!m) return;
    const id = m[2] ? m[2] : 'foundation';
    const log = teacherLog();
    const now = Date.now();
    const prev = log[id] || { opens: 0, at: 0 };
    if (now - (prev.at || 0) < 60000) return; /* one count per lesson per minute, so reloads do not inflate it */
    log[id] = { opens: (prev.opens || 0) + 1, at: now };
    try { localStorage.setItem(TEACHER_KEY, JSON.stringify(log)); } catch (e) { /* */ }
  }
  window.addEventListener('hashchange', countTeacherLesson);
  setTimeout(countTeacherLesson, 0);

  /* ---------- Student Mode progress (read only) ---------- */
  function lessonsByUnit() {
    const map = {};
    const list = IR.soundBoard && IR.soundBoard.lessonProgress ? IR.soundBoard.lessonProgress() : [];
    list.forEach((p) => { (map[p.unit] = map[p.unit] || []).push(p); });
    return map;
  }
  function studentStats() {
    const map = lessonsByUnit();
    let started = 0, completed = 0, unitsDone = 0, unitsStarted = 0;
    Object.keys(map).forEach((u) => {
      const ls = map[u];
      const s = ls.filter((x) => x.started).length;
      const d = ls.filter((x) => x.done).length;
      started += s; completed += d;
      if (s) unitsStarted++;
      let total = 0;
      try { total = IR.gemTrail && IR.gemTrail.lessonsIn ? IR.gemTrail.lessonsIn(parseInt(u, 10)).length : 0; } catch (e) { total = 0; }
      if (d && (total ? d >= total : d === ls.length)) unitsDone++;
    });
    /* phonics accuracy: stars earned on saved activities, 3 stars = 100% */
    let stars = 0, acts = 0, mastered = 0;
    const seen = new Set();
    const addActs = (st) => {
      const a = st && st.progress && st.progress.activities;
      if (!a) return;
      Object.keys(a).forEach((id) => {
        const x = a[id];
        if (!x || !x.completed) return;
        acts++; stars += Math.max(1, Math.min(3, x.stars || 1));
        if ((x.stars || 0) >= 3) mastered++;
      });
    };
    try {
      const book = JSON.parse(localStorage.getItem('ir_kids_v1') || 'null');
      if (book && book.kids) Object.keys(book.kids).forEach((id) => { seen.add(id); addActs(book.kids[id].state); });
    } catch (e) { /* */ }
    if (!seen.size) { try { addActs(IR.S()); } catch (e) { /* */ } }
    /* Trace and Spell results (saved in Student Mode only) */
    let tracePlays = 0, traceRight = 0, traceOf = 0;
    try {
      const t = JSON.parse(localStorage.getItem('ir_faded_trace_v1') || '{}') || {};
      Object.keys(t).forEach((k) => { tracePlays += t[k].plays || 0; traceRight += t[k].best || 0; traceOf += t[k].of || 0; });
    } catch (e) { /* */ }
    const accParts = [];
    if (acts) accParts.push(stars / (acts * 3));
    if (traceOf) accParts.push(traceRight / traceOf);
    const accuracy = accParts.length ? Math.round(100 * accParts.reduce((a, b) => a + b, 0) / accParts.length) : null;
    const bells = completed;
    return { lessonsStarted: started, lessonsCompleted: completed, unitsStarted, unitsCompleted: unitsDone,
      activitiesCompleted: acts, masteryCount: mastered + bells, accuracyPct: accuracy, traceAndSpellPlays: tracePlays };
  }
  function teacherStats() {
    const log = teacherLog();
    const ids = Object.keys(log);
    return { lessonsTaught: ids.reduce((n, k) => n + (log[k].opens || 0), 0), differentLessons: ids.length };
  }
  function summary() {
    return {
      app: 'Island Readers',
      report: 'Sponsor Impact Summary',
      cohort: get() || null,
      privacy: 'Anonymous aggregate counts only. No student names, no personal data.',
      classroom: teacherStats(),
      students: studentStats(),
      generatedAt: new Date().toISOString()
    };
  }
  function summaryText(s) {
    const st = s.students, cl = s.classroom;
    return [
      'Island Readers: Sponsor Impact Summary',
      'Sponsor cohort: ' + (s.cohort || 'none'),
      'Classroom lessons taught (Teacher Mode): ' + cl.lessonsTaught,
      'Student Mode lessons completed: ' + st.lessonsCompleted,
      'Student Mode units completed: ' + st.unitsCompleted,
      'Student Mode phonics accuracy: ' + (st.accuracyPct == null ? 'no data yet' : st.accuracyPct + '%'),
      'Student Mode mastery count: ' + st.masteryCount,
      'Privacy safe: anonymous aggregate counts only, no student names or personal data.',
      'Generated: ' + s.generatedAt
    ].join('\n');
  }

  /* ---------- Settings: code field + badge + link ---------- */
  function settingsBlock() {
    const wrap = h('div', { class: 'sp-settings' });
    const input = h('input', { class: 'sp-input', type: 'text', id: 'sp-code', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'For example, chevron', 'aria-label': 'Sponsor code (optional)' });
    input.value = get();
    const badge = h('p', { class: 'sp-badge', 'data-sp-badge': '' });
    const save = h('button', { class: 'sp-save', type: 'button' }, 'Save');
    const clear = h('button', { class: 'sp-clear', type: 'button' }, 'Remove');
    const link = h('a', { class: 'sp-link', href: '#/sponsor-impact' }, 'Sponsor Impact Summary');
    const sync = () => {
      const c = get();
      badge.textContent = c ? 'Sponsor Cohort: ' + c : 'No sponsor code on this device';
      badge.classList.toggle('is-on', !!c);
      clear.hidden = !c;
    };
    save.addEventListener('click', (e) => { e.stopPropagation(); set(input.value); input.value = get(); sync(); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); set(input.value); input.value = get(); sync(); } });
    clear.addEventListener('click', (e) => { e.stopPropagation(); set(''); input.value = ''; sync(); });
    link.addEventListener('click', () => { document.querySelectorAll('.homedrop-panel').forEach((p) => { p.hidden = true; }); });
    wrap.append(
      h('label', { class: 'sp-label', for: 'sp-code' }, 'Sponsor code (optional)'),
      h('div', { class: 'sp-row' }, input, save, clear),
      badge, link);
    sync();
    return wrap;
  }
  function refreshBadges() {
    document.querySelectorAll('[data-sp-badge]').forEach((b) => {
      const c = get();
      b.textContent = c ? 'Sponsor Cohort: ' + c : 'No sponsor code on this device';
      b.classList.toggle('is-on', !!c);
    });
  }
  function addSettings() {
    document.querySelectorAll('.homedrop-settings-panel').forEach((panel) => {
      if (panel.querySelector('.sp-settings')) return;
      const block = settingsBlock();
      const reset = panel.querySelector('.homedrop-reset');
      if (reset) panel.insertBefore(block, reset); else panel.append(block);
    });
  }
  let queued = false;
  function start() {
    new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; addSettings(); }); })
      .observe(document.body, { childList: true, subtree: true });
    addSettings();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  /* ---------- #/sponsor-impact ---------- */
  function stat(label, value, note) {
    return h('div', { class: 'sp-stat' }, h('span', { class: 'sp-stat-v' }, value), h('span', { class: 'sp-stat-l' }, label), note ? h('small', null, note) : null);
  }
  function render() {
    IR.newScreen();
    const app = document.getElementById('app');
    app.innerHTML = '';
    const s = summary();
    const st = s.students, cl = s.classroom;
    const status = h('p', { class: 'sp-status', role: 'status', 'aria-live': 'polite' });
    const copy = h('button', { class: 'sb-btn sb-blend', type: 'button', 'data-act': 'copy' }, 'Copy Summary');
    copy.addEventListener('click', async () => {
      const text = summaryText(summary());
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
      if (!ok) {
        try {
          const ta = h('textarea', { class: 'sp-copybox' }); ta.value = text; document.body.append(ta); ta.select();
          ok = document.execCommand('copy'); ta.remove();
        } catch (e) { ok = false; }
      }
      status.textContent = ok ? 'Summary copied.' : 'Copy did not work. Use Export JSON instead.';
    });
    const exp = h('button', { class: 'sb-btn', type: 'button', 'data-act': 'export' }, 'Export JSON');
    exp.addEventListener('click', () => {
      const data = summary();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = h('a', { href: URL.createObjectURL(blob), download: 'island-readers-sponsor-' + (data.cohort || 'none') + '.json' });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      status.textContent = 'JSON file saved.';
    });
    app.append(h('div', { class: 'screen sb-screen sp-screen' }, h('div', { class: 'sb-wrap' },
      h('div', { class: 'sb-top' },
        h('button', { class: 'sb-back', type: 'button', 'aria-label': 'Home', onclick: () => { Snd.stop(); location.hash = '#/home'; } }, h('span', { 'aria-hidden': 'true' }, '\u2039'), h('span', null, 'Home'))),
      h('header', { class: 'sb-head' }, h('p', { class: 'sb-kicker' }, 'Anonymous cohort report'), h('h1', null, 'Sponsor Impact Summary')),
      h('p', { class: 'sp-cohort' + (s.cohort ? ' is-on' : ''), 'data-sp-cohort': '' }, s.cohort ? 'Sponsor Cohort: ' + s.cohort : 'No sponsor code yet. Add one in Settings.'),
      h('section', { class: 'sp-group', 'aria-label': 'Classroom' },
        h('h2', null, 'Classroom (Teacher Mode)'),
        h('div', { class: 'sp-stats' }, stat('Classroom lessons taught', String(cl.lessonsTaught)), stat('Different lessons taught', String(cl.differentLessons)))),
      h('section', { class: 'sp-group', 'aria-label': 'Students' },
        h('h2', null, 'Students (Student Mode)'),
        h('div', { class: 'sp-stats' },
          stat('Lessons completed', String(st.lessonsCompleted)),
          stat('Units completed', String(st.unitsCompleted)),
          stat('Phonics accuracy', st.accuracyPct == null ? 'No data yet' : st.accuracyPct + '%', 'Average across saved Student Mode activities'),
          stat('Mastery count', String(st.masteryCount), 'Lessons finished plus activities with 3 stars'))),
      h('p', { class: 'sp-privacy' }, 'Privacy safe: anonymous aggregate counts only. No student names and no personal data are included.'),
      h('div', { class: 'sb-actions' }, copy, exp),
      status)));
  }
  function route(hash) {
    if (/^#\/sponsor-impact\/?$/.test(hash)) { render(); return true; }
    return false;
  }
  IR.sponsorRoute = route;
  IR.sponsor = { get, set, clean, summary, summaryText, render, capture };
})();
