/* Unit 13 The oo Sounds (13.1 oo/u as in book, 13.2 oo as in moon, 13.3 ew/ui/ue) on the gem trail (IR-34, Dec 2026). UFLI Foundations lessons 89-91 order, original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u13.js (#/u13/u131/hear ...). */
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
    "13": {
     "name": "The oo Sounds",
     "sounds": "oo · u · ew · ui · ue"
    }
   },
   "lessons": [
    {
     "key": "u131",
     "sentencePics": {
      "Frill has a big red book.": "img/u131_p01.webp",
      "The pot hangs on a hook.": "img/u131_p04.webp",
      "A bull stood by the gate.": "img/u131_p05.webp",
      "Zip has a wool hat.": "img/sentpics/u131_hat.webp"
     },
     "n": "13.1",
     "unit": 13,
     "name": "oo, u (book)",
     "cardTitle": "oo, u (book)",
     "storyTitle": "Zip Cooks by the Book",
     "blurb": "UFLI oo and u as in book: the short oo sound.",
     "routine": {
      "songName": "Sing and hear oo as in book"
     },
     "stopNames": {
      "meet": "Meet oo as in book"
     },
     "focus": [
      "oo"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "oo, u",
     "keyword": "book, put",
     "meet": [
      {
       "who": "zip",
       "audio": "u13g_p_u131_m1",
       "word": "book",
       "chips": [
        "back",
        "book"
       ],
       "sayWords": ["back", "book"],
       "cap": "Back, book. The team o o says the sound in book.",
       "text": "In book, the letters o o are a team. They say the sound in the middle of book."
      },
      {
       "who": "frill",
       "audio": "u13g_p_u131_m2",
       "big": "oo",
       "mouth": "foundation/img/mouths/mouth_u_short.jpg",
       "chips": [
        "look",
        "cook",
        "foot",
        "good"
       ],
       "sayWords": ["look", "cook", "foot", "good"],
       "cap": "Round your lips a little. Keep them loose.",
       "text": "Round your lips a little, and keep them loose. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u13g_p_u131_m3",
       "word": "put",
       "chips": [
        "put",
        "push",
        "pull",
        "full"
       ],
       "sayWords": ["put", "push", "pull", "full"],
       "cap": "Sometimes u says the same sound, as in put.",
       "text": "Sometimes the letter u says the same sound, like in put."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ŏŏ/?",
       "label": "/ŏŏ/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "hook",
         "answer": "yes"
        },
        {
         "word": "hack",
         "answer": "no"
        },
        {
         "word": "foot",
         "answer": "yes"
        },
        {
         "word": "fit",
         "answer": "no"
        },
        {
         "word": "push",
         "answer": "yes"
        },
        {
         "word": "pass",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/oo_short.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ŏŏ/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "book": "img/u13pics/book.webp",
        "hook": "img/u13pics/hook.webp",
        "foot": "img/u13pics/foot.webp",
        "wool": "img/u13pics/wool.webp",
        "bull": "img/u13pics/bull.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp",
        "sled": "img/u2pics/sled.webp",
        "lamp": "img/u2pics/lamp.webp",
        "shell": "img/u3pics/shell.webp",
        "pig": "img/u1pics/pig.webp",
        "drum": "img/u2pics/drum.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp"
       },
       "rounds": [
        {
         "answer": "book",
         "say": [
          "audio/snd/oo_short.mp3"
         ],
         "choices": [
          "book",
          "dress",
          "fish"
         ],
         "label": "/ŏŏ/"
        },
        {
         "answer": "hook",
         "say": [
          "audio/snd/oo_short.mp3"
         ],
         "choices": [
          "hook",
          "cap",
          "sled"
         ],
         "label": "/ŏŏ/"
        },
        {
         "answer": "foot",
         "say": [
          "audio/snd/oo_short.mp3"
         ],
         "choices": [
          "foot",
          "lamp",
          "shell"
         ],
         "label": "/ŏŏ/"
        },
        {
         "answer": "wool",
         "say": [
          "audio/snd/oo_short.mp3"
         ],
         "choices": [
          "wool",
          "pig",
          "drum"
         ],
         "label": "/ŏŏ/"
        },
        {
         "answer": "bull",
         "say": [
          "audio/snd/oo_short.mp3"
         ],
         "choices": [
          "bull",
          "gift",
          "sock"
         ],
         "label": "/ŏŏ/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "book",
       "choices": [
        "book",
        "back",
        "buck"
       ]
      },
      {
       "word": "look",
       "choices": [
        "look",
        "lock",
        "lick"
       ]
      },
      {
       "word": "cook",
       "choices": [
        "cook",
        "cake",
        "kick"
       ]
      },
      {
       "word": "foot",
       "choices": [
        "foot",
        "feet",
        "fit"
       ]
      },
      {
       "word": "good",
       "choices": [
        "good",
        "gold",
        "gate"
       ]
      }
     ],
     "bellWords": [
      "book",
      "look",
      "cook",
      "foot",
      "good",
      "wood",
      "push",
      "pull",
      "hook",
      "hood",
      "wool",
      "bull"
     ],
     "build": [
      {
       "word": "book",
       "a": "b",
       "b": "ook",
       "altA": "l",
       "altB": "ood"
      },
      {
       "word": "hook",
       "a": "h",
       "b": "ook",
       "altA": "c",
       "altB": "oot"
      },
      {
       "word": "good",
       "a": "g",
       "b": "ood",
       "altA": "w",
       "altB": "ook"
      },
      {
       "word": "foot",
       "a": "f",
       "b": "oot",
       "altA": "h",
       "altB": "ood"
      },
      {
       "word": "stood",
       "a": "st",
       "b": "ood",
       "altA": "sh",
       "altB": "ook"
      }
     ],
     "chains": [
      [
       "book",
       "look",
       "hook",
       "took"
      ],
      [
       "good",
       "hood",
       "wood",
       "wool"
      ]
     ],
     "bins": [
      {
       "id": "oo",
       "label": "oo"
      },
      {
       "id": "u",
       "label": "u"
      }
     ],
     "sortPrompt": "Read the word. Is the sound in book spelled oo or u?",
     "sort": [
      {
       "word": "book",
       "bin": "oo"
      },
      {
       "word": "put",
       "bin": "u"
      },
      {
       "word": "cook",
       "bin": "oo"
      },
      {
       "word": "push",
       "bin": "u"
      },
      {
       "word": "hood",
       "bin": "oo"
      },
      {
       "word": "pull",
       "bin": "u"
      },
      {
       "word": "foot",
       "bin": "oo"
      },
      {
       "word": "full",
       "bin": "u"
      },
      {
       "word": "wool",
       "bin": "oo"
      },
      {
       "word": "bush",
       "bin": "u"
      }
     ],
     "fishLabel": "has the sound in book",
     "fishYes": [
      "book",
      "look",
      "good",
      "foot",
      "hood",
      "push"
     ],
     "fishNo": [
      "back",
      "lock",
      "gate",
      "fan",
      "rain",
      "cut"
     ],
     "sentences": [
      {
       "text": "Frill has a big red book.",
       "words": [
        "Frill",
        "has",
        "a",
        "big",
        "red",
        "book."
       ]
      },
      {
       "text": "The pot hangs on a hook.",
       "words": [
        "The",
        "pot",
        "hangs",
        "on",
        "a",
        "hook."
       ]
      },
      {
       "text": "A bull stood by the gate.",
       "words": [
        "A",
        "bull",
        "stood",
        "by",
        "the",
        "gate."
       ]
      },
      {
       "text": "Zip has a wool hat.",
       "words": [
        "Zip",
        "has",
        "a",
        "wool",
        "hat."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "book": "img/u13pics/book.webp",
      "hook": "img/u13pics/hook.webp",
      "foot": "img/u13pics/foot.webp",
      "wool": "img/u13pics/wool.webp",
      "bull": "img/u13pics/bull.webp",
      "bush": "img/u13pics/bush.webp",
      "cook": "img/u13pics/cook.webp",
      "wood": "img/u13pics/wood.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u13/u131/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u13/u131/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u13/u131/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u13/u131/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u13/u131/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u13/u131/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u13/u131/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u13/u131/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u13/u131/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u13/u131/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u13/u131/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u13/u131/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u13/u131/check"
      }
     ],
     "story": [
      {
       "text": "Zip took a cook book from the shelf. \"I will cook a good lunch,\" he said.",
       "words": [
        "Zip",
        "took",
        "a",
        "cook",
        "book",
        "from",
        "the",
        "shelf.",
        "\"I",
        "will",
        "cook",
        "a",
        "good",
        "lunch,\"",
        "he",
        "said."
       ],
       "img": "img/u131_p01.webp",
       "audio": "audio/u131_s_1.mp3"
      },
      {
       "text": "The book said to put in one egg. Zip put in ten.",
       "words": [
        "The",
        "book",
        "said",
        "to",
        "put",
        "in",
        "one",
        "egg.",
        "Zip",
        "put",
        "in",
        "ten."
       ],
       "img": "img/u131_p02.webp",
       "audio": "audio/u131_s_2.mp3"
      },
      {
       "text": "The pot shook. Frill took a look. \"That is a lot of egg,\" she said.",
       "words": [
        "The",
        "pot",
        "shook.",
        "Frill",
        "took",
        "a",
        "look.",
        "\"That",
        "is",
        "a",
        "lot",
        "of",
        "egg,\"",
        "she",
        "said."
       ],
       "img": "img/u131_p03.webp",
       "audio": "audio/u131_s_3.mp3"
      },
      {
       "text": "Zip had to push the pot to the hook. It was full to the top.",
       "words": [
        "Zip",
        "had",
        "to",
        "push",
        "the",
        "pot",
        "to",
        "the",
        "hook.",
        "It",
        "was",
        "full",
        "to",
        "the",
        "top."
       ],
       "img": "img/u131_p04.webp",
       "audio": "audio/u131_s_4.mp3"
      },
      {
       "text": "Then a bull in a wool hood stood by the gate. \"I smell lunch,\" he said.",
       "words": [
        "Then",
        "a",
        "bull",
        "in",
        "a",
        "wool",
        "hood",
        "stood",
        "by",
        "the",
        "gate.",
        "\"I",
        "smell",
        "lunch,\"",
        "he",
        "said."
       ],
       "img": "img/u131_p05.webp",
       "audio": "audio/u131_s_5.mp3"
      },
      {
       "text": "Zip and Frill gave the bull a big plate. \"Good cook!\" said the bull. Zip had a grin from ear to ear.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "gave",
        "the",
        "bull",
        "a",
        "big",
        "plate.",
        "\"Good",
        "cook!\"",
        "said",
        "the",
        "bull.",
        "Zip",
        "had",
        "a",
        "grin",
        "from",
        "ear",
        "to",
        "ear."
       ],
       "img": "img/u131_p06.webp",
       "audio": "audio/u131_s_6.mp3"
      }
     ],
     "focusExtra": {
      "put": "u",
      "push": "u",
      "pull": "u",
      "full": "u",
      "bull": "u",
      "bush": "u"
     },
     "unheart": [
      "put"
     ]
    },
    {
     "key": "u132",
     "sentencePics": {
      "Frill sweeps the room with a broom.": "img/sentpics/u132_broom.webp",
      "The goose sat by the pool.": "img/u132_p04.webp",
      "Frill has a rock from the moon.": "img/u132_p06.webp",
      "Zip eats jam with a spoon.": "img/sentpics/u132_spoon.webp"
     },
     "n": "13.2",
     "unit": 13,
     "name": "oo (moon)",
     "cardTitle": "oo (moon)",
     "storyTitle": "Zoom to the Moon",
     "blurb": "UFLI oo as in moon: the long oo sound.",
     "routine": {
      "songName": "Sing and hear oo as in moon"
     },
     "stopNames": {
      "meet": "Meet oo as in moon"
     },
     "focus": [
      "oo"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "oo",
     "keyword": "moon",
     "meet": [
      {
       "who": "zip",
       "audio": "u13g_p_u132_m1",
       "word": "moon",
       "chips": [
        "man",
        "moon"
       ],
       "sayWords": ["man", "moon"],
       "cap": "Man, moon. Here o o says the sound in moon.",
       "text": "In moon, the team o o says a long sound, the sound in moon."
      },
      {
       "who": "frill",
       "audio": "u13g_p_u132_m2",
       "big": "oo",
       "mouth": "foundation/img/mouths/mouth_u.jpg",
       "chips": [
        "moon",
        "spoon",
        "food",
        "pool"
       ],
       "sayWords": ["moon", "spoon", "food", "pool"],
       "cap": "Make your lips small and round.",
       "text": "Make your lips small and round, like you will blow. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u13g_p_u132_m3",
       "word": "boot",
       "chips": [
        "book",
        "boot",
        "look",
        "loop"
       ],
       "sayWords": ["book", "boot", "look", "loop"],
       "cap": "o o has two sounds. Try both.",
       "text": "The team o o has two sounds. Book has the sound in book. Boot has the sound in moon."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ū/?",
       "label": "/ū/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "pool",
         "answer": "yes"
        },
        {
         "word": "pal",
         "answer": "no"
        },
        {
         "word": "zoo",
         "answer": "yes"
        },
        {
         "word": "look",
         "answer": "no"
        },
        {
         "word": "food",
         "answer": "yes"
        },
        {
         "word": "fed",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/oo_long.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ū/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "moon": "img/u13pics/moon.webp",
        "spoon": "img/u13pics/spoon.webp",
        "broom": "img/u13pics/broom.webp",
        "goose": "img/u13pics/goose.webp",
        "tooth": "img/u13pics/tooth.webp",
        "tent": "img/u2pics/tent.webp",
        "bath": "img/u3pics/bath.webp",
        "mop": "img/u1pics/mop.webp",
        "crab": "img/u2pics/crab.webp",
        "nest": "img/u2pics/nest.webp",
        "duck": "img/u3pics/duck.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
        "clock": "img/u3pics/clock.webp"
       },
       "rounds": [
        {
         "answer": "moon",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "moon",
          "tent",
          "bath"
         ],
         "label": "/ū/"
        },
        {
         "answer": "spoon",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "spoon",
          "mop",
          "crab"
         ],
         "label": "/ū/"
        },
        {
         "answer": "broom",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "broom",
          "nest",
          "duck"
         ],
         "label": "/ū/"
        },
        {
         "answer": "goose",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "goose",
          "doll",
          "frog"
         ],
         "label": "/ū/"
        },
        {
         "answer": "tooth",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "tooth",
          "belt",
          "clock"
         ],
         "label": "/ū/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "moon",
       "choices": [
        "moon",
        "man",
        "mean"
       ]
      },
      {
       "word": "spoon",
       "choices": [
        "spoon",
        "span",
        "spin"
       ]
      },
      {
       "word": "food",
       "choices": [
        "food",
        "fed",
        "fad"
       ]
      },
      {
       "word": "pool",
       "choices": [
        "pool",
        "pal",
        "pill"
       ]
      },
      {
       "word": "boot",
       "choices": [
        "boot",
        "bat",
        "bit"
       ]
      }
     ],
     "bellWords": [
      "moon",
      "spoon",
      "food",
      "pool",
      "boot",
      "room",
      "zoo",
      "tooth",
      "broom",
      "boots",
      "goose",
      "stool"
     ],
     "build": [
      {
       "word": "moon",
       "a": "m",
       "b": "oon",
       "altA": "sp",
       "altB": "ool"
      },
      {
       "word": "spoon",
       "a": "sp",
       "b": "oon",
       "altA": "n",
       "altB": "oot"
      },
      {
       "word": "pool",
       "a": "p",
       "b": "ool",
       "altA": "t",
       "altB": "oom"
      },
      {
       "word": "boot",
       "a": "b",
       "b": "oot",
       "altA": "r",
       "altB": "ool"
      },
      {
       "word": "room",
       "a": "r",
       "b": "oom",
       "altA": "br",
       "altB": "oon"
      }
     ],
     "chains": [
      [
       "moon",
       "noon",
       "soon",
       "spoon"
      ],
      [
       "cool",
       "pool",
       "tool",
       "stool"
      ]
     ],
     "bins": [
      {
       "id": "moon",
       "label": "oo: moon"
      },
      {
       "id": "book",
       "label": "oo: book"
      }
     ],
     "sortPrompt": "Read the word. Does oo sound like moon or like book?",
     "sort": [
      {
       "word": "moon",
       "bin": "moon"
      },
      {
       "word": "book",
       "bin": "book"
      },
      {
       "word": "spoon",
       "bin": "moon"
      },
      {
       "word": "look",
       "bin": "book"
      },
      {
       "word": "pool",
       "bin": "moon"
      },
      {
       "word": "good",
       "bin": "book"
      },
      {
       "word": "food",
       "bin": "moon"
      },
      {
       "word": "wood",
       "bin": "book"
      },
      {
       "word": "boot",
       "bin": "moon"
      },
      {
       "word": "foot",
       "bin": "book"
      }
     ],
     "fishLabel": "has the sound in moon",
     "fishYes": [
      "moon",
      "spoon",
      "food",
      "pool",
      "boot",
      "zoo"
     ],
     "fishNo": [
      "man",
      "spin",
      "fed",
      "pal",
      "book",
      "rim"
     ],
     "sentences": [
      {
       "text": "Frill sweeps the room with a broom.",
       "words": ["Frill", "sweeps", "the", "room", "with", "a", "broom."]
      },
      {
       "text": "The goose sat by the pool.",
       "words": [
        "The",
        "goose",
        "sat",
        "by",
        "the",
        "pool."
       ]
      },
      {
       "text": "Frill has a rock from the moon.",
       "words": [
        "Frill",
        "has",
        "a",
        "rock",
        "from",
        "the",
        "moon."
       ]
      },
      {
       "text": "Zip eats jam with a spoon.",
       "words": [
        "Zip",
        "eats",
        "jam",
        "with",
        "a",
        "spoon."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "moon": "img/u13pics/moon.webp",
      "spoon": "img/u13pics/spoon.webp",
      "boots": "img/u13pics/boots.webp",
      "broom": "img/u13pics/broom.webp",
      "goose": "img/u13pics/goose.webp",
      "pool": "img/u13pics/pool.webp",
      "tooth": "img/u13pics/tooth.webp",
      "stool": "img/u13pics/stool.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u13/u132/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u13/u132/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u13/u132/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u13/u132/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u13/u132/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u13/u132/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u13/u132/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u13/u132/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u13/u132/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u13/u132/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u13/u132/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u13/u132/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u13/u132/check"
      }
     ],
     "story": [
      {
       "text": "At noon, Zip and Frill made a moon ship. They made it from a broom and a big tin can.",
       "words": [
  "At",
  "noon,",
  "Zip",
  "and",
  "Frill",
  "made",
  "a",
  "moon",
  "ship.",
  "They",
  "made",
  "it",
  "from",
  "a",
  "broom",
  "and",
  "a",
  "big",
  "tin",
  "can."
],
       "img": "img/u132_p01.webp",
       "audio": "audio/u132_s_1.mp3"
      },
      {
       "text": "\"Three, two, one!\" Zoom! The ship shot up past the roof of the barn.",
       "words": [
        "\"Three,",
        "two,",
        "one!\"",
        "Zoom!",
        "The",
        "ship",
        "shot",
        "up",
        "past",
        "the",
        "roof",
        "of",
        "the",
        "barn."
       ],
       "img": "img/u132_p02.webp",
       "audio": "audio/u132_s_2.mp3"
      },
      {
       "text": "Soon they were on the moon. It was cool and still, and the dust was gray.",
       "words": [
        "Soon",
        "they",
        "were",
        "on",
        "the",
        "moon.",
        "It",
        "was",
        "cool",
        "and",
        "still,",
        "and",
        "the",
        "dust",
        "was",
        "gray."
       ],
       "img": "img/u132_p03.webp",
       "audio": "audio/u132_s_3.mp3"
      },
      {
       "text": "A goose in big boots stood by a pool. She had a spoon in her hand.",
       "words": [
        "A",
        "goose",
        "in",
        "big",
        "boots",
        "stood",
        "by",
        "a",
        "pool.",
        "She",
        "had",
        "a",
        "spoon",
        "in",
        "her",
        "hand."
       ],
       "img": "img/u132_p04.webp",
       "audio": "audio/u132_s_4.mp3"
      },
      {
       "text": "\"Who are you?\" said the goose. \"We need a snack,\" said Zip. The goose gave them moon jam.",
       "words": [
        "\"Who",
        "are",
        "you?\"",
        "said",
        "the",
        "goose.",
        "\"We",
        "need",
        "a",
        "snack,\"",
        "said",
        "Zip.",
        "The",
        "goose",
        "gave",
        "them",
        "moon",
        "jam."
       ],
       "img": "img/u132_p05.webp",
       "audio": "audio/u132_s_5.mp3"
      },
      {
       "text": "Zip and Frill got home by bedtime. Frill keeps a moon rock in her room.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "got",
        "home",
        "by",
        "bedtime.",
        "Frill",
        "keeps",
        "a",
        "moon",
        "rock",
        "in",
        "her",
        "room."
       ],
       "img": "img/u132_p06.webp",
       "audio": "audio/u132_s_6.mp3"
      }
     ]
    },
    {
     "key": "u133",
     "sentencePics": {
      "Frill made a pot of stew.": "img/u133_p01.webp",
      "Zip has a suit and a hat.": "img/u133_p02.webp",
      "Zip spots fruit on the path.": "img/u133_p04.webp",
      "A newt sat in the tree.": "img/u133_p05.webp"
     },
     "n": "13.3",
     "unit": 13,
     "name": "ew, ui, ue",
     "cardTitle": "ew, ui, ue",
     "storyTitle": "The Case of the Missing Fruit",
     "blurb": "UFLI ew, ui, and ue: they say the sound in moon.",
     "routine": {
      "songName": "Sing and hear ew, ui, ue"
     },
     "stopNames": {
      "meet": "Meet ew, ui, ue"
     },
     "focus": [
      "ew",
      "ui",
      "ue"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ew, ui, ue",
     "keyword": "new, fruit, glue",
     "meet": [
      {
       "who": "zip",
       "audio": "u13g_p_u133_m1",
       "word": "new",
       "chips": [
        "net",
        "new"
       ],
       "sayWords": ["net", "new"],
       "cap": "Net, new. e w says the sound in moon.",
       "text": "In new, the letters e w are a team. They say the same sound as in moon."
      },
      {
       "who": "frill",
       "audio": "u13g_p_u133_m2",
       "big": "ew ui ue",
       "mouth": "foundation/img/mouths/mouth_u.jpg",
       "chips": [
        "chew",
        "fruit",
        "suit",
        "glue"
       ],
       "sayWords": ["chew", "fruit", "suit", "glue"],
       "cap": "Lips small and round. ew, ui, and ue all make the sound in moon.",
       "text": "Make your lips small and round. E w, u i, and u e all make the sound in moon. Say these words with me."
      },
      {
       "who": "zip",
       "audio": "u13g_p_u133_m3",
       "word": "glue",
       "chips": [
        "glue",
        "blue",
        "clue",
        "true"
       ],
       "sayWords": ["glue", "blue", "clue", "true"],
       "cap": "u e at the end says the same sound.",
       "text": "U e at the end of a word says the same sound."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ū/?",
       "label": "/ū/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "glue",
         "answer": "yes"
        },
        {
         "word": "glad",
         "answer": "no"
        },
        {
         "word": "fruit",
         "answer": "yes"
        },
        {
         "word": "frog",
         "answer": "no"
        },
        {
         "word": "chew",
         "answer": "yes"
        },
        {
         "word": "chop",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/oo_long.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ū/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "glue": "img/u13pics/glue.webp",
        "fruit": "img/u13pics/fruit.webp",
        "suit": "img/u13pics/suit.webp",
        "stew": "img/u13pics/stew.webp",
        "newt": "img/u13pics/newt.webp",
        "lamp": "img/u2pics/lamp.webp",
        "shell": "img/u3pics/shell.webp",
        "pig": "img/u1pics/pig.webp",
        "drum": "img/u2pics/drum.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp"
       },
       "rounds": [
        {
         "answer": "glue",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "glue",
          "lamp",
          "shell"
         ],
         "label": "/ū/"
        },
        {
         "answer": "fruit",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "fruit",
          "pig",
          "drum"
         ],
         "label": "/ū/"
        },
        {
         "answer": "suit",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "suit",
          "gift",
          "sock"
         ],
         "label": "/ū/"
        },
        {
         "answer": "stew",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "stew",
          "bell",
          "crib"
         ],
         "label": "/ū/"
        },
        {
         "answer": "newt",
         "say": [
          "audio/snd/oo_long.mp3"
         ],
         "choices": [
          "newt",
          "mask",
          "cat"
         ],
         "label": "/ū/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "new",
       "choices": [
        "new",
        "nap",
        "net"
       ]
      },
      {
       "word": "chew",
       "choices": [
        "chew",
        "chop",
        "chin"
       ]
      },
      {
       "word": "stew",
       "choices": [
        "stew",
        "step",
        "stop"
       ]
      },
      {
       "word": "flew",
       "choices": [
        "flew",
        "flap",
        "flip"
       ]
      },
      {
       "word": "fruit",
       "choices": [
        "fruit",
        "fret",
        "fresh"
       ]
      }
     ],
     "bellWords": [
      "new",
      "chew",
      "stew",
      "flew",
      "fruit",
      "suit",
      "glue",
      "blue",
      "few",
      "crew",
      "newt"
     ],
     "build": [
      {
       "word": "stew",
       "a": "st",
       "b": "ew",
       "altA": "dr",
       "altB": "ue"
      },
      {
       "word": "crew",
       "a": "cr",
       "b": "ew",
       "altA": "st",
       "altB": "ui"
      },
      {
       "word": "fruit",
       "a": "fr",
       "b": "uit",
       "altA": "s",
       "altB": "ew"
      },
      {
       "word": "suit",
       "a": "s",
       "b": "uit",
       "altA": "fr",
       "altB": "ue"
      },
      {
       "word": "glue",
       "a": "gl",
       "b": "ue",
       "altA": "bl",
       "altB": "ew"
      }
     ],
     "chains": [
      [
       "new",
       "few",
       "dew",
       "chew"
      ],
      [
       "blue",
       "glue",
       "clue"
      ]
     ],
     "bins": [
      {
       "id": "ew",
       "label": "ew"
      },
      {
       "id": "ui",
       "label": "ui"
      },
      {
       "id": "ue",
       "label": "ue"
      }
     ],
     "sortPrompt": "Read the word. Which team: ew, ui, or ue?",
     "sort": [
      {
       "word": "new",
       "bin": "ew"
      },
      {
       "word": "fruit",
       "bin": "ui"
      },
      {
       "word": "glue",
       "bin": "ue"
      },
      {
       "word": "chew",
       "bin": "ew"
      },
      {
       "word": "suit",
       "bin": "ui"
      },
      {
       "word": "blue",
       "bin": "ue"
      },
      {
       "word": "stew",
       "bin": "ew"
      },
      {
       "word": "clue",
       "bin": "ue"
      },
      {
       "word": "crew",
       "bin": "ew"
      },
      {
       "word": "true",
       "bin": "ue"
      }
     ],
     "fishLabel": "has ew, ui, or ue",
     "fishYes": [
      "new",
      "stew",
      "fruit",
      "suit",
      "glue",
      "blue"
     ],
     "fishNo": [
      "net",
      "step",
      "sit",
      "glad",
      "frog",
      "bled"
     ],
     "sentences": [
      {
       "text": "Frill made a pot of stew.",
       "words": [
        "Frill",
        "made",
        "a",
        "pot",
        "of",
        "stew."
       ]
      },
      {
       "text": "Zip has a suit and a hat.",
       "words": [
        "Zip",
        "has",
        "a",
        "suit",
        "and",
        "a",
        "hat."
       ]
      },
      {
       "text": "Zip spots fruit on the path.",
       "words": [
        "Zip",
        "spots",
        "fruit",
        "on",
        "the",
        "path."
       ]
      },
      {
       "text": "A newt sat in the tree.",
       "words": [
        "A",
        "newt",
        "sat",
        "in",
        "the",
        "tree."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "glue": "img/u13pics/glue.webp",
      "fruit": "img/u13pics/fruit.webp",
      "suit": "img/u13pics/suit.webp",
      "stew": "img/u13pics/stew.webp",
      "newt": "img/u13pics/newt.webp",
      "chew": "img/u13pics/chew.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u13/u133/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u13/u133/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u13/u133/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u13/u133/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u13/u133/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u13/u133/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u13/u133/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u13/u133/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u13/u133/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u13/u133/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u13/u133/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u13/u133/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u13/u133/check"
      }
     ],
     "story": [
      {
       "text": "Frill made a pot of stew. Then the fruit for the stew went missing!",
       "words": [
        "Frill",
        "made",
        "a",
        "pot",
        "of",
        "stew.",
        "Then",
        "the",
        "fruit",
        "for",
        "the",
        "stew",
        "went",
        "missing!"
       ],
       "img": "img/u133_p01.webp",
       "audio": "audio/u133_s_1.mp3"
      },
      {
       "text": "Zip put on his blue suit. \"I am on the case,\" he said. \"I need a clue.\"",
       "words": [
        "Zip",
        "put",
        "on",
        "his",
        "blue",
        "suit.",
        "\"I",
        "am",
        "on",
        "the",
        "case,\"",
        "he",
        "said.",
        "\"I",
        "need",
        "a",
        "clue.\""
       ],
       "img": "img/u133_p02.webp",
       "audio": "audio/u133_s_2.mp3"
      },
      {
       "text": "He drew a map of the yard. Frill held the lamp.",
       "words": [
        "He",
        "drew",
        "a",
        "map",
        "of",
        "the",
        "yard.",
        "Frill",
        "held",
        "the",
        "lamp."
       ],
       "img": "img/u133_p03.webp",
       "audio": "audio/u133_s_3.mp3"
      },
      {
       "text": "Bits of plum and peach led up the path to a tree.",
       "words": [
        "Bits",
        "of",
        "plum",
        "and",
        "peach",
        "led",
        "up",
        "the",
        "path",
        "to",
        "a",
        "tree."
       ],
       "img": "img/u133_p04.webp",
       "audio": "audio/u133_s_4.mp3"
      },
      {
       "text": "In the tree sat a newt in a red cap. It had fruit on its chin.",
       "words": [
        "In",
        "the",
        "tree",
        "sat",
        "a",
        "newt",
        "in",
        "a",
        "red",
        "cap.",
        "It",
        "had",
        "fruit",
        "on",
        "its",
        "chin."
       ],
       "img": "img/u133_p05.webp",
       "audio": "audio/u133_s_5.mp3"
      },
      {
       "text": "\"It is true. I ate the fruit,\" said the newt. Frill gave him stew, and he is the new pal on the crew.",
       "words": [
        "\"It",
        "is",
        "true.",
        "I",
        "ate",
        "the",
        "fruit,\"",
        "said",
        "the",
        "newt.",
        "Frill",
        "gave",
        "him",
        "stew,",
        "and",
        "he",
        "is",
        "the",
        "new",
        "pal",
        "on",
        "the",
        "crew."
       ],
       "img": "img/u133_p06.webp",
       "audio": "audio/u133_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "13": {
     "unit": 13,
     "name": "The oo Sounds",
     "sounds": "oo · u · ew · ui · ue",
     "shape": "bell",
     "bellImg": "img/u13-bell.webp",
     "opening": "img/u13-cheer.webp",
     "wide": "img/u13-trail-wide.webp",
     "phone": "img/u13-trail-phone.webp",
     "cheer": "img/u13-cheer.webp",
     "cheerPhone": "img/u13-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#12a19c"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the oo sounds"
     },
     "intro": "Unit 13. The oo Sounds. Tap Start.",
     "wideP": [
      [
       8,
       90
      ],
      [
       27,
       91
      ],
      [
       46,
       90
      ],
      [
       64,
       84
      ],
      [
       50,
       72
      ],
      [
       34,
       64
      ],
      [
       16,
       56
      ],
      [
       26,
       44
      ],
      [
       46,
       42
      ],
      [
       64,
       48
      ]
     ],
     "phoneP": [
      [
       12,
       92
      ],
      [
       48,
       93
      ],
      [
       86,
       89
      ],
      [
       66,
       80
      ],
      [
       44,
       72
      ],
      [
       22,
       64
      ],
      [
       12,
       52
      ],
      [
       36,
       50
      ],
      [
       62,
       54
      ],
      [
       44,
       38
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
     "bell": "#12a19c",
     "bellDark": "#0a6763",
     "bellSoft": "#d8f3f1",
     "bellName": "teal",
     "trail": "zed",
     "openingAlt": "Zip and Frill cheer under teal bells in a big banyan tree on a moonlit beach, with a full moon over the water."
    }
   },
   "songs": {
    "u131": {
     "src": null,
     "cutEnd": null,
     "title": "The Bull Who Took a Cook Book",
     "cover": {
      "src": "img/u131-song-cover.jpg",
      "alt": "A bull in a wool hood reading a cook book by a pot"
     },
     "letters": [],
     "pics": {
      "bull": {
       "src": "img/u13pics/bull.webp",
       "alt": "bull"
      },
      "book": {
       "src": "img/u13pics/book.webp",
       "alt": "book"
      },
      "cook": {
       "src": "img/u13pics/cook.webp",
       "alt": "cook"
      },
      "foot": {
       "src": "img/u13pics/foot.webp",
       "alt": "foot"
      },
      "wool": {
       "src": "img/u13pics/wool.webp",
       "alt": "wool"
      },
      "hook": {
       "src": "img/u13pics/hook.webp",
       "alt": "hook"
      }
     },
     "lyrics": [
      {
       "text": "/ŏŏ/, /ŏŏ/, o-o and u! (/ŏŏ/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Book, look, put, push! (/ŏŏ/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A bull took a look in a big cook book, (Moo!)",
       "at": 8,
       "pics": [
        "bull",
        "book",
        "cook"
       ]
      },
      {
       "text": "He stood on one foot, and the kitchen shook! (Wobble!)",
       "at": 12,
       "pics": [
        "foot"
       ]
      },
      {
       "text": "He put on a hood and a hat made of wool, (Snug!)",
       "at": 16,
       "pics": [
        "wool"
       ]
      },
      {
       "text": "He cooked up a pot and he ate till full! (Yum!)",
       "at": 20,
       "pics": [
        "cook"
       ]
      },
      {
       "text": "/ŏŏ/, /ŏŏ/, o-o and u! (/ŏŏ/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Hook, wood, pull, push! (/ŏŏ/!)",
       "at": 28,
       "pics": [
        "hook"
       ]
      }
     ],
     marks: FM([
      "oo"
     ])
    },
    "u132": {
     "src": null,
     "cutEnd": null,
     "title": "The Goose on the Moon",
     "cover": {
      "src": "img/u132-song-cover.jpg",
      "alt": "A goose in boots on the moon holding a spoon, with a broom and a pool"
     },
     "letters": [],
     "pics": {
      "goose": {
       "src": "img/u13pics/goose.webp",
       "alt": "goose"
      },
      "moon": {
       "src": "img/u13pics/moon.webp",
       "alt": "moon"
      },
      "spoon": {
       "src": "img/u13pics/spoon.webp",
       "alt": "spoon"
      },
      "broom": {
       "src": "img/u13pics/broom.webp",
       "alt": "broom"
      },
      "pool": {
       "src": "img/u13pics/pool.webp",
       "alt": "pool"
      },
      "boots": {
       "src": "img/u13pics/boots.webp",
       "alt": "boots"
      }
     },
     "lyrics": [
      {
       "text": "/ū/, /ū/, o-o says /ū/! (/ū/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Moon, spoon, zoo, food! (/ū/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A goose in boots went zoom to the moon, (Honk!)",
       "at": 8,
       "pics": [
        "goose",
        "boots",
        "moon"
       ]
      },
      {
       "text": "She ate her lunch with a big moon spoon, (Slurp!)",
       "at": 12,
       "pics": [
        "spoon"
       ]
      },
      {
       "text": "She swept her room with a zooming broom, (Swish!)",
       "at": 16,
       "pics": [
        "broom"
       ]
      },
      {
       "text": "Then she swam in a pool and she sang a cool tune! (La!)",
       "at": 20,
       "pics": [
        "pool"
       ]
      },
      {
       "text": "/ū/, /ū/, o-o says /ū/! (/ū/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Pool, cool, broom, room! (/ū/!)",
       "at": 28,
       "pics": [
        "pool",
        "broom"
       ]
      }
     ],
     marks: FM([
      "oo"
     ])
    },
    "u133": {
     "src": null,
     "cutEnd": null,
     "title": "The Newt in a Suit",
     "cover": {
      "src": "img/u133-song-cover.jpg",
      "alt": "A newt in a blue suit stirring a pot of stew with fruit"
     },
     "letters": [],
     "pics": {
      "newt": {
       "src": "img/u13pics/newt.webp",
       "alt": "newt"
      },
      "suit": {
       "src": "img/u13pics/suit.webp",
       "alt": "suit"
      },
      "stew": {
       "src": "img/u13pics/stew.webp",
       "alt": "stew"
      },
      "fruit": {
       "src": "img/u13pics/fruit.webp",
       "alt": "fruit"
      },
      "glue": {
       "src": "img/u13pics/glue.webp",
       "alt": "glue"
      },
      "chew": {
       "src": "img/u13pics/chew.webp",
       "alt": "chew"
      }
     },
     "lyrics": [
      {
       "text": "/ū/, /ū/, e-w, u-i, u-e! (/ū/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "New, fruit, glue, blue! (/ū/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A newt in a suit made a pot of stew, (Bubble!)",
       "at": 8,
       "pics": [
        "newt",
        "suit",
        "stew"
       ]
      },
      {
       "text": "He put in some fruit and a blob of glue! (Oops!)",
       "at": 12,
       "pics": [
        "fruit",
        "glue"
       ]
      },
      {
       "text": "His crew took a sip and they gave it a chew, (Crunch!)",
       "at": 16,
       "pics": []
      },
      {
       "text": "\"The best new stew! And the glue holds it, too!\" (Ole!)",
       "at": 20,
       "pics": [
        "glue"
       ]
      },
      {
       "text": "/ū/, /ū/, e-w, u-i, u-e! (/ū/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Chew, crew, true, clue! (/ū/!)",
       "at": 28,
       "pics": [
        "chew"
       ]
      }
     ],
     marks: FM([
      "ew",
      "ui",
      "ue"
     ])
    }
   },
   "kind": {
    "u131": "ending",
    "u132": "ending",
    "u133": "ending"
   },
   "ask": {
    "u131": [
     {
      "q": "What did Zip take from the shelf?",
      "line": "Zip took a cook book from the shelf.",
      "choices": [
       "book",
       "hook",
       "foot"
      ],
      "answer": "book"
     },
     {
      "q": "Who stood by the gate?",
      "line": "Then a bull in a wool hood stood by the gate.",
      "choices": [
       "bull",
       "cook",
       "bush"
      ],
      "answer": "bull"
     }
    ],
    "u132": [
     {
      "q": "What did they make the moon ship from?",
      "line": "They made it from a broom and a big tin can.",
      "choices": [
       "broom",
       "spoon",
       "stool"
      ],
      "answer": "broom"
     },
     {
      "q": "What did the goose have on?",
      "line": "A goose in big boots stood by a pool.",
      "choices": [
       "boots",
       "tooth",
       "stool"
      ],
      "answer": "boots"
     }
    ],
    "u133": [
     {
      "q": "What did Zip put on?",
      "line": "Zip put on his blue suit.",
      "choices": [
       "suit",
       "glue",
       "chew"
      ],
      "answer": "suit"
     },
     {
      "q": "Who ate the fruit?",
      "line": "In the tree sat a newt in a red cap. It had fruit on its chin.",
      "choices": [
       "newt",
       "stew",
       "glue"
      ],
      "answer": "newt"
     }
    ]
   },
   "review": "#/u13/review"
  });
})();
