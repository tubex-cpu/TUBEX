"""前半5分の音声をつなぐ：冒頭（intro_ring.wav＝タイトルの和音の残りを含む）に、本編（part1_body.m4a）を冒頭の長さの位置から重ね、音量を −16 LUFS にそろえる。
社長 2026-12-02「ここのBGMが不自然に打ち切りになっている」への対応。使い方: python3 part1_mix.py → video/public/episodes/rikutsu-003-intro/part1_full.m4a"""
import json, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'video/public/episodes/rikutsu-003-intro'
d = json.load(open(Path(__file__).with_name('part1_timeline.json'), encoding='utf-8'))
ms = int(round(d['intro_duration'] * 1000))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(OUT / 'intro_ring.wav'), '-i', str(OUT / 'part1_body.m4a'), '-filter_complex',
                f'[1:a]adelay={ms}|{ms}[b];[0:a][b]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[o]',
                '-map', '[o]', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', str(OUT / 'part1_full.m4a')], check=True)
print('ok', OUT / 'part1_full.m4a')
