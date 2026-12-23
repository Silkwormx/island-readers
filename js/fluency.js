/* IR-141: Read to Frill. Optional post-Finish-Bell fluency bonus (Student Mode only),
   Gold Coins, and Frill's Accessory Closet.
   - Fresh, original, level-matched cold-read mini-passages for Foundations Teams 1 to 7 and Units 1 to 22.
   - Silent background timer (no visible clock), tap-a-word whisper hints, private on-device recording (IndexedDB).
   - Effort-based Gold Coins: +1 for finishing a reading, never gated by speed. Zero gambling, zero FOMO. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.h) return;
  const h = IR.h;

  /* ---------- mode ---------- */
  function isTeacher() {
    try {
      if (document.body && document.body.classList.contains('teacher-mode')) return true;
      return localStorage.getItem('ir_teacher_mode') === '1';
    } catch (e) { return false; }
  }

  /* ---------- passages ----------
     Each passage uses only sounds taught up to that lesson (or unit) plus heart words taught by then. */
  const P = {
    f1: { unit: 0, title: 'Sam on a Mat', text: 'Sam sat. Sam sat at a mat. Tam sat at a mat. Sam sat. Tam sat. A mat, a mat! Sam sat at a mat. Tam sat. Sam sat. Sam sat at a mat. Tam sat at a mat. Mats, mats, mats!' },
    f2: { unit: 0, title: 'Pam in the Pit', text: 'Pam is in a pit. Tim is in a pit. Nan is in a pit. Pam taps a tin pan. Tap, tap, tap! Tim fans Pam. Nan fans Tim. Pam naps in the pit. Tim naps. Nan naps. The tin pan is in the pit.' },
    f3: { unit: 0, title: 'The Pup in the Mud', text: 'A pup is in the mud. Mud, mud, mud! Mom pats the pup. Dad pats the pup. I pat the pup. The pup sits in a pot. The pot is hot! Up, pup, up! The pup hops out. Mom naps. Dad naps. The pup naps in the pot.' },
    f4: { unit: 0, title: 'Ben and the Bug', text: 'Ben is in bed. A big bug is in the bed, on Ben! Ben gets up. The bug gets up. Ben gets a bag. The bug gets in the bag! Ben and the bug sit in the sun. The bug naps in the bag. Ben naps on the bed.' },
    f5: { unit: 0, title: 'The Red Wig', text: 'A hen got a red wig. The wind lifts the wig! The wig lands on a big rat. The rat hops and runs. Run, rat, run! The hen runs. The rat runs up a hill. The wig lands on the hill. The hen got the red wig!' },
    f6: { unit: 0, title: 'The Yak and the Box', text: 'A yak got a big box. Is it jam? Yes! It is six jams! A fox and a yak mix the jam. Yum, yum! The fox gets jam on a quilt. The yak gets jam on the quilt. The quilt is red. The yak sits on the quilt. The fox naps in the box.' },
    f7: { unit: 0, title: 'Viv the Vet', text: 'Viv the vet has a big van. The van zigzags up a hill. A yak, a fox, and a hen get in the van. Zip! Zap! The van stops. Viv and the pets nap in the sun. The yak naps. The fox naps. The hen naps. Viv naps in the van.' },
    u1: { unit: 1, title: 'Frill and the Crab', text: 'Frill sat on a mat. A crab ran to the mat. The crab had a tan cap. The crab can nap on the mat. Frill can fan the crab. The crab is glad. Frill and the crab nap in the sun. What a fun nap!' },
    l11: { unit: 1, title: 'The Crab on the Mat', text: 'Sam sat. A crab sat. The crab sat at a mat. Sam taps the crab. The crab naps. Sam naps at a mat. Pam sat at a mat. Pam taps Sam. Sam sat. The crab sat. Pam sat. Sam naps. Pam naps.' },
    l12: { unit: 1, title: 'The Cat on the Cot', text: 'The cat sat on the mat. Sam did sit. Dad sat on the cot. The cat can tip the pot. Tip! The pot is on Dad. Dad is not mad. The cat naps on Dad. Sam pats the cat. The cat is hot in the sun.' },
    l13: { unit: 1, title: 'The Pup in the Sun', text: 'A bug sat on the rug. The hen ran to the pen. The pup had a nap in the sun. Hop! The bug hid in a red cup. The pup got up. The bug is in the cup. The hen naps in the pen. The pup naps in the sun. Fun in the sun!' },
    u2: { unit: 2, title: 'The Raft Trip', text: 'Zip and Frill plan a trip. They get a raft from the sand. Frill grabs a flag, and Zip grabs a lamp. The raft went on the pond. Drip, drop! A frog is on the raft. The frog is glad. Zip, Frill, and the frog spin and swim. The raft drifts to the sand. What a fun trip!' },
    u3: { unit: 3, title: 'The Fish and the Chips', text: 'Zip and Frill sit on the dock with a dish of chips. A big fish swims up. Splash! The fish grabs a chip. Then the fish grabs a chip, and a chip, and a chip! Which fish is that? Frill asks. The fish chomps and flips back. When will that fish stop? Zip and Frill laugh and munch.' },
    u4: { unit: 4, title: 'The Bell on the Bank', text: 'The orange bell hung on a branch by the bank. It did not ring. Zip swings on a string and bumps the bell. Clunk! Frill brings a stick and bangs the bell. Bonk! Then a crab sang a song in the bell. Ding, ding! The bell rings at last. Zip and Frill sing along.' },
    u5: { unit: 5, title: 'The Kite Ride', text: 'Zip made a kite with a long string. Frill and Zip ran up the hill, and the kite rose up high. A dove came close and sat on the kite! The kite shook, and the dove rode it like a plane. Zip and Frill smiled. Then the wind stopped, and the kite came home. The dove waved and flew off.' },
    u6: { unit: 6, title: 'The Crabs and the Boxes', text: 'Zip packed lunches in boxes for Frill. He napped by the rocks. Six crabs hopped from the sand and grabbed the boxes! Frill jumped up and yelled, "The lunches are gone!" Zip and Frill dashed past the shells. They spotted the crabs sitting by a log, munching. The crabs looked up and grinned.' },
    u7: { unit: 7, title: 'The Picnic Basket', text: 'Frill set a picnic basket on a blanket at sunset. In it was a muffin and two plums. A rabbit in a black mask hid by a cactus. It had a plan. The rabbit tossed a nut at a log. In a flash, it grabbed the muffin! But the muffin was a rock. The rabbit sighed, and Frill giggled.' },
    u8: { unit: 8, title: 'The Gold Colt', text: 'A wild colt ran on the hill. It was a gold colt! Then the colt slipped. Its leg was stuck in the mud by an old post. Zip and Frill found it. Frill dug out the mud, and Zip helped the colt up. The colt was wet and cold. Frill held up a blanket. The colt gave a happy snort.' },
    u9: { unit: 9, title: 'Star Bugs', text: 'It is dark by the farm. Frill has a jar, and Zip wants to catch a star. Zip hops up on a cart, but the stars are far. Then a bug lands on Frill. Its back end is lit like a star! Four star bugs land on the cart. Zip and Frill watch the star bugs blink in the dark.' },
    u10: { unit: 10, title: 'The Fair', text: 'Zip and Frill went to the fair by the sea. The chair game champ was a hare in a red cap. When the bell rang, the hare got a chair, and Zip got just air. "That hare is fast," said Zip. "We can share," said Frill. The bell rang, and they sat in one chair. They had fun.' },
    u11: { unit: 11, title: 'The Snail Mail', text: 'Frill is waiting for the mail on a gray day with rain. "Who brings the mail on this trail?" says Zip. "A snail," says Frill. They wait, and Zip naps in the hay. At last, a snail comes up the trail with a pail of mail. The mail is wet from the rain. Hooray!' },
    u12: { unit: 12, title: 'The Goat on the Boat', text: 'Zip and Frill load a boat with toast and a coat. A goat hops on and sits on top of the load, right in the coat! "Get off the boat!" groans Zip. The boat floats away from the dock. The goat takes the helm like a pro. At night, Zip shines a light, and the goat steers them home.' },
    u13: { unit: 13, title: 'The Moon Ship', text: 'At noon, Zip and Frill made a moon ship from a broom and a big tin can. "Three, two, one!" Zoom! The ship shot up past the roof. Soon they were on the moon. It was cool. A goose in blue boots stood by a new flag. "Welcome to the moon!" said the goose. Zip and Frill waved back.' },
    u14: { unit: 14, title: 'The Straw Hat', text: 'At dawn, Zip sat on the lawn to draw. He had on a big straw hat. A hawk saw the hat. Swoop! The hawk caught it in its claws and flew off. Frill made a fake hawk from straw and an old shawl. The hawk saw it and dropped the hat. Zip caught his hat and laughed.' },
    u15: { unit: 15, title: 'The Toy Boat', text: 'Zip found a coin and ran to join Frill at the pond. Frill had a toy boat. "We can float it!" she said. A boy came up too. A brown cow stood by the pond and made a loud sound. The boat made a soft noise and did not tip. What a joyful day!' },
    u16: { unit: 16, title: 'The Sleigh Ride', text: 'Zip and Frill had to weigh a crate. "It has a weight of eight," said Zip. They set the freight on a sleigh. A horse gave a neigh and pulled the sleigh up the hill. "The sleigh can go that way!" said Zip. They rode through the trees, even though the path was rough.' },
    u17: { unit: 17, title: 'The Ice Dance', text: 'Zip and Frill went to the ice. "We can dance on this ice!" said Frill. A prince with a nice face did a dance. Mice raced and slid twice. A giant in a cape came to watch. Zip spent ten cents on a slice of rice. "This is a nice place!" said Frill. The mice did a gentle dance too.' },
    u18: { unit: 18, title: 'The Knot', text: 'Zip had a crate to wrap. He tied a knot, but the knot was wrong! Zip knocked on the crate. Knock, knock! Frill wrote a note: "Try a new knot." A wren flew down and pecked the wrap. Zip tied the knot the right way, and the wrap held tight. A lamb came by with a crumb for the wren.' },
    u19: { unit: 19, title: 'The Tallest Sandcastle', text: 'Zip and Frill made sandcastles by the sea. Zip wanted the tallest one. He piled sand higher and higher. Frill made hers smaller, but it had a lovely shell door. The wind blew, and the tallest castle fell slowly. Frill helped Zip build it again, and this time it was stronger. They were both happy.' },
    u20: { unit: 20, title: 'The Biggest Wave', text: 'Zip was running on the sand when the biggest wave came in. He stopped and hopped back, but his sandals got wet. Frill was sitting on a flat rock, clapping and laughing. "That was the biggest wave today!" she said. Zip grinned and ran to the rock. They waited for the next big wave together.' },
    u21: { unit: 21, title: 'The Missing Snack', text: 'Zip unzipped his bag to get his snack. But the snack had disappeared! "That is unfair!" said Zip. He was very unhappy. Frill spotted a crab that looked a little too happy. The crab had unwrapped the snack and eaten every crumb. Frill refilled the bag with a fresh snack, and Zip smiled again.' },
    u22: { unit: 22, title: 'The Potion Station', text: 'Frill set up a potion station by the dock. "Try the motion potion," said Frill. "It is just lime juice." Zip took one sip. Then his feet went into action! He spun in every direction. A sea creature popped up to watch. "What an adventure!" said Zip. Frill gave the creature a cup, and they all danced with excitement.' }
  };
  const LESSON_PASS = { u11: 'l11', u12: 'l12', u13: 'l13' };
  const LAST_LESSON = { 2: 'u24', 3: 'u32', 4: 'u42', 5: 'u53', 6: 'u63', 7: 'u73', 8: 'u83', 9: 'u94', 10: 'u102', 11: 'u112', 12: 'u123', 13: 'u133', 14: 'u142', 15: 'u153', 16: 'u163', 17: 'u172', 18: 'u182', 19: 'u192', 20: 'u203', 21: 'u212', 22: 'u223' };
  const FOUNDATION_TEAM = { u01: 'f1', u02: 'f2', u03: 'f3', u04: 'f4', u05: 'f5', u06: 'f6', u07: 'f7' };

  function passageForLesson(key) {
    key = String(key || '').toLowerCase();
    if (FOUNDATION_TEAM[key]) return Object.assign({ id: FOUNDATION_TEAM[key], lessonId: key }, P[FOUNDATION_TEAM[key]]);
    if (LESSON_PASS[key]) return Object.assign({ id: LESSON_PASS[key], lessonId: key }, P[LESSON_PASS[key]]);
    const m = /^u(\d)(\d)$/.exec(key);
    if (m) { let u = parseInt(m[1], 10); if (LAST_LESSON[u] && LAST_LESSON[u] !== key) u -= 1; const id = 'u' + u; if (P[id]) return Object.assign({ id: id, lessonId: key }, P[id]); }
    const m2 = /^u(\d\d)(\d)$/.exec(key);
    if (m2) { let u = parseInt(m2[1], 10); if (LAST_LESSON[u] && LAST_LESSON[u] !== key) u -= 1; const id = 'u' + u; if (P[id]) return Object.assign({ id: id, lessonId: key }, P[id]); }
    return null;
  }
  /* Lesson order for "latest" passage when opened from Home. */
  const LESSON_ORDER = ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u11', 'u12', 'u13', 'u14', 'u21', 'u22', 'u23', 'u24', 'u31', 'u32', 'u41', 'u42', 'u51', 'u53', 'u61', 'u62', 'u63', 'u71', 'u72', 'u73', 'u81', 'u82', 'u83', 'u91', 'u92', 'u93', 'u94', 'u101', 'u102', 'u111', 'u112', 'u121', 'u122', 'u123', 'u131', 'u132', 'u133', 'u141', 'u142', 'u151', 'u152', 'u153', 'u161', 'u162', 'u163', 'u171', 'u172', 'u181', 'u182', 'u191', 'u192', 'u201', 'u202', 'u203', 'u211', 'u212', 'u221', 'u222', 'u223'];
  function lessonStarted(key) {
    try {
      if (key === 'u11') { const s = JSON.parse(localStorage.getItem('ir_u11_prog') || 'null'); if (s && ((s.gems || []).length || s.done)) return true; }
      const g = JSON.parse(localStorage.getItem('ir_gt_' + key + '_prog') || '[]');
      return Array.isArray(g) && g.length > 0;
    } catch (e) { return false; }
  }
  function latestLessonKey() {
    let last = 'u01';
    LESSON_ORDER.forEach((k) => { if (lessonStarted(k)) last = k; });
    const log = loadLog();
    log.forEach((s) => { const i = LESSON_ORDER.indexOf(s.lessonId), j = LESSON_ORDER.indexOf(last); if (i > j) last = s.lessonId; });
    return last;
  }

  /* ---------- storage ---------- */
  const LOG_KEY = 'ir_fluency_v1';
  const COIN_KEY = 'ir_gold_coins_v1';
  const ACC_KEY = 'ir_accessories_v1';
  function readJson(k, fb) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? fb : v; } catch (e) { return fb; } }
  function writeJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  function loadLog() { const v = readJson(LOG_KEY, []); return Array.isArray(v) ? v : []; }
  function coins() { const n = parseInt(readJson(COIN_KEY, 0), 10); return isNaN(n) ? 0 : Math.max(0, n); }
  function accState() { const s = readJson(ACC_KEY, {}); return { equipped: Array.isArray(s.equipped) ? s.equipped : [] }; }

  /* ---------- accessories ---------- */
  const ACCESSORIES = [
    { id: 'hibiscus', name: 'Hibiscus Crown', need: 1 },
    { id: 'sunglasses', name: 'Island Sunglasses', need: 2 },
    { id: 'snorkel', name: 'Tiny Snorkel', need: 3 },
    { id: 'backpack', name: 'Shell Backpack', need: 4 },
    { id: 'explorer', name: 'Explorer Hat', need: 5 },
    { id: 'lei', name: 'Flower Lei', need: 6 },
    { id: 'scarf', name: 'Starfish Scarf', need: 8 },
    { id: 'cape', name: 'Golden Bell Cape', need: 10 }
  ];
  const SVG = {
    cape: '<path d="M118 236 Q60 330 48 520 Q200 556 372 520 Q360 330 296 236 Z" fill="#F2B632" stroke="#B77E12" stroke-width="6" stroke-linejoin="round"/><path d="M118 236 Q207 262 296 236" fill="none" stroke="#B77E12" stroke-width="6"/><path d="M330 470 l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#FFF1B8" stroke="#B77E12" stroke-width="2"/>',
    backpack: '<g><path d="M150 262 Q118 300 128 372" fill="none" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/><path d="M262 262 Q292 300 284 372" fill="none" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/><g class="rtf-shellpart" transform="translate(118 352) rotate(-10)"><ellipse cx="0" cy="0" rx="34" ry="40" fill="#F6C9A0" stroke="#B7794A" stroke-width="5"/><path d="M0 -38 Q-19 0 0 38 M0 -38 Q19 0 0 38 M-29 -17 Q0 0 29 -17 M-32 16 Q0 0 32 16" fill="none" stroke="#D89A6A" stroke-width="3.5"/></g></g>',
    scarf: '<path d="M128 232 Q207 262 286 232 Q292 258 280 268 Q207 294 136 268 Q124 258 128 232Z" fill="#F28C6B" stroke="#C75C3E" stroke-width="4"/><path d="M262 256 L276 330 L252 316 L240 336 L236 262Z" fill="#F28C6B" stroke="#C75C3E" stroke-width="4" stroke-linejoin="round"/><path d="M160 252 l5 9 10 1-7 7 2 10-10-5-10 5 2-10-7-7 10-1z" fill="#FFD36B" stroke="#C75C3E" stroke-width="2"/>',
    lei: '<path d="M124 236 Q207 300 290 236" fill="none" stroke="#3E9E5A" stroke-width="4"/><g fill="#F26CA7" stroke="#C2407C" stroke-width="2"><circle cx="128" cy="240" r="12"/><circle cx="150" cy="260" r="12"/><circle cx="178" cy="272" r="12"/><circle cx="207" cy="276" r="12"/><circle cx="236" cy="272" r="12"/><circle cx="264" cy="260" r="12"/><circle cx="286" cy="240" r="12"/></g><g fill="#FFE08A"><circle cx="128" cy="240" r="4"/><circle cx="150" cy="260" r="4"/><circle cx="178" cy="272" r="4"/><circle cx="207" cy="276" r="4"/><circle cx="236" cy="272" r="4"/><circle cx="264" cy="260" r="4"/><circle cx="286" cy="240" r="4"/></g>',
    hibiscus: '<g transform="translate(150 62) rotate(-12)"><g fill="#F2506E" stroke="#B8274A" stroke-width="3"><ellipse cx="0" cy="-18" rx="13" ry="18"/><ellipse cx="18" cy="-5" rx="18" ry="13"/><ellipse cx="11" cy="16" rx="13" ry="18"/><ellipse cx="-12" cy="16" rx="13" ry="18"/><ellipse cx="-18" cy="-5" rx="18" ry="13"/></g><circle cx="0" cy="0" r="7" fill="#FFD84D"/><path d="M3 -3 L16 -22" stroke="#FFD84D" stroke-width="3.5"/><circle cx="16" cy="-22" r="3.5" fill="#FFD84D"/></g>',
    explorer: '<g transform="translate(160 70) rotate(-6)"><ellipse cx="0" cy="18" rx="92" ry="17" fill="#D9B36C" stroke="#8A6529" stroke-width="4"/><path d="M-50 16 Q-52 -40 0 -44 Q52 -40 50 16 Z" fill="#E3C07C" stroke="#8A6529" stroke-width="4"/><path d="M-50 8 Q0 22 50 8 L50 17 Q0 31 -50 17Z" fill="#7A4B2A"/></g>',
    sunglasses: '<g><path d="M62 160 Q80 156 84 158 M262 156 L300 150" fill="none" stroke="#3A2E4A" stroke-width="5"/><rect x="80" y="140" width="58" height="42" rx="15" fill="#2D3A55" stroke="#1B2236" stroke-width="4"/><rect x="156" y="140" width="58" height="42" rx="15" fill="#2D3A55" stroke="#1B2236" stroke-width="4"/><path d="M138 156 Q147 150 156 156" fill="none" stroke="#1B2236" stroke-width="4"/><path d="M92 150 L106 170" stroke="#8FB6E8" stroke-width="4" stroke-linecap="round"/><path d="M168 150 L182 170" stroke="#8FB6E8" stroke-width="4" stroke-linecap="round"/></g>',
    snorkel: '<g><path d="M64 162 Q76 156 82 158" fill="none" stroke="#2E8BC0" stroke-width="5"/><rect x="80" y="136" width="136" height="48" rx="18" fill="#BDE6F7" fill-opacity=".5" stroke="#2E8BC0" stroke-width="5"/><path d="M216 164 Q262 168 270 140 L272 70 Q272 56 258 56" fill="none" stroke="#F2A33A" stroke-width="10" stroke-linecap="round"/></g>'
  };
  const ACC_ORDER = ['scarf', 'lei', 'hibiscus', 'explorer', 'sunglasses', 'snorkel'];
  const BACK_ORDER = ['cape', 'backpack'];

  function svgEl(inner, cls) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 425 560');
    svg.setAttribute('class', cls);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = inner;
    return svg;
  }
  function frillFigure(equipped, cls) {
    const list = equipped || accState().equipped;
    const fig = h('div', { class: 'rtf-frillfig' + (cls ? ' ' + cls : '') });
    const back = BACK_ORDER.filter((id) => list.indexOf(id) >= 0).map((id) => '<g class="rtf-acc rtf-acc-' + id + '">' + SVG[id] + '</g>').join('');
    if (back) fig.append(svgEl(back, 'rtf-accsvg rtf-accback'));
    if (list.indexOf('backpack') >= 0) fig.append(svgEl('<g class="rtf-acc rtf-acc-backpack">' + SVG.backpack.replace(/<path d="M150[\s\S]*?stroke-linecap="round"\/>/g, '') + '</g>', 'rtf-accsvg'));
    fig.append(h('img', { class: 'rtf-frillimg', src: 'img/frill.webp', alt: 'Frill the sea slug smiles' }));
    const parts = ACC_ORDER.filter((id) => list.indexOf(id) >= 0).map((id) => '<g class="rtf-acc rtf-acc-' + id + '">' + SVG[id] + '</g>').join('');
    fig.append(svgEl(parts, 'rtf-accsvg'));
    return fig;
  }
  function coinIcon(cls) {
    const s = document.createElement('span');
    s.className = 'rtf-coinicon' + (cls ? ' ' + cls : '');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#F5B82E" stroke="#B77E12" stroke-width="3"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#FFE08A" stroke-width="2.5"/><path d="M20 11.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#FFF4C2" stroke="#B77E12" stroke-width="1.2" stroke-linejoin="round"/></svg>';
    return s;
  }
  const THUMB_VB = {
    hibiscus: '116 26 70 70', sunglasses: '56 132 250 58', snorkel: '60 46 226 146', backpack: '80 306 76 94',
    explorer: '58 18 204 78', lei: '110 222 194 72', scarf: '118 224 180 118', cape: '36 226 348 336'
  };
  function accThumb(id) {
    const s = document.createElement('span');
    s.className = 'rtf-accthumb';
    s.innerHTML = '<svg viewBox="' + THUMB_VB[id] + '" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' + SVG[id] + '</svg>';
    return s;
  }

  /* ---------- audio ---------- */
  function playClip(src) {
    return new Promise((resolve) => {
      try {
        if (IR.Snd && IR.Snd.stop) IR.Snd.stop();
        const a = new Audio(src);
        a.volume = 0.9;
        a.onended = () => resolve(true);
        a.onerror = () => resolve(false);
        const p = a.play();
        if (p && p.catch) p.catch(() => resolve(false));
      } catch (e) { resolve(false); }
    });
  }
  function speak(text, soft) {
    return new Promise((resolve) => {
      try {
        if (!window.speechSynthesis) return resolve(false);
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = soft ? 0.8 : 0.9; u.volume = soft ? 0.6 : 1;
        u.onend = () => resolve(true); u.onerror = () => resolve(false);
        speechSynthesis.speak(u);
      } catch (e) { resolve(false); }
    });
  }
  const clipKnown = {};
  async function whisperWord(word) {
    const w = String(word).toLowerCase().replace(/[^a-z']/g, '');
    if (!w) return;
    const src = 'audio/w_' + w.replace(/'/g, '') + '.mp3';
    if (clipKnown[w] !== false) {
      const ok = await new Promise((resolve) => {
        const a = new Audio(src); a.volume = 0.55;
        a.onended = () => resolve(true);
        a.onerror = () => resolve(false);
        const p = a.play(); if (p && p.catch) p.catch(() => resolve(false));
      });
      clipKnown[w] = ok;
      if (ok) return;
    }
    await speak(w, true);
  }

  /* ---------- IndexedDB audio (private, on this device only) ---------- */
  const DB_NAME = 'ir_fluency_audio_v1';
  const MAX_AUDIO = 30;
  function openDb() {
    return new Promise((resolve) => {
      try {
        if (!window.indexedDB) return resolve(null);
        const r = indexedDB.open(DB_NAME, 1);
        r.onupgradeneeded = () => { const db = r.result; if (!db.objectStoreNames.contains('clips')) db.createObjectStore('clips', { keyPath: 'id' }); };
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }
  async function saveAudio(id, blob) {
    const db = await openDb(); if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('clips', 'readwrite');
        const st = tx.objectStore('clips');
        st.put({ id: id, blob: blob, t: Date.now() });
        const all = st.getAll();
        all.onsuccess = () => {
          const rows = (all.result || []).sort((a, b) => a.t - b.t);
          while (rows.length > MAX_AUDIO) { const old = rows.shift(); st.delete(old.id); }
        };
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  }
  async function getAudio(id) {
    const db = await openDb(); if (!db) return null;
    return new Promise((resolve) => {
      try {
        const r = db.transaction('clips', 'readonly').objectStore('clips').get(id);
        r.onsuccess = () => resolve(r.result ? r.result.blob : null);
        r.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }
  async function playRecording(id, btn) {
    const blob = await getAudio(id);
    if (!blob) { if (btn) btn.textContent = 'No recording saved'; return; }
    try {
      if (IR.Snd && IR.Snd.stop) IR.Snd.stop();
      const url = URL.createObjectURL(blob);
      const a = new Audio(url);
      if (btn) { btn.classList.add('is-playing'); }
      a.onended = () => { URL.revokeObjectURL(url); if (btn) btn.classList.remove('is-playing'); };
      a.play().catch(() => { if (btn) btn.classList.remove('is-playing'); });
    } catch (e) { /* ignore */ }
  }

  /* ---------- recorder (best effort, never blocks reading) ---------- */
  let rec = null;
  async function startRecorder() {
    rec = null;
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return false;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      let mr;
      try { mr = new MediaRecorder(stream); } catch (e) { stream.getTracks().forEach((t) => t.stop()); return false; }
      mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.start();
      rec = { mr: mr, stream: stream, chunks: chunks };
      return true;
    } catch (e) { rec = null; return false; }
  }
  function stopRecorder() {
    return new Promise((resolve) => {
      const r = rec; rec = null;
      if (!r) return resolve(null);
      const finish = () => {
        try { r.stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ }
        if (!r.chunks.length) return resolve(null);
        resolve(new Blob(r.chunks, { type: r.mr.mimeType || 'audio/webm' }));
      };
      try {
        if (r.mr.state === 'inactive') return finish();
        r.mr.onstop = finish;
        r.mr.stop();
        setTimeout(() => resolve(null), 4000);
      } catch (e) { finish(); }
    });
  }
  function cancelRecorder() { stopRecorder(); }

  /* ---------- screen helpers ---------- */
  function appEl() { return document.getElementById('app') || document.querySelector('#app, main'); }
  function makeScreen(cls) {
    const app = appEl();
    let scr = null;
    try { scr = IR.newScreen ? IR.newScreen() : null; } catch (e) { scr = null; }
    if (!scr) { app.innerHTML = ''; }
    const screen = h('div', { class: 'screen rtf-screen ' + cls });
    app.append(screen);
    window.scrollTo(0, 0);
    return screen;
  }
  function go(hash) { if (IR.Snd && IR.Snd.stop) IR.Snd.stop(); location.hash = hash; }
  function topBar(backHash, backLabel) {
    const b = h('button', { class: 'rtf-back', type: 'button' }, backLabel || 'Back');
    b.addEventListener('click', () => go(backHash));
    return h('div', { class: 'rtf-top' }, b);
  }
  function bigBtn(label, cls, fn, kids) {
    const b = h('button', { class: 'rtf-btn ' + (cls || ''), type: 'button' }, ...(kids || [label]));
    b.addEventListener('click', fn);
    return b;
  }
  function coinPill() {
    return h('span', { class: 'rtf-coinpill', 'aria-label': coins() + ' Gold Coins' }, coinIcon(), h('b', null, String(coins())), h('span', null, coins() === 1 ? 'Gold Coin' : 'Gold Coins'));
  }

  /* ---------- Read to Frill flow ---------- */
  let backTo = '#/home';
  function splitWords(text) { return String(text).split(/\s+/).filter(Boolean); }
  function countWords(text) { return splitWords(text).filter((t) => /[a-z]/i.test(t)).length; }

  function readScreen(lessonKey, from) {
    if (isTeacher()) { go('#/home'); return; }
    if (from) backTo = from;
    const pass = passageForLesson(lessonKey) || passageForLesson(latestLessonKey());
    const screen = makeScreen('rtf-read');
    screen.append(topBar(backTo, 'Back'));
    const fig = frillFigure(null, 'rtf-listen');
    const head = h('div', { class: 'rtf-head' }, fig,
      h('div', { class: 'rtf-headtext' },
        h('h1', null, 'Read to Frill'),
        h('p', { class: 'rtf-title' }, pass.title),
        h('button', { class: 'rtf-replay', type: 'button', 'aria-label': 'Hear the directions again' }, h('span', { class: 'rtf-spk', 'aria-hidden': 'true' }, '\uD83D\uDD0A'))));
    screen.append(head);
    const card = h('div', { class: 'rtf-passage', lang: 'en' });
    const hintSet = new Set();
    let started = false, t0 = 0, done = false;
    const sentences = pass.text.split(/(?<=[.!?]["\u201D]?)\s+/);
    let wi = 0;
    const line = h('p', { class: 'rtf-line' });
    sentences.forEach((sent) => {
      splitWords(sent).forEach((tok) => {
        const idx = wi++;
        const b = h('button', { class: 'rtf-word', type: 'button', 'data-i': String(idx) }, tok);
        b.addEventListener('click', () => {
          if (done) return;
          b.classList.add('is-hint');
          setTimeout(() => b.classList.remove('is-hint'), 1400);
          if (started) hintSet.add(tok.toLowerCase().replace(/[^a-z']/g, ''));
          whisperWord(tok);
        });
        line.append(b);
        line.append(document.createTextNode(' '));
      });
    });
    card.append(line);
    screen.append(card);
    const status = h('p', { class: 'rtf-status' }, 'Tap Start Reading, then read the story to Frill. Tap any tricky word to hear it.');
    const actions = h('div', { class: 'rtf-actions' });
    const startBtn = bigBtn('', 'rtf-primary rtf-start', async () => {
      if (started) return;
      started = true;
      t0 = performance.now();
      startBtn.hidden = true;
      doneBtn.hidden = false;
      status.textContent = 'Frill is listening. Take your time!';
      screen.classList.add('is-reading');
      startRecorder();
    }, ['Start Reading']);
    const doneBtn = bigBtn('', 'rtf-primary rtf-done', () => finish(), ['I\u2019m Done!']);
    doneBtn.hidden = true;
    actions.append(startBtn, doneBtn);
    screen.append(status, actions);
    head.querySelector('.rtf-replay').addEventListener('click', () => playClip('audio/frill/rtf_ready.mp3'));
    playClip('audio/frill/rtf_ready.mp3');

    async function finish() {
      if (!started || done) return;
      done = true;
      doneBtn.disabled = true;
      const durationSec = Math.max(0, (performance.now() - t0) / 1000);
      const blob = await stopRecorder();
      if (isTeacher()) { go('#/home'); return; }
      const totalWords = countWords(pass.text);
      const hintWords = Array.from(hintSet);
      const hintCount = hintWords.length;
      const correctWords = Math.max(0, totalWords - hintCount);
      const dur = Math.round(durationSec * 10) / 10;
      const wcpm = Math.round((correctWords / Math.max(durationSec, 5)) * 60);
      const accuracyPct = totalWords ? Math.round((correctWords / totalWords) * 100) : 0;
      const id = 'rtf_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
      let hasAudio = false;
      if (blob && blob.size > 0) hasAudio = await saveAudio(id, blob);
      const session = {
        id: id, date: new Date().toISOString(), unit: pass.unit, lessonId: pass.lessonId, passageTitle: pass.title,
        totalWords: totalWords, hintWords: hintWords, hintCount: hintCount, correctWords: correctWords,
        accuracyPct: accuracyPct, durationSec: dur, wcpm: wcpm, hasAudio: hasAudio
      };
      const log = loadLog(); log.push(session); writeJson(LOG_KEY, log.slice(-500));
      writeJson(COIN_KEY, coins() + 1);
      celebrateScreen(session, lessonKey);
    }
    window.addEventListener('hashchange', () => { if (!done) { done = true; cancelRecorder(); } }, { once: true });
  }

  function celebrateScreen(s, lessonKey) {
    const screen = makeScreen('rtf-celebrate');
    const unlocked = ACCESSORIES.filter((a) => a.need === coins());
    screen.append(h('div', { class: 'rtf-celecard' },
      frillFigure(null, 'rtf-cheer'),
      h('h1', null, 'You earned a Gold Coin!'),
      h('div', { class: 'rtf-coinbig' }, coinIcon('rtf-coinbigicon'), h('span', null, '+1')),
      h('div', { class: 'rtf-cointotal' }, coinPill()),
      unlocked.length ? h('p', { class: 'rtf-unlock' }, 'New in the Closet: ' + unlocked[0].name + '!') : null,
      h('p', { class: 'rtf-thanks' }, 'Thank you for reading to Frill.'),
      h('div', { class: 'rtf-actions rtf-celeactions' },
        s.hasAudio ? bigBtn('', 'rtf-soft rtf-listenbtn', (e) => playRecording(s.id, e.currentTarget), ['Listen to My Reading']) : null,
        bigBtn('', 'rtf-soft rtf-closetbtn', () => go('#/frill-closet'), ['Frill\u2019s Closet']),
        bigBtn('', 'rtf-primary rtf-next', () => go(nextAfter(lessonKey)), ['Next Lesson']))));
    playClip('audio/frill/rtf_coin.mp3');
  }
  function nextAfter(lessonKey) {
    const k = String(lessonKey || '').toLowerCase();
    if (FOUNDATION_TEAM[k]) return '#/u0';
    const m = /^u(\d)/.exec(k);
    if (!m) return '#/home';
    const unit = /^u\d\d\d$/.test(k) ? parseInt(k.slice(1, 3), 10) : parseInt(k.slice(1, 2), 10);
    return '#/u' + unit;
  }

  /* ---------- Closet ---------- */
  function closetScreen() {
    if (isTeacher()) { go('#/home'); return; }
    const screen = makeScreen('rtf-closet');
    screen.append(topBar('#/home', 'Home'));
    const wrap = h('div', { class: 'rtf-closetwrap' });
    const stage = h('div', { class: 'rtf-closetstage' });
    const grid = h('div', { class: 'rtf-accgrid' });
    const side = h('div', { class: 'rtf-closetside' },
      h('h1', null, 'Frill\u2019s Closet'),
      coinPill(),
      h('p', { class: 'rtf-closetnote' }, 'Read to Frill to earn Gold Coins. Every accessory unlocks at a set number of coins.'),
      grid,
      h('div', { class: 'rtf-actions' },
        bigBtn('', 'rtf-primary', () => { backTo = '#/frill-closet'; go('#/read-to-frill/' + latestLessonKey()); }, ['Read to Frill']),
        bigBtn('', 'rtf-soft', () => go('#/fluency'), ['Fluency and Recordings'])));
    wrap.append(stage, side);
    screen.append(wrap);
    function paint() {
      const eq = accState().equipped;
      stage.innerHTML = '';
      stage.append(frillFigure(eq, 'rtf-closetfrill'));
      const zip = h('div', { class: 'rtf-zipfig' }, h('img', { src: 'img/zip.webp', alt: 'Zip the gecko cheers' }));
      stage.append(zip);
      const total = coins();
      side.querySelector('.rtf-coinpill').replaceWith(coinPill());
      grid.innerHTML = '';
      ACCESSORIES.forEach((a) => {
        const open = total >= a.need;
        const on = eq.indexOf(a.id) >= 0;
        const b = h('button', { class: 'rtf-accitem' + (open ? '' : ' is-locked') + (on ? ' is-on' : ''), type: 'button', 'aria-pressed': on ? 'true' : 'false', 'aria-label': a.name + (open ? (on ? ', wearing' : ', tap to wear') : ', unlocks at ' + a.need + ' Gold Coins') },
          accThumb(a.id),
          h('span', { class: 'rtf-accname' }, a.name),
          h('span', { class: 'rtf-accneed' }, open ? (on ? 'Wearing' : 'Tap to wear') : h('span', { class: 'rtf-lockline' }, coinIcon('rtf-coinsmall'), String(a.need))));
        b.addEventListener('click', () => {
          if (!open) return;
          const cur = accState().equipped;
          const next = cur.indexOf(a.id) >= 0 ? cur.filter((x) => x !== a.id) : cur.concat([a.id]);
          writeJson(ACC_KEY, { equipped: next });
          paint();
        });
        grid.append(b);
      });
    }
    paint();
    playClip('audio/frill/rtf_closet.mp3');
  }

  /* ---------- Fluency and Recordings ---------- */
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); } catch (e) { return ''; } }
  function fluencyScreen() {
    const screen = makeScreen('rtf-fluency');
    const teacher = isTeacher();
    screen.append(topBar(teacher ? '#/home' : '#/frill-closet', 'Back'));
    const log = loadLog().slice().reverse();
    const panel = h('section', { class: 'rtf-flpanel' }, h('h1', null, 'Fluency and Recordings'));
    if (!log.length) {
      panel.append(h('p', { class: 'rtf-empty' }, teacher ? 'No Read to Frill readings yet. Readings are saved in Student Mode.' : 'No readings yet. Finish a lesson, then read to Frill to earn a Gold Coin!'));
    } else {
      const avg = (arr) => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;
      const recent = log.slice(0, 5), first = log.slice(-5);
      panel.append(h('div', { class: 'rtf-flstats' },
        h('div', { class: 'rtf-stat' }, h('b', null, String(log.length)), h('span', null, log.length === 1 ? 'reading' : 'readings')),
        h('div', { class: 'rtf-stat' }, h('b', null, String(avg(recent.map((s) => s.wcpm)))), h('span', null, 'words correct per minute, last 5')),
        h('div', { class: 'rtf-stat' }, h('b', null, String(avg(first.map((s) => s.wcpm)))), h('span', null, 'words correct per minute, first 5')),
        h('div', { class: 'rtf-stat' }, h('b', null, avg(recent.map((s) => s.accuracyPct)) + '%'), h('span', null, 'accuracy, last 5'))));
      const list = h('ul', { class: 'rtf-fllist' });
      log.forEach((s) => {
        const li = h('li', { class: 'rtf-flrow' },
          h('div', { class: 'rtf-flmain' },
            h('b', null, s.passageTitle),
            h('span', { class: 'rtf-flmeta' }, fmtDate(s.date) + ' \u00b7 ' + (s.unit === 0 ? 'Foundations' : 'Unit ' + s.unit))),
          h('div', { class: 'rtf-flnums' },
            h('span', null, h('b', null, String(s.wcpm)), ' wcpm'),
            h('span', null, h('b', null, s.accuracyPct + '%'), ' accuracy'),
            h('span', null, h('b', null, String(s.hintCount != null ? s.hintCount : (s.hintWords || []).length)), ((s.hintCount != null ? s.hintCount : (s.hintWords || []).length) === 1 ? ' hint' : ' hints'))),
          (s.hintWords && s.hintWords.length) ? h('p', { class: 'rtf-flhints' }, 'Needed help: ' + s.hintWords.join(', ')) : null);
        if (s.hasAudio) {
          const pb = h('button', { class: 'rtf-btn rtf-soft rtf-play', type: 'button' }, 'Play');
          pb.addEventListener('click', () => playRecording(s.id, pb));
          li.append(pb);
        }
        list.append(li);
      });
      panel.append(list);
      panel.append(h('p', { class: 'rtf-privacy' }, 'Recordings stay on this device. Nothing is uploaded.'));
    }
    screen.append(panel);
  }

  /* ---------- hooks: finish bell bonus, home / unit badge ---------- */
  function lessonKeyFromEndHash(hash) {
    const m = /^#\/u(\d+)\/([a-z0-9]+)\/trail\/end/i.exec(hash || '');
    return m ? m[2].toLowerCase() : null;
  }
  function ensureBonus() {
    if (isTeacher()) { document.querySelectorAll('.rtf-bonus').forEach((b) => b.remove()); return; }
    const key = lessonKeyFromEndHash(location.hash);
    if (!key) return;
    const cheer = document.querySelector('.u11t-bellcheer');
    if (!cheer || cheer.hidden) return;
    const nav = document.querySelector('.screen .u11t-nav');
    if (!nav || nav.querySelector('.rtf-bonus')) return;
    const fwd = nav.querySelector('.ir-forward');
    const b = h('button', { class: 'rtf-bonus', type: 'button', 'aria-label': 'Bonus: Read to Frill, plus 1 Gold Coin' },
      frillFigureMini(),
      h('span', { class: 'rtf-bonuslab' }, 'Bonus: Read to Frill'),
      h('span', { class: 'rtf-bonuscoin' }, '+1', coinIcon('rtf-coinsmall')));
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      backTo = '#/u' + (/^#\/u(\d+)/.exec(location.hash) || [0, 0])[1];
      go('#/read-to-frill/' + key);
    });
    if (fwd) nav.insertBefore(b, fwd); else nav.append(b);
  }
  function frillFigureMini() {
    const s = h('span', { class: 'rtf-bonusfrill' });
    s.append(frillFigure(null, 'rtf-mini'));
    return s;
  }
  function ensureBadge() {
    const hash = location.hash || '#/home';
    const onHome = hash === '#/home' || hash === '' || hash === '#/';
    const onUnit = /^#\/u\d+\/?$/.test(hash);
    const old = document.querySelector('.rtf-badge');
    if (isTeacher() || !(onHome || onUnit)) { if (old) old.remove(); return; }
    const host = onHome ? document.querySelector('.screen.home .hbanner') : document.querySelector('.screen');
    if (!host) return;
    if (old && old.parentNode === host && old.dataset.n === String(coins())) return;
    if (old) old.remove();
    const b = h('button', { class: 'rtf-badge' + (onUnit ? ' rtf-badge-unit' : ''), type: 'button', 'data-n': String(coins()), 'aria-label': 'Gold Coins and Frill\u2019s Closet: ' + coins() + ' Gold Coins' },
      coinIcon(), h('b', null, String(coins())), h('span', { class: 'rtf-badgelab' }, 'Frill\u2019s Closet'));
    b.addEventListener('click', (e) => { e.stopPropagation(); go('#/frill-closet'); });
    host.append(b);
  }
  let queued = false;
  function scan() { queued = false; try { ensureBonus(); ensureBadge(); } catch (e) { /* never break the app */ } }
  function queue() { if (queued) return; queued = true; setTimeout(scan, 40); }

  /* ---------- routes ---------- */
  const ROUTES = /^#\/(read-to-frill(?:\/([a-z0-9]+))?|frill-closet|fluency|tracker\/fluency)\/?$/i;
  let lastOwn = '';
  function ownRoute() {
    const hash = location.hash || '';
    const m = ROUTES.exec(hash);
    if (!m) { lastOwn = ''; return; }
    if (lastOwn === hash && document.querySelector('.rtf-screen')) return;
    lastOwn = hash;
    const app = appEl();
    if (app) app.innerHTML = '';
    const mr = document.getElementById('modal-root'); if (mr) mr.innerHTML = '';
    if (m[1].toLowerCase().indexOf('read-to-frill') === 0) readScreen(m[2] || latestLessonKey());
    else if (m[1].toLowerCase() === 'frill-closet') closetScreen();
    else fluencyScreen();
  }
  window.addEventListener('hashchange', () => setTimeout(ownRoute, 0));
  document.addEventListener('click', () => setTimeout(ownRoute, 0), true);
  const mo = new MutationObserver(queue);
  function start() {
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
    ownRoute();
    scan();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  IR.readToFrill = { passages: P, passageForLesson: passageForLesson, log: loadLog, coins: coins, accessories: ACCESSORIES, isTeacher: isTeacher };
})();
