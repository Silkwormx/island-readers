"""Dec 6 2026: re-voice the story and read-aloud sentence clips WITHOUT the rubberband time stretch.
The stretch (tempo 0.75 to 0.8 on top of a slow voice) smeared the speech and sounded like an echo. The same calm pace now comes
from the voice rate alone (AriaNeural, no post-stretch), so the files keep their names and only the sound changes.
  - gem trail sentence lines (tools/build_gt_lines.py 'story' lines): rate -36% (was -20% then tempo 0.8)
  - Unit 1.1 decodable lines (tools/build_u11_lines.py): rate -40% (was -20% then tempo 0.75)
  - gem trail story pages, Units 5 to 22 (audio/<lesson>_s_<n>.mp3): rate -36% (was -20% then tempo 0.8)
Single-word clips use the word rate (-15%). Foundations pages and Unit 4's first recordings were never stretched and are left alone.
Run: python3 tools/regen_story_audio.py [--only-missing]"""
import asyncio, json, os, re, subprocess, sys
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
VOICE = 'en-US-AriaNeural'
FILT = 'silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.2,areverse'

def load_funcs(path, stop):
    g = {'__file__': os.path.join(ROOT, path)}
    src = open(os.path.join(ROOT, path), encoding='utf8').read()
    exec(compile(src.split(stop)[0], path, 'exec'), g)
    return g

GT = load_funcs('tools/build_gt_lines.py', 'async def one')
U11 = load_funcs('tools/build_u11_lines.py', 'async def one')
idx = dict(re.findall(r"^  '([^']+)': '([^']+)',$", open('js/gtlines.js', encoding='utf8').read(), re.M))
jobs = {}
for t in sorted(set(GT['texts'])):
    k = GT['key'](t)
    if k not in idx or GT['DIRECTION'].search(t) or 'blank' in k.split():
        continue
    one = len(k.split()) == 1
    jobs[idx[k]] = (GT['replace_read_present'](GT['spoken'](t)), '-15%' if one else '-36%')
for t in sorted(U11['texts']):
    k = U11['key'](t); words = k.split()
    f = U11['fname'](k)
    if len(words) > 1 and all(w in U11['DECODABLE'] for w in words) and os.path.exists(f):
        jobs[f] = (U11['replace_read_present'](U11['spoken'](t)), '-40%')

def say_page(t):
    t = re.sub(r'(?<![A-Za-z])-?ly\b', 'lee', t)
    t = re.sub(r'(?<![A-Za-z-])(un|re|pre)-?(?![A-Za-z])', lambda m: {'un': 'uhn', 're': 'ree', 'pre': 'pree'}[m.group(1).lower()], t, flags=re.I)
    t = re.sub(r't-i-o-n', 't, i, o, n', t); t = re.sub(r't-u-r-e', 't, u, r, e', t)
    t = re.sub(r'/(\w+)/', r'\1', t)
    t = re.sub(r'(?<![A-Za-z])-?(tion|ture|ment|cher)(?![A-Za-z])', lambda m: {'tion': 'shun', 'ture': 'chur', 'ment': 'ment', 'cher': 'chur'}[m.group(1).lower()], t, flags=re.I)
    t = t.replace(' + ', ' plus ')
    return re.sub(r'\b[Rr]ead\b(?= (with|them|it|each))', 'reed', t)

js = ("global.window=global; global.matchMedia=()=>({matches:false}); const fs=require('fs');"
      "fs.readdirSync('.').filter(f=>/^data_gt_u\\d+\\.js$/.test(f)).forEach(f=>require('./'+f));"
      "const out=[]; window.IR_GT_PACKS.forEach(p=>p.lessons.forEach(L=>{ if (L.unit<5) return; (L.story||[]).forEach((pg,i)=>out.push([pg.audio||('audio/'+L.key+'_s_'+(i+1)+'.mp3'), pg.text])); }));"
      "process.stdout.write(JSON.stringify(out));")
for f, text in json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT)):
    if os.path.exists(f):
        jobs[f] = (say_page(text.replace('"', '')), '-36%')

async def one(f, text, rate, sem):
    async with sem:
        for attempt in range(5):
            try:
                tmp = f + '.raw.mp3'
                await edge_tts.Communicate(text, VOICE, rate=rate).save(tmp)
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', FILT, '-ac', '1', '-b:a', '64k', f + '.new.mp3'], check=True)
                os.replace(f + '.new.mp3', f); os.remove(tmp)
                return f
            except Exception as e:
                await asyncio.sleep(2 + attempt * 2)
        raise RuntimeError('tts failed: ' + f)

async def main():
    sem = asyncio.Semaphore(8)
    done = await asyncio.gather(*[one(f, t, r, sem) for f, (t, r) in sorted(jobs.items())])
    print('re-voiced', len(done), 'clips')
if __name__ == '__main__':
    if '--list' in sys.argv:
        for f, (t, r) in sorted(jobs.items()): print(r, f, '|', t)
    else:
        asyncio.run(main())
