"""Old-game (u1012 engine) audio for Unit 16: meet, chant, fish, which, chain cues, chg_ clips and w_ words. Skips files that exist."""
import asyncio, json, os, re, subprocess
import edge_tts
ROOT='/workspace/u16-unit'; os.chdir(ROOT)
D=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./data_u16.js');process.stdout.write(JSON.stringify(window.IR_DATA_U16.lessons))"]))
FILT='silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.2,areverse'
ZIP=('en-US-RogerNeural','+0%'); FR=('en-US-AriaNeural','-12%'); WV=('en-US-AriaNeural','-15%')
bare=lambda w: re.sub(r"[^a-z]","",re.sub(r"['\u2019]s$","",str(w).lower()))
SKIPK={'part','bin','id','label','cap','text','who','audio','img','mouth','key','n','name','storyTitle','blurb','focusKind','vowels','keyword','fishLabel','whichLabel','unit','alt','src','mode'}
jobs={}; words=set()
def walk(x,k=None):
    if k in SKIPK: return
    if isinstance(x,str):
        for t in re.findall(r"[A-Za-z']+",x):
            if len(bare(t))>=2: words.add(bare(t))
    elif isinstance(x,list): [walk(i,k) for i in x]
    elif isinstance(x,dict): [walk(v,kk) for kk,v in x.items()]
for L in D:
    k=L['key']; teams=set(L['focus'])|{b['id'] for b in L.get('bins',[])}|set(L.get('whichChoices',[]))
    for m in L['meet']: jobs['audio/u1012_p_%s.mp3'%m['audio']]=(m['text'],)+(ZIP if m['who']=='zip' else FR)
    jobs['audio/u1012_chant_%s.mp3'%k]=(' '.join(L['chant']),)+FR
    fl=L['fishLabel']
    jobs['audio/u1012_p_fish_%s.mp3'%k]=('Catch every fish with a word that %s.'%fl,)+FR
    jobs['audio/u1012_p_which_%s.mp3'%k]=(L['whichLabel'],)+FR
    jobs['audio/u1012_chain_%s_a.mp3'%(L.get('chainKey') or k)]=('Watch. One sound changes.',)+FR
    jobs['audio/u1012_chain_%s_b.mp3'%(L.get('chainKey') or k)]=('Your turn. What changed?',)+FR
    for ch in L['chains']:
        for a,b in zip(ch,ch[1:]): jobs['audio/chg_%s_%s.mp3'%(bare(a),bare(b))]=('Change %s to %s.'%(a,b),)+FR
    for f,v in L.items():
        if f in ('meet','story'): continue
        walk(v,f)
    for p in L['story']: walk(p.get('text',''))
    words-={t for t in teams if len(t)<=3 and t not in ('too','new','now','how','cow','toy','boy','joy','out','oil','dew','few')}
JUNK=set('ein eil eigh ough img pics webp sounds'.split())
for w in sorted(words-JUNK): jobs.setdefault('audio/w_%s.mp3'%w,(w,)+WV)
todo={o:j for o,j in jobs.items() if not os.path.exists(o)}
print('needed',len(jobs),'missing',len(todo))
async def one(out,job,sem):
    text,v,r=job
    async with sem:
        for a in range(4):
            try:
                tmp=out+'.raw.mp3'
                await edge_tts.Communicate(text,v,rate=r).save(tmp)
                subprocess.run(['ffmpeg','-y','loglevel','error','-i',tmp,'-af',FILT,'-ac','1','-b:a','64k',out],check=True) if False else subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af',FILT,'-ac','1','-b:a','64k',out],check=True)
                os.remove(tmp); return out
            except Exception:
                await asyncio.sleep(1.5)
        raise RuntimeError('tts failed '+out)
async def main():
    sem=asyncio.Semaphore(4)
    res=await asyncio.gather(*[one(o,j,sem) for o,j in todo.items()])
    print('made',len([x for x in res if x]),'of',len(todo))
asyncio.run(main())
