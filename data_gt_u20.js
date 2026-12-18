/* Unit 20 Suffix Spelling Rules (20.1 double, 20.2 drop e, 20.3 y to i) on the gem trail (Dec 2026). UFLI Foundations order after Suffixes, original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u20.js (#/u20/u201/hear ...). */
(function () {
  /* Songs: the lesson's spelling pattern (tch, dge, ar ...) is colored in each lyric word. */
  function FM(list) {
    /* '=word' entries (suffix units): color only those whole words, and only the suffix at the end (tower, holler stay plain). */
    const only = list.filter((f) => f[0] === '=').map((f) => f.slice(1));
    const L = list.filter((f) => f[0] !== '=').sort((a, b) => b.length - a.length);
    return function (tok) {
      const s = String(tok).toLowerCase().replace(/[^a-z]/g, '');
      if (only.length && only.indexOf(s) < 0) return null;
      for (const f of L) {
        const i = only.length ? (s.endsWith(f) ? s.length - f.length : -1) : s.indexOf(f);
        if (i >= 0) { const o = {}; for (let k = 0; k < f.length; k++) o[i + k] = 1; return o; }
      }
      return null;
    };
  }
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
   "units": {
    "20": {
     "name": "Suffix Spelling Rules",
     "sounds": "double · drop e · y to i"
    }
   },
   "lessons": [
    {
     "key": "u201",
     "sentencePics": {
      "Zip and Frill had a hopping contest.": "img/u201_p01.webp",
      "Frill was clapping and grinning.": "img/u201_p03.webp",
      "Hop to the biggest stone.": "img/u201_p04.webp",
      "Now Zip is sitting in the sun.": "img/u201_p06.webp"
     },
     "n": "20.1",
     "unit": 20,
     "name": "Double the last letter",
     "cardTitle": "Double the last letter",
     "storyTitle": "The Hopping Contest",
     "blurb": "When a short word ends in one vowel and one consonant, double the last letter before -ing, -ed, -er, or -est: hop, hopping. Big, bigger.",
     "routine": {
      "songName": "Sing the doubling rule"
     },
     "stopNames": {
      "meet": "Meet the doubling rule"
     },
     "focus": [
      "ddest",
      "ggest",
      "gging",
      "mming",
      "nning",
      "pping",
      "ttest",
      "tting",
      "dder",
      "gger",
      "mmer",
      "nner",
      "pped",
      "tter"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "double the last letter",
     "keyword": "hopping",
     "meet": [
      {
       "who": "zip",
       "audio": "u20g_p_u201_m1",
       "word": "hopping",
       "chips": [
        "hop",
        "hopping",
        "hopped"
       ],
       "sayWords": ["hop", "hopping", "hopped"],
       "cap": "One vowel, one last letter: double it.",
       "text": "Hop has one vowel and ends with one consonant, so double the p before you add -ing."
      },
      {
       "who": "frill",
       "audio": "u20g_p_u201_m2",
       "word": "bigger",
       "chips": [
        "big",
        "bigger",
        "biggest"
       ],
       "sayWords": ["big", "bigger", "biggest"],
       "cap": "Big, bigger, biggest. Double the g.",
       "text": "The same rule works for -er and -est. Double the g, then add the ending."
      },
      {
       "who": "zip",
       "audio": "u20g_p_u201_m3",
       "word": "jumping",
       "chips": [
        "jump",
        "jumping",
        "hop",
        "hopping"
       ],
       "sayWords": ["jump", "jumping", "hop", "hopping"],
       "cap": "Two letters at the end? Just add.",
       "text": "Jump already ends with two consonants, m and p. So just add -ing."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with -ing?",
       "label": "hopping",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like hopping?",
       "items": [
        {
         "word": "hopping",
         "answer": "yes"
        },
        {
         "word": "bigger",
         "answer": "no"
        },
        {
         "word": "running",
         "answer": "yes"
        },
        {
         "word": "hottest",
         "answer": "no"
        },
        {
         "word": "clapping",
         "answer": "yes"
        },
        {
         "word": "biggest",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "hopping": "img/u20pics/hopping.webp",
        "running": "img/u20pics/running.webp",
        "swimming": "img/u20pics/swimming.webp",
        "digging": "img/u20pics/digging.webp",
        "bigger": "img/u20pics/bigger.webp",
        "hottest": "img/u20pics/hottest.webp"
       },
       "rounds": [
        {
         "answer": "hopping",
         "say": [
          "hopping"
         ],
         "choices": [
          "hopping",
          "running",
          "swimming"
         ]
        },
        {
         "answer": "running",
         "say": [
          "running"
         ],
         "choices": [
          "running",
          "swimming",
          "digging"
         ]
        },
        {
         "answer": "swimming",
         "say": [
          "swimming"
         ],
         "choices": [
          "swimming",
          "digging",
          "bigger"
         ]
        },
        {
         "answer": "digging",
         "say": [
          "digging"
         ],
         "choices": [
          "digging",
          "bigger",
          "hottest"
         ]
        },
        {
         "answer": "bigger",
         "say": [
          "bigger"
         ],
         "choices": [
          "bigger",
          "hottest",
          "hopping"
         ]
        },
        {
         "answer": "hottest",
         "say": [
          "hottest"
         ],
         "choices": [
          "hottest",
          "hopping",
          "running"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "hopping",
       "choices": [
        "hopping",
        "hoping",
        "hopped"
       ]
      },
      {
       "word": "running",
       "choices": [
        "running",
        "runner",
        "run"
       ]
      },
      {
       "word": "bigger",
       "choices": [
        "bigger",
        "biggest",
        "big"
       ]
      },
      {
       "word": "clapped",
       "choices": [
        "clapped",
        "clapping",
        "clap"
       ]
      },
      {
       "word": "swimming",
       "choices": [
        "swimming",
        "swimmer",
        "swim"
       ]
      }
     ],
     "bellWords": [
      "hopping",
      "running",
      "bigger",
      "clapped",
      "swimming",
      "hottest",
      "sitting",
      "stopped",
      "digging",
      "clapping",
      "napping",
      "biggest"
     ],
     "build": [
      {
       "word": "hopping",
       "a": "hopp",
       "b": "ing",
       "altA": "hop",
       "altB": "ed"
      },
      {
       "word": "bigger",
       "a": "bigg",
       "b": "er",
       "altA": "big",
       "altB": "est"
      },
      {
       "word": "running",
       "a": "runn",
       "b": "ing",
       "altA": "run",
       "altB": "er"
      },
      {
       "word": "clapped",
       "a": "clapp",
       "b": "ed",
       "altA": "clap",
       "altB": "ing"
      },
      {
       "word": "hottest",
       "a": "hott",
       "b": "est",
       "altA": "hot",
       "altB": "er"
      }
     ],
     "chains": [
      [
       "hop",
       "hopping",
       "hopped"
      ],
      [
       "big",
       "bigger",
       "biggest"
      ]
     ],
     "bins": [
      {
       "id": "dbl",
       "label": "double it"
      },
      {
       "id": "add",
       "label": "just add"
      }
     ],
     "sortPrompt": "Read the word. Did the last letter double, or did we just add?",
     "sort": [
      {
       "word": "hopping",
       "bin": "dbl"
      },
      {
       "word": "running",
       "bin": "dbl"
      },
      {
       "word": "bigger",
       "bin": "dbl"
      },
      {
       "word": "clapped",
       "bin": "dbl"
      },
      {
       "word": "jumping",
       "bin": "add"
      },
      {
       "word": "helping",
       "bin": "add"
      },
      {
       "word": "fastest",
       "bin": "add"
      },
      {
       "word": "landed",
       "bin": "add"
      }
     ],
     "fishLabel": "doubled the last letter",
     "fishYes": [
      "hopping",
      "running",
      "swimming",
      "digging",
      "clapping",
      "napping",
      "bigger",
      "biggest",
      "hottest",
      "skipping"
     ],
     "fishNo": [
      "jumping",
      "helping",
      "fastest",
      "landed",
      "camping",
      "colder"
     ],
     "sentences": [
      {
       "text": "Zip and Frill had a hopping contest.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "had",
        "a",
        "hopping",
        "contest."
       ]
      },
      {
       "text": "Frill was clapping and grinning.",
       "words": [
        "Frill",
        "was",
        "clapping",
        "and",
        "grinning."
       ]
      },
      {
       "text": "Hop to the biggest stone.",
       "words": [
        "Hop",
        "to",
        "the",
        "biggest",
        "stone."
       ]
      },
      {
       "text": "Now Zip is sitting in the sun.",
       "words": [
        "Now",
        "Zip",
        "is",
        "sitting",
        "in",
        "the",
        "sun."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "hopping": "img/u20pics/hopping.webp",
      "running": "img/u20pics/running.webp",
      "swimming": "img/u20pics/swimming.webp",
      "digging": "img/u20pics/digging.webp",
      "clapping": "img/u20pics/clapping.webp",
      "napping": "img/u20pics/napping.webp",
      "bigger": "img/u20pics/bigger.webp",
      "biggest": "img/u20pics/biggest.webp",
      "hottest": "img/u20pics/hottest.webp",
      "skipping": "img/u20pics/skipping.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u20/u201/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u20/u201/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u20/u201/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u20/u201/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u20/u201/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u20/u201/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u20/u201/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u20/u201/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u20/u201/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u20/u201/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u20/u201/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u20/u201/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u20/u201/check"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill had a hopping contest on the stones.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "had",
        "a",
        "hopping",
        "contest",
        "on",
        "the",
        "stones."
       ],
       "img": "img/u201_p01.webp",
       "audio": "audio/u201_s_1.mp3"
      },
      {
       "text": "Zip hopped, skipped, and flipped.",
       "words": [
        "Zip",
        "hopped,",
        "skipped,",
        "and",
        "flipped."
       ],
       "img": "img/u201_p02.webp",
       "audio": "audio/u201_s_2.mp3"
      },
      {
       "text": "Frill was clapping and grinning.",
       "words": [
        "Frill",
        "was",
        "clapping",
        "and",
        "grinning."
       ],
       "img": "img/u201_p03.webp",
       "audio": "audio/u201_s_3.mp3"
      },
      {
       "text": "\"Hop to the biggest stone!\" said Frill.",
       "words": [
        "\"Hop",
        "to",
        "the",
        "biggest",
        "stone!\"",
        "said",
        "Frill."
       ],
       "img": "img/u201_p04.webp",
       "audio": "audio/u201_s_4.mp3"
      },
      {
       "text": "Zip jumped, but he slipped and got wetter and wetter.",
       "words": [
        "Zip",
        "jumped,",
        "but",
        "he",
        "slipped",
        "and",
        "got",
        "wetter",
        "and",
        "wetter."
       ],
       "img": "img/u201_p05.webp",
       "audio": "audio/u201_s_5.mp3"
      },
      {
       "text": "Now he is sitting in the sun. He is the hottest gecko on the beach.",
       "words": [
  "Now",
  "he",
  "is",
  "sitting",
  "in",
  "the",
  "sun.",
  "He",
  "is",
  "the",
  "hottest",
  "gecko",
  "on",
  "the",
  "beach."
],
       "img": "img/u201_p06.webp",
       "audio": "audio/u201_s_6.mp3"
      }
     ],
     "focusWords": [
      "bigger",
      "biggest",
      "clapped",
      "clapping",
      "digger",
      "digging",
      "flattest",
      "flipped",
      "grinning",
      "hopped",
      "hopping",
      "hotter",
      "hottest",
      "napped",
      "napping",
      "runner",
      "running",
      "sadder",
      "saddest",
      "sitter",
      "sitting",
      "skipped",
      "skipping",
      "slipped",
      "stopped",
      "stopping",
      "swimmer",
      "swimming",
      "wetter"
     ]
    },
    {
     "key": "u202",
     "sentencePics": {
      "Frill was baking a cake.": "img/u202_p01.webp",
      "Zip came riding by.": "img/u202_p03.webp",
      "He was smiling and waving.": "img/u202_p03.webp",
      "The cake went sliding.": "img/u202_p05.webp"
     },
     "n": "20.2",
     "unit": 20,
     "name": "Drop the e",
     "cardTitle": "Drop the e",
     "storyTitle": "The Cutest Cake",
     "blurb": "When a word ends in a silent e, drop the e before an ending that starts with a vowel: hope, hoping. Cute, cutest.",
     "routine": {
      "songName": "Sing the drop-the-e rule"
     },
     "stopNames": {
      "meet": "Meet the drop-the-e rule"
     },
     "focus": [
      "est",
      "ing",
      "ed",
      "er"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "drop the e",
     "keyword": "baking",
     "meet": [
      {
       "who": "zip",
       "audio": "u20g_p_u202_m1",
       "word": "baking",
       "chips": [
        "bake",
        "baking",
        "baked"
       ],
       "sayWords": ["bake", "baking", "baked"],
       "cap": "Bake, baking. Drop the e, then add -ing.",
       "text": "Bake ends with a silent e. The ending -ing starts with a vowel, so the e steps aside."
      },
      {
       "who": "frill",
       "audio": "u20g_p_u202_m2",
       "word": "cutest",
       "chips": [
        "cute",
        "cuter",
        "cutest"
       ],
       "sayWords": ["cute", "cuter", "cutest"],
       "cap": "Cute, cuter, cutest. The e drops again.",
       "text": "Drop the e before -er and -est too. The u still says its name."
      },
      {
       "who": "zip",
       "audio": "u20g_p_u202_m3",
       "word": "hoping",
       "chips": [
        "hope",
        "hoping",
        "hop",
        "hopping"
       ],
       "sayWords": ["hope", "hoping", "hop", "hopping"],
       "cap": "Hoping or hopping? The letters tell you.",
       "text": "One p keeps the long o. Two p's keep the short o. Read the letters carefully."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with -ing?",
       "label": "baking",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like baking?",
       "items": [
        {
         "word": "baking",
         "answer": "yes"
        },
        {
         "word": "baker",
         "answer": "no"
        },
        {
         "word": "smiling",
         "answer": "yes"
        },
        {
         "word": "cutest",
         "answer": "no"
        },
        {
         "word": "riding",
         "answer": "yes"
        },
        {
         "word": "skating",
         "answer": "yes"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "baking": "img/u20pics/baking.webp",
        "smiling": "img/u20pics/smiling.webp",
        "riding": "img/u20pics/riding.webp",
        "skating": "img/u20pics/skating.webp",
        "diving": "img/u20pics/diving.webp",
        "waving": "img/u20pics/waving.webp"
       },
       "rounds": [
        {
         "answer": "baking",
         "say": [
          "baking"
         ],
         "choices": [
          "baking",
          "smiling",
          "riding"
         ]
        },
        {
         "answer": "smiling",
         "say": [
          "smiling"
         ],
         "choices": [
          "smiling",
          "riding",
          "skating"
         ]
        },
        {
         "answer": "riding",
         "say": [
          "riding"
         ],
         "choices": [
          "riding",
          "skating",
          "diving"
         ]
        },
        {
         "answer": "skating",
         "say": [
          "skating"
         ],
         "choices": [
          "skating",
          "diving",
          "waving"
         ]
        },
        {
         "answer": "diving",
         "say": [
          "diving"
         ],
         "choices": [
          "diving",
          "waving",
          "baking"
         ]
        },
        {
         "answer": "waving",
         "say": [
          "waving"
         ],
         "choices": [
          "waving",
          "baking",
          "smiling"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "baking",
       "choices": [
        "baking",
        "bake",
        "baker"
       ]
      },
      {
       "word": "smiling",
       "choices": [
        "smiling",
        "smile",
        "smiled"
       ]
      },
      {
       "word": "riding",
       "choices": [
        "riding",
        "ride",
        "rider"
       ]
      },
      {
       "word": "hoping",
       "choices": [
        "hoping",
        "hopping",
        "hoped"
       ]
      },
      {
       "word": "cutest",
       "choices": [
        "cutest",
        "cuter",
        "cute"
       ]
      }
     ],
     "bellWords": [
      "baking",
      "smiling",
      "riding",
      "hoping",
      "cutest",
      "skating",
      "waving",
      "diving",
      "baker",
      "sliding",
      "hiking",
      "bake"
     ],
     "build": [
      {
       "word": "baking",
       "a": "bak",
       "b": "ing",
       "altA": "bake",
       "altB": "ed"
      },
      {
       "word": "smiling",
       "a": "smil",
       "b": "ing",
       "altA": "smile",
       "altB": "er"
      },
      {
       "word": "cutest",
       "a": "cut",
       "b": "est",
       "altA": "cute",
       "altB": "ing"
      },
      {
       "word": "riding",
       "a": "rid",
       "b": "ing",
       "altA": "ride",
       "altB": "er"
      },
      {
       "word": "waved",
       "a": "wav",
       "b": "ed",
       "altA": "wave",
       "altB": "ing"
      }
     ],
     "chains": [
      [
       "bake",
       "baking",
       "baked"
      ],
      [
       "cute",
       "cuter",
       "cutest"
      ]
     ],
     "bins": [
      {
       "id": "drop",
       "label": "drop the e"
      },
      {
       "id": "add",
       "label": "just add"
      }
     ],
     "sortPrompt": "Read the word. Did we drop the e, or just add?",
     "sort": [
      {
       "word": "baking",
       "bin": "drop"
      },
      {
       "word": "smiling",
       "bin": "drop"
      },
      {
       "word": "cutest",
       "bin": "drop"
      },
      {
       "word": "hiking",
       "bin": "drop"
      },
      {
       "word": "jumping",
       "bin": "add"
      },
      {
       "word": "singing",
       "bin": "add"
      },
      {
       "word": "tallest",
       "bin": "add"
      },
      {
       "word": "playing",
       "bin": "add"
      }
     ],
     "fishLabel": "dropped the e",
     "fishYes": [
      "baking",
      "baker",
      "smiling",
      "riding",
      "skating",
      "cutest",
      "sliding",
      "hiking",
      "diving",
      "waving"
     ],
     "fishNo": [
      "hopping",
      "jumping",
      "tallest",
      "helping",
      "sitting",
      "playing"
     ],
     "sentences": [
      {
       "text": "Frill was baking a cake.",
       "words": [
        "Frill",
        "was",
        "baking",
        "a",
        "cake."
       ]
      },
      {
       "text": "Zip came riding by.",
       "words": [
        "Zip",
        "came",
        "riding",
        "by."
       ]
      },
      {
       "text": "He was smiling and waving.",
       "words": [
        "He",
        "was",
        "smiling",
        "and",
        "waving."
       ]
      },
      {
       "text": "The cake went sliding.",
       "words": [
        "The",
        "cake",
        "went",
        "sliding."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "baking": "img/u20pics/baking.webp",
      "baker": "img/u20pics/baker.webp",
      "smiling": "img/u20pics/smiling.webp",
      "riding": "img/u20pics/riding.webp",
      "skating": "img/u20pics/skating.webp",
      "cutest": "img/u20pics/cutest.webp",
      "sliding": "img/u20pics/sliding.webp",
      "hiking": "img/u20pics/hiking.webp",
      "diving": "img/u20pics/diving.webp",
      "waving": "img/u20pics/waving.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u20/u202/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u20/u202/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u20/u202/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u20/u202/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u20/u202/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u20/u202/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u20/u202/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u20/u202/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u20/u202/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u20/u202/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u20/u202/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u20/u202/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u20/u202/check"
      }
     ],
     "story": [
      {
       "text": "Frill was baking a cake for Zip.",
       "words": [
        "Frill",
        "was",
        "baking",
        "a",
        "cake",
        "for",
        "Zip."
       ],
       "img": "img/u202_p01.webp",
       "audio": "audio/u202_s_1.mp3"
      },
      {
       "text": "She was hoping it would be the cutest cake on the island.",
       "words": [
        "She",
        "was",
        "hoping",
        "it",
        "would",
        "be",
        "the",
        "cutest",
        "cake",
        "on",
        "the",
        "island."
       ],
       "img": "img/u202_p02.webp",
       "audio": "audio/u202_s_2.mp3"
      },
      {
       "text": "Zip came riding by on his skates, smiling and waving.",
       "words": [
        "Zip",
        "came",
        "riding",
        "by",
        "on",
        "his",
        "skates,",
        "smiling",
        "and",
        "waving."
       ],
       "img": "img/u202_p03.webp",
       "audio": "audio/u202_s_3.mp3"
      },
      {
       "text": "\"Is that cake for me?\" he asked.",
       "words": [
        "\"Is",
        "that",
        "cake",
        "for",
        "me?\"",
        "he",
        "asked."
       ],
       "img": "img/u202_p04.webp",
       "audio": "audio/u202_s_4.mp3"
      },
      {
       "text": "He was skating too fast, and the cake went sliding!",
       "words": [
        "He",
        "was",
        "skating",
        "too",
        "fast,",
        "and",
        "the",
        "cake",
        "went",
        "sliding!"
       ],
       "img": "img/u202_p05.webp",
       "audio": "audio/u202_s_5.mp3"
      },
      {
       "text": "Now Zip has the cutest hat, and it is made of cake.",
       "words": [
        "Now",
        "Zip",
        "has",
        "the",
        "cutest",
        "hat,",
        "and",
        "it",
        "is",
        "made",
        "of",
        "cake."
       ],
       "img": "img/u202_p06.webp",
       "audio": "audio/u202_s_6.mp3"
      }
     ],
     "focusWords": [
      "baker",
      "baking",
      "cuter",
      "cutest",
      "diver",
      "diving",
      "hiker",
      "hiking",
      "hoped",
      "hoping",
      "rider",
      "riding",
      "skater",
      "skating",
      "sliding",
      "smiled",
      "smiling",
      "waved",
      "waving",
      "wider",
      "widest"
     ]
    },
    {
     "key": "u203",
     "sentencePics": {
      "Two puppies ran to the dock.": "img/u203_p01.webp",
      "Frill carried the berries.": "img/sentpics/u203_berries.webp",
      "They are the happiest puppies.": "img/u203_p04.webp",
      "Zip got muddier than the puppies.": "img/u203_p05.webp"
     },
     "n": "20.3",
     "unit": 20,
     "name": "Change y to i",
     "cardTitle": "Change y to i",
     "storyTitle": "The Funniest Puppies",
     "blurb": "When a word ends in a consonant and y, change the y to i before -es, -ed, -er, -est, or -ly: happy, happiest. Cry, cried. Keep the y before -ing: crying.",
     "routine": {
      "songName": "Sing the y-to-i rule"
     },
     "stopNames": {
      "meet": "Meet the y-to-i rule"
     },
     "focus": [
      "iest",
      "ied",
      "ier",
      "ies",
      "ily"
     ],
     "focusKind": "suffix",
     "vowels": "aeiou",
     "label": "change y to i",
     "keyword": "happiest",
     "meet": [
      {
       "who": "frill",
       "audio": "u20g_p_u203_m1",
       "word": "happiest",
       "chips": [
        "happy",
        "happier",
        "happiest"
       ],
       "sayWords": ["happy", "happier", "happiest"],
       "cap": "Happy, happier, happiest. The y turns into i.",
       "text": "Happy ends with a consonant and y. Change the y to i, then add the ending."
      },
      {
       "who": "zip",
       "audio": "u20g_p_u203_m2",
       "word": "cried",
       "chips": [
        "cry",
        "cried",
        "cries"
       ],
       "sayWords": ["cry", "cried", "cries"],
       "cap": "Cry, cried, cries. Change y to i.",
       "text": "The same switch works for -ed and -es. Change the y to i, then add the ending."
      },
      {
       "who": "frill",
       "audio": "u20g_p_u203_m3",
       "word": "crying",
       "chips": [
        "cry",
        "crying",
        "play",
        "played"
       ],
       "sayWords": ["cry", "crying", "play", "played"],
       "cap": "Keep the y before -ing.",
       "text": "Two times we keep the y. Before -ing: cry, crying. And after a vowel: play, played. Otherwise, y turns to i."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it end with -est?",
       "label": "happiest",
       "pre": "Does it end like ",
       "post": "?",
       "line": "Does it end like happiest?",
       "items": [
        {
         "word": "happiest",
         "answer": "yes"
        },
        {
         "word": "muddier",
         "answer": "no"
        },
        {
         "word": "funniest",
         "answer": "yes"
        },
        {
         "word": "puppies",
         "answer": "no"
        },
        {
         "word": "tiniest",
         "answer": "yes"
        },
        {
         "word": "cried",
         "answer": "no"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the picture",
       "prompt": "Tap the picture you hear.",
       "line": "Tap the picture you hear.",
       "pics": {
        "happiest": "img/u20pics/happiest.webp",
        "babies": "img/u20pics/babies.webp",
        "puppies": "img/u20pics/puppies.webp",
        "cried": "img/u20pics/cried.webp",
        "berries": "img/u20pics/berries.webp",
        "flies": "img/u20pics/flies.webp"
       },
       "rounds": [
        {
         "answer": "happiest",
         "say": [
          "happiest"
         ],
         "choices": [
          "happiest",
          "babies",
          "puppies"
         ]
        },
        {
         "answer": "babies",
         "say": [
          "babies"
         ],
         "choices": [
          "babies",
          "puppies",
          "cried"
         ]
        },
        {
         "answer": "puppies",
         "say": [
          "puppies"
         ],
         "choices": [
          "puppies",
          "cried",
          "berries"
         ]
        },
        {
         "answer": "cried",
         "say": [
          "cried"
         ],
         "choices": [
          "cried",
          "berries",
          "flies"
         ]
        },
        {
         "answer": "berries",
         "say": [
          "berries"
         ],
         "choices": [
          "berries",
          "flies",
          "happiest"
         ]
        },
        {
         "answer": "flies",
         "say": [
          "flies"
         ],
         "choices": [
          "flies",
          "happiest",
          "babies"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "happiest",
       "choices": [
        "happiest",
        "happier",
        "happy"
       ]
      },
      {
       "word": "cried",
       "choices": [
        "cried",
        "cries",
        "cry"
       ]
      },
      {
       "word": "funniest",
       "choices": [
        "funniest",
        "funnier",
        "funny"
       ]
      },
      {
       "word": "babies",
       "choices": [
        "babies",
        "baby",
        "babied"
       ]
      },
      {
       "word": "puppies",
       "choices": [
        "puppies",
        "puppy",
        "poppies"
       ]
      }
     ],
     "bellWords": [
      "happiest",
      "cried",
      "funniest",
      "babies",
      "puppies",
      "tiniest",
      "berries",
      "flies",
      "muddier",
      "carried",
      "funnier",
      "happy"
     ],
     "build": [
      {
       "word": "happiest",
       "a": "happi",
       "b": "est",
       "altA": "happy",
       "altB": "ing"
      },
      {
       "word": "cried",
       "a": "cri",
       "b": "ed",
       "altA": "cry",
       "altB": "ing"
      },
      {
       "word": "puppies",
       "a": "puppi",
       "b": "es",
       "altA": "puppy",
       "altB": "ing"
      },
      {
       "word": "funnier",
       "a": "funni",
       "b": "er",
       "altA": "funny",
       "altB": "ing"
      },
      {
       "word": "tiniest",
       "a": "tini",
       "b": "est",
       "altA": "tiny",
       "altB": "ing"
      }
     ],
     "chains": [
      [
       "happy",
       "happier",
       "happiest"
      ],
      [
       "cry",
       "cried",
       "cries"
      ]
     ],
     "bins": [
      {
       "id": "yi",
       "label": "y to i"
      },
      {
       "id": "keep",
       "label": "keep the y"
      }
     ],
     "sortPrompt": "Read the word. Did the y change to i, or did it stay?",
     "sort": [
      {
       "word": "happiest",
       "bin": "yi"
      },
      {
       "word": "cried",
       "bin": "yi"
      },
      {
       "word": "puppies",
       "bin": "yi"
      },
      {
       "word": "funnier",
       "bin": "yi"
      },
      {
       "word": "crying",
       "bin": "keep"
      },
      {
       "word": "playing",
       "bin": "keep"
      },
      {
       "word": "played",
       "bin": "keep"
      },
      {
       "word": "trying",
       "bin": "keep"
      }
     ],
     "fishLabel": "changed y to i",
     "fishYes": [
      "happiest",
      "babies",
      "puppies",
      "cried",
      "funniest",
      "tiniest",
      "muddier",
      "flies",
      "berries",
      "carried"
     ],
     "fishNo": [
      "crying",
      "playing",
      "played",
      "happy",
      "funny",
      "trying"
     ],
     "sentences": [
      {
       "text": "Two puppies ran to the dock.",
       "words": [
        "Two",
        "puppies",
        "ran",
        "to",
        "the",
        "dock."
       ]
      },
      {
       "text": "Frill carried the berries.",
       "words": ["Frill", "carried", "the", "berries."]
      },
      {
       "text": "They are the happiest puppies.",
       "words": [
        "They",
        "are",
        "the",
        "happiest",
        "puppies."
       ]
      },
      {
       "text": "Zip got muddier than the puppies.",
       "words": [
        "Zip",
        "got",
        "muddier",
        "than",
        "the",
        "puppies."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "happiest": "img/u20pics/happiest.webp",
      "babies": "img/u20pics/babies.webp",
      "puppies": "img/u20pics/puppies.webp",
      "cried": "img/u20pics/cried.webp",
      "funniest": "img/u20pics/funniest.webp",
      "tiniest": "img/u20pics/tiniest.webp",
      "muddier": "img/u20pics/muddier.webp",
      "flies": "img/u20pics/flies.webp",
      "berries": "img/u20pics/berries.webp",
      "carried": "img/u20pics/carried.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u20/u203/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u20/u203/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u20/u203/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u20/u203/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u20/u203/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u20/u203/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u20/u203/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u20/u203/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u20/u203/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u20/u203/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u20/u203/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u20/u203/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u20/u203/check"
      }
     ],
     "story": [
      {
       "text": "Two puppies ran to the dock, wagging their tails.",
       "words": [
        "Two",
        "puppies",
        "ran",
        "to",
        "the",
        "dock,",
        "wagging",
        "their",
        "tails."
       ],
       "img": "img/u203_p01.webp",
       "audio": "audio/u203_s_1.mp3"
      },
      {
       "text": "They were the muddiest puppies on the island.",
       "words": [
        "They",
        "were",
        "the",
        "muddiest",
        "puppies",
        "on",
        "the",
        "island."
       ],
       "img": "img/u203_p02.webp",
       "audio": "audio/u203_s_2.mp3"
      },
      {
       "text": "Zip tried to wash them, but they ran off.",
       "words": [
        "Zip",
        "tried",
        "to",
        "wash",
        "them,",
        "but",
        "they",
        "ran",
        "off."
       ],
       "img": "img/u203_p03.webp",
       "audio": "audio/u203_s_3.mp3"
      },
      {
       "text": "\"They are the happiest puppies I know,\" said Frill.",
       "words": [
        "\"They",
        "are",
        "the",
        "happiest",
        "puppies",
        "I",
        "know,\"",
        "said",
        "Frill."
       ],
       "img": "img/u203_p04.webp",
       "audio": "audio/u203_s_4.mp3"
      },
      {
       "text": "Then the puppies shook, and Zip got muddier than they were!",
       "words": [
        "Then",
        "the",
        "puppies",
        "shook,",
        "and",
        "Zip",
        "got",
        "muddier",
        "than",
        "they",
        "were!"
       ],
       "img": "img/u203_p05.webp",
       "audio": "audio/u203_s_5.mp3"
      },
      {
       "text": "Frill giggled, Zip cried, \"Help!\" and the puppies looked happier than ever.",
       "words": [
        "Frill",
        "giggled,",
        "Zip",
        "cried,",
        "\"Help!\"",
        "and",
        "the",
        "puppies",
        "looked",
        "happier",
        "than",
        "ever."
       ],
       "img": "img/u203_p06.webp",
       "audio": "audio/u203_s_6.mp3"
      }
     ],
     "focusWords": [
      "babied",
      "babies",
      "berries",
      "buried",
      "carried",
      "carries",
      "cried",
      "cries",
      "flies",
      "funnier",
      "funniest",
      "happier",
      "happiest",
      "happily",
      "muddier",
      "muddiest",
      "poppies",
      "puppies",
      "tinier",
      "tiniest",
      "tried"
     ]
    }
   ],
   "themes": {
    "20": {
     "unit": 20,
     "name": "Suffix Spelling Rules",
     "sounds": "double · drop e · y to i",
     "shape": "bell",
     "bellImg": "img/u20-bell.webp",
     "opening": "img/u20-cheer.webp",
     "wide": "img/u20-trail-wide.webp",
     "phone": "img/u20-trail-phone.webp",
     "cheer": "img/u20-cheer.webp",
     "cheerPhone": "img/u20-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#e8609a"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the rule"
     },
     "intro": "Unit 20. Suffix Spelling Rules. Tap a lesson.",
     "wideP": [
      [
       10,
       93
      ],
      [
       25,
       88
      ],
      [
       39,
       85
      ],
      [
       52,
       85
      ],
      [
       64,
       84
      ],
      [
       74,
       81
      ],
      [
       85,
       74
      ],
      [
       79,
       58
      ],
      [
       85,
       42
      ],
      [
       90,
       20
      ]
     ],
     "phoneP": [
      [
       20,
       94
      ],
      [
       38,
       87
      ],
      [
       56,
       79
      ],
      [
       80,
       73
      ],
      [
       78,
       64
      ],
      [
       72,
       55
      ],
      [
       74,
       45
      ],
      [
       72,
       34
      ],
      [
       74,
       23
      ],
      [
       80,
       12
      ]
     ],
     "frillPhone": [
      32,
      38,
      62,
      66
     ],
     "frillWide": [
      15,
      15,
      29,
      52
     ],
     "bell": "#e8609a",
     "bellDark": "#b8406f",
     "bellSoft": "#fbe0ec",
     "bellName": "pink",
     "trail": "hopstones",
     "openingAlt": "Zip and Frill wave from a grassy cliff above a turquoise lagoon. Stepping stones cross the water to a cliff path that climbs to two pink bells.",
     "zipPhone": [
      5,
      40,
      35,
      68
     ],
     "zipWide": [
      1,
      17,
      17,
      54
     ]
    }
   },
   "songs": {
    "u201": {
     "src": null,
     "cutEnd": null,
     "title": "Double It!",
     "cover": {
      "src": "img/u201-song-cover.jpg",
      "alt": "Zip mid-hop between stepping stones while Frill claps, pink island bells"
     },
     "letters": [],
     "pics": {
      "hopping": {
       "src": "img/u20pics/hopping.webp",
       "alt": "hopping"
      },
      "bigger": {
       "src": "img/u20pics/bigger.webp",
       "alt": "bigger"
      },
      "running": {
       "src": "img/u20pics/running.webp",
       "alt": "running"
      },
      "clapping": {
       "src": "img/u20pics/clapping.webp",
       "alt": "clapping"
      },
      "napping": {
       "src": "img/u20pics/napping.webp",
       "alt": "napping"
      }
     },
     "lyrics": [
      {
       "text": "Hop to hopping, double the p! (Hop, hop!)",
       "at": 0,
       "pics": [
        "hopping"
       ]
      },
      {
       "text": "Big to bigger, add /er/ with me! (Bigger!)",
       "at": 5,
       "pics": [
        "bigger"
       ]
      },
      {
       "text": "Zip was running, Zip was clapping, (Clap, clap!)",
       "at": 10,
       "pics": [
        "running",
        "clapping"
       ]
      },
      {
       "text": "Then he slipped, and now he's napping! (Snore!)",
       "at": 15,
       "pics": [
        "napping"
       ]
      },
      {
       "text": "Hop to hopping, double the p! (Hop, hop!)",
       "at": 20,
       "pics": [
        "hopping"
       ]
      },
      {
       "text": "Big to bigger, add /er/ with me! (Bigger!)",
       "at": 25,
       "pics": [
        "bigger"
       ]
      }
     ],
     marks: FM([
      "ddest",
      "ggest",
      "gging",
      "mming",
      "nning",
      "pping",
      "ttest",
      "tting",
      "dder",
      "gger",
      "mmer",
      "nner",
      "pped",
      "tter",
      "=bigger",
      "=biggest",
      "=clapped",
      "=clapping",
      "=digger",
      "=digging",
      "=flattest",
      "=flipped",
      "=grinning",
      "=hopped",
      "=hopping",
      "=hotter",
      "=hottest",
      "=napped",
      "=napping",
      "=runner",
      "=running",
      "=sadder",
      "=saddest",
      "=sitter",
      "=sitting",
      "=skipped",
      "=skipping",
      "=slipped",
      "=stopped",
      "=stopping",
      "=swimmer",
      "=swimming",
      "=wetter"
     ])
    },
    "u202": {
     "src": null,
     "cutEnd": null,
     "title": "Goodbye, Little e",
     "cover": {
      "src": "img/u202-song-cover.jpg",
      "alt": "Frill holding a cake while Zip skates toward it, pink island bells"
     },
     "letters": [],
     "pics": {
      "baking": {
       "src": "img/u20pics/baking.webp",
       "alt": "baking"
      },
      "smiling": {
       "src": "img/u20pics/smiling.webp",
       "alt": "smiling"
      },
      "skating": {
       "src": "img/u20pics/skating.webp",
       "alt": "skating"
      },
      "riding": {
       "src": "img/u20pics/riding.webp",
       "alt": "riding"
      },
      "waving": {
       "src": "img/u20pics/waving.webp",
       "alt": "waving"
      }
     },
     "lyrics": [
      {
       "text": "Bake to baking, wave goodbye to e! (Bye, e!)",
       "at": 0,
       "pics": [
        "baking"
       ]
      },
      {
       "text": "Add /ing/, and the e will flee! (Flee!)",
       "at": 5,
       "pics": []
      },
      {
       "text": "Frill was baking, smiling wide, (Smiling!)",
       "at": 10,
       "pics": [
        "baking",
        "smiling"
       ]
      },
      {
       "text": "Zip came skating, and the cake took a ride! (Whee!)",
       "at": 15,
       "pics": [
        "skating"
       ]
      },
      {
       "text": "Bake to baking, wave goodbye to e! (Bye, e!)",
       "at": 20,
       "pics": [
        "baking"
       ]
      },
      {
       "text": "Add /ing/, and the e will flee! (Flee!)",
       "at": 25,
       "pics": []
      }
     ],
     marks: FM([
      "est",
      "ing",
      "ed",
      "er",
      "=baker",
      "=baking",
      "=cuter",
      "=cutest",
      "=diver",
      "=diving",
      "=hiker",
      "=hiking",
      "=hoped",
      "=hoping",
      "=rider",
      "=riding",
      "=skater",
      "=skating",
      "=sliding",
      "=smiled",
      "=smiling",
      "=waved",
      "=waving",
      "=wider",
      "=widest"
     ])
    },
    "u203": {
     "src": null,
     "cutEnd": null,
     "title": "Y Turns to I",
     "cover": {
      "src": "img/u203-song-cover.jpg",
      "alt": "Two muddy puppies shaking mud onto Zip while Frill giggles, pink island bells"
     },
     "letters": [],
     "pics": {
      "happiest": {
       "src": "img/u20pics/happiest.webp",
       "alt": "happiest"
      },
      "puppies": {
       "src": "img/u20pics/puppies.webp",
       "alt": "puppies"
      },
      "funniest": {
       "src": "img/u20pics/funniest.webp",
       "alt": "funniest"
      },
      "cried": {
       "src": "img/u20pics/cried.webp",
       "alt": "cried"
      }
     },
     "lyrics": [
      {
       "text": "Happy, happier, happiest, oh my! (Oh my!)",
       "at": 0,
       "pics": [
        "happiest"
       ]
      },
      {
       "text": "Change the y to i, then add it on. Don't be shy! (Y to i!)",
       "at": 5,
       "pics": []
      },
      {
       "text": "Two muddy puppies, the funniest pair, (Woof, woof!)",
       "at": 10,
       "pics": [
        "puppies",
        "funniest"
       ]
      },
      {
       "text": "Zip cried, \"Help!\" There is mud everywhere! (Help!)",
       "at": 15,
       "pics": [
        "cried"
       ]
      },
      {
       "text": "Happy, happier, happiest, oh my! (Oh my!)",
       "at": 20,
       "pics": [
        "happiest"
       ]
      },
      {
       "text": "Change the y to i, then add it on. Don't be shy! (Y to i!)",
       "at": 25,
       "pics": []
      }
     ],
     marks: FM([
      "iest",
      "ied",
      "ier",
      "ies",
      "ily",
      "=babied",
      "=babies",
      "=berries",
      "=buried",
      "=carried",
      "=carries",
      "=cried",
      "=cries",
      "=flies",
      "=funnier",
      "=funniest",
      "=happier",
      "=happiest",
      "=happily",
      "=muddier",
      "=muddiest",
      "=poppies",
      "=puppies",
      "=tinier",
      "=tiniest",
      "=tried"
     ])
    }
   },
   "kind": {
    "u201": "suffix",
    "u202": "suffix",
    "u203": "suffix"
   },
   "ask": {
    "u201": [
     {
      "q": "What was the contest?",
      "line": "Zip and Frill had a hopping contest on the stones.",
      "choices": [
       "hopping",
       "swimming",
       "running"
      ],
      "answer": "hopping"
     },
     {
      "q": "What did Frill say to hop to?",
      "line": "\"Hop to the biggest stone!\" said Frill.",
      "choices": [
       "stone",
       "dock",
       "boat"
      ],
      "answer": "stone"
     }
    ],
    "u202": [
     {
      "q": "What was Frill baking?",
      "line": "Frill was baking a cake for Zip.",
      "choices": [
       "cake",
       "fish",
       "bread"
      ],
      "answer": "cake"
     },
     {
      "q": "What did Zip end up with?",
      "line": "Now Zip has the cutest hat, and it is made of cake.",
      "choices": [
       "hat",
       "skates",
       "dish"
      ],
      "answer": "hat"
     }
    ],
    "u203": [
     {
      "q": "Who ran to the dock?",
      "line": "Two puppies ran to the dock, wagging their tails.",
      "choices": [
       "puppies",
       "babies",
       "crabs"
      ],
      "answer": "puppies"
     },
     {
      "q": "Who got muddier?",
      "line": "Then the puppies shook, and Zip got muddier than they were!",
      "choices": [
       "Zip",
       "Frill",
       "gull"
      ],
      "answer": "Zip"
     }
    ]
   },
   "review": "#/u20/review"
  });
})();
