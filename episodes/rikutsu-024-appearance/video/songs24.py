"""024 の音楽6曲（すべて自作、打楽器なし。040 とは調・テンポ・楽器の組み合わせを変えてある）
朝の時計（カリンバ）→ 2人の1日（マリンバとピアノ）→ 罠（バスクラリネットとチェンバロ）→ 夕方の査定（ハープとチェロ）→ 夜（エレピとウッドベース）→ 5年後（ピアノと弦とホルン）"""
import json
from pathlib import Path
import numpy as np
import bgm as B
HERE = Path(__file__).parent
SPAN = [(0, 2), (2, 5), (5, 9), (9, 13), (13, 16), (16, 20)]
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


def _dawn(s, bar, at, b, iv, q):      # 朝の時計：カリンバの分散和音と低い弦
    for n, i in enumerate((0, 1, 2, 3, 1, 2, 3, 2)): s.note(0, b + 12 + iv[i], at + n * 0.5, 0.9, 30 if n in (0, 3) else 21)
    s.note(1, b - 12, at, 3.6, 28); s.note(3, b - 12, at, 1.2, 22)
    if q: s.note(2, b + 12 + iv[[2, 1, 3, 2][bar % 4]], at + 1, 2.8, 16)
def _split(s, bar, at, b, iv, q):     # 2人の1日：左のマリンバと右のピアノが同じ和音を別の歩幅で弾く
    for n in range(3): s.note(0, b + iv[[0, 2, 1][n]], at + n * 1.0, 0.8, 26)
    for n, i in enumerate((3, 2, 1, 2)): s.note(1, b + 12 + iv[i], at + 0.25 + n * 0.75, 0.9, 20)
    s.note(2, b - 12, at, 2.7, 30)
    if q >= 2: s.note(3, b + 12 + iv[[1, 2, 3, 1][bar % 4]], at, 2.8, 16)
def _trap(s, bar, at, b, iv, q):      # 罠：バスクラリネットの忍び足とチェンバロ
    for t, v in ((0, 32), (1.5, 25), (2, 22)): s.note(0, b - 12 + (iv[2] if t == 1.5 else 0), at + t, 0.6, v)
    for n, i in enumerate((1, 3, 2, 3, 1, 2)): s.note(1, b + 12 + iv[i], at + 0.5 + n * 0.5, 0.5, 18)
    if q in (1, 3): [s.note(2, b + p, at, 3.8, 13) for p in iv[1:3]]
def _dusk(s, bar, at, b, iv, q):      # 夕方の査定：ハープとチェロ、息の長いオーボエ
    for n, i in enumerate((0, 2, 3, 1, 2, 3)): s.note(0, b + iv[i] + (12 if n > 2 else 0), at + n * 0.5, 1.6, 26 if n == 0 else 19)
    s.note(1, b - 12, at, 2.9, 31)
    if q: s.note(2, b + 12 + iv[[3, 2, 1, 2][bar % 4]], at + 0.5, 2.3, 17)
def _night(s, bar, at, b, iv, q):     # 夜：丸いエレピとウッドベース、遠いフリューゲル
    for t, v in ((0.5, 24), (2.5, 21)): [s.note(0, b + 12 + p, at + t, 1.3, v - 3 * n) for n, p in enumerate(iv[1:])]
    for n, i in enumerate((0, 2, 3, 2)): s.note(1, b - 12 + iv[i], at + n, 0.8, 30 if n == 0 else 24)
    if q in (2, 3): s.note(2, b + 12 + iv[[2, 3, 2, 1][bar % 4]], at + 1, 2.7, 17)
def _five(s, bar, at, b, iv, q):      # 5年後：ピアノのオスティナートに弦とホルンが少しずつ重なる
    for n, i in enumerate((0, 3, 2, 3, 1, 3, 2, 3)): s.note(0, b + 12 + iv[i], at + n * 0.5, 0.9, 27 if n in (0, 4) else 18)
    s.note(1, b - 12, at, 3.8, 28); [s.note(2, b + p, at, 4, 12 + 3 * q) for p in iv[:3]]
    if q >= 2: s.note(3, b + iv[[1, 2, 3, 2][bar % 4]], at, 3.7, 22)


dawn = loop(84, [108, 43, 73, 32], [(0, M7), (7, sus), (9, m7), (5, M7)], [(2, m7), (4, m7), (5, M7), (7, d7)], 4, _dawn)
split = loop(92, [12, 0, 32, 71], [(2, m9), (10, M7), (5, M7), (0, sus)], [(7, m7), (9, m7), (10, M7), (0, d7)], 3, _split)
trap = loop(78, [71, 6, 48], [(11, m7), (7, M7), (4, m7), (6, d7)], [(4, m9), (9, d7), (2, M7), (6, d7)], 4, _trap)
dusk = loop(70, [46, 42, 68], [(6, m9), (2, M7), (9, M7), (4, sus)], [(11, m7), (1, m7), (2, M7), (4, d7)], 3, _dusk)
night = loop(68, [4, 32, 60], [(3, M7), (0, m7), (8, M7), (10, d7)], [(5, m7), (10, d7), (7, m7), (0, m7)], 4, _night)
five = loop(80, [0, 43, 48, 60], [(9, m7), (5, M7), (0, add9), (7, sus)], [(2, m7), (5, M7), (9, m7), (7, M)], 4, _five)


def music(k, sec, sr):
    D = [json.load(open(HERE / f'part{i}_timeline.json'))['duration'] for i in range(20)]; ST = np.concatenate([[0], np.cumsum(D)])
    i = next(n for n, (a, b) in enumerate(SPAN) if a <= k < b); a, b = SPAN[i]; total = ST[b] - ST[a]
    c = Path(f'/tmp/claude-0/rikutsu024_vv_cache/song{i}_{round(total)}.npy')
    if c.exists(): x = np.load(c, mmap_mode='r')
    else:
        s, _ = (dawn, split, trap, dusk, night, five)[i](total + 4)
        x = B.play(s, total + 4, sr)
        x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.85, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float32)
        x *= 0.067 / np.sqrt(np.mean(x[sr * 5:].astype(np.float64) ** 2))
        t = np.arange(len(x)) / sr
        x *= (np.clip(t / 2.0, 0, 1) * np.clip((total - t) / 4.0, 0, 1) ** 1.3)[:, None].astype(np.float32); np.save(c, x)
    o = int(round((ST[k] - ST[a]) * sr)); y = np.array(x[o:o + int(sec * sr)], dtype=np.float64)
    return np.pad(y, ((0, int(sec * sr) - len(y)), (0, 0)))
