"""rikutsu-029「【完全保存版】40代・50代が選ばれる体を作る科学」（社長の台本 2026-12-21）のナレーション・音楽・効果音・時間割。
社長 2026-12-21「まず序章の制作をお願い」。指示書：世界観は「夜の実験室」、動きは上品に、ナレーション中はBGMを下げる。
声：VOICEVOX:雀松朱司（speaker 52、026 と同じ 1.22 倍）。台本の文面は変えない。誤読は READ で直す。
使い方: python3 narration.py 0   （0＝序章、1〜7＝各章）"""
import hashlib, json, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B

PART = sys.argv[1]
OUT = ROOT / 'video/public/episodes/rikutsu-029'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.22, 48000
MINPAUSE = 0.36
CACHE = Path('/tmp/claude-0/rikutsu029_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)
_raw = (HERE.parent / '03_script_source.txt').read_text(encoding='utf-8-sig').replace('\r', '')
SRC = [l.strip() for l in _raw.split('\n')]

READ = [('いい人', 'いいひと'), ('脂臭', 'ししゅう'), ('水か緑茶', 'みずか緑茶'), ('℃', '度'), ('消臭', 'しょうしゅう'), ('顔写真', 'かおしゃしん'), ('午後から', 'ごごから'), ('紙タバコ', 'かみたばこ'), ('体の中に入れる', 'からだのなかにいれる'), ('腸壁', 'ちょうへき'), ('として消えます', 'としてきえます'), ('微糖', 'びとう'), ('人工甘味料', 'じんこうかんみりょう'), ('早歩き', 'はやあるき'), ('肩甲骨', 'けんこうこつ'), ('一目で', 'ひとめで'), ('HIIT', 'ヒット'), ('AGA', 'エージーエー'), ('予洗い', 'よあらい'), ('白髪', 'しらが'),
        ('（', '、'), ('）', '、'), ('」「', '、'), ('「', ''), ('」', ''), ('——', '、'), ('…', ''),
        ('後から', 'あとから'), ('垂れて', 'たれて'), ('額・', 'ひたい・'), ('・首の', '・くびの'), ('家慶', 'いえよし'), ('何十万年もの間', 'なんじゅうまんねんものあいだ'), ('お腹', 'おなか'), ('弾きます', 'はじきます'), ('0.02ミリ', 'れいてんれいにミリ'),
        ('臭い', 'におい'), ('点の努力', 'てんのどりょく'), ('寝だめ', 'ねだめ'), ('全設計図', 'ぜんせっけいず'),
        ('0.2秒', 'れいてんにびょう'), ('週8分', 'しゅうはっぷん'), ('何歳', 'なんさい'), ('最小の労力', 'さいしょうのろうりょく'),
        ('一見', 'いっけん'), ('数秒', 'すうびょう'), ('人並み', 'ひとなみ'), ('芋づる式', 'いもづるしき'), ('一切', 'いっさい'),
        ('聴いて', 'きいて'), ('繋がって', 'つながって'), ('2人に1人', 'ふたりにひとり'), ('1本', 'いっぽん'), ('1つ', 'ひとつ')]
def _query(t):
    q = urllib.parse.urlencode({'text': t, 'speaker': SPEAKER})
    return json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))


def reading(text):
    t = re.sub(r'^(\d+)\.\s*', r'\1、', text)   # 「9. 靴は」が「きゅうくつ」に聞こえないよう番号の後に間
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
    tmp = OUT / f'_p29{PART}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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


def sentences(p):
    """段落を文に分ける（かぎ括弧の中の「。」では切らない）"""
    out, cur, depth = [], '', 0
    for ch in p:
        cur += ch
        depth += (ch == '「') - (ch == '」')
        if ch in '。？' and depth == 0:
            out.append(cur); cur = ''
    if cur.strip(): out.append(cur)
    return [s.strip() for s in out if s.strip()]


HEADS = [i for i, s in enumerate(SRC) if s.startswith('序章（') or re.match(r'^第\d章：', s)] + [len(SRC)]
k = int(PART)
a0, b0 = HEADS[k] + 1, HEADS[k + 1]
CHAPTITLE = SRC[HEADS[k]]
SUBHEAD = re.compile(r'^\d\.\s+\S.{0,60}$')   # 章の中の小見出し（「1. 人間の脳に刻まれた…」）は読まない
COLD = 1.2 if k == 0 else 0.6
CHAPCARD = 0.0 if k == 0 else 5.0
LINES, n = [], 0
if CHAPCARD:
    LINES.append(('#chap', '', CHAPCARD))
for s in SRC[a0:b0]:
    if not s or (k > 0 and SUBHEAD.match(s) and '：' not in s):   # 小見出し（「3. …6分の1。休日の…」のように句点入りも）は読まない
        continue
    for sen in sentences(s):
        n += 1
        gap = 0.95 if len(sen) <= 14 else (0.8 if len(sen) <= 30 else 0.7)
        LINES.append((f'{k}{n:03d}', sen, gap))
# 恋と欲の化学の固定演出（社長 2026-12-21）：序章の最後に題字の 7.5 秒、最終章の最後に固定の締めの3文
if k == 0:
    LINES.append(('#title', '', 7.5))
else:
    if k == 7:
        for j, sen in enumerate(['恋にも欲にも、理屈があります。', '役に立ったと思ったら、高評価で応援してください。', '恋愛と欲望の理屈を、これからも解き明かしていきます。チャンネル登録をして、次の動画でお会いしましょう。']):
            LINES.append((f'790{j + 1}', sen, 0.9))
    LINES.append(('#end', '', 1.8))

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
rng = np.random.default_rng(29)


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
    from cues29 import cues
    cues(k, L, put, kw, glow, swell, tick)
except ImportError:
    pass
if 'title' in L:   # 題字が出る瞬間：低いうねり＋柔らかいベル（静かめ）
    a_ = L['title']['start']
    put(swell(2.5), a_ - 1.0, 0.5); put(glow(587.3), a_ + 0.4, 0.45); put(glow(880.0), a_ + 0.6, 0.3)

# 音楽：夜の実験室。低いパッド＋柔らかいピアノの和音＋チェレスタの粒。打楽器なし、テンポ 60
def score(sec):
    bpm = 60; s = B.Song(bpm)
    for ch, pg in enumerate([B.SYNTHPAD, B.PIANO, B.CELESTA, B.SYNBASS, B.SLOWSTR]): s.prog(ch, pg)
    prog = [('D', 'm'), ('Bb', 'M'), ('F', 'M'), ('C', 'M')] if k % 2 == 0 else [('A', 'm'), ('F', 'M'), ('C', 'M'), ('G', 'M')]
    end = sec * bpm / 60; at, bar = 0.0, 0
    while at < end - 1:
        r, kd = prog[bar % 4]; c = B.chord(r, kd, 4)
        for p_ in c: s.note(0, p_ - 12, at, 4, 26)
        s.note(3, 24 + B.N[r], at, 4, 30)
        if (bar // 4) % 2 == 0:
            s.note(1, c[0], at, 2, 18); s.note(1, c[2], at + 2, 2, 16)
        else:
            s.note(4, c[1], at, 4, 18)
        if bar % 2 == 1:
            s.note(2, c[(bar // 2) % 3] + 24, at + 1, 1.5, 16)
        at += 4; bar += 1
    return s

music = np.zeros((len(FX), 2))
x = B.play(score(dur + 2), dur + 1, SR)
music[:len(x)] += x
e = np.ones(len(music)); tt = np.arange(len(music)) / SR
e *= np.clip(tt / 1.5, 0, 1) * np.clip((dur - tt) / 3.0, 0, 1) ** 1.3
music *= e[:, None]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.9, wet_level=0.3, dry_level=0.8), B.Compressor(threshold_db=-20, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9) * 0.55
voice2 = np.zeros(len(FX)); voice2[:len(voice)] = voice
# ナレーション中は BGM を下げる（指示書）。静かめ（020 の社長指示「全体的にうるさいので静かめに」も踏襲）
env = np.full(len(FX), 0.2)
for l in tl:
    if not l['text']: continue
    env[max(0, int((l['start'] - 0.15) * SR)):int((l['end'] + 0.2) * SR)] = 0.08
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
json.dump({'duration': round(dur, 3), 'chapter': CHAPTITLE, 'lines': tl, 'subs': sb, 'amp': {'start': 0.0, 'fps': fr, 'v': amp}}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2))
