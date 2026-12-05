"""Foundations Team 1 story read-aloud clips (IR-35): audio/u01_s_1.mp3 .. u01_s_4.mp3.
Same calm story voice as the gem-trail story lines (en-US-AriaNeural, -20%, tempo 0.8). Spoken directions and words are built by
tools/build_gt_lines.py. Isolated letter sounds are NEVER made here: they are Justine's own recordings (tools/foundation_sounds.py).
Run from the repo root:  python3 tools/build_foundation_pilot_audio.py"""
import asyncio, os, re, subprocess
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = 'en-US-AriaNeural'
PAGES = ['Sam sat.', 'Sam sat at a mat.', 'Tam sat at a mat.', 'Sam sat. Tam sat. Mats, mats, mats!']

async def one(n, text):
    out = os.path.join(ROOT, 'audio', 'u01_s_%d.mp3' % n)
    tmp = out + '.raw.mp3'
    await edge_tts.Communicate(text, VOICE, rate='-20%').save(tmp)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af',
                    'rubberband=tempo=0.8,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.2,areverse',
                    '-ac', '1', '-b:a', '64k', out], check=True)
    os.remove(tmp)
    print(out)

async def main():
    await asyncio.gather(*[one(i + 1, t) for i, t in enumerate(PAGES)])
asyncio.run(main())
