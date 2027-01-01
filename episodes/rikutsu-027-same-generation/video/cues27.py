"""027 の効果音（静かめ）。場面の切り替わりと強調テロップを video/src/rikutsu27/P*.tsx から読み、動きに合う音を1つだけ付ける。
全部この回のための合成音。鎧が着く音・外れて落ちる音・一滴の水・ばね・止まった時計が動く音を場面の合図に使う（024・038・040 には無い音）。"""
import re
from pathlib import Path
import numpy as np
SR = 48000
SRC = Path(__file__).resolve().parents[3] / 'video/src/rikutsu27'
rng = np.random.default_rng(27)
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


def sec1(): return tone(2350, 0.07, 90) * 0.3 + tone(620, 0.07, 60) * 0.14                                             # 秒針
def clock(n=4, dt=0.25): return seq(lambda i: sec1(), n, dt)
def rew(sec=1.3): t = T(sec); return (np.sin(2 * np.pi * (300 * t + 420 * t * t)) * 0.10 + noise(sec, 900, 5200) * 0.2 * (0.6 + 0.4 * np.sin(2 * np.pi * 19 * t))) * hum(sec)   # 巻き戻し
def sand(sec=1.3): return noise(sec, 3200, 9500) * hum(sec) * 0.13                                                   # 砂時計
def heart(n=2, dt=0.8): return seq(lambda i: np.concatenate([low(56, .16, 20), low(48, .3, 14)]) * 0.8, n, dt)          # 心音


def bite(n=3, dt=0.26): return seq(lambda i: noise(0.12, 900, 5200) * np.exp(-T(0.12) * 34) * 0.42 + low(120, .12, 30) * 0.2, n, dt)     # パンや野菜をかじる音
def pour(sec=1.2): return noise(sec, 700, 3600) * hum(sec) * 0.16 + seq(lambda i: drop(300 + 45 * i) * 0.3, 7, sec / 9)[:int(sec * SR)]   # 汁・飲み物を注ぐ
def bell12(): return chime(523, 2.4) + np.pad(chime(1046, 2.0), (0, int(2.4 * SR) - int(2.0 * SR))) * 0.4                              # 章の時計
def ff(sec=1.6): return seq(lambda i: sec1() * (0.6 + 0.4 * (i % 2)), 26, sec / 26) + 0                                                 # 早送りの秒針


def clank(): t = T(0.5); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, a, d in ((523, 1, 13), (1247, .5, 18), (2210, .28, 26))) * at_(t, 900) * 0.2 + low(90, .5, 18) * 0.25      # 鎧が着く
def unclasp(): return np.concatenate([tk() * 0.8, np.zeros(int(.09 * SR)), clank() * 0.8])                                                     # 鎧が外れて落ちる
def water1(): return np.concatenate([drop(420), np.zeros(int(.02 * SR))]) + np.pad(chime(1175, .5) * .5, (0, max(0, int(.6 * SR) + int(.02 * SR) - int(.5 * SR))))                                     # 一滴の水
def spring(sec=1.0): t = T(sec); return np.sin(2 * np.pi * (180 * t + 26 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3))) * np.exp(-t * 3.2) * at_(t) * 0.3                                        # ばね
def bloom(): return seq(lambda i: chime((659, 784, 988, 1175, 1319)[i], 1.5) * .7, 5, .12)                                                     # 花が開く
def shut(): return np.concatenate([noise(.5, 500, 4200) * np.linspace(.2, 1, int(.5 * SR)) * .22, boom() * .8])                                 # シャッター
def restart(): return seq(lambda i: sec1() + low(64, .07, 24)[:int(.07 * SR)] * .3, 9, .5)                                                  # 時計が動き出す


L_ = lambda f, d=0.0, g=.5: (f, d, g)
S_ = {'cloth': (lambda: cloth(.7), .2, .5), 'water': (water1, .2, .6), 'wind': (lambda: wind(1.2), .1, .5), 'clank': (clank, .2, .6), 'mar3': (lambda: scale(392, 494, 587), .1, .5), 'mar4': (lambda: scale(330, 392, 494, 587, dt=.15), .1, .5), 'low': (lambda: low(70, .5, 11), .3, .7), 'boom': (boom, .28, .5),
 'up': (up, 0, .5), 'down': (down, 0, .5), 'chime': (lambda: chime(880), .3, .5), 'heart': (heart, .1, .6), 'tk': (lambda: seq(lambda i: tk(), 6, .1), .1, .5), 'crack': (crack, .1, .6), 'spring': (spring, .9, .6), 'bloom': (bloom, .1, .5), 'tick': (lambda: clock(6, .2), 0, .5), 'restart': (lambda: clock(9, .25), 0, .6), 'page': (lambda: cloth(.35), .3, .6)}
KIND = {'cloth': 'curtain ribbon bow steal', 'water': 'thirst splash', 'wind': 'lonewind farewell uturn tossed carry', 'clank': 'rivet wallup hook3 gears', 'mar3': 'threeup twodoors balance2', 'mar4': 'fourpin unload', 'low': 'stare seesaw pitfall poles demote seal', 'boom': 'guillo', 'up': 'leap ignite', 'down': 'fadecall deep',
        'chime': 'glint keyhole opendoor eyebeam', 'heart': 'hearts', 'tk': 'xray penalty roll3', 'crack': 'crackdry notsame', 'spring': 'compress', 'bloom': 'burst bloomout', 'tick': 'numb freeze', 'restart': 'clockgo', 'page': 'peel ringsat'}
TEL = {fx: L_(*S_[k]) for k, v in KIND.items() for fx in v.split()}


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
    # 場面の合図：鎧の着脱・一滴の水・ばね・シャッター・時計
    A = [(when(a), a, l) for a, l in re.findall(r"\{at: '([^']+)', k: ([^\n]*)", P)]
    def scene(pat, f, d, g, n=3):
        for x, a, l in [q for q in A if re.search(pat, q[2])][:n]: x is not None and put(f(), x + d, g)
    scene(r'fall ', unclasp, 1.3, .2, 5); scene(r'<Coil ', spring, .5, .22); scene(r'<Shutter ', shut, .5, .2, 2); scene(r'<Cal ', chime, .6, .2)
    G = re.search(r"guard: \[(.*?)\]\]", P)
    if G:
        g = [(a, float(n)) for a, n in re.findall(r"\['([^']+)', ([\d.]+)", G[1])]
        for (_, p), (a, n) in zip(g, g[1:]): x = when(a); x is not None and put(clank() if n > p else unclasp(), x + .4, .24)
    for a in re.findall(r"rp\(t, at\('([^']+)'\) (?:- [\d.]+)?, ", P)[:0]: pass
    if k == 5: put(water1(), when('6') + 1.4, .5); put(bloom(), when('6') + 1.7, .25); put(bloom(), when('14:何倍も'), .28)
    if k == 6: put(shut(), when('13:ガチャン') - .45, .34)
    if k == 7: put(bloom(), when('10') + 1, .22)
    if k == 12: put(shut(), when('17:心の') + 1.2, .3)
    if k == 13: put(bloom(), when('20:可愛い') + .3, .24)
    if k == 16: put(restart(), when('19:動き出し') - .8, .42); put(bloom(), when('19:動き出し') + .2, .24)
