"""037 の効果音（静かめ）。場面の切り替わりと強調テロップを video/src/rikutsu37/P*.tsx から読み、動きに合う音を1つだけ付ける。
音は全部この回のための合成音。心電図・ナースコール・足音・グラス・スマホの通知を場面の合図に使う。"""
import re
from pathlib import Path
import numpy as np
SR = 48000
SRC = Path(__file__).resolve().parents[3] / 'video/src/rikutsu37'
rng = np.random.default_rng(37)
T = lambda s: np.arange(int(s * SR)) / SR
at_ = lambda t, a=400: 1 - np.exp(-t * a)


def beep(f=1046.5, sec=0.16): t = T(sec); return np.sin(2 * np.pi * f * t) * at_(t) * np.exp(-t * 16) * 0.4
def call():
    """ナースコール：柔らかい2音"""
    x = np.zeros(int(1.3 * SR))
    for i, f in enumerate((784.0, 659.3)):
        t = T(0.8); y = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)) * at_(t) * np.exp(-t * 5) * 0.3; j = int(i * 0.32 * SR); x[j:j + len(y)] += y
    return x
def noise(sec, lo, hi):
    n = int(sec * SR); F = np.fft.rfft(rng.standard_normal(n)); q = np.fft.rfftfreq(n, 1 / SR); F *= np.exp(-((np.log2(np.maximum(q, 1)) - np.log2((lo * hi) ** 0.5)) / (0.5 * np.log2(hi / lo))) ** 2); y = np.fft.irfft(F, n); return y / max(np.abs(y).max(), 1e-9)
def whoosh(sec=0.45): t = T(sec); return noise(sec, 300, 2400) * np.sin(np.pi * t / sec) ** 2 * 0.3
def thump(f=56, sec=0.5, d=10): t = T(sec); return np.sin(2 * np.pi * (f * t + 12 * (1 - np.exp(-t * 26)) / 26)) * np.exp(-t * d) * at_(t, 200) * 0.9
def wood(f=330): t = T(0.45); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 15) + 0.4 * np.sin(2 * np.pi * f * 3.9 * t) * np.exp(-t * 34)) * at_(t) * 0.4
def bell(f=880, sec=1.8): t = T(sec); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 2.4) + 0.3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)) * at_(t) * 0.3
def glass(): t = T(0.9); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((2350, 1, 7), (3620, .6, 10), (5140, .3, 15))) * at_(t, 900) * 0.16
def paper(sec=0.4): t = T(sec); return noise(sec, 1500, 7000) * np.exp(-t * 8) * at_(t, 90) * 0.25
def water(): t = T(0.8); return np.sin(2 * np.pi * (420 * t + 260 * t * t)) * np.exp(-t * 7) * at_(t) * 0.3
def rise(sec=0.9): t = T(sec); return (np.sin(2 * np.pi * (220 * t + 180 * t * t)) * 0.5 + noise(sec, 600, 3000) * 0.3) * np.sin(np.pi * t / sec) ** 2 * 0.3
def click(): t = T(0.05); return np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 90) * 0.3
def seq(f, n, dt):
    y = f(); x = np.zeros(int(n * dt * SR) + len(y))
    for i in range(n): j = int(i * dt * SR); x[j:j + len(y)] += y * (0.8 + 0.2 * rng.random())
    return x
def heart(): x = np.zeros(int(0.9 * SR)); a, b = thump(56), thump(47); x[:len(a)] += a; j = int(0.24 * SR); x[j:j + len(b)] += b[:len(x) - j] * 0.65; return x


# テロップの動き → 音と、出始めから何秒後に鳴らすか
TEL = {'ecg': (lambda: seq(beep, 3, 0.33), 0.1, .4), 'plate': (lambda: wood(262), 0.4, .5), 'lamp': (lambda: seq(click, 8, 0.09), 0.05, .5), 'curtain': (lambda: paper(0.9), 0.1, .5), 'blinds': (lambda: seq(click, 10, 0.05), 0.02, .5),
 'drip': (water, 0.3, .5), 'stamp': (lambda: thump(80, .4, 14), 0.22, .7), 'sunrise': (rise, 0, .5), 'shatter': (glass, 0.15, .7), 'type': (lambda: seq(click, 9, 0.08), 0, .5), 'flap': (lambda: seq(lambda: paper(0.12), 5, 0.12), 0, .6), 'crash': (lambda: thump(48, .7, 7), 0.3, .8),
 'liquid': (water, 0.05, .5), 'neon': (lambda: beep(120, .5), 0.05, .5), 'spot': (lambda: thump(110, .25, 22), 0.05, .5), 'ink': (water, 0, .4), 'pulse': (heart, 0.05, .6), 'tape': (lambda: paper(.5), 0, .6), 'shadow': (whoosh, 0, .5), 'xray': (rise, 0, .4), 'stack': (lambda: seq(lambda: wood(220), 2, .25), .15, .5),
 'orbit': (whoosh, 0, .5), 'echo': (lambda: bell(440), 0, .5), 'split': (whoosh, 0, .5), 'steam': (lambda: noise(.9, 2000, 8000) * np.sin(np.pi * T(.9) / .9) ** 2 * .1, 0, .5), 'crawl': (rise, 0, .4), 'cube': (lambda: wood(294), .4, .5), 'elastic': (water, 0, .4), 'mosaic': (lambda: seq(click, 12, .05), 0, .4),
 'brush': (lambda: paper(.7), 0, .6), 'door': (lambda: thump(70, .5, 9), .1, .5), 'water': (water, .1, .5), 'pen': (lambda: paper(.7), .5, .6), 'fog': (lambda: paper(.8), .25, .4), 'chain': (lambda: seq(click, 8, .05), 0, .5), 'tilt': (whoosh, 0, .5),
 'magnet': (lambda: thump(95, .3, 18), .42, .7), 'clock': (lambda: seq(click, 6, .16), .05, .6), 'page': (lambda: seq(lambda: paper(.25), 2, .38), 0, .6), 'outline': (lambda: bell(988), .7, .4), 'ripple': (water, 0, .5), 'sheet': (lambda: paper(.8), .2, .7), 'sway': (lambda: seq(lambda: wood(247), 2, .25), .35, .5), 'bubble': (lambda: seq(water, 3, .22), .1, .3), 'assemble': (whoosh, .1, .6)}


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
        tx = L[sid].get('spoken') or L[sid]['text']; n = norm(tx); j = n.find(norm(w)); l = L[sid]
        return l['start'] + (l['end'] - l['start']) * max(j, 0) / max(len(n), 1)
    tel = [(when(a), fx) for a, fx in re.findall(r"\{at: '([^']+)', fx: '(\w+)'", P)]
    for a, fx in tel:
        f, d, g = TEL[fx]; put(f(), a + d, g * 0.62)
    for a, cut in re.findall(r"\{at: '([^']+)', k: '\w+'(?:, (?:f|d|path): [^{]*?)*, cut: '(\w+)'", P):
        x = when(a)
        if x is None or any(abs(x - b) < 0.8 for b, _ in tel if b is not None): continue
        if cut == 'whip': put(whoosh(0.4), x - 0.3, 0.26)
        elif cut in ('flash', 'white'): put(bell(1174.7, 1.4), x - 0.05, 0.24)
    for i, l in L.items():
        if i == 'chap': put(swell(3.2), l['start'], 0.42); put(bell(523.3, 2.6), l['start'] + 0.35, 0.36); put(bell(784, 2.6), l['start'] + 0.75, 0.24)
        if l.get('kind') == 'h': put(wood(330), l['start'] - 0.1, 0.32); put(wood(494), l['start'] + 0.06, 0.24)
    # スマホの吹き出しが出る所に、小さな通知音
    for m in re.finditer(r"\{s: '[^']*', (?:me: true, |stamp: '[^']*', )?at: at\('([^']+)'\)", P):
        x = when(m[1])
        if x is not None: put(seq(lambda: beep(1318.5, .12), 1, .1), x, 0.22); put(beep(1760, .14), x + 0.09, 0.16)
    if k == 0: put(seq(beep, 4, 0.92), 0.4, 0.2); put(call(), 2.2, 0.2)
    if k == 3: put(call(), when('8') + 0.3, 0.3); put(call(), when('15'), 0.3)
    if k == 12: put(call(), kw('12011', 'ナースコール') - 0.1, 0.32)
    if k == 15: put(seq(beep, 4, 0.92), when('1') + 0.2, 0.16)
