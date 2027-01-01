"""038 の音楽5曲（すべて自作、打楽器なし。曲は章をまたいで続く。037 とは調・拍子・楽器を変えてある）
沈む道（低いピアノとトレモロ弦）→ 地雷原（マリンバとファゴット）→ 鏡（チェレスタとチェロ）→ 見抜く目（ナイロンギターとフルート）→ 跳ねる坂道（アコギと弦とホルン）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 2), (2, 5), (5, 8), (8, 11), (11, 14)]
m7, M7, m, M, d7, sus = (0, 3, 7, 10), (0, 4, 7, 11), (0, 3, 7, 12), (0, 4, 7, 12), (0, 4, 7, 10), (0, 5, 7, 10)


add9, dim = (0, 4, 7, 14), (0, 3, 6, 10)


def sink(sec):
    bpm = 60; s = B.Song(bpm)
    for ch, pg in enumerate([0, 44, 43, 98]): s.prog(ch, pg)
    A = [(4, m), (0, M7), (9, m7), (11, d7)]; C = [(9, m7), (6, dim), (4, m), (11, d7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        r, iv = (C if (bar // 4) % 3 == 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        s.note(0, b - 12, at, 3.8, 33); s.note(0, b - 5, at + 1.5, 2, 21)
        for n, i in enumerate([(3, 2), (2, 1, 3), (1, 2), (3, 1, 0)][bar % 4]): s.note(0, b + 12 + iv[i], at + 0.5 + n * 1.0, 2.2, 25 - 2 * n)
        for p in iv[:3]: s.note(1, b + p, at, 4, 15)
        if bar % 2: s.note(3, b + 24 + iv[2], at + 2, 2, 10)
        s.note(2, b - 12, at, 3.9, 20); at += 4; bar += 1
    return s, bpm


def mines(sec):
    bpm = 92; s = B.Song(bpm)
    for ch, pg in enumerate([12, 70, 32, 46]): s.prog(ch, pg)
    A = [(2, m), (10, M), (7, m), (9, d7)]; C = [(7, m), (2, m), (4, dim), (9, d7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 3; r, iv = (C if q == 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        for n, i in enumerate((0, 2, 1, 2, 0, 3)): s.note(0, b + 12 + iv[i], at + n * 0.5, 0.4, 28 if n in (0, 4) else 20)
        s.note(2, b - 12, at, 1.3, 33); s.note(2, b - 12 + iv[2], at + 2, 0.8, 26)
        if q: [s.note(1, b - 12 + iv[i] + 12, at + n * 1.0, 0.7, 24) for n, i in enumerate([(2, 1), (0,), (3, 2, 1), (0,)][bar % 4])]
        if bar % 4 == 3: [s.note(3, b + 24 + iv[i], at + 1.5 + i * 0.25, 1.2, 17) for i in range(4)]
        at += 3; bar += 1
    return s, bpm


def mirror(sec):
    bpm = 58; s = B.Song(bpm)
    for ch, pg in enumerate([8, 42, 49, 0]): s.prog(ch, pg)
    A = [(0, m7), (8, M7), (3, M7), (10, sus)]; C = [(5, m7), (0, m7), (8, M7), (7, d7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 4) % 4; r, iv = (C if q == 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        U = (0, 1, 2, 3); U = U if bar % 2 == 0 else U[::-1]      # 上りと下りが鏡になる音型
        for n, i in enumerate(U + U[::-1]): s.note(0, b + 24 + iv[i], at + n * 0.5, 1.2, 21 if n else 25)
        s.note(3, b - 12, at, 3.8, 29)
        if q: s.note(1, b + iv[[2, 1, 3, 0][bar % 4]], at, 3.8, 27)
        for p in iv[:3]: s.note(2, b + p, at, 4, 14)
        at += 4; bar += 1
    return s, bpm


def eye(sec):
    bpm = 84; s = B.Song(bpm)
    for ch, pg in enumerate([24, 73, 32, 11]): s.prog(ch, pg)
    A = [(9, m7), (2, d7), (7, M7), (4, m7)]; C = [(0, M7), (6, dim), (11, d7), (4, m7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 3; r, iv = (C if q == 1 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        for n, i in enumerate((0, 2, 3, 1, 2, 3, 1, 2)): s.note(0, b + iv[i] + (12 if n in (3, 6) else 0), at + n * 0.5, 0.9, 29 if n in (0, 3) else 21)
        s.note(2, b - 12, at, 1.4, 32); s.note(2, b - 5, at + 1.5, 0.9, 24); s.note(2, b - 12, at + 2.5, 1.2, 27)
        if q: [s.note(1, b + 24 + iv[i], at + n * 1.5, 1.3, 20) for n, i in enumerate([(2, 1), (3,), (1, 2), (0,)][bar % 4])]
        else: s.note(3, b + 24 + iv[bar % 3], at + 2, 1.5, 17)
        at += 4; bar += 1
    return s, bpm


def leap(sec):
    bpm = 76; s = B.Song(bpm)
    for ch, pg in enumerate([25, 48, 60, 10, 32]): s.prog(ch, pg)
    A = [(2, add9), (9, M), (11, m7), (7, add9)]; C = [(7, add9), (9, sus), (6, m7), (11, m7)]; at = bar = 0
    while at < sec * bpm / 60 - 1:
        q = (bar // 8) % 4; r, iv = (C if q % 2 else A)[bar % 4]; b = 48 + r - 12 * (r > 6)
        for n, i in enumerate((0, 1, 2, 3, 2, 1, 3, 2)): s.note(0, b + iv[i], at + n * 0.5, 1.5, 31 if n == 0 else 23)
        s.note(4, b - 12, at, 2.8, 29)
        if q >= 1: [s.note(1, b + 12 + p, at, 4, 16) for p in iv[:3]]
        if q >= 2: s.note(2, b + iv[[2, 1, 2, 3][bar % 4]], at, 3.4, 20)
        if q in (1, 3): s.note(3, b + 24 + iv[[2, 3, 1, 2][bar % 4]], at + 1, 2, 18)
        at += 4; bar += 1
    return s, bpm


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(14)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu038_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (sink, mines, mirror, eye, leap)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
