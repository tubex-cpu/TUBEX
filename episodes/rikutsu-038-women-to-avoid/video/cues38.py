"""038 の効果音（静かめ）。場面の切り替わりと強調テロップを video/src/rikutsu38/P*.tsx から読み、動きに合う音を1つだけ付ける。
全部この回のための合成音。地雷の作動音・遠くの低い爆発・割れる鏡・坂を登る足音・ドアベルを場面の合図に使う（037 の病院の音とは別）。"""
import re
from pathlib import Path
import numpy as np
SR = 48000
SRC = Path(__file__).resolve().parents[3] / 'video/src/rikutsu38'
rng = np.random.default_rng(38)
T = lambda s: np.arange(int(s * SR)) / SR
at_ = lambda t, a=400: 1 - np.exp(-t * a)


def noise(sec, lo, hi):
    n = int(sec * SR); F = np.fft.rfft(rng.standard_normal(n)); q = np.fft.rfftfreq(n, 1 / SR)
    F *= np.exp(-((np.log2(np.maximum(q, 1)) - np.log2((lo * hi) ** 0.5)) / (0.5 * np.log2(hi / lo))) ** 2)
    y = np.fft.irfft(F, n); return y / max(np.abs(y).max(), 1e-9)
def hum(sec): t = T(sec); return np.sin(np.pi * t / sec) ** 2
def tone(f, sec, d, h=()): t = T(sec); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d * (1 + 0.6 * (k - 1))) for k, a in ((1, 1), *h)) * at_(t)
def wind(sec=0.55): return noise(sec, 180, 1500) * hum(sec) * 0.32
def low(f=50, sec=0.6, d=8): t = T(sec); return np.sin(2 * np.pi * (f * t + 0.5 * (1 - np.exp(-t * 22)))) * np.exp(-t * d) * at_(t, 180) * 0.85
def boom(): x = low(42, 1.4, 3.2); return x + noise(1.4, 60, 500) * np.exp(-T(1.4) * 4) * at_(T(1.4), 120) * 0.3
def arm(): return np.concatenate([tone(1480, 0.06, 60), np.zeros(int(0.05 * SR)), tone(1110, 0.09, 45)]) * 0.28     # 地雷の作動音
def crack(): t = T(0.7); return sum(tone(f, 0.7, d) * a for f, a, d in ((1870, 1, 11), (2930, .7, 15), (4410, .5, 22))) * 0.12 + noise(0.7, 2500, 9000) * np.exp(-t * 20) * 0.16
def mar(f=392): return tone(f, 0.55, 11, ((4, .25),)) * 0.36                                                       # マリンバ
def chime(f=784, sec=1.9): return tone(f, sec, 2.3, ((2.76, .28), (5.4, .1))) * 0.27                                  # チェレスタ
def cloth(sec=0.4): return noise(sec, 1100, 5200) * np.exp(-T(sec) * 7) * at_(T(sec), 80) * 0.24
def tk(): return tone(1650, 0.05, 80) * 0.26
def up(sec=0.8, a=240, b=520): t = T(sec); return np.sin(2 * np.pi * (a * t + (b - a) * t * t / (2 * sec))) * hum(sec) * 0.2 + noise(sec, 500, 2600) * hum(sec) * 0.09
def down(sec=0.8): return up(sec, 520, 200)
def drop(f=380): t = T(0.6); return np.sin(2 * np.pi * (f * t + 300 * t * t)) * np.exp(-t * 9) * at_(t) * 0.28
def seq(f, n, dt, fade=1.0):
    ys = [f(i) if f.__code__.co_argcount else f() for i in range(n)]; x = np.zeros(int(n * dt * SR) + max(map(len, ys)))
    for i, y in enumerate(ys): j = int(i * dt * SR); x[j:j + len(y)] += y * fade ** i
    return x
def scale(*fs, dt=0.11): return seq(lambda i: mar(fs[i]), len(fs), dt)
def steps(n=4, dt=0.36): return seq(lambda i: noise(0.16, 150, 900) * np.exp(-T(0.16) * 26) * 0.4, n, dt)               # 坂を登る足音
def door(): return np.concatenate([chime(1319, .28), chime(1047, 1.5)]) * 0.8                                         # 店のドアベル


L_ = lambda f, d=0.0, g=.5: (f, d, g)
TEL = {'blast': L_(boom, .1, .7), 'jig': L_(lambda: seq(lambda i: mar(294 + 40 * i), 4, .14)), 'knock': L_(lambda: seq(lambda i: low(105, .2, 24), 2, .2), .1, .7), 'flip': L_(cloth, .1), 'tear': L_(lambda: cloth(.7), .1, .7), 'lens': L_(up), 'uphill': L_(lambda: steps(4, .26), .05, .6),
 'gravity': L_(lambda: low(62, .5, 11), .4, .7), 'slot': L_(lambda: seq(lambda i: tk(), 9, .08)), 'domino': L_(lambda: seq(lambda i: mar(523 - 30 * i), 6, .1), .1), 'drain': L_(down), 'rope': L_(lambda: low(140, .3, 18), .3, .5), 'ice': L_(crack, .2, .7), 'egg': L_(crack, .3, .6), 'strike': L_(lambda: cloth(.35), .4, .7), 'pull': L_(wind),
 'halves': L_(wind), 'balloon': L_(lambda: up(.7, 200, 430)), 'siren': L_(lambda: seq(lambda i: tone([587, 494][i % 2], .28, 5) * .22, 4, .26)), 'fold': L_(lambda: seq(lambda i: cloth(.22), 3, .2)), 'print': L_(lambda: seq(lambda i: tk(), 12, .06)), 'zip': L_(lambda: noise(.4, 1800, 6500) * hum(.4) * .2), 'sonar': L_(lambda: chime(988, 2.2), .1), 'scan': L_(lambda: up(1.0, 300, 900)), 'cards': L_(lambda: seq(lambda i: cloth(.18), 4, .12)),
 'roll': L_(lambda: seq(lambda i: low(90, .15, 28), 5, .12)), 'spark': L_(lambda: seq(lambda i: chime(1568 + 130 * i, .5), 4, .09)), 'beam': L_(up), 'seal': L_(lambda: low(85, .4, 14), .2, .8), 'stretch': L_(lambda: up(.6, 180, 360)), 'stairs': L_(lambda: scale(262, 294, 330, 392, 440)), 'swing': L_(lambda: seq(lambda i: wind(.4), 2, .45)), 'flare': L_(lambda: chime(659)), 'spring': L_(lambda: seq(lambda i: drop(300 + 90 * i), 2, .16)),
 'weave': L_(lambda: cloth(.7)), 'coin': L_(lambda: chime(1976, .9), .2, .5), 'shine': L_(lambda: chime(1175)), 'burn': L_(lambda: noise(.9, 300, 3500) * hum(.9) * .22), 'hop': L_(lambda: seq(lambda i: drop(330 + 60 * i), 3, .13)), 'radial': L_(up), 'dawn': L_(lambda: up(1.3, 196, 392)), 'rise9': L_(lambda: scale(330, 392, 494, 587, dt=.13)), 'build': L_(lambda: seq(lambda i: mar(247), 3, .22)),
 'flip10': L_(wind, .4), 'breath': L_(lambda: noise(1.3, 250, 1100) * hum(1.3) * .16), 'stamp10': L_(lambda: low(74, .45, 12), .2, .8), 'line10': L_(cloth, .25), 'crack10': L_(crack, .48, .7), 'poof': L_(lambda: noise(.7, 700, 4000) * np.exp(-T(.7) * 5) * .2), 'team': L_(lambda: low(118, .3, 17), .44, .7), 'slope11': L_(lambda: steps(3, .22), 0, .6), 'drop11': L_(lambda: low(66, .5, 11), .28, .8), 'gold': L_(lambda: scale(523, 659, 784, 1047, dt=.09)),
 'wind': L_(lambda: wind(.9)), 'rail': L_(lambda: seq(lambda i: tk(), 7, .1)), 'rain': L_(lambda: seq(lambda i: drop(500 + 70 * (i % 3)), 5, .11), 0, .4), 'wipe3': L_(lambda: cloth(.5)), 'orbit': L_(lambda: chime(880)),
 'type13': L_(lambda: seq(lambda i: tk(), 9, .085)), 'tilt13': L_(lambda: cloth(.3)), 'curtain': L_(door, .1, .6), 'lift13': L_(lambda: scale(392, 587, dt=.28)), 'leave13': L_(down, 0, .4), 'swap13': L_(lambda: seq(lambda i: wind(.35), 2, .3), .3), 'plus13': L_(lambda: low(98, .35, 15), .3, .6), 'jump13': L_(lambda: scale(523, 659, 784, 1047, 1319, dt=.08))}


def cues(k, L, put, kw, glow, swell, tick):
    P = (SRC / f'P{k}.tsx').read_text(encoding='utf-8')
    norm = lambda s: re.sub(r'[「」『』、。！？!?…\s（）“”"・]', '', s)
    def when(s):
        i, _, w = s.partition(':')
        if i == '0' and not w: return 0.0
        sid = f'{k:02d}{int(i):03d}' if i.isdigit() else i
        if sid not in L: return None
        if not w: return L[sid]['start']
        try: return kw(sid, w)
        except SystemExit: pass
        l = L[sid]; n = norm(l.get('spoken') or l['text']); j = n.find(norm(w))
        return l['start'] + (l['end'] - l['start']) * max(j, 0) / max(len(n), 1)
    tel = [(when(a), fx) for a, fx in re.findall(r"\{at: '([^']+)', fx: '(\w+)'", P)]
    for a, fx in tel:
        f, d, g = TEL[fx]; put(f(), a + d, g * 0.6)
    for a, cut in re.findall(r"\{at: '([^']+)', (?:k: '\w+', )?[^{\n]*?cut: '(\w+)'", P):
        x = when(a)
        if x is None or any(abs(x - b) < 0.8 for b, _ in tel if b is not None): continue
        if cut == 'whip': put(wind(0.45), x - 0.3, 0.24)
        elif cut in ('flash', 'white'): put(chime(1046.5, 1.4), x - 0.05, 0.22)
    for i, l in L.items():
        if i == 'chap': put(steps(5, 0.5), l['start'] + 0.2, 0.34); put(chime(392, 2.6), l['start'] + 0.5, 0.32); put(chime(587.3, 2.6), l['start'] + 0.95, 0.22)
        if l.get('kind') == 'h': put(mar(294), l['start'] - 0.1, 0.34); put(mar(440), l['start'] + 0.08, 0.26)
    # 地雷が光る・爆発する場面
    for m in re.finditer(r"<Boom[^>]*?rp\(t, at\('([^']+)'\)", P):
        x = when(m[1]); x is not None and put(boom(), x, 0.4)
    for m in list(re.finditer(r"\{at: '([^']+)'[^\n]*<Mine ", P))[:3]:
        x = when(m[1]); x is not None and put(arm(), x + 0.5, 0.3)
    if k == 13: put(door(), when('12') + 0.4, 0.2)
