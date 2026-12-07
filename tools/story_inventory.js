/* Lists every read-aloud story clip that can get word highlighting: node tools/story_inventory.js > inventory.json
   Each item: { src, text, kind, ref }. Add new story sources here and the rest of tools/story_audio.py follows. */
global.window = global; global.matchMedia = () => ({ matches: false });
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const req = (f) => { try { require(path.join(ROOT, f)); } catch (e) { process.stderr.write('skip ' + f + ': ' + e.message + '\n'); } };
fs.readdirSync(ROOT).filter((f) => /^data(_gt)?_.+\.js$|^data\.js$/.test(f) && f !== 'data_story_splits.js').forEach(req);
if (!process.env.NO_SPLITS) req('data_story_splits.js');
['js/foundation/voice_index.js', 'js/u11lines.js', 'js/gtlines.js'].forEach(req);
const exists = (f) => fs.existsSync(path.join(ROOT, f));
const items = []; const seen = new Set();
const conflicts = [];
function add(src, text, kind, ref) {
  if (!src || !text || !exists(src)) return;
  const seenKey = /^ask/.test(kind) ? 'ask:' + src : src;
  if (seen.has(seenKey)) { const was = items.find((i) => i.src === src); if (was && lineKey(was.text) !== lineKey(text)) conflicts.push({ src, text: String(text), ref, plays: was.text }); return; }
  seen.add(seenKey); items.push({ src, text: String(text).replace(/\s+/g, ' ').trim(), kind, ref });
}
const lineKey = (t) => String(t).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
/* 1. Gem trail story pages (Foundations teams and Units 5 to 22) */
(window.IR_GT_PACKS || []).forEach((p) => p.lessons.forEach((L) => (L.story || []).forEach((pg, i) => add(pg.audio || 'audio/' + L.key + '_s_' + (i + 1) + '.mp3', pg.text, 'gt-story', L.key + ' p' + (i + 1)))));
/* 2. Foundations alliteration lines */
const src0 = fs.readFileSync(path.join(ROOT, 'data_gt_u0.js'), 'utf8');
const re = /\{ text: '([^']+)', img: [^}]*?say: '([^']+)' \}/g; let m;
while ((m = re.exec(src0))) add(m[2], m[1], 'allit', 'data_gt_u0');
/* 2b. LETTER(...) rows: argument 6 and 8 are the two alliteration sentences, played through the gem trail line clips */
src0.split('\n').filter((l) => /^\s*LETTER\(/.test(l)).forEach((l) => {
  const q = [...l.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((x) => x[1].replace(/\\'/g, "'"));
  [5, 7].forEach((ix) => { if (q[ix] && / /.test(q[ix])) { const k = lineKey(q[ix]); add((window.IR_GT_LINES || {})[k] || ((window.IR_FOUNDATION_VOICE || { lines: {} }).lines || {})[k], q[ix], 'allit', q[0]); } });
});
/* 3. Foundations recorded lines with three or more words (story and alliteration sentences) */
const F = window.IR_FOUNDATION_VOICE || { lines: {} };
Object.keys(F.lines).forEach((k) => { if (k.split(' ').length >= 3 && /\/fs_/.test(F.lines[k])) add(F.lines[k], k, 'foundation-line', k); });
/* 4. Unit 1 to 3 trail books: one clip per page line */
const u11src = fs.readFileSync(path.join(ROOT, 'js/u11trail.js'), 'utf8');
const U = window.IR_U11_LINES || {}, G = window.IR_GT_LINES || {};
const bre = /\{ line: '((?:[^'\\]|\\.)*)', art:/g;
while ((m = bre.exec(u11src))) { const t = m[1].replace(/\\'/g, "'"); const k = lineKey(t); add(U[k] || G[k], t, 'u11-book', t); }
/* 5. Older story readers (Units 4 to 12 and 13 to 22 first versions): audio/<key>_s_<n>.mp3 or the page's own audio */
function walk(o, name, depth) {
  if (!o || typeof o !== 'object' || depth > 4) return;
  if (Array.isArray(o.story) && o.story.length && o.story[0] && typeof o.story[0] === 'object') {
    const key = o.key || o.id || name;
    o.story.forEach((pg, i) => { if (pg && pg.text) add(pg.audio || 'audio/' + key + '_s_' + (i + 1) + '.mp3', pg.text, 'legacy-story', key + ' p' + (i + 1)); });
  }
  Object.keys(o).forEach((k) => { if (k !== 'story' && o[k] && typeof o[k] === 'object') walk(o[k], k, depth + 1); });
}
['IR_DATA', 'IR_DATA_NK', 'IR_DATA_U4', 'IR_DATA_U5', 'IR_DATA_U6', 'IR_DATA_U123', 'IR_DATA_U789', 'IR_DATA_U1012'].forEach((n) => { if (window[n]) walk(window[n], n, 0); });
Object.keys(window).filter((k) => /^IR_DATA_U(1[3-9]|2[0-2])$/.test(k)).forEach((n) => walk(window[n], n, 0));
if (process.env.CONFLICTS) { process.stdout.write(JSON.stringify(conflicts, null, 1)); process.exit(0); }
/* 6. Story comprehension: the question and the sentence read after an answer (q / line pairs in the gem trail data, gemtrail.js and the Unit 1 books) */
const askFiles = fs.readdirSync(ROOT).filter((f) => /^data_gt_u\d+\.js$/.test(f)).concat(['js/gemtrail.js', 'js/u11trail.js']);
const are = /q: '((?:[^'\\]|\\.)*)', line: '((?:[^'\\]|\\.)*)'/g;
askFiles.forEach((f) => {
  const txt = fs.readFileSync(path.join(ROOT, f), 'utf8'); let am;
  while ((am = are.exec(txt))) {
    const q = am[1].replace(/\\'/g, "'"), line = am[2].replace(/\\'/g, "'");
    [[q, 'ask-q'], [line, 'ask-line']].forEach(([t, kind]) => { const k = lineKey(t); add(G[k] || U[k] || (F.lines || {})[k], t, kind, f.replace(/^.*\//, '') + ' ' + q); });
  }
});
/* 7. Reference only: the direction pace (-12%) that questions should match */
const DIRRE = /^(tap|read|you|ring|great|unit|team|build|this is the letter|foundations|open|lips|teeth|make|lift|push|top teeth|meet) /;
Object.keys(G).filter((k) => k.split(' ').length >= 4 && DIRRE.test(k) && !/ blank /.test(' ' + k + ' ')).slice(0, 140).forEach((k) => add(G[k], k, 'direction', k));
process.stdout.write(JSON.stringify(items, null, 0));
