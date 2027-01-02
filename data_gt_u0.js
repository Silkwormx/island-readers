/* Foundations "Learn the letters" (unit 0) on the gem trail (IR-35, Dec 2026). Same engine as Units 1 to 13: a landing with seven team cards,
   then a gem trail per team. Team 1 (a m s t) walks the e-loop; Teams 2 to 7 are built from TEAM_SPECS below, each with its own
   scenery and trail shape (a team not in BUILT yet keeps its older page, #/foundation/letters/gN). Loaded before js/gemtrail.js.
   Meet pages: js/foundation/trail.js.
   No teacher-role labels on any screen. Letter sounds are Justine's own recordings (audio/phonemes/<letter>.mp3, see recording-checklist). */
(function () {
  const FI = 'foundation/img/';
  /* The sound a letter makes, written the way the screen shows it. c and k are /k/, q is /kw/, x is /ks/. */
  function soundOf(id) {
    if (id === 'c' || id === 'k') return 'k';
    if (id === 'q') return 'kw';
    if (id === 'x') return 'ks';
    return id;
  }
  function letterSay(id) {
    return 'This is big ' + id.toUpperCase() + ' and little ' + id + '. They both say /' + soundOf(id) + '/.';
  }
  function funnySay(id) {
    return "Let's practice the sound in silly sentences.";
  }
  const PICS = {
    sam: 'img/f0pics/sam.webp', tam: 'img/f0pics/tam.webp', sat: 'img/f0pics/sat.webp', at: 'img/f0pics/at.webp',
    am: FI + 'scenes/am.jpg', mat: FI + 'scenes/mat.jpg', mats: FI + 'scenes/mats.jpg',
    apple: FI + 'objects/apple.jpg', ant: FI + 'objects/ant.jpg', alligator: FI + 'story/allit-a-alligators.jpg',
    mango: FI + 'objects/mango.jpg', monkey: FI + 'story/allit-m-monkeys.jpg', mole: FI + 'story/allit-m-moles.jpg',
    sun: FI + 'objects/sun.jpg', seal: FI + 'story/allit-s-seals.jpg', snake: FI + 'story/allit-s-snakes.jpg',
    top: FI + 'objects/top.jpg', tiger: FI + 'story/allit-t-tigers.jpg', turtle: FI + 'story/allit-t-turtles.jpg'
  };
  /* A letter sound plays only once her recording is in the app (IR.voice.phonemeSrc is empty until then). */
  function snd(k) { return 'audio/phonemes/' + k + '.mp3'; }
  const MEET = [
    { id: 'a', big: 'Aa', name: 'Apple', art: FI + 'letters/a_apple.jpg', mouth: FI + 'mouths/mouth_a.jpg', say: letterSay('a'), funny: funnySay('a'), tip: 'Open wide. Voice on.', tipLine: 'Open wide. Voice on.',
      lines: [
        { text: 'Ants add apples.', img: FI + 'story/allit-a-ants.jpg', say: 'audio/t1/frill_allit_a1.mp3' },
        { text: 'Alligators act angry.', img: FI + 'story/allit-a-alligators.jpg', say: 'audio/t1/frill_allit_a2.mp3' }] },
    { id: 'm', big: 'Mm', name: 'Mangrove', art: FI + 'letters/m_manny_mangrove.jpg', mouth: FI + 'mouths/mouth_m.jpg', say: letterSay('m'), funny: funnySay('m'), tip: 'Lips together. Hum.', tipLine: 'Lips together. Hum.',
      lines: [
        { text: 'Moles make mighty mud mountains.', img: FI + 'story/allit-m-moles.jpg', say: 'audio/t1/frill_allit_m1.mp3' },
        { text: 'Messy monkeys munch muffins.', img: FI + 'story/allit-m-monkeys.jpg', say: 'audio/t1/frill_allit_m2.mp3' }] },
    { id: 's', big: 'Ss', name: 'Snake', art: FI + 'letters/s_sami_sea_snake.jpg', mouth: FI + 'mouths/mouth_s.jpg', say: letterSay('s'), funny: funnySay('s'), tip: 'Teeth together. Hiss.', tipLine: 'Teeth together. Hiss.',
      lines: [
        { text: 'Snakes sell sandy socks.', img: FI + 'story/allit-s-snakes.jpg', say: 'audio/t1/frill_allit_s1.mp3' },
        { text: 'Silly seals sip soup.', img: FI + 'story/allit-s-seals.jpg', say: 'audio/t1/frill_allit_s2.mp3' }] },
    { id: 't', big: 'Tt', name: 'Turtle', art: FI + 'letters/t_tama_sea_turtle.jpg', mouth: FI + 'mouths/mouth_t.jpg', say: letterSay('t'), funny: funnySay('t'), tip: 'Tap your tongue. Short and quick.', tipLine: 'Tap your tongue. Short and quick.',
      lines: [
        { text: 'Tigers tap ten toes.', img: FI + 'story/allit-t-tigers.jpg', say: 'audio/t1/frill_allit_t1.mp3' },
        { text: 'Tiny turtles tumble.', img: FI + 'story/allit-t-turtles.jpg', say: 'audio/t1/frill_allit_t2.mp3' }] }
  ];
  const STORY = [
    { text: 'Sam sat.', words: ['Sam', 'sat.'], img: 'img/f01_p01.webp' },
    { text: 'Sam sat at a mat.', words: ['Sam', 'sat', 'at', 'a', 'mat.'], img: 'img/f01_p02.webp' },
    { text: 'Tam sat at a mat.', words: ['Tam', 'sat', 'at', 'a', 'mat.'], img: 'img/f01_p03.webp' },
    { text: 'Sam sat. Tam sat. Mats, mats, mats!', words: ['Sam', 'sat.', 'Tam', 'sat.', 'Mats,', 'mats,', 'mats!'], img: 'img/f01_p04.webp' }
  ];
  const TEAMS = [
    ['g1', 'a m s t'], ['g2', 'p f i n'], ['g3', 'o d c u'], ['g4', 'g b e k'], ['g5', 'h r l w'], ['g6', 'j y x q'], ['g7', 'v z']
  ];
  const SOUNDS = ['pop', 'catch', 'count', 'hunt', 'feed', 'build', 'ears', 'flash', 'match', 'sound', 'sort'];
  const OLD_TITLE = { pop: 'Sound Pop', catch: 'Beginning Sound Catch', count: 'Count the Sounds', hunt: 'Letter Hunt', feed: 'Feed the Friend', build: 'Build It', ears: 'Blend and Pick', flash: 'Quick Flash', match: 'Read and Match', sound: 'Sound Match', sort: 'Sort the Sound' };

  const LESSON = {
    key: 'u01', n: '1', unit: 0, name: 'Team 1: a m s t', cardTitle: 'Team 1', mapTitle: 'Team 1 \u00b7 a m s t',
    storyTitle: 'Sam Sat on a Mat', blurb: 'The first four letters, a m s t, and the words they make.',
    focus: [], focusKind: 'letters', vowels: 'aeiou', label: 'a m s t', keyword: 'apple, mango, sun, top',
    /* The ten stops: nine stops, then the bell self-check (its gem comes from the shared engine, as in Units 1 to 13). */
    /* Easiest first: letters, the song, big and little, first sound, matching, building, then the story.
       Lesson Song is Stop 2. Read and choose rides with the story, so the trail stays nine stops plus the bell. */
    stops: [
      { id: 'meet', name: 'Meet the letters', beats: ['fmeet'] },
      { id: 'song', name: 'Sing the song', beats: ['song'] },
      { id: 'case', name: 'Big and little', beats: ['fcase'] },
      { id: 'ears', name: 'First sound', beats: ['pa1', 'pa2'] },
      { id: 'pics', name: 'Picture match' },
      { id: 'sort', name: 'First letter sort', beats: ['fsort'] },
      { id: 'build', name: 'Build a word' },
      { id: 'chain', name: 'Swap a letter', beats: ['fchain'] },
      { id: 'story', name: 'Story', beats: ['fill', 'story', 'ask'] }
    ],
    fmeet: MEET,
    /* Beginner support: more items than the later units (8 per ear game, 8 build, 7 picture match, 10 read and choose). */
    buildN: 8, picsN: 7, fillN: 10,
    pa: [
      {
        type: 'yesno', title: 'First sound: /m/', label: '/m/', pre: 'Does it start with ', post: '?', line: 'Does it start with this sound?',
        get clip() { return (window.IR && IR.voice && IR.voice.phonemeSrc('m')) || ''; },
        items: [{ word: 'mango', answer: 'yes' }, { word: 'sun', answer: 'no' }, { word: 'monkey', answer: 'yes' }, { word: 'top', answer: 'no' },
          { word: 'mat', answer: 'yes' }, { word: 'apple', answer: 'no' }, { word: 'mole', answer: 'yes' }, { word: 'seal', answer: 'no' }]
      },
      {
        type: 'pick', title: 'Find the first sound', prompt: 'Tap the picture that starts like that.', line: 'Tap the picture that starts with this sound.',
        rounds: [
          { say: [snd('s')], choices: ['sun', 'top', 'apple'], answer: 'sun' },
          { say: [snd('m')], choices: ['mango', 'seal', 'ant'], answer: 'mango' },
          { say: [snd('a')], choices: ['tiger', 'apple', 'sun'], answer: 'apple' },
          { say: [snd('t')], choices: ['mat', 'ant', 'top'], answer: 'top' },
          { say: [snd('m')], choices: ['monkey', 'turtle', 'snake'], answer: 'monkey' },
          { say: [snd('t')], choices: ['turtle', 'mole', 'alligator'], answer: 'turtle' },
          { say: [snd('s')], choices: ['mat', 'snake', 'ant'], answer: 'snake' },
          { say: [snd('a')], choices: ['alligator', 'sun', 'tiger'], answer: 'alligator' }
        ]
      }
    ],
    bellWords: ['mat', 'sat', 'Sam', 'Tam', 'mats', 'am', 'at', 'mast', 'masts'],
    phrases: ['a mat', 'a mast', 'Sam sat.', 'Tam sat.', 'at a mat', 'Sam sat at a mast.', 'Tam sat at a mast.'],
    build: [
      { word: 'mat', a: 'm', b: 'at', altA: 's', altB: 'am' },
      { word: 'sat', a: 's', b: 'at', altA: 'm', altB: 'am' },
      { word: 'Sam', a: 'S', b: 'am', altA: 'T', altB: 'at' },
      { word: 'Tam', a: 'T', b: 'am', altA: 'S', altB: 'at' },
      { word: 'am', a: 'a', b: 'm', altA: 's', altB: 't' },
      { word: 'at', a: 'a', b: 't', altA: 'm', altB: 's' },
      { word: 'mast', a: 'm', b: 'ast', altA: 's', altB: 'at' },
      { word: 'masts', a: 'm', b: 'asts', altA: 's', altB: 'ast' }
    ],
    picsList: ['mat', 'sat', 'Sam', 'Tam', 'mats', 'at', 'am'],
    chains: [],
    /* Swap a letter. mast and masts have no picture yet, so those pairs show the words only. */
    swaps: [
      { from: 'mat', to: 'sat', line: 'Change m to s.' }, { from: 'Sam', to: 'Tam', line: 'Change S to T.' },
      { from: 'sat', to: 'mat', line: 'Change s to m.' }, { from: 'Tam', to: 'Sam', line: 'Change T to S.' },
      { from: 'mat', to: 'mast', line: 'Add s.' }, { from: 'mast', to: 'masts', line: 'Add s.' }
    ],
    fsort: [
      { word: 'sun', bin: 's' }, { word: 'mango', bin: 'm' }, { word: 'tiger', bin: 't' }, { word: 'apple', bin: 'a' },
      { word: 'mat', bin: 'm' }, { word: 'seal', bin: 's' }, { word: 'top', bin: 't' }, { word: 'ant', bin: 'a' }
    ],
    bins: [{ id: 'a', label: 'a' }, { id: 'm', label: 'm' }, { id: 's', label: 's' }, { id: 't', label: 't' }],
    sortPrompt: 'Tap the letter it starts with.',
    sort: [],
    fishLabel: '', fishYes: [], fishNo: [],
    sentences: [
      { text: 'Sam sat at a mat.', words: ['Sam', 'sat', 'at', 'a', 'mat.'], blank: 'mat', img: 'img/f01_p02.webp' },
      { text: 'Tam sat at a mat.', words: ['Tam', 'sat', 'at', 'a', 'mat.'], blank: 'mat', img: 'img/f01_p03.webp' },
      { text: 'Sam sat.', words: ['Sam', 'sat.'], blank: 'sat', img: 'img/f01_p01.webp' },
      { text: 'Tam sat.', words: ['Tam', 'sat.'], blank: 'sat', img: 'img/f01_p03.webp' },
      { text: 'Mats, mats, mats!', words: ['Mats,', 'mats,', 'mats!'], blank: 'mats', img: 'img/f01_p04.webp' },
      { text: 'a mat', words: ['a', 'mat'], blank: 'mat', img: PICS.mat },
      { text: 'a mast', words: ['a', 'mast'], blank: 'mast' },
      { text: 'at a mat', words: ['at', 'a', 'mat'], blank: 'mat', img: PICS.mat },
      { text: 'Sam sat at a mast.', words: ['Sam', 'sat', 'at', 'a', 'mast.'], blank: 'mast' },
      { text: 'Tam sat at a mast.', words: ['Tam', 'sat', 'at', 'a', 'mast.'], blank: 'mast' }
    ],
    heart: [{ w: 'a' }], newWords: ['sam', 'tam'], pics: PICS,
    practice: SOUNDS.map((id) => ({ id: 'f' + id, title: OLD_TITLE[id], href: '#/foundation/letters/g1/play/' + id })),
    story: STORY
  };
  const TEAM_ART = { g1: 'img/f0-team1.webp', g2: 'img/f0-team2.webp', g3: 'img/f0-team3.webp', g4: 'img/f0-team4.webp', g5: 'img/f0-team5.webp', g6: 'img/f0-team6.webp', g7: 'img/f0-team7.webp' };
  const SLIDES = (g) => '#/foundation/slides/' + g;

  const SPOKEN = ['Foundations. Learn the letters.', 'Change one letter.', 'Tap the letter it starts with.'];
  MEET.forEach((m) => { SPOKEN.push(m.say, m.funny, m.tipLine, 'Little ' + m.id + '.', 'Big ' + m.id.toUpperCase() + '.'); });
  SPOKEN.push('Tap the little letter.');
  LESSON.swaps.forEach((s) => SPOKEN.push(s.line));
  LESSON.fsort.forEach((s) => SPOKEN.push(s.word));
  (LESSON.phrases || []).forEach((p) => SPOKEN.push(p));
  LESSON.bellWords.forEach((w) => SPOKEN.push(w));
  LESSON.sentences.forEach((s) => { if (s && s.text) SPOKEN.push(s.text); });
  Object.keys(PICS).forEach((w) => SPOKEN.push(w));

  /* ---------- Teams 2 to 7 (IR-35 overnight build) ----------
     Each team gets the same ten stops as Team 1, with its own letters, words, pictures, story, scenery and trail shape.
     Every word a child reads uses only letters taught so far (plus that team's heart words). */
  const P0 = 'img/f0pics/';
  const AL = 'img/f0allit/';
  const ST = FI + 'story/';
  const OB = FI + 'objects/';
  const HAVE = {
    pin: ST + 'single-pin.jpg', fin: ST + 'single-fin.jpg', pan: ST + 'single-pan.jpg', van: ST + 'single-van.jpg', yam: ST + 'single-yam.jpg',
    jam: OB + 'jam.jpg', jet: OB + 'jet.jpg', jug: OB + 'jug.jpg', yak: OB + 'yak.jpg', fox: OB + 'fox.jpg', six: OB + 'six.jpg', vet: OB + 'vet.jpg',
    pen: OB + 'pen.jpg', pot: OB + 'pot.jpg', top: OB + 'top.jpg', pup: OB + 'pup.jpg', dot: OB + 'dot.jpg', cup: OB + 'cup.jpg', bag: OB + 'bag.jpg',
    bed: OB + 'bed.jpg', hat: OB + 'hat.jpg', hen: OB + 'hen.jpg', rat: OB + 'rat.jpg', log: OB + 'log.jpg', web: OB + 'web.jpg', key: OB + 'key.jpg', sun: OB + 'sun.jpg',
    fan: 'img/u11-fan.jpg', map: 'img/u1pics/map.webp', man: 'img/u1pics/man.webp', mop: 'img/u1pics/mop.webp', cat: 'img/u1pics/cat.webp',
    cap: 'img/u1pics/cap.webp', pig: 'img/u1pics/pig.webp', hill: 'img/u1pics/hill.webp', nest: 'img/u2pics/nest.webp', drum: 'img/u2pics/drum.webp',
    desk: 'img/u2pics/desk.webp', crab: 'img/u2pics/crab.webp', gift: 'img/u2pics/gift.webp', fish: 'img/u3pics/fish.webp', duck: 'img/u3pics/duck.webp',
    igloo: 'img/u12-igloo.jpg', lemon: 'img/u7pics/lemon.webp', robot: 'img/u7pics/robot.webp', zero: 'img/u7pics/zero.webp', worm: 'img/u9pics/worm.webp',
    yarn: 'img/u9pics/yarn.webp', zipper: 'img/u9pics/zipper.webp', jar: 'img/u9pics/jar.webp', rain: 'img/u11pics/rain.webp', newt: 'img/u13pics/newt.webp',
    kite: 'img/u5_c_kite.webp', mat: FI + 'scenes/mat.jpg', box: FI + 'letters/x_box.jpg',
    king: 'img/u4pics/king.webp', kitten: 'img/u7pics/kitten.webp', girl: 'img/u9pics/girl.webp', goose: 'img/u13pics/goose.webp', zip: 'img/u9pics/zipper.webp',
    elephant: ST + 'allit-e-elephants.jpg'
  };
  const picOf = (w) => HAVE[w] || (P0 + w + '.webp');
  const LETTER = (id, name, art, tip, tipLine, l1, i1, l2) => ({
    id: id, big: id.toUpperCase() + id, name: name, art: FI + 'letters/' + art, mouth: FI + 'mouths/mouth_' + id + '.jpg',
    say: letterSay(id), funny: funnySay(id), tip: tip, tipLine: tip,
    lines: [{ text: l1, img: i1 }, { text: l2, img: AL + id + '2.webp' }]
  });
  const Wd = (t) => t.split(' ');
  const PG = (n, k, text) => ({ text: text, words: Wd(text), img: 'img/f0' + n + '_p0' + k + '.webp' });
  const yes = (list) => list.map((w) => ({ word: w[0], answer: w[1] ? 'yes' : 'no' }));
  const R = (s, choices) => ({ say: [snd(s)], choices: choices, answer: choices[0] });
  /* Build a word: onset + rest, with a wrong onset and a wrong rest from the same team. */
  function builds(words, onsets, rests) {
    return words.map((w, i) => {
      const qu = /^qu/i.test(w);
      const a = qu ? w.slice(0, 2) : w[0], b = qu ? w.slice(2) : w.slice(1);
      const altA = onsets.filter((x) => x.toLowerCase() !== a.toLowerCase())[i % (onsets.length - 1)];
      const altB = rests.filter((x) => x !== b)[i % (rests.length - 1)];
      return { word: w, a: a, b: b, altA: /^[A-Z]/.test(a) ? altA.toUpperCase() : altA, altB: altB };
    });
  }
  const SW = (from, to, line) => ({ from: from, to: to, line: line });
  /* A sentence is plain text or [text, blankWord, storyPage]. Sentences from the story show that page's picture, so they never contradict it. */
  /* A sentence is plain text, [text, blank, storyPage], or [text, blank, imagePath]. */
  const SENT = (t) => {
    if (!Array.isArray(t)) return { text: t, words: Wd(t) };
    const o = { text: t[0], words: Wd(t[0]), blank: t[1] };
    if (typeof t[2] === 'number') o.page = t[2];
    else if (typeof t[2] === 'string') o.img = t[2];
    return o;
  };

  const TEAM_SPECS = [
    { n: 2, g: 'g2', label: 'p f i n', storyTitle: 'Pam in a Pit', keyword: 'pufferfish, fish, insect, noodle',
      blurb: 'Four new letters, p f i n, and Pam, Tim and Nan.',
      trail: 'wave', path: { edge: '#7a3b22', fill: '#ffe9cf', dash: '#f06292' },
      meet: [
        LETTER('p', 'Pufferfish', 'p_puku_pufferfish.jpg', 'Lips together. Pop!', 'Lips together, then pop the air out.', 'Pink pigs pop purple pies!', ST + 'allit-p-pigs.jpg', 'Pandas pack pink presents!'),
        LETTER('f', 'Fish', 'f_fumi_fish.jpg', 'Top teeth on your lip. Blow.', 'Top teeth on your bottom lip. Blow.', 'Five funny fish flip fast fins!', ST + 'allit-f-fish.jpg', 'Frogs flip flapjacks fast!'),
        LETTER('i', 'Insect', 'i_iggy_insect.jpg', 'Small smile. Short and quick.', 'Make a small smile. Short and quick.', 'Itchy insects itch in igloos!', ST + 'allit-i-insects.jpg', 'Iguanas inch up!'),
        LETTER('n', 'Noodle', 'n_nobu_noodle.jpg', 'Tongue up. Hum through your nose.', 'Tongue up behind your teeth. Hum through your nose.', 'Nine neat newts nap near nests!', ST + 'allit-n-newts.jpg', 'Noisy narwhals nibble noodles!')
      ],
      yesno: ['p', [['pig', 1], ['fish', 0], ['pen', 1], ['nest', 0], ['pup', 1], ['fan', 0], ['pin', 1], ['sun', 0]]],
      pick: [R('p', ['pig', 'fish', 'newt']), R('f', ['fan', 'pin', 'nest']), R('i', ['igloo', 'pen', 'nest']), R('n', ['nest', 'pup', 'fish']),
        R('p', ['pan', 'fin', 'net']), R('f', ['fox', 'nest', 'pig']), R('i', ['insect', 'pan', 'fan']), R('n', ['newt', 'pen', 'fox'])],
      bellWords: ['pin', 'fin', 'pan', 'fan', 'map', 'nap', 'tin', 'sip', 'Pam', 'Tim', 'Nan'],
      build: ['pin', 'fin', 'pan', 'fan', 'map', 'nap', 'tin', 'sip'], onsets: ['p', 'f', 'n', 't', 's', 'm'], rests: ['in', 'an', 'ap', 'ip', 'at', 'it'],
      picsList: ['pin', 'fin', 'pan', 'fan', 'map', 'man', 'nap', 'tin'],
      swaps: [SW('pan', 'fan', 'Change p to f.'), SW('fan', 'man', 'Change f to m.'), SW('man', 'pan', 'Change m to p.'), SW('map', 'nap', 'Change m to n.'),
        SW('pin', 'fin', 'Change p to f.'), SW('fin', 'tin', 'Change f to t.'), SW('tin', 'pin', 'Change t to p.')],
      fsort: [['pig', 'p'], ['fish', 'f'], ['igloo', 'i'], ['newt', 'n'], ['pen', 'p'], ['fan', 'f'], ['insect', 'i'], ['nest', 'n']],
      sentences: [['Pam is in a pit.', 'pit', 1], ['Tim taps a tin pan.', 'pan', 2], ['Nan fans Pam.', 'fans', 3], ['Pam naps.', 'naps', 4], ['Nap, Pam, nap!', 'nap', 'img/f02_p04.webp'], 'Sip it, Tim!'],
      heart: ['the', 'is'], newWords: ['pam', 'tim', 'nan'], extraPics: ['pam', 'tim', 'nan', 'net', 'insect'],
      story: ['Pam is in a pit.', 'Tim taps a tin pan. Tap, tap, tap!', 'Nan fans Pam. Fan, fan, fan!', 'Pam naps. Tim naps. Nan naps!'],
      ask: [{ q: 'Who is in a pit?', line: 'Pam is in a pit.', choices: ['Pam', 'Tim', 'Nan'] },
        { q: 'Who taps a tin pan?', line: 'Tim taps a tin pan.', choices: ['Tim', 'Nan', 'Pam'] },
        { q: 'Who fans Pam?', line: 'Nan fans Pam.', choices: ['Nan', 'Tim', 'fan'] }],
      song: [['Pam the pig has a purple pin, (/p/, /p/!)', 'pig'], ['Five funny fish do a flip and a spin, (/f/, /f/!)', 'fish'],
        ['An itchy insect is in, in, in, (/i/, /i/!)', 'insect'], ['Nine napping newts with a noodle grin! (/n/, /n/!)', 'newt'],
        ['Happy puppy, puffy muffin, (/p/! /f/!)', 'pup'], ['Kitten at the dinner, nibbling nothing! (/i/! /n/!)', ''], ['/p/, /f/, /i/, /n/, tap the tin! (tap, tap!)', 'tin']] },
    { n: 3, g: 'g3', label: 'o d c u', storyTitle: 'Up, Pup, Up!', keyword: 'octopus, dog, crab, umbrella',
      blurb: 'Four new letters, o d c u, and a muddy pup.',
      trail: 'spiral', path: { edge: '#3f3a63', fill: '#fff1d8', dash: '#ff8a3d' },
      meet: [
        LETTER('o', 'Octopus', 'o_ollie_octopus.jpg', 'Round mouth. Open wide.', 'Make a round mouth and open wide.', 'Octopuses open orange oysters!', AL + 'o1.webp', 'Otters often hop on rocks!'),
        LETTER('d', 'Dog', 'd_dai_dog.jpg', 'Tongue taps. Voice on.', 'Tap your tongue behind your teeth. Voice on.', 'Dogs dig deep damp dirt!', AL + 'd1.webp', 'Ducks do disco dances!'),
        LETTER('c', 'Crab', 'c_coco_crab.jpg', 'Back of your tongue. Click.', 'Lift the back of your tongue. Click.', 'Crabs clap cute colorful claws!', AL + 'c1.webp', 'Cats cook carrot cake!'),
        LETTER('u', 'Umbrella', 'u_umbrella.jpg', 'Open a little. Short and quick.', 'Open your mouth a little. Short and quick.', 'Umbrellas pop up, up, up!', AL + 'u1.webp', 'Uncles unpack under umbrellas!')
      ],
      yesno: ['d', [['duck', 1], ['cat', 0], ['dot', 1], ['sun', 0], ['drum', 1], ['pup', 0], ['desk', 1], ['cup', 0]]],
      pick: [R('o', ['otter', 'drum', 'cat']), R('d', ['duck', 'umbrella', 'crab']), R('c', ['cat', 'ox', 'up']), R('u', ['up', 'desk', 'otter']),
        R('o', ['ox', 'cup', 'desk']), R('d', ['desk', 'crab', 'ox']), R('c', ['crab', 'umbrella', 'drum']), R('u', ['umbrella', 'cat', 'duck'])],
      bellWords: ['pot', 'top', 'mop', 'cat', 'cap', 'cup', 'sun', 'mud', 'pup', 'dot', 'cot', 'mom'],
      build: ['pot', 'top', 'mop', 'cat', 'cap', 'cup', 'sun', 'mud', 'pup', 'dot'], onsets: ['p', 't', 'm', 'c', 's', 'd'], rests: ['ot', 'op', 'at', 'ap', 'up', 'un', 'ud'],
      picsList: ['pot', 'top', 'mop', 'cat', 'cap', 'cup', 'sun', 'pup'],
      swaps: [SW('cup', 'pup', 'Change c to p.'), SW('pot', 'dot', 'Change p to d.'), SW('dot', 'cot', 'Change d to c.'), SW('cat', 'mat', 'Change c to m.'),
        SW('mop', 'top', 'Change m to t.'), SW('cot', 'pot', 'Change c to p.'), SW('pup', 'cup', 'Change p to c.')],
      fsort: [['otter', 'o'], ['duck', 'd'], ['cat', 'c'], ['umbrella', 'u'], ['ox', 'o'], ['drum', 'd'], ['crab', 'c'], ['up', 'u']],
      sentences: [['A pup is in the mud.', 'pup', 1], ['Mom pats the pup.', 'pats', 2], ['The pup sits in a pot.', 'pot', 3], ['Up, pup, up!', 'pup', 4], ['The pup is up!', 'up', 'img/f03_p04.webp'], 'The pup is fun!'],
      heart: ['the', 'is', 'I'], newWords: [], extraPics: ['mom', 'otter', 'ox', 'umbrella', 'up'],
      story: ['A pup is in the mud. Mud, mud, mud!', 'Mom pats the pup. Pat, pat!', 'The pup sits in a pot.', 'Up, pup, up! It is fun!'],
      ask: [{ q: 'What is the pup in?', line: 'A pup is in the mud.', choices: ['mud', 'pot', 'sun'] },
        { q: 'Who pats the pup?', line: 'Mom pats the pup.', choices: ['mom', 'cat', 'pup'] },
        { q: 'What does the pup sit in next?', line: 'The pup sits in a pot.', choices: ['pot', 'cup', 'top'] }],
      song: [['An octopus opens an orange pot, (/o/, /o/!)', 'otter'], ['A dog digs dirt in a dotty spot, (/d/, /d/!)', 'pup'],
        ['A crab claps cups, clap, clap, a lot, (/k/, /k/!)', 'crab'], ['Up pops an umbrella, up on top! (/u/, /u/!)', 'umbrella'],
        ['Hop on the rocket, muddy puddle, (/o/! /u/! /d/!)', 'mud'], ['Picnic in a bucket, what a muddle! (/k/!)', ''], ['/o/, /d/, /k/, /u/, hop, hop, hop! (hop, hop!)', 'up']] },
    { n: 4, g: 'g4', label: 'g b e k', storyTitle: 'A Bug in Bed', keyword: 'goat, ball, elephant, kite',
      blurb: 'Four new letters, g b e k, and Ben and a big bug.',
      trail: 'hill', path: { edge: '#2f5d1e', fill: '#fdf3d0', dash: '#e5533d' },
      meet: [
        LETTER('g', 'Goat', 'g_gogo_goat.jpg', 'Back of your tongue. Voice on.', 'Lift the back of your tongue. Voice on.', 'Goats gulp green grapes!', AL + 'g1.webp', 'Gorillas gobble gumdrops!'),
        LETTER('b', 'Ball', 'b_bani_ball.jpg', 'Lips together. Pop, voice on.', 'Lips together, then pop. Voice on.', 'Bears bounce big beach balls!', 'img/f0allit/bears-beach-balls.webp', 'Bunnies bake banana bread!'),
        LETTER('e', 'Elephant', 'e_ellie_elephant.jpg', 'Smile a little. Jaw drops.', 'Smile a little and drop your jaw.', 'Elephants enter the elevator!', ST + 'allit-e-elephants.jpg', 'Elves exercise with eggs!'),
        LETTER('k', 'Kite', 'k_kiko_kite.jpg', 'Back of your tongue. Click.', 'Lift the back of your tongue. Click.', 'Kangaroos kick kites!', AL + 'k1.webp', 'Koalas kiss kittens!')
      ],
      yesno: ['b', [['bag', 1], ['dog', 0], ['bed', 1], ['kite', 0], ['bug', 1], ['egg', 0], ['bat', 1], ['goat', 0]]],
      pick: [R('g', ['goat', 'bed', 'kite']), R('b', ['bug', 'egg', 'dog']), R('e', ['egg', 'key', 'bag']), R('k', ['kite', 'gift', 'bed']),
        R('g', ['gift', 'bat', 'elephant']), R('b', ['bat', 'kitten', 'goat']), R('e', ['elephant', 'bug', 'dog']), R('k', ['kitten', 'egg', 'bag'])],
      bellWords: ['bag', 'bug', 'bed', 'pig', 'dog', 'pen', 'ten', 'bat', 'mug', 'egg', 'sun', 'Ben'],
      build: ['bag', 'bug', 'bed', 'pig', 'dog', 'pen', 'ten', 'bat', 'mug'], onsets: ['b', 'p', 'd', 't', 'm', 'g'], rests: ['ag', 'ug', 'ed', 'ig', 'og', 'en', 'at'],
      picsList: ['bag', 'bug', 'bed', 'pig', 'dog', 'ten', 'bat', 'mug'],
      swaps: [SW('bug', 'mug', 'Change b to m.'), SW('mug', 'bug', 'Change m to b.'), SW('pen', 'ten', 'Change p to t.'), SW('ten', 'pen', 'Change t to p.'),
        SW('bat', 'cat', 'Change b to c.'), SW('cat', 'bat', 'Change c to b.'), SW('dot', 'cot', 'Change d to c.')],
      fsort: [['goat', 'g'], ['bag', 'b'], ['egg', 'e'], ['kite', 'k'], ['gift', 'g'], ['bed', 'b'], ['elephant', 'e'], ['key', 'k']],
      sentences: [['Ben is in bed.', 'bed', 1], ['A big bug is in the bed.', 'bug', 2], ['Ben gets up.', 'gets', 3], ['Ben and the bug sit in the sun.', 'sun', 4], ['Get the bag, Ben!', 'bag', 'img/sentpics/u04_bag.webp'], 'Ten pigs sit in a pen.'],
      heart: ['the', 'is'], newWords: ['ben'], extraPics: ['ben', 'goat', 'kitten', 'key', 'gift', 'elephant'],
      story: ['Ben is in bed.', 'A big bug is in the bed, on Ben!', 'Ben gets up. The bug gets up!', 'Ben and the bug sit in the sun. Fun!'],
      ask: [{ q: 'Who is in bed?', line: 'Ben is in bed.', choices: ['Ben', 'bug', 'dog'] },
        { q: 'What is in the bed?', line: 'A big bug is in the bed, on Ben!', choices: ['bug', 'pig', 'egg'] },
        { q: 'Where do Ben and the bug sit?', line: 'Ben and the bug sit in the sun. Fun!', choices: ['sun', 'bed', 'bag'] }],
      song: [['A goat at the gate gulps a great green grape, (/g/, /g/!)', 'goat'], ['A bat with a ball bounces back into shape, (/b/, /b/!)', 'bat'],
        ['An elephant exits the elevator door, (/e/, /e/!)', 'elephant'], ['A kid flies a kite and she kicks for more! (/k/, /k/!)', 'kite'],
        ['Wiggle, wiggle, bubble, bubble, (/g/! /b/!)', 'bug'], ['Seven silly monkeys in a muddle! (/e/! /k/!)', ''], ['/g/, /b/, /e/, /k/, yee-haw, double! (yee-haw!)', 'egg']] },
    { n: 5, g: 'g5', label: 'h r l w', storyTitle: 'The Red Wig', keyword: 'hat, robin, lily, wave',
      blurb: 'Four new letters, h r l w, and a hen with a red wig.',
      trail: 'pond', path: { edge: '#6b3f1d', fill: '#fff6e0', dash: '#3fa7c9' },
      meet: [
        LETTER('h', 'Hat', 'h_hana_hat.jpg', 'Open wide. Puff of air.', 'Open your mouth and push out a little puff of air.', 'Hippos hop on hot hills!', AL + 'h1.webp', 'Hens hum and do the hula!'),
        LETTER('r', 'Robin', 'r_ruri_robin.jpg', 'Round lips. Growl a little.', 'Round your lips and growl like a little motor.', 'Robins race round red rocks!', AL + 'r1.webp', 'Rabbits ride rafts in the rain!'),
        LETTER('l', 'Lily', 'l_lili_lily.jpg', 'Tongue up. Sing it.', 'Put your tongue up behind your teeth and sing it.', 'Lizards lick lime lollipops!', AL + 'l1.webp', 'Lazy lions lounge on logs!'),
        LETTER('w', 'Wave', 'w_wawa_wave.jpg', 'Round lips. Little kiss.', 'Make round lips, like a little kiss.', 'Walruses wiggle and wave!', AL + 'w1.webp', 'Worms wear wild wigs!')
      ],
      yesno: ['h', [['hat', 1], ['rat', 0], ['hen', 1], ['log', 0], ['hut', 1], ['wig', 0], ['hill', 1], ['web', 0]]],
      pick: [R('h', ['hat', 'rug', 'log']), R('r', ['rat', 'wig', 'leg']), R('l', ['log', 'hen', 'web']), R('w', ['wig', 'lid', 'hut']),
        R('h', ['hen', 'robin', 'lemon']), R('r', ['robin', 'worm', 'hat']), R('l', ['lemon', 'hill', 'wig']), R('w', ['worm', 'rain', 'hen'])],
      bellWords: ['hat', 'hen', 'rat', 'rug', 'log', 'leg', 'lid', 'wig', 'web', 'hut', 'hug', 'wind'],
      build: ['hat', 'hen', 'rat', 'rug', 'log', 'leg', 'lid', 'wig', 'web', 'hut'], onsets: ['h', 'r', 'l', 'w', 'b', 'm'], rests: ['at', 'en', 'ug', 'og', 'eg', 'id', 'ig', 'eb', 'ut'],
      picsList: ['hat', 'hen', 'rat', 'rug', 'log', 'leg', 'lid', 'wig'],
      swaps: [SW('hat', 'rat', 'Change h to r.'), SW('rat', 'mat', 'Change r to m.'), SW('wig', 'pig', 'Change w to p.'),
        SW('hen', 'pen', 'Change h to p.'), SW('rug', 'hug', 'Change r to h.'), SW('log', 'dog', 'Change l to d.'), SW('hug', 'mug', 'Change h to m.')],
      fsort: [['hat', 'h'], ['rat', 'r'], ['log', 'l'], ['wig', 'w'], ['hen', 'h'], ['rug', 'r'], ['leg', 'l'], ['web', 'w']],
      sentences: [['A hen got a red wig.', 'wig', 1], ['The wind lifts the wig!', 'wind', 2], ['The wig lands on a big rat.', 'rat', 3], ['The rat hops and runs.', 'hops', 4], ['Hug the hen!', 'hen', 'img/sentpics/u05_hug.webp'], 'A hen is in a hut.'],
      heart: ['the', 'is'], newWords: [], extraPics: ['robin', 'lemon', 'worm', 'rain', 'hill'],
      story: ['A hen got a red wig.', 'The wind lifts the wig!', 'The wig lands on a big rat.', 'The rat hops and runs. Run, rat, run!'],
      ask: [{ q: 'Who got a red wig?', line: 'A hen got a red wig.', choices: ['hen', 'rat', 'dog'] },
        { q: 'What lifts the wig?', line: 'The wind lifts the wig!', choices: ['wind', 'hen', 'log'] },
        { q: 'Who does the wig land on?', line: 'The wig lands on a big rat.', choices: ['rat', 'hen', 'hut'] }],
      song: [['A hen in a hat hops high on a hill, (/h/, /h/!)', 'hen'], ['A robin runs round and she cannot keep still, (/r/, /r/!)', 'robin'],
        ['A lazy lamb licks a lollipop, still! (/l/, /l/!)', ''], ['A wave washes in with a whoosh and a spill! (/w/, /w/!)', ''],
        ['Ahead! A carrot! A yellow balloon! (/h/! /r/! /l/!)', ''], ['Away, away, it is up past the moon! (/w/, /w/!)', 'wind'], ['/h/, /r/, /l/, /w/, sing it with a spoon! (ding, ding!)', 'wig']] },
    { n: 6, g: 'g6', label: 'j y x q', storyTitle: 'Six Jams in a Box', keyword: 'jellyfish, yam, box, quail',
      blurb: 'Four new letters, j y x q, and a yak, a fox and lots of jam.',
      trail: 'arch', path: { edge: '#4b2a6b', fill: '#fbefff', dash: '#ff7eb6' },
      meet: [
        LETTER('j', 'Jellyfish', 'j_jojo_jellyfish.jpg', 'Lips out. Voice on.', 'Push your lips out a little. Voice on.', 'Jellyfish jiggle by the jam jar!', ST + 'allit-j-jam.jpg', 'Jaguars jump and juggle jellybeans!'),
        LETTER('y', 'Yam', 'y_yumi_purple_yam.jpg', 'Smile. Tongue up high.', 'Smile and lift your tongue up high.', 'Yaks yank yummy yams!', ST + 'allit-y-yams.jpg', 'Yaks yawn in yellow yarn!'),
        LETTER('x', 'Box', 'x_box.jpg', 'Click, then hiss.', 'Click the back of your tongue, then hiss. It sounds like the end of box.', 'A fox fixes six boxes!', ST + 'allit-x-fox.jpg', 'A fox and an ox mix six snacks!'),
        LETTER('q', 'Quail', 'q_quinn_quail.jpg', 'Click, then round lips.', 'Click the back of your tongue, then round your lips. q and u go together.', 'A quail quietly quilts!', ST + 'allit-q-quail.jpg', 'The queen quacks quickly!')
      ],
      yesno: ['j', [['jam', 1], ['yak', 0], ['jet', 1], ['fox', 0], ['jug', 1], ['quilt', 0], ['jog', 1], ['yam', 0]]],
      pick: [R('j', ['jam', 'yak', 'queen']), R('y', ['yak', 'jet', 'fox']), R('q', ['quilt', 'jug', 'yam']), R('j', ['jet', 'yo-yo', 'box']),
        R('y', ['yam', 'queen', 'jug']), R('q', ['queen', 'jog', 'yak']), R('j', ['jug', 'six', 'yo-yo']), R('y', ['yo-yo', 'jam', 'quilt'])],
      bellWords: ['jam', 'jet', 'jug', 'jog', 'yam', 'yak', 'fox', 'box', 'six', 'ox', 'quilt', 'mug'],
      build: ['jam', 'jet', 'jug', 'jog', 'yam', 'yak', 'fox', 'box', 'six', 'quilt'], onsets: ['j', 'y', 'f', 'b', 's', 'm'], rests: ['am', 'et', 'ug', 'og', 'ak', 'ox', 'ix', 'ilt'],
      picsList: ['jam', 'jet', 'jug', 'yam', 'yak', 'fox', 'box', 'six'],
      swaps: [SW('jam', 'yam', 'Change j to y.'), SW('yam', 'jam', 'Change y to j.'), SW('box', 'fox', 'Change b to f.'), SW('box', 'ox', 'Take off b.'),
        SW('jet', 'net', 'Change j to n.'), SW('jug', 'mug', 'Change j to m.'), SW('jog', 'log', 'Change j to l.')],
      fsort: [['jam', 'j'], ['yak', 'y'], ['quilt', 'q'], ['jet', 'j'], ['yo-yo', 'y'], ['queen', 'q'], ['jug', 'j'], ['yam', 'y']], bins: ['j', 'y', 'q'],
      sentences: [['A yak got a big box.', 'box', 1], ['A box has six jams!', 'six', 2], ['A fox and a yak mix the jam.', 'fox', 3], ['The fox and the yak get jam on a quilt.', 'quilt', 4], ['The fox can jog.', 'fox', 'img/sentpics/u06_jog.webp'], 'Mix the jam in a jug.'],
      heart: ['the', 'is'], newWords: [], extraPics: ['yo-yo', 'queen', 'net', 'log'],
      story: ['A yak got a big box.', 'Is it jam? Yes! It is six jams!', 'A fox and a yak mix the jam.', 'Yum! The fox and the yak get jam on a quilt!'],
      ask: [{ q: 'Who got a big box?', line: 'A yak got a big box.', choices: ['yak', 'fox', 'jet'] },
        { q: 'How many jams are in the box?', line: 'Is it jam? Yes! It is six jams!', choices: ['six', 'ten', 'jug'] },
        { q: 'Where do they get jam?', line: 'Yum! The fox and the yak get jam on a quilt!', choices: ['quilt', 'box', 'jug'] }],
      song: [['A jellyfish jiggles in a jar of jam, (/j/, /j/!)', 'jam'], ['A yak yanks a yo-yo and yells, "Yum, yam!" (/y/, /y/!)', 'yak'],
        ['A fox in a box mixes six little snacks, (/ks/, /ks/!)', 'fox'], ['A quail quits her quilt, then she quickly comes back! (/kw/, /kw/!)', 'quilt'],
        ['Banjo! Kayak! Taxi! Squeak! (/j/! /y/! /ks/! /kw/!)', ''], ['Pajamas on a yo-yo, cheek to cheek!', 'yo-yo'], ['/j/, /y/, /ks/, /kw/, see you next week! (snap, snap!)', 'box']] },
    { n: 7, g: 'g7', label: 'v z', storyTitle: 'Viv and the Zigzag Van', keyword: 'vine, zigzag cloud',
      blurb: 'The last two letters, v and z, and a zigzag ride with Viv the vet.',
      trail: 'zed', path: { edge: '#2e5a2a', fill: '#fffbe6', dash: '#8e5cd9' },
      meet: [
        LETTER('v', 'Vine', 'v_vida_vine.jpg', 'Top teeth on your lip. Voice on.', 'Top teeth on your bottom lip. Voice on.', 'Vines cover the vet van!', ST + 'allit-v-van.jpg', 'Vultures in vests vacuum!'),
        LETTER('z', 'Zigzag cloud', 'z_zuzu_zigzag_cloud.jpg', 'Teeth together. Buzz.', 'Teeth together. Buzz like a bee.', 'Zip! Zap! A bee zigzags!', ST + 'allit-z-zigzag.jpg', 'Zebras zoom on a zipline!')
      ],
      yesno: ['z', [['zip', 1], ['van', 0], ['zebra', 1], ['vet', 0], ['zero', 1], ['fox', 0], ['zigzag', 1], ['web', 0]]],
      pick: [R('v', ['van', 'zip', 'box']), R('z', ['zebra', 'vest', 'hen']), R('v', ['vet', 'zero', 'jam']), R('z', ['zip', 'volcano', 'yak']),
        R('v', ['vest', 'zigzag', 'web']), R('z', ['zero', 'van', 'quilt']), R('v', ['volcano', 'zap', 'jug']), R('z', ['zap', 'violin', 'fox'])],
      bellWords: ['van', 'vet', 'vest', 'zip', 'zap', 'zigzag', 'fox', 'jam', 'web', 'hill', 'sun', 'Viv'],
      build: ['van', 'vet', 'vest', 'zip', 'zap', 'fox', 'jam', 'web'], onsets: ['v', 'z', 'f', 'j', 'w', 'b', 'm'], rests: ['an', 'et', 'est', 'ip', 'ap', 'ox', 'am', 'eb'],
      picsList: ['van', 'vet', 'vest', 'zip', 'zap', 'fox', 'jam', 'web'],
      swaps: [SW('vet', 'net', 'Change v to n.'), SW('van', 'fan', 'Change v to f.'), SW('vest', 'nest', 'Change v to n.'), SW('zip', 'sip', 'Change z to s.'),
        SW('zap', 'map', 'Change z to m.'), SW('vet', 'jet', 'Change v to j.'), SW('zap', 'nap', 'Change z to n.')],
      fsort: [['van', 'v'], ['zip', 'z'], ['vet', 'v'], ['zebra', 'z'], ['vest', 'v'], ['zero', 'z'], ['volcano', 'v'], ['zigzag', 'z']],
      sentences: [['Viv the vet has a big van.', 'van', 1], ['The van zigzags up a hill.', 'hill', 2], ['A yak, a fox and a hen get in the van.', 'fox', 3], ['Viv and the pets nap in the sun.', 'sun', 4], ['Zip up the vest!', 'vest', 'img/sentpics/u07_vest.webp'], 'A vet can fix a pup.'],
      heart: ['the', 'is'], newWords: ['viv'], extraPics: ['viv', 'volcano', 'violin', 'zebra', 'zero', 'yak', 'hen'],
      story: ['Viv the vet has a big van.', 'Zip! Zap! The van zigzags up a hill.', 'A yak, a fox and a hen get in the van.', 'The van stops. Viv and the pets nap in the sun!'],
      ask: [{ q: 'Who has a big van?', line: 'Viv the vet has a big van.', choices: ['Viv', 'fox', 'yak'] },
        { q: 'What zigzags up a hill?', line: 'Zip! Zap! The van zigzags up a hill.', choices: ['van', 'jet', 'bed'] },
        { q: 'Who gets in the van?', line: 'A yak, a fox and a hen get in the van.', choices: ['yak', 'pig', 'cat'] }],
      song: [['A vine wraps a van at the very busy vet, (/v/, /v/!)', 'van'], ['Violets on the van, the very best yet! (/v/, /v/!)', 'violin'],
        ['A zigzag cloud zips across the zoo, (/z/, /z/!)', 'zigzag'], ['A zebra on a zipline says, "Zoom! Zoom to you!" (/z/, /z/!)', 'zebra'],
        ['Seven lizards in a river, dizzy, buzzy, fizz! (/v/! /z/!)', ''], ['A puzzle in the oven? What a silly quiz!', ''], ['/v/ and /z/, now you know how it is! (bzzz!)', 'zap']] },
  ];
  const BUILT = [2, 3, 4, 5, 6, 7];

  function teamLesson(S) {
    const key = 'u0' + S.n;
    const words = [].concat(S.bellWords, S.build, S.picsList, S.extraPics, S.fsort.map((x) => x[0]), S.yesno[1].map((x) => x[0]),
      [].concat.apply([], S.pick.map((r) => r.choices)), [].concat.apply([], S.swaps.map((s) => [s.from, s.to])), [].concat.apply([], S.ask.map((q) => q.choices)),
      S.song.map((l) => l[1]).filter(Boolean));
    const pics = {};
    words.forEach((w) => { const k = String(w).toLowerCase(); if (!pics[k]) pics[k] = picOf(k); });
    const lettersNow = S.meet.map((m) => m.id);
    return {
      key: key, n: String(S.n), unit: 0, name: 'Team ' + S.n + ': ' + S.label, cardTitle: 'Team ' + S.n, mapTitle: 'Team ' + S.n + ' \u00b7 ' + S.label,
      storyTitle: S.storyTitle, blurb: S.blurb, focus: [], focusKind: 'letters', vowels: 'aeiou', label: S.label, keyword: S.keyword,
      stops: LESSON.stops, fmeet: S.meet, buildN: 6, picsN: 7, fillN: 5,
      pa: [
        { type: 'yesno', title: 'First sound: /' + S.yesno[0] + '/', label: '/' + S.yesno[0] + '/', pre: 'Does it start with ', post: '?', line: 'Does it start with this sound?',
          get clip() { return (window.IR && IR.voice && IR.voice.phonemeSrc(S.yesno[0])) || ''; }, items: yes(S.yesno[1]) },
        { type: 'pick', title: 'Find the first sound', prompt: 'Tap the picture that starts like that.', line: 'Tap the picture that starts with this sound.', rounds: S.pick }
      ],
      bellWords: S.bellWords, build: builds(S.build, S.onsets, S.rests), picsList: S.picsList, chains: [], swaps: S.swaps,
      fsort: S.fsort.map((x) => ({ word: x[0], bin: x[1] })), bins: (S.bins || lettersNow).map((id) => ({ id: id, label: id })),
      sortPrompt: 'Tap the letter it starts with.', sort: [], fishLabel: '', fishYes: [], fishNo: [],
      sentences: S.sentences.map((x) => { const o = SENT(x); if (o.page) o.img = 'img/f0' + S.n + '_p0' + o.page + '.webp'; return o; }), heart: S.heart.map((w) => ({ w: w })), newWords: S.newWords, pics: pics,
      practice: SOUNDS.map((id) => ({ id: 'f' + id, title: OLD_TITLE[id], href: '#/foundation/letters/' + S.g + '/play/' + id })),
      story: S.story.map((t, i) => PG(S.n, i + 1, t)),
      theme: {
        wide: 'img/f0' + S.n + '-trail-wide.webp', phone: 'img/f0' + S.n + '-trail-phone.webp',
        cheer: 'img/f0' + S.n + '-cheer.webp', cheerPhone: 'img/f0' + S.n + '-cheer-phone.webp',
        trail: S.trail, path: S.path,
        frillWide: null, frillPhone: null, scenery: [], intro: 'Team ' + S.n + '. ' + S.label.split(' ').join(', ') + '. Tap Start.'
      }
    };
  }
  const TEAM_LESSONS = TEAM_SPECS.filter((S) => BUILT.indexOf(S.n) >= 0).map((S) => ({ S: S, L: teamLesson(S) }));
  const KIND2 = {}, ASK2 = {}, SONG2 = {}, TEACH2 = {};
  TEAM_LESSONS.forEach(({ S, L }) => {
    const k = L.key;
    KIND2[k] = S.label;
    ASK2[k] = S.ask.map((q) => Object.assign({ answer: q.choices[0] }, q));
    const pics = {};
    S.song.forEach((l) => { if (l[1]) pics[l[1]] = { src: L.pics[l[1]], alt: l[1] }; });
    SONG2[k] = {
      src: null, cutEnd: null, title: 'The ' + S.label + ' Song',
      cover: { src: TEAM_ART[S.g], alt: 'The Team ' + S.n + ' letter creatures together: ' + S.meet.map((m) => m.name).join(', ') },
      letters: S.meet.map((m) => m.id), pics: pics,
      lyrics: S.song.map((l, i) => ({ text: l[0], at: i * 4, pics: l[1] ? [l[1]] : [] })),
      marks: () => null
    };
    TEACH2[k] = { slides: SLIDES(S.g), files: [{ title: 'Team ' + S.n + ' daily practice sheets', href: 'foundation/printables/Team' + S.n + '_Quick_Sounds.pdf' }],
      days: [{ label: 'Day 1' }, { label: 'Day 2' }, { label: 'Day 3' }, { label: 'Bonus Practice' }] };
    S.meet.forEach((m) => { SPOKEN.push(m.say, m.funny, m.tipLine, 'Little ' + m.id + '.', 'Big ' + m.id.toUpperCase() + '.'); m.lines.forEach((ln) => SPOKEN.push(ln.text)); });
    S.sentences.forEach((x) => SPOKEN.push(Array.isArray(x) ? x[0] : x));
    L.swaps.forEach((s) => SPOKEN.push(s.line));
    Object.keys(L.pics).forEach((w) => SPOKEN.push(w));
  });

  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
    units: { 0: { name: 'Learn the letters', sounds: 'a \u00b7 m \u00b7 s \u00b7 t' } },
    lessons: [LESSON].concat(TEAM_LESSONS.map((x) => x.L)),
    themes: {
      0: {
        unit: 0, kicker: 'Foundations', name: 'Learn the letters', sounds: 'Seven teams, 26 letters',
        bell: '#8cc63f', bellDark: '#4f7d1c', bellSoft: '#eaf5d6', bellName: 'sprout', shape: 'bell',
        bellImg: 'img/f0-bell.webp', opening: 'img/f0-hero.webp',
        openingAlt: 'Zip and Frill sit under the banyan with four friendly letter creatures, a, m, s and t, and lime sprout bells hang in the branches.',
        wide: 'img/f0-trail-wide.webp', phone: 'img/f0-trail-phone.webp', cheer: 'img/f0-cheer.webp', cheerPhone: 'img/f0-cheer-phone.webp',
        path: { edge: '#5b3a1e', fill: '#f4dfae', dash: '#8cc63f' }, scenery: [], trail: 'eloop',
        wideP: [[14, 70], [30, 70], [46, 70], [62, 66], [60, 55], [44, 50], [24, 53], [8, 64], [14, 82], [40, 91]],
        phoneP: [[24, 72], [50, 73], [78, 71], [84, 58], [60, 49], [32, 50], [12, 62], [16, 82], [46, 91], [80, 89]],
        frillWide: [74, 34, 98, 82], frillPhone: [66, 16, 98, 46],
        stopNames: { meet: 'Meet the letters' },
        intro: 'Foundations. Learn the letters. Tap Start.'
      }
    },
    kind: Object.assign({ u01: 'your first' }, KIND2),
    ask: {
      u01: [
        { q: 'Who sat at a mat?', line: 'Sam sat at a mat.', choices: ['Sam', 'Tam', 'mat'], answer: 'Sam' },
        { q: 'Who sat at a mat next?', line: 'Tam sat at a mat.', choices: ['Tam', 'Sam', 'sat'], answer: 'Tam' },
        { q: 'What did Sam and Tam sit at?', line: 'Mats, mats, mats!', choices: ['mats', 'sat', 'am'], answer: 'mats' }
      ],
      ...ASK2
    },
    songs: {
      u01: {
        src: 'audio/songs/u01.mp3', cutEnd: null, title: 'The a m s t Song',
        letters: ['a', 'm', 's', 't'],
        pics: {
          ant: { src: PICS.ant, alt: 'ant' }, apple: { src: PICS.apple, alt: 'apple' },
          map: { src: 'img/u1pics/map.webp', alt: 'map' }, monkey: { src: PICS.monkey, alt: 'monkey' },
          sun: { src: PICS.sun, alt: 'sun' }, snake: { src: PICS.snake, alt: 'snake' },
          top: { src: PICS.top, alt: 'top' }, turtle: { src: PICS.turtle, alt: 'turtle' }
        },
        lyrics: [
          { text: 'A says /a/! (/a/!)', at: 1.20, pics: [] },
          { text: 'M says /m/! (/m/!)', at: 3.60, pics: [] },
          { text: 'S says /s/! (/s/!)', at: 5.95, pics: [] },
          { text: 'T says /t/! (/t/!)', at: 8.40, pics: [] },
          { text: '/a/, /a/, ant! (/a/, /a/, ant!)', at: 10.75, pics: ['ant'] },
          { text: '/a/, /a/, apple! (/a/, /a/, apple!)', at: 13.20, pics: ['apple'] },
          { text: '/m/, /m/, map! (/m/, /m/, map!)', at: 16.15, pics: ['map'] },
          { text: '/m/, /m/, monkey! (/m/, /m/, monkey!)', at: 18.00, pics: ['monkey'] },
          { text: 'A says /a/! (/a/!)', at: 21.00, pics: [] },
          { text: 'M says /m/! (/m/!)', at: 23.40, pics: [] },
          { text: 'S says /s/! (/s/!)', at: 25.15, pics: [] },
          { text: 'T says /t/! (/t/!)', at: 27.00, pics: [] },
          { text: '/s/, /s/, sun! (/s/, /s/, sun!)', at: 29.40, pics: ['sun'] },
          { text: '/s/, /s/, snake! (/s/, /s/, snake!)', at: 31.80, pics: ['snake'] },
          { text: '/t/, /t/, top! (/t/, /t/, top!)', at: 34.20, pics: ['top'] },
          { text: '/t/, /t/, turtle! (/t/, /t/, turtle!)', at: 36.55, pics: ['turtle'] },
          { text: '/a/, /m/, /s/, /t/!', at: 39.50, pics: [] },
          { text: 'Now you know them!', at: 43.80, pics: [] },
          { text: 'Yee-haw!', at: 46.74, pics: [] }
        ],
        marks: () => null
      },
      ...SONG2,
      u02: {
        src: 'audio/songs/u02.mp3', cutEnd: null, title: 'Cowabunga',
        letters: ['p', 'f', 'i', 'n'],
        pics: {
          pig: { src: 'img/u1pics/pig.webp', alt: 'pig' }, pin: { src: 'foundation/img/story/single-pin.jpg', alt: 'pin' },
          pan: { src: 'foundation/img/story/single-pan.jpg', alt: 'pan' }, fish: { src: 'img/u3pics/fish.webp', alt: 'fish' },
          insect: { src: 'img/f0pics/insect.webp', alt: 'insect' }, inchworm: { src: 'img/u9pics/worm.webp', alt: 'inchworm' },
          nest: { src: 'img/u2pics/nest.webp', alt: 'nest' }, newt: { src: 'img/f0pics/newt.webp', alt: 'newt' }
        },
        lyrics: [
          { text: 'P says /p/! (/p/!)', at: 2.98, pics: [] },
          { text: 'F says /f/! (/f/!)', at: 4.30, pics: [] },
          { text: 'I says /i/! (/i/!)', at: 7.32, pics: [] },
          { text: 'N says /n/! (/n/!)', at: 9.00, pics: [] },
          { text: '/p/, /p/, pig! (/p/, /p/, pig!)', at: 10.98, pics: ['pig'] },
          { text: '/p/, /p/, pin!', at: 12.22, pics: ['pin'] },
          { text: '/p/, /p/, pan!', at: 13.02, pics: ['pan'] },
          { text: '/f/, /f/, fish! (/f/, /f/, fish!)', at: 15.00, pics: ['fish'] },
          { text: 'P says /p/! (/p/!)', at: 16.78, pics: [] },
          { text: 'F says /f/! (/f/!)', at: 18.12, pics: [] },
          { text: 'I says /i/! (/i/!)', at: 21.52, pics: [] },
          { text: 'N says /n/! (/n/!)', at: 23.45, pics: [] },
          { text: '/i/, /i/, insect! (/i/, /i/, insect!)', at: 25.24, pics: ['insect'] },
          { text: '/i/, /i/, inchworm! (/i/, /i/, inchworm!)', at: 28.80, pics: ['inchworm'] },
          { text: '/n/, /n/, nest! (/n/, /n/, nest!)', at: 32.25, pics: ['nest'] },
          { text: '/n/, /n/, newt! (/n/, /n/, newt!)', at: 35.75, pics: ['newt'] },
          { text: '/p/, /f/, /i/, /n/!', at: 39.05, pics: [] },
          { text: 'Now you know them!', at: 41.00, pics: [] },
          { text: 'Cowabunga!', at: 43.12, pics: [] }
        ],
        marks: () => null
      },
      u04: {
        src: 'audio/songs/u04.mp3', cutEnd: null, title: 'Gee Says Guh',
        letters: ['g', 'b', 'e', 'k'],
        pics: {
          goat: { src: 'img/f0pics/goat.webp', alt: 'goat' }, gift: { src: 'img/u2pics/gift.webp', alt: 'gift' },
          bag: { src: 'foundation/img/objects/bag.jpg', alt: 'bag' }, bed: { src: 'foundation/img/objects/bed.jpg', alt: 'bed' },
          egg: { src: 'img/f0pics/egg.webp', alt: 'egg' }, elephant: { src: 'foundation/img/story/allit-e-elephants.jpg', alt: 'elephant' },
          kite: { src: 'img/u5_c_kite.webp', alt: 'kite' }, king: { src: 'img/u4pics/king.webp', alt: 'king' }
        },
        lyrics: [
          { text: 'G says /g/! (/g/!)', at: 1.50, pics: [] },
          { text: 'B says /b/! (/b/!)', at: 2.85, pics: [] },
          { text: 'E says /e/! (/e/!)', at: 4.00, pics: [] },
          { text: 'K says /k/! (/k/!)', at: 5.56, pics: [] },
          { text: '/g/, /g/, goat! (/g/, /g/, goat!)', at: 6.70, pics: ['goat'] },
          { text: '/g/, /g/, gift! (/g/, /g/, gift!)', at: 9.26, pics: ['gift'] },
          { text: '/b/, /b/, bag! (/b/, /b/, bag!)', at: 11.74, pics: ['bag'] },
          { text: '/b/, /b/, bed! (/b/, /b/, bed!)', at: 14.50, pics: ['bed'] },
          { text: 'G says /g/! (/g/!)', at: 17.42, pics: [] },
          { text: 'B says /b/! (/b/!)', at: 18.74, pics: [] },
          { text: 'E says /e/! (/e/!)', at: 20.08, pics: [] },
          { text: 'K says /k/! (/k/!)', at: 21.38, pics: [] },
          { text: '/e/, /e/, egg! (/e/, /e/, egg!)', at: 22.60, pics: ['egg'] },
          { text: '/e/, /e/, elephant! (/e/, /e/, elephant!)', at: 25.20, pics: ['elephant'] },
          { text: '/k/, /k/, kite! (/k/, /k/, kite!)', at: 27.40, pics: ['kite'] },
          { text: '/k/, /k/, king! (/k/, /k/, king!)', at: 30.00, pics: ['king'] },
          { text: '/g/, /b/, /e/, /k/!', at: 33.08, pics: [] },
          { text: 'Now you know them!', at: 35.42, pics: [] },
          { text: 'Boom!', at: 37.10, pics: [] }
        ],
        marks: () => null
      },
      u05: {
        src: 'audio/songs/u05.mp3', cutEnd: null, title: 'Huff and Growl',
        letters: ['h', 'r', 'l', 'w'],
        pics: {
          hat: { src: 'foundation/img/objects/hat.jpg', alt: 'hat' }, hen: { src: 'foundation/img/objects/hen.jpg', alt: 'hen' },
          rat: { src: 'foundation/img/objects/rat.jpg', alt: 'rat' }, rug: { src: 'img/f0pics/rug.webp', alt: 'rug' },
          log: { src: 'foundation/img/objects/log.jpg', alt: 'log' }, leg: { src: 'img/f0pics/leg.webp', alt: 'leg' },
          wig: { src: 'img/f0pics/wig.webp', alt: 'wig' }, web: { src: 'foundation/img/objects/web.jpg', alt: 'web' }
        },
        lyrics: [
          { text: 'Snap your fingers, here we go!', at: 4.24, pics: [] },
          { text: 'H says /h/! (/h/!)', at: 8.28, pics: [] },
          { text: 'Like a puppy panting, /h/! (/h/!)', at: 9.92, pics: [] },
          { text: 'R says /r/! (/r/!)', at: 11.76, pics: [] },
          { text: 'Like a puppy growling, /r/! (/r/!)', at: 13.74, pics: [] },
          { text: 'L says /l/! (/l/!)', at: 15.68, pics: [] },
          { text: 'Tongue up top and sing it, /l/! (/l/!)', at: 17.60, pics: [] },
          { text: 'Double-u says /w/! (/w/!)', at: 19.48, pics: [] },
          { text: 'Make your lips go round, /w/! (/w/!)', at: 21.26, pics: [] },
          { text: '/h/, /h/, hat!', at: 23.14, pics: ['hat'] },
          { text: '/h/, /h/, hen!', at: 25.10, pics: ['hen'] },
          { text: '/r/, /r/, rat!', at: 27.10, pics: ['rat'] },
          { text: '/r/, /r/, rug!', at: 28.64, pics: ['rug'] },
          { text: '/l/, /l/, log!', at: 31.06, pics: ['log'] },
          { text: '/l/, /l/, leg!', at: 32.80, pics: ['leg'] },
          { text: '/w/, /w/, wig! (/w/, /w/, wig!)', at: 34.26, pics: ['wig'] },
          { text: '/w/, /w/, web! (/w/, /w/, web!)', at: 37.04, pics: ['web'] },
          { text: 'Shh, shh...', at: 42.18, pics: [] },
          { text: "What's the sound in rug? (/r/!)", at: 43.58, pics: ['rug'] },
          { text: "What's the sound in web? (/w/!)", at: 46.76, pics: ['web'] },
          { text: "What's the sound in hat? (/h/!)", at: 48.82, pics: ['hat'] },
          { text: "What's the sound in hat? (/h/!)", at: 50.66, pics: ['hat'] },
          { text: "What's the sound in log? (/l/!)", at: 52.88, pics: ['log'] },
          { text: '/h/, /r/, /l/, /w/!', at: 55.84, pics: [] },
          { text: 'Now you know them!', at: 59.58, pics: [] },
          { text: 'Take a bow!', at: 60.80, pics: [] }
        ],
        marks: () => null
      },
      u06: {
        src: 'audio/songs/u06.mp3', cutEnd: null, title: 'Jay Says Juh',
        letters: ['j', 'y', 'x', 'q'],
        pics: {
          box: { src: 'img/u6pics/boxes.webp', alt: 'box' },
          fox: { src: 'foundation/img/objects/fox.jpg', alt: 'fox' },
          jam: { src: 'foundation/img/objects/jam.jpg', alt: 'jam' },
          jet: { src: 'foundation/img/objects/jet.jpg', alt: 'jet' },
          queen: { src: 'img/f0pics/queen.webp', alt: 'queen' },
          quilt: { src: 'img/f0pics/quilt.webp', alt: 'quilt' },
          six: { src: 'foundation/img/objects/six.jpg', alt: 'six' },
          yak: { src: 'foundation/img/objects/yak.jpg', alt: 'yak' },
          yoyo: { src: 'img/f0pics/yo-yo.webp', alt: 'yo-yo' }
        },
        lyrics: [
          { text: 'J says /j/! (/j/!)', at: 0.50, pics: [] },
          { text: 'Y says /y/! (/y/!)', at: 3.92, pics: [] },
          { text: 'X says /ks/! (/ks/!)', at: 7.70, pics: [] },
          { text: 'Q says /kw/! (/kw/!)', at: 11.14, pics: [] },
          { text: '/j/, /j/, jam! (/j/, /j/, jam!)', at: 15.50, pics: ['jam'] },
          { text: '/j/, /j/, jet! (/j/, /j/, jet!)', at: 19.60, pics: ['jet'] },
          { text: '/y/, /y/, yak! (/y/, /y/, yak!)', at: 22.00, pics: ['yak'] },
          { text: '/y/, /y/, yo-yo! (/y/, /y/, yo-yo!)', at: 25.00, pics: ['yoyo'] },
          { text: 'Fox! Hear the end? (/ks/!) fox, /ks/!', at: 27.80, pics: ['fox'] },
          { text: 'Box! Hear the end? (/ks/!) box, /ks/!', at: 30.80, pics: ['box'] },
          { text: 'Six! Hear the end? (/ks/!) six, /ks/!', at: 33.80, pics: ['six'] },
          { text: '/kw/, /kw/, queen! (/kw/, /kw/, queen!)', at: 37.30, pics: ['queen'] },
          { text: '/kw/, /kw/, quilt! (/kw/, /kw/, quilt!)', at: 41.80, pics: ['quilt'] },
          { text: '/j/, /y/, /ks/, /kw/!', at: 44.70, pics: [] },
          { text: 'Now you know them!', at: 46.58, pics: [] },
          { text: 'Whoa-oh!', at: 48.50, pics: [] }
        ],
        marks: () => null
      },
      u07: {
        src: 'audio/songs/u07.mp3', cutEnd: null, title: 'Vee and Zee',
        letters: ['v', 'z'],
        pics: {
          van: { src: picOf('van'), alt: 'van' },
          vet: { src: picOf('vet'), alt: 'vet' },
          vest: { src: picOf('vest'), alt: 'vest' },
          zip: { src: picOf('zip'), alt: 'zipper' },
          zebra: { src: picOf('zebra'), alt: 'zebra' },
          zigzag: { src: picOf('zigzag'), alt: 'zigzag' }
        },
        lyrics: [
          { text: 'Two last letters, hey hey hey!', at: 5.50, pics: [] },
          { text: 'Vee and Zee come out to play!', at: 9.75, pics: [] },
          { text: 'Vee starts van! (v-v-van!)', at: 12.86, pics: ['van'] },
          { text: 'Top teeth on your lip! (v-v-van!)', at: 14.80, pics: ['van'] },
          { text: 'Zee says zzz! (zzz!)', at: 16.96, pics: [] },
          { text: 'Buzz like a bee, zzz! (zzz!)', at: 19.00, pics: [] },
          { text: 'v-v-van! (v-v-van!)', at: 21.50, pics: ['van'] },
          { text: 'v-v-vet! (v-v-vet!)', at: 23.50, pics: ['vet'] },
          { text: 'v-v-vest! (v-v-vest!)', at: 25.50, pics: ['vest'] },
          { text: 'Feel your lip go buzz, you bet!', at: 27.25, pics: [] },
          { text: 'zzz, zzz, zip! (zzz, zzz, zip!)', at: 29.50, pics: ['zip'] },
          { text: 'zzz, zzz, zebra! (zzz, zzz, zebra!)', at: 31.98, pics: ['zebra'] },
          { text: 'zzz, zzz, zigzag! (zzz, zzz, zigzag!)', at: 34.20, pics: ['zigzag'] },
          { text: 'Teeth together, buzz along!', at: 35.84, pics: [] },
          { text: 'Van! Say the start! (v-v-van!)', at: 37.88, pics: ['van'] },
          { text: 'Zip! Say the start! (zzz-zip!)', at: 40.08, pics: ['zip'] },
          { text: 'Vet! Say the start! (v-v-vet!)', at: 41.94, pics: ['vet'] },
          { text: 'Zebra! Say the start! (zzz-zebra!)', at: 44.16, pics: ['zebra'] },
          { text: 'v-v-van, zzz-zip, v-v-vet, zzz-zoom!', at: 54.25, pics: ['van', 'zip', 'vet'] },
          { text: 'Now you know them! Yeah!', at: 58.80, pics: [] }
        ],
        marks: () => null
      }
    },
    review: '#/u0/u01/practice',
    spoken: SPOKEN,
    teach: {
      hub: {
        slides: '',
        files: TEAMS.map((t, i) => ({ title: 'Team ' + (i + 1) + ' daily practice sheets', href: 'foundation/printables/Team' + (i + 1) + '_Quick_Sounds.pdf' }))
      },
      u01: { slides: SLIDES('g1'), files: [{ title: 'Team 1 daily practice sheets', href: 'foundation/printables/Team1_Quick_Sounds.pdf' }], days: [{ label: 'Day 1' }, { label: 'Day 2' }, { label: 'Day 3' }, { label: 'Bonus Practice' }] },
      ...TEACH2
    },
    /* The landing: seven team cards. A team with a trail opens it; a team still being built opens its older page. */
    landing(cfg, kit) {
      const soon = kit.soundOff();
      cfg.sounds = 'Seven teams, 26 letters' + (soon ? ' \u00b7 Sound coming soon' : '');
      cfg.lessons = TEAMS.map((t, i) => {
        const n = i + 1;
        const Ln = kit.lessonOf('u0' + n);
        const own = !!Ln;
        return {
          n: String(n), key: own ? Ln.key : 'team' + n, title: 'Team ' + n, note: t[1].split(' ').join(' \u00b7 '),
          href: own ? '#/u0/' + Ln.key : '#/foundation/letters/' + t[0], art: TEAM_ART[t[0]],
          pages: own ? Ln.story.map((p) => p.img) : [], done: own ? kit.gemsOf(Ln).length : 0, total: own ? kit.total : 0,
          slides: SLIDES(t[0]), deckLabel: 'Team ' + n + ' \u00b7 ' + t[1]
        };
      });
      cfg.library = '#/u0/u01/story';
      cfg.review = '#/u0/u01/practice';
    }
  });
})();
