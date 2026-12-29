"""041 の音楽6曲（すべて自作、打楽器なし。024・027・038・039・040 とは調・テンポ・楽器の組み合わせを変えてある）
いい人の部屋（エレピとビブラフォン）→ 少女漫画（ハープとオーボエの三拍子）→ 境界線（ピチカートとバスクラリネット風）→ 灯りが点く（マリンバと弦）→ デートの夜（ピアノトリオ風のバラード）→ 別れ際（ピアノとチェロ）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 4), (4, 7), (7, 10), (10, 12), (12, 18), (18, 20)]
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


def _room(s, bar, at, b, iv, q):
    for n, i in ((0, 1), (1, 3), (1.5, 2), (3, 3)): s.note(0, b + 12 + iv[i], at + n, 1.3, 27 if n == 0 else 19)
    s.note(2, b - 12, at, 1.9, 30); s.note(2, b - 5, at + 2, 1.7, 23)
    if q: s.note(1, b + 24 + iv[[2, 1, 3, 1][bar % 4]], at + (0.5 if bar % 2 else 2), 1.9, 15)
def _shojo(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 1, 2, 3, 2, 1)): s.note(0, b + iv[i] + (12 if n > 1 else 0), at + n * .5, 1.2, 27 if n == 0 else 19)
    s.note(3, b - 12, at, 2.8, 24)
    if q: s.note(1, b + 12 + iv[[3, 2, 1, 2][bar % 4]], at + (1 if bar % 2 else 0), 1.9, 18)
    if q >= 2: [s.note(2, b + 12 + p, at, 2.8, 12) for p in iv[1:3]]
def _line(s, bar, at, b, iv, q):
    for n, i in ((0, 0), (1, 2), (1.5, 1), (2.5, 3), (3.5, 2)): s.note(0, b + iv[i], at + n, .4, 30 if n == 0 else 22)
    s.note(1, b - 12, at, 3.4, 27)
    if q: s.note(2, b + 12 + iv[[1, 2, 3, 2][bar % 4]], at + 2, 1.7, 17)
def _lamp(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 2, 3, 2, 1, 2, 3, 1)): s.note(0, b + 12 + iv[i], at + n * .5, .5, 27 if n in (0, 5) else 19)
    s.note(2, b - 12, at, 3.6, 27)
    if q: [s.note(1, b + p, at, 3.8, 12 + q) for p in iv[:3]]
def _date(s, bar, at, b, iv, q):
    [s.note(0, b + p, at + .02 * n, 1.8, 23) for n, p in enumerate(iv[1:])]; [s.note(0, b + p, at + 2.5, 1.2, 17) for p in iv[1:3]]
    s.note(1, b - 12, at, 1.7, 33); s.note(1, b - 12 + iv[2], at + 2, 1.6, 27)
    if q: s.note(0, b + 24 + iv[[1, 3, 2, 0][bar % 4]], at + 1, 1.2, 20); s.note(0, b + 24 + iv[[0, 2, 1, 3][bar % 4]], at + 3, .9, 17)
    if q == 3: s.note(2, b + 12 + iv[2], at, 3.8, 15)
def _bye(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 2, 1, 3)): s.note(0, b + 12 + iv[i], at + n, 1.9, 27 if n == 0 else 19)
    s.note(1, b - 12 + (iv[2] if bar % 2 else 0), at, 3.8, 24 + 2 * q)
    if q: s.note(2, b + 24 + iv[[2, 1, 3, 2][bar % 4]], at + 1.5, 2.2, 15)


room = loop(74, [4, 11, 32], [(5, M7), (2, m7), (10, M7), (0, sus)], [(7, m7), (0, d7), (9, m7), (2, m7)], 4, _room)
shojo = loop(88, [46, 68, 48, 43], [(3, add9), (0, m7), (8, M7), (10, sus)], [(5, m7), (10, d7), (7, m7), (0, m7)], 3, _shojo)
line = loop(84, [45, 71, 11], [(1, m7), (9, M7), (6, m7), (8, d7)], [(4, M7), (11, d7), (6, m7), (8, d7)], 4, _line)
lamp = loop(80, [12, 48, 43], [(2, add9), (11, m7), (7, M7), (9, sus)], [(4, m7), (9, d7), (6, m7), (11, m7)], 4, _lamp)
date = loop(66, [0, 32, 60], [(10, M7), (7, m7), (3, M7), (5, d7)], [(2, m7), (7, m7), (0, m7), (5, d7)], 4, _date)
bye = loop(63, [0, 42, 73], [(4, add9), (1, m7), (9, M7), (11, sus)], [(6, m7), (11, d7), (8, m7), (1, m7)], 4, _bye)


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(20)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu041_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (room, shojo, line, lamp, date, bye)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
