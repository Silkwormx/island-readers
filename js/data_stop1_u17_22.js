/* Stop 1 Direct Instruction configs for Units 17 to 22 (14 lessons).
   Registered via IR.stop1Direct.register() so each unit batch plugs in cleanly.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate +0%, pitch +0Hz).
   Isolated sounds ALWAYS play clean recorded clips in audio/phonemes/ (Jenny never says an isolated phoneme).
   Beat 2 templates: rule chart / team tile fuse (U17, U18, U22), snap the suffix or prefix on (U19, U21, U22.3),
   snap/split endings for the spelling-change rules (U20). */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.stop1Direct || !IR.stop1Direct.register) return;
  const A = 'audio/stop1/';
  const PH = 'audio/phonemes/';
  const SETTLE = 350;
  const W = (w) => 'audio/w_' + w + '.mp3';
  const hear = (answer, choices) => ({ kind: 'hear', answer: answer, audio: W(answer), choices: choices.map((c) => [c, W(c)]) });

  IR.stop1Direct.register({
    /* ---------- UNIT 17: Soft c and g (u171, u172) ---------- */
    u171: {
      unit: 17, lesson: 1, focus: 'Soft c', settleMs: SETTLE,
      sound: PH + 's.mp3',
      tiles: [{ t: 'ce', label: 'ce' }],
      keyPic: 'img/u17pics/ice.webp', keyWord: 'ice', keyAudio: W('ice'),
      live: [
        { team: 'ce', letters: ['c', 'e'], pre: 'i', post: '', word: 'ice', pic: 'img/u17pics/ice.webp', audio: W('ice'), sound: PH + 's.mp3' }
      ],
      b1: [A + 'b1_u171_a.mp3', PH + 's.mp3', A + 'b1_u171_b.mp3'],
      b1cap: 'Your mission today is soft c! When c is followed by e, i, or y, it says /s/ like in ice. Tap the tile to hear it again.',
      b2: [A + 'b2_u171_build.mp3'],
      b2cap: 'Tap the glowing c e tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ce'],
      build: [
        { pre: 'ni', team: 'ce', post: '', word: 'nice', audio: W('nice'), g: 0 },
        { pre: 'mi', team: 'ce', post: '', word: 'mice', audio: W('mice'), g: 0 },
        { pre: 'ri', team: 'ce', post: '', word: 'rice', audio: W('rice'), g: 0 },
        { pre: 'fa', team: 'ce', post: '', word: 'face', audio: W('face'), g: 1 },
        { pre: 'spa', team: 'ce', post: '', word: 'space', audio: W('space'), g: 1 },
        { pre: 'pla', team: 'ce', post: '', word: 'place', audio: W('place'), g: 1 }
      ],
      groups: [
        { team: 'ce', where: 'Long i + ce', pic: 'img/u17pics/mice.webp', words: [] },
        { team: 'ce', where: 'Long a + ce', pic: 'img/u17pics/face.webp', words: [] }
      ],
      checks: [
        hear('mice', ['mice', 'face', 'place']),
        hear('face', ['rice', 'face', 'nice']),
        hear('nice', ['space', 'place', 'nice'])
      ]
    },

    u172: {
      unit: 17, lesson: 2, focus: 'Soft g', settleMs: SETTLE,
      sound: PH + 'j.mp3',
      tiles: [{ t: 'ge', label: 'ge' }, { t: 'gi', label: 'gi' }, { t: 'gy', label: 'gy' }],
      keyPic: 'img/u17pics/gem.webp', keyWord: 'gem', keyAudio: W('gem'),
      live: [
        { team: 'ge', letters: ['g', 'e'], pre: '', post: 'm', word: 'gem', pic: 'img/u17pics/gem.webp', audio: W('gem'), sound: PH + 'j.mp3' },
        { team: 'gi', letters: ['g', 'i'], pre: '', post: 'ant', word: 'giant', pic: 'img/u17pics/giant.webp', audio: W('giant'), sound: PH + 'j.mp3' },
        { team: 'gy', letters: ['g', 'y'], pre: '', post: 'm', word: 'gym', pic: '', audio: W('gym'), sound: PH + 'j.mp3' }
      ],
      b1: [A + 'b1_u172_a.mp3', PH + 'j.mp3', A + 'b1_u172_b.mp3'],
      b1cap: 'Your mission today is soft g! When g is followed by e, i, or y, it usually says /j/ like in gem. Tap each tile to hear it again.',
      b2: [A + 'b2_u172_build.mp3'],
      b2cap: 'Tap the glowing tile to finish each soft g word. Watch it hop into its group.',
      buildTiles: ['ge', 'gi'],
      build: [
        { pre: 'ca', team: 'ge', post: '', word: 'cage', audio: W('cage'), g: 0 },
        { pre: 'pa', team: 'ge', post: '', word: 'page', audio: W('page'), g: 0 },
        { pre: '', team: 'gi', post: 'ant', word: 'giant', audio: W('giant'), g: 1 },
        { pre: 'ma', team: 'gi', post: 'c', word: 'magic', audio: W('magic'), g: 1 }
      ],
      groups: [
        { team: 'ge', where: 'g + e', pic: 'img/u17pics/cage.webp', words: [] },
        { team: 'gi', where: 'g + i', pic: 'img/u17pics/giant.webp', words: [] }
      ],
      checks: [
        hear('cage', ['cage', 'giant', 'magic']),
        hear('giant', ['page', 'giant', 'stage']),
        hear('magic', ['cage', 'stage', 'magic'])
      ]
    },

    /* ---------- UNIT 18: Silent Letters (u181, u182) ---------- */
    u181: {
      unit: 18, lesson: 1, focus: 'kn, wr', settleMs: SETTLE,
      sound: PH + 'n.mp3',
      tiles: [{ t: 'kn', label: 'kn' }, { t: 'wr', label: 'wr' }],
      keyPic: 'img/u18pics/knot.webp', keyWord: 'knot', keyAudio: W('knot'),
      live: [
        { team: 'kn', letters: ['k', 'n'], pre: '', post: 'ot', word: 'knot', pic: 'img/u18pics/knot.webp', audio: W('knot'), sound: PH + 'n.mp3' },
        { team: 'wr', letters: ['w', 'r'], pre: '', post: 'ap', word: 'wrap', pic: 'img/u18pics/wrap.webp', audio: W('wrap'), sound: PH + 'r.mp3' }
      ],
      b1: [A + 'b1_u181_a.mp3', PH + 'n.mp3', A + 'b1_u181_b.mp3', PH + 'r.mp3', A + 'b1_u181_c.mp3'],
      b1cap: 'Your mission today is kn and wr! These letters start a word, but the first letter stays quiet. kn says /n/ like in knot. wr says /r/ like in wrap. Tap each tile to hear it again.',
      b2: [A + 'b2_u181_build.mp3'],
      b2cap: 'Tap the glowing tile to finish each word. Watch it hop into its group.',
      buildTiles: ['kn', 'wr'],
      build: [
        { pre: '', team: 'kn', post: 'ot', word: 'knot', audio: W('knot'), g: 0 },
        { pre: '', team: 'kn', post: 'ock', word: 'knock', audio: W('knock'), g: 0 },
        { pre: '', team: 'kn', post: 'ee', word: 'knee', audio: W('knee'), g: 0 },
        { pre: '', team: 'wr', post: 'ap', word: 'wrap', audio: W('wrap'), g: 1 },
        { pre: '', team: 'wr', post: 'ite', word: 'write', audio: W('write'), g: 1 },
        { pre: '', team: 'wr', post: 'ong', word: 'wrong', audio: W('wrong'), g: 1 }
      ],
      groups: [
        { team: 'kn', where: 'kn says /n/', pic: 'img/u18pics/knee.webp', words: [] },
        { team: 'wr', where: 'wr says /r/', pic: 'img/u18pics/write.webp', words: [] }
      ],
      checks: [
        hear('knot', ['knot', 'wrap', 'write']),
        hear('wrap', ['knee', 'wrap', 'knock']),
        hear('knee', ['wrong', 'knot', 'knee'])
      ]
    },

    u182: {
      unit: 18, lesson: 2, focus: 'mb, gn, gh', settleMs: SETTLE,
      sound: PH + 'm.mp3',
      tiles: [{ t: 'mb', label: 'mb' }, { t: 'gn', label: 'gn' }, { t: 'gh', label: 'gh' }],
      keyPic: 'img/u18pics/lamb.webp', keyWord: 'lamb', keyAudio: W('lamb'),
      live: [
        { team: 'mb', letters: ['m', 'b'], pre: 'la', post: '', word: 'lamb', pic: 'img/u18pics/lamb.webp', audio: W('lamb'), sound: PH + 'm.mp3' },
        { team: 'gn', letters: ['g', 'n'], pre: 'si', post: '', word: 'sign', pic: 'img/u18pics/sign.webp', audio: W('sign'), sound: PH + 'n.mp3' },
        { team: 'gh', letters: ['g', 'h'], pre: '', post: 'ost', word: 'ghost', pic: 'img/u18pics/ghost.webp', audio: W('ghost'), sound: PH + 'g.mp3' }
      ],
      b1: [A + 'b1_u182_a.mp3', PH + 'm.mp3', A + 'b1_u182_b.mp3', PH + 'n.mp3', A + 'b1_u182_c.mp3', PH + 'g.mp3', A + 'b1_u182_d.mp3'],
      b1cap: 'Your mission today is mb, gn, and gh! Some letters stay quiet. mb says /m/ like in lamb. gn says /n/ like in sign. gh can say /g/ like in ghost. Tap each tile to hear it again.',
      b2: [A + 'b2_u182_build.mp3'],
      b2cap: 'Tap the glowing tile to finish each word. Watch it hop into its group.',
      buildTiles: ['mb', 'gn', 'gh'],
      build: [
        { pre: 'la', team: 'mb', post: '', word: 'lamb', audio: W('lamb'), g: 0 },
        { pre: 'co', team: 'mb', post: '', word: 'comb', audio: W('comb'), g: 0 },
        { pre: 'thu', team: 'mb', post: '', word: 'thumb', audio: W('thumb'), g: 0 },
        { pre: 'si', team: 'gn', post: '', word: 'sign', audio: W('sign'), g: 1, mark: 'gn' },
        { pre: '', team: 'gn', post: 'ome', word: 'gnome', audio: W('gnome'), g: 1, mark: 'gn' },
        { pre: '', team: 'gh', post: 'ost', word: 'ghost', audio: W('ghost'), g: 1, mark: 'gh' }
      ],
      groups: [
        { team: 'mb', where: 'mb says /m/', pic: 'img/u18pics/comb.webp', words: [] },
        { team: 'gn', where: 'gn says /n/, gh says /g/', pic: 'img/u18pics/gnome.webp', words: [] }
      ],
      checks: [
        hear('lamb', ['lamb', 'sign', 'ghost']),
        hear('sign', ['comb', 'sign', 'thumb']),
        hear('ghost', ['gnome', 'lamb', 'ghost'])
      ]
    },

    /* ---------- UNIT 19: Suffixes -er, -est, -ly, -ful (u191, u192) ---------- */
    u191: {
      unit: 19, lesson: 1, focus: '-er, -est', settleMs: SETTLE,
      tiles: [{ t: 'er', label: 'er' }, { t: 'est', label: 'est' }],
      keyPic: 'img/u19pics/taller.webp', keyWord: 'taller', keyAudio: W('taller'),
      live: [
        { team: 'er', letters: ['e', 'r'], pre: 'tall', post: '', word: 'taller', pic: 'img/u19pics/taller.webp', audio: W('taller'), sound: W('taller') },
        { team: 'est', letters: ['e', 's', 't'], pre: 'tall', post: '', word: 'tallest', pic: 'img/u19pics/tallest.webp', audio: W('tallest'), sound: W('tallest') }
      ],
      b1: [A + 'b1_u191_a.mp3'],
      b1cap: 'Your mission today is the suffixes -er and -est! A suffix is a word part added to the end of a word. Add -er to compare two things, as in tall, taller. Add -est to compare three or more, as in tallest. Tap each tile to see it again.',
      b2: [A + 'b2_u191_build.mp3'],
      b2cap: 'Tap the glowing suffix tile to finish each word. Watch it hop into its group.',
      buildTiles: ['er', 'est'],
      build: [
        { pre: 'tall', team: 'er', post: '', word: 'taller', audio: W('taller'), g: 0 },
        { pre: 'fast', team: 'er', post: '', word: 'faster', audio: W('faster'), g: 0 },
        { pre: 'loud', team: 'er', post: '', word: 'louder', audio: W('louder'), g: 0 },
        { pre: 'long', team: 'est', post: '', word: 'longest', audio: W('longest'), g: 1 },
        { pre: 'cold', team: 'est', post: '', word: 'coldest', audio: W('coldest'), g: 1 },
        { pre: 'fast', team: 'est', post: '', word: 'fastest', audio: W('fastest'), g: 1 }
      ],
      groups: [
        { team: 'er', where: 'Compare two', pic: 'img/u19pics/faster.webp', words: [] },
        { team: 'est', where: 'Three or more', pic: 'img/u19pics/longest.webp', words: [] }
      ],
      checks: [
        hear('taller', ['taller', 'longest', 'coldest']),
        hear('longest', ['faster', 'longest', 'louder']),
        hear('faster', ['fastest', 'tallest', 'faster'])
      ]
    },

    u192: {
      unit: 19, lesson: 2, focus: '-ly, -ful', settleMs: SETTLE,
      tiles: [{ t: 'ly', label: 'ly' }, { t: 'ful', label: 'ful' }],
      keyPic: 'img/u19pics/helpful.webp', keyWord: 'helpful', keyAudio: W('helpful'),
      live: [
        { team: 'ly', letters: ['l', 'y'], pre: 'slow', post: '', word: 'slowly', pic: 'img/u19pics/slowly.webp', audio: W('slowly'), sound: W('slowly') },
        { team: 'ful', letters: ['f', 'u', 'l'], pre: 'help', post: '', word: 'helpful', pic: 'img/u19pics/helpful.webp', audio: W('helpful'), sound: W('helpful') }
      ],
      b1: [A + 'b1_u192_a.mp3'],
      b1cap: 'Your mission today is the suffixes -ly and -ful! Add -ly to tell how something is done, as in slow, slowly. The suffix -ful means full of, as in help, helpful. Tap each tile to see it again.',
      b2: [A + 'b2_u192_build.mp3'],
      b2cap: 'Tap the glowing suffix tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ly', 'ful'],
      build: [
        { pre: 'slow', team: 'ly', post: '', word: 'slowly', audio: W('slowly'), g: 0 },
        { pre: 'quick', team: 'ly', post: '', word: 'quickly', audio: W('quickly'), g: 0 },
        { pre: 'soft', team: 'ly', post: '', word: 'softly', audio: W('softly'), g: 0 },
        { pre: 'help', team: 'ful', post: '', word: 'helpful', audio: W('helpful'), g: 1 },
        { pre: 'care', team: 'ful', post: '', word: 'careful', audio: W('careful'), g: 1 },
        { pre: 'play', team: 'ful', post: '', word: 'playful', audio: W('playful'), g: 1 }
      ],
      groups: [
        { team: 'ly', where: 'Tells how', pic: 'img/u19pics/quickly.webp', words: [] },
        { team: 'ful', where: 'Means full of', pic: 'img/u19pics/careful.webp', words: [] }
      ],
      checks: [
        hear('slowly', ['slowly', 'helpful', 'careful']),
        hear('helpful', ['quickly', 'helpful', 'softly']),
        hear('quickly', ['playful', 'slowly', 'quickly'])
      ]
    },

    /* ---------- UNIT 20: Spelling changes with endings (u201, u202, u203) ---------- */
    u201: {
      unit: 20, lesson: 1, focus: 'Doubling rule', settleMs: SETTLE,
      tiles: [{ t: 'ing', label: 'ing' }],
      keyPic: 'img/u20pics/hopping.webp', keyWord: 'hopping', keyAudio: W('hopping'),
      live: [
        { team: 'ing', letters: ['i', 'n', 'g'], pre: 'hopp', post: '', word: 'hopping', pic: 'img/u20pics/hopping.webp', audio: W('hopping'), sound: W('hopping') }
      ],
      b1: [A + 'b1_u201_a.mp3'],
      b1cap: 'Your mission today is the doubling rule! When a short word has one vowel and ends in one consonant, double the last letter before -ing, -ed, -er, or -est, as in hop, hopping. If the word ends in two consonants, just add the ending, as in jump, jumping. Tap the tile to see it again.',
      b2: [A + 'b2_u201_build.mp3'],
      b2cap: 'Tap the glowing ending tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ping', 'ger', 'ing'],
      build: [
        { pre: 'hop', team: 'ping', post: '', word: 'hopping', audio: W('hopping'), g: 0, mark: 'pp' },
        { pre: 'big', team: 'ger', post: '', word: 'bigger', audio: W('bigger'), g: 0, mark: 'gg' },
        { pre: 'jump', team: 'ing', post: '', word: 'jumping', audio: W('jumping'), g: 1, mark: 'ing' },
        { pre: 'help', team: 'ing', post: '', word: 'helping', audio: W('helping'), g: 1, mark: 'ing' }
      ],
      groups: [
        { team: 'pp', where: 'Double it', pic: 'img/u20pics/hopping.webp', words: [] },
        { team: 'ing', where: 'Just add', pic: 'img/act/helping.webp', words: [] }
      ],
      checks: [
        hear('hopping', ['hopping', 'jumping', 'helping']),
        hear('jumping', ['bigger', 'jumping', 'hopping']),
        hear('bigger', ['helping', 'jumping', 'bigger'])
      ]
    },

    u202: {
      unit: 20, lesson: 2, focus: 'Drop the e', settleMs: SETTLE,
      tiles: [{ t: 'ing', label: 'ing' }],
      keyPic: 'img/u20pics/baking.webp', keyWord: 'baking', keyAudio: W('baking'),
      live: [
        { team: 'ing', letters: ['i', 'n', 'g'], pre: 'bak', post: '', word: 'baking', pic: 'img/u20pics/baking.webp', audio: W('baking'), sound: W('baking') }
      ],
      b1: [A + 'b1_u202_a.mp3'],
      b1cap: 'Your mission today is the drop the e rule! When a word ends in a silent e, drop the e before an ending that starts with a vowel, as in bake, baking. If the ending starts with a consonant, keep the e. Tap the tile to see it again.',
      b2: [A + 'b2_u202_build.mp3'],
      b2cap: 'Tap the glowing ending tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ing'],
      build: [
        { pre: 'bak', team: 'ing', post: '', word: 'baking', audio: W('baking'), g: 0 },
        { pre: 'smil', team: 'ing', post: '', word: 'smiling', audio: W('smiling'), g: 0 },
        { pre: 'rid', team: 'ing', post: '', word: 'riding', audio: W('riding'), g: 0 },
        { pre: 'jump', team: 'ing', post: '', word: 'jumping', audio: W('jumping'), g: 1 },
        { pre: 'sing', team: 'ing', post: '', word: 'singing', audio: W('singing'), g: 1 },
        { pre: 'help', team: 'ing', post: '', word: 'helping', audio: W('helping'), g: 1 }
      ],
      groups: [
        { team: 'ing', where: 'Drop the e', pic: 'img/u20pics/smiling.webp', words: [] },
        { team: 'ing', where: 'Just add', pic: 'img/act/helping.webp', words: [] }
      ],
      checks: [
        hear('baking', ['baking', 'jumping', 'singing']),
        hear('jumping', ['smiling', 'jumping', 'riding']),
        hear('smiling', ['helping', 'singing', 'smiling'])
      ]
    },

    u203: {
      unit: 20, lesson: 3, focus: 'y to i', settleMs: SETTLE,
      tiles: [{ t: 'est', label: 'est' }, { t: 'ing', label: 'ing' }],
      keyPic: 'img/u20pics/happiest.webp', keyWord: 'happiest', keyAudio: W('happiest'),
      live: [
        { team: 'est', letters: ['e', 's', 't'], pre: 'happi', post: '', word: 'happiest', pic: 'img/u20pics/happiest.webp', audio: W('happiest'), sound: W('happiest') },
        { team: 'ing', letters: ['i', 'n', 'g'], pre: 'cry', post: '', word: 'crying', pic: '', audio: W('crying'), sound: W('crying') }
      ],
      b1: [A + 'b1_u203_a.mp3'],
      b1cap: 'Your mission today is the y to i rule! When a word ends in a consonant and y, change the y to i before -es, -ed, -er, -est, or -ly, as in happy, happiest. Keep the y before -ing, as in cry, crying. Tap each tile to see it again.',
      b2: [A + 'b2_u203_build.mp3'],
      b2cap: 'Tap the glowing ending tile to finish each word. Watch it hop into its group.',
      buildTiles: ['est', 'ed', 'es', 'ing'],
      build: [
        { pre: 'happi', team: 'est', post: '', word: 'happiest', audio: W('happiest'), g: 0, mark: 'iest' },
        { pre: 'cri', team: 'ed', post: '', word: 'cried', audio: W('cried'), g: 0, mark: 'ied' },
        { pre: 'puppi', team: 'es', post: '', word: 'puppies', audio: W('puppies'), g: 0, mark: 'ies' },
        { pre: 'cry', team: 'ing', post: '', word: 'crying', audio: W('crying'), g: 1, mark: 'ying' },
        { pre: 'play', team: 'ing', post: '', word: 'playing', audio: W('playing'), g: 1, mark: 'ying' },
        { pre: 'try', team: 'ing', post: '', word: 'trying', audio: W('trying'), g: 1, mark: 'ying' }
      ],
      groups: [
        { team: 'iest', where: 'Change y to i', pic: 'img/u20pics/puppies.webp', words: [] },
        { team: 'ying', where: 'Keep the y', pic: '', words: [] }
      ],
      checks: [
        hear('happiest', ['happiest', 'crying', 'playing']),
        hear('crying', ['cried', 'crying', 'puppies']),
        hear('puppies', ['trying', 'playing', 'puppies'])
      ]
    },

    /* ---------- UNIT 21: Prefixes un-, dis-, re-, pre- (u211, u212) ---------- */
    u211: {
      unit: 21, lesson: 1, focus: 'un-, dis-', settleMs: SETTLE,
      tiles: [{ t: 'un', label: 'un' }, { t: 'dis', label: 'dis' }],
      keyPic: 'img/u21pics/unlock.webp', keyWord: 'unlock', keyAudio: W('unlock'),
      live: [
        { team: 'un', letters: ['u', 'n'], pre: '', post: 'lock', word: 'unlock', pic: 'img/u21pics/unlock.webp', audio: W('unlock'), sound: W('unlock') },
        { team: 'dis', letters: ['d', 'i', 's'], pre: '', post: 'agree', word: 'disagree', pic: 'img/u21pics/disagree.webp', audio: W('disagree'), sound: W('disagree') }
      ],
      b1: [A + 'b1_u211_a.mp3'],
      b1cap: 'Your mission today is the prefixes un- and dis-! A prefix is a word part added to the beginning of a word. un- and dis- mean not, or the opposite, as in lock, unlock, and agree, disagree. Tap each tile to see it again.',
      b2: [A + 'b2_u211_build.mp3'],
      b2cap: 'Tap the glowing prefix tile to start each word. Watch it hop into its group.',
      buildTiles: ['un', 'dis'],
      build: [
        { pre: '', team: 'un', post: 'lock', word: 'unlock', audio: W('unlock'), g: 0 },
        { pre: '', team: 'un', post: 'zip', word: 'unzip', audio: W('unzip'), g: 0 },
        { pre: '', team: 'un', post: 'happy', word: 'unhappy', audio: W('unhappy'), g: 0 },
        { pre: '', team: 'dis', post: 'like', word: 'dislike', audio: W('dislike'), g: 1 },
        { pre: '', team: 'dis', post: 'agree', word: 'disagree', audio: W('disagree'), g: 1 },
        { pre: '', team: 'dis', post: 'appear', word: 'disappear', audio: W('disappear'), g: 1 }
      ],
      groups: [
        { team: 'un', where: 'Prefix un-', pic: 'img/u21pics/unzip.webp', words: [] },
        { team: 'dis', where: 'Prefix dis-', pic: 'img/u21pics/dislike.webp', words: [] }
      ],
      checks: [
        hear('unlock', ['unlock', 'dislike', 'disagree']),
        hear('dislike', ['unzip', 'dislike', 'unhappy']),
        hear('unhappy', ['disappear', 'unlock', 'unhappy'])
      ]
    },

    u212: {
      unit: 21, lesson: 2, focus: 're-, pre-', settleMs: SETTLE,
      tiles: [{ t: 're', label: 're' }, { t: 'pre', label: 'pre' }],
      keyPic: 'img/u21pics/rebuild.webp', keyWord: 'rebuild', keyAudio: W('rebuild'),
      live: [
        { team: 're', letters: ['r', 'e'], pre: '', post: 'build', word: 'rebuild', pic: 'img/u21pics/rebuild.webp', audio: W('rebuild'), sound: W('rebuild') },
        { team: 'pre', letters: ['p', 'r', 'e'], pre: '', post: 'heat', word: 'preheat', pic: 'img/u21pics/preheat.webp', audio: W('preheat'), sound: W('preheat') }
      ],
      b1: [A + 'b1_u212_a.mp3'],
      b1cap: 'Your mission today is the prefixes re- and pre-! The prefix re- means again, as in build, rebuild. The prefix pre- means before, as in heat, preheat. Tap each tile to see it again.',
      b2: [A + 'b2_u212_build.mp3'],
      b2cap: 'Tap the glowing prefix tile to start each word. Watch it hop into its group.',
      buildTiles: ['re', 'pre'],
      build: [
        { pre: '', team: 're', post: 'build', word: 'rebuild', audio: W('rebuild'), g: 0 },
        { pre: '', team: 're', post: 'fill', word: 'refill', audio: W('refill'), g: 0 },
        { pre: '', team: 're', post: 'paint', word: 'repaint', audio: W('repaint'), g: 0 },
        { pre: '', team: 'pre', post: 'heat', word: 'preheat', audio: W('preheat'), g: 1 },
        { pre: '', team: 'pre', post: 'view', word: 'preview', audio: W('preview'), g: 1 },
        { pre: '', team: 'pre', post: 'school', word: 'preschool', audio: W('preschool'), g: 1 }
      ],
      groups: [
        { team: 're', where: 're- means again', pic: 'img/u21pics/refill.webp', words: [] },
        { team: 'pre', where: 'pre- means before', pic: 'img/u21pics/preview.webp', words: [] }
      ],
      checks: [
        hear('rebuild', ['rebuild', 'preheat', 'preview']),
        hear('preheat', ['refill', 'preheat', 'repaint']),
        hear('refill', ['preview', 'preschool', 'refill'])
      ]
    },

    /* ---------- UNIT 22: Endings -tion, -ture, -ment (u221, u222, u223) ---------- */
    u221: {
      unit: 22, lesson: 1, focus: '-tion', settleMs: SETTLE,
      tiles: [{ t: 'tion', label: 'tion' }],
      keyPic: 'img/u22pics/station.webp', keyWord: 'station', keyAudio: W('station'),
      live: [
        { team: 'tion', letters: ['t', 'i', 'o', 'n'], pre: 'sta', post: '', word: 'station', pic: 'img/u22pics/station.webp', audio: W('station'), sound: W('station') }
      ],
      b1: [A + 'b1_u221_a.mp3'],
      b1cap: 'Your mission today is the ending -tion! The ending t, i, o, n says /shun/. Read the first part, then /shun/, as in action and station. Tap the tile to see it again.',
      b2: [A + 'b2_u221_build.mp3'],
      b2cap: 'Tap the glowing tion tile to finish each word. Watch it hop into its group.',
      buildTiles: ['tion'],
      build: [
        { pre: 'ac', team: 'tion', post: '', word: 'action', audio: W('action'), g: 0 },
        { pre: 'mo', team: 'tion', post: '', word: 'motion', audio: W('motion'), g: 0 },
        { pre: 'lo', team: 'tion', post: '', word: 'lotion', audio: W('lotion'), g: 0 },
        { pre: 'sta', team: 'tion', post: '', word: 'station', audio: W('station'), g: 1 },
        { pre: 'direc', team: 'tion', post: '', word: 'direction', audio: W('direction'), g: 1 },
        { pre: 'vac', team: 'tion', post: '', word: 'vacation', audio: W('vacation'), g: 1 }
      ],
      groups: [
        { team: 'tion', where: 'Short first part', pic: 'img/u22pics/lotion.webp', words: [] },
        { team: 'tion', where: 'Longer first part', pic: 'img/u22pics/direction.webp', words: [] }
      ],
      checks: [
        hear('action', ['action', 'station', 'direction']),
        hear('station', ['motion', 'station', 'lotion']),
        hear('motion', ['vacation', 'action', 'motion'])
      ]
    },

    u222: {
      unit: 22, lesson: 2, focus: '-ture', settleMs: SETTLE,
      tiles: [{ t: 'ture', label: 'ture' }, { t: 'tion', label: 'tion' }],
      keyPic: 'img/u22pics/picture.webp', keyWord: 'picture', keyAudio: W('picture'),
      live: [
        { team: 'ture', letters: ['t', 'u', 'r', 'e'], pre: 'pic', post: '', word: 'picture', pic: 'img/u22pics/picture.webp', audio: W('picture'), sound: W('picture') },
        { team: 'tion', letters: ['t', 'i', 'o', 'n'], pre: 'sta', post: '', word: 'station', pic: 'img/u22pics/station.webp', audio: W('station'), sound: W('station') }
      ],
      b1: [A + 'b1_u222_a.mp3'],
      b1cap: 'Your mission today is the ending -ture! The ending t, u, r, e says /cher/. Read the first part, then /cher/, as in picture and nature. Tap each tile to see it again.',
      b2: [A + 'b2_u222_build.mp3'],
      b2cap: 'Tap the glowing ending tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ture', 'tion'],
      build: [
        { pre: 'pic', team: 'ture', post: '', word: 'picture', audio: W('picture'), g: 0 },
        { pre: 'na', team: 'ture', post: '', word: 'nature', audio: W('nature'), g: 0 },
        { pre: 'mix', team: 'ture', post: '', word: 'mixture', audio: W('mixture'), g: 0 },
        { pre: 'ac', team: 'tion', post: '', word: 'action', audio: W('action'), g: 1 },
        { pre: 'mo', team: 'tion', post: '', word: 'motion', audio: W('motion'), g: 1 },
        { pre: 'sta', team: 'tion', post: '', word: 'station', audio: W('station'), g: 1 }
      ],
      groups: [
        { team: 'ture', where: '-ture says /cher/', pic: 'img/u22pics/mixture.webp', words: [] },
        { team: 'tion', where: '-tion says /shun/', pic: 'img/u22pics/station.webp', words: [] }
      ],
      checks: [
        hear('picture', ['picture', 'action', 'station']),
        hear('action', ['nature', 'action', 'mixture']),
        hear('nature', ['motion', 'picture', 'nature'])
      ]
    },

    u223: {
      unit: 22, lesson: 3, focus: '-ment', settleMs: SETTLE,
      tiles: [{ t: 'ment', label: 'ment' }],
      keyPic: 'img/u22pics/payment.webp', keyWord: 'payment', keyAudio: W('payment'),
      live: [
        { team: 'ment', letters: ['m', 'e', 'n', 't'], pre: 'pay', post: '', word: 'payment', pic: 'img/u22pics/payment.webp', audio: W('payment'), sound: W('payment') }
      ],
      b1: [A + 'b1_u223_a.mp3'],
      b1cap: 'Your mission today is the ending -ment! The ending -ment goes on a base word, as in pay, payment. Cover -ment, and a real word is left. Tap the tile to see it again.',
      b2: [A + 'b2_u223_build.mp3'],
      b2cap: 'Tap the glowing ment tile to finish each word. Watch it hop into its group.',
      buildTiles: ['ment'],
      build: [
        { pre: 'pay', team: 'ment', post: '', word: 'payment', audio: W('payment'), g: 0 },
        { pre: 'ship', team: 'ment', post: '', word: 'shipment', audio: W('shipment'), g: 0 },
        { pre: 'move', team: 'ment', post: '', word: 'movement', audio: W('movement'), g: 1 },
        { pre: 'base', team: 'ment', post: '', word: 'basement', audio: W('basement'), g: 1 }
      ],
      groups: [
        { team: 'ment', where: 'Short base word', pic: 'img/u22pics/shipment.webp', words: [] },
        { team: 'ment', where: 'Longer base word', pic: 'img/u22pics/basement.webp', words: [] }
      ],
      checks: [
        hear('payment', ['payment', 'movement', 'basement']),
        hear('movement', ['shipment', 'movement', 'payment']),
        hear('basement', ['payment', 'shipment', 'basement'])
      ]
    }
  });
})();
