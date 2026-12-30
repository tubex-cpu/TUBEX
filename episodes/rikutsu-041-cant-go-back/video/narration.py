"""rikutsu-041「いいおじさんの色恋スイッチ」（社長の台本 2026-12-29）のナレーション・音楽・効果音・時間割。
声：語りと男＝VOICEVOX:雀松朱司（52、1.22倍）、女性の言葉＝VOICEVOX:冥鳴ひまり（14）。台本の文面は変えない。誤読は READ で直す。
使い方: python3 narration.py <0-19>  ／ --list ／ --kana ／ --nomusic"""
import hashlib, json, threading, re, sys, urllib.request, urllib.parse, wave, subprocess
from pathlib import Path
import numpy as np
HERE = Path(__file__).parent
ROOT = HERE.resolve().parents[2]
sys.path.insert(0, str(ROOT / 'video/kit/audio'))
from voice_polish import polish
import bgm as B
from subs41 import make as make_subs   # 字幕は文節で切る

PART = sys.argv[1]
OUT = ROOT / 'video/public/episodes/rikutsu-041'; OUT.mkdir(parents=True, exist_ok=True)
SPEAKER, SPEED, SR = 52, 1.22, 48000
MINPAUSE = 0.36
CACHE = Path('/tmp/claude-0/rikutsu041_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)
_raw = (HERE.parent / '03_script_source.txt').read_text(encoding='utf-8-sig').replace('\r', '')
CLOSING = ['恋にも欲にも、理屈があります。', '役に立ったと思ったら、高評価で応援してください。', '恋愛と欲望の理屈を、これからも解き明かしていきます。', 'チャンネル登録をして、次の動画でお会いしましょう。']  # 毎回の定型文（社長 2026-12-28「最後のチャンネル登録の定型文は使用して」）
def _clean(l):
    l = l.replace('**', '').strip()
    l = re.sub(r'^## (?=\S)', '### ', l); l = re.sub(r'^# (?!【)', '### ', l); l = re.sub(r'^# ', '## ', l); l = re.sub(r'^【((?:NG|OK)版：[^】]*)】$', r'### \1', l)
    return re.sub(r'(?<=[！？]) +', '', l)
_raw = _raw[_raw.index('# **【導入】'):]   # 題名・想定尺・ナレーション指針は読まない
SRC = [_clean(l) for l in _raw.split('\n')]
while not SRC[-1]: SRC.pop()
assert SRC[-4:] == CLOSING, SRC[-4:]; SRC = SRC[:-4]   # 締めの定型文は台本の最後にもあるので、最後に1回だけ読む（社長 2026-12-29「チャンネル登録の案内が二回あるので最後の一回にして」）

READ = [('何の脈絡', 'なんの脈絡'), ('ございます〜', 'ございまあす'), ('帰すよ', 'かえすよ'), ('に帰されて', 'にかえされて'), ('寸止め', 'すんどめ'), ('軽い褒め', 'かるいほめ'), ('「間」', 'ま'), ('を抱け', 'をだけ'), ('は抱け', 'はだけ'), ('抱きたい', 'だきたい'), ('一段だけ低い', 'いちだんだけひくい'), ('虜', 'とりこ'), ('潔さ', 'いさぎよさ'), ('名残惜し', 'なごりおし'), ('車道側', 'しゃどうがわ'), ('襟', 'えり'), ('甘美', 'かんび'), ('何倍', 'なんばい'), ('なーんてね', 'なあんてね'), ('気持ち悪っ', 'きもちわるっ'), ('笑った時', 'わらったとき'), ('いい人枠', 'いいひとわく'), ('いい人止まり', 'いいひとどまり'), ('今の顔', 'いまの顔'), ('この歳', 'このとし'), ('冴えない', 'さえない'), ('巷の', 'ちまたの'), ('この前提', 'このぜんてい'), ('前提', 'ぜんてい'), ('言ってね', 'いってね'), ('堰を切', 'せきを切'), ('子どものころ、親', '子どものころ、おや'), ('重荷', 'おもに'), ('何気ない', 'なにげない'), ('大変', 'たいへん'), ('元も子も', 'もともこも'), ('一喜一憂', 'いっきいちゆう'), ('会話泥棒', '会話どろぼう'), ('話泥棒', 'はなしどろぼう'), ('①', 'いち、'), ('②', 'に、'), ('③', 'さん、'), ('分厚い', 'ぶあつい'), ('お金', 'おかね'), ('3分間を', '3分かんを'), ('1秒の間', '1秒のま'), ('素の表情', 'すの表情'), ('出す5つ', 'だすいつつ'), ('お忙しい中', 'お忙しいなか'), ('優しい方', 'やさしいかた'), ('年上の方', '年上のかた'), ('身体', 'からだ'), ('すみませ〜ん', 'すみませーん'), ('いや〜', 'いやー'), ('わかります〜', 'わかりますー'), ('してました〜', 'してましたー'), ('勝負所', 'しょうぶどころ'), ('一択', 'いったく'), ('答え合わせ①', '答え合わせ、いち'), ('答え合わせ②', '答え合わせ、に'), ('答え合わせ③', '答え合わせ、さん'), ('【反応の変化】', '反応の変化'), ('サイン①', 'サイン、いち'), ('サイン②', 'サイン、に'), ('サイン③', 'サイン、さん'), ('サイン④', 'サイン、よん'), ('ルール①', 'ルール、いち'), ('ルール②', 'ルール、に'), ('ルール③', 'ルール、さん'), ('ルール④', 'ルール、よん'), ('ルール⑤', 'ルール、ご'), ('手順①', '手順、いち'), ('手順②', '手順、に'), ('手順③', '手順、さん'), ('一途', 'いちず'), ('金目当て', 'かねめあて'), ('真に受け', 'まにうけ'), ('深掘り', 'ふかぼり'), ('放ってお', 'ほおってお'), ('掴みたい方', '掴みたいかた'), ('今気に', 'いま、気に'), ('「金・条件', 'かね、条件'), ('立てて褒めて', '立てて、ほめて'), ('素や本質', 'すや本質'), ('緩さ', 'ゆるさ'), ('ATM', 'エーティーエム'), ('MC', 'エムシー'), ('NO', 'ノー'), ('100%', '100パーセント'), ('旦那さん', 'だんなさん'), ('タチの悪い', 'たちの悪い'), ('タチが悪い', 'たちが悪い'), ('その背中', 'そのせなか'), ('空気を腐ら', 'くうきをくさら'), ('特徴①', '特徴、いち'), ('特徴②', '特徴、に'), ('特徴③', '特徴、さん'), ('特徴④', '特徴、よん'), ('特徴⑤', '特徴、ご'), ('理由①', '理由、いち'), ('理由②', '理由、に'), ('理由③', '理由、さん'), ('理由④', '理由、よん'), ('テスト①', 'テスト、いち'), ('テスト②', 'テスト、に'), ('テスト③', 'テスト、さん'), ('① 癒', 'いち、癒'), ('② 参', 'に、参'), ('③ 元', 'さん、元'), ('④ 相', 'よん、相'), ('4タイプ', 'よんタイプ'), ('2パターン', 'にパターン'), ('月に1回', 'つきにいっかい'), ('1回', 'いっかい'), ('1秒', 'いちびょう'), ('1位', 'いちい'), ('＆', 'と'), ('vs', 'たい'), ('1,000件', 'せんけん'), ('他人事', 'ひとごと'), ('人と結びつ', 'ひとと結びつ'), ('に間を取', 'にまを取'), ('素の自分', 'すの自分'), ('素の笑', 'すの笑'), ('91.9%', '91.9パーセント'), ('49.3%', '49.3パーセント'), ('69.3%', '69.3パーセント'), ('53.9%', '53.9パーセント'), ('%', 'パーセント'), ('師長', 'しちょう'), ('何科', 'なにか'), ('夜勤明け', 'やきんあけ'), ('華金', 'ハナキン'), ('詰められ', 'つめられ'), ('詰める', 'つめる'), ('〇〇ちゃん', 'まるまるちゃん'), ('〇〇さん', 'まるまるさん'), ('ご家族', 'ごかぞく'), ('診てよ', 'みてよ'), ('1人目', 'ひとりめ'), ('もう1人', 'もうひとり'), ('4人の少人数', 'よにんのしょうにんずう'), ('2人から', 'ふたりから'), ('2人とも', 'ふたりとも'), ('1人の', 'ひとりの'), ('2人の男性', 'ふたりの男性'), ('1ヶ月', 'いっかげつ'), ('——', '、'), ('一番の味方', 'いちばんのみかた'), ('罠①', 'わな、いち'), ('罠②', 'わな、に'), ('罠③', 'わな、さん'), ('技術①', '技術、いち'), ('技術②', '技術、に'), ('技術③', '技術、さん'), ('アクション①', 'アクション、いち'), ('アクション②', 'アクション、に'), ('アクション③', 'アクション、さん'), ('アクション④', 'アクション、よん'), ('アクション⑤', 'アクション、ご'), ('【', ''), ('】', '。'), ('間の取り方', 'まの取り方'), ('方ほど', 'かたほど'), ('くなった方も', 'くなったかたも'), ('があった方', 'があったかた'), ('何でも', 'なんでも'), ('一言添え', 'ひとこと添え'), ('を開けば', 'をひらけば'), ('無意識に行って', '無意識におこなって'), ('が下ります', 'がおります'), ('目と声', 'めと声'), ('背負わず', 'せおわず'), ('！', '。'),
        ('声と間', '声とま'), ('1・2・3・4の数字だけ', 'いち、に、さん、よんの数字だけ'), ('外面（そとづら）', 'そとづら'), ('胆力（たんりょく）', 'たんりょく'), ('30・50・70', '30、50、70'), ('〜', 'から'), ('→', '、'), ('／', '、'), ('弾けます', 'ハジケます'), ('心を預け', 'こころを預け'), ('気持ち悪が', '気持ちわるが'),
        ('無力感', 'むりょくかん'), ('疑問形', 'ぎもんけい'), ('進行形', 'しんこうけい'), ('深い話', 'ふかいはなし'), ('気を遣', '気をつか'), ('避けがち', 'さけがち'), ('仮面を被', '仮面をかぶ'), ('を被', 'をかぶ'), ('世間話', 'せけんばなし'), ('観察眼', 'かんさつがん'),
        ('誤変換', 'ごへんかん'), ('生の感情', 'なまの感情'), ('潜る', 'もぐる'), ('立ち振る舞い', 'たちふるまい'), ('あの時', 'あのとき'), ('じゃあ次これ', 'じゃあつぎ、これ'), ('かいた方も', 'かいたかたも'), ('思った方も', 'おもったかたも'), ('されて疲れた', 'されて、つかれた'),
        ('タメ口', 'ためぐち'), ('今お話し', 'いまお話し'), ('下がる', 'さがる'), ('の箱', 'のはこ'),
        ('（笑）', ''), ('（', '、'), ('）', '、'), ('」「', '、'), ('「', ''), ('」', ''), ('『', ''), ('』', ''), ('――', '、'), ('……', '、'), ('…', '、'), ('＝', '、イコール、'),
        ('〇〇', 'まるまる'), ('OK', 'オーケー'), ('LINE', 'ライン'), ('SNS', 'エスエヌエス'),
        ('2人きり', 'ふたりきり'), ('あの2人', 'あのふたり'), ('2人の', 'ふたりの'), ('1人', 'ひとり'), ('一人', 'ひとり'), ('1つ', 'ひとつ'), ('2つ', 'ふたつ'), ('3つ', 'みっつ'), ('4つ', 'よっつ'), ('5つ', 'いつつ'),
        ('どんな人か', 'どんなひとか'), ('素の開示', 'すの開示'), ('他の', 'ほかの'), ('角を立てる', 'かどを立てる'), ('少し間が空いて', 'すこし、まが空いて'), ('この辺で', 'このへんで'), ('品よく', 'ひんよく'), ('この前', 'このまえ'), ('90〜120分', '90から120分'), ('翌日〜3日', '翌日からみっか'),
        ('数日後', 'すうじつご'), ('足切り', 'あしきり'), ('グラスが空に', 'グラスがからに'), ('グラスが空く', 'グラスがあく'), ('親密度', 'しんみつど'), ('免罪符', 'めんざいふ'), ('いい人', 'いいひと'), ('一切', 'いっさい'), ('何歳', 'なんさい'), ('大人', 'おとな')]
DICT = {'メンヘラ': ('メンヘラ', 0), 'ハナキン': ('ハナキン', 0)}   # 途中で切れて読まれる語は、音声エンジンの辞書に1語として登録する（社長 2026-12-25）
_dict_done = False
def _dict():
    global _dict_done
    if _dict_done: return
    U = 'http://127.0.0.1:50021/user_dict'; have = {v['pronunciation'] for v in json.load(urllib.request.urlopen(U)).values()}
    for w, (p, a) in DICT.items():
        if p not in have: urllib.request.urlopen(urllib.request.Request(U + '_word?' + urllib.parse.urlencode({'surface': w, 'pronunciation': p, 'accent_type': a, 'word_type': 'COMMON_NOUN', 'priority': 9}), method='POST'))
    _dict_done = True
def _query(t, sp=SPEAKER):
    _dict()
    q = urllib.parse.urlencode({'text': t, 'speaker': sp})
    return json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))


PAREN = re.compile(r'（(?!笑）|そとづら）|たんりょく）)[^（）]*）')   # （）の中は読み上げない（社長 2026-12-25）。字幕にも出さず、画面の文字で見せる
LONGP = {}     # 長い（）が文の途中にある行：その場所の間の長さ（画面の文字を読む時間）
def spoken(text): return PAREN.sub('', text)
def hold(text):
    """文の終わりの（）を画面で読む時間（秒）"""
    m = re.search(r'（(?!笑）|そとづら）|たんりょく）)([^（）]*)）[：。]?$', text)
    if not m: return 0.0
    return 11.0 if m.start() == 0 else round(min(4.6, max(0.5, len(m[1]) * 0.1)), 2)
def longpause(text):
    """文の途中の長い（）は「、」を置いて間を取る。読ませる文を返す"""
    ms = [m for m in PAREN.finditer(text) if len(m[0]) >= 14 and not re.fullmatch('[：。]?', text[m.end():])]
    if not ms: return spoken(text)
    out, p, idx = '', 0, []
    for m in ms:
        e = m.end(); q = '」' if text[e:e + 1] == '」' else ''
        out += spoken(text[p:m.start()]) + q + '、'; p = e + len(q)
        idx.append(sum(1 for a in _query(reading(out + 'あ'))['accent_phrases'] if a.get('pause_mora')) - 1)
    out += spoken(text[p:]); LONGP[reading(out)] = {str(i): 1.5 for i in idx}
    return out


def reading(text):
    t = re.sub(r'^(\d+)\.\s*', r'\1、', text)   # 「9. 靴は」が「きゅうくつ」に聞こえないよう番号の後に間
    for a, b in sorted(READ, key=lambda r: -len(r[0])):
        t = t.replace(a, b)
    return t


def vv(text, SPEED=SPEED, SPEAKER=SPEAKER):
    """音声と、文の中の「間」（読点・句点などの pause_mora）の終わりの時刻（秒）を返す"""
    t = reading(text)
    lp = LONGP.get(t, {}); key = CACHE / hashlib.sha1((f'{SPEAKER}|{SPEED}|{MINPAUSE}|{t}' + (str(lp) if lp else '')).encode()).hexdigest()
    if key.with_suffix('.npy').exists():
        return np.load(key.with_suffix('.npy')), json.load(open(key.with_suffix('.json')))
    aq = _query(t, SPEAKER); np_ = 0
    for ap in aq['accent_phrases']:
        if ap.get('pause_mora'):
            ap['pause_mora']['vowel_length'] = max(ap['pause_mora']['vowel_length'], MINPAUSE, lp.get(str(np_), 0) * SPEED); np_ += 1
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.12)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / f'_p41{PART}_{threading.get_ident()}.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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
    lp = LONGP.get(t, {}); np_ = 0; key = CACHE / ('m_' + hashlib.sha1((f'{SPEAKER}|{MINPAUSE}|{t}' + (str(lp) if lp else '')).encode()).hexdigest() + '.json')
    if key.exists():
        return json.load(open(key))
    aq = _query(t)
    tt, st = 0.05, []
    for ap in aq['accent_phrases']:
        for m in ap['moras']:
            st.append(tt); tt += (m.get('consonant_length') or 0) + m['vowel_length']
        if ap.get('pause_mora'):
            tt += max(ap['pause_mora']['vowel_length'], MINPAUSE, lp.get(str(np_), 0) * SPEED); np_ += 1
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



FEMALE = 14          # 女性のせりふ・心の声＝VOICEVOX:冥鳴ひまり（社長 2026-12-25「１番に女性の声を変更して」。それまでは九州そら 16）
_CUT = {0: '## 【導入】', 1: '## 【第1章', 2: 'そして、一番の惨劇', 3: 'これが、40代の男が必ず', 4: '## 【第2章', 5: '### 2つ目', 6: '### 3つ目', 7: '## 【第3章', 8: '### 境界線②', 9: '### 境界線③', 10: '## 【第4章', 11: '### GOサイン②', 12: '## 【第5章', 13: '### 演出2', 14: '### 演出3', 15: '### 演出4', 16: '### 演出5', 17: 'これを食らった女性', 18: '## 【第6章', 19: '最後に、次のデート'}
ORDER = list(_CUT)
_st = [next(i for i, l in enumerate(SRC) if l.startswith(c)) for c in _CUT.values()] + [len(SRC)]
assert _st == sorted(_st), _st
PARTS = dict(zip(ORDER, zip(_st, _st[1:])))
k = int(PART)
a0, b0 = PARTS[k]
# 段落まるごとが女性の言葉のもの（出だしで見分ける）
WOMAN = ['「この人といると楽', '「この人は絶対に私', '「えっ、今の何', '「普段あんなに', '「せっかくドキッと', '「結局、男としての覚悟', '「欲しがられているのに', '「あと一歩で触れ', '「ああ、こういうチャラ']
# 文の途中の女性の言葉。そこだけ女性の声にする（出だしで見分ける。038 から）
INW = ['この人といると楽', '変な下心もなさそう', 'え、今まで優しかった', '私を特別扱いしてくれる', 'ああ、こういうチャラ', '漫画の真似かな', '背伸びしてるな', '何この人、キモい', '本気で言われてる', '早く帰りたい', 'あ、そういえば', 'この人との無言の', 'あ、ありがとうございます', 'えっ、本当ですか', '〇〇さんに言われると', 'あ、今、雑談が終わって', 'ありがとう（誰にでも', '次はいつ会えますか']
def inw(x):
    """1文を、女性の言葉とそれ以外に分ける。続く部分とは短い間でつなぐ（種類 j）"""
    out, p = [], 0
    for m in re.finditer(r'「[^「」]*」', x):
        if not any(m[0][1:].startswith(w) for w in INW): continue
        if x[p:m.start()].strip(): out.append((x[p:m.start()].strip(), 'n', 'j'))
        out += [(a, b, 'j') for a, b, _ in quoted(m[0], 'w')]; p = m.end()
    if not out: return [(x, 'n', '')]
    r = x[p:].strip()
    if re.search('[ぁ-んァ-ヶ一-龠]', r): out.append((r, 'n', ''))
    else: out[-1] = (out[-1][0], out[-1][1], '')
    return out
# 男→女→男…の掛け合いが1行に並ぶもの
ALT = []


def quoted(q, who):
    """かぎ括弧ごとの言葉を1文ずつに分け、画面では1文ずつ括弧で囲む"""
    return [('「' + s.rstrip('。') + '」', who, 'd') for s in sentences(q.strip()[1:-1].replace('「', '『').replace('」', '』'))]


def segs(s):
    """1行を (文, 声, 種類) に分ける。種類：h＝見出し、d＝せりふ、''＝語り"""
    s = re.sub(r'^\s*(-|・)\s+|^・', '', s).strip()
    if re.match(r'^#{3,4} ', s): return [(s.lstrip('# ').strip(), 'n', 'h')]
    m = re.match(r'^(男|女)：(「.*」)$', s)
    if m: return quoted(m[2], 'w' if m[1] == '女' else 'm')
    if '→' in s and not re.search(r'「[^」]*→', s):
        out = []
        for i, p in enumerate(x.strip() for x in s.split('→')):
            m = re.match(r'^（心の声：(.*)）$', p)
            if m: out += [('「' + x.rstrip('。') + '」', 'w', 'd') for x in sentences(m[1])]; continue
            m = re.match(r'^女性の脳内：(「.*」)$', p)
            if m: out += [('女性の脳内。', 'n', '')] + quoted(m[1], 'w'); continue
            m = re.match(r'^(「[^」]*」)（(.*)）$', p)
            if m and i: out += quoted(m[1], 'w') + [(m[2] + '。', 'n', '')]; continue
            out += segs(p)
        return out
    m = re.match(r'^([^「」]{2,40}：)\s*(「.*」)$', s)
    if m and '」' not in m[2][:-1]:
        return [(m[1], 'n', '')] + quoted(m[2], 'w' if re.match(r'^(開始\d+分|解散直後)', m[1]) else 'm')
    if re.match(r'^「[^」]*」$', s) and len(s) > 8:
        return quoted(s, 'w' if any(s.startswith(w) for w in WOMAN) else 'm')
    if any(s.startswith(a) for a in ALT):
        qs = re.findall(r'「[^」]*」', s); out = []
        for i, q in enumerate(qs): out += quoted(q, 'mw'[i % 2])
        assert ''.join(qs) == s, s
        return out
    m = re.match(r'^([^「」]{2,40}：)(.+)$', s)
    if m: return [(m[1], 'n', '')] + [y for x in sentences(m[2]) for y in inw(x)]
    return [y for x in sentences(s) for y in inw(x)]


HUSH = {'09014': 3.4, '10008': 3.4, '12011': 3.4, '19012': 5.4}   # 台本の「3秒見つめる」「2〜3秒の沈黙」「5秒」を、語りも音楽も引いて実際に体験させる
CARD = {1, 4, 7, 10, 12, 18}      # 章の扉を出すパート
CHAPTITLE = next((SRC[i].lstrip('# ') for i in range(a0, -1, -1) if SRC[i].startswith('## ')), '')
CHAPTITLE = re.sub(r'（[\d:〜]+）$', '', CHAPTITLE)
COLD = 1.0 if k == 0 else 0.6 if k in CARD else 0.3
LINES, WHO, n = [], {}, 0
if k in CARD: LINES.append(('#chap', '', 4.6))
for s in SRC[a0:b0]:
    if not s or s.startswith('## ') or re.match(r'^-+$', s): continue
    for tx, who, kind in segs(s):
        if not re.search(r'[ぁ-んァ-ヶ一-龠0-9A-Za-z]', tx): continue
        n += 1; sid = f'{k:02d}{n:03d}'; WHO[sid] = (who, kind)
        gap = 0.18 if kind == 'j' else 0.8 if kind == 'h' else 0.45 if kind == 'd' else 0.3 if tx.endswith('：') else 0.72 if len(tx) <= 14 else 0.6 if len(tx) <= 30 else 0.52
        gap = HUSH.get(sid, gap); LINES.append((sid, tx, gap))
if k == 0: LINES.append(('#title', '', 7.5))
elif k == 19:
    for i, tx in enumerate(CLOSING): LINES.append((f'end{i}', tx, 0.6)); WHO[f'end{i}'] = ('n', '')
    LINES.append(('#end', '', 4.0))
else: LINES.append(('#tail', '', 1.2 if k in (3, 6, 9, 11, 17) else 0.35))
if '--list' in sys.argv:
    for sid, tx, g in LINES: print(sid, ''.join(WHO.get(sid, ('', ''))), tx)
    sys.exit()
def tidy(sb):
    """字幕の途中で切れて片方だけ残った『』を外す"""
    for x in sb:
        if x['text'].count('『') != x['text'].count('』'): x['text'] = x['text'].replace('『', '').replace('』', '')
    return sb


if '--kana' in sys.argv:
    from concurrent.futures import ThreadPoolExecutor
    def kana(l):
        if l[0].startswith('#'): return None
        if not spoken(l[1]): return None
        aq = _query(reading(spoken(l[1]))); return [l[0], l[1], reading(spoken(l[1])), ''.join(''.join(m['text'] for m in ap['moras']) + ('、' if ap.get('pause_mora') else '') for ap in aq['accent_phrases'])]
    with ThreadPoolExecutor(4) as ex: rows = [r for r in ex.map(kana, LINES) if r]
    json.dump(rows, open(CACHE / f'kana{k}.json', 'w'), ensure_ascii=False); print(k, len(rows)); sys.exit()

if '--subs' in sys.argv:   # 音声・時刻はそのままで、字幕の切れ目だけ作り直す
    _o = json.load(open(HERE / f'part{PART}_timeline.json')); _o['subs'] = [s for l in _o['lines'] if l['text'] for s in make_subs(l.get('spoken', l['text']), l['start'], l['end'], mora_cut)]; tidy(_o['subs'])
    json.dump(_o, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1); print('part' + PART, 'subs', len(_o['subs'])); sys.exit()
KEEP = '--keep' in sys.argv
OLD = {l['id']: l for l in json.load(open(HERE / f'part{PART}_timeline.json'))['lines']} if KEEP else {}
t, tl, sb, pcm = COLD, [], [], [np.zeros(int(COLD * SR))]
for sid, text, gap in LINES:
    if sid.startswith('#'):
        tl.append({'id': sid[1:], 'text': '', 'head': text, 'start': round(t, 3), 'end': round(t + gap, 3)})
        pcm.append(np.zeros(int(gap * SR))); t += gap; continue
    SPK = FEMALE if WHO.get(sid, ('n',))[0] == 'w' else SPEAKER
    say, hd = longpause(text), hold(text)
    if not say:   # 行まるごと（）：声は出さず、画面の文字だけで見せる
        tl.append({'id': sid, 'text': text, 'spoken': '', 'hold': hd, 'who': WHO[sid][0], 'kind': WHO[sid][1], 'start': round(t, 3), 'end': round(t, 3)})
        pcm.append(np.zeros(int((hd + gap) * SR))); t += hd + gap; continue
    x, ps = vv(say, SPEED, SPK)
    if KEEP:   # 映像と字幕の時刻を変えずに声だけ差し替える：読みを直した行は、元の長さに合う速さで読み直す
        d0 = OLD[sid]['end'] - OLD[sid]['start']
        if abs(len(x) / SR - d0) > 0.002:
            print('refit', sid, round(len(x) / SR, 3), '->', round(d0, 3))
            x, ps = vv(say, SPEED * max(0.95, (len(x) / SR - 0.13 / SPEED) / (d0 - 0.13 / SPEED)), SPK)   # 遅くするのは5%まで。残りは無音で埋める
        n0 = int(round(d0 * SR)); print('  residual', sid, len(x) - n0) if abs(len(x) - n0) > 2000 else None
        x = np.pad(x, (0, max(0, n0 - len(x))))[:n0]
    d = len(x) / SR
    tl.append({'id': sid, 'text': text, 'who': WHO[sid][0], 'kind': WHO[sid][1], 'start': round(t, 3), 'end': round(t + d, 3)})
    if say != text: tl[-1].update(spoken=say, hold=hd)
    if LONGP.get(reading(say)):   # 間を置いた所で字幕も切る
        cp = [0] + [m.end() for m in re.finditer('」、', say)] + [len(say)]; ct = [0.0] + [mora_cut(say, p, d) for p in cp[1:-1]] + [d]
        for i in range(len(cp) - 1): sb += [{**r, 'text': re.sub('」、$', '」', r['text'])} for r in make_subs(say[cp[i]:cp[i + 1]], t + ct[i], t + ct[i + 1], mora_cut)]
    else: sb += make_subs(say, t, t + d, mora_cut)
    gap += hd; pcm += [x, np.zeros(int(gap * SR))]; t += d + gap
voice = polish(np.concatenate(pcm), SR)
dur = len(voice) / SR
L = {l['id']: l for l in tl}
rng = np.random.default_rng(41)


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
    i0 = max(0, int(at * SR)); m = min(len(x), len(FX) - i0); FX[i0:i0 + m] += x[:m] * g

def kw(id, w, after=False):
    l = L[id]; j = l['text'].find(w)
    if j < 0: raise SystemExit(f'{id} {w}')
    say = l.get('spoken', l['text']); q = l['text'][:j + (len(w) if after else 0)]
    for m in PAREN.finditer(l['text']):
        if m.start() <= j < m.end() and l.get('hold') and re.fullmatch('[：。]?', l['text'][m.end():]): return l['end'] + l['hold'] * (j - m.start()) / len(m[0])
    return l['start'] + mora_cut(say, len(re.sub('（[^）]*$', '', spoken(q))), l['end'] - l['start'])

try:
    from cues41 import cues
    cues(k, L, put, kw, glow, swell, tick)
except ModuleNotFoundError:
    pass
if 'title' in L:   # 題字が出る瞬間：低いうねり＋柔らかいベル（静かめ）
    a_ = L['title']['start']
    put(swell(2.5), a_ - 1.0, 0.5); put(glow(587.3), a_ + 0.4, 0.45); put(glow(880.0), a_ + 0.6, 0.3)

# 音楽：前半・中盤・後半の3曲（songs41.py）
try: from songs41 import music as music3
except ModuleNotFoundError: pass
music = np.zeros((len(FX), 2))
if '--nomusic' not in sys.argv: x = music3(k, dur, SR); music[:len(x)] = x
voice2 = np.zeros(len(FX)); voice2[:len(voice)] = voice
# ナレーション中は BGM を下げる（指示書）。静かめ（020 の社長指示「全体的にうるさいので静かめに」も踏襲）
env = np.full(len(FX), 0.2)
for l in tl:
    if not l['text']: continue
    env[max(0, int((l['start'] - 0.15) * SR)):int((l['end'] + 0.2) * SR)] = 0.08
for _h, _g in HUSH.items():
    if _h in L: env[int((L[_h]['end'] + 0.1) * SR):int((L[_h]['end'] + _g - 0.1) * SR)] = 0.012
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
    raw.unlink()
    _o = json.load(open(HERE / f'part{PART}_timeline.json')); _o['subs'] = tidy(sb); json.dump(_o, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
    print('part' + PART, 'keep', round(dur, 3)); sys.exit()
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
_miss = [x['text'] for x in sb if len(x['text']) > 27]
if _miss: print('LONG SUBS', _miss)
json.dump({'duration': round(dur, 3), 'chapter': CHAPTITLE, 'lines': tl, 'subs': tidy(sb), 'amp': {'start': 0.0, 'fps': fr, 'v': amp}}, open(HERE / f'part{PART}_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part' + PART, round(dur, 2))
