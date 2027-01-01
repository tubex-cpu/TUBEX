"""027 の音楽6曲（すべて自作、打楽器なし。024・038・040 とは調・テンポ・楽器の組み合わせを変えてある）
夜の部屋（ピアノとチェロ）→ 渇きと水（ハープとフルート）→ 採点が止まる（チェレスタとヴィオラ）→ 固まる鎧（ピチカートとバスーン）→ 3つのステップ（ギターとクラリネット）→ 時計が動き出す（オルゴールと弦）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 4), (4, 7), (7, 10), (10, 13), (13, 16), (16, 17)]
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


def _room(s, bar, at, b, iv, q):      # 夜の部屋：間の多いピアノとチェロ
    for n, i in ((0, 0), (1, 2), (1.5, 3), (3, 1)): s.note(0, b + 12 + iv[i], at + n, 1.9, 29 if n == 0 else 20)
    s.note(1, b - 12, at, 3.8, 29)
    if q: s.note(1, b + iv[[2, 1, 3, 2][bar % 4]], at + 2, 1.9, 20)
    if q == 3: [s.note(2, b + p, at, 3.9, 12) for p in iv[:3]]
def _water(s, bar, at, b, iv, q):     # 渇きと水：ハープの波とフルート
    for n, i in enumerate((0, 1, 2, 3, 2, 1)): s.note(0, b + iv[i] + (12 if q % 2 else 0), at + n * 0.5, 1.7, 28 if n == 0 else 20)
    s.note(2, b - 12, at, 2.9, 27)
    if q: s.note(1, b + 12 + iv[[3, 2, 2, 1][bar % 4]], at + 1, 1.9, 18)
def _score(s, bar, at, b, iv, q):     # 採点：規則正しいチェレスタ、あとからヴィオラが包む
    for n, i in enumerate((0, 2, 1, 2, 3, 2, 1, 2)): s.note(0, b + 12 + iv[i], at + n * 0.5, 0.45, 26 if n % 4 == 0 else 18)
    s.note(1, b - 12, at, 3.7, 30)
    if q >= 1: s.note(2, b + iv[[1, 2, 3, 2][bar % 4]], at, 3.8, 15 + 2 * q)
def _armor(s, bar, at, b, iv, q):     # 固まる鎧：弦のピチカートとバスーンの重い足取り
    for n, i in enumerate((0, 3, 1, 2, 3, 1)): s.note(0, b + iv[i] + (12 if n % 2 else 0), at + n * 0.5, 0.4, 32 if n == 0 else 23)
    for t in (0, 1.5): s.note(1, b - 12 + (iv[2] if t else 0), at + t, 1.2, 26)
    if q in (2, 3): [s.note(2, b + p, at, 2.9, 13) for p in iv[1:3]]
def _step(s, bar, at, b, iv, q):      # 3つのステップ：ナイロン弦のギターとクラリネット
    for n, i in enumerate((0, 2, 3, 2, 1, 2, 3, 2)): s.note(0, b + iv[i], at + n * 0.5, 1.1, 30 if n in (0, 4) else 21)
    s.note(2, b - 12, at, 1.8, 28); s.note(2, b - 12 + iv[2], at + 2, 1.8, 24)
    if q in (1, 2, 3): s.note(1, b + 12 + iv[[2, 3, 1, 2][bar % 4]], at + (0.5 if bar % 2 else 1), 2.6, 17)
def _clock(s, bar, at, b, iv, q):     # 時計が動き出す：オルゴールに弦とホルンが重なる
    for n, i in enumerate((0, 2, 3, 2, 1, 3)): s.note(0, b + 12 + iv[i], at + n * 0.5, 1.2, 27 if n == 0 else 19)
    s.note(3, b - 12, at, 2.8, 27); [s.note(1, b + p, at, 3, 12 + 3 * q) for p in iv[:3]]
    if q >= 1: s.note(2, b + iv[[2, 1, 3, 2][bar % 4]], at, 2.7, 17 + 2 * q)


room = loop(66, [0, 42, 48], [(1, m9), (9, M7), (4, M7), (11, sus)], [(6, m7), (1, m7), (9, M7), (8, d7)], 4, _room)
water = loop(74, [46, 73, 43], [(8, M7), (3, sus), (5, m7), (1, M7)], [(10, m7), (0, m7), (1, M7), (3, d7)], 3, _water)
score = loop(86, [8, 42, 41], [(10, M7), (7, m7), (0, m7), (5, sus)], [(3, M7), (2, m7), (7, m7), (5, d7)], 4, _score)
armor = loop(82, [45, 70, 48], [(5, m7), (1, M7), (10, m7), (0, d7)], [(8, M7), (3, d7), (1, M7), (0, d7)], 3, _armor)
step = loop(88, [24, 71, 32], [(4, add9), (1, m7), (9, M7), (11, sus)], [(6, m7), (8, m7), (9, M7), (11, d7)], 4, _step)
clock = loop(76, [10, 48, 60, 43], [(3, add9), (10, sus), (0, m7), (8, M7)], [(5, m7), (7, m7), (8, M7), (10, d7)], 3, _clock)


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(17)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu027_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (room, water, score, armor, step, clock)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
