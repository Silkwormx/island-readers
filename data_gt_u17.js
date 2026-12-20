/* Unit 17 Soft c and g (17.1 soft c, 17.2 soft g) on the gem trail (Dec 2026). UFLI Foundations order after Tricky Teams (ei, eigh, ew, ough), original content. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u17.js (#/u17/u171/hear ...). */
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
    "17": {
     "name": "Soft c and g",
     "sounds": "soft c · soft g"
    }
   },
   "lessons": [
    {
     "key": "u171",
     "sentencePics": {
      "Zip and Frill slid on the ice.": "img/u171_p04.webp",
      "We can dance on this ice!": "img/u171_p02.webp",
      "A prince had a nice face.": "img/u171_p03.webp",
      "This is a nice place!": "img/u171_p06.webp"
     },
     "n": "17.1",
     "unit": 17,
     "name": "soft c",
     "cardTitle": "soft c",
     "storyTitle": "The Nice Ice",
     "blurb": "When c is followed by e, i, or y, it is soft. It says /s/, as in ice and cents.",
     "routine": {
      "songName": "Sing and hear soft c"
     },
     "stopNames": {
      "meet": "Meet soft c"
     },
     "focus": [
      "ce",
      "ci",
      "cy"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "soft c",
     "keyword": "ice",
     "meet": [
      {
       "who": "zip",
       "audio": "u17g_p_u171_m1",
       "word": "ice",
       "chips": [
        "ike",
        "ice"
       ],
       "sayWords": ["ike", "ice"],
       "cap": "Ike, ice. The letter c is soft in ice. It says /s/.",
       "text": "In ice, the letter c is soft. It says the /s/ sound, as in ice."
      },
      {
       "who": "frill",
       "audio": "u17g_p_u171_m2",
       "big": "c",
       "mouth": "foundation/img/mouths/mouth_s.jpg",
       "chips": [
        "ice",
        "face",
        "cents",
        "mice"
       ],
       "sayWords": ["ice", "face", "cents", "mice"],
       "cap": "c is soft before e, i, or y.",
       "text": "When the letter c is followed by e, i, or y, it is soft. It says the /s/ sound. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u17g_p_u171_m3",
       "word": "cents",
       "chips": [
        "ice",
        "cents",
        "prince",
        "dance"
       ],
       "sayWords": ["ice", "cents", "prince", "dance"],
       "cap": "soft c says /s/, not /k/.",
       "text": "The letter c is soft in ice and in cents. It says the /s/ sound, not the /k/ sound."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Has a soft c?",
       "label": "ice",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like ice?",
       "items": [
        {
         "word": "ice",
         "answer": "yes"
        },
        {
         "word": "cat",
         "answer": "no"
        },
        {
         "word": "face",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "cents",
         "answer": "yes"
        },
        {
         "word": "cap",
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
        "ice": "img/u17pics/ice.webp",
        "face": "img/u17pics/face.webp",
        "cents": "img/u17pics/cents.webp",
        "mice": "img/u17pics/mice.webp",
        "prince": "img/u17pics/prince.webp",
        "dance": "img/u17pics/dance.webp"
       },
       "rounds": [
        {
         "answer": "ice",
         "say": [
          "ice"
         ],
         "choices": [
          "ice",
          "face",
          "cents"
         ]
        },
        {
         "answer": "face",
         "say": [
          "face"
         ],
         "choices": [
          "face",
          "cents",
          "mice"
         ]
        },
        {
         "answer": "cents",
         "say": [
          "cents"
         ],
         "choices": [
          "cents",
          "mice",
          "prince"
         ]
        },
        {
         "answer": "mice",
         "say": [
          "mice"
         ],
         "choices": [
          "mice",
          "prince",
          "dance"
         ]
        },
        {
         "answer": "prince",
         "say": [
          "prince"
         ],
         "choices": [
          "prince",
          "dance",
          "ice"
         ]
        },
        {
         "answer": "dance",
         "say": [
          "dance"
         ],
         "choices": [
          "dance",
          "ice",
          "face"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "ice",
       "choices": [
        "ice",
        "ike",
        "itch"
       ]
      },
      {
       "word": "nice",
       "choices": [
        "nice",
        "night",
        "nine"
       ]
      },
      {
       "word": "face",
       "choices": [
        "face",
        "fake",
        "fan"
       ]
      },
      {
       "word": "race",
       "choices": [
        "race",
        "rake",
        "rain"
       ]
      },
      {
       "word": "place",
       "choices": [
        "place",
        "plate",
        "play"
       ]
      }
     ],
     "bellWords": [
      "ice",
      "nice",
      "face",
      "race",
      "place",
      "cents",
      "mice",
      "prince",
      "space",
      "dance",
      "rice",
      "cat"
     ],
     "build": [
      {
       "word": "ice",
       "a": "i",
       "b": "ce",
       "altA": "i",
       "altB": "ke"
      },
      {
       "word": "nice",
       "a": "n",
       "b": "ice",
       "altA": "n",
       "altB": "ine"
      },
      {
       "word": "face",
       "a": "f",
       "b": "ace",
       "altA": "f",
       "altB": "ake"
      },
      {
       "word": "race",
       "a": "r",
       "b": "ace",
       "altA": "r",
       "altB": "ake"
      },
      {
       "word": "place",
       "a": "pl",
       "b": "ace",
       "altA": "pl",
       "altB": "ate"
      }
     ],
     "chains": [
      [
       "ice",
       "nice",
       "rice"
      ],
      [
       "face",
       "race",
       "place"
      ]
     ],
     "bins": [
      {
       "id": "ce",
       "label": "soft c"
      },
      {
       "id": "hard",
       "label": "hard c"
      }
     ],
     "sortPrompt": "Read the word. Is the c soft or hard?",
     "sort": [
      {
       "word": "ice",
       "bin": "ce"
      },
      {
       "word": "nice",
       "bin": "ce"
      },
      {
       "word": "face",
       "bin": "ce"
      },
      {
       "word": "cents",
       "bin": "ce"
      },
      {
       "word": "cat",
       "bin": "hard"
      },
      {
       "word": "cap",
       "bin": "hard"
      },
      {
       "word": "mice",
       "bin": "ce"
      },
      {
       "word": "clip",
       "bin": "hard"
      }
     ],
     "fishLabel": "has a soft c",
     "fishYes": [
      "ice",
      "nice",
      "face",
      "race",
      "place",
      "cents",
      "mice",
      "prince"
     ],
     "fishNo": [
      "cat",
      "cap",
      "cup",
      "clip",
      "crab",
      "duck"
     ],
     "sentences": [
      {
       "text": "Zip and Frill slid on the ice.",
       "words": ["Zip", "and", "Frill", "slid", "on", "the", "ice."]
      },
      {
       "text": "We can dance on this ice!",
       "words": [
        "We",
        "can",
        "dance",
        "on",
        "this",
        "ice!"
       ]
      },
      {
       "text": "A prince had a nice face.",
       "words": [
        "A",
        "prince",
        "had",
        "a",
        "nice",
        "face."
       ]
      },
      {
       "text": "This is a nice place!",
       "words": [
        "This",
        "is",
        "a",
        "nice",
        "place!"
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "ice": "img/u17pics/ice.webp",
      "face": "img/u17pics/face.webp",
      "cents": "img/u17pics/cents.webp",
      "mice": "img/u17pics/mice.webp",
      "prince": "img/u17pics/prince.webp",
      "dance": "img/u17pics/dance.webp",
      "rice": "img/u17pics/rice.webp",
      "place": "img/u17pics/place.webp",
      "cat": "img/u1pics/cat.webp",
      "bell": "img/u1pics/bell.webp",
      "cap": "img/u1pics/cap.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u17/u171/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u17/u171/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u17/u171/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u17/u171/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u17/u171/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u17/u171/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u17/u171/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u17/u171/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u17/u171/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u17/u171/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u17/u171/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u17/u171/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u17/u171/check"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill went to the ice.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "went",
        "to",
        "the",
        "ice."
       ],
       "img": "img/u171_p01.webp",
       "audio": "audio/u171_s_1.mp3"
      },
      {
       "text": "\"We can dance on this ice!\" said Frill.",
       "words": [
        "\"We",
        "can",
        "dance",
        "on",
        "this",
        "ice!\"",
        "said",
        "Frill."
       ],
       "img": "img/u171_p02.webp",
       "audio": "audio/u171_s_2.mp3"
      },
      {
       "text": "A prince with a nice face did a dance.",
       "words": [
        "A",
        "prince",
        "with",
        "a",
        "nice",
        "face",
        "did",
        "a",
        "dance."
       ],
       "img": "img/u171_p03.webp",
       "audio": "audio/u171_s_3.mp3"
      },
      {
       "text": "Mice raced and slid twice.",
       "words": [
        "Mice",
        "raced",
        "and",
        "slid",
        "twice."
       ],
       "img": "img/u171_p04.webp",
       "audio": "audio/u171_s_4.mp3"
      },
      {
       "text": "Zip spent ten cents on a slice of rice.",
       "words": [
        "Zip",
        "spent",
        "ten",
        "cents",
        "on",
        "a",
        "slice",
        "of",
        "rice."
       ],
       "img": "img/u171_p05.webp",
       "audio": "audio/u171_s_5.mp3"
      },
      {
       "text": "\"This is a nice place!\" said Frill.",
       "words": [
        "\"This",
        "is",
        "a",
        "nice",
        "place!\"",
        "said",
        "Frill."
       ],
       "img": "img/u171_p06.webp",
       "audio": "audio/u171_s_6.mp3"
      }
     ]
    },
    {
     "key": "u172",
     "sentencePics": {
      "A giant kept a gem in a cage.": "img/u172_p01.webp",
      "That gem is huge!": "img/u172_p02.webp",
      "Frill had a page on magic.": "img/u172_p03.webp",
      "A giant is on a stage.": "img/sentpics/u172_stage.webp"
     },
     "n": "17.2",
     "unit": 17,
     "name": "soft g",
     "cardTitle": "soft g",
     "storyTitle": "The Giant's Gem",
     "blurb": "When g is followed by e, i, or y, it is soft. It says /j/, as in gem and giant.",
     "routine": {
      "songName": "Sing and hear soft g"
     },
     "stopNames": {
      "meet": "Meet soft g"
     },
     "focus": [
      "ge",
      "gi",
      "gy"
     ],
     "focusKind": "pattern",
     "vowels": "aeiou",
     "label": "soft g",
     "keyword": "gem",
     "meet": [
      {
       "who": "zip",
       "audio": "u17g_p_u172_m1",
       "word": "gem",
       "chips": [
        "gum",
        "gem"
       ],
       "sayWords": ["gum", "gem"],
       "cap": "Gum, gem. The letter g is soft in gem. It says /j/.",
       "text": "In gem, the letter g is soft. It says the /j/ sound, as in gem."
      },
      {
       "who": "frill",
       "audio": "u17g_p_u172_m2",
       "big": "g",
       "mouth": "foundation/img/mouths/mouth_j.jpg",
       "chips": [
        "gem",
        "cage",
        "giant",
        "page"
       ],
       "sayWords": ["gem", "cage", "giant", "page"],
       "cap": "g is soft before e, i, or y.",
       "text": "When the letter g is followed by e, i, or y, it is soft. It says the /j/ sound. Say the words with me."
      },
      {
       "who": "zip",
       "audio": "u17g_p_u172_m3",
       "word": "giant",
       "chips": [
        "gem",
        "giant",
        "cage",
        "huge"
       ],
       "sayWords": ["gem", "giant", "cage", "huge"],
       "cap": "soft g says /j/, not the hard /g/.",
       "text": "The letter g is soft in gem and in giant. It says the /j/ sound, not the hard /g/ sound."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Has a soft g?",
       "label": "gem",
       "pre": "Does it sound like ",
       "post": "?",
       "line": "Does it sound like gem?",
       "items": [
        {
         "word": "gem",
         "answer": "yes"
        },
        {
         "word": "pig",
         "answer": "no"
        },
        {
         "word": "cage",
         "answer": "yes"
        },
        {
         "word": "bell",
         "answer": "no"
        },
        {
         "word": "giant",
         "answer": "yes"
        },
        {
         "word": "flag",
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
        "gem": "img/u17pics/gem.webp",
        "cage": "img/u17pics/cage.webp",
        "page": "img/u17pics/page.webp",
        "giant": "img/u17pics/giant.webp",
        "magic": "img/u17pics/magic.webp",
        "stage": "img/u17pics/stage.webp"
       },
       "rounds": [
        {
         "answer": "gem",
         "say": [
          "gem"
         ],
         "choices": [
          "gem",
          "cage",
          "page"
         ]
        },
        {
         "answer": "cage",
         "say": [
          "cage"
         ],
         "choices": [
          "cage",
          "page",
          "giant"
         ]
        },
        {
         "answer": "page",
         "say": [
          "page"
         ],
         "choices": [
          "page",
          "giant",
          "magic"
         ]
        },
        {
         "answer": "giant",
         "say": [
          "giant"
         ],
         "choices": [
          "giant",
          "magic",
          "stage"
         ]
        },
        {
         "answer": "magic",
         "say": [
          "magic"
         ],
         "choices": [
          "magic",
          "stage",
          "gem"
         ]
        },
        {
         "answer": "stage",
         "say": [
          "stage"
         ],
         "choices": [
          "stage",
          "gem",
          "cage"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "gem",
       "choices": [
        "gem",
        "gum",
        "got"
       ]
      },
      {
       "word": "cage",
       "choices": [
        "cage",
        "cake",
        "cape"
       ]
      },
      {
       "word": "page",
       "choices": [
        "page",
        "pale",
        "pay"
       ]
      },
      {
       "word": "age",
       "choices": [
        "age",
        "ape",
        "ate"
       ]
      },
      {
       "word": "huge",
       "choices": [
        "huge",
        "hug",
        "hose"
       ]
      }
     ],
     "bellWords": [
      "gem",
      "cage",
      "page",
      "age",
      "huge",
      "giant",
      "magic",
      "stage",
      "change",
      "strange",
      "gym",
      "got"
     ],
     "build": [
      {
       "word": "gem",
       "a": "g",
       "b": "em",
       "altA": "g",
       "altB": "um"
      },
      {
       "word": "cage",
       "a": "c",
       "b": "age",
       "altA": "c",
       "altB": "ake"
      },
      {
       "word": "page",
       "a": "p",
       "b": "age",
       "altA": "p",
       "altB": "ale"
      },
      {
       "word": "huge",
       "a": "h",
       "b": "uge",
       "altA": "h",
       "altB": "ug"
      },
      {
       "word": "giant",
       "a": "gi",
       "b": "ant",
       "altA": "g",
       "altB": "ift"
      }
     ],
     "chains": [
      [
       "age",
       "page",
       "stage"
      ],
      [
       "gem",
       "gym"
      ]
     ],
     "bins": [
      {
       "id": "ge",
       "label": "soft g"
      },
      {
       "id": "hard",
       "label": "hard g"
      }
     ],
     "sortPrompt": "Read the word. Is the g soft or hard?",
     "sort": [
      {
       "word": "gem",
       "bin": "ge"
      },
      {
       "word": "cage",
       "bin": "ge"
      },
      {
       "word": "page",
       "bin": "ge"
      },
      {
       "word": "giant",
       "bin": "ge"
      },
      {
       "word": "got",
       "bin": "hard"
      },
      {
       "word": "gum",
       "bin": "hard"
      },
      {
       "word": "magic",
       "bin": "ge"
      },
      {
       "word": "flag",
       "bin": "hard"
      }
     ],
     "fishLabel": "has a soft g",
     "fishYes": [
      "gem",
      "cage",
      "page",
      "huge",
      "giant",
      "magic",
      "stage",
      "age"
     ],
     "fishNo": [
      "got",
      "gum",
      "gift",
      "flag",
      "frog",
      "bag"
     ],
     "sentences": [
      {
       "text": "A giant kept a gem in a cage.",
       "words": [
        "A",
        "giant",
        "kept",
        "a",
        "gem",
        "in",
        "a",
        "cage."
       ]
      },
      {
       "text": "That gem is huge!",
       "words": [
        "That",
        "gem",
        "is",
        "huge!"
       ]
      },
      {
       "text": "Frill had a page on magic.",
       "words": [
        "Frill",
        "had",
        "a",
        "page",
        "on",
        "magic."
       ]
      },
      {
       "text": "A giant is on a stage.",
       "words": ["A", "giant", "is", "on", "a", "stage."]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "gem": "img/u17pics/gem.webp",
      "cage": "img/u17pics/cage.webp",
      "page": "img/u17pics/page.webp",
      "giant": "img/u17pics/giant.webp",
      "magic": "img/u17pics/magic.webp",
      "stage": "img/u17pics/stage.webp",
      "huge": "img/u17pics/huge.webp",
      "pig": "img/u1pics/pig.webp",
      "bell": "img/u1pics/bell.webp",
      "flag": "img/u2pics/flag.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u17/u172/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u17/u172/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u17/u172/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u17/u172/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u17/u172/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u17/u172/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u17/u172/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u17/u172/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u17/u172/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u17/u172/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u17/u172/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u17/u172/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip’s Check",
       "href": "#/u17/u172/check"
      }
     ],
     "story": [
      {
       "text": "A giant kept a gem in a cage.",
       "words": [
        "A",
        "giant",
        "kept",
        "a",
        "gem",
        "in",
        "a",
        "cage."
       ],
       "img": "img/u172_p01.webp",
       "audio": "audio/u172_s_1.mp3"
      },
      {
       "text": "\"That gem is huge!\" said Zip.",
       "words": [
        "\"That",
        "gem",
        "is",
        "huge!\"",
        "said",
        "Zip."
       ],
       "img": "img/u172_p02.webp",
       "audio": "audio/u172_s_2.mp3"
      },
      {
       "text": "Frill had a page on magic.",
       "words": [
        "Frill",
        "had",
        "a",
        "page",
        "on",
        "magic."
       ],
       "img": "img/u172_p03.webp",
       "audio": "audio/u172_s_3.mp3"
      },
      {
       "text": "The cage came open. The gem fell.",
       "words": [
        "The",
        "cage",
        "came",
        "open.",
        "The",
        "gem",
        "fell."
       ],
       "img": "img/u172_p04.webp",
       "audio": "audio/u172_s_4.mp3"
      },
      {
       "text": "Zip was gentle and put the gem back.",
       "words": [
        "Zip",
        "was",
        "gentle",
        "and",
        "put",
        "the",
        "gem",
        "back."
       ],
       "img": "img/u172_p05.webp",
       "audio": "audio/u172_s_5.mp3"
      },
      {
       "text": "\"What a strange age!\" said Frill.",
       "words": [
        "\"What",
        "a",
        "strange",
        "age!\"",
        "said",
        "Frill."
       ],
       "img": "img/u172_p06.webp",
       "audio": "audio/u172_s_6.mp3"
      }
     ]
    }
   ],
   "themes": {
    "17": {
     "unit": 17,
     "name": "Soft c and g",
     "sounds": "soft c · soft g",
     "shape": "bell",
     "bellImg": "img/u17-bell.webp",
     "opening": "img/u17-cheer.webp",
     "wide": "img/u17-trail-wide.webp",
     "phone": "img/u17-trail-phone.webp",
     "cheer": "img/u17-cheer.webp",
     "cheerPhone": "img/u17-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#5fb4ec"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet soft c and g"
     },
     "intro": "Unit 17. Soft c and g. Tap a lesson.",
     "wideP": [
      [
       78,
       88
      ],
      [
       58,
       92
      ],
      [
       36,
       88
      ],
      [
       18,
       76
      ],
      [
       14,
       60
      ],
      [
       20,
       44
      ],
      [
       38,
       34
      ],
      [
       58,
       30
      ],
      [
       76,
       36
      ],
      [
       88,
       24
      ]
     ],
     "phoneP": [
      [
       78,
       90
      ],
      [
       56,
       94
      ],
      [
       32,
       90
      ],
      [
       16,
       78
      ],
      [
       12,
       62
      ],
      [
       16,
       46
      ],
      [
       32,
       34
      ],
      [
       54,
       28
      ],
      [
       74,
       32
      ],
      [
       88,
       22
      ]
     ],
     "frillPhone": [
      50,
      36,
      99,
      96
     ],
     "frillWide": [
      56,
      26,
      99,
      96
     ],
     "bell": "#5fb4ec",
     "bellDark": "#2a7fb8",
     "bellSoft": "#d7eefb",
     "bellName": "light blue",
     "trail": "crescent",
     "openingAlt": "Zip and Frill cheer under two light-blue bells at the tips of a letter-C crescent bay, with an ice dance on the lagoon and a gem in a cage in the morning light."
    }
   },
   "songs": {
    "u171": {
     "src": null,
     "cutEnd": null,
     "title": "The Nice Ice",
     "cover": {
      "src": "img/u171-song-cover.jpg",
      "alt": "A tropical lagoon frozen into a funny ice dance floor, a small prince, racing mice, a slice of rice on a plate"
     },
     "letters": [],
     "pics": {
      "ice": {
       "src": "img/u17pics/ice.webp",
       "alt": "ice"
      },
      "face": {
       "src": "img/u17pics/face.webp",
       "alt": "face"
      },
      "cents": {
       "src": "img/u17pics/cents.webp",
       "alt": "cents"
      },
      "mice": {
       "src": "img/u17pics/mice.webp",
       "alt": "mice"
      },
      "prince": {
       "src": "img/u17pics/prince.webp",
       "alt": "prince"
      },
      "dance": {
       "src": "img/u17pics/dance.webp",
       "alt": "dance"
      }
     },
     "lyrics": [
      {
       "text": "/s/, /s/, soft c! (Soft c!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Ice, nice, face, dance! (/s/!)",
       "at": 4,
       "pics": [
        "ice",
        "face",
        "dance"
       ]
      },
      {
       "text": "We danced on the ice, it felt so nice, (Nice!)",
       "at": 8,
       "pics": [
        "ice",
        "dance"
       ]
      },
      {
       "text": "A prince with a nice face spun twice! (Spin!)",
       "at": 12,
       "pics": [
        "prince",
        "face"
       ]
      },
      {
       "text": "Mice raced by, then Zip spent ten cents, (Cents!)",
       "at": 16,
       "pics": [
        "mice",
        "cents"
       ]
      },
      {
       "text": "On a slice of rice. What a nice event! (Rice!)",
       "at": 20,
       "pics": [
        "rice"
       ]
      },
      {
       "text": "C before e, i, or y says /s/! (/s/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Ice, cents, prince, dance! (/s/!)",
       "at": 28,
       "pics": [
        "ice",
        "cents",
        "prince",
        "dance"
       ]
      }
     ],
     marks: FM([
      "ce",
      "ci",
      "cy"
     ])
    },
    "u172": {
     "src": null,
     "cutEnd": null,
     "title": "The Giant's Gem",
     "cover": {
      "src": "img/u172-song-cover.jpg",
      "alt": "A friendly giant holding a glowing gem, a wooden cage, a book with a magic page, lagoon light"
     },
     "letters": [],
     "pics": {
      "gem": {
       "src": "img/u17pics/gem.webp",
       "alt": "gem"
      },
      "cage": {
       "src": "img/u17pics/cage.webp",
       "alt": "cage"
      },
      "page": {
       "src": "img/u17pics/page.webp",
       "alt": "page"
      },
      "giant": {
       "src": "img/u17pics/giant.webp",
       "alt": "giant"
      },
      "magic": {
       "src": "img/u17pics/magic.webp",
       "alt": "magic"
      },
      "stage": {
       "src": "img/u17pics/stage.webp",
       "alt": "stage"
      }
     },
     "lyrics": [
      {
       "text": "/j/, /j/, soft g! (Soft g!)",
       "at": 0,
       "pics": []
      },
      {
       "text": "Gem, cage, page, giant! (/j/!)",
       "at": 4,
       "pics": [
        "gem",
        "cage",
        "page",
        "giant"
       ]
      },
      {
       "text": "A giant kept a huge gem in a cage, (Gem!)",
       "at": 8,
       "pics": [
        "giant",
        "gem",
        "cage"
       ]
      },
      {
       "text": "Frill had a page on magic to read! (Page!)",
       "at": 12,
       "pics": [
        "page",
        "magic"
       ]
      },
      {
       "text": "The cage popped open. The gem fell down, (Pop!)",
       "at": 16,
       "pics": [
        "cage",
        "gem"
       ]
      },
      {
       "text": "Zip was gentle and put it back in town! (Back!)",
       "at": 20,
       "pics": [
        "gem"
       ]
      },
      {
       "text": "G before e, i, or y says /j/! (/j/!)",
       "at": 24,
       "pics": []
      },
      {
       "text": "Gem, giant, cage, page! (/j/!)",
       "at": 28,
       "pics": [
        "gem",
        "giant",
        "cage",
        "page"
       ]
      }
     ],
     marks: FM([
      "ge",
      "gi",
      "gy"
     ])
    }
   },
   "kind": {
    "u171": "ending",
    "u172": "ending"
   },
   "ask": {
    "u171": [
     {
      "q": "Where did they dance?",
      "line": "We can dance on this ice, said Frill.",
      "choices": [
       "ice",
       "rice",
       "fence"
      ],
      "answer": "ice"
     },
     {
      "q": "What did Zip spend?",
      "line": "Zip spent ten cents on a slice of rice.",
      "choices": [
       "cents",
       "mice",
       "prince"
      ],
      "answer": "cents"
     }
    ],
    "u172": [
     {
      "q": "Where was the gem?",
      "line": "A giant kept a gem in a cage.",
      "choices": [
       "cage",
       "page",
       "stage"
      ],
      "answer": "cage"
     },
     {
      "q": "Who put the gem back?",
      "line": "Zip was gentle and put the gem back.",
      "choices": [
       "Zip",
       "Frill",
       "giant"
      ],
      "answer": "Zip"
     }
    ]
   },
   "review": "#/u17/review"
  });
})();
