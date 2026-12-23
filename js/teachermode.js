/* IR-129: Student Mode / Teacher Mode.
   Student Mode (default): clean choices with no number badges, the usual experience.
   Teacher Mode: every answer choice on a trail stop shows a big 1, 2, 3 number badge for the smart board,
   and the number keys 1 to 9 pick the matching choice.
   The switch lives only in the Home Settings dropdown. The choice is saved in localStorage as ir_teacher_mode ('1' or '0') and shown as body.teacher-mode. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const KEY = 'ir_teacher_mode';

  function read() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  let on = read();

  /* Answer choices that can miss a badge in the source (yes/no buttons, word-box choices). */
  const CHOICE_SEL = [
    '.u11t-yes', '.u11t-no',
    '.ir-wordrow:not(.gt-saywords) > .ir-wordbox',
    '.gt-trypick > .ir-wordbox',
    '.u11t-choice', '.gt-bin', '.gt-tile', '.gt-picpickbtn', '.gt-beatbtn', '.gt-vowelbtn', '.u11t-bell'
  ].join(', ');
  const TRAIL_SEL = '.gtrail, .u11trail';

  function apply() {
    if (document.body) document.body.classList.toggle('teacher-mode', on);
    document.querySelectorAll('.tm-switch').forEach(syncSwitch);
    scan();
  }
  function set(v) {
    on = !!v;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* private mode */ }
    apply();
  }

  /* ---------- missing badges ---------- */
  function visible(el) {
    return !!(el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden';
  }
  function ensureBadges(root) {
    const groups = new Map();
    root.querySelectorAll(CHOICE_SEL).forEach((b) => {
      const p = b.parentElement;
      if (!p) return;
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(b);
    });
    groups.forEach((list) => {
      /* A lone word box is a word to hear, not a choice. */
      if (list.length < 2 && list.every((b) => b.classList.contains('ir-wordbox') && !b.classList.contains('u11t-choice'))) return;
      list.forEach((b, i) => {
        let badge = b.querySelector(':scope > .irnum');
        if (!badge) {
          badge = IR.numBadge(i + 1);
          badge.classList.add('irnum-added');
          b.insertBefore(badge, b.firstChild);
          b.classList.add('tm-numhost');
        }
        b.setAttribute('data-tm-n', badge.textContent.trim() || String(i + 1));
      });
    });
    /* Choices that already had a badge: remember their number for the keyboard. */
    root.querySelectorAll('.irnum').forEach((n) => {
      const host = n.parentElement;
      if (host && !host.hasAttribute('data-tm-n')) host.setAttribute('data-tm-n', n.textContent.trim());
    });
  }

  let queued = false;
  function scan() {
    queued = false;
    document.querySelectorAll(TRAIL_SEL).forEach(ensureBadges);
    
  }
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(scan);
  }

  /* ---------- Settings dropdown switch: Student Mode | Teacher Mode ---------- */
  function makeSwitch(kind) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tm-switch tm-switch-' + kind;
    b.setAttribute('role', 'switch');
    const a = document.createElement('span'); a.className = 'tm-opt tm-opt-student'; a.textContent = 'Student Mode';
    const c = document.createElement('span'); c.className = 'tm-opt tm-opt-teacher'; c.textContent = 'Teacher Mode';
    b.append(a, c);
    b.addEventListener('click', (e) => { e.stopPropagation(); set(!on); });
    syncSwitch(b);
    return b;
  }
  function syncSwitch(b) {
    b.setAttribute('aria-checked', on ? 'true' : 'false');
    b.setAttribute('aria-label', (on ? 'Teacher Mode' : 'Student Mode') + ' is on. Switch to ' + (on ? 'Student Mode' : 'Teacher Mode') + '.');
    b.classList.toggle('is-teacher', on);
  }

  /* ---------- Settings dropdown row ---------- */
  function settingsRow() {
    const row = document.createElement('div');
    row.className = 'tm-settings';
    const text = document.createElement('div');
    text.className = 'tm-settings-text';
    const t = document.createElement('b'); t.textContent = 'Student Mode or Teacher Mode';
    const s = document.createElement('small'); s.textContent = 'Teacher Mode shows numbered choices (1, 2, 3) for the smart board';
    text.append(t, s);
    row.append(text, makeSwitch('settings'));
    return row;
  }

  /* ---------- number keys pick a choice in Teacher Mode ---------- */
  document.addEventListener('keydown', (e) => {
    if (!on || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!/^[1-9]$/.test(e.key)) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ''))) return;
    if (document.querySelector('#modal-root .modal, .homedrop-panel:not([hidden])')) return;
    const trail = document.querySelector('#app ' + '.gtrail, #app .u11trail');
    if (!trail) return;
    const hosts = [...trail.querySelectorAll('[data-tm-n]')].filter((b) => visible(b) && !b.disabled);
    if (!hosts.length) return;
    /* Group by parent; use the last group on screen (the current question). */
    const groups = [];
    hosts.forEach((b) => {
      const g = groups.find((x) => x.parent === b.parentElement);
      if (g) g.list.push(b); else groups.push({ parent: b.parentElement, list: [b] });
    });
    const pick = groups[groups.length - 1].list.find((b) => b.getAttribute('data-tm-n') === e.key);
    if (pick) { e.preventDefault(); pick.click(); }
  });

  window.addEventListener('storage', (e) => { if (e.key === KEY) { on = read(); apply(); } });

  IR.teacherMode = { isOn: () => on, set: set, settingsRow: settingsRow, scan: scan };

  function start() {
    apply();
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
