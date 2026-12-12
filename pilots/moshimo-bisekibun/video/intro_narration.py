"""冒頭60秒の読み上げ（VOICEVOX:玄野武宏）と時間割 intro_timeline.json を作る。
使い方: python intro_narration.py <out_dir>"""
import json, sys, wave, subprocess
from pathlib import Path
import numpy as np
sys.path.insert(0, '/home/user/TUBEX/pilots/moshimo-neko-meow/video')
import narration as N
LINES = [
    ('s0', '微分積分。高校で習う、あの数学です。', 0.8),
    ('s1a', '微分は、ある瞬間の、変化の速さを求める計算です。', 0.35),
    ('s1b', '走る車の、進んだ距離を、グラフにすると、曲線になります。', 0.35),
    ('s1c', '曲線の一点に、どこまでも近づくと、まっすぐな線に見えてきます。', 0.35),
    ('s1d', 'この線の傾きが、その瞬間の速さ。スピードメーターの針が指す数字です。', 0.6),
    ('s2a', '積分は、細かく分けて、足し合わせる計算です。', 0.35),
    ('s2b', '降り続く雨を、細い時間に切って、積み上げます。', 0.35),
    ('s2c', '細くするほど、たまった水の量に、ぴったり合います。', 0.6),
    ('s3', '微分と積分は、表と裏。逆向きの計算です。', 0.6),
    ('s4a', '今の変化から、この先を計算する。', 0.35),
    ('s4b', '超高層ビルの揺れも、明日の天気も、人工衛星の動きも、この計算の上にあります。', 0.7),
    ('s5', 'もしも、この道具が、生まれていなかったら。', 1.6),
]
LEAD = 1.2
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
t = LEAD; tl = []; pcm = [np.zeros(int(LEAD * N.SR), np.int16)]
for i, (sid, text, gap) in enumerate(LINES):
    dst = out / f'n{i:02d}.wav'
    d = N.tts(text, dst)
    with wave.open(str(dst)) as f:
        pcm.append(np.frombuffer(f.readframes(f.getnframes()), np.int16))
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    t += d
    pcm.append(np.zeros(int(gap * N.SR), np.int16)); t += gap
a = np.concatenate(pcm)
with wave.open(str(out / 'narration.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(N.SR); w.writeframes(a.tobytes())
json.dump({'duration': round(len(a) / N.SR, 3), 'lines': tl}, open(out / 'intro_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('duration', len(a) / N.SR)
