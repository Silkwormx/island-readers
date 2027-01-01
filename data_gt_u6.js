/* Unit 6 Endings (6.1 -s/-es, 6.2 -ed, 6.3 -ing) on the Unit 1 gem trail (IR-30, Dec 2026).
   Loaded before js/gemtrail.js. Stories and their pictures are the existing Unit 6 stories (audio/u6N_s_*.mp3).
   The older Unit 6 games (#/u61, #/u62, #/u63, #/u6/review) stay as extra practice. */
(function () {
  const SND = (k) => 'audio/u6_snd_' + k + '.mp3';
  const M = (c) => 'foundation/img/mouths/mouth_' + c + '.jpg';
  const FS = 'foundation/img/story/';
  const P = {
    hat: FS + 'single-hat.jpg', hats: FS + 'three-hat.jpg', cup: FS + 'single-cup.jpg', cups: FS + 'three-cup.jpg',
    pan: FS + 'single-pan.jpg', pans: FS + 'three-pan.jpg', bag: FS + 'single-bag.jpg', bags: FS + 'three-bag.jpg',
    pup: FS + 'single-pup.jpg', pups: FS + 'three-pup.jpg', pen: FS + 'single-pen.jpg', pens: FS + 'three-pen.jpg',
    log: FS + 'single-log.jpg', boxes: 'img/u6pics/boxes.webp', rocks: 'img/u6pics/rocks.webp', shells: 'img/u6pics/shells.webp',
    crab: 'img/u6pics/crab.webp', sand: 'img/u6pics/sand.webp', snacks: 'img/u6pics/snacks.webp', kite: 'img/u5_c_kite.webp',
    dishes: 'img/sentpics/u61_dishes.webp', dish: 'img/u3pics/dish.webp',
    stick: 'img/u6pics/stick.webp', branch: 'img/u6pics/branch.webp', rope: 'img/u6pics/rope.webp', bell: 'img/u6pics/bell.webp',
    path: 'img/u6pics/path.webp', hill: 'img/u6pics/hill.webp',
    jump: 'img/u6pics/jumped.webp', jumped: 'img/u6pics/jumped.webp', filled: 'img/u6pics/filled.webp'
  };
  function sent(t) { return { text: t, words: t.split(' ') }; }
  function pickPics(keys) { const o = {}; keys.forEach((k) => { o[k] = P[k]; }); return o; }
  function story(key, list, stem) {
    stem = stem || key;
    return list.map((t, i) => ({ text: t, words: t.split(' '), img: 'img/' + stem + '_p' + String(i + 1).padStart(2, '0') + '.webp', audio: 'audio/' + stem + '_s_' + (i + 1) + '.mp3' }));
  }
  /* Words with the ending, collected from the lesson's own lists so only real endings light up. */
  function derive(L, test, not) {
    const set = {};
    const add = (w) => String(w || '').split(/\s+/).forEach((x) => { x = x.toLowerCase().replace(/[^a-z]/g, ''); if (x && test(x) && not.indexOf(x) < 0) set[x] = 1; });
    (L.hear || []).forEach((x) => { add(x.word); x.choices.forEach(add); });
    (L.bellWords || []).forEach(add);
    (L.build || []).forEach((b) => add(b.word));
    (L.chains || []).forEach((c) => c.forEach(add));
    (L.sort || []).forEach((s) => add(s.word));
    (L.pa || []).forEach((g) => { (g.items || []).forEach((x) => add(x.word)); (g.rounds || []).forEach((r) => { add(r.answer); r.choices.forEach(add); r.say.forEach(add); }); });
    (L.meet || []).forEach((m) => (m.chips || []).concat(m.word || []).forEach(add));
    (L.sentences || []).forEach((s) => add(s.text));
    (L.story || []).forEach((p) => add(p.text));
    (L.fishYes || []).forEach(add);
    Object.keys(L.pics || {}).forEach(add);
    return Object.keys(set);
  }
  const NOT_S = ['is', 'has', 'his', 'this', 'was', 'yes', 'us', 'bus', 'as', 'says', 'does', 'goes', 'gas', 'less', 'miss', 'kiss', 'pass', 'grass', 'glass', 'dress', 'press', 'class', 'cross', 'moss'];
  const NOT_ED = ['red', 'bed', 'sled', 'need', 'shed', 'fed', 'wed', 'speed', 'seed', 'feed', 'weed', 'deed', 'reed'];
  const NOT_ING = ['ring', 'sing', 'king', 'wing', 'thing', 'bring', 'string', 'swing', 'sting', 'spring', 'fling', 'cling', 'sling'];
  const lessons = [
    {
      key: 'u61', n: '6.1', unit: 6, name: '-s and -es', cardTitle: '-s and -es',
      sentencePics: {"Zip packs the cups.": "img/u61_p01.webp", "The bugs hop in the boxes.": "img/sentpics/u61_bugs.webp", "Frill shifts the dishes.": "img/sentpics/u61_dishes.webp", "Six crabs pop up!": "img/u61_p03.webp"},
      storyTitle: 'The Lunch Crabs', blurb: 'UFLI endings -s and -es: more than one.',
      routine: { songName: 'Sing and hear endings' },
      stopNames: { meet: 'Meet the endings' },
      focus: ['es', 's'], focusKind: 'suffix', vowels: 'aiou', label: '-s', keyword: 'cats',
      meet: [
        { who: 'zip', audio: 'u6g_p_u61_m1', word: 'cats', chips: ['cat', 'cats'],
          cap: 'Add s to cat. More than one: cats.',
          text: 'Here is cat. I add s at the end. Now it means more than one. The s says this sound.',
          sayWords: ['cat', 'cats'], sounds: [SND('s')] },
        { who: 'frill', audio: 'u6g_p_u61_m2', big: 's', mouth: M('s'), chips: ['hats', 'cups', 'maps', 'packs'],
          cap: 'Teeth together, let the air hiss.',
          text: 'Put your teeth together and let the air hiss. Say it with me.',
          sayWords: ['hats', 'cups', 'maps', 'packs'], sounds: [SND('s')] },
        { who: 'zip', audio: 'u6g_p_u61_m3', big: 's', mouth: M('z'), chips: ['bugs', 'dogs', 'hugs', 'pigs'],
          cap: 'Sometimes the s buzzes. Say it with me.',
          text: 'Sometimes the s buzzes, like a bee. Say it with me.',
          sayWords: ['bugs', 'dogs', 'hugs', 'pigs'], sounds: [SND('z')] },
        { who: 'frill', audio: 'u6g_p_u61_m4', word: 'boxes', chips: ['box', 'boxes', 'dish', 'dishes'],
          cap: 'Box and dish already hiss, so add es.',
          text: 'Box already ends with a hiss, so I add e s. Hear the extra beat.',
          sayWords: ['box', 'boxes', 'dish', 'dishes'], sounds: [SND('iz')] }
      ],
      pa: [
        { type: 'pick', title: 'One or more?', prompt: 'Tap the picture you hear.', line: 'Tap the picture you hear.',
          pics: pickPics(['hat', 'hats', 'cup', 'cups', 'pan', 'pans', 'bag', 'bags', 'pup', 'pups', 'pen']),
          rounds: [
            { answer: 'hats', say: ['hats'], choices: ['hats', 'hat', 'cup'] },
            { answer: 'cup', say: ['cup'], choices: ['cup', 'cups', 'pan'] },
            { answer: 'pans', say: ['pans'], choices: ['pans', 'pan', 'pup'] },
            { answer: 'bag', say: ['bag'], choices: ['bag', 'bags', 'pen'] },
            { answer: 'pups', say: ['pups'], choices: ['pups', 'pup', 'hat'] }
          ] },
        { type: 'beats', title: 'Count the beats', prompt: 'How many beats?', line: 'How many beats do you hear?', counts: [1, 2],
          items: [{ word: 'box', n: 1 }, { word: 'boxes', n: 2 }, { word: 'dish', n: 1 }, { word: 'dishes', n: 2 }, { word: 'cats', n: 1 }, { word: 'foxes', n: 2 }] }
      ],
      hear: [
        { word: 'cats', choices: ['cat', 'cats', 'caps'] }, { word: 'boxes', choices: ['box', 'boxes', 'foxes'] },
        { word: 'dishes', choices: ['dish', 'dishes', 'wishes'] }, { word: 'bugs', choices: ['bug', 'bugs', 'bags'] }, { word: 'hats', choices: ['hat', 'hats', 'hens'] }
      ],
      bellWords: ['cats', 'hats', 'cups', 'bugs', 'dogs', 'pigs', 'maps', 'rings', 'boxes', 'foxes', 'dishes', 'wishes'],
      build: [
        { word: 'cats', a: 'cat', b: 's', altA: 'dog', altB: 'es' },
        { word: 'boxes', a: 'box', b: 'es', altA: 'cat', altB: 's' },
        { word: 'dishes', a: 'dish', b: 'es', altA: 'bug', altB: 's' },
        { word: 'bugs', a: 'bug', b: 's', altA: 'fox', altB: 'es' },
        { word: 'hats', a: 'hat', b: 's', altA: 'cup', altB: 'es' }
      ],
      chains: [['cat', 'cats', 'hats', 'hits'], ['bug', 'bugs', 'hugs', 'rugs']],
      bins: [{ id: 's', label: 's' }, { id: 'es', label: 'es' }],
      sortPrompt: 'Read the word. Does it end with s or es?',
      sort: [{ word: 'cats', bin: 's' }, { word: 'boxes', bin: 'es' }, { word: 'dishes', bin: 'es' }, { word: 'hats', bin: 's' }, { word: 'foxes', bin: 'es' }, { word: 'bugs', bin: 's' }, { word: 'wishes', bin: 'es' }, { word: 'cups', bin: 's' }],
      sortWarm: [{ word: 'maps', bin: 's' }, { word: 'foxes', bin: 'es' }, { word: 'pigs', bin: 's' }, { word: 'dishes', bin: 'es' }],
      sortReview: [{ word: 'packs', bin: 's' }, { word: 'wishes', bin: 'es' }, { word: 'dogs', bin: 's' }, { word: 'boxes', bin: 'es' }],
      changeDemo: { from: 'cat', to: 'cats', part: 'end', toWhat: 's' },
      changes: [
        { from: 'cat', to: 'cats', part: 'end', toWhat: 's' },
        { from: 'box', to: 'boxes', part: 'end', toWhat: 'e s' },
        { from: 'bug', to: 'bugs', part: 'end', toWhat: 's' },
        { from: 'dish', to: 'dishes', part: 'end', toWhat: 'e s' },
        { from: 'cats', to: 'hats', part: 'beginning', toWhat: 'h' }
      ],
      fishLabel: 'is more than one', fishYes: ['cats', 'boxes', 'dishes', 'bugs'], fishNo: ['cat', 'box', 'dish', 'bug'],
      sentences: [sent('Zip packs the cups.'), sent('The bugs hop in the boxes.'), sent('Frill shifts the dishes.'), sent('Six crabs pop up!')],
      heart: [{ w: 'for' }, { w: 'are' }],
      newWords: ['gone', 'lunches'],
      pics: pickPics(['hats', 'boxes', 'cups', 'dishes', 'bags', 'pups']),
      practice: [
        { id: 'sort', title: 'Sort s and es', href: '#/u6/u61/practice/sort' }
      ],
      story: story('u61', [
        'Zip and Frill pack lunches in boxes.', 'Zip sets the boxes on a rock and naps.', 'Six crabs pop up from the sand!', 'The crabs grab the boxes and run.',
        'Zip wakes up. The lunches are gone!', 'Zip and Frill dash past the shells and rocks.', 'Frill spots six red crabs in a log.', 'Zip pokes the log. The crabs pinch Zip! Zip yelps.',
        'Frill has a plan. Frill sets up snacks for the crabs.', 'The crabs and the pals munch lunch on the rocks.'
      ])
    },
    {
      key: 'u62', n: '6.2', unit: 6, name: '-ed', cardTitle: '-ed',
      sentencePics: {"Zip jumped up and down.": "img/sentpics/u62_jumped.webp", "The kite landed on the sand.": "img/u62_p06.webp", "The crab grabbed the kite.": "img/u62_p07.webp", "Frill helped Zip.": "img/u62_p10a.webp"},
      storyTitle: 'The Kite That Zipped', blurb: 'UFLI ending -ed: it already happened.',
      routine: { songName: 'Sing and hear -ed', swap: { pics: 'hear' }, names: { hear: 'Hear and tap' } },
      stopNames: { meet: 'Meet -ed' },
      focus: ['ed'], focusKind: 'suffix', vowels: 'aiou', label: '-ed', keyword: 'jumped',
      meet: [
        { who: 'zip', audio: 'u6g_p_u62_m1', word: 'jumped', chips: ['jump', 'jumped'],
          cap: 'Add ed to jump. It already happened.',
          text: 'Here is jump. I add e d at the end. Now it already happened. The ed says this sound.',
          sayWords: ['jump', 'jumped'], sounds: [SND('t_cut')] },
        { who: 'frill', audio: 'u6g_p_u62_m2', big: 'ed', mouth: M('t'), chips: ['helped', 'packed', 'missed', 'wished'],
          cap: 'Tongue taps up. A quick sound.',
          text: 'Tap your tongue up behind your teeth, quick. Say it with me.',
          sayWords: ['helped', 'packed', 'missed', 'wished'], sounds: [SND('t_cut')] },
        { who: 'zip', audio: 'u6g_p_u62_m3', big: 'ed', mouth: M('d'), chips: ['filled', 'hugged', 'banged', 'rubbed'],
          cap: 'Turn your voice on. Another quick sound.',
          text: 'Turn your voice on and tap your tongue. Say it with me.',
          sayWords: ['filled', 'hugged', 'banged', 'rubbed'], sounds: [SND('d_cut')] },
        { who: 'frill', audio: 'u6g_p_u62_m4', word: 'landed', chips: ['landed', 'rested', 'melted', 'handed'],
          cap: 'After t or d, ed is a whole extra beat.',
          text: 'After a t or a d, the ending is a whole extra beat. Say it with me.',
          sayWords: ['landed', 'rested', 'melted', 'handed'], sounds: [SND('ed_cut')] }
      ],
      pa: [
        { type: 'yesno', title: 'Hear the end', label: '/t/', pre: 'Do you hear ', post: ' at the end?',
          line: 'Do you hear this sound at the end?', clip: SND('t_cut'),
          items: [{ word: 'jumped', answer: 'yes' }, { word: 'filled', answer: 'no' }, { word: 'helped', answer: 'yes' }, { word: 'hugged', answer: 'no' }, { word: 'packed', answer: 'yes' }, { word: 'landed', answer: 'no' }] },
        { type: 'beats', title: 'Count the beats', prompt: 'How many beats?', line: 'How many beats do you hear?', counts: [1, 2],
          items: [{ word: 'jumped', n: 1 }, { word: 'landed', n: 2 }, { word: 'helped', n: 1 }, { word: 'rested', n: 2 }, { word: 'filled', n: 1 }, { word: 'melted', n: 2 }] }
      ],
      hear: [
        { word: 'jumped', choices: ['jump', 'jumped', 'jumps'] }, { word: 'packed', choices: ['pack', 'packed', 'packs'] },
        { word: 'landed', choices: ['land', 'landed', 'ended'] }, { word: 'helped', choices: ['help', 'helped', 'helps'] }, { word: 'rested', choices: ['rest', 'rested', 'tested'] }
      ],
      bellWords: ['jumped', 'packed', 'helped', 'filled', 'hugged', 'landed', 'rested', 'melted', 'handed', 'missed'],
      build: [
        { word: 'jumped', a: 'jump', b: 'ed', altA: 'pack', altB: 's' },
        { word: 'filled', a: 'fill', b: 'ed', altA: 'help', altB: 's' },
        { word: 'landed', a: 'land', b: 'ed', altA: 'rest', altB: 's' },
        { word: 'helped', a: 'help', b: 'ed', altA: 'jump', altB: 's' },
        { word: 'rested', a: 'rest', b: 'ed', altA: 'fill', altB: 's' }
      ],
      chains: [['jump', 'jumped', 'bumped', 'pumped'], ['rest', 'rested', 'tested', 'nested']],
      bins: [{ id: 't', label: '/t/' }, { id: 'd', label: '/d/' }, { id: 'ed', label: '/ed/' }],
      sortPrompt: 'Read the word. What sound does the ending make?',
      sort: [{ word: 'jumped', bin: 't' }, { word: 'filled', bin: 'd' }, { word: 'landed', bin: 'ed' }, { word: 'helped', bin: 't' }, { word: 'hugged', bin: 'd' }, { word: 'rested', bin: 'ed' }, { word: 'packed', bin: 't' }, { word: 'banged', bin: 'd' }],
      sortWarm: [{ word: 'missed', bin: 't' }, { word: 'yelled', bin: 'd' }, { word: 'handed', bin: 'ed' }, { word: 'wished', bin: 't' }],
      sortReview: [{ word: 'fixed', bin: 't' }, { word: 'grabbed', bin: 'd' }, { word: 'melted', bin: 'ed' }, { word: 'hunted', bin: 'ed' }],
      changeDemo: { from: 'jump', to: 'jumped', part: 'end', toWhat: 'e d' },
      changes: [
        { from: 'help', to: 'helped', part: 'end', toWhat: 'e d' },
        { from: 'pack', to: 'packed', part: 'end', toWhat: 'e d' },
        { from: 'land', to: 'landed', part: 'end', toWhat: 'e d' },
        { from: 'jumped', to: 'bumped', part: 'beginning', toWhat: 'b' },
        { from: 'rested', to: 'tested', part: 'beginning', toWhat: 't' }
      ],
      fishLabel: 'is about yesterday', fishYes: ['jumped', 'packed', 'landed', 'helped'], fishNo: ['jump', 'pack', 'land', 'help'],
      sentences: [sent('Zip jumped up and down.'), sent('The kite landed on the sand.'), sent('The crab grabbed the kite.'), sent('Frill helped Zip.')],
      heart: [{ w: 'as' }],
      newWords: ['wind', 'hole', 'snack'],
      pics: pickPics(['kite', 'sand', 'crab', 'rocks', 'shells', 'snacks', 'jump', 'jumped', 'filled']),
      practice: [
        { id: 'sort', title: 'Sort the endings', href: '#/u6/u62/practice/sort' }
      ],
      story: story('u62', [
        'Zip and Frill made a red kite.', 'Zip tugged the string. The kite lifted up!', 'The wind huffed and puffed.', 'The kite zipped and flipped past the big bell.', 'Snap! The string popped.',
        'The kite drifted and landed on the sand.', 'A crab grabbed the kite and hid in a hole.', 'Zip and Frill hunted and hunted.', 'Frill spotted a red tip at a rock. The crab had it!',
        'Frill swapped the crab a snack for the kite. Zip fixed the string, and the pals yelled as it lifted up!'
      ])
    },
    {
      key: 'u63', n: '6.3', unit: 6, name: '-ing', cardTitle: '-ing',
      sentencePics: {"The green bell is hanging by the path.": "img/u63n_p01.webp", "Zip is jumping and Frill is yelling.": "img/u63n_p02.webp", "Frill is lifting a hot bun.": "img/u63n_p07.webp", "Zip is ringing the bell.": "img/u63n_p10.webp"},
      storyTitle: 'The Crab in the Green Bell', blurb: 'UFLI ending -ing: it is happening now.',
      routine: { songName: 'Sing and hear -ing', swap: { pics: 'hear' }, names: { hear: 'Hear and tap' } },
      stopNames: { meet: 'Meet -ing' },
      focus: ['ing'], focusKind: 'suffix', vowels: 'aiou', label: '-ing', keyword: 'hanging',
      meet: [
        { who: 'frill', audio: 'u6g_p_u63_m1', word: 'hanging', chips: ['hang', 'hanging'],
          cap: 'Add ing to hang. It is happening now.',
          text: 'Here is hang. I add i n g at the end. Now it is happening right now. The ending says this sound.',
          sayWords: ['hang', 'hanging'], sounds: ['audio/ing.mp3'] },
        { who: 'zip', audio: 'u6g_p_u63_m2', big: 'ing', mouth: 'img/u4-mouth-ng.webp', chips: ['lifting', 'ringing', 'helping', 'jumping'],
          cap: 'Hum in your nose. Say it with me.',
          text: 'Hum in your nose at the end. Say it with me.',
          sayWords: ['lifting', 'ringing', 'helping', 'jumping'], sounds: ['audio/ing.mp3'] },
        { who: 'frill', audio: 'u6g_p_u63_m3', word: 'hanging', chips: ['hangs', 'hanging'],
          cap: 'Hangs and hanging do different jobs.',
          text: 'Hangs and hanging do different jobs. Hangs ends with s. Hanging ends with i n g. Read them with me.',
          sayWords: ['hangs', 'hanging'] }
      ],
      pa: [
        { type: 'yesno', title: 'Hear the end', label: '/ing/', pre: 'Do you hear ', post: ' at the end?',
          line: 'Do you hear this sound at the end?', clip: 'audio/ing.mp3',
          items: [{ word: 'hanging', answer: 'yes' }, { word: 'hang', answer: 'no' }, { word: 'lifting', answer: 'yes' }, { word: 'lift', answer: 'no' }, { word: 'jumping', answer: 'yes' }, { word: 'jump', answer: 'no' }] },
        { type: 'beats', title: 'Count the beats', prompt: 'How many beats?', line: 'How many beats do you hear?', counts: [1, 2, 3],
          items: [{ word: 'jump', n: 1 }, { word: 'jumping', n: 2 }, { word: 'lift', n: 1 }, { word: 'lifting', n: 2 }, { word: 'helping', n: 2 }, { word: 'hang', n: 1 }] }
      ],
      hear: [
        { word: 'hanging', choices: ['hang', 'hangs', 'hanging'] }, { word: 'bumping', choices: ['bump', 'bumped', 'bumping'] },
        { word: 'lifting', choices: ['lift', 'lifted', 'lifting'] }, { word: 'helping', choices: ['help', 'helped', 'helping'] }, { word: 'ringing', choices: ['ring', 'rings', 'ringing'] }
      ],
      bellWords: ['hanging', 'bumping', 'lifting', 'helping', 'jumping', 'ringing', 'resting', 'shifting', 'packing'],
      build: [
        { word: 'hanging', a: 'hang', b: 'ing', altA: 'lift', altB: 'ed' },
        { word: 'bumping', a: 'bump', b: 'ing', altA: 'help', altB: 'ed' },
        { word: 'lifting', a: 'lift', b: 'ing', altA: 'jump', altB: 'ed' },
        { word: 'helping', a: 'help', b: 'ing', altA: 'ring', altB: 'ed' },
        { word: 'jumping', a: 'jump', b: 'ing', altA: 'hang', altB: 'ed' }
      ],
      chains: [['jump', 'jumping', 'bumping', 'pumping'], ['lift', 'lifting', 'gifting', 'sifting']],
      bins: [{ id: 'base', label: 'no ing' }, { id: 'ing', label: 'ing' }],
      sortPrompt: 'Read the word. Does it end with ing?',
      sort: [{ word: 'hanging', bin: 'ing' }, { word: 'hang', bin: 'base' }, { word: 'lifting', bin: 'ing' }, { word: 'jump', bin: 'base' }, { word: 'helping', bin: 'ing' }, { word: 'lift', bin: 'base' }, { word: 'bumping', bin: 'ing' }, { word: 'help', bin: 'base' }],
      sortWarm: [{ word: 'ringing', bin: 'ing' }, { word: 'pack', bin: 'base' }, { word: 'resting', bin: 'ing' }, { word: 'ring', bin: 'base' }],
      sortReview: [{ word: 'jumping', bin: 'ing' }, { word: 'bump', bin: 'base' }, { word: 'packing', bin: 'ing' }, { word: 'rest', bin: 'base' }],
      changeDemo: { from: 'hang', to: 'hanging', part: 'end', toWhat: 'i n g' },
      changes: [
        { from: 'jump', to: 'jumping', part: 'end', toWhat: 'i n g' },
        { from: 'lift', to: 'lifting', part: 'end', toWhat: 'i n g' },
        { from: 'help', to: 'helping', part: 'end', toWhat: 'i n g' },
        { from: 'jumping', to: 'bumping', part: 'beginning', toWhat: 'b' },
        { from: 'lifting', to: 'sifting', part: 'beginning', toWhat: 's' }
      ],
      fishLabel: 'is happening now', fishYes: ['hanging', 'lifting', 'helping', 'jumping'], fishNo: ['hang', 'lift', 'help', 'jump'],
      sentences: [sent('The green bell is hanging by the path.'), sent('Zip is jumping and Frill is yelling.'), sent('Frill is lifting a hot bun.'), sent('Zip is ringing the bell.')],
      heart: [{ w: 'is' }, { w: 'by' }, { w: 'green' }],
      newWords: ['crab', 'bun'],
      pics: pickPics(['crab', 'stick', 'rope', 'bell', 'path', 'hill']),
      practice: [
        { id: 'sort', title: 'Sort ing words', href: '#/u6/u63/practice/sort' }
      ],
      story: story('u63', [
        'The green bell is hanging by the path.', 'Zip is jumping. Frill is yelling, "Ring it!"', 'But a crab is resting in the bell.', 'Zzz, went the crab. Zzz.',
        'Zip is bumping the bell. Clunk! The crab is still resting.', '"Zip, stop yelling," said Frill. "The crab is resting."', 'Frill is lifting a hot bun. The crab is sniffing.',
        'The crab is blinking. The crab is munching the bun.', 'The crab hops off the bell, munching by the path.', 'Ding! Zip is ringing the bell. The crab is winking and munching.'
      ], 'u63n')
    }
  ];
  const test = { u61: (x) => /s$/.test(x) && x.length > 3, u62: (x) => /ed$/.test(x) && x.length > 3, u63: (x) => /ing$/.test(x) && x.length > 4 };
  const not = { u61: NOT_S, u62: NOT_ED, u63: NOT_ING };
  lessons.forEach((L) => { L.focusWords = derive(L, test[L.key], not[L.key]); L.bellWords = L.bellWords.filter((w) => L.focusWords.indexOf(w) >= 0); });
  function suffixMarks(re, minLen, skip) {
    return function (tok) {
      const bare = String(tok).replace(/[^A-Za-z]/g, '').toLowerCase();
      if (skip.indexOf(bare) >= 0) return null;
      if (bare === 'ed' || bare === 'ing') { const a = {}; for (let i = 0; i < bare.length; i++) a[i] = 1; return a; }
      const m = re.exec(bare);
      if (!m || bare.length < minLen) return null;
      const o = {}; for (let i = m.index; i < bare.length; i++) o[i] = 1;
      return o;
    };
  }
  const themes = {
    6: {
      unit: 6, name: 'Endings', sounds: '-s \u00b7 -es \u00b7 -ed \u00b7 -ing',
      bell: '#2fa84f', bellDark: '#1c6b31', bellSoft: '#dff4e3', bellName: 'green', shape: 'bell',
      bellImg: 'img/u6-bell.webp', opening: 'img/u6-cheer.webp',
      openingAlt: 'Zip and Frill cheer on a sunny beach under green bells in a big tree.',
      wide: 'img/u6-trail-wide.webp', phone: 'img/u6-trail-phone.webp', cheer: 'img/u6-cheer.webp', cheerPhone: 'img/u6-cheer-phone.webp',
      path: { edge: '#7a5a2a', fill: '#f8e8b8', dash: '#2fa84f' },
      /* Two left-to-right passes across the sand, ending under the green bells. Frill waits on the right. */
      wideP: [[8, 90], [24, 92], [40, 91], [56, 92], [68, 91], [24, 76], [38, 70], [52, 66], [64, 64], [44, 54]],
      phoneP: [[16, 90], [48, 91], [80, 89], [18, 76], [48, 75], [80, 74], [18, 61], [48, 60], [78, 58], [44, 44]],
      scenery: [],
      frillPhone: [70, 12, 97, 34],
      /* Bottom stops at 76 so desktop stop 1 (pond, y=90) is not treated as at her feet. */
      frillWide: [72, 26, 98, 76],
      stopNames: { meet: 'Meet the endings' },
      intro: 'Unit 6. Endings. Tap Start.'
    }
  };
  const C = (key, title, alt, pics, lyrics, marks) => ({ src: null, cutEnd: null, title: title, cover: { src: 'img/' + key + '-song-cover.jpg', alt: alt }, letters: [], pics: pics, lyrics: lyrics, marks: marks });
  const sp = (k) => ({ src: P[k], alt: k });
  const songs = {
    u61: C('u61', 'Foxes in Boxes', 'Crabs pop up on the beach next to Zip and Frill', { boxes: sp('boxes'), hats: sp('hats') }, [
      { text: 'One cat, two cats! /s/! (/s/!)', at: 0, pics: [] },
      { text: 'One bug, two bugs! /z/! (/z/!)', at: 3, pics: [] },
      { text: 'One box, two boxes, add a little beat! (/iz/!)', at: 6, pics: ['boxes'] },
      { text: 'Six foxes in six boxes, wearing dishes on their heads! (/iz/, /iz/!)', at: 10, pics: [] },
      { text: 'Ten bugs in ten rugs, snug as bugs in beds! (/z/!)', at: 14, pics: [] },
      { text: 'Two cats in two hats say, "Look at us! We\'re cute!" (/s/!)', at: 18, pics: ['hats'] },
      { text: 'One cat, two cats! /s/! (/s/!)', at: 22, pics: [] },
      { text: 'One box, two boxes, add a little beat! (/iz/!)', at: 25, pics: [] },
      { text: '/s/, /z/, /iz/! More than one! (More than one!)', at: 28, pics: [] }
    ], suffixMarks(/(es|s)$/, 4, NOT_S.concat(['its', 'ones']))),
    u62: C('u62', 'Yesterday Was Silly', 'A red kite flies by Zip and Frill on the beach', { kite: sp('kite') }, [
      { text: 'Add -ed, it already happened! (Done!)', at: 0, pics: [] },
      { text: '/t/, /d/, /ed/, three sounds, here we go! (/t/! /d/! /ed/!)', at: 3, pics: [] },
      { text: 'Yesterday I jumped, (/t/!) I jumped up on the bed,', at: 8, pics: [] },
      { text: 'I spilled my milk, (/d/!) and it landed on my head! (/ed/, /ed/!)', at: 12, pics: [] },
      { text: 'My dog just rested, (/ed/!) my cat just yelled, (/d/!)', at: 16, pics: [] },
      { text: 'Then we all got a mop and we laughed, laughed, laughed! (/t/!)', at: 20, pics: [] },
      { text: 'Add -ed, it already happened! (Done!)', at: 24, pics: [] },
      { text: '/t/, /d/, /ed/, three sounds, here we go! (/t/! /d/! /ed/!)', at: 26, pics: [] },
      { text: 'Jumped, spilled, landed! The end! (The end!)', at: 29, pics: [] }
    ], suffixMarks(/ed$/, 4, NOT_ED.concat(['hundred']))),
    u63: C('u63', 'Everybody\'s Doing Something', 'Zip rings the bell and Frill smiles', { bell: sp('bell') }, [
      { text: '/ing/, /ing/, /ing/! (/ing/!) It is happening right now!', at: 0, pics: [] },
      { text: 'Jumping, bumping, ringing, singing, take a bow! (/ing/!)', at: 4, pics: [] },
      { text: 'A frog is jumping on a log, (Boing!)', at: 8, pics: [] },
      { text: 'A duck is ringing a bell in the fog, (Ding!)', at: 12, pics: ['bell'] },
      { text: 'A pig is singing in the bath, (La la!)', at: 16, pics: [] },
      { text: 'And Zip is napping on the path! (Snore!)', at: 20, pics: [] },
      { text: '/ing/, /ing/, /ing/! (/ing/!) It is happening right now!', at: 23, pics: [] },
      { text: 'Jumping, bumping, ringing, singing, take a bow! (/ing/!)', at: 26, pics: [] },
      { text: 'Wake up, Zip! /ing/, /ing/, /ing/! (Ding!)', at: 29, pics: [] }
    ], suffixMarks(/ing$/, 5, NOT_ING))
  };
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
    units: { 6: { name: 'Endings', sounds: '-s \u00b7 -es \u00b7 -ed \u00b7 -ing' } },
    lessons: lessons, themes: themes, songs: songs,
    kind: { u61: 'ending', u62: 'ending', u63: 'ending' },
    ask: {
      u61: [
        { q: 'What did the crabs grab?', line: 'The crabs grab the boxes and run.', choices: ['boxes', 'rocks', 'shells'], answer: 'boxes' },
        { q: 'What did Zip poke?', line: 'Zip pokes the log. The crabs pinch Zip! Zip yelps.', choices: ['log', 'rocks', 'shells'], answer: 'log' }
      ],
      u62: [
        { q: 'What did the kite land on?', line: 'The kite drifted and landed on the sand.', choices: ['sand', 'rocks', 'shells'], answer: 'sand' },
        { q: 'What did the crab grab?', line: 'A crab grabbed the kite and hid in a hole.', choices: ['kite', 'shells', 'snacks'], answer: 'kite' }
      ],
      u63: [
        { q: 'Who was resting in the bell?', line: 'But a crab is resting in the bell.', choices: ['crab', 'stick', 'rope'], answer: 'crab' },
        { q: 'What did Zip bump?', line: 'Zip is bumping the bell. Clunk! The crab is still resting.', choices: ['bell', 'stick', 'rope'], answer: 'bell' }
      ]
    },
    review: '#/u6/review'
  });
})();
