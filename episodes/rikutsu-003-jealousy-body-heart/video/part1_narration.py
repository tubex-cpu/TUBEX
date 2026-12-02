"""rikutsu-003 全編の制作・前半5分（社長 2026-12-02「動画冒頭部分OK、全編制作に進んでください ただし冒頭から５分を制作した段階で一度確認させてください」）。
承認済みの冒頭（intro_narration.py、約38秒）に続く「冒頭」の残りと「第1章 家庭で起きていること」を読む。
声は冒頭と同じ VOICEVOX:雀松朱司（ローカルの公式エンジン・無料）。台本 v9（03_script_narration.txt）の文をそのまま読む。
BGM は場面ごとに作曲（kit/audio/bgm.py の仕組み・FluidR3_GM〈MIT〉）。書き出し：video/public/episodes/rikutsu-003-intro/part1_body.m4a と part1_timeline.json。
使い方: python3 part1_narration.py"""
import json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

OUT = ROOT / 'video/public/episodes/rikutsu-003-intro'
SPEAKER, SPEED, SR = 52, 1.34, 48000
HERE = Path(__file__).parent
INTRO = json.load(open(HERE / 'intro_timeline.json', encoding='utf-8'))

# (id, 文, 後ろの間〈秒〉)。'#' で始まる id は語りのない間（章の扉など）
LINES = [
    ('f1', '2026年に発表された研究では、日本の男性5,700人あまりのうち、4人に1人が「性欲は高いのに、性交がない」状態でした。', 0.9),
    ('m0', '夜の繁華街を歩くと、こうした男性のためのサービスがずらりと並んでいます。', 0.5),
    ('m1', '女性が隣に座って話を聞いてくれる、キャバクラやラウンジ。', 0.35),
    ('m2', '時間単位で恋人になってくれる、レンタル彼女。', 0.35),
    ('m3', '食事やデートのお礼にお金を渡す、パパ活。', 0.35),
    ('m4', 'そして、性風俗。', 1.0),
    ('a0', 'けれど、ここで1つ、世界で起きた奇妙な事件があります。', 0.7),
    ('a1', '2015年、不倫サイト、アシュレイ・マディソンにハッカーが侵入し、会員およそ3600万人分の情報が流出しました。', 0.5),
    ('a2', '調べた記者が見つけたのは、サイトで男性に話しかけていた女性の中に、本物ではない女性がいたことです。', 0.5),
    ('a3', '会社は、7万を超える女性のボット、つまり自動で返事をするプログラムを作り、男性たちに何百万通ものメッセージを送らせていました。', 0.5),
    ('a4', '男性たちは、そこにいない女性との会話に、お金を払っていたのです。', 0.8),
    ('a5', '体の関係もない、存在すらしない女性に、男性はお金を払う。', 0.5),
    ('a6', 'だとすれば、男性が浮気に求めているのは、本当に体だけなのか。', 0.6),
    ('a7', 'なぜ男性は、浮気をしたくなるのか。', 0.8),
    ('p1', '今日は、この夜の街のサービスを一つずつ見ながら、心理学、脳科学、生物学の研究で、その仕組みを解き明かします。', 0.4),
    ('p2', '夜の街のサービスは、そのまま男性の脳の設計図になっています。', 0.5),
    ('p3', 'そして最後に、男性が「浮気じゃない」と思っている行動を、妻がどう見ているかもお話しします。', 0.6),
    ('#c1', '', 3.2),  # 第1章の扉
    ('h0', 'まず、家庭の現実から見ていきます。', 0.4),
    ('h1', 'さきほどの日本の調査だけでなく、アメリカの大きな社会調査でも、結婚している間に配偶者以外と体の関係を持ったことがある男性は20パーセント、女性は13パーセントでした。', 0.5),
    ('h2', 'アメリカでも日本でも、浮気をする男性は、女性よりかなり多い。', 0.7),
    ('h3', 'では、家庭の中で何が起きているのか。', 0.6),
    ('s1', '休日のスーパーで、カートを押しながら「今日の夕飯どうする」と話す夫婦。', 0.4),
    ('s2', '仲は悪くない。むしろ穏やかで、信頼もある。', 0.4),
    ('s3', 'けれど、そこには、かつての緊張感や、相手を意識する空気はもうありません。', 0.7),
    ('x1', '2016年の日本の調査では、結婚している人の47パーセントが、この1か月、夫婦の性生活がないと答えました。', 0.5),
    ('x2', '理由を聞くと、男性でいちばん多かったのは「仕事で疲れている」。', 0.4),
    ('x3', 'そして2番目が「家族のように思えるから」でした。', 0.8),
    ('k1', '家族のように思える。', 0.6),
    ('k2', 'この一言に、今日の答えの半分が入っています。', 0.6),
    ('k3', '妻を大切に思っていないわけではない。', 0.3),
    ('k4', 'むしろ、家族として大切になったからこそ、何かが消えた。', 0.7),
    ('n1', '夜の街は、その消えたものを、5つの欲求に分けて満たしてくれます。', 0.5),
    ('n2', '一つずつ、見ていきます。', 2.2),
]
READ = [('5,700人', '5700人'), ('「', ''), ('」', ''), ('7万', 'ななまん'), ('3600万人', 'さんぜんろっぴゃくまんにん'), ('一つずつ', 'ひとつずつ')]


def vv(text):
    for a, b in READ:
        text = text.replace(a, b)
    q = urllib.parse.urlencode({'text': text, 'speaker': SPEAKER})
    aq = json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / '_p.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
    with wave.open(str(tmp)) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float64) / 32768
    tmp.unlink()
    return x


def subs(text, start, end, maxlen=22):
    """字幕：句読点で切り、22字以内で1行ずつ。長すぎる句は助詞の後ろで切る。時間は文字数で割る"""
    parts = [p for p in re.findall(r'[^、。]*[、。]?', text) if p]
    out_parts = []
    for p in parts:
        while len(p) > maxlen:
            cut = max([m.end() for m in re.finditer(r'(の|を|に|が|は|で|と|も|へ|から|まで|ながら)', p[:maxlen])] or [maxlen])
            out_parts.append(p[:cut]); p = p[cut:]
        out_parts.append(p)
    chunks, cur = [], ''
    for p in out_parts:
        if cur and len(cur + p) > maxlen:
            chunks.append(cur); cur = p
        else:
            cur += p
    if cur: chunks.append(cur)
    tot = sum(len(c) for c in chunks); t = start; res = []
    for c in chunks:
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

# ---------- BGM：場面ごとに作曲 ----------
def night(sec):
    """夜の街：低い鼓動と、くぐもったエレピの刻み（Dm 系）"""
    s = B.Song(92); s.prog(0, B.EPIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS)
    beats = sec * 92 / 60; prog = [('D', 'm9'), ('Bb', 'M7'), ('F', 'M7'), ('C', 'add9')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, 4, 44)
        for i, off in enumerate([0, 1.5, 2.5, 3.25]):
            s.note(0, c[i % len(c)] + (12 if i == 3 else 0), at + off, 0.6, 40)
        root = 12 * 2 + B.N[r]
        for off, v in ((0, 74), (0.75, 50), (2, 66), (2.75, 46)): s.note(2, root, at + off, 0.4, v)
        bar += 1
    return s


def tense(sec):
    """事件：低い持続音と、時計のような高い刻み"""
    s = B.Song(80); s.prog(0, B.SLOWSTR); s.prog(1, B.CELESTA); s.prog(2, B.SYNBASS)
    beats = sec * 80 / 60
    for at, (r, k) in zip(range(0, int(beats) + 8, 8), [('A', 'm'), ('F', 'M'), ('D', 'm'), ('E', 'sus')] * 20):
        for p in B.chord(r, k, 3): s.note(0, p, at, 8, 48)
        s.note(2, 12 * 2 + B.N[r], at, 7.5, 58)
    b = 0.0
    while b < beats:
        s.note(1, 93 if int(b * 2) % 4 == 0 else 88, b, 0.25, 34); b += 0.5
    return s


def home(sec):
    """家庭：穏やかで少し寂しいピアノと弦（F 長調）"""
    s = B.Song(72); s.prog(0, B.PIANO); s.prog(1, B.STRINGS)
    beats = sec * 72 / 60; prog = [('F', 'M7'), ('A', 'm7'), ('Bb', 'M7'), ('C', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, 4, 40)
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]): s.note(0, p, at + i, 1.1, 38 + (8 if i == 0 else 0))
        bar += 1
    return s


def play_section(fn, a, b, tail=2.0):
    x = B.play(fn(b - a + tail), b - a + tail, SR)
    tt = np.arange(len(x)) / SR
    env = np.clip(tt / 0.8, 0, 1) * np.clip((b - a + tail - tt) / (tail + 0.6), 0, 1) ** 1.5
    return x * env[:, None]


secs = [(0, L['a0']['start'] - 0.3, night), (L['a0']['start'] - 0.3, L['p1']['start'] - 0.2, tense), (L['p1']['start'] - 0.2, L['c1']['start'], night), (L['c1']['start'], dur, home)]
music = np.zeros((int(dur * SR) + SR * 4, 2))
for a, b, fn in secs:
    x = play_section(fn, a, b); i0 = int(a * SR); m = min(len(x), len(music) - i0)
    music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
env = np.full(len(voice), 0.30)
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.12
k = int(0.25 * SR); env = np.convolve(env, np.ones(k) / k, mode='same')
mix = np.stack([voice, voice], 1) * 0.9 + music * env[:, None]
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / '_mix.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / 'part1_body.m4a')], check=True)
raw.unlink()
json.dump({'intro_duration': INTRO['duration'], 'duration': round(dur, 3), 'lines': tl, 'subs': sb},
          open(HERE / 'part1_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('body', round(dur, 2), 'total', round(dur + INTRO['duration'], 2))
for l in tl: print(l['id'], l['start'], l['end'])
