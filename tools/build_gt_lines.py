"""Gem trail spoken lines (Units 2 and up, IR-26 Dec 4 2026).
Same voices and pace as tools/build_u11_lines.py: Frill's direction voice (en-US-AriaNeural -12%) for
directions and questions, a calm read-aloud pace for sentences made only of decodable words.
"blank" is read as a pause. Writes audio/gt_*.mp3 and js/gtlines.js. Run: python3 tools/build_gt_lines.py
"""
import asyncio, json, os, re, subprocess
import edge_tts
import shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = 'en-US-AriaNeural'
texts = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools/gt_spoken.js')], cwd=ROOT))
# Lines the voice says differently from the text (bell endings name letter teams as letters).
SAYAS = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools/gt_spoken.js'), '--sayas'], cwd=ROOT))
DIRECTION = re.compile(r'^(tap|read|you|ring|great|unit|team|what|change|build|listen|this is the letter|this is big|let\'s read|let\'s say|let\'s do|here\'s a joke|big |little |this is |foundations|open|lips|teeth|make|lift|push|top teeth|meet|tongue up|smile and|smile a|put your tongue|click the back|round your lips|back of your tongue|top teeth|think about|tongue taps|round mouth|round lips|small smile|smile(?=\.)|click, then|lips out|smile, |press the green|pick the picture|tap the ending|tap the letter|tap the letters|finish the sentence|your turn|now this one|next one|you try|green or red|tap the missing)\b|\?|change one sound|tap start', re.I)

def key(t):
    t = re.sub(r'[^a-z\s]', ' ', t.lower())
    return re.sub(r'\s+', ' ', t).strip()

# Words the voice stresses wrongly. The text on screen stays the same; only the voice gets a respelling.
# presents (gifts) is the noun PREZ-ents, not the verb pre-ZENTS (Foundations p, "Pandas pack pink presents!").
RESPELL = {r'\bpresents\b': 'prezzents', r'\bPresents\b': 'Prezzents', r'\bcat\b': 'kat', r'\bCat\b': 'Kat'}

def respell(s):
    for pat, rep in RESPELL.items():
        s = re.sub(pat, rep, s)
    return s

# "Change m to p." is said "Change m, to p." so the letter and "to" never run together into "top" (Swap a letter).
def pause_to(s):
    return re.sub(r'^(Change \w+) to (\w+)\.$', r'\1, to \2.', s)

def replace_read_present(s):
    return re.sub(r'\b[Rr]ead\b', 'reed', s)

def spoken(t):
    k = key(t)
    if 'blank' in k.split():
        before, after = [x.strip() for x in t.split('blank', 1)]
        if not after: return before
        if not before: return after
        return before + ' ' + after
    # The suffix -ly on its own is said "lee", not spelled L Y (Unit 19).
    t = re.sub(r'(?<![A-Za-z])-?ly\b', 'lee', t)
    # Prefixes on their own (Unit 21): un-, re-, pre- are said as sounds, not spelled or read as "Re".
    t = re.sub(r'(?<![A-Za-z-])(un|re|pre)-?(?![A-Za-z])', lambda m: {'un': 'uhn', 're': 'ree', 'pre': 'pree'}[m.group(1).lower()], t, flags=re.I)
    # Unit 22 endings on their own are said as sounds: -tion "shun", -ture "cher" (written chur so the voice does
    # not say "share"), -ment "ment". Slashes are not read.
    t = re.sub(r't-i-o-n', 't, i, o, n', t); t = re.sub(r't-u-r-e', 't, u, r, e', t)
    t = re.sub(r'/(\w+)/', r'\1', t)
    t = re.sub(r'(?<![A-Za-z])-?(tion|ture|cher)(?![A-Za-z])', lambda m: {'tion': 'shun', 'ture': 'chur', 'cher': 'chur'}[m.group(1).lower()], t, flags=re.I)
    t = t.replace(' + ', ' plus ')
    # Letter pairs are said as letters: "sh, ch, or th" is "S H, C H, or T H".
    return re.sub(r'\b(sh|ch|th|ck|wh|ff|ll|ss|zz)\b(?=[,?.!]| or| and| words|$)', lambda m: ' '.join(m.group(1).upper()), t)

def fname(k):
    return 'audio/gt_' + re.sub(r'[^a-z]+', '_', k)[:60].strip('_') + '.mp3'

# Single words this voice says wrong on their own reuse the checked word clip (IR-64: Aria said a lone "cat" as "Kate";
# audio/w_cat.mp3 has the short a). Check with tools/check_ed_audio.py before adding a word here.
WORD_CLIP = {'cat'}

async def one(t, sem):
    k = key(t)
    out = os.path.join(ROOT, fname(k))
    if k in WORD_CLIP:
        shutil.copyfile(os.path.join(ROOT, 'audio', 'w_%s.mp3' % k), out)
        return k, fname(k)
    if os.path.exists(out):
        return k, fname(k)
    async with sem:
        for attempt in range(4):
            try:
                tmp = out + '.raw.mp3'
                story = not DIRECTION.search(t) and 'blank' not in k.split()
                # Dec 6: no rubberband stretch (it sounded like an echo). The slow read-aloud pace comes from the voice rate.
                raw = SAYAS.get(k) or spoken(t)
                # Kid-friendly pace: directions stay close to a natural read, stories a little slower so sounds stay clear.
                rate, tempo = (('-2%' if len(k.split()) == 1 else '-6%'), None) if story else ('-2%', None)
                if 'blank' in k.split():
                    before, after = [x.strip() for x in re.split(r'\bblank\b', t, maxsplit=1, flags=re.I)]
                    parts = []
                    if before:
                        b_raw = out + '.b.raw.mp3'
                        b_wav = out + '.b.wav'
                        await edge_tts.Communicate(replace_read_present(respell(before)), VOICE, rate='-2%').save(b_raw)
                        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', b_raw, '-af',
                                        'silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.05,areverse',
                                        '-ar', '24000', '-ac', '1', b_wav], check=True)
                        os.remove(b_raw)
                        parts.append(b_wav)
                    sil_wav = out + '.sil.wav'
                    sil_dur = '0.45' if (before and after) else '0.35'
                    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
                                    '-t', sil_dur, sil_wav], check=True)
                    parts.append(sil_wav)
                    if after:
                        a_raw = out + '.a.raw.mp3'
                        a_wav = out + '.a.wav'
                        await edge_tts.Communicate(replace_read_present(respell(after)), VOICE, rate='-2%').save(a_raw)
                        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', a_raw, '-af',
                                        'silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.12,areverse',
                                        '-ar', '24000', '-ac', '1', a_wav], check=True)
                        os.remove(a_raw)
                        parts.append(a_wav)
                    cmd = ['ffmpeg', '-y', '-loglevel', 'error']
                    for pt in parts: cmd += ['-i', pt]
                    fc = ''.join('[%d:a]' % i for i in range(len(parts))) + 'concat=n=%d:v=0:a=1[a]' % len(parts)
                    cmd += ['-filter_complex', fc, '-map', '[a]', '-ac', '1', '-b:a', '64k', out]
                    subprocess.run(cmd, check=True)
                    for pt in parts:
                        if os.path.exists(pt): os.remove(pt)
                else:
                    await edge_tts.Communicate(replace_read_present(respell(pause_to(raw))), VOICE, rate=rate).save(tmp)
                    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af',
                                    ('rubberband=tempo=%s,' % tempo if tempo else '') + 'silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.2,areverse',
                                    '-ac', '1', '-b:a', '64k', out], check=True)
                    os.remove(tmp)
                return k, fname(k)
            except Exception:
                await asyncio.sleep(1.5)
        raise RuntimeError('tts failed: ' + t)

async def main():
    sem = asyncio.Semaphore(4)
    res = await asyncio.gather(*[one(t, sem) for t in sorted(set(texts))])
    index = dict(res)
    # Keep lines that were added by hand before (for example the Unit 1 "Where is the sound?" prompts),
    # as long as their clip is still in the repo.
    old = os.path.join(ROOT, 'js/gtlines.js')
    if os.path.exists(old):
        for k, f in re.findall(r"^  '([^']+)': '([^']+)',$", open(old, encoding='utf8').read(), re.M):
            if k not in index and os.path.exists(os.path.join(ROOT, f)): index[k] = f
    body = ''.join("  '%s': '%s',\n" % (k, index[k]) for k in sorted(index))
    open(os.path.join(ROOT, 'js/gtlines.js'), 'w', encoding='utf8').write(
        '/* Generated by tools/build_gt_lines.py. Spoken lines for the gem trails. Do not edit by hand. */\n'
        'window.IR_GT_LINES = {\n' + body + '};\n')
    print(len(index), 'lines')
asyncio.run(main())
