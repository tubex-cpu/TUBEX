"""rikutsu-026「承認欲求の最終解答」（社長作の長尺台本 2026-12-18）のナレーション・音楽・効果音・時間割。
社長 2026-12-18「この企画はチャンネルの命運を左右する超大作にしたい」「大型テレビで視聴することを前提として…圧倒的なクオリティ」
「ナレーションは誤字、誤読、ときおり早口や滑舌が悪くならないよう細心の注意をして」「まずは冒頭1分から制作して」。
声：VOICEVOX:雀松朱司（speaker 52）。022 の 1.34 から 1.22 へ落とし、抑揚を少し付けた（早口を避け、重みのある語りに）。
読み：全行を audio_query の kana で確認し、誤読は READ で直す（台本の文面は変えない）。
文の途中の「。」で区切って、言い切りの後に長めの間（SPLIT）を置く。
使い方: python3 narration.py O   （O＝序章の冒頭〜タイトル）"""
import hashlib, json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

PART = sys.argv[1]
OUT = ROOT / 'video/public/episodes/rikutsu-026'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.22, 48000
MINPAUSE = 0.36
SCRIPT = [s.strip() for s in (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')]
CACHE = Path('/tmp/claude-0/rikutsu026_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)

READ = [('労わ', 'いたわ'), ('＝', 'イコール'), ('ある「あるもの」を', 'ある、あるものを'), ('（笑）', ''), ('（', '、'), ('）', '、'), ('」「', '、'), ('「', ''), ('」', ''), ('『', ''), ('』', ''), ('……', ''), ('可愛いね', 'かわいいね'), ('いい人止まり', 'いいひとどまり'), ('いい人', 'いいひと'), ('他の', 'ほかの'), ('微調整', 'びちょうせい'), ('間を置いて', 'まをおいて'), ('表の顔', 'おもてのかお'), ('相手止まり', 'あいてどまり'), ('＋', '、'), ('ハッとした章', 'はっとしたしょう'), ('書き換わりました', 'かきかわりました'),
        ('マッチングアプリを開けば', 'マッチングアプリをひらけば'), ('優男', 'ヤサオ'), ('LINE', 'ライン'), ('〇〇', 'まるまる'), ('一番力が', 'いちばんちからが'), ('一番', 'いちばん'), ('一発', 'いっぱつ'), ('大食い', 'おおぐい'), ('人工甘味料', 'じんこうかんみりょう'), ('辛かった', 'つらかった'), ('何のつもり', 'なんのつもり'), ('チーン、', ''), ('チーン', '')]
def _query(t):
    q = urllib.parse.urlencode({'text': t, 'speaker': SPEAKER})
    return json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))


def reading(text):
    t = text
    for a, b in sorted(READ, key=lambda r: -len(r[0])):
        t = t.replace(a, b)
    return t


def vv(text):
    """音声と、文の中の「間」（読点・句点などの pause_mora）の終わりの時刻（秒）を返す"""
    t = reading(text)
    key = CACHE / hashlib.sha1(f'{SPEAKER}|{SPEED}|{MINPAUSE}|{t}'.encode()).hexdigest()
    if key.with_suffix('.npy').exists():
        return np.load(key.with_suffix('.npy')), json.load(open(key.with_suffix('.json')))
    aq = _query(t)
    for ap in aq['accent_phrases']:
        if ap.get('pause_mora'):
            ap['pause_mora']['vowel_length'] = max(ap['pause_mora']['vowel_length'], MINPAUSE)
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.12)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / f'_p26{PART}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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


def _moras(t):
    """読み（reading 済み）の文の、モーラごとの開始時刻（speedScale 前の秒）と全体の長さ"""
    key = CACHE / ('m_' + hashlib.sha1(f'{SPEAKER}|{MINPAUSE}|{t}'.encode()).hexdigest() + '.json')
    if key.exists():
        return json.load(open(key))
    aq = _query(t)
    tt, st = 0.05, []
    for ap in aq['accent_phrases']:
        for m in ap['moras']:
            st.append(tt); tt += (m.get('consonant_length') or 0) + m['vowel_length']
        if ap.get('pause_mora'):
            tt += max(ap['pause_mora']['vowel_length'], MINPAUSE)
    r = {'st': st, 'tot': tt + 0.08}
    json.dump(r, open(key, 'w')); return r


def _nmora(t):
    key = CACHE / ('n_' + hashlib.sha1(f'{SPEAKER}|{t}'.encode()).hexdigest() + '.json')
    if key.exists():
        return json.load(open(key))
    aq = _query(t)
    n = sum(len(ap['moras']) for ap in aq['accent_phrases'])
    json.dump(n, open(key, 'w')); return n


def mora_cut(text, prefix_len, dur):
    """text の先頭 prefix_len 字までを読み終え、次の語を読み始める時刻（行の頭からの秒）。
    2026-12-17 社長「ナレーションと字幕のタイミングがズレています」：読点の数ではなく、読みのモーラ数で合わせる"""
    full = _moras(reading(text))
    pre = text[:prefix_len].replace('「', '').replace('」', '').replace('"', '')
    n = _nmora(reading(pre))
    k = dur / full['tot']
    if n >= len(full['st']):
        return dur
    return full['st'][n] * k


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
    ends, pos = [], 0
    for c in merged:
        pos += len(c); ends.append(pos)
    res, t, last = [], start, start
    for n, c in enumerate(merged):
        e = end if n == len(merged) - 1 else start + mora_cut(text, ends[n], end - start)
        e = min(max(e, t + 0.3), end)
        res.append({'text': c.rstrip('。'), 'start': round(t, 3), 'end': round(e, 3)}); t = e
    # 台詞が2行にまたがるときは、各行でかぎ括弧を閉じ直す（画面では括弧を消して、中の文字を色で強調する）
    op = False
    for x in res:
        tx = ('「' if op else '') + x['text']
        d = tx.count('「') - tx.count('」')
        op = d > 0
        x['text'] = tx + ('」' if op else '')
    return res




# 効果音のきっかけ：(行ID, 語（空なら行頭）, 種類, 音量)。映像の場面の切り替えに合わせて章ごとに置く
CUES = {'3': [('c040', '', 'chin', 0.7)]}
try:
    from cues26 import CUES
except ImportError:
    pass

# ---------------------------------------------------------------- 区間
# 全編（社長 2026-12-18「全編制作に進んで」）：O＝序章の冒頭〜タイトル、P＝序章の残り、1〜6＝各章、E＝終章。
# 章の頭には章題の場面（#chap）を置く。行の ID は 区間の頭文字＋連番（O＝o、P＝p、1＝a … 6＝f、E＝g）。
HEADS = [i for i, s in enumerate(SCRIPT) if re.match(r'^(序章|第\d章|終章) ', s)] + [len(SCRIPT)]
def chap(k):
    return HEADS[k] + 1, HEADS[k + 1]
SPLIT, GAPS = {}, {}
PREFIX = {'O': 'o', 'P': 'p', '1': 'a', '2': 'b', '3': 'c', '4': 'd', '5': 'e', '6': 'f', 'E': 'g'}[PART]
CHAPCARD = 0.0
if PART == 'O':
    a0 = SCRIPT.index('承認欲求。現代人の麻薬です。')
    b0 = [i for i, s in enumerate(SCRIPT) if s.endswith('「その他大勢のフォルダ」へ押し込まれているんです。')][0] + 1
    COLD = 6.2  # 声の前のコールドオープン（通知が鳴り続ける暗闇）
    # 文の途中の「。」で切って、言い切りの後に置く間（秒）
    SPLIT = {'承認欲求。現代人の麻薬です。': [('承認欲求。', 1.05), ('現代人の麻薬です。', None)]}
    GAPS = {'なぜか。': 1.15, '答えはシンプルです。': 0.95, '承認欲求。現代人の麻薬です。': 1.35, '実際、今の恋愛市場では、これまでの常識がひっくり返るような逆転が起きています。': 0.95}
elif PART == 'P':
    a0 = [i for i, s in enumerate(SCRIPT) if s.endswith('「その他大勢のフォルダ」へ押し込まれているんです。')][0] + 1
    b0 = HEADS[1]
    COLD = 0.8
else:
    k = {'1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, 'E': 7}[PART]
    a0, b0 = chap(k)
    CHAPCARD = 5.2  # 章題の場面（声なし）
    if PART == '3':
        GAPS = {'「……無理。エネルギーの無駄。めんどくさいから、もう連絡しなくていいや」': 1.7}  # 次の「チーン」の効果音を置く間
    COLD = 0.6
CHAPTITLE = SCRIPT[HEADS[{'1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, 'E': 7}[PART]]] if CHAPCARD else ''
# 1行が長い段落は、文ごとの間を VOICEVOX の句点の間に任せる。段落の後は少し長めに置く
LINES, n = [], 0
if CHAPCARD:
    LINES.append(('#chap', '', CHAPCARD))
for s in SCRIPT[a0:b0]:
    if not s: continue
    n += 1; sid = f'{PREFIX}{n:02d}' if PART in 'OP' else f'{PREFIX}{n:03d}'
    for j, (seg, g) in enumerate(SPLIT.get(s, [(s, None)])):
        gap = g if g is not None else GAPS.get(s, 0.85 if len(s) <= 20 else 0.7)
        LINES.append((sid if j == 0 else f'{sid}{"abcdef"[j]}', seg, gap))
if PART == 'O':
    LINES.append(('#title', '', 9.0))
else:
    LINES.append(('#end', '', 1.6))

t, tl, sb, pcm = COLD, [], [], [np.zeros(int(COLD * SR))]
for sid, text, gap in LINES:
    if sid.startswith('#'):
        tl.append({'id': sid[1:], 'text': '', 'start': round(t, 3), 'end': round(t + gap, 3)})
        pcm.append(np.zeros(int(gap * SR))); t += gap; continue
    x, ps = vv(text)
    d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    sb += subs(text, t, t + d, pauses=ps)
    pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR
L = {l['id']: l for l in tl}
rng = np.random.default_rng(26)


# ---------------------------------------------------------------- 効果音（すべて自作の合成音）
def tt_(sec): return np.arange(int(sec * SR)) / SR
def st(x, pan=0.0): return np.stack([x * (1 - max(pan, 0)), x * (1 + min(pan, 0))], 1)
def lp(x, a):
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x): acc += a * (v - acc); y[i] = acc
    return y
def ping(f1=1318.5, f2=1760.0):
    tt = tt_(0.6); t2 = np.clip(tt - 0.07, 0, None)
    return 0.5 * np.sin(2 * np.pi * f1 * tt) * np.exp(-tt * 18) * (tt < 0.07 + 0.15) + 0.55 * np.sin(2 * np.pi * f2 * t2) * np.exp(-t2 * 8) * (tt > 0.07)
def boom(sec=3.2, f0=58, f1=31):
    tt = tt_(sec); f = f1 + (f0 - f1) * np.exp(-tt * 2.2)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.15)
    nz = lp(rng.standard_normal(len(tt)), 0.03) * np.exp(-tt * 3.5) * 2.2
    return np.tanh((x + nz) * 1.6) * 0.8
def whoosh(sec=0.9, up=True):
    tt = tt_(sec); env = np.sin(np.pi * np.clip(tt / sec, 0, 1)) ** 2
    nz = rng.standard_normal(len(tt)); a = (0.02 + 0.25 * (tt / sec if up else 1 - tt / sec))
    y = np.empty_like(nz); acc = 0.0
    for i, v in enumerate(nz): acc += a[i] * (v - acc); y[i] = acc
    return y * env * 1.4
def riser(sec=3.0):
    tt = tt_(sec); u = tt / sec
    tone = sum(np.sin(2 * np.pi * np.cumsum(110 * k * (1 + 1.5 * u ** 2)) / SR) / k for k in (1, 2, 3))
    nz = rng.standard_normal(len(tt)) * 0.25
    return (tone * 0.25 + nz * u) * u ** 2.2
def heartbeat():
    tt = tt_(0.9)
    b = lambda d: np.sin(2 * np.pi * 52 * np.clip(tt - d, 0, None)) * np.exp(-np.clip(tt - d, 0, None) * 16) * (tt >= d)
    return (b(0) + 0.7 * b(0.24)) * 0.9
def glass():
    tt = tt_(1.8)
    return sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in ((2093, 3.0), (3136, 4.2), (4186, 5.5), (5274, 7))) * 0.22 * (1 - np.exp(-tt * 400))
def chin():
    # 仏壇のおりん：「チーン」（社長 2026-12-18「チーンは効果音を鳴らして読み上げないで」）
    tt = tt_(3.2)
    return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, a, d in ((1046.5, 1.0, 1.1), (2637, 0.45, 2.2), (4186, 0.22, 3.5), (1052, 0.6, 1.0))) * 0.35 * (1 - np.exp(-tt * 600))
def stamp():
    tt = tt_(0.5)
    return np.tanh((np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 14) + rng.standard_normal(len(tt)) * np.exp(-tt * 60) * 0.6) * 2) * 0.8

FX = np.zeros((int(dur * SR) + SR * 4, 2))
def put(x, at, g=1.0, pan=0.0):
    if x.ndim == 1: x = st(x, pan)
    i0 = int(at * SR); m = min(len(x), len(FX) - i0); FX[i0:i0 + m] += x[:m] * g

def kw(id, w, after=False):
    l = L[id]; j = l['text'].find(w)
    if j < 0: raise SystemExit(f'{id} {w}')
    return l['start'] + (l['end'] - l['start']) * (j + (len(w) if after else 0)) / len(l['text'])

score_hits = []
if PART == 'O':
    # コールドオープン：通知がだんだん速く、重なっていく（0.6s→0.07s 間隔）。最後に無音
    at, gap, k = 0.6, 0.62, 0
    while at < COLD - 1.0:
        f = 1318.5 * (2 ** (rng.integers(-3, 4) / 12))
        put(ping(f, f * 1.335), at, 0.16 + 0.1 * min(1, at / COLD), pan=float(rng.uniform(-0.7, 0.7)))
        at += gap; gap = max(0.06, gap * 0.86); k += 1
    put(riser(COLD - 1.6), 0.6, 0.35)
    put(boom(), L['o01']['start'] - 0.05, 0.9)                 # 「承認欲求。」の頭に低い一撃
    put(heartbeat(), L['o01b']['start'] - 0.3, 0.55)
    put(heartbeat(), L['o03']['end'] - 0.2, 0.45)
    put(glass(), kw('o04', 'いい人止まり'), 0.35)
    put(stamp(), kw('o04', '切り捨て'), 0.6)
    put(boom(2.6, 46, 28), L['o06']['start'] - 0.02, 0.7)   # 「なぜか。」
    put(riser(2.0), L['o07']['end'] - 1.6, 0.25)
    put(boom(2.2, 64, 36), kw('o08', '腐って'), 0.55)
    put(stamp(), kw('o10', '押し込まれ'), 0.45)
    put(riser(2.6), L['title']['start'] - 2.45, 0.42)
    put(boom(4.5, 52, 26), L['title']['start'], 1.0)          # タイトルの一撃
    put(glass(), L['title']['start'] + 0.15, 0.3)

else:
    if 'chap' in L:
        a = L['chap']['start']
        # 章題の場面は控えめに（社長 2026-12-18「各章のオープニングの音楽がうるさすぎ」）
        put(riser(1.6), max(0, a - 0.2), 0.06)
        put(boom(3.8, 50, 26), a + 1.2, 0.16)
        put(glass(), a + 1.35, 0.06)
    # 場面の切り替え（film/ch*.json）に合わせて：横に流れるカット＝風切り音、暗転＝低い一撃、強調テロップ＝重い一撃（ガラスの演出には割れる音）
    fj = HERE / 'film' / f'ch{PART}.json'
    if fj.exists():
        fd = json.load(open(fj, encoding='utf-8'))
        def spec(v):
            i, _, w = v.partition(':')
            return kw(i, w) if w else L[i]['start']
        # 場面の切り替えごとの効果音は入れない（社長 2026-12-18「シーンが変わるところで毎回の効果音がいらない」）
        for x in fd['tels']:
            at = spec(x['at']) - 0.1
            put(boom(2.2, 60, 32), at, 0.45)
            if x.get('fx') == 'glass': put(glass(), at + 0.25, 0.3); put(stamp(), at + 0.3, 0.4)
            if x.get('fx') == 'dust': put(riser(1.2), at - 1.0, 0.15)
    for (lid, w, kind, g) in CUES.get(PART, []):
        at = kw(lid, w) if w else L[lid]['start']
        x = {'boom': lambda: boom(2.4, 58, 30), 'whoosh': lambda: whoosh(0.9), 'whoosh2': lambda: whoosh(0.9, False), 'heart': heartbeat,
             'glass': glass, 'chin': chin, 'stamp': stamp, 'riser': lambda: riser(1.8), 'ping': lambda: ping(1318.5, 1760)}[kind]()
        put(x, at - (0.45 if kind.startswith('whoosh') else 1.6 if kind == 'riser' else 1.1 if kind == 'chin' else 0.02), g)


# ---------------------------------------------------------------- 音楽（自作 MIDI・FluidR3_GM〈MIT〉）
def score_open(sec, t_title):
    """序章：D 短調。低いパッドとチェロのドローン → 「実際」から心拍のキックとピアノの2音モチーフ → 「なぜか。」で止める →
    「答えは」から弦の刻みが上がり続け、タイトルで合唱とティンパニが D の和音で開く"""
    bpm = 60; s = B.Song(bpm)
    for ch, p in enumerate([B.SYNTHPAD, B.SLOWSTR, B.PIANO, B.STRINGS, B.SYNBASS, B.CHOIR, B.TIMP, B.CELESTA]): s.prog(ch, p)
    sp = lambda x: x * bpm / 60
    o03, o06, o07 = sp(L['o03']['start']), sp(L['o06']['start']), sp(L['o07']['start'])
    tb = sp(t_title)
    prog = [('D', 'm'), ('Bb', 'M'), ('G', 'm'), ('A', 'sus')]
    # ドローン（声の頭から）
    for p in (38, 45, 50): s.note(0, p, sp(COLD - 0.4), o06 - sp(COLD - 0.4), 34)
    s.note(1, 38, sp(COLD - 0.4), o06 - sp(COLD - 0.4), 40)
    # ピアノのモチーフと心拍（実際〜なぜか）
    b = o03; k = 0
    while b + 4 <= o06:
        r, kd = prog[k % 4]; c = B.chord(r, kd, 3)
        s.note(2, [74, 72, 69, 65][k % 4], b, 1.8, 30); s.note(2, c[0], b, 3.8, 22)
        for p in c: s.note(0, p, b, 4, 26)
        s.note(4, 24 + B.N[r], b, 4, 44)
        s.note(9, B.KICK, b, 0.3, 50); s.note(9, B.KICK, b + 0.3, 0.3, 36); s.note(9, B.KICK, b + 2, 0.3, 46); s.note(9, B.KICK, b + 2.3, 0.3, 32)
        b += 4; k += 1
    # 答えは〜：弦の8分の刻み（だんだん速く・厚く）
    b = o07; k = 0
    while b < tb - 0.05:
        r, kd = prog[k % 4]; c = B.chord(r, kd, 4); g = min(1.0, (b - o07) / max(1, tb - o07))
        step = 0.5 if g < 0.55 else 0.25
        for i in range(int(4 / step)):
            at = b + i * step
            if at >= tb - 0.05: break
            s.note(3, c[i % 3], at, step * 0.9, int(26 + 46 * g))
        for p in c: s.note(0, p - 12, b, 4, int(24 + 20 * g)); s.note(1, p - 12, b, 4, int(20 + 34 * g))
        s.note(4, 24 + B.N[r], b, 4, int(44 + 22 * g))
        s.note(9, B.KICK, b, 0.3, int(46 + 40 * g)); s.note(9, B.KICK, b + 2, 0.3, int(40 + 40 * g))
        if g > 0.5: s.note(9, B.KICK, b + 1, 0.3, int(30 + 40 * g)); s.note(9, B.KICK, b + 3, 0.3, int(30 + 40 * g))
        b += 4; k += 1
    # タイトル：D の和音が開く
    for p in B.chord('D', 'add9', 4): s.note(3, p, tb, 8, 70); s.note(5, p, tb + 0.3, 7.5, 54)
    for p in (26, 38): s.note(4, p, tb, 8, 74)
    s.note(6, 38, tb, 3, 120); s.note(6, 38, tb + 0.12, 2, 80); s.note(9, B.CRASH, tb, 5, 80)
    s.note(7, 86, tb + 0.6, 2, 50); s.note(7, 93, tb + 0.66, 2, 44); s.note(7, 98, tb + 1.8, 2.5, 38)
    return s

# 章ごとの調・進行・速さ（暗い→明るいへ。終章は長調で開く）
PAL = {'P': ('D', [('D', 'm'), ('Bb', 'M'), ('F', 'M'), ('C', 'M')], 64),
       '1': ('E', [('E', 'm'), ('C', 'M'), ('G', 'M'), ('D', 'M')], 66),
       '2': ('A', [('A', 'm'), ('F', 'M'), ('C', 'M'), ('G', 'M')], 62),
       '3': ('F', [('F', 'M'), ('D', 'm'), ('Bb', 'M'), ('C', 'M')], 60),
       '4': ('C', [('C', 'm'), ('Ab', 'M'), ('Eb', 'M'), ('Bb', 'M')], 64),
       '5': ('B', [('B', 'm'), ('G', 'M'), ('D', 'M'), ('A', 'M')], 66),
       '6': ('G', [('G', 'm'), ('Eb', 'M'), ('Bb', 'M'), ('F', 'M')], 68),
       'E': ('D', [('D', 'M'), ('B', 'm'), ('G', 'M'), ('A', 'M')], 60)}
def score_chapter(sec):
    """章：章題で合唱とティンパニ → 低いパッドの上で、ピアノの分散和音（A）／弦の刻みと柔らかい心拍（B）／
    チェレスタとハープの粒（C）を約30秒ごとに入れ替える。語りの邪魔をしない音量で、場面が変わる所で質感が変わる"""
    key, prog, bpm = PAL[PART]
    s = B.Song(bpm)
    for ch, pg in enumerate([B.SYNTHPAD, B.SLOWSTR, B.PIANO, B.STRINGS, B.SYNBASS, B.CHOIR, B.TIMP, B.CELESTA, B.HARP]): s.prog(ch if ch < 9 else 10, pg)
    sp = lambda x: x * bpm / 60
    t0 = sp(L['chap']['start']) if 'chap' in L else 0
    tv = sp(L['chap']['end']) if 'chap' in L else 0
    end = sp(sec)
    if 'chap' in L:
        c = B.chord(prog[0][0], prog[0][1], 4)
        for p_ in c: s.note(5, p_, t0 + sp(1.2), sp(4.0), 38); s.note(1, p_ - 12, t0 + sp(1.2), sp(4.2), 36)
        s.note(6, 26 + B.N[key] + 12, t0 + sp(1.2), 3, 55)
        s.note(4, 24 + B.N[key], t0 + sp(1.2), sp(4), 42)
    b, k, sec_i = tv, 0, 0
    tex = ['A', 'B', 'C', 'B', 'A', 'C']
    while b < end - 1:
        blen = 32
        mode = tex[sec_i % len(tex)]
        for bar in range(blen // 4):
            at = b + bar * 4
            if at >= end - 1: break
            r, kd = prog[(k + bar) % 4]; c = B.chord(r, kd, 4)
            for p_ in c: s.note(0, p_ - 12, at, 4, 24)
            s.note(4, 24 + B.N[r], at, 4, 34)
            if mode == 'A':
                for i, p_ in enumerate([c[0], c[1], c[2], c[1] + 12 if len(c) > 1 else c[0], c[2], c[1], c[0] + 12, c[2]]):
                    s.note(2, p_, at + i * 0.5, 0.9, 22 + (6 if i == 0 else 0))
            elif mode == 'B':
                for i in range(8): s.note(3, c[i % 3], at + i * 0.5, 0.45, 20)
                s.note(9, B.KICK, at, 0.3, 30); s.note(9, B.KICK, at + 0.3, 0.3, 20)
            else:
                s.note(7, c[(bar) % 3] + 24, at + 0.5, 1.5, 26); s.note(8, c[0] + 12, at, 2, 22); s.note(8, c[2] + 12, at + 2, 2, 20)
        b += blen; k += blen // 4; sec_i += 1
    if PART == 'E':
        for p_ in B.chord(key, 'add9', 4): s.note(3, p_, end - sp(5), sp(5), 46); s.note(5, p_, end - sp(5), sp(5), 40)
    return s

music = np.zeros((len(FX), 2))
if PART == 'O':
    ti = L['title']['start']
    x = B.play(score_open(dur + 2, ti), dur + 1, SR)
    music[:len(x)] += x
    # 「なぜか。」の前で全部止める（0.08 秒で消す）、「答えは」から戻す
    i1, i2 = int((L['o06']['start'] - 0.12) * SR), int((L['o07']['start'] - 0.25) * SR)
    gate = np.ones(len(music)); gate[i1:i2] = 0
    ramp_n = int(0.08 * SR); gate[i1 - ramp_n:i1] = np.linspace(1, 0, ramp_n)
    music *= gate[:, None]
    e = np.ones(len(music)); tt = np.arange(len(music)) / SR
    e *= np.clip((dur - tt) / 3.5, 0, 1) ** 1.3
    music *= e[:, None]
else:
    x = B.play(score_chapter(dur + 2), dur + 1, SR)
    music[:len(x)] += x
    e = np.ones(len(music)); tt = np.arange(len(music)) / SR
    e *= np.clip(tt / 1.2, 0, 1) * np.clip((dur - tt) / 3.0, 0, 1) ** 1.3
    music *= e[:, None]
board = B.Pedalboard([B.HighpassFilter(30), B.Reverb(room_size=0.82, wet_level=0.26, dry_level=0.85), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9) * 0.62
voice2 = np.zeros(len(FX)); voice2[:len(voice)] = voice
env = np.full(len(FX), 0.26)
for l in tl:
    if not l['text']: continue
    env[max(0, int((l['start'] - 0.15) * SR)):int((l['end'] + 0.2) * SR)] = 0.1
if 'title' in L: env[int(L['title']['start'] * SR):] = 0.55
if 'chap' in L: env[int(L['chap']['start'] * SR):int(L['chap']['end'] * SR)] = 0.13
kk = int(0.25 * SR); cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - kk // 2, 0, len(env)); hi = np.clip(lo + kk, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
vmax = np.abs(voice).max()
mix = np.stack([voice2, voice2], 1) * 0.92 + music * env[:, None] + FX * vmax * 0.9
mix = mix[:int(dur * SR)]
mix = np.tanh(mix / max(np.abs(mix).max(), 1e-9) * 1.1) * 0.95
raw = OUT / f'_mix{PART}.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
# loudnorm は2回通しの linear 方式（1回通しだと静かな場面が持ち上がり、章題の場面がうるさくなる）
_m = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(raw), '-af', 'loudnorm=I=-15:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
_j = json.loads(_m[_m.rindex('{'):_m.rindex('}') + 1])
_ln = f"loudnorm=I=-15:TP=-1.5:LRA=20:measured_I={_j['input_i']}:measured_TP={_j['input_tp']}:measured_LRA={_j['input_lra']}:measured_thresh={_j['input_thresh']}:offset={_j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', _ln, '-ar', str(SR), '-c:a', 'aac', '-b:a', '256k', str(OUT / f'part{PART}.m4a')], check=True)
raw.unlink()
fr = 30; hop = SR // fr
amp = [float(np.sqrt(np.mean(voice[i * hop:(i + 1) * hop] ** 2))) for i in range(len(voice) // hop)]
mx = max(amp) or 1
amp = [round(min(1.0, (v / mx) ** 0.7 * 1.25), 3) for v in amp]
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb, 'amp': {'start': 0.0, 'fps': fr, 'v': amp}}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2))
for l in tl: print(l['id'], l['start'], l['end'], l['text'][:30])
