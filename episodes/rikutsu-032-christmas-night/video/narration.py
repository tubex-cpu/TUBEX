"""rikutsu-032「クリスマスの夜、女性が会いたくなる男」（社長の台本 2026-12-23）のナレーション・音楽・効果音・時間割。
声：VOICEVOX:雀松朱司（speaker 52、1.22倍。026・029 と同じ）。台本の文面は変えない。誤読は READ で直す。
使い方: python3 narration.py 0   （0＝序章、1〜4＝各パート、5＝終章）／ --kana で読みだけを出す"""
import hashlib, json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

PART = sys.argv[1]
OUT = ROOT / 'video/public/episodes/rikutsu-032'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.22, 48000
MINPAUSE = 0.36
CACHE = Path('/tmp/claude-0/rikutsu032_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)
_raw = (HERE.parent / '03_script_source.txt').read_text(encoding='utf-8-sig').replace('\r', '')
def _clean(l):
    l = l.replace('\\"', '"').replace('**', '').strip()
    return re.sub(r'"([^"]+)"', r'「\1」', l)   # 半角の引用符は、画面ではかぎ括弧にそろえる
SRC = [_clean(l) for l in _raw.split('\n')]

READ = [('（笑）', ''), ('（', '、'), ('）', '、'), ('」「', '、'), ('「', ''), ('」', ''), ('『', ''), ('』', ''), ('――', '、'), ('……', '、'), ('…', '、'), ('＝', '、イコール、'),
        ('〇〇', 'まるまる'), ('OK', 'オーケー'), ('LINE', 'ライン'), ('SNS', 'エスエヌエス'),
        ('2人きり', 'ふたりきり'), ('あの2人', 'あのふたり'), ('2人の', 'ふたりの'), ('1人', 'ひとり'), ('一人', 'ひとり'), ('1つ', 'ひとつ'), ('2つ', 'ふたつ'), ('3つ', 'みっつ'), ('4つ', 'よっつ'), ('5つ', 'いつつ'),
        ('どんな人か', 'どんなひとか'), ('素の開示', 'すの開示'), ('他の', 'ほかの'), ('角を立てる', 'かどを立てる'), ('少し間が空いて', 'すこし、まが空いて'), ('この辺で', 'このへんで'), ('品よく', 'ひんよく'), ('この前', 'このまえ'), ('90〜120分', '90から120分'), ('翌日〜3日', '翌日からみっか'),
        ('数日後', 'すうじつご'), ('足切り', 'あしきり'), ('グラスが空に', 'グラスがからに'), ('いい人', 'いいひと'), ('一切', 'いっさい'), ('何歳', 'なんさい'), ('大人', 'おとな'),
        ('3日〜5日', 'みっかからいつか'), ('〇〇駅', 'まるまる駅'), ('1杯', 'いっぱい'), ('一杯', 'いっぱい'), ('1日おつかれ', 'いちにちおつかれ'), ('一通', 'いっつう'), ('1通', 'いっつう'), ('2人組', 'ふたりぐみ'), ('2人', 'ふたり'), ('空いて', 'あいて'), ('空いた', 'あいた'), ('何してる', 'なにしてる'), ('何してた', 'なにしてた'), ('止めてください', 'とめてください'), ('行けます', 'いけます'), ('1年で', 'いちねんで'), ('風呂', 'ふろ'), ('何週間', 'なんしゅうかん'), ('何度', 'なんど'), ('動き方', 'うごきかた'), ('誘い方', 'さそいかた'), ('入り方', 'はいりかた'), ('疑っている方に', '疑っているかたに'), ('思う方もいますよね', '思うかたもいますよね')]
def _query(t):
    q = urllib.parse.urlencode({'text': t, 'speaker': SPEAKER})
    return json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))


def reading(text):
    t = re.sub(r'^(\d+)\.\s*', r'\1、', text)   # 「9. 靴は」が「きゅうくつ」に聞こえないよう番号の後に間
    for a, b in sorted(READ, key=lambda r: -len(r[0])):
        t = t.replace(a, b)
    return t


def vv(text, SPEED=SPEED):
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
    tmp = OUT / f'_p32{PART}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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
        cut = min(cands, key=lambda i: abs(i - len(p) / 2) + (5 if p[i - 1] == 'の' else 0)) if cands else len(p) // 2  # 候補なしは稀（下で確認）
        return split(p[:cut]) + split(p[cut:])
    # 2026-12-13 社長「「」自体は消さないでください。改行して不自然に切れてしまうのが問題です」：
    # かぎ括弧の台詞は1つの塊として扱い、1行に収まる長さ（maxlen+4字まで）なら途中で切らない。
    # 収まらない長い台詞だけ、台詞の中の読点・？・空白の後で切る。語の途中（「時｜短」など）では切らない
    def clauses(p):
        return [c for c in re.findall(r'[^、。？！ ]*[、。？！ ]*', p) if c]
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


def sentences(p):
    """段落を文に分ける（かぎ括弧の中の「。」では切らない）"""
    out, cur, depth = [], '', 0
    for ch in p:
        cur += ch
        depth += (ch in '「『（') - (ch in '」』）')
        if ch in '。？' and depth == 0:
            out.append(cur); cur = ''
    if cur.strip(): out.append(cur)
    return [s.strip() for s in out if s.strip()]


HEADS = [i for i, s in enumerate(SRC) if re.match(r'^# 【(序章|パート\d|終章)】', s)] + [len(SRC)]
k = int(PART)
a0, b0 = HEADS[k] + 1, HEADS[k + 1]
CHAPTITLE = SRC[HEADS[k]].lstrip('# ')
COLD = 1.0 if k == 0 else 0.6
CHAPCARD = 0.0 if k == 0 else 4.6
LINES, n, sec = [], 0, 0
if CHAPCARD:
    LINES.append(('#chap', '', CHAPCARD))
for s in SRC[a0:b0]:
    if not s: continue
    if s.startswith('## '):            # 設計1〜4 の見出しは読まず、2.8 秒の札で見せる
        sec += 1; LINES.append((f'#sec{sec}', s.lstrip('# '), 2.8)); continue
    for sen in sentences(s):
        n += 1
        gap = 0.85 if len(sen) <= 14 else (0.72 if len(sen) <= 30 else 0.62)
        LINES.append((f'{k}{n:03d}', sen, gap))
if k == 0:
    LINES.append(('#title', '', 7.5))   # 固定のオープニング（題字）
elif k == 5:
    LINES.append(('#end', '', 4.0))     # 固定のエンディングの余韻
else:
    LINES.append(('#tail', '', 1.2))
if '--kana' in sys.argv:
    for sid, tx, _ in LINES:
        if sid.startswith('#'): continue
        aq = _query(reading(tx)); print(sid, tx); print('    ', ''.join(''.join(m['text'] for m in ap['moras']) + ('、' if ap.get('pause_mora') else '') for ap in aq['accent_phrases']))
    sys.exit()

KEEP = '--keep' in sys.argv
OLD = {l['id']: l for l in json.load(open(HERE / f'part{PART}_timeline.json'))['lines']} if KEEP else {}
t, tl, sb, pcm = COLD, [], [], [np.zeros(int(COLD * SR))]
for sid, text, gap in LINES:
    if sid.startswith('#'):
        tl.append({'id': sid[1:], 'text': '', 'head': text, 'start': round(t, 3), 'end': round(t + gap, 3)})
        pcm.append(np.zeros(int(gap * SR))); t += gap; continue
    x, ps = vv(text)
    if KEEP:   # 映像と字幕の時刻を変えずに声だけ差し替える：読みを直した行は、元の長さに合う速さで読み直す
        d0 = OLD[sid]['end'] - OLD[sid]['start']
        if abs(len(x) / SR - d0) > 0.002:
            print('refit', sid, round(len(x) / SR, 3), '->', round(d0, 3))
            x, ps = vv(text, SPEED * (len(x) / SR - 0.13 / SPEED) / (d0 - 0.13 / SPEED))
        n0 = int(round(d0 * SR)); print('  residual', sid, len(x) - n0) if abs(len(x) - n0) > 2000 else None
        x = np.pad(x, (0, max(0, n0 - len(x))))[:n0]
    d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'start': round(t, 3), 'end': round(t + d, 3)})
    sb += subs(text, t, t + d, pauses=ps)
    pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR
L = {l['id']: l for l in tl}
rng = np.random.default_rng(32)


def tt_(sec): return np.arange(int(sec * SR)) / SR
def st(x, pan=0.0): return np.stack([x * (1 - max(pan, 0)), x * (1 + min(pan, 0))], 1)
def glow(f=880.0, sec=2.4):
    """光が点く音：柔らかいベルの和音（026 のガラス音・020 の lo-fi と別の質感）"""
    tt = tt_(sec)
    return sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * d) for r, a, d in ((1, 1.0, 1.6), (1.5, 0.35, 2.4), (2.0, 0.25, 3.2), (3.01, 0.08, 5))) * 0.3 * (1 - np.exp(-tt * 300))
def swell(sec=2.5):
    """低いうねり（場面の切り替わり）"""
    tt = tt_(sec); u = tt / sec
    return np.sin(2 * np.pi * 55 * tt) * np.sin(np.pi * u) ** 2 * 0.5
def tick():
    tt = tt_(0.12)
    return np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 70) * 0.25

FX = np.zeros((int(dur * SR) + SR * 4, 2))
def put(x, at, g=1.0, pan=0.0):
    if x.ndim == 1: x = st(x, pan)
    i0 = int(at * SR); m = min(len(x), len(FX) - i0); FX[i0:i0 + m] += x[:m] * g

def kw(id, w, after=False):
    l = L[id]; j = l['text'].find(w)
    if j < 0: raise SystemExit(f'{id} {w}')
    return l['start'] + mora_cut(l['text'], j + (len(w) if after else 0), l['end'] - l['start'])

try:
    from cues32 import cues
    cues(k, L, put, kw, glow, swell, tick)
except ImportError:
    pass
if 'title' in L:   # 題字が出る瞬間：低いうねり＋柔らかいベル（静かめ）
    a_ = L['title']['start']
    put(swell(2.5), a_ - 1.0, 0.5); put(glow(587.3), a_ + 0.4, 0.45); put(glow(880.0), a_ + 0.6, 0.3)

# 音楽：前半・中盤・後半の3曲（songs3.py）
from songs32 import music as music3
music = np.zeros((len(FX), 2)); x = music3(k, dur, SR); music[:len(x)] = x
voice2 = np.zeros(len(FX)); voice2[:len(voice)] = voice
# ナレーション中は BGM を下げる（指示書）。静かめ（020 の社長指示「全体的にうるさいので静かめに」も踏襲）
env = np.full(len(FX), 0.22)
for l in tl:
    if not l['text']: continue
    env[max(0, int((l['start'] - 0.15) * SR)):int((l['end'] + 0.2) * SR)] = 0.095
if 'chap' in L: env[int(L['chap']['start'] * SR):int(L['chap']['end'] * SR)] = 0.16
if 'title' in L: env[int(L['title']['start'] * SR):] = 0.3   # 題字の間は音楽を上げる（020 と同じ）
kk = int(0.3 * SR); cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - kk // 2, 0, len(env)); hi = np.clip(lo + kk, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
vmax = np.abs(voice).max()
mix = np.stack([voice2, voice2], 1) * 0.92 + music * env[:, None] + FX * vmax * 0.5
mix = mix[:int(dur * SR)]
mix = np.tanh(mix / max(np.abs(mix).max(), 1e-9) * 1.05) * 0.95
raw = OUT / f'_mix{PART}.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
_m = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=18:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
_j = json.loads(_m[_m.rindex('{'):_m.rindex('}') + 1])
_ln = f"loudnorm=I=-16:TP=-1.5:LRA=18:measured_I={_j['input_i']}:measured_TP={_j['input_tp']}:measured_LRA={_j['input_lra']}:measured_thresh={_j['input_thresh']}:offset={_j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', _ln, '-ar', str(SR), '-c:a', 'aac', '-b:a', '256k', str(OUT / f'part{PART}.m4a')], check=True)
if KEEP:
    for l in tl:
        assert abs(l['start'] - OLD[l['id']]['start']) < 0.01, (l['id'], l['start'], OLD[l['id']]['start'])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', _ln, '-ar', str(SR), str(CACHE / f'mix{PART}.wav')], check=True)
    raw.unlink(); print('part' + PART, 'keep', round(dur, 3)); sys.exit()
raw.unlink()
fr = 30; hop = SR // fr
amp = [float(np.sqrt(np.mean(voice[i * hop:(i + 1) * hop] ** 2))) for i in range(len(voice) // hop)]
mx = max(amp) or 1
amp = [round(min(1.0, (v / mx) ** 0.7 * 1.25), 3) for v in amp]
def clean_subs(sb):
    """字幕の表示を整える：先頭の「* 」を消し、「3. 」だけの字幕は次の字幕とつなぐ。"""
    import re as _re
    out = []
    for x in sb:
        x = dict(x); x['text'] = _re.sub(r'^\*\s*', '', x['text']).strip()
        if out and _re.fullmatch(r'\d\.', out[-1]['text']):
            x['text'] = out[-1]['text'] + ' ' + x['text']; x['start'] = out[-1]['start']; out[-1] = x; continue
        out.append(x)
    # 括弧の中に句点があって文が割れた行（「（休日もズレは1時間以内。」「規則正しさが老化を止める）」）は、片方だけ残る括弧を字幕から消す
    for l in tl:
        if l['text'] and l['text'].count('（') != l['text'].count('）'):
            for x in out:
                if l['start'] - 0.01 <= x['start'] < l['end']:
                    x['text'] = x['text'].replace('（', '').replace('）', '')
    return out
sb = clean_subs(sb)
# 語の途中や意味のつながる所で切れた字幕を、左の語から次の行へ送る（032）
MOVE = ['滅多に', '答えに', '聞き方を', '損を', '短いひと', '開放感が', '開放感に', '希望を']
for x, y in zip(sb, sb[1:]):
    for w in MOVE:
        if x['text'].endswith(w) and len(w + y['text']) <= 27 and y['start'] - x['end'] < 0.05:
            c = round(x['end'] - (x['end'] - x['start']) * len(w) / len(x['text']), 3)
            x['text'] = x['text'][:-len(w)]; y['text'] = w + y['text']; x['end'] = y['start'] = c; break
_miss = [x['text'] for x in sb if len(x['text']) > 27]
if _miss: print('LONG SUBS', _miss)
json.dump({'duration': round(dur, 3), 'chapter': CHAPTITLE, 'lines': tl, 'subs': sb, 'amp': {'start': 0.0, 'fps': fr, 'v': amp}}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2))
