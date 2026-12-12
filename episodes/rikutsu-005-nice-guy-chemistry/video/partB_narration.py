"""rikutsu-005「なぜ「いい人」は恋愛対象にならないのか」後半（第4章〜第8章・結論・エンドカード）。
社長 2026-12-04「最新版の台本です。これで動画制作に進んで」。台本 v3（03_script_narration.txt の96〜225行目。社長 2026-12-04 の改訂版）の文をそのまま読む。
声は VOICEVOX:雀松朱司（話者52・速さ1.34、ローカルの公式エンジン・無料）。仕上げ・音量は rikutsu-003 と同じ。
BGM は kit/audio/bgm.py の仕組みで章ごとに作曲（FluidR3_GM〈MIT〉）。男性の声の高さ（およそ100〜300Hz）と重ならないよう、
伴奏は高い音域（C5 より上）と低い音域（C2 前後）に分ける（rikutsu-003 第5章の反省）。
書き出し：video/public/episodes/rikutsu-005/partB.m4a と partB_timeline.json。使い方: python3 partB_narration.py"""
import hashlib, json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

HERE = Path(__file__).parent
OUT = ROOT / 'video/public/episodes/rikutsu-005'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.34, 48000
SCRIPT = (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')

# 台本の96〜225行目。章の見出しは語らず、章の扉（3.2秒）にする
PREFIX = {'第4章': ('c4', 'd'), '第5章': ('c5', 'q'), '第6章': ('c6', 'v'), '第7章': ('c7', 'h'), '第8章': ('c8', 'e'), '結び': ('c9', 'z')}
LINES, cur, n = [], 'b', 0
for raw in SCRIPT[95:225]:  # 台本 v3（2026-12-04 社長の改訂）の96〜225行目
    s = raw.strip()
    if not s:
        continue
    m = re.match(r'^(第\d章|結び)　', s)
    if m:
        if LINES:
            LINES[-1] = (LINES[-1][0], LINES[-1][1], 1.0)
        cid, cur = PREFIX[m.group(1)]; n = 0
        LINES.append(('#' + cid, '', 3.2)); continue
    n += 1
    gap = 0.6 if len(s) <= 14 else 0.45
    LINES.append((f'{cur}{n}', s, gap))
LINES.append(('#end', '', 6.5))

READ = [('「', ''), ('」', ''), ('――', '、'), ('知りたい方は', '知りたいかたは'), ('雄', 'オス'), ('雌', 'メス'), ('小さい', 'ちいさい'),
        ('値', 'あたい'), ('開けば', 'ひらけば'), ('遮らず', 'さえぎらず'), ('何されてる', 'なにされてる'), ('1ミリ', 'いちミリ'),
        ('3割から4割', 'さんわりからよんわり'), ('一つずつ', 'ひとつずつ'), ('お仕事', 'おしごと'), ('OS', 'オーエス'), ('歪めなくても', 'ゆがめなくても'), ('紐解いて', 'ひもといて')]
CACHE = Path('/tmp/claude-0/rikutsu005_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)


def vv(text):
    key = CACHE / (hashlib.sha1(f'{SPEAKER}|{SPEED}|{READ}|{text}'.encode()).hexdigest() + '.npy')
    if key.exists():
        return np.load(key)
    t = text
    for a, b in READ:
        t = t.replace(a, b)
    q = urllib.parse.urlencode({'text': t, 'speaker': SPEAKER})
    aq = json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / '_pB.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
    with wave.open(str(tmp)) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float64) / 32768
    tmp.unlink(); np.save(key, x)
    return x


def subs(text, start, end, maxlen=22):
    """字幕：下に1行（22字目安）。rikutsu-003 と同じ切り方（かぎ括弧の中で切らない、3字以下の切れ端は前へ寄せる）"""
    def split(p):
        if len(p) <= maxlen:
            return [p]
        cands = []
        for i in range(4, len(p) - 3):
            prev, nxt = p[i - 1], p[i]
            ok = nxt == '「' or prev == '」' or (prev in 'のをにがはでともへ' and nxt not in '、。」をにがはでともの')
            inside = p[:i].count('「') > p[:i].count('」')
            if ok and not inside:
                cands.append(i)
        cut = min(cands, key=lambda i: abs(i - len(p) / 2)) if cands else len(p) // 2
        return split(p[:cut]) + split(p[cut:])
    parts = []
    for c in [c for c in re.findall(r'[^、。？]*[、。？]?', text.replace('――', '、')) if c]:
        parts += split(c)
    chunks, cur = [], ''
    for c in parts:
        if cur and len(cur + c) > maxlen:
            chunks.append(cur); cur = c
        else:
            cur += c
    if cur: chunks.append(cur)
    merged = []
    for c in chunks:
        if merged and len(c.rstrip('。')) <= 3 and len(merged[-1] + c) <= maxlen + 4:
            merged[-1] += c
        else:
            merged.append(c)
    tot = sum(len(c) for c in merged); t = start; res = []
    for c in merged:
        d = (end - start) * len(c) / tot
        res.append({'text': c.rstrip('。'), 'start': round(t, 3), 'end': round(t + d, 3)}); t += d
    return res


t, tl, sb, pcm = 0.4, [], [], [np.zeros(int(0.4 * SR))]
for sid, text, gap in LINES:
    if sid.startswith('#'):
        tl.append({'id': sid[1:], 'text': '', 'start': round(t, 3), 'end': round(t + gap, 3)})
        pcm.append(np.zeros(int(gap * SR))); t += gap; continue
    x = vv(text); d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    sb += subs(text, t, t + d)
    pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR
L = {l['id']: l for l in tl}


# ---------- BGM（声の音域を空ける：上は C5 以上、下は C2 前後） ----------
def soft(sec):
    """第4章：デートの場面。高いエレピとチェレスタの分散和音、低いベース（G 長調）"""
    s = B.Song(78); s.prog(0, B.EPIANO); s.prog(1, B.CELESTA); s.prog(2, B.FINGBASS)
    beats = sec * 78 / 60; prog = [('G', 'M7'), ('E', 'm7'), ('C', 'M7'), ('D', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 5)
        for i in range(4): s.note(0, c[i % len(c)], at + i, 0.9, 34 + (6 if i == 0 else 0))
        if bar % 2 == 0: s.note(1, c[1] + 12, at + 2.5, 1.5, 30)
        s.note(2, 12 * 2 + B.N[r], at, 3.5, 50)
        bar += 1
    return s


def pulse(sec):
    """第5章：質問と脳の報酬。高いハープの刻みと低い鼓動（D 長調）"""
    s = B.Song(88); s.prog(0, B.HARP); s.prog(1, B.CELESTA); s.prog(2, B.FINGBASS)
    beats = sec * 88 / 60; prog = [('D', 'add9'), ('B', 'm7'), ('G', 'M7'), ('A', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 5)
        for i in range(8): s.note(0, c[i % len(c)] + (12 if i >= 4 else 0), at + i * 0.5, 0.5, 30 + (6 if i % 4 == 0 else 0))
        root = 12 * 2 + B.N[r]
        s.note(2, root, at, 0.45, 60); s.note(2, root, at + 0.6, 0.35, 44)
        bar += 1
    return s


def tense2(sec):
    """第6章：愚痴とサンドバッグ。高い弦の持続と、低いうなり（A 短調）"""
    s = B.Song(76); s.prog(0, B.SLOWSTR); s.prog(1, B.CELESTA); s.prog(2, B.SYNBASS)
    beats = sec * 76 / 60
    for at, (r, k) in zip(range(0, int(beats) + 8, 8), [('A', 'm'), ('F', 'M'), ('D', 'm'), ('E', 'sus')] * 20):
        for p in B.chord(r, k, 5): s.note(0, p, at, 8, 36)
        s.note(2, 12 * 2 + B.N[r], at, 7.5, 54)
    b = 0.0
    while b < beats:
        s.note(1, 93 if int(b) % 4 == 0 else 88, b, 0.25, 26); b += 1.0
    return s


def light(sec):
    """第7章：笑い。高いマリンバとピチカートの軽い刻み（C 長調）"""
    s = B.Song(100); s.prog(0, B.MARIMBA); s.prog(1, B.PIZZ); s.prog(2, B.FINGBASS)
    beats = sec * 100 / 60; prog = [('C', 'M'), ('A', 'm'), ('F', 'M'), ('G', 'M')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 5)
        for i, off in enumerate((0, 1, 1.5, 2.5, 3)): s.note(0, c[i % 3] + (12 if i == 4 else 0), at + off, 0.4, 32)
        s.note(1, c[0] + 12, at + 2, 0.3, 30)
        s.note(2, 12 * 2 + B.N[r], at, 0.5, 56); s.note(2, 12 * 2 + B.N[r] + 7, at + 2, 0.5, 46)
        bar += 1
    return s


def reflect(sec):
    """第8章：言葉と本心。高いピアノの間のある和音（F 長調）"""
    s = B.Song(70); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS)
    beats = sec * 70 / 60; prog = [('F', 'M7'), ('D', 'm7'), ('Bb', 'M7'), ('C', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 5)
        for i, p in enumerate([c[0], c[2], c[1] + 12]): s.note(0, p, at + i * 1.3, 1.6, 32)
        for p in c[:3]: s.note(1, p + 12, at, 4, 22)
        s.note(2, 12 * 2 + B.N[r], at, 3.8, 46)
        bar += 1
    return s


def finale(sec, resolve_at):
    """結論：高い音域でピアノと弦が少しずつ厚くなり、resolve_at（エンドカードの頭）で G の和音に解決して伸ばす"""
    bpm = 72; s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA)
    beats = sec * bpm / 60; rb = resolve_at * bpm / 60
    prog = [('E', 'm7'), ('C', 'M7'), ('G', 'M7'), ('D', 'sus')]; bar = 0
    while (bar + 1) * 4 <= rb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 5)
        grow = min(1.0, at / max(rb, 1))
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]): s.note(0, p, at + i, 1.1, int(32 + 12 * grow) + (5 if i == 0 else 0))
        if grow > 0.35:
            for p in c[:3]: s.note(1, p + 12, at, 4, int(20 + 22 * grow))
        s.note(2, 12 * 2 + B.N[r], at, 3.8, int(40 + 16 * grow))
        bar += 1
    at = bar * 4
    if at < rb:
        for p in B.chord('D', 'M', 5): s.note(1, p, at, rb - at, 40)
    for p in B.chord('G', 'add9', 5):
        s.note(1, p, rb, beats - rb, 50); s.note(0, p, rb, 3, 50)
    s.note(2, 31, rb, beats - rb, 56); s.note(3, 91, rb, 2, 56); s.note(3, 98, rb + 0.05, 2, 48)
    return s


def play_section(fn, a, b, tail=2.0):
    x = B.play(fn(b - a + tail), b - a + tail, SR)
    tt = np.arange(len(x)) / SR
    env = np.clip(tt / 1.2, 0, 1) * np.clip((b - a + tail - tt) / (tail + 0.6), 0, 1) ** 1.5
    return x * env[:, None]


secs = [(0, L['c5']['start'], soft), (L['c5']['start'], L['c6']['start'], pulse), (L['c6']['start'], L['c7']['start'], tense2),
        (L['c7']['start'], L['c8']['start'], light), (L['c8']['start'], L['c9']['start'], reflect)]
music = np.zeros((int(dur * SR) + SR * 4, 2))
for a, b, fn in secs:
    x = play_section(fn, a, b); i0 = int(a * SR); m = min(len(x), len(music) - i0)
    music[i0:i0 + m] += x[:m]
a9 = L['c9']['start']; res = L['end']['start'] - a9
x = B.play(finale(dur - a9 + 1, res), dur - a9, SR)
tt = np.arange(len(x)) / SR
x *= (np.clip(tt / 1.2, 0, 1) * np.clip((dur - a9 - tt) / 2.5, 0, 1) ** 1.3)[:, None]
i0 = int(a9 * SR); m = min(len(x), len(music) - i0); music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
env = np.full(len(voice), 0.21)
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.08
env[int(L['end']['start'] * SR):] = 0.29
k = int(0.25 * SR)
cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - k // 2, 0, len(env)); hi = np.clip(lo + k, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
fin = np.ones(len(voice)); fo = int(2.5 * SR); fin[-fo:] = np.linspace(1, 0, fo) ** 1.3
mix = np.stack([voice, voice], 1) * 0.9 + music * (env * fin)[:, None]
sys.path.insert(0, str(ROOT / 'episodes/rikutsu-003-jealousy-body-heart/video'))
from sfx import chapter_sfx
fx = chapter_sfx(SR) / 0.9 * (np.abs(voice).max() * 0.9)
for cid in ('c4', 'c5', 'c6', 'c7', 'c8', 'c9'):
    i0 = int(L[cid]['start'] * SR); m = min(len(fx), len(mix) - i0)
    mix[i0:i0 + m] += fx[:m]
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / '_mixB.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / 'partB.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb}, open(HERE / 'partB_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('partB', round(dur, 2))
for l in tl: print(l['id'], l['start'], l['end'], l['text'][:24])
