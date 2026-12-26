"""032 の音楽5曲（社長 2026-12-23「BGMはクリスマスっぽいものを三曲は使って」）。
すべて著作権の切れた伝承曲・19世紀までの曲を、このチャンネルで編曲・演奏したもの（既存の録音は使わない）。
序章＝ジングルベル（1857） / 第1章＝ひいらぎかざろう（ウェールズ民謡） / 第2章＝もみの木（ドイツ民謡） / 第3章＝おめでとうクリスマス（イギリス民謡） / 第4章＝きよしこの夜（1818） / エンディング＝ジングルベル（別の楽器）
旋律を弾く回と、伴奏だけの回を交互にして、語りの邪魔をしない。音の並びは [音名, 拍] をハ長調で書く。"""
import numpy as np
import bgm as B
N = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'A': 9, 'B': 11}
def p(s):  # "G4:1.5 A4:.5" → [(midi, 拍)]
    out = []
    for w in s.split():
        n, d = w.split(':'); out.append((None if n == 'r' else 12 * (int(n[-1]) + 1) + N[n[:-1]], float(d)))
    return out
JB = p('E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 '
       'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4')
DH_A = 'G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 '
DH = p(DH_A * 2 + 'D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 '
       'G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2')
OT_A = 'C4:.75 C4:.25 C4:1 D4:1 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4:1 B3:1 D4:1 C4:1 '
OT = p('r:2 G3:1 ' + OT_A + 'r:.5 G4:.5 G4:.5 E4:.5 A4:1.5 G4:.5 G4:.5 F4:.5 F4:1.5 F4:.5 F4:.5 D4:.5 G4:1.5 F4:.5 F4:.5 E4:.5 E4:1 G3:1 ' + OT_A + 'r:1')
WW = p('r:2 G3:1 C4:1 C4:.5 D4:.5 C4:.5 B3:.5 A3:1 A3:1 A3:1 D4:1 D4:.5 E4:.5 D4:.5 C4:.5 B3:1 G3:1 G3:1 E4:1 E4:.5 F4:.5 E4:.5 D4:.5 C4:1 A3:1 G3:.5 G3:.5 A3:1 D4:1 B3:1 C4:2 '
       'G3:1 C4:1 C4:1 C4:1 B3:2 B3:1 C4:1 B3:1 A3:1 G3:2 D4:1 E4:1 D4:1 C4:1 G4:1 G3:1 G3:.5 G3:.5 A3:1 D4:1 B3:1 C4:3')
SN = p('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 '
       'D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:3 r:3')
CH = {'C': (0, 4, 7), 'F': (5, 9, 12), 'G': (7, 11, 14), 'Dm': (2, 5, 9), 'D': (2, 6, 9), 'Am': (9, 12, 16), 'E': (4, 8, 11)}
JC = 'C C C C F C D G C C C C F C G C'.split()
DC = 'C C C C G C G C C C C C G C G C G G C G C C D G C C C C F C G C'.split()      # 2拍ごと
OC = 'C C C Dm C C G G C C C Dm C'.split()
WC = 'C C F D G C Am Dm C C G D G C C Dm C'.split()
SC = 'C C C C G G C C F F C C F F C C G G C C C G C C'.split()
# 旋律, 和音, 小節の拍数, 和音1つの拍数, テンポ, 音色[旋律, 旋律の重ね, 伴奏, 持続音, 低音], 移調
CFG = [(JB, JC, 4, 4, 92, [10, 8, 8, 48, 32], 5), (DH, DC, 4, 2, 100, [11, 9, 45, 48, 32], 0), (OT, OC, 3, 3, 84, [71, 10, 0, 48, 32], 5),
       (WW, WC, 3, 3, 116, [9, 11, 24, 48, 32], 7), (SN, SC, 3, 3, 78, [0, 10, 46, 48, 32], 0), (JB, JC, 4, 4, 84, [73, 9, 24, 48, 32], 2)]
def song(k, sec):
    mel, ch, bar, cb, bpm, pg, tr = CFG[k]; s = B.Song(bpm)
    for i, x in enumerate(pg): s.prog(i, x)
    L = len(ch) * cb; tot = sum(d for _, d in mel); assert abs(tot - L) < 1e-6, (k, tot, L)
    end = sec * bpm / 60; r, at = 0, 0.0
    while at < end:
        play = r % 2 == 0
        if play:
            q = at
            for m, d in mel:
                if m is not None and q < end:
                    s.note(0, m + 12 + tr, q, d * 0.95, 30)
                    if r % 4 == 2: s.note(1, m + 24 + tr, q, d * 0.9, 16)
                q += d
        for i, c in enumerate(ch):
            q = at + i * cb
            if q >= end: break
            iv = [48 + tr + x for x in CH[c]]
            s.note(4, iv[0] - 12, q, cb * 0.9, 27)
            for b in range(int(cb * 2) if not play else int(cb)):
                st = b * (0.5 if not play else 1.0)
                if st == 0 and play: continue
                s.note(2, iv[[0, 2, 1, 2][b % 4]] + 12, q + st, 0.6, 22)
            if not play or r % 4 == 2:
                for x in iv[1:]: s.note(3, x, q, cb, 15)
        at += L; r += 1
    return s, bpm, bar
def bells(sec, bpm, bar, sr):
    """小さな鈴（そりの鈴）：高い金属音の束を拍の頭に、ごく小さく"""
    out = np.zeros(int(sec * sr)); rng = np.random.default_rng(1224); tt = np.arange(int(0.16 * sr)) / sr
    g = sum(np.sin(2 * np.pi * f * tt + rng.random() * 6) for f in (4300, 5150, 6120, 7050, 8200)) * np.exp(-tt * 34) * np.clip(tt * 500, 0, 1) / 5
    b = 60 / bpm; n = 0
    while n * b < sec - 0.3:
        i = int(n * b * sr); out[i:i + len(g)] += g * (1.0 if n % bar == 0 else 0.5); n += 1
    return out
def music(k, sec, sr):
    s, bpm, bar = song(k, sec + 2); x = B.play(s, sec + 2, sr)[:int(sec * sr)]
    x = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.8, wet_level=0.25, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])(x.T.astype(np.float32), sr).T.astype(np.float64)
    x *= 0.067 / np.sqrt(np.mean(x[sr * 3:] ** 2))
    if k != 4: x += bells(sec, bpm, bar, sr)[:len(x), None] * 0.028   # きよしこの夜には鈴を入れない
    x = np.pad(x, ((0, int(sec * sr) - len(x)), (0, 0))); t = np.arange(len(x)) / sr
    return x * (np.clip(t / 1.2, 0, 1) * np.clip((sec - t) / 2.0, 0, 1) ** 1.3)[:, None]
