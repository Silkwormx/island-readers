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
})();
