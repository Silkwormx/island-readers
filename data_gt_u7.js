/* Unit 7 Syllables (7.1 compound words, 7.2 two closed syllables, 7.3 open and closed) on the Unit 1 gem trail (IR-30, Dec 2026).
   Loaded before js/gemtrail.js. Stories and their pictures are the existing Unit 7 stories (audio/u7N_s_*.mp3).
   The older Unit 7 games (#/u7/u71 ...) stay as extra practice. */
(function () {
  const OLD = window.IR_DATA_U789 || { syl: {}, lessons: [] };
  const SYL = OLD.syl || {};
  const I = (w) => 'img/u7pics/' + w + '.webp';
  const P = {};
  ['sunset', 'bathtub', 'hotdog', 'sandbox', 'backpack', 'laptop', 'cobweb', 'catfish', 'eggshell', 'napkin', 'rabbit', 'kitten', 'muffin', 'magnet', 'basket', 'helmet', 'picnic', 'cactus', 'robot', 'pilot', 'tulip', 'bacon', 'zero', 'hotel', 'menu', 'raven', 'lemon'].forEach((w) => { P[w] = I(w); });
  function sent(t) { return { text: t, words: t.split(' ') }; }
  function pickPics(keys) { const o = {}; keys.forEach((k) => { o[k] = P[k]; }); return o; }
  function story(key, list) {
    return list.map((t, i) => ({ text: t, words: t.split(' '), img: 'img/' + key + '_p' + String(i + 1).padStart(2, '0') + '.webp', audio: 'audio/' + key + '_s_' + (i + 1) + '.mp3' }));
  }
  const CHIN = 'img/u7-mouth-chin.webp';
  const lessons = [
    {
      key: 'u71', n: '7.1', unit: 7, name: 'Compound words', cardTitle: 'Compound words',
      sentencePics: {"The catfish is in the pond.": "img/sentpics/u71_catfish.webp", "I got one hotdog.": "img/sentpics/u71_hotdog.webp", "Zip runs uphill to the hilltop.": "img/u71_p05.webp", "Frill has a red backpack.": "img/u71_p06.webp"},
      storyTitle: 'The Sunset Sandbox', blurb: 'UFLI compound words: two small words make one big word.',
      routine: { songName: 'Sing and hear the parts', swap: { chain: 'yesno' }, names: { yesno: 'Two words or one?' } },
      stopNames: { meet: 'Meet compound words' },
      focus: [], focusKind: 'syllable', syl: SYL, vowels: 'aeiou', label: 'two small words', keyword: 'sunset',
      meet: [
        { who: 'zip', audio: 'u7g_p_u71_m1', word: 'sunset', chips: ['sun', 'set', 'sunset'],
          sayWords: ['sun', 'set', 'sunset'],
          cap: 'sun + set = sunset',
          text: 'I put the two small words together. Two small words make one big word.' },
        { who: 'frill', audio: 'u7g_p_u71_m2', big: 'bath+tub', mouth: CHIN, chips: ['bathtub', 'hotdog', 'laptop', 'catfish'],
          sayWords: ['bathtub', 'hotdog', 'laptop', 'catfish'],
          cap: 'Hand under your chin. It drops once for each part.',
          text: 'Put your hand under your chin. Say bathtub. Your chin drops two times, once for each part. Say the words with me.' },
        { who: 'zip', audio: 'u7g_p_u71_m3', word: 'backpack', chips: ['sandbox', 'eggshell', 'backpack'],
          sayWords: ['sandbox', 'eggshell', 'backpack'],
          cap: 'Read each part, then say it fast.',
          text: 'Read the first part, read the second part, then say it fast.' }
      ],
      pa: [
        { type: 'beats', title: 'Count the parts', prompt: 'How many parts?', line: 'How many parts do you hear?', counts: [1, 2],
          pics: pickPics(['sunset', 'hotdog', 'sandbox', 'catfish']),
          items: [{ word: 'sun', n: 1 }, { word: 'sunset', n: 2 }, { word: 'hotdog', n: 2 }, { word: 'cat', n: 1 }, { word: 'sandbox', n: 2 }, { word: 'tub', n: 1 }] },
        { type: 'pick', title: 'Put the words together', prompt: 'Tap the big word.', line: 'Hear the two small words. Tap the big word.', gap: 520,
          pics: pickPics(['sunset', 'bathtub', 'laptop', 'hotdog', 'sandbox', 'catfish', 'backpack']),
          rounds: [
            { answer: 'sunset', say: ['sun', 'set'], choices: ['sunset', 'bathtub', 'laptop'] },
            { answer: 'hotdog', say: ['hot', 'dog'], choices: ['hotdog', 'sandbox', 'sunset'] },
            { answer: 'sandbox', say: ['sand', 'box'], choices: ['sandbox', 'catfish', 'hotdog'] },
            { answer: 'catfish', say: ['cat', 'fish'], choices: ['catfish', 'backpack', 'bathtub'] },
            { answer: 'backpack', say: ['back', 'pack'], choices: ['backpack', 'laptop', 'sandbox'] }
          ] }
      ],
      hear: [
        { word: 'sunset', choices: ['sunset', 'sunfish', 'upset'] }, { word: 'bathtub', choices: ['bathtub', 'bathmat', 'bedbug'] },
        { word: 'hotdog', choices: ['hotdog', 'bulldog', 'hilltop'] }, { word: 'sandbox', choices: ['sandbox', 'sandbag', 'jukebox'] }, { word: 'laptop', choices: ['laptop', 'desktop', 'lapdog'] }
      ],
      bellWords: ['sunset', 'bathtub', 'hotdog', 'sandbox', 'backpack', 'laptop', 'cobweb', 'catfish', 'eggshell', 'uphill', 'hilltop', 'desktop'],
      build: [
        { word: 'sunset', a: 'sun', b: 'set', altA: 'hot', altB: 'tub' },
        { word: 'bathtub', a: 'bath', b: 'tub', altA: 'cob', altB: 'box' },
        { word: 'hotdog', a: 'hot', b: 'dog', altA: 'lap', altB: 'web' },
        { word: 'sandbox', a: 'sand', b: 'box', altA: 'pig', altB: 'top' },
        { word: 'laptop', a: 'lap', b: 'top', altA: 'cat', altB: 'set' }
      ],
      chains: [],
      bins: [{ id: '1', label: '1 part' }, { id: '2', label: '2 parts' }],
      sortPrompt: 'Read the word. How many parts?',
      sort: [{ word: 'sunset', bin: '2' }, { word: 'sun', bin: '1' }, { word: 'bathtub', bin: '2' }, { word: 'tub', bin: '1' }, { word: 'hotdog', bin: '2' }, { word: 'dog', bin: '1' }, { word: 'laptop', bin: '2' }, { word: 'top', bin: '1' }],
      fishLabel: 'is two small words', fishYes: ['sunset', 'bathtub', 'hotdog', 'sandbox', 'laptop', 'cobweb'], fishNo: ['sun', 'bath', 'dog', 'box', 'top', 'web'],
      sentences: [sent('The catfish is in the pond.'), sent('I got one hotdog.'), sent('Zip runs uphill to the hilltop.'), sent('Frill has a red backpack.')],
      heart: [{ w: 'one' }, { w: 'two' }],
      newWords: ['sandcrab', 'sandcrabs', 'eggshells'],
      pics: pickPics(['sunset', 'bathtub', 'hotdog', 'sandbox', 'backpack', 'laptop', 'cobweb', 'catfish', 'eggshell']),
      practice: [{ id: 'games', title: 'Lesson games', href: '#/u7/u71' }],
      story: story('u71', [
        'Zip and Frill dig in the sandbox at sunset.', 'Zip digs up one big egg. Frill digs up two!', 'Crack! The eggshells split. Up pop the sandcrabs.',
        'The sandcrabs run uphill to the hilltop.', 'Zip and Frill run uphill, but the sandcrabs are fast.', 'At the hilltop, the sandcrabs hop into a backpack. It is Zip\u2019s backpack!'
      ])
    },
    {
      key: 'u72', n: '7.2', unit: 7, name: 'Two closed syllables', cardTitle: 'Two closed syllables',
      sentencePics: {"Frill sets a picnic basket on a rug.": "img/u72_p01.webp", "A rabbit in a mask hides by a cactus.": "img/u72_p02.webp", "The muffin drips jam on the sand.": "img/u72_p05.webp", "At the cactus, the rabbit has jam on its chin.": "img/u72_p06.webp"},
      storyTitle: 'The Muffin Job', blurb: 'UFLI closed syllables: chop the word in the middle.',
      routine: { songName: 'Sing and hear the parts', swap: { chain: 'yesno' }, names: { yesno: 'Two parts or one?' } },
      stopNames: { meet: 'Meet closed syllables' },
      focus: [], focusKind: 'syllable', syl: SYL, vowels: 'aeiou', label: 'two closed parts', keyword: 'rabbit',
      meet: [
        { who: 'zip', audio: 'u7g_p_u72_m1', word: 'napkin', chips: ['nap', 'kin', 'napkin'],
          sayWords: ['nap', 'kin', 'napkin'],
          cap: 'nap + kin. Each part is closed.',
          text: 'Napkin has two parts. Each part has a short vowel and ends with a consonant, so each part is closed.' },
        { who: 'frill', audio: 'u7g_p_u72_m2', big: 'rab|bit', mouth: CHIN, chips: ['rabbit', 'kitten', 'muffin', 'picnic'],
          sayWords: ['rabbit', 'kitten', 'muffin', 'picnic'],
          cap: 'Chop between the two middle letters.',
          text: 'Hand under your chin. Say rabbit. Your chin drops two times. Chop it in the middle, between the two middle letters. Say the words with me.' },
        { who: 'zip', audio: 'u7g_p_u72_m3', word: 'basket', chips: ['basket', 'helmet', 'magnet', 'cactus'],
          sayWords: ['basket', 'helmet', 'magnet', 'cactus'],
          cap: 'Read part 1, read part 2, say it fast.',
          text: 'Read the first part, read the second part, then say it fast.' }
      ],
      pa: [
        { type: 'beats', title: 'Count the parts', prompt: 'How many parts?', line: 'How many parts do you hear?', counts: [1, 2],
          pics: pickPics(['rabbit', 'muffin', 'cactus', 'picnic', 'kitten']),
          items: [{ word: 'rabbit', n: 2 }, { word: 'nap', n: 1 }, { word: 'muffin', n: 2 }, { word: 'pen', n: 1 }, { word: 'cactus', n: 2 }, { word: 'picnic', n: 2 }] },
        /* IR-30: the parts are heard as two separate syllable clips (audio/snd/syl_*.mp3), then the child blends them. */
        { type: 'pick', title: 'Put the parts together', prompt: 'Blend the two parts. Tap the picture.', line: 'Hear the two parts. Tap the word they make.', gap: 520,
          pics: pickPics(['rabbit', 'kitten', 'muffin', 'napkin', 'picnic', 'basket', 'helmet', 'magnet', 'cactus']),
          rounds: [
            { answer: 'rabbit', say: ['audio/snd/syl_rab.mp3', 'audio/snd/syl_bit.mp3'], choices: ['rabbit', 'kitten', 'muffin'] },
            { answer: 'napkin', say: ['audio/snd/syl_nap.mp3', 'audio/snd/syl_kin.mp3'], choices: ['napkin', 'basket', 'helmet'] },
            { answer: 'kitten', say: ['audio/snd/syl_kit.mp3', 'audio/snd/syl_ten.mp3'], choices: ['kitten', 'cactus', 'rabbit'] },
            { answer: 'picnic', say: ['audio/snd/syl_pic.mp3', 'audio/snd/syl_nic.mp3'], choices: ['picnic', 'napkin', 'magnet'] },
            { answer: 'muffin', say: ['audio/snd/syl_muf.mp3', 'audio/snd/syl_fin.mp3'], choices: ['muffin', 'helmet', 'picnic'] }
          ] }
      ],
      hear: [
        { word: 'napkin', choices: ['napkin', 'nutmeg', 'kidnap'] }, { word: 'rabbit', choices: ['rabbit', 'ribbit', 'habit'] },
        { word: 'kitten', choices: ['kitten', 'mitten', 'button'] }, { word: 'muffin', choices: ['muffin', 'puffin', 'magnet'] }, { word: 'basket', choices: ['basket', 'helmet', 'picnic'] }
      ],
      bellWords: ['napkin', 'rabbit', 'kitten', 'muffin', 'magnet', 'basket', 'helmet', 'picnic', 'cactus', 'tennis', 'puppet', 'dentist'],
      build: [
        { word: 'napkin', a: 'nap', b: 'kin', altA: 'rab', altB: 'bit' },
        { word: 'rabbit', a: 'rab', b: 'bit', altA: 'nap', altB: 'kin' },
        { word: 'kitten', a: 'kit', b: 'ten', altA: 'muf', altB: 'fin' },
        { word: 'muffin', a: 'muf', b: 'fin', altA: 'kit', altB: 'ten' },
        { word: 'basket', a: 'bas', b: 'ket', altA: 'hel', altB: 'met' }
      ],
      chains: [],
      bins: [{ id: 'same', label: 'Same' }, { id: 'diff', label: 'Different' }],
      sortPrompt: 'Read the word. Are the two middle letters the same?',
      sort: [{ word: 'rabbit', bin: 'same' }, { word: 'napkin', bin: 'diff' }, { word: 'kitten', bin: 'same' }, { word: 'basket', bin: 'diff' }, { word: 'muffin', bin: 'same' }, { word: 'helmet', bin: 'diff' }, { word: 'tennis', bin: 'same' }, { word: 'cactus', bin: 'diff' }],
      fishLabel: 'has two parts', fishYes: ['napkin', 'rabbit', 'kitten', 'muffin', 'basket', 'picnic'], fishNo: ['nap', 'bit', 'ten', 'fin', 'bat', 'pic'],
      sentences: [sent('Frill sets a picnic basket on a rug.'), sent('A rabbit in a mask hides by a cactus.'), sent('The muffin drips jam on the sand.'), sent('At the cactus, the rabbit has jam on its chin.')],
      heart: [{ w: 'come' }, { w: 'some' }],
      newWords: [],
      pics: pickPics(['napkin', 'rabbit', 'kitten', 'muffin', 'magnet', 'basket', 'helmet', 'picnic', 'cactus']),
      practice: [{ id: 'games', title: 'Lesson games', href: '#/u7/u72' }],
      story: story('u72', [
        'Frill sets a picnic basket on a rug. In it is a big muffin.', 'A rabbit in a black mask hides by a cactus. It has a plan.', 'The rabbit tosses a nut at a log. Thunk! Frill spins to the log.',
        'In a flash, the rabbit grabs the muffin and dashes to the cactus.', 'But the muffin drips jam on the sand. Frill can track the drips.', 'At the cactus, the rabbit has jam on its chin. \u201cCome and get some,\u201d it grins, and it hands Frill a big bit.'
      ])
    },
    {
      key: 'u73', n: '7.3', unit: 7, name: 'Open and closed', cardTitle: 'Open and closed',
      sentencePics: {"Zip made a robot.": "img/u73_p01.webp", "The robot is a pilot.": "img/u73_p02.webp", "We had bacon at the hotel.": "img/sentpics/u73_bacon.webp"},
      storyTitle: 'Bo the Robot', blurb: 'UFLI open syllables: the vowel says its name.',
      routine: { songName: 'Sing and hear open and closed', swap: { chain: 'picmatch' }, names: { picmatch: 'Pick the picture' } },
      stopNames: { meet: 'Meet open syllables' },
      focus: [], focusKind: 'syllable', syl: SYL, vowels: 'aeiou', label: 'open', keyword: 'robot',
      meet: [
        { who: 'zip', audio: 'u7g_p_u73_m1', word: 'go', chips: ['go', 'got'],
          sayWords: ['go', 'got'],
          pic: 'img/u7pics/robot.webp', picAlt: 'robot',
          cap: 'Open: the vowel says its name.',
          text: 'Go ends with a vowel, so the door is open. The o says its name. Got ends with a t, so the door is shut and the o is short.',
          try: { prompt: 'Tap the word that is closed, like got.', answer: 'got', choices: ['go', 'got'] } },
        { who: 'frill', audio: 'u7g_p_u73_m2', big: 'ro|bot', mouth: CHIN, chips: ['robot', 'pilot', 'tulip', 'bacon'],
          sayWords: ['robot', 'pilot', 'tulip', 'bacon'],
          cap: 'ro + bot. Open, then closed.',
          text: 'Hand under your chin. Say robot. The first part is open, so the o says its name. The second part is closed. Say the words with me.',
          try: { prompt: 'Tap the word that starts like go.', answer: 'robot', choices: ['robot', 'tulip', 'bacon'] } },
        { who: 'zip', audio: 'u7g_p_u73_m3', word: 'me', chips: ['me', 'he', 'we', 'she'],
          sayWords: ['me', 'he', 'we', 'she'],
          cap: 'An e at the end says its name too.',
          text: 'Each word is open, so the e says its name. Read them with me.',
          try: { prompt: 'Tap the word that is open, like me.', answer: 'me', choices: ['me', 'met'] } }
      ],
      pa: [
        { type: 'beats', title: 'One part or two parts', prompt: 'One part or two parts?', line: 'Hear the word. Tap 1 part or 2 parts.', noun: 'part', keepOrder: true, counts: [1, 2],
          items: [{ word: 'go', n: 1 }, { word: 'me', n: 1 }, { word: 'robot', n: 2 }, { word: 'no', n: 1 }, { word: 'tulip', n: 2 }, { word: 'hotel', n: 2 }] },
        { type: 'yesno', title: 'Long o or short o', label: '/\u014d/', lengthVowel: 'o', keepOrder: true,
          line: 'Hear the word. Tap long o or short o.',
          items: [{ word: 'go', answer: 'yes' }, { word: 'pot', answer: 'no' }, { word: 'no', answer: 'yes' }, { word: 'hot', answer: 'no' }, { word: 'so', answer: 'yes' }, { word: 'got', answer: 'no' }] }
      ],
      hear: [
        { word: 'go', choices: ['go', 'got', 'gap'] }, { word: 'me', choices: ['me', 'met', 'men'] },
        { word: 'robot', choices: ['robot', 'rocket', 'robin'] }, { word: 'pilot', choices: ['pilot', 'picnic', 'pellet'] }, { word: 'tulip', choices: ['tulip', 'tunnel', 'tablet'] }
      ],
      bellWords: ['robot', 'pilot', 'tulip', 'bacon', 'open', 'hotel', 'zero', 'menu', 'unit', 'student', 'silent', 'frozen', 'lemon', 'cabin'],
      build: [
        { word: 'robot', a: 'ro', b: 'bot', altA: 'pi', altB: 'lot' },
        { word: 'pilot', a: 'pi', b: 'lot', altA: 'tu', altB: 'bot' },
        { word: 'tulip', a: 'tu', b: 'lip', altA: 'ro', altB: 'lot' },
        { word: 'bacon', a: 'ba', b: 'con', altA: 'ho', altB: 'tel' },
        { word: 'hotel', a: 'ho', b: 'tel', altA: 'ba', altB: 'con' }
      ],
      chains: [],
      bins: [{ id: 'open', label: 'Open', cue: 'like go' }, { id: 'closed', label: 'Closed', cue: 'like got' }],
      sortPrompt: 'Read the word. Is the first part open or closed?',
      sortKeep: true,
      sort: [{ word: 'go', bin: 'open' }, { word: 'got', bin: 'closed' }, { word: 'me', bin: 'open' }, { word: 'met', bin: 'closed' }, { word: 'robot', bin: 'open' }, { word: 'rocket', bin: 'closed' }, { word: 'tulip', bin: 'open' }, { word: 'tablet', bin: 'closed' }],
      choiceWords: ['robot', 'pilot', 'tulip', 'bacon', 'hotel', 'lemon', 'menu', 'zero'],
      picsList: ['robot', 'tulip', 'bacon', 'lemon', 'hotel', 'pilot'],
      picmatch: [
        { answer: 'robot', choices: ['robot', 'tulip', 'lemon'] },
        { answer: 'tulip', choices: ['tulip', 'bacon', 'hotel'] },
        { answer: 'bacon', choices: ['bacon', 'lemon', 'robot'] },
        { answer: 'lemon', choices: ['lemon', 'hotel', 'pilot'] },
        { answer: 'hotel', choices: ['hotel', 'robot', 'tulip'] }
      ],
      fishLabel: 'is open', fishYes: ['go', 'no', 'so', 'me', 'he', 'we'], fishNo: ['got', 'not', 'hot', 'met', 'men', 'wet'],
      sentences: [sent('Zip made a robot.'), sent('The robot is a pilot.'), sent('We had bacon at the hotel.'), sent('He has many tulips.')],
      heart: [{ w: 'many' }, { w: 'any' }],
      newWords: ['Bo'],
      pics: pickPics(['robot', 'pilot', 'tulip', 'bacon', 'zero', 'hotel', 'menu', 'raven', 'lemon']),
      practice: [{ id: 'games', title: 'Lesson games', href: '#/u7/u73' }],
      story: story('u73', [
        'Zip made a robot. Its name is Bo.', 'Bo is a pilot. Bo has a big tin jet.', 'Zip and Frill hop in. Go, Bo, go!', 'The jet zips up and up. It is so fun!',
        'Then the jet tips. No! The jet lands in a tulip bed.', 'Zip and Frill are fine. Bo hands them many tulips. What a hero!'
      ])
    }
  ];
  lessons.forEach((L) => { const o = {}; Object.keys(SYL).forEach((k) => { o[k] = SYL[k]; }); L.syl = o; });
  /* Songs: the first part of a two-part word is colored (cat in catfish, rab in rabbit), like the word cards. */
  function firstPart(tok) {
    const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
    const parts = SYL[bare];
    if (!parts) return null;
    const o = {}; for (let i = 0; i < parts[0].length; i++) o[i] = 1;
    return o;
  }
  const themes = {
    7: {
      unit: 7, name: 'Syllables', sounds: 'compound \u00b7 closed \u00b7 open',
      bell: '#5fb4ec', bellDark: '#2a6f9e', bellSoft: '#e1f1fb', bellName: 'blue', shape: 'bell',
      bellImg: 'img/u7-bell.webp', opening: 'img/u7-cheer.webp',
      openingAlt: 'Zip and Frill cheer in a tulip garden under blue bells in a big tree.',
      wide: 'img/u7-trail-wide.webp', phone: 'img/u7-trail-phone.webp', cheer: 'img/u7-cheer.webp', cheerPhone: 'img/u7-cheer-phone.webp',
      path: { edge: '#6b4a1e', fill: '#f4e4b4', dash: '#3b92d0' },
      /* Two left-to-right passes through the tulip garden, ending under the blue bells. Frill waits on the right. */
      wideP: [[8, 90], [24, 92], [40, 91], [56, 92], [68, 91], [24, 76], [38, 70], [52, 66], [64, 64], [44, 54]],
      phoneP: [[16, 90], [48, 91], [80, 89], [18, 76], [48, 75], [80, 74], [18, 61], [48, 60], [78, 58], [44, 44]],
      scenery: [],
      frillPhone: [70, 8, 98, 32],
      frillWide: [72, 34, 99, 84],
      stopNames: { meet: 'Meet the syllables' },
      intro: 'Unit 7. Syllables. Tap Start.'
    }
  };
  const C = (key, title, alt, pics, lyrics) => ({ src: null, cutEnd: null, title: title, cover: { src: 'img/' + key + '-song-cover.jpg', alt: alt }, letters: [], pics: pics, lyrics: lyrics, marks: firstPart });
  const sp = (k) => ({ src: P[k], alt: k });
  const songs = {
    u71: C('u71', 'Catfish Says Meow?', 'Sandcrabs hatch from eggshells on the beach', { catfish: sp('catfish'), hotdog: sp('hotdog'), sandbox: sp('sandbox'), backpack: sp('backpack') }, [
      { text: 'One word, plus one word, makes a big new word! (Big new word!)', at: 0, pics: [] },
      { text: 'Smoosh them together, it\'s the best you ever heard! (Smoosh!)', at: 4, pics: [] },
      { text: 'Cat plus fish is catfish, does it meow in the sea? (Meow!)', at: 8, pics: ['catfish'] },
      { text: 'Hot plus dog is hotdog, but it does not bark at me! (Woof!)', at: 12, pics: ['hotdog'] },
      { text: 'Sand plus box is sandbox, egg plus shell is eggshell, (Crack!)', at: 16, pics: ['sandbox'] },
      { text: 'Back plus pack is backpack, now go ring the bell! (Ding!)', at: 20, pics: ['backpack'] },
      { text: 'One word, plus one word, makes a big new word! (Big new word!)', at: 24, pics: [] },
      { text: 'Sun plus set! Sunset! Good night! (Good night!)', at: 28, pics: [] }
    ]),
    u72: C('u72', 'Rabbit on a Cactus', 'A rabbit runs to a cactus with a muffin', { rabbit: sp('rabbit'), muffin: sp('muffin'), napkin: sp('napkin'), cactus: sp('cactus') }, [
      { text: 'Chop it in the middle, two parts, clap, clap! (Clap, clap!)', at: 0, pics: [] },
      { text: 'rab-bit! muf-fin! nap-kin! Snap, snap! (Snap, snap!)', at: 4, pics: ['rabbit', 'muffin', 'napkin'] },
      { text: 'A rabbit in a basket had a muffin for a snack, (rab-bit!)', at: 8, pics: [] },
      { text: 'He wiped it with a napkin, then he sat down on a cactus... OUCH! (cac-tus!)', at: 12, pics: ['cactus'] },
      { text: 'Each part has a short vowel, a consonant shuts the door, (Shut!)', at: 17, pics: [] },
      { text: 'Chop it, read it, push it back, and read it all once more! (Once more!)', at: 21, pics: [] },
      { text: 'Chop it in the middle, two parts, clap, clap! (Clap, clap!)', at: 25, pics: [] },
      { text: 'Poor little rabbit! cac-tus! Ouch! (Ouch!)', at: 28, pics: [] }
    ]),
    u73: C('u73', 'Robot Bo', 'Bo the robot flies a little jet', { robot: sp('robot'), pilot: sp('pilot'), tulip: sp('tulip') }, [
      { text: 'Open the door, the vowel says its name! (/\u014d/!)', at: 0, pics: [] },
      { text: 'Shut the door, it\'s short, it\'s a different game! (/o/!)', at: 4, pics: [] },
      { text: 'Go, no, so, the door is open wide, (/\u014d/!)', at: 8, pics: [] },
      { text: 'Hot, not, got, the door is shut inside! (/o/!)', at: 12, pics: [] },
      { text: 'My robot Bo is a pilot in the sky, (ro-bot!)', at: 16, pics: ['robot', 'pilot'] },
      { text: 'He landed in the tulips and he waved and said, "Hi!" (Hi!)', at: 20, pics: ['tulip'] },
      { text: 'Open the door, the vowel says its name! (/\u014d/!)', at: 24, pics: [] },
      { text: 'Beep, boop! Go, Bo, go! (Go, Bo!)', at: 28, pics: [] }
    ])
  };
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
    units: { 7: { name: 'Syllables', sounds: 'compound \u00b7 closed \u00b7 open' } },
    lessons: lessons, themes: themes, songs: songs,
    kind: { u71: 'compound', u72: 'two-part', u73: 'two-part' },
    ask: {
      u71: [
        { q: 'What did Zip and Frill dig in?', line: 'Zip and Frill dig in the sandbox at sunset.', choices: ['sandbox', 'bathtub', 'backpack'], answer: 'sandbox' },
        { q: 'What did the sandcrabs hop into?', line: 'At the hilltop, the sandcrabs hop into a backpack.', choices: ['backpack', 'laptop', 'bathtub'], answer: 'backpack' }
      ],
      u72: [
        { q: 'What did the rabbit grab?', line: 'In a flash, the rabbit grabs the muffin and dashes to the cactus.', choices: ['muffin', 'napkin', 'basket'], answer: 'muffin' },
        { q: 'Where did the rabbit dash with the muffin?', line: 'In a flash, the rabbit grabs the muffin and dashes to the cactus.', choices: ['cactus', 'basket', 'napkin'], answer: 'cactus' }
      ],
      u73: [
        { q: 'What is Bo?', line: 'Bo is a pilot. Bo has a big tin jet.', choices: ['pilot', 'hotel', 'bacon'], answer: 'pilot' },
        { q: 'What did Bo hand to Zip and Frill?', line: 'Bo hands them many tulips.', choices: ['tulip', 'lemon', 'bacon'], answer: 'tulip' }
      ]
    },
    review: '#/u7/review'
  });
})();
