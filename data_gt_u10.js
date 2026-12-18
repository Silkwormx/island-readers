/* Unit 10 More Bossy R (10.1 air/are, 10.2 ear) on the Unit 1 gem trail (IR-30, Dec 2026). Loaded before js/gemtrail.js. Stories and pictures are the existing Unit 10 ones (audio/u10N_s_*.mp3). The older Unit 10 games (#/u10/u101/more ...) stay as extra practice. */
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
    "10": {
     "name": "More Bossy R",
     "sounds": "air · are · ear"
    }
   },
   "lessons": [
    {
     "key": "u101",
     "sentencePics": {
      "The hare is on a chair.": "img/u101n_p01.webp",
      "Zip sat on a stair.": "img/sentpics/u101_stair.webp",
      "Zip has a pair of socks.": "img/sentpics/u101_socks.webp",
      "A bear has hair.": "img/sentpics/u101_bear.webp"
     },
     "n": "10.1",
     "unit": 10,
     "name": "air, are",
     "cardTitle": "air, are",
     "storyTitle": "The Hare at the Fair",
     "blurb": "UFLI r-controlled air and are: two spellings, one sound.",
     "routine": {
      "songName": "Sing and hear air and are"
     },
     "stopNames": {
      "meet": "Meet air and are"
     },
     "focus": [
      "are",
      "air"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "air, are",
     "keyword": "chair, care",
     "meet": [
      {
       "who": "zip",
       "audio": "u10g_p_u101_m1",
       "word": "fair",
       "chips": [
        "far",
        "fair"
       ],
       "sayWords": ["far", "fair"],
       "cap": "Far, fair. The letters a i r say air.",
       "text": "In fair, the letters a i r make a new sound. It sounds like air."
      },
      {
       "who": "frill",
       "audio": "u10g_p_u101_m2",
       "big": "air",
       "mouth": "foundation/img/mouths/mouth_a.jpg",
       "chips": [
        "fair",
        "hair",
        "chair",
        "stair"
       ],
       "sayWords": ["fair", "hair", "chair", "stair"],
       "cap": "Open your mouth a little and smile.",
       "text": "Open your mouth a little and smile. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u10g_p_u101_m3",
       "word": "care",
       "chips": [
        "care",
        "share",
        "scare",
        "spare"
       ],
       "sayWords": ["care", "share", "scare", "spare"],
       "cap": "a r e says the same sound. The e is silent.",
       "text": "A r e says the same sound as a i r. The e at the end is silent."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /air/?",
       "label": "/air/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "hair",
         "answer": "yes"
        },
        {
         "word": "hat",
         "answer": "no"
        },
        {
         "word": "care",
         "answer": "yes"
        },
        {
         "word": "car",
         "answer": "no"
        },
        {
         "word": "share",
         "answer": "yes"
        },
        {
         "word": "shop",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/air.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /air/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "chair": "img/u10pics/chair.webp",
        "hair": "img/u10pics/hair.webp",
        "stair": "img/u10pics/stair.webp",
        "pair": "img/u10pics/pair.webp",
        "share": "img/u10pics/share.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp",
        "tent": "img/u2pics/tent.webp",
        "bath": "img/u3pics/bath.webp",
        "mop": "img/u1pics/mop.webp",
        "crab": "img/u2pics/crab.webp"
       },
       "rounds": [
        {
         "answer": "chair",
         "say": [
          "audio/snd/air.mp3"
         ],
         "choices": [
          "chair",
          "sock",
          "bell"
         ],
         "label": "/air/"
        },
        {
         "answer": "hair",
         "say": [
          "audio/snd/air.mp3"
         ],
         "choices": [
          "hair",
          "crib",
          "mask"
         ],
         "label": "/air/"
        },
        {
         "answer": "stair",
         "say": [
          "audio/snd/air.mp3"
         ],
         "choices": [
          "stair",
          "cat",
          "plum"
         ],
         "label": "/air/"
        },
        {
         "answer": "pair",
         "say": [
          "audio/snd/air.mp3"
         ],
         "choices": [
          "pair",
          "tent",
          "bath"
         ],
         "label": "/air/"
        },
        {
         "answer": "share",
         "say": [
          "audio/snd/air.mp3"
         ],
         "choices": [
          "share",
          "mop",
          "crab"
         ],
         "label": "/air/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "chair",
       "choices": [
        "chair",
        "chop",
        "chin"
       ]
      },
      {
       "word": "hair",
       "choices": [
        "hair",
        "harp",
        "hard"
       ]
      },
      {
       "word": "fair",
       "choices": [
        "fair",
        "farm",
        "far"
       ]
      },
      {
       "word": "pair",
       "choices": [
        "pair",
        "part",
        "park"
       ]
      },
      {
       "word": "care",
       "choices": [
        "care",
        "car",
        "core"
       ]
      }
     ],
     "bellWords": [
      "chair",
      "hair",
      "fair",
      "pair",
      "care",
      "share",
      "scare",
      "spare",
      "stair",
      "air",
      "mare",
      "rare"
     ],
     "build": [
      {
       "word": "chair",
       "a": "ch",
       "b": "air",
       "altA": "sh",
       "altB": "are"
      },
      {
       "word": "share",
       "a": "sh",
       "b": "are",
       "altA": "ch",
       "altB": "air"
      },
      {
       "word": "stair",
       "a": "st",
       "b": "air",
       "altA": "sp",
       "altB": "are"
      },
      {
       "word": "scare",
       "a": "sc",
       "b": "are",
       "altA": "st",
       "altB": "air"
      },
      {
       "word": "hair",
       "a": "h",
       "b": "air",
       "altA": "c",
       "altB": "are"
      }
     ],
     "chains": [
      [
       "fair",
       "hair",
       "pair",
       "chair"
      ],
      [
       "care",
       "dare",
       "rare",
       "mare"
      ]
     ],
     "bins": [
      {
       "id": "air",
       "label": "-air"
      },
      {
       "id": "are",
       "label": "-are"
      }
     ],
     "sortPrompt": "Read the word. Is it air or are?",
     "sort": [
      {
       "word": "fair",
       "bin": "air"
      },
      {
       "word": "care",
       "bin": "are"
      },
      {
       "word": "stair",
       "bin": "air"
      },
      {
       "word": "dare",
       "bin": "are"
      },
      {
       "word": "hair",
       "bin": "air"
      },
      {
       "word": "spare",
       "bin": "are"
      },
      {
       "word": "pair",
       "bin": "air"
      },
      {
       "word": "share",
       "bin": "are"
      },
      {
       "word": "chair",
       "bin": "air"
      },
      {
       "word": "rare",
       "bin": "are"
      }
     ],
     "fishLabel": "has air or are",
     "fishYes": [
      "chair",
      "hair",
      "fair",
      "care",
      "share",
      "scare"
     ],
     "fishNo": [
      "car",
      "star",
      "farm",
      "horn",
      "store",
      "her"
     ],
     "sentences": [
      {
       "text": "The hare is on a chair.",
       "words": ["The", "hare", "is", "on", "a", "chair."]
      },
      {
       "text": "Zip sat on a stair.",
       "words": ["Zip", "sat", "on", "a", "stair."]
      },
      {
       "text": "Zip has a pair of socks.",
       "words": ["Zip", "has", "a", "pair", "of", "socks."]
      },
      {
       "text": "A bear has hair.",
       "words": ["A", "bear", "has", "hair."]
      }
     ],
     "heart": [
      {
       "w": "wear",
       "part": "ear"
      }
     ],
     "newWords": [],
     "pics": {
      "chair": "img/u10pics/chair.webp",
      "hair": "img/u10pics/hair.webp",
      "stair": "img/u10pics/stair.webp",
      "pair": "img/u10pics/pair.webp",
      "share": "img/u10pics/share.webp"
     },
     "practice": [
      {
       "id": "old101",
       "title": "More air, are games",
       "href": "#/u10/u101/more"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill went to the fair. The chair game champ was a hare in a red cap.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "went",
        "to",
        "the",
        "fair.",
        "The",
        "chair",
        "game",
        "champ",
        "was",
        "a",
        "hare",
        "in",
        "a",
        "red",
        "cap."
       ],
       "img": "img/u101n_p01.webp",
       "audio": "audio/u101n_s_1.mp3"
      },
      {
       "text": "When the bell rang, the hare got a chair. Zip got just air. Bump!",
       "words": [
        "When",
        "the",
        "bell",
        "rang,",
        "the",
        "hare",
        "got",
        "a",
        "chair.",
        "Zip",
        "got",
        "just",
        "air.",
        "Bump!"
       ],
       "img": "img/u101n_p02.webp",
       "audio": "audio/u101n_s_2.mp3"
      },
      {
       "text": "\"That hare is fast,\" said Zip. Frill had a plan. \"We can share.\"",
       "words": [
        "\"That",
        "hare",
        "is",
        "fast,\"",
        "said",
        "Zip.",
        "Frill",
        "had",
        "a",
        "plan.",
        "\"We",
        "can",
        "share.\""
       ],
       "img": "img/u101n_p03.webp",
       "audio": "audio/u101n_s_3.mp3"
      },
      {
       "text": "The bell rang. Zip and Frill sat in one chair as a pair.",
       "words": [
        "The",
        "bell",
        "rang.",
        "Zip",
        "and",
        "Frill",
        "sat",
        "in",
        "one",
        "chair",
        "as",
        "a",
        "pair."
       ],
       "img": "img/u101n_p04.webp",
       "audio": "audio/u101n_s_4.mp3"
      },
      {
       "text": "The hare stared. \"Two in one chair? That is not fair!\"",
       "words": [
        "The",
        "hare",
        "stared.",
        "\"Two",
        "in",
        "one",
        "chair?",
        "That",
        "is",
        "not",
        "fair!\""
       ],
       "img": "img/u101n_p05.webp",
       "audio": "audio/u101n_s_5.mp3"
      },
      {
       "text": "\"It is fair if you share,\" said Frill. The hare gave Frill his red cap to wear.",
       "words": [
        "\"It",
        "is",
        "fair",
        "if",
        "you",
        "share,\"",
        "said",
        "Frill.",
        "The",
        "hare",
        "gave",
        "Frill",
        "his",
        "red",
        "cap",
        "to",
        "wear."
       ],
       "img": "img/u101n_p06.webp",
       "audio": "audio/u101n_s_6.mp3"
      }
     ]
    },
    {
     "key": "u102",
     "sentencePics": {
      "Zip did not have a beard.": "img/u102n_p01.webp",
      "A bear has a big ear.": "img/u102n_p03.webp",
      "Zip has a gear.": "img/sentpics/u102_gear.webp",
      "It is a new year.": "img/sentpics/u102_year.webp"
     },
     "n": "10.2",
     "unit": 10,
     "name": "ear",
     "cardTitle": "ear",
     "storyTitle": "The Best Beard of the Year",
     "blurb": "UFLI r-controlled ear: the sound in hear.",
     "routine": {
      "songName": "Sing and hear ear"
     },
     "stopNames": {
      "meet": "Meet ear"
     },
     "focus": [
      "ear"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ear",
     "keyword": "hear, near",
     "meet": [
      {
       "who": "zip",
       "audio": "u10g_p_u102_m1",
       "word": "hear",
       "chips": [
        "he",
        "hear"
       ],
       "sayWords": ["he", "hear"],
       "cap": "He, hear. The letters e a r say ear.",
       "text": "In hear, the letters e a r work together. It sounds like ear."
      },
      {
       "who": "frill",
       "audio": "u10g_p_u102_m2",
       "big": "ear",
       "mouth": "foundation/img/mouths/mouth_e.jpg",
       "chips": [
        "hear",
        "near",
        "year",
        "fear"
       ],
       "sayWords": ["hear", "near", "year", "fear"],
       "cap": "Smile wide, like for a photo.",
       "text": "Smile wide, like for a photo. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u10g_p_u102_m3",
       "word": "clear",
       "chips": [
        "clear",
        "gear",
        "beard",
        "dear"
       ],
       "sayWords": ["clear", "gear", "beard", "dear"],
       "cap": "Read each word with me.",
       "text": "Read the words with me."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ear/?",
       "label": "/ear/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "near",
         "answer": "yes"
        },
        {
         "word": "nap",
         "answer": "no"
        },
        {
         "word": "year",
         "answer": "yes"
        },
        {
         "word": "yell",
         "answer": "no"
        },
        {
         "word": "clear",
         "answer": "yes"
        },
        {
         "word": "clock",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/ear.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ear/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "ear": "img/u10pics/ear.webp",
        "gear": "img/u10pics/gear.webp",
        "beard": "img/u10pics/beard.webp",
        "year": "img/u10pics/year.webp",
        "clock": "img/u3pics/clock.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp",
        "sled": "img/u2pics/sled.webp",
        "lamp": "img/u2pics/lamp.webp",
        "shell": "img/u3pics/shell.webp"
       },
       "rounds": [
        {
         "answer": "gear",
         "say": [
          "audio/snd/ear.mp3"
         ],
         "choices": [
          "gear",
          "clock",
          "flag"
         ],
         "label": "/ear/"
        },
        {
         "answer": "beard",
         "say": [
          "audio/snd/ear.mp3"
         ],
         "choices": [
          "beard",
          "dress",
          "fish"
         ],
         "label": "/ear/"
        },
        {
         "answer": "year",
         "say": [
          "audio/snd/ear.mp3"
         ],
         "choices": [
          "year",
          "cap",
          "sled"
         ],
         "label": "/ear/"
        },
        {
         "answer": "ear",
         "say": [
          "audio/snd/ear.mp3"
         ],
         "choices": [
          "ear",
          "lamp",
          "shell"
         ],
         "label": "/ear/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "hear",
       "choices": [
        "hear",
        "hair",
        "her"
       ]
      },
      {
       "word": "near",
       "choices": [
        "near",
        "nap",
        "nor"
       ]
      },
      {
       "word": "year",
       "choices": [
        "year",
        "yard",
        "yell"
       ]
      },
      {
       "word": "fear",
       "choices": [
        "fear",
        "fair",
        "far"
       ]
      },
      {
       "word": "clear",
       "choices": [
        "clear",
        "chair",
        "clerk"
       ]
      }
     ],
     "bellWords": [
      "hear",
      "near",
      "year",
      "fear",
      "clear",
      "gear",
      "beard",
      "ear",
      "spear",
      "smear",
      "chair",
      "care"
     ],
     "build": [
      {
       "word": "hear",
       "a": "h",
       "b": "ear",
       "altA": "n",
       "altB": "air"
      },
      {
       "word": "near",
       "a": "n",
       "b": "ear",
       "altA": "f",
       "altB": "are"
      },
      {
       "word": "fear",
       "a": "f",
       "b": "ear",
       "altA": "g",
       "altB": "air"
      },
      {
       "word": "gear",
       "a": "g",
       "b": "ear",
       "altA": "h",
       "altB": "are"
      },
      {
       "word": "year",
       "a": "y",
       "b": "ear",
       "altA": "cl",
       "altB": "air"
      }
     ],
     "chains": [
      [
       "gear",
       "fear",
       "near",
       "hear"
      ],
      [
       "year",
       "fear",
       "gear",
       "near"
      ]
     ],
     "bins": [
      {
       "id": "ear",
       "label": "-ear"
      },
      {
       "id": "air",
       "label": "-air / -are"
      }
     ],
     "sortPrompt": "Read the word. Does it end like hear or like chair?",
     "sort": [
      {
       "word": "hear",
       "bin": "ear"
      },
      {
       "word": "chair",
       "bin": "air"
      },
      {
       "word": "clear",
       "bin": "ear"
      },
      {
       "word": "share",
       "bin": "air"
      },
      {
       "word": "near",
       "bin": "ear"
      },
      {
       "word": "fair",
       "bin": "air"
      },
      {
       "word": "year",
       "bin": "ear"
      },
      {
       "word": "care",
       "bin": "air"
      },
      {
       "word": "gear",
       "bin": "ear"
      },
      {
       "word": "spare",
       "bin": "air"
      }
     ],
     "fishLabel": "has ear as in hear",
     "fishYes": [
      "hear",
      "near",
      "year",
      "fear",
      "clear",
      "gear"
     ],
     "fishNo": [
      "chair",
      "share",
      "car",
      "star",
      "horn",
      "her"
     ],
     "sentences": [
      {
       "text": "Zip did not have a beard.",
       "words": [
        "Zip",
        "did",
        "not",
        "have",
        "a",
        "beard."
       ]
      },
      {
       "text": "A bear has a big ear.",
       "words": ["A", "bear", "has", "a", "big", "ear."]
      },
      {
       "text": "Zip has a gear.",
       "words": ["Zip", "has", "a", "gear."]
      },
      {
       "text": "It is a new year.",
       "words": ["It", "is", "a", "new", "year."]
      }
     ],
     "heart": [
      {
       "w": "bear",
       "part": "ear"
      },
      {
       "w": "pear",
       "part": "ear"
      }
     ],
     "newWords": [],
     "pics": {
      "ear": "img/u10pics/ear.webp",
      "gear": "img/u10pics/gear.webp",
      "beard": "img/u10pics/beard.webp",
      "year": "img/u10pics/year.webp"
     },
     "practice": [
      {
       "id": "old102",
       "title": "More ear games",
       "href": "#/u10/u102/more"
      }
     ],
     "story": [
      {
       "text": "It was the Best Beard of the Year contest. Zip did not have a beard.",
       "words": [
        "It",
        "was",
        "the",
        "Best",
        "Beard",
        "of",
        "the",
        "Year",
        "contest.",
        "Zip",
        "did",
        "not",
        "have",
        "a",
        "beard."
       ],
       "img": "img/u102n_p01.webp",
       "audio": "audio/u102n_s_1.mp3"
      },
      {
       "text": "\"I can fix that,\" said Frill. She stuck moss on his chin.",
       "words": [
        "\"I",
        "can",
        "fix",
        "that,\"",
        "said",
        "Frill.",
        "She",
        "stuck",
        "moss",
        "on",
        "his",
        "chin."
       ],
       "img": "img/u102n_p02.webp",
       "audio": "audio/u102n_s_2.mp3"
      },
      {
       "text": "Then a bear came near. Its beard was as big as a rug!",
       "words": [
        "Then",
        "a",
        "bear",
        "came",
        "near.",
        "Its",
        "beard",
        "was",
        "as",
        "big",
        "as",
        "a",
        "rug!"
       ],
       "img": "img/u102n_p03.webp",
       "audio": "audio/u102n_s_3.mp3"
      },
      {
       "text": "Zip had a fear. \"That bear will win,\" he said.",
       "words": [
        "Zip",
        "had",
        "a",
        "fear.",
        "\"That",
        "bear",
        "will",
        "win,\"",
        "he",
        "said."
       ],
       "img": "img/u102n_p04.webp",
       "audio": "audio/u102n_s_4.mp3"
      },
      {
       "text": "A pear fell in the beard. The bear did not mind. He ate it.",
       "words": [
        "A",
        "pear",
        "fell",
        "in",
        "the",
        "beard.",
        "The",
        "bear",
        "did",
        "not",
        "mind.",
        "He",
        "ate",
        "it."
       ],
       "img": "img/u102n_p05.webp",
       "audio": "audio/u102n_s_5.mp3"
      },
      {
       "text": "The bear got the prize. Zip clapped so hard, his moss beard fell off.",
       "words": [
        "The",
        "bear",
        "got",
        "the",
        "prize.",
        "Zip",
        "clapped",
        "so",
        "hard,",
        "his",
        "moss",
        "beard",
        "fell",
        "off."
       ],
       "img": "img/u102n_p06.webp",
       "audio": "audio/u102n_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "10": {
     "unit": 10,
     "name": "More Bossy R",
     "sounds": "air · are · ear",
     "shape": "bell",
     "bellImg": "img/u10-bell.webp",
     "opening": "img/u10-cheer.webp",
     "wide": "img/u10-trail-wide.webp",
     "phone": "img/u10-trail-phone.webp",
     "cheer": "img/u10-cheer.webp",
     "cheerPhone": "img/u10-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#e0558f"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet bossy r"
     },
     "intro": "Unit 10. More Bossy R. Tap Start.",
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
     "bell": "#e0558f",
     "bellDark": "#a82b62",
     "bellSoft": "#fbe3ee",
     "bellName": "pink",
     "openingAlt": "Zip and Frill cheer under pink bells in a big tree at a country fair, with a striped tent and a ferris wheel."
    }
   },
   "songs": {
    "u101": {
     "src": null,
     "cutEnd": null,
     "title": "The Chair in the Air",
     "cover": {
      "src": "img/u101-song-cover.jpg",
      "alt": "A red chair flies up in the air above a fair, with a pair of hair clips"
     },
     "letters": [],
     "pics": {
      "chair": {
       "src": "img/u10pics/chair.webp",
       "alt": "chair"
      },
      "hair": {
       "src": "img/u10pics/hair.webp",
       "alt": "hair"
      },
      "stair": {
       "src": "img/u10pics/stair.webp",
       "alt": "stair"
      },
      "pair": {
       "src": "img/u10pics/pair.webp",
       "alt": "pair"
      },
      "share": {
       "src": "img/u10pics/share.webp",
       "alt": "share"
      }
     },
     "lyrics": [
      {
       "text": "/air/, /air/, a-i-r and a-r-e! (/air/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Hair, fair, care, share! (/air/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A chair flew up in the air at the fair, (Whee!)",
       "at": 8,
       "pics": [
        "chair"
       ]
      },
      {
       "text": "A pair of kids said, \"Care to share a chair?\" (Ha!)",
       "at": 12,
       "pics": [
        "pair",
        "share",
        "chair"
       ]
      },
      {
       "text": "The chair said, \"No way! I am scared of the stair!\" (Gasp!)",
       "at": 16,
       "pics": [
        "stair"
       ]
      },
      {
       "text": "So it landed on the stair with a bow in its hair. (Plop!)",
       "at": 20,
       "pics": [
        "stair",
        "hair"
       ]
      },
      {
       "text": "/air/, /air/, a-i-r and a-r-e! (/air/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Care, share, stair, pair! (/air/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "air",
      "are"
     ])
    },
    "u102": {
     "src": null,
     "cutEnd": null,
     "title": "Gear in My Ear",
     "cover": {
      "src": "img/u102-song-cover.jpg",
      "alt": "A tiny gear sits in a big ear and says tick"
     },
     "letters": [],
     "pics": {
      "ear": {
       "src": "img/u10pics/ear.webp",
       "alt": "ear"
      },
      "gear": {
       "src": "img/u10pics/gear.webp",
       "alt": "gear"
      },
      "year": {
       "src": "img/u10pics/year.webp",
       "alt": "year"
      },
      "beard": {
       "src": "img/u10pics/beard.webp",
       "alt": "beard"
      }
     },
     "lyrics": [
      {
       "text": "/ear/, /ear/, hear, hear, hear! (/ear/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Near and clear and year and fear! (/ear/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A gear rolled in to my ear last year, (Tick tick!)",
       "at": 8,
       "pics": [
        "gear",
        "ear",
        "year"
       ]
      },
      {
       "text": "It went tick, tick, tick, and I could hear it clear, (Tick!)",
       "at": 12,
       "pics": [
        "gear"
       ]
      },
      {
       "text": "I had no fear, so I sneezed it out, (Achoo!)",
       "at": 16,
       "pics": [
        "ear"
       ]
      },
      {
       "text": "Now the gear is near the bell, ding, ding, clear! (Ding!)",
       "at": 20,
       "pics": [
        "gear"
       ]
      },
      {
       "text": "/ear/, /ear/, hear, hear, hear! (/ear/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Hear, near, year, gear! (/ear/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ear"
     ])
    }
   },
   "kind": {
    "u101": "ending",
    "u102": "ending"
   },
   "ask": {
    "u101": [
     {
      "q": "What did the hare get when the bell rang?",
      "line": "When the bell rang, the hare got a chair.",
      "choices": [
       "chair",
       "stair",
       "gear"
      ],
      "answer": "chair"
     },
     {
      "q": "What was Frill’s plan?",
      "line": "Frill had a plan. We can share.",
      "choices": [
       "share",
       "pair",
       "hair"
      ],
      "answer": "share"
     }
    ],
    "u102": [
     {
      "q": "What did Zip not have?",
      "line": "Zip did not have a beard.",
      "choices": [
       "beard",
       "gear",
       "ear"
      ],
      "answer": "beard"
     },
     {
      "q": "It was the Best Beard of the what?",
      "line": "It was the Best Beard of the Year contest.",
      "choices": [
       "year",
       "ear",
       "gear"
      ],
      "answer": "year"
     }
    ]
   },
   "review": "#/u10/review"
  });
})();
