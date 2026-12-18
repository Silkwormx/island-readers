/* Learn the Letters. Not a unit. It sits before Unit 1.
   UFLI alphabet order, taught in groups: a m s t, p f i n, o d c u, g b e k, h r l w, j y x q, v z.
   A recorded word plays when one exists. Otherwise the browser speaks the sound. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const { h, shuffle, icon, Snd, A, speakerBtn, sleep } = IR;

  function svg(body) {
    return '<svg viewBox="0 0 80 64" aria-hidden="true">' + body + '</svg>';
  }
  const PICS = {
    ant: svg('<ellipse cx="34" cy="40" rx="14" ry="9" fill="#8C4A32" stroke="#2B2540" stroke-width="3"/><circle cx="50" cy="34" r="7" fill="#A85B3C" stroke="#2B2540" stroke-width="3"/><path d="M46 28 L40 14 M54 28 L62 14 M22 36 L10 26 M20 42 L8 44 M22 48 L12 58 M44 32 L58 22 M42 42 L58 46 M42 48 L56 58" fill="none" stroke="#2B2540" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="14" r="2" fill="#2B2540"/><circle cx="62" cy="14" r="2" fill="#2B2540"/>'),
    map: svg('<path d="M14 12 h32 l8 6 v30 l-8 6 H14 z" fill="#F6E7B2" stroke="#2B2540" stroke-width="3"/><path d="M24 24 h16 M24 34 h22 M24 44 h12" stroke="#C45A3A" stroke-width="3" stroke-linecap="round"/>'),
    moon: svg('<path d="M48 10 A22 22 0 1 0 48 54 A16 16 0 1 1 48 10 z" fill="#F6E7B2" stroke="#2B2540" stroke-width="3"/>'),
    sun: svg('<circle cx="40" cy="34" r="12" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><path d="M40 8 v8 M40 50 v8 M16 34 h8 M56 34 h8 M22 16 l6 6 M52 46 l6 6 M58 16 l-6 6 M28 46 l-6 6" stroke="#E0A106" stroke-width="3" stroke-linecap="round"/>'),
    tent: svg('<path d="M8 52 L40 12 L72 52 z" fill="#E07A4A" stroke="#2B2540" stroke-width="3"/><path d="M40 52 V28" stroke="#2B2540" stroke-width="3"/>'),
    pig: svg('<ellipse cx="38" cy="36" rx="22" ry="16" fill="#F4A7C4" stroke="#2B2540" stroke-width="3"/><ellipse cx="58" cy="40" rx="8" ry="6" fill="#F7C2D6" stroke="#2B2540" stroke-width="3"/><circle cx="30" cy="32" r="2" fill="#2B2540"/>'),
    fan: svg('<path d="M40 34 L18 14 L22 36 z M40 34 L64 16 L48 40 z M40 34 L58 54 L36 46 z" fill="#7EB6E0" stroke="#2B2540" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="34" r="4" fill="#F6C445" stroke="#2B2540" stroke-width="2"/>'),
    ink: svg('<rect x="30" y="28" width="20" height="26" rx="3" fill="#2B2540"/><path d="M34 28 L40 12 L46 28" fill="#3D4A66" stroke="#2B2540" stroke-width="3"/><rect x="34" y="36" width="12" height="4" fill="#F6E7B2"/>'),
    nest: svg('<path d="M12 36 Q40 58 68 36" fill="none" stroke="#C4A574" stroke-width="4"/><path d="M18 36 Q40 50 62 36" fill="none" stroke="#A68455" stroke-width="3"/><ellipse cx="32" cy="32" rx="6" ry="5" fill="#F4F0E6" stroke="#2B2540" stroke-width="2"/><ellipse cx="48" cy="32" rx="6" ry="5" fill="#F4F0E6" stroke="#2B2540" stroke-width="2"/>'),
    ox: svg('<ellipse cx="40" cy="38" rx="18" ry="14" fill="#C4A574" stroke="#2B2540" stroke-width="3"/><path d="M24 28 C16 10 28 12 30 24 M56 28 C64 10 52 12 50 24" fill="none" stroke="#2B2540" stroke-width="3"/><circle cx="34" cy="36" r="2" fill="#2B2540"/><circle cx="48" cy="36" r="2" fill="#2B2540"/>'),
    dog: svg('<ellipse cx="42" cy="38" rx="20" ry="14" fill="#C48A4A" stroke="#2B2540" stroke-width="3"/><path d="M24 28 L18 14 L32 26 M58 30 L68 14 L60 34" fill="#C48A4A" stroke="#2B2540" stroke-width="3"/><circle cx="36" cy="36" r="2" fill="#2B2540"/><ellipse cx="58" cy="42" rx="5" ry="3" fill="#8C5A2A"/>'),
    cat: svg('<path d="M16 40 L24 16 L34 32 H48 L58 16 L66 40 V54 H16 z" fill="#E8A15A" stroke="#2B2540" stroke-width="3"/><circle cx="32" cy="40" r="2" fill="#2B2540"/><circle cx="50" cy="40" r="2" fill="#2B2540"/>'),
    up: svg('<path d="M40 10 L58 32 H48 V54 H32 V32 H22 z" fill="#F28C00" stroke="#2B2540" stroke-width="3" stroke-linejoin="round"/>'),
    goat: svg('<ellipse cx="40" cy="40" rx="18" ry="14" fill="#F4F0E6" stroke="#2B2540" stroke-width="3"/><path d="M28 28 L22 10 M52 28 L58 10" stroke="#2B2540" stroke-width="3"/><path d="M40 46 v10" stroke="#C4A574" stroke-width="3"/><circle cx="34" cy="38" r="2" fill="#2B2540"/><circle cx="48" cy="38" r="2" fill="#2B2540"/>'),
    bus: svg('<rect x="10" y="18" width="60" height="30" rx="4" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><rect x="16" y="24" width="12" height="10" fill="#9FD4F2" stroke="#2B2540" stroke-width="2"/><rect x="32" y="24" width="12" height="10" fill="#9FD4F2" stroke="#2B2540" stroke-width="2"/><circle cx="24" cy="50" r="5" fill="#2B2540"/><circle cx="56" cy="50" r="5" fill="#2B2540"/>'),
    egg: svg('<ellipse cx="40" cy="36" rx="16" ry="22" fill="#F4F0E6" stroke="#2B2540" stroke-width="3"/>'),
    kite: svg('<path d="M40 6 L62 32 L40 58 L18 32 z" fill="#E25B4A" stroke="#2B2540" stroke-width="3"/><path d="M40 58 C48 66 44 74 52 78" fill="none" stroke="#2B2540" stroke-width="3"/>'),
    hat: svg('<path d="M14 40 h52 v6 H14 z" fill="#3D7EA6" stroke="#2B2540" stroke-width="3"/><path d="M24 40 Q40 12 56 40" fill="#5B9BC4" stroke="#2B2540" stroke-width="3"/>'),
    rat: svg('<ellipse cx="36" cy="38" rx="16" ry="10" fill="#C4A8A0" stroke="#2B2540" stroke-width="3"/><circle cx="54" cy="32" r="8" fill="#C4A8A0" stroke="#2B2540" stroke-width="3"/><path d="M18 36 C8 28 8 48 18 42" fill="none" stroke="#2B2540" stroke-width="3"/><circle cx="56" cy="30" r="1.5" fill="#2B2540"/>'),
    lamp: svg('<path d="M24 28 h32 l6 14 H18 z" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><rect x="36" y="42" width="8" height="12" fill="#C4A574" stroke="#2B2540" stroke-width="3"/><rect x="28" y="52" width="24" height="5" fill="#2B2540"/>'),
    web: svg('<circle cx="40" cy="34" r="4" fill="#2B2540"/><path d="M40 34 L40 8 M40 34 L64 20 M40 34 L62 50 M40 34 L40 60 M40 34 L16 50 M40 34 L14 20" stroke="#2B2540" stroke-width="2"/><ellipse cx="40" cy="34" rx="10" ry="8" fill="none" stroke="#2B2540" stroke-width="2"/><ellipse cx="40" cy="34" rx="20" ry="16" fill="none" stroke="#2B2540" stroke-width="2"/>'),
    jam: svg('<path d="M28 24 h24 v30 a8 8 0 0 1-8 8 h-8 a8 8 0 0 1-8-8 z" fill="#C2406A" stroke="#2B2540" stroke-width="3"/><rect x="26" y="16" width="28" height="10" rx="2" fill="#F6C445" stroke="#2B2540" stroke-width="3"/>'),
    yarn: svg('<circle cx="40" cy="34" r="18" fill="#C2408A" stroke="#2B2540" stroke-width="3"/><path d="M28 28 C40 40 36 48 52 40 M24 40 C36 30 48 44 58 30" fill="none" stroke="#F4F0E6" stroke-width="2"/>'),
    box: svg('<path d="M14 24 L40 12 L66 24 L40 36 z" fill="#E7C48A" stroke="#2B2540" stroke-width="3"/><path d="M14 24 V46 L40 58 V36 M66 24 V46 L40 58" fill="#F6E7B2" stroke="#2B2540" stroke-width="3"/>'),
    quilt: svg('<rect x="14" y="14" width="52" height="40" fill="#F4F0E6" stroke="#2B2540" stroke-width="3"/><path d="M14 28 h52 M14 42 h52 M32 14 v40 M50 14 v40" stroke="#7EB6E0" stroke-width="3"/>'),
    van: svg('<path d="M8 40 V26 h28 l10 10 h18 v14 H8 z" fill="#5B9BC4" stroke="#2B2540" stroke-width="3"/><circle cx="22" cy="46" r="5" fill="#2B2540"/><circle cx="54" cy="46" r="5" fill="#2B2540"/>'),
    zip: svg('<rect x="34" y="8" width="12" height="48" rx="2" fill="#C4A574" stroke="#2B2540" stroke-width="3"/><path d="M36 16 h8 M36 24 h8 M36 32 h8 M36 40 h8" stroke="#2B2540" stroke-width="2"/>')
  };

  /* Stroke numbers sit at the start. The arrow is the end of the stroke. */
  const LETTERS = [
    { id: 'a', name: 'a', nameSay: 'ay', sound: '/a/', soundSay: 'ah, apple', word: 'apple', cue: 'a as in apple', where: 'start',
      strokes: [{ d: 'M68 78 C68 48 28 46 28 76 C28 106 70 108 70 78', nx: 96, ny: 70 }, { d: 'M70 78 L70 116', nx: 88, ny: 68 }] },
    { id: 'm', name: 'm', nameSay: 'em', sound: '/m/', soundSay: 'mmm, mango', word: 'mango', cue: 'm as in mango', where: 'start',
      strokes: [{ d: 'M24 112 L24 52', nx: 12, ny: 40 }, { d: 'M24 70 C24 48 52 48 52 74 L52 112', nx: 36, ny: 40 }, { d: 'M52 70 C52 48 82 48 82 74 L82 112', nx: 70, ny: 40 }] },
    { id: 's', name: 's', nameSay: 'ess', sound: '/s/', soundSay: 'sss, snake', word: 'snake', cue: 's as in snake', where: 'start',
      strokes: [{ d: 'M78 52 C78 34 30 36 32 58 C34 78 86 72 78 96 C70 118 28 112 30 92', nx: 90, ny: 40 }] },
    { id: 't', name: 't', nameSay: 'tee', sound: '/t/', soundSay: 't, turtle', word: 'turtle', cue: 't as in turtle', where: 'start',
      strokes: [{ d: 'M58 30 L58 116', nx: 72, ny: 24 }, { d: 'M34 64 L82 64', nx: 22, ny: 50 }] },
    { id: 'p', name: 'p', nameSay: 'pee', sound: '/p/', soundSay: 'p, pufferfish', word: 'pufferfish', cue: 'p as in pufferfish', where: 'start',
      strokes: [{ d: 'M36 36 L36 132', nx: 18, ny: 28 }, { d: 'M36 48 C36 34 84 34 84 64 C84 94 36 94 36 74', nx: 48, ny: 28 }] },
    { id: 'f', name: 'f', nameSay: 'eff', sound: '/f/', soundSay: 'fff, fish', word: 'fish', cue: 'f as in fish', where: 'start',
      strokes: [{ d: 'M74 40 C74 18 34 16 34 42 L34 122', nx: 84, ny: 28 }, { d: 'M20 70 L62 70', nx: 12, ny: 54 }] },
    { id: 'i', name: 'i', nameSay: 'eye', sound: '/i/', soundSay: 'ih, insect', word: 'insect', cue: 'i as in insect', where: 'start',
      strokes: [{ d: 'M58 62 L58 116', nx: 74, ny: 56 }, { d: 'M58 36 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0', nx: 78, ny: 28, dot: true }] },
    { id: 'n', name: 'n', nameSay: 'en', sound: '/n/', soundSay: 'nnn, noodle', word: 'noodle', cue: 'n as in noodle', where: 'start',
      strokes: [{ d: 'M32 112 L32 52', nx: 16, ny: 44 }, { d: 'M32 68 C32 46 84 46 84 74 L84 112', nx: 48, ny: 38 }] },
    { id: 'o', name: 'o', nameSay: 'oh', sound: '/o/', soundSay: 'o, octopus', word: 'octopus', cue: 'o as in octopus', where: 'start',
      strokes: [{ d: 'M78 78 C78 46 28 46 28 78 C28 110 78 110 78 78', nx: 90, ny: 58 }] },
    { id: 'd', name: 'd', nameSay: 'dee', sound: '/d/', soundSay: 'd, dog', word: 'dog', cue: 'd as in dog', where: 'start',
      strokes: [{ d: 'M78 28 L78 116', nx: 92, ny: 22 }, { d: 'M78 70 C78 46 26 46 26 76 C26 106 78 108 78 78', nx: 58, ny: 40 }] },
    { id: 'c', name: 'c', nameSay: 'see', sound: '/k/', soundSay: 'k, crab', word: 'crab', cue: 'c as in crab', where: 'start',
      strokes: [{ d: 'M82 54 C64 34 26 40 26 76 C26 112 66 120 84 100', nx: 92, ny: 42 }] },
    { id: 'u', name: 'u', nameSay: 'you', sound: '/u/', soundSay: 'uh, umbrella', word: 'umbrella', cue: 'u as in umbrella', where: 'start',
      strokes: [{ d: 'M30 48 L30 90 C30 114 78 114 78 90', nx: 14, ny: 38 }, { d: 'M78 48 L78 112', nx: 92, ny: 40 }] },
    { id: 'g', name: 'g', nameSay: 'jee', sound: '/g/', soundSay: 'g, goat', word: 'goat', cue: 'g as in goat', where: 'start',
      strokes: [{ d: 'M72 78 C72 50 26 48 26 76 C26 104 72 106 72 78', nx: 84, ny: 58 }, { d: 'M72 62 L72 124 C72 140 36 140 32 122', nx: 90, ny: 50 }] },
    { id: 'b', name: 'b', nameSay: 'bee', sound: '/b/', soundSay: 'b, ball', word: 'ball', cue: 'b as in ball', where: 'start',
      strokes: [{ d: 'M34 26 L34 116', nx: 16, ny: 20 }, { d: 'M34 62 C34 44 86 44 86 76 C86 108 34 108 34 80', nx: 52, ny: 38 }] },
    { id: 'e', name: 'e', nameSay: 'ee', sound: '/e/', soundSay: 'eh, elephant', word: 'elephant', cue: 'e as in elephant', where: 'start',
      strokes: [{ d: 'M30 74 L80 74', nx: 16, ny: 60 }, { d: 'M78 74 C78 46 24 44 24 76 C24 108 76 114 82 94', nx: 90, ny: 62 }] },
    { id: 'k', name: 'k', nameSay: 'kay', sound: '/k/', soundSay: 'k, kite', word: 'kite', cue: 'k as in kite', where: 'start',
      strokes: [{ d: 'M36 26 L36 116', nx: 18, ny: 20 }, { d: 'M78 48 L42 76 L80 116', nx: 90, ny: 38 }] },
    { id: 'h', name: 'h', nameSay: 'aitch', sound: '/h/', soundSay: 'h, hat', word: 'hat', cue: 'h as in hat', where: 'start',
      strokes: [{ d: 'M30 26 L30 116', nx: 14, ny: 20 }, { d: 'M30 70 C30 46 82 46 82 74 L82 116', nx: 46, ny: 40 }] },
    { id: 'r', name: 'r', nameSay: 'are', sound: '/r/', soundSay: 'rrr, robin', word: 'robin', cue: 'r as in robin', where: 'start',
      strokes: [{ d: 'M34 116 L34 52', nx: 16, ny: 42 }, { d: 'M34 70 C34 48 72 46 80 64', nx: 48, ny: 40 }] },
    { id: 'l', name: 'l', nameSay: 'ell', sound: '/l/', soundSay: 'lll, lily', word: 'lily', cue: 'l as in lily', where: 'start',
      strokes: [{ d: 'M58 24 L58 116', nx: 74, ny: 18 }] },
    { id: 'w', name: 'w', nameSay: 'double you', sound: '/w/', soundSay: 'w, wave', word: 'wave', cue: 'w as in wave', where: 'start',
      strokes: [{ d: 'M16 48 L34 116 L52 62 L70 116 L90 48', nx: 8, ny: 34 }] },
    { id: 'j', name: 'j', nameSay: 'jay', sound: '/j/', soundSay: 'j, jellyfish', word: 'jellyfish', cue: 'j as in jellyfish', where: 'start',
      strokes: [{ d: 'M64 60 L64 118 C64 136 30 136 28 116', nx: 80, ny: 52 }, { d: 'M64 34 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0', nx: 84, ny: 26, dot: true }] },
    { id: 'y', name: 'y', nameSay: 'why', sound: '/y/', soundSay: 'y, yam', word: 'yam', cue: 'y as in yam', where: 'start',
      strokes: [{ d: 'M24 48 L52 92', nx: 12, ny: 36 }, { d: 'M84 48 L46 122', nx: 96, ny: 36 }] },
    { id: 'x', name: 'x', nameSay: 'ex', sound: '/ks/', soundSay: 'ks, box', word: 'box', audio: 'audio/u6_w_box.mp3', cue: 'x at the end of box', where: 'end',
      strokes: [{ d: 'M28 48 L78 116', nx: 16, ny: 36 }, { d: 'M78 48 L28 116', nx: 90, ny: 36 }] },
    { id: 'q', name: 'q', nameSay: 'cue', sound: '/kw/', soundSay: 'kw, quail', word: 'quail', cue: 'q as in quail', where: 'start',
      strokes: [{ d: 'M70 74 C70 48 26 48 26 76 C26 104 70 106 70 78', nx: 82, ny: 56 }, { d: 'M70 70 L70 126 L88 112', nx: 88, ny: 60 }] },
    { id: 'v', name: 'v', nameSay: 'vee', sound: '/v/', soundSay: 'vvv, vine', word: 'vine', cue: 'v as in vine', where: 'start',
      strokes: [{ d: 'M22 46 L52 116 L84 46', nx: 10, ny: 34 }] },
    { id: 'z', name: 'z', nameSay: 'zee', sound: '/z/', soundSay: 'zzz, zigzag', word: 'zigzag', cue: 'z as in zigzag', where: 'start',
      strokes: [{ d: 'M26 48 L80 48 L26 116 L80 116', nx: 14, ny: 34 }] }
  ];
  const BY = {};
  LETTERS.forEach((L) => { BY[L.id] = L; });
  const GROUPS = [
    { id: 'g1', n: 1, letters: ['a', 'm', 's', 't'] },
    { id: 'g2', n: 2, letters: ['p', 'f', 'i', 'n'] },
    { id: 'g3', n: 3, letters: ['o', 'd', 'c', 'u'] },
    { id: 'g4', n: 4, letters: ['g', 'b', 'e', 'k'] },
    { id: 'g5', n: 5, letters: ['h', 'r', 'l', 'w'] },
    { id: 'g6', n: 6, letters: ['j', 'y', 'x', 'q'] },
    { id: 'g7', n: 7, letters: ['v', 'z'] }
  ];
  const GAME_DEFS = [
    { id: 'find', title: 'Find the letter' },
    { id: 'match', title: 'Match upper and lower' },
    { id: 'sound', title: 'First sound' },
    { id: 'feed', title: 'Feed Zip' },
    { id: 'review', title: 'Letter review', min: 2 }
  ];
  /* Same steps in every group, in this order. */
  const LESSON = [
    { id: 'flash', title: 'Review flash' },
    { id: 'ears', title: 'Sound play' },
    { id: 'meet', title: 'Review the letters' },
    { id: 'say', title: 'Say it from the letter', day: 2 },
    { id: 'trace', title: 'Trace' },
    { id: 'games', title: 'Games' },
    { id: 'spell', title: 'Spell it' },
    { id: 'read', title: 'Read it!' },
    { id: 'check', title: 'Mastery check', day: 3 },
    { id: 'celebrate', title: 'Look what I can read!' }
  ];
  const MEMORY = {
    a: { chant: 'Ants add apples. Alligators act angry.', action: 'Open wide, like a bite of apple.' },
    m: { chant: 'Moles make mighty mud mountains. Messy monkeys munch muffins.', action: 'Lips together. Hum.' },
    s: { chant: 'Snakes sell sandy socks. Silly seals sip soup.', action: 'Slide your hand like a snake.' },
    t: { chant: 'Tigers tap ten toes. Tiny turtles tumble.', action: 'Tap two fingers.' },
    p: { chant: 'Pink pigs pop purple pies!', action: 'Puff your lips.' },
    f: { chant: 'Five funny fish flip fast fins!', action: 'Bite your lip and blow.' },
    i: { chant: 'Itchy insects itch in igloos!', action: 'Smile a little and say /i/.' },
    n: { chant: 'Nine neat newts nap near nests!', action: 'Nod your head.' },
    o: { chant: 'Round as an ox, /o/ /o/ /o/.', action: 'Make a round mouth.' },
    d: { chant: 'Dog digs down, /d/ /d/ /d/.', action: 'Tap your tongue.' },
    c: { chant: 'Cat curls up, /k/ /k/ /k/.', action: 'Open for /k/.' },
    u: { chant: 'Up goes the umbrella, /u/ /u/ /u/.', action: 'Lift the umbrella a little.' },
    g: { chant: 'Goat gulps, /g/ /g/ /g/.', action: 'Gulp once.' },
    b: { chant: 'Bounce the ball, /b/ /b/ /b/.', action: 'Press your lips, then pop.' },
    e: { chant: 'Elephants exit the elevator! /e/ /e/ /e/.', action: 'Smile a little and say /e/.' },
    k: { chant: 'Kick the kite, /k/ /k/ /k/.', action: 'A small kick.' },
    h: { chant: 'Huff on the hat, /h/ /h/ /h/.', action: 'Huff on your hand.' },
    r: { chant: 'Rat runs, /r/ /r/ /r/.', action: 'Make a little engine.' },
    l: { chant: 'Lift the lamp, /l/ /l/ /l/.', action: 'Lift your tongue.' },
    w: { chant: 'Wave at the web, /w/ /w/ /w/.', action: 'Wave hello.' },
    j: { chant: 'Jump for jam, /j/ /j/ /j/.', action: 'A tiny jump.' },
    y: { chant: 'Yank the yarn, /y/ /y/ /y/.', action: 'Pull your hands apart.' },
    x: { chant: 'Cross the box, /ks/ /ks/.', action: 'Cross your arms.' },
    q: { chant: 'Quilt says /kw/ /kw/.', action: 'A circle, then a tail.' },
    v: { chant: 'Van goes /v/ /v/ /v/.', action: 'Bite your lip and hum.' },
    z: { chant: 'Zigzag, /z/ /z/ /z/.', action: 'Zigzag a finger.' }
  };
  /* The picture is the letter. s is a snake on sand. */
  function memo(inner) { return '<svg viewBox="0 0 160 200" aria-hidden="true">' + inner + '</svg>'; }
  const MNEMONIC = {
    a: memo('<circle cx="70" cy="110" r="42" fill="#E25B4A" stroke="#2B2540" stroke-width="4"/><rect x="108" y="48" width="10" height="110" rx="4" fill="#6B3A22" stroke="#2B2540" stroke-width="3"/><ellipse cx="118" cy="78" rx="10" ry="6" fill="#8C4A32" stroke="#2B2540" stroke-width="3"/><path d="M112 74 L104 62 M124 74 L132 62" stroke="#2B2540" stroke-width="2"/>'),
    m: memo('<path d="M18 160 L18 70 L50 28 L80 78 L112 28 L142 70 V160" fill="#7DAA6A" stroke="#2B2540" stroke-width="6" stroke-linejoin="round"/>'),
    s: memo('<rect width="160" height="200" fill="#F3D7A1"/><path d="M118 36 C118 16 36 18 40 52 C44 86 124 78 116 114 C108 152 34 146 42 176" fill="none" stroke="#2F8F4E" stroke-width="18" stroke-linecap="round"/><circle cx="116" cy="34" r="10" fill="#2F8F4E" stroke="#2B2540" stroke-width="3"/><circle cx="120" cy="32" r="2" fill="#fff"/>'),
    t: memo('<rect x="74" y="28" width="12" height="150" fill="#C4A574" stroke="#2B2540" stroke-width="3"/><rect x="28" y="70" width="104" height="12" fill="#E07A4A" stroke="#2B2540" stroke-width="3"/><path d="M40 82 L80 150 L120 82" fill="none" stroke="#C45A3A" stroke-width="4"/>'),
    p: memo('<rect x="36" y="24" width="12" height="160" fill="#F4A7C4" stroke="#2B2540" stroke-width="3"/><ellipse cx="86" cy="78" rx="36" ry="32" fill="#F7C2D6" stroke="#2B2540" stroke-width="4"/><circle cx="78" cy="72" r="3" fill="#2B2540"/><ellipse cx="108" cy="86" rx="8" ry="6" fill="#F4A7C4" stroke="#2B2540" stroke-width="3"/>'),
    f: memo('<path d="M120 36 C120 16 48 14 48 46 V170" fill="none" stroke="#3D7EA6" stroke-width="14" stroke-linecap="round"/><path d="M28 86 H92" stroke="#F6C445" stroke-width="12" stroke-linecap="round"/><path d="M100 40 q20 10 8 28" fill="#7EB6E0" stroke="#2B2540" stroke-width="3"/>'),
    i: memo('<rect x="74" y="70" width="12" height="100" rx="4" fill="#3D4A66" stroke="#2B2540" stroke-width="3"/><circle cx="80" cy="40" r="14" fill="#E25B4A" stroke="#2B2540" stroke-width="3"/><path d="M68 36 L60 22 M92 36 L102 22" stroke="#2B2540" stroke-width="3"/>'),
    n: memo('<path d="M28 160 V70 C28 36 132 36 132 78 V160" fill="none" stroke="#6B3A22" stroke-width="14" stroke-linecap="round"/><ellipse cx="70" cy="78" rx="16" ry="12" fill="#F4F0E6" stroke="#2B2540" stroke-width="3"/><ellipse cx="108" cy="78" rx="16" ry="12" fill="#F4F0E6" stroke="#2B2540" stroke-width="3"/>'),
    o: memo('<circle cx="80" cy="110" r="52" fill="#C4A574" stroke="#2B2540" stroke-width="6"/><path d="M40 70 C28 30 58 36 62 64 M120 70 C132 30 102 36 98 64" fill="none" stroke="#2B2540" stroke-width="6"/><circle cx="64" cy="104" r="4" fill="#2B2540"/><circle cx="98" cy="104" r="4" fill="#2B2540"/>'),
    d: memo('<rect x="112" y="24" width="12" height="150" fill="#C48A4A" stroke="#2B2540" stroke-width="3"/><ellipse cx="72" cy="118" rx="40" ry="32" fill="#E0A15A" stroke="#2B2540" stroke-width="4"/><circle cx="60" cy="110" r="3" fill="#2B2540"/><ellipse cx="40" cy="124" rx="10" ry="7" fill="#C48A4A" stroke="#2B2540" stroke-width="3"/>'),
    c: memo('<path d="M124 58 C100 28 36 36 36 100 C36 164 104 172 128 140" fill="none" stroke="#E8A15A" stroke-width="18" stroke-linecap="round"/><path d="M48 70 L36 48 L62 62" fill="#E8A15A" stroke="#2B2540" stroke-width="3"/><circle cx="70" cy="96" r="3" fill="#2B2540"/>'),
    u: memo('<path d="M36 40 V120 C36 160 124 160 124 120 V40" fill="none" stroke="#5B9BC4" stroke-width="14" stroke-linecap="round"/><path d="M124 40 V150" stroke="#2B2540" stroke-width="8" stroke-linecap="round"/><path d="M70 28 L88 8 L106 28" fill="#F28C00" stroke="#2B2540" stroke-width="3"/>'),
    g: memo('<circle cx="78" cy="78" r="36" fill="#F4F0E6" stroke="#2B2540" stroke-width="6"/><path d="M108 70 V150 C108 176 48 176 44 150" fill="none" stroke="#2B2540" stroke-width="10" stroke-linecap="round"/><path d="M58 48 L48 20 M98 48 L110 18" stroke="#2B2540" stroke-width="4"/><circle cx="66" cy="74" r="3" fill="#2B2540"/>'),
    b: memo('<rect x="32" y="20" width="12" height="156" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><circle cx="86" cy="118" r="36" fill="#F6C445" stroke="#2B2540" stroke-width="6"/><rect x="48" y="96" width="28" height="16" fill="#9FD4F2" stroke="#2B2540" stroke-width="3"/><circle cx="70" cy="168" r="8" fill="#2B2540"/>'),
    e: memo('<ellipse cx="80" cy="108" rx="40" ry="48" fill="#F4F0E6" stroke="#2B2540" stroke-width="6"/><path d="M46 108 H118" stroke="#E0A106" stroke-width="8" stroke-linecap="round"/>'),
    k: memo('<rect x="36" y="24" width="10" height="150" fill="#E25B4A" stroke="#2B2540" stroke-width="3"/><path d="M120 40 L58 100 L124 168" fill="none" stroke="#E25B4A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 36 L130 20 L118 52" fill="#F6C445" stroke="#2B2540" stroke-width="3"/>'),
    h: memo('<rect x="28" y="20" width="12" height="156" fill="#3D7EA6" stroke="#2B2540" stroke-width="3"/><path d="M40 96 C40 60 124 60 124 100 V176" fill="none" stroke="#3D7EA6" stroke-width="12" stroke-linecap="round"/><path d="M78 58 h36 v14 H78 z" fill="#E25B4A" stroke="#2B2540" stroke-width="3"/><path d="M84 58 V40 h24 v18" fill="#5B9BC4" stroke="#2B2540" stroke-width="3"/>'),
    r: memo('<path d="M48 168 V70" stroke="#C4A8A0" stroke-width="16" stroke-linecap="round"/><path d="M48 96 C48 60 120 58 124 90" fill="none" stroke="#C4A8A0" stroke-width="14" stroke-linecap="round"/><circle cx="108" cy="78" r="8" fill="#C4A8A0" stroke="#2B2540" stroke-width="3"/><circle cx="112" cy="76" r="2" fill="#2B2540"/>'),
    l: memo('<rect x="74" y="16" width="12" height="150" rx="4" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><path d="M48 36 h52 l8 28 H40 z" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><rect x="56" y="166" width="48" height="10" fill="#2B2540"/>'),
    w: memo('<path d="M16 40 L40 168 L80 80 L120 168 L148 40" fill="none" stroke="#5B9BC4" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 90 q10 16 20 0" fill="none" stroke="#2B2540" stroke-width="2"/>'),
    j: memo('<circle cx="96" cy="36" r="12" fill="#C2406A" stroke="#2B2540" stroke-width="3"/><path d="M96 56 V140 C96 172 40 172 36 146" fill="none" stroke="#C2406A" stroke-width="14" stroke-linecap="round"/><rect x="70" y="78" width="28" height="36" rx="4" fill="#F6C445" stroke="#2B2540" stroke-width="3"/>'),
    y: memo('<path d="M28 36 L80 110" stroke="#C2408A" stroke-width="14" stroke-linecap="round"/><path d="M132 36 L70 150" stroke="#C2408A" stroke-width="14" stroke-linecap="round"/><circle cx="48" cy="70" r="10" fill="#C2408A" stroke="#2B2540" stroke-width="3"/>'),
    x: memo('<path d="M28 40 L132 168" stroke="#C4A574" stroke-width="14" stroke-linecap="round"/><path d="M132 40 L28 168" stroke="#C4A574" stroke-width="14" stroke-linecap="round"/><rect x="58" y="86" width="44" height="28" fill="#E7C48A" stroke="#2B2540" stroke-width="3"/>'),
    q: memo('<circle cx="74" cy="86" r="40" fill="#7EB6E0" stroke="#2B2540" stroke-width="6"/><path d="M108 86 V160 L136 140" fill="none" stroke="#2B2540" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 70 h40 M54 86 h40 M54 102 h40 M70 58 v56" stroke="#F4F0E6" stroke-width="3"/>'),
    v: memo('<path d="M24 40 L80 170 L136 40" fill="none" stroke="#5B9BC4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><rect x="58" y="78" width="44" height="22" fill="#F6C445" stroke="#2B2540" stroke-width="3"/><circle cx="68" cy="112" r="6" fill="#2B2540"/><circle cx="96" cy="112" r="6" fill="#2B2540"/>'),
    z: memo('<path d="M28 40 H132 L28 160 H132" fill="none" stroke="#F28C00" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="70" width="18" height="60" rx="3" fill="#C4A574" stroke="#2B2540" stroke-width="3"/>')
  };
  /* Placeholder island characters. Final art is still needed for every letter. */
  const WHO = {
    a: 'apple', m: 'mangrove', s: 'snake', t: 'turtle',
    p: 'Puffer fish', f: 'Fish', i: 'Insect', n: 'Fishing net',
    o: 'octopus', d: 'dog', c: 'crab', u: 'umbrella',
    g: 'Hill goat', b: 'Ball', e: 'Reef eel', k: 'Kite',
    h: 'Hat', r: 'Manta ray', l: 'Lighthouse', w: 'Shore waves',
    j: 'Jellyfish', y: 'Young palm', x: 'Crossed oars', q: 'Queen conch',
    v: 'Island valley', z: 'Zigzag lizard'
  };
  const ART_NEEDED = Object.keys(WHO);
  const FACE_AT = {
    a: [62, 100], m: [46, 58], t: [70, 78], p: [78, 70], f: [62, 78],
    i: [70, 100], n: [62, 110], o: [70, 108], d: [62, 112], c: [70, 96],
    u: [62, 90], g: [66, 74], b: [78, 112], e: [68, 100], k: [52, 90],
    h: [70, 110], r: [62, 120], l: [70, 90], w: [68, 70], j: [86, 40],
    y: [62, 70], x: [68, 96], q: [64, 82], v: [68, 86], z: [68, 96]
  };
  function eyes(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#2B2540"/><circle cx="' + (x + 12) + '" cy="' + y + '" r="3.2" fill="#2B2540"/>';
  }
  Object.keys(FACE_AT).forEach((id) => {
    const at = FACE_AT[id];
    MNEMONIC[id] = MNEMONIC[id].replace('</svg>', eyes(at[0], at[1]) + '</svg>');
  });
  function character(id) { return MNEMONIC[id] || ''; }
  /* VC and CVC words only, plus quit (qu is the letter q). A line is a 2 or 3 word phrase. */
  const BANK = [
    { w: 'am', g: 1 },
    { w: 'at', g: 1, line: 'at a mat' },
    { w: 'mat', g: 1, line: 'a mat' },
    { w: 'sat', g: 1, line: 'Sam sat.' },
    { w: 'Sam', g: 1, line: 'Sam sat.' },
    { w: 'Tam', g: 1, line: 'Tam sat.' },
    { w: 'in', g: 2, line: 'Sit in.' },
    { w: 'it', g: 2 },
    { w: 'an', g: 2, line: 'an ant' },
    { w: 'pin', g: 2, line: 'a pin' },
    { w: 'fin', g: 2, line: 'a fin' },
    { w: 'tip', g: 2, line: 'a tip' },
    { w: 'sip', g: 2, line: 'Sip, Sam.' },
    { w: 'nap', g: 2, line: 'a nap' },
    { w: 'fan', g: 2, line: 'a fan' },
    { w: 'pan', g: 2, line: 'a pan' },
    { w: 'tan', g: 2, line: 'a tan' },
    { w: 'map', g: 2, line: 'a map' },
    { w: 'fit', g: 2, line: 'Fit in.' },
    { w: 'pit', g: 2, line: 'a pit' },
    { w: 'sit', g: 2, line: 'Sit, Sam.' },
    { w: 'man', g: 2, line: 'a man' },
    { w: 'pat', g: 2, line: 'Pat sat.' },
    { w: 'Tim', g: 2, line: 'Tim sat.' },
    { w: 'on', g: 3, line: 'on a mat' },
    { w: 'pot', g: 3, line: 'a pot' },
    { w: 'top', g: 3, line: 'a top' },
    { w: 'cot', g: 3, line: 'a cot' },
    { w: 'dot', g: 3, line: 'a dot' },
    { w: 'mom', g: 3, line: 'Mom sat.' },
    { w: 'Tom', g: 3, line: 'Tom sat.' },
    { w: 'cat', g: 3, line: 'a cat' },
    { w: 'cap', g: 3, line: 'a cap' },
    { w: 'can', g: 3, line: 'a can' },
    { w: 'cup', g: 3, line: 'a cup' },
    { w: 'cut', g: 3 },
    { w: 'up', g: 3, line: 'up at' },
    { w: 'mud', g: 3, line: 'mud pit' },
    { w: 'pup', g: 3, line: 'a pup' },
    { w: 'sun', g: 3, line: 'a sun' },
    { w: 'dad', g: 3, line: 'Dad sat.' },
    { w: 'did', g: 3 },
    { w: 'sad', g: 3, line: 'Sam sat.' },
    { w: 'Pam', g: 3, line: 'Pam sat.' },
    { w: 'dog', g: 4, line: 'a dog' },
    { w: 'bag', g: 4, line: 'a bag' },
    { w: 'tag', g: 4, line: 'a tag' },
    { w: 'got', g: 4 },
    { w: 'gum', g: 4, line: 'a gum' },
    { w: 'bat', g: 4, line: 'a bat' },
    { w: 'bit', g: 4 },
    { w: 'bus', g: 4, line: 'a bus' },
    { w: 'bug', g: 4, line: 'a bug' },
    { w: 'bed', g: 4, line: 'a bed' },
    { w: 'pet', g: 4, line: 'a pet' },
    { w: 'pen', g: 4, line: 'a pen' },
    { w: 'ten', g: 4 },
    { w: 'net', g: 4, line: 'a net' },
    { w: 'men', g: 4 },
    { w: 'met', g: 4 },
    { w: 'kit', g: 4, line: 'a kit' },
    { w: 'kid', g: 4, line: 'a kid' },
    { w: 'Ben', g: 4, line: 'Ben sat.' },
    { w: 'Ken', g: 4, line: 'Ken sat.' },
    { w: 'hat', g: 5, line: 'a hat' },
    { w: 'hit', g: 5 },
    { w: 'hot', g: 5, line: 'a hot pot' },
    { w: 'hen', g: 5, line: 'a hen' },
    { w: 'hut', g: 5, line: 'a hut' },
    { w: 'hid', g: 5 },
    { w: 'rat', g: 5, line: 'a rat' },
    { w: 'ran', g: 5, line: 'Sam ran.' },
    { w: 'rip', g: 5 },
    { w: 'red', g: 5, line: 'a red hat' },
    { w: 'lap', g: 5, line: 'a lap' },
    { w: 'let', g: 5 },
    { w: 'lit', g: 5 },
    { w: 'lot', g: 5 },
    { w: 'log', g: 5, line: 'a log' },
    { w: 'pal', g: 5, line: 'a pal' },
    { w: 'lid', g: 5, line: 'a lid' },
    { w: 'wet', g: 5, line: 'a wet hat' },
    { w: 'win', g: 5 },
    { w: 'web', g: 5, line: 'a web' },
    { w: 'jam', g: 6, line: 'a jam' },
    { w: 'jet', g: 6, line: 'a jet' },
    { w: 'jog', g: 6 },
    { w: 'jug', g: 6, line: 'a jug' },
    { w: 'yam', g: 6, line: 'a yam' },
    { w: 'yet', g: 6 },
    { w: 'box', g: 6, line: 'a box' },
    { w: 'fox', g: 6, line: 'a fox' },
    { w: 'six', g: 6 },
    { w: 'tax', g: 6 },
    { w: 'wax', g: 6, line: 'a wax' },
    { w: 'fix', g: 6 },
    { w: 'mix', g: 6 },
    { w: 'quit', g: 6, line: 'Sam quit.' },
    { w: 'van', g: 7, line: 'a van' },
    { w: 'vat', g: 7, line: 'a vat' },
    { w: 'vet', g: 7, line: 'a vet' },
    { w: 'zip', g: 7, line: 'Zip sat.' },
    { w: 'Zip', g: 7, line: 'Zip sat.' },
    { w: 'zap', g: 7 }
  ];
  const WORD_AUDIO = {
    mat: 'audio/u51_w_mat.mp3', pin: 'audio/u51_w_pin.mp3', fin: 'audio/w_fin.mp3', fan: 'audio/u53_w_fan.mp3',
    map: 'audio/w_map.mp3', sit: 'audio/w_sit.mp3', man: 'audio/w_man.mp3', on: 'audio/u6_w_on.mp3',
    dot: 'audio/u53_w_dot.mp3', cat: 'audio/u6_w_cat.mp3', cap: 'audio/u51_rf_cap.mp3', can: 'audio/u6_w_can.mp3',
    cup: 'audio/u51_w_cup.mp3', mud: 'audio/u51_w_mud.mp3', sun: 'audio/u53_w_sun.mp3', sad: 'audio/nk_w_sad.mp3',
    bag: 'audio/w_bag.mp3', got: 'audio/w_got.mp3', gum: 'audio/u53_w_gum.mp3', bit: 'audio/u51_w_bit.mp3',
    bus: 'audio/u6_w_bus.mp3', bug: 'audio/w_bug.mp3', bed: 'audio/u51_rf_bed.mp3', pet: 'audio/u51_rf_pet.mp3',
    pen: 'audio/u51_rf_pen.mp3', men: 'audio/w_men.mp3', kit: 'audio/w_kit.mp3', hat: 'audio/u53_w_hat.mp3',
    rip: 'audio/w_rip.mp3', red: 'audio/w_red.mp3', let: 'audio/w_let.mp3', log: 'audio/w_log.mp3',
    win: 'audio/w_win.mp3', box: 'audio/u6_w_box.mp3', fox: 'audio/u6_w_fox.mp3', zip: 'audio/u6_w_zip.mp3',
    zap: 'audio/nk_w_zap.mp3'
  };

  function groupById(id) { return GROUPS.filter((g) => g.id === id)[0] || null; }
  function lettersOf(group) { return group.letters.map((id) => BY[id]); }
  function taughtThrough(group) {
    const out = [];
    GROUPS.forEach((g) => { if (g.n <= group.n) out.push(...lettersOf(g)); });
    return out;
  }
  function earlierLetters(group) {
    const out = [];
    GROUPS.forEach((g) => { if (g.n < group.n) out.push(...lettersOf(g)); });
    return out;
  }
  function gamesFor(group) { return GAME_DEFS.filter((g) => !g.min || group.n >= g.min); }
  function lettersIn(word) {
    return String(word || '').toLowerCase().replace(/[^a-z]/g, '').split('');
  }
  function taughtSet(group) {
    const set = {};
    taughtThrough(group).forEach((L) => { set[L.id] = 1; });
    return set;
  }
  function wordOk(group, word) {
    const set = taughtSet(group);
    const chars = lettersIn(word);
    if (word.toLowerCase().indexOf('qu') === 0) {
      return chars.every((ch) => set[ch]) && chars[0] === 'q' && chars[1] === 'u';
    }
    return chars.length > 0 && chars.every((ch) => set[ch]);
  }
  function readable(group) {
    return BANK.filter((item) => item.g <= group.n && wordOk(group, item.w) && (!item.line || item.line.split(/\s+/).every((part) => wordOk(group, part.replace(/[^A-Za-z]/g, '')))));
  }
  /* Placeholder lists until /workspace/reading-program/learn_letters/program.json arrives.
     That file may be { lessons: [ { id: "g1", read: ["am", "at", "Sam", "sat"] } ] }. */
  const PLACEHOLDER_READ = {
    g1: ['am', 'at', 'Sam', 'sat'],
    g2: ['pin', 'fin', 'map', 'sit'],
    g3: ['cat', 'sun', 'cup', 'mom'],
    g4: ['dog', 'bed', 'bus', 'kit'],
    g5: ['hat', 'ran', 'red', 'web'],
    g6: ['jam', 'box', 'fox', 'quit'],
    g7: ['van', 'zip', 'Zip', 'zap']
  };
  const READ_KEY = 'ir_letters_read';
  let program = null;
  function bankItem(word) {
    return BANK.filter((item) => item.w === word)[0] || { w: word, g: 1 };
  }
  function lessonRead(group) {
    const lessons = program && program.lessons;
    let names = null;
    if (Array.isArray(lessons)) {
      const row = lessons.filter((item) => item && item.id === group.id)[0];
      if (row && row.read && row.read.length) names = row.read;
    } else if (lessons && lessons[group.id] && lessons[group.id].read && lessons[group.id].read.length) {
      names = lessons[group.id].read;
    }
    if (!names) names = PLACEHOLDER_READ[group.id] || [];
    return names.filter((word) => wordOk(group, word)).map(bankItem);
  }
  function readBank() {
    try {
      const list = JSON.parse(localStorage.getItem(READ_KEY) || '[]');
      return Array.isArray(list) ? list.filter((word) => typeof word === 'string' && word) : [];
    } catch (e) { return []; }
  }
  function rememberWord(word) {
    const list = readBank();
    if (list.some((item) => item.toLowerCase() === String(word).toLowerCase())) return list;
    list.push(word);
    try { localStorage.setItem(READ_KEY, JSON.stringify(list)); } catch (e) { /* keep the list in memory for this page */ }
    return list;
  }
  let programReady = null;
  function ensureProgram() {
    if (program && program.lessons) return Promise.resolve(program);
    if (!programReady) {
      programReady = fetch('foundation/data/program.json').then((res) => (res && res.ok ? res.json() : null)).then((data) => {
        if (data && data.lessons) program = data;
        return program;
      }).catch(() => program);
    }
    return programReady;
  }
  ensureProgram();
  const DAY_KEY = 'ir_ll_day';
  const PRINT_FONTS = ['llfont-a', 'llfont-b', 'llfont-c'];
  function dayOf(group) {
    try {
      const all = JSON.parse(sessionStorage.getItem(DAY_KEY) || '{}');
      const n = Number(all[group.id]);
      if (n >= 1 && n <= 4) return n;
    } catch (e) { /* day 1 */ }
    return 1;
  }
  function setDay(group, n) {
    let all = {};
    try { all = JSON.parse(sessionStorage.getItem(DAY_KEY) || '{}'); } catch (e) { all = {}; }
    all[group.id] = n;
    try { sessionStorage.setItem(DAY_KEY, JSON.stringify(all)); } catch (e2) { /* this page still uses n */ }
  }
  function dayFromLabel(label) {
    const m = /Day\s+(\d+)/i.exec(label || '');
    return m ? Number(m[1]) : 1;
  }
  function fadeStep(group, letterId) {
    const day = dayOf(group);
    const list = program && program.lessons;
    if (Array.isArray(list)) {
      const rows = list.filter((item) => item.group === 'G' + group.n && dayFromLabel(item.label) === day);
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i].fade && rows[i].fade.letters && rows[i].fade.letters[letterId];
        const step = row && row.start_step;
        if (step === 'picture' || step === 'outline' || step === 'plain') return step;
      }
    }
    if (day <= 1) return 'picture';
    if (day === 2) return 'outline';
    return 'plain';
  }
  function artUrl(id) {
    const list = program && program.letters;
    const row = list && list.filter((item) => item.letter === id)[0];
    if (!row || !row.art) return '';
    return 'foundation/' + String(row.art).replace(/^\.?\//, '');
  }
  function letterCard(L) {
    const step = fadeStep({ id: 'g' + (L.group || 1), n: L.group || 1 }, L.id);
    return letterCardStep(L, step);
  }
  function letterCardStep(L, step, n) {
    const look = printLook(L.id, n || 0);
    const plain = h('b', { class: 'llplain' + (step === 'plain' ? ' ' + look.className : '') }, step === 'plain' ? look.text : L.id);
    const src = artUrl(L.id);
    if (step === 'plain' || !src) return h('span', { class: 'llfade plain' }, plain);
    const img = h('img', { src: src, alt: pictureWord(L.id) });
    if (step === 'outline') return h('span', { class: 'llfade outline' }, img, plain);
    return h('span', { class: 'llfade picture' }, img, plain);
  }
  function printLook(text, n) {
    const raw = String(text);
    return { className: PRINT_FONTS[n % PRINT_FONTS.length], text: raw.toLowerCase() };
  }
  function letterInfo(id) {
    return program && program.letters && program.letters.filter((row) => row.letter === id)[0];
  }
  function cueFor(id) {
    const info = letterInfo(id);
    if (info && info.cue) return info.cue;
    const mem = MEMORY[id];
    return mem ? mem.action : '';
  }
  function stepsFor(group) {
    const day = dayOf(group);
    return LESSON.filter((step) => {
      if (step.id === 'say') return day === 2;
      if (step.id === 'check') return day >= 3;
      return true;
    });
  }
  function hintButton(ids) {
    const pop = h('span', { class: 'llhintpop', hidden: true });
    let timer = 0;
    const b = h('button', { class: 'llhint', type: 'button' }, 'Hint');
    b.addEventListener('click', () => {
      const lines = (ids || []).map(cueFor).filter(Boolean);
      if (!lines.length) return;
      pop.innerHTML = '';
      lines.forEach((line) => pop.append(h('p', null, String(line).replace(/'/g, '').replace(/\s*\+\s*/g, '. ').replace(/\s+/g, ' ').trim())));
      pop.hidden = false;
      pop.classList.remove('fade');
      clearTimeout(timer);
      timer = setTimeout(() => pop.classList.add('fade'), 900);
      setTimeout(() => { pop.hidden = true; pop.classList.remove('fade'); }, 1700);
    });
    return h('span', { class: 'llhintwrap' }, b, pop);
  }
  function wordsFor(group) {
    const planned = lessonRead(group);
    if (planned.length) return planned;
    const all = readable(group);
    const fresh = shuffle(all.filter((item) => item.g === group.n));
    const old = shuffle(all.filter((item) => item.g < group.n));
    return shuffle(fresh.slice(0, 6).concat(old.slice(0, 2)));
  }
  function graphemes(word) {
    const known = window.IRPhonemes && IRPhonemes.of(word);
    if (known) {
      const written = String(word).replace(/[^A-Za-z]/g, '');
      if (known.join('') === written.toLowerCase()) {
        return known.map((id, i) => ({ g: written.charAt(i), id: id }));
      }
      return known.map((id) => ({ g: id, id: id }));
    }
    const out = [];
    let i = 0;
    if (word.toLowerCase().indexOf('qu') === 0) {
      out.push({ g: word.slice(0, 2), id: 'q' });
      i = 2;
    }
    for (; i < word.length; i++) out.push({ g: word[i], id: word[i].toLowerCase() });
    return out;
  }
  function blendWord(key) {
    const known = window.IRPhonemes && IRPhonemes.of(key);
    const parts = known || String(key || '').split('');
    const playable = parts.filter((id) => PHONEME_SRC[id]);
    if (!playable.length || playable.length !== parts.length) return Promise.resolve(false);
    return playable.reduce((chain, id) => chain.then(() => playPhoneme(id).then(() => sleep(150))), Promise.resolve(true));
  }
  /* Whole words: the Foundations word clip (one voice for every word, see js/foundation/voice.js).
     WORD_AUDIO is only a backup for a word with no Foundations clip. */
  function playWord(word) {
    const key = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!key) return Promise.resolve(false);
    if (IR.voice && IR.voice.wordSrc(key)) return IR.voice.word(key);
    const src = WORD_AUDIO[key];
    if (src) return Snd.play(src);
    return IR.voice ? IR.voice.word(key) : Promise.resolve(false);
  }
  /* Story lines: Frill reads the whole sentence when it has a recording, otherwise word by word. */
  function playStory(text) {
    if (IR.voice) return IR.voice.story(text);
    const words = String(text || '').split(/\s+/).filter(Boolean);
    return words.reduce((chain, word) => chain.then(() => playWord(word).then(() => sleep(160))), Promise.resolve(false));
  }
  function sayRead(word) {
    return playWord(word);
  }
  function stepDone(group, id) {
    if (id === 'games') return gamesFor(group).every((game) => IR.isDone(doneId(group, game.id)));
    return IR.isDone(doneId(group, id));
  }
  function doneId(group, game) { return 'll_' + group.id + '_' + game; }
  function glyph(id, upper) { return upper ? id.toUpperCase() : id; }

  function soundKey(word) {
    const raw = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
    const alias = {
      mmm: 'm', em: 'm', sss: 's', ess: 's', tee: 't', ttt: 't', ay: 'a', ah: 'a',
      nnn: 'n', en: 'n', fff: 'f', eff: 'f', lll: 'l', ell: 'l', rrr: 'r',
      vvv: 'v', vee: 'v', zzz: 'z', zee: 'z', pee: 'p', dee: 'd', kay: 'k', bee: 'b',
      jee: 'j', eh: 'e', ih: 'i', uh: 'u', ee: 'ee', oh: 'oh'
    };
    if (alias[raw]) return alias[raw];
    if (raw.length === 1) return raw;
    if (/^(m{2,}|s{2,}|t{2,}|n{2,}|f{2,}|l{2,}|r{2,}|v{2,}|z{2,})$/.test(raw)) return raw.charAt(0);
    return '';
  }
  /* a and I are words. Other one-letter tokens are sounds and stay out of the spoken line. */
  function speakLinePlan(text) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const spoken = [];
    words.forEach((word, i) => {
      const raw = String(word).replace(/[^A-Za-z]/g, '');
      if (/^(a|A|I)$/.test(raw) || !soundKey(word)) spoken.push(i);
    });
    return { words: words, spoken: spoken };
  }
  function speakPlain(text) {
    return new Promise((resolve) => {
      try {
        if (!window.speechSynthesis || !text) { resolve(false); return; }
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.82;
        let done = false;
        const fin = () => { if (done) return; done = true; resolve(true); };
        u.onend = fin;
        u.onerror = fin;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
        setTimeout(fin, 2200);
      } catch (e) { resolve(false); }
    });
  }
  /* Directions play Frill's recording. One word plays its word clip. A lone sound plays only a human recording.
     a and I are words, never sounds. */
  function speak(text, who) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return Promise.resolve(false);
    if (IR.voice) {
      if (IR.voice.lineSrc(text, who)) return IR.voice.line(text, who);
      if (words.length === 1) {
        const raw = words[0].replace(/[^A-Za-z]/g, '');
        const key = /^(a|A|I)$/.test(raw) ? '' : soundKey(words[0]);
        if (key) return playPhoneme(key);
        return playWord(words[0]);
      }
      return IR.voice.line(text, who);
    }
    const keys = words.map((word) => soundKey(word));
    const sounds = keys.filter(Boolean);
    const spoken = words.filter((word, i) => !keys[i]).join(' ');
    const playSounds = () => sounds.reduce((chain, key) => chain.then(() => (PHONEME_SRC[key] ? playPhoneme(key) : Promise.resolve(false))), Promise.resolve(false));
    if (!spoken) return playSounds();
    return playSounds().then(() => speakPlain(spoken));
  }
  function speakLine(host, text) {
    const plan = speakLinePlan(text);
    const words = plan.words;
    host.innerHTML = '';
    const spans = words.map((word, i) => {
      if (i) host.append(document.createTextNode(' '));
      const span = h('span', { class: 'llword' }, word);
      host.append(span);
      return span;
    });
    const mark = (n) => spans.forEach((span, i) => span.classList.toggle('on', i === n));
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !words.length) { resolve(false); return; }
      const said = plan.spoken.map((i) => words[i]).join(' ');
      if (!said) { resolve(false); return; }
      const u = new SpeechSynthesisUtterance(said);
      u.lang = 'en-US';
      u.rate = 0.82;
      let at = 0;
      let edged = false;
      u.onboundary = (ev) => {
        if (ev.name && ev.name !== 'word') return;
        edged = true;
        mark(plan.spoken[Math.min(at, plan.spoken.length - 1)]);
        at += 1;
      };
      let done = false;
      const fin = () => { if (done) return; done = true; mark(-1); resolve(true); };
      u.onend = fin;
      u.onerror = fin;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      const slice = 520;
      setTimeout(() => {
        if (edged || done) return;
        let i = 0;
        mark(plan.spoken[0]);
        const timer = setInterval(() => {
          i += 1;
          if (done || i >= plan.spoken.length) { clearInterval(timer); return; }
          mark(plan.spoken[i]);
        }, slice);
      }, 70);
      setTimeout(fin, Math.max(1600, words.length * slice + 500));
    });
  }
  /* Letter sounds come only from human recordings listed in js/foundation/voice.js (c uses the k recording).
     Nothing is generated for a missing sound: the button shows "sound coming soon" instead. */
  const PHONEME_SRC = {};
  ['a', 'ah', 'm', 'mmm', 's', 'sss', 't', 'p', 'f', 'fff', 'i', 'ih', 'n', 'nnn', 'o', 'd', 'c', 'k', 'u', 'uh', 'g', 'b', 'e', 'eh', 'h', 'r', 'rrr', 'l', 'lll', 'w',
    'j', 'y', 'x', 'q', 'v', 'vvv', 'z', 'zzz', 'ee', 'oh'].forEach((key) => {
    const src = IR.voice ? IR.voice.phonemeSrc(key) : '';
    if (src) PHONEME_SRC[key] = src;
  });
  function playPhoneme(key) {
    if (IR.foundationsSoundOff && IR.foundationsSoundOff()) return Promise.resolve(false);
    const src = PHONEME_SRC[key];
    if (!src) return Promise.resolve(false);
    return Snd.play(src);
  }
  function soundSoon(el, letter) {
    const root = el && el.closest ? (el.closest('.activity, .fs-kidintro, .fs-intro, .fs-chip, .ll1letter') || el) : el;
    const card = root && root.querySelector ? root.querySelector('.llcard, .llplain, .fs-kidart, b') : null;
    [card, el].forEach((node) => { if (node && node.classList) node.classList.add('sound-soon'); });
    const host = el && el.append ? el : card;
    if (host && host.append && !host.querySelector('.sound-soon-note')) host.append(h('small', { class: 'sound-soon-note' }, 'sound coming soon'));
    if (el && el.setAttribute) el.setAttribute('aria-label', (letter || 'This letter') + ', sound coming soon');
  }
  IR.playPhoneme = playPhoneme;
  IR.playWord = playWord;
  IR.playStory = playStory;
  IR.soundSoon = soundSoon;
  IR.speakLinePlan = speakLinePlan;
  function hear(L, kind, el) {
    if (!L) return Promise.resolve(false);
    if (kind === 'name') return Promise.resolve(false);
    if (IR.foundationsSoundOff && IR.foundationsSoundOff()) {
      soundSoon(el, L && L.id);
      return Promise.resolve(false);
    }
    if (PHONEME_SRC[L.id]) return playPhoneme(L.id);
    soundSoon(el, L.id);
    return Promise.resolve(false);
  }
  function nameTag(id) {
    return h('span', { class: 'fs-nametag is-quiet' }, h('span', { class: 'fs-nametext' }, 'My name is: ' + id));
  }
  function formation(L) {
    const marks = L.strokes.map((s, i) => {
      const n = String(i + 1);
      const path = '<path class="llstroke" d="' + s.d + '" fill="' + (s.dot ? '#2B2540' : 'none') + '" stroke="#2B2540" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"' + (s.dot ? '' : ' marker-end="url(#llarrow)"') + '/>';
      return path + '<circle cx="' + s.nx + '" cy="' + s.ny + '" r="11" fill="#F28C00" stroke="#2B2540" stroke-width="2"/><text x="' + s.nx + '" y="' + (s.ny + 5) + '" text-anchor="middle" font-size="14" font-family="Andika,sans-serif" fill="#fff" font-weight="700">' + n + '</text>';
    }).join('');
    return '<svg viewBox="0 4 120 152" aria-hidden="true"><defs><marker id="llarrow" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="14" refY="8" orient="auto"><path d="M0 1 L16 8 L0 15 z" fill="#E8731C"/></marker></defs><line x1="18" y1="26" x2="104" y2="26" stroke="#C4B08A" stroke-width="3"/><line x1="18" y1="78" x2="104" y2="78" stroke="#C4B08A" stroke-width="2" stroke-dasharray="5 4"/><line x1="18" y1="116" x2="104" y2="116" stroke="#C4B08A" stroke-width="3"/>' + marks + '</svg>';
  }
  function take(pool, n) {
    const out = [];
    let bag = [];
    while (out.length < n) {
      if (!bag.length) bag = shuffle(pool);
      out.push(bag.pop());
    }
    return out;
  }
  /* Twelve rounds: the first few stay with the earlier letters, then the whole set mixes in. */
  function plan12(pool) {
    const n = 12;
    if (!pool.length) return [];
    const early = pool.slice(0, Math.max(1, Math.ceil(pool.length / 2)));
    const out = [];
    for (let i = 0; i < n; i++) {
      const bag = i < 4 ? early : pool;
      out.push(bag[i % bag.length]);
    }
    return out;
  }
  const LIKE = { a: 'ocdu', m: 'nwh', s: 'zcf', t: 'ilf', p: 'bdq', f: 'vth', i: 'ljt', n: 'mhu', o: 'acu', d: 'bpq', c: 'oea', u: 'nao', g: 'qjy', b: 'dph', e: 'cao', k: 'cgx', h: 'nbl', r: 'n', l: 'itf', w: 'vu', j: 'giy', y: 'vjg', x: 'kz', q: 'gp', v: 'fw', z: 's' };
  function options(correct, pool, n) {
    const likes = (LIKE[correct.id] || '').split('').map((id) => pool.filter((x) => x.id === id)[0]).filter(Boolean);
    const rest = shuffle(pool.filter((x) => x.id !== correct.id && likes.indexOf(x) < 0));
    const picked = [correct];
    likes.forEach((x) => { if (picked.length < n) picked.push(x); });
    rest.forEach((x) => { if (picked.length < n) picked.push(x); });
    return shuffle(picked);
  }

  function listPage(app) {
    IR.newScreen();
    const items = GROUPS.map((g) => {
      const steps = stepsFor(g);
      const done = steps.filter((step) => stepDone(g, step.id)).length;
      return { g: g, done: done, total: steps.length };
    });
    const finished = items.filter((it) => it.done === it.total).length;
    const bar = h('div', { class: 'gamebar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': items.length, 'aria-valuenow': finished },
      h('i', { style: 'width:' + Math.round(finished / items.length * 100) + '%' }));
    const cards = items.map((it) => h('li', null, h('button', {
      class: 'u5card llgroup' + (it.done === it.total ? ' done' : ''),
      type: 'button',
      'aria-label': 'Team ' + it.g.n + ', ' + it.g.letters.join(', ') + '.',
      onclick: () => { Snd.stop(); location.hash = '#/foundation/letters/' + it.g.id; }
    },
      h('span', { class: 'u5ord' }, String(it.g.n)),
      h('span', { class: 'u5name' }, it.g.letters.join(', ')),
      h('span', { class: 'u5min' }, it.done + ' of ' + it.total),
      it.done === it.total ? h('span', { class: 'u5mark', 'aria-hidden': 'true' }, icon('check')) : null)));
    app.append(h('div', { class: 'screen trailscreen unitpage u5menu llpage lllist' },
      h('header', { class: 'uA-top' }, IR.ui.pageNav('#/foundation'),
        h('h1', { class: 'uA-title' }, 'Learn the Letters')),
      h('main', { class: 'u5main' },
        h('div', { class: 'llintro' },
          h('img', { src: 'img/zipA.webp', alt: '' }),
          h('img', { src: 'img/frill.webp', alt: '' }),
          h('p', null, 'Seven teams, before Unit 1. This is not a unit.'),
          h('p', null, 'Same steps every time.')),
        h('div', { class: 'u5teachrow' }, h('button', { class: 'btn teachgo', type: 'button', onclick: () => { if (IR.teach) IR.teach.toggle(true); } }, 'Teacher mode')),
        h('div', { class: 'u5prog' }, bar, h('span', { class: 'u5count' }, finished + ' of ' + items.length)),
        h('ol', { class: 'u5grid llgroups' }, ...cards))));
    if (IR.teach) IR.teach.sync();
  }

  function startLetters(group) {
    const lessons = lessonsOf(group);
    const map = doneMap();
    const next = lessons.filter((lesson) => !map[String(lesson.lesson_number)])[0] || lessons[0];
    if (!next) return;
    Snd.stop();
    if (group.id === 'g1' && next.lesson_number === 1) { location.hash = '#/foundation/sample'; return; }
    location.hash = lessonHash(group, next, flowFor(next)[0].id);
  }
  const MOUTH = '<svg viewBox="0 0 88 64" aria-hidden="true"><ellipse cx="44" cy="34" rx="36" ry="22" fill="#FFE4D6" stroke="#E39A86" stroke-width="3"/><path d="M16 30 Q44 58 72 30 Q44 44 16 30Z" fill="#E23B4A" stroke="#8E1D2C" stroke-width="4" stroke-linejoin="round"/><path d="M24 33 Q44 50 64 33 Q44 41 24 33Z" fill="#4A1020"/><ellipse cx="44" cy="40" rx="11" ry="6" fill="#F08A98"/></svg>';
  const GAME_ART = {
    find: 'foundation/img/games/icons/find.svg',
    match: 'foundation/img/games/icons/case.svg',
    sound: 'foundation/img/games/icons/first.svg',
    feed: 'foundation/img/games/icons/zip.svg',
    review: 'foundation/img/games/icons/review.svg'
  };
  const TEAM1_DAY_ICON = {
    pop: 'foundation/img/games/icons/pop.svg',
    feed: 'foundation/img/games/icons/feed.svg',
    catch: 'foundation/img/games/icons/catch.svg',
    hunt: 'foundation/img/games/icons/hunt.svg',
    build: 'foundation/img/games/icons/build.svg',
    ears: 'foundation/img/games/icons/blend.svg',
    flash: 'foundation/img/games/icons/flash.svg',
    match: 'foundation/img/games/icons/read.svg',
    sound: 'foundation/img/games/icons/sound.svg',
    sort: 'foundation/img/games/icons/sort.svg',
    count: 'foundation/img/games/icons/count.svg'
  };
  const TEAM1_MORE_ICON = {
    find: 'foundation/img/games/icons/find.svg',
    match: 'foundation/img/games/icons/case.svg',
    sound: 'foundation/img/games/icons/first.svg',
    feed: 'foundation/img/games/icons/zip.svg'
  };
  const TEAM_TILE_WORDS = {
    g3: { two: 'on', three: 'dot' },
    g4: { two: 'bed', three: 'bag' },
    g5: { two: 'log', three: 'hat' }
  };
  function tileSvg(inner) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFF1E2"/>' + inner + '</svg>'
    );
  }
  function tileText(x, y, size, text, fill) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Andika,sans-serif" font-size="' + size + '" font-weight="700" fill="' + (fill || '#2B2540') + '">' + text + '</text>';
  }
  function teamGameIcon(group, id) {
    const words = TEAM_TILE_WORDS[group.id];
    if (!words) return '';
    const L = group.letters;
    const a = L[0];
    const b = L[1];
    const c = L[2];
    const d = L[3];
    if (id === 'pop') {
      return tileSvg('<circle cx="24" cy="28" r="14" fill="#D7F4FF" stroke="#7EC8E3" stroke-width="3"/>' +
        '<circle cx="40" cy="40" r="11" fill="#FFE7A8" stroke="#F28C00" stroke-width="3"/>' +
        '<circle cx="48" cy="18" r="5" fill="#fff" stroke="#F28C00" stroke-width="2"/>' +
        tileText(24, 33, 16, a));
    }
    if (id === 'feed' || id === 'zip') {
      return tileSvg('<circle cx="32" cy="28" r="14" fill="#7ED0A0"/>' +
        '<circle cx="27" cy="26" r="2" fill="#2B2540"/><circle cx="37" cy="26" r="2" fill="#2B2540"/>' +
        '<path d="M27 33 Q32 37 37 33" fill="none" stroke="#2B2540" stroke-width="2"/>' +
        '<rect x="18" y="44" width="28" height="12" rx="6" fill="#F28C00"/>' +
        tileText(32, 53, 9, c, '#fff'));
    }
    if (id === 'hunt') {
      return tileSvg('<circle cx="32" cy="34" r="16" fill="none" stroke="#F28C00" stroke-width="3"/>' +
        '<path d="M44 46 L54 56" stroke="#C95A10" stroke-width="4" stroke-linecap="round"/>' +
        tileText(32, 39, 16, d));
    }
    if (id === 'build') {
      return tileSvg('<rect x="8" y="34" width="20" height="20" rx="4" fill="#fff" stroke="#C4A574" stroke-width="3" stroke-dasharray="4 3"/>' +
        '<rect x="34" y="34" width="20" height="20" rx="4" fill="#fff" stroke="#C4A574" stroke-width="3" stroke-dasharray="4 3"/>' +
        '<rect x="22" y="8" width="18" height="18" rx="4" fill="#F28C00"/>' +
        tileText(31, 21, 13, a, '#fff'));
    }
    if (id === 'flash') {
      return tileSvg('<rect x="14" y="12" width="36" height="40" rx="6" fill="#fff" stroke="#F28C00" stroke-width="3"/>' +
        tileText(32, 38, 18, b));
    }
    if (id === 'match') {
      return tileSvg('<rect x="8" y="12" width="22" height="22" rx="4" fill="#fff" stroke="#E4D6B4" stroke-width="2"/>' +
        '<circle cx="19" cy="23" r="6" fill="#F28C00"/>' +
        '<rect x="34" y="16" width="22" height="14" rx="4" fill="#fff" stroke="#F28C00" stroke-width="2"/>' +
        tileText(45, 27, words.two.length > 2 ? 9 : 11, words.two) +
        '<path d="M16 44 H48" stroke="#C4A574" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M20 52 H44" stroke="#C4A574" stroke-width="3" stroke-linecap="round"/>');
    }
    if (id === 'sort') {
      return tileSvg('<path d="M8 28 H28 L24 50 H12 Z" fill="#D7F4FF" stroke="#4C8DFF" stroke-width="2"/>' +
        '<path d="M36 28 H56 L52 50 H40 Z" fill="#FFE7A8" stroke="#F28C00" stroke-width="2"/>' +
        tileText(18, 44, 12, a) +
        '<circle cx="46" cy="16" r="7" fill="#fff" stroke="#E8731C" stroke-width="2"/>' +
        tileText(46, 20, 10, b));
    }
    if (id === 'count') {
      return tileSvg(tileText(32, 24, 14, words.three) +
        '<circle cx="16" cy="44" r="7" fill="#F28C00"/><circle cx="32" cy="44" r="7" fill="#F28C00"/>' +
        '<circle cx="48" cy="44" r="7" fill="#fff" stroke="#F28C00" stroke-width="3"/>' +
        tileText(16, 48, 10, '1', '#fff') + tileText(32, 48, 10, '2', '#fff') + tileText(48, 48, 10, '3', '#C95A10'));
    }
    if (id === 'find') {
      return tileSvg('<g font-family="Andika,sans-serif" font-size="12" font-weight="700" fill="#2B2540" text-anchor="middle">' +
        '<text x="18" y="24">' + a + '</text><text x="32" y="24">' + b + '</text><text x="46" y="24">' + c + '</text>' +
        '<text x="18" y="40">' + d + '</text><text x="46" y="40">' + a + '</text>' +
        '<text x="18" y="54">' + b + '</text><text x="32" y="54">' + c + '</text><text x="46" y="54">' + d + '</text></g>' +
        '<circle cx="32" cy="36" r="9" fill="none" stroke="#F28C00" stroke-width="3"/>' +
        tileText(32, 40, 12, a, '#C95A10'));
    }
    if (id === 'case') {
      return tileSvg('<rect x="8" y="14" width="22" height="36" rx="6" fill="#F28C00"/>' +
        '<rect x="34" y="14" width="22" height="36" rx="6" fill="#fff" stroke="#E8731C" stroke-width="3"/>' +
        tileText(19, 40, 22, a.toUpperCase(), '#fff') + tileText(45, 40, 22, a));
    }
    if (id === 'first') {
      return tileSvg('<circle cx="36" cy="36" r="16" fill="#F28C00"/>' +
        '<circle cx="16" cy="18" r="10" fill="#C95A10"/>' +
        tileText(16, 22, 12, a, '#fff'));
    }
    if (id === 'review') {
      return tileSvg('<circle cx="16" cy="32" r="8" fill="#D7F4FF" stroke="#1FA6A6" stroke-width="2"/>' +
        '<circle cx="32" cy="32" r="8" fill="#FFE7A8" stroke="#F28C00" stroke-width="2"/>' +
        '<circle cx="48" cy="32" r="8" fill="#fff" stroke="#C95A10" stroke-width="2"/>' +
        tileText(16, 36, 11, a) + tileText(32, 36, 11, b) + tileText(48, 36, 11, c));
    }
    return '';
  }
  const CARD_PICS = {
    a: [{ src: 'foundation/img/objects/ant.jpg', name: 'ant' }, { src: 'foundation/img/letters/a_apple.jpg', name: 'apple' }, { src: 'foundation/img/objects/apple.jpg', name: 'apple' }],
    m: [{ src: 'foundation/img/objects/mango.jpg', name: 'mango' }, { src: 'foundation/img/letters/m_manny_mangrove.jpg', name: 'mango' }, { src: 'foundation/img/story/one-mat.jpg', name: 'mat' }],
    s: [{ src: 'foundation/img/letters/s_sami_sea_snake.jpg', name: 'snake' }, { src: 'foundation/img/objects/sun.jpg', name: 'sun' }],
    t: [{ src: 'foundation/img/letters/t_tama_sea_turtle.jpg', name: 'turtle' }, { src: 'foundation/img/objects/top.jpg', name: 'top' }],
    p: [{ src: 'foundation/img/story/one-pan.jpg', name: 'pan' }, { src: 'foundation/img/story/allit-p-pigs.jpg', name: 'pigs' }, { src: 'foundation/img/letters/p_puku_pufferfish.jpg', name: 'pufferfish' }],
    f: [{ src: 'foundation/img/story/one-fin.jpg', name: 'fin' }, { src: 'foundation/img/story/allit-f-fish.jpg', name: 'fish' }, { src: 'foundation/img/letters/f_fumi_fish.jpg', name: 'fish' }],
    i: [{ src: 'foundation/img/letters/i_iggy_insect.jpg', name: 'insect' }, { src: 'foundation/img/story/allit-i-insects.jpg', name: 'insects' }],
    n: [{ src: 'foundation/img/letters/n_nobu_noodle.jpg', name: 'noodle' }, { src: 'foundation/img/story/allit-n-newts.jpg', name: 'newts' }],
    o: [{ src: 'foundation/img/letters/o_ollie_octopus.jpg', name: 'octopus' }],
    d: [{ src: 'foundation/img/letters/d_dai_dog.jpg', name: 'dog' }, { src: 'foundation/img/objects/dot.jpg', name: 'dot' }],
    c: [{ src: 'foundation/img/letters/c_coco_crab.jpg', name: 'crab' }, { src: 'foundation/img/objects/cup.jpg', name: 'cup' }],
    u: [{ src: 'foundation/img/letters/u_umbrella.jpg', name: 'umbrella' }],
    g: [{ src: 'foundation/img/letters/g_gogo_goat.jpg', name: 'goat' }],
    b: [{ src: 'foundation/img/letters/b_bani_ball.jpg', name: 'ball' }, { src: 'foundation/img/objects/bed.jpg', name: 'bed' }],
    e: [{ src: 'foundation/img/letters/e_ellie_elephant.jpg', name: 'elephant' }],
    k: [{ src: 'foundation/img/letters/k_kiko_kite.jpg', name: 'kite' }, { src: 'foundation/img/objects/key.jpg', name: 'key' }],
    h: [{ src: 'foundation/img/letters/h_hana_hat.jpg', name: 'hat' }, { src: 'foundation/img/objects/hen.jpg', name: 'hen' }],
    r: [{ src: 'foundation/img/letters/r_ruri_robin.jpg', name: 'robin' }, { src: 'foundation/img/objects/rat.jpg', name: 'rat' }],
    l: [{ src: 'foundation/img/objects/lily.jpg', name: 'lily' }, { src: 'foundation/img/objects/leaf.jpg', name: 'leaf' }],
    w: [{ src: 'foundation/img/letters/w_wawa_wave.jpg', name: 'wave' }, { src: 'foundation/img/objects/web.jpg', name: 'web' }],
    j: [
      { src: 'foundation/img/objects/jam.jpg', name: 'jam', word: 'jam' },
      { src: 'foundation/img/objects/jet.jpg', name: 'jet', word: 'jet' },
      { src: 'foundation/img/objects/jug.jpg', name: 'jug', word: 'jug' }
    ],
    y: [
      { src: 'foundation/img/letters/y_yumi_purple_yam.jpg', name: 'yam', word: 'yam' },
      { src: 'foundation/img/objects/yak.jpg', name: 'yak', word: 'yak' },
      { src: 'foundation/img/story/allit-y-yams.jpg', name: 'yams', word: 'yam' }
    ],
    x: [
      { src: 'foundation/img/letters/x_box.jpg', name: 'box', word: 'box' },
      { src: 'foundation/img/objects/fox.jpg', name: 'fox', word: 'fox' },
      { src: 'foundation/img/objects/six.jpg', name: 'six', word: 'six' }
    ],
    q: [
      { src: 'foundation/img/letters/q_quinn_quail.jpg', name: 'quail', word: 'quit' },
      { src: 'foundation/img/story/allit-q-quail.jpg', name: 'quail', word: 'quit' }
    ],
    v: [
      { src: 'foundation/img/story/allit-v-van.jpg', name: 'van', word: 'van' },
      { src: 'foundation/img/objects/vet.jpg', name: 'vet', word: 'vet' }
    ],
    z: [
      { src: 'img/zipA.webp', name: 'zip', word: 'zip' },
      { src: 'foundation/img/story/allit-z-zigzag.jpg', name: 'zap', word: 'zap' },
      { src: 'foundation/img/story/zip-van.jpg', name: 'zip', word: 'zip' }
    ]
  };
  function cardPics(ids) {
    const out = {};
    ids.forEach((id) => { out[id] = (CARD_PICS[id] || []).slice(); });
    return out;
  }
  /* Twelve rounds. Each sound gets a fair share. A picture shows at most twice, and two pictures never trade places back and forth. */
  function firstRounds(pool) {
    const ids = pool.map((L) => L.id);
    const by = {};
    pool.forEach((L) => { by[L.id] = L; });
    const counts = {};
    ids.forEach((id) => { counts[id] = 0; });
    const order = [];
    while (order.length < 12) {
      let least = counts[ids[0]];
      ids.forEach((id) => { if (counts[id] < least) least = counts[id]; });
      const tied = ids.filter((id) => counts[id] === least);
      const id = tied[order.length % tied.length];
      counts[id] += 1;
      order.push(id);
    }
    const used = {};
    const recent = [];
    const rounds = [];
    order.forEach((id, i) => {
      const L = by[id];
      const bag = (CARD_PICS[id] || []).filter((pic) => pic && pic.src);
      const pics = bag.length ? bag : [{ src: artUrl(id), word: (L && L.word) || id }];
      let pic = null;
      for (let k = 0; k < pics.length; k++) {
        const cand = pics[(i + k) % pics.length];
        if ((used[cand.src] || 0) >= 2) continue;
        if (recent.length && cand.src === recent[recent.length - 1]) continue;
        if (recent.length >= 2 && cand.src === recent[recent.length - 2]) continue;
        pic = cand;
        break;
      }
      if (!pic) {
        pic = pics.filter((cand) => (used[cand.src] || 0) < 2 && cand.src !== recent[recent.length - 1])[0] || pics[i % pics.length];
      }
      used[pic.src] = (used[pic.src] || 0) + 1;
      recent.push(pic.src);
      rounds.push({ letter: L, pic: pic, reveal: id, nChoices: i < 6 ? 3 : Math.min(4, Math.max(3, pool.length)) });
    });
    return rounds;
  }
  function soundPool(group) {
    const mine = lettersOf(group);
    if (!group || group.n !== 7) return mine;
    const review = ['a', 'm', 's', 't', 'p', 'n'].map((id) => BY[id]).filter(Boolean);
    return mine.concat(review);
  }
  /* A real picture of each word (painted art already in the app). Words with no clear picture (am, at, it, got...) stay out of picture games. */
  const WORD_PIC = {
    mat: 'foundation/img/story/single-mat.jpg', sat: 'foundation/img/scenes/sat.jpg', mats: 'foundation/img/scenes/mats.jpg',
    pan: 'foundation/img/story/single-pan.jpg', map: 'img/u11-map.jpg', man: 'img/u11-man.jpg', fan: 'img/u11-fan.jpg',
    pin: 'foundation/img/story/single-pin.jpg', fin: 'foundation/img/story/single-fin.jpg', nap: 'img/u11-sam-nap.jpg',
    pot: 'foundation/img/objects/pot.jpg', top: 'foundation/img/objects/top.jpg', dot: 'foundation/img/objects/dot.jpg',
    cup: 'foundation/img/objects/cup.jpg', pup: 'foundation/img/objects/pup.jpg', sun: 'foundation/img/objects/sun.jpg',
    bag: 'foundation/img/objects/bag.jpg', bed: 'foundation/img/objects/bed.jpg', pen: 'foundation/img/objects/pen.jpg',
    hen: 'foundation/img/objects/hen.jpg', rat: 'foundation/img/objects/rat.jpg', hat: 'foundation/img/objects/hat.jpg',
    log: 'foundation/img/objects/log.jpg', web: 'foundation/img/objects/web.jpg', jam: 'foundation/img/objects/jam.jpg',
    jet: 'foundation/img/objects/jet.jpg', van: 'foundation/img/story/single-van.jpg', yam: 'foundation/img/story/single-yam.jpg',
    fox: 'foundation/img/objects/fox.jpg', six: 'foundation/img/objects/six.jpg', vet: 'foundation/img/objects/vet.jpg',
    jug: 'foundation/img/objects/jug.jpg', yak: 'foundation/img/objects/yak.jpg'
  };
  IR.WORD_PIC = WORD_PIC;
  function teamOnePack() {
    const art = {
      a: 'foundation/img/letters/a_apple.jpg',
      m: 'foundation/img/letters/m_manny_mangrove.jpg',
      s: 'foundation/img/letters/s_sami_sea_snake.jpg',
      t: 'foundation/img/letters/t_tama_sea_turtle.jpg'
    };
    return {
      ids: ['a', 'm', 's', 't'],
      say: { a: 'ah', m: 'mmm', s: 'sss', t: 't' },
      art: art,
      pics: cardPics(['a', 'm', 's', 't']),
      words: [
        { text: 'mat', src: 'foundation/img/story/single-mat.jpg', parts: IRPhonemes.of('mat'), decoy: art.s },
        { text: 'sat', src: 'foundation/img/scenes/sat.jpg', parts: IRPhonemes.of('sat'), decoy: art.m },
        { text: 'mats', src: 'foundation/img/scenes/mats.jpg', parts: IRPhonemes.of('mats'), decoy: art.t }
      ],
      onDone(id) {
        IR.recordActivity('ll_g1_d1_' + id, 3);
        IR.touchStreak();
        IR.save();
      }
    };
  }
  function teamPack(group) {
    if (!group || group.id === 'g1') return teamOnePack();
    const ids = group.letters.slice();
    const art = {};
    const pics = {};
    ids.forEach((id) => {
      art[id] = letterArt(id);
      const word = pictureWord(id) || id;
      pics[id] = cardPics([id])[id] || [];
      if (!pics[id].length && art[id]) pics[id] = [{ src: art[id], name: word }];
    });
    const foils = [];
    GROUPS.forEach((g) => { if (g.n < group.n) foils.push.apply(foils, g.letters); });
    const mine = BANK.filter((item) => item.g === group.n && WORD_PIC[item.w]);
    const older = BANK.filter((item) => item.g < group.n && WORD_PIC[item.w]);
    const words = mine.concat(older).slice(0, 8).map((item) => ({
      text: item.w,
      src: WORD_PIC[item.w],
      parts: ((typeof IRPhonemes !== 'undefined' && IRPhonemes.of) ? IRPhonemes.of(item.w) : null) || lettersIn(item.w),
      decoy: art[ids[0]] || ''
    }));
    return {
      ids: ids,
      art: art,
      pics: pics,
      words: words,
      foils: foils,
      onDone(id) {
        IR.recordActivity('ll_' + group.id + '_d1_' + id, 3);
        IR.touchStreak();
        IR.save();
      }
    };
  }
  function teamGames(group, letter) {
    const older = gamesFor(group).map((game) => ({
      id: game.id,
      key: 'll-' + game.id,
      title: game.title,
      img: teamGameIcon(group, game.id === 'match' ? 'case' : (game.id === 'sound' ? 'first' : (game.id === 'feed' ? 'zip' : game.id))) || (group.id === 'g1' && TEAM1_MORE_ICON[game.id]) || GAME_ART[game.id] || '',
      alt: game.title,
      done: IR.isDone(doneId(group, game.id)),
      doneIcon: 'star',
      href: '#/foundation/letters/' + group.id + '/' + game.id
    }));
    if (!/^(g[1-7])$/.test(group.id) || !IR.day1Flow) return older;
    const ten = IR.day1Flow.GAMES.map((game) => ({
      id: game.id,
      key: 'd1-' + game.id,
      title: game.title,
      img: teamGameIcon(group, game.id) || TEAM1_DAY_ICON[game.id] || (game.faces ? '' : game.icon),
      imgs: null,
      alt: game.title,
      done: IR.isDone('ll_' + group.id + '_d1_' + game.id),
      doneIcon: 'star',
      go: () => {
        Snd.stop();
        location.hash = game.id === 'count'
          ? '#/foundation/letters/' + group.id + '/play/count' + (letter ? '/' + letter : '')
          : '#/foundation/letters/' + group.id + '/play/' + game.id;
      }
    }));
    return ten.concat(older);
  }
  function team1GameRows(games) {
    const by = {};
    games.forEach((game) => { by[game.key] = game; });
    function row(label, keys) {
      return { label: label, items: keys.map((key) => by[key]).filter(Boolean) };
    }
    return [
      row('Sounds', ['d1-pop', 'd1-catch', 'll-sound', 'd1-count', 'd1-sound']),
      row('Letters', ['d1-hunt', 'll-find', 'll-match', 'd1-feed', 'll-feed']),
      row('Words', ['d1-build', 'd1-ears', 'd1-match', 'd1-flash', 'd1-sort'])
    ];
  }
  const ALLIT = {
    j: { src: 'foundation/img/story/allit-j-jam.jpg', line: 'jellyfish jiggle in the jam!' },
    y: { src: 'foundation/img/story/allit-y-yams.jpg', line: 'yaks yank yummy yams!' },
    x: { src: 'foundation/img/story/allit-x-fox.jpg', line: 'a fox packs six boxes!' },
    q: { src: 'foundation/img/story/allit-q-quail.jpg', line: 'a quail quits the quilt!' },
    v: { src: 'foundation/img/story/allit-v-van.jpg', line: 'vines cover a van at the vet!' },
    z: { src: 'foundation/img/story/allit-z-zigzag.jpg', line: 'a bee zips and zaps in a zigzag!' }
  };
  function introSteps(letters) {
    const steps = [];
    letters.forEach((L) => {
      steps.push({ kind: 'sound', L: L });
      if (ALLIT[L.id]) steps.push({ kind: 'silly', L: L, allit: ALLIT[L.id] });
    });
    return steps;
  }
  function introScreen(app, group) {
    IR.newScreen();
    if (IR.zipShow) IR.zipShow.reset();
    const steps = introSteps(lettersOf(group));
    let i = 0;
    const stage = h('div', { class: 'fs-stage' });
    const next = h('button', { class: 'btn big next', type: 'button' }, 'Next');
    function show() {
      const step = steps[i];
      const L = step.L;
      stage.innerHTML = '';
      const pose = step.kind === 'silly'
        ? { kind: 'say', key: L.id, hint: 'Say it with me!' }
        : { kind: 'keyword', key: L.id, hint: 'Ears on!' };
      const buddy = IR.zipShow ? IR.zipShow.figure(IR.zipShow.next(pose)) : null;
      let body;
      if (step.kind === 'silly') {
        body = h('div', { class: 'fs-kidintro fs-silly' },
          h('img', { class: 'fs-allitpic', src: step.allit.src, alt: '' }),
          h('p', { class: 'fs-allitline' }, step.allit.line),
          h('p', { class: 'fs-allitcue' }, 'Say it fast 3 times.'));
        (IR.startPageAudio ? IR.startPageAudio(() => speak(step.allit.line))
          : (IR.afterOpenTap || ((fn) => fn()))(() => speak(step.allit.line)));
      } else {
        const src = artUrl(L.id);
        body = h('div', { class: 'fs-kidintro' },
          src ? h('img', { class: 'fs-kidart', src: src, alt: '' }) : letterCardStep(L, 'picture'),
          nameTag(L.id),
          h('div', { class: 'll1mouth' },
            h('span', { class: 'll1mouthico', html: MOUTH }),
            h('p', null, 'My sound is ' + L.sound)));
        const hello = i === 0 ? speak('Meet each letter.') : Promise.resolve(true);
        hello.then(() => hear(L, 'sound'));
      }
      stage.append(buddy ? h('div', { class: 'fs-withzip' }, buddy, body) : body);
      next.textContent = i >= steps.length - 1 ? 'Done' : 'Next';
    }
    next.addEventListener('click', () => {
      Snd.stop();
      try { speechSynthesis.cancel(); } catch (e) { /* quiet */ }
      if (i >= steps.length - 1) { location.hash = '#/foundation/letters/' + group.id; return; }
      i += 1;
      show();
    });
    /* Teacher Back: the previous letter (or the team page from the first one). */
    const stepBack = IR.stepBackBtn(() => {
      try { speechSynthesis.cancel(); } catch (e) { /* quiet */ }
      if (i > 0) { i -= 1; show(); return; }
      location.hash = '#/foundation/letters/' + group.id;
    });
    app.append(h('div', { class: 'screen trailscreen unitpage llpage fs-lesson' },
      h('header', { class: 'uA-top' },
        IR.ui.pageNav('#/foundation/letters/' + group.id),
        h('h1', { class: 'uA-title' }, 'Introduction')),
      h('main', { class: 'llmain fs-stagewrap' }, stage),
      h('div', { class: 'llnav' }, stepBack, next)));
    show();
  }
  function letterChip(id) {
    const L = BY[id];
    const src = artUrl(id);
    return h('div', { class: 'fs-chip' },
      src ? h('img', { class: 'fs-kidart', src: src, alt: '' }) : letterCardStep(L, 'picture'),
      nameTag(id),
      h('div', { class: 'll1mouth' },
        h('span', { class: 'll1mouthico', html: MOUTH }),
        h('p', null, 'My sound is ' + (L ? L.sound : ''))));
  }
  function teacherCorner(group) {
    if (!group || !SLIDES[group.id]) return null;
    const teach = teamTeacher(group) || {};
    return IR.teacherBox({ slides: teach.slides, files: teach.files, days: teach.days });
  }
  /* Teacher shelf. The student page is groupPage. */
  function teamShelf(app, group) {
    IR.newScreen();
    const base = '#/foundation/letters/' + group.id;
    const letters = lettersOf(group);
    app.append(h('div', { class: 'screen trailscreen unitpage u5menu llpage fs-group stepage ngpreview' },
      h('header', { class: 'uA-top' },
        IR.ui.pageNav('#/foundation'),
        h('h1', { class: 'uA-title' }, h('small', null, 'Team ' + group.n), 'Meet the Team'),
        teacherCorner(group)),
      IR.modeBar({
        note: false,
        labels: ['Introduction', 'Games', 'Read It'],
        gameClass: ' pics',
        before: h('div', { class: 'fs-meetrow' }, ...group.letters.map(letterChip)),
        lesson: [{ title: 'Meet the letters', go: () => { Snd.stop(); location.hash = base + '/intro'; } }],
        games: teamGames(group),
        story: {
          title: 'Read It',
          big: true,
          img: group.id === 'g1' ? 'foundation/img/scenes/am.jpg' : '',
          alt: 'Read it',
          go: () => { Snd.stop(); location.hash = base + '/read'; }
        }
      })));
    if (letters[0]) {
      speak('Meet each letter.').then(() => hear(letters[0], 'sound'));
    }
    if (IR.teach) IR.teach.sync();
  }

  function gamesPage(app, group) {
    IR.newScreen();
    const games = teamGames(group);
    const cards = games.map((game) => h('li', null, h('button', {
      class: 'tcard ll-gamecard' + (game.done ? ' is-done' : ''),
      type: 'button',
      'aria-label': game.title + (game.done ? '. Done.' : '.'),
      onclick: () => {
        Snd.stop();
        if (game.go) game.go();
        else location.hash = game.href;
      }
    },
      (game.imgs && game.imgs[0]) ? h('img', { class: 'llgameface', src: game.imgs[0], alt: '' }) : (game.img ? h('img', { class: 'llgameface', src: game.img, alt: '' }) : null),
      h('span', { class: 'tbody' },
        h('b', { class: 'tname' }, game.title),
        game.done ? h('span', { class: 'llcardone' }, icon('check'), 'Done') : null))));
    app.append(h('div', { class: 'screen fs-team' },
      h('header', { class: 'uA-top llbar' },
        IR.ui.pageNav('#/foundation/letters/' + group.id),
        h('h1', { class: 'uA-title' }, 'Games')),
      h('main', { class: 'fs-teammain' }, h('ol', { class: 'll-lessongrid ll-gamegrid' }, ...cards))));
  }

  function stepScreen(app, group, game) {
    const scr = IR.newScreen();
    let mistakes = 0;
    const fill = h('i');
    const bar = h('div', { class: 'pbar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': 0 }, fill);
    const roundEl = h('p', { class: 'qcount llround', 'aria-live': 'polite' }, '');
    const instrBox = h('div', { class: 'instr' });
    const stage = h('div', { class: 'stage' });
    const base = '#/foundation/letters/' + group.id;
    let backH = null;
    let nextH = null;
    const ctx = {
      scr: scr,
      stage: stage,
      miss() { mistakes++; },
      progress(f) {
        const v = Math.round(Math.max(0, Math.min(1, f)) * 100);
        fill.style.width = v + '%';
        bar.setAttribute('aria-valuenow', v);
      },
      showRound(x, n) {
        roundEl.textContent = 'Round ' + x + ' of ' + n;
        ctx.progress((x - 1) / Math.max(1, n));
      },
      setInstr(text) {
        instrBox.innerHTML = '';
        instrBox.style.display = text ? '' : 'none';
        if (text) { instrBox.append(speakerBtn(() => speak(text), 'Hear the directions'), h('span', { class: 'itext' }, text)); speak(text); }
      },
      setBack(fn) { backH = fn; },
      setNext(fn) { nextH = fn; },
      goBack() { Snd.stop(); if (backH && backH()) return; location.hash = base; },
      goNext() { Snd.stop(); if (nextH && nextH()) return; location.hash = base; },
      finish() {
        const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        IR.recordActivity(doneId(group, game.id), stars);
        IR.touchStreak();
        IR.save();
        ctx.progress(1);
        const list = teamGames(group);
        const at = list.findIndex((item) => item.id === game.id);
        const nxt = at >= 0 ? list[at + 1] : null;
        const ov = IR.engage.endScreen({
          title: game.title,
          stars: stars,
          backLabel: 'Games',
          nextLabel: nxt ? 'Next activity' : 'Back to the team',
          onBack: () => { location.hash = base; },
          onHome: () => { location.hash = '#/home'; },
          onNext: () => {
            if (nxt && nxt.go) nxt.go();
            else if (nxt && nxt.href) location.hash = nxt.href;
            else location.hash = base;
          }
        });
        ov.classList.add('llend');
        const again = ov.querySelector('.menulink');
        if (again) { again.classList.remove('menulink'); again.classList.add('btn', 'big', 'llagain'); }
        app.append(ov);
        Snd.play(A.sfx.done);
      }
    };
    const nextBtn = h('button', { class: 'btn big next', type: 'button', 'aria-label': 'Next', onclick: () => ctx.goNext() }, 'Next', icon('next'));
    const nav = h('div', { class: 'lesson-nav' }, nextBtn);
    const navApi = IR.simpleNav(nav, nextBtn, () => { Snd.stop(); location.hash = base; }, 'Back to lesson menu', ctx);
    const keepLabel = navApi.label;
    navApi.label = function (t) {
      keepLabel(t && String(t).trim() ? t : 'Next');
      nextBtn.hidden = false;
    };
    navApi.label('Next');
    ctx.setNextLabel = (t) => navApi.label(t);
    ctx.quietDone = () => {
      IR.recordActivity(doneId(group, game.id), mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1);
      IR.touchStreak();
      IR.save();
      location.hash = base;
    };
    ctx.finishRead = () => {
      IR.recordActivity(doneId(group, 'read'), mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1);
      IR.touchStreak();
      IR.save();
      location.hash = base + '/celebrate';
    };
    const screen = h('div', { class: 'screen lessonscreen nkstep u5step llstep' },
      h('header', { class: 'lesson-top' }, IR.ui.pageNav(base), bar),
      roundEl, instrBox, stage, nav);
    app.append(screen);
    IR.attachGameRules(ctx, screen, game.title);
    if (IR.wireUnitControls) IR.wireUnitControls(screen, ctx);
    if (IR.engage) IR.engage.mount(ctx, screen);
    if (IR.teach) { IR.teach.mount(ctx, screen); IR.teach.sync(); }
    ctx.progress(0);
    if (game.id === 'find') runFind(ctx, lettersOf(group));
    else if (game.id === 'match') runMatch(ctx, lettersOf(group));
    else if (game.id === 'sound') runSound(ctx, soundPool(group));
    else if (game.id === 'feed') runFeed(ctx, lettersOf(group));
    else if (game.id === 'flash') runFlash(ctx, group);
    else if (game.id === 'ears') runEars(ctx, group);
    else if (game.id === 'meet') runMeet(ctx, group);
    else if (game.id === 'say') runSay(ctx, group);
    else if (game.id === 'trace') runTrace(ctx, group);
    else if (game.id === 'check') runCheck(ctx, group);
    else if (game.id === 'read') runRead(ctx, group);
    else if (game.id === 'spell') runSpell(ctx, group);
    else runReview(ctx, taughtThrough(group));
  }

  function runFlash(ctx, group) {
    const prior = plan12(taughtThrough(group));
    ctx.setInstr('Say the sound. Then tap the letter.');
    let i = 0;
    function show() {
      if (i >= prior.length) { ctx.finish(); return; }
      if (ctx.showRound) ctx.showRound(i + 1, prior.length);
      const L = prior[i];
      ctx.progress(i / prior.length);
      if (ctx.count) ctx.count(i + 1, prior.length);
      ctx.stage.innerHTML = '';
      const b = h('button', {
        class: 'llflashcard',
        type: 'button',
        'aria-label': 'Say the sound for ' + L.id + '. Tap to hear it.',
        onclick: async () => {
          b.disabled = true;
          await hear(L, 'sound');
          await Snd.play(A.sfx.ding);
          i++;
          if (ctx.scr.ok()) show();
        }
      }, letterCardStep(L, fadeStep(group, L.id)));
      ctx.stage.append(h('div', { class: 'activity llgame llflash' }, h('p', { class: 'llask' }, 'Say the sound.'), b));
      if (ctx.armReveal) ctx.armReveal(L.sound);
    }
    ctx.setNext(() => { if (i < prior.length) { i++; show(); return true; } return false; });
    show();
  }

  function runMeet(ctx, group) {
    const letters = plan12(taughtThrough(group));
    let i = 0;
    ctx.setInstr('Look, chant, and do the action.');
    function show() {
      if (i >= letters.length) { ctx.finish(); return; }
      const L = letters[i];
      const mem = MEMORY[L.id];
      const info = program && program.letters && program.letters.filter((row) => row.letter === L.id)[0];
      if (ctx.showRound) ctx.showRound(i + 1, letters.length);
      ctx.progress(i / letters.length);
      if (ctx.count) ctx.count(i + 1, letters.length);
      ctx.stage.innerHTML = '';
      const mouth = 'msatpfinodcugbekhrlwjyxqvz'.indexOf(L.id) >= 0
        ? h('img', { class: 'llmouth', src: 'foundation/img/mouths/mouth_' + L.id + '.jpg', alt: 'Mouth for ' + L.id })
        : null;
      ctx.stage.append(h('div', { class: 'activity llgame llmeet' },
        letterCardStep(L, fadeStep(group, L.id), i),
        mouth,
        h('div', { class: 'llmeettext' },
          h('p', { class: 'llwho' }, L.id + ' · ' + ((info && info.keyword) || L.word || WHO[L.id] || '')),
          h('p', { class: 'llchant' }, (info && info.chant) || mem.chant),
          h('p', { class: 'llaction' }, 'Action: ' + ((info && info.action) || mem.action)),
          h('button', { class: 'btn primary', type: 'button', onclick: (e) => hear(L, 'sound', e.currentTarget) }, icon('speaker'), 'Hear the sound'))));
      ctx.setNextLabel(i < letters.length - 1 ? 'Next letter' : 'Done');
      if (ctx.armReveal) ctx.armReveal(L.id);
      hear(L, 'sound');
      if (!program && !show.retried) {
        show.retried = true;
        setTimeout(() => { if (ctx.scr.ok()) show(); }, 400);
      }
    }
    ctx.setNext(() => {
      if (i < letters.length - 1) { i++; show(); return true; }
      ctx.finish();
      return true;
    });
    ctx.setBack(() => { if (i > 0) { i--; show(); return true; } return false; });
    show();
  }

  function runTrace(ctx, group) {
    const letters = plan12(taughtThrough(group));
    let i = 0;
    ctx.setInstr(dayOf(group) === 1 ? 'Draw the letter over the character. Or tap the numbers.' : 'Trace the plain letter, or tap the numbers.');
    function show() {
      if (i >= letters.length) { ctx.finish(); return; }
      const L = letters[i];
      let stroke = 0;
      let moved = 0;
      if (ctx.showRound) ctx.showRound(i + 1, letters.length);
      ctx.progress(i / letters.length);
      if (ctx.count) ctx.count(i + 1, letters.length);
      ctx.stage.innerHTML = '';
      const over = fadeStep(group, L.id) === 'picture' && artUrl(L.id);
      const art = h('div', { class: 'lltraceart' + (over ? ' over' : '') },
        over ? h('img', { class: 'lltracephoto', src: artUrl(L.id), alt: '' }) : null,
        h('div', { class: 'lltraceform', html: formation(L) }));
      const nums = h('div', { class: 'lltracenums' });
      function paint() {
        art.querySelectorAll('.lltraceform .llstroke').forEach((path, n) => {
          path.setAttribute('stroke', n < stroke ? '#E8731C' : '#2B2540');
          path.setAttribute('stroke-width', n === stroke ? '12' : '7');
        });
        nums.querySelectorAll('button').forEach((b, n) => b.classList.toggle('on', n === stroke));
      }
      function advance() {
        if (stroke >= L.strokes.length) return;
        stroke++;
        moved = 0;
        paint();
        if (stroke >= L.strokes.length) {
          Snd.play(A.sfx.ding);
          ctx.setNextLabel(i < letters.length - 1 ? 'Next letter' : 'Done');
        }
      }
      L.strokes.forEach((s, n) => {
        const b = h('button', {
          class: 'lltracenum' + (n === 0 ? ' on' : ''),
          type: 'button',
          'aria-label': 'Stroke ' + (n + 1),
          onclick: () => { if (n === stroke) advance(); }
        }, String(n + 1));
        nums.append(b);
      });
      art.addEventListener('pointerdown', () => { moved = 0; });
      art.addEventListener('pointermove', (e) => {
        if (e.buttons || e.pressure > 0) moved += Math.abs(e.movementX) + Math.abs(e.movementY);
        if (moved > 36) advance();
      });
      ctx.stage.append(h('div', { class: 'activity llgame lltrace' }, art, nums));
      ctx.setNextLabel('');
      paint();
      if (ctx.armReveal) ctx.armReveal(L.id);
    }
    ctx.setNext(() => {
      if (i < letters.length - 1) { i++; show(); return true; }
      ctx.finish();
      return true;
    });
    show();
  }

  function runSay(ctx, group) {
    const letters = plan12(taughtThrough(group));
    let i = 0;
    ctx.setInstr('Say it from the letter. No picture.');
    function show() {
      if (i >= letters.length) { ctx.finish(); return; }
      const L = letters[i];
      const look = printLook(L.id, i + 1);
      if (ctx.showRound) ctx.showRound(i + 1, letters.length);
      ctx.progress(i / letters.length);
      if (ctx.count) ctx.count(i + 1, letters.length);
      ctx.stage.innerHTML = '';
      ctx.stage.append(h('div', { class: 'activity llgame llsay' },
        h('p', { class: 'llsayprompt' }, 'Say it from the letter.'),
        h('b', { class: 'llplain ' + look.className }, look.text),
        h('button', { class: 'btn primary', type: 'button', onclick: (e) => hear(L, 'sound', e.currentTarget) }, icon('speaker'), 'Hear the sound')));
      ctx.setNextLabel(i < letters.length - 1 ? 'Next letter' : 'Done');
      if (ctx.armReveal) ctx.armReveal(L.id);
    }
    ctx.setNext(() => {
      if (i < letters.length - 1) { i++; show(); return true; }
      ctx.finish();
      return true;
    });
    ctx.setBack(() => { if (i > 0) { i--; show(); return true; } return false; });
    show();
  }

  function runCheck(ctx, group) {
    if (ctx.setGameTitle) ctx.setGameTitle('Mastery check');
    runFind(ctx, lettersOf(group), 'Mastery check. Plain letters only.');
  }

  function runRead(ctx, group) {
    const pages = STORY[group.id] || STORY.g1;
    let i = 0;
    let tok = 0;
    ctx.setInstr('Read the story. Tap to hear it again.');
    function spec() {
      return {
        lane: 'fsg', id: group.id, lastPage: i >= pages.length - 1, more: false, chain: true,
        goPage() { i++; show(); }, finish() { ctx.finishRead(); }
      };
    }
    function show() {
      if (i >= pages.length) { ctx.finishRead(); return; }
      if (ctx.showRound) ctx.showRound(i + 1, pages.length);
      const page = pages[i];
      ctx.progress(i / pages.length);
      ctx.stage.innerHTML = '';
      const again = h('button', { class: 'btn big primary', type: 'button' }, 'Hear it again');
      const play = () => playStory(page.text);
      again.addEventListener('click', () => { tok++; Snd.stop(); play(); });
      const bits = [h('p', { class: 'llstoryline' }, page.text), again];
      if (page.pic) bits.unshift(h('img', { class: 'llstoryart', src: page.pic, alt: '' }));
      ctx.stage.append(h('div', { class: 'activity llgame llread llstoryact' }, ...bits));
      ctx.setNextLabel(i < pages.length - 1 ? 'Next' : 'Look what I can read!');
      if (IR.storyMount) IR.storyMount(document.querySelector('.lesson-nav'));
      const my = ++tok;
      const start = IR.startPageAudio ? IR.startPageAudio(play) : (IR.afterOpenTap || ((fn) => fn()))(play);
      if (IR.storyAfterPage && IR.storyTurn) IR.storyAfterPage(start, () => my === tok, () => IR.storyTurn(spec(), true));
    }
    ctx.setNext(() => {
      tok++;
      if (i < pages.length - 1) { i++; show(); return true; }
      ctx.finishRead();
      return true;
    });
    ctx.setBack(() => { tok++; if (i > 0) { i--; show(); return true; } return false; });
    show();
  }

  const CAN_READ = {
    g1: ['sam', 'sat', 'mat', 'am', 'at'],
    g2: ['pat', 'pin', 'fin', 'nap'],
    g3: ['on', 'pot', 'top', 'cat', 'cup'],
    g4: ['bag', 'dog', 'bed', 'kit'],
    g5: ['hat', 'hen', 'log', 'wet'],
    g6: ['jam', 'yam', 'box', 'fox', 'jet'],
    g7: ['van', 'zip', 'vet', 'zap']
  };
  const STORY = {
    g1: [
      { text: 'Sam sat.' },
      { text: 'Sam sat.', pic: 'foundation/img/scenes/sat.jpg' },
      { text: 'Sam sat at a mat.' },
      { text: 'Sam sat at a mat.', pic: 'foundation/img/scenes/mat.jpg' }
    ],
    g2: [
      { text: 'pat sat.' },
      { text: 'pat sat.', pic: 'foundation/img/story/pat-sat.jpg' },
      { text: 'a pin.' },
      { text: 'a pin.', pic: 'foundation/img/story/a-pin-scene.jpg' }
    ],
    g3: [
      { text: 'tom sat.' },
      { text: 'a cat sat.' }
    ],
    g4: [
      { text: 'a dog sat.' },
      { text: 'meg sat.' }
    ],
    g5: [
      { text: 'a hen sat.' },
      { text: 'sam ran.' }
    ],
    g6: [
      { text: 'a fox sat.' },
      { text: 'a fox sat.', pic: 'foundation/img/story/fox-sat.jpg' },
      { text: 'jam in a box.' },
      { text: 'jam in a box.', pic: 'foundation/img/story/jam-in-box.jpg' }
    ],
    g7: [
      { text: 'zip sat.' },
      { text: 'zip sat.', pic: 'img/zipA.webp' },
      { text: 'zip sat in a van.' },
      { text: 'zip sat in a van.', pic: 'foundation/img/story/zip-van.jpg' }
    ]
  };
  function celebrateScreen(app, group) {
    IR.newScreen();
    IR.recordActivity(doneId(group, 'celebrate'), 3);
    IR.touchStreak();
    IR.save();
    const words = CAN_READ[group.id] || [];
    const screen = h('div', { class: 'screen lessonscreen nkstep u5step llstep' },
      h('header', { class: 'lesson-top' }, IR.ui.pageNav('#/foundation/letters/' + group.id)),
      h('div', { class: 'stage' }, h('div', { class: 'activity llgame llcelebrate' },
        IR.engage.faces(),
        h('div', { class: 'badgeart', html: IR.ICON.badge }),
        h('h1', null, 'Look what I can read!'),
        h('p', { class: 'llprompt' }, words.join('  ')),
        h('div', { class: 'llreadwords' }, ...words.map((word) => h('span', null, word))))));
    const nav = h('div', { class: 'lesson-nav' });
    screen.append(nav);
    const nextBtn = h('button', { class: 'btn big next', type: 'button' }, 'Next');
    const api = IR.simpleNav(nav, nextBtn, () => { Snd.stop(); location.hash = '#/foundation/letters/' + group.id; }, 'Back to the group');
    const nxt = IR.storyNext && IR.storyNext('fsg', group.id);
    if (nxt && api) {
      nextBtn.addEventListener('click', () => { if (IR.storyLeave) IR.storyLeave(nxt, false); });
      api.label('Next story');
    }
    if (IR.storyMount) IR.storyMount(nav);
    app.append(screen);
    if (IR.teach) IR.teach.sync();
    Snd.play(A.sfx.done);
  }

  function soundBit(L) {
    return L && L.id ? L.id : '';
  }
  async function sayBits(parts) {
    for (let n = 0; n < parts.length; n++) {
      const id = parts[n].id;
      if (PHONEME_SRC[id]) await playPhoneme(id);
      await sleep(260);
    }
  }

  function runEars(ctx, group) {
    const pool = taughtThrough(group);
    const words = readable(group);
    const rounds = [];
    for (let n = 0; n < 12; n++) rounds.push({ kind: n < 4 ? 'first' : n < 8 ? 'blend' : 'segment', item: words[n % words.length] });
    shuffle(rounds);
    let i = 0;
    let token = 0;
    function show() {
      const my = ++token;
      if (i >= rounds.length) { ctx.finish(); return; }
      if (ctx.showRound) ctx.showRound(i + 1, rounds.length);
      const round = rounds[i];
      const item = round.item;
      const parts = graphemes(item.w);
      ctx.progress(i / rounds.length);
      if (ctx.count) ctx.count(i + 1, rounds.length);
      ctx.stage.innerHTML = '';
      const host = h('div', { class: 'activity llgame llear' });
      ctx.stage.append(host);
      if (round.kind === 'first') {
        ctx.setInstr('Listen to the word. Tap the first sound.');
        const first = BY[parts[0].id];
        const opts = options(first, pool, Math.min(3, pool.length)).map((L) => ({
          letter: L, yes: L.id === first.id, label: glyph(L.id, false)
        }));
        host.append(h('p', { class: 'llprompt llprint ' + printLook(item.w, i).className }, printLook(item.w, i).text), choiceGrid(opts, async (it, btn) => {
          if (my !== token || btn.classList.contains('lit')) return;
          if (!it.yes) {
            ctx.miss();
            btn.classList.add('tried');
            await Snd.play(A.sfx.tryagain);
            return;
          }
          btn.classList.add('lit');
          await Snd.play(A.sfx.ding);
          i++;
          if (ctx.scr.ok() && my === token) show();
        }));
        sayRead(item.w);
        if (ctx.armReveal) ctx.armReveal(first.id);
        return;
      }
      if (round.kind === 'blend') {
        ctx.setInstr('Listen to the sounds. Tap the word.');
        const other = words.filter((row) => row.w !== item.w)[0] || item;
        const picks = shuffle([item, other]);
        const row = h('div', { class: 'llblendpick' });
        picks.forEach((pick) => {
          const yes = pick.w === item.w;
          const b = h('button', {
            class: 'llwordpick',
            type: 'button',
            'data-yes': yes ? '1' : '0',
            'aria-label': pick.w
          }, h('b', { class: 'llprint ' + printLook(pick.w, picks.indexOf(pick)).className }, printLook(pick.w, picks.indexOf(pick)).text));
          b.addEventListener('click', async () => {
            if (my !== token) return;
            if (!yes) {
              ctx.miss();
              b.classList.add('tried');
              await Snd.play(A.sfx.tryagain);
              return;
            }
            b.classList.add('lit');
            await Snd.play(A.sfx.ding);
            i++;
            if (ctx.scr.ok() && my === token) show();
          });
          row.append(b);
        });
        host.append(row, hintButton(parts.map((part) => part.id)));
        sayBits(parts);
        if (ctx.armReveal) ctx.armReveal(item.w, (stage) => [...stage.querySelectorAll('.llwordpick')].filter((el) => el.dataset.yes === '1'));
        return;
      }
      ctx.setInstr('Tap each sound.');
      let at = 0;
      const cast = h('div', { class: 'llcast' });
      parts.forEach((part, n) => {
        const look = printLook(part.g, n);
        const b = h('button', { class: 'llbuddy', type: 'button', 'aria-label': part.g },
          h('b', { class: 'llprint ' + look.className }, look.text));
        b.addEventListener('click', async () => {
          if (my !== token || b.classList.contains('lit')) return;
          if (n !== at) {
            ctx.miss();
            await Snd.play(A.sfx.tryagain);
            return;
          }
          b.classList.add('lit');
          at++;
          if (PHONEME_SRC[part.id]) await playPhoneme(part.id);
          if (at < parts.length || my !== token) return;
          await Snd.play(A.sfx.ding);
          i++;
          if (ctx.scr.ok() && my === token) show();
        });
        cast.append(b);
      });
      host.append(cast, hintButton(parts.map((part) => part.id)));
      sayRead(item.w);
      if (ctx.armReveal) ctx.armReveal(item.w);
    }
    ctx.setNext(() => { if (i < rounds.length - 1) { i++; show(); return true; } return false; });
    show();
  }

  function runSpell(ctx, group) {
    const items = plan12(wordsFor(group));
    const bank = taughtThrough(group);
    let i = 0;
    let token = 0;
    ctx.setInstr('Tap the letters to build the word.');
    function show() {
      const my = ++token;
      if (i >= items.length) { ctx.finish(); return; }
      if (ctx.showRound) ctx.showRound(i + 1, items.length);
      const item = items[i];
      const parts = graphemes(item.w);
      let at = 0;
      ctx.progress(i / items.length);
      if (ctx.count) ctx.count(i + 1, items.length);
      ctx.stage.innerHTML = '';
      const slots = parts.map(() => h('span', { class: 'llslot' }));
      const used = {};
      parts.forEach((part) => { used[part.id] = (used[part.id] || 0) + 1; });
      const bag = [];
      parts.forEach((part) => bag.push(part));
      shuffle(bank.filter((L) => !used[L.id])).slice(0, 2).forEach((L) => bag.push({ g: L.id, id: L.id }));
      const tray = h('div', { class: 'llbank' });
      shuffle(bag).forEach((part) => {
        const look = printLook(part.g, bag.indexOf(part));
        const b = h('button', { class: 'llbuddy', type: 'button', 'data-l': part.id, 'aria-label': part.g },
          h('b', { class: 'llprint ' + look.className }, look.text));
        b.addEventListener('click', async () => {
          if (my !== token || b.classList.contains('used') || at >= parts.length) return;
          if (part.id !== parts[at].id) {
            ctx.miss();
            b.classList.add('tried');
            await Snd.play(A.sfx.tryagain);
            b.classList.remove('tried');
            return;
          }
          b.classList.add('used');
          slots[at].classList.add('filled');
          slots[at].append(h('b', { class: 'llprint ' + printLook(parts[at].g, at).className }, parts[at].g));
          at++;
          await hear(BY[part.id], 'sound');
          if (at < parts.length || my !== token || !ctx.scr.ok()) return;
          await Snd.play(A.sfx.ding);
          if (ctx.scr.ok() && my === token) await sayRead(item.w);
          ctx.setNextLabel(i < items.length - 1 ? 'Next word' : 'Done');
        });
        tray.append(b);
      });
      ctx.stage.append(h('div', { class: 'activity llgame llspell' },
        h('div', { class: 'llslots' }, ...slots),
        tray,
        hintButton(parts.map((part) => part.id))));
      ctx.setNextLabel('');
      sayRead(item.w);
      if (ctx.armReveal) ctx.armReveal(item.w, (stage) => {
        const want = parts[Math.min(at, parts.length - 1)].id;
        return [...stage.querySelectorAll('.llbank .llbuddy')].filter((el) => el.dataset.l === want && !el.classList.contains('used'));
      });
    }
    ctx.setNext(() => {
      if (i < items.length - 1) { i++; show(); return true; }
      ctx.finish();
      return true;
    });
    show();
  }

  function choiceGrid(items, onPick) {
    return h('div', { class: 'llchoices' + (items.length < 3 ? ' few' : '') }, ...items.map((it, i) => {
      const look = it.keepCase
        ? { className: 'llfont-a', text: it.label }
        : printLook(it.label, i);
      const b = h('button', {
        class: 'llchoice llpick',
        type: 'button',
        'data-l': it.letter.id,
        'data-yes': it.yes ? '1' : '0',
        'aria-label': 'Choice ' + (i + 1) + ', ' + it.label
      }, IR.numBadge(i + 1), h('b', { class: 'llprint ' + look.className }, look.text));
      b.addEventListener('click', () => onPick(it, b));
      return b;
    }));
  }

  function runRounds(ctx, rounds, draw) {
    let i = 0;
    let token = 0;
    let streak = 0;
    function show() {
      const my = ++token;
      if (i >= rounds.length) { ctx.progress(1); ctx.finish(); return; }
      if (ctx.showRound) ctx.showRound(i + 1, rounds.length);
      ctx.progress(i / rounds.length);
      if (ctx.count) ctx.count(i + 1, rounds.length);
      const round = rounds[i];
      let locked = false;
      ctx.stage.innerHTML = '';
      const status = h('p', { class: 'status', 'aria-live': 'polite' }, streak >= 3 && streak % 3 === 0 ? streak + ' in a row!' : '\u00a0');
      const host = h('div', { class: 'activity llgame' });
      ctx.stage.append(host);
      if (ctx.armReveal) ctx.armReveal(round.reveal, (stage) => [...stage.querySelectorAll('.llchoice')].filter((el) => el.dataset.yes === '1'));
      draw(round, host, async (ok, btn) => {
        if (locked || my !== token) return;
        if (!ok) {
          streak = 0;
          ctx.miss();
          const correct = host.querySelector('.llchoice[data-yes="1"]');
          const stepName = await IR.coachMiss({
            key: 'll-' + i,
            wrongEl: btn,
            correctEl: correct,
            statusEl: status,
            replay: () => (round.replay ? round.replay() : null)
          });
          if (stepName === 'model') IR.againLater(rounds, i);
          return;
        }
        locked = true;
        streak += 1;
        btn.classList.add('right');
        status.textContent = streak >= 3 && streak % 3 === 0 ? streak + ' in a row!' : 'Yes.';
        const here = i;
        const advance = () => {
          if (my !== token || i !== here || !ctx.stage.isConnected) return;
          i++;
          show();
        };
        setTimeout(advance, 1100);
        await Promise.race([Snd.play(A.sfx.ding), sleep(700)]);
        if (!ctx.scr.ok() || my !== token) return;
        setTimeout(advance, 200);
      });
      if (round.letter) host.append(hintButton([round.letter.id]));
      host.append(status);
    }
    ctx.setNext(() => {
      token += 1;
      if (i < rounds.length - 1) { i++; show(); return true; }
      ctx.finish();
      return true;
    });
    ctx.setBack(() => { if (i > 0) { i--; show(); return true; } return false; });
    show();
  }

  function runFind(ctx, pool, instr) {
    ctx.setInstr(instr || 'Hear the sound. Tap that letter.');
    const rounds = plan12(pool).map((L, i) => ({
      letter: L,
      reveal: L.id,
      replay: () => hear(L, 'sound'),
      upper: false,
      nChoices: i < 4 ? 2 : i < 8 ? 3 : Math.min(4, pool.length)
    }));
    runRounds(ctx, rounds, (round, host, pick) => {
      const opts = options(round.letter, pool, round.nChoices || Math.min(4, pool.length)).map((L) => ({
        letter: L,
        yes: L.id === round.letter.id,
        label: glyph(L.id, round.upper)
      }));
      host.append(h('p', { class: 'llprompt' }, 'Which letter?'), choiceGrid(opts, (it, btn) => pick(it.yes, btn)));
      round.replay();
    });
  }

  function runMatch(ctx, pool) {
    ctx.setInstr('Tap the letter that matches.');
    const rounds = plan12(pool).map((L, n) => ({ letter: L, reveal: L.id, showUpper: n % 2 === 0, nChoices: n < 4 ? 2 : n < 8 ? 3 : Math.min(4, pool.length) }));
    runRounds(ctx, rounds, (round, host, pick) => {
      const wantUpper = !round.showUpper;
      const opts = options(round.letter, pool, round.nChoices || Math.min(4, pool.length)).map((L) => ({
        letter: L,
        yes: L.id === round.letter.id,
        label: glyph(L.id, wantUpper),
        keepCase: true
      }));
      host.append(
        h('p', { class: 'llshown' }, glyph(round.letter.id, round.showUpper)),
        choiceGrid(opts, (it, btn) => pick(it.yes, btn)));
    });
  }

  function runSound(ctx, pool) {
    ctx.setInstr('Hear the word. Tap its first sound.');
    const rounds = firstRounds(pool);
    runRounds(ctx, rounds, (round, host, pick) => {
      const L = round.letter;
      const end = L.where === 'end';
      const word = String(round.pic.word || L.word || '').toLowerCase();
      const opts = options(L, pool, round.nChoices || Math.min(4, pool.length)).map((item) => ({
        letter: item,
        yes: item.id === L.id,
        label: glyph(item.id, false)
      }));
      const hearWord = () => { if (word) sayRead(word); };
      host.append(
        round.pic.src ? h('img', { class: 'll1link', src: round.pic.src, alt: '' }) : h('div', { class: 'llpic big', html: PICS[word] || '' }),
        word ? h('p', { class: 'llword' }, word) : null,
        h('button', { class: 'btn big primary', type: 'button', onclick: hearWord }, 'Hear the word'),
        h('p', { class: 'llask' }, end ? 'Which letter is at the end?' : 'Which letter is at the start?'),
        choiceGrid(opts, (it, btn) => pick(it.yes, btn)));
      hearWord();
    });
  }

  function runFeed(ctx, pool) {
    IR.runFeedZip(ctx, {
      words: pool.map((L) => L.id),
      bites: 12,
      line: 'Feed Zip the letter you hear.',
      promptAudio: '',
      say: (id) => hear(BY[id], 'sound'),
      colorWord: (id) => {
        const el = document.createElement('span');
        const look = printLook(id, id.charCodeAt(0));
        el.className = 'llprint ' + look.className;
        el.textContent = look.text;
        return el;
      }
    });
  }

  function runReview(ctx, pool) {
    ctx.setInstr('These letters are from this group and the groups before it.');
    const kinds = ['find', 'match', 'sound'];
    const rounds = plan12(pool).map((L, n) => ({
      letter: L,
      reveal: L.id,
      kind: kinds[n % kinds.length],
      showUpper: n % 2 === 0,
      nChoices: n < 4 ? 2 : n < 8 ? 3 : Math.min(4, pool.length),
      replay: () => hear(L, 'sound')
    }));
    runRounds(ctx, rounds, (round, host, pick) => {
      const L = round.letter;
      const opts = options(L, pool, round.nChoices || Math.min(4, pool.length));
      if (round.kind === 'match') {
        const wantUpper = !round.showUpper;
        host.append(
          h('p', { class: 'llshown' }, glyph(L.id, round.showUpper)),
          choiceGrid(opts.map((item) => ({ letter: item, yes: item.id === L.id, label: glyph(item.id, wantUpper), keepCase: true })), (it, btn) => pick(it.yes, btn)));
        return;
      }
      if (round.kind === 'sound') {
        host.append(
          h('div', { class: 'llpic big', html: PICS[L.word] || '' }),
          h('p', { class: 'llword' }, L.word),
          h('p', { class: 'llask' }, L.where === 'end' ? 'Which letter is at the end?' : 'Which letter is at the start?'),
          choiceGrid(opts.map((item) => ({ letter: item, yes: item.id === L.id, label: glyph(item.id, false) })), (it, btn) => pick(it.yes, btn)));
        hear(L, 'sound');
        return;
      }
      host.append(
        h('p', { class: 'llprompt' }, 'Which letter?'),
        choiceGrid(opts.map((item) => ({ letter: item, yes: item.id === L.id, label: glyph(item.id, false) })), (it, btn) => pick(it.yes, btn)));
      round.replay();
    });
  }

  function aboutOrder() {
    return IR.sideDrop({
      group: 'foundation',
      label: 'Why this order?',
      tabClass: 'btn big fs-sidebtn',
      fill(body) {
        [
          'This is a letter review. It firms up each letter name and its sound before reading.',
          'We review lowercase letters and their sounds first. Capitals come lightly, a little later.',
          'The first set is a m s t. Those letters make real words right away: am, at, Sam, and sat.',
          'Letters that look alike, like b and d and p, are spread apart so they are easier to tell apart.',
          'Sounds children use every day come early. Rare letters, q and x and z, come last.',
          'The order follows a research-based science of reading sequence.'
        ].forEach((line) => body.append(h('p', { class: 'drop-note' }, line)));
      }
    });
  }
  function planFor(lesson) {
    if (!window.IRLetterScope || !program || !program.lessons) return null;
    return IRLetterScope.lessonPlan(program, lesson);
  }
  function flowFor(lesson) {
    const plan = planFor(lesson);
    if (!plan) {
      if (lesson.new_letters && lesson.new_letters.length) {
        return [{ id: 'ido', title: 'I do' }, { id: 'wedo', title: 'We do' }].concat(FLOW);
      }
      return FLOW;
    }
    const steps = [];
    plan.phases.forEach((phase) => {
      steps.push({ id: 'ido-' + phase.letter, title: 'I do ' + phase.letter, phase: phase, kind: 'ido' });
      steps.push({ id: 'wedo-' + phase.letter, title: 'We do ' + phase.letter, phase: phase, kind: 'wedo' });
      steps.push({ id: 'check-' + phase.letter, title: 'Name and sound', phase: phase, kind: 'checkname' });
      steps.push({ id: 'use-' + phase.letter, title: 'Practice ' + phase.letter, phase: phase, kind: 'use' });
    });
    const close = plan.close;
    FLOW.forEach((step) => steps.push({ id: step.id, title: step.title, phase: close, kind: step.id }));
    return steps;
  }
  function grownTip(lesson) {
    const tips = [];
    if (program && program.correction_words) tips.push(program.correction_words);
    if (program && program.word_error_script) tips.push(program.word_error_script);
    (lesson.new_letters || []).forEach((id) => {
      const row = letterInfo(id);
      if (row && row.cue) tips.push(id + ': ' + String(row.cue).replace(/'/g, '').replace(/\s*\+\s*/g, '. '));
      if (row && row.formation) tips.push('Trace ' + id + '. ' + row.formation);
    });
    const show = IR.teach && IR.teach.on && IR.teach.on();
    return h('details', { class: 'fs-tip', open: show || null },
      h('summary', null, 'If your child needs a hand'),
      ...tips.map((tip) => h('p', null, tip)));
  }
  /* Each sound in turn (human recordings only), then the whole word. One after another, never on top of each other. */
  function soundsThenWord(ids, word, gap) {
    const steps = ids.map((id) => BY[id]).filter((L) => L && PHONEME_SRC[L.id]).map((L) => () => hear(L, 'sound'));
    steps.push(() => playWord(word));
    if (IR.voice) return IR.voice.chain(steps, gap);
    return steps.reduce((p, step) => p.then(step), Promise.resolve());
  }
  function modelBlend(word) {
    return soundsThenWord(graphemes(String(word)).map((part) => part.id), word, 260);
  }
  const FLOW = [
    { id: 'warm', title: 'Warm-up' },
    { id: 'review', title: 'Review' },
    { id: 'meet', title: 'Review the letters' },
    { id: 'read', title: 'Blend and read' },
    { id: 'write', title: 'Write' },
    { id: 'bank', title: 'Look what I can read!' }
  ];

  function readStore(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) { return {}; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function doneMap() { return readStore('ir_ll_done'); }
  function checkMap() { return readStore('ir_ll_check'); }
  function markDone(n) {
    const map = doneMap();
    map[String(n)] = 1;
    writeStore('ir_ll_done', map);
  }
  function markCheck(group) {
    const map = checkMap();
    map[programId(group)] = 1;
    writeStore('ir_ll_check', map);
  }
  function programId(group) {
    const rows = (program && program.groups) || [];
    const row = rows.filter((g) => String(g.id).toLowerCase() === group.id)[0];
    return row ? row.id : String(group.id || '').toUpperCase();
  }
  function lessonsOf(group) {
    const id = String(programId(group)).toUpperCase();
    return ((program && program.lessons) || []).filter((lesson) => String(lesson.group).toUpperCase() === id);
  }
  function lookStep(lesson, id) {
    const row = lesson && lesson.fade && lesson.fade.letters && lesson.fade.letters[id];
    if (row && (row.start_step === 'picture' || row.start_step === 'outline' || row.start_step === 'plain')) return row.start_step;
    return 'plain';
  }
  function groupOpen(group) {
    if (IR.DEMO_UNLOCK_ALL || !(IR.studentLocks && IR.studentLocks())) return true;   /* Teacher mode and the demo open every team (student mode locks in order) */
    const list = (program && program.groups) || [];
    const i = list.findIndex((g) => String(g.id).toLowerCase() === group.id);
    if (i <= 0) return true;
    if (IR.teach && IR.teach.on && IR.teach.on()) return true;
    return !!checkMap()[list[i - 1].id];
  }
  function lessonLine(lesson) {
    if (lesson.win) return lesson.win;
    const letters = (lesson.new_letters || []).join(' ');
    const words = (lesson.new_words && lesson.new_words.length ? lesson.new_words : (lesson.review_words || [])).slice(0, 4).join(', ');
    if (letters && words) return 'Meet ' + letters + '. Read ' + words + '.';
    if (words) return 'Read ' + words + '.';
    if (letters) return 'Meet ' + letters + '.';
    return 'Practice the letters you know.';
  }
  function lessonHash(group, lesson, step) {
    return '#/foundation/letters/' + group.id + '/l/' + lesson.lesson_number + '/' + step;
  }
  function nextStop() {
    for (let i = 0; i < GROUPS.length; i++) {
      const group = GROUPS[i];
      if (!groupOpen(group)) continue;
      const lessons = lessonsOf(group);
      const map = doneMap();
      for (let n = 0; n < lessons.length; n++) {
        if (!map[String(lessons[n].lesson_number)]) return { group: group, lesson: lessons[n] };
      }
      if (lessons.some((lesson) => lesson.mastery_check) && !checkMap()[programId(group)]) {
        return { group: group, check: true };
      }
    }
    const first = lessonsOf(GROUPS[0])[0];
    return { group: GROUPS[0], lesson: first };
  }
  function letterContinue() {
    const stop = nextStop();
    const team = 'Team ' + ((stop && stop.group && stop.group.n) || 1);
    const href = '#/foundation/letters/' + ((stop && stop.group && stop.group.id) || 'g1');
    return h('button', {
      class: 'zfstart2',
      type: 'button',
      'aria-label': 'Continue. ' + team + '. Pick up where you left off',
      onclick: () => { Snd.stop(); location.hash = href; }
    }, h('span', { class: 'zfst' }, h('b', null, 'Continue'), h('small', null, team + '. Pick up where you left off')));
  }
  function nextUpGroup() {
    for (let i = 0; i < GROUPS.length; i++) {
      const group = GROUPS[i];
      if (!groupOpen(group)) continue;
      const lessons = lessonsOf(group);
      const done = lessons.filter((lesson) => doneMap()[String(lesson.lesson_number)]).length;
      const checked = !lessons.some((lesson) => lesson.mastery_check) || !!checkMap()[programId(group)];
      if (done < lessons.length || !checked) return group;
    }
    return null;
  }
  function faceRow(group) {
    return h('span', { class: 'fs-faces' }, ...group.letters.map((id) => {
      const src = artUrl(id);
      if (src) return h('img', { class: 'fs-face', src: src, alt: '' });
      return h('span', { class: 'fs-face', html: character(id) });
    }));
  }
  function sampleWords(group) {
    const seen = [];
    lessonsOf(group).forEach((lesson) => {
      (lesson.new_words || []).forEach((word) => {
        const clean = String(word).replace(/[^A-Za-z]/g, '');
        if (clean.length < 2) return;
        if (seen.some((item) => item.toLowerCase() === clean.toLowerCase())) return;
        seen.push(word);
      });
    });
    return seen.slice(0, 4).join(', ');
  }
  const COVER_SRC = 'foundation/img/foundations_sidebar.jpg';
  const COVER_NOTE = 'Zip and Frill with Team 1 letters a, m, s, t on the beach.';
  const LESSON_KEY = 'ir_ll_letters';
  const PURE = { a: 'ah', e: 'eh', i: 'ih', o: 'ah', u: 'uh' };
  const ART_FILE = {
    a: 'foundation/img/letters/a_apple.jpg', m: 'foundation/img/letters/m_manny_mangrove.jpg',
    s: 'foundation/img/letters/s_sami_sea_snake.jpg', t: 'foundation/img/letters/t_tama_sea_turtle.jpg',
    p: 'foundation/img/letters/p_puku_pufferfish.jpg', f: 'foundation/img/letters/f_fumi_fish.jpg',
    i: 'foundation/img/letters/i_iggy_insect.jpg', n: 'foundation/img/letters/n_nobu_noodle.jpg',
    o: 'foundation/img/letters/o_ollie_octopus.jpg', d: 'foundation/img/letters/d_dai_dog.jpg',
    c: 'foundation/img/letters/c_coco_crab.jpg', u: 'foundation/img/letters/u_umbrella.jpg',
    g: 'foundation/img/letters/g_gogo_goat.jpg', b: 'foundation/img/letters/b_bani_ball.jpg',
    e: 'foundation/img/letters/e_ellie_elephant.jpg', k: 'foundation/img/letters/k_kiko_kite.jpg',
    h: 'foundation/img/letters/h_hana_hat.jpg', r: 'foundation/img/letters/r_ruri_robin.jpg',
    l: 'foundation/img/letters/l_lili_lily.jpg', w: 'foundation/img/letters/w_wawa_wave.jpg',
    j: 'foundation/img/letters/j_jojo_jellyfish.jpg', y: 'foundation/img/letters/y_yumi_purple_yam.jpg',
    x: 'foundation/img/letters/x_box.jpg', q: 'foundation/img/letters/q_quinn_quail.jpg',
    v: 'foundation/img/letters/v_vida_vine.jpg', z: 'foundation/img/letters/z_zuzu_zigzag_cloud.jpg'
  };
  const KID_STEPS = [
    { id: 'hear', say: 'Tap the sound.', label: 'Hear', who: 'Frill' },
    { id: 'find', say: 'Tap the letter.', label: 'Find', who: 'Frill' },
    { id: 'play', say: 'Pick a game.', label: 'Play', who: 'Frill' },
    { id: 'blend', say: 'Tap the letters.', label: 'Blend', who: 'Frill' },
    { id: 'trace', say: 'Trace the letter.', label: 'Trace', who: 'Frill' },
    { id: 'read', say: 'Tap a word.', label: 'Read', who: 'Frill' },
    { id: 'check', say: 'Tap the letter.', label: 'Quick Check', who: 'Frill' },
    { id: 'done', say: 'You did it.', label: 'Celebrate', who: 'Zip' }
  ];
  function letterArt(id) { return artUrl(id) || ART_FILE[id] || ''; }
  function pureSound(L) {
    if (!L) return '';
    if (PURE[L.id]) return PURE[L.id];
    return String(L.soundSay || L.id).split(',')[0].trim();
  }
  function hearPure(L) {
    if (L && PHONEME_SRC[L.id]) return playPhoneme(L.id);
    return Promise.resolve(false);
  }
  function narrate(who, text, pose) {
    let src = who === 'Zip' ? 'img/zipA.webp' : 'img/frill.webp';
    let alt = who;
    let motion = '';
    if (IR.zipShow) {
      const choice = IR.zipShow.next(pose || { kind: who === 'Zip' ? 'cheer' : 'listen' });
      src = choice.src;
      alt = choice.alt;
      motion = 'zs-art zs-' + choice.motion;
    }
    const line = h('button', {
      class: 'llnarr',
      type: 'button',
      'aria-label': who + ' says: ' + text,
      onclick: () => speak(text, who)
    }, h('img', { class: motion, src: src, alt: alt }), h('span', null, text));
    speak(text, who);
    return line;
  }
  function letterKey(group, id) { return group.id + '-' + id; }
  function letterDoneMap() { return readStore(LESSON_KEY); }
  function letterDone(group, id) { return !!letterDoneMap()[letterKey(group, id)]; }
  function markLetter(group, id) {
    const map = letterDoneMap();
    map[letterKey(group, id)] = 1;
    writeStore(LESSON_KEY, map);
    if (group.letters.every((ch) => map[letterKey(group, ch)])) markCheck(group);
  }
  function teamLettersDone(group) {
    return group.letters.every((id) => letterDone(group, id));
  }
  function nextTeam() {
    for (let i = 0; i < GROUPS.length; i++) {
      if (!groupOpen(GROUPS[i])) continue;
      if (!teamLettersDone(GROUPS[i])) return GROUPS[i];
    }
    return null;
  }
  function knownIds(group, id) {
    const out = [];
    GROUPS.forEach((g) => {
      if (g.n < group.n) out.push.apply(out, g.letters);
      else if (g.id === group.id) out.push.apply(out, g.letters.slice(0, g.letters.indexOf(id) + 1));
    });
    return out;
  }
  function foilIds(id, known) {
    return (LIKE[id] || '').split('').filter((ch) => BY[ch] && known.indexOf(ch) < 0).slice(0, 2);
  }
  function lessonWordList(group, id) {
    const known = {};
    knownIds(group, id).forEach((ch) => { known[ch] = 1; });
    function ok(word) {
      const chars = String(word || '').toLowerCase().replace(/[^a-z]/g, '').split('');
      return chars.length > 1 && chars.indexOf(id) >= 0 && chars.every((ch) => known[ch]);
    }
    const out = [];
    function add(word) {
      const clean = String(word).replace(/[^A-Za-z]/g, '');
      if (!ok(clean)) return;
      if (out.some((item) => item.toLowerCase() === clean.toLowerCase())) return;
      out.push(clean);
    }
    lessonsOf(group).forEach((lesson) => {
      (lesson.new_words || []).forEach(add);
      (lesson.review_words || []).forEach(add);
    });
    BANK.forEach((item) => { if (item.g <= group.n) add(item.w); });
    return out.slice(0, 3);
  }
  function lessonPhrase(group, id) {
    const words = lessonWordList(group, id);
    const known = {};
    knownIds(group, id).forEach((ch) => { known[ch] = 1; });
    const lines = [];
    BANK.forEach((item) => {
      if (!item.line || item.g > group.n) return;
      const parts = item.line.split(/\s+/).map((part) => part.replace(/[^A-Za-z]/g, '')).filter(Boolean);
      if (!parts.length) return;
      const lettersOk = parts.every((part) => part.toLowerCase().split('').every((ch) => known[ch]));
      const hasNew = parts.some((part) => part.toLowerCase().indexOf(id) >= 0);
      if (lettersOk && hasNew && lines.indexOf(item.line) < 0) lines.push(item.line);
    });
    if (lines.length) return lines[0];
    if (words.length) return words.slice(0, 2).join(' ');
    return id;
  }
  function shellSvg(on) {
    const fill = on ? '#F28C00' : '#E7D7B4';
    const line = on ? '#FFF8E7' : '#C4B08A';
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58 C12 56 4 40 6 26 C8 12 20 4 32 4 C44 4 56 12 58 26 C60 40 52 56 32 58Z" fill="' + fill + '" stroke="#C45C00" stroke-width="3"/><path d="M32 8 C32 28 32 40 32 54 M20 10 C18 28 22 46 26 54 M44 10 C46 28 42 46 38 54 M12 20 C16 32 20 46 24 54 M52 20 C48 32 44 46 40 54" fill="none" stroke="' + line + '" stroke-width="2.3" stroke-linecap="round"/></svg>';
  }
  function playNote(group, id) {
    try { return JSON.parse(sessionStorage.getItem('ir_ll_play_' + group.id + '_' + id) || '{}'); } catch (e) { return {}; }
  }
  function lessonPack(group, id) {
    const ids = knownIds(group, id);
    const say = {};
    const art = {};
    ids.forEach((ch) => {
      say[ch] = pureSound(BY[ch]);
      art[ch] = letterArt(ch);
    });
    return {
      ids: ids,
      say: say,
      art: art,
      pics: {},
      words: [],
      foils: foilIds(id, ids),
      roundN: 4,
      lesson: true,
      nextLabel: 'Next',
      after: '#/foundation/letters/' + group.id + '/lesson/' + id + '/play',
      onDone(gameId) {
        const map = playNote(group, id);
        map[gameId] = 1;
        try { sessionStorage.setItem('ir_ll_play_' + group.id + '_' + id, JSON.stringify(map)); } catch (e) {}
      }
    };
  }
  function kidChoices(choices, yesId, onYes) {
    let locked = false;
    return h('div', { class: 'llkidchoices' }, ...shuffle(choices).map((ch) => h('button', {
      class: 'llkidchoice',
      type: 'button',
      onclick: (e) => {
        if (locked) return;
        if (ch !== yesId) {
          e.currentTarget.classList.remove('tried');
          void e.currentTarget.offsetWidth;
          e.currentTarget.classList.add('tried');
          Snd.play(A.sfx.tryagain);
          return;
        }
        locked = true;
        e.currentTarget.classList.add('lit');
        Snd.play(A.sfx.ding);
        onYes();
      }
    }, ch)));
  }
  function paintHear(stage, L, ready) {
    let taps = 0;
    const src = letterArt(L.id);
    stage.append(
      src ? h('img', { class: 'llkidart', src: src, alt: '' }) : h('b', { class: 'llkidbig' }, L.id),
      h('button', {
        class: 'llkidsound',
        type: 'button',
        'aria-label': 'Hear the sound',
        onclick: () => {
          hearPure(L);
          if (taps < 3) {
            taps += 1;
            if (taps >= 3) ready();
          }
        }
      }, icon('speaker')));
  }
  function paintFind(stage, group, id, ready) {
    const known = knownIds(group, id);
    const foils = foilIds(id, known);
    const rounds = [{ answer: id, art: letterArt(id) }];
    if (known.length > 1) rounds.push({ answer: known[known.length - 2], art: '' });
    rounds.push({ answer: id, art: '' });
    let i = 0;
    function show() {
      if (stage._hearWait) clearTimeout(stage._hearWait);
      stage.innerHTML = '';
      if (i >= rounds.length) { ready(); return; }
      const round = rounds[i];
      const picks = [round.answer].concat(foils.filter((ch) => ch !== round.answer)).slice(0, 3);
      const prompt = round.art
        ? h('img', { class: 'llkidart sm', src: round.art, alt: '' })
        : h('button', { class: 'llkidsound', type: 'button', 'aria-label': 'Hear the sound', onclick: () => hearPure(BY[round.answer]) }, icon('speaker'));
      stage.append(prompt, kidChoices(picks, round.answer, () => { i += 1; setTimeout(show, 280); }));
      stage._hearWait = setTimeout(() => { if (stage.querySelector('.llkidchoice')) hearPure(BY[round.answer]); }, 1600);
    }
    show();
  }
  function paintPlay(stage, group, id, ready) {
    const played = playNote(group, id);
    const games = [{ id: 'pop', title: 'Sound Pop' }, { id: 'hunt', title: 'Letter Hunt' }];
    const nextGame = games.filter((game) => !played[game.id])[0];
    const back = '#/foundation/letters/' + group.id + '/lesson/' + id + '/play';
    stage.append(h('div', { class: 'llkidgames' }, ...games.map((game) => h('button', {
      class: 'tcard llkidgame' + (played[game.id] ? ' is-done' : '') + (nextGame && nextGame.id === game.id ? ' t-current' : ''),
      type: 'button',
      'aria-label': game.title,
      onclick: () => {
        const root = document.querySelector('#app');
        root.innerHTML = '';
        IR.day1Play(root, game.id, lessonPack(group, id), back);
      }
    }, h('b', null, game.title), played[game.id] ? h('span', { class: 'llcardone' }, icon('check'), 'Done') : null))));
    if (!nextGame) ready();
  }
  function paintBlend(stage, group, id, ready) {
    const words = lessonWordList(group, id);
    const word = words[0] || id;
    const parts = graphemes(word);
    const slots = parts.map(() => h('span', { class: 'llkidslot' }));
    let at = 0;
    const foils = foilIds(id, parts.map((part) => part.id)).slice(0, 1);
    const bag = shuffle(parts.map((part) => part.id).concat(foils));
    function place(ch, el) {
      if (!parts[at] || el.disabled) return;
      if (parts[at].id !== ch) {
        el.classList.remove('tried');
        void el.offsetWidth;
        el.classList.add('tried');
        Snd.play(A.sfx.tryagain);
        return;
      }
      el.disabled = true;
      slots[at].textContent = parts[at].g;
      slots[at].classList.add('filled');
      hearPure(BY[parts[at].id]);
      at += 1;
      if (at >= parts.length) {
        Snd.play(A.sfx.ding);
        setTimeout(() => speak(word), 350);
        ready();
      }
    }
    stage.append(
      h('div', { class: 'llkidslots' }, ...slots),
      h('div', { class: 'llkidtiles' }, ...bag.map((ch) => {
        const tile = h('button', { class: 'llkidtile', type: 'button', onclick: () => place(ch, tile) }, ch);
        tile.addEventListener('pointerdown', (e) => { tile._x = e.clientX; tile._y = e.clientY; });
        tile.addEventListener('pointerup', (e) => {
          if (Math.hypot(e.clientX - tile._x, e.clientY - tile._y) > 18) place(ch, tile);
        });
        return tile;
      })));
  }
  function paintTrace(stage, L, ready) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 120 150');
    svg.setAttribute('class', 'llkidtrace');
    const inks = L.strokes.map((s) => {
      const ghost = document.createElementNS(ns, 'path');
      ghost.setAttribute('d', s.d);
      ghost.setAttribute('fill', s.dot ? '#F6E2C2' : 'none');
      ghost.setAttribute('stroke', '#F6E2C2');
      ghost.setAttribute('stroke-width', s.dot ? '0' : '18');
      ghost.setAttribute('stroke-linecap', 'round');
      ghost.setAttribute('stroke-linejoin', 'round');
      const guide = document.createElementNS(ns, 'path');
      guide.setAttribute('d', s.d);
      guide.setAttribute('fill', 'none');
      guide.setAttribute('stroke', '#E8731C');
      guide.setAttribute('stroke-width', s.dot ? '0' : '7');
      guide.setAttribute('stroke-dasharray', s.dot ? '0' : '14 11');
      guide.setAttribute('stroke-linecap', 'round');
      const ink = document.createElementNS(ns, 'path');
      ink.setAttribute('d', s.d);
      ink.setAttribute('fill', s.dot ? '#F28C00' : 'none');
      ink.setAttribute('stroke', '#F28C00');
      ink.setAttribute('stroke-width', s.dot ? '0' : '12');
      ink.setAttribute('stroke-linecap', 'round');
      ink.setAttribute('stroke-linejoin', 'round');
      svg.append(ghost, guide, ink);
      return ink;
    });
    let stroke = 0;
    function prep() {
      if (svg._ready) return;
      svg._ready = true;
      inks.forEach((ink) => {
        const len = ink.getTotalLength();
        ink._len = len;
        ink._at = 0;
        if (len > 4 && ink.getAttribute('fill') === 'none') {
          ink.style.strokeDasharray = String(len);
          ink.style.strokeDashoffset = String(len);
        } else ink.style.opacity = '0';
      });
    }
    function finishStroke() {
      const ink = inks[stroke];
      if (!ink) return;
      if (ink._len > 4) ink.style.strokeDashoffset = '0';
      else ink.style.opacity = '1';
      stroke += 1;
      Snd.play(A.sfx.ding);
      if (stroke >= inks.length) ready();
    }
    function move(e) {
      prep();
      const ink = inks[stroke];
      if (!ink || !(ink._len > 4)) return;
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 120;
      const y = ((e.clientY - rect.top) / rect.height) * 150;
      const from = ink._at * ink._len;
      let best = ink._at;
      let bestD = 999;
      for (let d = from; d < Math.min(ink._len, from + 48); d += 3) {
        const p = ink.getPointAtLength(d);
        const dist = Math.hypot(p.x - x, p.y - y);
        if (dist < bestD) { bestD = dist; best = d / ink._len; }
      }
      if (bestD < 24 && best >= ink._at - 0.02) {
        ink._at = best;
        ink.style.strokeDashoffset = String(ink._len * (1 - best));
        if (best > 0.9) finishStroke();
      }
    }
    svg.addEventListener('pointerdown', (e) => {
      prep();
      try { svg.setPointerCapture(e.pointerId); } catch (err) { /* a tap still counts */ }
      const ink = inks[stroke];
      if (ink && !(ink._len > 4)) { finishStroke(); return; }
      move(e);
    });
    svg.addEventListener('pointermove', (e) => { if (e.buttons) move(e); });
    svg.addEventListener('click', () => { prep(); if (inks[stroke]) finishStroke(); });
    stage.append(h('div', { class: 'llkidtracewrap' }, svg));
  }
  function paintKidRead(stage, group, id, ready) {
    const bits = lessonPhrase(group, id).split(/\s+/).filter(Boolean);
    let left = bits.length;
    stage.append(h('div', { class: 'llkidread' }, ...bits.map((word) => h('button', {
      class: 'llkidword',
      type: 'button',
      onclick: (e) => {
        if (e.currentTarget.classList.contains('lit')) return;
        e.currentTarget.classList.add('lit');
        speak(word.replace(/[^A-Za-z]/g, '') || word);
        left -= 1;
        if (left <= 0) ready();
      }
    }, word))));
  }
  function paintCheck(stage, group, id, ready) {
    const known = knownIds(group, id);
    const foils = foilIds(id, known);
    const word = lessonWordList(group, id)[0] || '';
    const rounds = [
      { answer: id, art: '', word: '' },
      { answer: id, art: letterArt(id), word: '' }
    ];
    if (word) rounds.push({ answer: word, art: '', word: word, choices: shuffle([word, foils[0] || id]) });
    else rounds.push({ answer: id, art: '', word: '' });
    let i = 0;
    const ask = h('p', { class: 'llkidq' }, '');
    const host = h('div', { class: 'llkidcheck' });
    stage.append(ask, host);
    function show() {
      if (host._hearWait) clearTimeout(host._hearWait);
      host.innerHTML = '';
      if (i >= rounds.length) { ready(); return; }
      ask.textContent = 'Question ' + (i + 1) + ' of ' + rounds.length;
      const round = rounds[i];
      const picks = round.choices || [round.answer].concat(foils.filter((ch) => ch !== round.answer)).slice(0, 3);
      const bits = [kidChoices(picks, round.answer, () => {
        i += 1;
        setTimeout(show, 280);
      })];
      if (round.art) bits.unshift(h('img', { class: 'llkidart sm', src: round.art, alt: '' }));
      if (round.word) bits.unshift(h('b', { class: 'llkidbig' }, round.word));
      host.append(...bits);
      if (!round.word) host._hearWait = setTimeout(() => { if (host.querySelector('.llkidchoice')) hearPure(BY[round.answer]); }, 1600);
    }
    show();
  }
  function paintCelebrate(stage, group, id) {
    markLetter(group, id);
    const src = letterArt(id);
    stage.append(
      h('span', { class: 'llshell big on', html: shellSvg(true) }),
      src ? h('img', { class: 'llkidart', src: src, alt: '' }) : null);
  }
  function kidLesson(app, group, id, stepId, flow) {
    IR.newScreen();
    const L = BY[id];
    const step = KID_STEPS.filter((item) => item.id === stepId)[0] || KID_STEPS[0];
    const index = KID_STEPS.indexOf(step);
    const base = '#/foundation/letters/' + group.id;
    const letters = group.letters;
    const letterAt = letters.indexOf(id);
    const nextId = flow && letterAt >= 0 ? letters[letterAt + 1] : '';
    const stage = h('main', { class: 'llkidstage' });
    const last = index >= KID_STEPS.length - 1;
    const endLabel = last ? (nextId ? 'Next letter' : 'Done') : 'Next';
    const next = h('button', { class: 'btn big llkidnext', type: 'button', disabled: true, 'aria-label': endLabel }, endLabel);
    function ready() { next.disabled = false; next.classList.add('ready'); }
    function go() {
      Snd.stop();
      try { speechSynthesis.cancel(); } catch (e) { /* quiet */ }
      if (last && nextId) { location.hash = base + '/flow/' + nextId + '/hear'; return; }
      if (last) { location.hash = base; return; }
      location.hash = base + (flow ? '/flow/' : '/lesson/') + id + '/' + KID_STEPS[index + 1].id;
    }
    next.addEventListener('click', go);
    /* Teacher Back: the step before this one (the letter menu from the first step). */
    const stepBack = IR.stepBackBtn(() => {
      try { speechSynthesis.cancel(); } catch (e) { /* quiet */ }
      if (index > 0) { location.hash = base + (flow ? '/flow/' : '/lesson/') + id + '/' + KID_STEPS[index - 1].id; return; }
      location.hash = flow && letterAt > 0 ? base + '/flow/' + letters[letterAt - 1] + '/' + KID_STEPS[KID_STEPS.length - 1].id : base;
    });
    if (step.id === 'hear') paintHear(stage, L, ready);
    else if (step.id === 'find') paintFind(stage, group, id, ready);
    else if (step.id === 'play') paintPlay(stage, group, id, ready);
    else if (step.id === 'blend') paintBlend(stage, group, id, ready);
    else if (step.id === 'trace') paintTrace(stage, L, ready);
    else if (step.id === 'read') paintKidRead(stage, group, id, ready);
    else if (step.id === 'check') paintCheck(stage, group, id, ready);
    else paintCelebrate(stage, group, id);
    app.append(h('div', { class: 'screen llkid' },
      h('header', { class: 'uA-top llbar' },
        IR.ui.pageNav(base),
        h('h1', { class: 'uA-title' }, step.label),
        h('p', { class: 'llkidprog' }, flow
          ? 'Letter ' + (letterAt + 1) + ' of ' + letters.length + ' · Step ' + (index + 1) + ' of ' + KID_STEPS.length
          : 'Step ' + (index + 1) + ' of ' + KID_STEPS.length)),
      h('div', { class: 'llkidbar', role: 'progressbar', 'aria-valuemin': 1, 'aria-valuemax': KID_STEPS.length, 'aria-valuenow': index + 1 },
        h('i', { style: 'width:' + Math.round((index + 1) / KID_STEPS.length * 100) + '%' })),
      narrate(step.who || 'Frill', step.say, {
        kind: { hear: 'listen', find: 'find', play: 'say', blend: 'blend', trace: 'mouth', read: 'say', check: 'find', done: 'cheer' }[step.id] || 'listen',
        key: id
      }),
      stage,
      h('div', { class: 'llkidnav' }, stepBack, next)));
    if (step.id === 'done') ready();
  }
  function prettyName(name) {
    return String(name || '').split(/\s+/).map((word) => {
      if (word.toLowerCase() === 'the') return 'the';
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
  }
  function storyLine(group, id) {
    const line = id ? lessonPhrase(group, id) : '';
    if (line && line !== id && line.replace(/[^A-Za-z]/g, '').length > 1) return line;
    const rows = readable(group).filter((item) => item.line && (!id || item.line.toLowerCase().indexOf(id) >= 0));
    if (rows.length) return rows[0].line;
    return readable(group).slice(0, 3).map((item) => item.w).join(' ');
  }
  function pictureWord(id) {
    const L = BY[id];
    return L && L.word ? L.word : '';
  }
  function shortName(id) {
    const info = letterInfo(id);
    if (info && info.keyword) return info.keyword;
    if (pictureWord(id)) return pictureWord(id);
    return WHO[id] || id;
  }
  function menuScreen(app, group, up, title, small, plan) {
    IR.newScreen();
    const board = group.id === 'g1' && String(title).indexOf('Team ') === 0 ? ' fsteam1' : '';
    app.append(h('div', { class: 'screen trailscreen unitpage unitA u5menu stepage fsmenu ngpreview' + board },
      h('header', { class: 'uA-top' },
        IR.ui.pageNav(up),
        h('h1', { class: 'uA-title' }, small ? h('small', null, small) : null, title),
        teacherCorner(group)),
      IR.modeBar(plan)));
    if (IR.teach) IR.teach.sync();
  }
  function letterMenu(app, group, id) {
    const base = '#/foundation/letters/' + group.id;
    const here = base + '/lesson/' + id;
    const name = shortName(id);
    menuScreen(app, group, base, id + ' · ' + name, 'Team ' + group.n, {
      lesson: [{
        pick: true,
        kicker: 'Lesson',
        title: id + ' · ' + name,
        img: letterArt(id),
        alt: name,
        goLabel: 'Open lesson',
        go: () => { Snd.stop(); location.hash = here + '/hear'; }
      }],
      games: teamGames(group, id),
      story: {
        title: 'Read It',
        note: storyLine(group, id),
        big: true,
        img: letterArt(id),
        alt: name,
        go: () => { Snd.stop(); location.hash = here + '/story'; }
      }
    });
  }
  function letterStory(app, group, id) {
    IR.newScreen();
    const back = '#/foundation/letters/' + group.id + '/lesson/' + id;
    const line = storyLine(group, id);
    const host = h('p', { class: 'llstoryline' }, line);
    const src = letterArt(id);
    const again = h('button', { class: 'btn big primary', type: 'button' }, 'Hear it again');
    let tok = 0;
    function play() { return playStory(line); }
    again.addEventListener('click', () => { tok++; Snd.stop(); play(); });
    const spec = {
      lane: 'fsl', id: group.id + ':' + id, lastPage: true, more: false, chain: true,
      finish() { location.hash = back; }
    };
    const nextLabel = IR.storyLabel ? IR.storyLabel(spec) : 'Next';
    const next = h('button', { class: 'btn big next', type: 'button', onclick: () => {
      tok++;
      Snd.stop();
      if (nextLabel === 'Next story' && IR.storyTurn) IR.storyTurn(spec, false);
      else location.hash = back;
    } }, nextLabel);
    const nav = h('div', { class: 'lesson-nav simple' }, IR.stepBackBtn(() => { tok++; location.hash = back; }), next);
    if (IR.storyMount) IR.storyMount(nav);
    app.append(h('div', { class: 'screen lessonscreen u5step llstep llstory' },
      h('header', { class: 'lesson-top' }, IR.ui.pageNav(back)),
      narrate('Frill', 'Read with me.'),
      h('div', { class: 'stage' }, h('div', { class: 'activity llstoryact' },
        src ? h('img', { class: 'llstoryart', src: src, alt: '' }) : null,
        host,
        again)),
      nav));
    if (IR.teach) IR.teach.sync();
    const my = ++tok;
    const start = IR.startPageAudio ? IR.startPageAudio(play) : new Promise((r) => setTimeout(() => r(play()), 900));
    if (IR.storyAfterPage && IR.storyTurn) IR.storyAfterPage(start, () => my === tok, () => IR.storyTurn(spec, true));
  }
  function groupPage(app, group) {
    const base = '#/foundation/letters/' + group.id;
    const sameAsTeam1 = group.n >= 1 && group.n <= 7;
    const lessons = [
        {
          pick: true,
          tone: 'student',
          kicker: 'Student',
          title: 'Independent Lesson',
          img: group.id === 'g1' ? 'foundation/img/letters/team1_together.png' : ('foundation/img/letters/team' + group.n + '_together.jpg'),
          alt: group.letters.join(', '),
          note: group.letters.join(' · '),
          goLabel: 'Open lesson',
          go: () => { Snd.stop(); location.hash = group.id === 'g1' ? base + '/watch' : base + '/intro'; }
        }
      ];
    const phrase = storyLine(group);
    const games = teamGames(group);
    const teamTitle = TEAM_NAME[group.id] || ('Team ' + group.n);
    const deck = group.id === 'g1' ? '' : ((teamTeacher(group) || {}).slides || '');
    menuScreen(app, group, '#/foundation', teamTitle, 'Foundation Skills', {
      lesson: lessons,
      slides: deck,
      slideTitle: teamTitle,
      slideNote: 'Slideshow',
      games: sameAsTeam1 ? null : games,
      gameRows: sameAsTeam1 ? team1GameRows(games) : null,
      story: {
        title: 'Read It',
        note: (group.id === 'g6' || group.id === 'g7')
          ? ((STORY[group.id] && STORY[group.id][0] && STORY[group.id][0].text) || phrase)
          : ((sameAsTeam1 && group.id !== 'g1' && program && program.lessons)
            ? (((program.lessons.filter((row) => String(row.group).toLowerCase() === group.id)[0] || {}).sentences_today || [])[0] || phrase)
            : phrase),
        big: true,
        img: group.id === 'g1' ? 'foundation/img/scenes/mat.jpg'
          : group.id === 'g6' ? 'foundation/img/story/fox-sat.jpg'
          : group.id === 'g7' ? 'foundation/img/story/zip-van.jpg'
          : letterArt(group.letters[0]),
        alt: 'Read it',
        go: () => { Snd.stop(); location.hash = base + '/read'; }
      }
    });
  }
  function foundationPage(app) {
    IR.resetSideGroup('foundation');
    IR.newScreen();
    const up = nextTeam();
    const soundOff = !!(IR.foundationsSoundOff && IR.foundationsSoundOff());
    const cards = GROUPS.map((group) => {
      const open = groupOpen(group);
      const isNext = up && up.id === group.id;
      const done = teamLettersDone(group);
      const faces = group.letters.map((id) => {
        const src = letterArt(id);
        return src ? h('img', { src: src, alt: '' }) : null;
      });
      return h('button', {
        class: 'tcard fs-groupcard' + (isNext && !done ? ' t-current' : '') + (done ? ' is-done' : '') + (open ? '' : ' locked') + (soundOff ? ' is-sound-soon' : ''),
        type: 'button',
        'aria-label': 'Team ' + group.n + '. ' + group.letters.join(', ') + (done ? '. Done.' : '.') + (soundOff ? ' Sound coming soon.' : ''),
        onclick: () => { if (open) { Snd.stop(); location.hash = '#/foundation/letters/' + group.id; } }
      },
        h('span', { class: 'tpic fs-setpic', style: 'grid-template-columns:repeat(' + (group.letters.length > 2 ? 2 : group.letters.length) + ',minmax(0,1fr))' }, ...faces,
          soundOff ? h('span', { class: 'fs-sound-soon-label' }, 'Sound coming soon') : null),
        open ? null : h('span', { class: 'lockbadge' }, icon('lock')),
        h('span', { class: 'tbody' },
          h('span', { class: 'thead' }, h('b', { class: 'tnum' }, 'Team ' + group.n)),
          h('span', { class: 'tname llteamlets' }, ...group.letters.map((ch) => h('span', null, ch))),
          done ? h('span', { class: 'llcardone' }, icon('check'), 'Done') : (isNext ? h('span', { class: 'llup' }, 'Up next') : null)));
    });
    app.append(h('div', { class: 'screen fs-team fs-teams fs-home' },
      h('header', { class: 'uA-top llbar' },
        IR.ui.pageNav('#/home'),
        h('h1', { class: 'uA-title' }, 'Foundation Skills')),
      h('main', { class: 'fs-teammain' },
        h('div', { class: 'bellslot' }, h('div', { class: 'bellpath' }, h('div', { class: 'bellgrid fs-teamgrid' }, ...cards))))));
    if (COVER_SRC && COVER_NOTE) { /* art stays in the program; the team cards are the page */ }
  }

  function paintStep(stage, group, lesson, step) {
    const stepId = step && step.kind ? step.kind : step;
    const phase = step && step.phase;
    stage.innerHTML = '';
    if (stepId === 'ido') return paintIdo(stage, lesson, phase);
    if (stepId === 'wedo') return paintWedo(stage, lesson, phase);
    if (stepId === 'checkname') return paintNameCheck(stage, phase);
    if (stepId === 'use') return paintUse(stage, lesson, phase);
    if (stepId === 'warm') return paintWarm(stage, lesson, phase);
    if (stepId === 'review') return paintReview(stage, lesson, group, phase);
    if (stepId === 'meet') return paintMeet(stage, lesson, phase);
    if (stepId === 'read') return paintRead(stage, lesson, phase);
    if (stepId === 'write') return paintWrite(stage, lesson, group, phase);
    paintBank(stage, lesson);
  }
  function allowedWords(lesson, phase) {
    if (phase && phase.words) return phase.words;
    const plan = planFor(lesson);
    return (plan && plan.close && plan.close.words) || [];
  }
  function paintWarm(stage, lesson, phase) {
    const words = allowedWords(lesson, phase);
    if (!words.length) {
      stage.append(h('p', { class: 'llask' }, 'Words come after the letters they need.'));
      return;
    }
    const ears = lesson.ears_warmup || {};
    let i = 0;
    const ask = h('p', { class: 'llask' }, ears.goal || 'Tap each sound.');
    const host = h('div', { class: 'fs-stagein' });
    function show() {
      host.innerHTML = '';
      const word = String(words[Math.min(i, words.length - 1)]);
      const parts = word.toLowerCase().replace(/[^a-z]/g, '').split('');
      let at = 0;
      host.append(
        h('p', { class: 'llshown llprint' }, word),
        h('div', { class: 'llrow' }, ...parts.map((ch, n) => h('button', {
          class: 'lltap',
          type: 'button',
          onclick: (e) => {
            if (n !== at) return;
            at += 1;
            e.currentTarget.classList.add('lit');
            const letter = BY[ch];
            if (letter) hear(letter, 'sound');
            if (at >= parts.length && i < words.length - 1 && i < 2) {
              i += 1;
              setTimeout(show, 450);
            }
          }
        }, ch))));
    }
    stage.append(ask, host);
    show();
  }
  function paintReview(stage, lesson, group, phase) {
    const ids = (phase && phase.flash && phase.flash.length ? phase.flash : taughtThrough(group).map((letter) => letter.id)).slice(0, 8);
    stage.append(
      h('p', { class: 'llask' }, 'Tap each letter and say its sound.'),
      h('div', { class: 'llrow' }, ...ids.map((id) => {
        const letter = BY[id];
        if (!letter) return null;
        return h('button', {
          class: 'lltap',
          type: 'button',
          onclick: () => hear(letter, 'sound')
        }, letterCardStep(letter, lookStep(lesson, id)));
      })));
  }
  function paintMeet(stage, lesson, phase) {
    const known = phase && phase.letters;
    const ids = (lesson.new_letters || []).filter((id) => !known || known.indexOf(id) >= 0);
    if (!ids.length) {
      stage.append(h('p', { class: 'llask' }, 'These letters are already friends. Say each sound on the next step.'));
      return;
    }
    stage.append(h('p', { class: 'llask' }, 'Review the letters.'), h('div', { class: 'fs-meet' }, ...ids.map((id) => {
      const letter = BY[id];
      if (!letter) return null;
      return h('div', { class: 'fs-meetone' }, letterCardStep(letter, lookStep(lesson, id)), hintButton([id]));
    })));
  }
  function sceneSrc(scene) {
    const file = scene && scene.image;
    if (!file) return '';
    return file.indexOf('foundation/') === 0 ? file : 'foundation/' + file;
  }
  function paintRead(stage, lesson, phase) {
    const words = allowedWords(lesson, phase).slice(0, 6);
    const scenes = (lesson.word_scenes || []).filter((scene) => scene && scene.word);
    if (scenes.length) {
      stage.append(h('div', { class: 'fs-scenes' }, ...scenes.map((scene) => {
        const src = sceneSrc(scene);
        const caption = scene.caption || '';
        if (!src) return null;
        return h('figure', { class: 'fs-scene' },
          h('img', { src: src, alt: scene.scene || '' }),
          caption ? h('figcaption', null, caption) : null);
      })));
    }
    stage.append(
      h('p', { class: 'llask' }, 'Tap a word. Say each sound, then the word.'),
      h('div', { class: 'llrow' }, ...words.map((word) => h('button', {
        class: 'lltap llprint',
        type: 'button',
        onclick: () => {
          rememberWord(word);
          const parts = String(word).toLowerCase().replace(/[^a-z]/g, '').split('');
          soundsThenWord(parts, word, 200);
        }
      }, word))));
  }
  function paintWrite(stage, lesson, group, phase) {
    const day = Number(lesson.fade && lesson.fade.day) || dayFromLabel(lesson.label);
    const known = (phase && phase.letters) || [];
    const ids = (lesson.new_letters && lesson.new_letters.length ? lesson.new_letters : known).filter((id) => !known.length || known.indexOf(id) >= 0);
    if (day <= 2 && ids.length) {
      stage.append(h('p', { class: 'llask' }, day === 1 ? 'Trace the letter over the character.' : 'Write the letter.'), h('div', { class: 'fs-meet' }, ...ids.slice(0, 2).map((id) => {
        const letter = BY[id];
        if (!letter) return null;
        return h('div', { class: 'fs-meetone' }, letterCardStep(letter, day === 1 ? 'picture' : 'outline'));
      })));
      return;
    }
    const word = allowedWords(lesson, phase).filter((item) => letterIdsSafe(item).length > 1)[0] || '';
    if (!word) {
      stage.append(h('p', { class: 'llask' }, 'Write a letter you know.'));
      return;
    }
    const built = h('p', { class: 'llshown llprint' }, '');
    const letters = String(word).toLowerCase().replace(/[^a-z]/g, '').split('');
    let at = 0;
    const pool = shuffle(letters.slice());
    stage.append(
      h('p', { class: 'llask' }, 'Build ' + word + '.'),
      built,
      h('div', { class: 'llrow' }, ...pool.map((ch) => h('button', {
        class: 'lltap',
        type: 'button',
        onclick: (e) => {
          if (letters[at] !== ch || e.currentTarget.disabled) return;
          e.currentTarget.disabled = true;
          at += 1;
          built.textContent += ch;
          const letter = BY[ch];
          if (letter) hear(letter, 'sound');
          if (at >= letters.length) rememberWord(word);
        }
      }, ch))));
  }
  function letterIdsSafe(word) {
    return window.IRLetterScope ? IRLetterScope.letterIds(word) : String(word || '').toLowerCase().replace(/[^a-z]/g, '').split('');
  }
  function paintUse(stage, lesson, phase) {
    const words = allowedWords(lesson, phase).slice(0, 4);
    const ids = (phase && phase.flash) || [];
    stage.append(
      h('p', { class: 'llask' }, 'Practice with the letters you know.'),
      h('div', { class: 'llrow' }, ...ids.map((id) => {
        const letter = BY[id];
        if (!letter) return null;
        return h('button', { class: 'lltap', type: 'button', onclick: (e) => hear(letter, 'sound', e.currentTarget) }, letterCardStep(letter, 'plain'));
      })));
    if (words.length) stage.append(h('div', { class: 'llrow' }, ...words.map((word) => h('button', {
      class: 'lltap llprint',
      type: 'button',
      onclick: () => modelBlend(word)
    }, word))));
  }
  function letterIntro(id) {
    const letter = BY[id];
    const sound = letter && letter.sound ? letter.sound : '';
    const taps = [1, 2, 3].map((n) => h('button', {
      class: 'fs-tapc',
      type: 'button',
      'aria-label': 'Say the sound, time ' + n,
      onclick: (e) => {
        e.currentTarget.classList.add('lit');
        if (letter) hear(letter, 'sound');
      }
    }, String(n)));
    return h('div', { class: 'fs-intro' },
      letter ? letterCardStep(letter, 'picture') : h('b', { class: 'llplain' }, id),
      h('span', { class: 'fs-nametag is-quiet' },
        h('span', { class: 'fs-nameband', 'aria-hidden': 'true' }),
        h('span', { class: 'fs-nametext' }, 'My name is: ' + id)),
      h('div', { class: 'fs-soundbubble' },
        h('p', null, 'My sound is ' + sound),
        h('div', { class: 'fs-taps' }, ...taps)));
  }
  function paintIdo(stage, lesson, phase) {
    const id = (phase && phase.letter) || (lesson.new_letters || [])[0];
    stage.append(
      h('div', { class: 'llbuddies' }, h('img', { src: 'img/frill.webp', alt: 'Frill' })),
      letterIntro(id),
      grownTip(lesson));
  }
  function paintWedo(stage, lesson, phase) {
    const id = (phase && phase.letter) || (lesson.new_letters || [])[0];
    stage.append(
      h('div', { class: 'llbuddies' }, h('img', { src: 'img/zipA.webp', alt: 'Zip' }), h('img', { src: 'img/frill.webp', alt: 'Frill' })),
      h('p', { class: 'llask' }, 'Say it with us.'),
      letterIntro(id),
      grownTip(lesson));
  }
  function paintNameCheck(stage, phase) {
    const id = phase && phase.letter;
    stage.append(
      h('p', { class: 'llask' }, 'Your turn. Name, then the sound three times.'),
      letterIntro(id));
  }
  function paintBank(stage, lesson) {
    const words = readBank();
    stage.append(
      h('p', { class: 'llask' }, 'Look what I can read!'),
      h('p', { class: 'fs-words big' }, words.length ? words.join('  ') : 'Read a word and it stays here.'),
      h('div', { class: 'llbuddies' }, h('img', { src: 'img/frill.webp', alt: 'Frill' }), h('img', { src: 'img/zipA.webp', alt: 'Zip' })));
    if (lesson) markDone(lesson.lesson_number);
  }
  function lessonScreen(app, group, lesson, stepId) {
    const steps = flowFor(lesson);
    const step = steps.filter((item) => item.id === stepId)[0] || steps[0];
    const index = steps.indexOf(step);
    IR.newScreen();
    const stage = h('div', { class: 'fs-stage' });
    const teacher = IR.teach && IR.teach.on && IR.teach.on();
    const strip = h('div', { class: 'fs-strip', role: 'list' }, ...steps.map((item, i) => {
      const cls = 'fs-step' + (i === index ? ' on' : '') + (i < index ? ' past' : '');
      if (i > index && !teacher) return h('span', { class: cls, role: 'listitem' }, item.title);
      return h('button', {
        class: cls,
        type: 'button',
        role: 'listitem',
        onclick: () => { location.hash = lessonHash(group, lesson, item.id); }
      }, item.title);
    }));
    if (step.id === 'bank') paintBank(stage, lesson);
    else paintStep(stage, group, lesson, step);
    app.append(h('div', { class: 'screen trailscreen unitpage llpage fs-lesson' },
      h('header', { class: 'uA-top' },
        IR.ui.pageNav('#/foundation/letters/' + group.id),
        h('h1', { class: 'uA-title' }, lesson.label || ('Lesson ' + lesson.lesson_number))),
      strip,
      h('main', { class: 'llmain fs-stagewrap' }, stage),
      h('div', { class: 'llnav' }, IR.stepBackBtn(() => {
        location.hash = index > 0 ? lessonHash(group, lesson, steps[index - 1].id) : '#/foundation/letters/' + group.id;
      }), h('button', {
        class: 'btn big primary',
        type: 'button',
        onclick: () => {
          Snd.stop();
          if (index >= steps.length - 1) {
            markDone(lesson.lesson_number);
            location.hash = '#/foundation/letters/' + group.id;
            return;
          }
          location.hash = lessonHash(group, lesson, steps[index + 1].id);
        }
      }, index >= FLOW.length - 1 ? 'Done' : 'Next'))));
    if (IR.teach) IR.teach.sync();
  }
  function checkScreen(app, group) {
    const lessons = lessonsOf(group);
    const source = lessons.filter((lesson) => lesson.mastery_check).slice(-1)[0];
    const close = source && planFor(source) && planFor(source).close;
    const items = ((source && source.mastery_check && source.mastery_check.items) || []).filter((item) => {
      if (!close || !window.IRLetterScope) return true;
      if (item.type === 'word') return IRLetterScope.wordOk(program, item.item, close.letters, close.hearts);
      return close.letters.indexOf(item.item) >= 0;
    });
    let i = 0;
    const got = {};   /* item number -> 1 when answered right; going back and answering again can never count twice */
    const rightCount = () => Object.keys(got).filter((k) => got[k]).length;
    let right = 0;
    let picked = false;
    IR.newScreen();
    const stage = h('div', { class: 'fs-stage' });
    function show() {
      stage.innerHTML = '';
      picked = false;
      right = rightCount();
      if (!items.length || i >= items.length) {
        const pass = !items.length || right * 10 >= items.length * 7;
        if (pass) markCheck(group);
        stage.append(
          h('p', { class: 'llask' }, pass ? 'The next group is open.' : 'We can practice this group again.'),
          h('p', { class: 'llshown' }, right + ' of ' + items.length));
        return;
      }
      const item = items[i];
      const pool = item.type === 'word'
        ? lessons.reduce((list, lesson) => list.concat(lesson.new_words || []), [])
        : taughtThrough(group).map((letter) => letter.id);
      const others = pool.filter((value, n) => value !== item.item && pool.indexOf(value) === n).slice(0, 2);
      const choices = shuffle([item.item].concat(others));
      stage.append(
        h('p', { class: 'llask' }, item.type === 'word' ? 'Which word?' : 'Which letter?'),
        h('div', { class: 'llrow' }, ...choices.map((value) => h('button', {
          class: 'lltap llprint',
          type: 'button',
          onclick: (e) => {
            if (picked) return;
            picked = true;
            const yes = value === item.item;
            if (yes) got[i] = 1;
            e.currentTarget.classList.add(yes ? 'lit' : 'off');
          }
        }, value))));
      if (item.type === 'word') speak(item.item);
      else {
        const letter = BY[item.item];
        if (letter) hear(letter, 'sound');
      }
    }
    show();
    app.append(h('div', { class: 'screen trailscreen unitpage llpage fs-lesson' },
      h('header', { class: 'uA-top' },
        IR.ui.pageNav('#/foundation/letters/' + group.id),
        h('h1', { class: 'uA-title' }, 'Team check')),
      h('main', { class: 'llmain fs-stagewrap' }, stage),
      h('div', { class: 'llnav' }, IR.stepBackBtn(() => {
        try { speechSynthesis.cancel(); } catch (e) { /* quiet */ }
        if (i > 0) { i = Math.min(i, items.length) - 1; show(); return; }
        location.hash = '#/foundation/letters/' + group.id;
      }), h('button', {
        class: 'btn big primary',
        type: 'button',
        onclick: () => {
          Snd.stop();
          if (i >= items.length) { location.hash = '#/foundation/letters/' + group.id; return; }
          i += 1;
          show();
        }
      }, 'Next'))));
    if (IR.teach) IR.teach.sync();
  }

  const SLIDES = {
    g1: {
      images: 'materials/team1/slides/',
      mission: 'materials/team1/mission.jpg',
      days: [
        { label: 'Day 1', page: 1 },
        { label: 'Day 2', page: 33 },
        { label: 'Day 3', page: 88 },
        { label: 'Bonus Practice', page: 122 }
      ]
    },
    g2: {
      images: 'materials/team2/slides/',
      mission: 'materials/team2/mission.jpg',
      pdf: 'foundation/slides/Learn_the_Letters_Team2.pdf',
      /* Dec 4, 2026: three strong days (tools/build_three_day_decks.py) */
      days: [
        { label: 'Day 1', page: 3 },
        { label: 'Day 2', page: 26 },
        { label: 'Day 3', page: 46 },
        { label: 'Bonus Practice', page: 68 }
      ]
    },
    g3: {
      images: 'materials/team3/slides/',
      mission: 'materials/team3/mission.jpg',
      days: [
        { label: 'Day 1', page: 5 },
        { label: 'Day 2', page: 28 },
        { label: 'Day 3', page: 43 },
        { label: 'Bonus Practice', page: 78 }
      ]
    },
    g4: {
      images: 'materials/team4/slides/',
      mission: 'materials/team4/mission.jpg',
      /* Dec 4, 2026: three strong days (tools/build_three_day_decks.py) */
      days: [
        { label: 'Day 1', page: 5 },
        { label: 'Day 2', page: 28 },
        { label: 'Day 3', page: 54 },
        { label: 'Bonus Practice', page: 84 }
      ]
    },
    g5: {
      images: 'materials/team5/slides/',
      mission: 'materials/team5/mission.jpg',
      days: [
        { label: 'Day 1', page: 5 },
        { label: 'Day 2', page: 28 },
        { label: 'Day 3', page: 42 },
        { label: 'Bonus Practice', page: 79 }
      ]
    },
    g6: {
      images: 'materials/team6/slides/',
      mission: 'materials/team6/mission.jpg',
      days: [
        { label: 'Day 1', page: 1 },
        { label: 'Day 2', page: 29 },
        { label: 'Day 3', page: 47 },
        { label: 'Day 4', page: 56 },
        { label: 'Day 5', page: 65 }
      ]
    },
    g7: {
      images: 'materials/team7/slides/',
      mission: 'materials/team7/mission.jpg',
      days: [
        { label: 'Day 1', page: 1 },
        { label: 'Day 2', page: 23 },
        { label: 'Day 3', page: 37 },
        { label: 'Day 4', page: 45 },
        { label: 'Day 5', page: 54 }
      ]
    }
  };
  const TEAM_NAME = {
    g1: 'Team 1: m s a t',
    g2: 'Team 2: p f i n',
    g3: 'Team 3: o d c u',
    g4: 'Team 4: g b e k',
    g5: 'Team 5: h r l w',
    g6: 'Team 6: j y x q',
    g7: 'Team 7: v z'
  };
  function openSlides(team, page) {
    Snd.stop();
    location.hash = '#/foundation/slides/' + team + (page ? '/' + page : '');
  }
  function teamTeacher(group) {
    const deck = SLIDES[group.id];
    const sheets = {
      g1: 'foundation/printables/Team1_Quick_Sounds.pdf',
      g2: 'foundation/printables/Team2_Quick_Sounds.pdf',
      g3: 'foundation/printables/Team3_Quick_Sounds.pdf',
      g4: 'foundation/printables/Team4_Quick_Sounds.pdf',
      g5: 'foundation/printables/Team5_Quick_Sounds.pdf',
      g6: 'foundation/printables/Team6_Quick_Sounds.pdf',
      g7: 'foundation/printables/Team7_Quick_Sounds.pdf'
    };
    const teamNum = /^g([1-7])$/.exec(group.id || '');
    const files = [];
    if (teamNum) files.push({ title: 'Teacher guide (lesson plan and slide tips)', href: 'materials/team' + teamNum[1] + '/Team' + teamNum[1] + '_Teacher_Guide.pdf' });
    if (sheets[group.id]) files.push({ title: 'Daily practice sheets', href: sheets[group.id] });
    if (group.id === 'g2' && deck && deck.pdf) files.push({ title: 'Lesson slides (PDF)', href: deck.pdf });
    return { slides: deck ? '#/foundation/slides/' + group.id : '', files: files, days: (deck && deck.days) || [] };
  }
  function pdfLink(label, href) {
    return h('a', { class: 'drop-link', href: href, target: '_blank', rel: 'noopener' }, label);
  }
  const SCORE_TRACKER = '';
  function teacherSlides() {
    return IR.sideDrop({
      group: 'foundation',
      label: 'Teacher Slideshows',
      tabClass: 'btn big fs-sidebtn',
      extraClass: 'fs-slidepanel',
      fill(body) {
        const cols = h('div', { class: 'fs-slidecols' });
        [1, 2, 3, 4, 5, 6, 7].forEach((n) => {
          const id = 'g' + n;
          const deck = SLIDES[id];
          const col = h('div', { class: 'fs-slidecol' });
          col.append(h('button', { class: 'drop-link', type: 'button', onclick: () => openSlides(id) }, 'Team ' + n));
          deck.days.forEach((day) => col.append(h('button', { class: 'drop-link fs-daylink', type: 'button', onclick: () => openSlides(id, day.page) }, day.label)));
          cols.append(col);
        });
        body.append(cols);
      }
    });
  }
  function teacherGuideDrop() {
    return IR.sideDrop({
      group: 'foundation',
      label: 'Teacher guide',
      tabClass: 'btn big fs-sidebtn',
      fill(body) {
        body.append(
          h('a', { class: 'drop-link', href: '#/teachers/slides/ng' }, 'ng slides'),
          h('a', { class: 'drop-link', href: '#/teachers/slides/nk' }, 'nk slides'),
          pdfLink('ng teacher pack', 'teachers/ng/Lesson3.1_ng_Teacher_Pack.pdf'),
          pdfLink('nk teacher pack', 'teachers/nk/Lesson3.2_nk_Teacher_Pack.pdf'),
          pdfLink('Lesson 5.1 Teacher-Led Checks', 'materials/unit5/Lesson5.1_Teacher_Led_Checks.pdf'),
          pdfLink('Lesson 5.2 Teacher-Led Checks', 'materials/unit5/Lesson5.2_Teacher_Led_Checks.pdf'),
          pdfLink('Unit 5 All Checks (teacher scripts and answer keys)', 'materials/unit5/Unit5_Teacher_Led_Checks_Combined.pdf'));
      }
    });
  }
  function printablesDrop() {
    return IR.sideDrop({
      group: 'foundation',
      label: 'Printables',
      tabClass: 'btn big fs-sidebtn',
      fill(body) {
        body.append(
          pdfLink('Team 1 Quick Sounds', 'foundation/printables/Team1_Quick_Sounds.pdf'),
          pdfLink('Team 2 Quick Sounds', 'foundation/printables/Team2_Quick_Sounds.pdf'),
          pdfLink('Team 3 Quick Sounds', 'foundation/printables/Team3_Quick_Sounds.pdf'),
          pdfLink('Team 4 Quick Sounds', 'foundation/printables/Team4_Quick_Sounds.pdf'),
          pdfLink('Team 5 Quick Sounds', 'foundation/printables/Team5_Quick_Sounds.pdf'),
          pdfLink('Team 6 Quick Sounds', 'foundation/printables/Team6_Quick_Sounds.pdf'),
          pdfLink('Team 7 Quick Sounds', 'foundation/printables/Team7_Quick_Sounds.pdf'));
        if (SCORE_TRACKER) body.append(h('a', { class: 'drop-link', href: SCORE_TRACKER, target: '_blank', rel: 'noopener' }, 'Score Tracker'));
        body.append(
          pdfLink('ng daily practice sheets', 'teachers/ng/Lesson3.1_ng_Daily_Practice_Sheets.pdf'),
          pdfLink('nk daily practice sheets', 'teachers/nk/Lesson3.2_nk_Daily_Practice_Sheets.pdf'),
          pdfLink('Unit 5 Student Sheets', 'materials/unit5/Unit5_Teacher_Led_Student_Sheets.pdf'));
      }
    });
  }
  function trackingDrop() {
    const track = (program && program.tracking) || { fields: [], decision_rules: [] };
    return IR.sideDrop({
      group: 'foundation',
      label: 'Tracking sheet',
      tabClass: 'btn big fs-sidebtn',
      fill(body) {
        track.fields.forEach((line) => body.append(h('p', { class: 'drop-note' }, line)));
        track.decision_rules.forEach((line) => body.append(h('p', { class: 'drop-note' }, line)));
      }
    });
  }
  function slidesScreen(app, team, page) {
    const deck = SLIDES[team];
    if (deck && deck.images) { imageSlides(app, team, page, deck); return; }
    IR.newScreen();
    const requested = parseInt(page, 10);
    const start = Math.max(1, requested || 1);
    let onMenu = false;
    const named = TEAM_NAME[team] || ('Team ' + team.slice(1) + ' slideshow');
    const counter = h('p', { class: 'fs-slidecount', 'aria-live': 'polite' }, 'Opening…');
    const canvas = h('canvas', { class: 'fs-slidecanvas' });
    const prev = h('button', { class: 'btn big', type: 'button' }, 'Back');
    const next = h('button', { class: 'btn big next', type: 'button' }, 'Next');
    const jumps = h('div', { class: 'fs-dayjumps' });
    const stage = h('div', { class: 'fs-slidestage' }, canvas);
    const view = h('div', { class: 'screen fs-slideview' },
      h('header', { class: 'uA-top' },
        IR.ui.pageNav('#/foundation/letters/' + team),
        h('h1', { class: 'uA-title' }, named),
        counter),
      jumps,
      stage,
      h('div', { class: 'lesson-nav fs-slidenav' }, prev, next));
    app.append(view);
    let pdfDoc = null;
    let pageNum = start;
    let wanted = start;
    let rendering = false;
    const dayList = (deck.days || []).slice();
    dayList.forEach((day) => {
      jumps.append(h('button', {
        class: 'btn fs-dayjump',
        type: 'button',
        'data-page': String(day.page),
        'data-label': day.label,
        onclick: () => { wanted = day.page; paint(); }
      }, day.label));
    });
    function markDay() {
      const numbered = dayList.filter((day) => /^Day\s+\d+/i.test(day.label));
      let active = null;
      numbered.forEach((day) => {
        if (day.page <= pageNum && (!active || day.page >= active.page)) active = day;
      });
      jumps.querySelectorAll('button').forEach((button) => {
        const same = active && button.dataset.page === String(active.page) && (/^Day\s+\d+/i.test(button.dataset.label) ? button.dataset.label === active.label : pageNum === Number(button.dataset.page));
        button.classList.toggle('on', !!same);
      });
    }
    function paint() {
      if (onMenu || !pdfDoc || rendering) return;
      rendering = true;
      const num = Math.max(1, Math.min(pdfDoc.numPages, wanted));
      pdfDoc.getPage(num).then((pg) => {
        const maxW = Math.max(240, stage.clientWidth - 12);
        const maxH = Math.max(180, stage.clientHeight - 12);
        const base = pg.getViewport({ scale: 1 });
        const scale = Math.min(maxW / base.width, maxH / base.height);
        const vp = pg.getViewport({ scale: scale });
        const ctx = canvas.getContext('2d');
        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        return pg.render({ canvasContext: ctx, viewport: vp }).promise.then(() => num);
      }).then((num) => {
        pageNum = num;
        counter.textContent = pageNum + ' / ' + pdfDoc.numPages;
        prev.disabled = pageNum <= 1;
        next.disabled = pageNum >= pdfDoc.numPages;
        markDay();
        rendering = false;
        if (wanted !== pageNum) paint();
      }).catch(() => {
        counter.textContent = 'Could not open this slide';
        rendering = false;
      });
    }
    function go(delta) {
      if (!pdfDoc) return;
      wanted = Math.max(1, Math.min(pdfDoc.numPages, pageNum + delta));
      paint();
    }
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(1); }
    };
    window.addEventListener('keydown', onKey);
    const old = IR._slideCleanup;
    if (typeof old === 'function') old();
    IR._slideCleanup = () => window.removeEventListener('keydown', onKey);
    window.addEventListener('resize', () => { if (pdfDoc) { wanted = pageNum; paint(); } });
    function loadLib() {
      if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
      return new Promise((resolve, reject) => {
        const tag = document.createElement('script');
        tag.src = 'js/vendor/pdf.min.js';
        tag.onload = () => resolve(window.pdfjsLib);
        tag.onerror = reject;
        document.head.append(tag);
      });
    }
    loadLib().then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = 'js/vendor/pdf.worker.min.js';
      return lib.getDocument(deck.file).promise;
    }).then((doc) => {
      pdfDoc = doc;
      wanted = Math.min(start, doc.numPages);
      paint();
    }).catch(() => { counter.textContent = 'Could not open the slideshow'; });
    if (IR.teach) IR.teach.sync();
  }
  /* Handwriting board. Single-story a, hookless t. Top, middle, and bottom lines. */
  function arcPath(cx, cy, r, a0, a1, steps) {
    let d = '';
    const n = steps || 36;
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      const x = cx + r * Math.cos(a);
      const y = cy - r * Math.sin(a);
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  }
  const WRITE_LINES = { top: 80, mid: 200, base: 320, desc: 430 };
  function writeStrokes(letter) {
    const T = WRITE_LINES.top;
    const M = WRITE_LINES.mid;
    const B = WRITE_LINES.base;
    const D = WRITE_LINES.desc;
    const c = arcPath(168, (M + B) / 2, (B - M) / 2, 60, 420, 40);
    const right = 168 + (B - M) / 2;
    const down = 'M' + right + ' ' + M + ' L' + right + ' ' + B;
    const map = {
      a: [c, down],
      /* b: tall line down, then back up to the middle and around the bowl, which starts and ends ON the line */
      b: ['M120 ' + T + ' L120 ' + B, arcPath(180, (M + B) / 2, (B - M) / 2, 170, -170, 36)],
      c: [arcPath(180, (M + B) / 2, (B - M) / 2, 60, 240, 28)],
      d: [c, 'M228 ' + T + ' L228 ' + B],
      /* e: one stroke. Straight across the middle of the letter, then up, over the top, around, and open at the lower right */
      e: ['M' + (180 - (B - M) / 2) + ' ' + ((M + B) / 2) + ' L' + (180 + (B - M) / 2) + ' ' + ((M + B) / 2) + ' ' + arcPath(180, (M + B) / 2, (B - M) / 2, 0, 325, 36).replace(/^M/, 'L')],
      f: ['M200 ' + (T + 36) + ' C250 ' + T + ' 250 ' + (T + 50) + ' 200 ' + (T + 54) + ' L200 ' + (B + 36), 'M150 ' + M + ' L250 ' + M],
      /* g: the line starts at the top of the circle and goes down below the baseline into the hook */
      g: [c, 'M228 ' + M + ' L228 ' + (D - 20) + ' C228 ' + D + ' 160 ' + D + ' 150 ' + (D - 24)],
      h: ['M120 ' + T + ' L120 ' + B, 'M120 ' + M + ' C120 ' + (M - 50) + ' 240 ' + (M - 50) + ' 240 ' + M + ' L240 ' + B],
      i: ['M180 ' + M + ' L180 ' + B, 'M180 ' + (M - 28) + ' L180 ' + (M - 28)],
      j: ['M208 ' + M + ' L208 ' + (B + 24) + ' C208 ' + (D - 6) + ' 112 ' + (D + 8) + ' 102 ' + (D - 52), 'M208 ' + (M - 56) + ' m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0'],
      k: ['M120 ' + T + ' L120 ' + B, 'M230 ' + M + ' L120 ' + ((M + B) / 2) + ' L240 ' + B],
      l: ['M180 ' + T + ' L180 ' + B],
      m: ['M90 ' + M + ' L90 ' + B, 'M90 ' + (M + 16) + ' C90 ' + (M - 36) + ' 170 ' + (M - 36) + ' 170 ' + M + ' L170 ' + B, 'M170 ' + (M + 16) + ' C170 ' + (M - 36) + ' 250 ' + (M - 36) + ' 250 ' + M + ' L250 ' + B],
      n: ['M120 ' + M + ' L120 ' + B, 'M120 ' + (M + 16) + ' C120 ' + (M - 40) + ' 240 ' + (M - 40) + ' 240 ' + M + ' L240 ' + B],
      o: [arcPath(180, (M + B) / 2, (B - M) / 2, 70, 430, 40)],
      p: ['M120 ' + M + ' L120 ' + D, arcPath(180, (M + B) / 2, (B - M) / 2, 170, -170, 36)],
      q: [c, 'M228 ' + M + ' L228 ' + (D - 10) + ' L250 ' + (D - 36)],
      r: ['M140 ' + M + ' L140 ' + B, 'M140 ' + (M + 10) + ' C140 ' + (M - 36) + ' 230 ' + (M - 20) + ' 230 ' + (M + 16)],
      s: ['M230 ' + (M + 16) + ' C230 ' + (M - 20) + ' 120 ' + (M - 10) + ' 130 ' + ((M + B) / 2) + ' C140 ' + (B + 10) + ' 250 ' + (B + 8) + ' 230 ' + (B - 28)],
      t: ['M180 ' + (T + 8) + ' L180 ' + B, 'M130 ' + M + ' L240 ' + M],
      u: ['M120 ' + M + ' L120 ' + (B - 20) + ' C120 ' + (B + 8) + ' 240 ' + (B + 8) + ' 240 ' + (B - 24) + ' L240 ' + M],
      v: ['M110 ' + M + ' L180 ' + B + ' L250 ' + M],
      w: ['M80 ' + M + ' L120 ' + B + ' L180 ' + M + ' L230 ' + B + ' L280 ' + M],
      x: ['M120 ' + M + ' L250 ' + B, 'M250 ' + M + ' L120 ' + B],
      y: ['M120 ' + M + ' L180 ' + B, 'M250 ' + M + ' L160 ' + (D - 10)],
      z: ['M120 ' + M + ' L250 ' + M + ' L120 ' + B + ' L250 ' + B]
    };
    return map[letter] || map.a;
  }
  const WRITE_PAGES = {
    g1: { 9: 'a', 14: 'm', 39: 's', 51: 't' },
    g2: { 6: 'p', 9: 'f', 12: 'i', 15: 'n' },
    g3: { 8: 'o', 11: 'd', 14: 'c', 17: 'u' },
    g4: { 8: 'g', 11: 'b', 14: 'e', 17: 'k' },
    g5: { 8: 'h', 11: 'r', 14: 'l', 17: 'w' },
    g6: { 8: 'j', 11: 'y', 14: 'x', 17: 'q' },
    g7: { 8: 'v', 11: 'z' }
  };
  function writeBoard(letter) {
    const strokes = writeStrokes(letter);
    const paths = strokes.map((d, i) => {
      const start = d.split(/[ML]/).filter(Boolean)[0].trim().split(/\s+/);
      const sx = start[0];
      const sy = start[1];
      return '<path class="fs-ink" data-i="' + i + '" d="' + d + '" fill="none" stroke="#2B2540" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#fspen)"/>' +
        '<circle cx="' + sx + '" cy="' + sy + '" r="16" fill="#F28C00" stroke="#2B2540" stroke-width="3"/>' +
        '<text x="' + sx + '" y="' + (Number(sy) + 6) + '" text-anchor="middle" font-size="18" font-family="Andika,sans-serif" font-weight="700" fill="#fff">' + (i + 1) + '</text>';
    }).join('');
    const L = WRITE_LINES;
    const svg = '<svg viewBox="0 0 360 500" class="fs-writesvg" aria-hidden="true"><defs><marker id="fspen" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="2" refY="8" orient="auto"><path d="M0 1 L15 8 L0 15 z" fill="#E8731C"/></marker></defs>' +
      '<line x1="40" y1="' + L.top + '" x2="320" y2="' + L.top + '" stroke="#8A7048" stroke-width="4"/>' +
      '<line x1="40" y1="' + L.mid + '" x2="320" y2="' + L.mid + '" stroke="#8A7048" stroke-width="3" stroke-dasharray="10 8"/>' +
      '<line x1="40" y1="' + L.base + '" x2="320" y2="' + L.base + '" stroke="#8A7048" stroke-width="4"/>' +
      paths +
      '<g class="fs-pencil"><g transform="rotate(38)">' +
        '<polygon points="0,0 -18,-5 -18,5" fill="#F6D56A" stroke="#2B2540" stroke-width="1.5"/>' +
        '<rect x="-46" y="-6" width="28" height="12" rx="2" fill="#F28C00" stroke="#2B2540" stroke-width="1.5"/>' +
        '<rect x="-53" y="-6" width="8" height="12" fill="#E25B4A" stroke="#2B2540" stroke-width="1.3"/>' +
        '<rect x="-60" y="-5" width="8" height="10" rx="1" fill="#F6E7B2" stroke="#2B2540" stroke-width="1.3"/>' +
      '</g></g>' +
      '</svg>';
    const mouthSrc = 'msatpfinodcugbekhrlwjyxqvz'.indexOf(letter) >= 0 ? 'foundation/img/mouths/mouth_' + letter + '.jpg' : '';
    const board = h('div', { class: 'fs-write' },
      h('p', { class: 'fs-writeask' }, 'Watch ' + letter + '.'),
      h('div', { class: 'fs-writetop' },
        mouthSrc ? h('img', { class: 'fs-mouth', src: mouthSrc, alt: 'Mouth for ' + letter }) : null,
        h('div', { class: 'fs-writeart', html: svg })),
      h('button', { class: 'btn big primary fs-watch', type: 'button' }, 'Watch again'));
    const root = board.querySelector('svg');
    const inks = [...root.querySelectorAll('.fs-ink')];
    const pencil = root.querySelector('.fs-pencil');
    let token = 0;
    function play() {
      const mine = ++token;
      inks.forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
      });
      let i = 0;
      function next() {
        if (mine !== token) return;
        if (i >= inks.length) return;
        const path = inks[i];
        const len = path.getTotalLength();
        const dur = len < 2 ? 280 : Math.max(700, len * 2.2);
        const start = performance.now();
        pencil.style.opacity = '1';
        function frame(now) {
          if (mine !== token) return;
          const t = Math.min(1, (now - start) / dur);
          path.style.strokeDashoffset = String(len * (1 - t));
          const pt = path.getPointAtLength(Math.max(0, len * t - 0.5));
          pencil.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
          if (t < 1) requestAnimationFrame(frame);
          else { i += 1; setTimeout(next, 220); }
        }
        requestAnimationFrame(frame);
      }
      next();
    }
    board.querySelector('.fs-watch').addEventListener('click', play);
    setTimeout(play, 280);
    return board;
  }
  IR.writeBoard = writeBoard;
  function imageSlides(app, team, page, deck) {
    IR.newScreen();
    /* IR-81: each team deck opens with a Unit 3 style mission slide (deck.mission). It is page 1; the old pages move up by one,
       and the page numbers other code uses (day pages, write pages) stay the old numbers. */
    const lead = deck.mission ? 1 : 0;
    const toPage = (p) => (p <= 1 ? 1 : p + lead);
    const requested = parseInt(page, 10);
    const start = toPage(Math.max(1, requested || 1));
    let onMenu = false;
    const named = TEAM_NAME[team] || ('Team ' + team.slice(1) + ' slideshow');
    const counter = h('p', { class: 'fs-slidecount', 'aria-live': 'polite' }, 'Opening…');
    const dayEl = h('p', { class: 'fs-slideday' }, '');
    const img = h('img', { class: 'fs-slideimg', alt: '' });
    const writeHost = h('div', { class: 'fs-writehost', hidden: true });
    /* IR-81: same big side arrows as every other slideshow (no bottom button row). */
    const prev = h('button', { class: 'slide-nav slide-prev', type: 'button', 'aria-label': 'Previous slide' }, '\u25C0');
    const next = h('button', { class: 'slide-nav slide-next', type: 'button', 'aria-label': 'Next slide' }, '\u25B6');
    const jumps = h('div', { class: 'fs-dayjumps' });
    const menuHold = h('div', { class: 'fs-slidemenu' });
    let view = null;
    const fsFull = IR.slideFullButton ? IR.slideFullButton(() => view) : null;
    const fsExit = IR.slideFsExit ? IR.slideFsExit(() => view) : null;
    view = h('div', { class: 'screen fs-slideview' },
      h('header', { class: 'uA-top slide-top fs-slidetop' },
        /* IR-75: one back button that returns to the Foundations page. */
        IR.slideExit ? IR.slideExit('foundation') : IR.ui.pageNav('#/foundation', 'Back to Foundations'),
        h('div', { class: 'fs-slidehead' }, h('h1', { class: 'uA-title' }, named), dayEl, counter),
        IR.slideFullButton ? fsFull : null),
      jumps,
      h('div', { class: 'fs-slidestage' }, menuHold, writeHost, img, prev, next));
    app.append(view);
    let total = (deck.days.length ? deck.days[deck.days.length - 1].page : 1) + lead;
    let days = deck.days.map((day, i) => ({ day: i + 1, start: toPage(day.page), end: toPage(day.page), label: day.label }));
    let pageNum = start;
    function dayFor(n) {
      return days.filter((day) => n >= day.start && n <= day.end)[0] || days[0];
    }
    function mountMenu() {
      const built = IR.dayMenu && IR.dayMenu(days.map((day) => ({ label: day.label, page: day.start })), (pageNo) => {
        onMenu = false;
        menuHold.hidden = true;
        img.hidden = false;
        writeHost.hidden = true;
        show(pageNo);
      });
      menuHold.replaceChildren(built || h('span'));
      menuHold.hidden = !onMenu || !built;
      if (!built) onMenu = false;
    }
    function show(n) {
      if (onMenu) {
        menuHold.hidden = false;
        img.hidden = true;
        writeHost.hidden = true;
        jumps.hidden = true;
        counter.textContent = '';
        dayEl.textContent = '';
        prev.disabled = true;
        next.disabled = true;
        return;
      }
      menuHold.hidden = true;
      jumps.hidden = false;
      pageNum = Math.max(1, Math.min(total, n));
      const basePage = lead && pageNum === 1 ? 0 : pageNum - lead;
      const writeLetter = basePage ? (WRITE_PAGES[team] || {})[basePage] : null;
      if (writeLetter) {
        img.hidden = true;
        writeHost.hidden = false;
        writeHost.replaceChildren(writeBoard(writeLetter));
      } else {
        writeHost.hidden = true;
        img.hidden = false;
      }
      const file = 'slide-' + String(basePage).padStart(3, '0') + '.jpg';
      img.src = basePage ? deck.images + file : deck.mission;
      img.alt = 'Slide ' + pageNum;
      const day = dayFor(pageNum);
      counter.textContent = pageNum + ' / ' + total;
      dayEl.textContent = day ? day.label : '';
      prev.disabled = pageNum <= 1;
      next.disabled = pageNum >= total;
      jumps.querySelectorAll('button').forEach((button) => {
        button.classList.toggle('on', day && button.dataset.day === String(day.day));
      });
    }
    function paintDays() {
      jumps.innerHTML = '';
      days.forEach((day) => {
        jumps.append(h('button', {
          class: 'btn fs-dayjump',
          type: 'button',
          'data-day': String(day.day),
          onclick: () => show(day.start)
        }, day.label));
      });
    }
    prev.addEventListener('click', () => show(pageNum - 1));
    next.addEventListener('click', () => show(pageNum + 1));
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(pageNum - 1); }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(pageNum + 1); }
    };
    window.addEventListener('keydown', onKey);
    const old = IR._slideCleanup;
    if (typeof old === 'function') old();
    if (fsExit) view.querySelector('.uA-top').append(fsExit);
    IR._slideCleanup = () => {
      window.removeEventListener('keydown', onKey);
      if (fsFull && fsFull._sync) document.removeEventListener('fullscreenchange', fsFull._sync);
      if (fsExit && fsExit._sync) document.removeEventListener('fullscreenchange', fsExit._sync);
    };
    fetch(deck.images + 'manifest.json').then((res) => res.json()).then((data) => {
      if (data && data.count) total = data.count + lead;
      if (data && data.days && data.days.length) {
        days = data.days.map((day) => ({ day: day.day, start: toPage(day.start), end: day.end + lead, label: day.label || ('Day ' + day.day) }));
        paintDays();
        mountMenu();
      }
      show(onMenu ? start : Math.min(start, total));
    }).catch(() => { paintDays(); mountMenu(); show(onMenu ? start : Math.min(start, total)); });
    paintDays();
    mountMenu();
    show(start);
    if (IR.teach) IR.teach.sync();
  }
  IR.letters = { GROUPS: GROUPS, LETTERS: LETTERS, artNeeded: ART_NEEDED, who: WHO };
  IR.lettersRoute = function (hash, app) {
    const deck = hash.match(/^#\/foundation\/slides\/(g[1-7])(?:\/(\d+))?\/?$/);
    if (deck && SLIDES[deck[1]]) { slidesScreen(app, deck[1], deck[2]); return true; }
    if (/^#\/foundation\/letters\/?$/.test(hash)) { foundationPage(app); return true; }
    const lesson = /^#\/foundation\/letters\/(g[1-7])\/l\/(\d+)(?:\/([a-z0-9-]+))?\/?$/.exec(hash);
    if (lesson) {
      const g = groupById(lesson[1]);
      const row = lessonsOf(g || { id: lesson[1] }).filter((item) => item.lesson_number === Number(lesson[2]))[0];
      if (!g || !row) return false;
      if (!groupOpen(g) && !(IR.teach && IR.teach.on && IR.teach.on())) { foundationPage(app); return true; }
      lessonScreen(app, g, row, lesson[3] || '');
      return true;
    }
    const watch = /^#\/foundation\/letters\/g1\/watch(?:\/([a-z0-9-]+))?(?:\/(hold|phone))?\/?$/.exec((hash || '').split('?')[0]);
    if (watch) {
      const g1 = groupById('g1');
      if (!g1) return false;
      if (!groupOpen(g1) && !(IR.teach && IR.teach.on && IR.teach.on())) { foundationPage(app); return true; }
      if (!IR.team1Watch) return false;
      IR.team1Watch(app, watch[1] || '', watch[2] || '');
      return true;
    }
    const flow = /^#\/foundation\/letters\/(g[1-7])\/flow\/([a-z])(?:\/([a-z]+))?\/?$/.exec(hash);
    if (flow) {
      const g = groupById(flow[1]);
      if (!g || g.letters.indexOf(flow[2]) < 0) return false;
      if (!groupOpen(g) && !(IR.teach && IR.teach.on && IR.teach.on())) { foundationPage(app); return true; }
      if (g.id === 'g1' && IR.team1Watch) { IR.team1Watch(app, ''); return true; }
      kidLesson(app, g, flow[2], flow[3] || 'hear', true);
      return true;
    }
    const kid = /^#\/foundation\/letters\/(g[1-7])\/lesson\/([a-z])(?:\/([a-z]+))?\/?$/.exec(hash);
    if (kid) {
      const g = groupById(kid[1]);
      if (!g || g.letters.indexOf(kid[2]) < 0) return false;
      if (!groupOpen(g) && !(IR.teach && IR.teach.on && IR.teach.on())) { foundationPage(app); return true; }
      if (!kid[3]) { letterMenu(app, g, kid[2]); return true; }
      if (kid[3] === 'story') { letterStory(app, g, kid[2]); return true; }
      kidLesson(app, g, kid[2], kid[3]);
      return true;
    }
    const intro = /^#\/foundation\/letters\/(g[1-7])\/intro\/?$/.exec(hash);
    if (intro) {
      const g = groupById(intro[1]);
      if (!g || !groupOpen(g)) return false;
      introScreen(app, g);
      return true;
    }
    const countLetter = /^#\/foundation\/letters\/(g[1-7])\/play\/count\/([a-z])\/?$/.exec(hash);
    if (countLetter && IR.day1Play) {
      const g = groupById(countLetter[1]);
      if (!g || !groupOpen(g) || g.letters.indexOf(countLetter[2]) < 0) return false;
      const pack = teamPack(g);
      pack.countLetter = countLetter[2];
      return IR.day1Play(app, 'count', pack, '#/foundation/letters/' + g.id + '/lesson/' + countLetter[2]);
    }
    const play10 = /^#\/foundation\/letters\/(g[1-7])\/play\/([a-z]+)\/?$/.exec(hash);
    if (play10 && IR.day1Play) {
      const g = groupById(play10[1]);
      if (!g || !groupOpen(g)) return false;
      return IR.day1Play(app, play10[2], teamPack(g), '#/foundation/letters/' + g.id);
    }
    const group = /^#\/foundation\/letters\/(g[1-7])\/?$/.exec(hash);
    if (group) {
      const g = groupById(group[1]);
      if (!g) return false;
      if (!groupOpen(g)) { foundationPage(app); return true; }
      groupPage(app, g);
      return true;
    }
    const check = /^#\/foundation\/letters\/(g[1-7])\/check\/?$/.exec(hash);
    if (check) {
      const g = groupById(check[1]);
      if (!g || !groupOpen(g)) return false;
      checkScreen(app, g);
      return true;
    }
    const play = /^#\/foundation\/letters\/(g[1-7])\/(flash|ears|meet|say|trace|games|read|spell|celebrate|find|match|sound|feed|review)$/.exec(hash);
    if (play) {
      const g = groupById(play[1]);
      if (!g) return false;
      if (play[2] === 'games') { gamesPage(app, g); return true; }
      if (play[2] === 'celebrate') { celebrateScreen(app, g); return true; }
      const step = LESSON.filter((item) => item.id === play[2])[0];
      const game = step || gamesFor(g).filter((item) => item.id === play[2])[0];
      if (!game) return false;
      stepScreen(app, g, game);
      return true;
    }
    return false;
  };
  if (IR.storyLane) {
    IR.storyLane('fsg', function () {
      return GROUPS.map(function (g) {
        return { id: g.id, unit: 0, title: 'Team ' + g.n, href: '#/foundation/letters/' + g.id + '/read' };
      });
    });
    IR.storyLane('fsl', function () {
      const out = [];
      GROUPS.forEach(function (g) {
        (g.letters || []).forEach(function (letter) {
          out.push({
            id: g.id + ':' + letter,
            unit: g.n,
            title: letter,
            href: '#/foundation/letters/' + g.id + '/lesson/' + letter + '/story'
          });
        });
      });
      return out;
    });
  }
  IR.foundationRoute = function (hash, app) {
    const mine = hash === '#/foundation' || hash === '#/foundation/' || hash.startsWith('#/foundation/');
    if (!mine) return false;
    const paint = () => {
      if ((location.hash.split('?')[0] || '') !== hash) return;
      app.innerHTML = '';
      if (hash === '#/foundation' || hash === '#/foundation/') foundationPage(app);
      else IR.lettersRoute(hash, app);
    };
    if (program && program.lessons) paint();
    else ensureProgram().then(paint);
    return true;
  };
})();
