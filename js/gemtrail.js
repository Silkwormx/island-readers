/* Gem trails for Units 1 to 3 (IR-26, Dec 4 2026). Same layout and flow as the Unit 1 short a trail:
   open the unit, walk the trail, earn 10 gems (ruby, fire opal, amber, topaz, emerald, aquamarine,
   sapphire, amethyst, rose quartz, and gold for ringing the bells).
   Every unit has its own look from its Banyan Bells island: bell color and shape, path shape, scenery, badge.
   All lessons in a unit are built from the lesson data (data_u123.js), so one engine serves every lesson.
   Already-built games stay in the sidebar Practice tab. Animations are gentle and switch off for
   prefers-reduced-motion. Nothing moves on story pages while a child reads. */
(function () {
  'use strict';
  const IR = window.IR;
  const P123 = window.IR_DATA_U123;
  if (!IR || !P123) return;
  /* Unit 4 Glued Sounds (data_u4.js, IR-29) joins the same engine. Merged here only, so the
     older Units 1 to 3 lists (library, skills, practice) do not change. */
  const P4 = window.IR_DATA_U4;
  const PACK = { units: Object.assign({}, P123.units, P4 ? P4.units : {}), lessons: P123.lessons.concat(P4 ? P4.lessons : []) };
  /* Units 5 and up (IR-30) join the same engine as data packs: each data_gt_uN.js pushes
     { units, lessons, themes, ask, kind, songs, teach, review } onto window.IR_GT_PACKS. */
  const PACKS = (window.IR_GT_PACKS || []).slice();
  PACKS.forEach((p) => { Object.assign(PACK.units, p.units || {}); PACK.lessons = PACK.lessons.concat(p.lessons || []); });
  const PACK_UNITS = {};
  PACKS.forEach((p) => Object.keys(p.themes || {}).forEach((u) => { PACK_UNITS[u] = p; }));
  const { h, icon, shuffle, Snd } = IR;
  function unitBackTile(T) {
    const label = IR.backToLabel ? IR.backToLabel(T) : ('Back to Unit ' + (T && T.unit != null ? T.unit : ''));
    const b = h('button', {
      class: 'us-tile us-back',
      type: 'button',
      'aria-label': label
    },
      h('span', { class: 'us-tile-ico', 'aria-hidden': 'true' }, icon('back')),
      h('span', { class: 'us-tile-name' }, label));
    b.addEventListener('click', () => {
      Snd.stop();
      clearTimeout(timer);
      const href = '#/u' + T.unit;
      if (location.hash !== href) location.hash = href;
    });
    return b;
  }
  const shuffleAnswer = IR.shuffleAnswer || function (list) { return shuffle(list); };
  const SFX = (IR.A && IR.A.sfx) || {};
  const PREVIEW_NEXT = true;
  /* Stops unlock in order. The gong or bell opens after the 9 trail gems are in; ringing it earns the gold gem. */
  const OPEN_ALL = false;
  const FOCUS = '#C95A10';
  const SITTING = 5;
  let timer = 0;

  /* After a song ends, wait this long before the next step's audio starts, so the next page does not talk at once. */
  const AFTER_SONG_MS = 600;
  function markSongEnded() { IR._songEndedAt = Date.now(); }
  function holdAfterSong() {
    const from = IR._songEndedAt || Date.now();
    IR._holdAudioUntil = from + AFTER_SONG_MS;
    IR._songEndedAt = 0;
  }
  function waitAfterSong(fn) {
    const wait = (IR._holdAudioUntil || 0) - Date.now();
    IR._holdAudioUntil = 0;
    if (wait > 50) return (IR.sleep ? IR.sleep(wait) : new Promise((r) => setTimeout(r, wait))).then(fn);
    return fn();
  }
  IR.AFTER_SONG_MS = AFTER_SONG_MS;
  IR.markSongEnded = markSongEnded;
  IR.holdAfterSong = holdAfterSong;
  IR.waitAfterSong = waitAfterSong;


  const GEMS = [
    ['ruby', 'img/gem_01_ruby.webp'], ['fire opal', 'img/gem_02_fireopal.webp'], ['amber', 'img/gem_03_amber.webp'],
    ['topaz', 'img/gem_04_topaz.webp'], ['emerald', 'img/gem_05_emerald.webp'], ['aquamarine', 'img/gem_06_aquamarine.webp'],
    ['sapphire', 'img/gem_07_sapphire.webp'], ['amethyst', 'img/gem_08_amethyst.webp'], ['rose quartz', 'img/gem_09_rosequartz.webp'],
    ['gold', 'img/gem_10_gold.webp']
  ];
  const BELL_GEM = GEMS.length - 1;
  /* Unit looks. Bell colors are the home map bell colors exactly (screens.js BELL_HEX / UNIT_BELL). */
  const THEMES = {
    1: {
      unit: 1, name: 'Short Vowels', sounds: 'a \u00b7 i \u00b7 o \u00b7 u \u00b7 e \u00b7 ff ll ss zz',
      bell: '#CD7F32', bellDark: '#7a4413', bellSoft: '#f6e3cf', bellName: 'gong', bellPlural: 'gongs', shape: 'gong', ring: 'gong',
      bellImg: 'img/u1-gong.webp', opening: 'img/u1-opening.webp',
      openingAlt: 'Zip holds a mallet by the bronze gongs in the banyan and Frill covers one ear and smiles.',
      wide: 'img/u1-trail-wide.webp', phone: 'img/u1-trail-phone.webp', cheer: 'img/u1-cheer.webp', cheerPhone: 'img/u1-cheer-phone.webp',
      path: { edge: '#5b3a1e', fill: '#f4dfae', dash: '#CD7F32' },
      /* A W across the banyan clearing, as before, ending under the gongs. Frill is painted in, waiting on the right. */
      wideP: [[9, 86], [17, 62], [27, 86], [38, 62], [49, 86], [60, 64], [70, 88], [74, 66], [62, 50], [48, 40]],
      phoneP: [[16, 92], [46, 93], [76, 90], [50, 82], [22, 77], [22, 63], [46, 58], [24, 49], [46, 45], [58, 37]],
      scenery: [],
      /* Painted Frill keep-out, percent of the map [x0, y0, x1, y1]. */
      frillPhone: [58, 56, 90, 82],
      frillWide: [72, 48, 99, 96],
      stopNames: { meet: 'Meet the sounds', yesno: 'Yes or no?' },
      intro: 'Unit 1. Short vowels. Tap Start.'
    },
    2: {
      unit: 2, name: 'Blends', sounds: 'bl \u00b7 st \u00b7 tr \u00b7 -nd \u00b7 -mp',
      bell: '#d93a2b', bellDark: '#8f1f16', bellSoft: '#fde3df', bellName: 'red', shape: 'bell',
      bellImg: 'img/u2-bell.webp', opening: 'img/u2-opening.webp',
      openingAlt: 'Zip waves a little red flag and Frill points up at the red bell in the banyan on the clifftop.',
      wide: 'img/u2-trail-wide.webp', phone: 'img/u2-trail-phone.webp',
      path: { edge: '#5b3a1e', fill: '#f4dfae', dash: '#d93a2b' },
      /* Two left-to-right reading passes up the cliff to the bell banyan. The wide path used
         to start on the right; it now starts on the left. Frill stays where she is painted,
         under the bells, and the path keeps clear of her. Phone already started on the left. */
      wideP: [[10, 90], [28, 88], [46, 88], [64, 86], [80, 88], [18, 74], [36, 66], [50, 56], [57, 44], [63, 34]],
      phoneP: [[18, 90], [48, 87], [80, 83], [70, 72], [40, 70], [18, 61], [34, 50], [62, 50], [40, 38], [52, 18]],
      scenery: [],
      frillPhone: [54, 18, 96, 46],
      frillWide: [70, 48, 99, 90],
      cheer: 'img/u2-cheer.webp', cheerPhone: 'img/u2-cheer-phone.webp',
      intro: 'Unit 2. Blends. Two sounds slide together. Tap Start.'
    },
    3: {
      unit: 3, name: 'Digraphs', sounds: 'sh \u00b7 ch \u00b7 th \u00b7 ck \u00b7 wh',
      bell: '#f2765a', bellDark: '#a8432c', bellSoft: '#fde6df', bellName: 'coral', shape: 'shell bell',
      bellImg: 'img/u3-bell-home.webp', opening: 'img/u3-opening.webp',
      openingAlt: 'On the beach Zip holds a shell to his ear and Frill points at a little ship, by a coral bell on a driftwood arch.',
      wide: 'img/u3-trail-wide.webp', phone: 'img/u3-trail-phone.webp', cheer: 'img/u3-cheer.webp', cheerPhone: 'img/u3-cheer-phone.webp',
      path: { edge: '#8a5a2b', fill: '#fff3d6', dash: '#f2765a' },
      /* A shell spiral across the sand that curls in to the coral bell on the driftwood arch. */
      wideP: [[8, 88], [30, 92], [55, 92], [78, 86], [88, 64], [76, 44], [56, 36], [34, 42], [30, 64], [50, 58]],
      phoneP: [[16, 92], [46, 94], [78, 88], [86, 70], [76, 52], [52, 42], [26, 48], [22, 66], [44, 72], [51, 54]],
      scenery: [],
      frillPhone: [0, 8, 34, 34],
      frillWide: [72, 4, 99, 40],
      stopNames: { meet: 'Meet the digraph', yesno: 'Digraph or not?' },
      intro: 'Unit 3. Digraphs. Two letters make one sound. Tap Start.'
    },
    4: {
      unit: 4, name: 'Glued Sounds', sounds: 'ang \u00b7 ing \u00b7 ong \u00b7 ung \u00b7 ank \u00b7 ink \u00b7 onk \u00b7 unk',
      bell: '#f08a1c', bellDark: '#9a4f08', bellSoft: '#fde8d2', bellName: 'orange', shape: 'bell',
      bellImg: 'img/u4-bell.webp', opening: 'img/u4-opening.webp', endBig: true,
      openingAlt: 'By the river Zip pulls the string on a big orange bell while Frill sings, and a wooden trunk sits on the bank.',
      wide: 'img/u4-trail-wide.webp', phone: 'img/u4-trail-phone.webp', cheer: 'img/u4-cheer.webp', cheerPhone: 'img/u4-cheer-phone.webp',
      path: { edge: '#5b3a1e', fill: '#f4dfae', dash: '#f08a1c' },
      /* Two left-to-right passes over the riverbank grass, ending under the orange bells.
         The phone path is three left-to-right rows. Both keep clear of Frill and the trunk. */
      wideP: [[8, 90], [24, 91], [40, 90], [56, 91], [68, 92], [28, 74], [40, 67], [52, 64], [63, 62], [56, 47]],
      phoneP: [[16, 91], [48, 92], [80, 90], [18, 77], [48, 76], [80, 75], [18, 62], [48, 61], [80, 59], [44, 46]],
      scenery: [],
      frillPhone: [62, 14, 96, 40],
      frillWide: [72, 36, 95, 84],
      stopNames: { meet: 'Meet the glued sound' },
      intro: 'Unit 4. Glued sounds. Tap Start.'
    }
  };
  PACKS.forEach((p) => Object.assign(THEMES, p.themes || {}));
  const LESSON_UNIT = {};
  PACK.lessons.forEach((L) => { if (THEMES[L.unit]) LESSON_UNIT[L.key] = L.unit; });
  const KIND = { u11: 'short a', u12: 'short i and short o', u13: 'short u and short e', u14: 'floss', u21: 'l-blend', u22: 'r-blend', u23: 's-blend', u24: 'ending blend', u31: 'sh, ch, and th', u32: 'ck and wh', u41: 'glued sound', u42: 'glued sound' };
  /* Story questions: read aloud, every answer is a picture with its word. */
  const ASK = {
    u41: [
      { q: 'What hung on the long branch?', line: 'The big orange bell hung on a long branch.', choices: ['bell', 'ring', 'king'], answer: 'bell' },
      { q: 'What did Frill swing on?', line: 'Frill swings up on a long string.', choices: ['string', 'king', 'wing'], answer: 'string' }
    ],
    u42: [
      { q: 'What did Frill dig out of the trunk?', line: 'Frill digs out a duck. Honk, honk!', choices: ['duck', 'pen', 'skunk'], answer: 'duck' },
      { q: 'What made the stink?', line: 'Out hops a skunk! Zip and Frill jump back.', choices: ['sock', 'skunk', 'duck'], answer: 'skunk' }
    ],
    u21: [
      { q: 'What is up on the cliff?', line: 'Flap, flap! The flag is up on the cliff.', choices: ['flag', 'sled', 'plum'], answer: 'flag' },
      { q: 'What does Zip slip on?', line: 'Zip slips on a slug. Plop!', choices: ['slug', 'plug', 'clip'], answer: 'slug' }
    ],
    u22: [
      { q: 'What does the crab grab?', line: 'Grab! The crab has the drum.', choices: ['drum', 'frog', 'dress'], answer: 'drum' },
      { q: 'What did Frill have?', line: 'Frill did not get mad. Frill had a grin.', choices: ['grin', 'drill', 'crib'], answer: 'grin' }
    ],
    u23: [
      { q: 'What is on the step?', line: 'Stop, Zip! A big slug is on the step.', choices: ['slug', 'plum', 'drum'], answer: 'slug' },
      { q: 'Where is the slug snug?', line: 'The slug is snug on a stem.', choices: ['stem', 'drum', 'sled'], answer: 'stem' }
    ],
    u12: [
      { q: 'What did Dad sit on?', line: 'Dad sat on the cot.', choices: ['cot', 'mop', 'pin'], answer: 'cot' },
      { q: 'What did the cat tip?', line: 'The cat can tip the pot.', choices: ['pot', 'cap', 'fin'], answer: 'pot' }
    ],
    u13: [
      { q: 'Where did the hen run?', line: 'The hen ran to the pen.', choices: ['pen', 'bed', 'sun'], answer: 'pen' },
      { q: 'Where did the bug hide?', line: 'Hop! The bug hid in a red cup.', choices: ['cup', 'web', 'pen'], answer: 'cup' }
    ],
    u14: [
      { q: 'What sat on the hill?', line: 'The bell sat on the hill.', choices: ['bell', 'doll', 'cliff'], answer: 'bell' },
      { q: 'What did the pup get?', line: 'The pup got the doll.', choices: ['doll', 'bell', 'hill'], answer: 'doll' }
    ],
    u31: [
      { q: 'What did Zip and Frill get on?', line: 'Zip and Frill get on a ship.', choices: ['ship', 'fish', 'shell'], answer: 'ship' },
      { q: 'What flips up?', line: 'Then a big fish flips up. Smash!', choices: ['fish', 'moth', 'dish'], answer: 'fish' }
    ],
    u32: [
      { q: 'What pecks at the sack?', line: 'Quack! A duck pecks at the sack.', choices: ['duck', 'clock', 'rock'], answer: 'duck' },
      { q: 'What does the duck grab?', line: 'The duck grabs the sock and runs back to the pond.', choices: ['sock', 'sack', 'clock'], answer: 'sock' }
    ],
    u24: [
      { q: 'What went on the pond?', line: 'The raft went on the pond. Drip, drip, drip!', choices: ['raft', 'tent', 'desk'], answer: 'raft' },
      { q: 'What did Frill light?', line: 'Frill lit the lamp. They sat on a log and had a plum.', choices: ['lamp', 'plant', 'gift'], answer: 'lamp' }
    ]
  };
  PACKS.forEach((p) => { Object.assign(KIND, p.kind || {}); Object.assign(ASK, p.ask || {}); });
  const NGHEAR_LINE = 'Do you hear this sound?';
  const BLEND_LINE = 'Blend the sounds. Tap the picture.';
  /* Hear the sound, match a picture, sort, build, change a sound, read a sentence, then the story and its questions. */
  const STOPS = [
    { id: 'meet', name: 'Meet the blend' },
    { id: 'hear', name: 'Hear and tap' },
    { id: 'pics', name: 'Picture match' },
    { id: 'sort', name: 'Sort' },
    { id: 'build', name: 'Build a word' },
    { id: 'chain', name: 'Change one sound' },
    { id: 'fill', name: 'Read and choose' },
    { id: 'story', name: 'Story' },
    { id: 'ask', name: 'Story questions' }
  ];
  const ALLPICS = {};
  PACK.lessons.forEach((L) => Object.keys(L.pics || {}).forEach((k) => { if (!ALLPICS[k]) ALLPICS[k] = L.pics[k]; }));
  /* Word pictures that already live in the repo but were not on a lesson pics map. */
  const EXTRA_PICS = {
    gate: 'img/u5pics/gate.webp'
  };
  Object.keys(EXTRA_PICS).forEach((k) => { if (!ALLPICS[k]) ALLPICS[k] = EXTRA_PICS[k]; });

  /* Heart words: everything taught up to and including this lesson. The heart floats ABOVE the word. */
  function heartsFor(L) {
    const set = {};
    /* IR-35 Foundations is its own course: only its own heart words, not those of Units 1 to 13. */
    if (L.unit === 0) { (L.heart || []).forEach((hw) => { set[String(hw.w).toLowerCase()] = 1; }); return set; }
    for (const x of PACK.lessons) {
      (x.heart || []).forEach((hw) => { set[String(hw.w).toLowerCase()] = 1; });
      /* A heart word that a later lesson teaches as a pattern (put in 13.1, u as in book) loses its heart. */
      (x.unheart || []).forEach((w) => { delete set[String(w).toLowerCase()]; });
      if (x.key === L.key) break;
    }
    return set;
  }
  /* Lessons with their own approved games (Unit 1 short a) plug in here: same map, gems, celebration
     and bell ending, but their stops come from js/u11trail.js. */
  function ext(L) { return L && L.key === 'u11' && IR.u11Trail && IR.u11Trail.ext ? IR.u11Trail.ext : null; }
  function withExtraSort(L, list) {
    /* Mix a short sort into a later stop. Do not add a new gem. */
    return list.map((st) => {
      const beats = (st.beats || [st.id]).slice();
      if (L.sortWarm && (st.id === 'chain' || beats[beats.length - 1] === 'chain') && beats.indexOf('sortWarm') < 0) {
        beats.unshift('sortWarm');
      }
      if (L.sortReview && (st.id === 'fill' || beats[beats.length - 1] === 'fill') && beats.indexOf('sortReview') < 0) {
        beats.unshift('sortReview');
      }
      return beats === st.beats ? st : Object.assign({}, st, { beats: beats });
    });
  }
  function beatFamily(L, b) {
    if (b === 'sort' || b === 'sortWarm' || b === 'sortReview' || b === 'fsort') return 'sort';
    if (b === 'yesno' || b === 'nghear') return 'yesno';
    if (b === 'pa1' && L.pa && L.pa[0] && L.pa[0].type === 'yesno') return 'yesno';
    if (b === 'pa2' && L.pa && L.pa[1] && L.pa[1].type === 'yesno') return 'yesno';
    if (b === 'book') return 'book';
    return b;
  }
  function canSwapBeat(L, id) {
    if (id === 'pics') return !!((L.pics && Object.keys(L.pics).length) || (L.picsList && L.picsList.length));
    if (id === 'hear') return !!(L.hear && L.hear.length);
    if (id === 'yesno') return !!(L.fishYes && L.fishYes.length && L.fishNo && L.fishNo.length);
    if (id === 'build') return !!(L.build && L.build.length);
    if (id === 'where') return L.key === 'u12' || L.key === 'u13';
    if (id === 'gap') return !!((L.bellWords && L.bellWords.length) || (L.focus && L.focus.length));
    if (id === 'fill') return !!(L.sentences && L.sentences.length);
    return false;
  }
  const BEAT_ALTS = ['pics', 'hear', 'gap', 'yesno', 'build', 'where'];
  const BEAT_NAMES = {
    hear: 'Hear and tap', pics: 'Picture match', gap: 'Missing letters',
    yesno: 'Yes or no', build: 'Build a word', where: 'Find the sound'
  };
  /* A game type plays once on a trail. A repeat is swapped for another game the lesson can run. */
  function dedupeBeats(L, list) {
    const used = {};
    return list.map((st) => {
      const beats = (st.beats || [st.id]).slice();
      const next = [];
      beats.forEach((b) => {
        const f = beatFamily(L, b);
        if (!used[f]) { used[f] = b; next.push(b); return; }
        const alt = BEAT_ALTS.filter((a) => !used[beatFamily(L, a)] && canSwapBeat(L, a))[0];
        if (!alt) return;
        used[beatFamily(L, alt)] = alt;
        next.push(alt);
      });
      if (!next.length) next.push(beats[0]);
      if (next.join('|') === beats.join('|')) return st;
      const out = Object.assign({}, st, { beats: next });
      if (next.length === 1 && BEAT_NAMES[next[0]] && next[0] !== beats[0]) {
        out.id = next[0];
        out.name = BEAT_NAMES[next[0]];
      }
      return out;
    });
  }
  function chainStopName(L) {
    if (!L) return 'Change one sound';
    /* Suffix and ending-blend lessons change the end of the word, not one sound in the middle. */
    if (L.focusKind === 'suffix' || L.focusKind === 'endblend') return 'Change the end';
    return 'Change one sound';
  }
  function finishStops(L, list) {
    const named = dedupeBeats(L, list);
    const title = chainStopName(L);
    if (title === 'Change one sound') return named;
    return named.map((st) => {
      const beats = st.beats || [st.id];
      if (st.id !== 'chain' && beats.indexOf('chain') < 0) return st;
      return Object.assign({}, st, { name: title });
    });
  }
  function stopsOf(L) {
    /* IR-35 Foundations: a lesson can list its own stops (id, name, beats). */
    if (L && L.stops) return finishStops(L, withExtraSort(L, L.stops.map((st) => Object.assign({ beats: [st.id] }, st))));
    if (L && (L.key === 'u12' || L.key === 'u13')) {
      /* Learn the sounds, then the song. Story questions stay with the story so the trail stays nine stops. */
      return finishStops(L, withExtraSort(L, [
        { id: 'meet', name: 'Meet the sounds', beats: ['meet'] },
        { id: 'song', name: 'Find the sounds', beats: ['song', 'where'] }
      ].concat(STOPS.slice(1, 7)).concat([{ id: 'story', name: 'Story', beats: ['story', 'ask'] }])));
    }
    if (L && L.key === 'u41') {
      /* Lesson 4.1: meet ng, then the song stop with two oral sound games (they replace the plain Hear and tap stop). */
      return finishStops(L, withExtraSort(L, songStopFor(L, ['nghear', 'ngblend'], 'Sing and hear ng')));
    }
    if (L && L.key === 'u42') {
      return finishStops(L, withExtraSort(L, songStopFor(L, ['hear'], 'Sing and hear nk')));
    }
    if (L && /^u(2[1-4]|3[12])$/.test(L.key)) {
      /* IR-30: Units 2 and 3 get the song stop right after direct instruction; it keeps the lesson's Hear and tap game. */
      return finishStops(L, withExtraSort(L, songStopFor(L, ['hear'], 'Sing and hear')));
    }
    if (L && L.key === 'u14') {
      return finishStops(L, withExtraSort(L, [
        { id: 'meet', name: 'Meet the sounds', beats: ['meet'] },
        { id: 'song', name: 'Double it up', beats: ['song'] }
      ].concat(STOPS.slice(1, 7)).concat([{ id: 'story', name: 'Story', beats: ['story', 'ask'] }])));
    }
    if (L && L.routine) {
      /* IR-30 lesson routine: direct instruction, the song stop with two sound games, word games,
         story, questions, fill in the blank. A lesson can swap a word game (routine.swap: { chain: 'yesno' }). */
      const R = L.routine;
      return finishStops(L, withExtraSort(L, songStopFor(L, R.paBeats || ['pa1', 'pa2'], R.songName).map((st) => {
        const to = R.swap && R.swap[st.id];
        if (!to) return st;
        return { id: to, name: (R.names && R.names[to]) || st.name, beats: [to] };
      })));
    }
    return finishStops(L, withExtraSort(L, STOPS.map(function (s) { return Object.assign({ beats: [s.id] }, s); })));
  }
  function stopName(L, i) {
    const x = ext(L);
    if (x) return x.stops[i] ? x.stops[i].name : '';
    const list = stopsOf(L);
    const T = themeOf(L);
    const id = list[i] ? list[i].id : '';
    return (L.stopNames && L.stopNames[id]) || (T && T.stopNames && T.stopNames[id]) || (list[i] ? list[i].name : '');
  }
  function sortPrompt(L) {
    if (L.sortPrompt) return L.sortPrompt;
    if (L.focusKind === 'vowel') return 'Read the word. Tap its vowel.';
    if (L.focusKind === 'floss') return 'Read the word. Is it a floss word?';
    if (L.focusKind === 'digraph') return 'Read the word. Tap its digraph.';
    if (L.focusKind === 'glued') return 'Read the word. Tap its glued sound.';
    return 'Read the word. Tap its blend.';
  }
  function lessonOf(key) { return PACK.lessons.filter((x) => x.key === key)[0]; }
  /* IR-35: a lesson can lay its own scenery and trail shape over its unit's theme (each Foundations team has its own). */
  const LTHEME = {};
  function themeOf(L) {
    const T = THEMES[L.unit];
    if (!L || !L.theme || !T) return T;
    return LTHEME[L.key] || (LTHEME[L.key] = Object.assign({}, T, L.theme));
  }
  function lessonsIn(u) { return PACK.lessons.filter((x) => x.unit === u); }
  /* IR-76: lesson trails in the same unit looked alike. The first lesson keeps the unit trail art;
     each later lesson shows its own story scene (the picture on its unit page card) behind the trail,
     with a soft cream wash so the path, numbers and buttons stay clear. Foundations teams already
     have their own trail art, so they are left as they are. No new images. */
  function lessonSceneBg(L) {
    if (!L || !L.unit) return '';
    const mates = lessonsIn(L.unit);
    if (!mates.length || mates[0].key === L.key) return '';
    const cardArt = CARD_ART;
    const pages = (L.story || []).map((pg) => pg.img).filter(Boolean);
    const src = L.art || cardArt[L.key] || pages[pages.length - 1] || pages[0];
    if (!src) return '';
    return 'linear-gradient(rgba(255,249,236,.42),rgba(255,249,236,.42)),url("' + src + '")';
  }
  /* IR-96: later lessons in a unit get their own trail scene on the unit's island, not a story page.
     Unit 2 Lessons 2.2 to 2.4 walk through one day on the banyan and sea stack island (afternoon,
     sunset, lantern twilight) and each uses its own trail shape. Lesson 2.1 keeps the unit trail art
     and the cliff S path. Each scene is a 1280x720 WebP on desktop and a tall 720x1280 WebP on a phone, fetched only when
     that trail map opens. Every scene paints a real path (dirt path, stone steps, shore path) and a wooden
     bell hanger, and the stops and the red finish bell are placed on them. */
  /* Later lessons in a unit get their own trail scene on the unit's island, not a story page.
     Unit 1 Lessons 1.2 to 1.4 progress across one day on the banyan gong island (afternoon,
     golden sunset, lantern twilight) and Unit 3 Lesson 3.2 moves to a warm golden sunset on the
     beach cove. Lesson 1.1 and Lesson 3.1 keep their original morning trail art untouched. */
  const LESSON_TRAIL_ART = {
    u22: { src: 'img/trail/u22-afternoon.webp', phone: 'img/trail/u22-afternoon-phone.webp', trail: 'u22banyan' },
    u23: { src: 'img/trail/u23-sunset.webp', phone: 'img/trail/u23-sunset-phone.webp', trail: 'u23stairs' },
    u24: { src: 'img/trail/u24-twilight.webp', phone: 'img/trail/u24-twilight-phone.webp', trail: 'u24shore' },
    u12: { src: 'img/trail/u12-afternoon.webp', phone: 'img/trail/u12-afternoon-phone.webp', trail: 'u12banyan' },
    u13: { src: 'img/trail/u13-sunset.webp', phone: 'img/trail/u13-sunset-phone.webp', trail: 'u13sunset' },
    u14: { src: 'img/trail/u14-twilight.webp', phone: 'img/trail/u14-twilight-phone.webp', trail: 'u14twilight' },
    u32: { src: 'img/trail/u32-sunset.webp', phone: 'img/trail/u32-sunset-phone.webp', trail: 'u32beach' },
  /* Later lessons in a unit get their own trail scene on the unit's island, not a story page.
     Unit 4 Lesson 4.2 moves to a golden sunset riverbank, Unit 5 Lesson 5.2 moves to a golden
     sunset hilltop meadow, and Unit 6 Lessons 6.2 and 6.3 progress from sunny afternoon to
     golden sunset twilight on the beach cove. Lessons 4.1, 5.1, and 6.1 keep their original
     morning trail art untouched. */
    u42: { src: 'img/trail/u42-sunset.webp', phone: 'img/trail/u42-sunset-phone.webp', trail: 'u42sunset' },
    u53: { src: 'img/trail/u53-sunset.webp', phone: 'img/trail/u53-sunset-phone.webp', trail: 'u53sunset' },
    u62: { src: 'img/trail/u62-afternoon.webp', phone: 'img/trail/u62-afternoon-phone.webp', trail: 'u62afternoon' },
    u63: { src: 'img/trail/u63-sunset.webp', phone: 'img/trail/u63-sunset-phone.webp', trail: 'u63sunset' },
    u72: { src: 'img/trail/u72-afternoon.webp', phone: 'img/trail/u72-afternoon-phone.webp', trail: 'u72afternoon' },
    u73: { src: 'img/trail/u73-sunset.webp', phone: 'img/trail/u73-sunset-phone.webp', trail: 'u73sunset' },
    u82: { src: 'img/trail/u82-sunset.webp', phone: 'img/trail/u82-sunset-phone.webp', trail: 'u82sunset' },
    u83: { src: 'img/trail/u83-twilight.webp', phone: 'img/trail/u83-twilight-phone.webp', trail: 'u83twilight' },
    u92: { src: 'img/trail/u92-afternoon.webp', phone: 'img/trail/u92-afternoon-phone.webp', trail: 'u92afternoon' },
    u93: { src: 'img/trail/u93-sunset.webp', phone: 'img/trail/u93-sunset-phone.webp', trail: 'u93sunset' },
    u94: { src: 'img/trail/u94-twilight.webp', phone: 'img/trail/u94-twilight-phone.webp', trail: 'u94twilight' },
    u102: { src: 'img/trail/u102-sunset.webp', phone: 'img/trail/u102-sunset-phone.webp', trail: 'u102sunset' },
  /* Units 11 to 14 later-lesson trails: each unit's island from a new spot, later in the day.
     Unit 11 Lesson 11.2 is a warm afternoon on the banyan hill (Lesson 11.1 is morning).
     Unit 12 Lessons 12.2 and 12.3 move from twilight to lantern-lit night by the lake.
     Unit 13 Lessons 13.2 and 13.3 move from moonrise to a starry night by the shore.
     Unit 14 Lesson 14.2 is a lantern-lit twilight on the daisy hill (Lesson 14.1 is golden sunset).
     Lessons 11.1, 12.1, 13.1, and 14.1 keep their original trail art untouched. */
    u112: { src: 'img/trail/u112-afternoon.webp', phone: 'img/trail/u112-afternoon-phone.webp', trail: 'u112afternoon' },
    u122: { src: 'img/trail/u122-twilight.webp', phone: 'img/trail/u122-twilight-phone.webp', trail: 'u122twilight' },
    u123: { src: 'img/trail/u123-night.webp', phone: 'img/trail/u123-night-phone.webp', trail: 'u123night' },
    u132: { src: 'img/trail/u132-moonrise.webp', phone: 'img/trail/u132-moonrise-phone.webp', trail: 'u132moonrise' },
    u133: { src: 'img/trail/u133-night.webp', phone: 'img/trail/u133-night-phone.webp', trail: 'u133night' },
    u142: { src: 'img/trail/u142-twilight.webp', phone: 'img/trail/u142-twilight-phone.webp', trail: 'u142twilight' },
  /* Units 15 to 18 later-lesson trails: each unit's island from a new spot, later in the day.
     Unit 15 Lessons 15.2 and 15.3 move from warm afternoon to sunset by the playground slide hill.
     Unit 16 Lessons 16.2 and 16.3 move from golden afternoon to starry dusk below the zigzag mountain.
     Unit 17 Lesson 17.2 is a lantern-lit twilight by the turquoise wave arch (Lesson 17.1 is sunset).
     Unit 18 Lesson 18.2 is a lantern-lit twilight by the turquoise wave hook (Lesson 18.1 is sunset).
     Lessons 15.1, 16.1, 17.1, and 18.1 keep their original trail art untouched. */
    u152: { src: 'img/trail/u152-afternoon.webp', phone: 'img/trail/u152-afternoon-phone.webp', trail: 'u152afternoon' },
    u153: { src: 'img/trail/u153-sunset.webp', phone: 'img/trail/u153-sunset-phone.webp', trail: 'u153sunset' },
    u162: { src: 'img/trail/u162-afternoon.webp', phone: 'img/trail/u162-afternoon-phone.webp', trail: 'u162afternoon' },
    u163: { src: 'img/trail/u163-dusk.webp', phone: 'img/trail/u163-dusk-phone.webp', trail: 'u163dusk' },
    u172: { src: 'img/trail/u172-twilight.webp', phone: 'img/trail/u172-twilight-phone.webp', trail: 'u172twilight' },
    u182: { src: 'img/trail/u182-twilight.webp', phone: 'img/trail/u182-twilight-phone.webp', trail: 'u182twilight' },
  /* Units 19 to 22 later-lesson trails: each unit's island from a new spot, later in the day.
     Unit 19 Lesson 19.2 is a golden sunset overlooking Kite Bay and the cliff stairs (Lesson 19.1 is morning).
     Unit 20 Lessons 20.2 and 20.3 move from golden afternoon to starry twilight above Stepping-Stone Lagoon.
     Unit 21 Lesson 21.2 is a golden sunset rainbow overlooking Rainbow Lagoon (Lesson 21.1 is morning).
     Unit 22 Lessons 22.2 and 22.3 move from golden afternoon to starry sunset dusk on Seaside Meadow.
     Lessons 19.1, 20.1, 21.1, and 22.1 keep their original trail art untouched. */
    u192: { src: 'img/trail/u192-sunset.webp', phone: 'img/trail/u192-sunset-phone.webp', trail: 'u192sunset' },
    u202: { src: 'img/trail/u202-afternoon.webp', phone: 'img/trail/u202-afternoon-phone.webp', trail: 'u202afternoon' },
    u203: { src: 'img/trail/u203-twilight.webp', phone: 'img/trail/u203-twilight-phone.webp', trail: 'u203twilight' },
    u212: { src: 'img/trail/u212-sunset.webp', phone: 'img/trail/u212-sunset-phone.webp', trail: 'u212sunset' },
    u222: { src: 'img/trail/u222-afternoon.webp', phone: 'img/trail/u222-afternoon-phone.webp', trail: 'u222afternoon' },
    u223: { src: 'img/trail/u223-sunset.webp', phone: 'img/trail/u223-sunset-phone.webp', trail: 'u223sunset' }
  };
  function lessonTrailArt(L) { return (L && LESSON_TRAIL_ART[L.key]) || null; }
  function base(L) { return '#/u' + L.unit + '/' + L.key; }

  /* ---------- sound ---------- */
  function W(w) { return 'audio/w_' + String(w).toLowerCase().replace(/[^a-z]/g, '') + '.mp3'; }
  function lineKey(text) { return String(text).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
  /* The sentence read after a story question is answered: its own clip at the direction pace (data_ask_lines.js), else the line clip. */
  function sayAnswer(text) {
    const c = window.IR_ASK_LINES && IR_ASK_LINES[lineKey(text)];
    return c ? Snd.play(c) : sayText(text);
  }
  /* Last resort for a line with no recording: say the words one by one. A word with no clip is skipped (Snd.seq used to stop there and leave the rest silent). */
  function seqSoft(files) {
    Snd.stop(); const id = Snd.id;
    return (async () => {
      for (const f of files) {
        if (Snd.id !== id) return false;
        await Snd.play(f, { keep: true });
        if (Snd.id !== id) return false;
        await IR.sleep(70);
      }
      return true;
    })();
  }
  function sayText(text) {
    const k = lineKey(text);
    const clip = (window.IR_GT_LINES && IR_GT_LINES[k]) || (window.IR_U11_LINES && IR_U11_LINES[k]);
    if (clip) return Snd.play(clip);
    if (k.split(' ').length === 1) return Snd.play(W(k));
    if (window.console && console.warn) console.warn('gem trail line has no clip:', k);
    const files = k.replace(/\bblank\b/g, '').split(/\s+/).filter(Boolean).map(W);
    return files.length ? seqSoft(files) : Promise.resolve(false);
  }
  /* A hint says the word once. Saying it twice in a row, 350 ms apart, sounded like an echo (Dec 6). */
  function cueWord(w) { return sayText(w); }
  const WORD_PAUSE = 180;
  function speakWordList(words, onEach) {
    Snd.stop();
    const id = Snd.id;
    return (async () => {
      for (const w of words) {
        if (Snd.id !== id) return false;
        if (onEach) onEach(w);
        await sayText(w);
        if (Snd.id !== id) return false;
        await IR.sleep(WORD_PAUSE);
      }
      return true;
    })();
  }
  /* Audio play() promises never resolve if another clip stops them, so a cap keeps
     the game moving: Next lights up at once, auto-advance still waits for the word
     when it can, and a wrong tap does not leave the choices locked. */
  function whenDone(p, cap) {
    return new Promise((resolve) => {
      let done = false;
      const fin = () => { if (done) return; done = true; resolve(); };
      setTimeout(fin, cap);
      Promise.resolve(p).then(fin, fin);
    });
  }

  /* ---------- words on screen ---------- */
  function focusSpan(w, L) {
    const s = String(w).toLowerCase();
    const list = (L.focus || []).slice().sort((a, b) => b.length - a.length);
    /* IR-35 Foundations: a word's first letter is the focus (Team 1: a m s t). */
    if (L.focusKind === 'letters') return /^[a-z]/.test(s) ? [0, 1] : null;
    if (L.focusKind === 'blend') { for (const f of list) if (s.indexOf(f) === 0) return [0, f.length]; return null; }
    if (L.focusKind === 'endblend') {
      const bare = s.replace(/[^a-z]+$/, '');
      for (const f of list) if (bare.length > f.length && bare.slice(-f.length) === f) return [bare.length - f.length, bare.length];
      return null;
    }
    if (L.focusKind === 'vce') { const mk = vceMarks(s, L); return mk ? [mk[0], mk[1] + 1] : null; }
    if (L.focusKind === 'suffix') {
      const bare = s.replace(/[^a-z]+$/, '');
      for (const f of list) if (bare.length > f.length + 1 && bare.slice(-f.length) === f && (!L.focusWords || L.focusWords.indexOf(bare) >= 0)) return [bare.length - f.length, bare.length];
      return null;
    }
    /* Unit 21: only the real prefix at the start of a target word (unlock, redo), never un in fun or re in there. */
    if (L.focusKind === 'prefix') {
      const lead = (s.match(/^[^a-z]*/) || [''])[0].length;
      const bare = s.replace(/[^a-z]/g, '');
      if (L.focusWords && L.focusWords.indexOf(bare) < 0) return null;
      for (const f of list) if (bare.length > f.length + 1 && bare.indexOf(f) === 0) return [lead, lead + f.length];
      return null;
    }
    if (L.focusKind === 'syllable') {
      const sp = (L.syl || {})[s.replace(/[^a-z]/g, '')];
      return sp ? [0, sp[0].length] : null;
    }
    /* A few whole words light one letter group outside the focus list (13.1: the u in put, push, pull, full). */
    if (L.focusExtra) { const fx = L.focusExtra[s.replace(/[^a-z]/g, '')]; if (fx) { const i = s.indexOf(fx); if (i >= 0) return [i, i + fx.length]; } }
    if (L.focusKind === 'tricky') { const bare = s.replace(/[^a-z]/g, ''); return (L.focusWords || []).indexOf(bare) >= 0 ? [0, bare.length] : null; }
    for (const f of list) { const i = s.indexOf(f); if (i >= 0) return [i, i + f.length]; }
    return null;
  }
  /* Silent e: the vowel and the final e light up, the consonant between them stays dark (c-a-k-e). */
  function vceMarks(s, L) {
    const bare = String(s).toLowerCase().replace(/[^a-z]/g, '');
    if (L.focusWords && L.focusWords.indexOf(bare) < 0) return null;
    const m = /([aeiou])([b-df-hj-np-tv-z])e(s|d)?$/.exec(bare);
    if (!m || bare.length < 3) return null;
    return [m.index, m.index + 2];
  }
  function wordNode(text, L, opts) {
    const hearts = heartsFor(L);
    const sentence = !!(opts && opts.sentence);
    const box = h('span', { class: sentence ? 'u11t-wd u11t-sentline' : 'u11t-wd' });
    const parts = String(text).split(/(\s+)/);
    const multi = parts.filter((t) => /\S/.test(t)).length > 1 || sentence;
    function pack(cls, bits) {
      const w = h('span', { class: cls });
      bits.forEach((b) => { if (b !== '' && b != null) w.append(b); });
      return w;
    }
    parts.forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { box.append(tok); return; }
      if (opts && opts.plain) { box.append(tok); return; }
      const bare = tok.replace(/[^A-Za-z]/g, '');
      if (multi && hearts[bare.toLowerCase()]) {
        box.append(h('span', { class: 'u11t-hw', 'aria-label': bare + ', heart word' },
          h('span', { class: 'u11t-hwmark', 'aria-hidden': 'true' }, '\u2665'),
          h('span', { class: 'u11t-hwtext' }, tok)));
        return;
      }
      const lead = tok.match(/^[^A-Za-z]*/)[0];
      const sp = focusSpan(bare, L);
      const tail = tok.slice(lead.length + bare.length);
      if (!sp) { box.append(sentence ? pack('u11t-w', [tok]) : tok); return; }
      const core = tok.slice(lead.length, lead.length + bare.length);
      let bits;
      if (L.focusKind === 'vce') {
        const mk = vceMarks(bare, L);
        bits = [lead + core.slice(0, mk[0]), h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, core[mk[0]]), core.slice(mk[0] + 1, mk[1]),
          h('span', { class: 'gt-chunk gt-silente', style: 'color:' + FOCUS }, core[mk[1]]), core.slice(mk[1] + 1) + tail];
      } else if (L.focusKind === 'syllable') {
        /* Two-part words: the first part is colored, the second stays dark, so the split shows. */
        bits = [lead, h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, core.slice(0, sp[1])), h('span', { class: 'gt-syl2' }, core.slice(sp[1])), tail];
      } else {
        bits = [lead + core.slice(0, sp[0]), h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, core.slice(sp[0], sp[1])),
          core.slice(sp[1]) + tail];
      }
      if (sentence) box.append(pack('u11t-w', bits));
      else bits.forEach((b) => box.append(b));
    });
    return box;
  }
  function pic(word, cls) {
    const src = picSrc(word);
    return src ? h('img', { class: cls || 'u11t-pic', src: src, alt: word }) : null;
  }
  function badge(n) { return IR.numBadge(n); }
  function demo() { return !!IR.DEMO_UNLOCK_ALL; }
  function reduced() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ---------- progress ----------
     Gems are stored as stop ids (plus 'bell'), not as positions. Older saves used 0..8 and 9 for the bell.
     Those numbers are read once through the stop order this trail used before IR-63, then written back as ids,
     so a reordered trail does not hand a gem to a different game. */
  const BELL_ID = 'bell';
  function progKey(L) { return 'ir_gt_' + L.key + '_prog'; }
  function legacyStopIds(L) {
    if (!L) return [];
    if (L.unit === 0) return ['meet', 'song', 'build', 'pics', 'sort', 'chain', 'story', 'ask', 'fill'];
    if (L.key === 'u12' || L.key === 'u13' || L.key === 'u14') return ['listen', 'hear', 'build', 'pics', 'sort', 'chain', 'story', 'ask', 'fill'];
    if (L.routine || L.key === 'u41' || L.key === 'u42' || /^u(2[1-4]|3[12])$/.test(L.key || '')) {
      return ['meet', 'song', 'build', 'pics', 'sort', 'chain', 'story', 'ask', 'fill'];
    }
    return ['meet', 'hear', 'build', 'pics', 'sort', 'chain', 'story', 'ask', 'fill'];
  }
  function trailStops(L) {
    const x = ext(L);
    if (x && x.stops) return x.stops;
    return stopsOf(L);
  }
  function stopIdAt(L, i) {
    if (i === BELL_GEM) return BELL_ID;
    const list = trailStops(L);
    return list[i] ? list[i].id : '';
  }
  function hasStop(L, gems, i) {
    const id = stopIdAt(L, i);
    return !!(id && (gems || []).indexOf(id) >= 0);
  }
  function migrateGemList(L, g) {
    const old = legacyStopIds(L);
    const ids = [];
    g.forEach((n) => {
      if (n === BELL_GEM || n === BELL_ID) { if (ids.indexOf(BELL_ID) < 0) ids.push(BELL_ID); return; }
      if (typeof n === 'string') { if (n && ids.indexOf(n) < 0) ids.push(n); return; }
      const id = old[n];
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    /* The old song stop also held the first-sound games. Story questions now share the story stop. */
    if (L && L.unit === 0) {
      if (ids.indexOf('song') >= 0 && ids.indexOf('ears') < 0) ids.push('ears');
      if (ids.indexOf('ask') >= 0 && ids.indexOf('story') < 0) ids.push('story');
      /* The old Meet stop also held the song. A finished Meet still opens the new Song stop. */
      if (ids.indexOf('meet') >= 0 && ids.indexOf('song') < 0) ids.push('song');
      if (ids.indexOf('fill') >= 0 && ids.indexOf('story') < 0) ids.push('story');
    }
    if (L && (L.key === 'u12' || L.key === 'u13' || L.key === 'u14') && ids.indexOf('listen') >= 0) {
      if (ids.indexOf('meet') < 0) ids.push('meet');
      if (ids.indexOf('song') < 0) ids.push('song');
    }
    if (L && L.key === 'u11' && ids.indexOf('listen') >= 0 && ids.indexOf('song') < 0) ids.push('song');
    const keep = {};
    trailStops(L).forEach((st) => { keep[st.id] = 1; });
    keep[BELL_ID] = 1;
    return ids.filter((id) => keep[id]);
  }
  function gemsOf(L) {
    const x = ext(L);
    if (x) return x.gems().slice();
    let g = [];
    try { const p = JSON.parse(localStorage.getItem(progKey(L)) || '[]'); if (Array.isArray(p)) g = p; } catch (e) { g = []; }
    if (g.some((n) => typeof n === 'number')) {
      g = migrateGemList(L, g);
      saveGems(L, g);
    }
    return g;
  }
  function saveGems(L, g) {
    const x = ext(L);
    if (x && x.save) { x.save(g); return; }
    try { localStorage.setItem(progKey(L), JSON.stringify(g)); } catch (e) { /* ignore */ }
  }
  function gemLabel(g, L) {
    if (L && (g || []).some((x) => typeof x === 'string')) {
      let n = 0;
      for (let i = 0; i < stopCount(L); i++) if (hasStop(L, g, i)) n++;
      if (hasStop(L, g, BELL_GEM)) n++;
      return n + ' of ' + GEMS.length + ' gems';
    }
    return (g || []).length + ' of ' + GEMS.length + ' gems';
  }
  function stopCount(L) { const x = ext(L); if (x && x.stops) return x.stops.length; return stopsOf(L).length; }
  function allGemsIn(L, g) {
    const n = stopCount(L);
    const gems = g || gemsOf(L);
    for (let i = 0; i < n; i++) if (!hasStop(L, gems, i)) return false;
    return true;
  }
  function hereOf(L) { const g = gemsOf(L); const n = stopCount(L); for (let i = 0; i < n; i++) if (!hasStop(L, g, i)) return i; return n; }

  function sitting() { try { return parseInt(sessionStorage.getItem('ir_gt_sit') || '0', 10) || 0; } catch (e) { return 0; } }
  function setSitting(n) { try { sessionStorage.setItem('ir_gt_sit', String(n)); } catch (e) { /* ignore */ } }
  function walkFrom(L, v) {
    const x = ext(L);
    if (x) {
      if (v === undefined) return x.takeFrom();
      if (x.setFrom) x.setFrom(v);
      return null;
    }
    const k = 'ir_gt_' + L.key + '_walk';
    try {
      if (v === undefined) { const r = sessionStorage.getItem(k); sessionStorage.removeItem(k); return r == null ? null : parseInt(r, 10); }
      sessionStorage.setItem(k, String(v));
    } catch (e) { /* ignore */ }
    return null;
  }
  function readsDone() { try { return JSON.parse(localStorage.getItem('ir_gt_read') || '{}') || {}; } catch (e) { return {}; } }
  function markRead(key) { const r = readsDone(); r[key] = 1; try { localStorage.setItem('ir_gt_read', JSON.stringify(r)); } catch (e) { /* ignore */ } }

  /* ---------- the unit badge and the bell ---------- */
  const BELL_PATH = 'M8 1.2a.85.85 0 0 1 .85.85v.3A4.5 4.5 0 0 1 13.1 6.8v2.2l1.15 1.8H1.75L2.9 9V6.8A4.5 4.5 0 0 1 7.15 2.35v-.3A.85.85 0 0 1 8 1.2z';
  /* Unit 21: six solid bells in rainbow order (never a striped bell). */
  const RAIN_BELL_COLORS = ['#d93a2b', '#f08a1c', '#f2c21b', '#2fa84f', '#5fb4ec', '#8e3fc9'];
  const RAIN_BELL_PATH = 'M8 1.2a.85.85 0 0 1 .85.85v.3A4.5 4.5 0 0 1 13.1 6.8v2.2l1.15 1.8H1.75L2.9 9V6.8A4.5 4.5 0 0 1 7.15 2.35v-.3A.85.85 0 0 1 8 1.2z';
  function rainBellsMarkup() {
    let g = '';
    RAIN_BELL_COLORS.forEach((c, i) => {
      g += '<g transform="translate(' + (i * 6.1) + ',0) scale(0.38)"><path fill="' + c + '" stroke="#5a4632" stroke-width=".7" d="' + RAIN_BELL_PATH + '"/><circle cx="8" cy="13.15" r="1.15" fill="' + c + '" stroke="#5a4632" stroke-width=".6"/></g>';
    });
    return g;
  }
  function rainBellsSvg() {
    return '<svg viewBox="0 0 36.6 16" aria-hidden="true">' + rainBellsMarkup() + '</svg>';
  }
  function bellSvg(T) {
    if (T.rainbow) return rainBellsSvg();
    return '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="' + T.bell + '" stroke="#5a4632" stroke-width=".55" d="' + BELL_PATH + '"/><circle cx="8" cy="13.15" r="1.15" fill="' + T.bell + '" stroke="#5a4632" stroke-width=".45"/></svg>';
  }
  function unitBadge(T, small) {
    return h('div', { class: 'gt-badge' + (small ? ' is-small' : ''), style: '--bell:' + T.bell + ';--bellDark:' + T.bellDark, 'aria-label': (T.kicker || 'Unit ' + T.unit) + ', ' + T.name },
      h('span', { class: 'gt-badge-bell', html: bellSvg(T) }),
      h('span', { class: 'gt-badge-txt' }, h('b', null, T.kicker || 'Unit ' + T.unit), h('span', null, T.name)));
  }

  /* ---------- unit side tiles: songs, trail, lesson song, games, story ----------
     Square tiles, the same painted icons as the home sidebar. One open picture-card panel. */
  const TILE = {
    songs: 'img/home-tiles/songs.webp',
    trail: 'img/home-tiles/where-to-start.webp',
    games: 'img/home-tiles/word-games.webp',
    books: 'img/home-tiles/story-books.webp'
  };
  /* Real screen crops from tools/game-thumbs.mjs. Menus never fall back to the cream SVG icons. */
  const GAME_THUMB = {
    meet: 'img/game-thumbs/meet.webp',
    hear: 'img/game-thumbs/hear.webp', listen: 'img/game-thumbs/listen.webp',
    pics: 'img/game-thumbs/pics.webp', match: 'img/game-thumbs/pics.webp', picmatch: 'img/game-thumbs/picmatch.webp',
    sort: 'img/game-thumbs/sort.webp', fsort: 'img/game-thumbs/fsort.webp',
    build: 'img/game-thumbs/build.webp', spell: 'img/game-thumbs/spell.webp',
    chain: 'img/game-thumbs/chain.webp', fchain: 'img/game-thumbs/fchain.webp', satchel: 'img/game-thumbs/satchel.webp',
    ask: 'img/game-thumbs/ask.webp', comp: 'img/game-thumbs/ask.webp',
    fill: 'img/game-thumbs/fill.webp', read: 'img/game-thumbs/read.webp',
    yesno: 'img/game-thumbs/yesno.webp', case: 'img/game-thumbs/case.webp', ears: 'img/game-thumbs/ears.webp'
  };
  const FG_THUMB = {
    meet: 'img/game-thumbs/fmeet.webp', fmeet: 'img/game-thumbs/fmeet.webp',
    case: 'img/game-thumbs/case.webp', ears: 'img/game-thumbs/ears.webp',
    pics: 'img/game-thumbs/fpics.webp', sort: 'img/game-thumbs/fsort.webp', fsort: 'img/game-thumbs/fsort.webp',
    build: 'img/game-thumbs/fbuild.webp', chain: 'img/game-thumbs/fchain.webp', fchain: 'img/game-thumbs/fchain.webp',
    fill: 'img/game-thumbs/ffill.webp'
  };
  function gameThumb(u, id) {
    if (u === 0 && FG_THUMB[id]) return FG_THUMB[id];
    if (u === 5 && id === 'sort') return 'img/game-thumbs/shortlong.webp';
    if (u === 6 && id === 'chain') return 'img/game-thumbs/chain-end.webp';
    return GAME_THUMB[id] || '';
  }
  function unitWord(T) { return T.unit === 0 ? 'Foundations' : ('Unit ' + T.unit); }
  function whereLabel(T, L) {
    if (!T) return '';
    if (T.unit === 0) {
      const focus = L && (L.label || String(L.name || '').split(':').slice(1).join(':').trim());
      return focus ? ('Foundations: Team ' + focus) : ('Foundations: ' + (T.name || 'Learn the letters'));
    }
    return 'Unit ' + T.unit + ': ' + (T.name || '');
  }
  function focusOnly(text) {
    return String(text || '').replace(/^\s*(?:Unit\s+\d+|Foundations)\s*[:\u00b7\-]\s*/i, '').trim();
  }
  function focusLesson(u) {
    const ls = lessonsIn(u);
    if (!ls.length) return null;
    return ls.find((L) => gemsOf(L).length < GEMS.length) || ls[0];
  }
  function stopList(L) {
    const x = ext(L);
    if (x && x.stops) return x.stops.map((st) => Object.assign({ beats: st.beats || [st.id] }, st));
    return stopsOf(L);
  }
  function hasSong(L) {
    if (!L) return false;
    return stopList(L).some((st) => st.id === 'song' || (st.beats || []).indexOf('song') >= 0);
  }
  function lessonBit(L) {
    if (!L) return '';
    if (L.unit === 0) return L.name || '';
    return 'Lesson ' + IR.kidLesson(L.n);
  }
  function unitSongCards(u) {
    const indexed = {};
    songIndex().forEach((s) => { if (s.unit === u) indexed[s.key] = s; });
    const out = [];
    lessonsIn(u).forEach((L) => {
      if (!hasSong(L)) return;
      const s = indexed[L.key];
      out.push({
        title: (s && s.title) || (L.routine && L.routine.songName) || 'Song',
        sub: lessonBit(L),
        pic: (s && s.cover && s.cover.src) || TILE.songs,
        href: base(L) + '/trail/song',
        label: lessonBit(L) + '. ' + ((s && s.title) || 'Song') + '. Open the song.'
      });
    });
    return out;
  }
  /* IR-83: the Foundations overview Games button lists only mixed review games that cover all seven teams.
     Each team's own games stay on that team's trail. Each mixed game reuses the teams' own trail games
     and takes rounds from every team, one team after another. */
  const FMIX = [
    { id: 'case', beat: 'fcase', title: 'Big and little', icon: 'img/game-thumbs/case.webp' },
    { id: 'sound', beat: 'pa2', title: 'Spell a word', icon: 'img/game-thumbs/ears.webp' },
    { id: 'pics', beat: 'pics', title: 'Picture match', icon: 'img/game-thumbs/fpics.webp' },
    { id: 'sort', beat: 'fsort', title: 'First letter sort', icon: 'img/game-thumbs/fsort.webp' },
    { id: 'build', beat: 'build', title: 'Build a word', icon: 'img/game-thumbs/fbuild.webp' },
    { id: 'chain', beat: 'fchain', title: 'Swap a letter', icon: 'img/game-thumbs/fchain.webp' },
    { id: 'fill', beat: 'fill', title: 'Read and choose', icon: 'img/game-thumbs/ffill.webp' }
  ];
  function foundationsMixedGames() {
    return FMIX.map((g) => ({
      title: g.title, sub: 'All teams',
      pic: g.icon, href: '#/u0/review/' + g.id,
      label: g.title + '. Mixed review of all teams. Open the game.'
    }));
  }
  function roundRobin(lists, n) {
    const out = [];
    for (let i = 0; i < n; i++) lists.forEach((list) => { if (list && list[i] != null) out.push(list[i]); });
    return out;
  }
  let FMIX_LESSON = null;
  function foundationsMixedLesson() {
    if (FMIX_LESSON) return FMIX_LESSON;
    const teams = lessonsIn(0);
    const pics = {};
    teams.forEach((L) => Object.keys(L.pics || {}).forEach((k) => { if (!pics[k]) pics[k] = L.pics[k]; }));
    const letters = [];
    teams.forEach((L) => (L.fmeet || []).forEach((m) => { if (!letters.some((x) => x.id === m.id)) letters.push(m); }));
    const uniq = (arr) => { const seen = {}; return arr.filter((w) => { const k = String(w).toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; }); };
    const pickRounds = teams.map((L) => ((L.pa || []).filter((g) => g && g.type === 'pick' && g.answer !== 'word')[0] || {}).rounds || []);
    const sentences = roundRobin(teams.map((L) => (L.sentences || []).filter((x) => x && typeof x === 'object' && x.blank && x.img)), 1);
    const M = {
      key: 'review', n: '0', unit: 0, name: 'Mixed review', focus: [], focusKind: 'letters', vowels: 'aeiou',
      stops: (teams[0] && teams[0].stops) || undefined,
      fmeet: letters, mixCase: true, mixCaseLetters: roundRobin(teams.map((L) => (L.fmeet || []).map((m) => m.id)), 2),
      pa: [null, { type: 'pick', title: 'Find the first sound', prompt: 'Tap the picture that starts like that.', line: 'Tap the picture that starts with this sound.', rounds: roundRobin(pickRounds, 2) }],
      picsList: roundRobin(teams.map((L) => L.picsList || []), 1), picsN: 7,
      build: roundRobin(teams.map((L) => L.build || []), 1), buildN: 7,
      swaps: roundRobin(teams.map((L) => L.swaps || []), 1),
      fsort: roundRobin(teams.map((L) => L.fsort || []), 2), mixSort: true,
      bins: letters.map((m) => ({ id: m.id, label: m.id })),
      sortPrompt: 'Tap the letter it starts with.',
      sentences: sentences, fillN: sentences.length,
      bellWords: uniq([].concat.apply([], teams.map((L) => L.bellWords || []))),
      heart: [].concat.apply([], teams.map((L) => L.heart || [])),
      story: [], chains: [], sort: [], pics: pics
    };
    FMIX_LESSON = M;
    return M;
  }
  function playFoundationsMixed(app, id) {
    const g = FMIX.filter((x) => x.id === id)[0];
    if (!g || !PLAY[g.beat]) { location.replace('#/u0'); return; }
    const L = foundationsMixedLesson();
    const back = () => { Snd.stop(); clearTimeout(timer); location.hash = '#/u0'; };
    PLAY[g.beat]({ app: app, L: L, si: -1, next: back, prev: back });
  }

  /* Every playable stop in the unit, story and song excluded (those have their own tiles). */
  function unitGameList(u) {
    const out = [];
    lessonsIn(u).forEach((L) => {
      stopList(L).forEach((st, i) => {
        if (!st || st.id === 'story' || st.id === 'song' || String(st.id).indexOf('book') === 0) return;
        const beats = st.beats || [st.id];
        if (beats.length === 1 && beats[0] === 'song') return;
        const title = stopName(L, i) || st.name || 'Game';
        out.push({
          title: title,
          sub: lessonBit(L),
          pic: gameThumb(u, st.id),
          href: base(L) + '/trail/' + i,
          label: lessonBit(L) + '. ' + title + '. Open the game.'
        });
      });
    });
    return out;
  }
  function lessonGameList(L) {
    if (!L) return [];
    const root = base(L) + '/trail/';
    return unitGameList(L.unit).filter((item) => item.href.indexOf(root) === 0);
  }
  function lessonStoryItems(L) {
    if (!L) return [];
    return unitStoryList(L.unit, L.key).filter((b) => b.lessonKey === L.key);
  }
  function teamHasOwn(L) {
    if (!L || L.unit !== 0) return false;
    return stopList(L).some((st) => st && (st.id === 'story' || st.id === 'song' || (st.beats || []).indexOf('song') >= 0 || (st.id !== 'story' && st.id !== 'song')));
  }
  function teamWord(L) {
    const raw = String((L && (L.cardTitle || L.name)) || '');
    const named = raw.split(':')[0].trim();
    if (/^Team\s+\d+/.test(named)) return named.match(/^Team\s+\d+/)[0];
    return 'Team ' + (L && L.n ? L.n : '');
  }
  function unitStoryList(u, currentKey) {
    const fromTrail = books().filter((b) => b.unit === u);
    let list = fromTrail;
    if (u === 1 && IR.u11Trail && IR.u11Trail.books) {
      const u11 = IR.u11Trail.books.map((book) => ({
        id: book.id, title: book.title, thumb: book.thumb || 'img/u11-book.jpg', unit: 1,
        lessonKey: 'u11', lessonLabel: 'Lesson 1.1', href: '#/library/' + book.id
      }));
      list = u11.concat(fromTrail.filter((b) => b.lessonKey !== 'u11'));
    }
    if (!currentKey) return list;
    const cur = list.filter((b) => b.lessonKey === currentKey);
    return cur.concat(list.filter((b) => b.lessonKey !== currentKey));
  }
  function sideCard(item) {
    return h('a', { class: 'sidecard', href: item.href, 'aria-label': item.label || item.title },
      h('span', { class: 'sidecard-pic', 'aria-hidden': 'true' }, h('img', { src: item.pic, alt: '', loading: 'lazy' })),
      h('span', { class: 'sidecard-name' }, item.title),
      item.sub ? h('span', { class: 'sidecard-sub' }, item.sub) : null);
  }
  function cardGrid(items, empty) {
    const grid = h('div', { class: 'sidecards' });
    if (!items.length) grid.append(h('p', { class: 'drop-soon' }, empty));
    else items.forEach((item) => grid.append(sideCard(item)));
    return grid;
  }
  function sidebar(T, L, here) {
    const u = T.unit;
    const word = unitWord(T);
    const songsLabel = word + ' Songs';
    const storiesLabel = word + ' Stories';
    const gamesLabel = word + ' Games';
    const onLesson = here === 'trail' || here === 'song' || here === 'lesson';
    const useDock = here === 'home' || onLesson;
    const nav = h('nav', {
      class: 'gt-side unitside' + (useDock ? ' unitdock' : '') + (onLesson ? ' lessondock' : ''),
      'data-unit-side': String(u),
      'aria-label': word + ' menu',
      style: '--bell:' + T.bell + ';--bellDark:' + T.bellDark + ';--bellSoft:' + T.bellSoft
    });
    const openers = [];
    function closeAll(except) {
      openers.forEach((op) => { if (op !== except) op.close(); });
    }
    function tileDrop(id, label, pic, fill) {
      const panel = h('div', { class: 'unitside-panel', hidden: '' });
      const closeBtn = h('button', { class: 'unitside-x', type: 'button', 'aria-label': 'Close' }, icon('close'));
      const body = h('div', { class: 'unitside-body' });
      panel.append(h('div', { class: 'unitside-bar' }, closeBtn), body);
      fill(body);
      const tab = h('button', {
        class: 'us-tile', type: 'button', 'data-btn': id, 'aria-expanded': 'false', 'aria-label': label
      },
        h('span', { class: 'us-tile-ico', 'aria-hidden': 'true' }, h('img', { src: pic, alt: '' })),
        h('span', { class: 'us-tile-name' }, label));
      const wrap = h('div', { class: 'unitside-drop', 'data-drop': id });
      const op = {
        open() {
          closeAll(op);
          panel.hidden = false;
          wrap.classList.add('is-open');
          tab.setAttribute('aria-expanded', 'true');
          if (nav.classList.contains('lessondock')) {
            const narrow = window.matchMedia('(max-width:800px)').matches;
            panel.style.transform = 'none';
            if (narrow) {
              const dockH = Math.ceil(nav.getBoundingClientRect().height);
              panel.style.left = '.4rem';
              panel.style.right = '.4rem';
              panel.style.top = 'auto';
              panel.style.bottom = (dockH + 8) + 'px';
              panel.style.width = 'auto';
              panel.style.maxHeight = Math.max(140, window.innerHeight - dockH - 16) + 'px';
            } else {
              const r = nav.getBoundingClientRect();
              panel.style.left = Math.round(r.right + 8) + 'px';
              panel.style.right = 'auto';
              panel.style.top = Math.round(Math.max(8, r.top)) + 'px';
              panel.style.bottom = 'auto';
              panel.style.width = 'min(36rem, calc(100vw - ' + Math.round(r.right + 20) + 'px))';
              panel.style.maxHeight = Math.max(160, window.innerHeight - 24) + 'px';
            }
          } else if (nav.classList.contains('unitdock')) {
            const dockH = Math.ceil(nav.getBoundingClientRect().height);
            panel.style.bottom = (dockH + 8) + 'px';
            panel.style.maxHeight = Math.max(140, window.innerHeight - dockH - 16) + 'px';
          }
        },
        close() { panel.hidden = true; wrap.classList.remove('is-open'); tab.setAttribute('aria-expanded', 'false'); }
      };
      openers.push(op);
      tab.addEventListener('click', () => { if (panel.hidden) op.open(); else op.close(); });
      closeBtn.addEventListener('click', () => { op.close(); tab.focus(); });
      wrap.append(tab, panel);
      return { wrap: wrap, open: () => op.open() };
    }
    function goTile(id, label, pic, href, isHere) {
      const b = h('button', {
        class: 'us-tile' + (isHere ? ' is-here' : ''), type: 'button', 'data-btn': id,
        'aria-label': label, 'aria-current': isHere ? 'page' : null
      },
        h('span', { class: 'us-tile-ico', 'aria-hidden': 'true' }, h('img', { src: pic, alt: '' })),
        h('span', { class: 'us-tile-name' }, label));
      b.addEventListener('click', () => {
        Snd.stop(); clearTimeout(timer); closeAll(null);
        if (location.hash !== href) location.hash = href;
      });
      return b;
    }
    function songsDrop(label, cards, empty) {
      return tileDrop('songs', label, TILE.songs, (body) => {
        body.append(h('p', { class: 'sidecards-head' }, label));
        body.append(cardGrid(cards, empty || 'Songs for this unit will be here.'));
      });
    }
    function gamesDrop(label, cards, note, fill) {
      return tileDrop('games', label, TILE.games, (body) => {
        body.append(h('p', { class: 'sidecards-head' }, label));
        if (note) body.append(h('p', { class: 'sidecards-note' }, note));
        if (fill) { fill(body); return; }
        body.append(cardGrid(cards, 'Games for this unit will be here.'));
      });
    }
    /* IR-83 (updated): Foundations Games shows Individual Team Games first, grouped by team in
       collapsible sections, then Mixed Review (All Teams) below. */
    function foundationsGamesBody(body) {
      body.classList.add('fg-body');
      body.append(h('h3', { class: 'fg-sect' }, 'Individual Team Games'));
      body.append(h('p', { class: 'sidecards-note fg-note' }, 'Pick a team to see its own games.'));
      lessonsIn(0).forEach((L) => {
        const games = lessonGameList(L).map((g) => Object.assign({}, g, { sub: '' }));
        const letters = String(L.label || '').split(' ').join(' ');
        const team = 'Team ' + L.n;
        const det = h('details', { class: 'fg-team', 'data-team': L.key },
          h('summary', { class: 'fg-teamhead', 'aria-label': team + ', ' + letters.split('').join(' ') + '. Show or hide the games for this team.' },
            h('span', { class: 'fg-teamname' }, team),
            h('span', { class: 'fg-teamlets' }, ...String(L.label || '').split(' ').map((ch) => h('span', null, ch))),
            h('span', { class: 'fg-chev', 'aria-hidden': 'true' })),
          cardGrid(games, 'Games for this team will be here.'));
        body.append(det);
      });
      body.append(h('h3', { class: 'fg-sect fg-sect-mix' }, 'Mixed Review (All Teams)'));
      body.append(h('p', { class: 'sidecards-note fg-note' }, 'Play with letters and words from all seven teams together.'));
      const mix = cardGrid(foundationsMixedGames(), 'Mixed review games will be here.');
      mix.classList.add('fg-mix');
      body.append(mix);
    }
    function storyDrop(label, books, seeAll) {
      return tileDrop('story', label, TILE.books, (body) => {
        body.append(h('p', { class: 'sidecards-head' }, label));
        const items = books.map((b) => ({
          title: b.title,
          sub: b.lessonLabel || '',
          pic: b.thumb || TILE.books,
          href: b.href,
          label: (b.lessonLabel ? b.lessonLabel + '. ' : '') + b.title + '. Open the story.'
        }));
        body.append(cardGrid(items, 'Stories for this unit will be here.'));
        if (seeAll) body.append(h('a', { class: 'sbnest-all', href: '#/library/u' + T.unit }, seeAll));
      });
    }
    if (onLesson && L) {
      nav.append(unitBackTile(T));
      const team = teamHasOwn(L) ? teamWord(L) : '';
      if (team) {
        const teamSongs = unitSongCards(u).filter((c) => c.href === base(L) + '/trail/song');
        if (teamSongs.length) nav.append(songsDrop(team + ' Songs', teamSongs, 'Songs for this team will be here.').wrap);
        const teamStories = lessonStoryItems(L);
        if (teamStories.length) nav.append(storyDrop(team + ' Stories', teamStories, 'See all ' + word + ' stories').wrap);
        const teamGames = lessonGameList(L);
        if (teamGames.length) nav.append(gamesDrop(team + ' Games', teamGames).wrap);
      } else {
        if (hasSong(L)) nav.append(goTile('lesson-song', 'Lesson Song', TILE.songs, base(L) + '/trail/song', here === 'song'));
        const mine = lessonStoryItems(L);
        if (mine.length) nav.append(storyDrop('Lesson Story', mine, 'See all ' + word + ' stories').wrap);
        nav.append(gamesDrop('Lesson Games', lessonGameList(L)).wrap);
      }
    } else {
      nav.append(songsDrop(songsLabel, unitSongCards(u)).wrap);
      nav.append(storyDrop(storiesLabel, unitStoryList(u, null), 'See all ' + word + ' stories').wrap);
      if (u === 0) nav.append(gamesDrop(gamesLabel, null, null, foundationsGamesBody).wrap);
      else nav.append(gamesDrop(gamesLabel, unitGameList(u)).wrap);
    }
    return nav;
  }

  /* ---------- confetti, sparkles, buddy ---------- */
  function sparkle(host, n) {
    if (reduced() || !host) return;
    for (let i = 0; i < (n || 8); i++) {
      const s = h('i', { class: 'gt-spark', 'aria-hidden': 'true' });
      const a = (i / (n || 8)) * Math.PI * 2;
      s.style.setProperty('--dx', Math.round(Math.cos(a) * 70) + 'px');
      s.style.setProperty('--dy', Math.round(Math.sin(a) * 70) + 'px');
      s.style.animationDelay = (i * 40) + 'ms';
      host.append(s);
      setTimeout(() => s.remove(), 1400);
    }
  }
  function confetti(host, T) {
    if (reduced() || !host) return;
    const colors = [T.bell, '#F2C21B', '#2E9E6B', '#5FB4EC', '#8E3FC9', '#F07A62', '#ffffff'];
    const box = h('div', { class: 'gt-confetti', 'aria-hidden': 'true' });
    for (let i = 0; i < 46; i++) {
      const p = h('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.9) + 's';
      p.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
      p.style.setProperty('--rot', Math.round(Math.random() * 720 - 360) + 'deg');
      p.style.setProperty('--drift', Math.round(Math.random() * 80 - 40) + 'px');
      box.append(p);
    }
    host.append(box);
    setTimeout(() => box.remove(), 5200);
  }
  /* Zip and Frill on plain cream screens are painted inside a soft vignette, never bare cut-outs. */
  const ART = { zipCheer: 'img/zf/zip-cheer.webp', frillCheer: 'img/zf/frill-cheer.webp', zipTalk: 'img/zf/zip-talk.webp', frillTalk: 'img/zf/frill-talk.webp' };
  /* Frill must be the approved v4 B portrait. Zip is the matching standing portrait. */
  const SURPRISE_ART = { zip: 'img/zip.webp', frill: 'img/frill.webp' };
  const SURPRISE_SPOTS = ['peek-tl', 'peek-tr', 'wave-bl', 'wave-br', 'slide-l', 'slide-r'];
  let surpriseSince = 0;
  let surpriseNext = 3 + Math.floor(Math.random() * 3);
  let surpriseJust = false;
  let surpriseSpot = -1;
  function cheerBuddy(screen) {
    if (!screen) return;
    const old = screen.querySelector('.gt-surprise, .gt-buddy, .zc-cheer');
    if (old) old.remove();
    screen.classList.remove('gt-cheering');
    const host = screen.querySelector('.u11t-stage') || screen.querySelector('.gt-main') || screen;
    if (IR.zipShow && IR.zipShow.celebrate) { IR.zipShow.celebrate(host); return; }
    if (reduced()) return;
    const who = Math.random() < 0.5 ? 'zip' : 'frill';
    const b = h('div', { class: 'zc-cheer zc-wave', 'aria-hidden': 'true' }, h('img', { src: SURPRISE_ART[who], alt: '' }));
    host.append(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, 1200);
  }
  function smallCheer(screen, n) {
    if (!screen) return;
    /* Same shared Zip or Frill cheer as the other stops, in varied spots around the page. */
    if (IR.zipShow && IR.zipShow.celebrate) { IR.zipShow.celebrate(screen.querySelector('.u11t-stage') || screen); return; }
    if (reduced()) return;
    const old = screen.querySelector('.gt-surprise, .gt-minibox');
    if (old) old.remove();
    const spot = SURPRISE_SPOTS[(n || 0) % SURPRISE_SPOTS.length];
    const who = (n || 0) % 2 ? 'frill' : 'zip';
    const b = h('div', { class: 'gt-surprise is-small is-' + spot + ' is-' + who, 'aria-hidden': 'true' },
      h('img', { src: SURPRISE_ART[who], alt: '' }));
    if ((n || 0) % 3 === 2) {
      const c = h('div', { class: 'gt-miniconf' });
      const cols = ['#F4B63F', '#E8603C', '#1FA6A6', '#7E57C2', '#2E9E6B'];
      for (let i = 0; i < 7; i++) {
        c.append(h('i', { style: '--dx:' + ((i - 3) * 12) + 'px;--delay:' + (i * 0.03).toFixed(2) + 's;background:' + cols[i % cols.length] }));
      }
      b.append(c);
    }
    (screen.querySelector('.u11t-stage') || screen.querySelector('.gt-main') || screen).append(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, 850);
  }
  const ACT_PICS = {
    jump: 'img/u6pics/jumped.webp', jumped: 'img/u6pics/jumped.webp', jumping: 'img/u6pics/jumped.webp',
    lifting: 'img/act/lifting.webp', helping: 'img/act/helping.webp', hanging: 'img/act/hanging.webp',
    ringing: 'img/act/ringing.webp', hugged: 'img/act/hugged.webp', packed: 'img/act/packed.webp',
    filled: 'img/u6pics/filled.webp'
  };
  function actSrc(w) {
    const k = String(w || '').toLowerCase();
    return ACT_PICS[k] || ALLPICS[k] || null;
  }

  /* Teacher corner. Unit 4 has the full teacher kit (Dec 12, 2026): 3-day slideshow, Teacher Guide, Worksheets, Tests.
     The older ng and nk week decks and packs stay on disk under teachers/ng and teachers/nk. */
  function u4Kit(n) {
    const kit = 'materials/unit4/Lesson' + n + '_';
    return [
      { title: 'Teacher guide (lesson plan and slide tips)', href: kit + 'Teacher_Guide.pdf' },
      { title: 'Worksheets (3 days)', href: kit + 'Independent_Practice.pdf' },
      { title: 'Tests', href: 'materials/unit4/Unit4_Assessment_Pack.pdf' }];
  }
  const U4_TEACH = {
    u41: { slides: '#/teachers/slides/u41', days: [1, 2, 3].map((n) => ({ label: 'Day ' + n })), files: u4Kit('4.1') },
    u42: { slides: '#/teachers/slides/u42', days: [1, 2, 3].map((n) => ({ label: 'Day ' + n })), files: u4Kit('4.2') }
  };
  function teachOf(u, key) {
    if (PACK_UNITS[u]) return (PACK_UNITS[u].teach && (PACK_UNITS[u].teach[key] || PACK_UNITS[u].teach.hub)) || { files: [], hideSlides: true };
    if (u === 4) return U4_TEACH[key] || { files: U4_TEACH.u41.files.concat(U4_TEACH.u42.files), hideSlides: true };
    return IR.u123Teach ? IR.u123Teach(u, key) : {};
  }
  /* Same fallback the unit home uses (IR.unitTeach). Packs often omit teach, which left the
     trail Printables pill in the Coming soon style. At 1100px and up that style is washed out. */
  function planTeach(u, key) {
    const own = teachOf(u, key);
    if (own && (own.slides || (own.files && own.files.length))) return own;
    const ext = IR.unitTeach && IR.unitTeach[u];
    if (ext) {
      const fromExt = ext(key);
      if (fromExt && (fromExt.slides || (fromExt.files && fromExt.files.length))) return fromExt;
    }
    return own || {};
  }

  /* ---------- the activity shell (same layout as the Unit 1 trail) ---------- */
  /* Pill in the stop header: "Stop 3 of 10" plus gem dots. Hidden when a game
     is opened off the trail (Practice, Word Games, Songs). */
  function songStopIndex(L) {
    const list = L ? (ext(L) && ext(L).stops ? ext(L).stops : stopsOf(L)) : [];
    const at = list.findIndex((st) => st.id === 'song' || (st.beats || []).indexOf('song') >= 0);
    return at < 0 ? 0 : at;
  }
  function stopMark(info, labelText) {
    if (!info) return null;
    const dots = h('span', { class: 'gt-stopdots', 'aria-hidden': 'true' });
    for (let i = 0; i < info.total; i++) {
      dots.append(h('span', { class: 'gt-stopdot' + (i + 1 < info.n ? ' is-got' : '') + (i + 1 === info.n ? ' is-now' : '') }));
    }
    const label = labelText || ('Stop ' + info.n + ' of ' + info.total);
    /* IR-150: the main lesson pill stays short (Unit, Lesson, sound focus). The "Stop X of N" count
       moves to a small muted label right under the Return to Trail button. */
    const pillLabel = String(label).replace(/\s*[\u00b7,]\s*Stop\s+\d+\s+of\s+\d+\s*$/, '') || label;
    /* Keep "Unit 14" and "Lesson 1" together when the pill wraps on phones. */
    const pillShown = pillLabel.replace(/\b(Unit|Lesson|Team) (\d+)\b/g, '$1\u00a0$2');
    return h('div', { class: 'gt-stopmark', 'data-stop': String(info.n), 'data-stops': String(info.total), 'aria-label': label },
      dots, h('span', { class: 'gt-stoptext' }, pillShown));
  }
  function stepCount(t, info) {
    const s = t || '';
    if (info && /^\d+ of \d+$/.test(s)) return 'Step ' + s;
    return s;
  }

  function materialsLessons(unit) {
    return lessonsIn(unit).map(function (x) {
      const t = planTeach(unit, x.key) || {};
      return {
        n: x.n,
        title: x.cardTitle || x.name || ('Lesson ' + x.n),
        pages: (x.story || []).map(function (pg) { return pg && pg.img; }).filter(Boolean),
        slides: t.slides || '',
        more: (t.files || []).map(function (f) { return { label: f.title, href: f.href }; })
      };
    });
  }
  function shell(app, L, o) {
    const T = themeOf(L);
    const scr = IR.newScreen();
    app.querySelectorAll(':scope > .screen.u11trail').forEach((el) => el.remove());
    clearTimeout(timer);
    let doNext = () => { if (o.onNext) o.onNext(); };
    let doBack = () => { if (o.onBack) o.onBack(); };
    let replay = () => {};
    const stage = h('div', { class: 'u11t-stage' });
    const isMap = o.view === 'map';
    const stopInfo = (IR.trailStopInfo && IR.trailStopInfo(location.hash, songStopIndex(L))) || null;
    const lessonNum = (function () {
      if (L && L.n != null) {
        const parts = String(L.n).split('.');
        if (parts.length > 1 && parts[1]) return parts[1];
      }
      const list = lessonsIn(L && L.unit);
      const idx = list.findIndex((x) => x.key === (L && L.key));
      return idx >= 0 ? String(idx + 1) : '';
    })();
    const stopLabel = stopInfo && IR.trailStopLabel ? IR.trailStopLabel({ unit: L.unit, lesson: lessonNum, unitName: T && T.name, lessonName: L.name }, stopInfo) : '';
    const countEl = h('p', { class: 'qcount' }, stepCount(o.count || '', stopInfo));
    /* On a trail stop, this button returns to the lesson trail so label it "Return to Trail". */
    const hubFrom = (IR.hubOrigin && IR.hubOrigin()) || '';
    const fromGames = hubFrom === 'games' && !isMap && /\/trail(\/|$)/.test(location.hash || '');
    const libStory = !isMap && !!(IR.storyLibraryMode && IR.storyLibraryMode()) && (o.view === 'book' || o.view === 'book-ask');
    const onStop = !isMap && !fromGames && (!!stopInfo || /\/trail(\/|$)/.test(location.hash || ''));
    const trailLab = fromGames ? 'Back to Word Games' : (onStop ? 'Return to Trail' : IR.backToLabel(T));
    const unitBtn = h('button', {
      class: 'u11t-unit' + (onStop ? ' is-trail-return' : ''), type: 'button',
      'aria-label': trailLab
    }, icon('back'), trailLab);
    const back = h('button', { class: 'ir-btn ir-back', type: 'button', 'aria-label': 'Back' }, icon('back'), 'Back');
    const repeat = h('button', { class: 'ir-btn ir-repeat', type: 'button', 'aria-label': 'Repeat' }, icon('replay'), 'Repeat');
    const forward = h('button', { class: 'ir-btn ir-forward', type: 'button', 'aria-label': 'Next' }, 'Next', icon('next'));
    let screen = null;
    function go(dest) {
      /* Back to Unit / Back to Unit N leaves at once. Earned gems stay saved. */
      Snd.stop();
      clearTimeout(timer);
      location.hash = dest;
    }
    unitBtn.addEventListener('click', () => {
      if (fromGames && IR.hubHome) { go(IR.hubHome('games')); return; }
      go(isMap ? '#/u' + T.unit : base(L));
    });
    back.addEventListener('click', () => { Snd.stop(); clearTimeout(timer); doBack(); });
    forward.addEventListener('click', () => { Snd.stop(); clearTimeout(timer); doNext(); });
    repeat.addEventListener('click', () => {
      /* The tap that opened this page can also land on Repeat and start a second copy. The page audio plays once. */
      if (IR._pageAudioPending) return;
      Snd.stop(); if (Snd.hideFallback) Snd.hideFallback(); Snd.unlocked = true; Snd.manual = true;
      Promise.resolve(replay()).then(() => { Snd.manual = false; }, () => { Snd.manual = false; });
    });
    const stopUnder = (!isMap && stopInfo && !fromGames) ? h('span', { class: 'gt-stopunder', 'aria-hidden': 'true' }, 'Stop ' + stopInfo.n + ' of ' + stopInfo.total) : null;
    const barRow = isMap ? null : h('div', { class: 'u11t-barrow' }, stopUnder ? h('div', { class: 'gt-returnstack' }, unitBtn, stopUnder) : unitBtn);
    const lessonMark = (libStory || fromGames) && IR.storyLessonMark
      ? IR.storyLessonMark({ unit: L.unit, lesson: lessonNum, lessonName: L.unit === 0 ? (L.name || '') : (L.name || '') })
      : null;
    const bar = h('div', { class: 'u11t-bar is-unit' }, barRow, (!fromGames && stopInfo) ? stopMark(stopInfo, stopLabel) : lessonMark);
    const titleEl = h('h2', { class: 'acttitle' });
    if (Array.isArray(o.title)) titleEl.append.apply(titleEl, o.title);
    else titleEl.append(o.title || '');
    /* IR-140 v2: on trail activity screens the focus line shows only the sound focus, never "Unit X" again. */
    const whereText = isMap ? whereLabel(T, L) : focusOnly(whereLabel(T, L));
    const top = h('div', { class: 'u11t-top' }, h('p', { class: 'gt-where' }, whereText), titleEl);
    if (isMap) {
      const lab = IR.backToLabel(T);
      const mapBack = h('button', {
        class: 'back homebtn pageback gt-mapback', type: 'button', 'aria-label': lab
      }, icon('back'), h('span', null, lab));
      mapBack.addEventListener('click', () => go('#/u' + T.unit));
      top.prepend(mapBack);
    }
    if (!isMap && o.teach && IR.teacherBox && (IR.u123Teach || L.unit === 4 || (IR.unitTeach && IR.unitTeach[L.unit]))) {
      const plan = planTeach(L.unit, L.key);
      top.append(h('div', { class: 'u11t-teach' }, IR.teacherBox(plan)));
    }
    /* IR-137: Slides & Printables stays on the lesson trail map only. Trail stops (the games and activities) keep a clean top bar
       with Return to Trail on the left and the "Unit X, Lesson Y, Stop Z of N" pill on the right. */
    const hubFiles = (planTeach(L.unit, 'hub') || {}).files || [];
    const materials = (isMap && IR.materialsButton) ? IR.materialsButton(L.unit, materialsLessons(L.unit), 'gt-slidewrap', L.n, hubFiles) : null;
    if (materials) top.append(materials);
    const showNext = o.alwaysNext || (PREVIEW_NEXT && o.preview !== false);
    const nav = isMap ? null : h('div', { class: 'lesson-nav ir-controls u11t-nav teacher-controls' }, back, repeat, forward);
    if (nav && (o.view === 'book' || o.view === 'book-ask') && IR.storyMount) IR.storyMount(nav);
    const main = h('div', { class: 'gt-main' }, bar, top, stage, countEl, nav);
    /* Lesson stops keep the Songs / Story / Games dock, including Lesson Games. */
    const lessonDock = !isMap && !/^(book|book-ask|gem|bye|end)$/.test(o.view || '');
    const dock = lessonDock ? sidebar(T, L, o.view === 'song' ? 'song' : 'trail') : null;
    screen = h('div', {
      class: 'screen u11trail gtrail gt-u' + T.unit + (L && L.key ? ' gt-' + L.key : '') + (dock ? ' gt-hasdock' : '') + (showNext ? ' u11t-preview' : ''),
      'data-view': o.view || '',
      style: '--bell:' + T.bell + ';--bellDark:' + T.bellDark + ';--bellSoft:' + T.bellSoft
    }, dock, main);
    if (Snd.hideFallback) Snd.hideFallback();
    app.append(screen);
    if (IR.fitStage && !isMap) {
      const fit = () => { if (scr.ok()) IR.fitStage(stage); };
      if (window.MutationObserver) {
        const mo = new MutationObserver(() => requestAnimationFrame(fit));
        mo.observe(stage, { childList: true });
      }
      if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
      setTimeout(fit, 30);
    }
    return {
      scr: scr, stage: stage, screen: screen,
      setCount(t) { countEl.textContent = stepCount(t || '', stopInfo); },
      setReplay(fn) { replay = fn || (() => {}); },
      setNext(fn) { doNext = () => { clearTimeout(timer); if (fn) fn(); }; },
      setBack(fn) { doBack = () => { if (fn) fn(); }; },
      setForward(label) {
        const t = label || 'Next';
        if (forward.firstChild && forward.firstChild.nodeType === 3) forward.firstChild.textContent = t;
        forward.setAttribute('aria-label', t);
      },
      auto(ms, fn) { clearTimeout(timer); timer = setTimeout(() => { if (scr.ok()) fn(); }, ms); },
      glowNext() { forward.classList.add('u11t-ready'); }
    };
  }

  /* Lesson card art used as the trail scene for later lessons in a unit. */
  const CARD_ART = {
    u11: 'img/u11_p06.webp', u12: 'img/u12_p05.webp', u13: 'img/u13_p06.webp', u14: 'img/u14_p06.webp',
    u21: 'img/u21_p06.webp', u22: 'img/u22_p06.webp', u23: 'img/u23_p06.webp', u24: 'img/u24_art5.webp',
    u31: 'img/u31_p06.webp', u32: 'img/u32_p06.webp', u41: 'img/ng_p08.webp', u42: 'img/nk_p10.webp',
    u51: 'img/u51g_p8.webp', u53: 'img/u53g_p7.webp', u61: 'img/u61_p10.webp', u62: 'img/u62_p09.webp', u63: 'img/u63n_p10.webp',
    u71: 'img/u71_p03.webp', u72: 'img/u72_p06.webp', u73: 'img/u73_p06.webp',
    u81: 'img/u81_p06.webp', u82: 'img/u82_p06.webp', u83: 'img/u83_p05.webp',
    u91: 'img/u91_p05.webp', u92: 'img/u92_p05.webp', u93: 'img/u93_p04.webp', u94: 'img/u94_p05.webp',
    u101: 'img/u101_p04.webp', u102: 'img/u102_p04.webp',
    u111: 'img/u111_p06.webp', u112: 'img/u112_p03.webp',
    u121: 'img/u121_p06.webp', u122: 'img/u122_p04.webp', u123: 'img/u123_p05.webp',
    u131: 'img/u131_p06.webp', u132: 'img/u132_p04.webp', u133: 'img/u133_p05.webp',
    u141: 'img/u141_p05.webp', u142: 'img/u142_p04.webp',
    u151: 'img/u151_p06.webp', u152: 'img/u152_p05.webp', u153: 'img/u153_p06.webp',
    u161: 'img/u161_p06.webp', u162: 'img/u162_p05.webp', u163: 'img/u163_p06.webp',
    u171: 'img/u171_p06.webp', u172: 'img/u172_p06.webp',
    u181: 'img/u181_p06.webp', u182: 'img/u182_p06.webp',
    u191: 'img/u191_p06.webp', u192: 'img/u192_p06.webp',
    u201: 'img/u201_p06.webp', u202: 'img/u202_p06.webp', u203: 'img/u203_p06.webp',
    u211: 'img/u211_p06.webp', u212: 'img/u212_p01.webp',
    u221: 'img/u221_p01.webp', u222: 'img/u222_p01.webp', u223: 'img/u223_p01.webp'
  };
  /* Opening a unit goes straight to the current lesson trail. */
  function lessonToOpen(u) {
    const ls = lessonsIn(u);
    if (!ls.length) return null;
    for (let i = 0; i < ls.length; i++) if (!allGemsIn(ls[i])) return ls[i];
    return ls[0];
  }
  function opening(app, u) { unitLandingFor(app, u); }

  /* ---------- trail map ---------- */
  function wide() { return window.matchMedia('(min-width: 900px)').matches; }
  /* The nine stops are stretched sideways so the trail runs across the painted scene (Justine, Dec 2026):
     phone 10% to 90%, desktop 8% to 92%, so the path edge sits about 6 to 8% in from each side. Heights are unchanged.
     A stop that would land on Frill's painted keep-out is held back beside it. The final bell keeps its own spot. */
  function spread(list, T, isWide) {
    const stops = list.slice(0, 9);
    if (stops.length < 9) return list;
    let lo = 1e9, hi = -1e9;
    stops.forEach((p) => { lo = Math.min(lo, p.x); hi = Math.max(hi, p.x); });
    if (hi - lo < 20) return list;
    const A = isWide ? 8 : 10, B = isWide ? 92 : 90;
    const fr = isWide ? T.frillWide : T.frillPhone;
    const mx = isWide ? 6.5 : 10.5, my = isWide ? 7 : 6;
    /* Rows beside Frill's painted spot get their own, shorter stretch that stops short of her. */
    const inBandY = (p, ex) => fr && fr.length === 4 && p.y + my + (ex || 0) > fr[1] && p.y - my - (ex || 0) < fr[3];
    const onLeft = (p) => p.x < (fr[0] + fr[2]) / 2;
    const bandR = stops.filter((p) => inBandY(p) && onLeft(p)).map((p) => p.x);
    const bandL = stops.filter((p) => inBandY(p) && !onLeft(p)).map((p) => p.x);
    function place(p, ex) {
      if (inBandY(p, ex)) {
        if (onLeft(p)) {
          const b = Math.min(B, fr[0] - mx - (ex || 0)), top = Math.max(lo + 1, ...bandR);
          if (b - A >= 10) return Math.max(1, Math.min(99, A + (p.x - lo) * (b - A) / (top - lo)));
        } else {
          const a = Math.max(A, fr[2] + mx + (ex || 0)), bot = Math.min(hi - 1, ...bandL);
          if (B - a >= 10) return Math.max(1, Math.min(99, B - (hi - p.x) * (B - a) / (hi - bot)));
        }
        return p.x;
      }
      return A + (p.x - lo) * (B - A) / (hi - lo);
    }
    const out = list.map((p, i) => (i < 9 ? { x: Math.round(place(p) * 10) / 10, y: p.y } : p));
    if (list[9]) {
      /* The big final bell moves with stop 9 so they keep the same gap, and keeps clear of Frill. */
      let x = list[9].x + (out[8].x - list[8].x);
      if (fr && fr.length === 4 && list[9].y + my + 3 > fr[1] && list[9].y - my - 3 < fr[3] && x + mx + 3 > fr[0] && x - mx - 3 < fr[2]) {
        x = list[9].x < (fr[0] + fr[2]) / 2 ? Math.min(x, Math.max(list[9].x, fr[0] - mx - 3)) : Math.max(x, Math.min(list[9].x, fr[2] + mx + 3));
      }
      out[9] = { x: Math.round(Math.max(8, Math.min(92, x)) * 10) / 10, y: list[9].y };
    }
    return out;
  }
  /* Named trail shapes (Justine, Dec 2026: "all the trails should not look exactly the same").
     Every shape keeps the same 9 stops in the same order plus the big bell, with stop 1 near the bottom.
     TRAIL_OF maps a unit to its shape; a theme can also set its own  trail: 'name'.  Units 1 to 3 have their
     own shapes too (roots W, cliff S, beach loop), stretched sideways from their old lists.
     Tune a shape here: each point is [x%, y%] of the painted scene. IR.gtTrails exposes them for checking. */
  const TRAILS = {
    roots: { label: 'banyan roots W, with the big gong at the top', phone: [[10,92],[50,93],[90,90],[47.5,82],[16.6,77],[16.6,63],[43.1,58],[20.7,49],[48,45],[59,40]],
      wide: [[8,86],[15.1,62],[23.9,86],[33.7,62],[43.4,86],[53.1,64],[62,88],[65.5,66],[54.9,50],[46.5,41.5]] },
    cliff: { label: 'cliff-top winding S', phone: [[10,90],[48.7,87],[90,83],[77.1,72],[38.4,70],[10,61],[22.2,50],[43.5,50],[26.8,38],[53,14]],
      wide: [[8,90],[24,91],[40,90],[56,91],[66,80],[52,66],[34,62],[16,54],[28,44],[55,29]] },
    loop: { label: 'beach loop that curls round the driftwood bell', phone: [[10,92],[44.3,94],[80.9,88],[90,70],[78.6,52],[51.1,42],[21.4,48],[16.9,66],[42,72],[49,54]],
      wide: [[8,88],[31.1,92],[57.4,92],[81.5,86],[92,64],[65.5,44],[48.6,36],[30,42],[31.1,64],[51.1,58]] },
    wave: { label: 'river wave (two rolling bands)', phone: [[12,90],[34,83],[56,91],[80,85],[86,68],[62,62],[38,70],[16,60],[26,49],[46,44]],
      wide: [[7,88],[21,80],[35,90],[49,82],[63,90],[67,70],[52,62],[36,70],[20,60],[9,48]] },
    hill: { label: 'switchback hairpins up the hill', phone: [[12,92],[13,72],[18,52],[38,44],[42,64],[44,84],[64,90],[70,70],[76,50],[90,68]],
      wide: [[7,88],[8,68],[12,50],[28,46],[29,66],[30,86],[48,90],[50,70],[53,50],[66,70]] },
    pond: { label: 'shoreline C that curls round the bell', phone: [[88,92],[62,93],[36,92],[14,84],[10,68],[22,54],[46,46],[68,50],[86,62],[62,70]],
      wide: [[70,90],[55,91],[40,90],[24,88],[9,76],[10,58],[23,46],[40,43],[58,46],[44,67]] },
    esse: { label: 'big winding S, three bands', phone: [[14,92],[44,93],[74,89],[86,74],[66,65],[36,66],[14,56],[28,46],[52,44],[72,52]],
      wide: [[8,90],[28,91],[50,90],[68,78],[50,64],[28,64],[10,56],[28,46],[48,44],[64,50]] },
    spiral: { label: 'spiral curling in to the bell', phone: [[12,92],[46,93],[80,90],[88,70],[74,52],[42,48],[16,56],[20,74],[52,74],[50,60]],
      wide: [[8,90],[24,92],[40,90],[56,91],[68,76],[60,54],[40,46],[18,50],[24,70],[46,68]] },
    organic: { label: 'uneven, organic zigzag', phone: [[10,90],[36,80],[62,92],[88,80],[84,64],[56,70],[28,62],[12,50],[40,50],[66,52]],
      wide: [[7,90],[20,78],[32,92],[46,80],[58,92],[68,74],[56,62],[42,52],[26,62],[12,50]] },
    arch: { label: 'rainbow arch over the bell', phone: [[12,92],[10,76],[14,60],[30,48],[52,44],[74,50],[88,62],[88,78],[74,92],[48,72]],
      wide: [[8,90],[7,72],[12,56],[26,46],[42,44],[58,48],[68,60],[68,76],[56,90],[38,72]] },
    meander: { label: 'meander that starts on the far side', phone: [[84,92],[56,90],[26,86],[12,70],[34,62],[62,66],[86,56],[66,46],[38,44],[18,38]],
      wide: [[68,90],[52,92],[36,90],[20,88],[8,76],[22,62],[40,66],[58,60],[67,50],[46,44]] },
    lake: { label: 'lakeside bay with a curl', phone: [[90,90],[70,92],[48,86],[28,90],[12,78],[22,64],[44,68],[64,60],[78,50],[54,42]],
      wide: [[8,88],[22,92],[38,86],[54,92],[68,80],[58,64],[42,56],[26,64],[12,52],[30,42]] },
    /* IR-39 Unit 15: a long playground-slide swoop, dip then rise to the yellow bells. Not the Unit 14 saw or Unit 13 Z. */
    swoop: { label: 'playground slide swoop, dip then rise to the bells', phone: [[10,93],[28,90],[48,92],[70,88],[86,78],[78,62],[58,54],[36,58],[22,46],[73,11]],
      wide: [[7,91],[20,84],[34,91],[50,82],[62,88],[70,74],[60,58],[46,52],[36,46],[74,15.5]] },
    /* IR-39 Unit 16: a mountain-ridge switchback that zigzags up to the green bells. Not the Unit 15 swoop, Unit 14 saw, or Unit 13 Z. */
    ridge: { label: 'mountain ridge switchback, zigzags up to the bells', phone: [[12,94],[34,90],[58,92],[80,84],[60,74],[32,68],[50,60],[74,52],[48,40],[58,28]],
      wide: [[12,90],[40,86],[68,90],[82,76],[60,64],[32,68],[18,54],[42,46],[70,42],[56,28]] },
    /* IR-39 Unit 17: a big letter-C crescent opening to the right, up to the light-blue bells.
       Not the Unit 16 ridge, Unit 15 swoop, Unit 14 saw, or Unit 13 Z. */
    crescent: { label: 'letter-C crescent opening to the right, up to the bells', phone: [[78,90],[56,94],[32,90],[16,78],[12,62],[16,46],[32,34],[54,28],[74,32],[69.5,31]],
      wide: [[78,88],[58,92],[36,88],[18,76],[14,60],[20,44],[38,34],[58,30],[76,36],[58.5,20]] },
    /* IR-34 Unit 13: a big Z across the moonlit beach: along the sand, one long diagonal back, then across the top to the bells. */
    /* IR-35 Foundations (unit 0): a lowercase e drawn on the sand: along the crossbar, up and round the top, down the left side and out along the bottom to the sprout bell. */
    eloop: { label: 'lowercase e: crossbar, loop over the top, tail along the bottom', phone: [[24,72],[50,73],[78,71],[84,58],[60,49],[32,50],[12,62],[16,82],[46,91],[80,89]],
      wide: [[14,70],[30,70],[46,70],[62,66],[60,55],[44,50],[24,53],[8,64],[14,82],[40,91]] },
    zed: { label: 'big Z: across, a long diagonal back, across again', phone: [[12,92],[48,93],[86,89],[66,80],[44,72],[22,64],[12,52],[36,50],[62,54],[44,38]],
      wide: [[8,90],[27,91],[46,90],[64,84],[50,72],[34,64],[16,56],[26,44],[46,42],[64,48]] },
    /* Unit 14: a saw-tooth zigzag up the windy clifftop meadow, like the teeth of a saw (aw as in saw). */
    saw: { label: 'saw teeth: a zigzag of sharp teeth up the clifftop, like the blade of a saw', phone: [[12,94],[32,92],[23,81],[42,79],[33,68],[53,66],[44,55],[64,53],[55,42],[54,28]],
      wide: [[5,90],[12,72],[19,90],[27,70],[34,88],[42,66],[49,84],[57,62],[64,78],[70,52]] },
    /* Unit 18: a fishhook / shepherd's crook: up the painted shaft, then over the curl to the dark-blue bells.
       Not the Unit 17 crescent, Unit 16 ridge, Unit 15 swoop, Unit 14 saw, or Unit 13 Z. */
    hook: { label: 'fishhook / shepherd\'s crook: up the shaft and over the curl to the bells', phone: [[44,90],[60,84],[74,74],[78,62],[66,50],[55,41],[48,30],[54,19],[68,14],[74,27]],
      wide: [[50,90],[63,88],[74,80],[77,66],[72,52],[65,40],[61,28],[63,15],[72,9],[75,22]] },
    /* Unit 19: a wide staircase, one gem per step, from the sand at bottom left up to the purple bells at top right
       (tall, taller, tallest). Not the Unit 18 hook, 17 crescent, 16 ridge, 15 swoop, 14 saw, or 13 Z. */
    stairs: { label: 'staircase: along the bottom step, then up step by step to the bells', phone: [[18,84],[25,75],[30,66],[48,57],[60,50],[68,43],[62,35],[64,28],[72,22],[78,15]],
      wide: [[22,88],[40,86],[52,76],[58,68],[66,60],[72,52],[78,44],[84,35],[88,26],[91,16]] },
    /* Unit 20: stepping stones hop all the way across the lagoon, then the path zigzags up the cliff to the pink bells
       (a hockey stick: long and low, then a sharp climb). Not the 19 stairs, 18 hook, 17 crescent, 16 ridge, 15 swoop, 14 saw, or 13 Z. */
    hopstones: { label: 'stepping-stone hop across the lagoon, then up the cliff to the bells', phone: [[20,94],[38,87],[56,79],[80,73],[78,64],[72,55],[74,45],[72,34],[74,23],[80,12]],
      wide: [[10,93],[25,88],[39,85],[52,85],[64,84],[74,81],[85,74],[79,58],[85,42],[90,20]] },
    horseshoe: { label: 'horseshoe: along the bottom, round the far bend, and back along the top to the bells', phone: [[17,86],[17,73],[17,60],[17,47],[19,34],[30,21],[50,18],[70,22],[80,34],[77,46]],
      wide: [[13,83],[30,83],[48,83],[66,83],[84,80],[89,64],[78,53],[56,53],[36,51],[20,44]] },
    /* Unit 22: a figure eight (infinity sign) lying across the whole meadow, round the pond loop, over the
       crossing and round the flower loop, then up the short spur to the two gold bells (on the phone the eight
       stands up, pond loop first, and ends under the bells at the top). Not the Unit 21 horseshoe,
       20 hopstones, 19 stairs, 18 hook, 17 crescent, 16 ridge, 15 swoop, 14 saw, or 13 Z. */
    infinity: { label: 'figure eight: round one loop, over the crossing, round the other, up to the bells', phone: [[30,64],[11,76],[26,90],[50,93],[75,90],[91,76],[70,64],[26,53],[16,46],[50,35]],
      wide: [[40,80],[24,89],[9,79],[8,60],[38,57],[60,80],[78,89],[93,70],[80,52],[73,40]] },
    /* IR-96: reusable shapes for later lessons inside a unit. Each keeps stop 1 low and the bell
       clear of the lesson objects painted near the edges of the scene. Phone lists are laid out
       for the tall phone board. */
    /* IR-96 rev2: each later Unit 2 lesson trail follows the path painted in its own scene and ends with the
       red bell hanging from the painted wooden bell hanger. Points are [x%, y%] of that scene. */
    u22banyan: { label: 'banyan dirt path: up from the meadow to the bell hanger', phone: [[69,92.7],[56.2,85.9],[44.4,78.7],[36.2,69.9],[53.8,62.7],[65,52.3],[40,46],[56.4,38.2],[32.6,26.6],[22,16]],
      wide: [[11.4,95.1],[26.7,90.3],[42,86.8],[57.4,84.3],[84.9,70.1],[70.7,59.1],[55.3,57.8],[39.8,56.4],[24.5,51.5],[22.5,24]] },
    u23stairs: { label: 'stone steps: climbing the sunset hill to the bell hanger arch', phone: [[47.8,92.7],[43.2,82.8],[48.8,72.9],[62.9,65.6],[78.6,59.3],[81.3,47.1],[60.8,42.8],[39.5,39.8],[27.1,29.8],[26,17.5]],
      wide: [[36.5,92.7],[48.4,88.3],[60.1,82.5],[71.5,75.4],[81.9,64.3],[69.4,53.1],[55.5,51.3],[41.6,50.1],[27.6,46.6],[22.5,23.5]] },
    u24shore: { label: 'shore path: along the twilight cove to the bell hanger post', phone: [[50.5,92.7],[51.5,80.9],[56.1,69.4],[71.4,62.6],[90.8,58],[74.6,51.4],[54.8,49.2],[77.8,40.1],[57.9,38.5],[42.6,31.2]],
      wide: [[55.6,92.7],[67.7,85.3],[82.7,71.4],[69,61.1],[54.3,56.7],[40.1,48.9],[54.6,42.5],[69.3,38.6],[50.2,28],[35.5,23.5]] },
    u12banyan: { label: 'afternoon banyan path: round the sunlit meadow to the bronze gong hanger', phone: [[43,91],[67.3,82.1],[68.4,67.6],[41.9,61],[26.3,51.5],[53.7,46.1],[78.4,39.6],[50.5,35.3],[23,30],[19,20.5]],
      wide: [[76,63],[90.5,77],[77,87],[61.5,89.5],[46,89],[30.5,86],[15,77],[14,57],[22,45],[16.5,25]] },
    u13sunset: { label: 'sunset hillside trail: up the golden island slope to the bronze gong hanger', phone: [[45,91],[35,78],[55,67],[75,58],[56,49],[31,43],[52,36],[78,29],[36,23],[29,15.5]],
      wide: [[25,90],[38.3,74.7],[54.6,70.8],[70.9,66.8],[86.1,57.6],[70.5,50.1],[54.2,46.8],[37.8,43.6],[22,36],[29,21]] },
    u14twilight: { label: 'twilight lantern trail: up the glowing hilltop to the bronze gong hanger', phone: [[81,91],[58,81],[36,71],[34,59],[61,52],[86,44],[66,38],[44,36],[23,33],[30,24.5]],
      wide: [[26,91],[40.8,84.3],[55.8,78.6],[70.7,72.4],[81,59.4],[66.5,51.6],[51.3,48.6],[36.1,45.6],[24,34],[29.5,24.5]] },
    u32beach: { label: 'sunset beach path: past the coastal pond to the driftwood coral bell hanger', phone: [[58,91],[71.5,78.5],[69,64.5],[48,55.5],[27,47],[38,37],[61,33],[83,28],[57,25],[33,23.5]],
      wide: [[62,91],[47.1,84.7],[32.7,75.9],[27.6,56.6],[42.1,48.5],[57.1,43.5],[71.8,37],[58.3,30.7],[43,29],[31.5,24.5]] },
    u42sunset: { label: 'sunset riverbank path: round the golden banyan bends to the orange bell hanger', phone: [[48,91],[43,81.5],[51,72.5],[67,67.5],[81,61],[74,54],[56,51],[38,48],[25,42],[25.5,28]],
      wide: [[54,91],[15,81.5],[38,76.5],[75,79.5],[89,68.5],[63,57],[27,56.5],[16,44.5],[38,35],[24,15]] },
    u53sunset: { label: 'sunset meadow ridge path: up the golden hillside to the yellow bell hanger', phone: [[66,91],[56,82],[43,73.5],[30,65],[25,55.5],[36,48.5],[54,45.5],[72,43],[81,37.5],[73,25]],
      wide: [[76,91],[53,84],[30,79.5],[14,68],[24,54],[46,50],[69,48.5],[87,38.5],[81,27],[73,14.5]] },
    u62afternoon: { label: 'afternoon beach cove path: across the sunlit sand bends to the green bell hanger', phone: [[68,91.5],[48.6,85.5],[31,77.9],[29.9,65.5],[49,59.2],[69.8,55.3],[82,45],[60.7,41.7],[39.6,37.9],[26.5,23.5]],
      wide: [[30,91],[14,78],[38,68],[69,68.5],[90,54],[73,39],[43,43],[20,39],[39,25.5],[30.5,13]] },
    u63sunset: { label: 'twilight lantern beach path: up the glowing coastal headland to the green bell hanger', phone: [[58,91],[47,81],[33,72],[23,61.5],[29,52],[48,47.5],[68,44.5],[80,38.5],[62,34.5],[70.5,23.5]],
      wide: [[86,91],[69.1,87.2],[52.2,85.2],[35.2,84.1],[19.2,73.7],[34,58.9],[51,55.7],[68,55.1],[82,38],[75.5,15.5]] },
    /* Units 7 to 10 later-lesson trails: wide sweeping S-curves along painted paths to wooden bell hangers. */
    u72afternoon: { label: 'afternoon tulip garden path: sweeping bends past the banyan tree to the indigo bell', phone: [[70,91],[55,81],[42,71],[32,61],[18,52],[42,46],[22,40],[45,35],[25,29],[22.5,19.5]],
      wide: [[52,91],[17,74],[43,69],[75,73],[92,65],[66,57],[32,54],[8,48],[48,41],[22.5,14]] },
    u73sunset: { label: 'sunset tulip garden path: lantern-lit switchbacks up to the indigo bell', phone: [[16,91],[42,84],[66,76],[82,67],[62,59],[42,52],[68,47],[83,40],[56,37],[65,28.5]],
      wide: [[88,91],[64,79],[32,79],[8,69],[30,59],[66,58],[93,48],[62,41],[87,36],[72,12.5]] },
    u82sunset: { label: 'sunset bridge trail: winding past the mossy stone bridge to the blue bell', phone: [[72,91],[50,83],[28,75],[12,66],[22,56],[44,50],[36,41],[16,37],[26,29],[21.5,19.5]],
      wide: [[52,91],[26,77],[56,78],[86,70],[68,59],[36,56],[11,48],[27,39],[43,33],[22.2,10.5]] },
    u83twilight: { label: 'twilight firefly trail: lantern-lit bends past the moonlit bridge to the blue bell', phone: [[26,91],[42,82],[56,72],[72,64],[84,55],[58,49],[72,41],[86,34],[66,28],[79,20]],
      wide: [[86,91],[56,82],[24,78],[9,68],[32,58],[68,57],[91,48],[53,33],[81,22],[75.5,9.5]] },
    u92afternoon: { label: 'afternoon lavender farm road: wide bends past the red barn and windmill to the violet bell', phone: [[68,91],[64,80],[58,70],[44,61],[24,54],[36,46],[52,40],[34,35],[20,29],[23.8,18]],
      wide: [[51,91],[76,80],[91,68],[74,56],[52,52],[26,58],[10,51],[26,41],[38,30],[28,14.5]] },
    u93sunset: { label: 'sunset lavender farm road: golden switchbacks past the barn to the violet bell', phone: [[46,91],[38,80],[26,70],[24,59],[46,52],[70,46],[86,38],[64,32],[75,24],[77.5,15]],
      wide: [[76,91],[52,79],[24,72],[8,60],[34,53],[68,52],[93,52],[54,35],[85,23],[78.5,9.5]] },
    u94twilight: { label: 'twilight lavender farm road: lantern-lit bends past the glowing barn to the violet bell', phone: [[68,91],[64,81],[60,71],[46,62],[28,55],[50,48],[48,40],[22,35],[42,29],[27,18]],
      wide: [[52,91],[46,78],[70,68],[91,56],[72,43],[46,54],[11,41],[20,31],[33,24],[26,11.5]] },
    u102sunset: { label: 'sunset fairground trail: wide bends past the striped tent and Ferris wheel to the lavender bell', phone: [[24,91],[44,82],[60,73],[74,64],[84,55],[64,48],[62,40],[84,36],[64,30],[79.5,21.5]],
      wide: [[76,91],[46,80],[17,72],[8,63],[34,60],[68,63],[94,54],[56,46],[82,35],[77.5,13.5]] },
    /* Units 11 to 14 later-lesson trails: wide sweeping S-curves along the painted paths to wooden bell hangers. */
    u112afternoon: { label: 'afternoon banyan hill path: stepping stones and sweeping bends past the banyan to the silver bell', phone: [[55,91],[49,78],[37,66],[25,56],[50,47],[75,48],[48,40],[30,36],[40,28],[27,15.5]],
      wide: [[49,93],[33,83],[62,71],[88,66],[55,56],[30,49],[15,48],[40,37],[50,32],[30.5,13.5]] },
    u122twilight: { label: 'twilight lavender lake path: sweeping bends past the lighthouse and banyan to the red bell', phone: [[50,90],[42,73],[25,62],[45,55],[82,55],[72,48],[42,43],[58,37],[70,31],[55,26]],
      wide: [[55,95],[38,80],[20,68],[45,58],[78,58],[60,45],[44,40],[61,33],[56,25],[53,13]] },
    u123night: { label: 'lantern-lit night lake path: glowing bends past the lighthouse and banyan to the red bell', phone: [[50,91],[47,76],[32,62],[55,55],[74,50],[56,44],[38,41],[56,35],[69,30],[53,24]],
      wide: [[51,94],[37,85],[24,77],[46,69],[77,67],[53,58],[45,49],[56,40],[49,37.5],[50,25]] },
    u132moonrise: { label: 'moonrise banyan shore path: moonlit bends past the great banyan to the teal bell', phone: [[53,93],[58,73],[85,64],[60,57],[25,54],[13,50],[42,43],[60,40],[75,37],[62,27]],
      wide: [[52,95],[65,84],[80,80],[45,66],[15,61],[40,56],[82,52],[60,41],[72,33],[69,16]] },
    u133night: { label: 'starry night shore path: firefly-lit bends past the banyan and the boat to the teal bell', phone: [[52,93],[45,75],[20,65],[15,57],[42,52],[50,47],[17,41],[30,35],[43,31],[28,25]],
      wide: [[49,93],[33,82],[17,84],[40,73],[59,71],[28,58],[7,56],[43,46],[14,36],[29.5,16]] },
    u142twilight: { label: 'lantern-lit twilight daisy hill path: sweeping bends past the banyan and lighthouse to the orange bell', phone: [[52,93],[47,80],[30,68],[52,60],[75,55],[50,48],[30,43],[62,37],[46,34],[52,24]],
      wide: [[56,94],[40,82],[24,76],[50,69],[76,68],[45,60],[36,50],[66,45],[55,32],[52,17]] },
    /* Units 15 to 18 later-lesson trails: wide sweeping S-curves along the painted paths to wooden bell hangers. */
    u152afternoon: { label: 'afternoon playground hill path: sweeping bends past the slide hill and pond to the yellow bell', phone: [[56,93],[60.8,84],[57.1,74.9],[49.8,66.5],[42.8,58],[35.2,49.7],[26.5,41.7],[33.9,33.3],[49.9,30.7],[53.5,18.5]],
      wide: [[64,93],[58.7,78.1],[50,69.7],[40.9,62.7],[31.9,55.5],[36,39.6],[45.9,37.6],[55.5,33.5],[63,22],[57.5,14]] },
    u153sunset: { label: 'sunset playground hill path: lantern-lit bends past the slide hill and pond to the yellow bell', phone: [[48,93],[54.7,81],[63.7,69.6],[76,59.1],[71.7,46.8],[50.4,43.1],[29.1,39.4],[50,35.1],[72,33],[63.5,20]],
      wide: [[72,94],[64.3,80.2],[53.4,77.8],[42.9,72.5],[33,64.3],[34.8,45.1],[45.8,45.1],[56.7,44.5],[64,30],[65,16.5]] },
    u162afternoon: { label: 'golden afternoon ridge path: sweeping bends below the zigzag mountain to the green bell', phone: [[62,93],[59.8,84],[56,75.2],[49.8,66.8],[40.8,59.2],[31.8,51.7],[38.1,43.3],[53.7,41],[59.5,32.5],[65,19]],
      wide: [[51,94],[54.6,83.2],[52.2,71.5],[46.2,64.9],[51.3,56.1],[58.2,53.8],[64.9,50],[60.2,40.6],[62.5,28.8],[64,15]] },
    u163dusk: { label: 'starry dusk ridge path: lantern-lit bends below the zigzag mountain to the green bell', phone: [[50,93],[46,82.4],[37.5,72.7],[27.2,63.5],[20.3,53.4],[34.4,46],[53.2,43.7],[48.8,33.2],[31,29],[32,17]],
      wide: [[40,93],[49.9,87.2],[59.8,81.1],[53.7,66],[43.4,63.6],[33,61.9],[25.9,48.2],[31.4,32.5],[41,25],[34.5,13]] },
    u172twilight: { label: 'lantern-lit twilight beach path: sweeping bends past the turquoise wave arch to the light-blue bell', phone: [[55,93],[53.4,82.8],[43.3,74.3],[48,64.4],[63.8,59.2],[74.1,50.8],[56.9,47.3],[48.8,38.1],[67,38],[60,27]],
      wide: [[40,94],[48.1,89],[56.2,84.2],[64.4,80],[62.3,65.2],[54.1,61.1],[60.4,50.9],[63.9,37],[72,32],[63.5,16.5]] },
    u182twilight: { label: 'lantern-lit twilight cove path: sweeping bends past the turquoise wave hook to the dark-blue bell', phone: [[57,93],[52.4,83.2],[42.4,74.9],[40.2,64.9],[55,59.2],[51.3,49.3],[34,46.7],[23,38.7],[39.5,34.8],[35.5,22.5]],
      wide: [[45,94],[37.7,88.8],[40.4,75.6],[48.1,72.8],[47.3,58.9],[39.6,56.1],[38.5,42.2],[45.2,34.7],[38,29],[37,15.5]] },
    /* Units 19 to 22 later-lesson trails: wide sweeping S-curves along the painted paths to wooden bell hangers. */
    u192sunset: { label: 'sunset kite bay path: lantern-lit bends past the cliff stairs and kites to the purple bell', phone: [[58.0,93.0],[50.0,83.5],[53.0,73.2],[68.0,67.0],[66.8,56.6],[52.5,50.0],[62.9,41.4],[78.8,36.1],[63.4,30.2],[68.5,20]],
      wide: [[48.0,93.0],[52.2,78.2],[61.2,72.9],[70.0,67.7],[65.6,53.2],[57.1,46.1],[66.0,40.5],[75.0,36.0],[66.3,29.9],[69,17]] },
    u202afternoon: { label: 'golden afternoon lagoon path: sweeping bends above the stepping stones to the pink bell', phone: [[51.0,93.0],[53.6,84.2],[61.8,76.5],[70.8,69.1],[71.2,60.2],[60.8,53.4],[63.0,44.6],[75.8,39.3],[64.9,32.8],[70.5,17]],
      wide: [[56.0,93.0],[62.5,87.8],[69.0,82.8],[75.6,77.8],[80.8,69.3],[74.7,62.7],[68.0,58.5],[70.8,46.8],[66.9,36.1],[68.5,16]] },
    u203twilight: { label: 'starry twilight lagoon path: lantern-lit bends above the stepping stones to the pink bell', phone: [[55.0,93.0],[46.8,83.8],[54.5,74.5],[69.6,68.6],[80.5,60.5],[66.2,54.1],[65.2,43.9],[80.0,38.0],[63.6,33.6],[70.5,23.5]],
      wide: [[51.0,93.0],[59.5,84.5],[69.0,79.2],[77.7,71.3],[69.7,61.3],[60.4,56.3],[66.8,43.5],[76.0,38.0],[66.8,31.7],[64,16]] },
    u212sunset: { label: 'golden sunset rainbow path: lantern-lit bends over the lagoon to the rainbow bells', phone: [[59.0,93.0],[44.5,86.2],[36.9,76.5],[50.2,69.0],[66.7,63.9],[76.6,54.8],[59.7,49.9],[45.1,43.1],[62.4,38.6],[65.5,22.5]],
      wide: [[42.0,93.0],[50.4,80.6],[61.2,76.7],[72.0,73.7],[82.0,66.0],[71.4,59.8],[60.7,56.7],[68.2,42.3],[59.0,31.9],[64.5,17]] },
    u222afternoon: { label: 'golden afternoon meadow path: sweeping bends past the lily pond and wildflowers to the gold bell', phone: [[53,93],[50.8,82.2],[65.5,75.1],[76.9,66.3],[63.1,58.7],[46.5,53.1],[54.3,43.1],[63.9,33.7],[48,27.5],[50.5,15.5]],
      wide: [[45.0,93.0],[56.9,79.7],[70.6,73.5],[59.0,59.0],[45.1,55.4],[32.0,47.0],[45.9,42.7],[59.9,38.5],[46.8,28.8],[50.5,15.5]] },
    u223sunset: { label: 'starry sunset meadow path: firefly and lantern-lit bends past the lily pond to the gold bell', phone: [[47.0,93.0],[62.2,85.9],[74.3,77.0],[59.6,69.5],[43.1,63.3],[56.9,55.2],[72.0,48.0],[54.0,43.2],[60.9,32.8],[52.5,21.5]],
      wide: [[48.0,93.0],[59.6,84.6],[71.1,76.1],[61.0,63.0],[48.5,58.5],[37.0,50.0],[49.4,45.6],[61.6,40.6],[50.1,31.3],[52,17]] }
  };
  const TRAIL_OF = { 1: 'roots', 2: 'cliff', 3: 'loop', 4: 'wave', 5: 'hill', 6: 'pond', 7: 'esse', 8: 'spiral', 9: 'organic', 10: 'arch', 11: 'meander', 12: 'lake', 13: 'zed', 14: 'saw', 15: 'swoop', 16: 'ridge', 17: 'crescent', 18: 'hook', 19: 'stairs', 20: 'hopstones', 21: 'horseshoe', 22: 'infinity' };
  function trailName(T) {
    if (T && T.trail) return T.trail;
    const k = Object.keys(THEMES).find((u) => THEMES[u] === T);
    return k ? TRAIL_OF[k] : null;
  }
  /* IR-86: which trail layout the map uses (set while the map is drawn). */
  let mapWide = null;
  function trailWide() { return mapWide == null ? wide() : mapWide; }
  function pts(T) {
    const isWide = trailWide();
    const sh = TRAILS[trailName(T)];
    if (sh) return (isWide ? sh.wide : sh.phone).map((p) => ({ x: p[0], y: p[1] }));
    return spread((isWide ? T.wideP : T.phoneP).map((p) => ({ x: p[0], y: p[1] })), T, isWide);
  }
  /* Smooth path through every stop (Catmull-Rom as cubic Bezier). */
  function segs(list) {
    const out = [];
    for (let i = 0; i < list.length - 1; i++) {
      const p0 = list[i - 1] || list[i], p1 = list[i], p2 = list[i + 1], p3 = list[i + 2] || p2;
      out.push({ a: p1, c1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }, c2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }, b: p2 });
    }
    return out;
  }
  function pathD(list) {
    let d = 'M ' + list[0].x + ' ' + list[0].y;
    segs(list).forEach((s) => { d += ' C ' + s.c1.x + ' ' + s.c1.y + ' ' + s.c2.x + ' ' + s.c2.y + ' ' + s.b.x + ' ' + s.b.y; });
    return d;
  }
  /* De Casteljau prefix of cubic Bezier segment s on [0, t]. */
  function subBez(s, t) {
    const lx = (a, b) => a + (b - a) * t;
    const m0 = { x: lx(s.a.x, s.c1.x), y: lx(s.a.y, s.c1.y) };
    const m1 = { x: lx(s.c1.x, s.c2.x), y: lx(s.c1.y, s.c2.y) };
    const m2 = { x: lx(s.c2.x, s.b.x), y: lx(s.c2.y, s.b.y) };
    const n0 = { x: lx(m0.x, m1.x), y: lx(m0.y, m1.y) };
    const n1 = { x: lx(m1.x, m2.x), y: lx(m1.y, m2.y) };
    return { a: s.a, c1: m0, c2: n0, b: { x: lx(n0.x, n1.x), y: lx(n0.y, n1.y) } };
  }
  /* Painted-bell trails (Units 1-18): extend the dotted cream trail smoothly from Stop 9 toward the
     finish bell (so kids clearly see the bell is Stop 10), stopping cleanly outside an elliptical
     keep-out around the painted bell, clapper, and wooden frame (accounting for the ribbon's round cap). */
  function paintedBellPathD(list, isWide) {
    if (list.length <= STOPS.length) return pathD(list);
    const allSegs = segs(list);
    const baseSegs = allSegs.slice(0, STOPS.length - 1);
    const tailSeg = allSegs[STOPS.length - 1];
    const bell = list[STOPS.length];
    /* Elliptical keep-out radii in % of board (accounts for painted bell/gong + frame/clapper + 1.45rem round cap). */
    const rx = isWide ? 8.2 : 14.8;
    const ry = isWide ? 12.0 : 10.8;
    const outside = (p) => {
      const dx = (p.x - bell.x) / rx, dy = (p.y - bell.y) / ry;
      return dx * dx + dy * dy > 1;
    };
    let tStop = 0;
    if (outside(tailSeg.a)) {
      const STEPS = 120;
      let lo = 0, hi = 1;
      for (let k = 1; k <= STEPS; k++) {
        const tk = k / STEPS;
        if (!outside(bez(tailSeg, tk))) { hi = tk; lo = (k - 1) / STEPS; break; }
        lo = tk;
      }
      for (let it = 0; it < 12; it++) {
        const mid = (lo + hi) / 2;
        if (outside(bez(tailSeg, mid))) lo = mid; else hi = mid;
      }
      tStop = lo;
    }
    let d = 'M ' + list[0].x + ' ' + list[0].y;
    baseSegs.forEach((s) => { d += ' C ' + s.c1.x + ' ' + s.c1.y + ' ' + s.c2.x + ' ' + s.c2.y + ' ' + s.b.x + ' ' + s.b.y; });
    if (tStop >= 0.06) {
      const ts = subBez(tailSeg, tStop);
      const r = (v) => Math.round(v * 100) / 100;
      d += ' C ' + r(ts.c1.x) + ' ' + r(ts.c1.y) + ' ' + r(ts.c2.x) + ' ' + r(ts.c2.y) + ' ' + r(ts.b.x) + ' ' + r(ts.b.y);
    }
    return d;
  }
  function bez(s, t) {
    const u = 1 - t;
    return { x: u * u * u * s.a.x + 3 * u * u * t * s.c1.x + 3 * u * t * t * s.c2.x + t * t * t * s.b.x, y: u * u * u * s.a.y + 3 * u * u * t * s.c1.y + 3 * u * t * t * s.c2.y + t * t * t * s.b.y };
  }
  /* Zip's feet go at this point; his body stands up from it (CSS translate -50%, -100%). */
  function zipBox(feet, isWide) {
    const w = isWide ? 5.2 : 11;
    const h = isWide ? 8.6 : 10.5;
    return { x0: feet.x - w / 2, y0: feet.y - h, x1: feet.x + w / 2, y1: feet.y };
  }
  function boxHit(a, b, pad) {
    const p = pad || 0;
    return a.x0 < b.x1 + p && a.x1 > b.x0 - p && a.y0 < b.y1 + p && a.y1 > b.y0 - p;
  }
  function standBeside(list, i, T, isWide) {
    if (isWide == null) isWide = wide();
    const p = list[i];
    const r = isWide ? 3.4 : 4.6;
    const pathR = isWide ? 4 : 5;
    const zipH = isWide ? 8.6 : 10.5;
    const gap = isWide ? 1.2 : 1.6;
    const stones = list.map((s) => ({ x0: s.x - r, y0: s.y - r, x1: s.x + r, y1: s.y + r }));
    const fr = isWide ? T.frillWide : T.frillPhone;
    const frill = fr && fr.length === 4 ? { x0: fr[0], y0: fr[1], x1: fr[2], y1: fr[3] } : null;
    const samples = [];
    segs(list).forEach((s) => { for (let t = 0; t <= 20; t++) samples.push(bez(s, t / 20)); });
    function onBoard(b) { return b.x0 >= 1 && b.x1 <= 99 && b.y0 >= 1 && b.y1 <= 99; }
    function hitsStone(b) { return stones.some((s) => boxHit(b, s, 0.2)); }
    /* A painted Zip on the trail art (zipPhone / zipWide) counts like Frill: the mini walker never
       stands on him, and hides at a stop that sits beside him (Unit 18 phone stop 1). */
    const zb = isWide ? T.zipWide : T.zipPhone;
    const zipArt = zb && zb.length === 4 ? { x0: zb[0], y0: zb[1], x1: zb[2], y1: zb[3] } : null;
    function hitsFrill(b) { return (frill ? boxHit(b, frill, 0.6) : false) || (zipArt ? boxHit(b, zipArt, 0.6) : false); }
    /* If this stone sits at Frill's feet, hide the walker rather than drawing a mini Zip on her. */
    if (frill && boxHit(stones[i], frill, 8)) return null;
    if (zipArt && boxHit(stones[i], zipArt, 8)) return null;
    function hitsPath(b) {
      for (let k = 0; k < samples.length; k++) {
        const s = samples[k];
        const cx = Math.max(b.x0, Math.min(s.x, b.x1));
        const cy = Math.max(b.y0, Math.min(s.y, b.y1));
        if ((cx - s.x) * (cx - s.x) + (cy - s.y) * (cy - s.y) < pathR * pathR) return true;
      }
      return false;
    }
    function tryFeet(feet, allowPath) {
      const b = zipBox(feet, isWide);
      if (!onBoard(b) || hitsStone(b) || hitsFrill(b)) return false;
      if (!allowPath && hitsPath(b)) return false;
      return true;
    }
    /* Land directly above the current stone (same x, feet just above the stone). */
    const above = { x: p.x, y: p.y - r - gap };
    const below = { x: p.x, y: p.y + r + zipH + gap };
    if (tryFeet(above, false)) return above;
    if (tryFeet(below, false)) return below;
    const nudges = isWide ? [1.2, 2.2, 3.2, -1.2, -2.2, -3.2] : [1.6, 2.8, 4, -1.6, -2.8, -4];
    for (let k = 0; k < nudges.length; k++) {
      const f = { x: p.x + nudges[k], y: above.y };
      if (tryFeet(f, false)) return f;
    }
    for (let k = 0; k < nudges.length; k++) {
      const f = { x: p.x + nudges[k], y: below.y };
      if (tryFeet(f, false)) return f;
    }
    const extras = [1, 2, 3.5, 5];
    for (let k = 0; k < extras.length; k++) {
      const up = { x: p.x, y: p.y - r - gap - extras[k] };
      if (tryFeet(up, false)) return up;
      const dn = { x: p.x, y: p.y + r + zipH + gap + extras[k] };
      if (tryFeet(dn, false)) return dn;
    }
    /* Last resort: allow a slight graze of the path, never a stone or Frill.
       Walk farther along x so Zip is not left standing on Frill when the
       stone sits at her feet (Unit 17 crescent stop 1). */
    if (tryFeet(above, true)) return above;
    if (tryFeet(below, true)) return below;
    for (let k = 0; k < nudges.length; k++) {
      const up = { x: p.x + nudges[k], y: above.y };
      if (tryFeet(up, true)) return up;
      const dn = { x: p.x + nudges[k], y: below.y };
      if (tryFeet(dn, true)) return dn;
    }
    const sweep = [];
    for (let x = p.x; x >= 6; x -= 1.2) sweep.push(x);
    for (let x = p.x + 1.2; x <= 94; x += 1.2) sweep.push(x);
    const ys = [above.y, below.y, p.y - r - gap - 2, p.y, Math.min(97, p.y + 2)];
    for (let a = 0; a < 2; a++) {
      for (let yi = 0; yi < ys.length; yi++) {
        for (let xi = 0; xi < sweep.length; xi++) {
          const f = { x: sweep[xi], y: ys[yi] };
          if (tryFeet(f, a === 1)) return f;
        }
      }
    }
    /* Prefer any on-board spot that misses Frill over standing on her dress. */
    for (let yi = 0; yi < ys.length; yi++) {
      for (let xi = 0; xi < sweep.length; xi++) {
        const f = { x: sweep[xi], y: ys[yi] };
        const b = zipBox(f, isWide);
        if (onBoard(b) && !hitsFrill(b)) return f;
      }
    }
    /* No safe place: hide the walker. Never fall back onto Frill. */
    return null;
  }
  function walk(marker, list, fromI, toI, scr, done, T) {
    const put = (p) => {
      if (!p) { marker.style.visibility = 'hidden'; return; }
      marker.style.visibility = 'visible';
      marker.style.left = p.x + '%';
      marker.style.top = p.y + '%';
    };
    const place = (idx) => put(standBeside(list, idx, T, trailWide()));
    if (reduced() || fromI == null || fromI === toI || fromI < 0 || toI == null || toI < 0) { place(toI); marker.classList.add('is-idle'); if (done) done(); return; }
    const spots = list.map((_, i) => standBeside(list, i, T, trailWide()));
    if (!spots[fromI] || !spots[toI]) { place(toI); marker.classList.add('is-idle'); if (done) done(); return; }
    const a = Math.min(fromI, toI), b = Math.max(fromI, toI);
    const sg = segs(spots);
    const samples = [];
    for (let i = a; i < b; i++) for (let s = 0; s <= 24; s++) samples.push(bez(sg[i], s / 24));
    if (fromI > toI) samples.reverse();
    marker.classList.add('is-walk');
    const ms = 1500 * Math.max(1, Math.abs(toI - fromI)) ** 0.5;
    const t0 = performance.now();
    function frame(now) {
      if (!scr.ok()) return;
      const u = Math.min(1, (now - t0) / ms);
      const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      put(samples[Math.min(samples.length - 1, Math.round(e * (samples.length - 1)))]);
      if (u < 1) requestAnimationFrame(frame);
      else { marker.classList.remove('is-walk'); marker.classList.add('is-idle'); if (done) done(); }
    }
    put(samples[0]);
    requestAnimationFrame(frame);
  }
  /* IR-113: Kokoro voice clips for the trail map prompts, and the bell-chime celebrations. */
  const FIRST_STOP_CLIP = 'audio/gt_tap_the_first_stop_on_the_trail.mp3';
  const RING_BELL_CLIP = 'audio/gt_ring_the_bell_kokoro.mp3';
  const RING_GONG_CLIP = 'audio/gt_ring_the_gong_kokoro.mp3';
  const LESSON_FANFARE = 'audio/sfx_lesson_fanfare.mp3';
  const UNIT_FLOURISH = 'audio/sfx_unit_flourish.mp3';
  function mapSaidThisVisit(L, tag) { try { return sessionStorage.getItem('ir_gt_' + L.key + '_mapsaid') === tag; } catch (e) { return false; } }
  function markMapSaid(L, tag) { try { sessionStorage.setItem('ir_gt_' + L.key + '_mapsaid', tag); } catch (e) { /* ignore */ } }
  /* A unit is complete when every lesson trail in it has its finish bell gold gem. */
  function unitAllRung(L) {
    const ls = lessonsIn(L.unit);
    return ls.length > 0 && ls.every((x) => hasStop(x, gemsOf(x), BELL_GEM));
  }

  /* Trail map header: "Lesson 1 · oi, oy". kidLesson turns 15.1 into 1.
     The map already shows the unit on Back to Unit, so the title does not repeat it.
     Pass unitShown false only on a screen that shows the unit nowhere else. */
  function mapTitleFor(L, unitShown) {
    if (!L) return '';
    if (L.unit === 0) return L.mapTitle || L.name || '';
    const lesson = IR.kidLesson ? IR.kidLesson(L.n) : String(L.n || '');
    const name = L.name || '';
    const core = 'Lesson ' + lesson + (name ? ' \u00b7 ' + name : '');
    if (unitShown !== false) return core;
    return 'Unit ' + L.unit + ' \u00b7 ' + core;
  }
  function map(app, L) {
    if (IR.setHubOrigin) IR.setHubOrigin('');
    resetWordPlan(L);
    let T = themeOf(L);
    const gems = gemsOf(L);
    const here = hereOf(L);
    const art = lessonTrailArt(L);
    /* No Frill or Zip is painted into the lesson art scenes, so their keep-out boxes do not apply. */
    if (art) T = Object.assign({}, T, { trail: art.trail, frillWide: null, frillPhone: null, zipWide: null, zipPhone: null });
    const sceneBg = art ? '' : lessonSceneBg(L);
    /* On a phone the lesson art board is tall, like the Lesson X.1 phone trail, and uses the phone shape. */
    mapWide = wide();
    const list = pts(T);
    const view = shell(app, L, {
      title: mapTitleFor(L, true),
      view: 'map', preview: false, confirm: false, teach: true,
      count: gemLabel(gems),
      onNext() { location.hash = base(L) + '/trail/' + (allGemsIn(L) ? 'end' : here); },
      onBack() { location.hash = '#/home'; }
    });
    const pouch = h('div', { class: 'u11t-gembar gt-pouch', 'aria-label': gems.length + ' gems collected' });
    GEMS.forEach((g, i) => {
      const got = hasStop(L, gems, i);
      pouch.append(h('span', { class: 'u11t-gemslot' + (got ? ' got' : '') }, got ? h('img', { src: g[1], alt: '' }) : null));
    });
    const paintedBell = L.unit >= 1 && L.unit <= 18;
    /* Painted-bell trails extend a clean dotted cream tail from Stop 9 toward the finish bell, stopping outside the bell/frame. */
    const d = paintedBell ? paintedBellPathD(list, trailWide()) : pathD(list);
    const mapSrc = art ? (wide() ? art.src : (art.phone || art.src)) : sceneBg ? (sceneBg.match(/url\("([^"]+)"\)/) || [])[1] : (wide() ? T.wide : T.phone);
    const board = h('div', { class: 'u11t-map gt-map' + (sceneBg ? ' gt-scenebg' : '') + (art ? ' gt-lessonart gt-art-' + L.key : ''), style: sceneBg || art ? '--gtScene:url("' + mapSrc + '")' : null },
      h('img', { class: 'gt-mapbg', src: mapSrc, alt: '', 'aria-hidden': 'true', draggable: 'false' }),
      h('div', { class: 'u11t-path', html: '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="' + d + '" fill="none" stroke="' + T.path.edge + '" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="stroke-width:2.9rem"/>' +
        '<path d="' + d + '" fill="none" stroke="' + T.path.fill + '" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="stroke-width:2.2rem"/>' +
        '<path d="' + d + '" fill="none" stroke="' + T.path.dash + '" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="1 14" vector-effect="non-scaling-stroke" style="stroke-width:.42rem"/>' +
        '</svg>' }));
    (T.scenery || []).forEach((sc) => {
      const at = trailWide() ? sc.wide : sc.phone;
      board.append(h('img', { class: 'gt-scenery' + (sc.sway ? ' gt-sway' : '') + (sc.idle ? ' gt-idle' : ''), src: sc.src, alt: sc.alt || '', style: 'left:' + at[0] + '%;top:' + at[1] + '%;width:' + at[2] + '%' }));
    });
    list.forEach((p, i) => {
      if (i >= STOPS.length) return;
      const done = hasStop(L, gems, i);
      const locked = !OPEN_ALL && IR.studentLocks() && !done && i > here;
      const face = h('span', { class: 'u11t-stop-face' });
      if (done) face.append(h('img', { src: GEMS[i][1], alt: '' }));
      else if (locked) face.append(h('span', { class: 'u11t-lock', html: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>' }));
      else face.append(h('span', null, String(i + 1)));
      const btn = h('button', {
        class: 'u11t-stop gt-stop' + (done ? ' is-done' : '') + (locked ? ' is-locked' : '') + (!done && i === here ? ' is-now' : ''),
        type: 'button', style: 'left:' + p.x + '%;top:' + p.y + '%;--i:' + i,
        'aria-label': (locked ? 'Locked. ' : '') + (i + 1) + '. ' + stopName(L, i) + (done ? '. Gem in the pouch.' : '')
      }, face);
      if (!locked) btn.addEventListener('click', () => { Snd.stop(); location.hash = base(L) + '/trail/' + i; });
      else btn.addEventListener('click', () => IR.stillLocked(btn));
      board.append(btn);
    });
    /* Lessons 19.2, 20.2, 20.3, 21.2, 22.2 and 22.3: the finish bell is painted into the trail scene,
       so the end button is only a transparent hit target over it (no separate bell sticker image). */
    const PAINTED_BELL = { u192: 1, u202: 1, u203: 1, u212: 1, u222: 1, u223: 1 };
    const endP = list[STOPS.length];
    const endWon = hasStop(L, gems, BELL_GEM);
    const endLocked = !OPEN_ALL && IR.studentLocks() && !allGemsIn(L) && !endWon;
    /* The gold gem badge by the bell only appears once the bell is won. Before that the bell itself is the button
       (soft glow and gentle sway), with no empty white gem-slot circle beside it. */
    const endGem = endWon ? h('span', { class: 'u11t-gemslot gt-endgem got', 'aria-hidden': 'true' },
      h('img', { src: GEMS[BELL_GEM][1], alt: '' })) : null;
    /* Units 1-18 paint the finish bell/gong directly into the trail background scene (natural rope & metal clapper);
       use a transparent clickable hit target right over the painted bell with a soft warm glow when ready to ring. */
    const endFace = h('span', { class: 'u11t-stop-face' });
    if (endWon) endFace.append(h('img', { src: GEMS[BELL_GEM][1], alt: '' }));
    else if (endLocked) endFace.append(h('span', { class: 'u11t-lock', html: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>' }));
    else endFace.append(h('span', null, '10'));
    const end = h('button', {
      class: 'u11t-stop gt-stop u11t-end gt-end' + (paintedBell ? ' is-painted' : '') + (endLocked ? ' is-locked' : ' is-open') + (endWon ? ' is-won is-done' : '') + (!endWon && !endLocked && here >= STOPS.length ? ' is-now' : ''), type: 'button',
      style: 'left:' + endP.x + '%;top:' + endP.y + '%',
      'aria-label': endLocked
        ? 'Locked. 10. Ring the ' + bellOne(T) + '.'
        : ('10. Ring the ' + bellOne(T) + (endWon ? '. Gem in the pouch.' : ''))
    }, endFace, (paintedBell || PAINTED_BELL[L.key]) ? null : h('img', { src: T.bellImg, alt: '' }), endGem);
    if (!endLocked) end.addEventListener('click', () => { Snd.stop(); location.hash = base(L) + '/trail/end'; });
    else end.addEventListener('click', () => IR.stillLocked(end));
    board.append(end);
    const marker = h('div', { class: 'u11t-marker gt-marker', 'aria-hidden': 'true' }, h('span', { class: 'u11t-ground' }), h('img', { src: 'img/zipA.webp', alt: '' }), h('span', { class: 'gt-light' }));
    board.append(marker);
    const nowText = here >= STOPS.length ? 'Ring the ' + bellOne(T) + '.' : (here + 1) + '. ' + stopName(L, here);
    const title = view.screen.querySelector('.acttitle');
    const cluster = h('div', { class: 'gt-maptitle' });
    if (title) { title.replaceWith(cluster); cluster.append(title, pouch); }
    view.stage.append(h('div', { class: 'u11t-mapwrap' }, board, h('p', { class: 'gt-nowline' }, nowText)));
    const from = walkFrom(L);
    walk(marker, list, from, Math.min(here, STOPS.length), view.scr, null, T);
    /* IR-113 trail voice: a fresh trail (no stops done yet) says "Tap the first stop on the trail." once per visit.
       While stops are in progress (1 to 8 gems) the map stays quiet, so the glowing next stop guides the child.
       When all 9 stops are done and the finish bell is not rung yet, it says "Ring the bell!" once per visit.
       After the bell is won the map is quiet. */
    const stopsDone = (() => { let n = 0; for (let i = 0; i < stopCount(L); i++) if (hasStop(L, gems, i)) n++; return n; })();
    const bellWon = hasStop(L, gems, BELL_GEM);
    let mapLine = null;
    if (stopsDone === 0 && here < STOPS.length) mapLine = 'first';
    else if (here >= STOPS.length && !bellWon) mapLine = 'ring';
    const say = () => {
      if (mapLine === 'first') return Snd.play(FIRST_STOP_CLIP);
      if (mapLine === 'ring') return Snd.play(bellOne(T) === 'gong' ? RING_GONG_CLIP : RING_BELL_CLIP);
      return Promise.resolve(false);
    };
    view.setReplay(say);
    if (mapLine && !mapSaidThisVisit(L, mapLine)) {
      markMapSaid(L, mapLine);
      setTimeout(() => { if (view.scr.ok()) say(); }, from != null ? 1500 : 300);
    }
  }

  /* ---------- rounds: one tap per item, missed items come back ---------- */
  function choiceRow(L, words, onPick, withPics) {
    const row = h('div', { class: 'u11t-choices ir-wordrow' + (withPics ? ' u11t-sort u11t-askrow' : '') });
    words.forEach((w, n) => {
      const b = h('button', { class: 'u11t-choice ir-wordbox' + (withPics ? ' u11t-sortbtn' : ''), type: 'button', 'data-n': String(n + 1), 'data-w': w, 'aria-label': (n + 1) + '. ' + w },
        badge(n + 1), withPics ? pic(w) : null, wordNode(w, L));
      b.addEventListener('click', () => onPick(w, b));
      row.append(b);
    });
    return row;
  }

  /* After a correct answer: the box is already lit and a short cheer is playing.
     The next slide comes in about 0.75s in both student and teacher (smart board) mode.
     Next can skip at once (teacher skip-ahead). */
  const AFTER_RIGHT = 750;
  /* Wait for the spoken answer, then a short pause. A hung, muted, or stopped clip still advances. */
  const AFTER_SAID = 250;
  const SAID_CAP = 8000;
  function goAfterRight(view, fn, said) {
    let moved = false;
    const go = () => { if (moved || !view.scr.ok()) return; moved = true; fn(); };
    view.setNext(go);
    if (!said) { view.auto(AFTER_RIGHT, go); return go; }
    const t0 = Date.now();
    const gen = Snd.cancelGen || 0;
    whenDone(said, SAID_CAP).then(() => {
      if (moved || !view.scr.ok()) return;
      /* Back or Repeat cancels the clip. A sentence that plays several clips must still advance. */
      if ((Snd.cancelGen || 0) !== gen) return;
      view.auto(Math.max(AFTER_SAID, AFTER_RIGHT - (Date.now() - t0)), go);
    });
    return go;
  }
  function playRounds(ctx, o) {
    const L = ctx.L;
    const view = shell(ctx.app, L, { title: o.title, view: o.view, count: '', onNext() { ctx.next(); }, onBack() { ctx.prev(); } });
    const queue = o.items.map((it) => Object.assign({ again: 0 }, it));
    let i = 0;
    let locked = false;
    function round() {
      if (!view.scr.ok()) return;
      if (i >= queue.length) { ctx.next(); return; }
      locked = false;
      const item = queue[i];
      const first = (i === 0 && !item.again);
      view.setCount((i + 1) + ' of ' + queue.length);
      view.stage.innerHTML = '';
      const goOn = () => { if (!view.scr.ok()) return; i++; round(); };
      view.setNext(goOn);
      view.setBack(() => { if (i > 0) { i--; round(); } else ctx.prev(); });
      const status = h('p', { class: 'u11t-status' }, '\u00a0');
      const body = o.render(item, status, function hit(ok, btn) {
        if (locked) return;
        const ans = item.answer;
        if (!ok) {
          locked = true;
          if (btn) { btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge'); }
          if (!item.missed && !item.again) {
            item.missed = true;
            queue.splice(Math.min(queue.length, i + 3), 0, Object.assign({}, item, { again: 1, missed: false }));
          }
          const right = view.stage.querySelector('[data-w="' + ans + '"]');
          if (right) right.classList.add('u11t-hint');
          status.textContent = o.hintText ? o.hintText(item) : ans;
          const say = o.hint ? o.hint(item) : cueWord(ans);
          view.setReplay(() => (o.hint ? o.hint(item) : cueWord(ans)));
          whenDone(say, 1600).then(() => { if (view.scr.ok()) { locked = false; } });
          return;
        }
        locked = true;
        if (btn) { btn.classList.add('right'); if (!reduced()) { btn.classList.add('gt-pop'); sparkle(btn, 6); } }
        status.textContent = o.yesText ? o.yesText(item) : 'Yes. ' + ans;
        Snd.play(SFX.ding);
        if (o.cheer === 'small') smallCheer(view.screen, i); else cheerBuddy(view.screen);
        const said = o.after ? o.after(item) : sayText(ans);
        goAfterRight(view, goOn, said);
      }, first);
      /* Status has its own strip under the card, so 'Yes. flag' is never hidden by the '1 of 6' counter. */
      view.stage.append(body, status);
      const itemClip = () => (o.itemSay ? o.itemSay(item) : (o.speak && !o.instr ? o.speak(item, false) : sayText(item.answer)));
      const instrLine = () => (typeof o.instr === 'function' ? o.instr(item) : o.instr);
      const speak = () => {
        if (o.speak && !o.instr) return o.speak(item, first);
        if (first && o.instr) return sayText(instrLine()).then(() => (view.scr.ok() ? itemClip() : null));
        return itemClip();
      };
      const replay = () => {
        if (o.instr) return sayText(instrLine()).then(() => (view.scr.ok() ? itemClip() : null));
        return o.speak ? o.speak(item, true) : sayText(item.answer);
      };
      view.setReplay(replay);
      /* One play. startPageAudio waits out the opening tap so Repeat cannot start a second copy. */
      const begin = () => { if (!view.scr.ok()) return false; return speak(); };
      waitAfterSong(() => {
        if (!view.scr.ok()) return;
        if (IR.startPageAudio) IR.startPageAudio(begin);
        else begin();
      });
    }
    round();
  }
  function speakerBtn(fn, label) {
    const b = h('button', { class: 'u11t-spk', type: 'button', 'aria-label': label || 'Hear it again' }, icon('speaker'));
    b.addEventListener('click', () => { Snd.stop(); Promise.resolve(fn()); });
    return b;
  }

  /* ---------- the nine stops ---------- */
  function realWords(L) { return L.bellWords.filter((w) => focusSpan(w, L)); }
  /* Lesson word bank: every real word already in this lesson's data. No new curriculum words. */
  function lessonWordBank(L) {
    const seen = {};
    const out = [];
    const add = (w) => {
      const k = String(w || '').toLowerCase().replace(/[^a-z]/g, '');
      if (!k || seen[k]) return;
      seen[k] = 1;
      out.push(k);
    };
    if (!L) return out;
    (L.bellWords || []).forEach(add);
    (L.focusWords || []).forEach(add);
    (L.choiceWords || []).forEach(add);
    (L.picsList || Object.keys(L.pics || {})).forEach(add);
    (L.sort || []).forEach((x) => add(x && x.word));
    (L.build || []).forEach((x) => add(x && x.word));
    (L.hear || []).forEach((x) => add(x && x.word));
    (L.chains || []).forEach((c) => (c || []).forEach(add));
    (L.fishYes || []).forEach(add);
    (L.fishNo || []).forEach(add);
    return out;
  }
  function wordPlanKey(L) { return 'ir_words_' + (L && L.key ? L.key : ''); }
  function readWordPlan(L) {
    try { return JSON.parse(sessionStorage.getItem(wordPlanKey(L)) || 'null') || { used: {} }; } catch (e) { return { used: {} }; }
  }
  function writeWordPlan(L, st) {
    try { sessionStorage.setItem(wordPlanKey(L), JSON.stringify(st)); } catch (e) { /* private mode */ }
  }
  function resetWordPlan(L) {
    try { sessionStorage.removeItem(wordPlanKey(L)); } catch (e) { /* */ }
  }
  /* Deal unique words for one round. Unused lesson words come first. Repeats only after every candidate has been shown, or on a review stop. */
  function dealFrom(L, words, n, review) {
    const uniq = [];
    const seen = {};
    (words || []).forEach((w) => {
      const k = String(w || '').toLowerCase();
      if (!k || seen[k]) return;
      seen[k] = 1;
      uniq.push(String(w));
    });
    const st = readWordPlan(L);
    const unused = uniq.filter((w) => !st.used[w.toLowerCase()]);
    const used = uniq.filter((w) => st.used[w.toLowerCase()]);
    const pool = unused.concat(used);
    const pick = pool.slice(0, Math.min(n || pool.length, pool.length));
    pick.forEach((w) => { const k = w.toLowerCase(); st.used[k] = (st.used[k] || 0) + 1; });
    writeWordPlan(L, st);
    return pick;
  }
  function others(L, w, n, pool) {
    const p = (pool || realWords(L)).filter((x) => x !== w);
    return shuffle(p).slice(0, n);
  }
  /* Names a Read and choose blank must never offer as a wrong answer: a name is not a word that could fit "Pam is in a ___." */
  const BASE_NAMES = ['zip', 'frill', 'fran', 'sam', 'pam', 'tim', 'tam', 'nan', 'ben', 'viv', 'max', 'pip', 'dot', 'dad', 'mom', 'mum', 'nat', 'kim', 'jen', 'jim'];
  function nameSet(L) {
    if (L._names) return L._names;
    const set = {};
    BASE_NAMES.forEach((n) => { set[n] = 1; });
    /* A word in the lesson's word list that starts with a capital letter is a character name. */
    (L.bellWords || []).forEach((w) => { if (/^[A-Z]/.test(w)) set[w.toLowerCase()] = 1; });
    /* So is a capitalized word in the middle of a sentence or story line. */
    const lines = [].concat((L.sentences || []).map((x) => (typeof x === 'string' ? x : x && x.text ? x.text : x && x[0] ? x[0] : '')), (L.story || []).map((x) => (typeof x === 'string' ? x : x && x.text ? x.text : '')));
    lines.forEach((t) => String(t).split(/(?<=[.!?])\s+/).forEach((sen) => sen.split(/\s+/).slice(1).forEach((tok) => { const m = /^[A-Z][a-z]+/.exec(tok); if (m) set[m[0].toLowerCase()] = 1; })));
    L._names = set;
    return set;
  }
  function isNameWord(L, w) { return !!nameSet(L)[String(w).toLowerCase()]; }
  /* Function words are never fill distractors. */
  const FILL_SKIP = ['the','a','an','and','or','to','of','is','was','are','am','i','me','my','we','he','she','it','in','on','at','for','with','from','into','that','this','then','them','they','you','your','but','not','as','if','so','do','did','does','be','been','have','has','had','will','can','could','would','should','up','out','off','all','just','how','who','what','when','where','why','yes','no','ok'];
  const FILL_VERBS = { tap:1, taps:1, tapped:1, tapping:1, sit:1, sits:1, sat:1, sitting:1, pat:1, pats:1, mop:1, mops:1, hug:1, hugs:1, fan:1, fans:1, sip:1, sips:1, run:1, runs:1, ran:1, hop:1, hops:1, jump:1, jumps:1, swim:1, swims:1, swam:1, nap:1, naps:1, napping:1, get:1, gets:1, got:1, put:1, puts:1, set:1, sets:1, let:1, mix:1, mixes:1, jog:1, jogs:1, zip:1, zips:1, zap:1, zigzag:1, zigzags:1, lift:1, lifts:1, land:1, lands:1, hug:1, rub:1, rubs:1, tug:1, tugs:1, dig:1, digs:1, digging:1, clap:1, claps:1, clapping:1, slip:1, slips:1, flip:1, grip:1, grab:1, drip:1, drop:1, drops:1, stop:1, spin:1, snap:1, snip:1, skip:1, sniff:1, plug:1, swim:1, wish:1, chop:1, chat:1, shut:1, pick:1, kick:1, pack:1, went:1, camp:1, jump:1, melt:1, felt:1, shop:1, mash:1, chip:1, whip:1, grab:1, grin:1, trim:1, trip:1, crop:1, prop:1, weigh:1, neigh:1, blew:1, drew:1, flew:1, chew:1, threw:1, thought:1, bought:1, cough:1, wrap:1, write:1, knock:1, know:1, knew:1, climb:1, gnaw:1, built:1, hop:1, hopping:1, running:1, clapped:1, stopped:1, bake:1, baking:1, smile:1, smiling:1, ride:1, riding:1, wave:1, waving:1, skate:1, skating:1, dive:1, diving:1, slide:1, sliding:1, hike:1, hiking:1, hope:1, hoping:1, cried:1, carried:1, unzip:1, unzipped:1, unlock:1, unwrap:1, unwrapped:1, disappear:1, disappeared:1, rebuild:1, refill:1, refilled:1, repaint:1, repainted:1, rewrite:1, retie:1, reheat:1, preheat:1, preview:1, found:1, hung:1, came:1, gave:1, kept:1, held:1, left:1, saw:1, tied:1, wrecked:1, hid:1, hid:1, spun:1, danced:1, dance:1, point:1, shout:1, howl:1, join:1, spoil:1, boil:1 };
  const FILL_INTRANS = { sit:1, sits:1, sat:1, nap:1, naps:1, run:1, runs:1, ran:1, hop:1, hops:1, jump:1, jumps:1, swim:1, swims:1, swam:1, jog:1, jogs:1, grin:1, smiled:1, smiling:1, smile:1, wave:1, waving:1, flew:1, fly:1, came:1, went:1, sitting:1, hopping:1, running:1, napping:1, sliding:1, skating:1, hiking:1, diving:1, riding:1 };
  const FILL_NOUNS = { mat:1, mats:1, mast:1, masts:1, map:1, man:1, pan:1, fan:1, nap:1, pin:1, pit:1, tin:1, fin:1, pot:1, mop:1, cat:1, cap:1, cup:1, sun:1, mud:1, cot:1, pup:1, top:1, bed:1, bag:1, bug:1, pig:1, dog:1, pen:1, bat:1, mug:1, egg:1, hat:1, hen:1, rat:1, rug:1, log:1, leg:1, lid:1, web:1, hut:1, wig:1, wind:1, jam:1, jams:1, jet:1, jug:1, yam:1, yak:1, fox:1, ox:1, box:1, quilt:1, van:1, vet:1, vest:1, hill:1, sip:1, sap:1, pat:1, tan:1, cop:1, tip:1, sit:1, bus:1, gum:1, bud:1, tub:1, pet:1, men:1, net:1, nut:1, bell:1, doll:1, mill:1, moss:1, pill:1, flag:1, clip:1, plug:1, slug:1, plum:1, sled:1, lamp:1, plan:1, lap:1, lip:1, lot:1, lug:1, crab:1, drum:1, frog:1, dress:1, brim:1, crib:1, cab:1, rib:1, rim:1, step:1, stem:1, skin:1, scab:1, tent:1, pond:1, camp:1, nest:1, mask:1, desk:1, belt:1, gift:1, raft:1, bun:1, ship:1, shop:1, shed:1, fish:1, dish:1, cash:1, chip:1, chips:1, chin:1, moth:1, path:1, bath:1, math:1, shell:1, duck:1, sock:1, rock:1, neck:1, sack:1, pack:1, deck:1, tick:1, clock:1, kit:1, hip:1, den:1, lamp:1, sand:1, hand:1, land:1, band:1, coin:1, soil:1, boy:1, toy:1, oil:1, boat:1, cloud:1, house:1, mouse:1, mouth:1, couch:1, pot:1, cow:1, owl:1, clown:1, crown:1, flower:1, gown:1, town:1, oak:1, street:1, sleigh:1, freight:1, vein:1, veil:1, crate:1, stew:1, dew:1, plants:1, bird:1, dough:1, cough:1, bough:1, path:1, ice:1, face:1, place:1, mice:1, prince:1, rice:1, gem:1, cage:1, page:1, stage:1, giant:1, knot:1, knee:1, knife:1, wrist:1, wren:1, wrap:1, lamb:1, comb:1, thumb:1, sign:1, gnat:1, gnome:1, ghost:1, crumb:1, limb:1, gate:1, tower:1, crab:1, laugh:1, gull:1, dock:1, hat:1, cake:1, stone:1, flags:1, buckets:1, satchel:1, snack:1, lock:1, box:1, potion:1, station:1, lotion:1, fraction:1, vacation:1, direction:1, collection:1, invention:1, reflection:1, construction:1, action:1, motion:1, picture:1, creature:1, capture:1, mixture:1, vulture:1, furniture:1, sculpture:1, pasture:1, puncture:1, adventure:1, fixture:1, nature:1, equipment:1, payment:1, shipment:1, movement:1, pavement:1, basement:1, treatment:1, excitement:1, agreement:1, amazement:1, thread:1, bread:1, head:1, feather:1, sweater:1, breakfast:1, point:1, noise:1, shout:1, couch:1, house:1 };
  /* Things a child can be in. Vessels are close to each other (pit/pan/pot) and must not be paired as "also possible" answers. */
  const FILL_VESSELS = { pit:1, pot:1, pan:1, tin:1, can:1, cup:1, box:1, bag:1, tub:1, mug:1, jug:1, cot:1, nest:1, net:1, pen:1, sack:1 };
  const FILL_IN_PLACES = { pit:1, pot:1, pan:1, tin:1, can:1, cup:1, box:1, bag:1, bed:1, van:1, hut:1, tent:1, den:1, tub:1, cot:1, mug:1, jug:1, nest:1, net:1, pen:1, mud:1, house:1, cage:1, shop:1, shed:1, bus:1, boat:1, sack:1, basement:1, station:1 };
  const FILL_ON_PLACES = { mat:1, rug:1, log:1, lid:1, cot:1, bed:1, rock:1, sand:1, desk:1, hill:1, path:1, dock:1, pot:1, pan:1, mop:1, plum:1, sled:1, drum:1, step:1, mask:1, quilt:1, couch:1, ice:1, stage:1, pavement:1, mat:1, log:1 };
  const FILL_AT_PLACES = { mat:1, mast:1, map:1, desk:1, dock:1, shop:1, shed:1, tent:1, hill:1, rock:1, sand:1, bed:1, path:1, station:1 };
  function fillPos(w) {
    w = String(w).toLowerCase();
    const v = !!FILL_VERBS[w], n = !!FILL_NOUNS[w];
    if (v && n) return 'both';
    if (v) return 'verb';
    if (FILL_ADJS && FILL_ADJS[w]) return 'adj';
    if (n) return 'noun';
    if (/(ing|ed)$/.test(w)) return 'verb';
    if (/(ly|est|er)$/.test(w)) return 'adj';
    if (/(tion|ture|ment|ness)$/.test(w)) return 'noun';
    return 'unknown';
  }
  const FILL_ADJS = { big:1, red:1, hot:1, sad:1, mad:1, fat:1, glad:1, glum:1, grim:1, snug:1, best:1, wet:1, new:1, old:1, huge:1, nice:1, tall:1, taller:1, tallest:1, fast:1, faster:1, fastest:1, long:1, longer:1, longest:1, small:1, smaller:1, smallest:1, loud:1, louder:1, loudest:1, cold:1, colder:1, coldest:1, dark:1, darker:1, soft:1, softer:1, softest:1, quick:1, quickly:1, slow:1, slowly:1, softly:1, loudly:1, helpful:1, careful:1, playful:1, thankful:1, sad:1, sadly:1, cheerful:1, cute:1, cutest:1, happy:1, happiest:1, funny:1, funniest:1, tiny:1, tiniest:1, muddy:1, muddier:1, brown:1, black:1, tin:1 };
  function fillFrame(item) {
    const b = String(item.before || '').trim().toLowerCase();
    const a = String(item.after || '').replace(/[^a-z ]/g, ' ').trim();
    if (/\bin\s+the$/.test(b)) return 'in-the';
    if (/\b(in|into)\s+(a|an)$/.test(b)) return 'in-a';
    if (/\bon\s+(a|an|the)$/.test(b)) return 'on-place';
    if (/\bat\s+(a|an|the)$/.test(b)) return 'at-place';
    if (/\b(a|an|the)$/.test(b)) return 'noun';
    const bw = b ? b.split(/\s+/) : [];
    if (bw.length <= 1 && !a) return 'verb-intrans';
    if (bw.length <= 2 && a) return fillPos(item.answer) === 'noun' ? 'noun' : 'verb-trans';
    const p = fillPos(item.answer);
    if (p === 'verb') return a ? 'verb-trans' : 'verb-intrans';
    if (p === 'adj') return 'adj';
    return 'noun';
  }
  function sentenceHas(item, w) {
    const all = (String(item.before || '') + ' ' + String(item.after || '')).toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/);
    return all.indexOf(String(w).toLowerCase()) >= 0;
  }
  /* Earlier lessons in the same course (Foundations stays in Foundations; Units 1-22 stack). Those words are already taught, so they are legal distractors. */
  function reviewLessons(L) {
    const out = [];
    if (L.unit === 0) {
      const ls = lessonsIn(0);
      for (let i = 0; i < ls.length; i++) { out.push(ls[i]); if (ls[i].key === L.key) break; }
      return out;
    }
    for (let u = 1; u <= L.unit; u++) {
      const ls = lessonsIn(u);
      for (let i = 0; i < ls.length; i++) {
        out.push(ls[i]);
        if (ls[i].key === L.key) return out;
      }
    }
    return out;
  }
  function reviewWords(L) {
    const set = {};
    reviewLessons(L).forEach((x) => {
      (x.bellWords || []).forEach((w) => {
        const s = String(w).toLowerCase();
        if (!s || FILL_SKIP.indexOf(s) >= 0) return;
        if (isNameWord(L, s) || isNameWord(x, s)) return;
        set[s] = 1;
      });
    });
    (L.newWords || []).forEach((w) => { delete set[String(w).toLowerCase()]; });
    delete set[String(L && L.key ? '' : '')];
    return Object.keys(set);
  }
  function sameNumber(answer, w, before) {
    const b = String(before || '').trim().toLowerCase();
    const a = String(answer || '');
    const x = String(w || '');
    const ansPl = /s$/.test(a) && !/ss$/.test(a) && !/us$/.test(a);
    const wPl = /s$/.test(x) && !/ss$/.test(x) && !/us$/.test(x);
    if (/\b(a|an)$/.test(b) && wPl) return false;
    if (ansPl !== wPl) return false;
    return true;
  }
  function sameVerbShape(answer, w) {
    const a = String(answer || ''), x = String(w || '');
    const end = (s) => /ing$/.test(s) ? 'ing' : /ed$/.test(s) ? 'ed' : /s$/.test(s) ? 's' : 'plain';
    return end(a) === end(x);
  }
  const FILL_SIP = { sip:1, sips:1, chew:1, chews:1, drank:1, drink:1 };
  function fillScore(item, w, L) {
    w = String(w).toLowerCase();
    if (!w || w === item.answer) return -1000;
    if (FILL_SKIP.indexOf(w) >= 0) return -1000;
    if (sentenceHas(item, w)) return -800;
    const frame = fillFrame(item);
    const pos = fillPos(w);
    let s = 0;
    if (frame === 'in-a' || frame === 'in-the') {
      if (FILL_IN_PLACES[w] || FILL_VESSELS[w]) s += 60;
      else if (pos === 'noun' || pos === 'both') s += 5;
      else s -= 80;
      if (frame === 'in-a' && (w === 'sun' || w === 'mud' || w === 'sand')) s -= 50;
      if (FILL_VESSELS[item.answer] && FILL_VESSELS[w] && w !== item.answer) s -= 70;
    } else if (frame === 'on-place') {
      if (FILL_ON_PLACES[w]) s += 60;
      else if (pos === 'noun' || pos === 'both') s += 15;
      else s -= 80;
    } else if (frame === 'at-place') {
      if (FILL_AT_PLACES[w]) s += 70;
      else if (pos === 'noun' || pos === 'both') s += 0;
      else s -= 80;
    } else if (frame === 'noun') {
      if (pos === 'noun' || pos === 'both') s += 50;
      else if (pos === 'unknown') s += 10;
      else s -= 80;
      if (FILL_VESSELS[item.answer] && FILL_VESSELS[w]) s -= 40;
    } else if (frame === 'verb-trans') {
      if ((pos === 'verb' || pos === 'both') && !FILL_INTRANS[w]) s += 60;
      else if (pos === 'verb' || pos === 'both') s -= 40;
      else s -= 80;
    } else if (frame === 'verb-intrans') {
      if (pos === 'verb' || pos === 'both' || FILL_INTRANS[w]) s += 60;
      else s -= 80;
    } else if (frame === 'adj') {
      if (pos === 'adj') s += 60;
      else s -= 40;
    } else {
      if (pos === fillPos(item.answer) || pos === 'both' || fillPos(item.answer) === 'both') s += 30;
    }
    if (picSrc(w) && PIC_SKIP.indexOf(w) < 0) s += 8;
    if (!sameNumber(item.answer, w, item.before)) s -= 35;
    if ((frame === 'verb-trans' || frame === 'verb-intrans' || frame === 'verb') && !sameVerbShape(item.answer, w)) s -= 25;
    if (FILL_SIP[w] && !/\b(milk|jam|sip|tea|pop|soda|stew|soup)\b/i.test(String(item.after || '') + ' ' + String(item.before || '') + ' ' + String(item.text || ''))) s -= 50;
    /* Prefer words from this lesson, then recent ones, so early words like "mat" do not win every tie. */
    if (L) {
      const rec = reviewLessons(L);
      const here = rec.length - 1;
      let src = -1;
      for (let i = rec.length - 1; i >= 0; i--) {
        const bw = (rec[i].bellWords || []).map((z) => String(z).toLowerCase());
        if (bw.indexOf(w) >= 0) { src = i; break; }
      }
      if (src === here) s += 22;
      else if (src >= 0) s += Math.max(0, 12 - (here - src));
    }
    return s;
  }
  function pinnedFor(L, item) {
    const fromSent = (item.distractors || []).map((w) => String(w).toLowerCase()).filter((w) => w && w !== item.answer);
    if (fromSent.length >= 2) return fromSent.slice(0, 2);
    const tab = (typeof window !== 'undefined' && window.IR_FILL_DISTRACTORS) || {};
    const hit = tab[L.key + '::' + item.text] || tab[item.text];
    if (hit && hit.length >= 2) return hit.map((w) => String(w).toLowerCase()).filter((w) => w !== item.answer).slice(0, 2);
    return [];
  }
  function pickFillDistractors(L, item, n) {
    n = n || 2;
    const pinned = pinnedFor(L, item);
    if (pinned.length >= n) return pinned.slice(0, n);
    const need = n - pinned.length;
    const used = {};
    pinned.forEach((w) => { used[w] = 1; });
    used[item.answer] = 1;
    const pool = reviewWords(L).filter((w) => !used[w] && !isNameWord(L, w));
    const ranked = pool.map((w) => ({ w: w, s: fillScore(item, w, L) })).sort((a, b) => b.s - a.s);
    const good = ranked.filter((x) => x.s >= 20);
    const pick = [];
    const take = (list) => {
      list.forEach((x) => {
        if (pick.length >= need) return;
        if (used[x.w]) return;
        used[x.w] = 1;
        pick.push(x.w);
      });
    };
    take(good);
    if (pick.length < need) take(ranked.filter((x) => x.s >= 0));
    if (pick.length < need) take(ranked);
    return pinned.concat(pick).slice(0, n);
  }
  /* Fill-in-the-blank choices: the answer plus two real words. Wrong choices should still make a
     readable sentence that is obviously not the picture or the story (no names, no new heart words,
     and not a second answer that could also fit). Prefer hand-picked distractors when they are set. */
  function fillItems(L) {
    const rows = L.sentences.map((s) => blankOf(L, s)).filter(Boolean);
    const picked = L.key === 'u01' ? dealFrom(L, rows.map((x) => x.text), L.fillN || 4, false).map((t) => rows.filter((x) => x.text === t)[0]).filter(Boolean) : rows.slice(0, L.fillN || 4);
    return picked.map((x) => {
      return Object.assign(x, { choices: shuffle([x.answer].concat(pickFillDistractors(L, x, 2))) });
    });
  }
  function fishQ(L) {
    const raw = String(L.fishLabel || '');
    if (/^is /.test(raw)) return 'Read it. Is it ' + raw.slice(3) + '?';
    const lab = raw.replace(/^starts/, 'start').replace(/^ends/, 'end').replace(/^rhymes/, 'rhyme').replace(/^has /, 'have ');
    return 'Read it. Does it ' + lab + '?';
  }
  function cleanPat(s) {
    return String(s || '').replace(/\//g, '').replace(/^-/, '').replace(/\s+/g, ' ').trim();
  }
  function patternLabel(L) {
    if (L.bins && isYesNoBins(L.bins)) {
      const y = cleanPat(yesBin(L.bins).label);
      if (y && y.length <= 8) return y;
    }
    const focus = (L.focus || []).map(cleanPat).filter((f) => f && f.length <= 6);
    if (focus.length === 1) return focus[0];
    if (focus.length > 1 && focus.join(' ').length <= 8) return focus.join(' ');
    const lab = cleanPat(L.label || '');
    if (lab && lab.length <= 8) return lab;
    return focus[0] || (lab.split(' ')[0] || 'it');
  }
  function ynWhere(L) {
    if (L.focusKind === 'suffix' || L.focusKind === 'endblend') return 'ends in';
    if (L.focusKind === 'blend' || L.focusKind === 'prefix') return 'starts with';
    return 'has';
  }
  /* Yes/no stops name the pattern. A suffix keeps its hyphen on the button and in the direction (-est, -ful),
     so it reads as an ending, not a word. Speech is unchanged (the clip key drops punctuation). */
  function ynPat(label) {
    const raw = String(label || '').trim();
    const c = cleanPat(raw);
    return c && /^-/.test(raw) ? '-' + c : c;
  }
  function patternSpeech(p) {
    const map = {
      '\u0101': 'long a', '\u0113': 'long e', '\u012b': 'long i', '\u014d': 'long o', '\u016b': 'long u',
      '\u014f\u014f': 'short oo', '\u014d\u014d': 'long oo'
    };
    return map[p] || p;
  }
  function ynDirection(L, pattern) {
    const p = patternSpeech(pattern || patternLabel(L));
    return 'Press the green button if the word ' + ynWhere(L) + ' ' + p + '. Press the red button if it does not.';
  }
  /* Long vowel vs short vowel. A yes/no "does it have long o?" is confusing when the
     word still has the letter (pot has an o, but it is short). Two labeled buttons instead. */
  /* Fixed anchors, never a word from the item list (so "pot" never says "o as in pot").
     [0] is the long vowel, [1] is the short vowel. pic is a tiny cue when we have one. */
  const VOWEL_CUE = {
    a: [{ text: 'a as in apron' }, { text: 'a as in apple', pic: 'foundation/img/letters/a_apple.jpg' }],
    e: [{ text: 'e as in eel' }, { text: 'e as in egg', pic: 'foundation/img/letters/e_egg.jpg' }],
    i: [{ text: 'i as in ice', pic: 'img/u17pics/ice.webp' }, { text: 'i as in igloo', pic: 'img/u12-igloo.jpg' }],
    o: [{ text: 'o as in open' }, { text: 'o as in octopus', pic: 'foundation/img/letters/o_ollie_octopus.jpg' }],
    u: [{ text: 'u as in unicorn' }, { text: 'u as in umbrella', pic: 'img/f0pics/umbrella.webp' }]
  };
  function vowelCue(v, side) {
    const pair = VOWEL_CUE[v];
    if (!pair) return null;
    return side === 'short' ? pair[1] : pair[0];
  }
  function cueLine(c) {
    if (!c) return null;
    const pic = c.pic ? h('img', { class: 'gt-cuepic', src: c.pic, alt: '' }) : null;
    return h('small', { class: 'gt-vowelcue' }, pic, c.text);
  }
  function isLengthGame(g) {
    return !!(g && g.type === 'yesno' && g.lengthVowel);
  }
  function lengthVowelOf(g, item) {
    if (item && item.vowel) return String(item.vowel);
    if (!g || !g.lengthVowel || g.lengthVowel === 'mix') return '';
    return String(g.lengthVowel);
  }
  function lengthDir(g) {
    if (g && g.line) return g.line;
    const v = lengthVowelOf(g);
    if (!v) return 'Hear the word. Is the vowel long or short?';
    return 'Hear the word. Tap long ' + v + ' or short ' + v + '.';
  }
  function lengthSide(item) {
    return item.answer === 'yes' || item.answer === 'long' ? 'long' : 'short';
  }
  function binCue(bn) {
    if (bn && bn.cue) return { text: bn.cue };
    const m = /^(long|short) ([aeiou])$/.exec(String(bn && bn.label || '').toLowerCase());
    return (m && vowelCue(m[2], m[1])) || null;
  }
  const SHORT_PROMPTS = ['Your turn.', 'Now this one.', 'Next one.', 'You try.', ''];
  function shortPrompt(n) { return SHORT_PROMPTS[n % SHORT_PROMPTS.length] || ''; }
  function isYesNoBins(bins) {
    if (!bins || bins.length !== 2) return false;
    return bins.some((b) => /^(no|not|base|none)\b/.test(String(b.id).toLowerCase()) || /^(no|not)\b/.test(String(b.label).toLowerCase()) || String(b.label).toLowerCase().indexOf('no ') === 0);
  }
  function yesBin(bins) {
    const no = bins.filter((b) => /^(no|not|base|none)\b/.test(String(b.id).toLowerCase()) || /^(no|not)\b/.test(String(b.label).toLowerCase()) || String(b.label).toLowerCase().indexOf('no ') === 0)[0];
    return bins.filter((b) => b !== no)[0] || bins[0];
  }
  function noBin(bins) {
    const yes = yesBin(bins);
    return bins.filter((b) => b !== yes)[0] || bins[1];
  }
  function oneChange(a, b) {
    if (a === b) return false;
    if (a.length === b.length) { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d === 1; }
    const [s1, l1] = a.length < b.length ? [a, b] : [b, a];
    if (l1.length - s1.length !== 1) return false;
    for (let i = 0; i < l1.length; i++) if (l1.slice(0, i) + l1.slice(i + 1) === s1) return true;
    return false;
  }
  function chainPairs(L) {
    const out = [];
    (L.chains || []).forEach((c) => { for (let k = 1; k < c.length; k++) if (oneChange(c[k - 1], c[k])) out.push({ from: c[k - 1], answer: c[k], pool: c }); });
    return out.slice(0, 6);
  }
  function changeLine(a, b) { return 'Change ' + a + ' to ' + b + '.'; }
  function chainLine(a, b) { return changeLine(a, b); }
  function gemLine(name) { return 'You got the ' + name + ' gem!'; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  const FILL_DIR = 'Read the sentence. Tap the missing word.';
  const PICWORD_DIR = 'Look at the picture. Tap the word that matches.';
  const ASK_DIR = 'Think about the story.';
  function blankOf(L, s) {
    const rawText = String(s.text || '').trim();
    const sents = rawText.split(/(?<=[.!?])\s+/).filter(Boolean);
    let pickedText = rawText;
    if (sents.length > 1) {
      const want = s.blank ? String(s.blank).toLowerCase() : '';
      pickedText = (want && sents.find((ln) => new RegExp('\\b' + want + '\\b', 'i').test(ln)))
        || sents.find((ln) => ln.split(/\s+/).some((w) => { const b = w.replace(/[^A-Za-z]/g, ''); return b.length > 2 && focusSpan(b, L); }))
        || sents[0];
    }
    const words = pickedText.split(' ');
    let at = -1;
    /* Never blank a name or a heart word such as "the" (it holds th and e but is not a focus word). */
    const hearts = heartsFor(L);
    const names = ['zip', 'frill', 'fran', 'sam', 'pam', 'the', 'was', 'said', 'what', 'they', 'there', 'where', 'she', 'he', 'we', 'me', 'be']
      .concat((L.newWords || []).map((x) => String(x).toLowerCase())).concat(Object.keys(hearts));
    /* A sentence can name its own blank (Foundations), so the missing word is always the one the picture shows. */
    if (s.blank) at = words.findIndex((w) => w.replace(/[^A-Za-z]/g, '').toLowerCase() === s.blank);
    /* Outside Foundations the blank is the first focus word that has art, so the picture on screen is the missing word's own. */
    for (let k = 0; at < 0 && L.unit !== 0 && k < words.length; k++) {
      const bare = words[k].replace(/[^A-Za-z]/g, '');
      if (bare.length > 2 && focusSpan(bare, L) && names.indexOf(bare.toLowerCase()) < 0 && PIC_SKIP.indexOf(bare.toLowerCase()) < 0 && picSrc(bare)) { at = k; break; }
    }
    for (let k = 0; at < 0 && k < words.length; k++) {
      const bare = words[k].replace(/[^A-Za-z]/g, '');
      if (bare.length > 2 && focusSpan(bare, L) && names.indexOf(bare.toLowerCase()) < 0) { at = k; break; }
    }
    if (at < 0) return null;
    const bare = words[at].replace(/[^A-Za-z]/g, '');
    const answer = bare.toLowerCase();
    const before = words.slice(0, at).join(' ');
    const after = words.slice(at + 1).join(' ');
    const punct = words[at].replace(/[A-Za-z]/g, '');
    return { answer: answer, shown: bare, before: before, after: after, punct: punct, text: pickedText, say: (before + ' blank ' + after).trim(), img: s.img || sentPic(L, pickedText, answer), distractors: s.distractors };
  }
  /* A picture for any practice sentence that is not a story page: the blank word's own art if it has some,
     else the art of the first plain noun in the sentence, else a character (Zip, Frill, Sam). Words such as "can" or "not"
     have art for another lesson, so they never stand in for a sentence. */
  const PIC_SKIP = ['the', 'and', 'can', 'not', 'got', 'had', 'has', 'his', 'her', 'was', 'will', 'are', 'you', 'your', 'for', 'but', 'who', 'how', 'that', 'this', 'then', 'them', 'they', 'with', 'from', 'into', 'one', 'out', 'off', 'get', 'gets', 'let', 'did', 'say', 'said', 'ran', 'run', 'went', 'put', 'set', 'wet', 'new', 'old', 'big', 'red', 'hot', 'top', 'just', 'all', 'way', 'mom', 'dad'];
  function picSrc(w) {
    w = String(w).toLowerCase();
    const tide = window.IR_TIDE_PICS || {};
    const alt = [w, w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/(ed|ing)$/, ''), w.replace(/ing$/, 'e'), w.replace(/ied$/, 'y'), w.replace(/(.)\1(ed|ing)$/, '$1')];
    for (let i = 0; i < alt.length; i++) {
      if (tide[alt[i]]) return tide[alt[i]];
      if (ALLPICS[alt[i]]) return ALLPICS[alt[i]];
      if (ACT_PICS[alt[i]]) return ACT_PICS[alt[i]];
    }
    return '';
  }
  function sentPic(L, text, answer) {
    if (L.sentencePics && L.sentencePics[text]) return L.sentencePics[text];
    const direct = picSrc(answer);
    if (direct && PIC_SKIP.indexOf(answer) < 0) return direct;
    const toks = String(text).replace(/[^A-Za-z' ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && PIC_SKIP.indexOf(w.toLowerCase()) < 0);
    const names = toks.filter((w) => /^[A-Z]/.test(w) && isNameWord(L, w));
    for (let i = 0; i < toks.length; i++) { if (names.indexOf(toks[i]) >= 0) continue; const p = picSrc(toks[i]); if (p) return p; }
    /* Zip and Frill have their own portraits (the word "zip" is a zipper in the art list). */
    for (let i = 0; i < names.length; i++) {
      const nm = names[i].toLowerCase();
      if (nm === 'zip') return 'img/zipA.webp';
      if (nm === 'frill') return 'img/frill.webp';
      const p = picSrc(names[i]); if (p) return p;
    }
    return '';
  }
  /* ---------- Song stop template ----------
     Any lesson can get a song stop right after its direct instruction. Register a song config here (or from
     another file with IR.gemTrail.registerSong) and list the lesson in songStopFor(). With src: null the page
     shows the lyrics, a play button that waits, and "Song coming soon." until the MP3 is added. */
  /* Marks the taught letter group in a lyric word: at the start (beginning blends, wh), at the end (ending blends, ck), or anywhere (sh, ch, th). */
  function groupMarks(groups, where) {
    return function (tok) {
      const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
      if (bare.length < 3) return null;
      for (let g = 0; g < groups.length; g++) {
        const k = groups[g];
        let i = -1;
        if (where === 'start') i = bare.indexOf(k) === 0 ? 0 : -1;
        else if (where === 'end') i = bare.length - k.length >= 2 && bare.endsWith(k) ? bare.length - k.length : -1;
        else if (where === 'ckwh') i = k === 'wh' ? (bare.indexOf('wh') === 0 ? 0 : -1) : (bare.endsWith('ck') ? bare.length - 2 : -1);
        else i = bare.indexOf(k);
        if (i >= 0) { const m = {}; for (let j = 0; j < k.length; j++) m[i + j] = 1; return m; }
      }
      return null;
    };
  }
  const SONG_REGISTRY = {
  /* Lesson 4.1 ng: "The King Who Sang Ding-Dong". Justine makes the song in Suno.
     Until the MP3 is in (audio/songs/u4_ng.mp3), src stays null: the lyrics show and the
     play button waits. Line times are placeholders to set from the real song. */
  u41: {
    src: null,
    cutEnd: null,
    title: 'The King Who Sang Ding-Dong',
    cover: { src: 'img/u41-song-cover.jpg', alt: 'A king sings on a swing by a gong and his crown pops up' },
    letters: ['ng'],
    pics: {
      king: { src: 'img/u4pics/king.webp', alt: 'king' },
      ring: { src: 'img/u4pics/ring.webp', alt: 'ring' },
      swing: { src: 'img/u4pics/swing.webp', alt: 'swing' },
      gong: { src: 'img/u1-gong.webp', alt: 'gong' }
    },
    lyrics: [
      { text: '/ng/, /ng/, hum it in your nose! (/ng/, /ng/!)', at: 0, pics: [] },
      { text: 'Ring, sing, ding, dong, there it goes!', at: 4, pics: ['ring'] },
      { text: 'The king had a ring and a long, long song,', at: 8, pics: ['king'] },
      { text: 'He sang on a swing and he swung all day long! (/ng/!)', at: 12, pics: ['swing'] },
      { text: 'Bang went the gong, and his crown went BOING! (/ng/!)', at: 16, pics: ['gong'] },
      { text: '/ng/, /ng/, hum it in your nose! (/ng/, /ng/!)', at: 20, pics: [] },
      { text: 'Ring, sing, ding, dong, there it goes!', at: 24, pics: [] },
      { text: '/ng/, /ng/! Ding, dong! (Ding, dong!)', at: 28, pics: [] }
    ],
    marks(tok) {
      const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
      const i = bare.indexOf('ng');
      if (i < 0) return null;
      const m = {}; m[i] = 1; m[i + 1] = 1;
      return m;
    }
  },

    /* Lesson 4.2 nk: "The Pink Skunk in the Trunk". Same placeholder rule as 4.1: src stays null until
       Justine's MP3 is in (audio/songs/u4_nk.mp3). Lyrics: /workspace/ir-29-notes/unit4-nk-song-lyrics.md */
    u42: {
      src: null,
      cutEnd: null,
      title: 'The Pink Skunk in the Trunk',
      cover: { src: 'img/u42-song-cover.jpg', alt: 'A pink skunk winks from a trunk beside a tank of pink ink' },
      letters: ['nk'],
      pics: {
        skunk: { src: 'img/nk_c_skunk.webp', alt: 'skunk' },
        trunk: { src: 'img/nk_c_trunk.webp', alt: 'trunk' },
        ink: { src: 'img/u4pics/ink.webp', alt: 'ink' },
        sink: { src: 'img/u4pics/sink.webp', alt: 'sink' }
      },
      lyrics: [
        { text: '/nk/, /nk/, the skunk went honk! (/nk/, /nk/!)', at: 0, pics: ['skunk'] },
        { text: 'Wink, blink, think, sink, clunk!', at: 4, pics: ['sink'] },
        { text: 'A skunk in a trunk drank a tank of pink ink,', at: 8, pics: ['trunk', 'ink'] },
        { text: "Now he's a pink skunk and he can't help but wink! (/nk/!)", at: 12, pics: [] },
        { text: '"I think I\'ll stay pink!" said the skunk in the trunk. (/nk/!)', at: 16, pics: [] },
        { text: '/nk/, /nk/, the skunk went honk! (/nk/, /nk/!)', at: 20, pics: [] },
        { text: 'Wink, blink, think, sink, clunk!', at: 24, pics: [] },
        { text: '/nk/, /nk/! Honk, honk! (Honk, honk!)', at: 28, pics: [] }
      ],
      marks(tok) {
        const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
        const i = bare.indexOf('nk');
        if (i < 0) return null;
        const m = {}; m[i] = 1; m[i + 1] = 1;
        return m;
      }
    },
    /* IR-30 Units 2 and 3 song stops (Dec 2026). Unit 2 (u21-u24) plays the approved
       Suno takes in audio/songs/u21.mp3 through u24.mp3, with line times from the recordings.
       Unit 3 (u31, u32) still has src: null until those MP3s are in. */
    u21: {
      src: 'audio/songs/u21.mp3', cutEnd: null, title: "The Slug Who Climbed the Cliff",
      cover: { src: 'img/u21-song-cover.jpg', alt: 'A proud slug in a scarf sleds down a cliff waving a red flag' },
      letters: ['bl', 'cl', 'fl', 'gl', 'pl', 'sl'],
      pics: {
        blot: { src: 'img/u2pics/blot.webp', alt: 'blot' },
        clap: { src: 'img/u14pics/clap.webp', alt: 'clap' },
        cliff: { src: 'img/u2pics/cliff.webp', alt: 'cliff' },
        clip: { src: 'img/u2pics/clip.webp', alt: 'clip' },
        flag: { src: 'img/u2pics/flag.webp', alt: 'flag' },
        flip: { src: 'img/u2pics/flip.webp', alt: 'flip' },
        glad: { src: 'img/u2pics/glad.webp', alt: 'glad' },
        plan: { src: 'img/u2pics/plan.webp', alt: 'plan' },
        plug: { src: 'img/u2pics/plug.webp', alt: 'plug' },
        plum: { src: 'img/u2pics/plum.webp', alt: 'plum' },
        sled: { src: 'img/u2pics/sled.webp', alt: 'sled' },
        slug: { src: 'img/u2pics/slug.webp', alt: 'slug' },
        sniff: { src: 'img/u2pics/sniff.webp', alt: 'sniff' }
      },
      lyrics: [
        { text: "Two sounds slide. Do not stop in the gap!", at: 3.96, pics: [] },
        { text: "/f/, /l/... /fl/, /fl/, flag! (flag!)", at: 8.06, pics: ['flag'] },
        { text: "/k/, /l/... /cl/, /cl/, clap! (clap!)", at: 10.90, pics: ['clap'] },
        { text: "/p/, /l/... /pl/, /pl/, plum! (plum!)", at: 12.82, pics: ['plum'] },
        { text: "/bl/, /bl/, blot! /cl/, /cl/, clip! /fl/, /fl/, flip!", at: 15.66, pics: ['blot', 'clip', 'flip'] },
        { text: "/gl/, /gl/, glad! /pl/, /pl/, plug! /sl/, /sl/, slug!", at: 19.50, pics: ['glad', 'plug', 'slug'] },
        { text: "Two sounds slide, so blend them well!", at: 23.48, pics: [] },
        { text: "(Blend!)", at: 27.36, pics: [] },
        { text: "A slug with a flag went up the cliff, (Slow!)", at: 31.28, pics: ['slug', 'flag', 'cliff'] },
        { text: "He had a plum and he did a sniff, (Mmm!)", at: 35.34, pics: ['plum', 'sniff'] },
        { text: "At the top he said, \"Flag is up! Plan is set!\" (Clap!)", at: 38.40, pics: ['flag', 'plan', 'clap'] },
        { text: "Then he slid back down on a sled. You bet! (Whee!)", at: 42.46, pics: ['sled'] },
        { text: "/bl/, /bl/, blot! /cl/, /cl/, clip! /fl/, /fl/, flip!", at: 46.88, pics: ['blot', 'clip', 'flip'] },
        { text: "/gl/, /gl/, glad! /pl/, /pl/, plug! /sl/, /sl/, slug!", at: 50.20, pics: ['glad', 'plug', 'slug'] },
        { text: "Two sounds slide, so blend them well!", at: 53.70, pics: [] },
        { text: "(Blend!)", at: 57.98, pics: [] },
        { text: "Flag, clap, plum, sled! (/sl/, /sl/, sled!)", at: 59.90, pics: ['flag', 'clap', 'plum', 'sled'] }
      ],
      marks: groupMarks(['bl', 'cl', 'fl', 'gl', 'pl', 'sl'], 'start')
    },
    u22: {
      src: 'audio/songs/u22.mp3', cutEnd: null, title: "The Crab Drum Band",
      cover: { src: 'img/u22-song-cover.jpg', alt: 'A crab drums while a frog in a flowery dress plays a trumpet by a grill' },
      letters: ['br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr'],
      pics: {
        brim: { src: 'img/u2pics/brim.webp', alt: 'brim' },
        crab: { src: 'img/u2pics/crab.webp', alt: 'crab' },
        dress: { src: 'img/u2pics/dress.webp', alt: 'dress' },
        drill: { src: 'img/u2pics/drill.webp', alt: 'drill' },
        drum: { src: 'img/u2pics/drum.webp', alt: 'drum' },
        frog: { src: 'img/u2pics/frog.webp', alt: 'frog' },
        grill: { src: 'img/u2pics/grill.webp', alt: 'grill' },
        grin: { src: 'img/u2pics/grin.webp', alt: 'grin' },
        prop: { src: 'img/u2pics/prop.webp', alt: 'prop' },
        trip: { src: 'img/u2pics/trip.webp', alt: 'trip' }
      },
      lyrics: [
        { text: "Two sounds slide to the r!", at: 7.20, pics: [] },
        { text: "/k/, /r/... /cr/, /cr/, crab! (crab!)", at: 9.64, pics: ['crab'] },
        { text: "/d/, /r/... /dr/, /dr/, drum! (drum!)", at: 12.26, pics: ['drum'] },
        { text: "/f/, /r/... /fr/, /fr/, frog! (frog!)", at: 13.68, pics: ['frog'] },
        { text: "/br/, /br/, brim! /cr/, /cr/, crab! /dr/, /dr/, drum!", at: 15.12, pics: ['brim', 'crab', 'drum'] },
        { text: "/fr/, /fr/, frog! /gr/, /gr/, grin! /pr/, /pr/, prop! /tr/, /tr/, trip!", at: 18.82, pics: ['frog', 'grin', 'prop', 'trip'] },
        { text: "Slide to the r, here comes the word!", at: 22.42, pics: [] },
        { text: "(Word!)", at: 26.80, pics: [] },
        { text: "A crab on a drum had a bam so grand, (Bam!)", at: 29.54, pics: ['crab', 'drum'] },
        { text: "A frog in a dress got in the brass band, (Toot!)", at: 32.80, pics: ['frog', 'dress'] },
        { text: "The grill went hiss, the drill went brrr, (Brrr!)", at: 35.92, pics: ['grill', 'drill'] },
        { text: "And we all grinned and said, \"One more!\" (One more!)", at: 39.12, pics: ['grin'] },
        { text: "/br/, /br/, brim! /cr/, /cr/, crab! /dr/, /dr/, drum!", at: 42.90, pics: ['brim', 'crab', 'drum'] },
        { text: "/fr/, /fr/, frog! /gr/, /gr/, grin! /pr/, /pr/, prop! /tr/, /tr/, trip!", at: 45.50, pics: ['frog', 'grin', 'prop', 'trip'] },
        { text: "Slide to the r, here comes the word!", at: 48.12, pics: [] },
        { text: "(Word!)", at: 52.00, pics: [] },
        { text: "Crab, drum, frog, grin! (/gr/, /gr/, grin!)", at: 53.84, pics: ['crab', 'drum', 'frog', 'grin'] }
      ],
      marks: groupMarks(['br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr'], 'start')
    },
    u23: {
      src: 'audio/songs/u23.mp3', cutEnd: null, title: "Stop",
      cover: { src: 'img/u23-song-cover.jpg', alt: 'A snail in sunglasses spins on a skateboard as his snack spills' },
      letters: ['sc', 'sk', 'sm', 'sn', 'sp', 'st', 'sw'],
      pics: {
        grin: { src: 'img/u2pics/grin.webp', alt: 'grin' },
        skip: { src: 'img/u2pics/skip.webp', alt: 'skip' },
        smell: { src: 'img/u2pics/smell.webp', alt: 'smell' },
        snap: { src: 'img/u2pics/snap.webp', alt: 'snap' },
        spin: { src: 'img/u2pics/spin.webp', alt: 'spin' },
        stop: { src: 'img/u2pics/stop.webp', alt: 'stop' },
        swim: { src: 'img/u2pics/swim.webp', alt: 'swim' }
      },
      lyrics: [
        { text: "Start with /s/, then slide on in!", at: 1.34, pics: [] },
        { text: "/s/, /t/... /st/, /st/, stop! (stop!)", at: 4.40, pics: ['stop'] },
        { text: "/s/, /p/... /sp/, /sp/, spin! (spin!)", at: 6.36, pics: ['spin'] },
        { text: "/s/, /w/... /sw/, /sw/, swim! (swim!)", at: 8.60, pics: ['swim'] },
        { text: "Stop! Spin! Swim! (Stop! Spin! Swim!)", at: 10.36, pics: ['stop', 'spin', 'swim'] },
        { text: "Snap! Skip! Smell! (Snap! Skip! Smell!)", at: 14.40, pics: ['snap', 'skip', 'smell'] },
        { text: "/s/ up front, then slide on in!", at: 18.34, pics: [] },
        { text: "(Slide on in!)", at: 23.32, pics: [] },
        { text: "Stan can swim and Stan can spin, (Spin!)", at: 26.40, pics: ['swim', 'spin'] },
        { text: "Stan can skip and snap and grin, (Snap!)", at: 31.00, pics: ['skip', 'snap', 'grin'] },
        { text: "Stan slips, skids, and lands with a plop, (Oops!)", at: 34.32, pics: [] },
        { text: "He stands up fast and spins on top! (Ta-da!)", at: 38.86, pics: ['spin'] },
        { text: "Stop! Spin! Swim! (Stop! Spin! Swim!)", at: 42.96, pics: ['stop', 'spin', 'swim'] },
        { text: "Snap! Skip! Smell! (Snap! Skip! Smell!)", at: 46.56, pics: ['snap', 'skip', 'smell'] },
        { text: "/s/ up front, then slide on in!", at: 50.30, pics: [] },
        { text: "(Slide on in!)", at: 55.44, pics: [] },
        { text: "Stop, spin, swim, skip! (Slide on in!)", at: 57.60, pics: ['stop', 'spin', 'swim', 'skip'] }
      ],
      marks: groupMarks(['sc', 'sk', 'sm', 'sn', 'sp', 'st', 'sw'], 'start')
    },
    u24: {
      src: 'audio/songs/u24.mp3', cutEnd: null, title: "The Raft Trip Shanty",
      cover: { src: 'img/u24-song-cover.jpg', alt: 'Two kids cheer on a tiny raft piled high with a tent, a lamp, a gift and a laughing mask' },
      letters: ['nd', 'nt', 'mp', 'st', 'sk', 'lt', 'ft'],
      pics: {
        belt: { src: 'img/u2pics/belt.webp', alt: 'belt' },
        camp: { src: 'img/u2pics/camp.webp', alt: 'camp' },
        desk: { src: 'img/u2pics/desk.webp', alt: 'desk' },
        gift: { src: 'img/u2pics/gift.webp', alt: 'gift' },
        grin: { src: 'img/u2pics/grin.webp', alt: 'grin' },
        hand: { src: 'img/u2pics/hand.webp', alt: 'hand' },
        lamp: { src: 'img/u2pics/lamp.webp', alt: 'lamp' },
        mask: { src: 'img/u2pics/mask.webp', alt: 'mask' },
        nest: { src: 'img/u2pics/nest.webp', alt: 'nest' },
        raft: { src: 'img/u2pics/raft.webp', alt: 'raft' },
        sand: { src: 'img/u6pics/sand.webp', alt: 'sand' },
        tent: { src: 'img/u2pics/tent.webp', alt: 'tent' },
        west: { src: 'img/u2pics/west.webp', alt: 'west' },
        wind: { src: 'img/f0pics/wind.webp', alt: 'wind' }
      },
      lyrics: [
        { text: "The blend is at the end.", at: 2.40, pics: [] },
        { text: "Listen for two sounds!", at: 5.36, pics: [] },
        { text: "han... hand! (hand!)", at: 7.14, pics: ['hand'] },
        { text: "ten... tent! (tent!)", at: 8.82, pics: ['tent'] },
        { text: "lam... lamp! (lamp!)", at: 10.10, pics: ['lamp'] },
        { text: "Hand! Tent! Lamp! (Hand! Tent! Lamp!)", at: 12.02, pics: ['hand', 'tent', 'lamp'] },
        { text: "Nest! Desk! Belt! Raft! (Nest! Desk! Belt! Raft!)", at: 14.12, pics: ['nest', 'desk', 'belt', 'raft'] },
        { text: "The blend is at the end, so say it last!", at: 16.86, pics: [] },
        { text: "(Last!)", at: 21.22, pics: [] },
        { text: "We pack a tent and a lamp on a raft, (Heave!)", at: 21.88, pics: ['tent', 'lamp', 'raft'] },
        { text: "A gift, a desk, and a mask with a grin, (Ha!)", at: 24.40, pics: ['gift', 'desk', 'mask', 'grin'] },
        { text: "The wind went west and the raft went fast, (Gust!)", at: 26.74, pics: ['wind', 'west', 'raft'] },
        { text: "We camp on the sand and we rest at last. (Yawn!)", at: 29.18, pics: ['camp', 'sand'] },
        { text: "Hand! Tent! Lamp! (Hand! Tent! Lamp!)", at: 33.12, pics: ['hand', 'tent', 'lamp'] },
        { text: "Nest! Desk! Belt! Raft! (Nest! Desk! Belt! Raft!)", at: 35.66, pics: ['nest', 'desk', 'belt', 'raft'] },
        { text: "The blend is at the end, so say it last!", at: 37.74, pics: [] },
        { text: "(Last!)", at: 40.80, pics: [] },
        { text: "Hand, tent, lamp, raft! (Raft!)", at: 42.66, pics: ['hand', 'tent', 'lamp', 'raft'] }
      ],
      marks: groupMarks(['nd', 'nt', 'mp', 'st', 'sk', 'lt', 'ft'], 'end')
    },
    u31: {
      src: null, cutEnd: null, title: "The Chef on the Ship",
      cover: { src: 'img/u31-song-cover.jpg', alt: 'A ship chef dances the cha-cha with a fluffy moth, holding up a fish dish' },
      letters: ['sh', 'ch', 'th'],
      pics: { bath: { src: 'img/u3pics/bath.webp', alt: 'bath' }, dish: { src: 'img/u3pics/dish.webp', alt: 'dish' }, fish: { src: 'img/u3pics/fish.webp', alt: 'fish' }, moth: { src: 'img/u3pics/moth.webp', alt: 'moth' }, shell: { src: 'img/u3pics/shell.webp', alt: 'shell' }, ship: { src: 'img/u3pics/ship.webp', alt: 'ship' } },
      lyrics: [
        { text: "/sh/, /ch/, /th/: two letters, one sound! (/sh/!)", at: 0, pics: [] },
        { text: "Shush, chop, think, pass it around! (/th/!)", at: 4, pics: [] },
        { text: "A chef on a ship made a dish of fish, (Sizzle!)", at: 8, pics: ['ship', 'fish', 'dish'] },
        { text: "A moth took a bath in the chef's best dish, (Splish!)", at: 12, pics: ['moth', 'bath'] },
        { text: "The chef said, \"Shoo!\" and the moth said, \"Thanks!\" (Thanks!)", at: 16, pics: [] },
        { text: "Then they did the cha-cha across the planks. (Cha-cha!)", at: 20, pics: ['shell'] },
        { text: "/sh/, /ch/, /th/: two letters, one sound! (/sh/!)", at: 24, pics: [] },
        { text: "Ship, chin, bath, moth! (/th/!)", at: 28, pics: [] }
      ],
      marks: groupMarks(['sh', 'ch', 'th'], 'any')
    },
    u32: {
      src: null, cutEnd: null, title: "Which Clock Is Quacking?",
      cover: { src: 'img/u32-song-cover.jpg', alt: 'A duck in one sock stares at a hopping, whistling clock' },
      letters: ['ck', 'wh'],
      pics: { clock: { src: 'img/u3pics/clock.webp', alt: 'clock' }, duck: { src: 'img/u3pics/duck.webp', alt: 'duck' }, rock: { src: 'img/u3pics/rock.webp', alt: 'rock' }, sack: { src: 'img/u3pics/sack.webp', alt: 'sack' }, sock: { src: 'img/u3pics/sock.webp', alt: 'sock' } },
      lyrics: [
        { text: "/k/ at the end is c-k: tick, tock! (Tick, tock!)", at: 0, pics: [] },
        { text: "/w/ at the start is w-h: which clock? (Which?)", at: 4, pics: [] },
        { text: "A duck in a sock had a whopping big clock, (Tick!)", at: 8, pics: ['duck', 'sock', 'clock'] },
        { text: "It went whirr, then click, then it hopped on a rock, (Click!)", at: 12, pics: ['rock'] },
        { text: "\"Which way is lunch?\" said the duck with a quack, (Quack!)", at: 16, pics: [] },
        { text: "The clock just ticked and it whistled back. (Wheee!)", at: 20, pics: ['sack'] },
        { text: "/k/ at the end is c-k: tick, tock! (Tick, tock!)", at: 24, pics: [] },
        { text: "Duck, sock, whip, which! (/w/!)", at: 28, pics: [] }
      ],
      marks: groupMarks(['ck', 'wh'], 'ckwh')
    },
  };
  PACKS.forEach((p) => Object.assign(SONG_REGISTRY, p.songs || {}));
  function songStopFor(L, extraBeats, name) {
    /* meet (direct instruction) first, then ONE song stop that may carry the lesson's ear games, then the rest of the usual stops. */
    return [Object.assign({ beats: ['meet'] }, STOPS[0]), { id: 'song', name: name || 'Sing the song', beats: ['song'].concat(extraBeats || []) }].concat(STOPS.slice(2));
  }
  /* Songs written straight into the engine (Unit 1). Hoisted so the Songs index reads the same data the song stop plays. */
  const INLINE_SONGS = {
    u12: {
      src: 'audio/songs/u12_short_io.mp3',
      cutEnd: 31.55,
      title: 'Itchy Igloo',
      cover: { src: 'img/u12-igloo.jpg', alt: 'igloo' },
      mouths: [
        { src: 'foundation/img/mouths/mouth_i.jpg', alt: 'Mouth for short i', letter: 'i' },
        { src: 'foundation/img/mouths/mouth_o.jpg', alt: 'Mouth for short o', letter: 'o' }
      ],
      pics: {
        octopus: { src: 'foundation/img/letters/o_ollie_octopus.jpg', alt: 'octopus' },
        pig: { src: 'img/u1pics/pig.webp', alt: 'pig' },
        frog: { src: 'img/u2pics/frog.webp', alt: 'frog' },
        log: { src: 'foundation/img/objects/log.jpg', alt: 'log' }
      },
      lyrics: [
        { text: 'I says /i/! (/i/!)', at: 1.20, pics: [] },
        { text: 'O says /o/! (/o/!)', at: 3.42, pics: [] },
        { text: 'Smile for /i/, drop your jaw for /o/!', at: 5.42, pics: [] },
        { text: '/i/, /i/, /i/! (/i/, /i/, /i/!)', at: 9.16, pics: [] },
        { text: '/o/, /o/, /o/! (/o/, /o/, /o/!)', at: 12.50, pics: [] },
        { text: 'Itchy igloo starts with /i/,', at: 16.30, pics: [] },
        { text: 'Octopus and otter start with /o/!', at: 19.80, pics: ['octopus'] },
        { text: 'A pig did a jig, (/i/!)', at: 23.44, pics: ['pig'] },
        { text: 'A frog on a log, (/o/!)', at: 25.24, pics: ['frog', 'log'] },
        { text: '/i/ and /o/, hip hip hooray!', at: 26.56, pics: [] }
      ],
      marks(tok) {
        const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
        const SHORT_I = { i: 1, itchy: 1, igloo: 1, itch: 1, pig: 1, jig: 1, did: 1, hip: 1 };
        const SHORT_O = { o: 1, otter: 1, frog: 1, log: 1, hop: 1, drop: 1, on: 1, octopus: { 0: 1 } };
        const spec = SHORT_I[bare] ? 'i' : (SHORT_O[bare] ? 'o' : null);
        if (!spec) return null;
        if (spec === 'o' && SHORT_O[bare] && typeof SHORT_O[bare] === 'object') return SHORT_O[bare];
        const marks = {};
        for (let i = 0; i < bare.length; i++) if (bare[i] === spec) marks[i] = 1;
        return marks;
      }
    },
    /* Full uncut "Double It Up" for the Unit 1 floss lesson. On-screen lines use real letters. */
    u14: {
      src: 'audio/songs/u1_floss.mp3',
      cutEnd: null,
      title: 'Double it up',
      cover: { src: 'img/u14-song-cover.jpg', alt: 'Double It Up' },
      letters: ['ff', 'll', 'ss', 'zz'],
      pics: {
        hill: { src: 'img/u1pics/hill.webp', alt: 'hill' }
      },
      lyrics: [
        { text: 'Short vowel, then F, L, S, Z,', at: 9.40, pics: [] },
        { text: 'Double it up! (Double it up!)', at: 12.30, pics: [] },
        { text: 'At the end of a little word,', at: 14.18, pics: [] },
        { text: 'Double it up! (Double it up!)', at: 16.34, pics: [] },
        { text: 'A puff of wind, a hill so tall,', at: 18.92, pics: ['hill'] },
        { text: 'Puff has two Fs, hill has two Ls!', at: 21.36, pics: ['hill'] },
        { text: 'Kiss and mess and fuzz, you see,', at: 23.76, pics: [] },
        { text: 'Double it up, one, two, three!', at: 25.64, pics: [] },
        { text: 'English can be funny, that is true,', at: 28.04, pics: [] },
        { text: 'Some words break the rule, it\'s nothing new!', at: 32.38, pics: [] },
        { text: 'But most of the time, here\'s what you do...', at: 36.98, pics: [] },
        { text: 'F, L, S, Z, double it up!', at: 41.94, pics: [] },
        { text: 'Floss, floss, floss! Double it up!', at: 46.22, pics: [] }
      ],
      marks(tok) {
        /* Explicit floss words only. Highlight the double-letter ending, never a regex. */
        const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
        const FLOSS = { puff: 'ff', hill: 'll', kiss: 'ss', mess: 'ss', fuzz: 'zz', floss: 'ss' };
        const end = FLOSS[bare];
        if (!end) return null;
        const at = bare.length - 2;
        if (bare.slice(at) !== end) return null;
        const marks = {};
        marks[at] = 1;
        marks[at + 1] = 1;
        return marks;
      }
    },
    /* Full uncut "Pup in a Tub" for Lesson 1.3 short e and short u. Isolated sounds use /e/ and /u/. */
    u13: {
      src: 'audio/songs/u1_short_e_u.mp3',
      cutEnd: null,
      title: 'Pup in a Tub',
      cover: { src: 'foundation/img/objects/pup.jpg', alt: 'pup' },
      mouths: [
        { src: 'foundation/img/mouths/mouth_e.jpg', alt: 'Mouth for short e', letter: 'e' },
        { src: 'foundation/img/mouths/mouth_u_short.jpg', alt: 'Relaxed open mouth for short u', letter: 'u' }
      ],
      pics: {
        egg: { src: 'foundation/img/letters/e_egg.jpg', alt: 'egg' },
        pup: { src: 'foundation/img/objects/pup.jpg', alt: 'pup' },
        hen: { src: 'foundation/img/objects/hen.jpg', alt: 'hen' }
      },
      lyrics: [
        { text: '/e/, /e/, /e/! Like a wobbly egg!', at: 5.00, pics: ['egg'] },
        { text: '/u/, /u/, /u/! Like a big tug, ugh!', at: 10.02, pics: [] },
        { text: '/e/ for e, and /u/ for u,', at: 14.60, pics: [] },
        { text: 'Short /e/, short /u/, I hear you!', at: 18.64, pics: [] },
        { text: 'A pup in a tub got stuck in the mud, (/u/!)', at: 22.94, pics: ['pup'] },
        { text: 'Ted the hen said, "Get the net!" (/e/!)', at: 26.00, pics: ['hen'] },
        { text: 'Pup, tub, mud, (/u/, /u/, /u/!)', at: 27.98, pics: ['pup'] },
        { text: 'Ted, hen, net, (/e/, /e/, /e/!)', at: 30.56, pics: ['hen'] },
        { text: '/e/, /e/, /e/! /u/, /u/, /u/!', at: 32.96, pics: [] },
        { text: 'The pup got out, now that was fun!', at: 37.34, pics: ['pup'] }
      ],
      marks(tok) {
        const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
        const SHORT_E = { e: 1, egg: 1, ted: 1, hen: 1, get: 1, net: 1, said: 1, bed: 1, ed: 1 };
        const SHORT_U = { u: 1, tug: 1, pup: 1, tub: 1, stuck: 1, mud: 1, fun: 1, up: 1, us: 1, bug: 1, cup: 1 };
        const spec = SHORT_E[bare] ? 'e' : (SHORT_U[bare] ? 'u' : null);
        if (!spec) return null;
        const marks = {};
        for (let i = 0; i < bare.length; i++) if (bare[i] === spec) marks[i] = 1;
        return marks;
      }
    }
  };
  /* "Finish the sentence" (suffix units): a short sentence with a blank and 2 word choices (same base, different ending).
     The child reads. Only the direction is spoken; the sentence, the choices and the answer are not read aloud. */
  const FINISH_DIR = 'Read the sentence. Tap the word that fits.';
  function playFinish(ctx, F) {
    const L = ctx.L;
    const items = shuffle(F.items.map((x) => Object.assign({}, x))).slice(0, F.n || 8).map((x) => {
      const parts = String(x.text).split('___');
      const aft = parts[1] || ''; const pm = /^([.,!?]+)\s*/.exec(aft);
      return { answer: x.answer, before: parts[0] || '', after: pm ? aft.slice(pm[0].length) : aft, punct: pm ? pm[1] : '', choices: shuffle([x.answer].concat(x.choices.filter((w) => w !== x.answer))) };
    });
    const dir = F.prompt || FINISH_DIR;
    playRounds(ctx, {
      title: F.title || 'Finish the sentence', view: 'fill', items: items, cheer: 'small',
      instr() { return dir; },
      itemSay() { return Promise.resolve(false); },
      after() { return null; },
      hint() { return Promise.resolve(false); },
      hintText() { return 'Read the sentence again.'; },
      yesText() { return 'Yes!'; },
      render(item, status, hit) {
        const blank = h('span', { class: 'gt-blankwrap' }, h('span', { class: 'gt-blank' }, '\u00a0'), item.punct || '');
        const line = h('p', { class: 'u11t-line gt-sent gt-finishsent' }, wordNode(item.before.trim(), L, { sentence: true }), blank, wordNode(item.after.trim(), L, { sentence: true }));
        const row = choiceRow(L, item.choices, (w, b) => {
          if (w === item.answer) { const bl = line.querySelector('.gt-blank'); if (bl) { bl.textContent = w; bl.classList.add('is-in'); } }
          hit(w === item.answer, b);
        });
        return h('div', { class: 'u11t-card u11t-picsent gt-finish' }, h('p', { class: 'u11t-prompt gt-filldir' }, dir), line, row, status);
      }
    });
  }
  /* Isolated sounds for the tricky-e sort. Long o and the short vowels use audio/phonemes.
     Phonemes has no long a or long i clip, so those two use the existing audio/snd long-vowel clips. */
  const SOUND_CHOICE = {
    a: {
      long: { mark: 'ā', key: 'cake', pic: 'img/u5_c_cake.webp', clip: 'audio/snd/long_a.mp3', say: '/ā/' },
      tricky: { mark: 'ă', key: 'map', pic: 'img/u1pics/map.webp', clip: 'audio/phonemes/a.mp3', say: '/ă/' }
    },
    i: {
      long: { mark: 'ī', key: 'kite', pic: 'img/u5_c_kite.webp', clip: 'audio/snd/long_i.mp3', say: '/ī/' },
      tricky: { mark: 'ĭ', key: 'pig', pic: 'img/u1pics/pig.webp', clip: 'audio/phonemes/i.mp3', say: '/ĭ/' }
    },
    o: {
      long: { mark: 'ō', key: 'bone', pic: 'img/u5_c_bone.webp', clip: 'audio/phonemes/oh.mp3', say: '/ō/' },
      tricky: { mark: 'ŭ', key: 'up', pic: 'img/f0pics/up.webp', clip: 'audio/phonemes/u.mp3', say: '/ŭ/' }
    }
  };
  function soundSpec(L, word) {
    return L && L.soundSort ? L.soundSort[String(word).toLowerCase()] : null;
  }
  function soundWordNode(word) {
    const bare = String(word);
    const box = h('span', { class: 'gt-soundword' });
    const m = /^([^aeiou]*)([aeiou])([^aeiou]*)(e)$/i.exec(bare);
    if (!m) { box.textContent = bare; return box; }
    if (m[1]) box.append(h('span', null, m[1]));
    box.append(h('span', { class: 'gt-soundvowel' }, m[2]));
    if (m[3]) box.append(h('span', null, m[3]));
    box.append(h('span', { class: 'gt-soundlink', 'aria-hidden': 'true' }));
    box.append(h('span', { class: 'gt-sounde' }, m[4]));
    return box;
  }
  function soundYes(word, spec) {
    const choice = SOUND_CHOICE[spec.vowel][spec.heard === 'long' ? 'long' : 'tricky'];
    if (spec.heard === 'tricky') return 'Yes! In ' + word + ', ' + spec.vowel + ' says ' + choice.say + '. This e is tricky.';
    return 'Yes! In ' + word + ', ' + spec.vowel + ' says ' + choice.say + '.';
  }

  function playSort(ctx, list, title, cap) {
    const L = ctx.L;
    if (!L.bins || !list || !list.length) { ctx.next(); return; }
    const bins = L.bins.slice(0, 4);
    const yn = isYesNoBins(bins);
    const yes = yn ? yesBin(bins) : null;
    const no = yn ? noBin(bins) : null;
    const pat = yn ? cleanPat(yes.label) : '';
    const dir = yn ? ynDirection(L, pat) : sortPrompt(L);
    const sorted = list.filter((s) => bins.some((b) => b.id === s.bin));
    const soundMode = !!(L.soundSort && /Does the vowel say its name/.test(L.sortPrompt || ''));
    const items = (L.sortKeep ? sorted : shuffle(sorted)).slice(0, cap || sorted.length).map((s) => ({
      answer: soundMode ? (s.bin === 'name' ? 'long' : 'tricky') : s.bin,
      word: s.word
    }));
    let shown = 0;
    playRounds(ctx, {
      title: title || 'Sort', view: yn ? 'yesno' : 'sort', items: items,
      instr() { return dir; },
      itemSay() { return Promise.resolve(true); },
      after(item) { return sayText(item.word); },
      hint(item) { return cueWord(item.word); },
      hintText(item) { return soundMode ? '\u00a0' : item.word; },
      yesText(item) {
        const spec = soundMode ? soundSpec(L, item.word) : null;
        return spec ? soundYes(item.word, spec) : item.word;
      },
      render(item, status, hit, first) {
        const prompt = first ? dir : (SHORT_PROMPTS[shown++ % SHORT_PROMPTS.length] || '');
        const wordBtn = IR.wordBoxes([item.word], { node: (w) => soundMode ? soundWordNode(w) : wordNode(w, L, { plain: true }), onTap: (w) => { Snd.stop(); sayText(w); } });
        const wordEl = wordBtn.querySelector('.ir-wordbox');
        if (wordEl) wordEl.classList.add('gt-sortword', 'u11t-sortword', 'gt-plainword');
        const revealWord = () => { if (wordEl) wordEl.replaceChildren(soundMode ? soundWordNode(item.word) : wordNode(item.word, L)); };
        let row;
        if (soundMode) {
          const spec = soundSpec(L, item.word) || { vowel: 'o', heard: item.answer };
          const pair = SOUND_CHOICE[spec.vowel] || SOUND_CHOICE.o;
          row = h('div', { class: 'gt-bins gt-soundbins ir-wordrow' });
          shuffle(['long', 'tricky']).forEach((id, n) => {
            const choice = pair[id];
            const b = h('button', {
              class: 'u11t-choice gt-bin gt-soundbtn ir-wordbox', type: 'button', 'data-w': id,
              'aria-label': (n + 1) + '. ' + choice.mark + ' as in ' + choice.key
            }, badge(n + 1),
              h('span', { class: 'gt-soundmark' }, choice.mark),
              choice.pic ? h('img', { class: 'gt-soundpic', src: choice.pic, alt: '' }) : null,
              h('span', { class: 'gt-soundkey' }, choice.key));
            b.addEventListener('click', () => {
              Snd.stop();
              Snd.play(choice.clip);
              if (id === item.answer) revealWord();
              hit(id === item.answer, b);
            });
            row.append(b);
          });
        } else if (yn) {
          row = h('div', { class: 'u11t-yn gt-yn' });
          const noBtn = h('button', { class: 'u11t-no gt-nobtn', type: 'button', 'data-w': no.id, 'aria-label': 'No' }, 'No');
          const yesBtn = h('button', { class: 'u11t-yes gt-yesbtn', type: 'button', 'data-w': yes.id, 'aria-label': pat }, pat);
          noBtn.addEventListener('click', () => { Snd.stop(); if (no.id !== item.answer) sayText(item.word); if (no.id === item.answer) revealWord(); hit(no.id === item.answer, noBtn); });
          yesBtn.addEventListener('click', () => { Snd.stop(); if (yes.id !== item.answer) sayText(item.word); if (yes.id === item.answer) revealWord(); hit(yes.id === item.answer, yesBtn); });
          row.append(noBtn, yesBtn);
        } else {
          row = h('div', { class: 'gt-bins ir-wordrow' });
          shuffle(bins.slice()).forEach((bn, n) => {
            const cue = binCue(bn);
            const b = h('button', { class: 'u11t-choice gt-bin ir-wordbox', type: 'button', 'data-w': bn.id, 'aria-label': (n + 1) + '. ' + bn.label + (cue ? ', ' + cue.text : '') }, badge(n + 1), h('span', { class: 'gt-binlab' }, bn.label), cue ? cueLine(cue) : null);
            b.addEventListener('click', () => {
              Snd.stop();
              if (/^[aeiou]$/.test(String(bn.id)) && L.sortPrompt && /vowel says its name/.test(L.sortPrompt)) {
                Snd.play('audio/phonemes/' + (bn.id === 'o' ? 'oh' : bn.id) + '.mp3');
              }
              if (bn.id !== item.answer) sayText(item.word);
              if (bn.id === item.answer) revealWord();
              hit(bn.id === item.answer, b);
            });
            row.append(b);
          });
        }
        return h('div', { class: 'u11t-card gt-sortcard' },
          h('div', { class: 'u11t-ask' }, speakerBtn(() => { Snd.stop(); return sayText(item.word); }, 'Hear the word'), prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null),
          wordBtn, row, status);
      }
    });
  }
  function changePartInfo(from, to, L) {
    const a = String(from).toLowerCase();
    const b = String(to).toLowerCase();
    const focus = ((L && L.focus) || []).slice().sort((x, y) => y.length - x.length);
    for (const f of focus) {
      const said = f === 'ed' ? 'e d' : f === 'ing' ? 'i n g' : f === 'es' ? 'e s' : f.split('').join(' ');
      if (b === a + f) return { part: 'end', toWhat: said, spanFrom: [a.length, a.length], spanTo: [b.length - f.length, b.length] };
      if (a === b + f) return { part: 'end', toWhat: 'no ' + said, spanFrom: [a.length - f.length, a.length], spanTo: [b.length, b.length] };
    }
    if (a.length === b.length) {
      let i = 0, j = a.length - 1;
      while (i < a.length && a[i] === b[i]) i++;
      while (j >= i && a[j] === b[j]) j--;
      if (i === 0) return { part: 'beginning', toWhat: b.slice(0, j + 1), spanFrom: [0, j + 1], spanTo: [0, j + 1] };
      if (j === a.length - 1) return { part: 'end', toWhat: b.slice(i), spanFrom: [i, a.length], spanTo: [i, b.length] };
      return { part: 'middle', toWhat: b.slice(i, j + 1), spanFrom: [i, j + 1], spanTo: [i, j + 1] };
    }
    if (Math.abs(a.length - b.length) === 1) {
      const [s1, l1] = a.length < b.length ? [a, b] : [b, a];
      let at = 0;
      for (; at < l1.length; at++) if (l1.slice(0, at) + l1.slice(at + 1) === s1) break;
      const part = at === 0 ? 'beginning' : (at >= s1.length ? 'end' : 'middle');
      return { part: part, toWhat: a.length < b.length ? l1[at] : 'no ' + l1[at], spanFrom: [Math.min(at, a.length), Math.min(at + (a.length > b.length ? 1 : 0), a.length)], spanTo: [Math.min(at, b.length), Math.min(at + (b.length > a.length ? 1 : 0), b.length)] };
    }
    return { part: 'end', toWhat: '', spanFrom: [0, a.length], spanTo: [0, b.length] };
  }
  function changeItems(L) {
    if (L.changes && L.changes.length) {
      return L.changes.slice(0, 5).map((c) => Object.assign({}, changePartInfo(c.from, c.to, L), c, { from: c.from, answer: c.to }));
    }
    return chainPairs(L).slice(0, 5).map((p) => Object.assign({ from: p.from, answer: p.answer, pool: p.pool }, changePartInfo(p.from, p.answer, L)));
  }
  function changePrompt(item) {
    return 'This is ' + item.from + '. Change the ' + item.part + (item.toWhat ? ' to ' + item.toWhat : '') + '.';
  }
  function changeDemoLine(item) {
    return 'This is ' + item.from + '. Change the ' + item.part + '. Now it says ' + item.answer + '.';
  }
  function changeHintLine(item) {
    return 'Look at the ' + item.part + ' of ' + item.from + (item.toWhat ? '. Change it to ' + item.toWhat + '.' : '.');
  }
  function markSpan(word, span, cls) {
    const s = String(word);
    const a = (span && span[0]) || 0;
    const b = (span && span[1] != null) ? span[1] : s.length;
    if (b <= a) return [s, h('span', { class: (cls || 'gt-changebox') + ' gt-changeend', 'aria-hidden': 'true' }, '\u00a0')];
    return [s.slice(0, a), h('span', { class: cls || 'gt-changebox' }, s.slice(a, b)), s.slice(b)];
  }

  /* Units 7 to 12 chants still live on the older lesson data. Other lessons use IR_STOP1_CHANTS. */
  function chantPack(L) {
    if (L.chant && L.chant.length) return { lines: L.chant, pics: null };
    const extra = window.IR_STOP1_CHANTS && IR_STOP1_CHANTS[L.key];
    if (extra && extra.lines && extra.lines.length) return extra;
    const packs = [window.IR_DATA_U789, window.IR_DATA_U1012];
    for (let p = 0; p < packs.length; p++) {
      const lessons = packs[p] && packs[p].lessons;
      if (!lessons) continue;
      for (let i = 0; i < lessons.length; i++) {
        if (lessons[i].key === L.key && lessons[i].chant && lessons[i].chant.length) return { lines: lessons[i].chant, pics: null };
      }
    }
    return { lines: [], pics: null };
  }
  function chantOf(L) { return chantPack(L).lines || []; }
  const PLAY = {
    /* Lesson 1.2 short i and o song: real letters on screen, not the phonetic spellings Suno sang. */
    song(ctx) {
      const key = ctx.L && ctx.L.key;
      const SONGS = INLINE_SONGS;
      const cfg = SONGS[key] || SONG_REGISTRY[key];
      if (!cfg) return;
      const SONG_SRC = cfg.src;
      const CUT_END = cfg.cutEnd == null ? Infinity : cfg.cutEnd;
      const LYRICS = (cfg.lyrics || []).filter((row) => (row.at || 0) < CUT_END);
      const SONG_PICS = cfg.pics || {};
      function lyricBits(text) {
        const box = h('span', { class: 'u11t-lyricin' });
        String(text).split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { box.append(tok); return; }
          const word = h('span', { class: 'u11t-lw' });
          const slash = /\/(?:[a-z\u0101\u0113\u012b\u014d\u016b\u0103\u012d\u016d]{1,3})\//g;
          let last = 0;
          let m;
          let hadSlash = false;
          while ((m = slash.exec(tok))) {
            hadSlash = true;
            if (m.index > last) word.append(tok.slice(last, m.index));
            word.append(h('span', { class: 'u11t-aa u11t-sound', style: 'color:' + FOCUS }, m[0]));
            last = m.index + m[0].length;
          }
          if (hadSlash) {
            if (last < tok.length) word.append(tok.slice(last));
            box.append(word);
            return;
          }
          const marks = cfg.marks(tok);
          if (!marks) { word.append(tok); box.append(word); return; }
          let buf = '';
          let hit = false;
          let li = 0;
          function flush() {
            if (!buf) return;
            if (hit) word.append(h('span', { class: 'u11t-aa', style: 'color:' + FOCUS }, buf));
            else word.append(buf);
            buf = '';
          }
          for (let i = 0; i < tok.length; i++) {
            const isLetter = /[A-Za-z]/.test(tok[i]);
            const next = !!(isLetter && marks[li]);
            if (buf && next !== hit) flush();
            hit = next;
            buf += tok[i];
            if (isLetter) li++;
          }
          flush();
          box.append(word);
        });
        return box;
      }
      const view = shell(ctx.app, ctx.L, {
        title: cfg.title, view: 'song', count: '', alwaysNext: true,
        onNext() { ctx.next(); },
        onBack() { ctx.prev(); }
      });
      /* No song file yet: never request one, show the lyrics and say the song is coming. */
      const audio = SONG_SRC ? new Audio(SONG_SRC) : new Audio();
      if (SONG_SRC) audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      let available = !!SONG_SRC;
      let playing = false;
      const origStop = Snd.stop.bind(Snd);
      let hooked = true;
      function haltSong() {
        playing = false;
        try { audio.pause(); } catch (e) { /* */ }
        syncPlayBtn();
      }
      Snd.stop = function (internal) { haltSong(); return origStop(internal); };
      function unhook() {
        if (!hooked) return;
        hooked = false;
        haltSong();
        try { audio.removeAttribute('src'); audio.load(); } catch (e) { /* */ }
        Snd.stop = origStop;
      }
      const watch = setInterval(function () {
        if (!view.scr.ok()) { clearInterval(watch); unhook(); }
      }, 300);
      const playBtn = h('button', { class: 'u11t-songplay', type: 'button', 'aria-label': 'Play song' }, icon('play'));
      const status = h('p', { class: 'u11t-songstatus' }, SONG_SRC ? '' : 'Song coming soon.');
      const lyricBox = h('div', { class: 'u11t-lyrics', 'aria-live': 'polite' });
      const lyricScroll = h('div', { class: 'u11t-lyricsscroll' });
      lyricBox.append(lyricScroll);
      /* Pictures live in their own row above the lyrics (never on top of them). While the song plays the row
         shows only the pictures for the line being sung, three at most; the next group replaces them and
         finished lines clear. Before play and after the song the row is hidden and the full lyrics show. */
      const HAS_PICS = Object.keys(SONG_PICS).length > 0;
      const picRow = h('div', { class: 'u11t-songpics', hidden: true, 'aria-hidden': 'true' });
      let picKey = '';
      let mode = 'list';
      function picsFor(i) {
        const row = LYRICS[i];
        const ids = ((row && row.pics) || []).filter((id) => SONG_PICS[id]);
        if (ids.length <= 3) return ids;
        /* More than three words in one line: first three, then the last three as the line goes on. */
        const start = row.at || 0;
        const end = LYRICS[i + 1] ? LYRICS[i + 1].at : (audio.duration || start + 4);
        const frac = end > start ? ((audio.currentTime || 0) - start) / (end - start) : 0;
        return frac < 0.5 ? ids.slice(0, 3) : ids.slice(-3);
      }
      function showPics(ids) {
        const key = (ids || []).join('|');
        if (key === picKey) return;
        picKey = key;
        picRow.textContent = '';
        (ids || []).slice(0, 3).forEach((id) => {
          const p = SONG_PICS[id];
          if (!p) return;
          picRow.append(h('div', { class: 'u11t-songpic is-pop' },
            h('img', { src: p.src, alt: p.alt }),
            h('p', null, lyricBits(id))));
        });
        picRow.classList.toggle('is-in', !!(ids && ids.length));
      }
      function setMode(m) {
        mode = m;
        lyricBox.classList.toggle('is-focus', m === 'focus');
        lyricBox.classList.toggle('is-list', m !== 'focus');
        picRow.hidden = !(m === 'focus' && HAS_PICS);
        if (m !== 'focus') showPics([]);
      }
      LYRICS.forEach((row, i) => {
        lyricScroll.append(h('p', { class: 'u11t-lyric', 'data-i': String(i) }, lyricBits(row.text)));
      });
      setMode('list');
      function syncPlayBtn() {
        playBtn.innerHTML = '';
        playBtn.append(icon(playing ? 'pause' : 'play'));
        playBtn.setAttribute('aria-label', playing ? 'Pause song' : 'Play song');
        playBtn.classList.toggle('is-on', playing);
        playBtn.disabled = !available;
      }
      /* Focus mode: only the line being sung and the next lines show (CSS reads these classes), so
         finished lines are gone and the words always have room. List mode shows every line. */
      function paint(i) {
        if (mode !== 'focus') setMode('focus');
        lyricBox.scrollTop = 0;
        lyricBox.querySelectorAll('.u11t-lyric').forEach((el, n) => {
          const d = n - i;
          el.classList.toggle('is-on', d === 0);
          el.classList.toggle('is-p1', d === -1);
          for (let k = 1; k <= 4; k++) el.classList.toggle('is-n' + k, d === k);
        });
        if (HAS_PICS) showPics(picsFor(i));
        fitLines();
      }
      /* Drop any upcoming (or dim past) line that would not fully fit, so a line is never cut in half. */
      function fitLines() {
        if (!lyricBox.classList.contains('is-focus')) return;
        const lines = Array.from(lyricBox.querySelectorAll('.u11t-lyric'));
        lines.forEach((el) => el.classList.remove('is-cut'));
        const room = lyricBox.getBoundingClientRect().bottom;
        lines.forEach((el) => {
          if (el.classList.contains('is-on') || getComputedStyle(el).display === 'none') return;
          if (el.getBoundingClientRect().bottom > room + 0.5) el.classList.add('is-cut');
        });
      }
      /* List mode shows every line, scaled so the last line stays above the buttons (and scrolls cleanly if still tall). */
      function fitList() {
        if (!view.scr.ok() || !lyricBox.classList.contains('is-list')) { lyricBox.style.removeProperty('--lyric'); return; }
        const nav = view.screen && view.screen.querySelector('.u11t-nav');
        const top = lyricBox.getBoundingClientRect().top;
        const limit = nav ? nav.getBoundingClientRect().top : window.innerHeight;
        const room = Math.max(64, Math.floor(limit - top - 14));
        lyricBox.style.maxHeight = room + 'px';
        lyricBox.style.overflowX = 'hidden';
        lyricBox.style.overflowY = 'hidden';
        lyricBox.style.paddingBottom = '0px';
        const lines = lyricScroll.querySelectorAll('.u11t-lyric');
        const apply = (px) => { lines.forEach((el) => { el.style.fontSize = px + 'px'; el.style.lineHeight = '1.16'; el.style.padding = '0'; }); };
        let px = Math.min(window.innerWidth < 720 ? 17 : 22, Math.max(12, Math.floor(room / 11)));
        apply(px);
        let guard = 0;
        while (lyricScroll.scrollHeight > room - 2 && px > 12 && guard++ < 24) {
          px -= 1;
          apply(px);
        }
        if (lyricScroll.scrollHeight > room - 2) {
          lyricBox.style.overflowY = 'auto';
          lyricBox.style.paddingBottom = '14px';
        }
      }
      const onSongResize = () => { if (!view.scr.ok()) { window.removeEventListener('resize', onSongResize); return; } fitList(); };
      window.addEventListener('resize', onSongResize);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (view.scr.ok()) fitList(); });
      function showAllLyrics() {
        setMode('list');
        lyricBox.querySelectorAll('.u11t-lyric').forEach((el) => {
          el.classList.remove('is-on', 'is-p1', 'is-n1', 'is-n2', 'is-n3', 'is-n4');
        });
        lyricBox.scrollTop = 0;
        fitList();
        requestAnimationFrame(() => { if (view.scr.ok()) fitList(); });
      }
      function lineAt() {
        const tm = audio.currentTime || 0;
        let i = 0;
        for (let n = 0; n < LYRICS.length; n++) if ((LYRICS[n].at || 0) <= tm) i = n;
        return i;
      }
      audio.addEventListener('timeupdate', () => { if (view.scr.ok() && playing) paint(lineAt()); });
      audio.addEventListener('ended', () => {
        playing = false;
        showAllLyrics();
        syncPlayBtn();
        markSongEnded();
        if (view.scr.ok()) view.glowNext();
        if (view.scr.ok() && IR.songShowEnd) IR.songShowEnd(key);
      });
      audio.addEventListener('error', () => {
        available = false;
        playing = false;
        showAllLyrics();
        status.textContent = 'The song file is not in the app yet.';
        syncPlayBtn();
        if (view.scr.ok()) view.glowNext();
      });
      function startSong() {
        if (!available || !view.scr.ok()) return Promise.resolve(false);
        Snd.stop();
        if (Snd.hideFallback) Snd.hideFallback();
        Snd.unlocked = true;
        const p = audio.play();
        playing = true;
        syncPlayBtn();
        status.textContent = '';
        paint(lineAt());
        if (p && p.then) {
          return p.then(() => true, () => {
            playing = false;
            available = audio.error ? false : available;
            if (!available) status.textContent = 'The song file is not in the app yet.';
            if (!available) showAllLyrics();
            syncPlayBtn();
            return false;
          });
        }
        return Promise.resolve(true);
      }
      playBtn.addEventListener('click', () => {
        if (!available) return;
        if (playing) { haltSong(); return; }
        startSong();
      });
      view.setReplay(() => {
        if (!available) return Promise.resolve(false);
        try { audio.currentTime = 0; } catch (e) { /* */ }
        paint(0);
        return startSong();
      });
      view.setNext(() => { holdAfterSong(); unhook(); ctx.next(); });
      view.setBack(() => { unhook(); ctx.prev(); });
      view.screen._irSongAudio = audio;
      const headKids = [];
      (cfg.mouths || []).forEach((m) => {
        headKids.push(h('img', { class: 'u11t-mouth', src: m.src, alt: m.alt }));
        if (m.letter) headKids.push(h('span', { class: 'u11t-letter' }, m.letter));
      });
      if (cfg.letters && cfg.letters.length) {
        headKids.push(h('span', { class: 'u11t-pairs', 'aria-label': cfg.letters.join(' ') },
          ...cfg.letters.map((ch) => h('span', { class: 'u11t-letter u11t-pair' }, ch))));
      }
      if (cfg.cover) headKids.push(h('img', { class: 'u11t-cover', src: cfg.cover.src, alt: cfg.cover.alt }));
      view.stage.append(h('div', { class: 'u11t-card u11t-song' },
        h('div', { class: 'u11t-songhead' }, ...headKids),
        playBtn, status, picRow, lyricBox));
      syncPlayBtn();
      if (IR.songAttach) IR.songAttach(view, key);
      if (window.ResizeObserver) new ResizeObserver(() => { if (view.scr.ok()) { fitLines(); fitList(); } }).observe(lyricBox);
      requestAnimationFrame(() => { if (view.scr.ok()) fitList(); });
    },
    where(ctx) {
      const key = ctx.L && ctx.L.key;
      if ((key === 'u12' || key === 'u13') && IR.spellSwap && IR.spellSwap.play(ctx, 'build')) return;
      const WHERE = {
        u12: {
          pics: {
            octopus: 'foundation/img/letters/o_ollie_octopus.jpg',
            pig: 'img/u1pics/pig.webp',
            frog: 'img/u2pics/frog.webp',
            log: 'foundation/img/objects/log.jpg'
          },
          items: [
            { word: 'itch', pos: 'beginning', sound: 'i' },
            { word: 'igloo', pos: 'beginning', sound: 'i' },
            { word: 'octopus', pos: 'beginning', sound: 'o', pic: 'octopus' },
            { word: 'otter', pos: 'beginning', sound: 'o' },
            { word: 'pig', pos: 'middle', sound: 'i', pic: 'pig' },
            { word: 'frog', pos: 'middle', sound: 'o', pic: 'frog' }
          ],
          promptSay(sound) {
            return sound === 'i'
              ? 'Where is the ih sound? Beginning, middle, or end?'
              : 'Where is the ah sound? Beginning, middle, or end?';
          }
        },
        u13: {
          pics: {
            egg: 'foundation/img/letters/e_egg.jpg',
            bed: 'foundation/img/objects/bed.jpg',
            hen: 'foundation/img/objects/hen.jpg'
          },
          items: [
            { word: 'egg', pos: 'beginning', sound: 'e', pic: 'egg' },
            { word: 'Ed', pos: 'beginning', sound: 'e' },
            { word: 'up', pos: 'beginning', sound: 'u' },
            { word: 'bed', pos: 'middle', sound: 'e', pic: 'bed' },
            { word: 'bug', pos: 'middle', sound: 'u' },
            { word: 'mud', pos: 'middle', sound: 'u' }
          ],
          promptSay(sound) {
            return sound === 'e'
              ? 'Where is the short e sound, as in bed? Beginning, middle, or end?'
              : 'Where is the short u sound, as in mud? Beginning, middle, or end?';
          }
        }
      };
      const game = WHERE[key];
      if (!game) return;
      const WHERE_PICS = game.pics;
      const items = shuffle(game.items.slice());
      const view = shell(ctx.app, ctx.L, {
        title: 'Where is the sound?', view: 'where', count: '',
        onNext() { ctx.next(); },
        onBack() { ctx.prev(); }
      });
      let i = 0;
      let locked = false;
      function posIcon(place) {
        const marks = ['beginning', 'middle', 'end'];
        const row = h('span', { class: 'u11t-posicon', 'aria-hidden': 'true' });
        marks.forEach((m) => row.append(h('i', { class: 'u11t-posbox' + (m === place ? ' is-on' : '') })));
        return row;
      }
      function goOn() {
        if (!view.scr.ok()) return;
        i++;
        if (i >= items.length) ctx.next();
        else round();
      }
      function promptLine(sound) {
        return 'Where is the ' + sound + ' sound?';
      }
      /* Spoken prompts use ih / ah / eh / uh so the voice does not say the letter names. */
      function promptSay(sound) { return game.promptSay(sound); }
      function highlightWord(w, sound) {
        const box = h('span', { class: 'u11t-wd' });
        const s = String(w);
        let buf = '';
        let hit = false;
        function flush() {
          if (!buf) return;
          if (hit) box.append(h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, buf));
          else box.append(buf);
          buf = '';
        }
        for (let n = 0; n < s.length; n++) {
          const next = s[n].toLowerCase() === sound;
          if (buf && next !== hit) flush();
          hit = next;
          buf += s[n];
        }
        flush();
        return box;
      }
      function round() {
        if (!view.scr.ok()) return;
        if (i >= items.length) { ctx.next(); return; }
        locked = false;
        const item = items[i];
        const first = i === 0;
        view.setCount((i + 1) + ' of ' + items.length);
        view.stage.innerHTML = '';
        view.setNext(goOn);
        view.setBack(() => { if (i > 0) { i--; round(); } else ctx.prev(); });
        const status = h('p', { class: 'u11t-status' }, '\u00a0');
        const places = ['beginning', 'middle', 'end'];
        const row = h('div', { class: 'u11t-choices u11t-wherechoices' });
        places.forEach((place, n) => {
          const b = h('button', {
            class: 'u11t-choice u11t-wherebtn', type: 'button',
            'data-n': String(n + 1), 'data-w': place,
            'aria-label': (n + 1) + '. ' + place
          }, badge(n + 1), posIcon(place), h('span', { class: 'u11t-wherelabel' }, place.charAt(0).toUpperCase() + place.slice(1)));
          b.addEventListener('click', () => hit(place === item.pos, b));
          row.append(b);
        });
        const pic = item.pic && WHERE_PICS[item.pic] ? h('img', { class: 'u11t-pic u11t-wherepic', src: WHERE_PICS[item.pic], alt: item.word }) : null;
        const prompt = h('p', { class: 'u11t-prompt' }, 'Where is the ', h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, item.sound), ' sound?');
        view.stage.append(h('div', { class: 'u11t-card u11t-where' },
          pic,
          h('p', { class: 'u11t-line' }, highlightWord(item.word, item.sound)),
          h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.word), 'Hear the word'), prompt),
          row, status));
        function hit(ok, btn) {
          if (locked) return;
          if (!ok) {
            locked = true;
            const rightBtn = view.stage.querySelector('[data-w="' + item.pos + '"]');
            if (rightBtn) rightBtn.classList.add('right');
            status.textContent = item.pos.charAt(0).toUpperCase() + item.pos.slice(1);
            const release = () => { if (view.scr.ok()) { locked = false; } };
            view.setReplay(() => sayText(item.word));
            whenDone(sayText(item.word), 2500).then(release);
            return;
          }
          locked = true;
          if (btn) btn.classList.add('right');
          cheerBuddy(view.screen);
          status.textContent = 'Yes. ' + item.pos;
          goAfterRight(view, goOn, sayText(item.word));
        }
        const playWord = () => sayText(item.word);
        view.setReplay(playWord);
        if (first) waitAfterSong(() => {
          if (!view.scr.ok()) return;
          whenDone(sayText(promptSay(item.sound)), 3500).then(() => { if (view.scr.ok()) playWord(); });
        });
        else playWord();
      }
      round();
    },

    /* Lesson 4.1 ear games (phonemic awareness, no reading): pictures and sounds only.
       Do you hear /ng/? then Blend the sounds. Directions play on the first question only. */
    nghear(ctx) {
      const L = ctx.L;
      if (IR.spellSwap && IR.spellSwap.play(ctx, 'sort')) return;
      const PICS = {
        king: 'img/u4pics/king.webp', ring: 'img/u4pics/ring.webp', wing: 'img/u4pics/wing.webp', swing: 'img/u4pics/swing.webp', sing: 'img/u4pics/sing.webp',
        pin: 'foundation/img/story/single-pin.jpg', sun: 'foundation/img/objects/sun.jpg', pig: 'img/u1pics/pig.webp', cat: 'img/u1pics/cat.webp'
      };
      const items = shuffle(['king', 'ring', 'wing', 'swing'].map((w) => ({ word: w, answer: 'yes' }))
        .concat(['pin', 'sun', 'pig', 'cat'].map((w) => ({ word: w, answer: 'no' }))));
      const NG = 'audio/ng.mp3';
      const intro = () => sayText(NGHEAR_LINE).then(() => Snd.play(NG));
      playRounds(ctx, {
        title: 'Sound check: yes or no', view: 'nghear', items: items,
        speak(item, first) {
          if (first) return intro().then(() => (IR.sleep ? IR.sleep(150) : null)).then(() => sayText(item.word));
          return sayText(item.word);
        },
        after(item) { return sayText(item.word); },
        hint(item) { return cueWord(item.word); },
        hintText(item) { return item.answer === 'yes' ? 'Yes, ' + item.word + ' has /ng/.' : 'No /ng/ in ' + item.word + '.'; },
        yesText(item) { return item.answer === 'yes' ? 'Yes! ' + item.word : 'Right, no /ng/ in ' + item.word + '.'; },
        render(item, status, hit) {
          const yes = h('button', { class: 'u11t-yes', type: 'button', 'data-w': 'yes', 'aria-label': '1. Yes' }, badge(1), 'Yes');
          const no = h('button', { class: 'u11t-no', type: 'button', 'data-w': 'no', 'aria-label': '2. No' }, badge(2), 'No');
          yes.addEventListener('click', () => hit(item.answer === 'yes', yes));
          no.addEventListener('click', () => hit(item.answer === 'no', no));
          return h('div', { class: 'u11t-card gt-earcard' },
            h('img', { class: 'u11t-pic u11t-bigpic gt-earpic', src: PICS[item.word], alt: item.word }),
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.word), 'Hear the word'),
              h('p', { class: 'u11t-prompt' }, 'Do you hear ', h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, '/ng/'), '?')),
            h('div', { class: 'u11t-yn' }, yes, no));
        }
      });
    },
    ngblend(ctx) {
      const PICS = {
        king: 'img/u4pics/king.webp', sing: 'img/u4pics/sing.webp',
        sun: 'foundation/img/objects/sun.jpg', pin: 'foundation/img/story/single-pin.jpg'
      };
      const PH = (x) => (x === 'ng' ? 'audio/ng.mp3' : 'audio/phonemes/' + x + '.mp3');
      const ROUNDS = [
        { answer: 'king', sounds: ['k', 'i', 'ng'], choices: ['king', 'sing', 'pin'] },
        { answer: 'sun', sounds: ['s', 'u', 'n'], choices: ['sun', 'sing', 'pin'] },
        { answer: 'sing', sounds: ['s', 'i', 'ng'], choices: ['sing', 'king', 'sun'] },
        { answer: 'pin', sounds: ['p', 'i', 'n'], choices: ['pin', 'king', 'sun'] }
      ].map((r) => Object.assign({}, r, { choices: shuffle(r.choices.slice()) }));
      let dotsEl = null;
      function sayParts(item) {
        const dots = dotsEl ? Array.from(dotsEl.children) : [];
        dots.forEach((d) => d.classList.remove('is-on'));
        let p = Promise.resolve();
        item.sounds.forEach((x, n) => {
          p = p.then(() => {
            if (dots[n]) dots[n].classList.add('is-on');
            return whenDone(Snd.play(PH(x)), 1400);
          }).then(() => (IR.sleep ? IR.sleep(150) : null));
        });
        return p;
      }
      playRounds(ctx, {
        title: 'Blend and find', view: 'ngblend', items: ROUNDS,
        speak(item, first) {
          if (first) return sayText(BLEND_LINE).then(() => sayParts(item));
          return sayParts(item);
        },
        after(item) { return sayText(item.answer); },
        hint(item) { return sayParts(item).then(() => sayText(item.answer)); },
        hintText(item) { return item.answer; },
        yesText(item) { return 'Yes! ' + item.answer; },
        render(item, status, hit) {
          dotsEl = h('div', { class: 'gt-sounddots', 'aria-hidden': 'true' }, ...item.sounds.map(() => h('i', { class: 'gt-sounddot' })));
          const row = h('div', { class: 'u11t-choices u11t-sort u11t-askrow gt-picrow' });
          item.choices.forEach((w, n) => {
            const b = h('button', { class: 'u11t-choice u11t-sortbtn gt-picchoice', type: 'button', 'data-n': String(n + 1), 'data-w': w, 'aria-label': (n + 1) + '. ' + w },
              badge(n + 1), h('img', { class: 'u11t-pic', src: PICS[w], alt: '' }));
            b.addEventListener('click', () => hit(w === item.answer, b));
            row.append(b);
          });
          return h('div', { class: 'u11t-card gt-earcard' },
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayParts(item), 'Hear the sounds again'), h('p', { class: 'u11t-prompt' }, 'Blend the sounds. Tap the picture.')),
            dotsEl, row);
        }
      });
    },

    /* Word on the screen, pictures to tap. The full direction plays once. */
    picmatch(ctx) {
      const L = ctx.L;
      const rounds = (L.picmatch || []).filter((r) => r && r.answer && actSrc(r.answer));
      if (rounds.length < 2) { ctx.next(); return; }
      const items = rounds.slice(0, 6).map((r) => Object.assign({}, r, { choices: shuffle(r.choices.slice()) }));
      const full = 'Pick the picture that matches the word.';
      let shown = 0;
      playRounds(ctx, {
        title: 'Pick the picture', view: 'pa-pick', items: items, cheer: 'small',
        instr() { return full; },
        itemSay() { return Promise.resolve(true); },
        after(item) { return sayText(item.answer); },
        hint(item) { return cueWord(item.answer); },
        hintText(item) { return item.answer; },
        yesText(item) { return item.answer; },
        render(item, status, hit, first) {
          const prompt = first ? full : shortPrompt(shown++);
          const row = h('div', { class: 'u11t-choices u11t-sort u11t-askrow gt-picrow' });
          item.choices.forEach((w, n) => {
            const src = actSrc(w);
            const b = h('button', { class: 'u11t-choice u11t-sortbtn gt-picchoice', type: 'button', 'data-n': String(n + 1), 'data-w': w, 'aria-label': (n + 1) + '. ' + w },
              badge(n + 1), src ? h('img', { class: 'u11t-pic', src: src, alt: w }) : h('span', null, w));
            b.addEventListener('click', () => { Snd.stop(); if (w !== item.answer) sayText(w); hit(w === item.answer, b); });
            row.append(b);
          });
          const word = IR.wordBoxes([item.answer], {
            node: (w) => wordNode(w, L),
            onTap: (w) => { Snd.stop(); sayText(w); }
          });
          return h('div', { class: 'u11t-card gt-earcard' },
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.answer), 'Hear the word'), prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null),
            word, row);
        }
      });
    },
    pa1(ctx) { paGame(ctx, (ctx.L.pa || [])[0]); },
    pa2(ctx) { paGame(ctx, (ctx.L.pa || [])[1]); },

    meet(ctx) {
      const L = ctx.L;
      /* IR-139 prototype: Unit 14 Lesson 1 Stop 1 is a Frill and Zip Mission Comic (js/comic_u141.js). */
      /* IR-149 prototype: Unit 14 Lesson 1 Stop 1 is the Direct Instruction board (js/stop1_direct.js). */
      if (L.key === 'u141' && IR.stop1Direct && IR.stop1Direct.has('u141')) { IR.stop1Direct.open(ctx, 'u141'); return; }
      if (IR.stop1Direct && IR.stop1Direct.has(L.key)) { IR.stop1Direct.open(ctx, L.key); return; }
      if (L.key === 'u141' && IR.u141Comic) { IR.u141Comic(ctx); return; }
      /* IR-142: Units 2 to 5 Lesson 1 Stop 1 is a Frill and Zip Mission Comic (js/mission_comics.js). */
      if (IR.missionComics && IR.missionComics.has(L.key) && /^u[2-5]1$/.test(L.key)) { IR.missionComics.open(ctx, L.key); return; }
      const pack = chantPack(L);
      const chant = pack.lines || [];
      const chantPics = pack.pics || null;
      let k = 0;
      let raDone = false;
      function show() {
        if (k >= L.meet.length + chant.length) {
          /* IR-132: Kid Mode read-aloud mic check on the Stop 1 example words. */
          const raWords = readAloudWords(L);
          if (!raDone && raWords.length && IR.readAloud && IR.readAloud.enabled()) {
            raDone = true;
            const view = shell(ctx.app, L, {
              title: stopName(L, 0), view: 'readaloud', count: '',
              onNext() { ctx.next(); }, onBack() { k = Math.max(0, L.meet.length + chant.length - 1); show(); }
            });
            IR.readAloud.step(view, raWords, () => ctx.next());
            return;
          }
          ctx.next(); return;
        }
        if (k >= L.meet.length) { showChant(k - L.meet.length); return; }
        const m = L.meet[k];
        const view = shell(ctx.app, L, {
          title: stopName(L, 0), view: 'concept', count: (k + 1) + ' of ' + L.meet.length,
          onNext() { k++; show(); }, onBack() { if (k > 0) { k--; show(); } else ctx.prev(); }
        });
        const who = m.who === 'frill' ? ART.frillTalk : ART.zipTalk;
        const sayWords = [];
        const seenW = {};
        ((m.sayWords && m.sayWords.length) ? m.sayWords : (m.chips || [])).concat(m.word || []).forEach((c) => {
          const w = String(c || '').trim();
          if (!w || seenW[w.toLowerCase()]) return;
          seenW[w.toLowerCase()] = 1;
          sayWords.push(w);
        });
        const chips = IR.wordBoxes(sayWords, {
          extra: 'gt-saywords',
          node: (w) => wordNode(w, L),
          onTap: (w) => { Snd.stop(); sayText(w); }
        });
        function lightWord(w) { IR.lightWordBox(chips, w); }
        /* Direct instruction: picture, pattern letters when they are not already a word box, caption, then the words.
           Unit 4 adds a painted mouth picture (m.mouth). Zip and Frill teach without announcing I do / We do / You do. */
        const picEl = m.mouth
          ? h('img', { class: 'u11t-pic gt-meetpic gt-mouthpic', src: m.mouth, alt: 'A mouth saying ' + (m.big || '') })
          : (m.pic ? h('img', { class: 'u11t-pic gt-meetpic', src: m.pic, alt: m.picAlt || '' }) : pic(m.word, 'u11t-pic gt-meetpic'));
        /* Several written sounds (ei eigh, ai ay, ild ind...): each team is its own span with clear space between. */
        const bigParts = m.big ? String(m.big).trim().split(/\s+/).filter(Boolean) : [];
        const bigEl = bigParts.length ? h('p', { class: 'u11t-letter gt-big' + (bigParts.length > 1 ? ' gt-bigmulti' : '') },
          ...bigParts.map((t) => h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, t))) : null;
        /* Mouth-shape sound demo: only the mouth picture, centered above the written sound(s). No Zip or Frill portrait. */
        const mouthDemo = !!m.mouth;
        view.stage.append(h('div', { class: 'u11t-card u11t-concept gt-meet' + (mouthDemo ? ' gt-mouthdemo' : '') },
          h('div', { class: 'u11t-conceptrow' },
            mouthDemo ? null : h('img', { class: 'u11t-pose gt-who' + (m.who === 'frill' ? ' is-frill' : ''), src: who, alt: m.who === 'frill' ? 'Frill' : 'Zip' }),
            h('div', { class: 'gt-meetword' }, picEl, bigEl)),
          h('p', { class: 'u11t-prompt' }, m.cap),
          chips));
        if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
        /* Teaching line, then every word box, then each sound. A word play bumps Snd.id once; that is expected. */
        let teachTok = 0;
        const play = () => {
          const mine = ++teachTok;
          Snd.stop();
          let token = Snd.id;
          return (async () => {
            await Snd.play('audio/' + m.audio + '.mp3', { keep: true });
            if (mine !== teachTok || Snd.id !== token || !view.scr.ok()) return false;
            await IR.sleep(WORD_PAUSE);
            for (const w of sayWords) {
              if (mine !== teachTok || Snd.id !== token || !view.scr.ok()) return false;
              lightWord(w);
              const before = Snd.id;
              await sayText(w);
              if (Snd.id > before + 1 || mine !== teachTok) return false;
              token = Snd.id;
              await IR.sleep(WORD_PAUSE);
            }
            if (m.sounds && m.sounds.length) {
              for (const s of m.sounds) {
                if (mine !== teachTok || Snd.id !== token || !view.scr.ok()) return false;
                await Snd.play(s, { keep: true });
                if (Snd.id !== token) return false;
                await IR.sleep(200);
              }
            }
            return mine === teachTok;
          })();
        };
        const allPic = sayWords.length && sayWords.every((w) => pic(w));
        if (allPic) {
          chips.classList.add('haspics');
          chips.querySelectorAll('.ir-wordbox').forEach((box) => {
            const im = pic(box.getAttribute('data-w'), 'gt-chippic');
            if (!im) return;
            box.classList.add('haspic');
            box.insertBefore(im, box.firstChild);
          });
        }
        let trying = false;
        function startTry() {
          if (!view.scr.ok() || !m.try) return;
          trying = true;
          const t = m.try;
          const promptEl = view.stage.querySelector('.u11t-prompt');
          if (promptEl) promptEl.textContent = t.prompt;
          const choices = shuffle((t.choices || sayWords).slice());
          const row = IR.wordBoxes(choices, {
            extra: 'gt-saywords gt-trypick',
            node: (w) => wordNode(w, L),
            onTap: (w, b) => {
              if (!trying) return;
              Snd.stop();
              sayText(w);
              if (w !== t.answer) {
                b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge');
                return;
              }
              trying = false;
              b.classList.add('right');
              smallCheer(view.screen, k);
              view.glowNext();
              view.auto(900, () => { k++; show(); });
            }
          });
          if (chips.parentNode) chips.replaceWith(row);
          if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
          sayText(t.prompt);
        }
        view.setReplay(() => {
          if (trying && m.try) return sayText(m.try.prompt);
          return play();
        });
        play().then((ok) => {
          if (!view.scr.ok()) return;
          if (ok && m.try) { startTry(); return; }
          view.glowNext();
          view.auto(520, () => { k++; show(); });
        });
      }
      function showChant(i) {
        const line = chant[i];
        const words = String(line).split(/\s+/).filter(Boolean);
        const GT_CHANT_IMG_KEYS = { u71: 1, u72: 1, u73: 1, u121: 1 };
        const picSrc = (chantPics && chantPics[i]) || (!chantPics && GT_CHANT_IMG_KEYS[L.key] ? ('img/chants/gt/' + L.key + '_' + (i + 1) + '.webp') : '') || sentPic(L, line, '');
        const intro = (i === 0) ? (pack.intro || "Let's do some rhymes that use the sound!") : '';
        const view = shell(ctx.app, L, {
          title: stopName(L, 0), view: 'chant', count: (i + 1) + ' of ' + chant.length,
          onNext() { k++; show(); },
          onBack() { if (k > 0) { k--; show(); } else ctx.prev(); }
        });
        const img = picSrc ? h('img', { class: 'gt-chantpic', src: picSrc, alt: line }) : null;
        if (img) {
          img.addEventListener('error', () => { img.remove(); if (IR.fitStage) IR.fitStage(view.stage); });
          img.addEventListener('load', () => { if (IR.fitStage) IR.fitStage(view.stage); });
        }
        const lineEl = h('p', { class: 'gt-chantline' });
        const buttons = words.map((tok, wi) => {
          const bare = tok.replace(/[^A-Za-z']/g, '');
          const btn = h('button', { class: 'gt-chantw', type: 'button', 'data-w': bare.toLowerCase() }, wordNode(tok, L, { sentence: true }));
          btn.addEventListener('click', () => { Snd.stop(); if (bare) sayText(bare); });
          if (wi > 0) lineEl.append(' ');
          lineEl.append(btn);
          return btn;
        });
        view.stage.append(h('div', { class: 'u11t-card gt-chant' + (intro ? ' gt-chant-first' : '') },
          img, lineEl));
        if (IR.fitStage) requestAnimationFrame(() => IR.fitStage(view.stage));
        let readTok = 0;
        const play = () => {
          const mine = ++readTok;
          buttons.forEach((b) => b.classList.remove('is-on'));
          lineEl.classList.remove('is-read');
          Snd.stop();
          let token = Snd.id;
          return (async () => {
            if (intro) {
              const beforeIntro = Snd.id;
              await sayText(intro);
              if (Snd.id > beforeIntro + 1 || mine !== readTok || !view.scr.ok()) return false;
              token = Snd.id;
              await IR.sleep(140);
            }
            const fullClip = window.IR_GT_LINES && IR_GT_LINES[lineKey(line)];
            if (fullClip) {
              const beforeLine = Snd.id;
              await Snd.play(fullClip);
              if (Snd.id > beforeLine + 1 || mine !== readTok || !view.scr.ok()) return false;
            } else {
              for (const btn of buttons) {
                if (mine !== readTok || Snd.id !== token || !view.scr.ok()) return false;
                buttons.forEach((b) => b.classList.remove('is-on'));
                btn.classList.add('is-on');
                const bare = btn.getAttribute('data-w');
                const before = Snd.id;
                if (bare) await sayText(bare);
                if (Snd.id > before + 1 || mine !== readTok) return false;
                token = Snd.id;
                await IR.sleep(140);
              }
            }
            if (mine !== readTok || !view.scr.ok()) return false;
            buttons.forEach((b) => b.classList.remove('is-on'));
            lineEl.classList.add('is-read');
            return true;
          })();
        };
        view.setReplay(play);
        play().then(() => {
          if (!view.scr.ok()) return;
          view.glowNext();
          view.auto(520, () => { k++; show(); });
        });
      }
      show();
    },
    hear(ctx) {
      const L = ctx.L;
      const hearWords = dealFrom(L, (L.hear || []).map((x) => x.word), 6, false);
      const items = hearWords.map((w) => {
        const x = (L.hear || []).filter((row) => String(row.word).toLowerCase() === String(w).toLowerCase())[0] || { word: w, choices: [w] };
        return { answer: x.word, choices: shuffle(x.choices.slice()) };
      });
      playRounds(ctx, {
        title: 'Hear and tap', view: 'hear', items: items,
        instr: 'Tap the word you hear.',
        itemSay(item) { return sayText(item.answer); },
        render(item, status, hit) {
          return h('div', { class: 'u11t-card' },
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.answer), 'Hear the word'), h('p', { class: 'u11t-prompt' }, 'Tap the word you hear.')),
            choiceRow(L, item.choices, (w, b) => hit(w === item.answer, b)), status);
        }
      });
    },
    build(ctx) {
      const L = ctx.L;
      const list = L.key === 'u01'
        ? dealFrom(L, (L.build || []).map((b) => b.word), L.buildN || 6, false).map((w) => (L.build || []).filter((b) => String(b.word).toLowerCase() === String(w).toLowerCase())[0]).filter(Boolean)
        : L.build.slice(0, L.buildN || 6);
      let i = 0;
      function show() {
        if (i >= list.length) { ctx.next(); return; }
        const b = list[i];
        const view = shell(ctx.app, L, {
          title: 'Build a word', view: 'buildword', count: (i + 1) + ' of ' + list.length,
          onNext() { i++; show(); }, onBack() { if (i > 0) { i--; show(); } else ctx.prev(); }
        });
        let step = 0;
        let locked = false;
        const parts = [[b.a, b.altA], [b.b, b.altB]];
        const status = h('p', { class: 'u11t-status' }, '\u00a0');
        const slots = h('button', { class: 'u11t-slots', type: 'button', 'aria-label': 'Hear the word' },
          h('span', { class: 'u11t-slot gt-slot2' }, '\u00a0'), h('span', { class: 'u11t-slot gt-slot2' }, '\u00a0'));
        slots.addEventListener('click', () => sayText(b.word));
        const row = h('div', { class: 'u11t-choices gt-tiles' });
        const lastPos = [[], []];
        function drawTiles() {
          row.innerHTML = '';
          const want = parts[step][0];
          const mixed = shuffleAnswer(parts[step].slice(), want, lastPos[step], 2);
          lastPos[step].push(mixed.indexOf(want));
          mixed.forEach((t, n) => {
            const tile = h('button', { class: 'u11t-choice gt-tile', type: 'button', 'data-w': t, 'aria-label': (n + 1) + '. ' + t }, badge(n + 1), h('span', { class: step === 0 && (L.focusKind === 'blend' || L.focusKind === 'prefix') || step === 1 && (L.focusKind === 'endblend' || L.focusKind === 'glued' || L.focusKind === 'suffix') ? 'gt-chunk' : '' }, t));
            tile.addEventListener('click', () => {
              if (locked) return;
              if (t !== parts[step][0]) {
                tile.classList.remove('nudge'); void tile.offsetWidth; tile.classList.add('nudge');
                const want = row.querySelector('[data-w="' + parts[step][0] + '"]');
                if (want) want.classList.add('u11t-hint');
                status.textContent = (L.unit === 0 ? '' : 'Listen: ') + b.word;
                sayText(b.word);
                return;
              }
              Snd.play(SFX.tap);
              const slot = slots.children[step];
              slot.textContent = t;
              slot.classList.add('is-in');
              if ((step === 0 && (L.focusKind === 'blend' || L.focusKind === 'prefix')) || (step === 1 && (L.focusKind === 'endblend' || L.focusKind === 'glued' || L.focusKind === 'suffix'))) slot.style.color = FOCUS;
              step++;
              if (step < 2) { drawTiles(); return; }
              locked = true;
              row.innerHTML = '';
              slots.classList.add('done');
              if (!reduced()) sparkle(slots, 8);
              status.textContent = b.word;
              Snd.play(SFX.ding);
              cheerBuddy(view.screen);
              goAfterRight(view, () => { i++; show(); }, sayText(b.word));
            });
            row.append(tile);
          });
        }
        drawTiles();
        const buildLine = i === 0 ? 'Build the word you hear.' : shortPrompt(i - 1);
        view.stage.append(h('div', { class: 'u11t-card u11t-build' }, pic(b.word),
          h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(b.word), 'Hear the word'), buildLine ? h('p', { class: 'u11t-prompt' }, buildLine) : null),
          slots, row), status);
        const playWord = () => sayText(b.word);
        const play = () => {
          if (i === 0) return sayText('Build the word you hear.').then(() => playWord());
          return playWord();
        };
        view.setReplay(() => sayText('Build the word you hear.').then(() => playWord()));
        play();
      }
      show();
    },
    pics(ctx) {
      const L = ctx.L;
      const pool = (L.choiceWords && L.choiceWords.length) ? L.choiceWords : (L.picsList && L.picsList.length ? L.picsList : null);
      const words = dealFrom(L, (L.picsList || Object.keys(L.pics || {})).filter((w) => focusSpan(w, L)), L.picsN || 6, false);
      const items = words.map((w) => ({ answer: w, choices: shuffle([w].concat(others(L, w, 2, pool))) }));
      let shown = 0;
      playRounds(ctx, {
        title: 'Picture match', view: 'picsent', items: items,
        instr: 'Tap the word that names the picture.',
        itemSay() { return Promise.resolve(false); },
        after(item) { return sayText(item.answer); },
        render(item, status, hit, first) {
          const prompt = first ? 'Read. Tap the word for the picture.' : shortPrompt(shown++);
          return h('div', { class: 'u11t-card u11t-picsent' }, pic(item.answer, 'u11t-pic u11t-bigpic'),
            prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null,
            choiceRow(L, item.choices, (w, b) => hit(w === item.answer, b)), status);
        }
      });
    },
    sort(ctx) { if (ctx.L.finish && (ctx.L.finish.items || []).length) { playFinish(ctx, ctx.L.finish); return; } if (ctx.L.soundSort) { playSort(ctx, ctx.L.sort, 'Sort', 8); return; } if (IR.spellSwap && IR.spellSwap.play(ctx, 'sort')) return; playSort(ctx, ctx.L.sort, 'Sort', 8); },
    sortWarm(ctx) { if (IR.spellSwap && IR.spellSwap.play(ctx, 'sort')) return; playSort(ctx, ctx.L.sortWarm, 'Sort', 4); },
    sortReview(ctx) { if (IR.spellSwap && IR.spellSwap.play(ctx, 'sort')) return; playSort(ctx, ctx.L.sortReview, 'Sort', 4); },
    chain(ctx) {
      const L = ctx.L;
      const raw = changeItems(L).slice(0, 5);
      if (!raw.length) { ctx.next(); return; }
      const poolWords = raw.map((x) => x.answer).concat(raw.map((x) => x.from));
      const items = raw.map((p) => {
        const sent = (L.sentences || []).map((s) => s.text || '').find((t) => new RegExp('\\b' + p.answer + '\\b', 'i').test(t));
        const other = poolWords.filter((w) => w !== p.answer && actSrc(w) && actSrc(w) !== actSrc(p.answer))[0];
        const kind = actSrc(p.answer) && other ? 'pic' : (sent ? 'sent' : 'swap');
        return Object.assign({}, p, { kind: kind, sent: sent || '', other: other || '' });
      });
      items.sort((a, b) => (a.kind === 'pic' ? 0 : 1) - (b.kind === 'pic' ? 0 : 1));
      let usedSent = false;
      items.forEach((item) => {
        if (item.kind === 'pic') return;
        if (!usedSent && item.sent) { item.kind = 'sent'; usedSent = true; return; }
        item.kind = 'swap';
      });
      if (items.filter((item) => item.kind === 'pic').length > 3) {
        items.forEach((item, i) => { if (item.kind === 'pic' && i > 2) item.kind = 'swap'; });
      }
      const said = {};
      let shortN = 0;
      function kindLine(item) {
        if (item.kind === 'pic') return 'Pick the picture that matches the word.';
        if (item.kind === 'sent') return 'Finish the sentence.';
        return 'Change one sound. Tap the new word.';
      }
      function promptFor(item) {
        if (item._prompt != null) return item._prompt;
        const full = kindLine(item);
        if (!said[full]) { said[full] = 1; item._prompt = full; }
        else item._prompt = SHORT_PROMPTS[shortN++ % SHORT_PROMPTS.length];
        return item._prompt;
      }
      function swapChoices(item) {
        const cands = []
          .concat((item.pool || []).filter((w) => w && w !== item.answer && w !== item.from))
          .concat(poolWords.filter((w) => w && w !== item.answer && w !== item.from))
          .concat((L.bellWords || []).filter((w) => w && w !== item.answer && w !== item.from))
          .concat(others(L, item.answer, 3).filter((w) => w !== item.from));
        const seen = {};
        seen[item.answer.toLowerCase()] = 1;
        const alts = [];
        for (let j = 0; j < cands.length && alts.length < 2; j++) {
          const w = String(cands[j]).trim();
          const k = w.toLowerCase();
          if (!w || seen[k]) continue;
          seen[k] = 1;
          alts.push(w);
        }
        return shuffle([item.answer].concat(alts));
      }
      playRounds(ctx, {
        title: chainStopName(L), view: 'chain', items: items, cheer: 'small',
        speak(item) {
          const line = promptFor(item);
          if (!line) return sayText(item.answer);
          return sayText(line).then(() => sayText(item.answer));
        },
        after(item) { return sayText(item.answer); },
        hint(item) { return sayText(item.answer); },
        hintText(item) { return item.answer; },
        yesText(item) { return item.answer; },
        render(item, status, hit) {
          const prompt = promptFor(item);
          const wordBox = IR.wordBoxes([item.answer], {
            node: (w) => wordNode(w, L),
            onTap: (w) => { Snd.stop(); sayText(w); }
          });
          let body;
          if (item.kind === 'pic') {
            const pair = shuffle([item.answer, item.other]);
            const row = h('div', { class: 'ir-wordrow gt-picpick' });
            pair.forEach((w, n) => {
              const b = h('button', { class: 'ir-wordbox gt-picpickbtn', type: 'button', 'data-w': w, 'data-ok': w === item.answer ? '1' : null, 'aria-label': (n + 1) + '. ' + w },
                badge(n + 1), h('img', { src: actSrc(w), alt: '' }));
              b.addEventListener('click', () => { Snd.stop(); sayText(w); hit(w === item.answer, b); });
              row.append(b);
            });
            body = row;
          } else if (item.kind === 'sent' && item.sent) {
            const sents = String(item.sent).split(/(?<=[.!?])\s+/).filter(Boolean);
            const singleSent = sents.find((ln) => new RegExp('\\b' + item.answer + '\\b', 'i').test(ln)) || sents[0] || item.sent;
            const bits = singleSent.split(new RegExp('\\b' + item.answer + '\\b', 'i'));
            const wrong = raw.map((x) => x.answer).filter((w) => w !== item.answer)[0] || item.from;
            const opts = shuffle([item.answer, wrong]);
            const line = h('p', { class: 'u11t-line gt-sent' }, wordNode(bits[0] || '', L, { sentence: true }), h('span', { class: 'gt-blank' }, '\u00a0'), wordNode(bits.slice(1).join(item.answer), L, { sentence: true }));
            const row = IR.wordBoxes(opts, {
              node: (w) => wordNode(w, L),
              onTap: (w, b) => {
                Snd.stop(); sayText(w);
                if (w === item.answer) { const bl = line.querySelector('.gt-blank'); if (bl) { bl.textContent = w; bl.classList.add('is-in'); } }
                hit(w === item.answer, b);
              }
            });
            const okSent = row.querySelector('[data-w="' + item.answer + '"]');
            if (okSent) okSent.setAttribute('data-ok', '1');
            body = h('div', { class: 'gt-sentpick' }, line, row);
          } else {
            const slot = h('span', { class: 'gt-swapslot' }, '?');
            const cue = h('div', { class: 'gt-swapcue' },
              h('button', { class: 'gt-swapfrom', type: 'button', 'aria-label': 'Hear ' + item.from }, wordNode(item.from, L)),
              h('span', { class: 'gt-swaparrow', 'aria-hidden': 'true' }, '\u2192'),
              slot);
            cue.querySelector('.gt-swapfrom').addEventListener('click', () => { Snd.stop(); sayText(item.from); });
            const opts = swapChoices(item);
            const row = choiceRow(L, opts, (w, b) => {
              const ok = w === item.answer;
              if (ok) {
                slot.innerHTML = '';
                slot.append(wordNode(item.answer, L));
                slot.classList.add('is-in');
              }
              hit(ok, b);
            });
            const okBtn = row.querySelector('[data-w="' + item.answer + '"]');
            if (okBtn) okBtn.setAttribute('data-ok', '1');
            body = h('div', { class: 'gt-swappick' }, cue, row);
          }
          return h('div', { class: 'u11t-card gt-chaincard' },
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.answer), 'Hear the word'), prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null),
            item.kind === 'pic' ? wordBox : null,
            body, status);
        }
      });
    },
    gap(ctx) {
      const L = ctx.L;
      const words = (L.bellWords || []).filter((w) => focusSpan(w, L)).slice(0, 4);
      if (words.length < 2) { ctx.next(); return; }
      const said = {};
      const items = words.map((w) => {
        const bare = String(w).toLowerCase();
        const sp = focusSpan(bare, L) || [Math.max(0, bare.length - 1), bare.length];
        const miss = bare.slice(sp[0], sp[1]) || bare.slice(-1);
        const endings = { u61: ['s', 'es', 'd'], u62: ['ed', 's', 'es'], u63: ['ing', 'ed', 's'] };
        const pool = (endings[L.key] || []).concat(L.focus || [], ['s', 'ed', 'ing']);
        const alts = [];
        pool.forEach((f) => { if (f !== miss && alts.indexOf(f) < 0 && alts.length < 2) alts.push(f); });
        const choices = shuffle([miss].concat(alts));
        return { word: bare, answer: miss, choices: choices };
      });
      playRounds(ctx, {
        title: 'Missing letters', view: 'gap', items: items, cheer: 'small',
        speak(item, first) {
          const full = 'Tap the missing letters.';
          if (first && !said.full) { said.full = 1; return sayText(full).then(() => sayText(item.word)); }
          return sayText(item.word);
        },
        after(item) { return sayText(item.word); },
        hint(item) { return sayText(item.word); },
        hintText(item) { return item.word; },
        yesText(item) { return item.word; },
        render(item, status, hit, first) {
          const blanks = '_'.repeat(Math.max(1, item.answer.length));
          const stem = item.word.slice(0, Math.max(0, item.word.length - item.answer.length));
          const box = IR.wordBoxes([stem + blanks], {
            onTap: () => { Snd.stop(); sayText(item.word); }
          });
          const row = IR.wordBoxes(item.choices, {
            onTap: (w, b) => { Snd.stop(); sayText(item.word); if (w === item.answer) box.querySelector('.ir-wordbox').textContent = item.word; hit(w === item.answer, b); }
          });
          return h('div', { class: 'u11t-card gt-chaincard' },
            h('p', { class: 'u11t-prompt' }, first ? 'Tap the missing letters.' : 'Your turn.'),
            box, row, status);
        }
      });
    },

    fill(ctx) {
      const L = ctx.L;
      const items = fillItems(L);
      playRounds(ctx, {
        title: 'Read and choose', view: 'fill', items: items,
        speak(item, first) { return first ? sayText(FILL_DIR).then(() => sayText(item.say)) : sayText(item.say); },
        after(item) { return sayText(item.text); },
        yesText(item) { return item.text; },
        render(item, status, hit) {
          const dir = h('p', { class: 'u11t-prompt gt-filldir' }, FILL_DIR);
          const blank = h('span', { class: 'gt-blankwrap' }, h('span', { class: 'gt-blank' }, '\u00a0'), item.punct || '');
          const line = h('p', { class: 'u11t-line gt-sent' }, wordNode(item.before, L, { sentence: true }), blank, wordNode(item.after, L, { sentence: true }));
          /* The answer's picture stays hidden (a ? card) until the right word is tapped, so it cannot give the answer away. */
          /* Foundations sentences come with their own picture (the story page), shown from the start so no child is guessing. */
          const ap = item.img ? h('img', { class: 'u11t-pic u11t-bigpic', src: item.img, alt: '' }) : pic(item.answer, 'u11t-pic u11t-bigpic');
          const frame = ap ? h('div', { class: 'gt-fillframe' + (item.img ? '' : ' is-hidden'), 'aria-hidden': item.img ? null : 'true' }, ap) : null;
          return h('div', { class: 'u11t-card u11t-picsent' }, dir, frame, line,
            choiceRow(L, item.choices, (w, b) => {
              if (w === item.answer) {
                const bl = line.querySelector('.gt-blank'); if (bl) { bl.textContent = item.shown; bl.classList.add('is-in'); }
                if (frame) { frame.classList.remove('is-hidden'); frame.removeAttribute('aria-hidden'); }
              }
              hit(w === item.answer, b);
            }), status);
        }
      });
    },
    story(ctx) { readStory(ctx.app, ctx.L, base(ctx.L), () => ctx.next(), ctx.prev, 'pages'); },
    ask(ctx) { readStory(ctx.app, ctx.L, base(ctx.L), () => ctx.next(), ctx.prev, 'ask'); },

    yesno(ctx) {
      const L = ctx.L;
      if (IR.spellSwap && IR.spellSwap.play(ctx, 'sort')) return;
      const pat = patternLabel(L);
      const dir = ynDirection(L, pat);
      const items = shuffle(L.fishYes.slice(0, 4).map((w) => ({ word: w, answer: 'yes' })).concat(L.fishNo.slice(0, 4).map((w) => ({ word: w, answer: 'no' }))));
      let shown = 0;
      playRounds(ctx, {
        title: stopName(L, 8), view: 'yesno', items: items, cheer: 'small',
        instr() { return dir; },
        itemSay(item) { return sayText(item.word); },
        after(item) { return sayText(item.word); },
        hint(item) { return cueWord(item.word); },
        hintText(item) { return item.word; },
        yesText(item) { return item.word; },
        render(item, status, hit, first) {
          const prompt = first ? dir : (SHORT_PROMPTS[shown++ % SHORT_PROMPTS.length] || '');
          const no = h('button', { class: 'u11t-no gt-nobtn', type: 'button', 'data-w': 'no', 'aria-label': 'No' }, 'No');
          const yes = h('button', { class: 'u11t-yes gt-yesbtn', type: 'button', 'data-w': 'yes', 'aria-label': pat }, pat);
          no.addEventListener('click', () => { Snd.stop(); sayText(item.word); hit(item.answer === 'no', no); });
          yes.addEventListener('click', () => { Snd.stop(); sayText(item.word); hit(item.answer === 'yes', yes); });
          const word = IR.wordBoxes([item.word], { onTap: (w) => { Snd.stop(); sayText(w); } });
          const wordEl = word.querySelector('.ir-wordbox');
          if (wordEl) wordEl.classList.add('gt-sortword', 'u11t-sortword');
          return h('div', { class: 'u11t-card gt-sortcard' },
            prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null,
            word, h('div', { class: 'u11t-yn gt-yn' }, no, yes), status);
        }
      });
    }
  };

  /* ---------- sound games for Units 5 and up (IR-30), all from lesson data ----------
     yesno: one big picture, "Do you hear /a/?" Yes or No.
     pick:  hear the parts (words, syllables, or recorded sound clips) while dots light up, tap 1 of 3 pictures.
     beats: hear the word, tap how many beats (claps) it has.
     The spoken direction plays only on the first question; a right answer moves on by itself. */
  let paTok = 0;
  function paSay(part) { return /^audio\//.test(part) ? Snd.play(part) : sayText(part); }
  function paPic(g, w) { const src = (g.pics && g.pics[w]) || ALLPICS[String(w).toLowerCase()]; return src ? h('img', { class: 'u11t-pic u11t-bigpic gt-earpic', src: src, alt: w }) : null; }
  function paGame(ctx, g) {
    if (!g) { ctx.next(); return; }
    if (IR.spellSwap && IR.spellSwap.modeFor(ctx.L, g) && IR.spellSwap.play(ctx, null, g)) return;
    const L = ctx.L;
    const lead = () => sayText(g.line).then(() => (g.clip ? (IR.sleep ? IR.sleep(250) : null) : null)).then(() => (g.clip ? Snd.play(g.clip) : null)).then(() => (IR.sleep ? IR.sleep(150) : null));
    const label = () => h('span', { class: 'gt-chunk', style: 'color:' + FOCUS }, g.label || '');
    if (g.type === 'yesno' && isLengthGame(g)) {
      const items = (g.keepOrder ? g.items : shuffle(g.items.map((x) => Object.assign({}, x)))).map((x) => Object.assign({}, x));
      const dir0 = lengthDir(g);
      let shown = 0;
      const laterLine = (v) => {
        const later = ['Long ' + v + ' or short ' + v + '?', 'Your turn.', 'Now this one.', 'You try.'];
        return later[shown++ % later.length];
      };
      playRounds(ctx, {
        title: g.title, view: 'pa-length', items: items, cheer: 'small',
        speak(item, first) {
          if (!first) return sayText(item.word);
          return sayText(dir0).then(() => sayText(item.word));
        },
        after(item) { return sayText(item.word); },
        hint(item) { return cueWord(item.word); },
        hintText(item) {
          const v = lengthVowelOf(g, item);
          const side = lengthSide(item);
          return v ? (side === 'long' ? 'Long ' + v + '. ' : 'Short ' + v + '. ') + item.word : item.word;
        },
        yesText(item) { return item.word; },
        render(item, status, hit, first) {
          const v = lengthVowelOf(g, item) || 'o';
          const want = lengthSide(item);
          const prompt = first ? dir0 : laterLine(v);
          const sides = shuffle([{ id: 'long', label: 'long ' + v, cue: vowelCue(v, 'long') }, { id: 'short', label: 'short ' + v, cue: vowelCue(v, 'short') }]);
          const row = h('div', { class: 'gt-vowelrow' });
          const word = IR.wordBoxes([item.word], {
            node: (w) => wordNode(w, L, { plain: true }),
            onTap: (w) => { Snd.stop(); sayText(w); }
          });
          const wordEl = word.querySelector('.ir-wordbox');
          if (wordEl) wordEl.classList.add('gt-sortword', 'gt-plainword');
          sides.forEach((side, n) => {
            const b = h('button', {
              class: 'gt-vowelbtn', type: 'button', 'data-w': side.id,
              'aria-label': (n + 1) + '. ' + side.label + (side.cue ? ', ' + side.cue.text : '')
            }, badge(n + 1), h('span', { class: 'gt-vowellab' }, side.label), cueLine(side.cue));
            b.addEventListener('click', () => {
              Snd.stop();
              sayText(item.word);
              if (side.id === want && wordEl) wordEl.replaceChildren(wordNode(item.word, L));
              hit(side.id === want, b);
            });
            row.append(b);
          });
          return h('div', { class: 'u11t-card gt-earcard gt-sortcard' },
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.word), 'Hear the word'), prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null),
            word, row);
        }
      });
      return;
    }
    if (g.type === 'yesno') {
      const items = shuffle(g.items.map((x) => Object.assign({}, x)));
      const pat0 = ynPat(g.label) || patternLabel(L);
      const where0 = /end/.test(g.post || '') ? 'ends in' : (/start/.test(g.pre || '') ? 'starts with' : ynWhere(L));
      const dir0 = 'Press the green button if the word ' + where0 + ' ' + patternSpeech(pat0) + '. Press the red button if it does not.';
      playRounds(ctx, {
        title: g.title, view: 'pa-yesno', items: items, cheer: 'small',
        speak(item, first) {
          if (!first) return sayText(item.word);
          return sayText(dir0).then(() => (g.clip ? Snd.play(g.clip) : null)).then(() => sayText(item.word));
        },
        after(item) { return sayText(item.word); },
        hint(item) { return cueWord(item.word); },
        hintText(item) { return item.answer === 'yes' ? 'Yes, ' + item.word + ' has ' + g.label + '.' : 'No ' + g.label + ' in ' + item.word + '.'; },
        yesText(item) { return item.answer === 'yes' ? 'Yes! ' + item.word : 'Right, no ' + g.label + ' in ' + item.word + '.'; },
        render(item, status, hit, first) {
          const pat = pat0;
          const dir = dir0;
          const no = h('button', { class: 'u11t-no gt-nobtn', type: 'button', 'data-w': 'no', 'aria-label': 'No' }, 'No');
          const yes = h('button', { class: 'u11t-yes gt-yesbtn', type: 'button', 'data-w': 'yes', 'aria-label': pat }, pat);
          no.addEventListener('click', () => { Snd.stop(); sayText(item.word); hit(item.answer === 'no', no); });
          yes.addEventListener('click', () => { Snd.stop(); sayText(item.word); hit(item.answer === 'yes', yes); });
          const word = IR.wordBoxes([item.word], { onTap: (w) => { Snd.stop(); sayText(w); } });
          return h('div', { class: 'u11t-card gt-earcard gt-sortcard' }, paPic(g, item.word),
            h('p', { class: 'u11t-prompt' }, first ? dir : 'Green or red?'),
            word, h('div', { class: 'u11t-yn gt-yn' }, no, yes));
        }
      });
      return;
    }
    if (g.type === 'beats') {
      const raw = g.items.map((x) => Object.assign({}, x, { answer: String(x.n) }));
      const items = g.keepOrder ? raw : shuffle(raw);
      const noun = g.noun || 'beat';
      const named = (n) => n + ' ' + noun + (n === 1 ? '' : 's');
      let shown = 0;
      playRounds(ctx, {
        title: g.title, view: 'pa-beats', items: items,
        speak(item, first) { return first ? lead().then(() => sayText(item.word)) : sayText(item.word); },
        after(item) { return sayText(item.word); },
        hint(item) { return cueWord(item.word); },
        hintText(item) { return item.word + ' has ' + named(item.n) + '.'; },
        yesText(item) { return item.word + ', ' + named(item.n) + '.'; },
        render(item, status, hit, first) {
          const prompt = first ? (g.prompt || 'How many ' + noun + 's?') : shortPrompt(shown++);
          const counts = (g.counts || [1, 2, 3]).slice();
          const row = h('div', { class: 'u11t-yn gt-beatrow' });
          shuffle(counts).forEach((n, k) => {
            const b = h('button', { class: 'u11t-choice gt-beatbtn', type: 'button', 'data-w': String(n), 'aria-label': (k + 1) + '. ' + named(n) }, badge(k + 1), h('b', { class: 'gt-beatn' }, named(n)));
            b.addEventListener('click', () => { Snd.stop(); sayText(item.word); hit(String(n) === item.answer, b); });
            row.append(b);
          });
          const word = IR.wordBoxes([item.word], {
            node: (w) => wordNode(w, L, { plain: true }),
            onTap: (w) => { Snd.stop(); sayText(w); }
          });
          const wordEl = word.querySelector('.ir-wordbox');
          if (wordEl) wordEl.classList.add('gt-sortword', 'gt-plainword');
          return h('div', { class: 'u11t-card gt-earcard gt-sortcard' },
            h('div', { class: 'u11t-ask' }, speakerBtn(() => sayText(item.word), 'Hear the word'), prompt ? h('p', { class: 'u11t-prompt' }, prompt) : null),
            g.pics ? paPic(g, item.word) : null,
            word, row);
        }
      });
      return;
    }
    /* pick, flipped (suffix units): ONE big picture, the child reads and taps the word that matches it.
       Only the direction is spoken. The choices and the answer are never read aloud, and choices are not tap-to-hear. */
    if (g.type === 'pick' && g.answer === 'word') {
      const rounds = g.rounds.map((r) => Object.assign({}, r, { choices: shuffle(r.choices.slice()) }));
      const dir = g.prompt || PICWORD_DIR;
      playRounds(ctx, {
        title: g.title, view: 'picsent', items: rounds, cheer: 'small',
        instr() { return dir; },
        itemSay() { return Promise.resolve(false); },
        after() { return null; },
        hint() { return Promise.resolve(false); },
        hintText() { return 'Look at the picture again.'; },
        yesText() { return 'Yes!'; },
        render(item, status, hit, first) {
          const src = item.pic || (g.pics && g.pics[item.answer]) || ALLPICS[String(item.answer).toLowerCase()];
          const row = choiceRow(L, item.choices, (w, b) => {
            item.tapped = w;
            if (w === item.answer) b.classList.add('is-in');
            hit(w === item.answer, b);
          });
          return h('div', { class: 'u11t-card u11t-picsent gt-picword' },
            src ? h('img', { class: 'u11t-pic u11t-bigpic', src: src, alt: '' }) : null,
            h('p', { class: 'u11t-prompt' }, dir),
            row, status);
        }
      });
      return;
    }
    /* pick */
    const rounds = g.rounds.map((r) => Object.assign({}, r, { choices: shuffle(r.choices.slice()) }));
    let dotsEl = null;
    let rowEl = null;
    /* Dec 6: each picture says its word (wool read as yarn when it was silent). The picture lights while its word plays. */
    function sayChoices(item) {
      let p = Promise.resolve();
      item.choices.forEach((w) => {
        p = p.then(() => {
          const b = rowEl && rowEl.querySelector('[data-w="' + w + '"]');
          if (b) b.classList.add('gt-saying');
          return whenDone(sayText(w), 2200).then(() => { if (b) b.classList.remove('gt-saying'); });
        }).then(() => (IR.sleep ? IR.sleep(260) : null));
      });
      return p;
    }
    function sayParts(item) {
      const dots = dotsEl ? Array.from(dotsEl.children) : [];
      dots.forEach((d) => d.classList.remove('is-on'));
      let p = Promise.resolve();
      item.say.forEach((x, n) => {
        p = p.then(() => { if (dots[n]) dots[n].classList.add('is-on'); return whenDone(paSay(x), 1800); }).then(() => (IR.sleep ? IR.sleep(g.gap || 420) : null));
      });
      return p;
    }
    playRounds(ctx, {
      title: g.title, view: 'pa-pick', items: rounds,
      speak(item, first) {
        const tok = (paTok = paTok + 1);
        const parts = () => sayParts(item).then(() => (tok === paTok && rowEl && rowEl.isConnected ? sayChoices(item) : null));
        return first ? sayText(g.line).then(() => parts()) : parts();
      },
      after(item) { return sayText(item.answer); },
      /* A wrong tap says the tapped picture's word, then the sound again and the right word. */
      hint(item) {
        const t = item.tapped && item.tapped !== item.answer ? whenDone(sayText(item.tapped), 2200).then(() => (IR.sleep ? IR.sleep(150) : null)) : Promise.resolve();
        return t.then(() => sayParts(item)).then(() => sayText(item.answer));
      },
      hintText(item) { return item.answer; },
      yesText(item) { return 'Yes! ' + item.answer; },
      render(item, status, hit) {
        dotsEl = item.say.length > 1 ? h('div', { class: 'gt-sounddots', 'aria-hidden': 'true' }, ...item.say.map(() => h('i', { class: 'gt-sounddot' }))) : null;
        const row = h('div', { class: 'u11t-choices u11t-sort u11t-askrow gt-picrow' });
        rowEl = row;
        item.choices.forEach((w, n) => {
          const b = h('button', { class: 'u11t-choice u11t-sortbtn gt-picchoice', type: 'button', 'data-n': String(n + 1), 'data-w': w, 'aria-label': (n + 1) + '. ' + w },
            badge(n + 1), h('img', { class: 'u11t-pic', src: (g.pics && g.pics[w]) || ALLPICS[w], alt: w }));
          b.addEventListener('click', () => { item.tapped = w; hit(w === item.answer, b); });
          row.append(b);
        });
        return h('div', { class: 'u11t-card gt-earcard' },
          h('div', { class: 'u11t-ask' }, speakerBtn(() => sayParts(item), 'Hear it again'), h('p', { class: 'u11t-prompt' }, g.prompt || 'Tap the picture.')),
          dotsEl, row);
      }
    });
  }

  /* ---------- story: each page reads itself once, then waits for Next. No motion on the page. ---------- */
  function readStory(app, L, backHash, onDone, onBack, mode) {
    mode = mode || 'all';
    const pages = mode === 'ask' ? [] : L.story;
    let ask = mode === 'pages' ? [] : (ASK[L.key] || []).map((q) => Object.assign({}, q));
    let i = 0;
    let pageTok = 0;
    const len = () => pages.length + ask.length;
    /* Story Books (library) stories: end card with Next Story, and Back returns to Story Books. */
    const libMode = !onDone && !!(IR.storyLibraryMode && IR.storyLibraryMode());
    if (libMode) backHash = IR.storyLibraryBack(L.unit);
    function libNext() { return libMode && IR.storyLibraryNext ? IR.storyLibraryNext(L.key) : null; }
    function libTop(view) { if (libMode && IR.storyLibraryTopBack) IR.storyLibraryTopBack(view.screen, L.unit); }
    function pageSpec() {
      return {
        lane: 'gt', id: L.key, lastPage: i >= pages.length - 1, more: ask.length > 0, chain: libMode ? false : !onDone,
        goPage() { i++; show(); },
        finish() { markRead(L.key); if (libMode) { i = len(); show(); return; } if (onDone) onDone(); else location.hash = backHash; },
        mark() { markRead(L.key); }
      };
    }
    function showEnd(nextStory) {
      const last = pages[pages.length - 1] || {};
      const view = shell(app, L, {
        title: L.storyTitle, view: 'book', count: '', alwaysNext: true,
        onNext() { IR.storyLeave(nextStory, false); },
        onBack() { i = Math.max(0, len() - 1); show(); }
      });
      if (view.setForward) view.setForward('Next story');
      const bits = [];
      if (last.img) bits.push(h('div', { class: 'u11t-page' }, h('img', { class: 'u11t-scene', src: last.img, alt: '' })));
      bits.push(h('p', { class: 'u11t-line u11t-storyline' }, 'The end.'));
      view.stage.append(h('div', { class: 'u11t-book' }, ...bits));
      if (libMode && IR.storyLibraryEnd) IR.storyLibraryEnd(view, { id: L.key, unit: L.unit, again() { ask = mode === 'pages' ? [] : (ASK[L.key] || []).map((q) => Object.assign({}, q)); i = 0; show(); } });
      if (IR.fitStoryPage) IR.fitStoryPage(view.stage);
    }
    function afterBook(auto) {
      markRead(L.key);
      if (libMode) { showEnd(libNext()); return; }
      const nextStory = !onDone && IR.storyNext ? IR.storyNext('gt', L.key) : null;
      if (nextStory && auto) { IR.storyLeave(nextStory, true); return; }
      if (nextStory) { showEnd(nextStory); return; }
      if (onDone) onDone(); else location.hash = backHash;
    }
    function show() {
      if (i < pages.length) page();
      else if (i < len()) question();
      else afterBook(false);
    }
    function page() {
      const p = pages[i];
      const view = shell(app, L, {
        title: L.storyTitle, view: 'book', count: (i + 1) + ' of ' + len(), alwaysNext: true,
        onNext() { pageTok++; if (libMode && i >= pages.length - 1 && !ask.length) { i++; show(); return; } if (IR.storyTurn) IR.storyTurn(pageSpec(), false); else { i++; show(); } },
        onBack() { pageTok++; if (i > 0) { i--; show(); } else if (onBack) onBack(); else location.hash = backHash; }
      });
      if (view.setForward && IR.storyLabel) view.setForward(IR.storyLabel(pageSpec()));
      if (libMode && i >= pages.length - 1 && !ask.length && view.setForward) view.setForward('Next');
      libTop(view);
      view.stage.append(h('div', { class: 'u11t-book' },
        h('div', { class: 'u11t-page' }, h('img', { class: 'u11t-scene', src: p.img, alt: p.text })),
        h('p', { class: 'u11t-line u11t-storyline' }, wordNode(p.text, L, { sentence: true }))));
      if (IR.fitStoryPage) IR.fitStoryPage(view.stage);
      /* Unit 4 pages keep their first recordings (p.audio). If a page file is missing,
         fall back to the gem-trail line clip (or word-by-word as a last resort). */
      const src = p.audio || ('audio/' + L.key + '_s_' + (i + 1) + '.mp3');
      const play = () => Snd.play(src).then((ok) => ok || sayText(p.text));
      view.setReplay(() => { Snd.stop(); return play(); });
      const again = view.screen.querySelector('.ir-repeat');
      if (again) again.addEventListener('click', () => { pageTok++; }, true);
      /* Play once after the opening tap, so that tap cannot start a second copy of the same clip. */
      const my = ++pageTok;
      const start = IR.startPageAudio ? IR.startPageAudio(play)
        : (IR.readPage ? IR.readPage(src) : (Snd.stop(), IR.afterOpenTap(() => play())));
      Promise.resolve(start).then((ok) => {
        if (view.scr.ok() && my === pageTok && ok !== false) view.glowNext();
        if (IR.storyAfterPage && IR.storyTurn) IR.storyAfterPage(ok, () => view.scr.ok() && my === pageTok, () => IR.storyTurn(pageSpec(), true));
      });
    }
    function question() {
      const q = ask[i - pages.length];
      const lastQ = i >= len() - 1;
      const view = shell(app, L, {
        title: L.storyTitle, view: 'book-ask', count: (i + 1) + ' of ' + len(),
        onNext() {
          pageTok++;
          if (!lastQ) { i++; show(); return; }
          if (libMode) { i++; show(); return; }
          const nextStory = !onDone && IR.storyNext ? IR.storyNext('gt', L.key) : null;
          if (nextStory) { markRead(L.key); IR.storyLeave(nextStory, false); return; }
          afterBook(false);
        },
        onBack() { pageTok++; if (i > 0) { i--; show(); } else if (libMode) location.hash = backHash; }
      });
      libTop(view);
      if (libMode && lastQ && view.setForward) view.setForward('Next');
      else if (lastQ && view.setForward && IR.storyLabel) view.setForward(IR.storyLabel({ lane: 'gt', id: L.key, lastPage: true, more: false, chain: !onDone }));
      let locked = false;
      const status = h('p', { class: 'u11t-status' }, '\u00a0');
      const row = choiceRow(L, shuffle(q.choices.slice()), (w, b) => {
        if (locked) return;
        locked = true;
        const ok = w === q.answer;
        const right = row.querySelector('[data-w="' + q.answer + '"]');
        if (right) right.classList.add('right');
        status.textContent = q.line;
        if (ok) {
          Snd.play(SFX.ding); cheerBuddy(view.screen); if (!reduced()) sparkle(b, 6);
          goAfterRight(view, () => { i++; show(); }, sayAnswer(q.line));
        } else {
          b.classList.add('nudge');
          if (!q.again) { q.again = 1; ask.splice(Math.min(ask.length, i - pages.length + 2), 0, Object.assign({}, q)); }
          whenDone(sayAnswer(q.line), 1600).then(() => { if (view.scr.ok()) locked = false; });
        }
      }, true);
      /* The direction names the story, so a child knows the answer comes from what happened in it. It is said once, before the first question. */
      const first = i === pages.length;
      view.stage.append(h('div', { class: 'u11t-card u11t-askcard' },
        h('p', { class: 'u11t-prompt gt-askdir' }, ASK_DIR),
        h('div', { class: 'u11t-ask' }, h('img', { class: 'u11t-who gt-whov', src: ART.frillTalk, alt: '' }), speakerBtn(() => sayText(q.q), 'Hear the question'), h('p', { class: 'u11t-prompt' }, q.q)),
        row), status);
      view.setReplay(() => { Snd.stop(); return sayText(q.q); });
      Snd.stop();
      (IR.afterOpenTap || ((fn) => Promise.resolve(fn())))(() => { if (view.scr.ok()) (first ? sayText(ASK_DIR).then(() => (view.scr.ok() ? sayText(q.q) : null)) : sayText(q.q)); });
    }
    show();
  }

  /* ---------- stop flow ---------- */
  function runStop(app, L, si, startBeat) {
    const stop = stopsOf(L)[si];
    if (!stop) { map(app, L); return; }
    const beats = stop.beats || [stop.id];
    let b = startBeat > 0 && startBeat < beats.length ? startBeat : 0;
    /* Teacher Back from the gem screen replays the stop's last step. The gem is already saved, so finishing it again
       only shows "Gem safe" (celebrate() adds a gem only when it is not in the pouch yet). */
    const replayLast = () => { b = Math.max(0, beats.length - 1); if (PLAY[beats[b]]) PLAY[beats[b]](ctx); else map(app, L); };
    const ctx = {
      app: app, L: L, si: si,
      next() {
        b++;
        if (b >= beats.length) celebrate(app, L, si, undefined, replayLast);
        else if (PLAY[beats[b]]) PLAY[beats[b]](ctx);
        else celebrate(app, L, si, undefined, replayLast);
      },
      prev() {
        if (b > 0) { b--; if (PLAY[beats[b]]) PLAY[beats[b]](ctx); }
        else location.hash = base(L);
      }
    };
    if (PLAY[beats[b]]) PLAY[beats[b]](ctx);
    else map(app, L);
  }
  function bgVars(T, cheer) {
    if (cheer && T.cheer) return '--gtWide:url(' + T.cheer + ');--gtPhone:url(' + (T.cheerPhone || T.cheer) + ')';
    return '--gtWide:url(' + T.wide + ');--gtPhone:url(' + T.phone + ')';
  }
  function bellOne(T) { return T.shape === 'gong' ? 'gong' : 'bell'; }
  function bellsWord(T) { return T.shape === 'gong' ? 'gongs' : T.bellName + ' bells'; }
  function ringSfx(T) { return (T.ring && SFX[T.ring]) || SFX.ding; }
  /* Dec 6: the bell ending names the lesson's own sounds ("You can read oo words, like book!"), not a generic "ending".
     [what the screen shows, how the voice says it]. Letter teams are said as letter names so the voice does not guess. */
  const END_READ = {
    u61: ['-s and -es words', 'words with s and e s endings'], u62: ['-ed words', 'words with e d endings'], u63: ['-ing words', 'words with i n g endings'],
    u81: ['tch words', 'T C H words'], u82: ['dge words', 'D G E words'],
    u83: ['words like wild, cold, find, colt, and most', 'words like wild, cold, find, colt, and most'],
    u91: ['ar words', 'A R words'], u92: ['or and ore words', 'O R and O R E words'], u93: ['er words', 'E R words'],
    u94: ['ir, ur, and er words', 'I R, U R, and E R words'],
    u101: ['air and are words', 'A I R and A R E words'], u102: ['ear words', 'E A R words'],
    u111: ['ai and ay words', 'A I and A Y words'], u112: ['ee, ea, and ey words', 'E E, E A, and E Y words'],
    u121: ['oa and oe words', 'O A and O E words'], u122: ['ow words, like snow', 'O W words, like snow'], u123: ['ie and igh words', 'I E and I G H words'],
    u131: ['oo words, like book', 'O O words, like book'], u132: ['oo words, like moon', 'O O words, like moon'],
    u133: ['ew, ui, and ue words', 'E W, U I, and U E words'],
    u141: ['aw, au, and augh words', 'A W, A U, and A U G H words'], u142: ['ea words, like bread', 'E A words, like bread'],
    u151: ['oi and oy words', 'O I and O Y words'], u152: ['ou words, like out', 'O U words, like out'], u153: ['ow words, like cow', 'O W words, like cow'],
    u161: ['ei and eigh words', 'E I and E I G H words'], u162: ['ew words, like new', 'E W words, like new'], u163: ['ough words', 'O U G H words'],
    u171: ['soft c words', 'soft C words'], u172: ['soft g words', 'soft G words'],
    u181: ['kn and wr words', 'K N and W R words'], u182: ['mb, gn, and gh words', 'M B, G N, and G H words'],
    u191: ['-er and -est words', 'words with er and est'], u192: ['-ly and -ful words', 'words with lee and full'],
    u201: ['double letter words, like hopping', 'double letter words, like hopping'],
    u202: ['drop the e words, like baking', 'drop the e words, like baking'],
    u203: ['change y to i words, like happiest', 'change y to i words, like happiest'],
    u211: ['un- and dis- words', 'words with uhn and dis'], u212: ['re- and pre- words', 'words with ree and pree'],
    u221: ['-tion words', 'words with shun'], u222: ['-ture words', 'words with chur'], u223: ['-ment words', 'words with ment']
  };
  function canRead(L) {
    if (L.key === 'u11') return 'short a words';
    const r = END_READ[L.key];
    return r ? r[0] : (KIND[L.key] || 'blend') + ' words';
  }
  function endLineFor(L) {
    if (L.key === 'u11') return 'You rang every gong! You can read short a words.';
    return 'You rang every ' + bellOne(themeOf(L)) + '! You can read ' + canRead(L) + '.';
  }
  /* How the voice says a line when it differs from the text (tools/build_gt_lines.py). */
  function voiceLetters(s) {
    return String(s).replace(/\be d\b/g, 'E D').replace(/\be s\b/g, 'E S').replace(/\bi n g\b/g, 'I N G');
  }
  function sayAs() {
    const out = {};
    /* Direct instruction says the letter name, then the real sound, not a long vowel. */
    /* The screen shows /b/. The voice says "this sound", then the recorded phoneme plays.
       Aria reads a bare letter sound as a long vowel or as "butt", so the clip does not try to fake it. */
    PACK.lessons.filter((L) => L.unit === 0 && L.fmeet).forEach((L) => {
      L.fmeet.forEach((m) => {
        const big = m.id.toUpperCase();
        if (m.say) out[lineKey(m.say)] = 'This is big ' + big + ' and little ' + big + '. They both say this sound.';
        if (m.funny) out[lineKey(m.funny)] = "Let's read some funny sentences with this sound.";
        out[lineKey('Big ' + big + '.')] = 'Big ' + big + '.';
        out[lineKey('Little ' + m.id + '.')] = 'Little ' + big + '.';
      });
    });
    PACK.lessons.filter((L) => THEMES[L.unit] && END_READ[L.key]).forEach((L) => {
      out[lineKey(endLineFor(L))] = 'You rang every ' + bellOne(themeOf(L)) + '! You can read ' + END_READ[L.key][1] + '.';
    });
    PACK.lessons.filter((L) => THEMES[L.unit]).forEach((L) => {
      const add = (line) => { const v = voiceLetters(line); if (v !== line) out[lineKey(line)] = v; };
      changeItems(L).forEach((item) => { add(changePrompt(item)); add(changeHintLine(item)); add(changeDemoLine(item)); });
      if (L.changeDemo) {
        const d = Object.assign({}, changePartInfo(L.changeDemo.from, L.changeDemo.to, L), L.changeDemo, { from: L.changeDemo.from, answer: L.changeDemo.to });
        add(changeDemoLine(d)); add(changePrompt(d)); add(changeHintLine(d));
      }
    });
    return out;
  }
  /* IR-132: up to 4 Stop 1 example words (real words only) for the read-aloud check. */
  function readAloudWords(L) {
    const out = [], seen = {};
    (L.meet || []).forEach((m) => {
      ((m.sayWords && m.sayWords.length) ? m.sayWords : (m.chips || [])).concat(m.word || []).forEach((c) => {
        const w = String(c || '').trim();
        if (!/^[A-Za-z]+$/.test(w) || seen[w.toLowerCase()]) return;
        seen[w.toLowerCase()] = 1;
        out.push(w);
      });
    });
    return out.slice(0, 4);
  }
  function endWords(L) {
    if (L.key === 'u11') return ['mat', 'map', 'man', 'pan', 'fan'];
    const pool = realWords(L).concat(L.phrases || []);
    return dealFrom(L, pool, 5, true);
  }
  /* Decoding hint for the finish-bell words. Step 1 marks the lesson spelling, step 2 sounds it out, step 3 models the word. */
  function readHintPlan(word, L) {
    const w = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
    const chunks = [];
    const graphs = ['augh', 'eigh', 'ough', 'igh', 'tch', 'dge', 'ck', 'sh', 'ch', 'th', 'wh', 'ng', 'nk', 'qu', 'ai', 'ay', 'ee', 'ea', 'ey', 'oa', 'oe', 'ow', 'oo', 'ew', 'ui', 'ue', 'oi', 'oy', 'ou', 'aw', 'au', 'ie', 'ar', 'or', 'er', 'ir', 'ur', 'kn', 'wr'];
    const magic = !!(L && (L.focusKind === 'vce' || (L.focus || []).some((f) => /_e$/.test(f)))) && /[aeiou][^aeiou]e$/.test(w);
    let i = 0;
    const stem = magic ? w.slice(0, -1) : w;
    while (i < stem.length) {
      const g = graphs.find((x) => stem.indexOf(x, i) === i);
      chunks.push({ g: g || stem[i], silent: false });
      i += g ? g.length : 1;
    }
    if (magic) chunks.push({ g: 'e', silent: true });
    const vowel = chunks.filter((c) => /^[aeiou]$/.test(c.g) && !c.silent)[0];
    return { word: w, chunks: chunks, magic: magic, vowel: vowel ? vowel.g : '', focus: magic && vowel ? vowel.g + '_e' : ((L && L.label) || '') };
  }
  const PHONEME_CLIPS = { a:1, b:1, c:1, d:1, e:1, ee:1, f:1, g:1, h:1, i:1, j:1, k:1, l:1, m:1, n:1, o:1, oh:1, p:1, q:1, r:1, s:1, t:1, u:1, v:1, w:1, x:1, y:1, z:1 };
  function phonemeClip(g, magicVowel) {
    const key = magicVowel && g === 'o' ? 'oh' : magicVowel && g === 'e' ? 'ee' : g;
    if (PHONEME_CLIPS[key]) return 'audio/phonemes/' + key + '.mp3';
    if (PHONEME_CLIPS[g]) return 'audio/phonemes/' + g + '.mp3';
    return '';
  }
  function runReadHint(card, word, L, step, note) {
    const plan = readHintPlan(word, L);
    const wordEl = card.querySelector('.gt-readword');
    if (!wordEl) return;
    wordEl.innerHTML = '';
    plan.chunks.forEach((c, i) => {
      const span = h('span', { class: 'gt-hintbit' + (c.silent ? ' is-silent' : '') + (plan.magic && (c.g === plan.vowel || c.silent) ? ' is-focus' : '') }, c.g);
      span.dataset.i = String(i);
      wordEl.append(span);
    });
    if (step <= 1) {
      note.textContent = plan.magic ? plan.focus + ' says its name.' : 'Look at the spelling.';
      const clip = plan.vowel ? phonemeClip(plan.vowel, plan.magic) : '';
      if (clip) Snd.play(clip);
      return;
    }
    if (step === 2) {
      note.textContent = 'Sound it out.';
      let i = 0;
      const bits = Array.from(wordEl.children);
      const next = () => {
        if (i >= plan.chunks.length) return;
        bits.forEach((el) => el.classList.remove('is-now'));
        const c = plan.chunks[i];
        bits[i].classList.add('is-now');
        i++;
        if (c.silent) { next(); return; }
        const clip = phonemeClip(c.g, plan.magic && c.g === plan.vowel);
        if (!clip && c.g.length > 1) {
          let k = 0;
          const letters = c.g.split('');
          const one = () => {
            if (k >= letters.length) { next(); return; }
            const src = phonemeClip(letters[k++], false);
            Promise.resolve(src ? Snd.play(src) : null).then(one);
          };
          one();
          return;
        }
        Promise.resolve(clip ? Snd.play(clip) : null).then(() => next());
      };
      next();
      return;
    }
    note.textContent = 'This word is ' + plan.word + '. Now you say it.';
    sayText(plan.word);
  }
  /* xo: an external lesson already saved the gem; it passes { fresh, after } and we only celebrate. */
  function celebrate(app, L, si, xo, goBack) {
    const T = themeOf(L);
    const gems = gemsOf(L);
    const fresh = xo ? !!xo.fresh : !hasStop(L, gems, si);
    if (!xo) {
      const before = hereOf(L);
      if (fresh) { gems.push(stopIdAt(L, si)); saveGems(L, gems); setSitting(sitting() + 1); }
      walkFrom(L, before);
    }
    const after = xo ? xo.after : () => {
      if (allGemsIn(L) && fresh) { location.hash = base(L) + '/trail/end'; return; }
      if (fresh && sitting() >= SITTING && !PREVIEW_NEXT) { location.hash = base(L) + '/trail/bye'; return; }
      location.hash = base(L);
    };
    const view = shell(app, L, { title: fresh ? 'You got a gem!' : 'Gem safe', view: 'gem', confirm: false, count: gemLabel(gems), onNext: after, onBack: goBack || after });
    const pouch = h('div', { class: 'u11t-gembar gt-pouch is-big' });
    GEMS.forEach((g, i) => {
      const got = hasStop(L, gems, i) && (i !== si || !fresh || reduced());
      pouch.append(h('span', { class: 'u11t-gemslot' + (got ? ' got' : '') + (i === si ? ' is-target' : '') }, got ? h('img', { src: g[1], alt: '' }) : null));
    });
    const gem = h('img', { class: 'prize gt-prize', src: GEMS[si][1], alt: GEMS[si][0] });
    const name = cap(GEMS[si][0]) + '!';
    const card = h('div', { class: 'u11t-celebrate gt-celebrate gt-cheerscene', style: bgVars(T, true) }, pouch, h('div', { class: 'gt-gemspot' }, gem), h('p', { class: 'u11t-line' }, fresh ? name : 'Gem safe.'));
    view.stage.append(card);
    waitAfterSong(() => { Snd.seq([SFX.ding, SFX.done], 120).then(() => { if (view.scr.ok() && fresh) sayText(gemLine(GEMS[si][0])); }); });
    view.setReplay(() => Snd.seq([SFX.ding, SFX.done], 120));
    if (fresh && !reduced()) {
      sparkle(card.querySelector('.gt-gemspot'), 10);
      setTimeout(() => {
        if (!view.scr.ok()) return;
        const slot = pouch.children[si];
        const a = gem.getBoundingClientRect();
        const b = slot.getBoundingClientRect();
        const dx = (b.left + b.width / 2) - (a.left + a.width / 2);
        const dy = (b.top + b.height / 2) - (a.top + a.height / 2);
        const anim = gem.animate ? gem.animate([
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 40) + 'px) scale(.75) rotate(12deg)', opacity: 1, offset: 0.6 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + (b.width / Math.max(1, a.width)) + ')', opacity: 0.2 }
        ], { duration: 900, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }) : null;
        const land = () => {
          if (!view.scr.ok()) return;
          slot.classList.add('got', 'gt-land');
          slot.innerHTML = '';
          slot.append(h('img', { src: GEMS[si][1], alt: '' }));
          sparkle(slot, 6);
          Snd.play(SFX.tap);
        };
        if (anim) anim.onfinish = land; else land();
      }, 1300);
    }
    view.auto(fresh ? 3600 : 1800, after);
  }
  function goodbye(app, L) {
    const view = shell(app, L, { title: 'See you next time', view: 'bye', confirm: false, count: gemLabel(gemsOf(L)), onNext() { location.hash = base(L); } });
    view.stage.append(h('div', { class: 'u11t-card' }, h('img', { class: 'u11t-pose', src: 'img/u11-zip-frill-cheer.png', alt: 'Zip and Frill wave' }), h('p', { class: 'u11t-line' }, 'Great job, see you next time.')));
    view.setReplay(() => sayText('Great job, see you next time.'));
    sayText('Great job, see you next time.');
  }

  /* ---------- the end: ring this unit's bells ---------- */
  function endPrize(app, L) {
    const T = themeOf(L);
    const view = shell(app, L, { title: 'Ring the ' + bellsWord(T), view: 'end', confirm: false, count: gemLabel(gemsOf(L)), onNext() { location.hash = '#/u' + L.unit; }, onBack() { location.hash = base(L); } });
    const words = endWords(L);
    let checked = 0;
    const shape = bellOne(T);
    const introLine = 'Read each word out loud. Then tap its ' + shape + ' to check.';
    const endLine = endLineFor(L);
    const JINGLE = 'audio/sfx_bell_jingle.mp3';
    /* When every bell is checked, the scene softly changes to Zip and Frill cheering, painted into it. */
    const cheer = h('div', { class: 'u11t-bellcheer gt-bellcheer', hidden: true }, h('p', { class: 'u11t-line' }, 'You rang every ' + shape + '!'),
      h('p', { class: 'u11t-line gt-canread' }, 'You can read ' + canRead(L) + '!'));
    const cheerBg = h('div', { class: 'gt-cheerbg', role: 'img', 'aria-label': 'Zip and Frill cheer', style: T.cheer ? 'background-image:url(' + (wide() ? T.cheer : (T.cheerPhone || T.cheer)) + ')' : '' });
    const bells = h('div', { class: 'u11t-bells u11t-belltap gt-bells' });
    const micOn = !!(IR.readAloud && IR.readAloud.enabled() && IR.readAloud.supported && IR.readAloud.supported());
    words.forEach((w, n) => {
      const phrase = /\s/.test(w);
      const b = h('button', { class: 'u11t-bell gt-bell' + (phrase ? ' is-phrase' : ''), type: 'button', 'data-n': String(n + 1), 'aria-label': (n + 1) + '. ' + w + ' ' + shape, style: '--d:' + (n * 0.15) + 's' },
        badge(n + 1), h('img', { src: T.bellImg, alt: '' }), h('span', { class: 'u11t-bellword' }, wordNode(w, L, { sentence: phrase })));
      const pic = phrase ? '' : picSrc(w);
      const card = h('div', { class: 'gt-readcard' + (phrase ? ' is-phrase' : ''), 'data-word': w },
        h('span', { class: 'gt-readword' }, wordNode(w, L, phrase ? { sentence: true } : undefined)),
        pic ? h('img', { class: 'gt-readpic', src: pic, alt: '' }) : null);
      if (micOn && !/\s/.test(w)) {
        const mic = h('button', { class: 'ra-mic gt-readmic', type: 'button', 'aria-label': 'Tap the mic and read ' + w },
          h('span', { class: 'ra-micicon', html: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="5" width="14" height="24" rx="7" fill="#fff"/><path d="M11 22a13 13 0 0 0 26 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M24 35v7M17 42h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>' }),
          h('span', { class: 'ra-miclabel' }, 'Mic'));
        const hint = h('button', { class: 'gt-hintbtn', type: 'button' }, 'Hint');
        const note = h('p', { class: 'gt-readnote', role: 'status' }, 'Tap the mic and read');
        let listen = null;
        let hintStep = 0;
        let misses = 0;
        const setMic = (on) => {
          mic.classList.toggle('is-listening', !!on);
          mic.querySelector('.ra-miclabel').textContent = on ? 'Listening...' : 'Mic';
        };
        const setNote = (text, good) => {
          note.classList.toggle('is-good', !!good);
          note.classList.toggle('is-try', text === 'Try again');
          note.textContent = text;
        };
        const startListen = () => {
          if (!view.scr.ok() || !IR.readAloud.listenOnce || b.classList.contains('is-checked')) return;
          if (listen) listen.stop();
          setNote('Listening...', false);
          listen = IR.readAloud.listenOnce(w, {
            onListen() { setMic(true); setNote('Listening...', false); },
            onMatch() {
              listen = null;
              setMic(false);
              setNote('Tap the mic and read', false);
              /* Star praise only after the strict matcher accepts the word. */
              if (IR.readAloud.praise) IR.readAloud.praise(w);
              else if (IR.readAloud.chime) IR.readAloud.chime();
            },
            onRetry(heard) {
              listen = null;
              setMic(false);
              misses++;
              const said = String(heard || '').trim();
              setNote(said ? ('I heard: ' + said) : 'Try again', false);
            },
            onSilence() {
              listen = null;
              setMic(false);
              setNote('I did not hear a word. Try again.', false);
            },
            onUnavailable() {
              listen = null;
              mic.hidden = true;
              hint.hidden = true;
              setNote('', false);
            }
          });
        };
        mic.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          startListen();
        });
        hint.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          hintStep = hintStep >= 3 ? 3 : hintStep + 1;
          if (hintStep === 3 && misses < 2) hintStep = 2;
          runReadHint(card, w, L, hintStep, note);
        });
        card.append(mic, note, hint);
      }
      card.append(b);
      b.addEventListener('click', () => {
        /* Tap to check always works. The mic is optional and never gates the bell. */
        b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring');
        if (!reduced()) sparkle(b, 6);
        Snd.play(ringSfx(T)).then(() => sayText(w));
        if (b.classList.contains('is-checked')) return;
        b.classList.add('rung', 'is-checked');
        checked++;
        if (checked === words.length) {
          setTimeout(() => {
            if (!view.scr.ok()) return;
            const won = gemsOf(L);
            if (!hasStop(L, won, BELL_GEM)) { won.push(BELL_ID); saveGems(L, won); }
            view.setCount(gemLabel(won));
            cheer.hidden = false;
            cheerBg.classList.add('is-on');
            if (cheerBg.parentNode) cheerBg.parentNode.classList.add('is-allrung');
            bells.classList.add('gt-allrung');
            confetti(view.screen, T);
            /* Cheerful bell-chime melody after the finish line is read; a longer flourish when the whole unit is done.
               Plays through Snd, so the sound setting and leaving the screen both stop it. Never blocks navigation. */
            const wholeUnit = unitAllRung(L);
            Snd.seq([JINGLE, SFX.ding], 180).then(() => sayText(endLine)).then((ok) => {
              if (ok === false || !view.scr.ok()) return null;
              return Snd.seq(wholeUnit ? [LESSON_FANFARE, UNIT_FLOURISH] : [LESSON_FANFARE], 120);
            });
            view.glowNext();
          }, 900);
        }
      });
      bells.append(card);
    });
    /* Unit 4's phone art has open grass in the middle, so the big orange bell stands there until the cheer. */
    const bigBell = T.endBig ? h('img', { class: 'gt-endbig', src: T.bellImg, alt: '' }) : null;
    view.stage.append(h('div', { class: 'u11t-card u11t-endcard gt-endcard', style: bgVars(T) }, cheerBg, bigBell, h('p', { class: 'u11t-prompt' }, introLine), bells, cheer));
    const intro = () => sayText(introLine);
    view.setReplay(intro);
    intro();
  }

  /* The same Back to Unit pill as the trail map (used on the Practice list, which has no trail header). */
  function unitBackPill(L) {
    const b = h('button', { class: 'u11t-unit gt-practice-back', type: 'button', 'aria-label': 'Back to Unit' }, icon('back'), 'Back to Unit');
    b.addEventListener('click', () => { Snd.stop(); location.hash = '#/u' + L.unit; });
    return b;
  }
  /* The Practice list (one game plus a More games link) is gone. Deep links land on the unit page. */
  function practice(app, L) {
    location.replace('#/u' + (L && L.unit != null ? L.unit : ''));
  }

  /* ---------- library rows for these stories ---------- */
  function books() {
    const done = readsDone();
    return PACK.lessons.filter((L) => THEMES[L.unit] && L.key !== 'u11' && L.story && L.story.length).map((L) => ({
      id: L.key, title: L.storyTitle, thumb: L.story[0].img, blurb: L.story[0].text, unit: L.unit,
      lessonKey: L.key, lessonName: L.name, lessonN: L.n,
      lessonLabel: L.unit === 0 ? (L.name || 'Foundations') : ('Lesson ' + IR.kidLesson(L.n) + ' \u00b7 ' + L.name),
      href: base(L) + '/story', read: !!done[L.key]
    }));
  }

  /* All spoken lines, for tools/build_gt_lines.py. */
  function spoken() {
    const out = new Set(['Tap the next stop on the trail.', 'Ring the bell!', 'Ring the gong!', 'Tap the word that names the picture.', 'Tap the word you hear.', 'Build the word you hear.', 'Change one sound.', 'Change one sound. Tap the new word.', 'Where is the slug snug?',
      'Pick the picture that matches the word.', 'Tap the ending that makes the word.', 'Tap the letter that makes the word.',
      'Tap the ending onto the word.', 'Tap the letters that make the word.', 'Finish the sentence.', 'Tap the missing letters.',
      'Your turn.', 'Now this one.', 'Next one.', 'You try.', 'Green or red?',
      'Read the word. Tap its blend.',
      'Read the word. Tap its vowel.', 'Read the word. Is it a floss word?', 'Read the word. Tap its digraph.',
      'Read the word. Tap its glued sound.', NGHEAR_LINE, BLEND_LINE,
      'Read each word out loud. Then tap its gong to check.',
      'Read each word out loud. Then tap its bell to check.',
      'You got all the gems! Tap each gong and read its word.',
      'You got all the gems! Tap each bell and read its word.', 'Great job, see you next time.', 'This one is still locked.']);
    Object.keys(THEMES).forEach((u) => out.add(THEMES[u].intro));
    GEMS.forEach((g) => out.add(gemLine(g[0])));
    PACK.lessons.filter((L) => THEMES[L.unit]).forEach((L) => {
      if (L.key === 'u11') { out.add(endLineFor(L)); return; }
      if (L.fishLabel) out.add(fishQ(L));
      if ((L.bins && isYesNoBins(L.bins)) || (L.fishYes && L.fishYes.length)) {
        const pat = L.bins && isYesNoBins(L.bins) ? cleanPat(yesBin(L.bins).label) : patternLabel(L);
        out.add(ynDirection(L, pat));
      }
      (L.pa || []).forEach((g) => {
        if (!g || g.type !== 'yesno' || isLengthGame(g)) return;
        const pat = cleanPat(g.label) || patternLabel(L);
        const where = /end/.test(g.post || '') ? 'ends in' : (/start/.test(g.pre || '') ? 'starts with' : ynWhere(L));
        out.add('Press the green button if the word ' + where + ' ' + patternSpeech(pat) + '. Press the red button if it does not.');
      });
      if (L.finish && (L.finish.items || []).length) out.add(L.finish.prompt || FINISH_DIR);
      (L.pa || []).forEach((g) => { if (g && g.type === 'pick' && g.answer === 'word') out.add(g.prompt || PICWORD_DIR); });
      (L.meet || []).forEach((m) => { if (m && m.try && m.try.prompt) out.add(m.try.prompt); });
      out.add(endLineFor(L));
      chainPairs(L).forEach((p) => out.add(chainLine(p.from, p.answer)));
      changeItems(L).forEach((item) => {
        out.add(changePrompt(item));
        out.add(changeHintLine(item));
      });
      if (L.changeDemo) {
        const d = Object.assign({}, changePartInfo(L.changeDemo.from, L.changeDemo.to, L), L.changeDemo, { from: L.changeDemo.from, answer: L.changeDemo.to });
        out.add(changeDemoLine(d));
        out.add('This is ' + d.from + '.');
        out.add('Change the ' + d.part + '.');
        out.add('Now it says ' + d.answer + '.');
        out.add(changePrompt(d));
        out.add(changeHintLine(d));
      }
      L.sentences.map((s) => blankOf(L, s)).filter(Boolean).slice(0, 4).forEach((x) => { out.add(x.say); out.add(x.text); });
      const cp = chantPack(L); (cp.lines || []).forEach((ln) => out.add(ln)); if (cp.intro) out.add(cp.intro);
      out.add(FILL_DIR); out.add(ASK_DIR);
      (ASK[L.key] || []).forEach((q) => { out.add(q.q); out.add(q.line); });
      (L.pa || []).forEach((g) => {
        if (g && g.line) out.add(g.line);
        if (g && isLengthGame(g) && !g.line) out.add(lengthDir(g));
      });
      if (L.sortPrompt) out.add(L.sortPrompt);
      /* Foundations Teams 2-7 had no audio/<key>_s_<n>.mp3 page files. Their story lines need a clip so the fallback can play a full line. */
      if (L.unit === 0) (L.story || []).forEach((pg) => { if (pg && pg.text) out.add(pg.text); });
    });
    /* IR-35: a data pack can list extra lines it says itself (Foundations meet pages, letter games). */
    PACKS.forEach((p) => (p.spoken || []).forEach((t) => out.add(t)));
    Object.values(window.IR_STOP1_CHANTS || {}).forEach((cp) => { if (cp.intro) out.add(cp.intro); (cp.lines || []).forEach((ln) => out.add(ln)); });
    return Array.from(out);
  }

  /* Unit home page data for the shared unit landing (js/unitlanding.js draws it, IR.unitLanding).
     One renderer for every unit 1 to 12: banner scene, lesson cards with gem counts, Stories and Practice. */
  function unitLandingFor(app, u) {
    const T = THEMES[u];
    const pk = PACK_UNITS[u];
    const ls = lessonsIn(u);
    const extTeach = IR.unitTeach && IR.unitTeach[u];
    const plan = (key) => {
      const own = teachOf(u, key);
      if (own && (own.slides || (own.files && own.files.length))) return own;
      return extTeach ? (extTeach(key) || own || {}) : (own || {});
    };
    const cfg = {
      unit: u, kicker: T.kicker || '', name: T.name, sounds: T.sounds,
      bell: T.bell, bellDark: T.bellDark, bellSoft: T.bellSoft, rainbow: !!T.rainbow,
      scene: T.opening, sceneAlt: T.openingAlt || '',
      intro: T.intro,
      lessons: ls.map((L) => ({
        n: L.n, key: L.key,
        title: u === 4 ? (L.key === 'u41' ? 'ng' : 'nk') : (L.cardTitle || L.name),
        note: L.storyTitle || '',
        href: '#/u' + u + '/' + L.key,
        pages: (L.story || []).map((pg) => pg.img).filter(Boolean),
        done: gemsOf(L).length, total: GEMS.length,
        slides: (plan(L.key) || {}).slides || '',
        more: ((plan(L.key) || {}).files || []).map((f) => ({ label: f.title, href: f.href }))
      })),
      review: u === 4 ? '#/review3' : (pk && pk.review) || '#/u' + u + '/review',
      library: '#/library/u' + u,
      hub: plan('hub'),
      gems: GEMS.map((g) => g[1]),
      say: (text) => sayText(text)
    };
    /* IR-35 Foundations: the pack builds its own cards (seven teams) and sets the Slides and Printables lists. */
    if (pk && pk.landing) pk.landing(cfg, { gemsOf: gemsOf, lessonOf: lessonOf, total: GEMS.length, soundOff: () => !!(IR.foundationsSoundOff && IR.foundationsSoundOff()) });
    (cfg.lessons || []).forEach((L) => {
      const t = plan(L.key) || {};
      if (!L.slides && t.slides) L.slides = t.slides;
      if (!L.more || !L.more.length) L.more = (t.files || []).map((f) => ({ label: f.title, href: f.href }));
    });
    IR.unitLanding(app, cfg);
  }
  /* IR-100: the materials list a unit's Slides and Printables menu uses, for the All Teacher Guides and Printables page. */
  IR.unitMaterialsData = function (u) {
    const T = THEMES[u] || {};
    const pk = PACK_UNITS[u];
    const ls = lessonsIn(u);
    const extTeach = IR.unitTeach && IR.unitTeach[u];
    const plan = (key) => {
      const own = teachOf(u, key);
      if (own && (own.slides || (own.files && own.files.length))) return own;
      return extTeach ? (extTeach(key) || own || {}) : (own || {});
    };
    const cfg = {
      unit: u,
      lessons: ls.map((L) => ({
        n: L.n, key: L.key,
        title: u === 4 ? (L.key === 'u41' ? 'ng' : 'nk') : (L.cardTitle || L.name),
        slides: (plan(L.key) || {}).slides || '',
        more: ((plan(L.key) || {}).files || []).map((f) => ({ label: f.title, href: f.href }))
      })),
      hub: plan('hub')
    };
    if (pk && pk.landing) pk.landing(cfg, { gemsOf: gemsOf, lessonOf: lessonOf, total: GEMS.length, soundOff: () => !!(IR.foundationsSoundOff && IR.foundationsSoundOff()) });
    (cfg.lessons || []).forEach((L) => {
      const t = plan(L.key) || {};
      if (!L.slides && t.slides) L.slides = t.slides;
      if (!L.more || !L.more.length) L.more = (t.files || []).map((f) => ({ label: f.title, href: f.href }));
    });
    return { unit: u, name: T.name || '', lessons: cfg.lessons || [], hub: ((cfg.hub || plan('hub') || {}).files) || [] };
  };

  function unit4Hub(app) { unitLandingFor(app, 4); }

  /* Unit 4 has no older u-route, so the gem trail answers #/u4 itself (js/screens.js calls this first). */
  function route4(hash, app) {
    const m = /^#\/u(\d+)(?:\/(.*))?$/.exec(hash);
    if (!m) return false;
    const u = parseInt(m[1], 10);
    /* Unit 4, and every unit that has a gem trail data pack (Units 5 and up, IR-30). */
    if (u !== 4 && !PACK_UNITS[u]) return false;
    const rest = (m[2] || '').replace(/\/$/, '');
    if (!rest) { opening(app, u); return true; }
    if (u === 0 && rest === 'review') { location.replace('#/u0'); return true; }
    const fm = u === 0 ? /^review\/([a-z]+)$/.exec(rest) : null;
    if (fm) { playFoundationsMixed(app, fm[1]); return true; }
    if (rest === 'review') { if (u === 4) { location.replace('#/review3'); return true; } return false; }
    const lm = new RegExp('^(u' + u + '\\d)(?:/(.*))?$').exec(rest);
    const L = lm ? lessonOf(lm[1]) : null;
    if (!L) return false;
    const sub = lm[2] || '';
    if (sub === 'read') { readStory(app, L, base(L)); return true; }
    if (u !== 4 && !IR.gemTrail.wants(L, sub)) return false;
    IR.gemTrail.open(app, L, IR.gemTrail.wants(L, sub) ? sub : '');
    return true;
  }
  IR.unitHrefs = IR.unitHrefs || [];
  if (P4) IR.unitHrefs.push({ units: [4], href: () => '#/u4' });
  Object.keys(PACK_UNITS).forEach((u) => IR.unitHrefs.push({ units: [parseInt(u, 10)], href: () => '#/u' + u }));

  /* ---------- Songs index (home page Songs) ----------
     One row per lesson that has a song stop, in course order. Everything is read from the same data the song stop plays:
     the song registry (Units 2 and up, from the data_gt_uN.js packs), the Unit 1 songs, and Unit 1.1's own trail.
     A row has src only when an MP3 is wired in. */
  const U11_SONG = { title: 'Open Wide, Say /a/', src: 'audio/songs/u11_short_a.mp3', cover: { src: 'img/u11-song-cover.jpg', alt: 'Open Wide, Say /a/' } };
  function songIndex() {
    const rows = [];
    PACK.lessons.forEach((L, i) => {
      const hasStop = L.key === 'u11' || stopsOf(L).some((st) => (st.beats || [st.id]).indexOf('song') >= 0);
      if (!hasStop) return;
      const cfg = L.key === 'u11' ? U11_SONG : (INLINE_SONGS[L.key] || SONG_REGISTRY[L.key]);
      if (!cfg) return;
      const T = THEMES[L.unit] || {};
      rows.push({
        key: L.key, unit: L.unit, order: i,
        unitName: L.unit === 0 ? 'Foundations' : 'Unit ' + L.unit,
        unitTitle: T.name || '',
        bell: T.bell || '#CD7F32',
        lessonLabel: L.unit === 0 ? L.name : 'Lesson ' + IR.kidLesson(L.n) + ' \u00b7 ' + L.name,
        title: cfg.title,
        src: cfg.src || null,
        cover: cfg.cover || null
      });
    });
    return rows.map((r, n) => [r, n]).sort((a, b) => (a[0].unit - b[0].unit) || (a[1] - b[1])).map((x) => x[0]);
  }
  /* Opens one song on its own page. Back goes straight to the Songs index. */
  function songPlayer(app, key) {
    const L = lessonOf(key);
    if (!L) return false;
    const fromSongsHub = IR.hubOrigin && IR.hubOrigin() === 'songs';
    const leave = () => { Snd.stop(); clearTimeout(timer); location.hash = fromSongsHub && IR.hubHome ? IR.hubHome('songs') : '#/songs'; };
    const ctx = { app: app, L: L, si: 0, next: leave, prev: leave };
    if (ext(L)) { if (!IR.u11Trail || !IR.u11Trail.song) return false; IR.u11Trail.song(ctx); } else PLAY.song(ctx);
    const old = app.querySelector('.u11t-unit');
    if (old) {
      const btn = old.cloneNode(true);
      btn.setAttribute('aria-label', 'Back to Songs');
      btn.lastChild.textContent = 'Back to Songs';
      old.replaceWith(btn);
      btn.addEventListener('click', leave);
    }
    const songScreen = app.querySelector('.screen');
    if (songScreen && IR.storyLessonMark && !songScreen.querySelector('.gt-stopmark')) {
      const bar = songScreen.querySelector('.u11t-bar');
      const lessonNum = L.n != null && IR.kidLesson ? IR.kidLesson(L.n) : '';
      if (bar) bar.append(IR.storyLessonMark({ unit: L.unit, lesson: lessonNum, lessonName: L.name || '' }));
    }
    const songUnder = songScreen && songScreen.querySelector('.gt-stopunder');
    if (fromSongsHub && songUnder) songUnder.remove();
    const songDots = songScreen && songScreen.querySelector('.gt-stopdots');
    if (fromSongsHub && songDots) songDots.remove();
    /* On its own page the song has no next stop: Back to Songs is the way out. */
    const songView = { screen: app.querySelector('.screen'), scr: { ok: function () { return !!app.querySelector('.screen'); } } };
    if (IR.songAttach) IR.songAttach(songView, key);
    return true;
  }

  IR.gemTrail = {
    has(u) { return !!THEMES[u]; },
    songIndex: songIndex,
    songPlayer: songPlayer,
    route4: route4,
    sayAs: sayAs,
    registerSong(key, cfg) { SONG_REGISTRY[key] = cfg; },
    /* IR-35: a data pack can add its own play beats (js/foundation/trail.js). kit gives them the engine's own pieces. */
    registerPlay(name, fn) { PLAY[name] = fn; },
    get kit() {
      return { shell: shell, sayText: sayText, cueWord: cueWord, whenDone: whenDone, playRounds: playRounds, choiceRow: choiceRow, wordNode: wordNode, pic: pic, picSrc: picSrc, badge: badge,
        speakerBtn: speakerBtn, cheerBuddy: cheerBuddy, sparkle: sparkle, goAfterRight: goAfterRight, stopName: stopName, reduced: reduced, SFX: SFX, FOCUS: FOCUS, ART: ART,
        others: others, realWords: realWords, themeOf: themeOf };
    },
    songStopFor: songStopFor,
    lessonsIn: lessonsIn,
    /* One lesson's trail progress, for Home and the trail map. Keys stay ir_gt_<lesson>_prog and ir_u11_prog. */
    stopIds(key) {
      const L = lessonOf(key);
      return L ? trailStops(L).map((st) => st.id) : [];
    },
    lessonState(key) {
      const L = lessonOf(key);
      if (!L) return { unit: null, done: false, played: false, at: 0 };
      const gems = gemsOf(L);
      const check = !!(IR.isDone && (IR.isDone(L.key + '_check') || (L.key === 'u41' && IR.isDone('check')) || (L.key === 'u42' && IR.isDone('nk_check'))));
      let at = 0;
      const acts = (IR.S && IR.S().progress && IR.S().progress.activities) || {};
      Object.keys(acts).forEach((id) => {
        if (id !== L.key && id.indexOf(L.key + '_') !== 0 && !(L.key === 'u41' && id === 'check') && !(L.key === 'u42' && id === 'nk_check')) return;
        const t = Date.parse(acts[id] && acts[id].lastCompletedAt || '') || 0;
        if (t > at) at = t;
      });
      return { unit: L.unit, done: allGemsIn(L) || check, played: gems.length > 0 || check || at > 0, at: at };
    },
    wants(L, sub) { return !!THEMES[L.unit] && (!sub || /^(trail|practice|story)(\/|$)/.test(sub)); },
    opening: opening,
    _celebrate: celebrate,
    open(app, L, sub) {
      const rest = sub || '';
      if (!rest) { map(app, L); return; }
      if (rest === 'story') { readStory(app, L, '#/library/u' + L.unit); return; }
      if (rest === 'practice') { practice(app, L); return; }
      const pm = /^practice\/([a-z]+)$/.exec(rest);
      const unitHome = '#/u' + L.unit;
      if (pm && PLAY[pm[1]]) {
        const back = () => { Snd.stop(); location.hash = unitHome; };
        PLAY[pm[1]]({ app: app, L: L, si: -1, next: back, prev: back });
        return;
      }
      if (pm && IR.u123Step) { if (!IR.u123Step(app, L, pm[1], unitHome)) practice(app, L); return; }
      const t = rest.replace(/^trail\/?/, '');
      if (!t) { map(app, L); return; }
      if (ext(L)) { map(app, L); return; }
      if (t === 'end') { if (!allGemsIn(L) && IR.studentLocks()) { map(app, L); return; } endPrize(app, L); return; }
      if (t === 'bye') { goodbye(app, L); return; }
      if (t === 'song') {
        /* Slide decks link here (Song Stop slide): the teacher opens the lesson song even when the stop is still locked on this device. */
        let si = stopsOf(L).findIndex((st) => st.id === 'song');
        if (si < 0) si = stopsOf(L).findIndex((st) => (st.beats || []).indexOf('song') >= 0);
        /* IR-84: Foundations rides the song with Meet the letters (beats ['fmeet', 'song']), so open the song step, not step 1. */
        if (si >= 0) { runStop(app, L, si, (stopsOf(L)[si].beats || []).indexOf('song')); return; }
        map(app, L); return;
      }
      const m = /^(\d+)$/.exec(t);
      if (m) {
        const si = parseInt(m[1], 10);
        if (si > hereOf(L) && IR.studentLocks()) { map(app, L); return; }
        runStop(app, L, si);
        return;
      }
      map(app, L);
    },
    /* Used by js/u11trail.js so the approved Unit 1 short a trail gets the same map, gems and ending. */
    mapExt(app, key) { const L = lessonOf(key); if (L) map(app, L); },
    celebrateExt(app, key, si, fresh, after) { const L = lessonOf(key); if (L) celebrate(app, L, si, { fresh: fresh, after: after }); },
    endExt(app, key) { const L = lessonOf(key); if (L) endPrize(app, L); },
    cheer(screen) { cheerBuddy(screen); },
    sidebar(unit, key, here) { const L = key ? lessonOf(key) : null; return THEMES[unit] ? sidebar(THEMES[unit], L, here) : null; },
    placeLabel(unit, key) { const T = THEMES[unit]; return T ? whereLabel(T, key ? lessonOf(key) : null) : ''; },
    unitGameList: unitGameList,
    books: books,
    spoken: spoken,
    sentPic: sentPic,
    picSrc: picSrc,
    lessonWordBank: lessonWordBank,
    mapTitle: mapTitleFor,
    dealFrom: dealFrom,
    resetWordPlan: resetWordPlan,
    fillItems: fillItems,
    isNameWord: isNameWord,
    pickFillDistractors: pickFillDistractors,
    reviewWords: reviewWords,
    fillScore: fillScore,
    fillFrame: fillFrame,
    /* Unit 0 (Foundations) is not a numbered unit: the Library and Practice pickers do not list it. */
    themes: Object.keys(THEMES).filter((k) => k !== '0').reduce((o, k) => { o[k] = THEMES[k]; return o; }, {}),
    stops: STOPS,
    stopsOf: stopsOf,
    changePrompt: changePrompt,
    changeItems: changeItems,
    playSortName: 'sort',
    standBeside: standBeside,
    trails: TRAILS,
    trailOf: trailName
  };
  if (IR.storyLane) IR.storyLane('gt', function () {
    const read = /\/read$/.test(location.hash || '');
    return PACK.lessons.filter(function (L) { return L && L.story && L.story.length && THEMES[L.unit]; }).slice().sort(function (a, b) {
      if (a.unit !== b.unit) return a.unit - b.unit;
      return (parseFloat(String(a.n)) || 0) - (parseFloat(String(b.n)) || 0);
    }).map(function (L) {
      return {
        id: L.key,
        unit: L.unit,
        title: L.storyTitle || L.name || '',
        href: '#/u' + L.unit + '/' + L.key + (read ? '/read' : '/story')
      };
    });
  });
})();
