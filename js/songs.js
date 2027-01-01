/* Songs index (home page Songs tile). One row per lesson song stop, in course order: Foundations, then Units 1 to 22.
   The list is read from the gem trail's song data (IR.gemTrail.songIndex), so a new song or MP3 shows up here with no second list.
   A row with an MP3 has a play button. A row without one says "Coming soon". Tapping a row opens that song's own page (#/songs/<lesson>).
   Back goes straight to the Songs index, and the index's Home button goes straight home. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, icon, Snd } = IR;
  let preview = null;

  function stopPreview() {
    if (!preview) return;
    try { preview.audio.pause(); } catch (e) { /* */ }
    preview.btn.classList.remove('is-on');
    preview.btn.setAttribute('aria-label', 'Play ' + preview.title);
    preview.btn.innerHTML = '';
    preview.btn.append(icon('play'));
    preview = null;
  }

  function playButton(song) {
    const btn = h('button', { class: 'songplay', type: 'button', 'aria-label': 'Play ' + song.title }, icon('play'));
    btn.addEventListener('click', () => {
      if (preview && preview.btn === btn) { stopPreview(); return; }
      stopPreview();
      try { Snd.stop(); } catch (e) { /* */ }
      if (Snd.hideFallback) Snd.hideFallback();
      Snd.unlocked = true;
      const audio = new Audio(song.src);
      audio.setAttribute('playsinline', '');
      preview = { audio: audio, btn: btn, title: song.title };
      btn.classList.add('is-on');
      btn.setAttribute('aria-label', 'Pause ' + song.title);
      btn.innerHTML = '';
      btn.append(icon('pause'));
      audio.addEventListener('ended', () => { if (preview && preview.btn === btn) stopPreview(); });
      audio.addEventListener('error', () => {
        if (preview && preview.btn === btn) stopPreview();
        btn.disabled = true;
        btn.setAttribute('aria-label', song.title + '. The song file is not in the app yet.');
      });
      const p = audio.play();
      if (p && p.catch) p.catch(() => { if (preview && preview.btn === btn) stopPreview(); });
    });
    return btn;
  }

  function row(song) {
    const ready = !!song.src;
    const main = h('a', {
      class: 'songrow-main', href: '#/songs/' + song.key,
      'aria-label': song.lessonLabel + '. ' + song.title + (ready ? '.' : '. Coming soon.')
    },
      song.cover ? h('img', { src: song.cover.src, alt: '', loading: 'lazy' }) : h('span', { class: 'songrow-nopic', 'aria-hidden': 'true' }, icon('music')),
      h('span', { class: 'songrow-txt' },
        h('span', { class: 'u11t-liblevel' }, song.lessonLabel),
        h('b', null, song.title),
        ready ? null : h('span', { class: 'songrow-soon' }, 'Coming soon')));
    return h('div', { class: 'songrow' + (ready ? ' is-ready' : ' is-soon') }, main, ready ? playButton(song) : h('span', { class: 'songrow-pad', 'aria-hidden': 'true' }));
  }

  function index(app) {
    IR.newScreen();
    stopPreview();
    const songs = (IR.gemTrail && IR.gemTrail.songIndex) ? IR.gemTrail.songIndex() : [];
    const ready = songs.filter((s) => s.src).length;
    const list = h('div', { class: 'songlist' });
    let unit = null;
    let box = null;
    songs.forEach((song) => {
      if (song.unit !== unit) {
        unit = song.unit;
        const head = h('h2', { class: 'songunit', style: '--bell:' + song.bell },
          h('span', { class: 'songunit-dot', 'aria-hidden': 'true' }),
          song.unitName + (song.unitTitle ? ' \u00b7 ' + song.unitTitle : ''));
        box = h('div', { class: 'songunit-rows', style: '--bell:' + song.bell });
        list.append(head, box);
      }
      box.append(row(song));
    });
    if (!songs.length) list.append(h('p', { class: 'calm' }, 'Songs will be here soon.'));
    app.append(h('div', { class: 'screen home simplepage songspage' },
      h('div', { class: 'mwrap' },
        h('div', { class: 'gtop' }, IR.ui.pageNav('#/home')),
        h('h1', null, 'Songs'),
        h('p', { class: 'calm' }, 'Tap a song to sing along. ' + ready + ' of ' + songs.length + ' songs are ready.'),
        list)));
    window.addEventListener("hashchange", () => stopPreview(), { once: true });
  }

  IR.songsScreen = function (app, hash) {
    const m = /^#\/songs\/([a-z0-9]+)/.exec(String(hash || ''));
    if (m && IR.gemTrail && IR.gemTrail.songPlayer && IR.gemTrail.songPlayer(app, m[1])) return;
    index(app);
  };

  /* Playable songs only, in unit and lesson order. A lesson with no song, or a song
     whose MP3 is not in yet, is skipped so Next song never lands on a dead end. */
  IR.songPlayable = function (list) {
    const rows = list || ((IR.gemTrail && IR.gemTrail.songIndex) ? IR.gemTrail.songIndex() : []);
    return rows.filter(function (s) { return s && s.key && s.src; });
  };
  IR.songStep = function (key, dir, list) {
    const rows = IR.songPlayable(list);
    const i = rows.findIndex(function (s) { return s.key === key; });
    if (i < 0) {
      const all = list || ((IR.gemTrail && IR.gemTrail.songIndex) ? IR.gemTrail.songIndex() : []);
      const at = all.findIndex(function (s) { return s && s.key === key; });
      if (dir < 0) {
        for (let k = (at < 0 ? all.length : at) - 1; k >= 0; k--) if (all[k] && all[k].src) return all[k];
        return null;
      }
      for (let k = Math.max(0, at + 1); k < all.length; k++) if (all[k] && all[k].src) return all[k];
      return null;
    }
    const n = i + (dir < 0 ? -1 : 1);
    return rows[n] || null;
  };
  IR.songNext = function (key, list) { return IR.songStep(key, 1, list); };
  IR.songPrev = function (key, list) { return IR.songStep(key, -1, list); };

  function songSession() {
    const hsh = String(location.hash || '');
    return /^#\/songs\//.test(hsh) || /\/trail\/song\/?$/.test(hsh);
  }
  function songHref(song) {
    if (!song) return '';
    if (/^#\/songs\//.test(String(location.hash || ''))) return '#/songs/' + song.key;
    const unit = song.unit === 0 ? 0 : song.unit;
    return '#/u' + unit + '/' + song.key + '/trail/song';
  }
  function songBackHref() {
    if (/^#\/songs\//.test(String(location.hash || ''))) {
      return (IR.hubOrigin && IR.hubOrigin() === 'songs' && IR.hubHome) ? IR.hubHome('songs') : '#/songs';
    }
    const m = /^#\/u(\d+)\//.exec(String(location.hash || ''));
    return m ? '#/u' + m[1] : '#/songs';
  }
  function goSong(song) {
    if (IR.Snd) IR.Snd.stop();
    const href = songHref(song);
    if (href && location.hash !== href) location.hash = href;
  }

  /* Previous / Next on the song player, and the end card after the song finishes.
     The end card reuses the Story Books Next Story look, plus a 5 second countdown the child can cancel. */
  IR.songAttach = function (view, key) {
    if (!view || !view.screen || !songSession()) return;
    const screen = view.screen;
    const card = screen.querySelector('.u11t-song');
    if (!card || card.querySelector('.ir-songpair')) return;
    const prev = IR.songPrev(key);
    const next = IR.songNext(key);
    const pair = h('div', { class: 'ir-songpair' });
    const prevBtn = h('button', { class: 'btn ir-songprev', type: 'button', 'aria-label': prev ? 'Previous song: ' + prev.title : 'Previous song' }, 'Previous song');
    const nextBtn = h('button', { class: 'btn ir-songnext', type: 'button', 'aria-label': next ? 'Next song: ' + next.title : 'Next song' }, 'Next song');
    prevBtn.disabled = !prev;
    nextBtn.disabled = !next;
    prevBtn.addEventListener('click', function () { if (prev) goSong(prev); });
    nextBtn.addEventListener('click', function () { if (next) goSong(next); });
    pair.append(prevBtn, nextBtn);
    card.append(pair);

    const back = screen.querySelector('.ir-back');
    const forward = screen.querySelector('.ir-forward');
    if (back) {
      back.disabled = !prev;
      back.setAttribute('aria-label', 'Previous song');
      if (back.lastChild && back.lastChild.nodeType === 3) back.lastChild.textContent = 'Previous';
      back.addEventListener('click', function (e) {
        e.stopImmediatePropagation();
        if (prev) goSong(prev);
      }, true);
    }
    if (forward) {
      forward.style.display = '';
      forward.disabled = !next;
      forward.setAttribute('aria-label', 'Next song');
      if (forward.firstChild && forward.firstChild.nodeType === 3) forward.firstChild.textContent = 'Next song';
      forward.addEventListener('click', function (e) {
        e.stopImmediatePropagation();
        if (next) goSong(next);
      }, true);
    }

    let timer = 0;
    let left = 0;
    function clearCount() {
      if (timer) { clearInterval(timer); timer = 0; }
    }
    IR.songShowEnd = function (endedKey) {
      if (endedKey !== key || !screen.isConnected) return;
      clearCount();
      const old = card.querySelector('.ir-songend');
      if (old) old.remove();
      const end = h('div', { class: 'ir-libend ir-songend' + (next ? '' : ' is-last') });
      if (!next) {
        const done = h('p', { class: 'ir-songdone' }, 'All songs done');
        const row = h('div', { class: 'ir-libend-row' });
        const backBtn = h('button', { class: 'btn ir-libagain', type: 'button', 'aria-label': 'Back' },
          h('span', { class: 'ir-libagain-lab' }, 'Back'));
        backBtn.addEventListener('click', function () {
          if (IR.Snd) IR.Snd.stop();
          location.hash = songBackHref();
        });
        row.append(backBtn);
        end.append(done, row);
        card.append(end);
        return;
      }
      const count = h('p', { class: 'ir-songcount', 'aria-live': 'polite' }, 'Next song in 5');
      const cancel = h('button', { class: 'btn ir-songstay', type: 'button', 'aria-label': 'Cancel auto next song' }, 'Stay');
      const row = h('div', { class: 'ir-libend-row' });
      const again = h('button', { class: 'btn ir-libagain', type: 'button', 'aria-label': 'Sing again' },
        h('span', { class: 'ir-libagain-lab' }, 'Sing again'));
      const nb = h('button', { class: 'btn primary ir-libnext', type: 'button', 'aria-label': 'Next song: ' + next.title },
        h('span', { class: 'ir-libnext-lab' }, 'Next song', h('span', { class: 'ir-libnext-arrow', 'aria-hidden': 'true' }, ' →')),
        h('span', { class: 'ir-libnext-title' }, next.title));
      function stay() {
        clearCount();
        count.textContent = 'Next song is ready when you are.';
        cancel.hidden = true;
      }
      cancel.addEventListener('click', stay);
      again.addEventListener('click', function () {
        stay();
        const play = screen.querySelector('.u11t-songplay');
        if (play) play.click();
      });
      nb.addEventListener('click', function () { clearCount(); goSong(next); });
      row.append(again, nb);
      end.append(count, cancel, row);
      card.append(end);
      left = 5;
      timer = setInterval(function () {
        if (!screen.isConnected) { clearCount(); return; }
        left -= 1;
        if (left <= 0) { clearCount(); goSong(next); return; }
        count.textContent = 'Next song in ' + left;
      }, 1000);
    };
  };
})();
