"""Story read-aloud audio tooling (Dec 7 2026): sentence-gap trim, speaking-rate check, re-voicing of slow clips,
and word timings for the read-along highlight (js/wordhl.js).

  python3 tools/story_audio.py all            # trim, fix slow clips, answer-line clips, word times (run after any story audio change)
  python3 tools/story_audio.py fix            # re-voice slow clips only
  python3 tools/story_audio.py asklines       # the sentence read after a story question gets its own direction-pace clip
  python3 tools/story_audio.py trim           # cap long silences inside clips (see GAP_OVER and GAP_TO)
  python3 tools/story_audio.py rate           # words per second for every clip, flags the slow ones
  python3 tools/story_audio.py regen SRC...   # re-voice clips from their on-screen text (same voice as regen_story_audio.py)
  python3 tools/story_audio.py times [--only SRC...] [--model base.en] [--flagged --prompt]   # second pass: only the clips the first pass could not match, with a bigger model and the on-screen text as a hint
                                              # whisper word timestamps -> audio/story-times.json, mismatch report in tools/story_times_report.json

Which clips: tools/story_inventory.js lists them (story pages, Foundations stories and alliteration lines, Unit 1 to 3 books,
older readers). Add a source there and every step here picks it up.
Needs: ffmpeg, node, numpy, edge-tts (regen only), faster-whisper (times only; run `pip install faster-whisper`)."""
import asyncio, difflib, json, os, re, subprocess, sys, statistics
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
INV = '/tmp/story_inventory.json'
TIMES = 'audio/story-times.json'
REPORT = 'tools/story_times_report.json'
VOICE = 'en-US-AriaNeural'
GAP_OVER = 0.9    # a silence longer than this inside a clip is a sentence gap that is too long
GAP_TO = 0.6      # ...and is cut down to this (the pause kids hear between two sentences)
SLOW_BELOW = 0.82  # a story clip slower than this share of the median story rate is re-voiced
ASK_BELOW = 0.88   # a question clip slower than this share of the direction pace is re-voiced
EDGE = '-n 40dB'

def norm(s):
    s = s.lower().replace('\u2018', "'").replace('\u2019', "'")
    s = re.sub(r"[^a-z0-9' ]+", ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

def inventory():
    out = subprocess.check_output(['node', 'tools/story_inventory.js'])
    items = json.loads(out)
    json.dump(items, open(INV, 'w'))
    return items

def load_inv():
    return json.load(open(INV)) if os.path.exists(INV) else inventory()

def decode(f):
    import numpy as np
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', '24000', '-'])
    return np.frombuffer(raw, dtype='<i2').copy()

def encode(x, f):
    p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-b:a', '64k', f + '.tmp.mp3'], input=x.tobytes())
    p.check_returncode()
    os.replace(f + '.tmp.mp3', f)

def silences(x, thr_db=-40.0, min_len=0.12, sr=24000):
    """[(start_s, dur_s)] of quiet stretches, measured on 10 ms frames."""
    import numpy as np
    fr = sr // 100
    n = len(x) // fr
    if n == 0: return []
    a = np.abs(x[:n * fr].astype('float32')).reshape(n, fr).max(axis=1) / 32768.0
    quiet = a < 10 ** (thr_db / 20)
    out = []; i = 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            if (j - i) / 100.0 >= min_len: out.append((i / 100.0, (j - i) / 100.0))
            i = j
        else: i += 1
    return out

def trim_file(f, apply=True):
    """Cut every silence longer than GAP_OVER (not at the very start or end) down to GAP_TO. Returns [(old, new)]."""
    import numpy as np
    x = decode(f); sr = 24000; total = len(x) / sr
    cuts = []
    for s, d in silences(x):
        if d > GAP_OVER and s > 0.05 and s + d < total - 0.05: cuts.append((s, d))
    if not cuts: return []
    keep = []; pos = 0
    for s, d in cuts:
        half = GAP_TO / 2
        keep.append(x[int(pos * sr):int((s + half) * sr)])
        pos = s + d - half
    keep.append(x[int(pos * sr):])
    y = np.concatenate(keep)
    if apply: encode(y, f)
    return [(round(d, 2), GAP_TO) for s, d in cuts]

def cmd_trim(items):
    n = 0; log = []
    for it in items:
        if it['kind'] not in STORY_KINDS and it['kind'] != 'ask-line': continue
        r = trim_file(it['src'])
        if r: n += 1; log.append((it['src'], r))
    print('trimmed', n, 'clips;', sum(len(r) for _, r in log), 'gaps cut to', GAP_TO, 's')
    json.dump(log, open('/tmp/story_trim_log.json', 'w'))

def syllables(w):
    w = re.sub(r'[^a-z]', '', w.lower())
    if not w: return 0
    n = len(re.findall(r'[aeiouy]+', w))
    if w.endswith('e') and not w.endswith(('le', 'ee')) and n > 1: n -= 1
    if re.search(r'[^aeiou]ed$', w) and not re.search(r'[td]ed$', w) and n > 1: n -= 1
    return max(1, n)

def scan_one(f):
    x = decode(f); total = len(x) / 24000.0
    return f, {'dur': total, 'sil': silences(x, min_len=0.12)}

def cmd_scan(items):
    """One pass over every clip: duration and every silence of 0.12 s or more. Cached in /tmp/story_scan.json."""
    from multiprocessing import Pool
    cache = json.load(open('/tmp/story_scan.json')) if os.path.exists('/tmp/story_scan.json') else {}
    todo = [it['src'] for it in items if it['src'] not in cache or cache[it['src']].get('mt') != os.path.getmtime(it['src'])]
    with Pool(4) as pool:
        for f, r in pool.imap_unordered(scan_one, todo, chunksize=4):
            r['mt'] = os.path.getmtime(f); cache[f] = r
    json.dump(cache, open('/tmp/story_scan.json', 'w'))
    return cache

def articulation(it, sc):
    """Syllables per second of actual speech: leading, trailing and every in-clip silence of 0.12 s or more are left out,
    so a clip with a long sentence pause is not mistaken for slow speech."""
    total = sc['dur']; sil = sc['sil']
    quiet = sum(d for s, d in sil)
    sp = max(0.1, total - quiet)
    return sum(syllables(w) for w in norm(it['text']).split()) / sp

def speech_rate(f, text):
    x = decode(f); sr = 24000; total = len(x) / sr
    sil = silences(x, min_len=0.45)
    lead = sum(d for s, d in sil if s < 0.05); trail = sum(d for s, d in sil if s + d > total - 0.05)
    mid = sum(d for s, d in sil if s >= 0.05 and s + d <= total - 0.05)
    sp = max(0.1, total - lead - trail - mid)
    words = len(norm(text).split())
    return words / sp, total, mid

STORY_KINDS = ('gt-story', 'legacy-story', 'u11-book', 'foundation-line', 'allit')
def cmd_rate(items):
    """Syllables per second of real speech for every clip. Story clips are compared with the median story clip, and
    story questions with the direction pace (the -12% voice from PR 146). A clip below SLOW_BELOW (stories) or ASK_BELOW (questions)
    of its reference is flagged slow."""
    sc = cmd_scan(items)
    rows = []
    for it in items:
        s = sc[it['src']]
        rows.append(dict(it, sps=round(articulation(it, s), 3), dur=round(s['dur'], 2), n=len(norm(it['text']).split()),
                         gaps=[round(d, 2) for st, d in s['sil'] if st > 0.05 and st + d < s['dur'] - 0.05]))
    ref_story = statistics.median(r['sps'] for r in rows if r['kind'] in STORY_KINDS and r['n'] >= 3)
    dirs = [r['sps'] for r in rows if r['kind'] == 'direction']
    ref_dir = statistics.median(dirs) if dirs else ref_story
    for r in rows:
        if r['kind'] in STORY_KINDS: r['ref'] = ref_story; r['slow'] = r['n'] >= 3 and r['sps'] < ref_story * SLOW_BELOW
        elif r['kind'].startswith('ask'): r['ref'] = ref_dir; r['slow'] = r['sps'] < ref_dir * ASK_BELOW
        else: r['ref'] = ref_dir; r['slow'] = False
    json.dump(rows, open('/tmp/story_rate.json', 'w'))
    print('median syllables/sec: stories', round(ref_story, 2), 'directions', round(ref_dir, 2))
    for kind in sorted(set(r['kind'] for r in rows)):
        k = [r for r in rows if r['kind'] == kind]
        print(' ', kind, len(k), 'clips, slow', sum(r['slow'] for r in k), 'median', round(statistics.median(r['sps'] for r in k), 2))
    return rows, ref_story

def say_page(t):
    t = re.sub(r'(?<![A-Za-z])-?ly\b', 'lee', t)
    t = re.sub(r'/(\w+)/', r'\1', t)
    t = t.replace('"', '').replace('\u201c', '').replace('\u201d', '')
    return re.sub(r'\b[Rr]ead\b(?= (with|them|it|each))', 'reed', t)

FILT = 'silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.2,areverse'
async def regen_one(f, text, rate):
    import edge_tts
    tmp = f + '.raw.mp3'
    for attempt in range(5):
        try:
            await edge_tts.Communicate(say_page(text), VOICE, rate=rate).save(tmp)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', FILT, '-ac', '1', '-b:a', '64k', f + '.new.mp3'], check=True)
            os.replace(f + '.new.mp3', f); os.remove(tmp)
            return
        except Exception:
            await asyncio.sleep(2 + attempt * 2)
    raise RuntimeError('tts failed ' + f)

def cmd_regen(items, srcs, rows):
    """Re-voice each clip from its on-screen text. Stories start at -30% and speed up in 5% steps until the clip reaches
    92% of the median story rate; questions start at -12% (the direction voice) and speed up until they match the directions."""
    by = {r['src']: r for r in rows}
    sc = {}
    for s_ in srcs:
        r = by[s_]; ask = r['kind'].startswith('ask')
        steps = ('-12%', '-8%', '-4%', '+0%') if ask else ('-30%', '-25%', '-20%', '-15%')
        want = r['ref'] * (0.97 if ask else 0.92)
        for rate in steps:
            asyncio.run(regen_one(s_, r['text'], rate)); trim_file(s_)
            _, a_ = scan_one(s_); w = articulation(r, a_)
            if w >= want: break
        print('regen', r['kind'], s_, rate, 'old', r['sps'], 'new', round(w, 2), 'ref', round(r['ref'], 2), flush=True)

KEEP_AS_IS = ('audio/t1/', 'audio/u11n_', '/fs_')   # recorded or deliberately slow decodable lines, and the Foundations alliteration lines (another branch is fixing their words): reported, not changed
def fixable(r):
    return r['slow'] and r['kind'] != 'allit' and not any(k in r['src'] for k in KEEP_AS_IS)

def cmd_fix(items):
    """Re-voice every clip that is noticeably slower than its peers (see cmd_rate), then write tools/story_rate_report.json."""
    rows, med = cmd_rate(items)
    todo = [r['src'] for r in rows if fixable(r) and r['kind'] != 'ask-line']
    if todo: cmd_regen(items, todo, rows)
    json.dump({'changed': [dict(src=r['src'], text=r['text'], was=r['sps']) for r in rows if r['src'] in todo],
               'slow_left_alone': [dict(src=r['src'], text=r['text'], sps=r['sps']) for r in rows if r['slow'] and not fixable(r)],
               'ask_lines_slow': [r['src'] for r in rows if r['kind'] == 'ask-line' and r['slow']]},
              open('tools/story_rate_report.json', 'w'), indent=1)

def cmd_asklines(items):
    """The sentence Frill reads after a story question is answered gets its own clip (audio/ask_<name>.mp3) at the direction pace,
    so the story page and Sentence Bridge keep the slow reading pace. Writes data_ask_lines.js (line text key -> clip)."""
    rows, med = cmd_rate(items)
    ref = [r for r in rows if r['kind'] == 'ask-line'][0]['ref']
    table = {}
    for r in rows:
        if r['kind'] != 'ask-line': continue
        f = 'audio/ask_' + os.path.basename(r['src'])
        table[re.sub(r'\s+', ' ', re.sub(r'[^a-z\s]', ' ', r['text'].lower())).strip()] = f
        if os.path.exists(f) and not os.environ.get('REDO'): continue
        for rate in ('-12%', '-8%', '-4%', '+0%'):
            asyncio.run(regen_one(f, r['text'], rate)); trim_file(f)
            _, sc = scan_one(f)
            if articulation(r, sc) >= ref * 0.97: break
        print('ask line', f, rate, flush=True)
    open('data_ask_lines.js', 'w').write("/* Story question answers read at the direction pace (Dec 7 2026). Generated by tools/story_audio.py asklines. Do not edit by hand. */\n"
        "window.IR_ASK_LINES = " + json.dumps(table, indent=1, sort_keys=True) + ";\n")
    print('ask lines', len(table))

def align(expected, hyp):
    """expected: normalized word list. hyp: [(word, start, end)]. Returns (times, matched, extra)."""
    H = [norm(w).replace(' ', '') for w, _, _ in hyp]
    E = [e.replace(' ', '') for e in expected]
    sm = difflib.SequenceMatcher(None, E, H, autojunk=False)
    t = [None] * len(E); matched = 0; extra = 0
    for op, a0, a1, b0, b1 in sm.get_opcodes():
        if op == 'equal':
            for k in range(a1 - a0): t[a0 + k] = (hyp[b0 + k][1], hyp[b0 + k][2]); matched += 1
        elif op == 'replace':
            if (a1 - a0) == (b1 - b0):
                for k in range(a1 - a0):
                    sim = difflib.SequenceMatcher(None, E[a0 + k], H[b0 + k]).ratio()
                    t[a0 + k] = (hyp[b0 + k][1], hyp[b0 + k][2])
                    if sim >= 0.6: matched += 1
            else:
                extra += max(0, (b1 - b0) - (a1 - a0))
        elif op == 'insert': extra += b1 - b0
    # fill gaps by spreading over the stretch between known neighbours, in proportion to word length
    i = 0
    total_end = hyp[-1][2] if hyp else 0.0
    while i < len(t):
        if t[i] is None:
            j = i
            while j < len(t) and t[j] is None: j += 1
            lo = t[i - 1][1] if i > 0 else (hyp[0][1] if hyp else 0.0)
            hi = t[j][0] if j < len(t) else total_end
            if hi <= lo: hi = lo + 0.25 * (j - i)
            span = [len(E[k]) + 1 for k in range(i, j)]; tot = sum(span); at = lo
            for k, sp in zip(range(i, j), span):
                dd = (hi - lo) * sp / tot
                t[k] = (at, at + dd); at += dd
            i = j
        else: i += 1
    # make monotone
    prev = 0.0
    for k in range(len(t)):
        s, e = t[k]; s = max(s, prev); e = max(e, s + 0.05); t[k] = (s, e); prev = s
    return t, matched, extra

def cmd_times(items, only=None, model_name='base.en', prompt=False):
    from faster_whisper import WhisperModel
    model = WhisperModel(model_name, device='cpu', compute_type='int8', cpu_threads=4)
    table = json.load(open(TIMES)) if os.path.exists(TIMES) else {}
    rep = json.load(open(REPORT)) if os.path.exists(REPORT) else {}
    todo = [it for it in items if (not only or it['src'] in only) and it['kind'] in STORY_KINDS]
    for n, it in enumerate(todo):
        exp = norm(it['text']).split()
        pcm = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', it['src'], '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'])
        import numpy as np
        audio = np.frombuffer(pcm, dtype='float32')
        segs, _ = model.transcribe(audio, language='en', word_timestamps=True, beam_size=3, condition_on_previous_text=False, vad_filter=False, initial_prompt=(it['text'] if prompt else None))
        hyp = []
        for sg in segs:
            for w in (sg.words or []): hyp.append((w.word, w.start, w.end))
        t, matched, extra = align(exp, hyp)
        ratio = matched / max(1, len(exp))
        table[it['src']] = {'t': norm(it['text']), 'w': [[round(a, 2), round(b, 2)] for a, b in t]}
        heard = ' '.join(norm(w) for w, _, _ in hyp)
        if ratio < 0.8 or extra >= 2:
            rep[it['src']] = {'text': it['text'], 'heard': heard, 'match': round(ratio, 2), 'extra': extra, 'ref': it.get('ref')}
        else: rep.pop(it['src'], None)
        if n % 25 == 0: print(n, '/', len(todo), flush=True)
    keep = {i['src'] for i in items if i['kind'] in STORY_KINDS}
    table = {k: v for k, v in table.items() if k in keep}
    json.dump(table, open(TIMES, 'w'), separators=(',', ':'), sort_keys=True)
    json.dump(rep, open(REPORT, 'w'), indent=1, sort_keys=True)
    print('timings for', len(table), 'clips; flagged', len(rep))

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(0)
    cmd = a[0]; items = inventory()
    if cmd == 'inventory': print(len(items), 'clips')
    elif cmd == 'trim': cmd_trim(items)
    elif cmd == 'rate': cmd_rate(items)
    elif cmd == 'regen':
        rows, med = cmd_rate(items); cmd_regen(items, a[1:], rows)
    elif cmd == 'fix': cmd_fix(items)
    elif cmd == 'asklines': cmd_asklines(items)
    elif cmd == 'times':
        only = None; model = 'base.en'
        if '--only' in a: only = set(a[a.index('--only') + 1:])
        if '--model' in a: model = a[a.index('--model') + 1]
        if '--flagged' in a: only = set(json.load(open(REPORT)))
        cmd_times(items, only, model, prompt='--prompt' in a)
    elif cmd == 'all':
        cmd_trim(items); cmd_fix(items); cmd_asklines(items); cmd_times(items)
