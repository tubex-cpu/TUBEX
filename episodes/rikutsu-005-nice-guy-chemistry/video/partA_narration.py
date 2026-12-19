"""rikutsu-005「なぜ『いい人』は恋愛対象にならないのか」前半（冒頭＋タイトルカード＋第1〜3章）。
社長 2026-12-04「最新版の台本です。これで動画制作に進んで」。台本 v3（社長の修正、03_script_narration.txt 3〜95行）の文をそのまま読む。
作りは rikutsu-003 と同じ：VOICEVOX:雀松朱司（speaker 52, 速さ 1.34）、仕上げ（voice_polish）、BGM は場面ごとに作曲（kit/audio/bgm.py・FluidR3_GM〈MIT〉）、
BGM は語りのない所 0.21／語りの下 0.08、章の扉に効果音（rikutsu-003 の sfx.py）。タイトルカードの中で BGM を消し切ってから本編へ（社長 2026-12-02）。
書き出し：video/public/episodes/rikutsu-005/partA.m4a と partA_timeline.json。使い方: python3 partA_narration.py"""
import json, re, sys, urllib.request, urllib.parse, wave, subprocess, hashlib
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
sys.path.insert(0, str(ROOT / 'episodes/rikutsu-003-jealousy-body-heart/video'))
from voice_polish import polish
import bgm as B
from sfx import chapter_sfx

OUT = ROOT / 'video/public/episodes/rikutsu-005'
OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.34, 48000
LEAD, TITLE = 1.2, 7.0
SCRIPT = (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')
CACHE = Path('/tmp/claude-0/rikutsu005_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)


def rng(a, b):  # 台本の行（1始まり、両端を含む）
    return [l.strip() for l in SCRIPT[a - 1:b] if l.strip()]


# 章ごとの行と id の頭文字。間は 0.4 秒、章の最後は長めにする
PARTS = [('o', 3, 20, None), ('a', 22, 43, 'c1'), ('b', 45, 75, 'c2'), ('d', 77, 95, 'c3')]
ASK = {'o01'}  # 視聴者への問いかけは語尾を上げる（rikutsu-003 冒頭と同じ）
LINES = []
for pre, a, b, card in PARTS:
    if card:
        LINES.append(('#' + card, '', 3.2))
    ls = rng(a, b)
    for i, text in enumerate(ls):
        gap = 0.4
        if i == len(ls) - 1:
            gap = 0.9 if pre != 'd' else 2.5
        elif len(text) <= 14:
            gap = 0.55
        LINES.append((f'{pre}{i + 1:02d}', text, gap))
    if pre == 'o':
        LINES[-1] = (LINES[-1][0], LINES[-1][1], 0.6)
        LINES.append(('#title', '', TITLE))

READ = [('「', ''), ('」', ''), ('『', ''), ('』', ''), ('――', '、'), ('1,000人', '1000人'), ('素振り', 'そぶり'), ('物おじ', 'ものおじ'), ('知りたい方は', '知りたいかたは'),
        ('開けば', 'ひらけば'), ('小さい', 'ちいさい'), ('雄', 'オス'), ('雌', 'メス'), ('自己中', 'じこちゅう'), ('合コン', 'ごうコン')]


def vv(text, ask=False):
    for a, b in READ:
        text = text.replace(a, b)
    if ask:
        text = text.rstrip('。') + '？'
    key = CACHE / (hashlib.sha1(f'{SPEAKER}|{SPEED}|{text}'.encode()).hexdigest() + '.npy')
    if key.exists():
        return np.load(key)
    q = urllib.parse.urlencode({'text': text, 'speaker': SPEAKER})
    aq = json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / '_pa.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
    with wave.open(str(tmp)) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float64) / 32768
    tmp.unlink(); np.save(key, x)
    return x


def subs(text, start, end, maxlen=22):
    """字幕：下に1行（22字目安）。句読点で区切り、長い句は真ん中に近い切れ目（助詞の後ろ・かぎ括弧の前後）で割る。3字以下の切れ端は前に寄せる"""
    text = text.replace('――', '、')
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
    for c in [c for c in re.findall(r'[^、。]*[、。]?', text) if c]:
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


t, tl, sb, pcm = LEAD, [], [], [np.zeros(int(LEAD * SR))]
for sid, text, gap in LINES:
    if sid.startswith('#'):
        tl.append({'id': sid[1:], 'text': '', 'start': round(t, 3), 'end': round(t + gap, 3)})
        pcm.append(np.zeros(int(gap * SR))); t += gap; continue
    x = vv(text, sid in ASK); d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    sb += subs(text, t, t + d)
    pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR
L = {l['id']: l for l in tl}


# ---------- BGM ----------
def opening(sec, title_s):
    """冒頭：夜の駅の帰り道（Dm 系のエレピと鼓動）。タイトルで和音が開き、タイトルの中で消える"""
    s = B.Song(84); s.prog(0, B.EPIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA); s.prog(4, B.SLOWSTR)
    beats = sec * 84 / 60; tb = title_s * 84 / 60
    prog = [('D', 'm9'), ('Bb', 'M7'), ('G', 'm7'), ('A', 'sus')]; bar = 0
    while bar * 4 < tb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, 4, 48)
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]): s.note(0, p, at + i, 1.0, 40 + (8 if i == 0 else 0))
        root = 12 * 2 + B.N[r]
        s.note(2, root, at, 0.45, 74); s.note(2, root, at + 0.6, 0.35, 54)
        s.note(2, root, at + 2, 0.45, 66); s.note(2, root, at + 2.6, 0.35, 48)
        bar += 1
    for p in B.chord('D', 'add9', 4) + [50]:
        s.note(4, p, tb, beats - tb, 62)
    s.ramp(4, 11, 30, 110, tb, 1.5)
    s.note(3, 86, tb, 2, 75); s.note(3, 93, tb + 0.04, 2, 65)
    return s


def home(sec):
    """第1章：穏やかで少し寂しいピアノと弦（F 長調）。弦は声より上、低音は声の下"""
    s = B.Song(72); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS)
    beats = sec * 72 / 60; prog = [('F', 'M7'), ('A', 'm7'), ('Bb', 'M7'), ('C', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p, at, 4, 32)
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]): s.note(0, p + 12, at + i, 1.1, 34 + (6 if i == 0 else 0))
        s.note(2, 12 * 2 + B.N[r], at, 3.5, 40)
        bar += 1
    return s


def dark(sec):
    """第2章：クズ男の化学（Am 系の低い弦と、時計のような高い刻み）"""
    s = B.Song(80); s.prog(0, B.SLOWSTR); s.prog(1, B.CELESTA); s.prog(2, B.SYNBASS)
    beats = sec * 80 / 60
    for at, (r, k) in zip(range(0, int(beats) + 8, 8), [('A', 'm'), ('F', 'M'), ('D', 'm'), ('E', 'sus')] * 30):
        for p in B.chord(r, k, 3): s.note(0, p, at, 8, 44)
        s.note(2, 12 * 2 + B.N[r], at, 7.5, 54)
    b = 0.0
    while b < beats:
        s.note(1, 93 if int(b * 2) % 4 == 0 else 88, b, 0.25, 30); b += 0.5
    return s


def lab2(sec):
    """第3章：分析の曲（Am 系のハープのアルペジオと低い弦）"""
    s = B.Song(84); s.prog(0, B.HARP); s.prog(1, B.SLOWSTR); s.prog(2, B.FINGBASS)
    beats = sec * 84 / 60; prog = [('A', 'm7'), ('F', 'M7'), ('D', 'm7'), ('E', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c[:3]: s.note(1, p, at, 4, 34)
        for i in range(8): s.note(0, c[i % len(c)] + 12, at + i * 0.5, 0.5, 32 + (6 if i % 4 == 0 else 0))
        s.note(2, 12 * 2 + B.N[r], at, 1.5, 50); s.note(2, 12 * 2 + B.N[r], at + 2, 1.5, 44)
        bar += 1
    return s


def play_section(song, a, b, tail=2.0):
    x = B.play(song, b - a + tail, SR)
    tt = np.arange(len(x)) / SR
    env = np.clip(tt / 0.8, 0, 1) * np.clip((b - a + tail - tt) / (tail + 0.6), 0, 1) ** 1.5
    return x * env[:, None]


ti = L['title']
music = np.zeros((int(dur * SR) + SR * 4, 2))
# 冒頭とタイトル：タイトルの終わり0.3秒前に無音になるよう、タイトルの中で消す
op = B.play(opening(ti['end'] + 1.5, ti['start'] - 0.15), ti['end'], SR)
fade = np.ones(len(op)); f0 = int((ti['end'] - 3.0) * SR); f1 = int((ti['end'] - 0.3) * SR)
fade[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.6; fade[f1:] = 0
music[:len(op)] += op * fade[:, None]
for a, b, fn in [(L['c1']['start'], L['c2']['start'], home), (L['c2']['start'], L['c3']['start'], dark), (L['c3']['start'], dur, lab2)]:
    x = play_section(fn(b - a + 2.0), a, b); i0 = int(a * SR); m = min(len(x), len(music) - i0)
    music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
# 最後の語りのあとの間で、無音まで消す（後半へつなぐ）
last = [l for l in tl if l['text']][-1]
fin = np.ones(len(music)); f0 = int((last['end'] + 0.1) * SR); fin[f0:] = np.linspace(1, 0, len(music) - f0) ** 1.5
music = music * fin[:, None]
env = np.full(len(voice), 0.21)
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.08
# タイトルカードでは BGM を主役に（冒頭の和音が開く）
env[int(ti['start'] * SR):int(ti['end'] * SR)] = 0.30
k = int(0.25 * SR)
cs = np.concatenate([[0.0], np.cumsum(np.pad(env, (k // 2, k - k // 2 - 1), mode='edge'))]); env = (cs[k:] - cs[:-k]) / k
mix = np.stack([voice, voice], 1) * 0.9 + music * env[:, None]
fx = chapter_sfx(SR); vpk = np.percentile(np.abs(voice[np.abs(voice) > 1e-4]), 99.9)
for cid in ('c1', 'c2', 'c3'):
    i0 = int(L[cid]['start'] * SR); m = min(len(fx), len(mix) - i0)
    mix[i0:i0 + m] += fx[:m] / 0.9 * vpk * 0.9
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / '_mixA.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / 'partA.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb}, open(HERE / 'partA_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('partA', round(dur, 2))
for l in tl: print(l['id'], l['start'], l['end'], l['text'][:24])
