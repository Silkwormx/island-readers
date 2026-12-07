/* Read-along word highlight (Dec 7 2026, Justine t2676u).
   While a story line plays, the word being spoken gets a soft yellow background. Nothing moves: the highlight is a
   background and a box-shadow (or the CSS Custom Highlight API for plain text), never a size or margin change.
   Timings live in audio/story-times.json, keyed by clip path: { t: normalized text, w: [[start, end], ...] } with one pair per word.
   They are made from the final clips by tools/story_audio.py. A clip with no timings, or one whose text is not on screen,
   simply plays with no highlight. Heart words keep their hearts: only the word text gets the background. */
(function () {
  'use strict';
  const IR = window.IR = window.IR || {};
  const SEL = '[data-hl], .u11t-storyline, .u11t-line, .llstoryline, .fs-allitline, .ft-sentence, .storyline, p.sentence';
  const WORD_SEL = ':scope > .u11t-w, :scope > .u11t-hw, :scope > .u11t-sentline > .u11t-w, :scope > .u11t-sentline > .u11t-hw, :scope > .irw';
  let times = null, loading = null, state = null;

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function normTok(s) { return norm(s).replace(/ /g, ''); }
  function load() {
    if (times) return Promise.resolve(times);
    if (!loading) {
      loading = fetch('audio/story-times.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((j) => { times = j || {}; return times; });
    }
    return loading;
  }
  function textOfWordEl(el) {
    const t = el.querySelector && el.querySelector('.u11t-hwtext');
    return (t || el).textContent;
  }
  /* Words on screen for a container, as [{ el, range, text }]. Prefers per-word spans; otherwise ranges over the text nodes. */
  function wordsOf(c) {
    const els = Array.prototype.slice.call(c.querySelectorAll(WORD_SEL));
    if (els.length) return els.map((el) => ({ el: (el.classList.contains('u11t-hw') && el.querySelector('.u11t-hwtext')) || el, text: textOfWordEl(el) }));
    if (!(window.CSS && CSS.highlights && window.Highlight)) return [];
    const walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && n.parentElement.closest('[aria-hidden="true"], .u11t-hwmark, .u11t-bubble') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    const nodes = []; let full = '';
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { nodes.push({ n: n, at: full.length }); full += n.nodeValue; }
    const at = (pos) => { for (let i = nodes.length - 1; i >= 0; i--) if (pos >= nodes[i].at) return { n: nodes[i].n, o: pos - nodes[i].at }; return null; };
    const out = []; const re = /\S+/g; let m;
    while ((m = re.exec(full))) {
      const a = at(m.index), b = at(m.index + m[0].length - 1);
      if (!a || !b) continue;
      const r = document.createRange();
      r.setStart(a.n, a.o); r.setEnd(b.n, b.o + 1);
      out.push({ range: r, text: m[0] });
    }
    return out;
  }
  function pick(entry) {
    const want = norm(entry.t);
    const cs = document.querySelectorAll(SEL);
    for (let i = 0; i < cs.length; i++) {
      const c = cs[i];
      if (!c.offsetParent && c.getClientRects().length === 0) continue;
      const all = wordsOf(c);
      if (norm(all.map((w) => w.text).join(' ')) !== want) continue;
      const ws = all.filter((w) => normTok(w.text));
      if (ws.length === entry.w.length) return ws;
      if (window.console && console.warn) console.warn('word highlight: word count differs', entry.t, ws.length, entry.w.length);
    }
    return null;
  }
  function clear() {
    if (!state) return;
    state.dead = true;
    cancelAnimationFrame(state.raf);
    state.words.forEach((w) => { if (w.el) w.el.classList.remove('irw-on'); });
    try { if (window.CSS && CSS.highlights) CSS.highlights.delete('irword'); } catch (e) { /* */ }
    state = null;
  }
  function paint(st, i) {
    if (st.cur === i) return;
    const prev = st.words[st.cur];
    if (prev && prev.el) prev.el.classList.remove('irw-on');
    st.cur = i;
    const w = st.words[i];
    if (w && w.el) w.el.classList.add('irw-on');
    try {
      if (window.CSS && CSS.highlights) {
        if (w && w.range) CSS.highlights.set('irword', new Highlight(w.range)); else CSS.highlights.delete('irword');
      }
    } catch (e) { /* */ }
  }
  /* Called by the audio player (core.js) for every clip. alive() turns false when another sound takes over. */
  function start(src, a, alive) {
    clear();
    if (!src || /^data:/.test(src)) return;
    load().then((T) => {
      const entry = T[src];
      if (!entry || !alive()) return;
      /* The page can render a frame after the sound starts: try again briefly. */
      let tries = 0;
      const go = () => {
        if (!alive()) return;
        const words = pick(entry);
        if (!words) { if (++tries < 12) setTimeout(go, 80); return; }
        clear();
        const st = state = { words: words, w: entry.w, cur: -1, raf: 0, dead: false };
        const tick = () => {
          if (st.dead || !alive()) { if (state === st) clear(); return; }
          const t = a.currentTime;
          let idx = -1;
          for (let i = 0; i < st.w.length; i++) {
            if (t >= st.w[i][0] - 0.03) idx = i; else break;
          }
          /* After the last word ends, let go quickly; between words keep the last word lit. */
          if (idx === st.w.length - 1 && t > st.w[idx][1] + 0.35) idx = -1;
          paint(st, idx);
          st.raf = requestAnimationFrame(tick);
        };
        st.raf = requestAnimationFrame(tick);
      };
      go();
    });
  }
  IR.Hl = { start: start, stop: clear, norm: norm, load: load };
})();
