/* Stop 1 Direct Instruction configs for Units 11 to 16 (u111, u112, u121, u122, u123, u131, u132, u133, u142, u151, u152, u153, u161, u162, u163).
   Unit 1 Lesson 1 (u11) and Unit 14 Lesson 1 (u141) keep their own configs in js/stop1_direct.js and are not touched here.
   Registered via IR.stop1Direct.register() like js/data_stop1_u1_5.js.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate +0%, pitch +0Hz).
   Isolated sounds ALWAYS play clean recorded clips in audio/phonemes/ or audio/snd/. Where no recorded isolated clip exists
   (the /yoo/ sound in few, the /f/ sound in tough), the whole keyword is played instead, so Jenny never says an isolated phoneme. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.stop1Direct || !IR.stop1Direct.register) return;
  const A = 'audio/stop1/';
  const PH = 'audio/phonemes/';
  const SND = 'audio/snd/';
  const SETTLE = 350;
  const W = (w) => 'audio/w_' + w + '.mp3';
  const B2 = 'Tap the glowing team tile to finish each word. Watch it hop into its group.';

  /* Build item helper: the team tile snaps into the empty spot to finish the word. */
  function b(word, pre, team, post, g, mark) {
    const o = { pre: pre, team: team, post: post, word: word, audio: W(word), g: g };
    if (mark) o.mark = mark;
    return o;
  }
  function hear(answer, choices) {
    return { kind: 'hear', answer: answer, audio: W(answer), choices: choices.map((c) => [c, W(c)]) };
  }

  IR.stop1Direct.register({
    /* ---------- UNIT 11: Long A and E Teams ---------- */
    u111: {
      unit: 11, lesson: 1, focus: 'ai, ay', settleMs: SETTLE,
      sound: SND + 'long_a.mp3',
      tiles: [{ t: 'ai', label: 'ai' }, { t: 'ay', label: 'ay' }],
      keyPic: 'img/u11pics/rain.webp', keyWord: 'rain', keyAudio: W('rain'),
      live: [
        { team: 'ai', letters: ['a', 'i'], pre: 'r', post: 'n', word: 'rain', pic: 'img/u11pics/rain.webp', audio: W('rain'), sound: SND + 'long_a.mp3' },
        { team: 'ay', letters: ['a', 'y'], pre: 'd', post: '', word: 'day', pic: 'img/stop1/day.webp', audio: W('day'), sound: SND + 'long_a.mp3' }
      ],
      b1: [A + 'b1_u111_a.mp3', SND + 'long_a.mp3', A + 'b1_u111_b.mp3', SND + 'long_a.mp3', A + 'b1_u111_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ai', where: 'Middle of a word', g: 0 }, { team: 'ay', where: 'End of a word', g: 1 }],
      b1Examples: [
        { word: 'rain', pic: 'img/u11pics/rain.webp', audio: W('rain'), team: 'ai', pre: 'r', post: 'n', beats: ['r', 'ai', 'n'], g: 0 },
        { word: 'day', pic: 'img/stop1/day.webp', audio: W('day'), team: 'ay', pre: 'd', post: '', beats: ['d', 'ay'], g: 1 },
        { word: 'train', pic: 'img/u11pics/train.webp', audio: W('train'), team: 'ai', pre: 'tr', post: 'n', beats: ['tr', 'ai', 'n'], g: 0 },
        { word: 'mail', pic: 'img/stop1/mail.webp', audio: W('mail'), team: 'ai', pre: 'm', post: 'l', beats: ['m', 'ai', 'l'], g: 0 },
        { word: 'play', pic: 'img/stop1/play.webp', audio: W('play'), team: 'ay', pre: 'pl', post: '', beats: ['pl', 'ay'], g: 1 },
        { word: 'stay', pic: 'img/stop1/stay.webp', audio: W('stay'), team: 'ay', pre: 'st', post: '', beats: ['st', 'ay'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.54, stage: 'team', live: 0 },
        { clip: 0, at: 1.04, stage: 'team', live: 1 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 2.24, stage: 'team', live: 0 },
        { clip: 2, at: 3.46, stage: 'example', ex: 0 },
        { clip: 2, at: 5.22, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.18, stage: 'example', ex: 1 }
      ],
      b1cap: "Long a teams ai and ay! Both say /A/. English words do not end in the letter i, so ai stays in the middle like rain, and y steps in to spell ay at the end like day.",
      why: "No English word ends in i.",
      whySlots: true,
      b2: [A + 'b2_u111_build.mp3'],
      b2cap: B2,
      buildTiles: ['ai', 'ay'],
      build: [
        b('rain', 'r', 'ai', 'n', 0), b('train', 'tr', 'ai', 'n', 0), b('mail', 'm', 'ai', 'l', 0),
        b('day', 'd', 'ay', '', 1), b('play', 'pl', 'ay', '', 1), b('stay', 'st', 'ay', '', 1)
      ],
      groups: [
        { team: 'ai', where: 'Middle of a word', pic: 'img/u11pics/rain.webp', words: [] },
        { team: 'ay', where: 'End of a word', pic: 'img/stop1/day.webp', words: [] }
      ],
      checks: [hear('rain', ['rain', 'day', 'play']), hear('play', ['train', 'play', 'mail']), hear('train', ['stay', 'day', 'train'])]
    },

    u112: {
      unit: 11, lesson: 2, focus: 'ee, ea, ey', settleMs: SETTLE,
      sound: SND + 'long_e.mp3',
      tiles: [{ t: 'ee', label: 'ee' }, { t: 'ea', label: 'ea' }, { t: 'ey', label: 'ey' }],
      keyPic: 'img/u11pics/bee.webp', keyWord: 'bee', keyAudio: W('bee'),
      live: [
        { team: 'ee', letters: ['e', 'e'], pre: 'b', post: '', word: 'bee', pic: 'img/u11pics/bee.webp', audio: W('bee'), sound: SND + 'long_e.mp3' },
        { team: 'ea', letters: ['e', 'a'], pre: 'b', post: 'ch', word: 'beach', pic: 'img/u11pics/beach.webp', audio: W('beach'), sound: SND + 'long_e.mp3' },
        { team: 'ey', letters: ['e', 'y'], pre: 'k', post: '', word: 'key', pic: 'img/u11pics/key.webp', audio: W('key'), sound: SND + 'long_e.mp3' }
      ],
      b1: [A + 'b1_u112_a.mp3', SND + 'long_e.mp3', A + 'b1_u112_b.mp3', SND + 'long_e.mp3', A + 'b1_u112_c.mp3', SND + 'long_e.mp3', A + 'b1_u112_d.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ee', where: 'e + e team', g: 0 }, { team: 'ea', where: 'e + a team', g: 1 }, { team: 'ey', where: 'End of a word', g: 2 }],
      b1Examples: [
        { word: 'bee', pic: 'img/u11pics/bee.webp', audio: W('bee'), team: 'ee', pre: 'b', post: '', beats: ['b', 'ee'], g: 0 },
        { word: 'feet', pic: 'img/stop1/feet.webp', audio: W('feet'), team: 'ee', pre: 'f', post: 't', beats: ['f', 'ee', 't'], g: 0 },
        { word: 'beach', pic: 'img/u11pics/beach.webp', audio: W('beach'), team: 'ea', pre: 'b', post: 'ch', beats: ['b', 'ea', 'ch'], g: 1 },
        { word: 'key', pic: 'img/u11pics/key.webp', audio: W('key'), team: 'ey', pre: 'k', post: '', beats: ['k', 'ey'], g: 2 },
        { word: 'tree', pic: 'img/u11pics/tree.webp', audio: W('tree'), team: 'ee', pre: 'tr', post: '', beats: ['tr', 'ee'], g: 0 },
        { word: 'leaf', pic: 'img/u11pics/leaf.webp', audio: W('leaf'), team: 'ea', pre: 'l', post: 'f', beats: ['l', 'ea', 'f'], g: 1 },
        { word: 'honey', pic: 'img/stop1/honey.webp', audio: W('honey'), team: 'ey', pre: 'hon', post: '', beats: ['h', 'o', 'n', 'ey'], g: 2 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.60, stage: 'team', live: 0 },
        { clip: 0, at: 1.36, stage: 'team', live: 1 },
        { clip: 0, at: 2.22, stage: 'team', live: 2 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 },
        { clip: 2, at: 0.54, stage: 'example', ex: 1 },
        { clip: 2, at: 2.08, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.16, stage: 'example', ex: 2 },
        { clip: 4, at: 2.68, stage: 'team', live: 2 },
        { clip: 5, at: 0.00, stage: 'sound', live: 2 },
        { clip: 6, at: 0.14, stage: 'example', ex: 3 }
      ],
      b1cap: "Long e teams ee, ea, and ey! Use ee at the end or in the middle, like bee and feet. Use ea in the middle, like beach. At the end, y can step in for ey like key.",
      why: "ee can go at the end.",
      whySlots: true,
      whyByTeam: {"ee": "ee can go at the end.", "ea": "ea stays in the middle.", "ey": "ey goes at the end."},
      b2: [A + 'b2_u112_build.mp3'],
      b2cap: B2,
      buildTiles: ['ee', 'ea', 'ey'],
      build: [
        b('bee', 'b', 'ee', '', 0), b('tree', 'tr', 'ee', '', 0),
        b('beach', 'b', 'ea', 'ch', 1), b('leaf', 'l', 'ea', 'f', 1),
        b('key', 'k', 'ey', '', 2), b('honey', 'hon', 'ey', '', 2)
      ],
      groups: [
        { team: 'ee', where: 'e + e team', pic: 'img/u11pics/bee.webp', words: [] },
        { team: 'ea', where: 'e + a team', pic: 'img/u11pics/beach.webp', words: [] },
        { team: 'ey', where: 'End of a word', pic: 'img/u11pics/key.webp', words: [] }
      ],
      checks: [hear('bee', ['bee', 'beach', 'key']), hear('leaf', ['tree', 'leaf', 'honey']), hear('key', ['beach', 'bee', 'key'])]
    },

    /* ---------- UNIT 12: Long O and I Teams ---------- */
    u121: {
      unit: 12, lesson: 1, focus: 'oa, oe', settleMs: SETTLE,
      sound: SND + 'long_o.mp3',
      tiles: [{ t: 'oa', label: 'oa' }, { t: 'oe', label: 'oe' }],
      keyPic: 'img/u12pics/boat.webp', keyWord: 'boat', keyAudio: W('boat'),
      live: [
        { team: 'oa', letters: ['o', 'a'], pre: 'b', post: 't', word: 'boat', pic: 'img/u12pics/boat.webp', audio: W('boat'), sound: SND + 'long_o.mp3' },
        { team: 'oe', letters: ['o', 'e'], pre: 't', post: '', word: 'toe', pic: 'img/u12pics/toe.webp', audio: W('toe'), sound: SND + 'long_o.mp3' }
      ],
      b1: [A + 'b1_u121_a.mp3', SND + 'long_o.mp3', A + 'b1_u121_b.mp3', SND + 'long_o.mp3', A + 'b1_u121_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'oa', where: 'Middle of a word', g: 0 }, { team: 'oe', where: 'End of a word', g: 1 }],
      b1Examples: [
        { word: 'boat', pic: 'img/u12pics/boat.webp', audio: W('boat'), team: 'oa', pre: 'b', post: 't', beats: ['b', 'oa', 't'], g: 0 },
        { word: 'toe', pic: 'img/u12pics/toe.webp', audio: W('toe'), team: 'oe', pre: 't', post: '', beats: ['t', 'oe'], g: 1 },
        { word: 'coat', pic: 'img/u12pics/coat.webp', audio: W('coat'), team: 'oa', pre: 'c', post: 't', beats: ['c', 'oa', 't'], g: 0 },
        { word: 'toad', pic: 'img/u12pics/toad.webp', audio: W('toad'), team: 'oa', pre: 't', post: 'd', beats: ['t', 'oa', 'd'], g: 0 },
        { word: 'hoe', pic: 'img/u12pics/hoe.webp', audio: W('hoe'), team: 'oe', pre: 'h', post: '', beats: ['h', 'oe'], g: 1 },
        { word: 'doe', pic: 'img/u12pics/doe.webp', audio: W('doe'), team: 'oe', pre: 'd', post: '', beats: ['d', 'oe'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.68, stage: 'team', live: 0 },
        { clip: 0, at: 1.34, stage: 'team', live: 1 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 2.24, stage: 'team', live: 0 },
        { clip: 2, at: 3.54, stage: 'example', ex: 0 },
        { clip: 2, at: 4.32, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.16, stage: 'example', ex: 1 }
      ],
      b1cap: "Long o teams oa and oe! Both say /O/. English rarely ends a word with oa, so oa stays in the middle like boat, and oe goes at the end like toe.",
      why: "oa stays in the middle.",
      whySlots: true,
      whyByTeam: {"oa": "oa stays in the middle.", "oe": "oe goes at the end."},
      b2: [A + 'b2_u121_build.mp3'],
      b2cap: B2,
      buildTiles: ['oa', 'oe'],
      build: [
        b('boat', 'b', 'oa', 't', 0), b('coat', 'c', 'oa', 't', 0), b('toad', 't', 'oa', 'd', 0),
        b('toe', 't', 'oe', '', 1), b('hoe', 'h', 'oe', '', 1), b('doe', 'd', 'oe', '', 1)
      ],
      groups: [
        { team: 'oa', where: 'Middle of a word', pic: 'img/u12pics/boat.webp', words: [] },
        { team: 'oe', where: 'End of a word', pic: 'img/u12pics/toe.webp', words: [] }
      ],
      checks: [hear('boat', ['boat', 'toe', 'hoe']), hear('toe', ['coat', 'toe', 'toad']), hear('coat', ['doe', 'hoe', 'coat'])]
    },

    u122: {
      unit: 12, lesson: 2, focus: 'ow (snow)', settleMs: SETTLE,
      sound: SND + 'long_o.mp3',
      tiles: [{ t: 'ow', label: 'ow' }],
      keyPic: 'img/u12pics/snow.webp', keyWord: 'snow', keyAudio: W('snow'),
      live: [
        { team: 'ow', letters: ['o', 'w'], pre: 'sn', post: '', word: 'snow', pic: 'img/u12pics/snow.webp', audio: W('snow'), sound: SND + 'long_o.mp3' }
      ],
      b1: [A + 'b1_u122_a.mp3', SND + 'long_o.mp3', A + 'b1_u122_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ow', where: 'End of a word', g: 0 }, { team: 'ow', where: 'Before l or n', g: 1 }],
      b1Examples: [
        { word: 'snow', pic: 'img/u12pics/snow.webp', audio: W('snow'), team: 'ow', pre: 'sn', post: '', beats: ['sn', 'ow'], g: 0 },
        { word: 'bowl', pic: 'img/u12pics/bowl.webp', audio: W('bowl'), team: 'ow', pre: 'b', post: 'l', beats: ['b', 'ow', 'l'], g: 1 },
        { word: 'glow', pic: 'img/u12pics/glow.webp', audio: W('glow'), team: 'ow', pre: 'gl', post: '', beats: ['gl', 'ow'], g: 0 },
        { word: 'own', pic: 'img/stop1/own.webp', audio: W('own'), team: 'ow', pre: '', post: 'n', beats: ['ow', 'n'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.28, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 },
        { clip: 2, at: 5.70, stage: 'example', ex: 1 }
      ],
      b1cap: "Team ow can say long o, /O/, like snow. Here w acts as a vowel helper at the end of a word or before l and n, like bowl, where oa does not go.",
      why: "ow can say long o at the end.",
      whySlots: true,
      b2: [A + 'b2_u122_build.mp3'],
      b2cap: B2,
      buildTiles: ['ow'],
      build: [
        b('snow', 'sn', 'ow', '', 0), b('glow', 'gl', 'ow', '', 0),
        b('bowl', 'b', 'ow', 'l', 1), b('own', '', 'ow', 'n', 1)
      ],
      groups: [
        { team: 'ow', where: 'End of a word', pic: 'img/u12pics/snow.webp', words: [] },
        { team: 'ow', where: 'Before l or n', pic: 'img/u12pics/bowl.webp', words: [] }
      ],
      checks: [hear('snow', ['snow', 'bowl', 'own']), hear('bowl', ['glow', 'bowl', 'snow']), hear('glow', ['own', 'snow', 'glow'])]
    },

    u123: {
      unit: 12, lesson: 3, focus: 'igh, ie', settleMs: SETTLE,
      sound: SND + 'long_i.mp3',
      tiles: [{ t: 'igh', label: 'igh' }, { t: 'ie', label: 'ie' }],
      keyPic: 'img/u12pics/night.webp', keyWord: 'night', keyAudio: W('night'),
      live: [
        { team: 'igh', letters: ['i', 'g', 'h'], pre: 'n', post: 't', word: 'night', pic: 'img/u12pics/night.webp', audio: W('night'), sound: SND + 'long_i.mp3' },
        { team: 'ie', letters: ['i', 'e'], pre: 'p', post: '', word: 'pie', pic: 'img/u12pics/pie.webp', audio: W('pie'), sound: SND + 'long_i.mp3' }
      ],
      b1: [A + 'b1_u123_a.mp3', SND + 'long_i.mp3', A + 'b1_u123_b.mp3', SND + 'long_i.mp3', A + 'b1_u123_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'igh', where: 'igh team', g: 0 }, { team: 'ie', where: 'End of a word', g: 1 }],
      b1Examples: [
        { word: 'night', pic: 'img/u12pics/night.webp', audio: W('night'), team: 'igh', pre: 'n', post: 't', beats: ['n', 'igh', 't'], g: 0 },
        { word: 'pie', pic: 'img/u12pics/pie.webp', audio: W('pie'), team: 'ie', pre: 'p', post: '', beats: ['p', 'ie'], g: 1 },
        { word: 'light', pic: 'img/u12pics/light.webp', audio: W('light'), team: 'igh', pre: 'l', post: 't', beats: ['l', 'igh', 't'], g: 0 },
        { word: 'right', pic: 'img/stop1/right.webp', audio: W('right'), team: 'igh', pre: 'r', post: 't', beats: ['r', 'igh', 't'], g: 0 },
        { word: 'tie', pic: 'img/u12pics/tie.webp', audio: W('tie'), team: 'ie', pre: 't', post: '', beats: ['t', 'ie'], g: 1 },
        { word: 'lie', pic: 'img/stop1/lie.webp', audio: W('lie'), team: 'ie', pre: 'l', post: '', beats: ['l', 'ie'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.56, stage: 'team', live: 0 },
        { clip: 0, at: 1.38, stage: 'team', live: 1 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 },
        { clip: 2, at: 6.38, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.16, stage: 'example', ex: 1 }
      ],
      b1cap: "Long i teams igh and ie! Team igh says /I/ like night; the silent gh comes from old spelling, usually before t. At the end of short words, use ie like pie.",
      why: "igh has a silent gh.",
      whySlots: true,
      whyByTeam: {"igh": "igh has a silent gh.", "ie": "ie goes at the end."},
      b2: [A + 'b2_u123_build.mp3'],
      b2cap: B2,
      buildTiles: ['igh', 'ie'],
      build: [
        b('night', 'n', 'igh', 't', 0), b('light', 'l', 'igh', 't', 0), b('right', 'r', 'igh', 't', 0),
        b('pie', 'p', 'ie', '', 1), b('tie', 't', 'ie', '', 1), b('lie', 'l', 'ie', '', 1)
      ],
      groups: [
        { team: 'igh', where: 'igh team', pic: 'img/u12pics/night.webp', words: [] },
        { team: 'ie', where: 'End of a word', pic: 'img/u12pics/pie.webp', words: [] }
      ],
      checks: [hear('night', ['night', 'pie', 'tie']), hear('pie', ['light', 'pie', 'right']), hear('light', ['lie', 'tie', 'light'])]
    },

    /* ---------- UNIT 13: The oo Sounds ---------- */
    u131: {
      unit: 13, lesson: 1, focus: 'oo, u (book)', settleMs: SETTLE,
      sound: SND + 'oo_short.mp3',
      tiles: [{ t: 'oo', label: 'oo' }, { t: 'u', label: 'u' }],
      keyPic: 'img/u13pics/book.webp', keyWord: 'book', keyAudio: W('book'),
      live: [
        { team: 'oo', letters: ['o', 'o'], pre: 'b', post: 'k', word: 'book', pic: 'img/u13pics/book.webp', audio: W('book'), sound: SND + 'oo_short.mp3' },
        { team: 'u', letters: ['u'], pre: 'p', post: 't', word: 'put', pic: 'img/stop1/put.webp', audio: W('put'), sound: SND + 'oo_short.mp3' }
      ],
      b1: [A + 'b1_u131_a.mp3', SND + 'oo_short.mp3', A + 'b1_u131_b.mp3', SND + 'oo_short.mp3', A + 'b1_u131_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'oo', where: 'oo as in book', g: 0 }, { team: 'u', where: 'u as in put', g: 1 }],
      b1Examples: [
        { word: 'book', pic: 'img/u13pics/book.webp', audio: W('book'), team: 'oo', pre: 'b', post: 'k', beats: ['b', 'oo', 'k'], g: 0 },
        { word: 'put', pic: 'img/stop1/put.webp', audio: W('put'), team: 'u', pre: 'p', post: 't', beats: ['p', 'u', 't'], g: 1 },
        { word: 'push', pic: 'img/stop1/push.webp', audio: W('push'), team: 'u', pre: 'p', post: 'sh', beats: ['p', 'u', 'sh'], g: 1 },
        { word: 'cook', pic: 'img/u13pics/cook.webp', audio: W('cook'), team: 'oo', pre: 'c', post: 'k', beats: ['c', 'oo', 'k'], g: 0 },
        { word: 'foot', pic: 'img/u13pics/foot.webp', audio: W('foot'), team: 'oo', pre: 'f', post: 't', beats: ['f', 'oo', 't'], g: 0 },
        { word: 'bush', pic: 'img/u13pics/bush.webp', audio: W('bush'), team: 'u', pre: 'b', post: 'sh', beats: ['b', 'u', 'sh'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.48, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 1.12, stage: 'example', ex: 0 },
        { clip: 2, at: 2.58, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.60, stage: 'example', ex: 1 },
        { clip: 4, at: 0.96, stage: 'example', ex: 2 }
      ],
      b1cap: "The sound in book is /oo/. Team oo can say it like book, and sometimes u says /oo/ too, like put and push.",
      why: "oo and u can say the book sound.",
      b2: [A + 'b2_u131_build.mp3'],
      b2cap: B2,
      buildTiles: ['oo', 'u'],
      build: [
        b('book', 'b', 'oo', 'k', 0), b('cook', 'c', 'oo', 'k', 0), b('foot', 'f', 'oo', 't', 0),
        b('put', 'p', 'u', 't', 1), b('push', 'p', 'u', 'sh', 1), b('bush', 'b', 'u', 'sh', 1)
      ],
      groups: [
        { team: 'oo', where: 'oo as in book', pic: 'img/u13pics/book.webp', words: [] },
        { team: 'u', where: 'u as in put', pic: 'img/stop1/put.webp', words: [] }
      ],
      checks: [hear('book', ['book', 'put', 'push']), hear('push', ['cook', 'push', 'foot']), hear('cook', ['bush', 'put', 'cook'])]
    },

    u132: {
      unit: 13, lesson: 2, focus: 'oo (moon)', settleMs: SETTLE,
      sound: SND + 'oo_long.mp3',
      tiles: [{ t: 'oo', label: 'oo' }],
      keyPic: 'img/u13pics/moon.webp', keyWord: 'moon', keyAudio: W('moon'),
      live: [
        { team: 'oo', letters: ['o', 'o'], pre: 'm', post: 'n', word: 'moon', pic: 'img/u13pics/moon.webp', audio: W('moon'), sound: SND + 'oo_long.mp3' }
      ],
      b1: [A + 'b1_u132_a.mp3', SND + 'oo_long.mp3', A + 'b1_u132_b.mp3', SND + 'oo_short.mp3', A + 'b1_u132_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'oo', where: 'oo as in moon', g: 0 }, { team: 'oo', where: 'oo as in book', g: 1 }],
      b1Examples: [
        { word: 'moon', pic: 'img/u13pics/moon.webp', audio: W('moon'), team: 'oo', pre: 'm', post: 'n', beats: ['m', 'oo', 'n'], g: 0 },
        { word: 'book', pic: 'img/u13pics/book.webp', audio: W('book'), team: 'oo', pre: 'b', post: 'k', beats: ['b', 'oo', 'k'], g: 1 },
        { word: 'spoon', pic: 'img/u13pics/spoon.webp', audio: W('spoon'), team: 'oo', pre: 'sp', post: 'n', beats: ['sp', 'oo', 'n'], g: 0 },
        { word: 'pool', pic: 'img/u13pics/pool.webp', audio: W('pool'), team: 'oo', pre: 'p', post: 'l', beats: ['p', 'oo', 'l'], g: 0 },
        { word: 'look', pic: 'img/stop1/look.webp', audio: W('look'), team: 'oo', pre: 'l', post: 'k', beats: ['l', 'oo', 'k'], g: 1 },
        { word: 'foot', pic: 'img/u13pics/foot.webp', audio: W('foot'), team: 'oo', pre: 'f', post: 't', beats: ['f', 'oo', 't'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.28, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 0, at: 2.20, stage: 'example', ex: 0 },
        { clip: 2, at: 0.32, stage: 'example', ex: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 0 }
      ],
      b1cap: "Team oo has two sounds! In moon it says /oo/ and in book it says /oo/. If one sound does not make a real word, flip to the other.",
      why: "oo has two sounds. Try, then flip.",
      b2: [A + 'b2_u132_build.mp3'],
      b2cap: B2,
      buildTiles: ['oo'],
      build: [
        b('moon', 'm', 'oo', 'n', 0), b('spoon', 'sp', 'oo', 'n', 0), b('pool', 'p', 'oo', 'l', 0),
        b('book', 'b', 'oo', 'k', 1), b('look', 'l', 'oo', 'k', 1), b('foot', 'f', 'oo', 't', 1)
      ],
      groups: [
        { team: 'oo', where: 'oo as in moon', pic: 'img/u13pics/moon.webp', words: [] },
        { team: 'oo', where: 'oo as in book', pic: 'img/u13pics/book.webp', words: [] }
      ],
      checks: [hear('moon', ['moon', 'book', 'look']), hear('book', ['spoon', 'book', 'pool']), hear('pool', ['foot', 'look', 'pool'])]
    },

    u133: {
      unit: 13, lesson: 3, focus: 'ew, ui, ue', settleMs: SETTLE,
      sound: SND + 'oo_long.mp3',
      tiles: [{ t: 'ew', label: 'ew' }, { t: 'ui', label: 'ui' }, { t: 'ue', label: 'ue' }],
      keyPic: 'img/stop1/new.webp', keyWord: 'new', keyAudio: W('new'),
      live: [
        { team: 'ew', letters: ['e', 'w'], pre: 'n', post: '', word: 'new', pic: 'img/stop1/new.webp', audio: W('new'), sound: SND + 'oo_long.mp3' },
        { team: 'ui', letters: ['u', 'i'], pre: 'fr', post: 't', word: 'fruit', pic: 'img/u13pics/fruit.webp', audio: W('fruit'), sound: SND + 'oo_long.mp3' },
        { team: 'ue', letters: ['u', 'e'], pre: 'gl', post: '', word: 'glue', pic: 'img/u13pics/glue.webp', audio: W('glue'), sound: SND + 'oo_long.mp3' }
      ],
      b1: [A + 'b1_u133_a.mp3', SND + 'oo_long.mp3', A + 'b1_u133_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ew', where: 'ew team', g: 0 }, { team: 'ui', where: 'ui team', g: 1 }, { team: 'ue', where: 'End of a word', g: 2 }],
      b1Examples: [
        { word: 'fruit', pic: 'img/u13pics/fruit.webp', audio: W('fruit'), team: 'ui', pre: 'fr', post: 't', beats: ['fr', 'ui', 't'], g: 1 },
        { word: 'new', pic: 'img/stop1/new.webp', audio: W('new'), team: 'ew', pre: 'n', post: '', beats: ['n', 'ew'], g: 0 },
        { word: 'glue', pic: 'img/u13pics/glue.webp', audio: W('glue'), team: 'ue', pre: 'gl', post: '', beats: ['gl', 'ue'], g: 2 },
        { word: 'chew', pic: 'img/u13pics/chew.webp', audio: W('chew'), team: 'ew', pre: 'ch', post: '', beats: ['ch', 'ew'], g: 0 },
        { word: 'suit', pic: 'img/u13pics/suit.webp', audio: W('suit'), team: 'ui', pre: 's', post: 't', beats: ['s', 'ui', 't'], g: 1 },
        { word: 'blue', pic: 'img/stop1/blue.webp', audio: W('blue'), team: 'ue', pre: 'bl', post: '', beats: ['bl', 'ue'], g: 2 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.14, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 2.22, stage: 'team', live: 1 },
        { clip: 2, at: 3.40, stage: 'example', ex: 0 },
        { clip: 2, at: 4.22, stage: 'team', live: 0 },
        { clip: 2, at: 5.02, stage: 'team', live: 2 },
        { clip: 2, at: 5.98, stage: 'example', ex: 1 },
        { clip: 2, at: 6.34, stage: 'example', ex: 2 }
      ],
      b1cap: "Three teams for /oo/: English words do not end in u or i, so ui stays in the middle like fruit, while ew and ue go at the end like new and glue.",
      why: "ew goes at the end.",
      whySlots: true,
      whyByTeam: {"ew": "ew goes at the end.", "ui": "ui stays in the middle.", "ue": "ue goes at the end."},
      b2: [A + 'b2_u133_build.mp3'],
      b2cap: B2,
      buildTiles: ['ew', 'ui', 'ue'],
      build: [
        b('new', 'n', 'ew', '', 0), b('chew', 'ch', 'ew', '', 0),
        b('fruit', 'fr', 'ui', 't', 1), b('suit', 's', 'ui', 't', 1),
        b('glue', 'gl', 'ue', '', 2), b('blue', 'bl', 'ue', '', 2)
      ],
      groups: [
        { team: 'ew', where: 'ew team', pic: 'img/stop1/new.webp', words: [] },
        { team: 'ui', where: 'ui team', pic: 'img/u13pics/fruit.webp', words: [] },
        { team: 'ue', where: 'End of a word', pic: 'img/u13pics/glue.webp', words: [] }
      ],
      checks: [hear('new', ['new', 'fruit', 'glue']), hear('suit', ['chew', 'suit', 'blue']), hear('glue', ['fruit', 'new', 'glue'])]
    },

    /* ---------- UNIT 14: The au Sounds (u141 is already done and untouched) ---------- */
    u142: {
      unit: 14, lesson: 2, focus: 'ea (bread)', settleMs: SETTLE,
      sound: SND + 'short_e.mp3',
      tiles: [{ t: 'ea', label: 'ea' }],
      keyPic: 'img/u14pics/bread.webp', keyWord: 'bread', keyAudio: W('bread'),
      live: [
        { team: 'ea', letters: ['e', 'a'], pre: 'br', post: 'd', word: 'bread', pic: 'img/u14pics/bread.webp', audio: W('bread'), sound: SND + 'short_e.mp3' }
      ],
      b1: [A + 'b1_u142_a.mp3', SND + 'short_e.mp3', A + 'b1_u142_b.mp3', SND + 'long_e.mp3', A + 'b1_u142_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ea', where: 'ea as in bread', g: 0 }, { team: 'ea', where: 'ea as in leaf', g: 1 }],
      b1Examples: [
        { word: 'bread', pic: 'img/u14pics/bread.webp', audio: W('bread'), team: 'ea', pre: 'br', post: 'd', beats: ['br', 'ea', 'd'], g: 0 },
        { word: 'leaf', pic: 'img/u11pics/leaf.webp', audio: W('leaf'), team: 'ea', pre: 'l', post: 'f', beats: ['l', 'ea', 'f'], g: 1 },
        { word: 'head', pic: 'img/u14pics/head.webp', audio: W('head'), team: 'ea', pre: 'h', post: 'd', beats: ['h', 'ea', 'd'], g: 0 },
        { word: 'thread', pic: 'img/u14pics/thread.webp', audio: W('thread'), team: 'ea', pre: 'thr', post: 'd', beats: ['thr', 'ea', 'd'], g: 0 },
        { word: 'beach', pic: 'img/u11pics/beach.webp', audio: W('beach'), team: 'ea', pre: 'b', post: 'ch', beats: ['b', 'ea', 'ch'], g: 1 },
        { word: 'team', pic: 'img/stop1/team.webp', audio: W('team'), team: 'ea', pre: 't', post: 'm', beats: ['t', 'ea', 'm'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.36, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 0, at: 2.04, stage: 'example', ex: 0 },
        { clip: 2, at: 0.22, stage: 'example', ex: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 0 }
      ],
      b1cap: "Team ea has two sounds! In bread it says short e, /e/, and in leaf it says long e, /E/. Try long e first; if it is not a real word, flip to short e.",
      why: "ea can say long e or short e.",
      b2: [A + 'b2_u142_build.mp3'],
      b2cap: B2,
      buildTiles: ['ea'],
      build: [
        b('head', 'h', 'ea', 'd', 0), b('bread', 'br', 'ea', 'd', 0), b('thread', 'thr', 'ea', 'd', 0),
        b('leaf', 'l', 'ea', 'f', 1), b('beach', 'b', 'ea', 'ch', 1), b('team', 't', 'ea', 'm', 1)
      ],
      groups: [
        { team: 'ea', where: 'ea as in bread', pic: 'img/u14pics/bread.webp', words: [] },
        { team: 'ea', where: 'ea as in leaf', pic: 'img/u11pics/leaf.webp', words: [] }
      ],
      checks: [hear('bread', ['bread', 'leaf', 'beach']), hear('leaf', ['head', 'leaf', 'thread']), hear('head', ['team', 'beach', 'head'])]
    },

    /* ---------- UNIT 15: Sliding Vowels ---------- */
    u151: {
      unit: 15, lesson: 1, focus: 'oi, oy', settleMs: SETTLE,
      sound: SND + 'oi.mp3',
      tiles: [{ t: 'oi', label: 'oi' }, { t: 'oy', label: 'oy' }],
      keyPic: 'img/u15pics/coin.webp', keyWord: 'coin', keyAudio: W('coin'),
      live: [
        { team: 'oi', letters: ['o', 'i'], pre: 'c', post: 'n', word: 'coin', pic: 'img/u15pics/coin.webp', audio: W('coin'), sound: SND + 'oi.mp3' },
        { team: 'oy', letters: ['o', 'y'], pre: 'b', post: '', word: 'boy', pic: 'img/u15pics/boy.webp', audio: W('boy'), sound: SND + 'oi.mp3' }
      ],
      b1: [A + 'b1_u151_a.mp3', SND + 'oi.mp3', A + 'b1_u151_b.mp3', SND + 'oi.mp3', A + 'b1_u151_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'oi', where: 'Middle of a word', g: 0 }, { team: 'oy', where: 'End of a word', g: 1 }],
      b1Examples: [
        { word: 'coin', pic: 'img/u15pics/coin.webp', audio: W('coin'), team: 'oi', pre: 'c', post: 'n', beats: ['c', 'oi', 'n'], g: 0 },
        { word: 'boy', pic: 'img/u15pics/boy.webp', audio: W('boy'), team: 'oy', pre: 'b', post: '', beats: ['b', 'oy'], g: 1 },
        { word: 'join', pic: 'img/stop1/join.webp', audio: W('join'), team: 'oi', pre: 'j', post: 'n', beats: ['j', 'oi', 'n'], g: 0 },
        { word: 'point', pic: 'img/stop1/point.webp', audio: W('point'), team: 'oi', pre: 'p', post: 'nt', beats: ['p', 'oi', 'nt'], g: 0 },
        { word: 'toy', pic: 'img/u15pics/toy.webp', audio: W('toy'), team: 'oy', pre: 't', post: '', beats: ['t', 'oy'], g: 1 },
        { word: 'joy', pic: 'img/u15pics/joy.webp', audio: W('joy'), team: 'oy', pre: 'j', post: '', beats: ['j', 'oy'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.62, stage: 'team', live: 0 },
        { clip: 0, at: 1.20, stage: 'team', live: 1 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 2.24, stage: 'team', live: 0 },
        { clip: 2, at: 3.48, stage: 'example', ex: 0 },
        { clip: 2, at: 5.34, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.16, stage: 'example', ex: 1 }
      ],
      b1cap: "Sliding teams oi and oy both say /oi/. English words do not end in the letter i, so oi stays in the middle like coin, and y steps in to spell oy at the end like boy.",
      why: "No English word ends in i.",
      whySlots: true,
      b2: [A + 'b2_u151_build.mp3'],
      b2cap: B2,
      buildTiles: ['oi', 'oy'],
      build: [
        b('coin', 'c', 'oi', 'n', 0), b('join', 'j', 'oi', 'n', 0), b('point', 'p', 'oi', 'nt', 0),
        b('boy', 'b', 'oy', '', 1), b('toy', 't', 'oy', '', 1), b('joy', 'j', 'oy', '', 1)
      ],
      groups: [
        { team: 'oi', where: 'Middle of a word', pic: 'img/u15pics/coin.webp', words: [] },
        { team: 'oy', where: 'End of a word', pic: 'img/u15pics/boy.webp', words: [] }
      ],
      checks: [hear('coin', ['coin', 'boy', 'toy']), hear('toy', ['join', 'toy', 'point']), hear('join', ['joy', 'boy', 'join'])]
    },

    u152: {
      unit: 15, lesson: 2, focus: 'ou (out)', settleMs: SETTLE,
      sound: SND + 'ow.mp3',
      tiles: [{ t: 'ou', label: 'ou' }],
      keyPic: 'img/u15pics/cloud.webp', keyWord: 'cloud', keyAudio: W('cloud'),
      live: [
        { team: 'ou', letters: ['o', 'u'], pre: '', post: 't', word: 'out', pic: 'img/stop1/out.webp', audio: W('out'), sound: SND + 'ow.mp3' }
      ],
      b1: [A + 'b1_u152_a.mp3', SND + 'ow.mp3', A + 'b1_u152_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ou', where: 'ou as in out', g: 0 }, { team: 'oa', where: 'oa as in boat', g: 1 }],
      b1Examples: [
        { word: 'out', pic: 'img/stop1/out.webp', audio: W('out'), team: 'ou', pre: '', post: 't', beats: ['ou', 't'], g: 0 },
        { word: 'cloud', pic: 'img/u15pics/cloud.webp', audio: W('cloud'), team: 'ou', pre: 'cl', post: 'd', beats: ['cl', 'ou', 'd'], g: 0 },
        { word: 'house', pic: 'img/u15pics/house.webp', audio: W('house'), team: 'ou', pre: 'h', post: 'se', beats: ['h', 'ou', 'se'], g: 0 },
        { word: 'boat', pic: 'img/u12pics/boat.webp', audio: W('boat'), team: 'oa', pre: 'b', post: 't', beats: ['b', 'oa', 't'], g: 1 },
        { word: 'coat', pic: 'img/u12pics/coat.webp', audio: W('coat'), team: 'oa', pre: 'c', post: 't', beats: ['c', 'oa', 't'], g: 1 },
        { word: 'soap', pic: 'img/u12pics/soap.webp', audio: W('soap'), team: 'oa', pre: 's', post: 'p', beats: ['s', 'oa', 'p'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.26, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.12, stage: 'example', ex: 0 },
        { clip: 2, at: 0.46, stage: 'example', ex: 1 }
      ],
      b1cap: "Team ou says /ou/ like out and cloud. English words do not end in u, so ou always stays at the start or middle of a word.",
      why: "No English word ends in u.",
      whySlots: true,
      b2: [A + 'b2_u152_build.mp3'],
      b2cap: "Tap ou or oa to finish each word.",
      buildTiles: ['ou', 'oa'],
      build: [
        b('out', '', 'ou', 't', 0), b('cloud', 'cl', 'ou', 'd', 0), b('house', 'h', 'ou', 'se', 0),
        b('boat', 'b', 'oa', 't', 1), b('coat', 'c', 'oa', 't', 1), b('soap', 's', 'oa', 'p', 1)
      ],
      groups: [
        { team: 'ou', where: 'ou as in out', pic: 'img/stop1/out.webp', words: [] },
        { team: 'oa', where: 'oa as in boat', pic: 'img/u15pics/boat.webp', words: [] }
      ],
      checks: [hear('out', ['out', 'boat', 'coat']), hear('boat', ['cloud', 'boat', 'house']), hear('cloud', ['soap', 'coat', 'cloud'])]
    },

    u153: {
      unit: 15, lesson: 3, focus: 'ow (cow)', settleMs: SETTLE,
      sound: SND + 'ow.mp3',
      tiles: [{ t: 'ow', label: 'ow' }],
      keyPic: 'img/u15pics/cow.webp', keyWord: 'cow', keyAudio: W('cow'),
      live: [
        { team: 'ow', letters: ['o', 'w'], pre: 'c', post: '', word: 'cow', pic: 'img/u15pics/cow.webp', audio: W('cow'), sound: SND + 'ow.mp3' }
      ],
      b1: [A + 'b1_u153_a.mp3', SND + 'ow.mp3', A + 'b1_u153_b.mp3', SND + 'long_o.mp3', A + 'b1_u153_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ow', where: 'ow as in cow', g: 0 }, { team: 'ow', where: 'ow as in snow', g: 1 }],
      b1Examples: [
        { word: 'cow', pic: 'img/u15pics/cow.webp', audio: W('cow'), team: 'ow', pre: 'c', post: '', beats: ['c', 'ow'], g: 0 },
        { word: 'snow', pic: 'img/u12pics/snow.webp', audio: W('snow'), team: 'ow', pre: 'sn', post: '', beats: ['sn', 'ow'], g: 1 },
        { word: 'owl', pic: 'img/u15pics/owl.webp', audio: W('owl'), team: 'ow', pre: '', post: 'l', beats: ['ow', 'l'], g: 0 },
        { word: 'clown', pic: 'img/u15pics/clown.webp', audio: W('clown'), team: 'ow', pre: 'cl', post: 'n', beats: ['cl', 'ow', 'n'], g: 0 },
        { word: 'show', pic: 'img/stop1/show.webp', audio: W('show'), team: 'ow', pre: 'sh', post: '', beats: ['sh', 'ow'], g: 1 },
        { word: 'grow', pic: 'img/stop1/grow.webp', audio: W('grow'), team: 'ow', pre: 'gr', post: '', beats: ['gr', 'ow'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 1.96, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.54, stage: 'example', ex: 0 },
        { clip: 3, at: 0.00, stage: 'sound', live: 0 },
        { clip: 4, at: 0.16, stage: 'example', ex: 1 }
      ],
      b1cap: "Since English words do not end in u, ow spells /ou/ at the end like cow, or before n and l. Watch out: ow can also say /O/ like snow. Flip if the first try does not fit!",
      why: "ow spells /ou/ at the end.",
      whySlots: true,
      b2: [A + 'b2_u153_build.mp3'],
      b2cap: B2,
      buildTiles: ['ow'],
      build: [
        b('cow', 'c', 'ow', '', 0), b('owl', '', 'ow', 'l', 0), b('clown', 'cl', 'ow', 'n', 0),
        b('snow', 'sn', 'ow', '', 1), b('show', 'sh', 'ow', '', 1), b('grow', 'gr', 'ow', '', 1)
      ],
      groups: [
        { team: 'ow', where: 'ow as in cow', pic: 'img/u15pics/cow.webp', words: [] },
        { team: 'ow', where: 'ow as in snow', pic: 'img/u12pics/snow.webp', words: [] }
      ],
      checks: [hear('cow', ['cow', 'snow', 'show']), hear('snow', ['owl', 'snow', 'clown']), hear('owl', ['grow', 'show', 'owl'])]
    },

    /* ---------- UNIT 16: Tricky Teams ---------- */
    u161: {
      unit: 16, lesson: 1, focus: 'ei, eigh', settleMs: SETTLE,
      sound: SND + 'long_a.mp3',
      tiles: [{ t: 'ei', label: 'ei' }, { t: 'eigh', label: 'eigh' }],
      keyPic: 'img/stop1/eight.webp', keyWord: 'eight', keyAudio: W('eight'),
      live: [
        { team: 'eigh', letters: ['e', 'i', 'g', 'h'], pre: '', post: 't', word: 'eight', pic: 'img/stop1/eight.webp', audio: W('eight'), sound: SND + 'long_a.mp3' },
        { team: 'ei', letters: ['e', 'i'], pre: 'v', post: 'n', word: 'vein', pic: 'img/stop1/vein.webp', audio: W('vein'), sound: SND + 'long_a.mp3' }
      ],
      b1: [A + 'b1_u161_a.mp3', SND + 'long_a.mp3', A + 'b1_u161_b.mp3', SND + 'long_a.mp3', A + 'b1_u161_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'eigh', where: 'eigh team', g: 0 }, { team: 'ei', where: 'ei team', g: 1 }],
      b1Examples: [
        { word: 'eight', pic: 'img/stop1/eight.webp', audio: W('eight'), team: 'eigh', pre: '', post: 't', beats: ['eigh', 't'], g: 0 },
        { word: 'vein', pic: 'img/stop1/vein.webp', audio: W('vein'), team: 'ei', pre: 'v', post: 'n', beats: ['v', 'ei', 'n'], g: 1 },
        { word: 'weigh', pic: 'img/stop1/weigh.webp', audio: W('weigh'), team: 'eigh', pre: 'w', post: '', beats: ['w', 'eigh'], g: 0 },
        { word: 'veil', pic: 'img/u16pics/veil.webp', audio: W('veil'), team: 'ei', pre: 'v', post: 'l', beats: ['v', 'ei', 'l'], g: 1 },
        { word: 'sleigh', pic: 'img/stop1/sleigh.webp', audio: W('sleigh'), team: 'eigh', pre: 'sl', post: '', beats: ['sl', 'eigh'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.96, stage: 'team', live: 0 },
        { clip: 0, at: 1.84, stage: 'team', live: 1 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.14, stage: 'example', ex: 0 },
        { clip: 2, at: 3.64, stage: 'team', live: 1 },
        { clip: 3, at: 0.00, stage: 'sound', live: 1 },
        { clip: 4, at: 0.16, stage: 'example', ex: 1 }
      ],
      b1cap: "Tricky long a teams eigh and ei! Team eigh says /A/ like eight, with quiet gh from old spelling. Team ei can also say /A/ like vein.",
      why: "eigh and ei can say long a.",
      b2: [A + 'b2_u161_build.mp3'],
      b2cap: B2,
      buildTiles: ['ei', 'eigh'],
      build: [
        b('eight', '', 'eigh', 't', 0), b('weigh', 'w', 'eigh', '', 0),
        b('vein', 'v', 'ei', 'n', 1), b('veil', 'v', 'ei', 'l', 1)
      ],
      groups: [
        { team: 'eigh', where: 'eigh team', pic: 'img/stop1/eight.webp', words: [] },
        { team: 'ei', where: 'ei team', pic: 'img/stop1/vein.webp', words: [] }
      ],
      checks: [hear('eight', ['eight', 'vein', 'veil']), hear('vein', ['weigh', 'vein', 'sleigh']), hear('weigh', ['veil', 'vein', 'weigh'])]
    },

    u162: {
      unit: 16, lesson: 2, focus: 'ew', settleMs: SETTLE,
      sound: SND + 'oo_long.mp3',
      tiles: [{ t: 'ew', label: 'ew' }],
      keyPic: 'img/stop1/new.webp', keyWord: 'new', keyAudio: W('new'),
      live: [
        { team: 'ew', letters: ['e', 'w'], pre: 'n', post: '', word: 'new', pic: 'img/stop1/new.webp', audio: W('new'), sound: SND + 'oo_long.mp3' }
      ],
      b1: [A + 'b1_u162_a.mp3', SND + 'oo_long.mp3', A + 'b1_u162_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ew', where: 'ew as in new', g: 0 }, { team: 'ew', where: 'ew as in few', g: 1 }],
      b1Examples: [
        { word: 'new', pic: 'img/stop1/new.webp', audio: W('new'), team: 'ew', pre: 'n', post: '', beats: ['n', 'ew'], g: 0 },
        { word: 'few', pic: 'img/stop1/few.webp', audio: W('few'), team: 'ew', pre: 'f', post: '', beats: ['f', 'ew'], g: 1 },
        { word: 'blew', pic: 'img/stop1/blew.webp', audio: W('blew'), team: 'ew', pre: 'bl', post: '', beats: ['bl', 'ew'], g: 0 },
        { word: 'flew', pic: 'img/u16pics/flew.webp', audio: W('flew'), team: 'ew', pre: 'fl', post: '', beats: ['fl', 'ew'], g: 0 },
        { word: 'dew', pic: 'img/u16pics/dew.webp', audio: W('dew'), team: 'ew', pre: 'd', post: '', beats: ['d', 'ew'], g: 1 },
        { word: 'stew', pic: 'img/u13pics/stew.webp', audio: W('stew'), team: 'ew', pre: 'st', post: '', beats: ['st', 'ew'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.16, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 },
        { clip: 2, at: 1.44, stage: 'example', ex: 1 }
      ],
      b1cap: "Team ew can say /oo/ like new, or the sound in few. Try the new sound first; if it is not a word, flip to few.",
      why: "ew has two sounds. Try, then flip.",
      whySlots: true,
      b2: [A + 'b2_u162_build.mp3'],
      b2cap: B2,
      buildTiles: ['ew'],
      build: [
        b('new', 'n', 'ew', '', 0), b('blew', 'bl', 'ew', '', 0), b('flew', 'fl', 'ew', '', 0),
        b('few', 'f', 'ew', '', 1), b('dew', 'd', 'ew', '', 1), b('stew', 'st', 'ew', '', 1)
      ],
      groups: [
        { team: 'ew', where: 'ew as in new', pic: 'img/stop1/new.webp', words: [] },
        { team: 'ew', where: 'ew as in few', pic: 'img/stop1/few.webp', words: [] }
      ],
      checks: [hear('new', ['new', 'few', 'dew']), hear('few', ['blew', 'few', 'flew']), hear('blew', ['stew', 'dew', 'blew'])]
    },

    u163: {
      unit: 16, lesson: 3, focus: 'ough', settleMs: SETTLE,
      sound: SND + 'long_o.mp3',
      tiles: [{ t: 'ough', label: 'ough' }],
      keyPic: 'img/u16pics/dough.webp', keyWord: 'dough', keyAudio: W('dough'),
      live: [
        { team: 'ough', letters: ['o', 'u', 'g', 'h'], pre: 'd', post: '', word: 'dough', pic: 'img/u16pics/dough.webp', audio: W('dough'), sound: SND + 'long_o.mp3' }
      ],
      b1: [A + 'b1_u163_a.mp3', SND + 'long_o.mp3', A + 'b1_u163_b.mp3', SND + 'aw.mp3', A + 'b1_u163_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ough', where: 'ough as in dough', g: 0 }, { team: 'ough', where: 'ough as in thought', g: 1 }, { team: 'ough', where: 'ough as in tough', g: 2 }],
      b1Examples: [
        { word: 'dough', pic: 'img/u16pics/dough.webp', audio: W('dough'), team: 'ough', pre: 'd', post: '', beats: ['d', 'ough'], g: 0 },
        { word: 'thought', pic: 'img/stop1/thought.webp', audio: W('thought'), team: 'ough', pre: 'th', post: 't', beats: ['th', 'ough', 't'], g: 1 },
        { word: 'tough', pic: 'img/stop1/tough.webp', audio: W('tough'), team: 'ough', pre: 't', post: '', beats: ['t', 'ough'], g: 2 },
        { word: 'cough', pic: 'img/u16pics/cough.webp', audio: W('cough'), team: 'ough', pre: 'c', post: '', beats: ['c', 'ough'], g: 2 },
        { word: 'though', pic: 'img/stop1/though.webp', audio: W('though'), team: 'ough', pre: 'th', post: '', beats: ['th', 'ough'], g: 0 },
        { word: 'bought', pic: 'img/stop1/bought.webp', audio: W('bought'), team: 'ough', pre: 'b', post: 't', beats: ['b', 'ough', 't'], g: 1 },
        { word: 'rough', pic: 'img/stop1/rough.webp', audio: W('rough'), team: 'ough', pre: 'r', post: '', beats: ['r', 'ough'], g: 2 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.30, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 },
        { clip: 3, at: 0.00, stage: 'sound', live: 0 },
        { clip: 4, at: 0.16, stage: 'example', ex: 1 },
        { clip: 4, at: 1.42, stage: 'example', ex: 2 },
        { clip: 4, at: 1.78, stage: 'example', ex: 3 }
      ],
      b1cap: "Team ough has silent or changed letters from old English! It can say /O/ like dough, /aw/ like thought, or the sounds in tough and cough. Try the sounds you know until it clicks.",
      why: "ough can make several sounds.",
      whySlots: true,
      b2: [A + 'b2_u163_build.mp3'],
      b2cap: B2,
      buildTiles: ['ough'],
      build: [
        b('though', 'th', 'ough', '', 0), b('dough', 'd', 'ough', '', 0),
        b('thought', 'th', 'ough', 't', 1), b('bought', 'b', 'ough', 't', 1),
        b('tough', 't', 'ough', '', 2), b('rough', 'r', 'ough', '', 2)
      ],
      groups: [
        { team: 'ough', where: 'ough as in dough', pic: 'img/u16pics/dough.webp', words: [] },
        { team: 'ough', where: 'ough as in thought', pic: 'img/stop1/thought.webp', words: [] },
        { team: 'ough', where: 'ough as in tough', pic: 'img/stop1/tough.webp', words: [] }
      ],
      checks: [hear('dough', ['dough', 'thought', 'tough']), hear('thought', ['rough', 'thought', 'though']), hear('tough', ['bought', 'dough', 'tough'])]
    }
  });
})();
