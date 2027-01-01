/* Unit 5 Silent e (5.1 silent e, 5.2 tricky e) on the Unit 1 gem trail (IR-30, Dec 2026).
   Loaded before js/gemtrail.js. The older Unit 5 games (#/u51, #/u53, #/u5/review) stay as extra practice. */
(function () {
  function vceMarks(tok) {
    const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
    const m = /([aeiou])([b-df-hj-np-tv-z])e(s|d)?$/.exec(bare);
    if (!m || bare.length < 3) return null;
    const o = {}; o[m.index] = 1; o[m.index + 2] = 1;
    return o;
  }
  function trickyMarks(tok) {
    const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
    if (['have', 'give', 'come', 'some', 'love', 'done', 'glove', 'dove', 'live'].indexOf(bare) < 0) return null;
    const o = {}; o[bare.length - 1] = 1;
    return o;
  }
  const P = {
    cake: 'img/u5_c_cake.webp', kite: 'img/u5_c_kite.webp', bone: 'img/u5_c_bone.webp', cube: 'img/u5_c_cube.webp',
    cape: 'img/u5pics/cape.webp', rope: 'img/u5_c_rope.webp', snake: 'img/u5_c_snake.webp', cane: 'img/u5pics/cane.webp',
    pine: 'img/u5_c_pine.webp', mule: 'img/u5_c_mule.webp', five: 'img/u5_c_five.webp', hive: 'img/u5_c_hive.webp',
    tube: 'img/u5pics/tube.webp', tub: 'img/u5pics/tub.webp', cub: 'img/u5pics/cub.webp', can: 'img/u5pics/can.webp',
    cap: 'img/u1pics/cap.webp', cat: 'img/u1pics/cat.webp', map: 'img/u1pics/map.webp', pin: 'foundation/img/story/single-pin.jpg',
    gate: 'img/u5pics/gate.webp',
    glove: 'img/u5_c_glove.webp', dove: 'img/u5_c_dove.webp', drum: 'img/u2pics/drum.webp', plum: 'img/u2pics/plum.webp', sun: 'foundation/img/objects/sun.jpg'
  };
  function sent(t) { return { text: t, words: t.split(' ') }; }
  function pages(key, list) {
    return list.map((t, i) => ({ text: t, words: t.split(' '), img: 'img/' + key + 'g_p' + (i + 1) + '.webp', audio: 'audio/' + key + 'g_s_' + (i + 1) + '.mp3' }));
  }
  const lessons = [
    {
      key: 'u51', n: '5.1', unit: 5, name: 'Silent e', cardTitle: 'Silent e',
      sentencePics: {"The cape is red.": "img/u51g_p1.webp", "Zip lands on the cake.": "img/u51g_p4.webp", "The pup has a bone.": "img/sentpics/u51_bone.webp", "Frill has a kite.": "img/sentpics/u51_kite.webp"},
      storyTitle: 'Zip and the Cape', blurb: 'UFLI silent e: a_e, i_e, o_e, u_e, e_e.',
      routine: { songName: 'Sing and hear silent e' },
      stopNames: { meet: 'Meet silent e' },
      focus: ['a_e', 'i_e', 'o_e', 'u_e', 'e_e'], focusKind: 'vce', vowels: 'aiou', label: 'a_e', keyword: 'cake',
      meet: [
        { who: 'zip', audio: 'u5g_p_u51_m1', word: 'cape', chips: ['cap', 'cape'],
          sayWords: ['cap', 'cape'],
          cap: 'Add e to cap. The a says its name. Cape!',
          text: 'Here is cap. I add an e at the end. The e is silent, but now the a says its name.' },
        { who: 'frill', audio: 'u5g_p_u51_m2', big: 'a_e', mouth: 'img/u5-mouth-long-a.webp', chips: ['cake', 'made', 'name', 'game'],
          sayWords: ['cake', 'made', 'name', 'game'],
          cap: 'Open wide and smile. The a says its name.',
          text: 'Open your mouth and smile. Say the name of a, with me.' },
        { who: 'zip', audio: 'u5g_p_u51_m3', word: 'kite', chips: ['kite', 'bone', 'cube', 'Pete'],
          sayWords: ['kite', 'bone', 'cube', 'Pete'],
          cap: 'i_e, o_e, u_e, e_e. Each vowel says its name.',
          text: 'Silent e works with every vowel. Read them with me.' }
      ],
      pa: [
        { type: 'yesno', title: 'Long a or short a', label: '/\u0101/', lengthVowel: 'a', pre: 'Do you hear ', post: '?',
          line: 'Hear the word. Tap long a or short a.',
          items: [{ word: 'cake', answer: 'yes' }, { word: 'cap', answer: 'no' }, { word: 'snake', answer: 'yes' }, { word: 'cat', answer: 'no' }, { word: 'cane', answer: 'yes' }, { word: 'map', answer: 'no' }] },
        { type: 'pick', title: 'Add an e', prompt: 'Tap the picture you hear.', line: 'Tap the picture you hear.',
          rounds: [
            { answer: 'cape', say: ['cape'], choices: ['cape', 'cap', 'cane'] },
            { answer: 'cub', say: ['cub'], choices: ['cub', 'cube', 'tub'] },
            { answer: 'tube', say: ['tube'], choices: ['tube', 'tub', 'cube'] },
            { answer: 'can', say: ['can'], choices: ['can', 'cane', 'cap'] },
            { answer: 'pine', say: ['pine'], choices: ['pine', 'pin', 'five'] }
          ] }
      ],
      hear: [
        { word: 'cape', choices: ['cape', 'cap', 'cane'] }, { word: 'kite', choices: ['kite', 'kit', 'bite'] },
        { word: 'hope', choices: ['hope', 'hop', 'home'] }, { word: 'cube', choices: ['cube', 'cub', 'cute'] }, { word: 'made', choices: ['made', 'mad', 'name'] }
      ],
      bellWords: ['cake', 'cape', 'made', 'name', 'game', 'gate', 'kite', 'bike', 'ride', 'time', 'fine', 'bone', 'rope', 'home', 'nose', 'cube', 'mule', 'tube'],
      build: [
        { word: 'cake', a: 'c', b: 'ake', altA: 'b', altB: 'ite' },
        { word: 'kite', a: 'k', b: 'ite', altA: 'm', altB: 'ule' },
        { word: 'bone', a: 'b', b: 'one', altA: 'c', altB: 'ake' },
        { word: 'mule', a: 'm', b: 'ule', altA: 't', altB: 'ine' },
        { word: 'game', a: 'g', b: 'ame', altA: 'h', altB: 'ope' }
      ],
      chains: [['tap', 'tape', 'cape', 'cane', 'cone'], ['kit', 'kite', 'bite']],
      bins: [{ id: 'a', label: 'a' }, { id: 'i', label: 'i' }, { id: 'o', label: 'o' }, { id: 'u', label: 'u' }],
      sortPrompt: 'Read the word. Which vowel says its name?',
      sort: [{ word: 'cake', bin: 'a' }, { word: 'ride', bin: 'i' }, { word: 'home', bin: 'o' }, { word: 'mule', bin: 'u' }, { word: 'gate', bin: 'a' }, { word: 'rope', bin: 'o' }],
      fishLabel: 'have silent e', fishYes: ['cake', 'kite', 'bone', 'cube'], fishNo: ['cap', 'kit', 'cub'],
      sentences: [sent('The cape is red.'), sent('Zip lands on the cake.'), sent('The pup has a bone.'), sent('Frill has a kite.')],
      heart: [{ w: 'said' }],
      newWords: ['glide', 'splat', 'gasps'],
      pics: P,
      practice: [{ id: 'old51', title: 'More silent e games', href: '#/u51' }],
      story: pages('u51', [
        'Zip made a red cape.',
        '"I can glide!" said Zip.',
        'Zip runs up the hill. Zip jumps!',
        'Zip did not glide. Splat! Zip lands on a cake.',
        'Frill made that cake. Frill gasps.',
        'Zip has cake on his nose. Zip has cake on his cape.',
        'Frill smiles. Frill takes a bite. "Yum! This cake is fine," said Frill.',
        'Then Zip naps in his cape. The end.'
      ])
    },
    {
      key: 'u53', n: '5.2', unit: 5, name: 'Tricky e', cardTitle: 'Tricky silent e',
      sentencePics: {"Frill has a glove on.": "img/u53g_p1.webp", "The dove grabs the glove.": "img/u53g_p3.webp", "Zip has a dove.": "img/u53g_p8.webp", "I love this dove!": "img/u53g_p8.webp"},
      storyTitle: 'The Dove and the Glove', blurb: 'UFLI tricky silent e: have, give, come, some, love, done.',
      routine: { songName: 'Sing and hear tricky e', swap: { pics: 'hear' }, names: { hear: 'Hear and tap' } },
      stopNames: { meet: 'Meet tricky e' },
      focus: ['o_e', 'a_e', 'i_e'], focusKind: 'vce', vowels: 'aio', label: 'tricky e', keyword: 'glove',
      focusWords: ['have', 'give', 'come', 'some', 'love', 'done', 'glove', 'dove', 'live', 'none', 'comes', 'gives', 'loves', 'gloves'],
      meet: [
        { who: 'zip', audio: 'u5g_p_u53_m1', word: 'glove', chips: ['have', 'give', 'come', 'love'],
          sayWords: ['have', 'give', 'come', 'love'],
          cap: 'These words end in e, but the vowel does not say its name.',
          text: 'Look at glove. It ends in e, but the o does not say its name. These are tricky e words.' },
        { who: 'frill', audio: 'u5g_p_u53_m2', big: 'o_e', mouth: 'foundation/img/mouths/mouth_u_short.jpg', chips: ['love', 'come', 'some', 'done'],
          sayWords: ['love', 'come', 'some', 'done'],
          cap: 'In these words, the o says /u/, like in up.',
          text: 'In these words, the o says this sound, like in up. Say it with me.',
          sounds: ['audio/phonemes/u.mp3'] },
        { who: 'zip', audio: 'u5g_p_u53_m3', word: 'give', chips: ['have', 'give', 'live'],
          sayWords: ['have', 'give', 'live'],
          cap: 'In have, give, and live, the vowel stays short.',
          text: 'In these words, the e is silent and the vowel stays short. Read them with me.' }
      ],
      pa: [
        { type: 'yesno', title: 'Hear /u/', label: '/u/', pre: 'Do you hear ', post: '?',
          line: 'Do you hear this sound?', clip: 'audio/phonemes/u.mp3',
          items: [{ word: 'glove', answer: 'yes' }, { word: 'cake', answer: 'no' }, { word: 'dove', answer: 'yes' }, { word: 'kite', answer: 'no' }, { word: 'drum', answer: 'yes' }, { word: 'bone', answer: 'no' }] },
        { type: 'pick', title: 'Rhyme time', prompt: 'Tap the picture that rhymes.', line: 'Tap the picture that rhymes.',
          rounds: [
            { answer: 'glove', say: ['love'], choices: ['glove', 'cake', 'kite'] },
            { answer: 'drum', say: ['come'], choices: ['drum', 'bone', 'five'] },
            { answer: 'plum', say: ['some'], choices: ['plum', 'cube', 'snake'] },
            { answer: 'sun', say: ['done'], choices: ['sun', 'hive', 'rope'] }
          ] }
      ],
      hear: [
        { word: 'have', choices: ['have', 'hive', 'hat'] }, { word: 'give', choices: ['give', 'gave', 'gift'] },
        { word: 'come', choices: ['come', 'cone', 'cub'] }, { word: 'love', choices: ['love', 'live', 'lot'] }, { word: 'done', choices: ['done', 'dune', 'dove'] }
      ],
      bellWords: ['have', 'give', 'come', 'some', 'love', 'done', 'glove', 'dove', 'live', 'none'],
      build: [
        { word: 'have', a: 'h', b: 'ave', altA: 'g', altB: 'ive' },
        { word: 'give', a: 'g', b: 'ive', altA: 'l', altB: 'ove' },
        { word: 'come', a: 'c', b: 'ome', altA: 's', altB: 'ave' },
        { word: 'love', a: 'l', b: 'ove', altA: 'd', altB: 'one' },
        { word: 'done', a: 'd', b: 'one', altA: 'n', altB: 'ove' }
      ],
      chains: [['live', 'love', 'dove', 'done', 'none'], ['have', 'hive', 'five']],
      bins: [{ id: 'name', label: 'says its name' }, { id: 'tricky', label: 'tricky e' }],
      sortPrompt: 'Read the word. Does the vowel say its name?',
      sort: [{ word: 'kite', bin: 'name' }, { word: 'love', bin: 'tricky' }, { word: 'bone', bin: 'name' }, { word: 'come', bin: 'tricky' }, { word: 'cake', bin: 'name' }, { word: 'give', bin: 'tricky' }],
      /* Sound buttons for the tricky-e sort. heard is the sound the vowel really makes. */
      soundSort: {
        kite: { vowel: 'i', heard: 'long' },
        love: { vowel: 'o', heard: 'tricky', says: 'u' },
        bone: { vowel: 'o', heard: 'long' },
        come: { vowel: 'o', heard: 'tricky', says: 'u' },
        cake: { vowel: 'a', heard: 'long' },
        give: { vowel: 'i', heard: 'tricky', says: 'i' }
      },
      fishLabel: 'have tricky e', fishYes: ['love', 'come', 'give'], fishNo: ['kite', 'cake', 'bone'],
      sentences: [sent('Frill has a glove on.'), sent('The dove grabs the glove.'), sent('Zip has a dove.'), sent('I love this dove!')],
      heart: [],
      newWords: ['branch', 'peck', 'flap'],
      pics: P,
      practice: [{ id: 'old53', title: 'More tricky e games', href: '#/u53' }],
      story: pages('u53', [
        'Frill has a pink glove.',
        'Flap, flap! A dove lands on the glove.',
        'The dove grabs the glove and zips up to a branch.',
        'The glove is on the dove. It is a hat!',
        '"Come back!" said Frill. "I love that glove!"',
        'Zip has some cake. "Come and have some!" said Zip.',
        'The dove comes. Peck, peck! The cake is done, and the glove drops.',
        'Zip has the glove on. The dove lands on it. "I love this dove!" said Frill.'
      ])
    }
  ];
  const themes = {
    5: {
      unit: 5, name: 'Silent e', sounds: 'a_e \u00b7 i_e \u00b7 o_e \u00b7 u_e \u00b7 e_e',
      bell: '#f2c21b', bellDark: '#8a6a00', bellSoft: '#fdf3cf', bellName: 'yellow', shape: 'bell',
      bellImg: 'img/u5-bell.webp', opening: 'img/u5-cheer.webp',
      openingAlt: 'Zip and Frill cheer in a sunny meadow under yellow bells in a big tree.',
      wide: 'img/u5-trail-wide.webp', phone: 'img/u5-trail-phone.webp', cheer: 'img/u5-cheer.webp', cheerPhone: 'img/u5-cheer-phone.webp',
      path: { edge: '#6b4a1e', fill: '#f7e6b0', dash: '#d9a800' },
      /* Two left-to-right passes over the meadow, ending under the yellow bells. Frill waits on the right with her kite. */
      wideP: [[8, 90], [24, 92], [40, 91], [56, 92], [68, 91], [24, 76], [38, 70], [52, 66], [64, 64], [42, 56]],
      phoneP: [[16, 90], [48, 91], [80, 89], [18, 76], [48, 75], [80, 74], [18, 61], [48, 60], [78, 58], [44, 42]],
      scenery: [],
      frillPhone: [70, 12, 97, 34],
      frillWide: [72, 30, 94, 82],
      stopNames: { meet: 'Meet silent e' },
      intro: 'Unit 5. Silent e. Tap Start.'
    }
  };
  const songs = {
    u51: {
      src: null, cutEnd: null, title: 'Sneaky Silent e',
      cover: { src: 'img/u51-song-cover.jpg', alt: 'Zip stands on a hill in a red cape' },
      letters: ['a_e', 'i_e', 'o_e', 'u_e'],
      pics: { cape: { src: P.cape, alt: 'cape' }, kite: { src: P.kite, alt: 'kite' }, cube: { src: P.cube, alt: 'cube' } },
      lyrics: [
        { text: 'Shh, shh, sneaky e! (Shh, shh!)', at: 0, pics: [] },
        { text: 'Tiptoes to the end, quiet as can be!', at: 3, pics: [] },
        { text: 'It never makes a peep, but the vowel says its name! (/\u0101/! /\u0113/! /\u012b/! /\u014d/! /\u016b/!)', at: 6, pics: [] },
        { text: 'A cap got an e, now it\'s a cape! (/\u0101/!)', at: 10, pics: ['cape'] },
        { text: 'I\'m a superhero, watch me fly away! (Whoosh!)', at: 13, pics: [] },
        { text: 'A kit got an e, and it\'s a kite up high! (/\u012b/!)', at: 16, pics: ['kite'] },
        { text: 'A cub got an e, now it\'s a cube! Oh my! (/\u016b/!)', at: 19, pics: ['cube'] },
        { text: 'Shh, shh, sneaky e! (Shh, shh!)', at: 22, pics: [] },
        { text: 'Tiptoes to the end, quiet as can be!', at: 24, pics: [] },
        { text: 'It never makes a peep, but the vowel says its name! (/\u0101/! /\u0113/! /\u012b/! /\u014d/! /\u016b/!)', at: 26, pics: [] },
        { text: 'Shh, shh! Sneaky e! (Shh!)', at: 29, pics: [] }
      ],
      marks: vceMarks
    },
    u53: {
      src: null, cutEnd: null, title: 'The Dove in the Glove',
      cover: { src: 'img/u53-song-cover.jpg', alt: 'A dove wears a pink glove on its head like a hat' },
      letters: ['o_e'],
      pics: { glove: { src: P.glove, alt: 'glove' }, dove: { src: P.dove, alt: 'dove' } },
      lyrics: [
        { text: 'Have, give, come, some, love! (Love!)', at: 0, pics: [] },
        { text: 'The e is at the end, but the vowel won\'t budge! (Nope!)', at: 3, pics: [] },
        { text: 'I have a glove and I give it to a dove, (Coo!)', at: 7, pics: ['glove', 'dove'] },
        { text: 'The dove says, "Come here! Some love from above!" (Coo, coo!)', at: 11, pics: [] },
        { text: 'It put the glove on its head like a hat, (Ha!)', at: 15, pics: [] },
        { text: 'Now the job is done, and that is that! (Done!)', at: 18, pics: [] },
        { text: 'Have, give, come, some, love! (Love!)', at: 22, pics: [] },
        { text: 'The e is at the end, but the vowel won\'t budge! (Nope!)', at: 25, pics: [] },
        { text: 'Rule breakers! Have, give, come! (Coo!)', at: 28, pics: [] }
      ],
      marks: trickyMarks
    }
  };
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
    units: { 5: { name: 'Silent e', sounds: 'a_e \u00b7 i_e \u00b7 o_e \u00b7 u_e \u00b7 e_e' } },
    lessons: lessons, themes: themes, songs: songs,
    kind: { u51: 'silent e', u53: 'tricky e' },
    ask: {
      u51: [
        { q: 'What did Zip make?', line: 'Zip made a red cape.', choices: ['cape', 'kite', 'cake'], answer: 'cape' },
        { q: 'What did Zip land on?', line: 'Zip did not glide. Splat! Zip lands on a cake.', choices: ['cake', 'bone', 'cube'], answer: 'cake' }
      ],
      u53: [
        { q: 'What did the dove grab?', line: 'The dove grabs the glove and zips up to a branch.', choices: ['glove', 'cake', 'dove'], answer: 'glove' },
        { q: 'What did Zip have?', line: 'Zip has some cake.', choices: ['cake', 'glove', 'kite'], answer: 'cake' }
      ]
    },
    review: '#/u5/review'
  });
})();
