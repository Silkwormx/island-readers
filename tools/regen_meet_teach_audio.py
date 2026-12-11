"""Regenerate gem-trail (and optional older) meet teaching clips from current text fields.
Frill: en-US-AriaNeural -12%. Zip: en-US-RogerNeural +0%.
Spaced letter names are spoken as letter names (t c h -> T C H).
Run: python3 tools/regen_meet_teach_audio.py
"""
import argparse, asyncio, os, re, subprocess, sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRILL = ('en-US-AriaNeural', '-12%')
ZIP = ('en-US-RogerNeural', '+0%')
FILT = (
    'silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,'
    'areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.25,'
    'areverse'
)

def voice_letters(s):
    s = re.sub(r'\bcat\b', 'kat', s)
    s = re.sub(r'\bCat\b', 'Kat', s)
    s = re.sub(r'\be d\b', 'E D', s)
    s = re.sub(r'\be s\b', 'E S', s)
    s = re.sub(r'\bi n g\b', 'I N G', s)
    def cap(m):
        return ' '.join(p.upper() for p in m.group(0).split())
    s = re.sub(r'\b(?:[a-z] ){1,}[a-z]\b', cap, s)
    return s

def field(obj, name):
    mm=re.search(r'["\']?%s["\']?\s*:\s*"([^"]*)"' % name, obj)
    if mm: return mm.group(1)
    mm=re.search(r"['\"]?%s['\"]?\s*:\s*'([^']*)'" % name, obj)
    return mm.group(1) if mm else None

def meet_jobs(paths):
    jobs=[]
    for path in paths:
        t=open(path, encoding='utf8').read()
        for m in re.finditer(r'^[ \t]*["\']?meet["\']?[ \t]*:[ \t]*\[', t, re.M):
            start=t.find('[', m.start()); depth=0; end=None
            for i,ch in enumerate(t[start:], start):
                if ch=='[': depth+=1
                elif ch==']':
                    depth-=1
                    if depth==0:
                        end=i+1; break
            if end is None: continue
            block=t[start:end]
            depth=0; obj_start=None
            for i,ch in enumerate(block):
                if ch=='{':
                    if depth==0: obj_start=i
                    depth+=1
                elif ch=='}':
                    depth-=1
                    if depth==0 and obj_start is not None:
                        obj=block[obj_start:i+1]; obj_start=None
                        who=field(obj,'who') or 'zip'
                        audio=field(obj,'audio')
                        text=field(obj,'text')
                        if audio and text:
                            voice = ZIP if who=='zip' else FRILL
                            jobs.append((os.path.join(ROOT,'audio',audio+'.mp3'), voice_letters(text), voice, os.path.relpath(path, ROOT)))
    return jobs

async def one(path, text, voice, sem):
    async with sem:
        last=None
        for attempt in range(5):
            try:
                tmp=path+'.raw.mp3'
                await edge_tts.Communicate(text, voice[0], rate=voice[1]).save(tmp)
                subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af',FILT,'-ac','1','-ar','24000','-b:a','64k',path], check=True)
                os.remove(tmp)
                return path
            except Exception as e:
                last=e
                await asyncio.sleep(1.5)
        raise RuntimeError('tts failed %s %s: %s' % (path, text, last))

async def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('files', nargs='*')
    ap.add_argument('--skip-existing-u6', action='store_true', help='do not overwrite Unit 6 clips already regenerated')
    args=ap.parse_args()
    if args.files:
        paths=[os.path.join(ROOT,f) if not os.path.isabs(f) else f for f in args.files]
    else:
        paths=[]
        for name in sorted(os.listdir(ROOT)):
            if re.fullmatch(r'data_gt_u\d+\.js', name) and name!='data_gt_u0.js':
                paths.append(os.path.join(ROOT,name))
        paths.append(os.path.join(ROOT,'data_u4.js'))
    jobs=meet_jobs(paths)
    if args.skip_existing_u6:
        jobs=[j for j in jobs if 'u6g_p_' not in j[0]]
    print('jobs', len(jobs))
    for p,text,v,src in jobs:
        print(' ', os.path.relpath(p,ROOT), v[0], src, repr(text))
    sem=asyncio.Semaphore(4)
    await asyncio.gather(*[one(p,text,v,sem) for p,text,v,_ in jobs])
    print('done', len(jobs))

if __name__=='__main__':
    asyncio.run(main())
