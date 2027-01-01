"""033 の音楽3曲（前半・中盤・後半）。すべて自作、打楽器なし。028・032・029 と違う楽器と拍子。
前半＝導入〜第2章：仮面の夜（ハープ・チェレスタ・コントラバス・暖かいパッド、58、短調）
中盤＝第3章〜第4章 領域2：探り合う三拍子（ナイロンギター・クラシックピアノの高音・チェロ、92、3拍子）
後半＝第4章 領域3〜結び：鎧がほどける（ピアノの分散和音・弦・ホルン、70、長調）
曲は章をまたいで続く。長さは part*_timeline.json の duration から取る。"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 3), (3, 8), (8, 14)]


def first(sec):
    bpm = 58; s = B.Song(bpm)
    for ch, pg in enumerate([46, 8, 43, 89]): s.prog(ch, pg)
    A = [(0, (0, 3, 7, 10)), (8, (0, 4, 7, 11)), (5, (0, 3, 7, 10)), (7, (0, 5, 7, 10))]
    C = [(8, (0, 4, 7, 11)), (10, (0, 4, 7, 9)), (3, (0, 4, 7, 11)), (7, (0, 4, 7, 10))]
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        r, iv = (C if (bar // 8) % 3 == 2 else A)[(bar // 2) % 4]; b = 48 + r - (12 if r > 6 else 0)
        s.note(2, b - 12, at, 3.4, 36)
        order = [(0, 0), (1, 0), (2, 0), (3, 0), (0, 12), (3, 0), (2, 0), (1, 0)] if bar % 2 == 0 else [(0, 0), (2, 0), (1, 12), (3, 0)]
        st = 4 / len(order)
        for n, (i, o) in enumerate(order): s.note(0, b + iv[i] + o, at + n * st, 1.8, 30 if n == 0 else 23)
        for p in iv[1:]: s.note(3, b + p, at, 4, 15)
        if (bar // 4) % 2 == 1:
            s.note(1, b + 24 + iv[[3, 2, 1, 2][bar % 4]], at + 1, 1.6, 20)
            if bar % 2: s.note(1, b + 24 + iv[1], at + 3, 1.2, 17)
        at += 4; bar += 1
    return s, bpm


def middle(sec):
    bpm = 92; s = B.Song(bpm)
    for ch, pg in enumerate([24, 0, 42, 89]): s.prog(ch, pg)
    A = [(2, (0, 3, 7)), (7, (0, 3, 7)), (0, (0, 4, 7)), (5, (0, 4, 7)), (10, (0, 4, 7)), (7, (0, 3, 7)), (9, (0, 4, 7)), (9, (0, 4, 10))]
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        sect = (bar // 16) % 3; r, iv = A[bar % 8]; b = 48 + r - (12 if r > 6 else 0)
        s.note(0, b, at, 2.4, 34)
        for n in (1, 2):
            for p in iv[1:]: s.note(0, b + 12 + p, at + n + 0.02 * (p % 3), 0.8, 24)
        if sect != 0 and bar % 2 == 0: s.note(2, b + (iv[2] if sect == 1 else iv[1]) , at, 5.6, 26)
        if sect != 1:
            for n, i in enumerate([(2,), (1, 2), (0,), (2, 1)][bar % 4]): s.note(1, b + 24 + iv[i], at + 1 + n, 1.4, 21)
        s.note(3, b + iv[1], at, 3, 12)
        at += 3; bar += 1
    return s, bpm


def last(sec):
    bpm = 70; s = B.Song(bpm)
    for ch, pg in enumerate([0, 49, 60, 43]): s.prog(ch, pg)
    A = [(3, (0, 4, 7, 11)), (10, (0, 4, 7, 9)), (0, (0, 3, 7, 10)), (8, (0, 4, 7, 11))]
    C = [(8, (0, 4, 7, 11)), (10, (0, 4, 7, 9)), (7, (0, 3, 7, 10)), (0, (0, 3, 7, 10))]
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        sect = (bar // 8) % 4; r, iv = (C if sect in (2,) else A)[bar % 4]; b = 48 + r - (12 if r > 6 else 0)
        s.note(3, b - 12, at, 3.8, 30)
        for n, (i, o) in enumerate([(0, 0), (2, 0), (1, 12), (3, 0), (2, 12), (1, 12), (3, 0), (2, 0)]): s.note(0, b + iv[i] + o, at + n * 0.5, 1.5, 32 if n == 0 else 24)
        if sect >= 1:
            for p in iv[:3]: s.note(1, b + 12 + p, at, 4, 18)
        if sect == 3 and bar % 2 == 0: s.note(2, b + 12 + iv[2], at + 1, 2.8, 22); s.note(2, b + 12 + iv[1], at + 4, 3, 20)
        at += 4; bar += 1
    return s, bpm


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(14)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu033_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (first, middle, last)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
