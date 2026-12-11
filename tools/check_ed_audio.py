#!/usr/bin/env python3
"""IR-64 (Dec 11, 2026): check -ed word clips by transcribing them back (free: faster-whisper on CPU, ffmpeg).

A clip that was voiced as two words ("land ed") comes back as "Land Ed" / "land-ed": the ending got its own stress.
A natural clip comes back as one word ("landed"). Short word clips are said three times in a row so the model has context.
Also prints the spoken length so slow clips stand out.

  python3 tools/check_ed_audio.py audio/w_landed.mp3 audio/w_rested.mp3 ...
  python3 tools/check_ed_audio.py --json out.json FILES...
Note: use compute_type float32. int8 on this CPU gave different text for the same clip on repeat runs.
"""
import json, os, re, subprocess, sys
import numpy as np

def load(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'])
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def speech_len(a):
    hop = 160; e = np.array([np.sqrt((a[i:i + 480] ** 2).mean()) for i in range(0, max(1, len(a) - 480), hop)])
    db = 20 * np.log10(e + 1e-6); on = np.where(db > db.max() - 35)[0]
    return round((on[-1] - on[0]) * hop / 16000, 2) if len(on) else 0.0

def verdict(target, text):
    t = text.lower()
    if target:
        base = target[:-2]
        if re.search(r'\b%s[\s\-.,]+(ed|ead|id|it|add|ted|did|dead)\b' % re.escape(base), t): return 'SPLIT (ending stressed as its own word)'
        if re.search(r'\b%s\b' % re.escape(target), t): return 'ok'
        return 'check by ear (heard: %s)' % text.strip()
    return 'ok' if text.strip() else 'empty'

def main():
    args = sys.argv[1:]; out_json = None
    if args and args[0] == '--json': out_json = args[1]; args = args[2:]
    from faster_whisper import WhisperModel
    m = WhisperModel(os.environ.get('WM', 'small.en'), device='cpu', compute_type='float32', cpu_threads=4)
    z = lambda s: np.zeros(int(16000 * s), np.float32)
    rows = []
    for p in args:
        a = load(p); dur = round(len(a) / 16000, 2)
        name = os.path.basename(p)
        mw = re.fullmatch(r'w_([a-z]+)\.mp3', name)
        target = mw.group(1) if mw else None
        x = np.concatenate([z(.5), a, z(.45), a, z(.45), a, z(.5)]) if dur < 1.6 else np.concatenate([z(.5), a, z(.5)])
        segs, _ = m.transcribe(x, language='en', temperature=0.0, beam_size=5, without_timestamps=True, condition_on_previous_text=False)
        text = ' '.join(s.text.strip() for s in segs)
        v = verdict(target, text)
        rows.append(dict(file=p, dur=dur, speech=speech_len(a), heard=text, verdict=v))
        print('%-48s %5.2fs speech %4.2fs | %-40s | %s' % (name, dur, rows[-1]['speech'], text[:40], v), flush=True)
    if out_json: json.dump(rows, open(out_json, 'w'), indent=1)

if __name__ == '__main__':
    main()
