"""rikutsu-003 全編・中盤（第3章〜第5章）。社長 2026-12-02「以上、動画を全て完成させてください」。
part1_narration.py と同じ作り：VOICEVOX:雀松朱司（speaker 52, 速さ 1.34）、台本 v9（03_script_narration.txt 80〜189行）の文をそのまま読む。
BGM は章ごとに作曲（kit/audio/bgm.py の仕組み・FluidR3_GM〈MIT〉）。頭は静かに入り、最後の2.5秒の間で無音まで消える（次の章へつなぐため）。
書き出し：video/public/episodes/rikutsu-003-intro/part2_body.m4a と part2_timeline.json。使い方: python3 part2_narration.py"""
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

# (id, 文, 後ろの間〈秒〉)。'#' で始まる id は語りのない間（章の扉など）
LINES = [
    ('#c3', '', 3.2),
    ('n01', '性風俗には、もう1つ、別の欲求が隠れています。', 0.4),
    ('n02', '2023年、ある研究チームは、性風俗で働く6人の女性に協力してもらい、客の男性516人の記録を分析しました。', 0.4),
    ('n03', '客は、大きく2つのタイプに分かれました。', 0.4),
    ('n04', '恋人のような時間を求めるタイプと、いろいろな相手を試したいタイプ。', 0.4),
    ('n05', 'そして、いろいろな相手を試したいタイプは、すでに決まった女性がいる男性に、多く見られたのです。', 0.4),
    ('n06', 'なぜ、女性がいる男性ほど、新しさを求めるのか。', 0.7),
    ('r1', '動物の世界には、クーリッジ効果という現象があります。', 0.4),
    ('r2', '満ち足りた雄の前に新しい雌が現れると、雄はまた交尾を始める。', 0.4),
    ('r3', '1997年、カナダの研究チームが、雄のラットの脳で、快感と意欲を生む物質、ドーパミンを測りました。', 0.4),
    ('r4', '雌がいるだけで44パーセント増え、同じ雌に満ち足りると、元に戻りました。', 0.4),
    ('r5', 'ところが、別の新しい雌に替えると、ドーパミンは、また34パーセント増えたのです。', 0.8),
    ('v1', '人間の男性でも、同じことが起きます。', 0.4),
    ('v2', '1993年、心理学者たちは、男性16人に、性的な同じ映像の場面を、何度も繰り返し見せました。', 0.4),
    ('v3', '繰り返すうちに、男性たちの興奮は、だんだん下がっていきました。', 0.4),
    ('v4', 'そこで場面を新しいものに替えると、下がりきっていた反応が、また上がりました。', 0.4),
    ('v5', '同じ場面を18回見せたあとに替えた別の実験でも、結果は同じでした。', 0.4),
    ('v6', '同じものには慣れて、反応が落ちる。', 0.3),
    ('v7', '新しいものが来ると、戻る。', 0.8),
    ('f1', 'ここで、第1章の一言に戻ります。', 0.6),
    ('f2', '家族のように思える。', 0.8),
    ('f3', '毎日同じ家で、同じ顔を見る。', 0.4),
    ('f4', '脳から見れば、妻は、何百回も繰り返された同じ場面です。', 0.4),
    ('f5', '嫌いになったのではない。', 0.3),
    ('f6', '慣れたのです。', 0.8),
    ('f7', 'そして、新しい相手が来ると、反応が戻る。', 0.4),
    ('f8', '性風俗が満たしている2つ目の欲求は、この「新しさ」です。', 0.9),
    ('g1', 'この傾向は、日本だけの話ではありません。', 0.4),
    ('g2', '2021年のアメリカの実験では、複数の相手と出会うチャンスがあったとき、1人の相手に絞るか、何人かに分けるかを聞くと、男性は女性より、いろいろな相手に分ける傾向が強く出ました。', 0.4),
    ('g3', '52の国の1万6000人以上を調べた調査でも、男性は、どの地域でも、女性より多くの相手を望んでいました。', 0.4),
    ('g4', '結婚しているか、独身かにかかわらずです。', 0.8),
    ('p1', 'そして今、この新しさは、スマホの中にあります。', 0.4),
    ('p2', '2025年、既婚者と離婚経験者に聞いた民間の調査では、結婚中にマッチングアプリを使ったことがある男性は38パーセント。', 0.4),
    ('p3', '不倫をした男性の49パーセントは、その相手とアプリで出会っていました。', 0.4),
    ('p4', 'スマホを開けば、まだ会ったことのない相手が、指一つで次々に現れる。', 0.4),
    ('p5', '同じものに慣れた脳にとって、これほど効率よく新しさを届ける道具は、これまでありませんでした。', 1.0),
    ('#c4', '', 3.2),
    ('o1', 'ここまでは、体と新しさ。', 0.4),
    ('o2', 'けれど3つ目から、話が変わります。', 0.4),
    ('o3', 'ここからは、体に触れすらしない世界です。', 0.8),
    ('o4', '平日の夜、繁華街を歩くと、スーツ姿の男性が、少し背筋を伸ばして、華やかな服装の女性と並んで歩いているのを見かけます。', 0.4),
    ('o5', '職場でも、家庭でも見せないような、どこか誇らしげな顔をしている。', 0.4),
    ('o6', 'キャバクラやラウンジは、女性が隣に座り、お酒を作り、話を聞いてくれる店です。', 0.4),
    ('o7', '普通のキャバクラでは、性的な行為は禁止されています。', 0.4),
    ('o8', '体の関係はありません。もちろん店の外では枕営業をしている女性もいます。', 0.5),
    ('o9', 'ただしそれ以外の大きな理由で、男性たちはお金を払って通います。', 0.4),
    ('oa', 'では、何を買っているのか。', 0.8),
    ('y1', 'この問いに、体を張って答えた研究者がいます。', 0.4),
    ('y2', 'アメリカの人類学者、アン・アリソンです。', 0.4),
    ('y3', '1980年代、彼女は東京・六本木のクラブで、4か月間、ホステスとして働きました。', 0.4),
    ('y4', '客、店の人、そして客の妻たちにも話を聞きました。', 0.4),
    ('y5', '彼女がたどり着いた結論は、こうです。', 0.5),
    ('y6', 'この店の仕事は、男性たちをくつろがせ、「男」として自分に満足させること。', 0.6),
    ('y7', '魅力的な女性が、男性をほめ、持ち上げる。', 0.4),
    ('y8', '性的な行為は、厳しく禁じられていました。', 0.4),
    ('y9', '当時、こうした接待の多くは、会社のお金で払われていました。', 0.4),
    ('ya', '国も、接待の費用を経費として認めていました。', 0.4),
    ('yb', '男性たちは、仕事として夜の店に通い、家には帰らない。', 0.4),
    ('yc', '家族にとって父親は、日曜日にだけ会う人になっていきました。', 0.9),
    ('z1', 'では、ほめられること、認められることは、脳にとってどれくらいの価値があるのか。', 0.4),
    ('z2', '2008年、日本の研究チームが、19人の脳を調べました。', 0.4),
    ('z3', 'お金をもらったときと、人から良い評判をもらったとき。', 0.4),
    ('z4', '脳の報酬系は、どちらでも強く働き、しかも同じ領域が重なっていました。', 0.4),
    ('z5', '脳にとって、ほめられることは、お金をもらうことと同じ通貨だったのです。', 0.8),
    ('z6', '別の研究でも、ほかの人から「好かれた」と知らされたとき、脳の報酬の回路が強く働き、なかでも同性より異性に好かれたときには、さらに特別な反応が起きました。', 0.4),
    ('z7', '異性から好かれることは、脳にとって特別な報酬なのです。', 0.8),
    ('z8', '体の中でも、変化が起きます。', 0.4),
    ('z9', 'アメリカの実験では、若い男子学生が女性と短い会話をしただけで、男性ホルモン、テストステロンが上がりました。', 0.4),
    ('za', '相手が男性のときは、上がりませんでした。', 0.4),
    ('zb', '既婚男性で同じことが起きるかはまだ検証途中ですが、異性との会話は、それだけ体に直接作用します。', 0.7),
    ('zc', '家庭で、妻から「男」として見られることは、だんだん減っていく。', 0.4),
    ('ze', 'キャバクラやラウンジで買っているのは「男」として見られ、ほめられる時間です。', 0.4),
    ('zf', 'それは、脳にとってお金と同じ報酬です。', 1.0),
    ('#c5', '', 3.2),
    ('l1', '4つ目の欲求は、さらに不思議です。', 0.4),
    ('l2', 'レンタル彼女。', 0.5),
    ('l3', '客が指名した女性が、恋人の役になり、デートの相手をします。', 0.4),
    ('l4', '食事をし、街を歩く。', 0.4),
    ('l5', '女性によっては手をつなぐところまでは許されますが、それ以上の触れ合いや、性的なサービス、泊まりは禁止されています。', 0.4),
    ('l6', '体の関係はない。', 0.4),
    ('l7', 'それでも、男性たちは時間単位でお金を払い、恋人になってもらう。', 0.4),
    ('l8', '実は、性風俗の客も、同じものを買っていました。', 0.6),
    ('q1', '先ほどの、516人の客の記録をもう一度見ます。', 0.4),
    ('q2', '恋人のような時間を求めた客は、56パーセント。', 0.4),
    ('q3', '会話を楽しんだ客は、64パーセント。', 0.4),
    ('q4', '同じ女性のもとに何度も通った客は、59パーセント。', 0.4),
    ('q5', '体を買う店でも、半分以上の男性が、恋人のような時間を求めていたのです。', 0.8),
    ('q6', 'アメリカで、60歳から84歳の客、208人を調べた研究もあります。', 0.4),
    ('q7', '多くの男性が求めていたのは、ふつうの恋人どうしの関係に似た時間でした。', 0.4),
    ('q8', 'イギリスで客の男性に長く話を聞いた研究でも、男性たちは、いろいろな相手を求めると同時に、親しさ、女性の友だち、そして会話を求めていました。', 0.8),
    ('s1', 'お金を払う相手は、画面の向こうにもいます。', 0.4),
    ('s2', 'ネットのライブ配信で、女性の配信者にお金を払う有料会員、544人を調べた研究があります。', 0.4),
    ('s3', '会員のほとんどは男性で、平均年齢は44歳。', 0.4),
    ('s4', 'そして4人に1人は、決まった1人の相手がいる男性でした。', 0.4),
    ('s5', '研究者は、お金のやり取りを超えて、心のつながりが、この関係を続けさせていると書いています。', 0.8),
    ('h1', 'なぜ、体の関係がない女性との時間に、男性はお金を払うのか。', 0.4),
    ('h2', '人類学者のヘレン・フィッシャーは、恋愛に関わる脳の仕組みを、3つに分けました。', 0.4),
    ('h3', '性欲。', 0.3),
    ('h4', '恋に落ちる気持ち。', 0.3),
    ('h5', 'そして、長く一緒にいる相手への愛着。', 0.4),
    ('h6', 'フィッシャーたちは、恋をしている17人に恋人の写真を見せ、脳の奥の、ドーパミンを分泌する領域が強く働くことを確かめました。', 0.4),
    ('h7', 'ラットが新しい雌に反応した、あの回路です。', 0.4),
    ('h8', 'そしてフィッシャーは、この3つの回路が、いつも一緒には動かないと書いています。', 0.4),
    ('h9', '1人に深い愛着を感じながら、別の相手に強く恋をし、さらに別の誰かに性欲を感じることがある。', 0.8),
    ('b1', 'ここで、冒頭の事件に戻ります。', 0.6),
    ('b2', 'アシュレイ・マディソンで、男性たちが話していた女性の中には、7万を超えるボットがいました。', 0.4),
    ('b3', '体どころか、相手は存在すらしない。', 0.6),
    ('b4', 'それでも男性たちは、メッセージのやり取りにお金を払った。', 0.4),
    ('b5', '男性たちが買っていたのは、恋の回路が動く時間です。', 0.4),
    ('b6', '性欲の回路を通さなくても、恋の回路は、単独で売れるのです。', 2.5),
]
READ = [('「', ''), ('」', ''), ('『', ''), ('』', ''), ('7万', 'ななまん'), ('1万6000人', 'いちまんろくせんにん'), ('指一つ', 'ゆびひとつ'), ('スマホを開けば', 'スマホをひらけば'), ('小さい', 'ちいさい'), ('雄', 'オス'), ('雌', 'メス')]


def vv(text):
    for a, b in READ:
        text = text.replace(a, b)
    q = urllib.parse.urlencode({'text': text, 'speaker': SPEAKER})
    aq = json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:50021/audio_query?{q}', method='POST')))
    aq.update(speedScale=SPEED, outputSamplingRate=SR, prePhonemeLength=0.05, postPhonemeLength=0.08, intonationScale=1.05)
    req = urllib.request.Request(f'http://127.0.0.1:50021/synthesis?speaker={SPEAKER}', data=json.dumps(aq).encode(), headers={'Content-Type': 'application/json'})
    tmp = OUT / '_p2.wav'; tmp.write_bytes(urllib.request.urlopen(req).read())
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


def play_section(fn, a, b, tail=2.0):
    x = B.play(fn(b - a + tail), b - a + tail, SR)
    tt = np.arange(len(x)) / SR
    env = np.clip(tt / 0.8, 0, 1) * np.clip((b - a + tail - tt) / (tail + 0.6), 0, 1) ** 1.5
    return x * env[:, None]


def lounge(sec):
    """第4章：夜のラウンジ（Gm 系のゆったりしたエレピと、歩くような低音）"""
    s = B.Song(76); s.prog(0, B.EPIANO); s.prog(1, B.SYNTHPAD); s.prog(2, B.FINGBASS)
    beats = sec * 76 / 60; prog = [('G', 'm9'), ('C', 'm7'), ('F', 'sus'), ('Bb', 'M7')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p - 12, at, 4, 36)
        for off, i in ((0, 0), (1.5, 2), (2.25, 1), (3, 3)): s.note(0, c[i % len(c)], at + off, 0.9, 38)
        root = 12 * 2 + B.N[r]
        for j, off in enumerate((0, 1, 2, 3)): s.note(2, root + (7 if j == 2 else 0), at + off, 0.8, 54 - 6 * (j % 2))
        bar += 1
    return s


def tender(sec):
    """第5章：恋人の時間（Eb 長調のチェレスタと弦。やさしく、少し切ない）"""
    s = B.Song(70); s.prog(0, B.CELESTA); s.prog(1, B.STRINGS); s.prog(2, B.PIANO)
    beats = sec * 70 / 60; prog = [('Eb', 'M7'), ('C', 'm7'), ('Ab', 'M7'), ('Bb', 'sus')]; bar = 0
    while bar * 4 < beats:
        at = bar * 4; r, k = prog[bar % 4]; c = B.chord(r, k, 4)
        for p in c: s.note(1, p, at, 4, 32)  # 弦は声より高い音域へ（社長 2026-12-02「5章から声が変わっていませんか？」→ 声と同じ音域の伴奏を外す）
        for i, off in enumerate((0, 1, 2, 3)): s.note(0, c[(i * 2) % len(c)] + 12, at + off, 1.4, 30 + (8 if i == 0 else 0))
        s.note(2, 12 * 2 + B.N[r], at, 3.5, 30)  # 低音は声の下へ
        bar += 1
    return s


secs = [(0, L['c4']['start'], lab2), (L['c4']['start'], L['c5']['start'], lounge), (L['c5']['start'], dur, tender)]
music = np.zeros((int(dur * SR) + SR * 4, 2))
for a, b, fn in secs:
    x = play_section(fn, a, b); i0 = int(a * SR); m = min(len(x), len(music) - i0)
    music[i0:i0 + m] += x[:m]
music = music[:len(voice)]
board = B.Pedalboard([B.HighpassFilter(40), B.Reverb(room_size=0.6, wet_level=0.18, dry_level=0.9), B.Compressor(threshold_db=-18, ratio=2.0)])
music = board(music.T.astype(np.float32), SR).T.astype(np.float64)
music = music / max(np.abs(music).max(), 1e-9)
# 頭はゆっくり入り（1.5秒）、最後の語りが終わった後の間で無音まで消す（次の部分へ切れ目なくつなぐ）
fin = np.ones(len(music)); n_in = int(1.5 * SR); fin[:n_in] = np.linspace(0, 1, n_in)
f0 = int((L['b6']['end'] + 0.1) * SR); fin[f0:] = np.linspace(1, 0, len(music) - f0) ** 1.5
music = music * fin[:, None]
env = np.full(len(voice), 0.21)  # 社長 2026-12-02「BGM を少し小さく」（0.30→0.21、語りの下 0.12→0.08）
for l in tl:
    if not l['text']: continue
    a, b = int((l['start'] - 0.15) * SR), int((l['end'] + 0.2) * SR)
    env[max(0, a):b] = 0.08
k = int(0.25 * SR)  # なめらかにする（移動平均。長い音声でも速いよう累積和で計算）
cs = np.concatenate([[0.0], np.cumsum(np.pad(env, (k // 2, k - k // 2 - 1), mode='edge'))]); env = (cs[k:] - cs[:-k]) / k
mix = np.stack([voice, voice], 1) * 0.9 + music * env[:, None]
# 章の導入の効果音（社長 2026-12-02）：章の扉の頭に、語りと同じくらいのピークで重ねる（BGM のダッキングはかけない）
from sfx import chapter_sfx
fx = chapter_sfx(SR); vpk = np.percentile(np.abs(voice[np.abs(voice) > 1e-4]), 99.9)
for cid in ('c3', 'c4', 'c5'):
    i0 = int(L[cid]['start'] * SR); m = min(len(fx), len(mix) - i0)
    mix[i0:i0 + m] += fx[:m] / 0.9 * vpk * 0.9
# 章ごとの語りの大きさ（語りのある区間だけの RMS）を確かめる
def vrms(a, b):
    seg = np.concatenate([voice[int(l['start'] * SR):int(l['end'] * SR)] for l in tl if l['text'] and a <= l['start'] < b])
    return 20 * np.log10(np.sqrt((seg ** 2).mean()) + 1e-12)
print('voice RMS dB  ch3 %.2f  ch4 %.2f  ch5 %.2f' % (vrms(0, L['c4']['start']), vrms(L['c4']['start'], L['c5']['start']), vrms(L['c5']['start'], dur)))
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.95
raw = OUT / '_mix2.wav'
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k', str(OUT / 'part2_body.m4a')], check=True)
raw.unlink()
json.dump({'duration': round(dur, 3), 'lines': tl, 'subs': sb},
          open(HERE / 'part2_timeline.json', 'w'), ensure_ascii=False, indent=1)
print('part2', round(dur, 2))
for l in tl: print(l['id'], l['start'], l['end'])
