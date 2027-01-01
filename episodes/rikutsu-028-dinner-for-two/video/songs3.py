"""028 の音楽3曲（社長 2026-12-23「BGMを前半、中盤、後半の三曲にわけて使って欲しい」）。すべて自作、打楽器なし。
前半＝序章〜パート2：夜のレストラン（エレピ・ビブラフォン、66）
中盤＝パート3・4：探りを入れる足取り（ピチカート・マリンバ・チェロ・クラリネット、88、短調）
後半＝パート5・終章：夜明けに向かう（スチール弦ギターのアルペジオ・ストリングス・フルート、74、長調）
曲は章をまたいで続く。曲の変わり目だけ、前の曲を消し、次の曲を静かに入れる。"""
import numpy as np
import bgm as B
FR = [4689, 7264, 6960, 11001, 11332, 14784, 9379]          # 各章のコマ数（30fps）
ST = np.concatenate([[0], np.cumsum(FR)]) / 30
SPAN = [(0, 3), (3, 5), (5, 7)]                              # 曲ごとの章の範囲


def first(sec):
    bpm = 66; s = B.Song(bpm)
    for ch, pg in enumerate([4, 11, 32, 89]): s.prog(ch, pg)
    A = [(2, (0, 3, 7, 10)), (7, (0, 4, 7, 10)), (0, (0, 4, 7, 11)), (9, (0, 3, 7, 10))]
    C = [(5, (0, 4, 7, 11)), (4, (0, 3, 7, 10)), (2, (0, 3, 7, 10)), (7, (0, 4, 7, 10))]
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        r, iv = (A if (bar // 8) % 2 == 0 else C)[bar % 4]; c = [48 + r + x for x in iv]; lo = 36 + r if r < 8 else 24 + r
        s.note(2, lo, at, 2.6, 34); s.note(2, lo + 7, at + 3, 0.9, 24)
        for n, p in enumerate(c[1:]): s.note(0, p + 12, at + (0.0 if bar % 2 else 0.5) + n * 0.03, 2.8, 24)
        s.note(3, c[2], at, 4, 16)
        if (bar // 4) % 3 != 2:
            m = [c[3] + 24, c[1] + 24, c[2] + 24][bar % 3]; s.note(1, m, at + 1.5, 1.4, 20)
        at += 4; bar += 1
    return s, bpm


def middle(sec):
    bpm = 88; s = B.Song(bpm)
    for ch, pg in enumerate([45, 12, 42, 71]): s.prog(ch, pg)
    A = [(9, (0, 3, 7)), (5, (0, 4, 7)), (2, (0, 3, 7)), (4, (0, 3, 7))]
    C = [(2, (0, 3, 7)), (9, (0, 3, 7)), (10, (0, 4, 7)), (4, (0, 4, 7))]
    pat = [(0, 0), (1, 2), (1.5, 1), (2.5, 2), (3, 1)]
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        sect = (bar // 8) % 4; r, iv = (C if sect == 2 else A)[bar % 4]; base = 48 + r - (12 if r > 7 else 0)
        s.note(2, base - 12, at, 3.8, 30)
        for b, i in pat: s.note(0, base + 12 + iv[i], at + b, 0.4, 34)
        if sect in (1, 2):
            for b, i in ((0.5, 2), (2, 0), (3.5, 1)): s.note(1, base + 24 + iv[i], at + b, 0.4, 24)
        if sect == 3 and bar % 2 == 0:
            s.note(3, base + 12 + iv[2], at, 2.8, 24); s.note(3, base + 12 + iv[1], at + 3, 2.6, 22)
        at += 4; bar += 1
    return s, bpm


def last(sec):
    bpm = 74; s = B.Song(bpm)
    for ch, pg in enumerate([25, 48, 32, 73]): s.prog(ch, pg)
    A = [(7, (0, 4, 7)), (2, (0, 4, 7)), (4, (0, 3, 7)), (0, (0, 4, 7))]
    C = [(0, (0, 4, 7)), (7, (0, 4, 7)), (9, (0, 3, 7)), (2, (0, 4, 7))]
    at, bar = 0.0, 0
    while at < sec * bpm / 60 - 1:
        sect = (bar // 8) % 4; r, iv = (C if sect in (1, 3) else A)[bar % 4]; base = 48 + r - (12 if r > 7 else 0)
        s.note(2, base - 12, at, 3.6, 32)
        for n, (i, o) in enumerate([(0, 0), (2, 0), (0, 12), (1, 12), (2, 12), (1, 12), (0, 12), (2, 0)]): s.note(0, base + iv[i] + o, at + n * 0.5, 1.2, 30 if n % 4 == 0 else 24)
        if sect >= 1:
            for p in iv[1:]: s.note(1, base + 12 + p, at, 4, 20)
        if sect == 2 and bar % 2 == 0:
            s.note(3, base + 24 + iv[1], at + 1, 1.8, 22); s.note(3, base + 24 + iv[0], at + 3, 3, 20)
        at += 4; bar += 1
    return s, bpm


def music(k, sec, sr):
    """章 k に当たる部分だけを切り出して返す（n, 2）。3曲の大きさはそろえる"""
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    s, _ = (first, middle, last)[i](total + 4)
    x = B.play(s, total + 4, sr)
    x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float64)
    x *= 0.067 / np.sqrt(np.mean(x[sr * 5:] ** 2))
    t = np.arange(len(x)) / sr
    x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None]
    o = int(round((ST[k] - ST[a]) * sr)); y = x[o:o + int(sec * sr)]
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
