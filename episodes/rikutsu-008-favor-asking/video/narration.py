"""rikutsu-008「尽くす男より、頼む男」のナレーション・BGM・時間割（4パート）。
社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3、Google ドキュメントと 03_script_narration.txt は同文）。台本の文をそのまま読む。
作りは rikutsu-007 と同じ：VOICEVOX:雀松朱司（speaker 52, 速さ 1.34、ローカルの公式エンジン・無料）、仕上げ（voice_polish）、
BGM は場面ごとに作曲（kit/audio/bgm.py・FluidR3_GM〈MIT〉）、語りのない所 0.21／語りの下 0.08、章の扉に効果音（rikutsu-003 の sfx.py）。
今回の工夫（2026-12-08 社長「毎回動画制作に工夫を凝らして」）：字幕の切り替えを、文字数の比例ではなく VOICEVOX の音素の長さから求めた
読点・句点の「間」の位置に合わせる（声と字幕がずれない）。
パートA＝冒頭＋タイトル＋通説の否定＋第1章、B＝第2〜3章、C＝第4〜5章、D＝第6章＋結び＋エンドカード。
書き出し：video/public/episodes/rikutsu-008/partX.m4a と partX_timeline.json。使い方: python3 narration.py A|B|C|D"""
import hashlib, json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
sys.path.insert(0, str(ROOT / 'episodes/rikutsu-003-jealousy-body-heart/video'))
from voice_polish import polish
import bgm as B
from sfx import chapter_sfx

PART = sys.argv[1]
OUT = ROOT / 'video/public/episodes/rikutsu-008'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.34, 48000
SCRIPT = (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')
CACHE = Path('/tmp/claude-0/rikutsu008_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)

RANGES = {'A': (4, 105), 'B': (106, 225), 'C': (226, 309), 'D': (310, 386)}  # v2.4（2026-12-09 結びにチャンネル登録の案内を追加）
CARD = {'通説の否定': 'c0', '第1章': 'c1', '第2章': 'c2', '第3章': 'c3', '第4章': 'c4', '第5章': 'c5', '第6章': 'c6', '結び': 'c9'}
a0, b0 = RANGES[PART]
LINES, cur, n = [], 'o', 0
for raw in SCRIPT[a0 - 1:b0]:
    s = raw.strip()
    if not s:
        continue
    m = re.match(r'^(通説の否定|第\d章|結び)　', s)
    if m:
        cid = CARD[m.group(1)]
        if LINES:
            LINES[-1] = (LINES[-1][0], LINES[-1][1], 1.0)
        if PART == 'A' and cid == 'c0':  # 冒頭の後にタイトルカード
            LINES[-1] = (LINES[-1][0], LINES[-1][1], 0.6)
            LINES.append(('#title', '', 7.0))
        LINES.append(('#' + cid, '', 3.2)); cur = cid[1]; n = 0
        continue
    gap = 0.6 if len(s) <= 14 else 0.42
    n += 1
    LINES.append((f'{cur}{n:02d}', s, gap))
if PART == 'D':
    LINES.append(('#end', '', 3.5))  # 918（チャンネル登録の案内）の声からエンドカードを出す
else:
    LINES[-1] = (LINES[-1][0], LINES[-1][1], 2.0)

READ = [('「', ''), ('」', ''), ('女は身を預け', 'おんなわみをあずけ'), ('嫌われ', 'きらわれ'), ('いい店', 'いいみせ'), ('いい人止まり', 'いいひとどまり'), ('いい人', 'いいひと'), ('何でも', 'なんでも'),
        ('行った実験', 'おこなったじっけん'), ('責めは', 'せめは'), ('日本', 'にほん'), ('〇〇さん', 'まるまるさん'), ('〇〇くん', 'まるまるくん'), ('LINE', 'ライン'), ('NG', 'エヌジー'),
        ('1つ目', 'ひとつめ'), ('2つ目', 'ふたつめ'), ('3つ目', 'みっつめ'), ('4つ目', 'よっつめ'), ('2つ', 'ふたつ'), ('4つ', 'よっつ'), ('1つ', 'ひとつ'),
        ('2人', 'ふたり'), ('1人', 'ひとり'), ('1杯', 'いっぱい'), ('1本', 'いっぽん'), ('1品', 'いっぴん'), ('1回1回', 'いっかいいっかい'),
        ('1回', 'いっかい'), ('2回目', 'にかいめ'), ('3回目', 'さんかいめ'), ('2軒目', 'にけんめ'), ('5分', 'ごふん'), ('10分', 'じっぷん'), ('30分', 'さんじっぷん'),
        ('50パーセント', 'ごじゅっパーセント'), ('2016年', 'にせんじゅうろくねん'), ('40代', 'よんじゅうだい'), ('50代', 'ごじゅうだい'), ('60代', 'ろくじゅうだい'),
        ('一番', 'いちばん'), ('一度も', 'いちども'), ('一言', 'ひとこと'), ('一方通行', 'いっぽうつうこう'), ('一方', 'いっぽう'), ('一緒', 'いっしょ'), ('一手', 'いって'),
        ('お伺い', 'おうかがい'), ('至れり尽くせり', 'いたれりつくせり'), ('他撮り', 'たどり'), ('行きつけ', 'いきつけ'), ('数日', 'すうじつ'), ('数秒', 'すうびょう'),
        ('生涯', 'しょうがい'), ('沼', 'ぬま'), ('惹か', 'ひか'), ('身を預け', 'みをあずけ'), ('芯', 'しん'), ('揺さぶ', 'ゆさぶ'), ('俗に', 'ぞくに'),
        ('既読', 'きどく'), ('言いなり', 'いいなり'), ('真逆', 'まぎゃく'), ('後ろめたさ', 'うしろめたさ'), ('会計', 'かいけい'), ('2つ候補', 'ふたつこうほ')]


def _query(t):
    q = urllib.parse.urlencode({'text': t, 'speaker': SPEAKER})
    return json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))


def reading(text):
    t = text
    for a, b in READ:
        t = t.replace(a, b)
    return t


def vv(text):
    """音声と、文の中の「間」（読点・句点などの pause_mora）の終わりの時刻（秒）を返す"""
    t = reading(text)
    key = CACHE / hashlib.sha1(f'{SPEAKER}|{SPEED}|{t}'.encode()).hexdigest()
    if key.with_suffix('.npy').exists():
        return np.load(key.with_suffix('.npy')), json.load(open(key.with_suffix('.json')))
    aq = _query(t)
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / f'_p8{PART}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
    with wave.open(str(tmp)) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float64) / 32768
    tmp.unlink()
    # 音素の長さを足し上げて、間の終わりの時刻を出す（最後に実際の長さへ合わせて伸縮）
    tt, pauses = aq['prePhonemeLength'], []
    for ap in aq['accent_phrases']:
        for m in ap['moras']:
            tt += (m.get('consonant_length') or 0) + m['vowel_length']
        if ap.get('pause_mora'):
            tt += ap['pause_mora']['vowel_length']; pauses.append(tt)
    tt += aq['postPhonemeLength']
    k = (len(x) / SR) / tt
    pauses = [round(p * k, 3) for p in pauses]
    np.save(key.with_suffix('.npy'), x); json.dump(pauses, open(key.with_suffix('.json'), 'w'))
    return x, pauses


def subs(text, start, end, maxlen=22, pauses=None):
    """字幕：下に1行（22字目安）。かぎ括弧の中で切らない、3字以下の切れ端は前へ寄せる（rikutsu-006 と同じ）"""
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
    for c in [c for c in re.findall(r'[^、。？]*[、。？]?', text) if c]:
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
    # 今回の工夫：字幕の切れ目が読点・？の直後なら、その「間」の実際の時刻で切り替える。それ以外は区間内の文字数で比例配分
    marks = [i + 1 for i, ch in enumerate(text) if ch in '、？！' and i + 1 < len(text)]
    pt = dict(zip(marks, pauses or [])) if pauses and len(pauses) >= len(marks) else {}
    ends, pos = [], 0
    for c in merged:
        pos += len(c); ends.append(pos)
    res, t, i = [], start, 0
    while i < len(merged):
        j = i
        while j < len(merged) - 1 and ends[j] not in pt:
            j += 1
        seg_end = start + pt[ends[j]] if (j < len(merged) - 1 and ends[j] in pt) else end
        seg_end = min(max(seg_end, t + 0.3), end)
        grp = merged[i:j + 1]; tot = sum(len(c) for c in grp)
        for c in grp:
            d = (seg_end - t) * len(c) / tot if c is not grp[-1] else seg_end - t
            res.append({'text': c.rstrip('。'), 'start': round(t, 3), 'end': round(t + d, 3)}); t += d
        i = j + 1
    return res


LEAD = 1.2 if PART == 'A' else 0.4
t, tl, sb, pcm = LEAD, [], [], [np.zeros(int(LEAD * SR))]
for sid, text, gap in LINES:
    if sid.startswith('#'):
        tl.append({'id': sid[1:], 'text': '', 'start': round(t, 3), 'end': round(t + gap, 3)})
        pcm.append(np.zeros(int(gap * SR))); t += gap; continue
    x, ps = vv(text); d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    sb += subs(text, t, t + d, pauses=ps)
    pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR
L = {l['id']: l for l in tl}


# ---------- BGM（声の音域を空ける：上は C5 以上、下は C2 前後） ----------
def arp(bpm, prog, lead, oct_, vel, bass_pat, extra=None):
    def f(sec):
        s = B.Song(bpm); s.prog(0, lead); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA)
        beats = sec * bpm / 60; bar = 0
        while bar * 4 < beats:
            at = bar * 4; r, k = prog[bar % len(prog)]; c = B.chord(r, k, oct_)
            for p in c[:3]: s.note(1, p, at, 4, 22)
            for i in range(8): s.note(0, c[(i * 2) % len(c)] + (12 if i in (3, 7) else 0), at + i * 0.5, 0.45, vel + (6 if i % 4 == 0 else 0))
            rt = 12 * 2 + B.N[r]
            for off, v in bass_pat: s.note(2, rt, at + off, 0.4, v)
            if extra and bar % 4 == 3: s.note(3, extra, at + 3.5, 0.4, 28)
            bar += 1
        return s
    return f


def pad(bpm, prog, bell):
    def f(sec):
        s = B.Song(bpm); s.prog(0, B.SLOWSTR); s.prog(1, B.CELESTA); s.prog(2, B.SYNBASS); s.prog(3, B.SYNTHPAD)
        beats = sec * bpm / 60
        for at, (r, k) in zip(range(0, int(beats) + 8, 8), prog * 40):
            for p in B.chord(r, k, 5): s.note(0, p, at, 8, 34)
            for p in B.chord(r, k, 4): s.note(3, p, at, 8, 20)
            s.note(2, 12 * 2 + B.N[r], at, 7.5, 52)
        b = 0.0
        while b < beats:
            s.note(1, bell[int(b) % len(bell)], b, 0.25, 24); b += 1.0
        return s
    return f


def opening(sec, title_s):
    """冒頭：既読の通知が鳴らない夜（Bm 系の低いパルスと、通知音のようなチェレスタ）。タイトルで和音が開き、タイトルの中で消える"""
    s = B.Song(84); s.prog(0, B.EPIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.SYNBASS); s.prog(3, B.CELESTA); s.prog(4, B.SLOWSTR)
    beats = sec * 84 / 60; tb = title_s * 84 / 60
    prog = [('B', 'm7'), ('G', 'M7'), ('E', 'm7'), ('Gb', 'sus')]; bar = 0
    while bar * 4 < tb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, 4, 44)
        for i in range(4): s.note(0, c[i % len(c)] + 12, at + i, 0.5, 32)
        root = 12 * 2 + B.N[r]
        s.note(2, root, at, 0.6, 66); s.note(2, root, at + 2, 0.6, 58)
        if bar % 2 == 1: s.note(3, 95, at + 3, 0.2, 34); s.note(3, 90, at + 3.25, 0.3, 30)
        bar += 1
    for p in B.chord('D', 'add9', 4) + [50]:
        s.note(4, p, tb, beats - tb, 60)
    s.ramp(4, 11, 30, 110, tb, 1.5)
    s.note(3, 86, tb, 2, 72); s.note(3, 93, tb + 0.04, 2, 62)
    return s


def finale(sec, resolve_at):
    """結び：ピアノと弦が少しずつ厚くなり、エンドカードの頭で D の和音に解決"""
    bpm = 72; s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA)
    beats = sec * bpm / 60; rb = resolve_at * bpm / 60
    prog = [('B', 'm7'), ('G', 'M7'), ('D', 'M7'), ('A', 'sus')]; bar = 0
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
        for p in B.chord('A', 'M', 5): s.note(1, p, at, rb - at, 40)
    for p in B.chord('D', 'add9', 5):
        s.note(1, p, rb, beats - rb, 50); s.note(0, p, rb, 3, 50)
    s.note(2, 26, rb, beats - rb, 56); s.note(3, 86, rb, 2, 56); s.note(3, 93, rb + 0.05, 2, 48)
    return s


MUSIC = {
    'c0': arp(90, [('A', 'm7'), ('F', 'M7'), ('C', 'M'), ('G', 'sus')], B.MARIMBA, 5, 30, [(0, 54), (1.5, 40), (2, 50)]),
    'c1': arp(96, [('D', 'm7'), ('Bb', 'M7'), ('F', 'M'), ('A', 'sus')], B.HARP, 5, 30, [(0, 56), (1, 40), (2, 52), (3, 40)], 93),
    'c2': pad(70, [('C', 'm'), ('Ab', 'M'), ('Eb', 'M'), ('G', 'sus')], [96, 91, 87, 91]),
    'c3': arp(84, [('E', 'm7'), ('C', 'M7'), ('G', 'M'), ('D', 'sus')], B.EPIANO, 5, 30, [(0, 54), (2, 48)], 95),
    'c4': arp(92, [('G', 'M7'), ('E', 'm7'), ('C', 'M7'), ('D', 'sus')], B.CELESTA, 5, 26, [(0, 52), (1.5, 38), (2, 48)]),
    'c5': pad(74, [('A', 'm'), ('F', 'M'), ('D', 'm'), ('E', 'sus')], [93, 88]),
    'c6': arp(100, [('F', 'M7'), ('D', 'm7'), ('Bb', 'M7'), ('C', 'sus')], B.MARIMBA, 5, 30, [(0, 56), (1, 42), (2, 52), (2.5, 40)], 96),
}


def play_section(fn, a, b, tail=2.0):
    x = B.play(fn(b - a + tail), b - a + tail, SR)
    tt = np.arange(len(x)) / SR
    env = np.clip(tt / 1.0, 0, 1) * np.clip((b - a + tail - tt) / (tail + 0.6), 0, 1) ** 1.5
    return x * env[:, None]


music = np.zeros((int(dur * SR) + SR * 4, 2))
cards = [l['id'] for l in tl if l['id'] in MUSIC or l['id'] == 'c9']
if PART == 'A':
    ti = L['title']
    op = B.play(opening(ti['end'] + 1.5, ti['start'] - 0.15), ti['end'], SR)
    fade = np.ones(len(op)); f0 = int((ti['end'] - 3.0) * SR); f1 = int((ti['end'] - 0.3) * SR)
    fade[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.6; fade[f1:] = 0
    music[:len(op)] += op * fade[:, None]
bounds = [L[c]['start'] for c in cards] + [dur]
for i, c in enumerate(cards):
    a, b = bounds[i], bounds[i + 1]
    if c == 'c9':
        res = L['end']['start'] - a
        x = B.play(finale(dur - a + 1, res), dur - a, SR); tt = np.arange(len(x)) / SR
        x *= (np.clip(tt / 1.2, 0, 1) * np.clip((dur - a - tt) / 2.5, 0, 1) ** 1.3)[:, None]
    else:
        x = play_section(MUSIC[c], a, b)
    i0 = int(a * SR); m = min(len(x), len(music) - i0); music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
if PART != 'D':  # 次のパートへつなぐ：最後の語りのあとで無音まで消す
    last = [l for l in tl if l['text']][-1]
    fin = np.ones(len(music)); f0 = int((last['end'] + 0.1) * SR); fin[f0:] = np.linspace(1, 0, len(music) - f0) ** 1.5
    music = music * fin[:, None]
env = np.full(len(voice), 0.21)
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.08
if PART == 'A':
    env[int(L['title']['start'] * SR):int(L['title']['end'] * SR)] = 0.30
if PART == 'D':
    env[int(L['end']['start'] * SR):] = 0.29
k = int(0.25 * SR)
cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - k // 2, 0, len(env)); hi = np.clip(lo + k, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
fin = np.ones(len(voice))
if PART == 'D':
    fo = int(2.5 * SR); fin[-fo:] = np.linspace(1, 0, fo) ** 1.3
mix = np.stack([voice, voice], 1) * 0.9 + music * (env * fin)[:, None]
fx = chapter_sfx(SR) / 0.9 * (np.abs(voice).max() * 0.9)
for c in cards:
    i0 = int(L[c]['start'] * SR); m = min(len(fx), len(mix) - i0)
    mix[i0:i0 + m] += fx[:m]
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / f'_mix{PART}.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / f'part{PART}.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2))
for l in tl:
    if l['id'][0] != '#' and not l['text']: print(l['id'], l['start'])
print([ (l['id'], l['start']) for l in tl if not l['text']])
