"""rikutsu-003 冒頭の試作（社長 2026-12-02「今あなたが持っている最高の力で冒頭30秒の試作を進めて」）。
台本 v9（Google ドキュメント、算用数字版）の冒頭7文を VOICEVOX（雀松朱司、社長 2026-12-02 に候補9つから選択。以前は青山龍星・しっとり。ローカルの公式エンジン・無料）で読み、
仕上げ（voice_polish）・BGM（kit/audio/bgm.py の仕組みで作曲）・音量 −16 LUFS をまとめて、時間割 intro_timeline.json を書く。
クレジット：「VOICEVOX:雀松朱司」（商用・非商用ともクレジット記載で利用可）。使い方: python3 intro_narration.py"""
import json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

OUT = ROOT / 'video/public/episodes/rikutsu-003-intro'
OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.34, 48000
ASK = {'q1', 'q2'}  # 問いかけの文は語尾を上げる（社長 2026-12-02「？のイントネーションを調整できる？」）
LINES = [
    ('q1', 'あなたは今、浮気をしていますか。', 0.6),
    ('q2', '今はしていなくても、過去にしたこと、あるいは「したい」と思ったことはありますか。', 0.8),
    ('d1', '2023年の日本の民間調査では、30代から50代の既婚男性のうち、およそ3人に1人。', 0.3),
    ('d2', '33パーセントが「婚外恋愛の経験がある」と答えています。', 0.35),
    ('d3', '既婚女性の16パーセントと比べても、2倍以上です。', 0.7),
    ('e1', 'さらに、2022年に20代から40代の男性4,000人を調べた全国調査では、性風俗を使ったことがある男性はおよそ半数。', 0.35),
    ('e2', 'そして、その64パーセントは、結婚している男性でした。', 1.0),
]
READ = [('4,000人', '4000人'), ('5,700人', '5700人'), ('「', ''), ('」', '')]
LEAD, TITLE = 1.2, 7.0  # 冒頭の映像だけの間・最後のタイトルカード（社長 2026-12-02「BGMが流れてタイトル紹介が終わったら本編に入って」→ 4秒から7秒に延ばし、BGM をタイトルの中で終える）


def vv(text, ask=False):
    for a, b in READ:
        text = text.replace(a, b)
    if ask:
        text = text.rstrip('。') + '？'  # 「？」で終えると VOICEVOX が文末を疑問の上がり調子で読む
    q = urllib.parse.urlencode({'text': text, 'speaker': SPEAKER})
    aq = json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    raw = urllib.request.urlopen(req).read()
    tmp = OUT / '_t.wav'; tmp.write_bytes(raw)
    with wave.open(str(tmp)) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float64) / 32768
    tmp.unlink()
    return x


def subs(text, start, end, maxlen=22):
    """字幕：句読点で切り、22字以内にまとめて1行ずつ。時間は文字数で割り振る"""
    parts = [p for p in re.findall(r'[^、。]*[、。]?', text) if p]
    chunks, cur = [], ''
    for p in parts:
        if cur and len(cur + p) > maxlen:
            chunks.append(cur); cur = p
        else:
            cur += p
    if cur: chunks.append(cur)
    tot = sum(len(c) for c in chunks); t = start; out = []
    for c in chunks:
        d = (end - start) * len(c) / tot
        out.append({'text': c.rstrip('。'), 'start': round(t, 3), 'end': round(t + d, 3)}); t += d
    return out


t, tl, sb, pcm = LEAD, [], [], [np.zeros(int(LEAD * SR))]
for sid, text, gap in LINES:
    x = vv(text, sid in ASK); d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    sb += subs(text, t, t + d)
    pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
title_at = t
pcm.append(np.zeros(int(TITLE * SR))); t += TITLE
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR

# BGM：暗く、知的で、少し色気のある曲（このチャンネル用に作曲）。Dm9 系のエレピ＋低いパッド＋鼓動のような低音。タイトルで和音が開く
def lab(sec, title_s):
    s = B.Song(84); s.prog(0, B.EPIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA); s.prog(4, B.SLOWSTR)
    bpb = 4; beats = sec * 84 / 60; tb = title_s * 84 / 60
    prog = [('D', 'm9'), ('Bb', 'M7'), ('G', 'm7'), ('A', 'sus')]
    bar = 0
    while bar * bpb < tb:
        at = bar * bpb; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, bpb, 50)
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]):
            s.note(0, p, at + i, 1.0, 42 + (8 if i == 0 else 0))
        root = 12 * 2 + B.N[r]
        s.note(2, root, at, 0.45, 78); s.note(2, root, at + 0.6, 0.35, 58)  # 鼓動
        s.note(2, root, at + 2, 0.45, 70); s.note(2, root, at + 2.6, 0.35, 52)
        bar += 1
    for p in B.chord('D', 'add9', 4) + [50]:
        s.note(4, p, tb, beats - tb, 62)
    s.ramp(4, 11, 30, 110, tb, 1.5)
    s.note(3, 86, tb, 2, 75); s.note(3, 93, tb + 0.04, 2, 65)
    return s
RING = 0.0  # 本編には重ねない（社長 2026-12-02「本編と被っています」）。BGM はタイトルカードの中で消し切る
music = B.play(lab(dur + RING + 1.5, title_at - 0.15), dur + RING, SR)
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
# 語りの下では BGM を下げる（ダッキング）
env = np.full(len(voice), 0.22)  # BGM を少し下げる（社長 2026-12-02、以前 0.32／0.13）
for l in tl:
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.09
k = int(0.25 * SR); env = np.convolve(env, np.ones(k) / k, mode='same')
n = len(voice); ext = len(music)
env = np.concatenate([env, np.full(ext - n, env[-1])])
fade = np.ones(ext); f0 = n - int(3.0 * SR); f1 = n - int(0.3 * SR)
fade[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.6; fade[f1:] = 0  # タイトルの和音を3秒かけて消し、最後の0.3秒は無音にしてから本編へ
mus = music * (env * fade)[:, None]
mix = np.stack([voice, voice], 1) * 0.9 + mus[:n]
# 本編につなぐ版：和音の残り（RING 秒）を含めた音声を、音量をそろえずにそのまま書く（part1 で本編と重ねてから整える）
full = np.concatenate([np.stack([voice, voice], 1) * 0.9, np.zeros((ext - n, 2))]) + mus
peak = max(np.abs(mix).max(), 1e-9)
with wave.open(str(OUT / 'intro_ring.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(full / peak * 0.95, -1, 1) * 32767).astype('<i2').tobytes())
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / '_mix.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / 'intro.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'title_at': round(title_at, 3), 'lines': tl, 'subs': sb},
          open(Path(__file__).with_name('intro_timeline.json'), 'w'), ensure_ascii=False, indent=1)
print('duration', round(dur, 2), 'title_at', round(title_at, 2))
for l in tl: print(l['id'], l['start'], l['end'])
