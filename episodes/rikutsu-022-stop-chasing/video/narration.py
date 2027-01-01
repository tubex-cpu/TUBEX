"""rikutsu-022「追うのをやめると女が忘れられなくなる手順と押し引きの基準」のナレーション・BGM・時間割。
社長 2026-12-16「この台本で022の動画制作を始めて」（台本＝社長作の修正版 Google ドキュメント）。
作りは rikutsu-021 と同じ：VOICEVOX:雀松朱司（speaker 52, 速さ 1.34、ローカルの公式エンジン・無料）、仕上げ（voice_polish）、
BGM は自作（kit/audio/bgm.py・FluidR3_GM〈MIT〉）、字幕は声の「間」の時刻で切り替える。
パート：A＝冒頭＋タイトル、B＝第1章、C＝第2章、D＝第3章、E＝第4章、F＝第5章、G＝結び。
022 の音の工夫（021 になかったもの）：
 ①通知音：「連絡が来た」「連絡くれて」の瞬間に、LINE のような柔らかい2音の通知音（彼女から来た、を耳で見せる）
 ②冒頭は「この差を分けるのは、たった3つ。」の直前で曲を止め、無音の中に通知音を1つだけ鳴らしてから曲を始め直す
 ③章ごとの曲を 021 と別の楽器で作り直した（ナイロンギター・オルゴール・ビブラフォン・カリンバ・グロッケン、結びはピアノと弦の解決）
使い方: python3 narration.py A"""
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
OUT = ROOT / 'video/public/episodes/rikutsu-022'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.34, 48000
MINPAUSE = 0.34  # 文の中の読点・句点の間の下限（speedScale 前の秒。2026-12-15 社長「ナレーションの間が詰まりすぎ」）
SCRIPT = (HERE.parent / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')
CACHE = Path('/tmp/claude-0/rikutsu022_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)

HEADS = [(i, re.match(r'^(冒頭|第\d章|結び)　', s).group(1)) for i, s in enumerate(SCRIPT) if re.match(r'^(冒頭|第\d章|結び)　', s)]
ORDER = {'A': '冒頭', 'B': '第1章', 'C': '第2章', 'D': '第3章', 'E': '第4章', 'F': '第5章', 'G': '結び'}
CARD = {'第1章': 'c1', '第2章': 'c2', '第3章': 'c3', '第4章': 'c4', '第5章': 'c5', '結び': 'c9'}
k = [h for i, h in HEADS].index(ORDER[PART])
a0 = HEADS[k][0]; b0 = HEADS[k + 1][0] if k + 1 < len(HEADS) else len(SCRIPT)
LINES, cur, n = [], 'o', 0
for s in SCRIPT[a0:b0]:
    s = s.strip()
    if not s:
        continue
    if s.startswith('冒頭　'):
        continue
    m = re.match(r'^(第\d章|結び)　', s)
    if m:
        cid = CARD[m.group(1)]
        LINES.append(('#' + cid, '', 3.4)); cur = cid; n = 0
        continue
    gap = 0.72 if len(s) <= 14 else 0.56  # 2026-12-15 社長「間が詰まりすぎて不自然に早口になる」→ 文と文の間を広げた（旧 0.6／0.42）
    n += 1
    LINES.append((f'{cur}{n:02d}' if cur == 'o' else f'{cur}-{n:02d}', s, gap))
if PART == 'A':
    LINES[-1] = (LINES[-1][0], LINES[-1][1], 0.9)
    LINES.append(('#title', '', 8.0))
elif PART == 'G':
    LINES[-1] = (LINES[-1][0], LINES[-1][1], 0.8)
    LINES.append(('#end', '', 3.0))
else:
    LINES[-1] = (LINES[-1][0], LINES[-1][1], 1.6)
# 間の調整：言い切りの短い文の後は長めに取る
GAPS = {'o04': 0.9, 'o07': 1.0, 'o08': 1.1, 'o11': 0.9, 'c1-03': 0.9, 'c1-07': 1.0, 'c1-11': 1.0, 'c2-07': 1.0, 'c2-14': 0.9, 'c2-26': 1.0, 'c3-03': 1.0, 'c4-08': 1.0, 'c4-10': 1.1, 'c4-12': 1.0, 'c5-08': 1.0}
LINES = [(i, t, GAPS.get(i, g)) for i, t, g in LINES]

READ = [('①', 'いち'), ('放って', 'ほおって'), ('他の', 'ほかの'), ('ひと段落', 'ひとだんらく'), ('「その後」', '「そのあと」'), ('再来週は？', 'さらいしゅうわ？'), ('来週は？', 'らいしゅうわ？'), ('冷たい人', 'つめたいひと'), ('温かい人', 'あたたかいひと'), ('くれた人', 'くれたひと'), ('終わった人', 'おわったひと'), ('ない人', 'ないひと'), ('迷う人', 'まようひと'), ('返す人', 'かえすひと'), ('できる人', 'できるひと'), ('この人', 'このひと'), ('にくい人', 'にくいひと'), ('お家', 'おうち'), ('②', 'に'), ('③', 'さん'), ('④', 'よん'), ('3日〜5日', 'みっかからいつか'), ('1〜2日', 'いちにちからふつか'), ('2日に1回', 'ふつかにいっかい'), ('2日後', 'ふつかご'), ('4人に1人', 'よにんにひとり'), ('3タイプ', 'さんタイプ'), ('1通', 'いっつう'), ('1人の男', 'ひとりのおとこ'), ('一勝', 'いっしょう'), ('翌朝', 'よくあさ'), ('既読', 'きどく'), ('YouTube', 'ユーチューブ'), ('何か', 'なにか'), ('何事も', 'なにごとも'), ('何でも', 'なんでも'), ('一区切り', 'ひとくぎり'), ('一手', 'いって'), ('焦らす', 'じらす'), ('焦らした', 'じらした'), ('濁され', 'にごされ'), ('連投', 'れんとう'), ('空け', 'あけ'), ('女性の方から', 'じょせいのほうから'), ('呼び鈴', 'よびりん'), ('居続けて', 'いつづけて'), ('台無し', 'だいなし'), ('本命', 'ほんめい'), ('余白', 'よはく'), ('色気', 'いろけ'), ('綺麗', 'きれい'), ('執着', 'しゅうちゃく'), ('耳にタコ', 'みみにタコ'),
        ('「', ''), ('」', ''), ('『', ''), ('』', ''), ('……', ''), ('〜', 'ー'), ('？笑', '？わら'), ('笑」', 'わら」'), ('「笑」', 'わら'),
        ('1つ目', 'ひとつめ'), ('2つ目', 'ふたつめ'), ('3つ目', 'みっつめ'), ('4つ目', 'よっつめ'), ('1つ', 'ひとつ'), ('2つ', 'ふたつ'), ('3つ', 'みっつ'), ('4つ', 'よっつ'),
        ('2人', 'ふたり'), ('1ミリ', 'いちミリ'), ('数ミリ', 'すうミリ'), ('1行', 'いちぎょう'), ('1時間', 'いちじかん'), ('30分', 'さんじゅっぷん'), ('1軒', 'いっけん'), ('2回', 'にかい'),
        ('〇〇さん', 'まるまるさん'), ('LINE', 'ライン'), ('DM', 'ディーエム'), ('SNS', 'エスエヌエス'), ('OK', 'オーケー'), ('メタ視点', 'メタしてん'), ('一段上', 'いちだんうえ'),
        ('一撃', 'いちげき'), ('一発', 'いっぱつ'), ('怪文書', 'かいぶんしょ'), ('間柄', 'あいだがら'), ('舌打ち', 'したうち'), ('撒き散らして', 'まきちらして'), ('垂れ流す', 'たれながす'),
        ('卑屈', 'ひくつ'), ('武勇伝', 'ぶゆうでん'), ('人脈', 'じんみゃく'), ('自虐', 'じぎゃく'), ('値踏み', 'ねぶみ'), ('下心', 'したごころ'), ('履き違えて', 'はきちがえて'),
        ('真っ直ぐ', 'まっすぐ'), ('何時まで', 'なんじまで'), ('焼き鳥屋', 'やきとりや'), ('焼き鳥', 'やきとり'), ('一切', 'いっさい'), ('翌日', 'よくじつ'), ('拘束', 'こうそく'),
        ('小手先', 'こてさき'), ('薄っぺらい', 'うすっぺらい'), ('生々しい', 'なまなましい'), ('一度', 'いちど'), ('見る目', 'みるめ'), ('解像度', 'かいぞうど'), ('横柄', 'おうへい'),
        ('露骨', 'ろこつ'), ('本能的', 'ほんのうてき'), ('淡々', 'たんたん'), ('裏返し', 'うらがえし'), ('即答', 'そくとう'), ('即OK', 'そくオーケー'), ('逆転', 'ぎゃくてん'),
        ('距離感', 'きょりかん'), ('立ち位置', 'たちいち'), ('業務連絡', 'ぎょうむれんらく'), ('社交辞令', 'しゃこうじれい'), ('追い打ち', 'おいうち'), ('追いLINE', 'おいライン'),
        ('一番', 'いちばん'), ('何者', 'なにもの'), ('何が', 'なにが'), ('何で', 'なにで'), ('行こう', 'いこう'), ('真に受けて', 'まにうけて'), ('根本原因', 'こんぽんげんいん'), ('誘えば', 'さそえば'), ('〇〇', 'まるまる'), ('来週', 'らいしゅう'), ('木曜', 'もくよう'), ('格', 'かく'),
        ('入れ替えて', 'いれかえて'), ('いい人', 'いいひと'), ('いい男', 'いいおとこ'), ('大人の男', 'おとなのおとこ'), ('年上の男', 'としうえのおとこ'), ('年下女性', 'としたじょせい')]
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


LEAD = 1.0
t, tl, sb, pcm = LEAD, [], [], [np.zeros(int(LEAD * SR))]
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
VIBES = 11


def sec_dark(sec):
    """①視聴者の痛み：低いドローン（パッド＋弦の低音）と、2拍ごとに1音だけ落ちるピアノ（D短調）"""
    bpm = 60; s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.SLOWSTR); s.prog(3, B.SYNBASS)
    beats = sec * bpm / 60; bar = 0
    prog = [('D', 'm'), ('Bb', 'M'), ('G', 'm'), ('A', 'sus')]
    motif = [74, 72, 69, 65]
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 3)
        for p in c: s.note(1, p, at, 4, 30)
        s.note(2, c[0] - 12, at, 4, 34)
        s.note(3, 12 * 2 + B.N[r], at, 4, 40)
        s.note(0, motif[bar % 4], at, 1.9, 26); s.note(0, motif[(bar + 2) % 4] - 12, at + 2, 1.9, 18)
        bar += 1
    return s


def sec_heart(sec):
    """②社長の思想：独奏ピアノのゆっくりした分散和音に、後半から弦が入る（F長調→D短調を行き来）"""
    bpm = 64; s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS)
    beats = sec * bpm / 60; bar = 0
    prog = [('F', 'M7'), ('D', 'm7'), ('Bb', 'M7'), ('C', 'sus')]
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4); grow = min(1.0, at / max(beats, 1) * 1.6)
        for i, p in enumerate([c[0] - 12, c[2], c[1] + 12, c[2]]): s.note(0, p, at + i, 1.4, 26 + (4 if i == 0 else 0))
        if grow > 0.45:
            for p in c[:3]: s.note(1, p, at, 4, int(10 + 22 * grow))
        s.note(2, 12 * 2 + B.N[r], at, 3.8, 30)
        bar += 1
    return s


def sec_bar(sec):
    """③夜のバー：エレピのジャズ和音とウォーキングベース、ブラシ代わりのライド（小さく）"""
    bpm = 92; s = B.Song(bpm); s.prog(0, B.EPIANO); s.prog(1, B.FINGBASS); s.prog(2, VIBES)
    beats = sec * bpm / 60; bar = 0
    prog = [('D', 'm7'), ('G', 'M7'), ('C', 'M7'), ('A', 'm7')]
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for off in (0, 1.5, 2.75): 
            for p in c: s.note(0, p, at + off, 0.5, 24)
        root = 12 * 2 + B.N[r]
        for i, d in enumerate([0, 3, 7, 5]): s.note(1, root + d, at + i, 0.9, 40)
        for i in range(4): s.note(9, B.RIDE, at + i, 0.3, 26); s.note(9, B.RIDE, at + i + 0.66, 0.2, 18)
        if bar % 4 == 3: s.note(2, c[2] + 24, at + 3.5, 0.4, 20)
        bar += 1
    return s


def sec_tension(sec):
    """⑤2つのスイッチ・ホルモン・4つの条件：心拍のような低音と16分のシンセの刻みが少しずつ厚くなる（E短調）"""
    bpm = 100; s = B.Song(bpm); s.prog(0, B.SYNTHPAD); s.prog(1, B.SYNBASS); s.prog(2, B.CELESTA); s.prog(3, B.SLOWSTR)
    beats = sec * bpm / 60; bar = 0
    prog = [('E', 'm'), ('C', 'M'), ('A', 'm'), ('B', 'sus')]
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4); grow = min(1.0, at / max(beats, 1))
        root = 12 * 2 + B.N[r]
        s.note(1, root, at, 0.4, 62); s.note(1, root, at + 0.35, 0.3, 46); s.note(1, root, at + 2, 0.4, 56); s.note(1, root, at + 2.35, 0.3, 42)
        for i in range(16): s.note(2, c[i % 3] + 24, at + i * 0.25, 0.2, int(10 + 16 * grow) + (6 if i % 4 == 0 else 0))
        for p in c: s.note(0, p - 12, at, 4, 20)
        if grow > 0.3:
            for p in c: s.note(3, p, at, 4, int(14 + 22 * grow))
        s.note(9, B.KICK, at, 0.4, int(40 + 30 * grow)); s.note(9, B.KICK, at + 2, 0.4, int(34 + 30 * grow))
        bar += 1
    return s


def sec_title(sec):
    """⑥タイトル：低い一撃（ティンパニ＋オーケストラヒット＋キック）のあと、弦と合唱が D の和音で開いて消える"""
    bpm = 60; s = B.Song(bpm); s.prog(0, B.TIMP); s.prog(1, B.HIT); s.prog(2, B.SLOWSTR); s.prog(3, B.CHOIR); s.prog(4, B.SYNBASS); s.prog(5, B.CELESTA)
    s.note(0, 38, 0, 3, 120); s.note(1, 50, 0, 1.5, 90); s.note(9, B.KICK, 0, 1, 120); s.note(9, B.CRASH, 0, 4, 70)
    s.note(4, 26, 0, sec, 70)
    for p in B.chord('D', 'add9', 4): s.note(2, p, 0.2, sec - 0.2, 56); s.note(3, p, 0.6, sec - 0.6, 40)
    s.ramp(2, 11, 40, 110, 0.2, 2.0)
    s.note(5, 86, 0.5, 2, 50); s.note(5, 93, 0.55, 2, 44); s.note(5, 98, 1.6, 2, 36)
    return s


def play_section(fn, a, b, fin=1.6, fout=2.0, hard_end=False):
    n = b - a + (0.05 if hard_end else fout)
    x = B.play(fn(n + 1), n, SR); tt = np.arange(len(x)) / SR
    env = np.clip(tt / fin, 0, 1) * (np.clip((n - tt) / 0.05, 0, 1) if hard_end else np.clip((n - tt) / (fout + 0.4), 0, 1) ** 1.5)
    return x * env[:, None]


music = np.zeros((int(dur * SR) + SR * 6, 2))
def put(x, at):
    i0 = int(at * SR); m = min(len(x), len(music) - i0); music[i0:i0 + m] += x[:m]


def sec_beds(prog, bpm, lead, lead_oct=5, pulse=False, airy=False):
    """019 本編の曲：パッド＋分散和音（lead）＋ベース。pulse=True で心拍のようなキック、airy=True でハープとチェレスタ"""
    def f(sec):
        s = B.Song(bpm); s.prog(0, lead); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA); s.prog(4, B.SLOWSTR)
        beats = sec * bpm / 60; bar = 0
        while bar * 4 < beats:
            at = bar * 4; r, k = prog[bar % len(prog)]; c = B.chord(r, k, lead_oct - 1)
            for p in c[:3]: s.note(1, p - 12, at, 4, 18)
            if airy:
                for i, p in enumerate([c[0], c[1], c[2], c[0] + 12, c[2], c[1]]): s.note(0, p + 12, at + i * (4 / 6), 0.9, 20)
                if bar % 2 == 1: s.note(3, c[2] + 24, at + 3, 0.5, 18)
            else:
                for i in range(8): s.note(0, c[(i * 2) % len(c)] + 12 + (12 if i in (3, 7) else 0), at + i * 0.5, 0.42, 20 + (5 if i % 4 == 0 else 0))
            s.note(2, 12 * 2 + B.N[r], at, 1.8, 34); s.note(2, 12 * 2 + B.N[r], at + 2.5, 1.2, 26)
            if bar % 4 >= 2:
                for p in c[:3]: s.note(4, p, at, 4, 14)
            if pulse:
                s.note(9, B.KICK, at, 0.4, 44); s.note(9, B.KICK, at + 0.35, 0.3, 30); s.note(9, B.KICK, at + 2, 0.4, 40); s.note(9, B.KICK, at + 2.35, 0.3, 28)
            bar += 1
        return s
    return f


def finale_resolve(sec, resolve_at):
    """締め：ピアノの分散和音と弦が厚くなり、エンドカードの頭で D の和音に解決"""
    bpm = 68; s = B.Song(bpm); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.FINGBASS); s.prog(3, B.CELESTA)
    beats = sec * bpm / 60; rb = resolve_at * bpm / 60
    prog = [('B', 'm7'), ('G', 'M7'), ('D', 'M7'), ('A', 'sus')]; bar = 0
    while (bar + 1) * 4 <= rb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4); grow = min(1.0, at / max(rb, 1))
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]): s.note(0, p + 12, at + i, 1.1, int(24 + 10 * grow))
        if grow > 0.3:
            for p in c[:3]: s.note(1, p + 12, at, 4, int(14 + 22 * grow))
        s.note(2, 12 * 2 + B.N[r], at, 3.8, int(30 + 12 * grow))
        bar += 1
    for p in B.chord('D', 'add9', 4):
        s.note(1, p + 12, rb, beats - rb, 44); s.note(0, p + 12, rb, 3, 40)
    s.note(2, 26, rb, beats - rb, 44); s.note(3, 86, rb, 2, 44); s.note(3, 93, rb + 0.05, 2, 38)
    return s



def sec_hook(sec):
    """022 冒頭：ビブラフォンの刻みと低いシンセ（C短調）。言い切りに向けて少しずつ厚くなり、「この差を分けるのは」の手前で止まる"""
    bpm = 100; s = B.Song(bpm); s.prog(0, 11); s.prog(1, B.SYNBASS); s.prog(2, B.SYNTHPAD); s.prog(3, B.CELESTA)
    beats = sec * bpm / 60; bar = 0
    prog = [('C', 'm'), ('Ab', 'M'), ('Eb', 'M'), ('G', 'sus')]
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4); grow = min(1.0, at / max(beats, 1))
        for i in range(8): s.note(0, c[i % 3] + (12 if i % 4 == 3 else 0), at + i * 0.5, 0.3, int(30 + 20 * grow))
        root = 12 * 2 + B.N[r]
        s.note(1, root, at, 1.6, 54); s.note(1, root, at + 2, 1.6, 48)
        for p in c: s.note(2, p - 12, at, 4, int(16 + 14 * grow))
        if bar % 2 == 1: s.note(3, c[2] + 24, at + 3.5, 0.4, 24)
        s.note(9, B.KICK, at, 0.4, int(38 + 30 * grow)); s.note(9, B.KICK, at + 2, 0.4, int(32 + 30 * grow))
        if grow > 0.4: s.note(9, B.CLAP, at + 1, 0.2, 26); s.note(9, B.CLAP, at + 3, 0.2, 26)
        bar += 1
    return s


NYLON, MUSICBOX, KALIMBA, GLOCK = 24, 10, 108, 9
BEDS = {
    'c1': sec_beds([('D', 'm'), ('Bb', 'M7'), ('G', 'm7'), ('A', 'sus')], 86, NYLON, pulse=True),
    'c2': sec_beds([('G', 'M7'), ('E', 'm7'), ('C', 'M7'), ('D', 'sus')], 92, MUSICBOX, airy=True),
    'c3': sec_beds([('F', 'M7'), ('A', 'm7'), ('Bb', 'M7'), ('C', 'sus')], 98, VIBES),
    'c4': sec_beds([('A', 'm'), ('F', 'M7'), ('D', 'm7'), ('E', 'sus')], 90, KALIMBA, pulse=True),
    'c5': sec_beds([('Eb', 'M7'), ('C', 'm7'), ('Ab', 'M7'), ('Bb', 'sus')], 84, GLOCK, airy=True),
}
fx_used = []
if PART == 'A':
    o08 = L['o08']
    SECTIONS = [(sec_hook, 0.0, o08['start'] - 0.9, dict(fin=0.4, hard_end=True)),  # 「この差を分けるのは、たった3つ。」の手前で曲を止める
                (sec_tension, o08['end'] + 0.2, L['title']['start'] - 0.05, dict(fin=0.8, hard_end=True))]
    for fn, a, b, kw in SECTIONS:
        put(play_section(fn, a, b, **kw), a)
    ti = L['title']
    xt = B.play(sec_title(ti['end'] - ti['start'] + 1), ti['end'] - ti['start'] + 0.5, SR); tt = np.arange(len(xt)) / SR
    xt *= np.clip((ti['end'] - ti['start'] + 0.5 - tt) / 3.0, 0, 1)[:, None] ** 1.4
    put(xt, ti['start'])
elif PART == 'G':
    ra = L[[l['id'] for l in tl if l['text'].startswith('恋にも欲にも')][0]]['start']
    put(play_section(lambda sec: finale_resolve(sec, ra - L['c9']['start']), L['c9']['start'], dur - 3.0, fin=1.2, fout=3.0), L['c9']['start'])
else:
    c0 = [l for l in tl if l['id'] in BEDS][0]
    put(play_section(BEDS[c0['id']], c0['start'], dur), c0['start'])
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(38), B.Reverb(room_size=0.7, wet_level=0.2, dry_level=0.88), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9) * 0.6
env = np.full(len(voice), 0.22)
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.085
if PART == 'A':
    env[int(L['title']['start'] * SR):] = 0.42
if PART == 'G':
    env[int(L['end']['start'] * SR):] = 0.2
kk = int(0.25 * SR)
cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - kk // 2, 0, len(env)); hi = np.clip(lo + kk, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
mix = np.stack([voice, voice], 1) * 0.9 + music * env[:, None]
vmax = np.abs(voice).max()


def chime():
    """加点：上がる2音（E6→B6）の柔らかいチャイム"""
    n = int(0.9 * SR); tt = np.arange(n) / SR
    x = 0.6 * np.sin(2 * np.pi * 1318.5 * tt) * np.exp(-tt * 6) + 0.5 * np.sin(2 * np.pi * 1975.5 * np.clip(tt - 0.11, 0, None)) * np.exp(-np.clip(tt - 0.11, 0, None) * 5) * (tt > 0.11)
    return np.stack([x * 0.85, x], 1)


def ping():
    """通知音：柔らかい2音（A5→E6）。LINE の通知を思わせるが、実在の通知音は使わない（自作の正弦波）"""
    n = int(0.7 * SR); tt = np.arange(n) / SR
    t2 = np.clip(tt - 0.09, 0, None)
    x = 0.55 * np.sin(2 * np.pi * 880 * tt) * np.exp(-tt * 14) * (tt < 0.09 + 0.2) + 0.6 * np.sin(2 * np.pi * 1318.5 * t2) * np.exp(-t2 * 7) * (tt > 0.09)
    return np.stack([x * 0.9, x], 1)


def thud():
    """減点：低い鈍い音（60Hz→40Hz に落ちる短い正弦波＋少しのノイズ）"""
    n = int(0.6 * SR); tt = np.arange(n) / SR
    f = 62 - 22 * np.clip(tt / 0.3, 0, 1)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7) + 0.15 * np.random.default_rng(5).standard_normal(n) * np.exp(-tt * 30)
    return np.stack([x, x], 1)


if PART == 'A':
    # 「加点は、ゼロです。」：全部の音が止まったところに低い一撃
    x = ping() * vmax * 0.5; i0 = int((o08['start'] - 0.7) * SR); mix[i0:i0 + len(x)] += x; fx_used.append(('o08', 'ping'))
else:
    fx = chapter_sfx(SR) / 0.9 * (vmax * 0.9)
    for c in [l for l in tl if l['id'] in BEDS or l['id'] == 'c9']:
        i0 = int(c['start'] * SR); m = min(len(fx), len(mix) - i0); mix[i0:i0 + m] += fx[:m]; fx_used.append((c['id'], 'card'))
# 採点の音：1つの文で最初の1回だけ（鳴らしすぎない）
last = -9.0
for l in tl:
    if not l['text']: continue
    hits = [(l['text'].find(w), kind) for w, kind in (('連絡が来た', 'ping'), ('連絡くれて', 'ping'), ('最近どうしたの', 'ping'), ('即終了', 'down'), ('ただの撤退', 'down'), ('一気に冷め', 'down'))]
    hits = sorted([h for h in hits if h[0] >= 0])
    if not hits: continue
    j, kind = hits[0]
    at = l['start'] + (l['end'] - l['start']) * (j + 2) / len(l['text'])
    if at - last < 6.0: continue
    x = (ping() * 0.3 if kind == 'ping' else thud() * 0.45) * vmax
    i0 = int(at * SR); m = min(len(x), len(mix) - i0); mix[i0:i0 + m] += x[:m]; fx_used.append((l['id'], kind, round(at, 2))); last = at
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / f'_mix{PART}.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / f'part{PART}.m4a')], check=True)
raw.unlink()
fr = 30; hop = SR // fr
amp = [float(np.sqrt(np.mean(voice[i * hop:(i + 1) * hop] ** 2))) for i in range(len(voice) // hop)]
mx = max(amp) or 1
amp = [round(min(1.0, (v / mx) ** 0.7 * 1.25), 3) for v in amp]
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb, 'amp': {'start': 0.0, 'fps': fr, 'v': amp}}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2)); print('fx', fx_used)
