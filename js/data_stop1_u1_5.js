/* Stop 1 Direct Instruction configs for Units 1 to 5 (excluding Unit 1 Lesson 1 u11).
   Registered via IR.stop1Direct.register() so later unit batches (Units 6-22) plug in cleanly.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate +0%, pitch +0Hz).
   Isolated sounds ALWAYS play clean recorded clips in audio/phonemes/ or audio/snd/. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.stop1Direct || !IR.stop1Direct.register) return;
  const A = 'audio/stop1/';
  const PH = 'audio/phonemes/';
  const SND = 'audio/snd/';
  const SETTLE = 350;

  IR.stop1Direct.register({
    /* ---------- UNIT 1: Short Vowels & Floss (u12, u13, u14) ---------- */
    u12: {
      unit: 1, lesson: 2, focus: 'Short i and o', settleMs: SETTLE,
      sound: PH + 'i.mp3',
      tiles: [{ t: 'i', label: 'i' }, { t: 'o', label: 'o' }],
      keyPic: 'img/f0pics/insect.webp', keyWord: 'insect', keyAudio: 'audio/w_insect.mp3',
      live: [
        { team: 'i', letters: ['i'], pre: '', post: 'nsect', word: 'insect', pic: 'img/f0pics/insect.webp', audio: 'audio/w_insect.mp3', sound: PH + 'i.mp3' },
        { team: 'o', letters: ['o'], pre: '', post: 'ctopus', word: 'octopus', pic: 'img/stop1/octopus.webp', audio: 'audio/w_octopus.mp3', sound: PH + 'o.mp3' }
      ],
      b1: [A + 'b1_u12_a.mp3', PH + 'i.mp3', A + 'b1_u12_b.mp3', PH + 'o.mp3', A + 'b1_u12_c.mp3'],
      b1cap: 'Your mission today is two short vowel sounds! The letter i says /i/ like in insect. The letter o says /o/ like in octopus. Tap each letter to hear its sound again.',
      b2: [A + 'b2_u12_build.mp3'],
      b2cap: 'Tap the glowing vowel tile to finish each word. Watch it hop into its group.',
      buildTiles: ['i', 'o'],
      build: [
        { pre: 's', team: 'i', post: 't', word: 'sit', audio: 'audio/w_sit.mp3', g: 0 },
        { pre: 'p', team: 'i', post: 'n', word: 'pin', audio: 'audio/w_pin.mp3', g: 0 },
        { pre: 'p', team: 'i', post: 'g', word: 'pig', audio: 'audio/w_pig.mp3', g: 0 },
        { pre: 'm', team: 'o', post: 'p', word: 'mop', audio: 'audio/w_mop.mp3', g: 1 },
        { pre: 'p', team: 'o', post: 't', word: 'pot', audio: 'audio/w_pot.mp3', g: 1 },
        { pre: 'd', team: 'o', post: 'g', word: 'dog', audio: 'audio/w_dog.mp3', g: 1 }
      ],
      groups: [
        { team: 'i', where: 'Short i', pic: 'img/u1pics/pig.webp', words: [] },
        { team: 'o', where: 'Short o', pic: 'img/u1pics/mop.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'sit', audio: 'audio/w_sit.mp3', choices: [['sit', 'audio/w_sit.mp3'], ['pot', 'audio/w_pot.mp3'], ['mop', 'audio/w_mop.mp3']] },
        { kind: 'hear', answer: 'mop', audio: 'audio/w_mop.mp3', choices: [['pin', 'audio/w_pin.mp3'], ['mop', 'audio/w_mop.mp3'], ['pig', 'audio/w_pig.mp3']] },
        { kind: 'hear', answer: 'pig', audio: 'audio/w_pig.mp3', choices: [['dog', 'audio/w_dog.mp3'], ['pot', 'audio/w_pot.mp3'], ['pig', 'audio/w_pig.mp3']] }
      ]
    },

    u13: {
      unit: 1, lesson: 3, focus: 'Short u and e', settleMs: SETTLE,
      sound: PH + 'u.mp3',
      tiles: [{ t: 'u', label: 'u' }, { t: 'e', label: 'e' }],
      keyPic: 'img/f0pics/umbrella.webp', keyWord: 'umbrella', keyAudio: 'audio/w_umbrella.mp3',
      live: [
        { team: 'u', letters: ['u'], pre: '', post: 'mbrella', word: 'umbrella', pic: 'img/f0pics/umbrella.webp', audio: 'audio/w_umbrella.mp3', sound: PH + 'u.mp3' },
        { team: 'e', letters: ['e'], pre: '', post: 'gg', word: 'egg', pic: 'img/f0pics/egg.webp', audio: 'audio/w_egg.mp3', sound: PH + 'e.mp3' }
      ],
      b1: [A + 'b1_u13_a.mp3', PH + 'u.mp3', A + 'b1_u13_b.mp3', PH + 'e.mp3', A + 'b1_u13_c.mp3'],
      b1cap: 'Your mission today is two more short vowels! The letter u says /u/ like in umbrella. The letter e says /e/ like in egg. Tap each letter to hear its sound again.',
      b2: [A + 'b2_u13_build.mp3'],
      b2cap: 'Tap the glowing vowel tile to finish each word. Watch it hop into its group.',
      buildTiles: ['u', 'e'],
      build: [
        { pre: 'c', team: 'u', post: 'p', word: 'cup', audio: 'audio/w_cup.mp3', g: 0 },
        { pre: 'b', team: 'u', post: 'g', word: 'bug', audio: 'audio/w_bug.mp3', g: 0 },
        { pre: 's', team: 'u', post: 'n', word: 'sun', audio: 'audio/w_sun.mp3', g: 0 },
        { pre: 'b', team: 'e', post: 'd', word: 'bed', audio: 'audio/w_bed.mp3', g: 1 },
        { pre: 'p', team: 'e', post: 'n', word: 'pen', audio: 'audio/w_pen.mp3', g: 1 },
        { pre: 'n', team: 'e', post: 't', word: 'net', audio: 'audio/w_net.mp3', g: 1 }
      ],
      groups: [
        { team: 'u', where: 'Short u', pic: 'img/f0pics/bug.webp', words: [] },
        { team: 'e', where: 'Short e', pic: 'img/f0pics/net.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'bug', audio: 'audio/w_bug.mp3', choices: [['bug', 'audio/w_bug.mp3'], ['bed', 'audio/w_bed.mp3'], ['pen', 'audio/w_pen.mp3']] },
        { kind: 'hear', answer: 'bed', audio: 'audio/w_bed.mp3', choices: [['cup', 'audio/w_cup.mp3'], ['bed', 'audio/w_bed.mp3'], ['sun', 'audio/w_sun.mp3']] },
        { kind: 'hear', answer: 'sun', audio: 'audio/w_sun.mp3', choices: [['net', 'audio/w_net.mp3'], ['pen', 'audio/w_pen.mp3'], ['sun', 'audio/w_sun.mp3']] }
      ]
    },

    u14: {
      unit: 1, lesson: 4, focus: 'Floss', settleMs: SETTLE,
      sound: PH + 'l.mp3',
      tiles: [{ t: 'll', label: 'll' }, { t: 'ss', label: 'ss' }, { t: 'ff', label: 'ff' }],
      keyPic: 'img/u1pics/bell.webp', keyWord: 'bell', keyAudio: 'audio/w_bell.mp3',
      live: [
        { team: 'll', letters: ['l', 'l'], pre: 'be', post: '', word: 'bell', pic: 'img/u1pics/bell.webp', audio: 'audio/w_bell.mp3', sound: PH + 'l.mp3' },
        { team: 'ss', letters: ['s', 's'], pre: 'mo', post: '', word: 'moss', pic: 'img/stop1/moss.webp', audio: 'audio/w_moss.mp3', sound: PH + 's.mp3' },
        { team: 'ff', letters: ['f', 'f'], pre: 'pu', post: '', word: 'puff', pic: 'img/stop1/puff.webp', audio: 'audio/w_puff.mp3', sound: PH + 'f.mp3' }
      ],
      b1: [A + 'b1_u14_a.mp3'],
      b1cap: 'Your mission today is the Floss rule! Right after a short vowel at the end of a short word, we double f, l, s, or z, like in bell, moss, and puff. Two letters make just one sound! Tap each tile to hear it.',
      b2: [A + 'b2_u14_build.mp3'],
      b2cap: 'Tap the glowing double-letter tile to finish each Floss word. Watch it hop into its group.',
      buildTiles: ['ll', 'ss', 'ff'],
      build: [
        { pre: 'be', team: 'll', post: '', word: 'bell', audio: 'audio/w_bell.mp3', g: 0 },
        { pre: 'hi', team: 'll', post: '', word: 'hill', audio: 'audio/w_hill.mp3', g: 0 },
        { pre: 'mo', team: 'ss', post: '', word: 'moss', audio: 'audio/w_moss.mp3', g: 1 },
        { pre: 'mi', team: 'ss', post: '', word: 'miss', audio: 'audio/w_miss.mp3', g: 1 },
        { pre: 'pu', team: 'ff', post: '', word: 'puff', audio: 'audio/w_puff.mp3', g: 2 },
        { pre: 'o', team: 'ff', post: '', word: 'off', audio: 'audio/w_off.mp3', g: 2 }
      ],
      groups: [
        { team: 'll', where: 'Double l', pic: 'img/u1pics/bell.webp', words: [] },
        { team: 'ss', where: 'Double s', pic: 'img/stop1/moss.webp', words: [] },
        { team: 'ff', where: 'Double f', pic: 'img/stop1/puff.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'bell', audio: 'audio/w_bell.mp3', choices: [['bell', 'audio/w_bell.mp3'], ['miss', 'audio/w_miss.mp3'], ['puff', 'audio/w_puff.mp3']] },
        { kind: 'hear', answer: 'miss', audio: 'audio/w_miss.mp3', choices: [['hill', 'audio/w_hill.mp3'], ['miss', 'audio/w_miss.mp3'], ['off', 'audio/w_off.mp3']] },
        { kind: 'hear', answer: 'puff', audio: 'audio/w_puff.mp3', choices: [['moss', 'audio/w_moss.mp3'], ['bell', 'audio/w_bell.mp3'], ['puff', 'audio/w_puff.mp3']] }
      ]
    },

    /* ---------- UNIT 2: Blends (u21, u22, u23, u24) ---------- */
    u21: {
      unit: 2, lesson: 1, focus: 'l-blends', settleMs: SETTLE,
      sound: [PH + 'f.mp3', PH + 'l.mp3'],
      tiles: [{ t: 'fl', label: 'fl' }, { t: 'cl', label: 'cl' }, { t: 'pl', label: 'pl' }],
      keyPic: 'img/u2pics/flag.webp', keyWord: 'flag', keyAudio: 'audio/w_flag.mp3',
      live: [
        { team: 'fl', letters: ['f', 'l'], pre: '', post: 'ag', word: 'flag', pic: 'img/u2pics/flag.webp', audio: 'audio/w_flag.mp3', sound: [PH + 'f.mp3', PH + 'l.mp3'] },
        { team: 'cl', letters: ['c', 'l'], pre: '', post: 'ip', word: 'clip', pic: 'img/u2pics/clip.webp', audio: 'audio/w_clip.mp3', sound: [PH + 'c.mp3', PH + 'l.mp3'] },
        { team: 'pl', letters: ['p', 'l'], pre: '', post: 'um', word: 'plum', pic: 'img/u2pics/plum.webp', audio: 'audio/w_plum.mp3', sound: [PH + 'p.mp3', PH + 'l.mp3'] }
      ],
      b1: [A + 'b1_u21_a.mp3'],
      b1cap: 'Your mission today is l-blends! Two letters at the start blend smoothly together, and the second letter is l, like in flag, clip, and plum. Tap each blend tile to hear both sounds.',
      b2: [A + 'b2_u21_build.mp3'],
      b2cap: 'Tap the glowing blend tile to finish each word. Watch it hop into its group.',
      buildTiles: ['fl', 'cl', 'pl'],
      build: [
        { pre: '', team: 'fl', post: 'ag', word: 'flag', audio: 'audio/w_flag.mp3', g: 0 },
        { pre: '', team: 'fl', post: 'ip', word: 'flip', audio: 'audio/w_flip.mp3', g: 0 },
        { pre: '', team: 'cl', post: 'ap', word: 'clap', audio: 'audio/w_clap.mp3', g: 1 },
        { pre: '', team: 'cl', post: 'ip', word: 'clip', audio: 'audio/w_clip.mp3', g: 1 },
        { pre: '', team: 'pl', post: 'um', word: 'plum', audio: 'audio/w_plum.mp3', g: 2 },
        { pre: '', team: 'pl', post: 'ug', word: 'plug', audio: 'audio/w_plug.mp3', g: 2 }
      ],
      groups: [
        { team: 'fl', where: 'f + l', pic: 'img/u2pics/flag.webp', words: [] },
        { team: 'cl', where: 'c + l', pic: 'img/u2pics/clip.webp', words: [] },
        { team: 'pl', where: 'p + l', pic: 'img/u2pics/plum.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'flag', audio: 'audio/w_flag.mp3', choices: [['flag', 'audio/w_flag.mp3'], ['clap', 'audio/w_clap.mp3'], ['plum', 'audio/w_plum.mp3']] },
        { kind: 'hear', answer: 'clap', audio: 'audio/w_clap.mp3', choices: [['flip', 'audio/w_flip.mp3'], ['clap', 'audio/w_clap.mp3'], ['plug', 'audio/w_plug.mp3']] },
        { kind: 'hear', answer: 'plum', audio: 'audio/w_plum.mp3', choices: [['clip', 'audio/w_clip.mp3'], ['flag', 'audio/w_flag.mp3'], ['plum', 'audio/w_plum.mp3']] }
      ]
    },

    u22: {
      unit: 2, lesson: 2, focus: 'r-blends', settleMs: SETTLE,
      sound: [PH + 'c.mp3', PH + 'r.mp3'],
      tiles: [{ t: 'cr', label: 'cr' }, { t: 'dr', label: 'dr' }, { t: 'tr', label: 'tr' }],
      keyPic: 'img/u2pics/crib.webp', keyWord: 'crib', keyAudio: 'audio/w_crib.mp3',
      live: [
        { team: 'cr', letters: ['c', 'r'], pre: '', post: 'ib', word: 'crib', pic: 'img/u2pics/crib.webp', audio: 'audio/w_crib.mp3', sound: [PH + 'c.mp3', PH + 'r.mp3'] },
        { team: 'dr', letters: ['d', 'r'], pre: '', post: 'um', word: 'drum', pic: 'img/u2pics/drum.webp', audio: 'audio/w_drum.mp3', sound: [PH + 'd.mp3', PH + 'r.mp3'] },
        { team: 'tr', letters: ['t', 'r'], pre: '', post: 'ip', word: 'trip', pic: 'img/u2pics/trip.webp', audio: 'audio/w_trip.mp3', sound: [PH + 't.mp3', PH + 'r.mp3'] }
      ],
      b1: [A + 'b1_u22_a.mp3'],
      b1cap: 'Your mission today is r-blends! Two letters at the start slide right into the r sound, like in crib, drum, and trip. Tap each blend tile to hear both sounds.',
      b2: [A + 'b2_u22_build.mp3'],
      b2cap: 'Tap the glowing blend tile to finish each word. Watch it hop into its group.',
      buildTiles: ['cr', 'dr', 'tr'],
      build: [
        { pre: '', team: 'cr', post: 'ib', word: 'crib', audio: 'audio/w_crib.mp3', g: 0 },
        { pre: '', team: 'cr', post: 'ab', word: 'crab', audio: 'audio/w_crab.mp3', g: 0 },
        { pre: '', team: 'dr', post: 'um', word: 'drum', audio: 'audio/w_drum.mp3', g: 1 },
        { pre: '', team: 'dr', post: 'op', word: 'drop', audio: 'audio/w_drop.mp3', g: 1 },
        { pre: '', team: 'tr', post: 'ip', word: 'trip', audio: 'audio/w_trip.mp3', g: 2 },
        { pre: '', team: 'tr', post: 'ap', word: 'trap', audio: 'audio/w_trap.mp3', g: 2 }
      ],
      groups: [
        { team: 'cr', where: 'c + r', pic: 'img/u2pics/crib.webp', words: [] },
        { team: 'dr', where: 'd + r', pic: 'img/u2pics/drum.webp', words: [] },
        { team: 'tr', where: 't + r', pic: 'img/u2pics/trip.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'crib', audio: 'audio/w_crib.mp3', choices: [['crib', 'audio/w_crib.mp3'], ['drum', 'audio/w_drum.mp3'], ['trip', 'audio/w_trip.mp3']] },
        { kind: 'hear', answer: 'drum', audio: 'audio/w_drum.mp3', choices: [['trap', 'audio/w_trap.mp3'], ['drum', 'audio/w_drum.mp3'], ['drop', 'audio/w_drop.mp3']] },
        { kind: 'hear', answer: 'trip', audio: 'audio/w_trip.mp3', choices: [['drop', 'audio/w_drop.mp3'], ['crib', 'audio/w_crib.mp3'], ['trip', 'audio/w_trip.mp3']] }
      ]
    },

    u23: {
      unit: 2, lesson: 3, focus: 's-blends', settleMs: SETTLE,
      sound: [PH + 's.mp3', PH + 't.mp3'],
      tiles: [{ t: 'st', label: 'st' }, { t: 'sp', label: 'sp' }, { t: 'sn', label: 'sn' }],
      keyPic: 'img/u2pics/stop.webp', keyWord: 'stop', keyAudio: 'audio/w_stop.mp3',
      live: [
        { team: 'st', letters: ['s', 't'], pre: '', post: 'op', word: 'stop', pic: 'img/u2pics/stop.webp', audio: 'audio/w_stop.mp3', sound: [PH + 's.mp3', PH + 't.mp3'] },
        { team: 'sp', letters: ['s', 'p'], pre: '', post: 'in', word: 'spin', pic: 'img/u2pics/spin.webp', audio: 'audio/w_spin.mp3', sound: [PH + 's.mp3', PH + 'p.mp3'] },
        { team: 'sn', letters: ['s', 'n'], pre: '', post: 'ap', word: 'snap', pic: 'img/u2pics/snap.webp', audio: 'audio/w_snap.mp3', sound: [PH + 's.mp3', PH + 'n.mp3'] }
      ],
      b1: [A + 'b1_u23_a.mp3'],
      b1cap: 'Your mission today is s-blends! These words start with s and slide straight into the next letter, like in stop, spin, and snap. Tap each blend tile to hear both sounds.',
      b2: [A + 'b2_u23_build.mp3'],
      b2cap: 'Tap the glowing blend tile to finish each word. Watch it hop into its group.',
      buildTiles: ['st', 'sp', 'sn'],
      build: [
        { pre: '', team: 'st', post: 'op', word: 'stop', audio: 'audio/w_stop.mp3', g: 0 },
        { pre: '', team: 'st', post: 'ep', word: 'step', audio: 'audio/w_step.mp3', g: 0 },
        { pre: '', team: 'sp', post: 'in', word: 'spin', audio: 'audio/w_spin.mp3', g: 1 },
        { pre: '', team: 'sp', post: 'ot', word: 'spot', audio: 'audio/w_spot.mp3', g: 1 },
        { pre: '', team: 'sn', post: 'ap', word: 'snap', audio: 'audio/w_snap.mp3', g: 2 },
        { pre: '', team: 'sn', post: 'ip', word: 'snip', audio: 'audio/w_snip.mp3', g: 2 }
      ],
      groups: [
        { team: 'st', where: 's + t', pic: 'img/u2pics/stop.webp', words: [] },
        { team: 'sp', where: 's + p', pic: 'img/u2pics/spin.webp', words: [] },
        { team: 'sn', where: 's + n', pic: 'img/u2pics/snap.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'stop', audio: 'audio/w_stop.mp3', choices: [['stop', 'audio/w_stop.mp3'], ['spin', 'audio/w_spin.mp3'], ['snap', 'audio/w_snap.mp3']] },
        { kind: 'hear', answer: 'spin', audio: 'audio/w_spin.mp3', choices: [['step', 'audio/w_step.mp3'], ['spin', 'audio/w_spin.mp3'], ['snip', 'audio/w_snip.mp3']] },
        { kind: 'hear', answer: 'snap', audio: 'audio/w_snap.mp3', choices: [['spot', 'audio/w_spot.mp3'], ['stop', 'audio/w_stop.mp3'], ['snap', 'audio/w_snap.mp3']] }
      ]
    },

    u24: {
      unit: 2, lesson: 4, focus: 'Ending blends', settleMs: SETTLE,
      sound: [PH + 'n.mp3', PH + 'd.mp3'],
      tiles: [{ t: 'nd', label: 'nd' }, { t: 'nt', label: 'nt' }, { t: 'mp', label: 'mp' }],
      keyPic: 'img/u2pics/hand.webp', keyWord: 'hand', keyAudio: 'audio/w_hand.mp3',
      live: [
        { team: 'nd', letters: ['n', 'd'], pre: 'ha', post: '', word: 'hand', pic: 'img/u2pics/hand.webp', audio: 'audio/w_hand.mp3', sound: [PH + 'n.mp3', PH + 'd.mp3'] },
        { team: 'nt', letters: ['n', 't'], pre: 'te', post: '', word: 'tent', pic: 'img/u2pics/tent.webp', audio: 'audio/w_tent.mp3', sound: [PH + 'n.mp3', PH + 't.mp3'] },
        { team: 'mp', letters: ['m', 'p'], pre: 'la', post: '', word: 'lamp', pic: 'img/u2pics/lamp.webp', audio: 'audio/w_lamp.mp3', sound: [PH + 'm.mp3', PH + 'p.mp3'] }
      ],
      b1: [A + 'b1_u24_a.mp3'],
      b1cap: 'Your mission today is ending blends! Two letters blend together at the end of a word, like in hand, tent, and lamp. Say both sounds clearly! Tap each tile to hear it.',
      b2: [A + 'b2_u24_build.mp3'],
      b2cap: 'Tap the glowing ending blend tile to finish each word. Watch it hop into its group.',
      buildTiles: ['nd', 'nt', 'mp'],
      build: [
        { pre: 'ha', team: 'nd', post: '', word: 'hand', audio: 'audio/w_hand.mp3', g: 0 },
        { pre: 'sa', team: 'nd', post: '', word: 'sand', audio: 'audio/w_sand.mp3', g: 0 },
        { pre: 'te', team: 'nt', post: '', word: 'tent', audio: 'audio/w_tent.mp3', g: 1 },
        { pre: 'we', team: 'nt', post: '', word: 'went', audio: 'audio/w_went.mp3', g: 1 },
        { pre: 'la', team: 'mp', post: '', word: 'lamp', audio: 'audio/w_lamp.mp3', g: 2 },
        { pre: 'ju', team: 'mp', post: '', word: 'jump', audio: 'audio/w_jump.mp3', g: 2 }
      ],
      groups: [
        { team: 'nd', where: 'Ends in nd', pic: 'img/u2pics/hand.webp', words: [] },
        { team: 'nt', where: 'Ends in nt', pic: 'img/u2pics/tent.webp', words: [] },
        { team: 'mp', where: 'Ends in mp', pic: 'img/u2pics/lamp.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'hand', audio: 'audio/w_hand.mp3', choices: [['hand', 'audio/w_hand.mp3'], ['tent', 'audio/w_tent.mp3'], ['lamp', 'audio/w_lamp.mp3']] },
        { kind: 'hear', answer: 'tent', audio: 'audio/w_tent.mp3', choices: [['sand', 'audio/w_sand.mp3'], ['tent', 'audio/w_tent.mp3'], ['jump', 'audio/w_jump.mp3']] },
        { kind: 'hear', answer: 'lamp', audio: 'audio/w_lamp.mp3', choices: [['went', 'audio/w_went.mp3'], ['hand', 'audio/w_hand.mp3'], ['lamp', 'audio/w_lamp.mp3']] }
      ]
    },

    /* ---------- UNIT 3: Digraphs (u31, u32) ---------- */
    u31: {
      unit: 3, lesson: 1, focus: 'sh, ch, th', settleMs: SETTLE,
      sound: SND + 'ch.mp3',
      tiles: [{ t: 'sh', label: 'sh' }, { t: 'ch', label: 'ch' }, { t: 'th', label: 'th' }],
      keyPic: 'img/u3pics/ship.webp', keyWord: 'ship', keyAudio: 'audio/w_ship.mp3',
      live: [
        { team: 'sh', letters: ['s', 'h'], pre: '', post: 'ip', word: 'ship', pic: 'img/u3pics/ship.webp', audio: 'audio/w_ship.mp3', sound: 'audio/w_ship.mp3' },
        { team: 'ch', letters: ['c', 'h'], pre: '', post: 'in', word: 'chin', pic: 'img/u3pics/chin.webp', audio: 'audio/w_chin.mp3', sound: SND + 'ch.mp3' },
        { team: 'th', letters: ['t', 'h'], pre: 'ba', post: '', word: 'bath', pic: 'img/u3pics/bath.webp', audio: 'audio/w_bath.mp3', sound: 'audio/w_bath.mp3' }
      ],
      b1: [A + 'b1_u31_a.mp3'],
      b1cap: 'Your mission today is three digraph teams! Two letters team up to make one brand-new sound: s h like in ship, c h like in chin, and t h like in bath. Tap each team tile to try it.',
      b2: [A + 'b2_u31_build.mp3'],
      b2cap: 'Tap the glowing digraph tile to finish each word. Watch it hop into its group.',
      buildTiles: ['sh', 'ch', 'th'],
      build: [
        { pre: '', team: 'sh', post: 'ip', word: 'ship', audio: 'audio/w_ship.mp3', g: 0 },
        { pre: 'fi', team: 'sh', post: '', word: 'fish', audio: 'audio/w_fish.mp3', g: 0 },
        { pre: '', team: 'ch', post: 'in', word: 'chin', audio: 'audio/w_chin.mp3', g: 1 },
        { pre: '', team: 'ch', post: 'op', word: 'chop', audio: 'audio/w_chop.mp3', g: 1 },
        { pre: 'ba', team: 'th', post: '', word: 'bath', audio: 'audio/w_bath.mp3', g: 2 },
        { pre: 'pa', team: 'th', post: '', word: 'path', audio: 'audio/w_path.mp3', g: 2 }
      ],
      groups: [
        { team: 'sh', where: 's + h team', pic: 'img/u3pics/ship.webp', words: [] },
        { team: 'ch', where: 'c + h team', pic: 'img/u3pics/chin.webp', words: [] },
        { team: 'th', where: 't + h team', pic: 'img/u3pics/bath.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'ship', audio: 'audio/w_ship.mp3', choices: [['ship', 'audio/w_ship.mp3'], ['chop', 'audio/w_chop.mp3'], ['bath', 'audio/w_bath.mp3']] },
        { kind: 'hear', answer: 'chop', audio: 'audio/w_chop.mp3', choices: [['fish', 'audio/w_fish.mp3'], ['chop', 'audio/w_chop.mp3'], ['path', 'audio/w_path.mp3']] },
        { kind: 'hear', answer: 'bath', audio: 'audio/w_bath.mp3', choices: [['chin', 'audio/w_chin.mp3'], ['ship', 'audio/w_ship.mp3'], ['bath', 'audio/w_bath.mp3']] }
      ]
    },

    u32: {
      unit: 3, lesson: 2, focus: 'ck and wh', settleMs: SETTLE,
      sound: PH + 'k.mp3',
      tiles: [{ t: 'ck', label: 'ck' }, { t: 'wh', label: 'wh' }],
      keyPic: 'img/u3pics/duck.webp', keyWord: 'duck', keyAudio: 'audio/w_duck.mp3',
      live: [
        { team: 'ck', letters: ['c', 'k'], pre: 'du', post: '', word: 'duck', pic: 'img/u3pics/duck.webp', audio: 'audio/w_duck.mp3', sound: PH + 'k.mp3' },
        { team: 'wh', letters: ['w', 'h'], pre: '', post: 'ip', word: 'whip', pic: 'img/stop1/whip.webp', audio: 'audio/w_whip.mp3', sound: PH + 'w.mp3' }
      ],
      b1: [A + 'b1_u32_a.mp3', PH + 'k.mp3', A + 'b1_u32_b.mp3', PH + 'w.mp3', A + 'b1_u32_c.mp3'],
      b1cap: 'Your mission today is two more teams: c k and w h! Right after a short vowel, c k says /k/ like in duck. At the start of a word, w h says /w/ like in whip. Tap each team tile to hear it again.',
      b2: [A + 'b2_u32_build.mp3'],
      b2cap: 'Tap the glowing team tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ck', 'wh'],
      build: [
        { pre: 'du', team: 'ck', post: '', word: 'duck', audio: 'audio/w_duck.mp3', g: 0 },
        { pre: 'so', team: 'ck', post: '', word: 'sock', audio: 'audio/w_sock.mp3', g: 0 },
        { pre: 'ro', team: 'ck', post: '', word: 'rock', audio: 'audio/w_rock.mp3', g: 0 },
        { pre: '', team: 'wh', post: 'ip', word: 'whip', audio: 'audio/w_whip.mp3', g: 1 },
        { pre: '', team: 'wh', post: 'en', word: 'when', audio: 'audio/w_when.mp3', g: 1 },
        { pre: '', team: 'wh', post: 'iz', word: 'whiz', audio: 'audio/w_whiz.mp3', g: 1 }
      ],
      groups: [
        { team: 'ck', where: 'End after short vowel', pic: 'img/u3pics/duck.webp', words: [] },
        { team: 'wh', where: 'Start of a word', pic: 'img/stop1/whip.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'duck', audio: 'audio/w_duck.mp3', choices: [['duck', 'audio/w_duck.mp3'], ['whip', 'audio/w_whip.mp3'], ['sock', 'audio/w_sock.mp3']] },
        { kind: 'hear', answer: 'whip', audio: 'audio/w_whip.mp3', choices: [['rock', 'audio/w_rock.mp3'], ['whip', 'audio/w_whip.mp3'], ['when', 'audio/w_when.mp3']] },
        { kind: 'hear', answer: 'sock', audio: 'audio/w_sock.mp3', choices: [['whiz', 'audio/w_whiz.mp3'], ['duck', 'audio/w_duck.mp3'], ['sock', 'audio/w_sock.mp3']] }
      ]
    },

    /* ---------- UNIT 4: Glued Sounds (u41, u42) ---------- */
    u41: {
      unit: 4, lesson: 1, focus: 'ng', settleMs: SETTLE,
      sound: 'audio/w_king.mp3',
      tiles: [{ t: 'ing', label: 'ing' }, { t: 'ong', label: 'ong' }],
      keyPic: 'img/u4pics/king.webp', keyWord: 'king', keyAudio: 'audio/w_king.mp3',
      live: [
        { team: 'ing', letters: ['i', 'n', 'g'], pre: 'k', post: '', word: 'king', pic: 'img/u4pics/king.webp', audio: 'audio/w_king.mp3', sound: 'audio/w_king.mp3' },
        { team: 'ong', letters: ['o', 'n', 'g'], pre: 's', post: '', word: 'song', pic: 'img/u4pics/song.webp', audio: 'audio/w_song.mp3', sound: 'audio/w_song.mp3' }
      ],
      b1: [A + 'b1_u41_a.mp3'],
      b1cap: 'Your mission today is the glued team n g! The letters n and g stick together at the end of words like king and song. Tap each team tile to see it in a word.',
      b2: [A + 'b2_u41_build.mp3'],
      b2cap: 'Tap the glowing glued-sound tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ing', 'ong'],
      build: [
        { pre: 'k', team: 'ing', post: '', word: 'king', audio: 'audio/w_king.mp3', g: 0 },
        { pre: 'r', team: 'ing', post: '', word: 'ring', audio: 'audio/w_ring.mp3', g: 0 },
        { pre: 's', team: 'ing', post: '', word: 'sing', audio: 'audio/w_sing.mp3', g: 0 },
        { pre: 's', team: 'ong', post: '', word: 'song', audio: 'audio/w_song.mp3', g: 1 },
        { pre: 'l', team: 'ong', post: '', word: 'long', audio: 'audio/w_long.mp3', g: 1 },
        { pre: 'g', team: 'ong', post: '', word: 'gong', audio: 'audio/w_gong.mp3', g: 1 }
      ],
      groups: [
        { team: 'ing', where: '-ing chunk', pic: 'img/u4pics/king.webp', words: [] },
        { team: 'ong', where: '-ong chunk', pic: 'img/u4pics/song.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'king', audio: 'audio/w_king.mp3', choices: [['king', 'audio/w_king.mp3'], ['song', 'audio/w_song.mp3'], ['ring', 'audio/w_ring.mp3']] },
        { kind: 'hear', answer: 'song', audio: 'audio/w_song.mp3', choices: [['sing', 'audio/w_sing.mp3'], ['song', 'audio/w_song.mp3'], ['long', 'audio/w_long.mp3']] },
        { kind: 'hear', answer: 'ring', audio: 'audio/w_ring.mp3', choices: [['gong', 'audio/w_gong.mp3'], ['king', 'audio/w_king.mp3'], ['ring', 'audio/w_ring.mp3']] }
      ]
    },

    u42: {
      unit: 4, lesson: 2, focus: 'nk', settleMs: SETTLE,
      sound: [PH + 'n.mp3', PH + 'k.mp3'],
      tiles: [{ t: 'ink', label: 'ink' }, { t: 'unk', label: 'unk' }],
      keyPic: 'img/u4pics/ink.webp', keyWord: 'ink', keyAudio: 'audio/w_ink.mp3',
      live: [
        { team: 'ink', letters: ['i', 'n', 'k'], pre: 's', post: '', word: 'sink', pic: 'img/u4pics/sink.webp', audio: 'audio/w_sink.mp3', sound: [PH + 'n.mp3', PH + 'k.mp3'] },
        { team: 'unk', letters: ['u', 'n', 'k'], pre: 'tr', post: '', word: 'trunk', pic: 'img/nk_c_trunk.webp', audio: 'audio/w_trunk.mp3', sound: [PH + 'n.mp3', PH + 'k.mp3'] }
      ],
      b1: [A + 'b1_u42_a.mp3'],
      b1cap: 'Your mission today is the glued team n k! The letters n and k stick together at the end of words like ink and trunk. Tap each team tile to hear it.',
      b2: [A + 'b2_u42_build.mp3'],
      b2cap: 'Tap the glowing glued-sound tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ink', 'unk'],
      build: [
        { pre: '', team: 'ink', post: '', word: 'ink', audio: 'audio/w_ink.mp3', g: 0 },
        { pre: 's', team: 'ink', post: '', word: 'sink', audio: 'audio/w_sink.mp3', g: 0 },
        { pre: 'p', team: 'ink', post: '', word: 'pink', audio: 'audio/w_pink.mp3', g: 0 },
        { pre: 'tr', team: 'unk', post: '', word: 'trunk', audio: 'audio/w_trunk.mp3', g: 1 },
        { pre: 'sk', team: 'unk', post: '', word: 'skunk', audio: 'audio/w_skunk.mp3', g: 1 },
        { pre: 'j', team: 'unk', post: '', word: 'junk', audio: 'audio/w_junk.mp3', g: 1 }
      ],
      groups: [
        { team: 'ink', where: '-ink chunk', pic: 'img/u4pics/sink.webp', words: [] },
        { team: 'unk', where: '-unk chunk', pic: 'img/nk_c_trunk.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'sink', audio: 'audio/w_sink.mp3', choices: [['sink', 'audio/w_sink.mp3'], ['trunk', 'audio/w_trunk.mp3'], ['pink', 'audio/w_pink.mp3']] },
        { kind: 'hear', answer: 'trunk', audio: 'audio/w_trunk.mp3', choices: [['ink', 'audio/w_ink.mp3'], ['trunk', 'audio/w_trunk.mp3'], ['skunk', 'audio/w_skunk.mp3']] },
        { kind: 'hear', answer: 'pink', audio: 'audio/w_pink.mp3', choices: [['junk', 'audio/w_junk.mp3'], ['sink', 'audio/w_sink.mp3'], ['pink', 'audio/w_pink.mp3']] }
      ]
    },

    /* ---------- UNIT 5: Silent e & Tricky e (u51, u53) ---------- */
    u51: {
      unit: 5, lesson: 1, focus: 'Silent e', settleMs: SETTLE,
      sound: SND + 'long_a.mp3',
      tiles: [{ t: 'a_e', label: 'a_e' }, { t: 'i_e', label: 'i_e' }, { t: 'o_e', label: 'o_e' }],
      matchTeams: ['a_e', 'i_e', 'o_e'],
      keyPic: 'img/u5_c_cake.webp', keyWord: 'cake', keyAudio: 'audio/w_cake.mp3',
      live: [
        { team: 'a_e', letters: ['a', 'e'], vce: ['a', 'e'], pre: 'c', mid: 'k', word: 'cake', pic: 'img/u5_c_cake.webp', audio: 'audio/w_cake.mp3', sound: SND + 'long_a.mp3' },
        { team: 'i_e', letters: ['i', 'e'], vce: ['i', 'e'], pre: 'k', mid: 't', word: 'kite', pic: 'img/u5_c_kite.webp', audio: 'audio/w_kite.mp3', sound: SND + 'long_i.mp3' },
        { team: 'o_e', letters: ['o', 'e'], vce: ['o', 'e'], pre: 'b', mid: 'n', word: 'bone', pic: 'img/u5_c_bone.webp', audio: 'audio/w_bone.mp3', sound: SND + 'long_o.mp3' }
      ],
      b1: [A + 'b1_u51_a.mp3', SND + 'long_a.mp3', A + 'b1_u51_b.mp3', SND + 'long_i.mp3', A + 'b1_u51_c.mp3', SND + 'long_o.mp3', A + 'b1_u51_d.mp3'],
      b1cap: 'Your mission today is Silent e! When a silent e hops onto the end of a word, it stays quiet and makes the vowel say its name! A says its name like in cake, i like in kite, and o like in bone. Tap each tile to hear the long vowel.',
      b2: [A + 'b2_u51_build.mp3'],
      b2cap: 'Tap the glowing silent e tile to transform each word! Watch it hop into its vowel group.',
      buildTiles: ['e'],
      build: [
        { pre: 'cap', team: 'e', post: '', word: 'cape', audio: 'audio/w_cape.mp3', g: 0, mark: 'a_e' },
        { pre: 'can', team: 'e', post: '', word: 'cane', audio: 'audio/w_cane.mp3', g: 0, mark: 'a_e' },
        { pre: 'kit', team: 'e', post: '', word: 'kite', audio: 'audio/w_kite.mp3', g: 1, mark: 'i_e' },
        { pre: 'fin', team: 'e', post: '', word: 'fine', audio: 'audio/w_fine.mp3', g: 1, mark: 'i_e' },
        { pre: 'hop', team: 'e', post: '', word: 'hope', audio: 'audio/w_hope.mp3', g: 2, mark: 'o_e' },
        { pre: 'bon', team: 'e', post: '', word: 'bone', audio: 'audio/w_bone.mp3', g: 2, mark: 'o_e' }
      ],
      groups: [
        { team: 'a_e', where: 'Long a', pic: 'img/u5pics/cape.webp', words: [] },
        { team: 'i_e', where: 'Long i', pic: 'img/u5_c_kite.webp', words: [] },
        { team: 'o_e', where: 'Long o', pic: 'img/u5_c_bone.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'cake', audio: 'audio/w_cake.mp3', choices: [['cake', 'audio/w_cake.mp3'], ['kite', 'audio/w_kite.mp3'], ['bone', 'audio/w_bone.mp3']] },
        { kind: 'hear', answer: 'kite', audio: 'audio/w_kite.mp3', choices: [['cape', 'audio/w_cape.mp3'], ['kite', 'audio/w_kite.mp3'], ['hope', 'audio/w_hope.mp3']] },
        { kind: 'hear', answer: 'bone', audio: 'audio/w_bone.mp3', choices: [['fine', 'audio/w_fine.mp3'], ['cane', 'audio/w_cane.mp3'], ['bone', 'audio/w_bone.mp3']] }
      ]
    },

    u53: {
      unit: 5, lesson: 2, focus: 'Tricky e', settleMs: SETTLE,
      sound: PH + 'u.mp3',
      tiles: [{ t: 'o_e', label: 'o_e' }, { t: 'e', label: 'e' }],
      matchTeams: ['e'],
      keyPic: 'img/u5_c_glove.webp', keyWord: 'glove', keyAudio: 'audio/w_glove.mp3',
      live: [
        { team: 'o_e', letters: ['o', 'e'], vce: ['o', 'e'], pre: 'gl', mid: 'v', word: 'glove', pic: 'img/u5_c_glove.webp', audio: 'audio/w_glove.mp3', sound: PH + 'u.mp3' },
        { team: 'e', letters: ['e'], pre: 'giv', post: '', word: 'give', pic: 'img/stop1/give.webp', audio: 'audio/w_give.mp3', sound: PH + 'i.mp3' }
      ],
      b1: [A + 'b1_u53_a.mp3', PH + 'u.mp3', A + 'b1_u53_b.mp3'],
      b1cap: 'Your mission today is Tricky e words! These words end in a silent e, but the vowel does not say its name. In glove and love, o says /u/ like in up. In give and have, the vowel stays short! Tap each tile to see it.',
      b2: [A + 'b2_u53_build.mp3'],
      b2cap: 'Tap the glowing silent e tile to finish each Tricky e word. Watch it hop into its group.',
      buildTiles: ['e'],
      build: [
        { pre: 'glov', team: 'e', post: '', word: 'glove', audio: 'audio/w_glove.mp3', g: 0, mark: 'o_e' },
        { pre: 'lov', team: 'e', post: '', word: 'love', audio: 'audio/w_love.mp3', g: 0, mark: 'o_e' },
        { pre: 'com', team: 'e', post: '', word: 'come', audio: 'audio/w_come.mp3', g: 0, mark: 'o_e' },
        { pre: 'hav', team: 'e', post: '', word: 'have', audio: 'audio/w_have.mp3', g: 1, mark: 'e' },
        { pre: 'giv', team: 'e', post: '', word: 'give', audio: 'audio/w_give.mp3', g: 1, mark: 'e' },
        { pre: 'liv', team: 'e', post: '', word: 'live', audio: 'audio/w_live.mp3', g: 1, mark: 'e' }
      ],
      groups: [
        { team: 'o_e', where: 'o says /u/', pic: 'img/u5_c_glove.webp', words: [] },
        { team: 'e', where: 'Short vowel + e', pic: 'img/stop1/give.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'glove', audio: 'audio/w_glove.mp3', choices: [['glove', 'audio/w_glove.mp3'], ['have', 'audio/w_have.mp3'], ['give', 'audio/w_give.mp3']] },
        { kind: 'hear', answer: 'have', audio: 'audio/w_have.mp3', choices: [['love', 'audio/w_love.mp3'], ['have', 'audio/w_have.mp3'], ['come', 'audio/w_come.mp3']] },
        { kind: 'hear', answer: 'come', audio: 'audio/w_come.mp3', choices: [['live', 'audio/w_live.mp3'], ['glove', 'audio/w_glove.mp3'], ['come', 'audio/w_come.mp3']] }
      ]
    }
  });
})();
