"""032 の音楽3曲。すべて自作（既存のクリスマス曲は使わない）、打楽器なし。
前半＝序章・パート1：雪の夜（オルゴール・チェレスタ・弦、72、短調寄り） / 中盤＝パート2・3：灯りがともる（ピアノ・ハープ・クラリネット、80） / 後半＝パート4・終章：朝に向かう（ナイロンギター・グロッケン・弦、76、長調）
章の長さは part*_timeline.json から読む。"""
import json
from pathlib import Path
import numpy as np
import bgm as B
H = Path(__file__).parent
SPAN = [(0, 2), (2, 4), (4, 6)]
CFG = [(72, [10, 8, 48, 32], [(9, (0, 3, 7)), (5, (0, 4, 7)), (0, (0, 4, 7)), (7, (0, 4, 7))], [(2, (0, 3, 7)), (9, (0, 3, 7)), (5, (0, 4, 7)), (4, (0, 3, 7))]),
       (80, [0, 46, 71, 32], [(5, (0, 4, 7)), (0, (0, 4, 7)), (2, (0, 3, 7)), (10, (0, 4, 7))], [(10, (0, 4, 7)), (5, (0, 4, 7)), (7, (0, 3, 7)), (0, (0, 4, 7))]),
       (76, [24, 9, 48, 32], [(2, (0, 4, 7)), (9, (0, 4, 7)), (11, (0, 3, 7)), (7, (0, 4, 7))], [(7, (0, 4, 7)), (2, (0, 4, 7)), (4, (0, 3, 7)), (9, (0, 4, 7))])]
PAT = [[(0, 0, 12), (1, 1, 12), (2, 2, 12), (3, 1, 12), (3.5, 0, 24)], [(0, 0, 0), (0.5, 2, 0), (1.5, 1, 12), (2, 0, 12), (3, 2, 0)], [(0, 0, 0), (0.75, 2, 0), (1.5, 0, 12), (2, 1, 12), (2.75, 2, 0), (3.5, 0, 12)]]
def song(i, sec):
    bpm, pg, A, C = CFG[i]; s = B.Song(bpm)
    for ch, p in enumerate(pg): s.prog(ch, p)
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        sect = (bar // 8) % 4; r, iv = (C if sect in (1, 3) else A)[bar % 4]; base = 48 + r - (12 if r > 7 else 0)
        s.note(3, base - 12, at, 3.6, 28)
        for b, n, o in PAT[i]: s.note(0, base + iv[n] + o, at + b, 1.6, 26 if b else 31)
        if sect >= 1 and i != 1:
            for p in iv[1:]: s.note(2, base + 12 + p, at, 4, 17)
        if sect == 2 and i == 1 and bar % 2 == 0: s.note(2, base + 12 + iv[2], at, 2.8, 20); s.note(2, base + 12 + iv[1], at + 3, 2.6, 18)
        if sect in (0, 2) and bar % 2: s.note(1, base + 24 + iv[(bar // 2) % 3], at + 1, 1.5, 18); s.note(1, base + 24 + iv[0], at + 2.5, 1.5, 16)
        at += 4; bar += 1
    return s
def music(k, sec, sr):
    fr = [json.load(open(H / f'part{n}_timeline.json'))['duration'] for n in range(6)]
    st = np.concatenate([[0], np.cumsum([np.ceil(d * 30) / 30 for d in fr])])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = st[b] - st[a]
    x = B.play(song(i, total + 4), total + 4, sr)
    x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.28, dry_level=0.78), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float64)
    x *= 0.06 / np.sqrt(np.mean(x[sr * 5:] ** 2)); t = np.arange(len(x)) / sr
    x *= (np.clip(t / 2, 0, 1) * np.clip((total - t) / 4, 0, 1) ** 1.3)[:, None]
    o = int(round((st[k] - st[a]) * sr)); y = x[o:o + int(sec * sr)]
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
