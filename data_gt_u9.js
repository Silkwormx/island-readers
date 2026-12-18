/* Unit 9 Bossy R (9.1 ar, 9.2 or/ore, 9.3 er, 9.4 ir/ur/er) on the Unit 1 gem trail (IR-30, Dec 2026). Loaded before js/gemtrail.js. Stories and pictures are the existing Unit 9 ones (audio/u9N_s_*.mp3). The older Unit 9 games (#/u9/u91/more ...) stay as extra practice. */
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
    "9": {
     "name": "Bossy R",
     "sounds": "ar · or · er · ir · ur"
    }
   },
   "lessons": [
    {
     "key": "u91",
     "sentencePics": {
      "The car is in the yard.": "img/sentpics/u91_car.webp",
      "A shark swims in the dark.": "img/sentpics/u91_shark.webp",
      "Four stars are far.": "img/u91_p03.webp"
     },
     "n": "9.1",
     "unit": 9,
     "name": "ar",
     "cardTitle": "ar",
     "storyTitle": "A Jar of Stars",
     "blurb": "UFLI r-controlled ar: the bossy r changes the a.",
     "routine": {
      "songName": "Sing and hear ar"
     },
     "stopNames": {
      "meet": "Meet ar"
     },
     "focus": [
      "ar"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ar",
     "keyword": "car, star",
     "meet": [
      {
       "who": "zip",
       "audio": "u9g_p_u91_m1",
       "word": "car",
       "mouth": "foundation/img/mouths/mouth_a.jpg",
       "chips": [
        "cat",
        "car"
       ],
       "sayWords": ["cat", "car"],
       "cap": "Cat, car. The bossy r changes the a.",
       "text": "In car, the r is bossy. It changes the sound of the a."
      },
      {
       "who": "frill",
       "audio": "u9g_p_u91_m2",
       "big": "ar",
       "mouth": "foundation/img/mouths/mouth_a.jpg",
       "chips": [
        "car",
        "jar",
        "star",
        "far"
       ],
       "sayWords": ["car", "jar", "star", "far"],
       "cap": "Open wide, like at the doctor.",
       "text": "Open your mouth wide, like at the doctor. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u9g_p_u91_m3",
       "word": "farm",
       "chips": [
        "farm",
        "barn",
        "yarn",
        "cart"
       ],
       "sayWords": ["farm", "barn", "yarn", "cart"],
       "cap": "Read each word with me.",
       "text": "Read the words with me."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ar/?",
       "label": "/ar/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "jar",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "park",
         "answer": "yes"
        },
        {
         "word": "pack",
         "answer": "no"
        },
        {
         "word": "barn",
         "answer": "yes"
        },
        {
         "word": "bag",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/ar.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ar/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "car": "img/u9pics/car.webp",
        "star": "img/u9pics/star.webp",
        "barn": "img/u9pics/barn.webp",
        "shark": "img/u9pics/shark.webp",
        "jar": "img/u9pics/jar.webp",
        "cart": "img/u9pics/cart.webp",
        "tent": "img/u2pics/tent.webp",
        "bath": "img/u3pics/bath.webp",
        "mop": "img/u1pics/mop.webp",
        "crab": "img/u2pics/crab.webp",
        "nest": "img/u2pics/nest.webp",
        "duck": "img/u3pics/duck.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
        "flag": "img/u2pics/flag.webp"
       },
       "rounds": [
        {
         "answer": "shark",
         "say": [
          "audio/snd/ar.mp3"
         ],
         "choices": [
          "shark",
          "tent",
          "bath"
         ],
         "label": "/ar/"
        },
        {
         "answer": "star",
         "say": [
          "audio/snd/ar.mp3"
         ],
         "choices": [
          "star",
          "mop",
          "crab"
         ],
         "label": "/ar/"
        },
        {
         "answer": "barn",
         "say": [
          "audio/snd/ar.mp3"
         ],
         "choices": [
          "barn",
          "nest",
          "duck"
         ],
         "label": "/ar/"
        },
        {
         "answer": "cart",
         "say": [
          "audio/snd/ar.mp3"
         ],
         "choices": [
          "cart",
          "doll",
          "frog"
         ],
         "label": "/ar/"
        },
        {
         "answer": "jar",
         "say": [
          "audio/snd/ar.mp3"
         ],
         "choices": [
          "jar",
          "belt",
          "flag"
         ],
         "label": "/ar/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "car",
       "choices": [
        "car",
        "cat",
        "cap"
       ]
      },
      {
       "word": "jar",
       "choices": [
        "jar",
        "jam",
        "jab"
       ]
      },
      {
       "word": "park",
       "choices": [
        "park",
        "pack",
        "pat"
       ]
      },
      {
       "word": "farm",
       "choices": [
        "farm",
        "fan",
        "fit"
       ]
      },
      {
       "word": "barn",
       "choices": [
        "barn",
        "bat",
        "ban"
       ]
      }
     ],
     "bellWords": [
      "car",
      "jar",
      "star",
      "far",
      "card",
      "hard",
      "yard",
      "park",
      "bark",
      "dark",
      "shark",
      "farm"
     ],
     "build": [
      {
       "word": "car",
       "a": "c",
       "b": "ar",
       "altA": "j",
       "altB": "at"
      },
      {
       "word": "park",
       "a": "p",
       "b": "ark",
       "altA": "b",
       "altB": "ack"
      },
      {
       "word": "farm",
       "a": "f",
       "b": "arm",
       "altA": "h",
       "altB": "arn"
      },
      {
       "word": "barn",
       "a": "b",
       "b": "arn",
       "altA": "y",
       "altB": "ark"
      },
      {
       "word": "cart",
       "a": "c",
       "b": "art",
       "altA": "p",
       "altB": "ard"
      }
     ],
     "chains": [
      [
       "car",
       "jar",
       "far",
       "bar"
      ],
      [
       "park",
       "bark",
       "dark",
       "dart"
      ]
     ],
     "bins": [
      {
       "id": "ar",
       "label": "-ar"
      },
      {
       "id": "ark",
       "label": "-ark"
      },
      {
       "id": "art",
       "label": "-art"
      },
      {
       "id": "arn",
       "label": "-arn"
      }
     ],
     "sortPrompt": "Read the word. How does it end?",
     "sort": [
      {
       "word": "car",
       "bin": "ar"
      },
      {
       "word": "park",
       "bin": "ark"
      },
      {
       "word": "cart",
       "bin": "art"
      },
      {
       "word": "barn",
       "bin": "arn"
      },
      {
       "word": "jar",
       "bin": "ar"
      },
      {
       "word": "dark",
       "bin": "ark"
      },
      {
       "word": "part",
       "bin": "art"
      },
      {
       "word": "yarn",
       "bin": "arn"
      },
      {
       "word": "star",
       "bin": "ar"
      },
      {
       "word": "shark",
       "bin": "ark"
      }
     ],
     "fishLabel": "has ar",
     "fishYes": [
      "car",
      "jar",
      "park",
      "farm",
      "barn",
      "shark"
     ],
     "fishNo": [
      "cat",
      "jam",
      "pack",
      "fan",
      "bat",
      "shack"
     ],
     "sentences": [
      {
       "text": "The car is in the yard.",
       "words": [
        "The",
        "car",
        "is",
        "in",
        "the",
        "yard."
       ]
      },
      {
       "text": "A shark swims in the dark.",
       "words": [
        "A",
        "shark",
        "swims",
        "in",
        "the",
        "dark."
       ]
      },
      {
       "text": "Four stars are far.",
       "words": [
        "Four",
        "stars",
        "are",
        "far."
       ]
      },
      {
       "text": "Is that your scarf?",
       "words": [
        "Is",
        "that",
        "your",
        "scarf?"
       ]
      }
     ],
     "heart": [
      {
       "w": "four"
      },
      {
       "w": "your"
      }
     ],
     "newWords": [
      "shark",
      "scarf"
     ],
     "pics": {
      "shark": "img/u9pics/shark.webp",
      "harp": "img/u9pics/harp.webp",
      "scarf": "img/u9pics/scarf.webp",
      "cart": "img/u9pics/cart.webp",
      "arm": "img/u9pics/arm.webp",
      "barn": "img/u9pics/barn.webp",
      "yarn": "img/u9pics/yarn.webp",
      "dart": "img/u9pics/dart.webp",
      "card": "img/u9pics/card.webp",
      "car": "img/u9pics/car.webp",
      "star": "img/u9pics/star.webp",
      "jar": "img/u9pics/jar.webp"
     },
     "practice": [
      {
       "id": "old91",
       "title": "More ar games",
       "href": "#/u9/u91/more"
      }
     ],
     "story": [
      {
       "text": "It is dark. Frill has a jar.",
       "words": [
        "It",
        "is",
        "dark.",
        "Frill",
        "has",
        "a",
        "jar."
       ],
       "img": "img/u91_p01.webp",
       "audio": "audio/u91_s_1.mp3"
      },
      {
       "text": "Zip and Frill run to the farm. They want to catch a star.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "run",
        "to",
        "the",
        "farm.",
        "They",
        "want",
        "to",
        "catch",
        "a",
        "star."
       ],
       "img": "img/u91_p02.webp",
       "audio": "audio/u91_s_2.mp3"
      },
      {
       "text": "Zip hops up on a cart. He cannot get a star. The stars are far.",
       "words": [
        "Zip",
        "hops",
        "up",
        "on",
        "a",
        "cart.",
        "He",
        "cannot",
        "get",
        "a",
        "star.",
        "The",
        "stars",
        "are",
        "far."
       ],
       "img": "img/u91_p03.webp",
       "audio": "audio/u91_s_3.mp3"
      },
      {
       "text": "Then a bug lands on Frill’s arm. Its back end is lit like a star!",
       "words": [
        "Then",
        "a",
        "bug",
        "lands",
        "on",
        "Frill’s",
        "arm.",
        "Its",
        "back",
        "end",
        "is",
        "lit",
        "like",
        "a",
        "star!"
       ],
       "img": "img/u91_p04.webp",
       "audio": "audio/u91_s_4.mp3"
      },
      {
       "text": "Four star bugs land on the cart. Lots of star bugs fill the jar.",
       "words": [
        "Four",
        "star",
        "bugs",
        "land",
        "on",
        "the",
        "cart.",
        "Lots",
        "of",
        "star",
        "bugs",
        "fill",
        "the",
        "jar."
       ],
       "img": "img/u91_p05.webp",
       "audio": "audio/u91_s_5.mp3"
      },
      {
       "text": "Frill lets the bugs go. They zip up into the dark. That is your jar of stars!",
       "words": [
        "Frill",
        "lets",
        "the",
        "bugs",
        "go.",
        "They",
        "zip",
        "up",
        "into",
        "the",
        "dark.",
        "That",
        "is",
        "your",
        "jar",
        "of",
        "stars!"
       ],
       "img": "img/u91_p06.webp",
       "audio": "audio/u91_s_6.mp3"
      }
     ]
    },
    {
     "key": "u92",
     "sentencePics": {
      "Frill put a torch on the porch.": "img/u92n_p01.webp",
      "At sunset, a storm hit the shore.": "img/u92n_p02.webp",
      "But a snort came from the fort!": "img/u92n_p03.webp",
      "Mort is the boss of the fort.": "img/u92n_p06.webp"
     },
     "n": "9.2",
     "unit": 9,
     "name": "or, ore",
     "cardTitle": "or, ore",
     "storyTitle": "The Fort and the Snort",
     "blurb": "UFLI r-controlled or and ore: the bossy r changes the o.",
     "routine": {
      "songName": "Sing and hear or and ore"
     },
     "stopNames": {
      "meet": "Meet or and ore"
     },
     "focus": [
      "ore",
      "or"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "or, ore",
     "keyword": "corn, store",
     "meet": [
      {
       "who": "zip",
       "audio": "u9g_p_u92_m1",
       "word": "corn",
       "chips": [
        "cot",
        "corn"
       ],
       "sayWords": ["cot", "corn"],
       "cap": "Cot, corn. The bossy r changes the o.",
       "text": "The r is bossy again. It changes the sound of the o."
      },
      {
       "who": "frill",
       "audio": "u9g_p_u92_m2",
       "big": "or",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "corn",
        "fork",
        "horn",
        "storm"
       ],
       "sayWords": ["corn", "fork", "horn", "storm"],
       "cap": "Make your mouth round.",
       "text": "Make your mouth round. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u9g_p_u92_m3",
       "word": "more",
       "chips": [
        "more",
        "store",
        "shore",
        "snore"
       ],
       "sayWords": ["more", "store", "shore", "snore"],
       "cap": "ore says the same sound. The e is silent.",
       "text": "O r e says the same sound as o r. The e at the end is silent."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /or/?",
       "label": "/or/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "fork",
         "answer": "yes"
        },
        {
         "word": "fog",
         "answer": "no"
        },
        {
         "word": "horn",
         "answer": "yes"
        },
        {
         "word": "hog",
         "answer": "no"
        },
        {
         "word": "store",
         "answer": "yes"
        },
        {
         "word": "sock",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/or.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /or/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "corn": "img/u9pics/corn.webp",
        "horn": "img/u9pics/horn.webp",
        "fork": "img/u9pics/fork.webp",
        "fort": "img/u9pics/fort.webp",
        "torch": "img/u9pics/torch.webp",
        "storm": "img/u9pics/storm.webp",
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
         "answer": "storm",
         "say": [
          "audio/snd/or.mp3"
         ],
         "choices": [
          "storm",
          "lamp",
          "shell"
         ],
         "label": "/or/"
        },
        {
         "answer": "fork",
         "say": [
          "audio/snd/or.mp3"
         ],
         "choices": [
          "fork",
          "pig",
          "drum"
         ],
         "label": "/or/"
        },
        {
         "answer": "torch",
         "say": [
          "audio/snd/or.mp3"
         ],
         "choices": [
          "torch",
          "gift",
          "sock"
         ],
         "label": "/or/"
        },
        {
         "answer": "horn",
         "say": [
          "audio/snd/or.mp3"
         ],
         "choices": [
          "horn",
          "bell",
          "crib"
         ],
         "label": "/or/"
        },
        {
         "answer": "fort",
         "say": [
          "audio/snd/or.mp3"
         ],
         "choices": [
          "fort",
          "mask",
          "cat"
         ],
         "label": "/or/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "corn",
       "choices": [
        "corn",
        "cot",
        "card"
       ]
      },
      {
       "word": "fork",
       "choices": [
        "fork",
        "fox",
        "fog"
       ]
      },
      {
       "word": "storm",
       "choices": [
        "storm",
        "stop",
        "start"
       ]
      },
      {
       "word": "more",
       "choices": [
        "more",
        "mop",
        "mole"
       ]
      },
      {
       "word": "shore",
       "choices": [
        "shore",
        "shot",
        "shark"
       ]
      }
     ],
     "bellWords": [
      "for",
      "or",
      "corn",
      "horn",
      "born",
      "fork",
      "cork",
      "fort",
      "sort",
      "short",
      "storm",
      "porch"
     ],
     "build": [
      {
       "word": "corn",
       "a": "c",
       "b": "orn",
       "altA": "f",
       "altB": "ork"
      },
      {
       "word": "fork",
       "a": "f",
       "b": "ork",
       "altA": "h",
       "altB": "ort"
      },
      {
       "word": "horn",
       "a": "h",
       "b": "orn",
       "altA": "st",
       "altB": "arm"
      },
      {
       "word": "storm",
       "a": "st",
       "b": "orm",
       "altA": "sh",
       "altB": "ore"
      },
      {
       "word": "more",
       "a": "m",
       "b": "ore",
       "altA": "c",
       "altB": "orn"
      }
     ],
     "chains": [
      [
       "corn",
       "horn",
       "born",
       "torn"
      ],
      [
       "more",
       "core",
       "sore",
       "tore"
      ]
     ],
     "bins": [
      {
       "id": "ar",
       "label": "ar"
      },
      {
       "id": "or",
       "label": "or"
      },
      {
       "id": "ore",
       "label": "ore"
      }
     ],
     "sortPrompt": "Read the word. Is it ar, or, or ore?",
     "sort": [
      {
       "word": "car",
       "bin": "ar"
      },
      {
       "word": "corn",
       "bin": "or"
      },
      {
       "word": "more",
       "bin": "ore"
      },
      {
       "word": "farm",
       "bin": "ar"
      },
      {
       "word": "fork",
       "bin": "or"
      },
      {
       "word": "store",
       "bin": "ore"
      },
      {
       "word": "park",
       "bin": "ar"
      },
      {
       "word": "storm",
       "bin": "or"
      },
      {
       "word": "shore",
       "bin": "ore"
      },
      {
       "word": "horn",
       "bin": "or"
      }
     ],
     "fishLabel": "has or, or ore",
     "fishYes": [
      "corn",
      "fork",
      "horn",
      "storm",
      "more",
      "shore"
     ],
     "fishNo": [
      "card",
      "farm",
      "harm",
      "star",
      "mop",
      "shot"
     ],
     "sentences": [
      {
       "text": "Frill put a torch on the porch.",
       "words": [
        "Frill",
        "put",
        "a",
        "torch",
        "on",
        "the",
        "porch."
       ]
      },
      {
       "text": "At sunset, a storm hit the shore.",
       "words": [
        "At",
        "sunset,",
        "a",
        "storm",
        "hit",
        "the",
        "shore."
       ]
      },
      {
       "text": "But a snort came from the fort!",
       "words": [
        "But",
        "a",
        "snort",
        "came",
        "from",
        "the",
        "fort!"
       ]
      },
      {
       "text": "Mort is the boss of the fort.",
       "words": [
        "Mort",
        "is",
        "the",
        "boss",
        "of",
        "the",
        "fort."
       ]
      }
     ],
     "heart": [
      {
       "w": "does"
      },
      {
       "w": "done"
      }
     ],
     "newWords": [
      "Mort"
     ],
     "pics": {
      "corn": "img/u9pics/corn.webp",
      "horn": "img/u9pics/horn.webp",
      "fork": "img/u9pics/fork.webp",
      "fort": "img/u9pics/fort.webp",
      "torch": "img/u9pics/torch.webp",
      "storm": "img/u9pics/storm.webp",
      "cork": "img/u9pics/cork.webp",
      "thorn": "img/u9pics/thorn.webp",
      "core": "img/u9pics/core.webp"
     },
     "practice": [
      {
       "id": "old92",
       "title": "More or, ore games",
       "href": "#/u9/u92/more"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill made a fort on the shore. Frill put a torch on the porch.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "made",
        "a",
        "fort",
        "on",
        "the",
        "shore.",
        "Frill",
        "put",
        "a",
        "torch",
        "on",
        "the",
        "porch."
       ],
       "img": "img/u92n_p01.webp",
       "audio": "audio/u92n_s_1.mp3"
      },
      {
       "text": "At sunset, a storm hit the shore. Zip and Frill ran for the fort with a sack of corn.",
       "words": [
        "At",
        "sunset,",
        "a",
        "storm",
        "hit",
        "the",
        "shore.",
        "Zip",
        "and",
        "Frill",
        "ran",
        "for",
        "the",
        "fort",
        "with",
        "a",
        "sack",
        "of",
        "corn."
       ],
       "img": "img/u92n_p02.webp",
       "audio": "audio/u92n_s_2.mp3"
      },
      {
       "text": "But a snort came from the fort!",
       "words": [
        "But",
        "a",
        "snort",
        "came",
        "from",
        "the",
        "fort!"
       ],
       "img": "img/u92n_p03.webp",
       "audio": "audio/u92n_s_3.mp3"
      },
      {
       "text": "Zip held up the torch. \"Is it a shark with horns?\" he said.",
       "words": [
        "Zip",
        "held",
        "up",
        "the",
        "torch.",
        "\"Is",
        "it",
        "a",
        "shark",
        "with",
        "horns?\"",
        "he",
        "said."
       ],
       "img": "img/u92n_p04.webp",
       "audio": "audio/u92n_s_4.mp3"
      },
      {
       "text": "It was a short dog named Mort. He had his nose in the corn.",
       "words": [
        "It",
        "was",
        "a",
        "short",
        "dog",
        "named",
        "Mort.",
        "He",
        "had",
        "his",
        "nose",
        "in",
        "the",
        "corn."
       ],
       "img": "img/u92n_p05.webp",
       "audio": "audio/u92n_s_5.mp3"
      },
      {
       "text": "The storm is done. Does Mort want to go? Nope. Mort is the boss of the fort.",
       "words": [
        "The",
        "storm",
        "is",
        "done.",
        "Does",
        "Mort",
        "want",
        "to",
        "go?",
        "Nope.",
        "Mort",
        "is",
        "the",
        "boss",
        "of",
        "the",
        "fort."
       ],
       "img": "img/u92n_p06.webp",
       "audio": "audio/u92n_s_6.mp3"
      }
     ]
    },
    {
     "key": "u93",
     "sentencePics": {
      "Her sister sent a letter.": "img/u93_p02.webp",
      "The other hen can perch on the fern.": "img/sentpics/u93_hen.webp",
      "Her mother has a red hammer.": "img/sentpics/u93_hammer.webp",
      "We had butter at dinner.": "img/u93_p05.webp"
     },
     "n": "9.3",
     "unit": 9,
     "name": "er",
     "cardTitle": "er",
     "storyTitle": "Fern’s Letter",
     "blurb": "UFLI r-controlled er: the bossy r changes the e.",
     "routine": {
      "songName": "Sing and hear er"
     },
     "stopNames": {
      "meet": "Meet er"
     },
     "focus": [
      "er"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "er",
     "keyword": "her, fern",
     "meet": [
      {
       "who": "zip",
       "audio": "u9g_p_u93_m1",
       "word": "her",
       "chips": [
        "he",
        "her"
       ],
       "sayWords": ["he", "her"],
       "cap": "He, her. The bossy r changes the e.",
       "text": "The r is bossy again. It changes the sound of the e."
      },
      {
       "who": "frill",
       "audio": "u9g_p_u93_m2",
       "big": "er",
       "mouth": "foundation/img/mouths/mouth_r.jpg",
       "chips": [
        "her",
        "fern",
        "herd",
        "perch"
       ],
       "sayWords": ["her", "fern", "herd", "perch"],
       "cap": "Curl your tongue back a little.",
       "text": "Curl your tongue back a little. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u9g_p_u93_m3",
       "word": "sister",
       "chips": [
        "sister",
        "letter",
        "butter",
        "hammer"
       ],
       "sayWords": ["sister", "letter", "butter", "hammer"],
       "cap": "At the end of a word, er is very common.",
       "text": "At the end of a word, e r is very common."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /er/?",
       "label": "/er/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "fern",
         "answer": "yes"
        },
        {
         "word": "hen",
         "answer": "no"
        },
        {
         "word": "letter",
         "answer": "yes"
        },
        {
         "word": "lemon",
         "answer": "no"
        },
        {
         "word": "hammer",
         "answer": "yes"
        },
        {
         "word": "basket",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/er.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /er/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "fern": "img/u9pics/fern.webp",
        "letter": "img/u9pics/letter.webp",
        "hammer": "img/u9pics/hammer.webp",
        "ladder": "img/u9pics/ladder.webp",
        "butter": "img/u9pics/butter.webp",
        "zipper": "img/u9pics/zipper.webp",
        "nest": "img/u2pics/nest.webp",
        "duck": "img/u3pics/duck.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
        "clock": "img/u3pics/clock.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp",
        "cap": "img/u1pics/cap.webp"
       },
       "rounds": [
        {
         "answer": "letter",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "letter",
          "nest",
          "duck"
         ],
         "label": "/er/"
        },
        {
         "answer": "zipper",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "zipper",
          "doll",
          "frog"
         ],
         "label": "/er/"
        },
        {
         "answer": "hammer",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "hammer",
          "belt",
          "clock"
         ],
         "label": "/er/"
        },
        {
         "answer": "butter",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "butter",
          "flag",
          "dress"
         ],
         "label": "/er/"
        },
        {
         "answer": "ladder",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "ladder",
          "fish",
          "cap"
         ],
         "label": "/er/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "her",
       "choices": [
        "her",
        "hen",
        "hem"
       ]
      },
      {
       "word": "fern",
       "choices": [
        "fern",
        "fun",
        "fan"
       ]
      },
      {
       "word": "sister",
       "choices": [
        "sister",
        "sitter",
        "silver"
       ]
      },
      {
       "word": "letter",
       "choices": [
        "letter",
        "ladder",
        "better"
       ]
      },
      {
       "word": "hammer",
       "choices": [
        "hammer",
        "helmet",
        "summer"
       ]
      }
     ],
     "bellWords": [
      "her",
      "fern",
      "herd",
      "term",
      "perch",
      "clerk",
      "jerk",
      "sister",
      "letter",
      "better",
      "butter",
      "number"
     ],
     "build": [
      {
       "word": "sister",
       "a": "sis",
       "b": "ter",
       "altA": "let",
       "altB": "tum"
      },
      {
       "word": "letter",
       "a": "let",
       "b": "ter",
       "altA": "but",
       "altB": "ton"
      },
      {
       "word": "butter",
       "a": "but",
       "b": "ter",
       "altA": "ham",
       "altB": "tin"
      },
      {
       "word": "hammer",
       "a": "ham",
       "b": "mer",
       "altA": "sum",
       "altB": "per"
      },
      {
       "word": "summer",
       "a": "sum",
       "b": "mer",
       "altA": "din",
       "altB": "mit"
      }
     ],
     "chains": [
      [
       "her",
       "herd",
       "hard",
       "card"
      ],
      [
       "better",
       "letter",
       "litter",
       "sitter"
      ]
     ],
     "bins": [
      {
       "id": "ar",
       "label": "ar"
      },
      {
       "id": "or",
       "label": "or"
      },
      {
       "id": "er",
       "label": "er"
      }
     ],
     "sortPrompt": "Read the word. Is it ar, or, or er?",
     "sort": [
      {
       "word": "her",
       "bin": "er"
      },
      {
       "word": "car",
       "bin": "ar"
      },
      {
       "word": "corn",
       "bin": "or"
      },
      {
       "word": "fern",
       "bin": "er"
      },
      {
       "word": "farm",
       "bin": "ar"
      },
      {
       "word": "fork",
       "bin": "or"
      },
      {
       "word": "herd",
       "bin": "er"
      },
      {
       "word": "park",
       "bin": "ar"
      },
      {
       "word": "storm",
       "bin": "or"
      },
      {
       "word": "letter",
       "bin": "er"
      }
     ],
     "fishLabel": "has er",
     "fishYes": [
      "her",
      "fern",
      "sister",
      "letter",
      "butter",
      "hammer"
     ],
     "fishNo": [
      "hen",
      "fun",
      "basket",
      "lemon",
      "button",
      "helmet"
     ],
     "sentences": [
      {
       "text": "Her sister sent a letter.",
       "words": [
        "Her",
        "sister",
        "sent",
        "a",
        "letter."
       ]
      },
      {
       "text": "The other hen can perch on the fern.",
       "words": [
        "The",
        "other",
        "hen",
        "can",
        "perch",
        "on",
        "the",
        "fern."
       ]
      },
      {
       "text": "Her mother has a red hammer.",
       "words": [
        "Her",
        "mother",
        "has",
        "a",
        "red",
        "hammer."
       ]
      },
      {
       "text": "We had butter at dinner.",
       "words": [
        "We",
        "had",
        "butter",
        "at",
        "dinner."
       ]
      }
     ],
     "heart": [
      {
       "w": "other"
      },
      {
       "w": "mother"
      }
     ],
     "newWords": [
      "Fern"
     ],
     "pics": {
      "fern": "img/u9pics/fern.webp",
      "herd": "img/u9pics/herd.webp",
      "letter": "img/u9pics/letter.webp",
      "hammer": "img/u9pics/hammer.webp",
      "ladder": "img/u9pics/ladder.webp",
      "butter": "img/u9pics/butter.webp",
      "perch": "img/u9pics/perch.webp",
      "slipper": "img/u9pics/slipper.webp",
      "zipper": "img/u9pics/zipper.webp"
     },
     "practice": [
      {
       "id": "old93",
       "title": "More er games",
       "href": "#/u9/u93/more"
      }
     ],
     "story": [
      {
       "text": "Frill has a sister. Her name is Fern.",
       "words": [
        "Frill",
        "has",
        "a",
        "sister.",
        "Her",
        "name",
        "is",
        "Fern."
       ],
       "img": "img/u93_p01.webp",
       "audio": "audio/u93_s_1.mp3"
      },
      {
       "text": "Fern sent Frill a letter.",
       "words": [
        "Fern",
        "sent",
        "Frill",
        "a",
        "letter."
       ],
       "img": "img/u93_p02.webp",
       "audio": "audio/u93_s_2.mp3"
      },
      {
       "text": "The letter said, Come for dinner at six!",
       "words": [
        "The",
        "letter",
        "said,",
        "Come",
        "for",
        "dinner",
        "at",
        "six!"
       ],
       "img": "img/u93_p03.webp",
       "audio": "audio/u93_s_3.mp3"
      },
      {
       "text": "Frill and Zip ran under the ferns and over the hill.",
       "words": [
        "Frill",
        "and",
        "Zip",
        "ran",
        "under",
        "the",
        "ferns",
        "and",
        "over",
        "the",
        "hill."
       ],
       "img": "img/u93_p04.webp",
       "audio": "audio/u93_s_4.mp3"
      },
      {
       "text": "Fern and her mother made fish and butter buns for dinner.",
       "words": [
        "Fern",
        "and",
        "her",
        "mother",
        "made",
        "fish",
        "and",
        "butter",
        "buns",
        "for",
        "dinner."
       ],
       "img": "img/u93_p05.webp",
       "audio": "audio/u93_s_5.mp3"
      },
      {
       "text": "After dinner, Fern gave them one other gift: a silver letter. It said, Come back in summer!",
       "words": [
        "After",
        "dinner,",
        "Fern",
        "gave",
        "them",
        "one",
        "other",
        "gift:",
        "a",
        "silver",
        "letter.",
        "It",
        "said,",
        "Come",
        "back",
        "in",
        "summer!"
       ],
       "img": "img/u93_p06.webp",
       "audio": "audio/u93_s_6.mp3"
      }
     ]
    },
    {
     "key": "u94",
     "sentencePics": {
      "The bird sat on a birch.": "img/u94n_p01.webp",
      "The worm hopped on a bit of bark.": "img/u94n_p03.webp",
      "A girl surfed on a wave.": "img/sentpics/u94_girl.webp",
      "Zip wants to learn from the worm.": "img/u94n_p06.webp"
     },
     "n": "9.4",
     "unit": 9,
     "name": "ir, ur, and er",
     "cardTitle": "ir, ur, and er",
     "storyTitle": "The Worm Who Could Surf",
     "blurb": "UFLI r-controlled ir, ur, er, and wor: different spellings, one sound.",
     "routine": {
      "songName": "Sing and hear ir, ur, er"
     },
     "stopNames": {
      "meet": "Meet ir, ur, er"
     },
     "focus": [
      "wor",
      "ir",
      "ur",
      "er"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ir, ur, er",
     "keyword": "bird, fur",
     "meet": [
      {
       "who": "zip",
       "audio": "u9g_p_u94_m1",
       "word": "bird",
       "mouth": "foundation/img/mouths/mouth_r.jpg",
       "chips": [
        "bid",
        "bird"
       ],
       "sayWords": ["bid", "bird"],
       "cap": "Bid, bird. Same sound as her.",
       "text": "The r is bossy again. In bird, the i makes the same sound as e r."
      },
      {
       "who": "frill",
       "audio": "u9g_p_u94_m2",
       "big": "ir ur",
       "mouth": "foundation/img/mouths/mouth_r.jpg",
       "chips": [
        "girl",
        "shirt",
        "fur",
        "burn"
       ],
       "sayWords": ["girl", "shirt", "fur", "burn"],
       "cap": "ir, ur, and er all say the same sound.",
       "text": "I r, u r, and e r all say the same sound. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u9g_p_u94_m3",
       "word": "worm",
       "chips": [
        "worm",
        "word",
        "work",
        "worst"
       ],
       "sayWords": ["worm", "word", "work", "worst"],
       "cap": "w o r says the same sound too.",
       "text": "W o r says that sound too."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /er/?",
       "label": "/er/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "girl",
         "answer": "yes"
        },
        {
         "word": "bed",
         "answer": "no"
        },
        {
         "word": "burn",
         "answer": "yes"
        },
        {
         "word": "bun",
         "answer": "no"
        },
        {
         "word": "worm",
         "answer": "yes"
        },
        {
         "word": "fan",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/er.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /er/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "bird": "img/u9pics/bird.webp",
        "girl": "img/u9pics/girl.webp",
        "shirt": "img/u9pics/shirt.webp",
        "skirt": "img/u9pics/skirt.webp",
        "worm": "img/u9pics/worm.webp",
        "church": "img/u9pics/church.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp",
        "tent": "img/u2pics/tent.webp",
        "bath": "img/u3pics/bath.webp",
        "mop": "img/u1pics/mop.webp"
       },
       "rounds": [
        {
         "answer": "worm",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "worm",
          "gift",
          "sock"
         ],
         "label": "/er/"
        },
        {
         "answer": "shirt",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "shirt",
          "bell",
          "crib"
         ],
         "label": "/er/"
        },
        {
         "answer": "church",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "church",
          "mask",
          "cat"
         ],
         "label": "/er/"
        },
        {
         "answer": "girl",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "girl",
          "plum",
          "tent"
         ],
         "label": "/er/"
        },
        {
         "answer": "bird",
         "say": [
          "audio/snd/er.mp3"
         ],
         "choices": [
          "bird",
          "bath",
          "mop"
         ],
         "label": "/er/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "bird",
       "choices": [
        "bird",
        "bid",
        "bud"
       ]
      },
      {
       "word": "girl",
       "choices": [
        "girl",
        "gill",
        "gull"
       ]
      },
      {
       "word": "shirt",
       "choices": [
        "shirt",
        "shut",
        "short"
       ]
      },
      {
       "word": "burn",
       "choices": [
        "burn",
        "bun",
        "barn"
       ]
      },
      {
       "word": "hurt",
       "choices": [
        "hurt",
        "hut",
        "hunt"
       ]
      }
     ],
     "bellWords": [
      "bird",
      "girl",
      "first",
      "shirt",
      "skirt",
      "dirt",
      "third",
      "stir",
      "twirl",
      "chirp",
      "burn",
      "turn"
     ],
     "build": [
      {
       "word": "bird",
       "a": "b",
       "b": "ird",
       "altA": "th",
       "altB": "urn"
      },
      {
       "word": "girl",
       "a": "g",
       "b": "irl",
       "altA": "c",
       "altB": "url"
      },
      {
       "word": "turn",
       "a": "t",
       "b": "urn",
       "altA": "b",
       "altB": "ird"
      },
      {
       "word": "hurt",
       "a": "h",
       "b": "urt",
       "altA": "sh",
       "altB": "irt"
      },
      {
       "word": "shirt",
       "a": "sh",
       "b": "irt",
       "altA": "sk",
       "altB": "urt"
      }
     ],
     "chains": [
      [
       "burn",
       "turn",
       "torn",
       "horn"
      ],
      [
       "shirt",
       "short",
       "sort",
       "fort"
      ]
     ],
     "bins": [
      {
       "id": "er",
       "label": "er"
      },
      {
       "id": "ir",
       "label": "ir"
      },
      {
       "id": "ur",
       "label": "ur"
      },
      {
       "id": "wor",
       "label": "wor"
      }
     ],
     "sortPrompt": "Read the word. How is the er sound spelled?",
     "sort": [
      {
       "word": "her",
       "bin": "er"
      },
      {
       "word": "bird",
       "bin": "ir"
      },
      {
       "word": "fur",
       "bin": "ur"
      },
      {
       "word": "worm",
       "bin": "wor"
      },
      {
       "word": "fern",
       "bin": "er"
      },
      {
       "word": "girl",
       "bin": "ir"
      },
      {
       "word": "burn",
       "bin": "ur"
      },
      {
       "word": "word",
       "bin": "wor"
      },
      {
       "word": "shirt",
       "bin": "ir"
      },
      {
       "word": "church",
       "bin": "ur"
      }
     ],
     "fishLabel": "has the sound in her",
     "fishYes": [
      "bird",
      "girl",
      "burn",
      "hurt",
      "worm",
      "fern"
     ],
     "fishNo": [
      "car",
      "corn",
      "bid",
      "bun",
      "hut",
      "fan"
     ],
     "sentences": [
      {
       "text": "The bird sat on a birch.",
       "words": [
        "The",
        "bird",
        "sat",
        "on",
        "a",
        "birch."
       ]
      },
      {
       "text": "The worm hopped on a bit of bark.",
       "words": [
        "The",
        "worm",
        "hopped",
        "on",
        "a",
        "bit",
        "of",
        "bark."
       ]
      },
      {
       "text": "A girl surfed on a wave.",
       "words": ["A", "girl", "surfed", "on", "a", "wave."]
      },
      {
       "text": "Zip wants to learn from the worm.",
       "words": [
        "Zip",
        "wants",
        "to",
        "learn",
        "from",
        "the",
        "worm."
       ]
      }
     ],
     "heart": [
      {
       "w": "heard"
      },
      {
       "w": "learn"
      }
     ],
     "newWords": [
      "birch"
     ],
     "pics": {
      "bird": "img/u9pics/bird.webp",
      "girl": "img/u9pics/girl.webp",
      "shirt": "img/u9pics/shirt.webp",
      "skirt": "img/u9pics/skirt.webp",
      "church": "img/u9pics/church.webp",
      "worm": "img/u9pics/worm.webp",
      "surf": "img/u9pics/surf.webp",
      "curl": "img/u9pics/curl.webp",
      "stir": "img/u9pics/stir.webp"
     },
     "practice": [
      {
       "id": "old94",
       "title": "More ir, ur, and er games",
       "href": "#/u9/u94/more"
      }
     ],
     "story": [
      {
       "text": "A bird sat on a birch. The bird wanted a worm for lunch.",
       "words": [
        "A",
        "bird",
        "sat",
        "on",
        "a",
        "birch.",
        "The",
        "bird",
        "wanted",
        "a",
        "worm",
        "for",
        "lunch."
       ],
       "img": "img/u94n_p01.webp",
       "audio": "audio/u94n_s_1.mp3"
      },
      {
       "text": "The worm heard the bird. It did not curl up. It had a plan.",
       "words": [
        "The",
        "worm",
        "heard",
        "the",
        "bird.",
        "It",
        "did",
        "not",
        "curl",
        "up.",
        "It",
        "had",
        "a",
        "plan."
       ],
       "img": "img/u94n_p02.webp",
       "audio": "audio/u94n_s_2.mp3"
      },
      {
       "text": "The worm hopped on a bit of bark and slid to the surf.",
       "words": [
        "The",
        "worm",
        "hopped",
        "on",
        "a",
        "bit",
        "of",
        "bark",
        "and",
        "slid",
        "to",
        "the",
        "surf."
       ],
       "img": "img/u94n_p03.webp",
       "audio": "audio/u94n_s_3.mp3"
      },
      {
       "text": "A big wave came. The worm got up on the bark and surfed!",
       "words": [
        "A",
        "big",
        "wave",
        "came.",
        "The",
        "worm",
        "got",
        "up",
        "on",
        "the",
        "bark",
        "and",
        "surfed!"
       ],
       "img": "img/u94n_p04.webp",
       "audio": "audio/u94n_s_4.mp3"
      },
      {
       "text": "The bird dipped in. Splash! It got wet, but no worm.",
       "words": [
        "The",
        "bird",
        "dipped",
        "in.",
        "Splash!",
        "It",
        "got",
        "wet,",
        "but",
        "no",
        "worm."
       ],
       "img": "img/u94n_p05.webp",
       "audio": "audio/u94n_s_5.mp3"
      },
      {
       "text": "\"I heard of surf dogs, but not surf worms!\" said Frill. Zip wants to learn from the worm.",
       "words": [
        "\"I",
        "heard",
        "of",
        "surf",
        "dogs,",
        "but",
        "not",
        "surf",
        "worms!\"",
        "said",
        "Frill.",
        "Zip",
        "wants",
        "to",
        "learn",
        "from",
        "the",
        "worm."
       ],
       "img": "img/u94n_p06.webp",
       "audio": "audio/u94n_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "9": {
     "unit": 9,
     "name": "Bossy R",
     "sounds": "ar · or · er · ir · ur",
     "shape": "bell",
     "bellImg": "img/u9-bell.webp",
     "opening": "img/u9-cheer.webp",
     "wide": "img/u9-trail-wide.webp",
     "phone": "img/u9-trail-phone.webp",
     "cheer": "img/u9-cheer.webp",
     "cheerPhone": "img/u9-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#8e3fc9"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet bossy r"
     },
     "intro": "Unit 9. Bossy R. Tap Start.",
     "bell": "#8e3fc9",
     "bellDark": "#5e2590",
     "bellSoft": "#efe0fa",
     "bellName": "purple",
     "openingAlt": "Zip and Frill cheer under purple bells in a big tree, with a red barn and lavender fields.",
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
     ]
    }
   },
   "songs": {
    "u91": {
     "src": null,
     "cutEnd": null,
     "title": "Shark in the Dark",
     "cover": {
      "src": "img/u91-song-cover.jpg",
      "alt": "A shark in a scarf drives a little car past a barn"
     },
     "letters": [],
     "pics": {
      "shark": {
       "src": "img/u9pics/shark.webp",
       "alt": "shark"
      },
      "car": {
       "src": "img/u9pics/car.webp",
       "alt": "car"
      },
      "jar": {
       "src": "img/u9pics/jar.webp",
       "alt": "jar"
      },
      "scarf": {
       "src": "img/u9pics/scarf.webp",
       "alt": "scarf"
      },
      "barn": {
       "src": "img/u9pics/barn.webp",
       "alt": "barn"
      },
      "star": {
       "src": "img/u9pics/star.webp",
       "alt": "star"
      },
      "cart": {
       "src": "img/u9pics/cart.webp",
       "alt": "cart"
      }
     },
     "lyrics": [
      {
       "text": "/ar/, /ar/, the bossy r! (/ar/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "It bosses the a, now it says /ar/! (/ar/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A shark in the dark hopped into a car, (Vroom!)",
       "at": 8,
       "pics": [
        "shark",
        "car"
       ]
      },
      {
       "text": "He drove to the farm with a jar and a scarf, (Honk!)",
       "at": 12,
       "pics": [
        "jar",
        "scarf"
       ]
      },
      {
       "text": "The cow in the barn said, \"Nice scarf, shark!\" (Moo!)",
       "at": 16,
       "pics": [
        "barn"
       ]
      },
      {
       "text": "They counted the stars from the back of a cart. (Twinkle!)",
       "at": 20,
       "pics": [
        "star",
        "cart"
       ]
      },
      {
       "text": "/ar/, /ar/, the bossy r! (/ar/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Car, jar, star, far! (/ar/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ar"
     ])
    },
    "u92": {
     "src": null,
     "cutEnd": null,
     "title": "The Storm Said Sorry",
     "cover": {
      "src": "img/u92-song-cover.jpg",
      "alt": "A tiny storm cloud blows over a fort and a bowl of corn"
     },
     "letters": [],
     "pics": {
      "storm": {
       "src": "img/u9pics/storm.webp",
       "alt": "storm"
      },
      "corn": {
       "src": "img/u9pics/corn.webp",
       "alt": "corn"
      },
      "fork": {
       "src": "img/u9pics/fork.webp",
       "alt": "fork"
      },
      "torch": {
       "src": "img/u9pics/torch.webp",
       "alt": "torch"
      },
      "horn": {
       "src": "img/u9pics/horn.webp",
       "alt": "horn"
      },
      "fort": {
       "src": "img/u9pics/fort.webp",
       "alt": "fort"
      }
     },
     "lyrics": [
      {
       "text": "/or/, /or/, the bossy r! (/or/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Or and ore, hear it roar! (Roar!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A storm hit the shore and the corn went flying, (Whoosh!)",
       "at": 8,
       "pics": [
        "storm",
        "corn"
       ]
      },
      {
       "text": "Frill had a fork and a torch and a horn, (Honk!)",
       "at": 12,
       "pics": [
        "fork",
        "torch",
        "horn"
       ]
      },
      {
       "text": "She built a big fort and she snored and snored! (Snore!)",
       "at": 16,
       "pics": [
        "fort"
       ]
      },
      {
       "text": "The storm said, \"Sorry, I was only a bit sore!\" (Boom!)",
       "at": 20,
       "pics": [
        "storm"
       ]
      },
      {
       "text": "/or/, /or/, the bossy r! (/or/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Corn, horn, more, shore! (/or/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ore",
      "or"
     ])
    },
    "u93": {
     "src": null,
     "cutEnd": null,
     "title": "The Butter Letter",
     "cover": {
      "src": "img/u93-song-cover.jpg",
      "alt": "A letter with a pat of butter sits by a fern and a hammer"
     },
     "letters": [],
     "pics": {
      "letter": {
       "src": "img/u9pics/letter.webp",
       "alt": "letter"
      },
      "butter": {
       "src": "img/u9pics/butter.webp",
       "alt": "butter"
      },
      "zipper": {
       "src": "img/u9pics/zipper.webp",
       "alt": "zipper"
      },
      "hammer": {
       "src": "img/u9pics/hammer.webp",
       "alt": "hammer"
      },
      "ladder": {
       "src": "img/u9pics/ladder.webp",
       "alt": "ladder"
      },
      "fern": {
       "src": "img/u9pics/fern.webp",
       "alt": "fern"
      },
      "herd": {
       "src": "img/u9pics/herd.webp",
       "alt": "herd"
      }
     },
     "lyrics": [
      {
       "text": "/er/, /er/, her, her, her! (/er/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "The bossy r is in the house! (/er/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "My sister sent a letter with a pat of butter, (Plop!)",
       "at": 8,
       "pics": [
        "letter",
        "butter"
       ]
      },
      {
       "text": "She stuck it with a zipper to a hammer on a ladder, (Zzzip!)",
       "at": 12,
       "pics": [
        "zipper",
        "hammer",
        "ladder"
       ]
      },
      {
       "text": "The fern said, \"Dinner!\" and the herd said, \"Yes!\" (Moo!)",
       "at": 16,
       "pics": [
        "fern",
        "herd"
       ]
      },
      {
       "text": "Now the letter is butter, and the butter is better! (Yum!)",
       "at": 20,
       "pics": [
        "letter",
        "butter"
       ]
      },
      {
       "text": "/er/, /er/, her, her, her! (/er/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Letter, butter, better! (/er/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "er"
     ])
    },
    "u94": {
     "src": null,
     "cutEnd": null,
     "title": "Bird, Girl, Worm",
     "cover": {
      "src": "img/u94-song-cover.jpg",
      "alt": "A bird in a shirt and a girl in a skirt look at a worm in the dirt"
     },
     "letters": [],
     "pics": {
      "bird": {
       "src": "img/u9pics/bird.webp",
       "alt": "bird"
      },
      "shirt": {
       "src": "img/u9pics/shirt.webp",
       "alt": "shirt"
      },
      "girl": {
       "src": "img/u9pics/girl.webp",
       "alt": "girl"
      },
      "skirt": {
       "src": "img/u9pics/skirt.webp",
       "alt": "skirt"
      },
      "worm": {
       "src": "img/u9pics/worm.webp",
       "alt": "worm"
      },
      "church": {
       "src": "img/u9pics/church.webp",
       "alt": "church"
      }
     },
     "lyrics": [
      {
       "text": "er, ir, ur, they all say /er/! (/er/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Different spellings, same sound, that is bossy r! (/er/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A bird in a shirt sat on top of a church, (Tweet!)",
       "at": 8,
       "pics": [
        "bird",
        "shirt",
        "church"
       ]
      },
      {
       "text": "A girl in a skirt saw a worm in the dirt, (Wiggle!)",
       "at": 12,
       "pics": [
        "girl",
        "skirt",
        "worm"
       ]
      },
      {
       "text": "The worm said, \"First, please do not squirm me!\" (Squirm!)",
       "at": 16,
       "pics": [
        "worm"
       ]
      },
      {
       "text": "So the bird shared corn, and they all went to work. (Yay!)",
       "at": 20,
       "pics": []
      },
      {
       "text": "er, ir, ur, they all say /er/! (/er/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Bird, girl, worm, first! (/er/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "wor",
      "ir",
      "ur",
      "er"
     ])
    }
   },
   "kind": {
    "u91": "ending",
    "u92": "ending",
    "u93": "ending",
    "u94": "ending"
   },
   "ask": {
    "u91": [
     {
      "q": "What did Frill have?",
      "line": "It is dark. Frill has a jar.",
      "choices": [
       "jar",
       "car",
       "cart"
      ],
      "answer": "jar"
     },
     {
      "q": "What did Zip hop up on?",
      "line": "Zip hops up on a cart.",
      "choices": [
       "cart",
       "barn",
       "car"
      ],
      "answer": "cart"
     }
    ],
    "u92": [
     {
      "q": "What did Frill put on the porch?",
      "line": "Frill put a torch on the porch.",
      "choices": [
       "torch",
       "horn",
       "fork"
      ],
      "answer": "torch"
     },
     {
      "q": "What did Mort have his nose in?",
      "line": "He had his nose in the corn.",
      "choices": [
       "corn",
       "cork",
       "core"
      ],
      "answer": "corn"
     }
    ],
    "u93": [
     {
      "q": "What did Fern send Frill?",
      "line": "Fern sent Frill a letter.",
      "choices": [
       "letter",
       "hammer",
       "butter"
      ],
      "answer": "letter"
     },
     {
      "q": "What did Fern and her mother make?",
      "line": "Fern and her mother made fish and butter buns for dinner.",
      "choices": [
       "butter",
       "ladder",
       "zipper"
      ],
      "answer": "butter"
     }
    ],
    "u94": [
     {
      "q": "Who wanted the worm for lunch?",
      "line": "The bird wanted a worm for lunch.",
      "choices": [
       "bird",
       "shark",
       "girl"
      ],
      "answer": "bird"
     },
     {
      "q": "What did the worm do on the wave?",
      "line": "The worm got up on the bark and surfed!",
      "choices": [
       "surf",
       "stir",
       "curl"
      ],
      "answer": "surf"
     }
    ]
   },
   "review": "#/u9/review"
  });
})();
