"""Landing line plus isolated /oi/ and /ow/ clips (the diphthong in coin/out/cow, not long o)."""
import asyncio, os, subprocess, edge_tts
ROOT='/workspace/u15-unit'
FILT='silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,areverse'
LAND_FILT='silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.2,areverse'

async def say(path, text, voice='en-US-AriaNeural', rate='-15%', filt=FILT):
    if os.path.exists(path):
        print('have', path); return
    tmp=path+'.raw.mp3'
    for a in range(4):
        try:
            await edge_tts.Communicate(text, voice, rate=rate).save(tmp)
            subprocess.run(['ffmpeg','-y','-v','error','-i',tmp,'-af',filt,'-ac','1','-b:a','64k',path],check=True)
            os.remove(tmp); print('made', path); return
        except Exception as e:
            await asyncio.sleep(1.5)
    raise RuntimeError('failed '+path)

async def main():
    os.makedirs(ROOT+'/audio/snd', exist_ok=True)
    # IPA-backed diphthongs so "ow" is not read as long o /oh/.
    oi = '<speak><phoneme alphabet="ipa" ph="ɔɪ">oy</phoneme></speak>'
    ow = '<speak><phoneme alphabet="ipa" ph="aʊ">ow</phoneme></speak>'
    await say(ROOT+'/audio/snd/oi.mp3', oi)
    await say(ROOT+'/audio/snd/ow.mp3', ow)
    await say(ROOT+'/audio/ul_u15.mp3', 'Unit 15. Sliding Vowels.', 'en-US-AriaNeural', '-12%', LAND_FILT)
    for n in ['oi','ow']:
        p=ROOT+'/audio/snd/%s.mp3'%n
        d=subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]).decode().strip()
        print(n, d)
asyncio.run(main())
