"""039 の音楽6曲（すべて自作、打楽器なし。024・027・038・040 とは調・テンポ・楽器の組み合わせを変えてある）
打ち明け話（フェルトピアノとハープ）→ 渇き（クラリネットと低い弦）→ 5つの門（ピチカートとマリンバ）→ 壁が開く（ギターとフルート）→ 落とし穴（チェロの重ね）→ 矢印がこちらを向く（ピアノと弦とホルン）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 3), (3, 6), (6, 9), (9, 13), (13, 15), (15, 16)]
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


def _tell(s, bar, at, b, iv, q):
    for n, i in ((0, 0), (0.5, 2), (1.5, 3), (2.5, 1), (3, 2)): s.note(0, b + 12 + iv[i], at + n, 1.6, 28 if n == 0 else 19)
    s.note(2, b - 12, at, 3.8, 28)
    if q: s.note(1, b + 24 + iv[[1, 3, 2, 0][bar % 4]], at + 2, 1.8, 16)
def _dry(s, bar, at, b, iv, q):
    s.note(1, b - 12, at, 2.9, 31); s.note(1, b - 5, at + 1.5, 1.4, 20)
    for n, i in enumerate((3, 2, 1)): s.note(2, b + 12 + iv[i], at + n, 0.9, 18)
    if q: s.note(0, b + 12 + iv[[2, 3, 1, 2][bar % 4]], at + (0 if bar % 2 else 0.5), 2.3, 20)
def _gate(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 1, 2, 0, 3, 2, 1, 2)): s.note(0, b + iv[i] + (12 if n in (2, 5) else 0), at + n * 0.5, 0.4, 31 if n in (0, 3) else 22)
    s.note(2, b - 12, at, 1.4, 30); s.note(2, b - 12 + iv[2], at + 1.5, 1.2, 25)
    if q >= 1: [s.note(1, b + 12 + iv[i], at + n, 0.5, 19) for n, i in ((1, 2), (2.5, 3), (3, 1))]
def _open(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 2, 1, 3, 2, 3, 1, 2)): s.note(0, b + iv[i], at + n * 0.5, 1.2, 29 if n in (0, 4) else 20)
    s.note(2, b - 12, at, 3.6, 28)
    if q: s.note(1, b + 12 + iv[[3, 2, 3, 1][bar % 4]], at + 1, 2.6, 17)
    if q == 3: [s.note(3, b + p, at, 3.8, 12) for p in iv[:3]]
def _pit(s, bar, at, b, iv, q):
    s.note(0, b - 12, at, 3.8, 31); [s.note(0, b + iv[i], at + n, 1.1, 19) for n, i in ((1, 1), (2, 2), (3, 3))]
    if q: s.note(1, b + 12 + iv[[2, 1, 0, 1][bar % 4]], at, 3.7, 17)
    if q >= 2: s.note(2, b + 24 + iv[2], at + 1.5, 1.8, 13)
def _turn(s, bar, at, b, iv, q):
    for n, i in enumerate((0, 1, 2, 3, 2, 1)): s.note(0, b + 12 + iv[i], at + n * 0.5, 1.5, 28 if n == 0 else 20)
    s.note(0, b - 12, at, 2.9, 28); [s.note(1, b + p, at, 3, 13 + 2 * q) for p in iv[:3]]
    if q >= 2: s.note(2, b + 12 + iv[[2, 3, 2, 1][bar % 4]], at, 2.8, 19)


tell = loop(68, [0, 46, 43], [(6, m9), (2, M7), (9, M7), (1, sus)], [(11, m7), (6, m7), (2, M7), (1, d7)], 4, _tell)
dry = loop(64, [71, 43, 48], [(0, m7), (8, M7), (3, M7), (7, sus)], [(5, m7), (0, m7), (8, M7), (7, d7)], 3, _dry)
gate = loop(92, [45, 12, 32], [(2, m7), (10, M7), (7, m7), (9, d7)], [(5, M7), (0, d7), (10, M7), (9, d7)], 4, _gate)
opening = loop(78, [25, 73, 32, 48], [(7, add9), (4, m7), (0, M7), (2, sus)], [(9, m7), (11, m7), (0, M7), (2, d7)], 4, _open)
pit = loop(60, [42, 68, 11], [(4, m7), (0, M7), (9, m7), (11, d7)], [(7, M7), (2, d7), (0, M7), (11, d7)], 4, _pit)
turn = loop(70, [0, 48, 60], [(9, add9), (6, m7), (2, M7), (4, sus)], [(11, m7), (1, m7), (2, M7), (4, d7)], 3, _turn)


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(16)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu039_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (tell, dry, gate, opening, pit, turn)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
