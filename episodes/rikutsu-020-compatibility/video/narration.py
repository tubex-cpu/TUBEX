"""rikutsu-020「本当に相性のいい男女に起きること」（社長の台本 v2・2026-12-19）のナレーション・音楽・効果音・時間割。
社長 2026-12-19「ルールに反している1.2.3は修正して動画編集に進んで」。映像は 022 までの2D演出（Flat20）。音楽・効果音は 020 専用（026 と被らせない・静かめ。社長 2026-12-19）。
声：VOICEVOX:雀松朱司（speaker 52）。読み：全行を audio_query の kana で確認し、誤読は READ で直す（台本の文面は変えない）。
使い方: python3 narration.py O   （O＝冒頭〜タイトル、1〜4＝各章、E＝結び）"""
import hashlib, json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

PART = sys.argv[1]
OUT = ROOT / 'video/public/episodes/rikutsu-020'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.22, 48000
MINPAUSE = 0.36
SCRIPT = [s.strip() for s in (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')]
CACHE = Path('/tmp/claude-0/rikutsu020_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)

READ = [('数秒の間が空く', 'すうびょうのまがあく'), ('一瞬の間で', 'いっしゅんのまで'), ('入り口に潜る', 'いりぐちにもぐる'), ('「何て返そう…」と', '、なんてかえそう、と'), ('MBTI', 'エムビーティーアイ'), ('95％', 'きゅうじゅうごパーセント'), ('——', '、'), ('〜', ''), ('…', ''), ('1行', 'いちぎょう'), ('2行', 'にぎょう'), ('10行', 'じゅうぎょう'), ('0.25秒', 'れいてんにーごびょう'), ('コンマ2秒', 'コンマにびょう'), ('2か月後', 'にかげつご'), ('何て返そう', 'なんてかえそう'), ('何それ', 'なにそれ'), ('何がきっかけ', 'なにがきっかけ'), ('何食べる', 'なにたべる'), ('何で決まって', 'なにできまって'), ('男友達枠', 'おとこともだちわく'), ('一次報告先', 'いちじほうこくさき'), ('彼女の方から', 'かのじょのほうから'), ('1ミリ', 'いちミリ'), ('2人', 'ふたり'), ('1人で', 'ひとりで'), ('相づち', 'あいづち'), ('格好つける', 'かっこつける'), ('体を預ける', 'からだをあずける'), ('嫌な話', 'いやなはなし'), ('真逆', 'まぎゃく'), ('恋愛対象外', 'れんあいたいしょうがい'), ('NG', 'エヌジー'), ('OK', 'オーケー'), ('一番面白い', 'いちばんおもしろい'), ('上手', 'じょうず'), ('労わ', 'いたわ'), ('＝', 'イコール'), ('ある「あるもの」を', 'ある、あるものを'), ('（笑）', ''), ('（', '、'), ('）', '、'), ('」「', '、'), ('「', ''), ('」', ''), ('『', ''), ('』', ''), ('……', ''), ('可愛いね', 'かわいいね'), ('いい人止まり', 'いいひとどまり'), ('いい人', 'いいひと'), ('他の', 'ほかの'), ('微調整', 'びちょうせい'), ('間を置いて', 'まをおいて'), ('表の顔', 'おもてのかお'), ('相手止まり', 'あいてどまり'), ('＋', '、'), ('ハッとした章', 'はっとしたしょう'), ('書き換わりました', 'かきかわりました'),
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
    tmp = OUT / f'_p20{PART}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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
CUES = {}

# ---------------------------------------------------------------- 区間
# 区間：O＝冒頭〜タイトル、1〜4＝各章、E＝結び。章の頭には章題の場面（#chap）を置く。行の ID は 区間の頭文字＋連番（O＝o、1＝a … 4＝d、E＝g）。
HEADS = [i for i, s in enumerate(SCRIPT) if re.match(r'^(冒頭|第\d章|結び)　', s)] + [len(SCRIPT)]
def chap(k):
    return HEADS[k] + 1, HEADS[k + 1]
SPLIT, GAPS = {}, {}
PREFIX = {'O': 'o', '1': 'a', '2': 'b', '3': 'c', '4': 'd', 'E': 'g'}[PART]
KIDX = {'O': 0, '1': 1, '2': 2, '3': 3, '4': 4, 'E': 5}[PART]
CHAPCARD = 0.0
a0, b0 = chap(KIDX)
if PART == 'O':
    COLD = 3.2  # 声の前：マッチングアプリの通知が鳴り重なる
    GAPS = {'じゃあ、女が「この人とは、なぜか合う」と心を許してしまう瞬間は、いったい何で決まっているのか。': 1.2}
else:
    CHAPCARD = 5.2  # 章題の場面（声なし）
    COLD = 0.6
CHAPTITLE = SCRIPT[HEADS[KIDX]] if CHAPCARD else ''
# 1行が長い段落は、文ごとの間を VOICEVOX の句点の間に任せる。段落の後は少し長めに置く
LINES, n = [], 0
if CHAPCARD:
    LINES.append(('#chap', '', CHAPCARD))
for s in SCRIPT[a0:b0]:
    if not s: continue
    n += 1; sid = f'{PREFIX}{n:02d}' if PART == 'O' else f'{PREFIX}{n:03d}'
    for j, (seg, g) in enumerate(SPLIT.get(s, [(s, None)])):
        gap = g if g is not None else GAPS.get(s, 0.85 if len(s) <= 20 else 0.7)
        LINES.append((sid if j == 0 else f'{sid}{"abcdef"[j]}', seg, gap))
if PART == 'O':
    LINES.append(('#title', '', 7.5))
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
rng = np.random.default_rng(20)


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

# ---- 020 専用の音（社長 2026-12-19「BGMと効果音を026動画と被せないで」「全体的にうるさいので静かめにして」）
# 効果音は 026 の低い一撃・風切り・ガラス・判子・心拍・せり上がり・通知音を使わず、柔らかい木の音・カリンバ・ビブラフォンの1音・空気の音だけ。
def kalimba(f=880.0):
    tt = tt_(1.4)
    return (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) + 0.25 * np.sin(2 * np.pi * f * 3.02 * tt) * np.exp(-tt * 14)) * (1 - np.exp(-tt * 900)) * 0.5
def vib(f=659.3):
    tt = tt_(2.6); trem = 1 + 0.18 * np.sin(2 * np.pi * 5.5 * tt)
    return (np.sin(2 * np.pi * f * tt) + 0.12 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 1.6) * trem * (1 - np.exp(-tt * 300)) * 0.4
def wood(f=740.0):
    tt = tt_(0.25)
    return (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 38) + lp(rng.standard_normal(len(tt)), 0.25) * np.exp(-tt * 90) * 0.3) * 0.6
def air(sec=1.6):
    tt = tt_(sec); env = np.sin(np.pi * np.clip(tt / sec, 0, 1)) ** 2
    return lp(rng.standard_normal(len(tt)), 0.012) * env * 2.0

PENTA = [523.3, 587.3, 659.3, 784.0, 880.0, 1046.5]
if PART == 'O':
    # コールドオープン：通知音を重ねず、カリンバが3つだけ間を空けて鳴る
    for i, at in enumerate((0.5, 1.4, 2.2)):
        put(kalimba(PENTA[[4, 2, 5][i]]), at, 0.16, pan=[-0.3, 0.3, 0.0][i])
    put(wood(620), kw('o02', 'ほぼ関係'), 0.12)
    put(air(2.2), L['title']['start'] - 1.6, 0.05)
    put(vib(587.3), L['title']['start'], 0.2); put(vib(880.0), L['title']['start'] + 0.18, 0.14)
else:
    if 'chap' in L:
        a = L['chap']['start']
        put(air(1.8), max(0, a), 0.04)
        put(vib(PENTA[KIDX % len(PENTA)]), a + 1.2, 0.12)
    fj = HERE / 'flat' / f'ch{PART}.json'
    if fj.exists():
        fd = json.load(open(fj, encoding='utf-8'))
        def spec(v):
            i, _, w = v.partition(':')
            return kw(i, w) if w else L[i]['start']
        # 強調テロップには小さなカリンバ1音（音の高さを順に変えて同じ音が続かないように）
        for j, x in enumerate(fd['tels']):
            put(kalimba(PENTA[(j * 2 + KIDX) % len(PENTA)]), spec(x['at']) - 0.05, 0.13)


# ---------------------------------------------------------------- 音楽（自作 MIDI・FluidR3_GM〈MIT〉）
# 026 の楽器（パッド・弦・ピアノ・合唱・ティンパニ・チェレスタ・ハープ・キック）は使わず、
# エレピ（ローズ）・ナイロンギター・アコースティックベース・ビブラフォン・ブラシのハイハットだけの、静かなローファイ調。
EP, NYLON, ABASS, VIBE, FLUTE = 4, 24, 32, 11, 73
HAT, STICK = 42, 37
V7 = {'m9': [0, 3, 7, 10, 14], 'M9': [0, 4, 7, 11, 14], 'd9': [0, 4, 10, 14], 'm7': [0, 3, 7, 10], 'M7': [0, 4, 7, 11]}
def vo(root, kind, base=52):
    r = B.N[root]
    while 12 * 4 + r < base: r += 12
    return [12 * 4 + r + i for i in V7[kind]]
PAL20 = {'O': ('D', [('D', 'm9'), ('Bb', 'M9'), ('G', 'm9'), ('A', 'd9')], 70),
         '1': ('F', [('F', 'M9'), ('D', 'm9'), ('Bb', 'M9'), ('C', 'd9')], 74),
         '2': ('A', [('A', 'm9'), ('D', 'm9'), ('G', 'd9'), ('C', 'M9')], 76),
         '3': ('Eb', [('Eb', 'M9'), ('C', 'm9'), ('F', 'm9'), ('Bb', 'd9')], 72),
         '4': ('G', [('G', 'M9'), ('E', 'm9'), ('A', 'm9'), ('D', 'd9')], 76),
         'E': ('C', [('C', 'M9'), ('A', 'm9'), ('F', 'M9'), ('G', 'd9')], 70)}
def score20(sec):
    key, prog, bpm = PAL20[PART]
    s = B.Song(bpm)
    for ch, pg in enumerate([EP, NYLON, ABASS, VIBE, FLUTE]): s.prog(ch, pg)
    sp = lambda x: x * bpm / 60
    start = sp(L['chap']['end']) if 'chap' in L else sp(COLD)
    end = sp(sec)
    if 'chap' in L:  # 章題：エレピの和音を1つだけ、そっと
        for p_ in vo(*prog[0]): s.note(0, p_, sp(L['chap']['start'] + 1.0), sp(3.5), 30)
    tex = ['rhodes', 'guitar', 'vibe', 'guitar', 'rhodes', 'vibe']
    b, k, si = start, 0, 0
    while b < end - 1:
        mode = tex[si % len(tex)]
        for bar in range(8):
            at = b + bar * 4
            if at >= end - 1: break
            r, kd = prog[(k + bar) % 4]; c = vo(r, kd)
            s.note(2, 36 + B.N[r] % 12 if B.N[r] % 12 < 8 else 24 + B.N[r] % 12, at, 1.8, 34); s.note(2, (36 + B.N[r] % 12 if B.N[r] % 12 < 8 else 24 + B.N[r] % 12) + 7, at + 2, 1.8, 28)
            if mode == 'rhodes':
                for p_ in c: s.note(0, p_, at, 1.9, 26)
                for p_ in c[1:]: s.note(0, p_, at + 2.5, 1.4, 20)
            elif mode == 'guitar':
                for i, p_ in enumerate([c[0], c[2], c[1], c[3] if len(c) > 3 else c[2], c[2], c[1]]):
                    s.note(1, p_, at + i * 0.666, 1.2, 30)
                for p_ in c[:3]: s.note(0, p_, at, 3.8, 14)
            else:
                for p_ in c: s.note(0, p_, at, 3.8, 18)
                if bar % 2 == 0: s.note(3, c[-1] + 12, at + 1, 1.5, 24); s.note(3, c[2] + 12, at + 2.5, 2, 20)
            for i in range(4): s.note(9, HAT, at + i + 0.5, 0.2, 14 + (4 if i % 2 else 0))
            if mode != 'vibe': s.note(9, STICK, at + 2, 0.2, 16)
        b += 32; k += 8; si += 1
    if PART == 'O':
        tb = sp(L['title']['start'])
        for p_ in vo('D', 'M9'): s.note(0, p_, tb, 6, 40)
        s.note(3, 74, tb + 0.2, 3, 30); s.note(3, 81, tb + 0.9, 3, 26)
    if PART == 'E':
        for p_ in vo(key, 'M9'): s.note(0, p_, end - sp(5), sp(5), 34)
        s.note(4, vo(key, 'M9')[-1] + 12, end - sp(4.5), sp(4), 26)
    return s

music = np.zeros((len(FX), 2))
x = B.play(score20(dur + 2), dur + 1, SR)
music[:len(x)] += x
e = np.ones(len(music)); tt = np.arange(len(music)) / SR
e *= np.clip(tt / 1.5, 0, 1) * np.clip((dur - tt) / 3.5, 0, 1) ** 1.3
music *= e[:, None]
board = B.Pedalboard([B.HighpassFilter(30), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9) * 0.62
voice2 = np.zeros(len(FX)); voice2[:len(voice)] = voice
env = np.full(len(FX), 0.13)
for l in tl:
    if not l['text']: continue
    env[max(0, int((l['start'] - 0.15) * SR)):int((l['end'] + 0.2) * SR)] = 0.055
if 'title' in L: env[int(L['title']['start'] * SR):] = 0.24
if 'chap' in L: env[int(L['chap']['start'] * SR):int(L['chap']['end'] * SR)] = 0.09
kk = int(0.25 * SR); cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - kk // 2, 0, len(env)); hi = np.clip(lo + kk, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
vmax = np.abs(voice).max()
mix = np.stack([voice2, voice2], 1) * 0.92 + music * env[:, None] + FX * vmax * 0.55
mix = mix[:int(dur * SR)]
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / f'_mix{PART}.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
# loudnorm は2回通しの linear 方式（1回通しだと静かな場面が持ち上がり、章題の場面がうるさくなる）
_m = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
_j = json.loads(_m[_m.rindex('{'):_m.rindex('}') + 1])
_ln = f"loudnorm=I=-16:TP=-1.5:LRA=20:measured_I={_j['input_i']}:measured_TP={_j['input_tp']}:measured_LRA={_j['input_lra']}:measured_thresh={_j['input_thresh']}:offset={_j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', _ln, '-ar', str(SR), '-c:a', 'aac', '-b:a', '256k', str(OUT / f'part{PART}.m4a')], check=True)
raw.unlink()
fr = 30; hop = SR // fr
amp = [float(np.sqrt(np.mean(voice[i * hop:(i + 1) * hop] ** 2))) for i in range(len(voice) // hop)]
mx = max(amp) or 1
amp = [round(min(1.0, (v / mx) ** 0.7 * 1.25), 3) for v in amp]
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb, 'amp': {'start': 0.0, 'fps': fr, 'v': amp}}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2))
for l in tl: print(l['id'], l['start'], l['end'], l['text'][:30])
