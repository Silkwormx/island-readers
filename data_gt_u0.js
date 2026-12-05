/* Foundations "Learn the letters" (unit 0) on the gem trail (IR-35, Dec 2026). Same engine as Units 1 to 13: a landing with seven team cards,
   then a gem trail per team. PR A builds the landing, the e-loop trail and Team 1 (a m s t) only; Teams 2 to 7 keep their older pages
   (#/foundation/letters/g2 ...) until their own trails are built. Loaded before js/gemtrail.js. Meet pages: js/foundation/trail.js.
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
  const TEAM_ART = { g1: 'img/f01_p04.webp', g2: 'img/f0-card-team2.webp', g3: 'img/f0-card-team3.webp', g4: 'img/f0-card-team4.webp', g5: 'img/f0-card-team5.webp', g6: 'img/f0-card-team6.webp', g7: 'img/f0-card-team7.webp' };
  const SLIDES = (g) => '#/foundation/slides/' + g;

  const SPOKEN = ['Foundations. Learn the letters.', 'Change one letter.', 'Tap the letter it starts with.'];
  MEET.forEach((m) => { SPOKEN.push(m.say, m.tipLine); });
  LESSON.swaps.forEach((s) => SPOKEN.push(s.line));
  LESSON.fsort.forEach((s) => SPOKEN.push(s.word));
  Object.keys(PICS).forEach((w) => SPOKEN.push(w));

  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
    units: { 0: { name: 'Learn the letters', sounds: 'a \u00b7 m \u00b7 s \u00b7 t' } },
    lessons: [LESSON],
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
    kind: { u01: 'a, m, s, and t' },
    ask: {
      u01: [
        { q: 'Who sat at a mat?', line: 'Sam sat at a mat.', choices: ['Sam', 'Tam', 'mat'], answer: 'Sam' },
        { q: 'Who sat at a mat next?', line: 'Tam sat at a mat.', choices: ['Tam', 'Sam', 'sat'], answer: 'Tam' },
        { q: 'What did Sam and Tam sit at?', line: 'Mats, mats, mats!', choices: ['mats', 'sat', 'am'], answer: 'mats' }
      ]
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
      }
    },
    review: '#/u0/u01/practice',
    spoken: SPOKEN,
    teach: {
      hub: {
        slides: '',
        files: TEAMS.map((t, i) => ({ title: 'Team ' + (i + 1) + ' daily practice sheets', href: 'foundation/printables/Team' + (i + 1) + '_Quick_Sounds.pdf' }))
      },
      u01: { slides: SLIDES('g1'), files: [{ title: 'Team 1 daily practice sheets', href: 'foundation/printables/Team1_Quick_Sounds.pdf' }], days: [{ label: 'Day 1' }, { label: 'Day 2' }, { label: 'Day 3' }, { label: 'Bonus Practice' }] }
    },
    /* The landing: seven team cards. Team 1 opens the trail; Teams 2 to 7 open their older pages until their trails are built. */
    landing(cfg, kit) {
      const L1 = kit.lessonOf('u01');
      const soon = kit.soundOff();
      cfg.sounds = 'Seven teams, 26 letters' + (soon ? ' \u00b7 Sound coming soon' : '');
      cfg.lessons = TEAMS.map((t, i) => {
        const n = i + 1;
        const own = n === 1;
        return {
          n: String(n), key: own ? 'u01' : 'team' + n, title: 'Team ' + n, note: t[1].split(' ').join(' \u00b7 '),
          href: own ? '#/u0/u01' : '#/foundation/letters/' + t[0], art: TEAM_ART[t[0]],
          pages: own ? STORY.map((p) => p.img) : [], done: own ? kit.gemsOf(L1).length : 0, total: own ? kit.total : 0,
          slides: SLIDES(t[0]), deckLabel: 'Team ' + n + ' \u00b7 ' + t[1]
        };
      });
      cfg.library = '#/u0/u01/story';
      cfg.review = '#/u0/u01/practice';
    }
  });
})();
