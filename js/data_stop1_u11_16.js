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
        { team: 'ay', letters: ['a', 'y'], pre: 'd', post: '', word: 'day', pic: 'img/u11pics/hay.webp', audio: W('day'), sound: SND + 'long_a.mp3' }
      ],
      b1: [A + 'b1_u111_a.mp3', SND + 'long_a.mp3', A + 'b1_u111_b.mp3', SND + 'long_a.mp3', A + 'b1_u111_c.mp3'],
      b1cap: 'Your mission today is the long a teams, ai and ay! The team ai says the long a sound, /A/, like in rain. The team ay says the same sound, /A/, like in day. ai goes in the middle of a word, and ay goes at the end. Tap each team tile to hear it again.',
      b2: [A + 'b2_u111_build.mp3'],
      b2cap: B2,
      buildTiles: ['ai', 'ay'],
      build: [
        b('rain', 'r', 'ai', 'n', 0), b('train', 'tr', 'ai', 'n', 0), b('mail', 'm', 'ai', 'l', 0),
        b('day', 'd', 'ay', '', 1), b('play', 'pl', 'ay', '', 1), b('stay', 'st', 'ay', '', 1)
      ],
      groups: [
        { team: 'ai', where: 'Middle of a word', pic: 'img/u11pics/rain.webp', words: [] },
        { team: 'ay', where: 'End of a word', pic: 'img/u11pics/hay.webp', words: [] }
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
      b1cap: 'Your mission today is the long e teams, ee, ea, and ey! The team ee says the long e sound, /E/, like in bee. The team ea often says the same sound, /E/, like in beach. At the end of some words, ey says it too, /E/, like in key. Tap each team tile to hear it again.',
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
      b1cap: 'Your mission today is the long o teams, oa and oe! The team oa says the long o sound, /O/, like in boat. The team oe says the same sound, /O/, like in toe. oa goes in the middle of a word, and oe goes at the end. Tap each team tile to hear it again.',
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
      b1cap: 'Your mission today is the team ow! The team ow can say the long o sound, /O/, like in snow. You can find ow at the end of a word, or before l, like in bowl. Tap the team tile to hear it again.',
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
      b1cap: 'Your mission today is the long i teams, igh and ie! The team igh says the long i sound, /I/, like in night. The g and h are quiet. The team ie says the same sound, /I/, like in pie. ie goes at the end of a word. Tap each team tile to hear it again.',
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
        { team: 'u', letters: ['u'], pre: 'p', post: 't', word: 'put', pic: '', audio: W('put'), sound: SND + 'oo_short.mp3' }
      ],
      b1: [A + 'b1_u131_a.mp3', SND + 'oo_short.mp3', A + 'b1_u131_b.mp3', SND + 'oo_short.mp3', A + 'b1_u131_c.mp3'],
      b1cap: 'Your mission today is the sound in book, /oo/! The team oo can say the sound in book, /oo/. Sometimes the letter u says the same sound, /oo/, like in put and push. Tap each tile to hear it again.',
      b2: [A + 'b2_u131_build.mp3'],
      b2cap: B2,
      buildTiles: ['oo', 'u'],
      build: [
        b('book', 'b', 'oo', 'k', 0), b('cook', 'c', 'oo', 'k', 0), b('foot', 'f', 'oo', 't', 0),
        b('put', 'p', 'u', 't', 1), b('push', 'p', 'u', 'sh', 1), b('bush', 'b', 'u', 'sh', 1)
      ],
      groups: [
        { team: 'oo', where: 'oo as in book', pic: 'img/u13pics/book.webp', words: [] },
        { team: 'u', where: 'u as in put', pic: 'img/u13pics/bush.webp', words: [] }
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
      b1cap: 'Your mission today is the team oo as in moon! Here oo says the sound in moon, /oo/. The team oo has two sounds. It can also say the sound in book, /oo/. If one sound does not make a real word, try the other one. Tap the team tile to hear it again.',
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
      keyPic: 'img/u16pics/new.webp', keyWord: 'new', keyAudio: W('new'),
      live: [
        { team: 'ew', letters: ['e', 'w'], pre: 'n', post: '', word: 'new', pic: 'img/u16pics/new.webp', audio: W('new'), sound: SND + 'oo_long.mp3' },
        { team: 'ui', letters: ['u', 'i'], pre: 'fr', post: 't', word: 'fruit', pic: 'img/u13pics/fruit.webp', audio: W('fruit'), sound: SND + 'oo_long.mp3' },
        { team: 'ue', letters: ['u', 'e'], pre: 'gl', post: '', word: 'glue', pic: 'img/u13pics/glue.webp', audio: W('glue'), sound: SND + 'oo_long.mp3' }
      ],
      b1: [A + 'b1_u133_a.mp3', SND + 'oo_long.mp3', A + 'b1_u133_b.mp3'],
      b1cap: 'Your mission today is three teams that say the sound in moon: ew, ui, and ue! They all say /oo/, like in new, fruit, and glue. ue goes at the end of a word. Tap each team tile to hear it again.',
      b2: [A + 'b2_u133_build.mp3'],
      b2cap: B2,
      buildTiles: ['ew', 'ui', 'ue'],
      build: [
        b('new', 'n', 'ew', '', 0), b('chew', 'ch', 'ew', '', 0),
        b('fruit', 'fr', 'ui', 't', 1), b('suit', 's', 'ui', 't', 1),
        b('glue', 'gl', 'ue', '', 2), b('blue', 'bl', 'ue', '', 2)
      ],
      groups: [
        { team: 'ew', where: 'ew team', pic: 'img/u16pics/new.webp', words: [] },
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
      b1cap: 'Your mission today is the team ea as in bread! Here ea says the short e sound, /e/, like in bread. The team ea has two sounds. It can also say the long e sound, /E/, like in leaf. If one sound does not make a real word, try the other one. Tap the team tile to hear it again.',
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
      b1cap: 'Your mission today is the sliding teams oi and oy! The team oi says the sound in coin, /oi/. The team oy says the same sound, /oi/, like in boy. oi goes in the middle of a word, and oy goes at the end. Tap each team tile to hear it again.',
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
        { team: 'ou', letters: ['o', 'u'], pre: '', post: 't', word: 'out', pic: 'img/u15pics/cloud.webp', audio: W('out'), sound: SND + 'ow.mp3' }
      ],
      b1: [A + 'b1_u152_a.mp3', SND + 'ow.mp3', A + 'b1_u152_b.mp3'],
      b1cap: 'Your mission today is the team ou! The team ou says the sound in out, /ou/. You can hear it in out, cloud, and house. Tap the team tile to hear it again.',
      b2: [A + 'b2_u152_build.mp3'],
      b2cap: 'Tap the glowing team tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ou', 'oa'],
      build: [
        b('out', '', 'ou', 't', 0), b('cloud', 'cl', 'ou', 'd', 0), b('house', 'h', 'ou', 'se', 0),
        b('boat', 'b', 'oa', 't', 1), b('coat', 'c', 'oa', 't', 1), b('soap', 's', 'oa', 'p', 1)
      ],
      groups: [
        { team: 'ou', where: 'ou as in out', pic: 'img/u15pics/cloud.webp', words: [] },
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
      b1cap: 'Your mission today is the team ow as in cow! Here ow says the sound in cow, /ou/, the same sound as ou in out. The team ow has two sounds. It can also say the long o sound, /O/, like in snow. If one sound does not make a real word, try the other one. Tap the team tile to hear it again.',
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
      keyPic: 'img/u16pics/eight.webp', keyWord: 'eight', keyAudio: W('eight'),
      live: [
        { team: 'eigh', letters: ['e', 'i', 'g', 'h'], pre: '', post: 't', word: 'eight', pic: 'img/u16pics/eight.webp', audio: W('eight'), sound: SND + 'long_a.mp3' },
        { team: 'ei', letters: ['e', 'i'], pre: 'v', post: 'n', word: 'vein', pic: 'img/u16pics/vein.webp', audio: W('vein'), sound: SND + 'long_a.mp3' }
      ],
      b1: [A + 'b1_u161_a.mp3', SND + 'long_a.mp3', A + 'b1_u161_b.mp3', SND + 'long_a.mp3', A + 'b1_u161_c.mp3'],
      b1cap: 'Your mission today is the long a teams eigh and ei! The team eigh says the long a sound, /A/, like in eight. The team ei can say the same sound, /A/, like in vein. In eigh, the g and h are quiet. Tap each team tile to hear it again.',
      b2: [A + 'b2_u161_build.mp3'],
      b2cap: B2,
      buildTiles: ['ei', 'eigh'],
      build: [
        b('eight', '', 'eigh', 't', 0), b('weigh', 'w', 'eigh', '', 0),
        b('vein', 'v', 'ei', 'n', 1), b('veil', 'v', 'ei', 'l', 1)
      ],
      groups: [
        { team: 'eigh', where: 'eigh team', pic: 'img/u16pics/eight.webp', words: [] },
        { team: 'ei', where: 'ei team', pic: 'img/u16pics/vein.webp', words: [] }
      ],
      checks: [hear('eight', ['eight', 'vein', 'veil']), hear('vein', ['weigh', 'vein', 'sleigh']), hear('weigh', ['veil', 'vein', 'weigh'])]
    },

    u162: {
      unit: 16, lesson: 2, focus: 'ew', settleMs: SETTLE,
      sound: SND + 'oo_long.mp3',
      tiles: [{ t: 'ew', label: 'ew' }],
      keyPic: 'img/u16pics/new.webp', keyWord: 'new', keyAudio: W('new'),
      live: [
        { team: 'ew', letters: ['e', 'w'], pre: 'n', post: '', word: 'new', pic: 'img/u16pics/new.webp', audio: W('new'), sound: SND + 'oo_long.mp3' }
      ],
      b1: [A + 'b1_u162_a.mp3', SND + 'oo_long.mp3', A + 'b1_u162_b.mp3'],
      b1cap: 'Your mission today is the tricky team ew! The team ew can say the sound in new, /oo/, or the sound in few. Try the sound in new first. If it does not make a real word, try the sound in few. Tap the team tile to hear it again.',
      b2: [A + 'b2_u162_build.mp3'],
      b2cap: B2,
      buildTiles: ['ew'],
      build: [
        b('new', 'n', 'ew', '', 0), b('blew', 'bl', 'ew', '', 0), b('flew', 'fl', 'ew', '', 0),
        b('few', 'f', 'ew', '', 1), b('dew', 'd', 'ew', '', 1), b('stew', 'st', 'ew', '', 1)
      ],
      groups: [
        { team: 'ew', where: 'ew as in new', pic: 'img/u16pics/new.webp', words: [] },
        { team: 'ew', where: 'ew as in few', pic: 'img/u16pics/stew.webp', words: [] }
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
      b1cap: 'Your mission today is the very tricky team ough! The team ough can say many sounds you already know: the long o sound, /O/, like in dough, the sound in thought, /aw/, and the sounds in tough and cough. Try the sounds you know until the word sounds right. Tap the team tile to see it in a word.',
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
        { team: 'ough', where: 'ough as in thought', pic: 'img/u16pics/thought.webp', words: [] },
        { team: 'ough', where: 'ough as in tough', pic: '', words: [] }
      ],
      checks: [hear('dough', ['dough', 'thought', 'tough']), hear('thought', ['rough', 'thought', 'though']), hear('tough', ['bought', 'dough', 'tough'])]
    }
  });
})();
