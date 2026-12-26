"""効果音は最小限（静かめ）：章の扉のうねりとベル、見出しの低い木の音、心が鳴る所の鼓動、ドアの音、LINE の通知音。028・032 と音色を変えた"""
import numpy as np
SR = 48000


def thump(f=58, sec=0.5, d=11):
    t = np.arange(int(sec * SR)) / SR
    return np.sin(2 * np.pi * (f * t + 14 * (1 - np.exp(-t * 26)) / 26)) * np.exp(-t * d) * (1 - np.exp(-t * 220)) * 0.9


def wood(f=392):
    t = np.arange(int(0.5 * SR)) / SR
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 15) + 0.4 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 34)) * (1 - np.exp(-t * 500)) * 0.4


def cues(k, L, put, kw, glow, swell, tick):
    def heart(at, n=2, g=0.5):
        for i in range(n): put(thump(56), at + i * 0.87, g); put(thump(48), at + i * 0.87 + 0.24, g * 0.65)
    for i, l in L.items():
        if i == 'chap': put(swell(3.2), l['start'], 0.45); put(glow(659.3), l['start'] + 0.35, 0.24); put(glow(987.8), l['start'] + 0.75, 0.14)
        if l.get('kind') == 'h': put(wood(392), l['start'] - 0.35, 0.3); put(wood(587.3), l['start'] - 0.2, 0.24)
    if k == 0:
        heart(L['00002']['end'] + 0.02, 1, 0.45); put(thump(72, 0.35, 18), kw('00013', 'ドアを閉めた') + 0.3, 0.6)
        heart(kw('00019', '「心」') + 0.2, 2, 0.4); put(glow(1318.5, 1.1), kw('00021', '「次は') - 0.1, 0.16)
