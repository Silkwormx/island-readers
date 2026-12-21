/* Unit 14 The au Sounds (14.1 aw/au/augh as in saw, 14.2 ea as in bread) on the gem trail (Dec 2026). UFLI Foundations lessons 92-93 order, original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u14.js (#/u14/u141/hear ...). */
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
    "14": {
     "name": "The au Sounds",
     "sounds": "au · aw · augh · ea"
    }
   },
   "lessons": [
    {
     "key": "u141",
     "sentencePics": {
      "Zip has a saw.": "img/sentpics/u141_saw.webp",
      "The fawn sat on the lawn.": "img/sentpics/u141_fawn.webp",
      "The hawk has big claws.": "img/u141_p02.webp",
      "Frill sips with a straw.": "img/sentpics/u141_straw.webp"
     },
     "n": "14.1",
     "unit": 14,
     "name": "aw, au, augh",
     "cardTitle": "aw, au, augh",
     "storyTitle": "The Hawk and the Straw Hat",
     "blurb": "UFLI aw, au, and augh: the sound in saw.",
     "routine": {
      "songName": "Sing and hear aw, au, augh"
     },
     "stopNames": {
      "meet": "Meet aw, au, augh"
     },
     "focus": [
      "augh",
      "aw",
      "au"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "aw, au, augh",
     "keyword": "saw",
     "meet": [
      {
       "who": "zip",
       "audio": "u14g_p_u141_m1",
       "word": "saw",
       "chips": [
        "sat",
        "saw"
       ],
       "sayWords": ["sat", "saw"],
       "cap": "Sat, saw. The team a w says the sound in saw.",
       "text": "In saw, the letters a w are a team. They say the sound you make when you see a puppy. Aw!"
      },
      {
       "who": "frill",
       "audio": "u14g_p_u141_m2",
       "big": "aw au",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "paw",
        "claw",
        "haul",
        "fault"
       ],
       "sayWords": ["paw", "claw", "haul", "fault"],
       "cap": "Drop your jaw. Round your lips a little.",
       "text": "Drop your jaw and round your lips a little. The team a u says the same sound as in saw. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u14g_p_u141_m3",
       "word": "caught",
       "chips": [
        "caught",
        "taught",
        "haul",
        "hawk"
       ],
       "sayWords": ["caught", "taught", "haul", "hawk"],
       "cap": "a u g h says it too. The g h is quiet.",
       "text": "Four letters, a u g h, can say the same sound. The g h is quiet, like it is taking a nap."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /aw/?",
       "label": "/aw/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "pics": {
        "hawk": "img/u14pics/hawk.webp",
        "hat": "img/u14pics/hat.webp",
        "claw": "img/u14pics/claw.webp",
        "clap": "img/u14pics/clap.webp",
        "yawn": "img/u14pics/yawn.webp",
        "yarn": "img/u9pics/yarn.webp"
       },
       "items": [
        {
         "word": "hawk",
         "answer": "yes"
        },
        {
         "word": "hat",
         "answer": "no"
        },
        {
         "word": "claw",
         "answer": "yes"
        },
        {
         "word": "clap",
         "answer": "no"
        },
        {
         "word": "yawn",
         "answer": "yes"
        },
        {
         "word": "yarn",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/aw.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /aw/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "saw": "img/u14pics/saw.webp",
        "paw": "img/u14pics/paw.webp",
        "claw": "img/u14pics/claw.webp",
        "straw": "img/u14pics/straw.webp",
        "hawk": "img/u14pics/hawk.webp",
        "belt": "img/u2pics/belt.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp",
        "sled": "img/u2pics/sled.webp",
        "lamp": "img/u2pics/lamp.webp",
        "shell": "img/u3pics/shell.webp",
        "pig": "img/u1pics/pig.webp",
        "drum": "img/u2pics/drum.webp"
       },
       "rounds": [
        {
         "answer": "saw",
         "say": [
          "audio/snd/aw.mp3"
         ],
         "choices": [
          "saw",
          "belt",
          "flag"
         ],
         "label": "/aw/"
        },
        {
         "answer": "paw",
         "say": [
          "audio/snd/aw.mp3"
         ],
         "choices": [
          "paw",
          "dress",
          "fish"
         ],
         "label": "/aw/"
        },
        {
         "answer": "claw",
         "say": [
          "audio/snd/aw.mp3"
         ],
         "choices": [
          "claw",
          "cap",
          "sled"
         ],
         "label": "/aw/"
        },
        {
         "answer": "straw",
         "say": [
          "audio/snd/aw.mp3"
         ],
         "choices": [
          "straw",
          "lamp",
          "shell"
         ],
         "label": "/aw/"
        },
        {
         "answer": "hawk",
         "say": [
          "audio/snd/aw.mp3"
         ],
         "choices": [
          "hawk",
          "pig",
          "drum"
         ],
         "label": "/aw/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "saw",
       "choices": [
        "saw",
        "say",
        "sap"
       ]
      },
      {
       "word": "paw",
       "choices": [
        "paw",
        "pay",
        "pan"
       ]
      },
      {
       "word": "claw",
       "choices": [
        "claw",
        "clay",
        "clap"
       ]
      },
      {
       "word": "hawk",
       "choices": [
        "hawk",
        "hike",
        "hack"
       ]
      },
      {
       "word": "lawn",
       "choices": [
        "lawn",
        "lane",
        "line"
       ]
      }
     ],
     "bellWords": [
      "saw",
      "paw",
      "claw",
      "hawk",
      "lawn",
      "haul",
      "fault",
      "caught",
      "straw",
      "fawn",
      "shawl",
      "yawn"
     ],
     "build": [
      {
       "word": "saw",
       "a": "s",
       "b": "aw",
       "altA": "p",
       "altB": "ay"
      },
      {
       "word": "claw",
       "a": "cl",
       "b": "aw",
       "altA": "dr",
       "altB": "ay"
      },
      {
       "word": "hawk",
       "a": "h",
       "b": "awk",
       "altA": "l",
       "altB": "ike"
      },
      {
       "word": "lawn",
       "a": "l",
       "b": "awn",
       "altA": "y",
       "altB": "ane"
      },
      {
       "word": "haul",
       "a": "h",
       "b": "aul",
       "altA": "m",
       "altB": "ail"
      }
     ],
     "chains": [
      [
       "saw",
       "paw",
       "raw",
       "jaw"
      ],
      [
       "lawn",
       "dawn",
       "fawn",
       "yawn"
      ]
     ],
     "bins": [
      {
       "id": "aw",
       "label": "aw"
      },
      {
       "id": "au",
       "label": "au"
      },
      {
       "id": "augh",
       "label": "augh"
      }
     ],
     "sortPrompt": "Read the word. Which team: aw, au, or augh?",
     "sort": [
      {
       "word": "saw",
       "bin": "aw"
      },
      {
       "word": "haul",
       "bin": "au"
      },
      {
       "word": "caught",
       "bin": "augh"
      },
      {
       "word": "claw",
       "bin": "aw"
      },
      {
       "word": "fault",
       "bin": "au"
      },
      {
       "word": "taught",
       "bin": "augh"
      },
      {
       "word": "lawn",
       "bin": "aw"
      },
      {
       "word": "launch",
       "bin": "au"
      },
      {
       "word": "hawk",
       "bin": "aw"
      },
      {
       "word": "vault",
       "bin": "au"
      }
     ],
     "fishLabel": "has the sound in saw",
     "fishYes": [
      "saw",
      "paw",
      "hawk",
      "lawn",
      "haul",
      "caught"
     ],
     "fishNo": [
      "sat",
      "pan",
      "hat",
      "lane",
      "hill",
      "cat"
     ],
     "sentences": [
      {
       "text": "Zip has a saw.",
       "words": [
        "Zip",
        "has",
        "a",
        "saw."
       ]
      },
      {
       "text": "The fawn sat on the lawn.",
       "words": [
        "The",
        "fawn",
        "sat",
        "on",
        "the",
        "lawn."
       ]
      },
      {
       "text": "The hawk has big claws.",
       "words": [
        "The",
        "hawk",
        "has",
        "big",
        "claws."
       ]
      },
      {
       "text": "Frill sips with a straw.",
       "words": [
        "Frill",
        "sips",
        "with",
        "a",
        "straw."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "saw": "img/u14pics/saw.webp",
      "paw": "img/u14pics/paw.webp",
      "claw": "img/u14pics/claw.webp",
      "straw": "img/u14pics/straw.webp",
      "hawk": "img/u14pics/hawk.webp",
      "fawn": "img/u14pics/fawn.webp",
      "shawl": "img/u14pics/shawl.webp",
      "yawn": "img/u14pics/yawn.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u14/u141/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u14/u141/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u14/u141/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u14/u141/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u14/u141/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u14/u141/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u14/u141/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u14/u141/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u14/u141/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u14/u141/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u14/u141/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u14/u141/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u14/u141/check"
      }
     ],
     "story": [
      {
       "text": "At dawn, Zip sat on the lawn to draw. He had on a big straw hat.",
       "words": [
        "At",
        "dawn,",
        "Zip",
        "sat",
        "on",
        "the",
        "lawn",
        "to",
        "draw.",
        "He",
        "had",
        "on",
        "a",
        "big",
        "straw",
        "hat."
       ],
       "img": "img/u141_p01.webp",
       "audio": "audio/u141_s_1.mp3"
      },
      {
       "text": "A hawk saw the hat. Swoop! The hawk caught it in its claws.",
       "words": [
        "A",
        "hawk",
        "saw",
        "the",
        "hat.",
        "Swoop!",
        "The",
        "hawk",
        "caught",
        "it",
        "in",
        "its",
        "claws."
       ],
       "img": "img/u141_p02.webp",
       "audio": "audio/u141_s_2.mp3"
      },
      {
       "text": "\"Stop, hawk!\" yelled Zip. Frill let out a big yawn. \"I can fix this,\" she said.",
       "words": [
        "\"Stop,",
        "hawk!\"",
        "yelled",
        "Zip.",
        "Frill",
        "let",
        "out",
        "a",
        "big",
        "yawn.",
        "\"I",
        "can",
        "fix",
        "this,\"",
        "she",
        "said."
       ],
       "img": "img/u141_p03.webp",
       "audio": "audio/u141_s_3.mp3"
      },
      {
       "text": "Frill made a fake hawk from straw and an old shawl. Then she had to haul it to the lawn.",
       "words": [
        "Frill",
        "made",
        "a",
        "fake",
        "hawk",
        "from",
        "straw",
        "and",
        "an",
        "old",
        "shawl.",
        "Then",
        "she",
        "had",
        "to",
        "haul",
        "it",
        "to",
        "the",
        "lawn."
       ],
       "img": "img/u141_p04.webp",
       "audio": "audio/u141_s_4.mp3"
      },
      {
       "text": "The real hawk saw it and froze. It let go of the hat, and Zip caught it.",
       "words": [
        "The",
        "real",
        "hawk",
        "saw",
        "it",
        "and",
        "froze.",
        "It",
        "let",
        "go",
        "of",
        "the",
        "hat,",
        "and",
        "Zip",
        "caught",
        "it."
       ],
       "img": "img/u141_p05.webp",
       "audio": "audio/u141_s_5.mp3"
      },
      {
       "text": "Then the hawk sat on the fake hawk and gave it a hug. \"Best pal ever,\" it said.",
       "words": [
        "Then",
        "the",
        "hawk",
        "sat",
        "on",
        "the",
        "fake",
        "hawk",
        "and",
        "gave",
        "it",
        "a",
        "hug.",
        "\"Best",
        "pal",
        "ever,\"",
        "it",
        "said."
       ],
       "img": "img/u141_p06.webp",
       "audio": "audio/u141_s_6.mp3"
      }
     ]
    },
    {
     "key": "u142",
     "sentencePics": {
      "Frill has a red sweater.": "img/u142_p01.webp",
      "Zip has bread and jam.": "img/sentpics/u142_bread.webp",
      "A feather fell on his head.": "img/sentpics/u142_feather.webp",
      "Frill has a spool of thread.": "img/u142_p05.webp"
     },
     "n": "14.2",
     "unit": 14,
     "name": "ea (bread)",
     "cardTitle": "ea (bread)",
     "storyTitle": "Too Much Bread",
     "blurb": "UFLI ea as in bread: the short e sound.",
     "routine": {
      "songName": "Sing and hear ea as in bread"
     },
     "stopNames": {
      "meet": "Meet ea as in bread"
     },
     "focus": [
      "ea"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ea",
     "keyword": "bread",
     "meet": [
      {
       "who": "zip",
       "audio": "u14g_p_u142_m1",
       "word": "bread",
       "chips": [
        "bed",
        "bread"
       ],
       "sayWords": ["bed", "bread"],
       "cap": "Bed, bread. Here e a says the sound in bed.",
       "text": "In bread, the team e a says the short e sound, the sound in bed."
      },
      {
       "who": "frill",
       "audio": "u14g_p_u142_m2",
       "big": "ea",
       "mouth": "foundation/img/mouths/mouth_e.jpg",
       "chips": [
        "head",
        "thread",
        "sweat",
        "feather"
       ],
       "sayWords": ["head", "thread", "sweat", "feather"],
       "cap": "Smile a little. Keep your mouth open.",
       "text": "Smile a little and keep your mouth open. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u14g_p_u142_m3",
       "word": "leaf",
       "chips": [
        "leaf",
        "bread",
        "team",
        "head"
       ],
       "sayWords": ["leaf", "bread", "team", "head"],
       "cap": "e a has two sounds. Try both.",
       "text": "The team e a has two sounds. Leaf has the long e sound. Bread has the short e sound. If one sound makes a silly word, try the other one."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /e/?",
       "label": "/e/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "pics": {
        "head": "img/u14pics/head.webp",
        "heed": "img/u14pics/heed.webp",
        "thread": "img/u14pics/thread.webp",
        "three": "img/u14pics/three.webp",
        "sweat": "img/u14pics/sweat.webp",
        "sweet": "img/u14pics/sweet.webp"
       },
       "items": [
        {
         "word": "head",
         "answer": "yes"
        },
        {
         "word": "heed",
         "answer": "no"
        },
        {
         "word": "thread",
         "answer": "yes"
        },
        {
         "word": "three",
         "answer": "no"
        },
        {
         "word": "sweat",
         "answer": "yes"
        },
        {
         "word": "sweet",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/short_e.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /e/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "bread": "img/u14pics/bread.webp",
        "head": "img/u14pics/head.webp",
        "feather": "img/u14pics/feather.webp",
        "sweater": "img/u14pics/sweater.webp",
        "thread": "img/u14pics/thread.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp",
        "bath": "img/u3pics/bath.webp",
        "mop": "img/u1pics/mop.webp",
        "crab": "img/u2pics/crab.webp",
        "duck": "img/u3pics/duck.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "clock": "img/u3pics/clock.webp"
       },
       "rounds": [
        {
         "answer": "bread",
         "say": [
          "audio/snd/short_e.mp3"
         ],
         "choices": [
          "bread",
          "mask",
          "cat"
         ],
         "label": "/e/"
        },
        {
         "answer": "head",
         "say": [
          "audio/snd/short_e.mp3"
         ],
         "choices": [
          "head",
          "plum",
          "bath"
         ],
         "label": "/e/"
        },
        {
         "answer": "feather",
         "say": [
          "audio/snd/short_e.mp3"
         ],
         "choices": [
          "feather",
          "mop",
          "crab"
         ],
         "label": "/e/"
        },
        {
         "answer": "sweater",
         "say": [
          "audio/snd/short_e.mp3"
         ],
         "choices": [
          "sweater",
          "duck",
          "doll"
         ],
         "label": "/e/"
        },
        {
         "answer": "thread",
         "say": [
          "audio/snd/short_e.mp3"
         ],
         "choices": [
          "thread",
          "frog",
          "clock"
         ],
         "label": "/e/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "bread",
       "choices": [
        "bread",
        "braid",
        "brad"
       ]
      },
      {
       "word": "head",
       "choices": [
        "head",
        "heed",
        "had"
       ]
      },
      {
       "word": "thread",
       "choices": [
        "thread",
        "threw",
        "thrill"
       ]
      },
      {
       "word": "spread",
       "choices": [
        "spread",
        "spray",
        "sprint"
       ]
      },
      {
       "word": "breath",
       "choices": [
        "breath",
        "broth",
        "brass"
       ]
      }
     ],
     "bellWords": [
      "bread",
      "head",
      "thread",
      "spread",
      "breath",
      "sweat",
      "deaf",
      "meant",
      "feather",
      "sweater",
      "breakfast",
      "tread"
     ],
     "build": [
      {
       "word": "head",
       "a": "h",
       "b": "ead",
       "altA": "b",
       "altB": "eed"
      },
      {
       "word": "bread",
       "a": "br",
       "b": "ead",
       "altA": "tr",
       "altB": "eat"
      },
      {
       "word": "thread",
       "a": "thr",
       "b": "ead",
       "altA": "sh",
       "altB": "eep"
      },
      {
       "word": "spread",
       "a": "spr",
       "b": "ead",
       "altA": "str",
       "altB": "eam"
      },
      {
       "word": "deaf",
       "a": "d",
       "b": "eaf",
       "altA": "l",
       "altB": "eet"
      }
     ],
     "chains": [
      [
       "threat",
       "thread",
       "tread",
       "bread"
      ],
      [
       "wealth",
       "health"
      ]
     ],
     "bins": [
      {
       "id": "bread",
       "label": "ea: bread"
      },
      {
       "id": "leaf",
       "label": "ea: leaf"
      }
     ],
     "sortPrompt": "Read the word. Does ea sound like bread or like leaf?",
     "sort": [
      {
       "word": "bread",
       "bin": "bread"
      },
      {
       "word": "leaf",
       "bin": "leaf"
      },
      {
       "word": "head",
       "bin": "bread"
      },
      {
       "word": "team",
       "bin": "leaf"
      },
      {
       "word": "thread",
       "bin": "bread"
      },
      {
       "word": "beach",
       "bin": "leaf"
      },
      {
       "word": "sweat",
       "bin": "bread"
      },
      {
       "word": "meat",
       "bin": "leaf"
      },
      {
       "word": "spread",
       "bin": "bread"
      },
      {
       "word": "dream",
       "bin": "leaf"
      }
     ],
     "fishLabel": "has the sound in bread",
     "fishYes": [
      "bread",
      "head",
      "thread",
      "spread",
      "sweat",
      "breath"
     ],
     "fishNo": [
      "braid",
      "heed",
      "three",
      "spray",
      "sweet",
      "bead"
     ],
     "sentences": [
      {
       "text": "Frill has a red sweater.",
       "words": [
        "Frill",
        "has",
        "a",
        "red",
        "sweater."
       ]
      },
      {
       "text": "Zip has bread and jam.",
       "words": [
        "Zip",
        "has",
        "bread",
        "and",
        "jam."
       ]
      },
      {
       "text": "A feather fell on his head.",
       "words": [
        "A",
        "feather",
        "fell",
        "on",
        "his",
        "head."
       ]
      },
      {
       "text": "Frill has a spool of thread.",
       "words": [
        "Frill",
        "has",
        "a",
        "spool",
        "of",
        "thread."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "bread": "img/u14pics/bread.webp",
      "head": "img/u14pics/head.webp",
      "feather": "img/u14pics/feather.webp",
      "sweater": "img/u14pics/sweater.webp",
      "thread": "img/u14pics/thread.webp",
      "breakfast": "img/u14pics/breakfast.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u14/u142/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u14/u142/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u14/u142/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u14/u142/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u14/u142/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u14/u142/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u14/u142/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u14/u142/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u14/u142/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the team",
       "href": "#/u14/u142/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u14/u142/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u14/u142/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u14/u142/check"
      }
     ],
     "story": [
      {
       "text": "Zip got up at dawn to bake bread for breakfast. Frill had on her red sweater.",
       "words": [
        "Zip",
        "got",
        "up",
        "at",
        "dawn",
        "to",
        "bake",
        "bread",
        "for",
        "breakfast.",
        "Frill",
        "had",
        "on",
        "her",
        "red",
        "sweater."
       ],
       "img": "img/u142_p01.webp",
       "audio": "audio/u142_s_1.mp3"
      },
      {
       "text": "Zip read the steps. \"Add a pinch of yeast.\" Zip put in the full bag instead.",
       "words": [
        "Zip",
        "read",
        "the",
        "steps.",
        "\"Add",
        "a",
        "pinch",
        "of",
        "yeast.\"",
        "Zip",
        "put",
        "in",
        "the",
        "full",
        "bag",
        "instead."
       ],
       "img": "img/u142_p02.webp",
       "audio": "audio/u142_s_2.mp3"
      },
      {
       "text": "The bread got big. Then it got bigger. Then it was as big as a tent!",
       "words": [
        "The",
        "bread",
        "got",
        "big.",
        "Then",
        "it",
        "got",
        "bigger.",
        "Then",
        "it",
        "was",
        "as",
        "big",
        "as",
        "a",
        "tent!"
       ],
       "img": "img/u142_p03.webp",
       "audio": "audio/u142_s_3.mp3"
      },
      {
       "text": "The bread spread across the deck. Zip was stuck with bread on his head.",
       "words": [
        "The",
        "bread",
        "spread",
        "across",
        "the",
        "deck.",
        "Zip",
        "was",
        "stuck",
        "with",
        "bread",
        "on",
        "his",
        "head."
       ],
       "img": "img/u142_p04.webp",
       "audio": "audio/u142_s_4.mp3"
      },
      {
       "text": "Frill got a long thread. She cut the bread with the thread. Snip, snip!",
       "words": [
        "Frill",
        "got",
        "a",
        "long",
        "thread.",
        "She",
        "cut",
        "the",
        "bread",
        "with",
        "the",
        "thread.",
        "Snip,",
        "snip!"
       ],
       "img": "img/u142_p05.webp",
       "audio": "audio/u142_s_5.mp3"
      },
      {
       "text": "They ate bread for breakfast, lunch, and dinner. \"Next time,\" said Frill, \"I will read the steps.\"",
       "words": [
        "They",
        "ate",
        "bread",
        "for",
        "breakfast,",
        "lunch,",
        "and",
        "dinner.",
        "\"Next",
        "time,\"",
        "said",
        "Frill,",
        "\"I",
        "will",
        "read",
        "the",
        "steps.\""
       ],
       "img": "img/u142_p06.webp",
       "audio": "audio/u142_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "14": {
     "unit": 14,
     "name": "The au Sounds",
     "sounds": "au · aw · augh · ea",
     "shape": "bell",
     "bellImg": "img/u14-bell.webp",
     "opening": "img/u14-cheer.webp",
     "wide": "img/u14-trail-wide.webp",
     "phone": "img/u14-trail-phone.webp",
     "cheer": "img/u14-cheer.webp",
     "cheerPhone": "img/u14-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#f08a1c"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the au sounds"
     },
     "intro": "Unit 14. The au Sounds. Tap a lesson.",
     "wideP": [
      [
       5,
       90
      ],
      [
       12,
       72
      ],
      [
       19,
       90
      ],
      [
       27,
       70
      ],
      [
       34,
       88
      ],
      [
       42,
       66
      ],
      [
       49,
       84
      ],
      [
       57,
       62
      ],
      [
       64,
       78
      ],
      [
       70,
       52
      ]
     ],
     "phoneP": [
      [
       12,
       94
      ],
      [
       32,
       92
      ],
      [
       23,
       81
      ],
      [
       42,
       79
      ],
      [
       33,
       68
      ],
      [
       53,
       66
      ],
      [
       44,
       55
      ],
      [
       64,
       53
      ],
      [
       55,
       42
      ],
      [
       54,
       28
      ]
     ],
     "frillPhone": [
      70,
      10,
      96,
      32
     ],
     "frillWide": [
      76,
      38,
      92,
      82
     ],
     "bell": "#f08a1c",
     "bellDark": "#a4560a",
     "bellSoft": "#fde8d0",
     "bellName": "orange",
     "trail": "saw",
     "openingAlt": "Zip and Frill cheer under two orange bells in a big banyan tree on a windy clifftop meadow over the sea, with a kite and a hawk in the golden sky."
    }
   },
   "songs": {
    "u141": {
     "src": null,
     "cutEnd": null,
     "title": "The Hawk Who Could Draw",
     "cover": {
      "src": "img/u141-song-cover.jpg",
      "alt": "A hawk in a straw hat drawing a fawn on a sketch pad, with a real fawn laughing beside her"
     },
     "letters": [],
     "pics": {
      "hawk": {
       "src": "img/u14pics/hawk.webp",
       "alt": "hawk"
      },
      "straw": {
       "src": "img/u14pics/straw.webp",
       "alt": "straw"
      },
      "claw": {
       "src": "img/u14pics/claw.webp",
       "alt": "claw"
      },
      "fawn": {
       "src": "img/u14pics/fawn.webp",
       "alt": "fawn"
      },
      "yawn": {
       "src": "img/u14pics/yawn.webp",
       "alt": "yawn"
      },
      "shawl": {
       "src": "img/u14pics/shawl.webp",
       "alt": "shawl"
      }
     },
     "lyrics": [
      {
       "text": "/aw/, /aw/, a-w, a-u, a-u-g-h! (/aw/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Saw, paw, haul, caught! (/aw/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A hawk in a straw hat sat on the lawn, (Squawk!)",
       "at": 8,
       "pics": [
        "hawk",
        "straw"
       ]
      },
      {
       "text": "She drew with her claw from dusk until dawn, (Scratch!)",
       "at": 12,
       "pics": [
        "claw"
       ]
      },
      {
       "text": "She drew a big fawn, then she gave a big yawn, (Yawn!)",
       "at": 16,
       "pics": [
        "fawn",
        "yawn"
       ]
      },
      {
       "text": "She got caught in her shawl and fell flat on the lawn! (Oops!)",
       "at": 20,
       "pics": [
        "shawl"
       ]
      },
      {
       "text": "/aw/, /aw/, a-w, a-u, a-u-g-h! (/aw/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Claw, straw, fault, taught! (/aw/!)",
       "at": 28,
       "pics": [
        "claw",
        "straw"
       ]
      }
     ],
     marks: FM([
      "augh",
      "aw",
      "au"
     ])
    },
    "u142": {
     "src": null,
     "cutEnd": null,
     "title": "Bread on My Head",
     "cover": {
      "src": "img/u142-song-cover.jpg",
      "alt": "Zip in a red sweater in bed with a giant loaf of bread tied on his head with thread and a feather"
     },
     "letters": [],
     "pics": {
      "bread": {
       "src": "img/u14pics/bread.webp",
       "alt": "bread"
      },
      "head": {
       "src": "img/u14pics/head.webp",
       "alt": "head"
      },
      "thread": {
       "src": "img/u14pics/thread.webp",
       "alt": "thread"
      },
      "feather": {
       "src": "img/u14pics/feather.webp",
       "alt": "feather"
      },
      "sweater": {
       "src": "img/u14pics/sweater.webp",
       "alt": "sweater"
      },
      "breakfast": {
       "src": "img/u14pics/breakfast.webp",
       "alt": "breakfast"
      }
     },
     "lyrics": [
      {
       "text": "/e/, /e/, e-a says /e/! (/e/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Bread, head, thread, spread! (/e/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "I baked a big bread and it grew and it spread, (Puff!)",
       "at": 8,
       "pics": [
        "bread"
       ]
      },
      {
       "text": "It rose up so high that it sat on my head! (Bonk!)",
       "at": 12,
       "pics": [
        "head"
       ]
      },
      {
       "text": "I tied it with thread and a feather instead, (Swish!)",
       "at": 16,
       "pics": [
        "thread",
        "feather"
       ]
      },
      {
       "text": "So I sleep in my sweater with bread on my head! (Snore!)",
       "at": 20,
       "pics": [
        "sweater"
       ]
      },
      {
       "text": "/e/, /e/, e-a says /e/! (/e/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Feather, sweater, breakfast, bread! (/e/!)",
       "at": 28,
       "pics": [
        "feather",
        "sweater",
        "breakfast",
        "bread"
       ]
      }
     ],
     marks: FM([
      "ea"
     ])
    }
   },
   "kind": {
    "u141": "ending",
    "u142": "ending"
   },
   "ask": {
    "u141": [
     {
      "q": "What took the hat?",
      "line": "A hawk saw the hat. Swoop! The hawk caught it in its claws.",
      "choices": [
       "hawk",
       "fawn",
       "saw"
      ],
      "answer": "hawk"
     },
     {
      "q": "What did Frill make the fake hawk from?",
      "line": "Frill made a fake hawk from straw and an old shawl.",
      "choices": [
       "straw",
       "claw",
       "paw"
      ],
      "answer": "straw"
     }
    ],
    "u142": [
     {
      "q": "What did Zip bake?",
      "line": "Zip got up at dawn to bake bread for breakfast.",
      "choices": [
       "bread",
       "feather",
       "thread"
      ],
      "answer": "bread"
     },
     {
      "q": "What did Frill cut the bread with?",
      "line": "She cut the bread with the thread.",
      "choices": [
       "thread",
       "feather",
       "sweater"
      ],
      "answer": "thread"
     }
    ]
   },
   "review": "#/u14/review"
  });
})();
