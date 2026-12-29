/* IR-156: Stop 1 Direct Instruction configs for Units 6 through 10 (15 lessons):
   u61, u62, u63, u71, u72, u73, u81, u82, u83, u91, u92, u93, u94, u101, u102.
   Loaded right after js/data_stop1_u1_5.js. Registers into IR.stop1Direct without modifying u11, u141, or u1-5.
   Voice: Edge TTS Jenny (en-US-JennyNeural, rate +0%, pitch +0Hz) for directions and framing.
   All isolated sounds play existing clean clips in audio/phonemes/, audio/snd/, or audio/u6_snd_*.mp3. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.stop1Direct || !IR.stop1Direct.register) return;
  const A = 'audio/stop1/';
  const PH = 'audio/phonemes/';
  const SND = 'audio/snd/';
  const SETTLE = 350;

  IR.stop1Direct.register({
    /* ---------- UNIT 6: Endings (u61, u62, u63) ---------- */
    u61: {
      unit: 6, lesson: 1, focus: '-s and -es', settleMs: SETTLE,
      sound: 'audio/u6_snd_s.mp3',
      tiles: [{ t: 's', label: '-s' }, { t: 'es', label: '-es' }],
      keyPic: 'img/u6pics/rocks.webp', keyWord: 'rocks', keyAudio: 'audio/w_rocks.mp3',
      live: [
        { team: 's', letters: ['s'], pre: 'rock', post: '', word: 'rocks', pic: 'img/u6pics/rocks.webp', audio: 'audio/w_rocks.mp3', sound: 'audio/u6_snd_s.mp3' },
        { team: 'es', letters: ['e', 's'], pre: 'box', post: '', word: 'boxes', pic: 'img/u6pics/boxes.webp', audio: 'audio/w_boxes.mp3', sound: 'audio/u6_snd_iz.mp3' }
      ],
      b1: [A + 'b1_u61_a.mp3', 'audio/u6_snd_s.mp3', A + 'b1_u61_b.mp3', 'audio/u6_snd_iz.mp3', A + 'b1_u61_c.mp3'],
      b1Gap: 180,
      b1Anim: 'ses',
      /* Cue times follow the re-voiced Beat 1 clips (PR #268). onTime reads audio.currentTime. */
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.42, stage: 'intro', lit: 's' },
        { clip: 0, at: 0.94, stage: 'intro', lit: 'es' },
        { clip: 0, at: 3.20, stage: 'base-s' },
        { clip: 0, at: 4.18, stage: 'snap-s' },
        { clip: 1, at: 0.00, stage: 'cats-base' },
        { clip: 1, at: 0.88, stage: 'snap-cats' },
        { clip: 1, at: 2.28, stage: 'cats-hiss' },
        { clip: 2, at: 0.00, stage: 'rocks-hold' },
        { clip: 2, at: 1.90, stage: 'hiss' },
        { clip: 2, at: 2.20, stage: 'hiss', hiss: 's' },
        { clip: 2, at: 2.90, stage: 'hiss', hiss: 'x' },
        { clip: 2, at: 3.58, stage: 'hiss', hiss: 'sh' },
        { clip: 2, at: 4.45, stage: 'hiss', hiss: 'ch' },
        { clip: 2, at: 5.50, stage: 'hiss', hiss: 'z' },
        { clip: 2, at: 6.28, stage: 'base-es' },
        { clip: 2, at: 6.50, stage: 'snap-es' },
        { clip: 2, at: 8.18, stage: 'beats' },
        { clip: 3, at: 0.00, stage: 'beats' },
        { clip: 3, at: 1.20, stage: 'beats-pulse' },
        { clip: 4, at: 0.00, stage: 'boxes-hold' }
      ],
      b1Sort: [
        { pre: 'rock', team: 's', word: 'rocks', audio: 'audio/w_rocks.mp3', pic: 'img/u6pics/rocks.webp', g: 0 },
        { pre: 'cat', team: 's', word: 'cats', audio: 'audio/w_cats.mp3', pic: 'img/u1pics/cat.webp', g: 0 },
        { pre: 'hat', team: 's', word: 'hats', audio: 'audio/w_hats.mp3', pic: 'img/u14pics/hat.webp', g: 0 },
        { pre: 'box', team: 'es', hiss: 'x', word: 'boxes', audio: 'audio/w_boxes.mp3', pic: 'img/u6pics/boxes.webp', g: 1 },
        { pre: 'fox', team: 'es', hiss: 'x', word: 'foxes', audio: 'audio/w_foxes.mp3', pic: 'foundation/img/objects/fox.jpg', g: 1 },
        { pre: 'dish', team: 'es', hiss: 'sh', word: 'dishes', audio: 'audio/w_dishes.mp3', pic: 'img/u3pics/dish.webp', g: 1 },
        { pre: 'wish', team: 'es', hiss: 'sh', word: 'wishes', audio: 'audio/w_wishes.mp3', pic: '', g: 1 }
      ],
      b1cap: "Endings -s and -es mean more than one. Usually add s, like rocks. After s, x, sh, ch, or z, add es so you can hear the extra beat, like boxes.",
      why: "Most words add s.",
      whyByTeam: { s: "Most words add s.", es: "Hissing ends add es." },
      whySlots: false,
      b2: [A + 'b2_u61_build.mp3'],
      b2cap: "Tap s or es to finish each word.",
      buildTiles: ['s', 'es'],
      build: [
        { pre: 'cat', team: 's', post: '', word: 'cats', audio: 'audio/w_cats.mp3', g: 0 },
        { pre: 'hat', team: 's', post: '', word: 'hats', audio: 'audio/w_hats.mp3', g: 0 },
        { pre: 'rock', team: 's', post: '', word: 'rocks', audio: 'audio/w_rocks.mp3', g: 0 },
        { pre: 'box', team: 'es', post: '', word: 'boxes', audio: 'audio/w_boxes.mp3', g: 1 },
        { pre: 'fox', team: 'es', post: '', word: 'foxes', audio: 'audio/w_foxes.mp3', g: 1 },
        { pre: 'dish', team: 'es', post: '', word: 'dishes', audio: 'audio/w_dishes.mp3', g: 1 }
      ],
      groups: [
        { team: 's', where: 'Add -s', pic: 'img/u6pics/rocks.webp', words: [] },
        { team: 'es', where: 'Add -es', pic: 'img/u6pics/boxes.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'cats', audio: 'audio/w_cats.mp3', choices: [['cats', 'audio/w_cats.mp3'], ['boxes', 'audio/w_boxes.mp3'], ['dishes', 'audio/w_dishes.mp3']] },
        { kind: 'hear', answer: 'boxes', audio: 'audio/w_boxes.mp3', choices: [['hats', 'audio/w_hats.mp3'], ['boxes', 'audio/w_boxes.mp3'], ['foxes', 'audio/w_foxes.mp3']] },
        { kind: 'hear', answer: 'dishes', audio: 'audio/w_dishes.mp3', choices: [['rocks', 'audio/w_rocks.mp3'], ['cats', 'audio/w_cats.mp3'], ['dishes', 'audio/w_dishes.mp3']] }
      ]
    },

    u62: {
      unit: 6, lesson: 2, focus: '-ed', settleMs: SETTLE,
      sound: 'audio/u6_snd_ed_t.mp3',
      tiles: [{ t: 'ed', label: '-ed' }],
      keyPic: 'img/u6pics/jumped.webp', keyWord: 'jumped', keyAudio: 'audio/w_jumped.mp3',
      live: [
        { team: 'ed', letters: ['e', 'd'], pre: 'jump', post: '', word: 'jumped', pic: 'img/u6pics/jumped.webp', audio: 'audio/w_jumped.mp3', sound: 'audio/u6_snd_ed_t.mp3' }
      ],
      b1: [A + 'b1_u62_a.mp3', 'audio/u6_snd_ed_t.mp3', A + 'b1_u62_b.mp3', 'audio/u6_snd_ed_d.mp3', A + 'b1_u62_c.mp3', 'audio/u6_snd_ed_id.mp3', A + 'b1_u62_d.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ed', where: 'Says /t/', g: 0 }, { team: 'ed', where: 'Says /d/', g: 1 }, { team: 'ed', where: 'Says /id/', g: 2 }],
      b1Examples: [
        { word: 'jumped', pic: 'img/u6pics/jumped.webp', audio: 'audio/w_jumped.mp3', team: 'ed', pre: 'jump', post: '', beats: ['jump', 'ed'], g: 0 },
        { word: 'packed', pic: 'img/act/packed.webp', audio: 'audio/w_packed.mp3', team: 'ed', pre: 'pack', post: '', beats: ['pack', 'ed'], g: 0 },
        { word: 'filled', pic: 'img/u6pics/filled.webp', audio: 'audio/w_filled.mp3', team: 'ed', pre: 'fill', post: '', beats: ['fill', 'ed'], g: 1 },
        { word: 'hugged', pic: 'img/act/hugged.webp', audio: 'audio/w_hugged.mp3', team: 'ed', pre: 'hugg', post: '', beats: ['hugg', 'ed'], g: 1 },
        { word: 'landed', pic: 'img/stop1/landed.webp', audio: 'audio/w_landed.mp3', team: 'ed', pre: 'land', post: '', beats: ['land', 'ed'], g: 2 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.26, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.14, stage: 'example', ex: 0 },
        { clip: 3, at: 0.00, stage: 'sound', live: 0 },
        { clip: 4, at: 0.14, stage: 'example', ex: 2 },
        { clip: 5, at: 0.00, stage: 'sound', live: 0 },
        { clip: 6, at: 0.16, stage: 'example', ex: 4 }
      ],
      b1cap: "Ending -ed means it already happened, and the base word's last sound picks its sound! After quiet sounds like p, ed says /t/ like jumped. After buzzy sounds like l, it says /d/ like filled. After t or d, it adds a beat and says /id/ like landed.",
      why: "The last sound picks how ed sounds.",
      whySlots: true,
      b2: [A + 'b2_u62_build.mp3'],
      b2cap: "Tap ed to finish each word.",
      buildTiles: ['ed'],
      build: [
        { pre: 'jump', team: 'ed', post: '', word: 'jumped', audio: 'audio/w_jumped.mp3', g: 0 },
        { pre: 'pack', team: 'ed', post: '', word: 'packed', audio: 'audio/w_packed.mp3', g: 0 },
        { pre: 'fill', team: 'ed', post: '', word: 'filled', audio: 'audio/w_filled.mp3', g: 1 },
        { pre: 'hugg', team: 'ed', post: '', word: 'hugged', audio: 'audio/w_hugged.mp3', g: 1 },
        { pre: 'land', team: 'ed', post: '', word: 'landed', audio: 'audio/w_landed.mp3', g: 2 },
        { pre: 'rest', team: 'ed', post: '', word: 'rested', audio: 'audio/w_rested.mp3', g: 2 }
      ],
      groups: [
        { team: 'ed', where: 'Says /t/', pic: 'img/u6pics/jumped.webp', words: [] },
        { team: 'ed', where: 'Says /d/', pic: 'img/u6pics/filled.webp', words: [] },
        { team: 'ed', where: 'Says /id/', pic: 'img/u6pics/sand.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'jumped', audio: 'audio/w_jumped.mp3', choices: [['jumped', 'audio/w_jumped.mp3'], ['filled', 'audio/w_filled.mp3'], ['landed', 'audio/w_landed.mp3']] },
        { kind: 'hear', answer: 'filled', audio: 'audio/w_filled.mp3', choices: [['packed', 'audio/w_packed.mp3'], ['filled', 'audio/w_filled.mp3'], ['rested', 'audio/w_rested.mp3']] },
        { kind: 'hear', answer: 'landed', audio: 'audio/w_landed.mp3', choices: [['hugged', 'audio/w_hugged.mp3'], ['jumped', 'audio/w_jumped.mp3'], ['landed', 'audio/w_landed.mp3']] }
      ]
    },

    u63: {
      unit: 6, lesson: 3, focus: '-ing', settleMs: SETTLE,
      sound: 'audio/u6_snd_ing.mp3',
      tiles: [{ t: 'ing', label: '-ing' }],
      keyPic: 'img/act/hanging.webp', keyWord: 'hanging', keyAudio: 'audio/w_hanging.mp3',
      live: [
        { team: 'ing', letters: ['i', 'n', 'g'], pre: 'hang', post: '', word: 'hanging', pic: 'img/act/hanging.webp', audio: 'audio/w_hanging.mp3', sound: 'audio/u6_snd_ing.mp3' }
      ],
      b1: [A + 'b1_u63_a.mp3', 'audio/u6_snd_ing.mp3', A + 'b1_u63_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ing', where: 'Blend + ing', g: 0 }, { team: 'ing', where: 'Team + ing', g: 1 }],
      b1Examples: [
        { word: 'hanging', pic: 'img/act/hanging.webp', audio: 'audio/w_hanging.mp3', team: 'ing', pre: 'hang', post: '', beats: ['hang', 'ing'], g: 1 },
        { word: 'helping', pic: 'img/act/helping.webp', audio: 'audio/w_helping.mp3', team: 'ing', pre: 'help', post: '', beats: ['help', 'ing'], g: 0 },
        { word: 'ringing', pic: 'img/act/ringing.webp', audio: 'audio/w_ringing.mp3', team: 'ing', pre: 'ring', post: '', beats: ['ring', 'ing'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.22, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.14, stage: 'example', ex: 0 }
      ],
      b1cap: "Ending -ing says /ing/ like hanging, and shows an action happening right now.",
      why: "-ing means happening right now.",
      whySlots: true,
      b2: [A + 'b2_u63_build.mp3'],
      b2cap: "Tap ing to finish each word.",
      buildTiles: ['ing'],
      build: [
        { pre: 'jump', team: 'ing', post: '', word: 'jumping', audio: 'audio/w_jumping.mp3', g: 0 },
        { pre: 'lift', team: 'ing', post: '', word: 'lifting', audio: 'audio/w_lifting.mp3', g: 0 },
        { pre: 'help', team: 'ing', post: '', word: 'helping', audio: 'audio/w_helping.mp3', g: 0 },
        { pre: 'hang', team: 'ing', post: '', word: 'hanging', audio: 'audio/w_hanging.mp3', g: 1 },
        { pre: 'ring', team: 'ing', post: '', word: 'ringing', audio: 'audio/w_ringing.mp3', g: 1 },
        { pre: 'pack', team: 'ing', post: '', word: 'packing', audio: 'audio/w_packing.mp3', g: 1 }
      ],
      groups: [
        { team: 'ing', where: 'Blend + ing', pic: 'img/u6pics/jumped.webp', words: [] },
        { team: 'ing', where: 'Team + ing', pic: 'img/u6pics/bell.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'hanging', audio: 'audio/w_hanging.mp3', choices: [['hanging', 'audio/w_hanging.mp3'], ['jumping', 'audio/w_jumping.mp3'], ['helping', 'audio/w_helping.mp3']] },
        { kind: 'hear', answer: 'jumping', audio: 'audio/w_jumping.mp3', choices: [['lifting', 'audio/w_lifting.mp3'], ['jumping', 'audio/w_jumping.mp3'], ['ringing', 'audio/w_ringing.mp3']] },
        { kind: 'hear', answer: 'helping', audio: 'audio/w_helping.mp3', choices: [['packing', 'audio/w_packing.mp3'], ['hanging', 'audio/w_hanging.mp3'], ['helping', 'audio/w_helping.mp3']] }
      ]
    },

    /* ---------- UNIT 7: Syllables (u71, u72, u73) ---------- */
    u71: {
      unit: 7, lesson: 1, focus: 'Compound words', settleMs: SETTLE,
      sound: 'audio/w_sunset.mp3',
      tiles: [{ t: 'set', label: 'set' }, { t: 'top', label: 'top' }],
      keyPic: 'img/u7pics/sunset.webp', keyWord: 'sunset', keyAudio: 'audio/w_sunset.mp3',
      live: [
        { team: 'set', letters: ['s', 'e', 't'], pre: 'sun', post: '', word: 'sunset', pic: 'img/u7pics/sunset.webp', audio: 'audio/w_sunset.mp3', sound: 'audio/w_sunset.mp3' },
        { team: 'top', letters: ['t', 'o', 'p'], pre: 'lap', post: '', word: 'laptop', pic: 'img/u7pics/laptop.webp', audio: 'audio/w_laptop.mp3', sound: 'audio/w_laptop.mp3' }
      ],
      b1: [A + 'b1_u71_a.mp3'],
      b1Anim: 'sync',
      b1Join: 'compound',
      b1Examples: [
        { word: 'sunset', pic: 'img/u7pics/sunset.webp', audio: 'audio/w_sunset.mp3', team: 'set', pre: 'sun', post: '', beats: ['sun', 'set'], g: 0 },
        { word: 'laptop', pic: 'img/u7pics/laptop.webp', audio: 'audio/w_laptop.mp3', team: 'top', pre: 'lap', post: '', beats: ['lap', 'top'], g: 0 },
        { word: 'sandbox', pic: 'img/u7pics/sandbox.webp', audio: 'audio/w_sandbox.mp3', team: 'box', pre: 'sand', post: '', beats: ['sand', 'box'], g: 0 },
        { word: 'hotdog', pic: 'img/u7pics/hotdog.webp', audio: 'audio/w_hotdog.mp3', team: 'dog', pre: 'hot', post: '', beats: ['hot', 'dog'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 1.44, stage: 'team', live: 0 },
        { clip: 0, at: 4.62, stage: 'example', ex: 0 }
      ],
      b1cap: "Compound words! Two small words snap together to make one big word, like sun plus set makes sunset.",
      why: "Two small words make one big word.",
      b2: [A + 'b2_u71_build.mp3'],
      b2cap: "Tap the word part to finish each compound word.",
      buildTiles: ['top', 'set', 'box', 'dog'],
      build: [
        { pre: 'lap', team: 'top', post: '', word: 'laptop', audio: 'audio/w_laptop.mp3', g: 0 },
        { pre: 'desk', team: 'top', post: '', word: 'desktop', audio: 'audio/w_desktop.mp3', g: 0 },
        { pre: 'hill', team: 'top', post: '', word: 'hilltop', audio: 'audio/w_hilltop.mp3', g: 0 },
        { pre: 'sun', team: 'set', post: '', word: 'sunset', audio: 'audio/w_sunset.mp3', g: 1 },
        { pre: 'sand', team: 'box', post: '', word: 'sandbox', audio: 'audio/w_sandbox.mp3', g: 1 },
        { pre: 'hot', team: 'dog', post: '', word: 'hotdog', audio: 'audio/w_hotdog.mp3', g: 1 }
      ],
      groups: [
        { team: 'top', where: 'Ends with top', pic: 'img/u7pics/laptop.webp', words: [] },
        { team: '2 words', where: 'Two small words', pic: 'img/u7pics/sunset.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'sunset', audio: 'audio/w_sunset.mp3', choices: [['sunset', 'audio/w_sunset.mp3'], ['laptop', 'audio/w_laptop.mp3'], ['sandbox', 'audio/w_sandbox.mp3']] },
        { kind: 'hear', answer: 'laptop', audio: 'audio/w_laptop.mp3', choices: [['hotdog', 'audio/w_hotdog.mp3'], ['laptop', 'audio/w_laptop.mp3'], ['hilltop', 'audio/w_hilltop.mp3']] },
        { kind: 'hear', answer: 'sandbox', audio: 'audio/w_sandbox.mp3', choices: [['desktop', 'audio/w_desktop.mp3'], ['sunset', 'audio/w_sunset.mp3'], ['sandbox', 'audio/w_sandbox.mp3']] }
      ]
    },

    u72: {
      unit: 7, lesson: 2, focus: 'Two closed syllables', settleMs: SETTLE,
      sound: SND + 'syl_kin.mp3',
      tiles: [{ t: 'kin', label: 'kin' }, { t: 'bit', label: 'bit' }],
      keyPic: 'img/u7pics/napkin.webp', keyWord: 'napkin', keyAudio: 'audio/w_napkin.mp3',
      live: [
        { team: 'kin', letters: ['k', 'i', 'n'], pre: 'nap', post: '', word: 'napkin', pic: 'img/u7pics/napkin.webp', audio: 'audio/w_napkin.mp3', sound: SND + 'syl_kin.mp3' },
        { team: 'bit', letters: ['b', 'i', 't'], pre: 'rab', post: '', word: 'rabbit', pic: 'img/u7pics/rabbit.webp', audio: 'audio/w_rabbit.mp3', sound: SND + 'syl_bit.mp3' }
      ],
      b1: [A + 'b1_u72_a.mp3'],
      b1Anim: 'sync',
      b1Join: 'syllable',
      b1Bins: [{ team: 'Split', where: 'Two middle letters', g: 0 }, { team: 'Double', where: 'Double middle letters', g: 1 }],
      b1Examples: [
        { word: 'napkin', pic: 'img/u7pics/napkin.webp', audio: 'audio/w_napkin.mp3', team: 'kin', pre: 'nap', post: '', beats: ['nap', 'kin'], g: 0 },
        { word: 'rabbit', pic: 'img/u7pics/rabbit.webp', audio: 'audio/w_rabbit.mp3', team: 'bit', pre: 'rab', post: '', beats: ['rab', 'bit'], g: 1 },
        { word: 'basket', pic: 'img/u7pics/basket.webp', audio: 'audio/w_basket.mp3', team: 'ket', pre: 'bas', post: '', beats: ['bas', 'ket'], g: 0 },
        { word: 'kitten', pic: 'img/u7pics/kitten.webp', audio: 'audio/w_kitten.mp3', team: 'ten', pre: 'kit', post: '', beats: ['kit', 'ten'], g: 1 },
        { word: 'muffin', pic: 'img/u7pics/muffin.webp', audio: 'audio/w_muffin.mp3', team: 'fin', pre: 'muf', post: '', beats: ['muf', 'fin'], g: 1 },
        { word: 'helmet', pic: 'img/u7pics/helmet.webp', audio: 'audio/w_helmet.mp3', team: 'met', pre: 'hel', post: '', beats: ['hel', 'met'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 1.66, stage: 'team', live: 0 },
        { clip: 0, at: 8.46, stage: 'example', ex: 0 },
        { clip: 0, at: 9.18, stage: 'example', ex: 1 }
      ],
      b1cap: "Two closed syllables! Chop between the two middle consonants. Each part is closed in by a consonant, so both vowels stay short, like nap-kin and rab-bit.",
      why: "Closed syllables keep vowels short.",
      b2: [A + 'b2_u72_build.mp3'],
      b2cap: "Tap the syllable to finish each word.",
      buildTiles: ['it', 'en', 'in', 'et'],
      build: [
        { pre: 'rabb', team: 'it', post: '', word: 'rabbit', audio: 'audio/w_rabbit.mp3', g: 0 },
        { pre: 'kitt', team: 'en', post: '', word: 'kitten', audio: 'audio/w_kitten.mp3', g: 0 },
        { pre: 'muff', team: 'in', post: '', word: 'muffin', audio: 'audio/w_muffin.mp3', g: 0 },
        { pre: 'napk', team: 'in', post: '', word: 'napkin', audio: 'audio/w_napkin.mp3', g: 1 },
        { pre: 'bask', team: 'et', post: '', word: 'basket', audio: 'audio/w_basket.mp3', g: 1 },
        { pre: 'helm', team: 'et', post: '', word: 'helmet', audio: 'audio/w_helmet.mp3', g: 1 }
      ],
      groups: [
        { team: 'Double', where: 'Double middle letters', pic: 'img/u7pics/rabbit.webp', words: [] },
        { team: 'Split', where: 'Two middle letters', pic: 'img/u7pics/napkin.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'napkin', audio: 'audio/w_napkin.mp3', choices: [['napkin', 'audio/w_napkin.mp3'], ['rabbit', 'audio/w_rabbit.mp3'], ['basket', 'audio/w_basket.mp3']] },
        { kind: 'hear', answer: 'rabbit', audio: 'audio/w_rabbit.mp3', choices: [['muffin', 'audio/w_muffin.mp3'], ['rabbit', 'audio/w_rabbit.mp3'], ['helmet', 'audio/w_helmet.mp3']] },
        { kind: 'hear', answer: 'basket', audio: 'audio/w_basket.mp3', choices: [['kitten', 'audio/w_kitten.mp3'], ['napkin', 'audio/w_napkin.mp3'], ['basket', 'audio/w_basket.mp3']] }
      ]
    },

    u73: {
      unit: 7, lesson: 3, focus: 'Open and closed', settleMs: SETTLE,
      sound: SND + 'long_o.mp3',
      tiles: [{ t: 'o', label: 'o' }, { t: 'e', label: 'e' }],
      keyPic: 'img/u7pics/robot.webp', keyWord: 'robot', keyAudio: 'audio/w_robot.mp3',
      live: [
        { team: 'o', letters: ['o'], pre: 'r', post: 'bot', word: 'robot', pic: 'img/u7pics/robot.webp', audio: 'audio/w_robot.mp3', sound: SND + 'long_o.mp3' },
        { team: 'e', letters: ['e'], pre: 'm', post: '', word: 'me', pic: 'img/stop1/me.webp', audio: 'audio/w_me.mp3', sound: SND + 'long_e.mp3' }
      ],
      b1: [A + 'b1_u73_a.mp3', SND + 'long_o.mp3', A + 'b1_u73_b.mp3', PH + 'o.mp3', A + 'b1_u73_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'Open', where: 'Long vowel', g: 0 }, { team: 'Closed', where: 'Short vowel', g: 1 }],
      b1Examples: [
        { word: 'go', pic: 'img/stop1/go.webp', audio: 'audio/w_go.mp3', team: 'o', pre: 'g', post: '', beats: ['g', 'o'], g: 0 },
        { word: 'robot', pic: 'img/u7pics/robot.webp', audio: 'audio/w_robot.mp3', team: 'o', pre: 'r', post: 'bot', beats: ['r', 'o', 'bot'], g: 0 },
        { word: 'me', pic: 'img/stop1/me.webp', audio: 'audio/w_me.mp3', team: 'e', pre: 'm', post: '', beats: ['m', 'e'], g: 0 },
        { word: 'got', pic: 'img/stop1/got.webp', audio: 'audio/w_got.mp3', team: 'o', pre: 'g', post: 't', beats: ['g', 'o', 't'], g: 1 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 1.94, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.00, stage: 'example', ex: 0 },
        { clip: 2, at: 0.42, stage: 'example', ex: 1 },
        { clip: 2, at: 1.58, stage: 'team', live: 0 },
        { clip: 3, at: 0.00, stage: 'sound', live: 0 },
        { clip: 4, at: 0.12, stage: 'example', ex: 3 }
      ],
      b1cap: "Open and closed syllables! An open syllable ends in a vowel, so nothing blocks it and it says its name, like /O/ in go and robot. A closed syllable ends in a consonant that keeps the vowel short, like /o/ in got.",
      why: "Open says its name. Closed stays short.",
      b2: [A + 'b2_u73_build.mp3'],
      b2cap: "Tap the syllable to finish each word.",
      buildTiles: ['o', 'e'],
      build: [
        { pre: 'g', team: 'o', post: '', word: 'go', audio: 'audio/w_go.mp3', g: 0 },
        { pre: 'r', team: 'o', post: 'bot', word: 'robot', audio: 'audio/w_robot.mp3', g: 0 },
        { pre: 'm', team: 'e', post: '', word: 'me', audio: 'audio/w_me.mp3', g: 0 },
        { pre: 'g', team: 'o', post: 't', word: 'got', audio: 'audio/w_got.mp3', g: 1 },
        { pre: 'r', team: 'o', post: 'cket', word: 'rocket', audio: 'audio/w_rocket.mp3', g: 1 },
        { pre: 'm', team: 'e', post: 't', word: 'met', audio: 'audio/w_met.mp3', g: 1 }
      ],
      groups: [
        { team: 'Open', where: 'Long vowel', pic: 'img/u7pics/robot.webp', words: [] },
        { team: 'Closed', where: 'Short vowel', pic: 'img/u7pics/lemon.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'robot', audio: 'audio/w_robot.mp3', choices: [['robot', 'audio/w_robot.mp3'], ['rocket', 'audio/w_rocket.mp3'], ['got', 'audio/w_got.mp3']] },
        { kind: 'hear', answer: 'got', audio: 'audio/w_got.mp3', choices: [['go', 'audio/w_go.mp3'], ['got', 'audio/w_got.mp3'], ['met', 'audio/w_met.mp3']] },
        { kind: 'hear', answer: 'rocket', audio: 'audio/w_rocket.mp3', choices: [['me', 'audio/w_me.mp3'], ['robot', 'audio/w_robot.mp3'], ['rocket', 'audio/w_rocket.mp3']] }
      ]
    },

    /* ---------- UNIT 8: Tricky Sounds (u81, u82, u83) ---------- */
    u81: {
      unit: 8, lesson: 1, focus: 'tch', settleMs: SETTLE,
      sound: SND + 'ch.mp3',
      tiles: [{ t: 'tch', label: 'tch' }],
      keyPic: 'img/u8pics/match.webp', keyWord: 'match', keyAudio: 'audio/w_match.mp3',
      live: [
        { team: 'tch', letters: ['t', 'c', 'h'], pre: 'ma', post: '', word: 'match', pic: 'img/u8pics/match.webp', audio: 'audio/w_match.mp3', sound: SND + 'ch.mp3' }
      ],
      b1: [A + 'b1_u81_a.mp3', SND + 'ch.mp3', A + 'b1_u81_b.mp3'],
      b1Anim: 'sync',
      b1Examples: [
        { word: 'match', pic: 'img/u8pics/match.webp', audio: 'audio/w_match.mp3', team: 'tch', pre: 'ma', post: '', beats: ['m', 'a', 'tch'], g: 0 },
        { word: 'witch', pic: 'img/u8pics/witch.webp', audio: 'audio/w_witch.mp3', team: 'tch', pre: 'wi', post: '', beats: ['w', 'i', 'tch'], g: 0 },
        { word: 'ditch', pic: 'img/u8pics/ditch.webp', audio: 'audio/w_ditch.mp3', team: 'tch', pre: 'di', post: '', beats: ['d', 'i', 'tch'], g: 0 },
        { word: 'hutch', pic: 'img/u8pics/hutch.webp', audio: 'audio/w_hutch.mp3', team: 'tch', pre: 'hu', post: '', beats: ['h', 'u', 'tch'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.16, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 }
      ],
      b1cap: "Team tch says /ch/ like match! Right after one short vowel at the end of a short word, the extra t in tch protects the short vowel.",
      why: "tch keeps the short vowel safe.",
      whySlots: true,
      b2: [A + 'b2_u81_build.mp3'],
      b2cap: "Tap tch to finish each word.",
      buildTiles: ['tch'],
      build: [
        { pre: 'ma', team: 'tch', post: '', word: 'match', audio: 'audio/w_match.mp3', g: 0 },
        { pre: 'ca', team: 'tch', post: '', word: 'catch', audio: 'audio/w_catch.mp3', g: 0 },
        { pre: 'fe', team: 'tch', post: '', word: 'fetch', audio: 'audio/w_fetch.mp3', g: 0 },
        { pre: 'wi', team: 'tch', post: '', word: 'witch', audio: 'audio/w_witch.mp3', g: 1 },
        { pre: 'di', team: 'tch', post: '', word: 'ditch', audio: 'audio/w_ditch.mp3', g: 1 },
        { pre: 'hu', team: 'tch', post: '', word: 'hutch', audio: 'audio/w_hutch.mp3', g: 1 }
      ],
      groups: [
        { team: 'tch', where: 'Short a or e + tch', pic: 'img/u8pics/match.webp', words: [] },
        { team: 'tch', where: 'Short i or u + tch', pic: 'img/u8pics/witch.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'match', audio: 'audio/w_match.mp3', choices: [['match', 'audio/w_match.mp3'], ['fetch', 'audio/w_fetch.mp3'], ['witch', 'audio/w_witch.mp3']] },
        { kind: 'hear', answer: 'fetch', audio: 'audio/w_fetch.mp3', choices: [['catch', 'audio/w_catch.mp3'], ['fetch', 'audio/w_fetch.mp3'], ['ditch', 'audio/w_ditch.mp3']] },
        { kind: 'hear', answer: 'witch', audio: 'audio/w_witch.mp3', choices: [['hutch', 'audio/w_hutch.mp3'], ['match', 'audio/w_match.mp3'], ['witch', 'audio/w_witch.mp3']] }
      ]
    },

    u82: {
      unit: 8, lesson: 2, focus: 'dge', settleMs: SETTLE,
      sound: SND + 'j.mp3',
      tiles: [{ t: 'dge', label: 'dge' }],
      keyPic: 'img/u8pics/badge.webp', keyWord: 'badge', keyAudio: 'audio/w_badge.mp3',
      live: [
        { team: 'dge', letters: ['d', 'g', 'e'], pre: 'ba', post: '', word: 'badge', pic: 'img/u8pics/badge.webp', audio: 'audio/w_badge.mp3', sound: SND + 'j.mp3' }
      ],
      b1: [A + 'b1_u82_a.mp3', SND + 'j.mp3', A + 'b1_u82_b.mp3'],
      b1Anim: 'sync',
      b1Examples: [
        { word: 'badge', pic: 'img/u8pics/badge.webp', audio: 'audio/w_badge.mp3', team: 'dge', pre: 'ba', post: '', beats: ['b', 'a', 'dge'], g: 0 },
        { word: 'hedge', pic: 'img/u8pics/hedge.webp', audio: 'audio/w_hedge.mp3', team: 'dge', pre: 'he', post: '', beats: ['h', 'e', 'dge'], g: 0 },
        { word: 'bridge', pic: 'img/u8pics/bridge.webp', audio: 'audio/w_bridge.mp3', team: 'dge', pre: 'bri', post: '', beats: ['br', 'i', 'dge'], g: 0 },
        { word: 'fudge', pic: 'img/u8pics/fudge.webp', audio: 'audio/w_fudge.mp3', team: 'dge', pre: 'fu', post: '', beats: ['f', 'u', 'dge'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.18, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.14, stage: 'example', ex: 0 }
      ],
      b1cap: "Team dge says /j/ like badge! English words do not end in j. Right after one short vowel, d keeps the vowel short and e makes g say /j/.",
      why: "No English word ends in j.",
      whySlots: true,
      b2: [A + 'b2_u82_build.mp3'],
      b2cap: "Tap dge to finish each word.",
      buildTiles: ['dge'],
      build: [
        { pre: 'ba', team: 'dge', post: '', word: 'badge', audio: 'audio/w_badge.mp3', g: 0 },
        { pre: 'le', team: 'dge', post: '', word: 'ledge', audio: 'audio/w_ledge.mp3', g: 0 },
        { pre: 'he', team: 'dge', post: '', word: 'hedge', audio: 'audio/w_hedge.mp3', g: 0 },
        { pre: 'bri', team: 'dge', post: '', word: 'bridge', audio: 'audio/w_bridge.mp3', g: 1 },
        { pre: 'ri', team: 'dge', post: '', word: 'ridge', audio: 'audio/w_ridge.mp3', g: 1 },
        { pre: 'fu', team: 'dge', post: '', word: 'fudge', audio: 'audio/w_fudge.mp3', g: 1 }
      ],
      groups: [
        { team: 'dge', where: 'Short a or e + dge', pic: 'img/u8pics/badge.webp', words: [] },
        { team: 'dge', where: 'Short i or u + dge', pic: 'img/u8pics/bridge.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'badge', audio: 'audio/w_badge.mp3', choices: [['badge', 'audio/w_badge.mp3'], ['bridge', 'audio/w_bridge.mp3'], ['fudge', 'audio/w_fudge.mp3']] },
        { kind: 'hear', answer: 'bridge', audio: 'audio/w_bridge.mp3', choices: [['ledge', 'audio/w_ledge.mp3'], ['bridge', 'audio/w_bridge.mp3'], ['ridge', 'audio/w_ridge.mp3']] },
        { kind: 'hear', answer: 'fudge', audio: 'audio/w_fudge.mp3', choices: [['hedge', 'audio/w_hedge.mp3'], ['badge', 'audio/w_badge.mp3'], ['fudge', 'audio/w_fudge.mp3']] }
      ]
    },

    u83: {
      unit: 8, lesson: 3, focus: 'ild, old, ind, olt, ost', settleMs: SETTLE,
      sound: SND + 'ild.mp3',
      tiles: [{ t: 'ild', label: 'ild' }, { t: 'ind', label: 'ind' }, { t: 'old', label: 'old' }, { t: 'olt', label: 'olt' }, { t: 'ost', label: 'ost' }],
      keyPic: 'img/u8pics/child.webp', keyWord: 'child', keyAudio: 'audio/w_child.mp3',
      live: [
        { team: 'ild', letters: ['i', 'l', 'd'], pre: 'ch', post: '', word: 'child', pic: 'img/u8pics/child.webp', audio: 'audio/w_child.mp3', sound: SND + 'ild.mp3' },
        { team: 'ind', letters: ['i', 'n', 'd'], pre: 'f', post: '', word: 'find', pic: 'img/stop1/find.webp', audio: 'audio/w_find.mp3', sound: SND + 'ind.mp3' },
        { team: 'old', letters: ['o', 'l', 'd'], pre: 'g', post: '', word: 'gold', pic: 'img/u8pics/gold.webp', audio: 'audio/w_gold.mp3', sound: SND + 'old.mp3' },
        { team: 'olt', letters: ['o', 'l', 't'], pre: 'b', post: '', word: 'bolt', pic: 'img/u8pics/bolt.webp', audio: 'audio/w_bolt.mp3', sound: SND + 'olt.mp3' },
        { team: 'ost', letters: ['o', 's', 't'], pre: 'p', post: '', word: 'post', pic: 'img/u8pics/post.webp', audio: 'audio/w_post.mp3', sound: SND + 'ost.mp3' }
      ],
      b1: [A + 'b1_u83_a.mp3', SND + 'long_i.mp3', A + 'b1_u83_b.mp3', SND + 'long_o.mp3', A + 'b1_u83_c.mp3'],
      b1Anim: 'sync',
      b1Bins: [
        { team: 'ild', where: 'Long i', g: 0 },
        { team: 'ind', where: 'Long i', g: 1 },
        { team: 'old', where: 'Long o', g: 2 },
        { team: 'olt', where: 'Long o', g: 3 },
        { team: 'ost', where: 'Long o', g: 4 }
      ],
      b1Examples: [
        { word: 'wild', pic: 'img/stop1/wild.webp', audio: 'audio/w_wild.mp3', team: 'ild', pre: 'w', post: '', beats: ['w', 'ild'], g: 0 },
        { word: 'child', pic: 'img/u8pics/child.webp', audio: 'audio/w_child.mp3', team: 'ild', pre: 'ch', post: '', beats: ['ch', 'ild'], g: 0 },
        { word: 'find', pic: 'img/stop1/find.webp', audio: 'audio/w_find.mp3', team: 'ind', pre: 'f', post: '', beats: ['f', 'ind'], g: 1 },
        { word: 'gold', pic: 'img/u8pics/gold.webp', audio: 'audio/w_gold.mp3', team: 'old', pre: 'g', post: '', beats: ['g', 'old'], g: 2 },
        { word: 'bolt', pic: 'img/u8pics/bolt.webp', audio: 'audio/w_bolt.mp3', team: 'olt', pre: 'b', post: '', beats: ['b', 'olt'], g: 3 },
        { word: 'post', pic: 'img/u8pics/post.webp', audio: 'audio/w_post.mp3', team: 'ost', pre: 'p', post: '', beats: ['p', 'ost'], g: 4 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 1.48, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.08, stage: 'example', ex: 0 },
        { clip: 2, at: 0.48, stage: 'example', ex: 2 },
        { clip: 2, at: 1.16, stage: 'team', live: 2 },
        { clip: 3, at: 0.00, stage: 'sound', live: 2 },
        { clip: 4, at: 0.10, stage: 'example', ex: 3 },
        { clip: 4, at: 0.64, stage: 'example', ex: 4 },
        { clip: 4, at: 1.16, stage: 'example', ex: 5 }
      ],
      b1cap: "Wild old words! These are special word families where i and o say their name even though they look closed: i says /I/ in wild and find, and o says /O/ in gold, bolt, and post.",
      why: "Special families: i and o say their names.",
      whySlots: true,
      b2: [A + 'b2_u83_build.mp3'],
      b2cap: "Tap the team to finish each word.",
      buildTiles: ['ild', 'ind', 'old', 'olt', 'ost'],
      build: [
        { pre: 'w', team: 'ild', post: '', word: 'wild', audio: 'audio/w_wild.mp3', g: 0 },
        { pre: 'ch', team: 'ild', post: '', word: 'child', audio: 'audio/w_child.mp3', g: 0 },
        { pre: 'f', team: 'ind', post: '', word: 'find', audio: 'audio/w_find.mp3', g: 0 },
        { pre: 'g', team: 'old', post: '', word: 'gold', audio: 'audio/w_gold.mp3', g: 1 },
        { pre: 'b', team: 'olt', post: '', word: 'bolt', audio: 'audio/w_bolt.mp3', g: 1 },
        { pre: 'p', team: 'ost', post: '', word: 'post', audio: 'audio/w_post.mp3', g: 1 }
      ],
      groups: [
        { team: 'Long i', where: 'ild, ind', pic: 'img/u8pics/child.webp', words: [] },
        { team: 'Long o', where: 'old, olt, ost', pic: 'img/u8pics/gold.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'wild', audio: 'audio/w_wild.mp3', choices: [['wild', 'audio/w_wild.mp3'], ['gold', 'audio/w_gold.mp3'], ['post', 'audio/w_post.mp3']] },
        { kind: 'hear', answer: 'gold', audio: 'audio/w_gold.mp3', choices: [['find', 'audio/w_find.mp3'], ['gold', 'audio/w_gold.mp3'], ['bolt', 'audio/w_bolt.mp3']] },
        { kind: 'hear', answer: 'post', audio: 'audio/w_post.mp3', choices: [['child', 'audio/w_child.mp3'], ['wild', 'audio/w_wild.mp3'], ['post', 'audio/w_post.mp3']] }
      ]
    },

    /* ---------- UNIT 9: Bossy R (u91, u92, u93, u94) ---------- */
    u91: {
      unit: 9, lesson: 1, focus: 'ar', settleMs: SETTLE,
      sound: SND + 'ar.mp3',
      tiles: [{ t: 'ar', label: 'ar' }],
      keyPic: 'img/u9pics/car.webp', keyWord: 'car', keyAudio: 'audio/w_car.mp3',
      live: [
        { team: 'ar', letters: ['a', 'r'], pre: 'c', post: '', word: 'car', pic: 'img/u9pics/car.webp', audio: 'audio/w_car.mp3', sound: SND + 'ar.mp3' }
      ],
      b1: [A + 'b1_u91_a.mp3', SND + 'ar.mp3', A + 'b1_u91_b.mp3'],
      b1Anim: 'sync',
      b1Examples: [
        { word: 'car', pic: 'img/u9pics/car.webp', audio: 'audio/w_car.mp3', team: 'ar', pre: 'c', post: '', beats: ['c', 'ar'], g: 0 },
        { word: 'jar', pic: 'img/u9pics/jar.webp', audio: 'audio/w_jar.mp3', team: 'ar', pre: 'j', post: '', beats: ['j', 'ar'], g: 0 },
        { word: 'star', pic: 'img/u9pics/star.webp', audio: 'audio/w_star.mp3', team: 'ar', pre: 'st', post: '', beats: ['st', 'ar'], g: 0 },
        { word: 'barn', pic: 'img/u9pics/barn.webp', audio: 'audio/w_barn.mp3', team: 'ar', pre: 'b', post: 'n', beats: ['b', 'ar', 'n'], g: 0 },
        { word: 'shark', pic: 'img/u9pics/shark.webp', audio: 'audio/w_shark.mp3', team: 'ar', pre: 'sh', post: 'k', beats: ['sh', 'ar', 'k'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.36, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.14, stage: 'example', ex: 0 }
      ],
      b1cap: "Bossy R team ar! When r comes right after a vowel, Bossy R takes over and changes its sound. Together, ar says /ar/ like car.",
      why: "Bossy R changes the vowel sound.",
      b2: [A + 'b2_u91_build.mp3'],
      b2cap: "Tap ar to finish each word.",
      buildTiles: ['ar'],
      build: [
        { pre: 'c', team: 'ar', post: '', word: 'car', audio: 'audio/w_car.mp3', g: 0 },
        { pre: 'j', team: 'ar', post: '', word: 'jar', audio: 'audio/w_jar.mp3', g: 0 },
        { pre: 'st', team: 'ar', post: '', word: 'star', audio: 'audio/w_star.mp3', g: 0 },
        { pre: 'b', team: 'ar', post: 'n', word: 'barn', audio: 'audio/w_barn.mp3', g: 1 },
        { pre: 'p', team: 'ar', post: 'k', word: 'park', audio: 'audio/w_park.mp3', g: 1 },
        { pre: 'sh', team: 'ar', post: 'k', word: 'shark', audio: 'audio/w_shark.mp3', g: 1 }
      ],
      groups: [
        { team: 'ar', where: 'End of a word', pic: 'img/u9pics/car.webp', words: [] },
        { team: 'ar', where: 'Middle of a word', pic: 'img/u9pics/barn.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'car', audio: 'audio/w_car.mp3', choices: [['car', 'audio/w_car.mp3'], ['barn', 'audio/w_barn.mp3'], ['shark', 'audio/w_shark.mp3']] },
        { kind: 'hear', answer: 'barn', audio: 'audio/w_barn.mp3', choices: [['jar', 'audio/w_jar.mp3'], ['barn', 'audio/w_barn.mp3'], ['park', 'audio/w_park.mp3']] },
        { kind: 'hear', answer: 'shark', audio: 'audio/w_shark.mp3', choices: [['star', 'audio/w_star.mp3'], ['car', 'audio/w_car.mp3'], ['shark', 'audio/w_shark.mp3']] }
      ]
    },

    u92: {
      unit: 9, lesson: 2, focus: 'or, ore', settleMs: SETTLE,
      sound: SND + 'or.mp3',
      tiles: [{ t: 'or', label: 'or' }, { t: 'ore', label: 'ore' }],
      keyPic: 'img/u9pics/corn.webp', keyWord: 'corn', keyAudio: 'audio/w_corn.mp3',
      live: [
        { team: 'or', letters: ['o', 'r'], pre: 'c', post: 'n', word: 'corn', pic: 'img/u9pics/corn.webp', audio: 'audio/w_corn.mp3', sound: SND + 'or.mp3' },
        { team: 'ore', letters: ['o', 'r', 'e'], pre: 'c', post: '', word: 'core', pic: 'img/u9pics/core.webp', audio: 'audio/w_core.mp3', sound: SND + 'or.mp3' }
      ],
      b1: [A + 'b1_u92_a.mp3', SND + 'or.mp3', A + 'b1_u92_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'or', where: 'Middle of a word', g: 0 }, { team: 'ore', where: 'End of a word', g: 1 }],
      b1Examples: [
        { word: 'corn', pic: 'img/u9pics/corn.webp', audio: 'audio/w_corn.mp3', team: 'or', pre: 'c', post: 'n', beats: ['c', 'or', 'n'], g: 0 },
        { word: 'core', pic: 'img/u9pics/core.webp', audio: 'audio/w_core.mp3', team: 'ore', pre: 'c', post: '', beats: ['c', 'ore'], g: 1 },
        { word: 'fork', pic: 'img/u9pics/fork.webp', audio: 'audio/w_fork.mp3', team: 'or', pre: 'f', post: 'k', beats: ['f', 'or', 'k'], g: 0 },
        { word: 'storm', pic: 'img/u9pics/storm.webp', audio: 'audio/w_storm.mp3', team: 'or', pre: 'st', post: 'm', beats: ['st', 'or', 'm'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.86, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 1.12, stage: 'example', ex: 0 },
        { clip: 2, at: 2.94, stage: 'team', live: 1 },
        { clip: 2, at: 4.32, stage: 'example', ex: 1 }
      ],
      b1cap: "Bossy R takes over o to say /or/. Use or in the middle like corn, and add silent e to spell ore at the end, like core.",
      why: "Bossy R: or in the middle.",
      whySlots: true,
      whyByTeam: {"or": "Bossy R: or in the middle.", "ore": "Bossy R: ore at the end."},
      b2: [A + 'b2_u92_build.mp3'],
      b2cap: "Tap or or ore to finish each word.",
      buildTiles: ['or', 'ore'],
      build: [
        { pre: 'c', team: 'or', post: 'n', word: 'corn', audio: 'audio/w_corn.mp3', g: 0 },
        { pre: 'f', team: 'or', post: 'k', word: 'fork', audio: 'audio/w_fork.mp3', g: 0 },
        { pre: 'st', team: 'or', post: 'm', word: 'storm', audio: 'audio/w_storm.mp3', g: 0 },
        { pre: 'c', team: 'ore', post: '', word: 'core', audio: 'audio/w_core.mp3', g: 1 },
        { pre: 'm', team: 'ore', post: '', word: 'more', audio: 'audio/w_more.mp3', g: 1 },
        { pre: 'st', team: 'ore', post: '', word: 'store', audio: 'audio/w_store.mp3', g: 1 }
      ],
      groups: [
        { team: 'or', where: 'Middle of a word', pic: 'img/u9pics/corn.webp', words: [] },
        { team: 'ore', where: 'End of a word', pic: 'img/u9pics/core.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'corn', audio: 'audio/w_corn.mp3', choices: [['corn', 'audio/w_corn.mp3'], ['storm', 'audio/w_storm.mp3'], ['store', 'audio/w_store.mp3']] },
        { kind: 'hear', answer: 'storm', audio: 'audio/w_storm.mp3', choices: [['fork', 'audio/w_fork.mp3'], ['storm', 'audio/w_storm.mp3'], ['more', 'audio/w_more.mp3']] },
        { kind: 'hear', answer: 'store', audio: 'audio/w_store.mp3', choices: [['core', 'audio/w_core.mp3'], ['corn', 'audio/w_corn.mp3'], ['store', 'audio/w_store.mp3']] }
      ]
    },

    u93: {
      unit: 9, lesson: 3, focus: 'er', settleMs: SETTLE,
      sound: SND + 'er.mp3',
      tiles: [{ t: 'er', label: 'er' }],
      keyPic: 'img/u9pics/fern.webp', keyWord: 'fern', keyAudio: 'audio/w_fern.mp3',
      live: [
        { team: 'er', letters: ['e', 'r'], pre: 'f', post: 'n', word: 'fern', pic: 'img/u9pics/fern.webp', audio: 'audio/w_fern.mp3', sound: SND + 'er.mp3' }
      ],
      b1: [A + 'b1_u93_a.mp3', SND + 'er.mp3', A + 'b1_u93_b.mp3'],
      b1Anim: 'sync',
      b1Examples: [
        { word: 'fern', pic: 'img/u9pics/fern.webp', audio: 'audio/w_fern.mp3', team: 'er', pre: 'f', post: 'n', beats: ['f', 'er', 'n'], g: 0 },
        { word: 'letter', pic: 'img/u9pics/letter.webp', audio: 'audio/w_letter.mp3', team: 'er', pre: 'lett', post: '', beats: ['lett', 'er'], g: 0 },
        { word: 'hammer', pic: 'img/u9pics/hammer.webp', audio: 'audio/w_hammer.mp3', team: 'er', pre: 'hamm', post: '', beats: ['hamm', 'er'], g: 0 },
        { word: 'herd', pic: 'img/u9pics/herd.webp', audio: 'audio/w_herd.mp3', team: 'er', pre: 'h', post: 'd', beats: ['h', 'er', 'd'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.86, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.14, stage: 'example', ex: 0 },
        { clip: 2, at: 0.60, stage: 'example', ex: 1 }
      ],
      b1cap: "Bossy R takes over e so it is neither short nor long. Together, er says /er/ like fern and letter.",
      why: "Bossy R makes er say /er/.",
      b2: [A + 'b2_u93_build.mp3'],
      b2cap: "Tap er to finish each word.",
      buildTiles: ['er'],
      build: [
        { pre: 'h', team: 'er', post: '', word: 'her', audio: 'audio/w_her.mp3', g: 0 },
        { pre: 'f', team: 'er', post: 'n', word: 'fern', audio: 'audio/w_fern.mp3', g: 0 },
        { pre: 'h', team: 'er', post: 'd', word: 'herd', audio: 'audio/w_herd.mp3', g: 0 },
        { pre: 'lett', team: 'er', post: '', word: 'letter', audio: 'audio/w_letter.mp3', g: 1 },
        { pre: 'hamm', team: 'er', post: '', word: 'hammer', audio: 'audio/w_hammer.mp3', g: 1 },
        { pre: 'butt', team: 'er', post: '', word: 'butter', audio: 'audio/w_butter.mp3', g: 1 }
      ],
      groups: [
        { team: 'er', where: 'In short words', pic: 'img/u9pics/fern.webp', words: [] },
        { team: 'er', where: 'End of longer words', pic: 'img/u9pics/letter.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'fern', audio: 'audio/w_fern.mp3', choices: [['fern', 'audio/w_fern.mp3'], ['letter', 'audio/w_letter.mp3'], ['hammer', 'audio/w_hammer.mp3']] },
        { kind: 'hear', answer: 'letter', audio: 'audio/w_letter.mp3', choices: [['herd', 'audio/w_herd.mp3'], ['letter', 'audio/w_letter.mp3'], ['butter', 'audio/w_butter.mp3']] },
        { kind: 'hear', answer: 'hammer', audio: 'audio/w_hammer.mp3', choices: [['her', 'audio/w_her.mp3'], ['fern', 'audio/w_fern.mp3'], ['hammer', 'audio/w_hammer.mp3']] }
      ]
    },

    u94: {
      unit: 9, lesson: 4, focus: 'ir, ur, er', settleMs: SETTLE,
      sound: SND + 'er.mp3',
      tiles: [{ t: 'ir', label: 'ir' }, { t: 'ur', label: 'ur' }, { t: 'er', label: 'er' }],
      keyPic: 'img/u9pics/bird.webp', keyWord: 'bird', keyAudio: 'audio/w_bird.mp3',
      live: [
        { team: 'ir', letters: ['i', 'r'], pre: 'b', post: 'd', word: 'bird', pic: 'img/u9pics/bird.webp', audio: 'audio/w_bird.mp3', sound: SND + 'er.mp3' },
        { team: 'ur', letters: ['u', 'r'], pre: 's', post: 'f', word: 'surf', pic: 'img/u9pics/surf.webp', audio: 'audio/w_surf.mp3', sound: SND + 'er.mp3' },
        { team: 'er', letters: ['e', 'r'], pre: 'f', post: 'n', word: 'fern', pic: 'img/u9pics/fern.webp', audio: 'audio/w_fern.mp3', sound: SND + 'er.mp3' }
      ],
      b1: [A + 'b1_u94_a.mp3', SND + 'er.mp3', A + 'b1_u94_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'ir', where: 'i + r team', g: 0 }, { team: 'ur', where: 'u + r team', g: 1 }, { team: 'er', where: 'e + r team', g: 2 }],
      b1Examples: [
        { word: 'bird', pic: 'img/u9pics/bird.webp', audio: 'audio/w_bird.mp3', team: 'ir', pre: 'b', post: 'd', beats: ['b', 'ir', 'd'], g: 0 },
        { word: 'surf', pic: 'img/u9pics/surf.webp', audio: 'audio/w_surf.mp3', team: 'ur', pre: 's', post: 'f', beats: ['s', 'ur', 'f'], g: 1 },
        { word: 'fern', pic: 'img/u9pics/fern.webp', audio: 'audio/w_fern.mp3', team: 'er', pre: 'f', post: 'n', beats: ['f', 'er', 'n'], g: 2 },
        { word: 'girl', pic: 'img/u9pics/girl.webp', audio: 'audio/w_girl.mp3', team: 'ir', pre: 'g', post: 'l', beats: ['g', 'ir', 'l'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.88, stage: 'team', live: 0 },
        { clip: 0, at: 1.34, stage: 'team', live: 1 },
        { clip: 0, at: 2.00, stage: 'team', live: 2 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.16, stage: 'example', ex: 0 },
        { clip: 2, at: 0.72, stage: 'example', ex: 1 },
        { clip: 2, at: 1.34, stage: 'example', ex: 2 }
      ],
      b1cap: "Bossy R takes over i, u, and e so all three teams say the same sound: /er/ like bird, surf, and fern.",
      why: "ir, ur, er all say /er/.",
      b2: [A + 'b2_u94_build.mp3'],
      b2cap: "Tap ir, ur, or er to finish each word.",
      buildTiles: ['ir', 'ur', 'er'],
      build: [
        { pre: 'b', team: 'ir', post: 'd', word: 'bird', audio: 'audio/w_bird.mp3', g: 0 },
        { pre: 'g', team: 'ir', post: 'l', word: 'girl', audio: 'audio/w_girl.mp3', g: 0 },
        { pre: 's', team: 'ur', post: 'f', word: 'surf', audio: 'audio/w_surf.mp3', g: 1 },
        { pre: 'b', team: 'ur', post: 'n', word: 'burn', audio: 'audio/w_burn.mp3', g: 1 },
        { pre: 'f', team: 'er', post: 'n', word: 'fern', audio: 'audio/w_fern.mp3', g: 2 },
        { pre: 'h', team: 'er', post: '', word: 'her', audio: 'audio/w_her.mp3', g: 2 }
      ],
      groups: [
        { team: 'ir', where: 'i + r team', pic: 'img/u9pics/bird.webp', words: [] },
        { team: 'ur', where: 'u + r team', pic: 'img/u9pics/surf.webp', words: [] },
        { team: 'er', where: 'e + r team', pic: 'img/u9pics/fern.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'bird', audio: 'audio/w_bird.mp3', choices: [['bird', 'audio/w_bird.mp3'], ['surf', 'audio/w_surf.mp3'], ['fern', 'audio/w_fern.mp3']] },
        { kind: 'hear', answer: 'surf', audio: 'audio/w_surf.mp3', choices: [['girl', 'audio/w_girl.mp3'], ['surf', 'audio/w_surf.mp3'], ['her', 'audio/w_her.mp3']] },
        { kind: 'hear', answer: 'fern', audio: 'audio/w_fern.mp3', choices: [['burn', 'audio/w_burn.mp3'], ['bird', 'audio/w_bird.mp3'], ['fern', 'audio/w_fern.mp3']] }
      ]
    },

    /* ---------- UNIT 10: More Bossy R (u101, u102) ---------- */
    u101: {
      unit: 10, lesson: 1, focus: 'air, are', settleMs: SETTLE,
      sound: SND + 'air.mp3',
      tiles: [{ t: 'air', label: 'air' }, { t: 'are', label: 'are' }],
      keyPic: 'img/u10pics/chair.webp', keyWord: 'chair', keyAudio: 'audio/w_chair.mp3',
      live: [
        { team: 'air', letters: ['a', 'i', 'r'], pre: 'ch', post: '', word: 'chair', pic: 'img/u10pics/chair.webp', audio: 'audio/w_chair.mp3', sound: SND + 'air.mp3' },
        { team: 'are', letters: ['a', 'r', 'e'], pre: 'sh', post: '', word: 'share', pic: 'img/u10pics/share.webp', audio: 'audio/w_share.mp3', sound: SND + 'air.mp3' }
      ],
      b1: [A + 'b1_u101_a.mp3', SND + 'air.mp3', A + 'b1_u101_b.mp3'],
      b1Anim: 'sync',
      b1Bins: [{ team: 'air', where: 'a i r team', g: 0 }, { team: 'are', where: 'a r e team', g: 1 }],
      b1Examples: [
        { word: 'chair', pic: 'img/u10pics/chair.webp', audio: 'audio/w_chair.mp3', team: 'air', pre: 'ch', post: '', beats: ['ch', 'air'], g: 0 },
        { word: 'share', pic: 'img/u10pics/share.webp', audio: 'audio/w_share.mp3', team: 'are', pre: 'sh', post: '', beats: ['sh', 'are'], g: 1 },
        { word: 'hair', pic: 'img/u10pics/hair.webp', audio: 'audio/w_hair.mp3', team: 'air', pre: 'h', post: '', beats: ['h', 'air'], g: 0 },
        { word: 'stair', pic: 'img/u10pics/stair.webp', audio: 'audio/w_stair.mp3', team: 'air', pre: 'st', post: '', beats: ['st', 'air'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.82, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.88, stage: 'example', ex: 0 },
        { clip: 2, at: 1.52, stage: 'team', live: 1 },
        { clip: 2, at: 2.30, stage: 'example', ex: 1 }
      ],
      b1cap: "Bossy R pulls the vowel team into one smooth sound: /air/, spelled air like chair or are like share.",
      why: "Bossy R: air and are say /air/.",
      whySlots: true,
      b2: [A + 'b2_u101_build.mp3'],
      b2cap: "Tap air or are to finish each word.",
      buildTiles: ['air', 'are'],
      build: [
        { pre: 'ch', team: 'air', post: '', word: 'chair', audio: 'audio/w_chair.mp3', g: 0 },
        { pre: 'h', team: 'air', post: '', word: 'hair', audio: 'audio/w_hair.mp3', g: 0 },
        { pre: 'st', team: 'air', post: '', word: 'stair', audio: 'audio/w_stair.mp3', g: 0 },
        { pre: 'sh', team: 'are', post: '', word: 'share', audio: 'audio/w_share.mp3', g: 1 },
        { pre: 'c', team: 'are', post: '', word: 'care', audio: 'audio/w_care.mp3', g: 1 },
        { pre: 'sc', team: 'are', post: '', word: 'scare', audio: 'audio/w_scare.mp3', g: 1 }
      ],
      groups: [
        { team: 'air', where: 'a i r team', pic: 'img/u10pics/chair.webp', words: [] },
        { team: 'are', where: 'a r e team', pic: 'img/u10pics/share.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'chair', audio: 'audio/w_chair.mp3', choices: [['chair', 'audio/w_chair.mp3'], ['stair', 'audio/w_stair.mp3'], ['share', 'audio/w_share.mp3']] },
        { kind: 'hear', answer: 'stair', audio: 'audio/w_stair.mp3', choices: [['hair', 'audio/w_hair.mp3'], ['stair', 'audio/w_stair.mp3'], ['care', 'audio/w_care.mp3']] },
        { kind: 'hear', answer: 'share', audio: 'audio/w_share.mp3', choices: [['scare', 'audio/w_scare.mp3'], ['chair', 'audio/w_chair.mp3'], ['share', 'audio/w_share.mp3']] }
      ]
    },

    u102: {
      unit: 10, lesson: 2, focus: 'ear', settleMs: SETTLE,
      sound: SND + 'ear.mp3',
      tiles: [{ t: 'ear', label: 'ear' }],
      keyPic: 'img/u10pics/gear.webp', keyWord: 'gear', keyAudio: 'audio/w_gear.mp3',
      live: [
        { team: 'ear', letters: ['e', 'a', 'r'], pre: 'g', post: '', word: 'gear', pic: 'img/u10pics/gear.webp', audio: 'audio/w_gear.mp3', sound: SND + 'ear.mp3' }
      ],
      b1: [A + 'b1_u102_a.mp3', SND + 'ear.mp3', A + 'b1_u102_b.mp3'],
      b1Anim: 'sync',
      b1Examples: [
        { word: 'gear', pic: 'img/u10pics/gear.webp', audio: 'audio/w_gear.mp3', team: 'ear', pre: 'g', post: '', beats: ['g', 'ear'], g: 0 },
        { word: 'hear', pic: 'img/u10pics/ear.webp', audio: 'audio/w_hear.mp3', team: 'ear', pre: 'h', post: '', beats: ['h', 'ear'], g: 0 },
        { word: 'beard', pic: 'img/u10pics/beard.webp', audio: 'audio/w_beard.mp3', team: 'ear', pre: 'b', post: 'd', beats: ['b', 'ear', 'd'], g: 0 }
      ],
      b1Cues: [
        { clip: 0, at: 0.00, stage: 'intro' },
        { clip: 0, at: 0.82, stage: 'team', live: 0 },
        { clip: 1, at: 0.00, stage: 'sound', live: 0 },
        { clip: 2, at: 0.12, stage: 'example', ex: 0 },
        { clip: 2, at: 0.54, stage: 'example', ex: 1 }
      ],
      b1cap: "Bossy R pulls the team ea into /ear/, like gear and hear.",
      why: "Bossy R makes ea say /ear/.",
      whySlots: true,
      b2: [A + 'b2_u102_build.mp3'],
      b2cap: "Tap ear to finish each word.",
      buildTiles: ['ear'],
      build: [
        { pre: 'h', team: 'ear', post: '', word: 'hear', audio: 'audio/w_hear.mp3', g: 0 },
        { pre: 'n', team: 'ear', post: '', word: 'near', audio: 'audio/w_near.mp3', g: 0 },
        { pre: 'g', team: 'ear', post: '', word: 'gear', audio: 'audio/w_gear.mp3', g: 0 },
        { pre: 'cl', team: 'ear', post: '', word: 'clear', audio: 'audio/w_clear.mp3', g: 1 },
        { pre: 'sp', team: 'ear', post: '', word: 'spear', audio: 'audio/w_spear.mp3', g: 1 },
        { pre: 'b', team: 'ear', post: 'd', word: 'beard', audio: 'audio/w_beard.mp3', g: 1 }
      ],
      groups: [
        { team: 'ear', where: 'Start letter + ear', pic: 'img/u10pics/gear.webp', words: [] },
        { team: 'ear', where: 'Blend or ending', pic: 'img/u10pics/beard.webp', words: [] }
      ],
      checks: [
        { kind: 'hear', answer: 'hear', audio: 'audio/w_hear.mp3', choices: [['hear', 'audio/w_hear.mp3'], ['gear', 'audio/w_gear.mp3'], ['beard', 'audio/w_beard.mp3']] },
        { kind: 'hear', answer: 'gear', audio: 'audio/w_gear.mp3', choices: [['near', 'audio/w_near.mp3'], ['gear', 'audio/w_gear.mp3'], ['clear', 'audio/w_clear.mp3']] },
        { kind: 'hear', answer: 'beard', audio: 'audio/w_beard.mp3', choices: [['spear', 'audio/w_spear.mp3'], ['hear', 'audio/w_hear.mp3'], ['beard', 'audio/w_beard.mp3']] }
      ]
    }
  });
})();
