"""040 の音楽6曲（すべて自作、打楽器なし。038 とは調・拍子・楽器を変えてある）
3分の砂時計（ヴィブラフォンと低い弦）→ 二つの国（ウードとクラリネット）→ 巻き戻し（エレピとフレットレスベース）→ 所作の稽古（ナイロンギターとヴィオラ）→ 違う結末（ピアノと弦とホルン）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
ORDER = [0, 1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 15, 7, 8, 13, 14]   # 流れる順（番号は場面のファイル名）
SPAN = [(0, 2), (2, 5), (5, 7), (7, 12), (12, 14), (14, 16)]
m7, M7, m, M, d7, sus = (0, 3, 7, 10), (0, 4, 7, 11), (0, 3, 7, 12), (0, 4, 7, 12), (0, 4, 7, 10), (0, 5, 7, 10)
add9, m9 = (0, 4, 7, 14), (0, 3, 7, 14)


def loop(bpm, progs, A, C, beats, bar_fn):
    """小節ごとの譜面 bar_fn(s, bar, at, b, iv, q) を、4小節の進行 A（ときどき C）で最後まで続ける"""
    def make(sec):
        s = B.Song(bpm); at = bar = 0
        for ch, pg in enumerate(progs): s.prog(ch, pg)
        while at < sec * bpm / 60 - 1:
            q = (bar // 4) % 4; r, iv = (C if q == 2 else A)[bar % 4]; bar_fn(s, bar, at, 48 + r - 12 * (r > 6), iv, q); at += beats; bar += 1
        return s, bpm
    return make


def _glass(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 2, 3, 2, 1, 2)): s.note(0, b + 12 + iv[i], at + n * 0.5, 1.1, 25 if n == 0 else 18)
    s.note(1, b - 12, at, 2.9, 28); s.note(3, b - 12, at, 1.6, 26)
    if q: s.note(2, b + 12 + iv[[1, 2, 3, 1][bar % 4]], at, 2.9, 17)
def _two(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 1, 2, 3, 2, 1, 2)): s.note(0, b + iv[i], at + n * 0.5, 0.8, 27 if n in (0, 4) else 19)
    s.note(2, b - 12, at, 1.8, 30); s.note(2, b - 5, at + 2, 1.3, 23)
    if q: [s.note(1, b + 12 + iv[i], at + n * 1.25, 1.1, 20) for n, i in enumerate([(2, 1), (3, 2), (1,), (2, 0)][bar % 4])]
def _rew(s, bar, at, b, iv, q):
    for t, v in ((0, 27), (1.5, 21), (3, 23)): [s.note(0, b + 12 + p, at + t, 1.2, v - 3 * n) for n, p in enumerate(iv[1:])]
    s.note(1, b - 12, at, 1.4, 34); s.note(1, b - 12 + iv[2], at + 1.5, 1.0, 27); s.note(1, b - 2, at + 3, 0.8, 24)
    if q in (1, 3): s.note(2, b + 24 + iv[[2, 3, 1, 2][bar % 4]], at + 0.5, 3, 16)
    if q >= 2: [s.note(3, b + p, at, 4, 13) for p in iv[:3]]
def _keiko(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 2, 1, 3, 2, 1)): s.note(0, b + iv[i] + (12 if n == 3 else 0), at + n * 0.5, 1.3, 29 if n == 0 else 21)
    s.note(2, b - 12, at, 2.6, 30)
    if q: s.note(1, b + iv[[2, 1, 2, 3][bar % 4]] + 12, at, 2.8, 21)
    if bar % 4 == 3: [s.note(3, b + 24 + iv[i], at + 1.5 + i * 0.25, 1.2, 15) for i in range(4)]
def _end(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 2, 3, 1, 3, 2, 1, 2)): s.note(0, b + 12 + iv[i], at + n * 0.5, 1.6, 27 if n in (0, 4) else 19)
    s.note(0, b - 12, at, 3.8, 29)
    [s.note(1, b + p, at, 4, 14 + 2 * q) for p in iv[:3]]
    if q >= 2: s.note(2, b + iv[[2, 3, 1, 2][bar % 4]], at, 3.6, 21)


glass = loop(66, [11, 43, 71, 32], [(1, m9), (9, M7), (6, m7), (8, sus)], [(6, m7), (4, M7), (9, M7), (8, d7)], 3, _glass)
two = loop(88, [105, 71, 32], [(7, m), (3, M), (5, M), (2, d7)], [(0, m7), (7, m), (3, M7), (2, d7)], 3.5, _two)
rewind = loop(74, [4, 35, 12, 89], [(5, m7), (10, d7), (3, M7), (8, M7)], [(1, M7), (0, m7), (10, m7), (3, sus)], 4, _rew)
keiko = loop(80, [24, 41, 32, 46], [(4, m9), (0, M7), (7, M), (2, sus)], [(9, m7), (11, m7), (0, M7), (2, d7)], 3, _keiko)
end = loop(72, [0, 48, 60], [(10, add9), (5, M), (7, m7), (3, M7)], [(3, M7), (5, sus), (2, m7), (7, m7)], 4, _end)

kotae = loop(70, [10, 43, 68, 32], [(2, m9), (10, M7), (5, m7), (9, sus)], [(7, m7), (5, M7), (10, M7), (9, d7)], 3, _glass)   # 第4章の答え合わせ：オルゴールとオーボエ


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in ORDER]; ST = np.concatenate([[0], np.cumsum(D)])
    k = ORDER.index(k); i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu040_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (glass, two, rewind, keiko, kotae, end)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
