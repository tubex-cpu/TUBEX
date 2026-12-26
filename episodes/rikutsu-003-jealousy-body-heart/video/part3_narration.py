"""rikutsu-003 全編・後半（第6章〜第9章と締め）。社長 2026-12-02「動画を全て完成させてください」。
声は VOICEVOX:雀松朱司（ローカルの公式エンジン・無料）。台本 v10（03_script_narration.txt）の文をそのまま読む（行は台本から取り出し、id と間だけを付けた）。
最後にエンドカード（約6.5秒、語りなし）。BGM は場面ごとに作曲（kit/audio/bgm.py・FluidR3_GM〈MIT〉）し、最後は解決する和音で静かに消える。
書き出し：video/public/episodes/rikutsu-003-intro/part3_body.m4a と part3_timeline.json。使い方: python3 part3_narration.py"""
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

# (id, 文, 後ろの間〈秒〉)。'#' で始まる id は語りのない間（章の扉・エンドカード）
LINES = [
    ('#c6', '', 3.2),
    ('g1', '週末の都心を歩けば、視界の中に必ずと言っていいほど入ってくる光景があります。', 0.45),
    ('g2', '中年男性と、若い女性の、どこか不自然なペア。', 0.45),
    ('g3', '親子にしては距離が近く、恋人にしては空気の噛み合い方が少し違う。', 0.45),
    ('g4', 'それがいわゆる、パパ活です。', 0.8),
    ('g5', 'この言葉は、2015年ごろから広がり、2年ほどで専用のアプリまで登場しました。', 0.45),
    ('g6', 'なぜ、こんな関係が成り立つのか。', 0.45),
    ('g7', '答えは、30年以上前の大きな調査にあります。', 0.45),
    ('g8', '心理学者のバスは、37の文化圏の1万人以上に、結婚相手に何を求めるかを聞きました。', 0.45),
    ('g9', '女性は、男性よりも、経済力のある相手を求めていました。', 0.45),
    ('g10', '男性は、女性よりも、若さと見た目を求めていました。', 0.45),
    ('g11', '2020年、45か国の1万4000人以上で同じ調査をやり直しても、この差は、はっきり残っていました。', 0.45),
    ('g12', 'パパ活は、この2つの好みが、お金を通して、そのまま出会う場所です。', 0.45),
    ('g13', '男性は、経済力を見せて、若い女性に選ばれる。', 0.45),
    ('g14', 'トリヴァースの理論で言えば、負担の小さい側が、自分の持っているものを見せて、選ぶ側に選ばれようとする。', 0.45),
    ('g15', 'パパ活が満たしている5つ目の欲求は、「選ばれること」です。', 0.8),
    ('g16', '日本の全国調査でも、年収が高い男性ほど性風俗の経験率が高く、経済力があるほど、夜の街のサービス全体に手が届きやすくなります。', 0.45),
    ('#c7', '', 3.2),
    ('o1', 'ここまでの5つの欲求。', 0.55),
    ('o2', '体、新しさ、「男」として見られること、恋人の時間、選ばれること。', 0.45),
    ('o3', 'けれど、すべての男性が夜の街に通うわけではありません。', 0.45),
    ('o4', '同じ脳の仕組みを持ちながら、通う男性と、通わない男性がいる。', 0.45),
    ('o5', 'その差は、どこから来るのか。', 0.7),
    ('o6', '1つ目の答えは、絆の物質、オキシトシンです。', 0.45),
    ('o7', '2012年の実験で、研究チームは、男性に鼻からオキシトシンを吸わせ、魅力的な女性の実験者に近づいてもらいました。', 0.45),
    ('o8', 'どこで立ち止まるのが、ちょうどいいか。', 0.45),
    ('o9', '恋人がいる男性は、プラセボ、つまり偽薬のときより、魅力的な女性とのあいだに10センチから15センチ、広い距離を取りました。', 0.45),
    ('o10', '独身の男性では、変わりませんでした。', 0.45),
    ('o11', '翌年の実験では、恋人のいる男性20人の脳で、報酬系が、知り合いの女性の顔よりも、恋人の顔に強く反応しました。', 0.45),
    ('o12', '男性の脳の中では、綱引きが起きています。', 0.45),
    ('o13', '新しい女性に反応する、ドーパミンの回路。', 0.45),
    ('o14', '今の女性に引き戻す、絆の回路。', 0.45),
    ('o15', 'どちらの綱が強く引くかで、夜の街に向かうかどうかが変わります。', 0.8),
    ('o16', '2つ目の答えは、男性ホルモンです。', 0.45),
    ('o17', 'フィリピンのセブ市で、独身で子どものいない、平均21歳の男性465人を、4年半追いかけた研究があります。', 0.45),
    ('o18', '父親になった男性は、テストステロンが、朝の値で26パーセント、夜の値で34パーセント下がりました。', 0.45),
    ('o19', '独身のままの男性の下がり方は、12パーセントと14パーセント。', 0.45),
    ('o20', '1日3時間以上、子どもの世話をする父親は、さらに低くなっていました。', 0.45),
    ('o21', '男性の体は、家族を持つと、相手を探すモードを自分で下げるのです。', 0.7),
    ('o22', 'ところが、例外がいます。', 0.55),
    ('o23', '恋人や配偶者がいる男性に、縛られない関係をどれくらい望むかを聞いた研究では、それを強く望む男性のテストステロンは、独身の男性と同じくらいの高さでした。', 0.45),
    ('o24', '相手がいても、体はまだ、女性を探すモードのまま。', 0.45),
    ('o25', '綱引きの片方の綱が、緩んでいない男性たちです。', 0.8),
    ('o26', '3つ目の答えは、遺伝子です。', 0.55),
    ('o27', 'スウェーデンの双子552組の研究では、絆に関わるバソプレシンの遺伝子のある型を2つ持つ男性は、この1年に「離婚の危機」を経験したと答えた人が、15パーセントから34パーセントへと、倍以上に増えました。', 0.45),
    ('o28', 'アメリカの大学の若者181人の研究では、ドーパミンを受け取る遺伝子の長い型を持つ人は、一夜限りの関係を持った経験が45パーセント。', 0.45),
    ('o29', '持たない人の24パーセントの、およそ2倍でした。', 0.45),
    ('o30', 'フィンランドの双子の調査では、この1年に浮気をしたかどうかの違いのうち、男性で約62パーセントが、遺伝で説明できました。', 0.45),
    ('o31', 'ただし、研究チームは、はっきり念を押しています。', 0.45),
    ('o32', 'この遺伝子の型で、一人一人の行動を予測することはできない。', 0.45),
    ('o33', '浮気の遺伝子と呼ぶのは早い。', 0.55),
    ('o34', '遺伝子は、綱を引く力を少し変えるだけで、どちらに歩くかを決めるのは、遺伝子ではありません。', 1.0),
    ('#c8', '', 3.2),
    ('y1', 'ここまで聞いて、心のどこかで、こんな計算をした男性がいるかもしれません。', 0.45),
    ('y2', '「体を買う店に行かなければ、浮気ではない」と。', 0.45),
    ('y3', 'キャバクラで話すだけなら、レンタル彼女とデートするだけなら、体の関係はないのだから、浮気ではない。', 0.45),
    ('y4', '「ただ飲んだだけ」「体は何もない」。', 0.45),
    ('y5', '男性にとってはそれで完結する言い訳でも、テーブルに置かれたスマホに、見知らぬ女性からの通知が光った瞬間、リビングの空気は一瞬で凍りつきます。', 0.45),
    ('y6', 'では、女性たちは、どう考えているのか。', 0.7),
    ('y7', '2023年、20代から50代の男女2,000人に、恋人や配偶者の何を浮気と思うかを聞いた民間の調査があります。', 0.45),
    ('y8', '性風俗に行くことを浮気だと答えたのは、男性40パーセント、女性47パーセント。', 0.45),
    ('y9', '大きな差はありません。', 0.55),
    ('y10', 'ところが、「相手に気持ちが動いたら浮気」と答えたのは、男性39パーセントに対して、女性は71パーセントでした。', 0.45),
    ('y11', '男性が安全だと思った行動。', 0.55),
    ('y12', 'キャバクラで「男」として見られること。', 0.45),
    ('y13', 'レンタル彼女と恋人の時間を過ごすこと。', 0.45),
    ('y14', '画面の向こうの女性とつながること。', 0.45),
    ('y15', 'マッチングアプリに登録すること。', 0.45),
    ('y16', 'SNSのDMで、女性とやり取りすること。', 0.45),
    ('y17', 'それはどれも、恋の回路、つまり気持ちを動かすための行動です。', 0.45),
    ('y18', 'そして女性の7割は、気持ちが動いたら浮気だと考えています。', 0.45),
    ('y19', '2026年、30代から60代の既婚者1,000人あまりに聞いた民間の調査では、既婚者がマッチングアプリに登録することを不倫だと答えた人は、およそ74パーセント。', 0.45),
    ('y20', '配偶者がアプリやSNSで異性とやり取りすることを不倫だと答えた人も、およそ72パーセントでした。', 0.45),
    ('y21', '会っていなくても、触れていなくても、既婚者の7割以上にとって、アプリへの登録やDMのやり取りは、すでに不倫なのです。', 0.8),
    ('y22', '7割。この数字を、あなたは多いと感じますか。それとも、少ないと感じますか。', 1.2),
    ('y23', 'では、体だけなら、妻は割り切るのか。', 0.45),
    ('y24', '1992年、心理学者のバスたちは、アメリカの大学生に、恋人の体の浮気と心の浮気のどちらがつらいかを聞きました。', 0.45),
    ('y25', '体の浮気を選んだのは、男子学生の60パーセント、女子学生は17パーセント。', 0.45),
    ('y26', '「女は心、男は体」。', 0.55),
    ('y27', 'ずっと、そう言われてきました。', 0.45),
    ('y28', 'ところが、2002年、別の研究チームが、二択ではなく点数で答えさせると、男女の差は消え、男性も女性も、体の浮気のほうに強く嫉妬していました。', 0.45),
    ('y29', '日本でも、2023年の大学生の調査で、恋人がいる女性の47パーセントが、体の浮気をよりつらいと答えました。', 0.45),
    ('y30', '恋人がいる男性の48パーセントと、ほとんど同じです。', 0.45),
    ('y31', 'つまり、男性が一つずつ分けて満たしている欲求は、どれも女性にとっては浮気です。', 0.45),
    ('y32', '体を買えば、体の浮気。', 0.55),
    ('y33', '恋人の時間や、「男」として見られる時間を買えば、心の浮気。', 0.45),
    ('y34', '男性の脳は、体と心を別々に切り分けられても、女性の側では、切り分けられていません。', 1.0),
    ('#c9', '', 3.2),
    ('z1', 'なぜ男性は、浮気をしたくなるのか。', 0.45),
    ('z2', '答えは、1つの欲求ではありませんでした。', 0.45),
    ('z3', '夜の街のサービスが示すとおり、男性が浮気に求めるものは、5つの欲求に分かれています。', 0.45),
    ('z4', '体。', 0.55),
    ('z5', '新しさ。', 0.55),
    ('z6', '「男」として見られること。', 0.55),
    ('z7', '恋人の時間。', 0.55),
    ('z8', 'そして、選ばれること。', 0.55),
    ('z9', 'それぞれの欲求の裏に、進化の戦略、ドーパミンの回路、ほめられる報酬、恋の回路、そして、女性は経済力を、男性は若さを求めるという、男女の好みの違いがありました。', 0.45),
    ('z10', 'もし、あなたの中に浮気をしたい気持ちがあるなら、まず、自分が本当に欲しいものがどれなのかを見てください。', 0.45),
    ('z11', '体なのか。', 0.55),
    ('z12', '新しさなのか。', 0.55),
    ('z13', '「男」として見られることなのか。', 0.45),
    ('z14', '恋人のような時間なのか。', 0.55),
    ('z15', '誰かに選ばれることなのか。', 0.55),
    ('z16', '本当に欲しいものが分かれば、その気持ちの正体が分かります。', 0.45),
    ('z17', 'そして、その中の1つ、新しさは、夫婦の間でも作れることが、実験で分かっています。', 0.45),
    ('z18', '2000年、アメリカの研究チームは、夫婦や恋人どうしに、二人で一緒に、初めて経験する、少し刺激的な課題を、たった7分間やってもらいました。', 0.45),
    ('z19', 'すると、ありふれた課題をやった二人より、関係の満足度がはっきり上がったのです。', 0.45),
    ('z20', '研究チームは、新婚のあとに関係の満足度が下がる理由の1つは、退屈だと書いています。', 0.45),
    ('z21', 'さらに、結婚して平均21年の夫婦を調べた研究では、今も相手に強い恋心があると答えた人に配偶者の写真を見せると、恋の始まりの人と同じ、ドーパミンを分泌する領域が働きました。', 0.45),
    ('z22', '長い結婚でも、「恋の回路」は消えるとは限らないのです。', 0.9),
    ('z23', '2015年、3600万人の情報が流れ出したサイトで、男性たちは、そこにいない女性を追いかけていました。', 0.45),
    ('z24', '男性が浮気に求めるものは、体だけではない。', 0.45),
    ('z25', '新しさ、「男」として見られること、恋人の時間、選ばれること。', 0.45),
    ('z26', '夜の街は、その欲求を一つずつ満たしてくれます。', 0.45),
    ('z27', 'けれど、どれを選んでも、女性の側から見れば浮気です。', 0.45),
    ('z28', '浮気をしたくなるのは、あなたの脳で起きている、ごく自然な化学反応です。', 0.45),
    ('z29', 'けれど、脳が反応することと、行動に移すことは別です。', 1.0),
    ('z30', '恋にも欲にも、化学があります。', 0.8),
    ('z31', 'このチャンネル「恋と欲の化学」では、恋愛や人間の欲望の裏にある仕組みを、心理学や脳科学の研究から解き明かしていきます。', 0.45),
    ('z32', '感情の裏側にある本当の理由を知りたい方は、ぜひチャンネル登録をして、次の動画でお会いしましょう。', 0.45),
    ('#end', '', 6.5),
]
READ = [('「', ''), ('」', ''), ('3600万人', 'さんぜんろっぴゃくまんにん'), ('1,000人', '1000人'), ('2,000人', '2000人'), ('一夜限り', 'いちやかぎり'), ('一人一人', 'ひとりひとり'),
        ('一つずつ', 'ひとつずつ'), ('SNS', 'エスエヌエス'), ('DM', 'ディーエム'), ('1万4000人', 'いちまんよんせんにん'), ('1万人', 'いちまんにん'),
        ('朝の値', '朝のあたい'), ('夜の値', '夜のあたい'), ('小さい', 'ちいさい'), ('雄', 'オス'), ('雌', 'メス'), ('知りたい方は', '知りたいかたは')]  # 社長 2026-12-02・03 の読みの指摘
NEW_READ = ('値', '小さい', '雄', '雌', '知りたい方は')


CACHE = Path('/tmp/claude-0/rikutsu003_vv_cache'); CACHE.mkdir(parents=True, exist_ok=True)


def vv(text):
    import hashlib
    key = CACHE / (hashlib.sha1(f'{SPEAKER}|{SPEED}|{text}'.encode()).hexdigest() + ('_r2' if any(w in text for w in NEW_READ) else '') + '.npy')
    if key.exists() and not any(w in text for w in NEW_READ):
        return np.load(key)
    x = _vv(text); np.save(key, x); return x


def _vv(text):
    for a, b in READ:
        text = text.replace(a, b)
    q = urllib.parse.urlencode({'text': text, 'speaker': SPEAKER})
    aq = json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / '_p3.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
    with wave.open(str(tmp)) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float64) / 32768
    tmp.unlink()
    return x


def subs(text, start, end, maxlen=22):
    """字幕：下に1行（22字目安）。句読点で区切り、長い句は真ん中に近い切れ目（助詞の後ろ・かぎ括弧の前後）で割る。
    3字以下の切れ端は前の行に寄せる。時間は文字数で割り振る"""
    def split(p):
        if len(p) <= maxlen:
            return [p]
        cands = []
        for i in range(4, len(p) - 3):
            prev, nxt = p[i - 1], p[i]
            ok = nxt == '「' or prev == '」' or (prev in 'のをにがはでともへ' and nxt not in '、。」をにがはでともの')
            inside = p[:i].count('「') > p[:i].count('」')  # かぎ括弧の中では切らない
            if ok and not inside:
                cands.append(i)
        if not cands:
            cut = len(p) // 2
        else:
            cut = min(cands, key=lambda i: abs(i - len(p) / 2))
        return split(p[:cut]) + split(p[cut:])
    parts = []
    for c in [c for c in __import__('re').findall(r'[^、。]*[、。]?', text) if c]:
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


def lab2(sec):
    """第2章：抑えた分析の曲（Am 系のアルペジオと低い弦、ゆっくり）"""
    s = B.Song(84); s.prog(0, B.HARP); s.prog(1, B.SLOWSTR); s.prog(2, B.FINGBASS)
    beats = sec * 84 / 60; prog = [('A', 'm7'), ('F', 'M7'), ('D', 'm7'), ('E', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c[:3]: s.note(1, p - 12, at, 4, 40)
        for i in range(8): s.note(0, c[i % len(c)] + (12 if i >= 4 else 0), at + i * 0.5, 0.5, 34 + (6 if i % 4 == 0 else 0))
        s.note(2, 12 * 2 + B.N[r], at, 1.5, 56); s.note(2, 12 * 2 + B.N[r], at + 2, 1.5, 48)
        bar += 1
    return s



def finale(sec, resolve_at):
    """第9章：温かいピアノと弦が少しずつ厚くなり、resolve_at で F の和音に解決して、そのまま伸ばす"""
    s = B.Song(72); s.prog(0, B.PIANO); s.prog(1, B.STRINGS); s.prog(2, B.SLOWSTR); s.prog(3, B.CELESTA)
    bpm = 72; beats = sec * bpm / 60; rb = resolve_at * bpm / 60
    prog = [('D', 'm7'), ('Bb', 'M7'), ('F', 'M7'), ('C', 'sus')]; bar = 0
    while (bar + 1) * 4 <= rb:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        grow = min(1.0, at / max(rb, 1))
        for p in c: s.note(1, p - 12, at, 4, int(36 + 14 * grow))
        for i, p in enumerate([c[0], c[2], c[1] + 12, c[2]]): s.note(0, p, at + i, 1.1, int(36 + 10 * grow) + (6 if i == 0 else 0))
        if grow > 0.5: s.note(2, 12 * 2 + B.N[r], at, 4, int(40 + 20 * grow))
        bar += 1
    at = bar * 4  # 解決の手前の端数は C の和音でつなぐ
    if at < rb:
        for p in B.chord('C', 'M', 4): s.note(1, p - 12, at, rb - at, 50)
    for p in B.chord('F', 'add9', 4) + [41, 53]:
        s.note(1, p, rb, beats - rb, 58); s.note(2, p - 12, rb, beats - rb, 52)
    s.note(3, 89, rb, 2, 62); s.note(3, 96, rb + 0.05, 2, 54); s.note(0, 65, rb, 3, 60)
    return s


def play_section(fn, a, b, tail=2.0):
    x = B.play(fn(b - a + tail), b - a + tail, SR)
    tt = np.arange(len(x)) / SR
    env = np.clip(tt / 0.8, 0, 1) * np.clip((b - a + tail - tt) / (tail + 0.6), 0, 1) ** 1.5
    return x * env[:, None]


secs = [(0, L['c7']['start'], night), (L['c7']['start'], L['c8']['start'], lab2), (L['c8']['start'], L['c9']['start'], tense)]
music = np.zeros((int(dur * SR) + SR * 4, 2))
for a, b, fn in secs:
    x = play_section(fn, a, b); i0 = int(a * SR); m = min(len(x), len(music) - i0)
    music[i0:i0 + m] += x[:m]
# 第9章：エンドカードの頭で解決し、最後の2.5秒で無音へ
a9 = L['c9']['start']; res = L['end']['start'] - a9
x = B.play(finale(dur - a9 + 1, res), dur - a9, SR)
tt = np.arange(len(x)) / SR
x *= (np.clip(tt / 1.2, 0, 1) * np.clip((dur - a9 - tt) / 2.5, 0, 1) ** 1.3)[:, None]
i0 = int(a9 * SR); m = min(len(x), len(music) - i0); music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
env = np.full(len(voice), 0.21)  # 社長 2026-12-02「BGM をもう少し小さく」
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.08
env[int(L['end']['start'] * SR):] = 0.29  # エンドカードでは BGM を少し上げる
k = int(0.25 * SR)  # 移動平均（累積和で計算。np.convolve は長い音声で遅すぎる）
cs = np.concatenate([[0.0], np.cumsum(env)]); lo = np.clip(np.arange(len(env)) - k // 2, 0, len(env)); hi = np.clip(lo + k, 0, len(env))
env = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
fin = np.ones(len(voice)); fo = int(2.5 * SR); fin[-fo:] = np.linspace(1, 0, fo) ** 1.3
mix = np.stack([voice, voice], 1) * 0.9 + music * (env * fin)[:, None]
sys.path.insert(0, str(HERE))
from sfx import chapter_sfx  # 社長 2026-12-02「各章の導入時にわかりやすく効果音をつけてほしい」
fx = chapter_sfx(SR) / 0.9 * (np.abs(voice).max() * 0.9)
for cid in ('c6', 'c7', 'c8', 'c9'):
    i0 = int(L[cid]['start'] * SR); m = min(len(fx), len(mix) - i0)
    mix[i0:i0 + m] += fx[:m]
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / '_mix3.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / 'part3_body.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb}, open(HERE / 'part3_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part3', round(dur, 2))
for l in tl: print(l['id'], l['start'], l['end'], l['text'][:20])
