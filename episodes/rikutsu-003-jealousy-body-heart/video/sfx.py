"""章の導入の効果音（社長 2026-12-02「各章の導入時にわかりやすく効果音をつけてほしい」）。numpy で自作（外部素材なし）。
実験室の世界観：低い「ドン」＋ガラスを指ではじいたような澄んだ音＋ほのかな残響。約2.2秒。
使い方: from sfx import chapter_sfx; x = chapter_sfx(48000)  # (n, 2) float, ピーク約0.9"""
import numpy as np


def chapter_sfx(sr=48000):
    n = int(2.2 * sr); t = np.arange(n) / sr
    # 低い「ドン」（ピッチが少し下がるサイン波）
    f = 70 * np.exp(-t * 3)
    boom = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 6) * 0.9
    # ガラスの音（倍音を少しずらして重ねる）
    glass = np.zeros(n)
    for k, (fr, a, d) in enumerate([(1568, 0.5, 2.2), (2349, 0.32, 2.8), (3136, 0.22, 3.4), (4186, 0.12, 4.5)]):
        glass += np.sin(2 * np.pi * fr * t + k) * a * np.exp(-t * d)
    glass *= np.minimum(1, t / 0.004)
    rng = np.random.default_rng(3)
    air = rng.standard_normal(n) * np.exp(-t * 9) * 0.04
    mono = boom + glass * 0.55 + air
    # 左右に少し広げる（右を数ミリ秒遅らせる）
    d = int(0.006 * sr)
    L = mono; R = np.concatenate([np.zeros(d), mono[:-d]])
    x = np.stack([L, R], 1)
    return x / max(np.abs(x).max(), 1e-9) * 0.9
