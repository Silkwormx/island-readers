/* Foundations "Learn the letters" (unit 0) on the gem trail (IR-35, Dec 2026). Same engine as Units 1 to 13: a landing with seven team cards,
   then a gem trail per team. Team 1 (a m s t) walks the e-loop; Teams 2 to 7 are built from TEAM_SPECS below, each with its own
   scenery and trail shape (a team not in BUILT yet keeps its older page, #/foundation/letters/gN). Loaded before js/gemtrail.js.
   Meet pages: js/foundation/trail.js.
   No teacher-role labels on any screen. Letter sounds are Justine's own recordings (audio/phonemes/<letter>.mp3, see recording-checklist). */
(function () {
  const FI = 'foundation/img/';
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
    { id: 'a', big: 'Aa', name: 'Apple', art: FI + 'letters/a_apple.jpg', mouth: FI + 'mouths/mouth_a.jpg', say: 'This is the letter a.', tip: 'Open wide. Voice on.', tipLine: 'Open your mouth wide.',
      lines: [
        { text: 'Ants add apples.', img: FI + 'story/allit-a-ants.jpg', say: 'audio/t1/frill_allit_a1.mp3' },
        { text: 'Alligators act angry.', img: FI + 'story/allit-a-alligators.jpg', say: 'audio/t1/frill_allit_a2.mp3' }] },
    { id: 'm', big: 'Mm', name: 'Manny the mangrove', art: FI + 'letters/m_manny_mangrove.jpg', mouth: FI + 'mouths/mouth_m.jpg', say: 'This is the letter m.', tip: 'Lips together. Hum.', tipLine: 'Lips together. Hum.',
      lines: [
        { text: 'Moles make mighty mud mountains.', img: FI + 'story/allit-m-moles.jpg', say: 'audio/t1/frill_allit_m1.mp3' },
        { text: 'Messy monkeys munch muffins.', img: FI + 'story/allit-m-monkeys.jpg', say: 'audio/t1/frill_allit_m2.mp3' }] },
    { id: 's', big: 'Ss', name: 'Sami the sea snake', art: FI + 'letters/s_sami_sea_snake.jpg', mouth: FI + 'mouths/mouth_s.jpg', say: 'This is the letter s.', tip: 'Teeth together. Hiss.', tipLine: 'Teeth together. Hiss like a snake.',
      lines: [
        { text: 'Snakes sell sandy socks.', img: FI + 'story/allit-s-snakes.jpg', say: 'audio/t1/frill_allit_s1.mp3' },
        { text: 'Silly seals sip soup.', img: FI + 'story/allit-s-seals.jpg', say: 'audio/t1/frill_allit_s2.mp3' }] },
    { id: 't', big: 'Tt', name: 'Tama the sea turtle', art: FI + 'letters/t_tama_sea_turtle.jpg', mouth: FI + 'mouths/mouth_t.jpg', say: 'This is the letter t.', tip: 'Tap your tongue. Short and quick.', tipLine: 'Tap your tongue. Short and quick.',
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
    stops: [
      { id: 'meet', name: 'Meet the letters', beats: ['fmeet'] },
      { id: 'song', name: 'Sing the song', beats: ['song', 'pa1', 'pa2'] },
      { id: 'build', name: 'Build a word' },
      { id: 'pics', name: 'Picture match' },
      { id: 'sort', name: 'First letter sort', beats: ['fsort'] },
      { id: 'chain', name: 'Swap a letter', beats: ['fchain'] },
      { id: 'story', name: 'Story' },
      { id: 'ask', name: 'Story questions' },
      { id: 'fill', name: 'Read and choose' }
    ],
    fmeet: MEET,
    /* Beginner support: more items than the later units (8 per ear game, 6 build, 7 picture match, 5 read and choose). */
    buildN: 6, picsN: 7, fillN: 5,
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
    bellWords: ['mat', 'sat', 'Sam', 'Tam', 'mats', 'am', 'at'],
    build: [
      { word: 'mat', a: 'm', b: 'at', altA: 's', altB: 'am' },
      { word: 'sat', a: 's', b: 'at', altA: 'm', altB: 'am' },
      { word: 'Sam', a: 'S', b: 'am', altA: 'T', altB: 'at' },
      { word: 'Tam', a: 'T', b: 'am', altA: 'S', altB: 'at' },
      { word: 'am', a: 'a', b: 'm', altA: 's', altB: 't' },
      { word: 'at', a: 'a', b: 't', altA: 'm', altB: 's' }
    ],
    picsList: ['mat', 'sat', 'Sam', 'Tam', 'mats', 'at', 'am'],
    chains: [],
    /* Swap a letter: every question and every answer has a picture. */
    swaps: [
      { from: 'mat', to: 'sat', line: 'Change m to s.' }, { from: 'sat', to: 'mat', line: 'Change s to m.' },
      { from: 'Sam', to: 'Tam', line: 'Change S to T.' }, { from: 'Tam', to: 'Sam', line: 'Change T to S.' },
      { from: 'am', to: 'at', line: 'Change m to t.' }, { from: 'at', to: 'am', line: 'Change t to m.' },
      { from: 'mat', to: 'mats', line: 'Add s.' }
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
      { text: 'Sam sat at a mat.', words: ['Sam', 'sat', 'at', 'a', 'mat.'] },
      { text: 'A mat at Tam.', words: ['A', 'mat', 'at', 'Tam.'] },
      { text: 'Mats, mats, mats!', words: ['Mats,', 'mats,', 'mats!'] },
      { text: 'Tam sat at mats.', words: ['Tam', 'sat', 'at', 'mats.'] },
      { text: 'Sat, Sam, sat!', words: ['Sat,', 'Sam,', 'sat!'] }
    ],
    heart: [], newWords: ['sam', 'tam'], pics: PICS,
    practice: SOUNDS.map((id) => ({ id: 'f' + id, title: OLD_TITLE[id], href: '#/foundation/letters/g1/play/' + id })),
    story: STORY
  };
  const TEAM_ART = { g1: 'img/f0-team1.webp', g2: 'img/f0-team2.webp', g3: 'img/f0-team3.webp', g4: 'img/f0-team4.webp', g5: 'img/f0-team5.webp', g6: 'img/f0-team6.webp', g7: 'img/f0-team7.webp' };
  const SLIDES = (g) => '#/foundation/slides/' + g;

  const SPOKEN = ['Foundations. Learn the letters.', 'Change one letter.', 'Tap the letter it starts with.'];
  MEET.forEach((m) => { SPOKEN.push(m.say, m.tipLine); });
  LESSON.swaps.forEach((s) => SPOKEN.push(s.line));
  LESSON.fsort.forEach((s) => SPOKEN.push(s.word));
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
    ink: 'img/u4pics/ink.webp', lemon: 'img/u7pics/lemon.webp', robot: 'img/u7pics/robot.webp', zero: 'img/u7pics/zero.webp', worm: 'img/u9pics/worm.webp',
    yarn: 'img/u9pics/yarn.webp', zipper: 'img/u9pics/zipper.webp', jar: 'img/u9pics/jar.webp', rain: 'img/u11pics/rain.webp', newt: 'img/u13pics/newt.webp',
    kite: 'img/u5_c_kite.webp', mat: FI + 'scenes/mat.jpg', box: FI + 'letters/x_box.jpg', dog: P0 + 'gus.webp'
  };
  const picOf = (w) => HAVE[w] || (P0 + w + '.webp');
  const LETTER = (id, name, art, tip, tipLine, l1, i1, l2) => ({
    id: id, big: id.toUpperCase() + id, name: name, art: FI + 'letters/' + art, mouth: FI + 'mouths/mouth_' + id + '.jpg',
    say: 'This is the letter ' + id + '.', tip: tip, tipLine: tipLine,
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
  const SENT = (t) => ({ text: t, words: Wd(t) });

  const TEAM_SPECS = [
    { n: 2, g: 'g2', label: 'p f i n', storyTitle: 'Pam in a Pit', keyword: 'pufferfish, fish, insect, noodle',
      blurb: 'Four new letters, p f i n, and Pam, Tim and Nan.',
      trail: 'wave', path: { edge: '#7a3b22', fill: '#ffe9cf', dash: '#f06292' },
      meet: [
        LETTER('p', 'Puku the pufferfish', 'p_puku_pufferfish.jpg', 'Lips together. Pop!', 'Lips together, then pop the air out.', 'Pink pigs pop purple pies!', ST + 'allit-p-pigs.jpg', 'Pandas pack pink presents!'),
        LETTER('f', 'Fumi the fish', 'f_fumi_fish.jpg', 'Top teeth on your lip. Blow.', 'Top teeth on your bottom lip. Blow.', 'Five funny fish flip fast fins!', ST + 'allit-f-fish.jpg', 'Frogs flip flapjacks fast!'),
        LETTER('i', 'Iggy the insect', 'i_iggy_insect.jpg', 'Small smile. Short and quick.', 'Make a small smile. Short and quick.', 'Itchy insects itch in igloos!', ST + 'allit-i-insects.jpg', 'Iguanas inch up!'),
        LETTER('n', 'Nobu the noodle', 'n_nobu_noodle.jpg', 'Tongue up. Hum through your nose.', 'Tongue up behind your teeth. Hum through your nose.', 'Nine neat newts nap near nests!', ST + 'allit-n-newts.jpg', 'Noisy narwhals nibble noodles!')
      ],
      yesno: ['p', [['pig', 1], ['fish', 0], ['pen', 1], ['nest', 0], ['pup', 1], ['fan', 0], ['pin', 1], ['ink', 0]]],
      pick: [R('p', ['pig', 'fish', 'newt']), R('f', ['fan', 'pin', 'ink']), R('i', ['ink', 'pen', 'nest']), R('n', ['nest', 'pup', 'fish']),
        R('p', ['pan', 'fin', 'net']), R('f', ['fox', 'nest', 'pig']), R('i', ['insect', 'pan', 'fan']), R('n', ['newt', 'pen', 'fox'])],
      bellWords: ['pin', 'fin', 'pan', 'fan', 'map', 'nap', 'tin', 'sip', 'Pam', 'Tim', 'Nan'],
      build: ['pin', 'fin', 'pan', 'fan', 'map', 'nap', 'tin', 'sip'], onsets: ['p', 'f', 'n', 't', 's', 'm'], rests: ['in', 'an', 'ap', 'ip', 'at', 'it'],
      picsList: ['pin', 'fin', 'pan', 'fan', 'map', 'man', 'nap', 'tin'],
      swaps: [SW('pan', 'fan', 'Change p to f.'), SW('fan', 'man', 'Change f to m.'), SW('man', 'map', 'Change n to p.'), SW('map', 'nap', 'Change m to n.'),
        SW('pin', 'fin', 'Change p to f.'), SW('fin', 'tin', 'Change f to t.'), SW('tin', 'pin', 'Change t to p.')],
      fsort: [['pig', 'p'], ['fish', 'f'], ['ink', 'i'], ['newt', 'n'], ['pen', 'p'], ['fan', 'f'], ['insect', 'i'], ['nest', 'n']],
      sentences: ['Pam is in a pan.', 'The pin is in the map.', 'A fan is in a tin.', 'Nap, Pam, nap!', 'Sip it, Tim!', 'The fin is tan.'],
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
        LETTER('o', 'Ollie the octopus', 'o_ollie_octopus.jpg', 'Round mouth. Open wide.', 'Make a round mouth and open wide.', 'Octopuses open orange oysters!', AL + 'o1.webp', 'Otters often hop on rocks!'),
        LETTER('d', 'Dai the dog', 'd_dai_dog.jpg', 'Tongue taps. Voice on.', 'Tap your tongue behind your teeth. Voice on.', 'Dogs dig deep damp dirt!', AL + 'd1.webp', 'Ducks do disco dances!'),
        LETTER('c', 'Coco the crab', 'c_coco_crab.jpg', 'Back of your tongue. Click.', 'Lift the back of your tongue. Click.', 'Crabs clap cute colorful claws!', AL + 'c1.webp', 'Cats cook carrot cake!'),
        LETTER('u', 'Umbrella', 'u_umbrella.jpg', 'Open a little. Short and quick.', 'Open your mouth a little. Short and quick.', 'Umbrellas pop up, up, up!', AL + 'u1.webp', 'Uncles unpack under umbrellas!')
      ],
      yesno: ['d', [['duck', 1], ['cat', 0], ['dot', 1], ['sun', 0], ['drum', 1], ['pup', 0], ['desk', 1], ['cup', 0]]],
      pick: [R('o', ['otter', 'drum', 'cat']), R('d', ['duck', 'umbrella', 'crab']), R('c', ['cat', 'ox', 'up']), R('u', ['up', 'desk', 'otter']),
        R('o', ['ox', 'cup', 'desk']), R('d', ['desk', 'crab', 'ox']), R('c', ['crab', 'umbrella', 'drum']), R('u', ['umbrella', 'cat', 'duck'])],
      bellWords: ['pot', 'top', 'mop', 'cat', 'cap', 'cup', 'sun', 'mud', 'pup', 'dot', 'cot', 'mom'],
      build: ['pot', 'top', 'mop', 'cat', 'cap', 'cup', 'sun', 'mud', 'pup', 'dot'], onsets: ['p', 't', 'm', 'c', 's', 'd'], rests: ['ot', 'op', 'at', 'ap', 'up', 'un', 'ud'],
      picsList: ['pot', 'top', 'mop', 'cat', 'cap', 'cup', 'sun', 'pup'],
      swaps: [SW('cat', 'cap', 'Change t to p.'), SW('cap', 'cup', 'Change a to u.'), SW('cup', 'pup', 'Change c to p.'), SW('pot', 'dot', 'Change p to d.'),
        SW('dot', 'cot', 'Change d to c.'), SW('mop', 'map', 'Change o to a.'), SW('map', 'mat', 'Change p to t.')],
      fsort: [['otter', 'o'], ['duck', 'd'], ['cat', 'c'], ['umbrella', 'u'], ['ox', 'o'], ['drum', 'd'], ['crab', 'c'], ['up', 'u']],
      sentences: ['A pup is in the mud.', 'The pot is on top.', 'The cat is in the sun.', 'A mop is on the cot.', 'I am on the cot.', 'Mom is in the sun.'],
      heart: ['the', 'is', 'I'], newWords: [], extraPics: ['mom', 'otter', 'ox', 'umbrella', 'up'],
      story: ['A pup is in the mud. Mud, mud, mud!', 'Mom pats the pup. Pat, pat!', 'The pup sits in a pot.', 'Up, pup, up! It is fun!'],
      ask: [{ q: 'What is the pup in?', line: 'A pup is in the mud.', choices: ['mud', 'pot', 'sun'] },
        { q: 'Who pats the pup?', line: 'Mom pats the pup.', choices: ['mom', 'cat', 'pup'] },
        { q: 'What does the pup sit in next?', line: 'The pup sits in a pot.', choices: ['pot', 'cup', 'top'] }],
      song: [['An octopus opens an orange pot, (/o/, /o/!)', 'otter'], ['A dog digs dirt in a dotty spot, (/d/, /d/!)', 'pup'],
        ['A crab claps cups, clap, clap, a lot, (/k/, /k/!)', 'crab'], ['Up pops an umbrella, up on top! (/u/, /u/!)', 'umbrella'],
        ['Hop on the rocket, muddy puddle, (/o/! /u/! /d/!)', 'mud'], ['Picnic in a bucket, what a muddle! (/k/!)', ''], ['/o/, /d/, /k/, /u/, hop, hop, hop! (hop, hop!)', 'up']] },
  ];
  const BUILT = [2, 3];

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
      sentences: S.sentences.map(SENT), heart: S.heart.map((w) => ({ w: w })), newWords: S.newWords, pics: pics,
      practice: SOUNDS.map((id) => ({ id: 'f' + id, title: OLD_TITLE[id], href: '#/foundation/letters/' + S.g + '/play/' + id })),
      story: S.story.map((t, i) => PG(S.n, i + 1, t)),
      theme: {
        wide: 'img/f0' + S.n + '-trail-wide.webp', phone: 'img/f0' + S.n + '-trail-phone.webp', trail: S.trail, path: S.path,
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
    S.meet.forEach((m) => { SPOKEN.push(m.say, m.tipLine); m.lines.forEach((ln) => SPOKEN.push(ln.text)); });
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
        src: null, cutEnd: null, title: 'The a m s t Song',
        cover: { src: FI + 'letters/team1_together.png', alt: 'Four friendly letter creatures: an apple a, a mangrove m, a sea snake s and a sea turtle t' },
        letters: ['a', 'm', 's', 't'],
        pics: {
          apple: { src: PICS.apple, alt: 'apple' }, mango: { src: PICS.mango, alt: 'mango' }, sun: { src: PICS.sun, alt: 'sun' },
          snake: { src: PICS.snake, alt: 'snake' }, top: { src: PICS.top, alt: 'top' }, turtle: { src: PICS.turtle, alt: 'turtle' }
        },
        lyrics: [
          { text: '/a/, /m/, /s/, /t/, here we go!', at: 0, pics: [] },
          { text: 'Apple, apple, /a/, /a/, /a/!', at: 4, pics: ['apple'] },
          { text: 'Mango, mango, /m/, /m/, /m/!', at: 8, pics: ['mango'] },
          { text: 'Sun and snake, /s/, /s/, /s/!', at: 12, pics: ['sun', 'snake'] },
          { text: 'Top and turtle, /t/, /t/, /t/!', at: 16, pics: ['top', 'turtle'] },
          { text: '/a/, /m/, /s/, /t/, hip hooray!', at: 20, pics: [] }
        ],
        marks: () => null
      },
      ...SONG2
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
