#!/usr/bin/env python3
"""Turn Justine's letter-sound recordings into the files the app plays (IR-35).

  python3 tools/foundation_sounds.py INPUT            # INPUT = a folder of files named by letter (a.m4a, b.m4a ... z.m4a, any audio type)
  python3 tools/foundation_sounds.py INPUT --single   # INPUT = ONE recording: a, b, c ... z in order, each sound said twice with a pause
  python3 tools/foundation_sounds.py --check          # only report which of the 26 letters are in the app

What it does for each letter: trims the silence at both ends, makes it mono, evens the loudness a little, and saves
audio/phonemes/<letter>.mp3 (a.mp3 ... z.mp3; c is the /k/ sound, x is /ks/, q is /kw/). It then rewrites js/foundation/recorded.js with
the letters that now have a recording. The app plays only the letters on that list. When all 26 are in, turn the
"Sound coming soon" mode off by setting FOUNDATIONS_COMING_SOON to false in js/core.js, and bump the cache in sw.js.
Needs ffmpeg and ffprobe. A sound that is silent, clipped or longer than 3.5 seconds is reported and NOT added."""
import json, os, re, shutil, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'audio', 'phonemes')
LETTERS = list('abcdefghijklmnopqrstuvwxyz')
MANIFEST = os.path.join(OUT, 'recorded.json')
LIST_JS = os.path.join(ROOT, 'js', 'foundation', 'recorded.js')
AUDIO_EXT = ('.m4a', '.mp3', '.wav', '.aac', '.caf', '.ogg', '.flac', '.mp4', '.3gp', '.amr')

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def stats(path):
    r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'])
    mean = re.search(r'mean_volume: (-?[\d.]+) dB', r.stderr)
    peak = re.search(r'max_volume: (-?[\d.]+) dB', r.stderr)
    d = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', path])
    return (float(mean.group(1)) if mean else -99, float(peak.group(1)) if peak else -99, float(d.stdout.strip() or 0))

def convert(src, letter, start=None, end=None):
    """Trim, mono, light loudness, mp3. Returns (ok, message)."""
    os.makedirs(OUT, exist_ok=True)
    tmp = tempfile.mktemp(suffix='.mp3')
    cmd = ['ffmpeg', '-y', '-loglevel', 'error']
    if start is not None: cmd += ['-ss', '%.3f' % start, '-to', '%.3f' % end]
    cmd += ['-i', src, '-af',
            'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
            'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,dynaudnorm=f=150:g=7,alimiter=limit=0.9',
            '-ac', '1', '-ar', '44100', '-b:a', '96k', tmp]
    r = run(cmd)
    if r.returncode or not os.path.exists(tmp): return False, 'ffmpeg could not read it'
    mean, peak, dur = stats(tmp)
    if dur < 0.12: os.remove(tmp); return False, 'too short (%.2fs): is it silent?' % dur
    if dur > 3.5: os.remove(tmp); return False, 'too long (%.1fs): say each sound for 1 to 2 seconds only' % dur
    if mean < -42: os.remove(tmp); return False, 'too quiet (mean %.0f dB): move the phone closer' % mean
    shutil.move(tmp, os.path.join(OUT, letter + '.mp3'))
    return True, '%.2fs, mean %.0f dB' % (dur, mean)

def from_folder(folder):
    found = {}
    for f in sorted(os.listdir(folder)):
        base, ext = os.path.splitext(f)
        if ext.lower() in AUDIO_EXT and base.lower() in LETTERS: found[base.lower()] = os.path.join(folder, f)
    return found

def split_single(path):
    """Cut one long recording on its pauses. Expect 52 sounds (each said twice) or 26 (each said once)."""
    r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'silencedetect=noise=-38dB:d=0.35', '-f', 'null', '-'])
    starts = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', r.stderr)]
    ends = [float(x) for x in re.findall(r'silence_end: (-?[\d.]+)', r.stderr)]
    total = stats(path)[2]
    segs, pos = [], 0.0
    for s, e in zip(starts, ends):
        if s - pos > 0.08: segs.append((max(0, pos - 0.05), s + 0.05))
        pos = e
    if total - pos > 0.08 and (not starts or len(ends) >= len(starts)): segs.append((max(0, pos - 0.05), total))
    return segs

def write_list():
    have = sorted(json.load(open(MANIFEST))) if os.path.exists(MANIFEST) else []
    have = [x for x in have if x in LETTERS and os.path.exists(os.path.join(OUT, x + '.mp3'))]
    open(LIST_JS, 'w').write('/* Letters whose own recording is in audio/phonemes/<letter>.mp3. Written by tools/foundation_sounds.py (do not edit by hand).\n'
                             '   Empty until Justine\'s 26 recordings are converted. The letter-sound parts of the games stay silent ("Sound coming soon") until then. */\n'
                             'window.IR_PHONEMES_RECORDED = %s;\n' % json.dumps(have))
    json.dump(have, open(MANIFEST, 'w'))
    return have

def report(have):
    miss = [x for x in LETTERS if x not in have]
    print('\nIn the app: %d of 26 (%s)' % (len(have), ' '.join(have) or 'none'))
    print('Still needed: %s' % (' '.join(miss) or 'nothing. All 26 are in: you can turn "Sound coming soon" off.'))

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if '--check' in sys.argv:
        report(write_list()); return
    if not args: print(__doc__); sys.exit(1)
    src = args[0]
    done = set(json.load(open(MANIFEST))) if os.path.exists(MANIFEST) else set()
    if '--single' in sys.argv or os.path.isfile(src):
        segs = split_single(src)
        print('found %d sounds' % len(segs))
        if len(segs) not in (26, 52):
            print('Expected 52 (each sound twice) or 26 (once). Segments at: ' + ', '.join('%.1f' % s[0] for s in segs))
            print('Try one file per letter instead (a.m4a, b.m4a ...), or re-record with a clear pause between sounds.'); sys.exit(2)
        step = 2 if len(segs) == 52 else 1
        for i, letter in enumerate(LETTERS):
            s, e = segs[i * step]
            ok, msg = convert(src, letter, s, e)
            print(('ok   ' if ok else 'FAIL ') + letter + '  ' + msg)
            if ok: done.add(letter)
    else:
        files = from_folder(src)
        for letter in LETTERS:
            if letter not in files: print('skip ' + letter + '  (no file named ' + letter + '.*)'); continue
            ok, msg = convert(files[letter], letter)
            print(('ok   ' if ok else 'FAIL ') + letter + '  ' + msg)
            if ok: done.add(letter)
    os.makedirs(OUT, exist_ok=True)
    json.dump(sorted(done), open(MANIFEST, 'w'))
    report(write_list())

main()
