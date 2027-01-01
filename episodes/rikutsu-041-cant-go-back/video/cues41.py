"""041 の効果音（静かめ）。場面の切り替わりと強調テロップを video/src/rikutsu41/P*.tsx から読み、動きに合う音を1つだけ付ける。
この回のための合成音：木の板が架かる音・幕が開く音・ページをめくる音・鈴の花びら・大きなスイッチ・自転車のベル（024・027・038・039・040 には無い音）。"""
import re
from pathlib import Path
import numpy as np
SR = 48000
SRC = Path(__file__).resolve().parents[3] / 'video/src/rikutsu41'
rng = np.random.default_rng(41)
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


def stones(n=7): return seq(lambda i: noise(.22, 120, 1400) * np.exp(-T(.22) * 22) * .4 + low(70 - 3 * i, .22, 26) * .3, n, .13, .9)       # 壁の石が崩れて落ちる
def words(n=11): return seq(lambda i: tone((523, 659, 587, 784, 698, 880)[i % 6] * (1 + .01 * i), .16, 34) * .16, n, .085)                      # ことばの粒が降る
def arrow(f=700, sec=.42): t = T(sec); return np.sin(2 * np.pi * (f * t + 500 * t * t)) * hum(sec) * .13 + noise(sec, 1500, 6000) * hum(sec) * .07   # 矢印が飛ぶ
def key(): return np.concatenate([tk() * .9, np.zeros(int(.12 * SR)), tk() * .7, np.zeros(int(.1 * SR)), clank() * .45])                       # 鍵が開く
def fill(sec=1.8): return seq(lambda i: drop(260 + 38 * i) * .45, 12, sec / 13)                                                              # 水がたまる
def gust(): return noise(1.5, 200, 2600) * hum(1.5) * .3                                                                                    # あふれ出す
def glow3(): return seq(lambda i: chime((587, 740, 880)[i], 1.8) * .7, 3, .16)                                                              # 光がもれる
def thud(): return low(60, .5, 12) + noise(.5, 100, 700) * np.exp(-T(.5) * 14) * .2


def plank(f=196): return tone(f, .5, 15, ((2.4, .4), (4.1, .2))) * .42 + noise(.5, 200, 1800) * np.exp(-T(.5) * 30) * .3                     # 木の板が架かる
def planks(n=5): return seq(lambda i: plank(165 * 1.122 ** (2 * i)), n, .2)
def curtain(sec=1.4):   # 幕が開く
    r = seq(lambda i: tone(2600 + 60 * (i % 3), .05, 90) * .1, 12, sec / 13); n = int(sec * SR); return noise(sec, 700, 4200) * hum(sec) * .2 + np.pad(r, (0, max(0, n - len(r))))[:n]
def page(): return noise(.32, 1600, 8000) * np.exp(-((T(.32) - .12) / .06) ** 2) * .3 + noise(.32, 900, 3000) * np.exp(-T(.32) * 26) * .12      # ページをめくる
def petals(): return seq(lambda i: chime((1175, 988, 1319, 1480, 1760, 1319)[i], 1.3) * .5, 6, .09)                                       # 花びらが舞う
def clunk(): return low(74, .4, 16) * .8 + tone(330, .4, 26, ((2.7, .5),)) * .34 + np.pad(tk(), (0, int(.4 * SR) - len(tk()))) * .8              # 大きなスイッチ
def bikebell(): return seq(lambda i: tone(2093, .7, 7, ((1.5, .5), (2.7, .25))) * .22, 2, .16)                                            # 自転車のベル
def fizz(): return noise(.9, 2500, 9000) * np.exp(-T(.9) * 4) * .14 + down(.9) * .6                                                       # 空気が冷める
def squeak(): t = T(.4); return np.sin(2 * np.pi * (620 * t + 260 * np.sin(2 * np.pi * 4 * t))) * np.exp(-t * 7) * at_(t, 90) * .16           # ぬいぐるみ
def thud(): return low(60, .5, 12) + noise(.5, 100, 700) * np.exp(-T(.5) * 14) * .2
def flat(): return tone(880, 1.4, .6) * .1                                                                                              # 心電図が止まる
def halo5(): return seq(lambda i: mar((330, 392, 440, 523, 659)[i]), 5, .4)


L_ = lambda f, d=0.0, g=.5: (f, d, g)
S_ = {'plank': (planks, .2, .5), 'curtain': (curtain, 0, .5), 'page': (page, .1, .7), 'petals': (petals, .15, .5), 'clunk': (clunk, .35, .6), 'fizz': (fizz, .1, .6), 'squeak': (squeak, .15, .7), 'thud': (thud, .35, .55), 'flat': (flat, .5, .5),
 'tk': (lambda: seq(lambda i: tk(), 6, .11), .1, .5), 'mar3': (lambda: scale(349, 440, 523), .2, .5), 'mar5': (halo5, .2, .45), 'chime': (lambda: chime(988), .3, .45), 'cloth': (lambda: cloth(.6), .1, .5), 'down': (down, 0, .5), 'up': (up, 0, .5), 'heart': (heart, .1, .6), 'crack': (crack, .3, .5)}
KIND = {'plank': 'bridgeup fiveplanks', 'curtain': 'roomfor2 spotsnap', 'page': 'bookopen rewrite', 'petals': 'rosefall afterglow', 'clunk': 'modeswap ironic oneonly', 'fizz': 'freezeover chilleye', 'squeak': 'stuffed', 'thud': 'trashcan dropstep brake forkhell', 'flat': 'instantdeath',
        'tk': 'silent3 notreliable bugglitch slowlow', 'mar3': 'threevote signal3', 'mar5': 'fourline five bravefive', 'chime': 'whiteout privilege hospitality calmwave', 'cloth': 'letgo onesecond safezone handoff', 'down': 'smileoff overturn', 'up': 'warpjump gosign hotpeak filterin bigvessel envelop crossed nearstay flipself', 'heart': 'heartsplit2 shakenheart dimmer', 'crack': 'selfburst noescape'}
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
    # 場面の合図：橋・スイッチ・幕・漫画・自転車・灯り
    A = [(when(a), a, l) for a, l in re.findall(r"\{at: '([^']+)', k: ([^\n]*)", P)]
    def scene(pat, f, d, g, n=3):
        for x, a, l in [q for q in A if re.search(pat, q[2])][:n]: x is not None and put(f(), x + d, g)
    scene(r'<Valley .*n=\{\d? ?\+? ?rp', plank, .9, .34); scene(r'<Valley .*n=\{5 \*', planks, .5, .3); scene(r'<Switch1 .*rp\(v', clunk, 1.6 if k in (3, 7) else .6, .34, 1); scene(r'<Stage ', curtain, .2, .2, 1); scene(r'<Plush ', squeak, .9, .26, 1)
    scene(r"cut: 'white'.*<Void", petals, .15, .2, 2); scene(r'<Bike ', bikebell, .6, .26, 1); scene(r'<Go t=\{t\} n=\{(?:\d \+ )?rp', lambda: chime(1175, 1.2), .6, .3); scene(r'<Shield .*broken', crack, 1.8, .3)
    for i, sec in (('09014', 3), ('10008', 3), ('12011', 3), ('19012', 5)):   # 沈黙の秒：小さな秒針だけ
        if i in L:
            for n in range(sec): put(sec1(), L[i]['end'] + .15 + n, .3)
            put(heart(sec, 1.0), L[i]['end'] + .4, .26)
