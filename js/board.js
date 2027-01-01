/* Tap-to-place tile board used by Build-a-Word and Sentence Bridge. Tap a tile, then tap a box. */
(function () {
  'use strict';
  const { h, $$ } = window.IR;

  /* opts: tiles [{id,text,cls,style}], nSlots, slotsEl, bankEl, onFull(texts, board), onChange() */
  function TileBoard(opts) {
    const board = {
      tiles: opts.tiles, slots: new Array(opts.nSlots).fill(null), locked: false, hint: null,
      texts() { return this.slots.map((id) => (id == null ? null : this.tiles.find((t) => t.id === id).text)); },
      clear() { this.slots.fill(null); render(); },
      render: () => render()
    };
    let picked = null;
    const teach = () => document.body.classList.contains('teach');
    opts.tiles.forEach((t, i) => { if (t.n == null) t.n = i + 1; });
    function tileEl(t) {
      const el = h('button', { type: 'button', class: 'tile ' + (t.cls || '') + (picked === t.id ? ' picked' : ''), 'data-id': t.id, 'data-n': String(t.n), 'aria-label': t.n + ', ' + t.text, style: t.style || '' },
        window.IR.numBadge(t.n), h('span', { class: 'tileword' }, t.text));
      if (board.hint === t.id) el.classList.add('hint');
      attach(el, t.id);
      return el;
    }
    function render() {
      opts.slotsEl.innerHTML = ''; opts.bankEl.innerHTML = '';
      board.slots.forEach((id, i) => {
        const slot = h('div', { class: 'slot' + (id != null ? ' filled' : ''), 'data-i': i });
        if (id != null) slot.append(tileEl(board.tiles.find((t) => t.id === id)));
        slot.addEventListener('click', () => {
          if (picked == null || board.locked) return;
          const id = picked;
          picked = null;
          dropOn(id, i);
        });
        opts.slotsEl.append(slot);
      });
      board.tiles.filter((t) => !board.slots.includes(t.id)).forEach((t) => opts.bankEl.append(tileEl(t)));
      if (opts.onChange) opts.onChange(board);
    }
    function tap(id) {
      if (board.locked) return;
      const si = board.slots.indexOf(id);
      if (si >= 0) { board.slots[si] = null; picked = null; render(); return; }
      picked = picked === id ? null : id;
      render();
    }
    function dropOn(id, slotIdx) {
      const old = board.slots.indexOf(id);
      if (old >= 0) board.slots[old] = null;
      board.slots[slotIdx] = id; render(); checkFull();
    }
    function checkFull() {
      if (board.slots.every((s) => s != null) && opts.onFull) opts.onFull(board.texts(), board);
    }
    function slotAt(x, y) {
      const els = $$('.slot', opts.slotsEl);
      for (let i = 0; i < els.length; i++) {
        const r = els[i].getBoundingClientRect();
        if (x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10) return i;
      }
      return null;
    }
    function attach(el, id) {
      el.addEventListener('click', () => { tap(id); });
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(id); } });
    }
    render();
    return board;
  }
  window.IR.TileBoard = TileBoard;
})();
