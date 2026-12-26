"""冒頭60秒の音：読み上げ（VOICEVOX:玄野武宏）＋自作のやわらかい和音（外部音源なし）。-16 LUFS に合わせる。
使い方: python intro_audio.py <out_dir>（narration.wav・intro_timeline.json が入っているフォルダ）"""
import json, sys, wave, subprocess
import numpy as np
from pathlib import Path
out = Path(sys.argv[1]); SR = 48000
tl = json.load(open(out / 'intro_timeline.json'))
with wave.open(str(out / 'narration.wav')) as f:
    nar = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768
dur = tl['duration'] + 1.5
n = int(dur * SR); t = np.arange(n) / SR
# 和音（Am → F → C → G、ゆっくり）。最後の問いで音を引く
chords = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 261.63, 329.63], [196.0, 246.94, 293.66]]
pad = np.zeros(n, np.float32)
seg = 8.0
for k in range(int(dur // seg) + 1):
    c = chords[k % 4]
    a, b = int(k * seg * SR), min(n, int((k + 1) * seg * SR + SR))
    tt = t[a:b] - k * seg
    env = np.clip(tt / 2.0, 0, 1) * np.clip((seg + 1 - tt) / 2.0, 0, 1)
    for i, fq in enumerate(c):
        pad[a:b] += (np.sin(2 * np.pi * fq * tt) + 0.3 * np.sin(2 * np.pi * fq * 2 * tt + i)) * env * 0.05
s5 = [l for l in tl['lines'] if l['id'] == 's5'][0]['start']
fade = np.clip(1 - (t - (s5 - 0.5)) / 1.5, 0.15, 1)
pad *= fade
# ゆっくり揺れる高い音（きらめき）
pad += 0.012 * np.sin(2 * np.pi * 880 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.25 * t)) * fade
mix = pad.copy(); mix[:len(nar)] += nar * 1.0
mix = np.clip(mix, -1, 1)
with wave.open(str(out / 'intro_mix_raw.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(out / 'intro_mix_raw.wav'), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', str(out / 'intro_mix.wav')], check=True)
print('ok', dur)
