/* Unit 21 Prefixes (21.1 un- dis-, 21.2 re- pre-) on the gem trail (Dec 2026). UFLI Foundations order after Suffix Spelling Rules, original content. Rainbow bells. Loaded before js/gemtrail.js. Older games: js/u1012.js with data_u21.js (#/u21/u211/hear ...). */
(function () {
  /* Songs: the lesson's spelling pattern (tch, dge, ar ...) is colored in each lyric word. */
  function FM(list) {
    /* '=word' entries (suffix and prefix units): color only those whole words, and only the suffix at the end (tower, holler stay plain). */
    const only = list.filter((f) => f[0] === '=').map((f) => f.slice(1));
    /* '<' marks a prefix unit (Unit 21): color only the prefix at the start (un in unlock, not in fun or uncle). */
    const pre = list.indexOf('<') >= 0;
    const L = list.filter((f) => f[0] !== '=' && f !== '<').sort((a, b) => b.length - a.length);
    return function (tok) {
      const s = String(tok).toLowerCase().replace(/[^a-z]/g, '');
      if (only.length && only.indexOf(s) < 0) return null;
      for (const f of L) {
        const i = only.length ? (pre ? (s.indexOf(f) === 0 ? 0 : -1) : (s.endsWith(f) ? s.length - f.length : -1)) : s.indexOf(f);
        if (i >= 0) { const o = {}; for (let k = 0; k < f.length; k++) o[i + k] = 1; return o; }
      }
      return null;
    };
  }
  window.IR_GT_PACKS = window.IR_GT_PACKS || [];
  window.IR_GT_PACKS.push({
   "units": {
    "21": {
     "name": "Prefixes",
     "sounds": "un- · pre- · re- · dis-"
    }
   },
   "lessons": [
    {
     "key": "u211",
     "sentencePics": {
      "Zip unzipped his satchel.": "img/u211_p01.webp",
      "The snack had disappeared!": "img/u211_p02.webp",
      "A crab unwrapped the snack.": "img/u211_p05.webp",
      "Now Zip can unlock his snack box.": "img/u211_p06.webp"
     },
     "n": "21.1",
     "unit": 21,
     "name": "un- and dis-",
     "cardTitle": "un- and dis-",
     "storyTitle": "The Snack That Disappeared",
     "blurb": "The prefixes un- and dis- mean not, or the opposite: lock, unlock. Agree, disagree. Cover the prefix and a real word is left.",
     "routine": {
      "songName": "Sing un- and dis-"
     },
     "stopNames": {
      "meet": "Meet un- and dis-"
     },
     "focus": [
      "dis",
      "un"
     ],
     "focusKind": "prefix",
     "vowels": "aeiou",
     "label": "un- or dis-",
     "keyword": "unlock",
     "meet": [
      {
       "who": "zip",
       "audio": "u21g_p_u211_m1",
       "word": "unlock",
       "chips": [
        "lock",
        "unlock",
        "zip",
        "unzip"
       ],
       "sayWords": ["lock", "unlock", "zip", "unzip"],
       "cap": "un- means not, or the opposite.",
       "text": "The prefix un- goes at the front of a word and flips it."
      },
      {
       "who": "frill",
       "audio": "u21g_p_u211_m2",
       "word": "disagree",
       "chips": [
        "agree",
        "disagree",
        "like",
        "dislike"
       ],
       "sayWords": ["agree", "disagree", "like", "dislike"],
       "cap": "dis- flips a word too.",
       "text": "The prefix dis- also means not, or the opposite. Read the prefix, then the base word."
      },
      {
       "who": "zip",
       "audio": "u21g_p_u211_m3",
       "word": "unhappy",
       "chips": [
        "unhappy",
        "uncle",
        "under"
       ],
       "sayWords": ["unhappy", "uncle", "under"],
       "cap": "Cover it. Is a real word left?",
       "text": "Cover un, and happy is left. That is a real word, so un is a prefix. Uncle: cover un, and cle is left. Not a word, so uncle has no prefix."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it start with un?",
       "label": "unlock",
       "pre": "Does it start like ",
       "post": "?",
       "line": "Does it start like unlock?",
       "items": [
        {
         "word": "unlock",
         "answer": "yes"
        },
        {
         "word": "dislike",
         "answer": "no"
        },
        {
         "word": "unzip",
         "answer": "yes"
        },
        {
         "word": "disagree",
         "answer": "no"
        },
        {
         "word": "untie",
         "answer": "yes"
        },
        {
         "word": "unpack",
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
        "unlock": "img/u21pics/unlock.webp",
        "unzip": "img/u21pics/unzip.webp",
        "untie": "img/u21pics/untie.webp",
        "unwrap": "img/u21pics/unwrap.webp",
        "disagree": "img/u21pics/disagree.webp",
        "dislike": "img/u21pics/dislike.webp"
       },
       "rounds": [
        {
         "answer": "unlock",
         "say": [
          "unlock"
         ],
         "choices": [
          "unlock",
          "unzip",
          "untie"
         ]
        },
        {
         "answer": "unzip",
         "say": [
          "unzip"
         ],
         "choices": [
          "unzip",
          "untie",
          "unwrap"
         ]
        },
        {
         "answer": "untie",
         "say": [
          "untie"
         ],
         "choices": [
          "untie",
          "unwrap",
          "disagree"
         ]
        },
        {
         "answer": "unwrap",
         "say": [
          "unwrap"
         ],
         "choices": [
          "unwrap",
          "disagree",
          "dislike"
         ]
        },
        {
         "answer": "disagree",
         "say": [
          "disagree"
         ],
         "choices": [
          "disagree",
          "dislike",
          "unlock"
         ]
        },
        {
         "answer": "dislike",
         "say": [
          "dislike"
         ],
         "choices": [
          "dislike",
          "unlock",
          "unzip"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "unlock",
       "choices": [
        "unlock",
        "lock",
        "unpack"
       ]
      },
      {
       "word": "unzip",
       "choices": [
        "unzip",
        "zip",
        "untie"
       ]
      },
      {
       "word": "dislike",
       "choices": [
        "dislike",
        "like",
        "disagree"
       ]
      },
      {
       "word": "unhappy",
       "choices": [
        "unhappy",
        "happy",
        "unfair"
       ]
      },
      {
       "word": "disappear",
       "choices": [
        "disappear",
        "appear",
        "dislike"
       ]
      }
     ],
     "bellWords": [
      "unlock",
      "unzip",
      "dislike",
      "unhappy",
      "disappear",
      "unwrap",
      "untie",
      "disagree",
      "unpack",
      "unplug",
      "unfair",
      "lock"
     ],
     "build": [
      {
       "word": "unlock",
       "a": "un",
       "b": "lock",
       "altA": "dis",
       "altB": "look"
      },
      {
       "word": "dislike",
       "a": "dis",
       "b": "like",
       "altA": "un",
       "altB": "lick"
      },
      {
       "word": "unzip",
       "a": "un",
       "b": "zip",
       "altA": "dis",
       "altB": "zap"
      },
      {
       "word": "unpack",
       "a": "un",
       "b": "pack",
       "altA": "dis",
       "altB": "peck"
      },
      {
       "word": "disagree",
       "a": "dis",
       "b": "agree",
       "altA": "un",
       "altB": "agreed"
      }
     ],
     "chains": [
      [
       "lock",
       "unlock",
       "unlocked"
      ],
      [
       "like",
       "dislike",
       "disliked"
      ]
     ],
     "bins": [
      {
       "id": "un",
       "label": "un-"
      },
      {
       "id": "dis",
       "label": "dis-"
      }
     ],
     "sortPrompt": "Read the word. Does it start with un- or dis-?",
     "sort": [
      {
       "word": "unlock",
       "bin": "un"
      },
      {
       "word": "unzip",
       "bin": "un"
      },
      {
       "word": "unfair",
       "bin": "un"
      },
      {
       "word": "unwrap",
       "bin": "un"
      },
      {
       "word": "dislike",
       "bin": "dis"
      },
      {
       "word": "disagree",
       "bin": "dis"
      },
      {
       "word": "disappear",
       "bin": "dis"
      },
      {
       "word": "disobey",
       "bin": "dis"
      }
     ],
     "fishLabel": "has un- or dis-",
     "fishYes": [
      "unlock",
      "unzip",
      "unhappy",
      "disappear",
      "disagree",
      "dislike"
     ],
     "fishNo": [
      "uncle",
      "under",
      "until",
      "dish",
      "disk",
      "fun"
     ],
     "sentences": [
      {
       "text": "Zip unzipped his satchel.",
       "words": [
        "Zip",
        "unzipped",
        "his",
        "satchel."
       ]
      },
      {
       "text": "The snack had disappeared!",
       "words": [
        "The",
        "snack",
        "had",
        "disappeared!"
       ]
      },
      {
       "text": "A crab unwrapped the snack.",
       "words": [
        "A",
        "crab",
        "unwrapped",
        "the",
        "snack."
       ]
      },
      {
       "text": "Now Zip can unlock his snack box.",
       "words": [
        "Now",
        "Zip",
        "can",
        "unlock",
        "his",
        "snack",
        "box."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "unlock": "img/u21pics/unlock.webp",
      "unzip": "img/u21pics/unzip.webp",
      "untie": "img/u21pics/untie.webp",
      "unwrap": "img/u21pics/unwrap.webp",
      "unpack": "img/u21pics/unpack.webp",
      "unhappy": "img/u21pics/unhappy.webp",
      "unplug": "img/u21pics/unplug.webp",
      "disappear": "img/u21pics/disappear.webp",
      "disagree": "img/u21pics/disagree.webp",
      "dislike": "img/u21pics/dislike.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u21/u211/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u21/u211/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u21/u211/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u21/u211/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u21/u211/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u21/u211/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u21/u211/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u21/u211/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u21/u211/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u21/u211/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u21/u211/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u21/u211/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u21/u211/check"
      }
     ],
     "story": [
      {
       "text": "Zip unzipped his satchel to get his snack.",
       "words": [
        "Zip",
        "unzipped",
        "his",
        "satchel",
        "to",
        "get",
        "his",
        "snack."
       ],
       "img": "img/u211_p01.webp",
       "audio": "audio/u211_s_1.mp3"
      },
      {
       "text": "But the snack had disappeared!",
       "words": [
        "But",
        "the",
        "snack",
        "had",
        "disappeared!"
       ],
       "img": "img/u211_p02.webp",
       "audio": "audio/u211_s_2.mp3"
      },
      {
       "text": "\"That is unfair!\" said Zip. He was very unhappy.",
       "words": [
        "\"That",
        "is",
        "unfair!\"",
        "said",
        "Zip.",
        "He",
        "was",
        "very",
        "unhappy."
       ],
       "img": "img/u211_p03.webp",
       "audio": "audio/u211_s_3.mp3"
      },
      {
       "text": "Frill spotted a crab that looked a little too happy.",
       "words": [
        "Frill",
        "spotted",
        "a",
        "crab",
        "that",
        "looked",
        "a",
        "little",
        "too",
        "happy."
       ],
       "img": "img/u211_p04.webp",
       "audio": "audio/u211_s_4.mp3"
      },
      {
       "text": "The crab had unwrapped the snack and eaten every crumb.",
       "words": [
        "The",
        "crab",
        "had",
        "unwrapped",
        "the",
        "snack",
        "and",
        "eaten",
        "every",
        "crumb."
       ],
       "img": "img/u211_p05.webp",
       "audio": "audio/u211_s_5.mp3"
      },
      {
       "text": "Now Zip keeps his snacks in a box that only he can unlock.",
       "words": [
        "Now",
        "Zip",
        "keeps",
        "his",
        "snacks",
        "in",
        "a",
        "box",
        "that",
        "only",
        "he",
        "can",
        "unlock."
       ],
       "img": "img/u211_p06.webp",
       "audio": "audio/u211_s_6.mp3"
      }
     ],
     "focusWords": [
      "disagree",
      "disappear",
      "disappeared",
      "dislike",
      "disobey",
      "unfair",
      "unhappy",
      "unkind",
      "unlock",
      "unpack",
      "unplug",
      "untie",
      "unwrap",
      "unwrapped",
      "unzip",
      "unzipped"
     ]
    },
    {
     "key": "u212",
     "sentencePics": {
      "We will rebuild it, said Frill.": "img/u212_p03.webp",
      "They refilled the buckets.": "img/u212_p04.webp",
      "Zip repainted the flags.": "img/u212_p04.webp"
     },
     "n": "21.2",
     "unit": 21,
     "name": "re- and pre-",
     "cardTitle": "re- and pre-",
     "storyTitle": "The Sandcastle Redo",
     "blurb": "The prefix re- means again: build, rebuild. The prefix pre- means before: heat, preheat. Cover the prefix and a real word is left.",
     "routine": {
      "songName": "Sing re- and pre-"
     },
     "stopNames": {
      "meet": "Meet re- and pre-"
     },
     "focus": [
      "pre",
      "re"
     ],
     "focusKind": "prefix",
     "vowels": "aeiou",
     "label": "re- or pre-",
     "keyword": "rebuild",
     "meet": [
      {
       "who": "frill",
       "audio": "u21g_p_u212_m1",
       "word": "rebuild",
       "chips": [
        "build",
        "rebuild",
        "paint",
        "repaint"
       ],
       "sayWords": ["build", "rebuild", "paint", "repaint"],
       "cap": "re- means again.",
       "text": "The prefix re- means again. Rebuild means build it again."
      },
      {
       "who": "zip",
       "audio": "u21g_p_u212_m2",
       "word": "preheat",
       "chips": [
        "heat",
        "preheat",
        "view",
        "preview"
       ],
       "sayWords": ["heat", "preheat", "view", "preview"],
       "cap": "pre- means before.",
       "text": "We preheat the oven before we bake. The prefix pre- means before."
      },
      {
       "who": "frill",
       "audio": "u21g_p_u212_m3",
       "word": "refill",
       "chips": [
        "refill",
        "ready",
        "pretty"
       ],
       "sayWords": ["refill", "ready", "pretty"],
       "cap": "Cover it. Is a real word left?",
       "text": "Cover re, and fill is left, a real word. Ready: cover re, and ady is left. Not a word, so ready has no prefix. Pretty is the same."
      }
     ],
     "pa": [
      {
       "type": "yesno",
       "title": "Does it start with re?",
       "label": "refill",
       "pre": "Does it start like ",
       "post": "?",
       "line": "Does it start like refill?",
       "items": [
        {
         "word": "refill",
         "answer": "yes"
        },
        {
         "word": "preheat",
         "answer": "no"
        },
        {
         "word": "repaint",
         "answer": "yes"
        },
        {
         "word": "preview",
         "answer": "no"
        },
        {
         "word": "rebuild",
         "answer": "yes"
        },
        {
         "word": "retie",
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
        "refill": "img/u21pics/refill.webp",
        "repaint": "img/u21pics/repaint.webp",
        "rebuild": "img/u21pics/rebuild.webp",
        "replant": "img/u21pics/replant.webp",
        "preheat": "img/u21pics/preheat.webp",
        "preview": "img/u21pics/preview.webp"
       },
       "rounds": [
        {
         "answer": "refill",
         "say": [
          "refill"
         ],
         "choices": [
          "refill",
          "repaint",
          "rebuild"
         ]
        },
        {
         "answer": "repaint",
         "say": [
          "repaint"
         ],
         "choices": [
          "repaint",
          "rebuild",
          "replant"
         ]
        },
        {
         "answer": "rebuild",
         "say": [
          "rebuild"
         ],
         "choices": [
          "rebuild",
          "replant",
          "preheat"
         ]
        },
        {
         "answer": "replant",
         "say": [
          "replant"
         ],
         "choices": [
          "replant",
          "preheat",
          "preview"
         ]
        },
        {
         "answer": "preheat",
         "say": [
          "preheat"
         ],
         "choices": [
          "preheat",
          "preview",
          "refill"
         ]
        },
        {
         "answer": "preview",
         "say": [
          "preview"
         ],
         "choices": [
          "preview",
          "refill",
          "repaint"
         ]
        }
       ]
      }
     ],
     "hear": [
      {
       "word": "rebuild",
       "choices": [
        "rebuild",
        "build",
        "repaint"
       ]
      },
      {
       "word": "refill",
       "choices": [
        "refill",
        "fill",
        "reheat"
       ]
      },
      {
       "word": "preheat",
       "choices": [
        "preheat",
        "heat",
        "preview"
       ]
      },
      {
       "word": "rewrite",
       "choices": [
        "rewrite",
        "write",
        "retie"
       ]
      },
      {
       "word": "preview",
       "choices": [
        "preview",
        "view",
        "preheat"
       ]
      }
     ],
     "bellWords": [
      "rebuild",
      "refill",
      "preheat",
      "rewrite",
      "preview",
      "repaint",
      "retie",
      "preschool",
      "reheat",
      "replant",
      "build",
      "rebuilt"
     ],
     "build": [
      {
       "word": "rebuild",
       "a": "re",
       "b": "build",
       "altA": "pre",
       "altB": "built"
      },
      {
       "word": "preheat",
       "a": "pre",
       "b": "heat",
       "altA": "re",
       "altB": "hat"
      },
      {
       "word": "refill",
       "a": "re",
       "b": "fill",
       "altA": "pre",
       "altB": "fell"
      },
      {
       "word": "preview",
       "a": "pre",
       "b": "view",
       "altA": "re",
       "altB": "few"
      },
      {
       "word": "repaint",
       "a": "re",
       "b": "paint",
       "altA": "pre",
       "altB": "pant"
      }
     ],
     "chains": [
      [
       "build",
       "rebuild",
       "rebuilt"
      ],
      [
       "heat",
       "reheat",
       "preheat"
      ]
     ],
     "bins": [
      {
       "id": "re",
       "label": "re-"
      },
      {
       "id": "pre",
       "label": "pre-"
      }
     ],
     "sortPrompt": "Read the word. Does it start with re- or pre-?",
     "sort": [
      {
       "word": "rebuild",
       "bin": "re"
      },
      {
       "word": "refill",
       "bin": "re"
      },
      {
       "word": "repaint",
       "bin": "re"
      },
      {
       "word": "rewrite",
       "bin": "re"
      },
      {
       "word": "preheat",
       "bin": "pre"
      },
      {
       "word": "preview",
       "bin": "pre"
      },
      {
       "word": "preschool",
       "bin": "pre"
      },
      {
       "word": "prepay",
       "bin": "pre"
      }
     ],
     "fishLabel": "has re- or pre-",
     "fishYes": [
      "refill",
      "repaint",
      "rebuild",
      "rewrite",
      "preheat",
      "preview"
     ],
     "fishNo": [
      "ready",
      "red",
      "real",
      "pretty",
      "press",
      "there"
     ],
     "sentences": [
      {
       "text": "A wave knocked the sandcastle flat.",
       "words": [
        "A",
        "wave",
        "knocked",
        "the",
        "sandcastle",
        "flat."
       ]
      },
      {
       "text": "We will rebuild it, said Frill.",
       "words": [
        "We",
        "will",
        "rebuild",
        "it,",
        "said",
        "Frill."
       ]
      },
      {
       "text": "They refilled the buckets.",
       "words": [
        "They",
        "refilled",
        "the",
        "buckets."
       ]
      },
      {
       "text": "Zip repainted the flags.",
       "words": [
        "Zip",
        "repainted",
        "the",
        "flags."
       ]
      }
     ],
     "heart": [],
     "newWords": [],
     "pics": {
      "refill": "img/u21pics/refill.webp",
      "repaint": "img/u21pics/repaint.webp",
      "rebuild": "img/u21pics/rebuild.webp",
      "rewrite": "img/u21pics/rewrite.webp",
      "retie": "img/u21pics/retie.webp",
      "reheat": "img/u21pics/reheat.webp",
      "replant": "img/u21pics/replant.webp",
      "preheat": "img/u21pics/preheat.webp",
      "preschool": "img/u21pics/preschool.webp",
      "preview": "img/u21pics/preview.webp"
     },
     "practice": [
      {
       "id": "oldhear",
       "title": "Hear and Pick",
       "href": "#/u21/u212/hear"
      },
      {
       "id": "oldbells",
       "title": "Ring every bell",
       "href": "#/u21/u212/bells"
      },
      {
       "id": "oldmatch",
       "title": "Match the picture",
       "href": "#/u21/u212/match"
      },
      {
       "id": "oldbuild",
       "title": "Build-a-Word",
       "href": "#/u21/u212/build"
      },
      {
       "id": "oldchain",
       "title": "Word Chains",
       "href": "#/u21/u212/chain"
      },
      {
       "id": "oldscramble",
       "title": "Scrambled Parts",
       "href": "#/u21/u212/scramble"
      },
      {
       "id": "oldfeed",
       "title": "Feed Zip",
       "href": "#/u21/u212/feed"
      },
      {
       "id": "oldsentence",
       "title": "Sentence Bridge",
       "href": "#/u21/u212/sentence"
      },
      {
       "id": "oldsort",
       "title": "Sort the words",
       "href": "#/u21/u212/sort"
      },
      {
       "id": "oldwhich",
       "title": "Tap the letters",
       "href": "#/u21/u212/which"
      },
      {
       "id": "oldrhyme",
       "title": "Rhyme Call",
       "href": "#/u21/u212/rhyme"
      },
      {
       "id": "oldfish",
       "title": "Fish Pond",
       "href": "#/u21/u212/fish"
      },
      {
       "id": "oldcheck",
       "title": "Zip's Check",
       "href": "#/u21/u212/check"
      }
     ],
     "story": [
      {
       "text": "Zip and Frill built a sandcastle by the sea.",
       "words": [
        "Zip",
        "and",
        "Frill",
        "built",
        "a",
        "sandcastle",
        "by",
        "the",
        "sea."
       ],
       "img": "img/u212_p01.webp",
       "audio": "audio/u212_s_1.mp3"
      },
      {
       "text": "Then a big wave came and knocked it flat.",
       "words": [
        "Then",
        "a",
        "big",
        "wave",
        "came",
        "and",
        "knocked",
        "it",
        "flat."
       ],
       "img": "img/u212_p02.webp",
       "audio": "audio/u212_s_2.mp3"
      },
      {
       "text": "\"We will rebuild it,\" said Frill, \"and make it even better.\"",
       "words": [
        "\"We",
        "will",
        "rebuild",
        "it,\"",
        "said",
        "Frill,",
        "\"and",
        "make",
        "it",
        "even",
        "better.\""
       ],
       "img": "img/u212_p03.webp",
       "audio": "audio/u212_s_3.mp3"
      },
      {
       "text": "They refilled the buckets, and Zip repainted the flags.",
       "words": [
        "They",
        "refilled",
        "the",
        "buckets,",
        "and",
        "Zip",
        "repainted",
        "the",
        "flags."
       ],
       "img": "img/u212_p04.webp",
       "audio": "audio/u212_s_4.mp3"
      },
      {
       "text": "\"Let us preview where the waves go first,\" said Zip.",
       "words": [
        "\"Let",
        "us",
        "preview",
        "where",
        "the",
        "waves",
        "go",
        "first,\"",
        "said",
        "Zip."
       ],
       "img": "img/u212_p05.webp",
       "audio": "audio/u212_s_5.mp3"
      },
      {
       "text": "They rebuilt the castle way up high, and the waves could only wave.",
       "words": [
        "They",
        "rebuilt",
        "the",
        "castle",
        "way",
        "up",
        "high,",
        "and",
        "the",
        "waves",
        "could",
        "only",
        "wave."
       ],
       "img": "img/u212_p06.webp",
       "audio": "audio/u212_s_6.mp3"
      }
     ],
     "focusWords": [
      "preheat",
      "prepay",
      "preschool",
      "preview",
      "rebuild",
      "rebuilt",
      "refill",
      "refilled",
      "reheat",
      "repaint",
      "repainted",
      "replant",
      "retie",
      "rewrite",
      "redo"
     ]
    }
   ],
   "themes": {
    "21": {
     "unit": 21,
     "name": "Prefixes",
     "sounds": "un- · pre- · re- · dis-",
     "shape": "bell",
     "bellImg": "img/u21-bell.webp",
     "opening": "img/u21-cheer.webp",
     "wide": "img/u21-trail-wide.webp",
     "phone": "img/u21-trail-phone.webp",
     "cheer": "img/u21-cheer.webp",
     "cheerPhone": "img/u21-cheer-phone.webp",
     "path": {
      "edge": "#6b4a1e",
      "fill": "#f4e4b4",
      "dash": "#3f6fd1"
     },
     "scenery": [],
     "stopNames": {
      "meet": "Meet the prefix"
     },
     "intro": "Unit 21. Prefixes. Tap a lesson.",
     "wideP": [
      [
       13,
       83
      ],
      [
       30,
       83
      ],
      [
       48,
       83
      ],
      [
       66,
       83
      ],
      [
       84,
       80
      ],
      [
       89,
       64
      ],
      [
       78,
       53
      ],
      [
       56,
       53
      ],
      [
       36,
       51
      ],
      [
       20,
       44
      ]
     ],
     "phoneP": [
      [
       17,
       86
      ],
      [
       17,
       73
      ],
      [
       17,
       60
      ],
      [
       17,
       47
      ],
      [
       19,
       34
      ],
      [
       30,
       21
      ],
      [
       50,
       18
      ],
      [
       70,
       22
      ],
      [
       80,
       34
      ],
      [
       77,
       46
      ]
     ],
     "frillPhone": [
      68,
      63,
      97,
      92
     ],
     "frillWide": [
      66,
      6,
      78,
      43
     ],
     "bell": "#3f6fd1",
     "bellDark": "#24468f",
     "bellSoft": "#e3ecfb",
     "bellName": "rainbow",
     "rainbow": true,
     "trail": "horseshoe",
     "openingAlt": "Zip and Frill cheer under a wooden arch hung with six solid bells, red, orange, yellow, green, blue and purple, with a rainbow over the sea.",
     "zipWide": [
      54,
      11,
      66,
      41
     ],
     "zipPhone": [
      44,
      69,
      71,
      92
     ]
    }
   },
   "songs": {
    "u211": {
     "src": null,
     "cutEnd": null,
     "title": "Flip It!",
     "cover": {
      "src": "img/u211-song-cover.jpg",
      "alt": "Zip squints at a smug crab with crumbs on its face while Frill points at it on the beach"
     },
     "letters": [],
     "pics": {
      "unlock": {
       "src": "img/u21pics/unlock.webp",
       "alt": "unlock"
      },
      "disagree": {
       "src": "img/u21pics/disagree.webp",
       "alt": "disagree"
      },
      "unzip": {
       "src": "img/u21pics/unzip.webp",
       "alt": "unzip"
      },
      "disappear": {
       "src": "img/u21pics/disappear.webp",
       "alt": "disappear"
      },
      "unwrap": {
       "src": "img/u21pics/unwrap.webp",
       "alt": "unwrap"
      }
     },
     "lyrics": [
      {
       "text": "Un, un, unlock it! Dis, dis, disagree! (Hey!)",
       "at": 0,
       "pics": [
        "unlock",
        "disagree"
       ]
      },
      {
       "text": "Put /un/ or /dis/ in front, and the word flips. Watch me! (Flip!)",
       "at": 5,
       "pics": []
      },
      {
       "text": "I unzipped my bag, but my snack disappeared! (Oh no!)",
       "at": 10,
       "pics": [
        "unzip",
        "disappear"
       ]
      },
      {
       "text": "A crab unwrapped it. That is unfair, and kind of weird! (So weird!)",
       "at": 15,
       "pics": [
        "unwrap"
       ]
      },
      {
       "text": "Un, un, unlock it! Dis, dis, disagree! (Hey!)",
       "at": 20,
       "pics": [
        "unlock",
        "disagree"
       ]
      },
      {
       "text": "Put /un/ or /dis/ in front, and the word flips. Watch me! (Flip!)",
       "at": 25,
       "pics": []
      }
     ],
     marks: FM([
      "dis",
      "un",
      "<",
      "=disagree",
      "=disappear",
      "=disappeared",
      "=dislike",
      "=disobey",
      "=unfair",
      "=unhappy",
      "=unkind",
      "=unlock",
      "=unpack",
      "=unplug",
      "=untie",
      "=unwrap",
      "=unwrapped",
      "=unzip",
      "=unzipped"
     ])
    },
    "u212": {
     "src": null,
     "cutEnd": null,
     "title": "Again and Before",
     "cover": {
      "src": "img/u212-song-cover.jpg",
      "alt": "Frill refills a bucket with sand while Zip repaints a string of little flags on the beach"
     },
     "letters": [],
     "pics": {
      "rebuild": {
       "src": "img/u21pics/rebuild.webp",
       "alt": "rebuild"
      },
      "preheat": {
       "src": "img/u21pics/preheat.webp",
       "alt": "preheat"
      },
      "preview": {
       "src": "img/u21pics/preview.webp",
       "alt": "preview"
      },
      "refill": {
       "src": "img/u21pics/refill.webp",
       "alt": "refill"
      },
      "repaint": {
       "src": "img/u21pics/repaint.webp",
       "alt": "repaint"
      }
     },
     "lyrics": [
      {
       "text": "Build it, rebuild it, we will do it once more! (Again!)",
       "at": 0,
       "pics": [
        "rebuild"
       ]
      },
      {
       "text": "/re/ means again, and /pre/ comes before! (Before!)",
       "at": 5,
       "pics": [
        "preheat"
       ]
      },
      {
       "text": "A wave knocked our castle flat on the sand, (Splash!)",
       "at": 10,
       "pics": []
      },
      {
       "text": "We preview, we rebuild, we refill. It is grand! (So grand!)",
       "at": 15,
       "pics": [
        "preview",
        "refill"
       ]
      },
      {
       "text": "Build it, rebuild it, we will do it once more! (Again!)",
       "at": 20,
       "pics": [
        "rebuild"
       ]
      },
      {
       "text": "/re/ means again, and /pre/ comes before! (Before!)",
       "at": 25,
       "pics": [
        "preheat"
       ]
      }
     ],
     marks: FM([
      "pre",
      "re",
      "<",
      "=preheat",
      "=prepay",
      "=preschool",
      "=preview",
      "=rebuild",
      "=rebuilt",
      "=refill",
      "=refilled",
      "=reheat",
      "=repaint",
      "=repainted",
      "=replant",
      "=retie",
      "=rewrite",
      "=redo"
     ])
    }
   },
   "kind": {
    "u211": "prefix",
    "u212": "prefix"
   },
   "ask": {
    "u211": [
     {
      "q": "What had disappeared?",
      "line": "But the snack had disappeared!",
      "choices": [
       "snack",
       "satchel",
       "box"
      ],
      "answer": "snack"
     },
     {
      "q": "Who unwrapped the snack?",
      "line": "The crab had unwrapped the snack and eaten every crumb.",
      "choices": [
       "crab",
       "Frill",
       "gull"
      ],
      "answer": "crab"
     }
    ],
    "u212": [
     {
      "q": "What knocked the castle flat?",
      "line": "Then a big wave came and knocked it flat.",
      "choices": [
       "wave",
       "crab",
       "wind"
      ],
      "answer": "wave"
     },
     {
      "q": "Where did they rebuild the castle?",
      "line": "They rebuilt the castle way up high, and the waves could only wave.",
      "choices": [
       "up high",
       "in the sea",
       "on a boat"
      ],
      "answer": "up high"
     }
    ]
   },
   "review": "#/u21/review"
  });
})();
