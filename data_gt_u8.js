/* Unit 8 Tricky Sounds (8.1 tch, 8.2 dge, 8.3 -ild -old -ind -olt -ost) on the Unit 1 gem trail (IR-30, Dec 2026). Loaded before js/gemtrail.js. Stories and pictures are the existing Unit 8 ones (audio/u8N_s_*.mp3). The older Unit 8 games (#/u8/u81/more ...) stay as extra practice. */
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
    "8": {
     "name": "Tricky Sounds",
     "sounds": "tch · dge · -ild -old"
    }
   },
   "lessons": [
    {
     "key": "u81",
     "sentencePics": {
      "The witch is in the kitchen.": "img/sentpics/u81_witch.webp",
      "Zip has an itch on his leg.": "img/sentpics/u81_itch.webp",
      "Would you fetch the stick?": "img/u81_p03.webp"
     },
     "n": "8.1",
     "unit": 8,
     "name": "tch",
     "cardTitle": "tch",
     "storyTitle": "The Itch",
     "blurb": "UFLI tch: three letters, one sound, right after a short vowel.",
     "routine": {
      "songName": "Sing and hear tch"
     },
     "stopNames": {
      "meet": "Meet tch"
     },
     "focus": [
      "tch"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "tch",
     "keyword": "match",
     "meet": [
      {
       "who": "zip",
       "audio": "u8g_p_u81_m1",
       "word": "match",
       "chips": [
        "mat",
        "match"
       ],
       "sayWords": ["mat", "match"],
       "cap": "Mat, match. Tch is a new sound at the end.",
       "text": "At the end of match, the three letters t c h work together as one sound."
      },
      {
       "who": "frill",
       "audio": "u8g_p_u81_m2",
       "big": "tch",
       "mouth": "foundation/img/mouths/mouth_j.jpg",
       "chips": [
        "catch",
        "hatch",
        "ditch",
        "hutch"
       ],
       "sayWords": ["catch", "hatch", "ditch", "hutch"],
       "cap": "Round your lips and push out a quick puff.",
       "text": "Round your lips and push the air out in a quick puff. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u8g_p_u81_m3",
       "word": "much",
       "chips": [
        "much",
        "such",
        "rich",
        "which"
       ],
       "sayWords": ["much", "such", "rich", "which"],
       "cap": "A few words use just ch. Learn them.",
       "text": "A few words end with just c h. We know them by heart."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Ends with /ch/?",
       "label": "/ch/",
       "pre": "Does it end with ",
       "post": "?",
       "line": "Does it end with this sound?",
       "items": [
        {
         "word": "catch",
         "answer": "yes"
        },
        {
         "word": "mash",
         "answer": "no"
        },
        {
         "word": "patch",
         "answer": "yes"
        },
        {
         "word": "cash",
         "answer": "no"
        },
        {
         "word": "hatch",
         "answer": "yes"
        },
        {
         "word": "mat",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/ch.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /ch/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "match": "img/u8pics/match.webp",
        "witch": "img/u8pics/witch.webp",
        "switch": "img/u8pics/switch.webp",
        "hutch": "img/u8pics/hutch.webp",
        "patch": "img/u8pics/patch.webp",
        "ditch": "img/u8pics/ditch.webp",
        "crab": "img/u2pics/crab.webp",
        "nest": "img/u2pics/nest.webp",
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
         "answer": "witch",
         "say": [
          "audio/snd/ch.mp3"
         ],
         "choices": [
          "witch",
          "crab",
          "nest"
         ],
         "label": "/ch/"
        },
        {
         "answer": "patch",
         "say": [
          "audio/snd/ch.mp3"
         ],
         "choices": [
          "patch",
          "doll",
          "frog"
         ],
         "label": "/ch/"
        },
        {
         "answer": "hutch",
         "say": [
          "audio/snd/ch.mp3"
         ],
         "choices": [
          "hutch",
          "belt",
          "clock"
         ],
         "label": "/ch/"
        },
        {
         "answer": "switch",
         "say": [
          "audio/snd/ch.mp3"
         ],
         "choices": [
          "switch",
          "flag",
          "dress"
         ],
         "label": "/ch/"
        },
        {
         "answer": "ditch",
         "say": [
          "audio/snd/ch.mp3"
         ],
         "choices": [
          "ditch",
          "fish",
          "cap"
         ],
         "label": "/ch/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "match",
       "choices": [
        "match",
        "mash",
        "mat"
       ]
      },
      {
       "word": "catch",
       "choices": [
        "catch",
        "cash",
        "cat"
       ]
      },
      {
       "word": "itch",
       "choices": [
        "itch",
        "it",
        "inch"
       ]
      },
      {
       "word": "fetch",
       "choices": [
        "fetch",
        "fresh",
        "fed"
       ]
      },
      {
       "word": "ditch",
       "choices": [
        "ditch",
        "dish",
        "dig"
       ]
      }
     ],
     "bellWords": [
      "match",
      "catch",
      "patch",
      "hatch",
      "latch",
      "batch",
      "fetch",
      "sketch",
      "itch",
      "ditch",
      "pitch",
      "witch"
     ],
     "build": [
      {
       "word": "match",
       "a": "m",
       "b": "atch",
       "altA": "d",
       "altB": "itch"
      },
      {
       "word": "catch",
       "a": "c",
       "b": "atch",
       "altA": "f",
       "altB": "etch"
      },
      {
       "word": "ditch",
       "a": "d",
       "b": "itch",
       "altA": "h",
       "altB": "utch"
      },
      {
       "word": "fetch",
       "a": "f",
       "b": "etch",
       "altA": "p",
       "altB": "atch"
      },
      {
       "word": "hutch",
       "a": "h",
       "b": "utch",
       "altA": "n",
       "altB": "otch"
      }
     ],
     "chains": [
      [
       "match",
       "catch",
       "patch",
       "pitch"
      ],
      [
       "ditch",
       "hitch",
       "hatch",
       "batch"
      ]
     ],
     "bins": [
      {
       "id": "atch",
       "label": "-atch"
      },
      {
       "id": "itch",
       "label": "-itch"
      },
      {
       "id": "etch",
       "label": "-etch"
      },
      {
       "id": "utch",
       "label": "-utch"
      }
     ],
     "sortPrompt": "Read the word. What are its last four letters?",
     "sort": [
      {
       "word": "match",
       "bin": "atch"
      },
      {
       "word": "itch",
       "bin": "itch"
      },
      {
       "word": "fetch",
       "bin": "etch"
      },
      {
       "word": "hutch",
       "bin": "utch"
      },
      {
       "word": "catch",
       "bin": "atch"
      },
      {
       "word": "ditch",
       "bin": "itch"
      },
      {
       "word": "sketch",
       "bin": "etch"
      },
      {
       "word": "clutch",
       "bin": "utch"
      },
      {
       "word": "patch",
       "bin": "atch"
      },
      {
       "word": "switch",
       "bin": "itch"
      }
     ],
     "fishLabel": "ends with tch",
     "fishYes": [
      "match",
      "catch",
      "itch",
      "fetch",
      "ditch",
      "hutch"
     ],
     "fishNo": [
      "mash",
      "cash",
      "it",
      "fed",
      "dish",
      "hush"
     ],
     "sentences": [
      {
       "text": "The witch is in the kitchen.",
       "words": ["The", "witch", "is", "in", "the", "kitchen."]
      },
      {
       "text": "Zip has an itch on his leg.",
       "words": [
        "Zip",
        "has",
        "an",
        "itch",
        "on",
        "his",
        "leg."
       ]
      },
      {
       "text": "The rabbit is in the hutch.",
       "words": [
        "The",
        "rabbit",
        "is",
        "in",
        "the",
        "hutch."
       ]
      },
      {
       "text": "Would you fetch the stick?",
       "words": [
        "Would",
        "you",
        "fetch",
        "the",
        "stick?"
       ]
      }
     ],
     "heart": [
      {
       "w": "could"
      },
      {
       "w": "would"
      }
     ],
     "newWords": [
      "hutch",
      "scratch"
     ],
     "pics": {
      "match": "img/u8pics/match.webp",
      "witch": "img/u8pics/witch.webp",
      "switch": "img/u8pics/switch.webp",
      "crutch": "img/u8pics/crutch.webp",
      "hutch": "img/u8pics/hutch.webp",
      "patch": "img/u8pics/patch.webp",
      "ditch": "img/u8pics/ditch.webp",
      "kitchen": "img/u8pics/kitchen.webp",
      "sketch": "img/u8pics/sketch.webp"
     },
     "practice": [
      {
       "id": "old81",
       "title": "More tch games",
       "href": "#/u8/u81/more"
      }
     ],
     "story": [
      {
       "text": "Zip has an itch on his back. Scratch!",
       "words": [
        "Zip",
        "has",
        "an",
        "itch",
        "on",
        "his",
        "back.",
        "Scratch!"
       ],
       "img": "img/u81_p01.webp",
       "audio": "audio/u81_s_1.mp3"
      },
      {
       "text": "Zip cannot catch the itch. Could Frill help?",
       "words": [
        "Zip",
        "cannot",
        "catch",
        "the",
        "itch.",
        "Could",
        "Frill",
        "help?"
       ],
       "img": "img/u81_p02.webp",
       "audio": "audio/u81_s_2.mp3"
      },
      {
       "text": "Frill gets a stick from the ditch.",
       "words": [
        "Frill",
        "gets",
        "a",
        "stick",
        "from",
        "the",
        "ditch."
       ],
       "img": "img/u81_p03.webp",
       "audio": "audio/u81_s_3.mp3"
      },
      {
       "text": "Snap! The stick hits a hutch. A rabbit hops up.",
       "words": [
        "Snap!",
        "The",
        "stick",
        "hits",
        "a",
        "hutch.",
        "A",
        "rabbit",
        "hops",
        "up."
       ],
       "img": "img/u81_p04.webp",
       "audio": "audio/u81_s_4.mp3"
      },
      {
       "text": "The rabbit hops on Zip’s back and scratches the itch.",
       "words": [
        "The",
        "rabbit",
        "hops",
        "on",
        "Zip’s",
        "back",
        "and",
        "scratches",
        "the",
        "itch."
       ],
       "img": "img/u81_p05.webp",
       "audio": "audio/u81_s_5.mp3"
      },
      {
       "text": "Zip grins. Would you scratch Frill next? Zip asks.",
       "words": [
        "Zip",
        "grins.",
        "Would",
        "you",
        "scratch",
        "Frill",
        "next?",
        "Zip",
        "asks."
       ],
       "img": "img/u81_p06.webp",
       "audio": "audio/u81_s_6.mp3"
      }
     ]
    },
    {
     "key": "u82",
     "sentencePics": {
      "The fudge is on the ledge.": "img/u82_p02.webp",
      "We should run on the bridge.": "img/u82_p06.webp",
      "Zip has a badge on his hat.": "img/sentpics/u82_badge.webp",
      "Do not budge the wedge.": "img/sentpics/u82_wedge.webp"
     },
     "n": "8.2",
     "unit": 8,
     "name": "dge",
     "cardTitle": "dge",
     "storyTitle": "Fudge on the Ledge",
     "blurb": "UFLI dge: three letters, the sound j, right after a short vowel.",
     "routine": {
      "songName": "Sing and hear dge"
     },
     "stopNames": {
      "meet": "Meet dge"
     },
     "focus": [
      "dge"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "dge",
     "keyword": "badge",
     "meet": [
      {
       "who": "zip",
       "audio": "u8g_p_u82_m1",
       "word": "badge",
       "chips": [
        "bad",
        "badge"
       ],
       "sayWords": ["bad", "badge"],
       "cap": "Bad, badge. Dge is a new sound at the end.",
       "text": "At the end of badge, the three letters d g e work together as one sound. The e is silent."
      },
      {
       "who": "frill",
       "audio": "u8g_p_u82_m2",
       "big": "dge",
       "mouth": "foundation/img/mouths/mouth_j.jpg",
       "chips": [
        "edge",
        "ledge",
        "hedge",
        "wedge"
       ],
       "sayWords": ["edge", "ledge", "hedge", "wedge"],
       "cap": "Round your lips and turn your voice on.",
       "text": "Round your lips and turn your voice on. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u8g_p_u82_m3",
       "word": "bridge",
       "chips": [
        "bridge",
        "fridge",
        "fudge",
        "judge"
       ],
       "sayWords": ["bridge", "fridge", "fudge", "judge"],
       "cap": "A short vowel, then dge. Read them with me.",
       "text": "A short vowel, then d g e. Read them with me."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Ends with /j/?",
       "label": "/j/",
       "pre": "Does it end with ",
       "post": "?",
       "line": "Does it end with this sound?",
       "items": [
        {
         "word": "edge",
         "answer": "yes"
        },
        {
         "word": "bag",
         "answer": "no"
        },
        {
         "word": "hedge",
         "answer": "yes"
        },
        {
         "word": "batch",
         "answer": "no"
        },
        {
         "word": "ledge",
         "answer": "yes"
        },
        {
         "word": "bad",
         "answer": "no"
        }
       ],
       "clip": "audio/snd/j.mp3"
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with /j/.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "badge": "img/u8pics/badge.webp",
        "bridge": "img/u8pics/bridge.webp",
        "fridge": "img/u8pics/fridge.webp",
        "hedge": "img/u8pics/hedge.webp",
        "wedge": "img/u8pics/wedge.webp",
        "fudge": "img/u8pics/fudge.webp",
        "judge": "img/u8pics/judge.webp",
        "drum": "img/u2pics/drum.webp",
        "gift": "img/u2pics/gift.webp",
        "sock": "img/u3pics/sock.webp",
        "bell": "img/u1pics/bell.webp",
        "crib": "img/u2pics/crib.webp",
        "mask": "img/u2pics/mask.webp",
        "cat": "img/u1pics/cat.webp",
        "plum": "img/u2pics/plum.webp",
        "tent": "img/u2pics/tent.webp",
        "bath": "img/u3pics/bath.webp"
       },
       "rounds": [
        {
         "answer": "bridge",
         "say": [
          "audio/snd/j.mp3"
         ],
         "choices": [
          "bridge",
          "drum",
          "gift"
         ],
         "label": "/j/"
        },
        {
         "answer": "fudge",
         "say": [
          "audio/snd/j.mp3"
         ],
         "choices": [
          "fudge",
          "sock",
          "bell"
         ],
         "label": "/j/"
        },
        {
         "answer": "judge",
         "say": [
          "audio/snd/j.mp3"
         ],
         "choices": [
          "judge",
          "crib",
          "mask"
         ],
         "label": "/j/"
        },
        {
         "answer": "wedge",
         "say": [
          "audio/snd/j.mp3"
         ],
         "choices": [
          "wedge",
          "cat",
          "plum"
         ],
         "label": "/j/"
        },
        {
         "answer": "badge",
         "say": [
          "audio/snd/j.mp3"
         ],
         "choices": [
          "badge",
          "tent",
          "bath"
         ],
         "label": "/j/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "badge",
       "choices": [
        "badge",
        "bad",
        "batch"
       ]
      },
      {
       "word": "edge",
       "choices": [
        "edge",
        "egg",
        "etch"
       ]
      },
      {
       "word": "bridge",
       "choices": [
        "bridge",
        "brick",
        "ridge"
       ]
      },
      {
       "word": "fudge",
       "choices": [
        "fudge",
        "fun",
        "fuss"
       ]
      },
      {
       "word": "hedge",
       "choices": [
        "hedge",
        "hem",
        "hen"
       ]
      }
     ],
     "bellWords": [
      "badge",
      "edge",
      "ledge",
      "wedge",
      "hedge",
      "ridge",
      "bridge",
      "fridge",
      "smudge",
      "judge",
      "fudge",
      "nudge"
     ],
     "build": [
      {
       "word": "badge",
       "a": "b",
       "b": "adge",
       "altA": "l",
       "altB": "edge"
      },
      {
       "word": "ledge",
       "a": "l",
       "b": "edge",
       "altA": "j",
       "altB": "udge"
      },
      {
       "word": "judge",
       "a": "j",
       "b": "udge",
       "altA": "br",
       "altB": "idge"
      },
      {
       "word": "bridge",
       "a": "br",
       "b": "idge",
       "altA": "d",
       "altB": "odge"
      },
      {
       "word": "fudge",
       "a": "f",
       "b": "udge",
       "altA": "w",
       "altB": "atch"
      }
     ],
     "chains": [
      [
       "ledge",
       "hedge",
       "wedge",
       "edge"
      ],
      [
       "fudge",
       "nudge",
       "budge",
       "badge"
      ]
     ],
     "bins": [
      {
       "id": "tch",
       "label": "tch"
      },
      {
       "id": "dge",
       "label": "dge"
      }
     ],
     "sortPrompt": "Read the word. Does it end with tch or dge?",
     "sort": [
      {
       "word": "badge",
       "bin": "dge"
      },
      {
       "word": "batch",
       "bin": "tch"
      },
      {
       "word": "edge",
       "bin": "dge"
      },
      {
       "word": "etch",
       "bin": "tch"
      },
      {
       "word": "ridge",
       "bin": "dge"
      },
      {
       "word": "ditch",
       "bin": "tch"
      },
      {
       "word": "fudge",
       "bin": "dge"
      },
      {
       "word": "hutch",
       "bin": "tch"
      },
      {
       "word": "lodge",
       "bin": "dge"
      },
      {
       "word": "notch",
       "bin": "tch"
      }
     ],
     "fishLabel": "ends with dge",
     "fishYes": [
      "badge",
      "edge",
      "bridge",
      "fudge",
      "hedge",
      "lodge"
     ],
     "fishNo": [
      "match",
      "itch",
      "hutch",
      "patch",
      "bad",
      "log"
     ],
     "sentences": [
      {
       "text": "The fudge is on the ledge.",
       "words": [
        "The",
        "fudge",
        "is",
        "on",
        "the",
        "ledge."
       ]
      },
      {
       "text": "We should run on the bridge.",
       "words": [
        "We",
        "should",
        "run",
        "on",
        "the",
        "bridge."
       ]
      },
      {
       "text": "Zip has a badge on his hat.",
       "words": ["Zip", "has", "a", "badge", "on", "his", "hat."]
      },
      {
       "text": "Do not budge the wedge.",
       "words": [
        "Do",
        "not",
        "budge",
        "the",
        "wedge."
       ]
      }
     ],
     "heart": [
      {
       "w": "should"
      },
      {
       "w": "were"
      }
     ],
     "newWords": [
      "ledge"
     ],
     "pics": {
      "badge": "img/u8pics/badge.webp",
      "bridge": "img/u8pics/bridge.webp",
      "fridge": "img/u8pics/fridge.webp",
      "hedge": "img/u8pics/hedge.webp",
      "wedge": "img/u8pics/wedge.webp",
      "judge": "img/u8pics/judge.webp",
      "fudge": "img/u8pics/fudge.webp",
      "lodge": "img/u8pics/lodge.webp",
      "ridge": "img/u8pics/ridge.webp"
     },
     "practice": [
      {
       "id": "old82",
       "title": "More dge games",
       "href": "#/u8/u82/more"
      }
     ],
     "story": [
      {
       "text": "Frill made fudge in the kitchen.",
       "words": [
        "Frill",
        "made",
        "fudge",
        "in",
        "the",
        "kitchen."
       ],
       "img": "img/u82_p01.webp",
       "audio": "audio/u82_s_1.mp3"
      },
      {
       "text": "She sets the fudge on a ledge in the hot sun.",
       "words": [
        "She",
        "sets",
        "the",
        "fudge",
        "on",
        "a",
        "ledge",
        "in",
        "the",
        "hot",
        "sun."
       ],
       "img": "img/u82_p02.webp",
       "audio": "audio/u82_s_2.mp3"
      },
      {
       "text": "The fudge melts. It slips off the edge of the ledge!",
       "words": [
        "The",
        "fudge",
        "melts.",
        "It",
        "slips",
        "off",
        "the",
        "edge",
        "of",
        "the",
        "ledge!"
       ],
       "img": "img/u82_p03.webp",
       "audio": "audio/u82_s_3.mp3"
      },
      {
       "text": "Plop! The fudge lands on a hedge by the bridge.",
       "words": [
        "Plop!",
        "The",
        "fudge",
        "lands",
        "on",
        "a",
        "hedge",
        "by",
        "the",
        "bridge."
       ],
       "img": "img/u82_p04.webp",
       "audio": "audio/u82_s_4.mp3"
      },
      {
       "text": "Zip runs to the hedge. He should get that fudge!",
       "words": [
        "Zip",
        "runs",
        "to",
        "the",
        "hedge.",
        "He",
        "should",
        "get",
        "that",
        "fudge!"
       ],
       "img": "img/u82_p05.webp",
       "audio": "audio/u82_s_5.mp3"
      },
      {
       "text": "The fudge bits were stuck on the hedge. Zip and Frill fill a cup with them and split it on the bridge.",
       "words": [
        "The",
        "fudge",
        "bits",
        "were",
        "stuck",
        "on",
        "the",
        "hedge.",
        "Zip",
        "and",
        "Frill",
        "fill",
        "a",
        "cup",
        "with",
        "them",
        "and",
        "split",
        "it",
        "on",
        "the",
        "bridge."
       ],
       "img": "img/u82_p06.webp",
       "audio": "audio/u82_s_6.mp3"
      }
     ]
    },
    {
     "key": "u83",
     "sentencePics": {
      "It is a gold colt.": "img/u83_p01.webp",
      "Its leg is stuck by an old post.": "img/u83_p02.webp",
      "The colt is wet and cold.": "img/u83_p04.webp",
      "Frill holds a bolt.": "img/sentpics/u83_bolt.webp"
     },
     "n": "8.3",
     "unit": 8,
     "name": "-ild, -old, -ind, -olt, -ost",
     "cardTitle": "-ild, -old, -ind, -olt, -ost",
     "storyTitle": "The Gold Colt",
     "blurb": "UFLI long vowel patterns: the vowel says its name before these endings.",
     "routine": {
      "songName": "Sing and hear the long vowels"
     },
     "stopNames": {
      "meet": "Meet the long vowels"
     },
     "focus": [
      "ild",
      "old",
      "ind",
      "olt",
      "ost"
     ],
     "focusKind": "glued",
     "vowels": "aeiou",
     "label": "long vowel",
     "keyword": "wild",
     "meet": [
      {
       "who": "zip",
       "audio": "u8g_p_u83_m1",
       "word": "wild",
       "chips": [
        "will",
        "wild"
       ],
       "sayWords": ["will", "wild"],
       "cap": "will, wild. The i says its name.",
       "text": "Will has a short i. Wild has the letters i l d, so the i says its name."
      },
      {
       "who": "frill",
       "audio": "u8g_p_u83_m2",
       "big": "ild ind",
       "mouth": "foundation/img/mouths/mouth_i.jpg",
       "chips": [
        "child",
        "mild",
        "kind",
        "find"
       ],
       "sayWords": ["child", "mild", "kind", "find"],
       "cap": "Smile wide. The i says its name.",
       "text": "Smile wide. The i says its name. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u8g_p_u83_m3",
       "big": "old olt ost",
       "mouth": "foundation/img/mouths/mouth_o.jpg",
       "chips": [
        "gold",
        "cold",
        "colt",
        "most"
       ],
       "sayWords": ["gold", "cold", "colt", "most"],
       "cap": "Make your mouth round. The o says its name.",
       "text": "Make your mouth round. The o says its name. Say the words with me."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Long or short?",
       "label": "its name",
       "lengthVowel": "mix",
       "pre": "Does the vowel say ",
       "post": "?",
       "line": "Hear the word. Is the vowel long or short?",
       "items": [
        {
         "word": "wild",
         "answer": "yes",
         "vowel": "i"
        },
        {
         "word": "will",
         "answer": "no",
         "vowel": "i"
        },
        {
         "word": "gold",
         "answer": "yes",
         "vowel": "o"
        },
        {
         "word": "got",
         "answer": "no",
         "vowel": "o"
        },
        {
         "word": "find",
         "answer": "yes",
         "vowel": "i"
        },
        {
         "word": "fin",
         "answer": "no",
         "vowel": "i"
        }
       ]
      },
      {
       "type": "pick",
       "title": "Find the sound",
       "prompt": "Tap the picture with this sound.",
       "line": "Tap the picture with this sound.",
       "pics": {
        "child": "img/u8pics/child.webp",
        "gold": "img/u8pics/gold.webp",
        "colt": "img/u8pics/colt.webp",
        "bolt": "img/u8pics/bolt.webp",
        "post": "img/u8pics/post.webp",
        "blind": "img/u8pics/blind.webp",
        "frog": "img/u2pics/frog.webp",
        "belt": "img/u2pics/belt.webp",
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
         "answer": "colt",
         "say": [
          "audio/snd/olt.mp3"
         ],
         "choices": [
          "colt",
          "frog",
          "belt"
         ],
         "label": "/ōlt/"
        },
        {
         "answer": "child",
         "say": [
          "audio/snd/ild.mp3"
         ],
         "choices": [
          "child",
          "clock",
          "flag"
         ],
         "label": "/īld/"
        },
        {
         "answer": "post",
         "say": [
          "audio/snd/ost.mp3"
         ],
         "choices": [
          "post",
          "dress",
          "fish"
         ],
         "label": "/ōst/"
        },
        {
         "answer": "gold",
         "say": [
          "audio/snd/old.mp3"
         ],
         "choices": [
          "gold",
          "cap",
          "sled"
         ],
         "label": "/ōld/"
        },
        {
         "answer": "bolt",
         "say": [
          "audio/snd/olt.mp3"
         ],
         "choices": [
          "bolt",
          "lamp",
          "shell"
         ],
         "label": "/ōlt/"
        }
       ],
       "gap": 300
      }
     ],
     "hear": [
      {
       "word": "cold",
       "choices": [
        "cold",
        "cod",
        "colt"
       ]
      },
      {
       "word": "find",
       "choices": [
        "find",
        "fin",
        "fit"
       ]
      },
      {
       "word": "child",
       "choices": [
        "child",
        "chill",
        "chin"
       ]
      },
      {
       "word": "gold",
       "choices": [
        "gold",
        "got",
        "golf"
       ]
      },
      {
       "word": "bolt",
       "choices": [
        "bolt",
        "bold",
        "belt"
       ]
      }
     ],
     "bellWords": [
      "wild",
      "mild",
      "child",
      "cold",
      "gold",
      "hold",
      "told",
      "bold",
      "fold",
      "old",
      "find",
      "kind"
     ],
     "build": [
      {
       "word": "cold",
       "a": "c",
       "b": "old",
       "altA": "w",
       "altB": "ild"
      },
      {
       "word": "find",
       "a": "f",
       "b": "ind",
       "altA": "c",
       "altB": "olt"
      },
      {
       "word": "wild",
       "a": "w",
       "b": "ild",
       "altA": "m",
       "altB": "ost"
      },
      {
       "word": "colt",
       "a": "c",
       "b": "olt",
       "altA": "k",
       "altB": "ind"
      },
      {
       "word": "post",
       "a": "p",
       "b": "ost",
       "altA": "g",
       "altB": "old"
      }
     ],
     "chains": [
      [
       "cold",
       "gold",
       "hold",
       "bold"
      ],
      [
       "find",
       "kind",
       "mind",
       "wild"
      ]
     ],
     "bins": [
      {
       "id": "i",
       "label": "long i: -ild, -ind"
      },
      {
       "id": "o",
       "label": "long o: -old, -olt, -ost"
      }
     ],
     "sortPrompt": "Read the word. Which vowel says its name?",
     "sort": [
      {
       "word": "wild",
       "bin": "i"
      },
      {
       "word": "cold",
       "bin": "o"
      },
      {
       "word": "find",
       "bin": "i"
      },
      {
       "word": "bolt",
       "bin": "o"
      },
      {
       "word": "child",
       "bin": "i"
      },
      {
       "word": "most",
       "bin": "o"
      },
      {
       "word": "kind",
       "bin": "i"
      },
      {
       "word": "gold",
       "bin": "o"
      },
      {
       "word": "mind",
       "bin": "i"
      },
      {
       "word": "post",
       "bin": "o"
      }
     ],
     "fishLabel": "says the long vowel name",
     "fishYes": [
      "cold",
      "find",
      "wild",
      "bolt",
      "most",
      "child"
     ],
     "fishNo": [
      "cod",
      "fin",
      "will",
      "belt",
      "mist",
      "chill"
     ],
     "sentences": [
      {
       "text": "It is a gold colt.",
       "words": [
        "It",
        "is",
        "a",
        "gold",
        "colt."
       ]
      },
      {
       "text": "Its leg is stuck by an old post.",
       "words": [
        "Its",
        "leg",
        "is",
        "stuck",
        "by",
        "an",
        "old",
        "post."
       ]
      },
      {
       "text": "The colt is wet and cold.",
       "words": [
        "The",
        "colt",
        "is",
        "wet",
        "and",
        "cold."
       ]
      },
      {
       "text": "Frill holds a bolt.",
       "words": ["Frill", "holds", "a", "bolt."]
      }
     ],
     "heart": [
      {
       "w": "there"
      },
      {
       "w": "their"
      }
     ],
     "newWords": [
      "colt",
      "blanket"
     ],
     "pics": {
      "child": "img/u8pics/child.webp",
      "gold": "img/u8pics/gold.webp",
      "colt": "img/u8pics/colt.webp",
      "bolt": "img/u8pics/bolt.webp",
      "post": "img/u8pics/post.webp",
      "blind": "img/u8pics/blind.webp"
     },
     "practice": [
      {
       "id": "old83",
       "title": "More long vowel games",
       "href": "#/u8/u83/more"
      }
     ],
     "story": [
      {
       "text": "A wild colt runs on the hill. It is a gold colt.",
       "words": [
        "A",
        "wild",
        "colt",
        "runs",
        "on",
        "the",
        "hill.",
        "It",
        "is",
        "a",
        "gold",
        "colt."
       ],
       "img": "img/u83_p01.webp",
       "audio": "audio/u83_s_1.mp3"
      },
      {
       "text": "Then the colt slips. Its leg is stuck in the mud by an old post.",
       "words": [
        "Then",
        "the",
        "colt",
        "slips.",
        "Its",
        "leg",
        "is",
        "stuck",
        "in",
        "the",
        "mud",
        "by",
        "an",
        "old",
        "post."
       ],
       "img": "img/u83_p02.webp",
       "audio": "audio/u83_s_2.mp3"
      },
      {
       "text": "Zip and Frill find it. Frill digs up the mud, and Zip helps the colt up.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "find",
        "it.",
        "Frill",
        "digs",
        "out",
        "the",
        "mud,",
        "and",
        "Zip",
        "helps",
        "the",
        "colt",
        "up."
       ],
       "img": "img/u83_p03.webp",
       "audio": "audio/u83_s_3.mp3"
      },
      {
       "text": "The colt is wet and cold. Frill holds up a blanket.",
       "words": [
        "The",
        "colt",
        "is",
        "wet",
        "and",
        "cold.",
        "Frill",
        "holds",
        "up",
        "a",
        "blanket."
       ],
       "img": "img/u83_p04.webp",
       "audio": "audio/u83_s_4.mp3"
      },
      {
       "text": "They fold the blanket on its back. The colt is not wild. It is kind.",
       "words": [
        "They",
        "fold",
        "the",
        "blanket",
        "on",
        "its",
        "back.",
        "The",
        "colt",
        "is",
        "not",
        "wild.",
        "It",
        "is",
        "kind."
       ],
       "img": "img/u83_p05.webp",
       "audio": "audio/u83_s_5.mp3"
      },
      {
       "text": "There is its mom! The colt bolts up the hill.",
       "words": [
        "There",
        "is",
        "its",
        "mom!",
        "The",
        "colt",
        "bolts",
        "up",
        "the",
        "hill."
       ],
       "img": "img/u83_p06.webp",
       "audio": "audio/u83_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "8": {
     "unit": 8,
     "name": "Tricky Sounds",
     "sounds": "tch · dge · -ild -old",
     "shape": "bell",
     "bellImg": "img/u8-bell.webp",
     "opening": "img/u8-cheer.webp",
     "wide": "img/u8-trail-wide.webp",
     "phone": "img/u8-trail-phone.webp",
     "cheer": "img/u8-cheer.webp",
     "cheerPhone": "img/u8-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#1f3f8f"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the sounds"
     },
     "intro": "Unit 8. Tricky Sounds. Tap Start.",
     "bell": "#1f3f8f",
     "bellDark": "#142a63",
     "bellSoft": "#dde4f6",
     "bellName": "dark blue",
     "openingAlt": "Zip and Frill cheer under dark blue bells in a big tree at dusk, with lanterns and fireflies.",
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
      15,
      97,
      36
     ],
     "frillWide": [
      74,
      38,
      92,
      80
     ]
    }
   },
   "songs": {
    "u81": {
     "src": null,
     "cutEnd": null,
     "title": "The Witch with the Itch",
     "cover": {
      "src": "img/u81-song-cover.jpg",
      "alt": "A witch scratches her nose beside a rabbit hutch"
     },
     "letters": [],
     "pics": {
      "witch": {
       "src": "img/u8pics/witch.webp",
       "alt": "witch"
      },
      "hutch": {
       "src": "img/u8pics/hutch.webp",
       "alt": "hutch"
      },
      "match": {
       "src": "img/u8pics/match.webp",
       "alt": "match"
      },
      "ditch": {
       "src": "img/u8pics/ditch.webp",
       "alt": "ditch"
      }
     },
     "lyrics": [
      {
       "text": "/ch/, /ch/, t, c, h! (/ch/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Short vowel first, then t, c, h, and catch it! (Catch it!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A witch had an itch on her nose, (Scratch!)",
       "at": 8,
       "pics": [
        "witch"
       ]
      },
      {
       "text": "She reached for a match and she hit the hutch, (Clunk!)",
       "at": 12,
       "pics": [
        "match",
        "hutch"
       ]
      },
      {
       "text": "She fell in the ditch with a big, big pitch... (Splash!)",
       "at": 16,
       "pics": [
        "ditch"
       ]
      },
      {
       "text": "The rabbit said, \"Much, much too much!\" (Squeak!)",
       "at": 20,
       "pics": []
      },
      {
       "text": "/ch/, /ch/, t, c, h! (/ch/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Catch, patch, hatch! (Scratch, scratch!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "tch"
     ])
    },
    "u82": {
     "src": null,
     "cutEnd": null,
     "title": "Fudge on the Ledge",
     "cover": {
      "src": "img/u82-song-cover.jpg",
      "alt": "A judge in a badge holds a plate of fudge on a ledge"
     },
     "letters": [],
     "pics": {
      "judge": {
       "src": "img/u8pics/judge.webp",
       "alt": "judge"
      },
      "fudge": {
       "src": "img/u8pics/fudge.webp",
       "alt": "fudge"
      },
      "bridge": {
       "src": "img/u8pics/bridge.webp",
       "alt": "bridge"
      },
      "hedge": {
       "src": "img/u8pics/hedge.webp",
       "alt": "hedge"
      }
     },
     "lyrics": [
      {
       "text": "/j/, /j/, d, g, e! (/j/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Short vowel first, then d, g, e, and nudge it! (Nudge it!)",
       "at": 4,
       "pics": []
      },
      {
       "text": "A judge in a badge on the edge of a ledge, (Wobble!)",
       "at": 8,
       "pics": [
        "judge"
       ]
      },
      {
       "text": "Ate some fudge and he gave it a nudge, (Whoa!)",
       "at": 12,
       "pics": [
        "fudge"
       ]
      },
      {
       "text": "He slid down the ridge to the old stone bridge, (Splash!)",
       "at": 16,
       "pics": [
        "bridge"
       ]
      },
      {
       "text": "\"Order in the lodge!\" said the judge in the hedge. (Bang!)",
       "at": 20,
       "pics": [
        "hedge"
       ]
      },
      {
       "text": "/j/, /j/, d, g, e! (/j/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Fudge, judge, badge! (Yum, yum!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "dge"
     ])
    },
    "u83": {
     "src": null,
     "cutEnd": null,
     "title": "The Wild Gold Colt",
     "cover": {
      "src": "img/u83-song-cover.jpg",
      "alt": "A child pets a gold colt by an old post"
     },
     "letters": [],
     "pics": {
      "child": {
       "src": "img/u8pics/child.webp",
       "alt": "child"
      },
      "colt": {
       "src": "img/u8pics/colt.webp",
       "alt": "colt"
      },
      "gold": {
       "src": "img/u8pics/gold.webp",
       "alt": "gold"
      },
      "post": {
       "src": "img/u8pics/post.webp",
       "alt": "post"
      }
     },
     "lyrics": [
      {
       "text": "Wild, child, find, kind! (/ī/!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Gold, cold, colt, most! (/ō/!) The vowel says its name!",
       "at": 4,
       "pics": []
      },
      {
       "text": "A wild child had a gold colt, (Neigh!)",
       "at": 8,
       "pics": [
        "child",
        "colt"
       ]
      },
      {
       "text": "She told him, \"Hold still, don't bolt!\" (Clunk!)",
       "at": 12,
       "pics": []
      },
      {
       "text": "He was mild and kind, but so cold, (Brr!)",
       "at": 16,
       "pics": []
      },
      {
       "text": "So she held him by the old post. (Whee!)",
       "at": 20,
       "pics": [
        "post"
       ]
      },
      {
       "text": "Wild, child, find, kind! (/ī/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Gold, cold, colt, most! (/ō/!)",
       "at": 28,
       "pics": []
      }
     ],
     marks: FM([
      "ild",
      "old",
      "ind",
      "olt",
      "ost"
     ])
    }
   },
   "kind": {
    "u81": "ending",
    "u82": "ending",
    "u83": "ending"
   },
   "ask": {
    "u81": [
     {
      "q": "What did the stick hit?",
      "line": "Snap! The stick hits a hutch.",
      "choices": [
       "hutch",
       "ditch",
       "kitchen"
      ],
      "answer": "hutch"
     },
     {
      "q": "Where did Frill get the stick?",
      "line": "Frill gets a stick from the ditch.",
      "choices": [
       "ditch",
       "switch",
       "sketch"
      ],
      "answer": "ditch"
     }
    ],
    "u82": [
     {
      "q": "What did Frill make?",
      "line": "Frill made fudge in the kitchen.",
      "choices": [
       "fudge",
       "wedge",
       "badge"
      ],
      "answer": "fudge"
     },
     {
      "q": "Where did the fudge land?",
      "line": "Plop! The fudge lands on a hedge by the bridge.",
      "choices": [
       "hedge",
       "fridge",
       "lodge"
      ],
      "answer": "hedge"
     }
    ],
    "u83": [
     {
      "q": "What was gold?",
      "line": "It is a gold colt.",
      "choices": [
       "colt",
       "post",
       "bolt"
      ],
      "answer": "colt"
     },
     {
      "q": "Where was the colt stuck?",
      "line": "Its leg is stuck in the mud by an old post.",
      "choices": [
       "post",
       "bolt",
       "child"
      ],
      "answer": "post"
     }
    ]
   },
   "review": "#/u8/review"
  });
})();
