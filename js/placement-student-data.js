/* Island Readers independent student placement test (IR-128).
   Data only: skill bands, items and spoken lines. Used by js/placement-student.js.
   Every choice is a real, kid-friendly word. Pictures are existing single-object app art. */
(function (root) {
  'use strict';
  /* Bands follow the Island Readers order: Foundations, then Units 1 to 22.
     start = where a reader begins when this is the first band that is not yet ready. */
  const BANDS = [
    { id: 'F', label: 'Foundations', sub: 'Letter sounds and short words', units: [0, 0], start: { team: 1 } },
    { id: 'U1', label: 'Units 1 to 3', sub: 'Short vowels, blends and digraphs', units: [1, 3], start: { unit: 1 } },
    { id: 'U4', label: 'Units 4 to 6', sub: 'Glued sounds, silent e and endings', units: [4, 6], start: { unit: 4 } },
    { id: 'U7', label: 'Units 7 to 10', sub: 'Syllables, t-c-h, d-g-e and bossy r', units: [7, 10], start: { unit: 7 } },
    { id: 'U11', label: 'Units 11 to 13', sub: 'Long vowel teams and the oo sounds', units: [11, 13], start: { unit: 11 } },
    { id: 'U14', label: 'Units 14 to 16', sub: 'au, oi, ou and tricky vowel teams', units: [14, 16], start: { unit: 14 } },
    { id: 'U17', label: 'Units 17 and 18', sub: 'Soft c and g, silent letters', units: [17, 18], start: { unit: 17 } },
    { id: 'U19', label: 'Units 19 to 22', sub: 'Suffixes, prefixes and big endings', units: [19, 22], start: { unit: 19 } }
  ];
  /* Quick starting points. Older readers can skip ahead; if the first band they try is not ready, the test steps back. */
  const STARTS = [
    { id: 'begin', label: 'Start from the beginning', band: 0 },
    { id: 'g1', label: 'Skip ahead: Grade 1', band: 1 },
    { id: 'g2', label: 'Skip ahead: Grade 2', band: 4 }
  ];
  /* type: listen (hear the word, tap it), picture (see a picture, tap its word), missing (hear the word, see it with a gap, tap the missing part).
     shown: the word with the gap for missing items. */
  const ITEMS = [
    /* Foundations */
    { id: 'f1', band: 0, unit: 0, type: 'listen', word: 'sat', choices: ['sat', 'sit', 'sad', 'mat'] },
    { id: 'f2', band: 0, unit: 0, type: 'picture', word: 'dog', pic: 'img/f0pics/dog.webp', choices: ['dog', 'dig', 'dot', 'log'] },
    { id: 'f3', band: 0, unit: 0, type: 'picture', word: 'cat', pic: 'img/u1pics/cat.webp', choices: ['cat', 'cap', 'cot', 'cab'] },
    { id: 'f4', band: 0, unit: 0, type: 'missing', word: 'rug', shown: '_ug', choices: ['r', 'n', 'b', 'h'] },
    /* Units 1 to 3 */
    { id: 'a1', band: 1, unit: 1, type: 'picture', word: 'bell', pic: 'img/u1pics/bell.webp', choices: ['bell', 'ball', 'bill', 'belt'] },
    { id: 'a2', band: 1, unit: 2, type: 'listen', word: 'drum', choices: ['drum', 'dump', 'drop', 'trim'] },
    { id: 'a3', band: 1, unit: 3, type: 'picture', word: 'ship', pic: 'img/u3pics/ship.webp', choices: ['ship', 'shop', 'chip', 'slip'] },
    { id: 'a4', band: 1, unit: 3, type: 'missing', word: 'duck', shown: 'du__', choices: ['ck', 'ke', 'sh', 'th'] },
    /* Units 4 to 6 */
    { id: 'b1', band: 2, unit: 4, type: 'picture', word: 'king', pic: 'img/u4pics/king.webp', choices: ['king', 'ring', 'kong', 'kind'] },
    { id: 'b2', band: 2, unit: 5, type: 'picture', word: 'kite', pic: 'img/sentpics/u51_kite.webp', choices: ['kite', 'kit', 'kate', 'bite'] },
    { id: 'b3', band: 2, unit: 6, type: 'listen', word: 'jumped', choices: ['jumped', 'jump', 'jumps', 'jumping'] },
    { id: 'b4', band: 2, unit: 5, type: 'missing', word: 'cake', shown: 'c_ke', choices: ['a', 'i', 'o', 'u'] },
    /* Units 7 to 10 */
    { id: 'c1', band: 3, unit: 7, type: 'picture', word: 'rabbit', pic: 'img/u7pics/rabbit.webp', choices: ['rabbit', 'robin', 'robot', 'ribbon'] },
    { id: 'c2', band: 3, unit: 8, type: 'listen', word: 'match', choices: ['match', 'mash', 'much', 'math'] },
    { id: 'c3', band: 3, unit: 9, type: 'picture', word: 'shark', pic: 'img/u9pics/shark.webp', choices: ['shark', 'sharp', 'shirt', 'shock'] },
    { id: 'c4', band: 3, unit: 10, type: 'missing', word: 'chair', shown: 'ch__r', choices: ['ai', 'ee', 'oa', 'oo'] },
    /* Units 11 to 13 */
    { id: 'd1', band: 4, unit: 11, type: 'picture', word: 'train', pic: 'img/u11pics/train.webp', choices: ['train', 'trail', 'rain', 'tray'] },
    { id: 'd2', band: 4, unit: 11, type: 'missing', word: 'leaf', shown: 'l__f', choices: ['ea', 'ai', 'oa', 'ee'] },
    { id: 'd3', band: 4, unit: 12, type: 'picture', word: 'boat', pic: 'img/u12pics/boat.webp', choices: ['boat', 'boot', 'bolt', 'coat'] },
    { id: 'd4', band: 4, unit: 13, type: 'picture', word: 'moon', pic: 'img/u13pics/moon.webp', choices: ['moon', 'mood', 'noon', 'moan'] },
    /* Units 14 to 16 */
    { id: 'e1', band: 5, unit: 14, type: 'picture', word: 'saw', pic: 'img/u14pics/saw.webp', choices: ['saw', 'sew', 'sow', 'see'] },
    { id: 'e2', band: 5, unit: 15, type: 'picture', word: 'coin', pic: 'img/u15pics/coin.webp', choices: ['coin', 'cone', 'corn', 'join'] },
    { id: 'e3', band: 5, unit: 15, type: 'picture', word: 'cloud', pic: 'img/u15pics/cloud.webp', choices: ['cloud', 'clown', 'crowd', 'could'] },
    { id: 'e4', band: 5, unit: 16, type: 'missing', word: 'sleigh', shown: 'sl____', choices: ['eigh', 'igh', 'ai', 'ee'] },
    /* Units 17 and 18 */
    { id: 'g1', band: 6, unit: 17, type: 'picture', word: 'mice', pic: 'img/u17pics/mice.webp', choices: ['mice', 'nice', 'rice', 'mine'] },
    { id: 'g2', band: 6, unit: 17, type: 'listen', word: 'page', choices: ['page', 'peg', 'pig', 'pale'] },
    { id: 'g3', band: 6, unit: 18, type: 'picture', word: 'ghost', pic: 'img/u18pics/ghost.webp', choices: ['ghost', 'goat', 'goes', 'most'] },
    { id: 'g4', band: 6, unit: 18, type: 'missing', word: 'knife', shown: '__ife', choices: ['kn', 'n', 'wr', 'gn'] },
    /* Units 19 to 22 */
    { id: 'h1', band: 7, unit: 19, type: 'listen', word: 'smaller', choices: ['smaller', 'small', 'smallest', 'smell'] },
    { id: 'h2', band: 7, unit: 20, type: 'picture', word: 'puppies', pic: 'img/u20pics/puppies.webp', choices: ['puppies', 'puppy', 'pups', 'puppet'] },
    { id: 'h3', band: 7, unit: 21, type: 'picture', word: 'unlock', pic: 'img/u21pics/unlock.webp', choices: ['unlock', 'lock', 'clock', 'block'] },
    { id: 'h4', band: 7, unit: 22, type: 'missing', word: 'lotion', shown: 'lo____', choices: ['tion', 'ture', 'ment', 'sion'] }
  ];

  const LINES = {
    intro: ['Hi, friend! Welcome to the Island Readers placement test.', 'Put on your headphones.', 'Listen, then tap your answer.', 'Tap the big speaker any time to hear it again.', 'Just do your best!'],
    g1: ['We will start with Grade 1 words.'],
    g2: ['We will start with Grade 2 words.'],
    next: ['Great work! Let\u2019s try some more.'],
    back: ['Let\u2019s try some other words.'],
    done: ['All done! Great reading today!', 'Please show your grown-up.']
  };
  const PRAISE = ['Got it!', 'Nice tap!', 'Keep going!', 'You are doing great!'];

  /* Correct choice: the whole word, or for missing items the hidden part. */
  function answerOf(it) {
    if (it.type !== 'missing') return it.word;
    return it.choices.filter((c) => it.shown.replace(/_+/, c) === it.word)[0];
  }
  function promptText(it) {
    if (it.type === 'listen') return 'Tap the word. ' + it.word + '.';
    if (it.type === 'picture') return 'Look at the picture. Tap the word that matches.';
    return 'Listen. ' + it.word + '. Tap the missing part.';
  }
  function promptShown(it) {
    if (it.type === 'listen') return 'Tap the word you hear.';
    if (it.type === 'picture') return 'Tap the word that matches the picture.';
    return 'Tap the missing part.';
  }
  const api = { BANDS, STARTS, ITEMS, LINES, PRAISE, promptText, promptShown, answerOf, audioFor: (id) => 'audio/placement/' + id + '.mp3' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.IR = root.IR || {}; root.IR.placementStudentData = api;
})(typeof window !== 'undefined' ? window : globalThis);
