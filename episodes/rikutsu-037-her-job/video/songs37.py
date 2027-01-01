"""037 の音楽5曲（すべて自作、打楽器なし。曲は章をまたいで続く）
夜の病棟（低い弦とビブラフォン）→ 朝9時（ピアノとチェロ）→ 優しさの罠（ピチカートとクラリネット）→ 共犯関係（ジャズギターとウッドベース）→ 帰る場所（エレピとストリングス）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 4), (4, 7), (7, 9), (9, 12), (12, 16)]
m7, M7, m, M, d7, sus = (0, 3, 7, 10), (0, 4, 7, 11), (0, 3, 7, 12), (0, 4, 7, 12), (0, 4, 7, 10), (0, 5, 7, 10)


def ward(sec):
    bpm = 56; s = B.Song(bpm)
    for ch, pg in enumerate([11, 49, 32, 95]): s.prog(ch, pg)
    A = [(9, m7), (5, M7), (2, m7), (4, sus)]; C = [(2, m7), (9, m7), (5, M7), (7, d7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        r, iv = (C if (bar // 8) % 3 == 1 else A)[(bar // 2) % 4]; b = 48 + r - 12 * (r > 6)
        s.note(2, b - 12, at, 3.6, 34)
        for p in iv[:3]: s.note(1, b + p, at, 4, 21)
        for n, i in enumerate([(0, 2, 3), (1, 3), (2, 1, 0), (3,)][bar % 4]): s.note(0, b + 12 + iv[i], at + 0.5 + n * 1.25, 2.4, 26 - 2 * n)
        s.note(3, b + 12 + iv[1], at, 4, 12); at += 4; bar += 1
    return s, bpm


def dawn(sec):
    bpm = 66; s = B.Song(bpm)
    for ch, pg in enumerate([0, 42, 49, 46]): s.prog(ch, pg)
    A = [(7, M), (2, d7), (4, m7), (0, M7)]; C = [(0, M7), (2, sus), (11, m7), (4, m7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 4; r, iv = (C if q == 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        for n, (i, o) in enumerate([(0, 0), (2, 0), (1, 12), (2, 0), (3, 0), (2, 0)]): s.note(0, b + iv[i] + o, at + n * 0.5, 1.7, 31 if n == 0 else 23)
        if q in (1, 2, 3): s.note(1, b + iv[[2, 1, 0, 2][bar % 4]], at, 2.9, 27)
        for p in iv[:3]: s.note(2, b + 12 + p, at, 3, 13)
        if q == 3: s.note(3, b + 24 + iv[bar % 3], at + 1.5, 1.4, 19)
        at += 3; bar += 1
    return s, bpm


def trap(sec):
    bpm = 78; s = B.Song(bpm)
    for ch, pg in enumerate([45, 71, 32, 12]): s.prog(ch, pg)
    A = [(0, m), (8, M), (5, m), (7, d7)]; C = [(3, M), (10, M), (8, M), (7, d7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 3; r, iv = (C if q == 1 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        s.note(2, b - 12, at, 1.6, 34); s.note(2, b - 5, at + 2, 1.4, 27)
        for n, i in enumerate((0, 1, 2, 1, 3, 1, 2, 1)): s.note(0, b + iv[i], at + n * 0.5, 0.4, 27 if n % 4 == 0 else 20)
        if q != 0:
            for n, i in enumerate([(2,), (3, 1), (2, 1), (0,)][bar % 4]): s.note(1, b + 12 + iv[i], at + n * 2, 1.8, 23)
        else: s.note(3, b + 24 + iv[bar % 3], at + 1, 1, 18)
        at += 4; bar += 1
    return s, bpm


def ally(sec):
    bpm = 88; s = B.Song(bpm)
    for ch, pg in enumerate([26, 32, 4, 65]): s.prog(ch, pg)
    A = [(2, m7), (7, d7), (0, M7), (9, m7)]; C = [(5, M7), (4, m7), (2, m7), (7, sus)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 4; r, iv = (C if q == 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        for n, p in enumerate((0, iv[1], iv[2], iv[1] - 1)): s.note(1, b - 12 + p, at + n, 0.95, 32 if n == 0 else 26)
        for x in (0, 1.66, 3): [s.note(0, b + 12 + p, at + x, 0.9, 21) for p in iv[1:]]
        if q in (1, 2): s.note(2, b + 24 + iv[[2, 3, 1, 2][bar % 4]], at + 0.66, 2.5, 22)
        if q == 3 and bar % 2 == 0: s.note(3, b + 12 + iv[2], at + 1, 2.6, 21); s.note(3, b + 12 + iv[1], at + 4, 3, 19)
        at += 4; bar += 1
    return s, bpm


def home(sec):
    bpm = 70; s = B.Song(bpm)
    for ch, pg in enumerate([4, 48, 32, 0]): s.prog(ch, pg)
    A = [(5, M7), (7, d7), (4, m7), (9, m7)]; C = [(2, m7), (7, sus), (0, M7), (9, m7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 4; r, iv = (C if q % 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        s.note(2, b - 12, at, 3.7, 30)
        for n, (i, o) in enumerate([(0, 0), (1, 0), (2, 0), (3, 0), (1, 12), (3, 0), (2, 0), (1, 0)]): s.note(0, b + 12 + iv[i] + o, at + n * 0.5, 1.4, 27 if n == 0 else 20)
        if q >= 1: [s.note(1, b + 12 + p, at, 4, 17) for p in iv[:3]]
        if q >= 2:
            for n, i in enumerate([(2, 3), (1,), (3, 2), (0,)][bar % 4]): s.note(3, b + 24 + iv[i], at + 1 + n * 1.5, 1.6, 23)
        at += 4; bar += 1
    return s, bpm


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(16)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu037_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (ward, dawn, trap, ally, home)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
