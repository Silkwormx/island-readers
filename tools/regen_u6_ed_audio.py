"""Regenerate Unit 6 meet teaching clips and word clips for the -ed / -s / -ing trails.
Frill: en-US-AriaNeural -12%. Zip: en-US-RogerNeural +0%. Words: Aria -15%.
-ed words use a clear spoken form (jumped as jumpt). Overwrites listed files.
Run: python3 tools/regen_u6_ed_audio.py
     python3 tools/regen_u6_ed_audio.py --words landed rested   (only those word clips, nothing else)
IR-64 (Dec 11, 2026): the extra-beat words (landed, rested, melted, handed, tested, hunted) were voiced as two
words ("land ed"), so the narrator stressed the ending like its own word. They are now voiced as the real word
at -10%, which keeps the stress on the base word with a light, quick /ed/. Checked by transcribing back with
tools/check_ed_audio.py (each now comes back as one word, not "Land Ed").
"""
import asyncio, os, re, subprocess, sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRILL = ('en-US-AriaNeural', '-12%')
ZIP = ('en-US-RogerNeural', '+0%')
WORD = ('en-US-AriaNeural', '-15%')
FILT = (
    'silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,'
    'areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.25,'
    'areverse'
)

# Base word plus -ed spoken clearly: /t/, /d/, or extra beat /ed/.
ED_SAY = {
    'jumped': 'jumpt', 'helped': 'helpt', 'packed': 'packt', 'missed': 'mist',
    'wished': 'wisht', 'fixed': 'fikst', 'bumped': 'bumpt',
    'filled': 'filld', 'hugged': 'hugd', 'banged': 'bangd', 'rubbed': 'rubd',
    'yelled': 'yelld', 'grabbed': 'grabd',
    # Extra-beat words: the real word, so the stress stays on the base word (never "land ed").
    'landed': 'landed', 'rested': 'rested', 'melted': 'melted',
    'handed': 'handed', 'tested': 'tested', 'hunted': 'hunted',
}
ID_WORDS = {'landed', 'rested', 'melted', 'handed', 'tested', 'hunted'}
ID_VOICE = ('en-US-AriaNeural', '-10%')

def word_say(w):
    return ED_SAY.get(w, w)

def voice_letters(s):
    s = re.sub(r'\be d\b', 'E D', s)
    s = re.sub(r'\be s\b', 'E S', s)
    s = re.sub(r'\bi n g\b', 'I N G', s)
    return s

def meet_jobs():
    data = open(os.path.join(ROOT, 'data_gt_u6.js'), encoding='utf8').read()
    jobs = []
    for who, audio, text in re.findall(
            r"who: '(zip|frill)', audio: '([^']+)'.*?text: '([^']+)'",
            data, re.S):
        voice = ZIP if who == 'zip' else FRILL
        jobs.append((os.path.join(ROOT, 'audio', audio + '.mp3'), voice_letters(text), voice))
    return jobs

def word_jobs():
    data = open(os.path.join(ROOT, 'data_gt_u6.js'), encoding='utf8').read()
    words = set()
    for m in re.finditer(r"sayWords: \[([^\]]+)\]", data):
        words.update(re.findall(r"'([a-z]+)'", m.group(1)))
    for m in re.finditer(r"word: '([a-z]+)'", data):
        words.add(m.group(1))
    for m in re.finditer(r"from: '([a-z]+)'|to: '([a-z]+)'", data):
        words.add(m.group(1) or m.group(2))
    jobs = []
    for w in sorted(words):
        path = os.path.join(ROOT, 'audio', 'w_%s.mp3' % w)
        if w in ED_SAY or not os.path.exists(path):
            jobs.append((path, word_say(w), ID_VOICE if w in ID_WORDS else WORD))
    return jobs

async def one(path, text, voice, sem, force=True):
    if os.path.exists(path) and not force:
        return path
    async with sem:
        last = None
        for attempt in range(5):
            try:
                tmp = path + '.raw.mp3'
                await edge_tts.Communicate(text, voice[0], rate=voice[1]).save(tmp)
                subprocess.run([
                    'ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', FILT,
                    '-ac', '1', '-ar', '24000', '-b:a', '64k', path
                ], check=True)
                os.remove(tmp)
                return path
            except Exception as e:
                last = e
                await asyncio.sleep(1.5)
        raise RuntimeError('tts failed %s %s: %s' % (path, text, last))

async def main():
    jobs = meet_jobs() + word_jobs()
    if '--words' in sys.argv:
        only = set(sys.argv[sys.argv.index('--words') + 1:])
        jobs = [j for j in jobs if os.path.basename(j[0])[2:-4] in only]
    print('jobs', len(jobs))
    for p, text, v in jobs:
        print(' ', os.path.relpath(p, ROOT), v[0], repr(text))
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*[one(p, text, v, sem) for p, text, v in jobs])
    print('done', len(jobs))

if __name__ == '__main__':
    asyncio.run(main())
