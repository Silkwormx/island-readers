/* Unit 12 Long O and I Teams (12.1 oa/oe, 12.2 ow, 12.3 ie/igh) on the Unit 1 gem trail (IR-30, Dec 2026). Loaded before js/gemtrail.js. Stories and pictures are the existing Unit 12 ones (audio/u12N_s_*.mp3). The older Unit 12 games (#/u12/u121/more ...) stay as extra practice. */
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
    "12": {
     "name": "Long O and I Teams",
     "sounds": "oa · oe · ow · ie · igh"
    }
   },
   "lessons": [
    {
     "key": "u121",
     "n": "12.1",
     "unit": 12,
     "name": "oa, oe",
     "cardTitle": "oa, oe",
     "storyTitle": "Toast on the Boat",
     "blurb": "UFLI vowel teams oa and oe: they say the name of the letter o.",
     "routine": {
      "songName": "Sing and hear oa and oe"
     },
     "stopNames": {
      "meet": "Meet oa and oe"
     },
     "focus": [
      "oa",
      "oe"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "oa, oe",
     "keyword": "boat, toe",
     "meet": [
      {
       "who": "zip",
       "mode": "I do",
       "audio": "u12g_p_u121_m1",
       "word": "boat",
       "chips": [
        "bat",
        "boat"
       ],
       "cap": "Bat, boat. The team o a says its name: o.",
       "text": "I do. Bat. Boat. In boat, the letters o a are a team. They say the name of the letter o. Bat, boat."
      },
      {
       "who": "frill",
       "mode": "We do",
       "audio": "u12g_p_u121_m2",
       "big": "oa oe",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "boat",
        "toad",
        "coat",
        "soap"
       ],
       "cap": "Make your mouth round, like an o.",
       "text": "We do. Make your mouth round, like an o. Say the words with me. Boat, toad, coat, soap."
      },
      {
       "who": "zip",
       "mode": "We do",
       "audio": "u12g_p_u121_m3",
       "word": "toe",
       "chips": [
        "toe",
        "hoe",
        "goat",
        "toast"
       ],
       "cap": "oe at the end says the same sound.",
       "text": "We do. O e at the end of a word says the same sound as o a. Toe. Hoe. Goat. Toast."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ō/?",
       "label": "/ō/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "coat",
         "answer": "yes"
        },
        {
         "word": "cot",
         "answer": "no"
        },
        {
         "word": "toe",
         "answer": "yes"
        },
        {
         "word": "top",
         "answer": "no"
        },
        {
         "word": "soap",
         "answer": "yes"
        },
        {
         "word": "sock",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/long_o.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ō/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "boat": "img/u12pics/boat.webp",
        "toad": "img/u12pics/toad.webp",
        "coat": "img/u12pics/coat.webp",
        "soap": "img/u12pics/soap.webp",
        "toast": "img/u12pics/toast.webp",
        "toe": "img/u12pics/toe.webp",
        "sled": "img/u2pics/sled.webp",
        "lamp": "img/u2pics/lamp.webp",
        "shell": "img/u3pics/shell.webp",
        "pig": "img/u1pics/pig.webp",
        "drum": "img/u2pics/drum.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp"
       },
       "rounds": [
        {
         "answer": "boat",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "boat",
          "sled",
          "lamp"
         ],
         "label": "/ō/"
        },
        {
         "answer": "toad",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "toad",
          "shell",
          "pig"
         ],
         "label": "/ō/"
        },
        {
         "answer": "coat",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "coat",
          "drum",
          "gift"
         ],
         "label": "/ō/"
        },
        {
         "answer": "soap",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "soap",
          "sock",
          "bell"
         ],
         "label": "/ō/"
        },
        {
         "answer": "toast",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "toast",
          "crib",
          "mask"
         ],
         "label": "/ō/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "boat",
       "choices": [
        "boat",
        "bat",
        "bit"
       ]
      },
      {
       "word": "toad",
       "choices": [
        "toad",
        "top",
        "tap"
       ]
      },
      {
       "word": "coat",
       "choices": [
        "coat",
        "cat",
        "cot"
       ]
      },
      {
       "word": "soap",
       "choices": [
        "soap",
        "sop",
        "sip"
       ]
      },
      {
       "word": "toast",
       "choices": [
        "toast",
        "test",
        "toss"
       ]
      }
     ],
     "bellWords": [
      "boat",
      "toad",
      "coat",
      "soap",
      "toast",
      "float",
      "toe",
      "hoe",
      "road",
      "goat",
      "moat",
      "load"
     ],
     "build": [
      {
       "word": "boat",
       "a": "b",
       "b": "oat",
       "altA": "t",
       "altB": "oe"
      },
      {
       "word": "coat",
       "a": "c",
       "b": "oat",
       "altA": "g",
       "altB": "oat"
      },
      {
       "word": "toad",
       "a": "t",
       "b": "oad",
       "altA": "r",
       "altB": "oad"
      },
      {
       "word": "road",
       "a": "r",
       "b": "oad",
       "altA": "t",
       "altB": "oat"
      },
      {
       "word": "toe",
       "a": "t",
       "b": "oe",
       "altA": "h",
       "altB": "oe"
      }
     ],
     "chains": [
      [
       "boat",
       "coat",
       "goat",
       "moat"
      ],
      [
       "coal",
       "goal",
       "goat",
       "coat"
      ]
     ],
     "bins": [
      {
       "id": "oat",
       "label": "-oat"
      },
      {
       "id": "oad",
       "label": "-oad"
      },
      {
       "id": "oe",
       "label": "-oe"
      }
     ],
     "sort": [
      {
       "word": "boat",
       "bin": "oat"
      },
      {
       "word": "toad",
       "bin": "oad"
      },
      {
       "word": "toe",
       "bin": "oe"
      },
      {
       "word": "road",
       "bin": "oad"
      },
      {
       "word": "coat",
       "bin": "oat"
      },
      {
       "word": "hoe",
       "bin": "oe"
      },
      {
       "word": "goat",
       "bin": "oat"
      },
      {
       "word": "load",
       "bin": "oad"
      },
      {
       "word": "float",
       "bin": "oat"
      },
      {
       "word": "moat",
       "bin": "oat"
      }
     ],
     "fishLabel": "has oa or oe",
     "fishYes": [
      "boat",
      "toad",
      "coat",
      "soap",
      "toast",
      "toe"
     ],
     "fishNo": [
      "bat",
      "top",
      "cot",
      "hop",
      "rock",
      "dock"
     ],
     "sentences": [
      {
       "text": "Zip loads a boat with toast, a coat, and soap.",
       "words": [
        "Zip",
        "loads",
        "a",
        "boat",
        "with",
        "toast,",
        "a",
        "coat,",
        "and",
        "soap."
       ]
      },
      {
       "text": "A toad hops in and sits on the coat.",
       "words": [
        "A",
        "toad",
        "hops",
        "in",
        "and",
        "sits",
        "on",
        "the",
        "coat."
       ]
      },
      {
       "text": "The boat floats off the dock. The toad will not hop off.",
       "words": [
        "The",
        "boat",
        "floats",
        "off",
        "the",
        "dock.",
        "The",
        "toad",
        "will",
        "not",
        "hop",
        "off."
       ]
      },
      {
       "text": "The boat hits a rock. Toast drops on the toe.",
       "words": [
        "The",
        "boat",
        "hits",
        "a",
        "rock.",
        "Toast",
        "drops",
        "on",
        "the",
        "toe."
       ]
      }
     ],
     "heart": [
      {
       "w": "shoe",
       "part": "oe"
      }
     ],
     "newWords": [],
     "pics": {
      "boat": "img/u12pics/boat.webp",
      "toad": "img/u12pics/toad.webp",
      "coat": "img/u12pics/coat.webp",
      "soap": "img/u12pics/soap.webp",
      "toast": "img/u12pics/toast.webp",
      "toe": "img/u12pics/toe.webp"
     },
     "practice": [
      {
       "id": "old121",
       "title": "More oa, oe games",
       "href": "#/u12/u121/more"
      }
     ],
     "story": [
      {
       "text": "Zip loads a boat with toast, a coat, and soap.",
       "words": [
        "Zip",
        "loads",
        "a",
        "boat",
        "with",
        "toast,",
        "a",
        "coat,",
        "and",
        "soap."
       ],
       "img": "img/u121_p01.webp",
       "audio": "audio/u121_s_1.mp3"
      },
      {
       "text": "A toad hops in and sits on the coat.",
       "words": [
        "A",
        "toad",
        "hops",
        "in",
        "and",
        "sits",
        "on",
        "the",
        "coat."
       ],
       "img": "img/u121_p02.webp",
       "audio": "audio/u121_s_2.mp3"
      },
      {
       "text": "The boat floats off the dock. The toad will not hop off.",
       "words": [
        "The",
        "boat",
        "floats",
        "off",
        "the",
        "dock.",
        "The",
        "toad",
        "will",
        "not",
        "hop",
        "off."
       ],
       "img": "img/u121_p03.webp",
       "audio": "audio/u121_s_3.mp3"
      },
      {
       "text": "The boat hits a rock. Toast drops on the toe.",
       "words": [
        "The",
        "boat",
        "hits",
        "a",
        "rock.",
        "Toast",
        "drops",
        "on",
        "the",
        "toe."
       ],
       "img": "img/u121_p04.webp",
       "audio": "audio/u121_s_4.mp3"
      },
      {
       "text": "Frill has a hoe on the boat. The hoe helps them get in.",
       "words": [
        "Frill",
        "has",
        "a",
        "hoe",
        "on",
        "the",
        "boat.",
        "The",
        "hoe",
        "helps",
        "them",
        "get",
        "in."
       ],
       "img": "img/u121_p05.webp",
       "audio": "audio/u121_s_5.mp3"
      },
      {
       "text": "The toad hops to shore. Zip has a wet shoe. They eat the toast.",
       "words": [
        "The",
        "toad",
        "hops",
        "to",
        "shore.",
        "Zip",
        "has",
        "a",
        "wet",
        "shoe.",
        "They",
        "eat",
        "the",
        "toast."
       ],
       "img": "img/u121_p06.webp",
       "audio": "audio/u121_s_6.mp3"
      }
     ]
    },
    {
     "key": "u122",
     "n": "12.2",
     "unit": 12,
     "name": "ow",
     "cardTitle": "ow",
     "storyTitle": "The Low Rowboat",
     "blurb": "UFLI long o spelled ow, as in snow.",
     "routine": {
      "songName": "Sing and hear ow"
     },
     "stopNames": {
      "meet": "Meet ow"
     },
     "focus": [
      "ow"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ow as in snow",
     "keyword": "snow, row",
     "meet": [
      {
       "who": "zip",
       "mode": "I do",
       "audio": "u12g_p_u122_m1",
       "word": "low",
       "chips": [
        "lot",
        "low"
       ],
       "cap": "Lot, low. ow says the name of the letter o.",
       "text": "I do. Lot. Low. In low, the letters o w say the name of the letter o. Lot, low."
      },
      {
       "who": "frill",
       "mode": "We do",
       "audio": "u12g_p_u122_m2",
       "big": "ow",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "snow",
        "row",
        "low",
        "glow"
       ],
       "cap": "Make your mouth round, like an o.",
       "text": "We do. Make your mouth round, like an o. Say the words with me. Snow, row, low, glow."
      },
      {
       "who": "zip",
       "mode": "We do",
       "audio": "u12g_p_u122_m3",
       "word": "slow",
       "chips": [
        "slow",
        "show",
        "grow",
        "own"
       ],
       "cap": "Read each word with me.",
       "text": "We do. Read the words with me. Slow. Show. Grow. Own."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ō/?",
       "label": "/ō/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "row",
         "answer": "yes"
        },
        {
         "word": "rob",
         "answer": "no"
        },
        {
         "word": "low",
         "answer": "yes"
        },
        {
         "word": "lot",
         "answer": "no"
        },
        {
         "word": "glow",
         "answer": "yes"
        },
        {
         "word": "glad",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/long_o.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ō/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "snow": "img/u12pics/snow.webp",
        "rowboat": "img/u12pics/rowboat.webp",
        "glow": "img/u12pics/glow.webp",
        "bowl": "img/u12pics/bowl.webp",
        "pillow": "img/u12pics/pillow.webp",
        "crab": "img/u2pics/crab.webp",
        "nest": "img/u2pics/nest.webp",
        "duck": "img/u3pics/duck.webp",
        "doll": "img/u1pics/doll.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
        "clock": "img/u3pics/clock.webp",
        "flag": "img/u2pics/flag.webp",
        "dress": "img/u2pics/dress.webp",
        "fish": "img/u3pics/fish.webp"
       },
       "rounds": [
        {
         "answer": "snow",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "snow",
          "crab",
          "nest"
         ],
         "label": "/ō/"
        },
        {
         "answer": "rowboat",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "rowboat",
          "duck",
          "doll"
         ],
         "label": "/ō/"
        },
        {
         "answer": "glow",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "glow",
          "frog",
          "belt"
         ],
         "label": "/ō/"
        },
        {
         "answer": "bowl",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "bowl",
          "clock",
          "flag"
         ],
         "label": "/ō/"
        },
        {
         "answer": "pillow",
         "say": [
          "audio/snd/long_o.mp3"
         ],
         "choices": [
          "pillow",
          "dress",
          "fish"
         ],
         "label": "/ō/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "snow",
       "choices": [
        "snow",
        "snap",
        "snip"
       ]
      },
      {
       "word": "row",
       "choices": [
        "row",
        "rob",
        "rib"
       ]
      },
      {
       "word": "low",
       "choices": [
        "low",
        "lot",
        "let"
       ]
      },
      {
       "word": "slow",
       "choices": [
        "slow",
        "slip",
        "slap"
       ]
      },
      {
       "word": "glow",
       "choices": [
        "glow",
        "glad",
        "glob"
       ]
      }
     ],
     "bellWords": [
      "snow",
      "row",
      "low",
      "slow",
      "glow",
      "show",
      "grow",
      "own",
      "yellow",
      "rowboat",
      "bowl",
      "pillow"
     ],
     "build": [
      {
       "word": "snow",
       "a": "sn",
       "b": "ow",
       "altA": "r",
       "altB": "oa"
      },
      {
       "word": "row",
       "a": "r",
       "b": "ow",
       "altA": "l",
       "altB": "ow"
      },
      {
       "word": "slow",
       "a": "sl",
       "b": "ow",
       "altA": "gl",
       "altB": "ow"
      },
      {
       "word": "glow",
       "a": "gl",
       "b": "ow",
       "altA": "sh",
       "altB": "ow"
      },
      {
       "word": "show",
       "a": "sh",
       "b": "ow",
       "altA": "gr",
       "altB": "ow"
      }
     ],
     "chains": [
      [
       "row",
       "low",
       "mow",
       "tow"
      ],
      [
       "glow",
       "slow",
       "blow",
       "flow"
      ]
     ],
     "bins": [
      {
       "id": "long",
       "label": "long o"
      },
      {
       "id": "short",
       "label": "short o"
      }
     ],
     "sortPrompt": "Read the word. Is the o long or short?",
     "sort": [
      {
       "word": "snow",
       "bin": "long"
      },
      {
       "word": "pot",
       "bin": "short"
      },
      {
       "word": "boat",
       "bin": "long"
      },
      {
       "word": "hot",
       "bin": "short"
      },
      {
       "word": "row",
       "bin": "long"
      },
      {
       "word": "box",
       "bin": "short"
      },
      {
       "word": "toe",
       "bin": "long"
      },
      {
       "word": "top",
       "bin": "short"
      },
      {
       "word": "glow",
       "bin": "long"
      },
      {
       "word": "mop",
       "bin": "short"
      },
      {
       "word": "coat",
       "bin": "long"
      },
      {
       "word": "rock",
       "bin": "short"
      }
     ],
     "fishLabel": "has ow as in snow",
     "fishYes": [
      "snow",
      "row",
      "low",
      "slow",
      "glow",
      "show"
     ],
     "fishNo": [
      "boat",
      "toad",
      "coat",
      "pot",
      "hot",
      "top"
     ],
     "sentences": [
      {
       "text": "The yellow rowboat sits low in the bay.",
       "words": [
        "The",
        "yellow",
        "rowboat",
        "sits",
        "low",
        "in",
        "the",
        "bay."
       ]
      },
      {
       "text": "A hole lets the bay in. The boat is slow.",
       "words": [
        "A",
        "hole",
        "lets",
        "the",
        "bay",
        "in.",
        "The",
        "boat",
        "is",
        "slow."
       ]
      },
      {
       "text": "A yellow glow shows the hole.",
       "words": [
        "A",
        "yellow",
        "glow",
        "shows",
        "the",
        "hole."
       ]
      },
      {
       "text": "Zip and Frill row to shore. The boat stays low.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "row",
        "to",
        "shore.",
        "The",
        "boat",
        "stays",
        "low."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "snow": "img/u12pics/snow.webp",
      "rowboat": "img/u12pics/rowboat.webp",
      "glow": "img/u12pics/glow.webp",
      "bowl": "img/u12pics/bowl.webp",
      "pillow": "img/u12pics/pillow.webp"
     },
     "practice": [
      {
       "id": "old122",
       "title": "More ow games",
       "href": "#/u12/u122/more"
      }
     ],
     "story": [
      {
       "text": "The yellow rowboat sits low in the bay.",
       "words": [
        "The",
        "yellow",
        "rowboat",
        "sits",
        "low",
        "in",
        "the",
        "bay."
       ],
       "img": "img/u122_p01.webp",
       "audio": "audio/u122_s_1.mp3"
      },
      {
       "text": "A hole lets the bay in. The boat is slow to float.",
       "words": [
        "A",
        "hole",
        "lets",
        "the",
        "bay",
        "in.",
        "The",
        "boat",
        "is",
        "slow",
        "to",
        "float."
       ],
       "img": "img/u122_p02.webp",
       "audio": "audio/u122_s_2.mp3"
      },
      {
       "text": "A yellow glow shows the hole. Zip can see it.",
       "words": [
        "A",
        "yellow",
        "glow",
        "shows",
        "the",
        "hole.",
        "Zip",
        "can",
        "see",
        "it."
       ],
       "img": "img/u122_p03.webp",
       "audio": "audio/u122_s_3.mp3"
      },
      {
       "text": "Zip and Frill row to shore. The boat stays low.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "row",
        "to",
        "shore.",
        "The",
        "boat",
        "stays",
        "low."
       ],
       "img": "img/u122_p04.webp",
       "audio": "audio/u122_s_4.mp3"
      },
      {
       "text": "They own a slow plan. They patch the hole.",
       "words": [
        "They",
        "own",
        "a",
        "slow",
        "plan.",
        "They",
        "patch",
        "the",
        "hole."
       ],
       "img": "img/u122_p05.webp",
       "audio": "audio/u122_s_5.mp3"
      },
      {
       "text": "The rowboat can float. It glows in the sun as they row.",
       "words": [
        "The",
        "rowboat",
        "can",
        "float.",
        "It",
        "glows",
        "in",
        "the",
        "sun",
        "as",
        "they",
        "row."
       ],
       "img": "img/u122_p06.webp",
       "audio": "audio/u122_s_6.mp3"
      }
     ]
    },
    {
     "key": "u123",
     "n": "12.3",
     "unit": 12,
     "name": "ie, igh",
     "cardTitle": "ie, igh",
     "storyTitle": "The Bright Night Pie",
     "blurb": "UFLI long i spelled ie and igh: they say the name of the letter i.",
     "routine": {
      "songName": "Sing and hear ie and igh"
     },
     "stopNames": {
      "meet": "Meet ie and igh"
     },
     "focus": [
      "igh",
      "ie"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "ie, igh",
     "keyword": "pie, night",
     "meet": [
      {
       "who": "zip",
       "mode": "I do",
       "audio": "u12g_p_u123_m1",
       "word": "light",
       "chips": [
        "lit",
        "light"
       ],
       "cap": "Lit, light. i g h says the name of the letter i.",
       "text": "I do. Lit. Light. In light, the letters i g h work together. They say the name of the letter i. Lit, light."
      },
      {
       "who": "frill",
       "mode": "We do",
       "audio": "u12g_p_u123_m2",
       "big": "igh",
       "mouth": "foundation/img/mouths/mouth_i.jpg",
       "chips": [
        "night",
        "light",
        "right",
        "high"
       ],
       "cap": "Open wide, then smile.",
       "text": "We do. Open your mouth wide, then smile. Say the words with me. Night, light, right, high."
      },
      {
       "who": "zip",
       "mode": "We do",
       "audio": "u12g_p_u123_m3",
       "word": "pie",
       "chips": [
        "pie",
        "tie",
        "lie",
        "bright"
       ],
       "cap": "ie at the end says the same sound.",
       "text": "We do. I e at the end of a word says the same sound. Pie. Tie. Lie. Bright."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Hear /ī/?",
       "label": "/ī/",
       "pre": "Do you hear ",
       "post": "?",
       "line": "Do you hear this sound?",
       "items": [
        {
         "word": "light",
         "answer": "yes"
        },
        {
         "word": "lot",
         "answer": "no"
        },
        {
         "word": "high",
         "answer": "yes"
        },
        {
         "word": "hug",
         "answer": "no"
        },
        {
         "word": "pie",
         "answer": "yes"
        },
        {
         "word": "pit",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/long_i.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ī/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "pie": "img/u12pics/pie.webp",
        "night": "img/u12pics/night.webp",
        "light": "img/u12pics/light.webp",
        "tie": "img/u12pics/tie.webp",
        "drum": "img/u2pics/drum.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp"
       },
       "rounds": [
        {
         "answer": "night",
         "say": [
          "audio/snd/long_i.mp3"
         ],
         "choices": [
          "night",
          "drum",
          "gift"
         ],
         "label": "/ī/"
        },
        {
         "answer": "light",
         "say": [
          "audio/snd/long_i.mp3"
         ],
         "choices": [
          "light",
          "sock",
          "bell"
         ],
         "label": "/ī/"
        },
        {
         "answer": "tie",
         "say": [
          "audio/snd/long_i.mp3"
         ],
         "choices": [
          "tie",
          "crib",
          "mask"
         ],
         "label": "/ī/"
        },
        {
         "answer": "pie",
         "say": [
          "audio/snd/long_i.mp3"
         ],
         "choices": [
          "pie",
          "cat",
          "plum"
         ],
         "label": "/ī/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "night",
       "choices": [
        "night",
        "net",
        "not"
       ]
      },
      {
       "word": "light",
       "choices": [
        "light",
        "let",
        "lot"
       ]
      },
      {
       "word": "right",
       "choices": [
        "right",
        "rest",
        "rot"
       ]
      },
      {
       "word": "bright",
       "choices": [
        "bright",
        "brat",
        "bat"
       ]
      },
      {
       "word": "high",
       "choices": [
        "high",
        "hug",
        "hag"
       ]
      }
     ],
     "bellWords": [
      "night",
      "light",
      "right",
      "bright",
      "high",
      "sight",
      "pie",
      "tie",
      "might",
      "sigh",
      "tight",
      "flight"
     ],
     "build": [
      {
       "word": "night",
       "a": "n",
       "b": "ight",
       "altA": "l",
       "altB": "ight"
      },
      {
       "word": "light",
       "a": "l",
       "b": "ight",
       "altA": "r",
       "altB": "ight"
      },
      {
       "word": "right",
       "a": "r",
       "b": "ight",
       "altA": "s",
       "altB": "ight"
      },
      {
       "word": "sight",
       "a": "s",
       "b": "ight",
       "altA": "n",
       "altB": "ight"
      },
      {
       "word": "pie",
       "a": "p",
       "b": "ie",
       "altA": "t",
       "altB": "ie"
      }
     ],
     "chains": [
      [
       "night",
       "light",
       "right",
       "sight"
      ],
      [
       "pie",
       "tie",
       "lie"
      ]
     ],
     "bins": [
      {
       "id": "ight",
       "label": "-ight"
      },
      {
       "id": "ie",
       "label": "-ie"
      }
     ],
     "sort": [
      {
       "word": "night",
       "bin": "ight"
      },
      {
       "word": "pie",
       "bin": "ie"
      },
      {
       "word": "light",
       "bin": "ight"
      },
      {
       "word": "tie",
       "bin": "ie"
      },
      {
       "word": "right",
       "bin": "ight"
      },
      {
       "word": "lie",
       "bin": "ie"
      },
      {
       "word": "sight",
       "bin": "ight"
      },
      {
       "word": "flight",
       "bin": "ight"
      },
      {
       "word": "bright",
       "bin": "ight"
      },
      {
       "word": "tight",
       "bin": "ight"
      }
     ],
     "fishLabel": "has ie or igh",
     "fishYes": [
      "night",
      "light",
      "right",
      "pie",
      "tie",
      "high"
     ],
     "fishNo": [
      "net",
      "let",
      "pit",
      "boat",
      "rain",
      "see"
     ],
     "sentences": [
      {
       "text": "At night the path is not bright.",
       "words": [
        "At",
        "night",
        "the",
        "path",
        "is",
        "not",
        "bright."
       ]
      },
      {
       "text": "Zip and Frill might trip.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "might",
        "trip."
       ]
      },
      {
       "text": "Frill ties a pie tin up high on a stick.",
       "words": [
        "Frill",
        "ties",
        "a",
        "pie",
        "tin",
        "up",
        "high",
        "on",
        "a",
        "stick."
       ]
      },
      {
       "text": "A lamp hits the tin. The path is bright.",
       "words": [
        "A",
        "lamp",
        "hits",
        "the",
        "tin.",
        "The",
        "path",
        "is",
        "bright."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "pie": "img/u12pics/pie.webp",
      "night": "img/u12pics/night.webp",
      "light": "img/u12pics/light.webp",
      "tie": "img/u12pics/tie.webp"
     },
     "practice": [
      {
       "id": "old123",
       "title": "More ie, igh games",
       "href": "#/u12/u123/more"
      }
     ],
     "story": [
      {
       "text": "At night the path is not bright. Zip and Frill might trip.",
       "words": [
        "At",
        "night",
        "the",
        "path",
        "is",
        "not",
        "bright.",
        "Zip",
        "and",
        "Frill",
        "might",
        "trip."
       ],
       "img": "img/u123_p01.webp",
       "audio": "audio/u123_s_1.mp3"
      },
      {
       "text": "Frill ties a pie tin up high on a stick.",
       "words": [
        "Frill",
        "ties",
        "a",
        "pie",
        "tin",
        "up",
        "high",
        "on",
        "a",
        "stick."
       ],
       "img": "img/u123_p02.webp",
       "audio": "audio/u123_s_2.mp3"
      },
      {
       "text": "A lamp hits the tin. The path is bright.",
       "words": [
        "A",
        "lamp",
        "hits",
        "the",
        "tin.",
        "The",
        "path",
        "is",
        "bright."
       ],
       "img": "img/u123_p03.webp",
       "audio": "audio/u123_s_3.mp3"
      },
      {
       "text": "They see the right trail. The light is high.",
       "words": [
        "They",
        "see",
        "the",
        "right",
        "trail.",
        "The",
        "light",
        "is",
        "high."
       ],
       "img": "img/u123_p04.webp",
       "audio": "audio/u123_s_4.mp3"
      },
      {
       "text": "A pie sits on the trail. It is still bright and hot.",
       "words": [
        "A",
        "pie",
        "sits",
        "on",
        "the",
        "trail.",
        "It",
        "is",
        "still",
        "bright",
        "and",
        "hot."
       ],
       "img": "img/u123_p05.webp",
       "audio": "audio/u123_s_5.mp3"
      },
      {
       "text": "Zip and Frill eat the pie. The tin is up high.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "eat",
        "the",
        "pie.",
        "The",
        "tin",
        "is",
        "up",
        "high."
       ],
       "img": "img/u123_p06.webp",
       "audio": "audio/u123_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "12": {
     "unit": 12,
     "name": "Long O and I Teams",
     "sounds": "oa · oe · ow · ie · igh",
     "shape": "bell",
     "bellImg": "img/u12-bell.webp",
     "opening": "img/u12-cheer.webp",
     "wide": "img/u12-trail-wide.webp",
     "phone": "img/u12-trail-phone.webp",
     "cheer": "img/u12-cheer.webp",
     "cheerPhone": "img/u12-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#d62d2d"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet vowel teams"
     },
     "intro": "Unit 12. Long O and I Teams. Tap Start.",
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
     "bell": "#d62d2d",
     "bellDark": "#8f1717",
     "bellSoft": "#fde1e1",
     "bellName": "red",
     "openingAlt": "Zip and Frill cheer under red bells in a big tree beside a lake at dusk, with a dock, a rowboat and a lighthouse."
    }
   },
   "songs": {
    "u121": {
     "src": null,
     "cutEnd": null,
     "title": "The Goat on the Boat",
     "cover": {
      "src": "img/u121-song-cover.jpg",
      "alt": "A goat in a coat rows a little boat with toast"
     },
     "letters": [],
     "pics": {
      "boat": {
       "src": "img/u12pics/boat.webp",
       "alt": "boat"
      },
      "coat": {
       "src": "img/u12pics/coat.webp",
       "alt": "coat"
      },
      "toast": {
       "src": "img/u12pics/toast.webp",
       "alt": "toast"
      },
      "soap": {
       "src": "img/u12pics/soap.webp",
       "alt": "soap"
      },
      "toad": {
       "src": "img/u12pics/toad.webp",
       "alt": "toad"
      },
      "toe": {
       "src": "img/u12pics/toe.webp",
       "alt": "toe"
      }
     },
     "lyrics": [
      {
       "text": "/ō/, /ō/, o-a and o-e! (/ō/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Boat, coat, toast, toe! (/ō/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A goat in a coat got on a boat, (Baa!)",
       "at": 8,
       "pics": [
        "boat",
        "coat"
       ]
      },
      {
       "text": "He ate all the toast, and he ate the soap! (Burp!)",
       "at": 12,
       "pics": [
        "toast",
        "soap"
       ]
      },
      {
       "text": "A toad said, \"Please do not step on my toe!\" (Ribbit!)",
       "at": 16,
       "pics": [
        "toad",
        "toe"
       ]
      },
      {
       "text": "The goat said, \"Sorry!\" and he gave him his coat. (Baa!)",
       "at": 20,
       "pics": [
        "coat"
       ]
      },
      {
       "text": "/ō/, /ō/, o-a and o-e! (/ō/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Goat, boat, soap, toad! (/ō/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "oa",
      "oe"
     ])
    },
    "u122": {
     "src": null,
     "cutEnd": null,
     "title": "The Slow Snow Show",
     "cover": {
      "src": "img/u122-song-cover.jpg",
      "alt": "A smiling snowman melting into a bowl, with a rowboat behind"
     },
     "letters": [],
     "pics": {
      "snow": {
       "src": "img/u12pics/snow.webp",
       "alt": "snow"
      },
      "rowboat": {
       "src": "img/u12pics/rowboat.webp",
       "alt": "rowboat"
      },
      "glow": {
       "src": "img/u12pics/glow.webp",
       "alt": "glow"
      },
      "bowl": {
       "src": "img/u12pics/bowl.webp",
       "alt": "bowl"
      },
      "pillow": {
       "src": "img/u12pics/pillow.webp",
       "alt": "pillow"
      }
     },
     "lyrics": [
      {
       "text": "/ō/, /ō/, o-w says /ō/! (/ō/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Snow, low, slow, glow! (/ō/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "The snow fell slow on a rowboat in a row, (Brrr!)",
       "at": 8,
       "pics": [
        "snow",
        "rowboat"
       ]
      },
      {
       "text": "A snowman said, \"I will grow, grow, grow!\" (Brrr!)",
       "at": 12,
       "pics": [
        "snow"
       ]
      },
      {
       "text": "But the sun got hot and he started to flow! (Drip!)",
       "at": 16,
       "pics": [
        "glow"
       ]
      },
      {
       "text": "Now he is a bowl of water, nice and low! (Splash!)",
       "at": 20,
       "pics": [
        "bowl"
       ]
      },
      {
       "text": "/ō/, /ō/, o-w says /ō/! (/ō/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Snow, show, grow, glow! (/ō/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ow"
     ])
    },
    "u123": {
     "src": null,
     "cutEnd": null,
     "title": "The Pie in the Night Sky",
     "cover": {
      "src": "img/u123-song-cover.jpg",
      "alt": "A pie flying high in the night sky next to a smiling moon"
     },
     "letters": [],
     "pics": {
      "pie": {
       "src": "img/u12pics/pie.webp",
       "alt": "pie"
      },
      "night": {
       "src": "img/u12pics/night.webp",
       "alt": "night"
      },
      "light": {
       "src": "img/u12pics/light.webp",
       "alt": "light"
      },
      "tie": {
       "src": "img/u12pics/tie.webp",
       "alt": "tie"
      }
     },
     "lyrics": [
      {
       "text": "/ī/, /ī/, i-g-h and i-e! (/ī/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Night, light, high, pie! (/ī/!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A pie flew up high in the night sky, (Whoosh!)",
       "at": 8,
       "pics": [
        "pie",
        "night"
       ]
      },
      {
       "text": "The moon said, \"Bright! Is that my night light?\" (Ooh!)",
       "at": 12,
       "pics": [
        "light",
        "night"
       ]
      },
      {
       "text": "A tie on the pie said, \"Hi, I am shy!\" (Hee!)",
       "at": 16,
       "pics": [
        "tie",
        "pie"
       ]
      },
      {
       "text": "Then the pie came down, and it was just right! (Yum!)",
       "at": 20,
       "pics": [
        "pie"
       ]
      },
      {
       "text": "/ī/, /ī/, i-g-h and i-e! (/ī/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Right, light, tie, pie! (/ī/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "igh",
      "ie"
     ])
    }
   },
   "kind": {
    "u121": "ending",
    "u122": "ending",
    "u123": "ending"
   },
   "ask": {
    "u121": [
     {
      "q": "What did the toad sit on?",
      "line": "A toad hops in and sits on the coat.",
      "choices": [
       "coat",
       "soap",
       "toast"
      ],
      "answer": "coat"
     },
     {
      "q": "What dropped on the toe?",
      "line": "The boat hits a rock. Toast drops on the toe.",
      "choices": [
       "toast",
       "soap",
       "coat"
      ],
      "answer": "toast"
     }
    ],
    "u122": [
     {
      "q": "What sat low in the bay?",
      "line": "The yellow rowboat sits low in the bay.",
      "choices": [
       "rowboat",
       "glow",
       "bowl"
      ],
      "answer": "rowboat"
     },
     {
      "q": "What showed Zip the hole?",
      "line": "A yellow glow shows the hole.",
      "choices": [
       "glow",
       "snow",
       "bowl"
      ],
      "answer": "glow"
     }
    ],
    "u123": [
     {
      "q": "When was the path not bright?",
      "line": "At night the path is not bright.",
      "choices": [
       "night",
       "light",
       "pie"
      ],
      "answer": "night"
     },
     {
      "q": "What sat on the trail?",
      "line": "A pie sits on the trail.",
      "choices": [
       "pie",
       "tie",
       "light"
      ],
      "answer": "pie"
     }
    ]
   },
   "review": "#/u12/review"
  });
})();
