/* Unit 11 Long A and E Teams (11.1 ai/ay, 11.2 ee/ea/ey) on the Unit 1 gem trail (IR-30, Dec 2026). Loaded before js/gemtrail.js. Stories and pictures are the existing Unit 11 ones (audio/u11N_s_*.mp3). The older Unit 11 games (#/u11/u111/more ...) stay as extra practice. */
(function () {
  /* Songs: the lesson's spelling pattern (tch, dge, ar ...) is colored in each lyric word. */
  function FM(list) {
    const L = list.slice().sort((a, b) => b.length - a.length);
    return function (tok) {
      const s = String(tok).toLowerCase().replace(/[^a-z]/g, '');
      for (const f of L) { const i = s.indexOf(f); if (i >= 0) { const o = {}; for (let k = 0; k < f.length; k++) o[i + k] = 1; return o; } }
      return null;
    };
  }
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
   "units": {
    "11": {
     "name": "Long A and E Teams",
     "sounds": "ai · ay · ee · ea · ey"
    }
   },
   "lessons": [
    {
     "key": "u111",
     "sentencePics": {
      "It is a gray day with rain.": "img/u111n_p01.webp",
      "Zip naps in the hay.": "img/u111n_p03.webp",
      "A train is in the rain.": "img/sentpics/u111_train.webp",
      "The mail is wet from the rain.": "img/u111n_p05.webp"
     },
     "n": "11.1",
     "unit": 11,
     "name": "ai, ay",
     "cardTitle": "ai, ay",
     "storyTitle": "Snail Mail",
     "blurb": "UFLI vowel teams ai and ay: they say the name of the letter a.",
     "routine": {
      "songName": "Sing and hear ai and ay"
     },
     "stopNames": {
      "meet": "Meet ai and ay"
     },
     "focus": [
      "ai",
      "ay"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ai, ay",
     "keyword": "rain, day",
     "meet": [
      {
       "who": "zip",
       "audio": "u11g_p_u111_m1",
       "word": "rain",
       "chips": [
        "ran",
        "rain"
       ],
       "sayWords": ["ran", "rain"],
       "cap": "Ran, rain. The team a i says its name: a.",
       "text": "In rain, the letters a i are a team. They say the name of the letter a."
      },
      {
       "who": "frill",
       "audio": "u11g_p_u111_m2",
       "big": "ai ay",
       "mouth": "foundation/img/mouths/mouth_a.jpg",
       "chips": [
        "rain",
        "wait",
        "day",
        "play"
       ],
       "sayWords": ["rain", "wait", "day", "play"],
       "cap": "ai in the middle, ay at the end. Both say long a, like rain.",
       "text": "A i is in the middle of a word. A y is at the end. They both make the long a sound, like rain. Say these words with me."
      },
      {
       "who": "zip",
       "audio": "u11g_p_u111_m3",
       "word": "trail",
       "chips": [
        "trail",
        "paint",
        "stay",
        "way"
       ],
       "sayWords": ["trail", "paint", "stay", "way"],
       "cap": "Read each word with me.",
       "text": "Read the words with me."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Long a or short a",
       "label": "/ā/",
       "lengthVowel": "a",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Hear the word. Tap long a or short a.",
       "items": [
        {
         "word": "wait",
         "answer": "yes"
        },
        {
         "word": "ran",
         "answer": "no"
        },
        {
         "word": "day",
         "answer": "yes"
        },
        {
         "word": "dad",
         "answer": "no"
        },
        {
         "word": "play",
         "answer": "yes"
        },
        {
         "word": "plan",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/long_a.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ā/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "rain": "img/u11pics/rain.webp",
        "train": "img/u11pics/train.webp",
        "paint": "img/u11pics/paint.webp",
        "hay": "img/u11pics/hay.webp",
        "bay": "img/u11pics/bay.webp",
        "pig": "img/u1pics/pig.webp",
        "drum": "img/u2pics/drum.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp",
        "tent": "img/u2pics/tent.webp"
       },
       "rounds": [
        {
         "answer": "rain",
         "say": [
          "audio/snd/long_a.mp3"
         ],
         "choices": [
          "rain",
          "pig",
          "drum"
         ],
         "label": "/ā/"
        },
        {
         "answer": "train",
         "say": [
          "audio/snd/long_a.mp3"
         ],
         "choices": [
          "train",
          "gift",
          "sock"
         ],
         "label": "/ā/"
        },
        {
         "answer": "paint",
         "say": [
          "audio/snd/long_a.mp3"
         ],
         "choices": [
          "paint",
          "bell",
          "crib"
         ],
         "label": "/ā/"
        },
        {
         "answer": "hay",
         "say": [
          "audio/snd/long_a.mp3"
         ],
         "choices": [
          "hay",
          "mask",
          "cat"
         ],
         "label": "/ā/"
        },
        {
         "answer": "bay",
         "say": [
          "audio/snd/long_a.mp3"
         ],
         "choices": [
          "bay",
          "plum",
          "tent"
         ],
         "label": "/ā/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "rain",
       "choices": [
        "rain",
        "ran",
        "rid"
       ]
      },
      {
       "word": "wait",
       "choices": [
        "wait",
        "wet",
        "wit"
       ]
      },
      {
       "word": "trail",
       "choices": [
        "trail",
        "trot",
        "trim"
       ]
      },
      {
       "word": "paint",
       "choices": [
        "paint",
        "pant",
        "pat"
       ]
      },
      {
       "word": "day",
       "choices": [
        "day",
        "den",
        "did"
       ]
      }
     ],
     "bellWords": [
      "rain",
      "wait",
      "trail",
      "paint",
      "day",
      "play",
      "stay",
      "hay",
      "train",
      "bay",
      "pain",
      "main"
     ],
     "build": [
      {
       "word": "rain",
       "a": "r",
       "b": "ain",
       "altA": "w",
       "altB": "ay"
      },
      {
       "word": "wait",
       "a": "w",
       "b": "ait",
       "altA": "pl",
       "altB": "ay"
      },
      {
       "word": "day",
       "a": "d",
       "b": "ay",
       "altA": "r",
       "altB": "ain"
      },
      {
       "word": "play",
       "a": "pl",
       "b": "ay",
       "altA": "tr",
       "altB": "ail"
      },
      {
       "word": "trail",
       "a": "tr",
       "b": "ail",
       "altA": "p",
       "altB": "aint"
      }
     ],
     "chains": [
      [
       "rain",
       "pain",
       "main",
       "gain"
      ],
      [
       "day",
       "pay",
       "say",
       "way"
      ]
     ],
     "bins": [
      {
       "id": "ain",
       "label": "-ain"
      },
      {
       "id": "ay",
       "label": "-ay"
      },
      {
       "id": "ail",
       "label": "-ail"
      }
     ],
     "sort": [
      {
       "word": "rain",
       "bin": "ain"
      },
      {
       "word": "day",
       "bin": "ay"
      },
      {
       "word": "trail",
       "bin": "ail"
      },
      {
       "word": "play",
       "bin": "ay"
      },
      {
       "word": "pain",
       "bin": "ain"
      },
      {
       "word": "mail",
       "bin": "ail"
      },
      {
       "word": "stay",
       "bin": "ay"
      },
      {
       "word": "train",
       "bin": "ain"
      },
      {
       "word": "hay",
       "bin": "ay"
      },
      {
       "word": "main",
       "bin": "ain"
      }
     ],
     "fishLabel": "has ai or ay",
     "fishYes": [
      "rain",
      "wait",
      "trail",
      "day",
      "play",
      "hay"
     ],
     "fishNo": [
      "ran",
      "wet",
      "trip",
      "den",
      "plan",
      "had"
     ],
     "sentences": [
      {
       "text": "It is a gray day with rain.",
       "words": [
        "It",
        "is",
        "a",
        "gray",
        "day",
        "with",
        "rain."
       ]
      },
      {
       "text": "Zip naps in the hay.",
       "words": [
        "Zip",
        "naps",
        "in",
        "the",
        "hay."
       ]
      },
      {
       "text": "A train is in the rain.",
       "words": ["A", "train", "is", "in", "the", "rain."]
      },
      {
       "text": "The mail is wet from the rain.",
       "words": [
        "The",
        "mail",
        "is",
        "wet",
        "from",
        "the",
        "rain."
       ]
      }
     ],
     "heart": [
      {
       "w": "says",
       "part": "ay"
      }
     ],
     "newWords": [],
     "pics": {
      "rain": "img/u11pics/rain.webp",
      "train": "img/u11pics/train.webp",
      "paint": "img/u11pics/paint.webp",
      "hay": "img/u11pics/hay.webp",
      "bay": "img/u11pics/bay.webp"
     },
     "practice": [
      {
       "id": "old111",
       "title": "More ai, ay games",
       "href": "#/u11/u111/more"
      }
     ],
     "story": [
      {
       "text": "Frill is waiting for the mail. It is a gray day with rain.",
       "words": [
        "Frill",
        "is",
        "waiting",
        "for",
        "the",
        "mail.",
        "It",
        "is",
        "a",
        "gray",
        "day",
        "with",
        "rain."
       ],
       "img": "img/u111n_p01.webp",
       "audio": "audio/u111n_s_1.mp3"
      },
      {
       "text": "\"Who brings the mail on this trail?\" says Zip. \"A snail,\" says Frill.",
       "words": [
        "\"Who",
        "brings",
        "the",
        "mail",
        "on",
        "this",
        "trail?\"",
        "says",
        "Zip.",
        "\"A",
        "snail,\"",
        "says",
        "Frill."
       ],
       "img": "img/u111n_p02.webp",
       "audio": "audio/u111n_s_2.mp3"
      },
      {
       "text": "They wait. Zip naps in the hay.",
       "words": [
        "They",
        "wait.",
        "Zip",
        "naps",
        "in",
        "the",
        "hay."
       ],
       "img": "img/u111n_p03.webp",
       "audio": "audio/u111n_s_3.mp3"
      },
      {
       "text": "At last, a snail comes up the trail with a pail of mail.",
       "words": [
        "At",
        "last,",
        "a",
        "snail",
        "comes",
        "up",
        "the",
        "trail",
        "with",
        "a",
        "pail",
        "of",
        "mail."
       ],
       "img": "img/u111n_p04.webp",
       "audio": "audio/u111n_s_4.mp3"
      },
      {
       "text": "The mail is wet from the rain. The paint on the stamp ran.",
       "words": [
        "The",
        "mail",
        "is",
        "wet",
        "from",
        "the",
        "rain.",
        "The",
        "paint",
        "on",
        "the",
        "stamp",
        "ran."
       ],
       "img": "img/u111n_p05.webp",
       "audio": "audio/u111n_s_5.mp3"
      },
      {
       "text": "Frill opens the mail. It is from Zip! It says, \"Can we play today?\" Zip sent it ten days back.",
       "words": [
        "Frill",
        "opens",
        "the",
        "mail.",
        "It",
        "is",
        "from",
        "Zip!",
        "It",
        "says,",
        "\"Can",
        "we",
        "play",
        "today?\"",
        "Zip",
        "sent",
        "it",
        "ten",
        "days",
        "back."
       ],
       "img": "img/u111n_p06.webp",
       "audio": "audio/u111n_s_6.mp3"
      }
     ]
    },
    {
     "key": "u112",
     "sentencePics": {
      "Zip has the key.": "img/u112n_p01.webp",
      "A monkey leaps from a tree.": "img/u112n_p02.webp",
      "We need that key.": "img/u112n_p04.webp",
      "Frill has a cup of tea.": "img/sentpics/u112_tea.webp"
     },
     "n": "11.2",
     "unit": 11,
     "name": "ee, ea, ey",
     "cardTitle": "ee, ea, ey",
     "storyTitle": "The Monkey with the Key",
     "blurb": "UFLI vowel teams ee, ea, and ey: they say the name of the letter e.",
     "routine": {
      "songName": "Sing and hear ee, ea, ey"
     },
     "stopNames": {
      "meet": "Meet ee, ea, ey"
     },
     "focus": [
      "ee",
      "ea",
      "ey"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ee, ea, ey",
     "keyword": "bee, beach, key",
     "meet": [
      {
       "who": "zip",
       "audio": "u11g_p_u112_m1",
       "word": "bee",
       "chips": [
        "bed",
        "bee"
       ],
       "sayWords": ["bed", "bee"],
       "cap": "Bed, bee. The team e e says its name: e.",
       "text": "In bee, the letters e e are a team. They say the name of the letter e."
      },
      {
       "who": "frill",
       "audio": "u11g_p_u112_m2",
       "big": "ee ea",
       "mouth": "foundation/img/mouths/mouth_e.jpg",
       "chips": [
        "bee",
        "tree",
        "beach",
        "leaf"
       ],
       "sayWords": ["bee", "tree", "beach", "leaf"],
       "cap": "Smile wide, like for a photo. ee and ea often say long e, like bee.",
       "text": "Smile wide, like for a photo. E e and e a often make the long e sound, like bee. Say these words with me."
      },
      {
       "who": "zip",
       "audio": "u11g_p_u112_m3",
       "word": "key",
       "chips": [
        "key",
        "donkey",
        "honey",
        "money"
       ],
       "sayWords": ["key", "donkey", "honey", "money"],
       "cap": "ey at the end can say e too.",
       "text": "At the end of some words, e y says the same sound."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Long e or short e",
       "label": "/ē/",
       "lengthVowel": "e",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Hear the word. Tap long e or short e.",
       "items": [
        {
         "word": "tree",
         "answer": "yes"
        },
        {
         "word": "ten",
         "answer": "no"
        },
        {
         "word": "leaf",
         "answer": "yes"
        },
        {
         "word": "left",
         "answer": "no"
        },
        {
         "word": "key",
         "answer": "yes"
        },
        {
         "word": "bed",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/long_e.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ē/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "bee": "img/u11pics/bee.webp",
        "tree": "img/u11pics/tree.webp",
        "key": "img/u11pics/key.webp",
        "leaf": "img/u11pics/leaf.webp",
        "beach": "img/u11pics/beach.webp",
        "tea": "img/u11pics/tea.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
        "clock": "img/u3pics/clock.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp",
        "sled": "img/u2pics/sled.webp",
        "lamp": "img/u2pics/lamp.webp"
       },
       "rounds": [
        {
         "answer": "bee",
         "say": [
          "audio/snd/long_e.mp3"
         ],
         "choices": [
          "bee",
          "doll",
          "frog"
         ],
         "label": "/ē/"
        },
        {
         "answer": "tree",
         "say": [
          "audio/snd/long_e.mp3"
         ],
         "choices": [
          "tree",
          "belt",
          "clock"
         ],
         "label": "/ē/"
        },
        {
         "answer": "key",
         "say": [
          "audio/snd/long_e.mp3"
         ],
         "choices": [
          "key",
          "flag",
          "dress"
         ],
         "label": "/ē/"
        },
        {
         "answer": "leaf",
         "say": [
          "audio/snd/long_e.mp3"
         ],
         "choices": [
          "leaf",
          "fish",
          "cap"
         ],
         "label": "/ē/"
        },
        {
         "answer": "beach",
         "say": [
          "audio/snd/long_e.mp3"
         ],
         "choices": [
          "beach",
          "sled",
          "lamp"
         ],
         "label": "/ē/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "bee",
       "choices": [
        "bee",
        "bed",
        "bay"
       ]
      },
      {
       "word": "tree",
       "choices": [
        "tree",
        "trip",
        "tray"
       ]
      },
      {
       "word": "see",
       "choices": [
        "see",
        "set",
        "say"
       ]
      },
      {
       "word": "seed",
       "choices": [
        "seed",
        "send",
        "sand"
       ]
      },
      {
       "word": "beach",
       "choices": [
        "beach",
        "bench",
        "bead"
       ]
      }
     ],
     "bellWords": [
      "bee",
      "tree",
      "see",
      "seed",
      "beach",
      "leaf",
      "tea",
      "key",
      "cream",
      "weed",
      "wee",
      "fee"
     ],
     "build": [
      {
       "word": "bee",
       "a": "b",
       "b": "ee",
       "altA": "s",
       "altB": "ea"
      },
      {
       "word": "tree",
       "a": "tr",
       "b": "ee",
       "altA": "b",
       "altB": "each"
      },
      {
       "word": "beach",
       "a": "b",
       "b": "each",
       "altA": "t",
       "altB": "ee"
      },
      {
       "word": "leaf",
       "a": "l",
       "b": "eaf",
       "altA": "k",
       "altB": "ey"
      },
      {
       "word": "key",
       "a": "k",
       "b": "ey",
       "altA": "s",
       "altB": "ee"
      }
     ],
     "chains": [
      [
       "bee",
       "see",
       "wee",
       "fee"
      ],
      [
       "beam",
       "team",
       "seam"
      ]
     ],
     "bins": [
      {
       "id": "long",
       "label": "long e"
      },
      {
       "id": "short",
       "label": "short e"
      }
     ],
     "sortPrompt": "Read the word. Is the e long or short?",
     "sort": [
      {
       "word": "tree",
       "bin": "long"
      },
      {
       "word": "bed",
       "bin": "short"
      },
      {
       "word": "beach",
       "bin": "long"
      },
      {
       "word": "red",
       "bin": "short"
      },
      {
       "word": "key",
       "bin": "long"
      },
      {
       "word": "ten",
       "bin": "short"
      },
      {
       "word": "seed",
       "bin": "long"
      },
      {
       "word": "pen",
       "bin": "short"
      },
      {
       "word": "cream",
       "bin": "long"
      },
      {
       "word": "met",
       "bin": "short"
      },
      {
       "word": "leaf",
       "bin": "long"
      },
      {
       "word": "leg",
       "bin": "short"
      }
     ],
     "fishLabel": "has the long e team",
     "fishYes": [
      "bee",
      "tree",
      "beach",
      "leaf",
      "tea",
      "key"
     ],
     "fishNo": [
      "bed",
      "trip",
      "left",
      "ten",
      "red",
      "pen"
     ],
     "sentences": [
      {
       "text": "Zip has the key.",
       "words": [
        "Zip",
        "has",
        "the",
        "key."
       ]
      },
      {
       "text": "A monkey leaps from a tree.",
       "words": [
        "A",
        "monkey",
        "leaps",
        "from",
        "a",
        "tree."
       ]
      },
      {
       "text": "We need that key.",
       "words": [
        "We",
        "need",
        "that",
        "key."
       ]
      },
      {
       "text": "Frill has a cup of tea.",
       "words": ["Frill", "has", "a", "cup", "of", "tea."]
      }
     ],
     "heart": [
      {
       "w": "break",
       "part": "ea"
      }
     ],
     "newWords": [],
     "pics": {
      "bee": "img/u11pics/bee.webp",
      "tree": "img/u11pics/tree.webp",
      "key": "img/u11pics/key.webp",
      "leaf": "img/u11pics/leaf.webp",
      "beach": "img/u11pics/beach.webp",
      "tea": "img/u11pics/tea.webp"
     },
     "practice": [
      {
       "id": "old112",
       "title": "More ee, ea, ey games",
       "href": "#/u11/u112/more"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill have a chest of treats at the beach. Zip has the key.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "have",
        "a",
        "chest",
        "of",
        "treats",
        "at",
        "the",
        "beach.",
        "Zip",
        "has",
        "the",
        "key."
       ],
       "img": "img/u112n_p01.webp",
       "audio": "audio/u112n_s_1.mp3"
      },
      {
       "text": "A monkey leaps from a tree and grabs the key!",
       "words": [
        "A",
        "monkey",
        "leaps",
        "from",
        "a",
        "tree",
        "and",
        "grabs",
        "the",
        "key!"
       ],
       "img": "img/u112n_p02.webp",
       "audio": "audio/u112n_s_2.mp3"
      },
      {
       "text": "The monkey sits up in the tree. It will not let go of the key.",
       "words": [
        "The",
        "monkey",
        "sits",
        "up",
        "in",
        "the",
        "tree.",
        "It",
        "will",
        "not",
        "let",
        "go",
        "of",
        "the",
        "key."
       ],
       "img": "img/u112n_p03.webp",
       "audio": "audio/u112n_s_3.mp3"
      },
      {
       "text": "\"We need that key,\" says Zip. Frill holds up a peach. \"Deal?\"",
       "words": [
        "\"We",
        "need",
        "that",
        "key,\"",
        "says",
        "Zip.",
        "Frill",
        "holds",
        "up",
        "a",
        "peach.",
        "\"Deal?\""
       ],
       "img": "img/u112n_p04.webp",
       "audio": "audio/u112n_s_4.mp3"
      },
      {
       "text": "The monkey drops the key and eats the peach in one bite.",
       "words": [
        "The",
        "monkey",
        "drops",
        "the",
        "key",
        "and",
        "eats",
        "the",
        "peach",
        "in",
        "one",
        "bite."
       ],
       "img": "img/u112n_p05.webp",
       "audio": "audio/u112n_s_5.mp3"
      },
      {
       "text": "Zip opens the chest. The monkey peeks in. \"Take a break,\" says Frill. \"Eat with us!\"",
       "words": [
        "Zip",
        "opens",
        "the",
        "chest.",
        "The",
        "monkey",
        "peeks",
        "in.",
        "\"Take",
        "a",
        "break,\"",
        "says",
        "Frill.",
        "\"Eat",
        "with",
        "us!\""
       ],
       "img": "img/u112n_p06.webp",
       "audio": "audio/u112n_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "11": {
     "unit": 11,
     "name": "Long A and E Teams",
     "sounds": "ai · ay · ee · ea · ey",
     "shape": "bell",
     "bellImg": "img/u11-bell.webp",
     "opening": "img/u11-cheer.webp",
     "wide": "img/u11-trail-wide.webp",
     "phone": "img/u11-trail-phone.webp",
     "cheer": "img/u11-cheer.webp",
     "cheerPhone": "img/u11-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#9aa5b1"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet vowel teams"
     },
     "intro": "Unit 11. Long A and E Teams. Tap Start.",
     "wideP": [
      [
       8,
       90
      ],
      [
       24,
       92
      ],
      [
       40,
       91
      ],
      [
       56,
       92
      ],
      [
       68,
       91
      ],
      [
       24,
       76
      ],
      [
       38,
       70
      ],
      [
       52,
       66
      ],
      [
       64,
       64
      ],
      [
       44,
       54
      ]
     ],
     "phoneP": [
      [
       16,
       90
      ],
      [
       48,
       91
      ],
      [
       80,
       89
      ],
      [
       18,
       76
      ],
      [
       48,
       75
      ],
      [
       80,
       74
      ],
      [
       18,
       61
      ],
      [
       48,
       60
      ],
      [
       78,
       58
      ],
      [
       44,
       44
      ]
     ],
     "frillPhone": [
      70,
      17,
      96,
      40
     ],
     "frillWide": [
      76,
      38,
      92,
      82
     ],
     "bell": "#9aa5b1",
     "bellDark": "#5d6874",
     "bellSoft": "#e8edf2",
     "bellName": "silver",
     "openingAlt": "Zip and Frill cheer under silver bells in a big tree, in a meadow after rain with a rainbow and a beehive."
    }
   },
   "songs": {
    "u111": {
     "src": null,
     "cutEnd": null,
     "title": "The Train in the Rain",
     "cover": {
      "src": "img/u111-song-cover.jpg",
      "alt": "A little train under an umbrella of hay in the rain"
     },
     "letters": [],
     "pics": {
      "rain": {
       "src": "img/u11pics/rain.webp",
       "alt": "rain"
      },
      "train": {
       "src": "img/u11pics/train.webp",
       "alt": "train"
      },
      "paint": {
       "src": "img/u11pics/paint.webp",
       "alt": "paint"
      },
      "hay": {
       "src": "img/u11pics/hay.webp",
       "alt": "hay"
      },
      "bay": {
       "src": "img/u11pics/bay.webp",
       "alt": "bay"
      }
     },
     "lyrics": [
      {
       "text": "/ā/, /ā/, a-i and a-y! (/ā/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Rain, train, day, play! (/ā/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A train in the rain held an umbrella made of hay, (Splash!)",
       "at": 8,
       "pics": [
        "train",
        "rain",
        "hay"
       ]
      },
      {
       "text": "It said, \"I can not wait! I will stay all day!\" (Toot!)",
       "at": 12,
       "pics": [
        "train"
       ]
      },
      {
       "text": "Then it jumped in the bay and it splashed all day, (Splash!)",
       "at": 16,
       "pics": [
        "bay"
       ]
      },
      {
       "text": "The paint on its face ran away, away, away! (Wah!)",
       "at": 20,
       "pics": [
        "paint"
       ]
      },
      {
       "text": "/ā/, /ā/, a-i and a-y! (/ā/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Wait, stay, bay, hay! (/ā/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ai",
      "ay"
     ])
    },
    "u112": {
     "src": null,
     "cutEnd": null,
     "title": "The Bee Who Lost the Key",
     "cover": {
      "src": "img/u112-song-cover.jpg",
      "alt": "A bee with a tiny key sits on a leaf by a tree"
     },
     "letters": [],
     "pics": {
      "bee": {
       "src": "img/u11pics/bee.webp",
       "alt": "bee"
      },
      "tree": {
       "src": "img/u11pics/tree.webp",
       "alt": "tree"
      },
      "key": {
       "src": "img/u11pics/key.webp",
       "alt": "key"
      },
      "leaf": {
       "src": "img/u11pics/leaf.webp",
       "alt": "leaf"
      },
      "beach": {
       "src": "img/u11pics/beach.webp",
       "alt": "beach"
      },
      "tea": {
       "src": "img/u11pics/tea.webp",
       "alt": "tea"
      }
     },
     "lyrics": [
      {
       "text": "/ē/, /ē/, ee, ea, ey! (/ē/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Bee, tree, beach, key! (/ē/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A bee on the beach lost the key to her tree, (Bzzz!)",
       "at": 8,
       "pics": [
        "bee",
        "beach",
        "key",
        "tree"
       ]
      },
      {
       "text": "She asked a donkey, \"Please, can you see my key?\" (Hee-haw!)",
       "at": 12,
       "pics": [
        "key"
       ]
      },
      {
       "text": "The donkey said, \"Not me, I only eat leaf and tea!\" (Hee-haw!)",
       "at": 16,
       "pics": [
        "leaf",
        "tea"
       ]
      },
      {
       "text": "Then she looked down, and the key was on her feet! (Clink!)",
       "at": 20,
       "pics": [
        "key"
       ]
      },
      {
       "text": "/ē/, /ē/, ee, ea, ey! (/ē/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "See, bee, tea, key! (/ē/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ee",
      "ea",
      "ey"
     ])
    }
   },
   "kind": {
    "u111": "ending",
    "u112": "ending"
   },
   "ask": {
    "u111": [
     {
      "q": "What fell on the trail?",
      "line": "It is a gray day with rain.",
      "choices": [
       "rain",
       "tea",
       "hay"
      ],
      "answer": "rain"
     },
     {
      "q": "Where did Zip nap?",
      "line": "Zip naps in the hay.",
      "choices": [
       "hay",
       "bay",
       "tree"
      ],
      "answer": "hay"
     }
    ],
    "u112": [
     {
      "q": "What did the monkey grab?",
      "line": "A monkey leaps from a tree and grabs the key!",
      "choices": [
       "key",
       "bee",
       "tea"
      ],
      "answer": "key"
     },
     {
      "q": "Where did the monkey sit?",
      "line": "The monkey sits up in the tree.",
      "choices": [
       "tree",
       "beach",
       "leaf"
      ],
      "answer": "tree"
     }
    ]
   },
   "review": "#/u11/review"
  });
})();
