/* Island Readers: Student Progress and Growth Report (teacher / parent view).
   Builds on the existing saved progress without changing it:
   - reader profiles: localStorage 'ir_kids_v1' (IR.kidList / IR.addKid / IR.useKid)
   - lesson trail gems: 'ir_gt_<lesson>_prog' (Unit 1 short a: 'ir_u11_prog') and first-try accuracy 'ir_u11_acc'
   - activity records: IR.S().progress.activities, unit checks, streak
   - placement result: IR.S().placement
   New data lives in its own key 'ir_tracker_v1' (a dated session log per reader profile), so older saves keep working.
   Everything stays on this device. No accounts, no servers. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const h = IR.h;
  const TKEY = 'ir_tracker_v1';
  const U11_PROG = 'ir_u11_prog';
  const U11_ACC = 'ir_u11_acc';
  const MAX_EVENTS = 800;
  const LS = window.localStorage;
  const rawGet = Storage.prototype.getItem;
  const rawSet = Storage.prototype.setItem;
  const get = (k) => { try { return rawGet.call(LS, k); } catch (e) { return null; } };
  function readJson(k, fallback) { try { const v = JSON.parse(get(k) || 'null'); return v == null ? fallback : v; } catch (e) { return fallback; } }

  /* ---------- unit and lesson catalog (Foundations + Units 1 to 22) ---------- */
  const UNIT_NAMES = ['Foundations: Letters and Sounds', 'Short Vowels and Floss', 'Blends', 'Digraphs', 'Glued Sounds', 'Silent e', 'Endings', 'Syllables', 'Tricky Sounds', 'Bossy R', 'More Bossy R', 'Long A and E Teams', 'Long O and I Teams', 'The oo Sounds', 'The au Sounds', 'Sliding Vowels', 'Tricky Teams', 'Soft c and g', 'Silent Letters', 'Suffixes', 'Suffix Spelling Rules', 'Prefixes', 'Big Endings'];
  const unitLabel = (u) => (u === 0 ? 'Foundations' : 'Unit ' + u);
  function lessonCatalog() {
    const out = []; const seen = {};
    const add = (L) => { if (!L || !L.key || seen[L.key]) return; seen[L.key] = 1; out.push({ key: L.key, unit: Number(L.unit) || 0, name: L.name || L.key, words: (L.bellWords || []).slice() }); };
    const d123 = window.IR_DATA_U123; const d4 = window.IR_DATA_U4;
    if (d123) (d123.lessons || []).forEach(add);
    if (d4) (d4.lessons || []).forEach(add);
    (window.IR_GT_PACKS || []).forEach((p) => (p.lessons || []).forEach(add));
    return out;
  }
  function lessonInfo(key) { return lessonCatalog().filter((L) => L.key === key)[0] || null; }
  function unitFromActivity(id) {
    id = String(id || '');
    const L = lessonInfo(id.split('_')[0]);
    if (L) return L.unit;
    if (/^ll_/.test(id)) return 0;
    if (/^(nk_|ng_|i3_|check$|listen$|intro$|meet$|review)/.test(id)) return 4;
    let m = /^u(\d)(\d)(?:_|$)/.exec(id);
    if (m) return Number(m[1]);
    m = /^u(\d\d)\d_/.exec(id); if (m) return Number(m[1]);
    return null;
  }
  function lessonTitle(L) {
    if (!L) return '';
    if (L.unit === 0) return L.name;
    return 'Lesson ' + L.unit + '.' + Number(L.key.slice(2)) + ' ' + L.name;
  }

  /* ---------- saved trail gems ---------- */
  function gemKey(lessonKey) { return lessonKey === 'u11' ? U11_PROG : 'ir_gt_' + lessonKey + '_prog'; }
  function gemsFor(lessonKey) {
    const g = readJson(gemKey(lessonKey), []);
    return Array.isArray(g) ? g : [];
  }
  function gemCount(g) {
    let stops = 0; let bell = false;
    g.forEach((x) => { if (x === 'bell' || x === 9) bell = true; else stops++; });
    return { stops: Math.min(stops, 9), bell: bell };
  }

  /* ---------- session log ---------- */
  function activeKid() {
    const list = IR.kidList ? IR.kidList() : [];
    return (list.filter((k) => k.active)[0] || { id: 'default', name: 'My reader' });
  }
  function loadLog() {
    const b = readJson(TKEY, null);
    if (b && b.v === 1 && b.kids && typeof b.kids === 'object') { if (!b.snap) b.snap = {}; if (!b.seen) b.seen = {}; return b; }
    return { v: 1, kids: {}, snap: {}, seen: {} };
  }
  function saveLog(b) { try { rawSet.call(LS, TKEY, JSON.stringify(b)); } catch (e) { /* storage blocked */ } }
  function eventsFor(kidId) { const b = loadLog(); return (b.kids[kidId] || []).slice(); }

  /* Practice minutes: time since the previous logged event, counted only when the gap is 30 minutes or less. */
  let lastEventAt = 0;
  function minutesSince(now) {
    const gap = lastEventAt ? (now - lastEventAt) / 60000 : 0;
    lastEventAt = now;
    if (!gap || gap > 30) return 1;
    return Math.max(0.5, Math.round(gap * 10) / 10);
  }
  function wordsMasteredNow() {
    const seen = {};
    lessonCatalog().forEach((L) => { if (gemCount(gemsFor(L.key)).bell) L.words.forEach((w) => { seen[String(w).toLowerCase()] = 1; }); });
    return Object.keys(seen).length;
  }
  function logEvent(ev) {
    if (IR.teacherMode && IR.teacherMode.isOn && IR.teacherMode.isOn()) return;
    try {
      const b = loadLog(); const kid = activeKid().id; const now = Date.now();
      const list = b.kids[kid] || (b.kids[kid] = []);
      const full = Object.assign({ t: new Date(now).toISOString(), min: minutesSince(now), words: wordsMasteredNow() }, ev);
      const prev = list[list.length - 1];
      if (prev && prev.kind === full.kind && prev.id === full.id && prev.score === full.score && now - Date.parse(prev.t) < 3000) return;
      list.push(full);
      if (list.length > MAX_EVENTS) list.splice(0, list.length - MAX_EVENTS);
      saveLog(b);
    } catch (e) { /* never break a lesson */ }
  }

  /* 1. Activity completions recorded through IR.recordActivity (lessons, games, unit checks, Foundations). */
  const rec0 = IR.recordActivity;
  IR.recordActivity = function (id, stars) {
    const out = rec0.apply(this, arguments);
    try {
      const s = Math.max(1, Math.min(3, Number(stars) || 1));
      const isCheck = /check$/.test(String(id));
      let score = null; let of = null; let pct;
      if (isCheck) {
        const S = IR.S();
        const c = id === 'check' ? S.check : id === 'nk_check' ? S.nkCheck : S[String(id).replace(/_check$/, '') + 'Check'];
        if (c && c.last != null) { score = Number(c.last); of = 10; pct = Math.round(score / of * 100); }
        else pct = s === 3 ? 90 : s === 2 ? 70 : 50;
      } else pct = s === 3 ? 100 : s === 2 ? 80 : 60;
      const unit = unitFromActivity(id);
      logEvent({ kind: isCheck ? 'check' : 'activity', id: String(id), unit: unit, label: activityLabel(id, unit), score: pct, correct: score, total: of, stars: s });
    } catch (e) { /* ignore */ }
    return out;
  };
  function activityLabel(id, unit) {
    id = String(id);
    if (id === 'check') return 'Unit 4 ng Check';
    const L = lessonInfo(id.split('_')[0]);
    const part = id.split('_').slice(1).join(' ').replace(/\bcheck\b/, 'Check');
    if (L) return lessonTitle(L) + (part ? ': ' + part : '');
    if (/^ll_/.test(id)) return 'Foundations letters: ' + id.replace(/^ll_/, '').replace(/_/g, ' ');
    return (unit != null ? unitLabel(unit) + ': ' : '') + id.replace(/_/g, ' ');
  }

  /* 2. Trail stop gems and finish bells: watch writes to the gem keys (no lesson code is changed). */
  const STOP_NAMES = { meet: 'Meet the sound', song: 'Song', listen: 'Find the sounds', hear: 'Hear and tap', ears: 'Listening games', build: 'Build a word', pics: 'Picture match', sort: 'Word sort', chain: 'Word chain', story: 'Story', ask: 'Story questions', fill: 'Finish the sentence', bell: 'Finish bells' };
  function onGemWrite(lessonKey, before, after) {
    const L = lessonInfo(lessonKey) || { key: lessonKey, unit: unitFromActivity(lessonKey + '_'), name: lessonKey, words: [] };
    const was = {}; (before || []).forEach((x) => { was[String(x === 9 ? 'bell' : x)] = 1; });
    const fresh = (after || []).map((x) => String(x === 9 ? 'bell' : x)).filter((x) => !was[x]);
    fresh.forEach((stop) => {
      if (stop === 'bell') logEvent({ kind: 'bell', id: lessonKey + ':bell', lesson: lessonKey, unit: L.unit, label: lessonTitle(L) + ': finish bells', score: null });
      else logEvent({ kind: 'stop', id: lessonKey + ':' + stop, lesson: lessonKey, unit: L.unit, label: lessonTitle(L) + ': ' + (STOP_NAMES[stop] || stop), score: null });
    });
  }
  function onAccWrite(after) {
    if (IR.teacherMode && IR.teacherMode.isOn && IR.teacherMode.isOn()) return;
    /* Unit 1 short a stores first-try accuracy per stop; attach it to the matching recent stop event. */
    try {
      const b = loadLog(); const kid = activeKid().id; const list = b.kids[kid] || [];
      let changed = false;
      Object.keys(after || {}).forEach((stop) => {
        const a = after[stop]; if (!a || !a.firstN) return;
        for (let i = list.length - 1; i >= 0 && i >= list.length - 6; i--) {
          const e = list[i];
          if (e.id === 'u11:' + stop && e.score == null) { e.correct = a.firstOk; e.total = a.firstN; e.score = Math.round(a.firstOk / a.firstN * 100); changed = true; break; }
        }
      });
      if (changed) saveLog(b);
    } catch (e) { /* ignore */ }
  }
  Storage.prototype.setItem = function (key, value) {
    let before = null; let watch = null;
    if (this === LS && typeof key === 'string') {
      const m = /^ir_gt_(u\d+)_prog$/.exec(key);
      if (m) { watch = m[1]; before = readJson(key, []); }
      else if (key === U11_PROG) { watch = 'u11'; before = readJson(key, []); }
    }
    const out = rawSet.apply(this, arguments);
    try {
      if (watch) { const after = JSON.parse(String(value)); if (Array.isArray(after)) onGemWrite(watch, Array.isArray(before) ? before : [], after); }
      else if (this === LS && key === U11_ACC) onAccWrite(JSON.parse(String(value)));
    } catch (e) { /* ignore */ }
    return out;
  };

  /* 3. Placement results: saved on the reader profile as IR.S().placement. Logged once per result time. */
  function placementPct(rec) {
    let right = 0; let of = 0;
    Object.keys((rec && rec.units) || {}).forEach((k) => {
      const r = rec.units[k];
      if (r && r.full && r.full.of) { right += r.full.right; of += r.full.of; }
      else if (r && r.probe && r.probe.of) { right += r.probe.right; of += r.probe.of; }
    });
    Object.keys((rec && rec.rows) || {}).forEach((k) => { const r = rec.rows[k]; if (r && r.of) { right += r.right; of += r.of; } });
    return of ? Math.round(right / of * 100) : null;
  }
  function notePlacement() {
    try {
      const S = IR.S(); const rec = S && S.placement;
      if (!rec || !rec.at) return;
      const b = loadLog(); const kid = activeKid().id;
      if (b.seen['place:' + kid] === rec.at) return;
      const already = (b.kids[kid] || []).some((e) => e.kind === 'placement' && e.at === rec.at);
      b.seen['place:' + kid] = rec.at;
      if (!already) {
        const list = b.kids[kid] || (b.kids[kid] = []);
        const st = rec.start || {};
        list.push({ t: rec.at, kind: 'placement', id: 'placement', at: rec.at, unit: st.team ? 0 : (st.unit != null ? st.unit : null), label: 'Placement test' + (rec.start ? ': start at ' + (st.team ? 'Foundations Team ' + st.team : unitLabel(st.unit)) : ''), score: placementPct(rec), min: 12, words: wordsMasteredNow() });
        list.sort((a, c) => Date.parse(a.t) - Date.parse(c.t));
      }
      saveLog(b);
    } catch (e) { /* ignore */ }
  }

  /* 4. Progress saved before this report existed: add one \"Earlier progress\" entry per started lesson, once. */
  function backfill() {
    try {
      const b = loadLog(); const kid = activeKid().id;
      /* Trail gems saved before this report existed belong to the original reader profile only. */
      if (kid !== 'default') { notePlacement(); return; }
      const snap = b.snap[kid] || (b.snap[kid] = {});
      const list = b.kids[kid] || (b.kids[kid] = []);
      let changed = false;
      lessonCatalog().forEach((L) => {
        const c = gemCount(gemsFor(L.key));
        if (snap[L.key] == null) {
          snap[L.key] = 1; changed = true;
          const logged = list.some((e) => e.lesson === L.key);
          if ((c.stops || c.bell) && !logged) {
            list.push({ t: null, kind: 'earlier', id: L.key + ':earlier', lesson: L.key, unit: L.unit, label: lessonTitle(L) + ': earlier progress (' + c.stops + ' of 9 stops' + (c.bell ? ', bells rung' : '') + ')', score: null, min: 0, words: null });
          }
        }
      });
      if (changed) saveLog(b);
    } catch (e) { /* ignore */ }
    notePlacement();
  }

  /* ---------- metrics ---------- */
  function band(pct, started) {
    if (!started) return 'none';
    if (pct >= 90) return 'mastered';
    if (pct >= 70) return 'growing';
    return 'reteach';
  }
  const BAND_TEXT = { mastered: 'Mastered', growing: 'Growing', reteach: 'Needs reteach', none: 'Not started' };
  function skillMatrix(st, useGems) {
    const S = st || IR.S();
    const cat = lessonCatalog();
    const acts = (S.progress && S.progress.activities) || {};
    const checks = {};
    if (S.check && S.check.best != null) checks.ng = S.check.best;
    if (S.nkCheck && S.nkCheck.best != null) checks.nk = S.nkCheck.best;
    Object.keys(S).forEach((k) => { const m = /^(u\d\d)Check$/.exec(k); if (m && S[k] && S[k].best != null) checks[m[1]] = S[k].best; });
    const rows = [];
    for (let u = 0; u <= 22; u++) {
      const lessons = cat.filter((L) => L.unit === u);
      let stops = 0; let total = 0; let bells = 0; let started = false;
      const detail = lessons.map((L) => {
        const c = useGems === false ? { stops: 0, bell: false } : gemCount(gemsFor(L.key));
        stops += c.stops + (c.bell ? 1 : 0); total += 10; if (c.bell) bells++;
        if (c.stops || c.bell) started = true;
        return { key: L.key, title: lessonTitle(L), stops: c.stops, bell: c.bell };
      });
      let actN = 0; let actStars = 0;
      Object.keys(acts).forEach((id) => { if (acts[id] && acts[id].completed && unitFromActivity(id) === u) { actN++; actStars += acts[id].stars || 1; } });
      if (actN) started = true;
      let pct = total ? Math.round(stops / total * 100) : 0;
      if (!stops && actN) pct = Math.round(actStars / (actN * 3) * 100);
      let check = null;
      if (u === 4) { const v = [checks.ng, checks.nk].filter((x) => x != null); if (v.length) check = Math.min.apply(null, v); }
      lessons.forEach((L) => { if (checks[L.key] != null) check = check == null ? checks[L.key] : Math.min(check, checks[L.key]); });
      if (u === 5 && S.u5Check && S.u5Check.best != null) check = S.u5Check.best;
      if (check != null) { started = true; pct = Math.round(check / 10 * 100); }
      /* With no unit check yet, a unit still in progress is Growing unless every lesson's bells are rung. */
      let bd = band(pct, started);
      if (check == null && started && lessons.length && bells < lessons.length && bd !== 'none') bd = pct >= 90 ? 'mastered' : 'growing';
      if (check == null && started && lessons.length && bells >= lessons.length) { bd = 'mastered'; pct = Math.max(pct, 90); }
      rows.push({ unit: u, name: UNIT_NAMES[u], pct: pct, started: started, band: bd, lessons: detail, bells: bells, lessonCount: lessons.length, check: check });
    }
    return rows;
  }
  function overallMastery(rows) {
    const started = rows.filter((r) => r.started);
    if (!started.length) return null;
    return Math.round(started.reduce((a, r) => a + r.pct, 0) / started.length);
  }
  function currentUnit(rows, st) {
    for (let u = 0; u <= 22; u++) { if (rows[u].started && rows[u].band !== 'mastered') return u; }
    const last = rows.filter((r) => r.started).pop();
    if (last) return Math.min(22, last.unit + (last.band === 'mastered' ? 1 : 0));
    const p = st && st.placement;
    if (p && p.start) return p.start.team ? 0 : p.start.unit;
    if (!st && IR.placement && IR.placement.savedStart) { const s = IR.placement.savedStart(); if (s) return s.team ? 0 : s.unit; }
    return null;
  }
  function dayKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function sessionsThisWeek(events) {
    const now = new Date(); const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    const days = {};
    events.forEach((e) => { if (!e.t) return; const d = new Date(e.t); if (d >= start) days[dayKey(d)] = 1; });
    return Object.keys(days).length;
  }
  function nextStep(e, rows) {
    if (e.kind === 'placement') return e.unit != null ? 'Begin at ' + unitLabel(e.unit) : 'Begin Foundations';
    const r = e.unit != null ? rows[e.unit] : null;
    if (e.score != null && e.score < 70) return 'Reteach ' + (e.unit != null ? unitLabel(e.unit) : 'this skill') + ': teach the lesson again';
    if (e.score != null && e.score < 90) return 'Review: one more practice round';
    if (e.kind === 'bell' && r && r.lessonCount && r.bells >= r.lessonCount) return e.unit >= 22 ? 'Program complete!' : 'Move on to ' + unitLabel(e.unit + 1);
    if (e.kind === 'bell') return 'Next lesson in ' + unitLabel(e.unit);
    if (e.score == null) return 'Keep going on the trail';
    return 'Move on to the next stop';
  }

  /* ---------- sample data (never saved) ---------- */
  function sampleData() {
    const day = 86400000; const now = Date.now();
    const plan = [[56, 0, 45], [52, 0, 62], [47, 1, 70], [42, 1, 78], [36, 2, 74], [30, 2, 85], [24, 3, 88], [18, 3, 92], [12, 4, 84], [6, 4, 93], [1, 5, 90]];
    const events = plan.map((p, i) => ({ t: new Date(now - p[0] * day).toISOString(), kind: i % 3 === 2 ? 'bell' : 'stop', unit: p[1], lesson: null, label: unitLabel(p[1]) + (i % 3 === 2 ? ': finish bells' : ': trail stop'), score: p[2], min: 10 + (i % 3) * 2, words: 6 + i * 7, sample: true }));
    events.unshift({ t: new Date(now - 60 * day).toISOString(), kind: 'placement', unit: 1, label: 'Placement test: start at Unit 1', score: 40, min: 12, words: 0, sample: true });
    const pcts = [100, 95, 90, 80, 72, 40];
    const rows = [];
    for (let u = 0; u <= 22; u++) rows.push({ unit: u, name: UNIT_NAMES[u], pct: u < pcts.length ? pcts[u] : 0, started: u < pcts.length, band: band(u < pcts.length ? pcts[u] : 0, u < pcts.length), lessons: [], bells: 0, lessonCount: 0, check: null });
    return { events: events, rows: rows, streak: 4, sessions: 3, words: 76, current: 5 };
  }

  /* ---------- chart ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs, ...kids) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs || {}) if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    kids.flat().forEach((c) => { if (c != null) el.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return el;
  }
  function fmtDate(t) { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); }
  function chartPoints(events) {
    const dated = events.filter((e) => e.t).sort((a, b) => Date.parse(a.t) - Date.parse(b.t));
    const pts = []; let sum = 0; let n = 0; const bells = {};
    dated.forEach((e) => {
      if (e.kind === 'bell' && e.lesson) bells[e.lesson] = 1;
      if (e.sample && e.kind === 'bell') bells['s' + e.unit + '_' + e.t] = 1;
      if (e.score != null && e.kind !== 'placement') { sum += e.score; n++; }
      const mastery = e.kind === 'placement' ? e.score : (n ? Math.round(sum / n) : null);
      const key = dayKey(new Date(e.t));
      const p = { t: Date.parse(e.t), key: key, mastery: mastery, units: Object.keys(bells).length, baseline: e.kind === 'placement' };
      if (pts.length && pts[pts.length - 1].key === key && !p.baseline && !pts[pts.length - 1].baseline) pts[pts.length - 1] = Object.assign(pts[pts.length - 1], { mastery: p.mastery != null ? p.mastery : pts[pts.length - 1].mastery, units: p.units });
      else pts.push(p);
    });
    return pts;
  }
  function growthChart(events, sample, nowPct) {
    const pts = chartPoints(events);
    if (pts.length < 2) {
      return h('div', { class: 'trk-empty' },
        h('p', null, h('b', null, 'No growth line yet.')),
        h('p', null, nowPct != null ? 'Saved progress so far shows ' + nowPct + '% mastery. The line grows as new lessons, stops and checks are finished.' : 'The line starts once this reader finishes a placement test or a lesson stop.'),
        h('p', null, 'Want to see how the chart looks with weeks of practice? Turn on Preview Sample Data.'));
    }
    const W = 720, H = 300, L = 56, R = 50, Tp = 22, B = 46;
    const t0 = Math.min.apply(null, pts.map((p) => p.t)), t1 = Math.max.apply(null, pts.map((p) => p.t));
    const span = Math.max(1, t1 - t0);
    const x = (t) => L + (t - t0) / span * (W - L - R);
    const y = (v) => Tp + (100 - v) / 100 * (H - Tp - B);
    const maxUnits = Math.max(4, Math.max.apply(null, pts.map((p) => p.units)) + 1);
    const yu = (v) => Tp + (maxUnits - v) / maxUnits * (H - Tp - B);
    const g = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'trk-chart', role: 'img', 'aria-label': (sample ? 'Example data. ' : '') + 'Growth over time: mastery percent and lessons finished' });
    [0, 25, 50, 75, 100].forEach((v) => {
      g.append(svgEl('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'trk-grid' }));
      g.append(svgEl('text', { x: L - 8, y: y(v) + 5, class: 'trk-axis', 'text-anchor': 'end' }, v + '%'));
    });
    g.append(svgEl('line', { x1: L, x2: W - R, y1: y(90), y2: y(90), class: 'trk-goal' }));
    g.append(svgEl('text', { x: W - R - 4, y: y(90) - 6, class: 'trk-goaltext', 'text-anchor': 'end' }, 'Mastery goal 90%'));
    const scored = pts.filter((p) => p.mastery != null);
    if (scored.length) {
      const line = scored.map((p, i) => (i ? 'L' : 'M') + x(p.t).toFixed(1) + ' ' + y(p.mastery).toFixed(1)).join(' ');
      g.append(svgEl('path', { d: line + ' L' + x(scored[scored.length - 1].t).toFixed(1) + ' ' + y(0) + ' L' + x(scored[0].t).toFixed(1) + ' ' + y(0) + ' Z', class: 'trk-area' }));
      g.append(svgEl('path', { d: line, class: 'trk-line' }));
      scored.forEach((p) => {
        if (p.baseline) {
          g.append(svgEl('path', { d: 'M' + x(p.t) + ' ' + (y(p.mastery) - 9) + ' L' + (x(p.t) + 9) + ' ' + y(p.mastery) + ' L' + x(p.t) + ' ' + (y(p.mastery) + 9) + ' L' + (x(p.t) - 9) + ' ' + y(p.mastery) + ' Z', class: 'trk-base' }));
          g.append(svgEl('text', { x: x(p.t) + 14, y: y(p.mastery) + 24, class: 'trk-basetext' }, 'Baseline ' + p.mastery + '%'));
        } else g.append(svgEl('circle', { cx: x(p.t), cy: y(p.mastery), r: 5, class: 'trk-dot' }));
      });
    }
    const uline = pts.map((p, i) => (i ? 'L' : 'M') + x(p.t).toFixed(1) + ' ' + yu(p.units).toFixed(1)).join(' ');
    g.append(svgEl('path', { d: uline, class: 'trk-uline' }));
    for (let v = 0; v <= maxUnits; v += Math.ceil(maxUnits / 4)) g.append(svgEl('text', { x: W - R + 8, y: yu(v) + 5, class: 'trk-axis' }, String(v)));
    const ticks = pts.length <= 6 ? pts : [pts[0], pts[Math.floor(pts.length / 3)], pts[Math.floor(2 * pts.length / 3)], pts[pts.length - 1]];
    ticks.forEach((p, i) => g.append(svgEl('text', { x: x(p.t), y: H - 16, class: 'trk-axis', 'text-anchor': i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle' }, fmtDate(p.t))));
    return g;
  }

  /* ---------- backup ---------- */
  function gemSnapshotAll() {
    const out = {};
    lessonCatalog().forEach((L) => { const k = gemKey(L.key); const v = get(k); if (v != null) out[k] = v; });
    [U11_ACC, 'ir_start_team', 'ir_start_bell'].forEach((k) => { const v = get(k); if (v != null) out[k] = v; });
    return out;
  }
  function exportBackup() {
    const data = { kind: 'island-readers-backup', v: 1, exportedAt: new Date().toISOString(), kids: readJson('ir_kids_v1', null), activeState: readJson('ir_sample_ng_v1', null), tracker: loadLog(), gems: gemSnapshotAll() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'island-readers-backup-' + dayKey(new Date()) + '.json' });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    return data;
  }
  function importBackup(text) {
    const d = JSON.parse(text);
    if (!d || d.kind !== 'island-readers-backup' || !d.kids || !d.kids.kids || !d.kids.active || !d.kids.kids[d.kids.active]) throw new Error('This file is not an Island Readers backup.');
    rawSet.call(LS, 'ir_kids_v1', JSON.stringify(d.kids));
    const st = d.kids.kids[d.kids.active].state || d.activeState;
    if (st) rawSet.call(LS, 'ir_sample_ng_v1', JSON.stringify(st));
    if (d.tracker && d.tracker.v === 1) rawSet.call(LS, TKEY, JSON.stringify(d.tracker));
    if (d.gems && typeof d.gems === 'object') Object.keys(d.gems).forEach((k) => { if (/^(ir_gt_u\d+_prog|ir_u11_prog|ir_u11_acc|ir_start_team|ir_start_bell)$/.test(k)) rawSet.call(LS, k, String(d.gems[k])); });
    return true;
  }


  /* ---------- Sponsor Impact Summary (anonymous totals across every reader on this device) ---------- */
  function sponsorSummary() {
    const book = readJson('ir_kids_v1', null);
    const kids = book && book.kids ? book.kids : { default: { state: IR.S() } };
    const activeId = book && book.active ? book.active : 'default';
    const log = loadLog();
    let students = 0; let masterySum = 0; let masteryN = 0; let gainedSum = 0; let gainedN = 0; let sessions = 0; let minutes = 0; let skillsMastered = 0;
    Object.keys(kids).forEach((id) => {
      const st = id === activeId ? IR.S() : (kids[id].state || {});
      const rows = id === activeId ? skillMatrix() : skillMatrix(st, false);
      const ev = (log.kids[id] || []);
      const acts = (st.progress && st.progress.activities) || {};
      const hasAny = rows.some((r) => r.started) || ev.length || Object.keys(acts).length || st.placement;
      if (!hasAny) return;
      students++;
      const m = overallMastery(rows);
      if (m != null) { masterySum += m; masteryN++; }
      skillsMastered += rows.filter((r) => r.band === 'mastered').length;
      const reached = rows.filter((r) => r.started).map((r) => r.unit);
      const now = reached.length ? Math.max.apply(null, reached) : null;
      const pl = st.placement;
      let base = null;
      if (pl && pl.start) base = pl.start.team ? 0 : pl.start.unit;
      else if (reached.length) base = Math.min.apply(null, reached);
      if (now != null && base != null) { gainedSum += Math.max(0, now - base); gainedN++; }
      const days = {};
      ev.forEach((e) => { if (e.t && e.kind !== 'earlier') days[dayKey(new Date(e.t))] = 1; if (e.min && e.kind !== 'earlier') minutes += e.min; });
      sessions += Object.keys(days).length;
    });
    return {
      kind: 'island-readers-sponsor-impact',
      generatedAt: new Date().toISOString(),
      students: students,
      averageUnitsGainedFromBaseline: gainedN ? Math.round(gainedSum / gainedN * 10) / 10 : null,
      overallMasteryPct: masteryN ? Math.round(masterySum / masteryN) : null,
      skillsMasteredTotal: skillsMastered,
      wordsMasteredTotal: wordsMasteredNow(),
      practiceSessionsTotal: sessions,
      practiceMinutesTotal: Math.round(minutes),
      note: 'Anonymous totals from this device only. No student names or personal details are included.'
    };
  }
  function exportSponsor() {
    const d = sponsorSummary();
    const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'island-readers-sponsor-impact-' + dayKey(new Date()) + '.json' });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    return d;
  }
  function sponsorCard() {
    const d = sponsorSummary();
    const v = (x, suf) => (x == null ? 'No data' : String(x) + (suf || ''));
    const cell = (label, value, sub) => h('div', { class: 'trk-kpi trk-sp' }, h('span', { class: 'trk-kpilab' }, label), h('b', { class: 'trk-kpival' }, value), sub ? h('span', { class: 'trk-kpisub' }, sub) : null);
    const btn = h('button', { class: 'trk-btn noprint', type: 'button', onclick: () => { exportSponsor(); toast('Anonymous sponsor summary downloaded.'); } }, 'Export Sponsor Summary (JSON)');
    return h('section', { class: 'trk-card trk-sponsor' },
      h('div', { class: 'trk-cardhead' }, h('h3', null, 'Sponsor Impact Summary'), btn),
      h('p', { class: 'trk-note' }, 'Anonymous totals for every reader on this device. No student names are included, so it is safe to share with schools and sponsors.'),
      h('div', { class: 'trk-kpis trk-spkpis' },
        cell('Students Tracked', String(d.students), 'Readers with saved progress'),
        cell('Average Units Gained', v(d.averageUnitsGainedFromBaseline), 'From placement baseline to current unit'),
        cell('Overall Mastery', v(d.overallMasteryPct, '%'), 'Average across students'),
        cell('Words Mastered', String(d.wordsMasteredTotal), 'Bell words from finished lessons'),
        cell('Practice Sessions', String(d.practiceSessionsTotal), d.practiceMinutesTotal ? 'About ' + d.practiceMinutesTotal + ' practice minutes' : 'Practice days logged')));
  }

  /* ---------- screen ---------- */
  let sampleOn = false;
  let viewKid = null;
  function progressTabs(active) {
    const tab = (id, label, href) => h('a', { class: 'trk-tab' + (active === id ? ' on' : ''), href: href, role: 'tab', 'aria-selected': active === id ? 'true' : 'false' }, label);
    return h('nav', { class: 'trk-tabs', 'aria-label': 'My Progress views' },
      tab('map', 'Island Map and Badges', '#/trail'),
      tab('report', 'Teacher / Parent Growth Report', '#/tracker'));
  }
  function kpi(label, value, sub) {
    return h('div', { class: 'trk-kpi' }, h('span', { class: 'trk-kpilab' }, label), h('b', { class: 'trk-kpival' }, value), sub ? h('span', { class: 'trk-kpisub' }, sub) : null);
  }
  function toast(msg) { if (IR.ui && IR.ui.toast) IR.ui.toast(msg); }

  function render(app) {
    IR.newScreen();
    backfill();
    const kids = IR.kidList ? IR.kidList() : [];
    const active = activeKid();
    if (!viewKid || !kids.some((k) => k.id === viewKid)) viewKid = active.id;
    const viewing = kids.filter((k) => k.id === viewKid)[0] || active;
    const isActive = viewing.id === active.id;
    const book = readJson('ir_kids_v1', null);
    const otherState = !isActive && book && book.kids[viewing.id] ? (book.kids[viewing.id].state || {}) : null;
    const realRows = isActive ? skillMatrix() : skillMatrix(otherState, false);
    const realEvents = eventsFor(viewing.id);
    const sample = sampleOn ? sampleData() : null;
    const rows = sample ? sample.rows : realRows;
    const events = sample ? sample.events : realEvents;
    const overall = overallMastery(rows);
    const cur = sample ? sample.current : currentUnit(realRows, otherState);
    const words = sample ? sample.words : (isActive ? wordsMasteredNow() : null);
    const streak = sample ? sample.streak : (isActive && IR.streakInfo ? IR.streakInfo().count : ((otherState && otherState.streak && otherState.streak.count) || 0));
    const week = sample ? sample.sessions : sessionsThisWeek(realEvents);
    const place = isActive ? (IR.S().placement || null) : (otherState && otherState.placement) || null;

    const root = h('div', { class: 'screen trkpage' });
    const wrap = h('div', { class: 'trkwrap' });
    root.append(wrap);
    wrap.append(h('div', { class: 'trk-top noprint' }, IR.ui.homeButton()));
    wrap.append(h('h1', { class: 'trk-h1' }, 'My Progress'));
    wrap.append(progressTabs('report'));

    const sel = h('select', { class: 'trk-select', 'aria-label': 'Student' }, ...kids.map((k) => h('option', { value: k.id, selected: k.id === viewing.id }, k.name + (k.active ? ' (active)' : ''))));
    sel.addEventListener('change', () => { viewKid = sel.value; render(app); });
    const addBtn = h('button', { class: 'trk-btn', type: 'button' }, '+ Add Student');
    const addBox = h('div', { class: 'trk-addbox noprint', hidden: '' });
    const nameIn = h('input', { class: 'trk-input', type: 'text', maxlength: '16', placeholder: 'First name', 'aria-label': 'New student first name' });
    const addGo = h('button', { class: 'trk-btn primary', type: 'button' }, 'Add');
    addBtn.addEventListener('click', () => { addBox.hidden = !addBox.hidden; if (!addBox.hidden) nameIn.focus(); });
    const doAdd = () => {
      const id = IR.addKid(nameIn.value, 'zip');
      if (!id) { toast('Type a first name.'); return; }
      viewKid = id; sampleOn = false; render(app); toast('Student added. This reader is now playing.');
    };
    addGo.addEventListener('click', doAdd);
    nameIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAdd(); });
    addBox.append(nameIn, addGo);
    const playBtn = !isActive ? h('button', { class: 'trk-btn', type: 'button', onclick: () => { IR.useKid(viewing.id); render(app); toast(viewing.name + ' is now playing.'); } }, 'Make ' + viewing.name + ' the active reader') : null;

    const expBtn = h('button', { class: 'trk-btn', type: 'button', onclick: () => { exportBackup(); toast('Backup downloaded.'); } }, 'Export Backup (JSON)');
    const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'trk-file', 'aria-label': 'Choose a backup file' });
    const impBtn = h('button', { class: 'trk-btn', type: 'button' }, 'Import Backup');
    let pending = null;
    impBtn.addEventListener('click', () => {
      if (pending != null) {
        try { importBackup(pending); location.reload(); } catch (e) { toast(e.message || 'Could not read this backup.'); pending = null; impBtn.textContent = 'Import Backup'; }
        return;
      }
      file.click();
    });
    file.addEventListener('change', () => {
      const f = file.files && file.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { pending = String(rd.result); impBtn.textContent = 'Tap again to restore this backup'; };
      rd.readAsText(f);
    });
    const printBtn = h('button', { class: 'trk-btn primary', type: 'button', onclick: () => window.print() }, 'Print Student Report');

    wrap.append(h('div', { class: 'trk-bar noprint' },
      h('label', { class: 'trk-field' }, h('span', null, 'Student'), sel),
      addBtn, playBtn,
      h('span', { class: 'trk-spacer' }),
      expBtn, impBtn, file, printBtn));
    wrap.append(addBox);

    wrap.append(h('div', { class: 'trk-reporthead' },
      h('h2', null, 'Growth Report: ' + viewing.name),
      h('p', { class: 'trk-sub' }, 'Report date ' + new Date().toLocaleDateString() + (place && place.at ? '. Placement test ' + new Date(place.at).toLocaleDateString() : '') + '. Saved on this device only.')));

    if (sample) wrap.append(h('p', { class: 'trk-samplebanner', role: 'status' }, 'Example data: this is a preview of how the report looks. It is not the real progress of ' + viewing.name + '.'));
    if (!isActive) wrap.append(h('p', { class: 'trk-note' }, viewing.name + ' is not the reader playing now. Lesson trail gems are saved once per device, so this view shows activity records and the session log for ' + viewing.name + '.'));

    const curText = cur == null ? 'Not started' : unitLabel(cur);
    const curSub = cur == null ? 'Start with the placement test' : UNIT_NAMES[cur] + (place && place.start ? '. Placement start: ' + (place.start.team ? 'Team ' + place.start.team : unitLabel(place.start.unit)) : '');
    wrap.append(h('div', { class: 'trk-kpis' },
      kpi('Current Unit and Level', curText, curSub),
      kpi('Overall Mastery', overall == null ? 'No data' : overall + '%', 'Average of started skills'),
      kpi('Words Mastered', words == null ? 'Active reader only' : String(words), 'Bell words from finished lessons'),
      kpi('Practice Streak', streak + (streak === 1 ? ' day' : ' days'), week + (week === 1 ? ' session' : ' sessions') + ' this week')));

    const toggle = h('button', { class: 'trk-btn trk-toggle' + (sampleOn ? ' on' : ''), type: 'button', 'aria-pressed': sampleOn ? 'true' : 'false' }, sampleOn ? 'Hide Sample Data' : 'Preview Sample Data');
    toggle.addEventListener('click', () => { sampleOn = !sampleOn; render(app); });
    wrap.append(h('section', { class: 'trk-card' },
      h('div', { class: 'trk-cardhead' }, h('h3', null, 'Growth Over Time'), h('div', { class: 'trk-toggwrap noprint' }, toggle, h('span', { class: 'trk-note' }, 'Sample data is only an example'))),
      growthChart(events, !!sample, overall),
      h('div', { class: 'trk-legend' },
        h('span', null, h('i', { class: 'lg-line' }), 'Mastery %'),
        h('span', null, h('i', { class: 'lg-units' }), 'Lessons finished (right side)'),
        h('span', null, h('i', { class: 'lg-base' }), 'Placement baseline'))));

    const matrix = h('div', { class: 'trk-matrix' }, ...rows.map((r) => h('div', { class: 'trk-skill b-' + r.band },
      h('span', { class: 'trk-skillunit' }, unitLabel(r.unit)),
      h('span', { class: 'trk-skillname' }, r.name),
      h('span', { class: 'trk-skillbar', 'aria-hidden': 'true' }, h('i', { style: 'width:' + (r.started ? Math.max(4, r.pct) : 0) + '%' })),
      h('span', { class: 'trk-skillmeta' }, h('b', null, r.started ? r.pct + '%' : ''), h('span', null, BAND_TEXT[r.band])))));
    wrap.append(h('section', { class: 'trk-card' },
      h('div', { class: 'trk-cardhead' }, h('h3', null, 'Phonics Skill Mastery')),
      h('div', { class: 'trk-legend' },
        h('span', null, h('i', { class: 'lg-b b-mastered' }), 'Mastered: 90% or more (9 to 10 of 10)'),
        h('span', null, h('i', { class: 'lg-b b-growing' }), 'Growing: 70 to 89% (7 to 8 of 10)'),
        h('span', null, h('i', { class: 'lg-b b-reteach' }), 'Needs reteach: below 70% (6 or below)'),
        h('span', null, h('i', { class: 'lg-b b-none' }), 'Not started')),
      matrix));

    const recent = events.slice().sort((a, b) => (b.t ? Date.parse(b.t) : 0) - (a.t ? Date.parse(a.t) : 0)).slice(0, 15);
    const tbody = h('tbody', null, ...recent.map((e) => h('tr', null,
      h('td', { 'data-lab': 'Date' }, e.t ? new Date(e.t).toLocaleDateString() : 'Earlier'),
      h('td', { 'data-lab': 'Unit or skill' }, e.label || (e.unit != null ? unitLabel(e.unit) : '')),
      h('td', { 'data-lab': 'Score' }, e.score != null ? e.score + '%' + (e.correct != null ? ' (' + e.correct + ' of ' + e.total + ')' : '') : 'Done'),
      h('td', { 'data-lab': 'Minutes' }, e.min ? String(e.min) : ''),
      h('td', { 'data-lab': 'Next step' }, nextStep(e, rows)))));
    const table = recent.length
      ? h('table', { class: 'trk-table' }, h('thead', null, h('tr', null, ...['Date', 'Unit or skill', 'Score', 'Minutes', 'Next recommended step'].map((x) => h('th', null, x)))), tbody)
      : h('p', { class: 'trk-empty' }, 'No sessions logged yet. Finished stops, activities, unit checks and the placement test will appear here.');
    wrap.append(h('section', { class: 'trk-card' }, h('div', { class: 'trk-cardhead' }, h('h3', null, 'Recent Activity')), table));
    wrap.append(sponsorCard());
    wrap.append(h('p', { class: 'trk-fine' }, 'Scores use first-try answers where the lesson records them, unit checks out of 10, and stars earned. Progress saved before this report was added shows as Earlier.'));
    app.innerHTML = '';
    app.append(root);
  }

  IR.progressTabs = progressTabs;
  IR.tracker = { render: render, logEvent: logEvent, exportBackup: exportBackup, importBackup: importBackup, skillMatrix: skillMatrix, eventsFor: eventsFor, sponsorSummary: sponsorSummary, progressTabs: progressTabs };
  backfill();
  /* A direct link to #/tracker loads before this file on first open: draw the report once it is ready. */
  if ((location.hash || '').startsWith('#/tracker') && !document.querySelector('.trkpage')) { try { const app = document.getElementById('app'); if (app) render(app); } catch (e) { /* ignore */ } }
})();
