"""rikutsu-003 全編の音声を1本にする（社長 2026-12-02「動画を全て完成させてください」）。
冒頭（intro.m4a）→ 第1〜2章（part1_body.m4a）→ 第3〜5章（part2_body.m4a）→ 第6〜9章（part3_body.m4a）を、
映像（video/src/rikutsu/Full.tsx）と同じ長さ（フレーム単位に丸めた秒）で切りそろえてつなぎ、−16 LUFS にそろえる。
各パートの終わりは BGM を0.03秒で切らずに、短くフェードしてからつなぐ。使い方: python3 full_mix.py → video/public/episodes/rikutsu-003-intro/full.m4a"""
import json, math, subprocess
from pathlib import Path
HERE = Path(__file__).parent
ROOT = HERE.parents[2]
OUT = ROOT / 'video/public/episodes/rikutsu-003-intro'
J = lambda n: json.load(open(HERE / n, encoding='utf-8'))
durs = [round(J('intro_timeline.json')['duration'] * 30) / 30, round(J('part1_timeline.json')['duration'] * 30) / 30,
        round(J('part2_timeline.json')['duration'] * 30) / 30, math.ceil(J('part3_timeline.json')['duration'] * 30) / 30]
files = ['intro.m4a', 'part1_body.m4a', 'part2_body.m4a', 'part3_body.m4a']
fc = []
for i, d in enumerate(durs):
    fade = '' if i == 0 else f',afade=t=out:st={d - 1.2:.3f}:d=1.2'
    fc.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{d:.4f},asetpts=N/SR/TB{fade}[a{i}]')
fc.append(''.join(f'[a{i}]' for i in range(4)) + 'concat=n=4:v=0:a=1,loudnorm=I=-16:TP=-1.5:LRA=11[o]')
cmd = ['ffmpeg', '-v', 'error', '-y'] + sum([['-i', str(OUT / f)] for f in files], []) + ['-filter_complex', ';'.join(fc), '-map', '[o]', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', str(OUT / 'full.m4a')]
subprocess.run(cmd, check=True)
print('ok', round(sum(durs), 3), [round(x, 3) for x in durs])
