"""Fallback word timings for a few very short clips that speech-to-text cannot read: spread the words over the real speech
(silences of 0.3 s or more are skipped) in proportion to their length. Used only for clips listed in ESTIMATE; they are marked in
tools/story_times_report.json as estimated. Usage: python3 tools/story_estimate.py"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT); sys.path.insert(0, 'tools')
import story_audio as SA
ESTIMATE = ['audio/fs_at_a_mat_7a4d7.mp3', 'audio/fs_meg_and_ken_dig_fb4f5.mp3', 'audio/u01_s_4.mp3', 'audio/u11n_sat_sap_sam.mp3']
def main():
    tbl = json.load(open(SA.TIMES)); rep = json.load(open(SA.REPORT))
    inv = {i['src']: i for i in SA.inventory()}
    for src in ESTIMATE:
        text = inv[src]['text']; words = SA.norm(text).split()
        x = SA.decode(src); total = len(x) / 24000.0
        sil = [(s, d) for s, d in SA.silences(x, min_len=0.3)]
        segs = []; at = 0.0
        for s, d in sorted(sil):
            if s > at: segs.append((at, s))
            at = s + d
        if at < total: segs.append((at, total))
        segs = [(a, b) for a, b in segs if b - a > 0.05]
        speech = sum(b - a for a, b in segs)
        weights = [len(w) + 1 for w in words]; tw = sum(weights); out = []; cum = 0.0
        def at_t(c):
            for a, b in segs:
                if c <= b - a + 1e-9: return a + c
                c -= (b - a)
            return segs[-1][1]
        for w in weights:
            s0 = at_t(cum / tw * speech); cum += w; s1 = at_t(cum / tw * speech)
            out.append([round(s0, 2), round(max(s1, s0 + 0.08), 2)])
        tbl[src] = {'t': SA.norm(text), 'w': out}
        rep[src] = dict(rep.get(src, {}), estimated=True, note='speech-to-text could not read this very short clip; word times are spread over the speech by word length')
    json.dump(tbl, open(SA.TIMES, 'w'), separators=(',', ':'), sort_keys=True)
    json.dump(rep, open(SA.REPORT, 'w'), indent=1, sort_keys=True)
main()
