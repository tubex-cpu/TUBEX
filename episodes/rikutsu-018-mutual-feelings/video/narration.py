"""rikutsu-018「両想いなのに始まらない大人の男女」のナレーション・BGM・時間割（4パート）。
社長 2026-12-14「最新版の台本で動画制作を始めてください」（台本 v5。Google ドキュメントのタブ「v5（修正版）」と 03_script_narration.txt は同文）。台本の文をそのまま読む。
作りは rikutsu-012 と同じ：VOICEVOX:雀松朱司（speaker 52, 速さ 1.34、ローカルの公式エンジン・無料）、仕上げ（voice_polish）、
BGM は場面ごとに作曲（kit/audio/bgm.py・FluidR3_GM〈MIT〉）、字幕は声の「間」の時刻で切り替える。
パートA＝冒頭＋タイトル＋脈ありサイン＋第1章、B＝第2〜3章、C＝第4章、D＝結び＋エンドカード。
018 の音の工夫：①「心拍と、手の汗のリズムでした」の行で、ずれていた2つの心音が少しずつ重なって1つに揃う効果音（ライデン大学の同期の結果を耳で見せる）
②第4章の「第1段階」〜「第4段階」で、段ごとに1音ずつ上がるチャイム（4段）。
書き出し：video/public/episodes/rikutsu-018/partX.m4a と partX_timeline.json。使い方: python3 narration.py A|B|C|D"""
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
OUT = ROOT / 'video/public/episodes/rikutsu-018'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.34, 48000
SCRIPT = (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')
CACHE = Path('/tmp/claude-0/rikutsu018_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)

RANGES = {'A': (3, 53), 'B': (54, 102), 'C': (103, 127), 'D': (128, 138)}  # 台本 v5.1（2026-12-14 冒頭に3行追加）
CARD = {'脈ありサイン': 'c0', '通説の否定': 'c0', '第1章': 'c1', '第2章': 'c2', '第3章': 'c3', '第4章': 'c4', '第5章': 'c5', '第6章': 'c6', '第7章': 'c7', '結び': 'c9'}
a0, b0 = RANGES[PART]
LINES, cur, n = [], 'o', 0
for raw in SCRIPT[a0 - 1:b0]:
    s = raw.strip()
    if not s:
        continue
    m = re.match(r'^(脈ありサイン|通説の否定|第\d章|結び)　', s)
    if m:
        cid = CARD[m.group(1)]
        if LINES:
            LINES[-1] = (LINES[-1][0], LINES[-1][1], 1.0)
        if PART == 'A' and cid == 'c0':  # 冒頭の後にタイトルカード
            LINES[-1] = (LINES[-1][0], LINES[-1][1], 0.6)
            LINES.append(('#title', '', 7.0))
        LINES.append(('#' + cid, '', 3.2)); cur = cid[1]; n = 0
        continue
    s = re.sub(r'^冒頭　', '', s)  # 2026-12-14 社長「冒頭の2文字をカット」：見出しの「冒頭」を読み上げない
    gap = 0.6 if len(s) <= 14 else 0.42
    n += 1
    LINES.append((f'{cur}{n:02d}', s, gap))
if PART == 'D':
    LINES.append(('#end', '', 3.5))
else:
    LINES[-1] = (LINES[-1][0], LINES[-1][1], 2.0)

READ = [('「', ''), ('」', ''), ('〇〇さん', 'まるまるさん'), ('1ミリ', 'いちミリ'), ('1軒', 'いっけん'), ('NG', 'エヌジー'), ('OK', 'オーケー'),
        ('好き避け', 'すきさけ'), ('何ヶ月', 'なんかげつ'), ('秒で', 'びょうで'), ('男1人', 'おとこひとり'),
        ('40代・50代', 'よんじゅうだい、ごじゅうだい'), ('20代後半', 'にじゅうだいこうはん'), ('30代前半', 'さんじゅうだいぜんはん'), ('30代後半', 'さんじゅうだいこうはん'),
        ('40代', 'よんじゅうだい'), ('50代', 'ごじゅうだい'),
        ('1つ目', 'ひとつめ'), ('2つ目', 'ふたつめ'), ('3つ目', 'みっつめ'), ('1つ', 'ひとつ'), ('2つ', 'ふたつ'), ('3つ', 'みっつ'), ('4つ', 'よっつ'),
        ('1人', 'ひとり'), ('2人', 'ふたり'), ('1回', 'いっかい'), ('2回', 'にかい'), ('3回', 'さんかい'), ('1年', 'いちねん'),
        ('第1段階', 'だいいちだんかい'), ('第2段階', 'だいにだんかい'), ('第3段階', 'だいさんだんかい'), ('第4段階', 'だいよんだんかい'), ('1時間半', 'いちじかんはん')]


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
    tmp = OUT / f'_p18{PART}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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
        if len(p) <= maxlen + 2:
            return [p]
        cands = []
        for i in range(4, len(p) - 3):
            prev, nxt = p[i - 1], p[i]
            ok = nxt == '「' or prev == '」' or (prev in 'のをにがはでともへ' and nxt not in '、。」をにがはでともの')
            inside = p[:i].count('「') > p[:i].count('」')
            if ok and not inside:
                cands.append(i)
        cut = min(cands, key=lambda i: abs(i - len(p) / 2)) if cands else len(p) // 2  # 候補なしは稀（下で確認）
        return split(p[:cut]) + split(p[cut:])
    # 2026-12-13 社長「「」自体は消さないでください。改行して不自然に切れてしまうのが問題です」：
    # かぎ括弧の台詞は1つの塊として扱い、1行に収まる長さ（maxlen+4字まで）なら途中で切らない。
    # 収まらない長い台詞だけ、台詞の中の読点・？・空白の後で切る。語の途中（「時｜短」など）では切らない
    def clauses(p):
        return [c for c in re.findall(r'[^、。？ ]*[、。？ ]?', p) if c]
    units, i = [], 0
    while i < len(text):
        if text[i] == '「' and '」' in text[i:]:
            j = text.index('」', i) + 1
            q = text[i:j]
            if len(q) <= maxlen + 4:
                units.append(q)
            else:
                pieces = []
                for c in clauses(q):
                    pieces += split(c)
                if len(pieces) > 1 and pieces[-1] == '」':  # 「？」の後の閉じ括弧だけが残ると「「」と…」になるので前へ付ける
                    last = pieces.pop(); pieces[-1] += last
                units.append('\x00' + pieces[0]); units += pieces[1:]  # 長い台詞は前の文とつなげず、行頭から始める
            i = j
        else:
            j = text.find('「', i)
            j = len(text) if j < 0 else j
            for c in clauses(text[i:j]):
                units += split(c)
            i = j
    def tail_at(cur):
        # 行が溢れるとき、行の中の最後の読点・句点（台詞の外）で切って、残りを次の行へ回す位置
        depth, k = max(cur.count('」') - cur.count('「'), 0), -1  # 前の行から続く台詞の中は、閉じ括弧までを台詞の中として数える
        for n, ch in enumerate(cur[:-1]):
            depth += (ch == '「') - (ch == '」')
            if depth == 0 and ch in '、。？':
                k = n + 1
        return k
    chunks, cur = [], ''
    for c in units:
        force = c.startswith('\x00'); c = c.lstrip('\x00')
        if cur and (force or len(cur + c) > maxlen + (4 if cur.endswith('」') else 0)):
            k = -1 if force else tail_at(cur)
            if k > 0 and len(cur[k:] + c) <= maxlen:
                chunks.append(cur[:k]); cur = cur[k:] + c
            else:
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
    # 2026-12-14 修正：文の途中の「。」でも VOICEVOX は間（pause_mora）を入れるので、句点も数える。
    # 数が合わないとき（読み替えで句読点が増減した行）は、ずれた時刻で切り替えないよう比例配分に戻す
    marks = [i + 1 for i, ch in enumerate(text) if ch in '、？！。' and i + 1 < len(text)]
    pt = dict(zip(marks, pauses)) if pauses and len(pauses) == len(marks) else {}
    if pauses and len(pauses) != len(marks): print('間の数が合わない（比例配分）:', text[:24], len(pauses), len(marks), file=sys.stderr)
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
    # 台詞が2行にまたがるときは、各行でかぎ括弧を閉じ直す（画面では括弧を消して、中の文字を色で強調する）
    op = False
    for x in res:
        tx = ('「' if op else '') + x['text']
        d = tx.count('「') - tx.count('」')
        op = d > 0
        x['text'] = tx + ('」' if op else '')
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


def calm(bpm, prog):
    """第4章用（2026-12-11 社長「第4章で使用されているBGMがうるさいので曲を新しく作って欲しい」）：
    ずっと鳴り続ける弦と毎拍のベルをやめ、ナイロンギターの静かな分散和音を2拍ごとに置く。
    パッドはごく薄く、ベースは小節の頭だけ。4小節ごとに1歩前へ進むような上行の2音を足す"""
    def f(sec):
        s = B.Song(bpm); s.prog(0, NYLON); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.EPIANO)
        beats = sec * bpm / 60; bar = 0
        while bar * 4 < beats:
            at = bar * 4; r, k = prog[bar % len(prog)]; c = B.chord(r, k, 4)
            for j, p in enumerate([c[0], c[1], c[2], c[1]]): s.note(0, p, at + j, 0.9, 20 if j else 24)
            for p in c[:3]: s.note(1, p - 12, at, 4, 12)
            s.note(2, 12 * 2 + B.N[r], at, 1.6, 36)
            if bar % 4 == 3: s.note(3, c[2] + 12, at + 2.5, 0.6, 18); s.note(3, c[0] + 24, at + 3, 0.9, 18)
            bar += 1
        return s
    return f


def opening(sec, title_s):
    """冒頭：夜のバー（Bm 系の低いパルスとエレピ）。タイトルで和音が開き、タイトルの中で消える"""
    s = B.Song(84); s.prog(0, B.EPIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.SYNBASS); s.prog(3, B.CELESTA); s.prog(4, B.SLOWSTR)
    beats = sec * 84 / 60; tb = title_s * 84 / 60
    prog = [('A', 'm7'), ('F', 'M7'), ('D', 'm7'), ('E', 'sus')]; bar = 0
    while bar * 4 < tb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, 4, 44)
        for i in range(4): s.note(0, c[i % len(c)] + 12, at + i, 0.5, 32)
        root = 12 * 2 + B.N[r]
        s.note(2, root, at, 0.6, 66); s.note(2, root, at + 2, 0.6, 58)
        if bar % 2 == 1: s.note(3, 95, at + 3, 0.2, 34); s.note(3, 90, at + 3.25, 0.3, 30)
        bar += 1
    for p in B.chord('C', 'add9', 4) + [48]:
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


VIBES, NYLON = 11, 24
MUSIC = {  # 018：夜、2人きりの帰り道の温度（エレピ・ナイロンギター・ビブラフォン）。放置の段階は影のある短調、第4章で明るく開く
    'c0': arp(86, [('A', 'm7'), ('F', 'M7'), ('C', 'M'), ('G', 'sus')], B.EPIANO, 5, 26, [(0, 52), (1.5, 38), (2, 48)]),
    'c1': calm(74, [('D', 'm7'), ('Bb', 'M7'), ('G', 'm7'), ('A', 'sus')]),
    'c2': arp(90, [('E', 'm7'), ('C', 'M7'), ('G', 'M'), ('D', 'sus')], NYLON, 5, 28, [(0, 54), (1, 38), (2, 50), (3, 38)], 91),
    'c3': arp(94, [('D', 'M7'), ('B', 'm7'), ('G', 'M7'), ('A', 'sus')], B.EPIANO, 5, 26, [(0, 54), (1.5, 40), (2, 50)], 93),
    'c4': arp(98, [('G', 'M7'), ('E', 'm7'), ('C', 'M7'), ('D', 'sus')], VIBES, 5, 28, [(0, 54), (1, 40), (2, 50)], 95),
}


# ---------- 2026-12-14 社長「BGMを全部変更して」：v2。ハープとピアノの静かな音色に全部入れ替え、調・速さ・型も変える ----------
def harp_sec(bpm, prog, bell=None):
    """ハープの分散和音（上行して戻る8分）＋ごく薄いパッド。ベースは小節の頭だけ"""
    def f(sec):
        s = B.Song(bpm); s.prog(0, B.HARP); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA)
        beats = sec * bpm / 60; bar = 0
        while bar * 4 < beats:
            at = bar * 4; r, k = prog[bar % len(prog)]; c = B.chord(r, k, 4)
            seq = [c[0], c[1], c[2], c[0] + 12, c[2] + 12 if len(c) < 4 else c[3] + 12, c[0] + 12, c[2], c[1]]
            for i, p in enumerate(seq): s.note(0, p, at + i * 0.5, 0.9, 20 + (5 if i == 0 else 0))
            for p in c[:3]: s.note(1, p - 12, at, 4, 10)
            s.note(2, 12 * 2 + B.N[r], at, 2.5, 34)
            if bell and bar % 4 == 3: s.note(3, bell, at + 3, 0.6, 16)
            bar += 1
        return s
    return f


def piano_sec(bpm, prog, low=False):
    """ピアノの2音だけを2拍ごとに置く静かな型＋弦のロングトーン（影のある場面）"""
    def f(sec):
        s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.SLOWSTR); s.prog(2, B.FINGBASS)
        beats = sec * bpm / 60; bar = 0
        while bar * 4 < beats:
            at = bar * 4; r, k = prog[bar % len(prog)]; c = B.chord(r, k, 3 if low else 4)
            s.note(0, c[0] + 12, at, 1.8, 24); s.note(0, c[2] + 12, at + 0.02, 1.8, 20)
            s.note(0, c[1] + 12, at + 2, 1.8, 18); s.note(0, (c[3] if len(c) > 3 else c[0] + 12) + 12, at + 3, 0.9, 15)
            for p in c[:3]: s.note(1, p, at, 4, 14)
            s.note(2, 12 * 2 + B.N[r], at, 3.6, 30)
            bar += 1
        return s
    return f


def opening2(sec, title_s):
    """冒頭 v2：ピアノの単音が1拍ごとに落ちる静かな不安（D短調）。タイトルでハープのグリッサンドと F の和音に開く"""
    bpm = 76; s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.HARP); s.prog(4, B.SLOWSTR)
    beats = sec * bpm / 60; tb = title_s * bpm / 60
    prog = [('D', 'm7'), ('Bb', 'M7'), ('G', 'm7'), ('A', 'sus')]; bar = 0
    while bar * 4 < tb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for i, p in enumerate([c[0] + 12, c[2] + 12, c[1] + 12, c[2] + 12]): s.note(0, p, at + i, 0.9, 22 if i else 26)
        for p in c[:3]: s.note(1, p - 12, at, 4, 16)
        s.note(2, 12 * 2 + B.N[r], at, 3.5, 34)
        bar += 1
    for i, p in enumerate(B.chord('F', 'add9', 4) + [p + 12 for p in B.chord('F', 'add9', 4)]):
        s.note(3, p, tb - 0.9 + i * 0.11, 2.5, 34)
    for p in B.chord('F', 'add9', 4):
        s.note(4, p, tb, beats - tb, 40)
    s.ramp(4, 11, 30, 100, tb, 1.5)
    s.note(2, 12 * 2 + B.N['F'], tb, beats - tb, 40)
    return s


def finale2(sec, resolve_at):
    """結び v2：ハープの分散和音が少しずつ厚くなり、エンドカードの頭で G の和音に解決"""
    bpm = 70; s = B.Song(bpm); s.prog(0, B.HARP); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS); s.prog(3, B.PIANO)
    beats = sec * bpm / 60; rb = resolve_at * bpm / 60
    prog = [('E', 'm7'), ('C', 'M7'), ('G', 'M'), ('D', 'sus')]; bar = 0
    while (bar + 1) * 4 <= rb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        grow = min(1.0, at / max(rb, 1))
        for i, p in enumerate([c[0], c[1], c[2], c[0] + 12, c[2], c[1]]): s.note(0, p + 12, at + i * (4 / 6), 1.0, int(20 + 10 * grow))
        if grow > 0.4:
            for p in c[:3]: s.note(1, p + 12, at, 4, int(12 + 18 * grow))
        s.note(2, 12 * 2 + B.N[r], at, 3.8, int(30 + 12 * grow))
        bar += 1
    at = bar * 4
    if at < rb:
        for p in B.chord('D', 'M', 5): s.note(1, p, at, rb - at, 30)
    for p in B.chord('G', 'add9', 4):
        s.note(1, p + 12, rb, beats - rb, 40); s.note(3, p + 12, rb, 3, 34)
    s.note(2, 12 * 2 + B.N['G'], rb, beats - rb, 42)
    return s


MUSIC = {  # 018 v2：ハープ＝2人の間の空気、ピアノ＝ひとりで考え込む時間。第4章は長調のハープで前へ進む
    'c0': harp_sec(80, [('F', 'M7'), ('D', 'm7'), ('Bb', 'M7'), ('C', 'sus')], 96),
    'c1': piano_sec(66, [('C', 'm7'), ('Ab', 'M7'), ('F', 'm7'), ('G', 'sus')], low=True),
    'c2': piano_sec(72, [('A', 'm7'), ('F', 'M7'), ('D', 'm7'), ('E', 'sus')]),
    'c3': harp_sec(84, [('Bb', 'M7'), ('G', 'm7'), ('Eb', 'M7'), ('F', 'sus')], 94),
    'c4': harp_sec(88, [('Eb', 'M7'), ('C', 'm7'), ('Ab', 'M7'), ('Bb', 'sus')], 99),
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
    op = B.play(opening2(ti['end'] + 1.5, ti['start'] - 0.15), ti['end'], SR)
    fade = np.ones(len(op)); f0 = int((ti['end'] - 3.0) * SR); f1 = int((ti['end'] - 0.3) * SR)
    fade[f0:f1] = np.linspace(1, 0, f1 - f0) ** 1.6; fade[f1:] = 0
    music[:len(op)] += op * fade[:, None]
bounds = [L[c]['start'] for c in cards] + [dur]
for i, c in enumerate(cards):
    a, b = bounds[i], bounds[i + 1]
    if c == 'c9':
        res = L['end']['start'] - a
        x = B.play(finale2(dur - a + 1, res), dur - a, SR); tt = np.arange(len(x)) / SR
        x *= (np.clip(tt / 1.2, 0, 1) * np.clip((dur - a - tt) / 2.5, 0, 1) ** 1.3)[:, None]
    else:
        x = play_section(MUSIC[c], a, b)
    i0 = int(a * SR); m = min(len(x), len(music) - i0); music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
BGM_GAIN = 0.6  # 015 で社長が決めた音量（2026-12-11「0.6倍にして」）を引き継ぐ（012 と同じ）
music = music * BGM_GAIN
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
# 今回の工夫（音）：スマホ画面の場面に自作の効果音（スワイプ＝帯域を絞ったノイズの掃引、削除＝下がる短い電子音）。語の位置に合わせて鳴らす
def swipe_fx():
    n = int(0.28 * SR); tt = np.arange(n) / SR
    nz = np.random.default_rng(10).standard_normal(n)
    from scipy.signal import butter, sosfilt
    out = np.zeros(n)
    for i, f in enumerate(np.linspace(900, 4200, 8)):
        a, b = i * n // 8, (i + 1) * n // 8
        sos = butter(2, [f * 0.7, f * 1.3], 'bandpass', fs=SR, output='sos'); out[a:b] = sosfilt(sos, nz)[a:b]
    return out * np.sin(np.pi * tt / tt[-1]) ** 2 * 0.35
def delete_fx():
    n = int(0.22 * SR); tt = np.arange(n) / SR
    f = np.linspace(880, 330, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-tt * 14) * 0.3
# 018 の工夫（音）①：心拍の同期。ずれて鳴っていた2つの心音（ドクン）が、行の間に少しずつ重なって1つに揃う
def heart(n_beats, bpm, start_off):
    beat = 60 / bpm; n = int((n_beats * beat + 0.6) * SR); out = np.zeros(n)
    def lub(f0, dur, amp):
        m = int(dur * SR); tt = np.arange(m) / SR
        return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f0 * 0.6, m)) / SR) * np.exp(-tt * 18) * amp
    for side, off0 in ((0, 0.0), (1, start_off)):
        for b in range(n_beats):
            off = off0 * max(0.0, 1 - b / (n_beats - 2))  # 2つ目の心音のずれが最後の2拍で0になる
            for d, f0, a in ((0.0, 62, 1.0), (0.17, 55, 0.7)):
                i0 = int((b * beat + off + d) * SR); x = lub(f0, 0.16, a); m = min(len(x), n - i0)
                if m > 0: out[i0:i0 + m] += x[:m] * (0.75 if side else 1.0)
    return np.stack([out, out], 1)
fx_used = []
for l in tl:
    if l['text'].startswith('心拍と、手の汗のリズムでした'):
        hb = heart(7, 66, 0.33); hb = hb / max(np.abs(hb).max(), 1e-9) * np.abs(voice).max() * 0.32
        i0 = int((l['start'] - 0.3) * SR); m = min(len(hb), len(mix) - i0)
        if m > 0: mix[i0:i0 + m] += hb[:m]; fx_used.append((l['id'], 'heart', round(l['start'], 2)))
# 018 の工夫（音）②：第4章の4つの段階。段ごとに1音ずつ上がるチャイム（語の位置で鳴らす）
def step_chime(freq):
    n = int(0.9 * SR); tt = np.arange(n) / SR
    x = (np.sin(2 * np.pi * freq * tt) + 0.35 * np.sin(4 * np.pi * freq * tt) + 0.12 * np.sin(6 * np.pi * freq * tt)) * np.exp(-tt * 4.2) * np.clip(tt / 0.006, 0, 1)
    return np.stack([x, x], 1)
STEPS = [('第1段階は', 587.3), ('第2段階は', 659.3), ('第3段階は', 784.0), ('第4段階は', 987.8)]
for l in tl:
    for k, fq in STEPS:
        if l['text'].startswith(k):
            at = l['start'] + (l['end'] - l['start']) * len(k) / len(l['text']) - 0.05
            x = step_chime(fq) * np.abs(voice).max() * 0.2; i0 = int(at * SR); m = min(len(x), len(mix) - i0)
            if m > 0: mix[i0:i0 + m] += x[:m]; fx_used.append((l['id'], k, round(at, 2)))
FX = []
fxs = {}
for l in tl:
    if not l['text']: continue
    for k, _ in FX:
        j = l['text'].find(k)
        if j < 0: continue
        at = l['start'] + (l['end'] - l['start']) * (j + len(k)) / len(l['text'])
        x = fxs[k]; i0 = int(at * SR); m = min(len(x), len(mix) - i0)
        if m > 0: mix[i0:i0 + m] += x[:m, None]; fx_used.append((l['id'], k, round(at, 2)))
        break
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / f'_mix{PART}.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / f'part{PART}.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2)); print('fx', fx_used)
for l in tl:
    if l['id'][0] != '#' and not l['text']: print(l['id'], l['start'])
print([ (l['id'], l['start']) for l in tl if not l['text']])
