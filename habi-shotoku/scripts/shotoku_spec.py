"""聖徳太子判決：場面ごとの画の割り付け（gen_scenes_shotoku.py が読む）。
行の番号は、その場面の字幕の番号（src/data/captions.ts）。1カット8秒まで。"""
import re
from pathlib import Path

from shotoku_lib import A, J, M, N, P, Q, SC, W, Y

ROOT = Path(__file__).resolve().parent.parent
_heads = re.findall(r'^// \d+:\d+ (第\d+の手がかり) (.+?)（\d+フレーム）', (ROOT / 'src/data/captions.ts').read_text(), re.M)
HEAD = {f'Clue{i + 1}': h for i, h in enumerate(_heads)}

# 神社・寺の外観や風景の写真（全カットの1割まで、2カット続けない）
EXT = {
    'yumedono-1', 'yumedono-2', 'yumedono-3', 'yumedono-4', 'yumedono-pano', 'yumedono-gate', 'saiin-1', 'saiin-2', 'saiin-pano',
    'kondo-to', 'kondo-to-2', 'kondo-to-3', 'pagoda-tall', 'pagoda-wide', 'chumon', 'chumon-pagoda', 'nandaimon', 'nandaimon-2',
    'wakakusa-site', 'wakakusa-2024', 'shitennoji', 'shitennoji-2', 'eifukuji', 'eifukuji-funkyu', 'eifukuji-haisho', 'eifukuji-gobyo',
    'eifukuji-gobyo-2', 'chuguji', 'chuguji-2', 'hokkiji', 'hokkiji-to', 'hokkiji-far', 'darumaji-hondo', 'koryuji-taishiden',
    'koryuji-niomon', 'kaiko-mihashira', 'osake-torii', 'oki-matengai', 'asukadera', 'asukadera-2', 'toin-gate', 'ishibutai',
}

S = {}


def clue(n, beats):
    lab, title = HEAD[f'Clue{n}']
    S[f'Clue{n}'] = (lab, title, beats)


# ---------------- 謎の先出し ----------------
S['Intro'] = ('', '', [
    (0, [Y(1884, '奈良・斑鳩の法隆寺', '明治17年の夏')]),
    (1, [P('yumedono-1', 'in')]),
    (2, [A('<MonksFear />')], '開ければ[災い]が起こる'),
    (3, [P('fenollosa', 'in'), P('okakura', 'in')]),
    (4, [Q('フェノロサの記録', '白い木綿の布で／ぐるぐると巻かれた／人の背丈ほどの何か')]),
    (5, [N(450, 'メートル', '仏を巻いていた布の長さ')]),
    (6, [P('guze-1910-2', 'up'), P('guze-1910-2', 'in', (50, 20, 1.15))]),
    (7, [W('特級呪物', '日本に実在する？', hue='#ff9b5e')]),
    (8, [A('<HiddenRecordsGap />'), W('理由を書いた記録は、ない')], 'なぜ[封じた]のか'),
    (9, [P('toubon-kano', 'in')]),
    (10, [W('一万円札の顔')]),
    (11, [W('聖徳太子', '生きていたころの記録に、この名はない', vertical=True)]),
    (12, [Q('隋書', '倭の王には／妻がいる', tone='stone'), M('eastasia', pins=[('choan', '隋', True), ('asuka', '倭')])]),
    (13, [Q('日本書紀', '墓を開くと／遺体は消えていた'), W('衣だけが、残っていた')]),
    (14, [P('chumon-pagoda', 'in'), N(76, '年前', '寺が焼ける前に切られた木')], '焼ける[76年]も前の木'),
    (15, [W('年輪', '切られた年を、1年単位で割り出す')]),
    (16, [Y(2026, '焼けた壁画の色が、よみがえる', frm=1935), W('90年前の、ガラスの写真')]),
    (17, [P('guze-1910-2', 'out', (50, 57, 1.1)), P('toubon-kano', 'in', (55, 0, 1.2))], '[最新の技術]が残した手がかり'),
])

# ---------------- ハビ判事登場 ----------------
S['JudgeEntrance'] = ('', '', [
    (0, [A('<CourtWithJury pullBack={[50, 130]} />')]),
    (1, [A('<JuryBench highlightEmpty dim={0.1} />')]),
    (2, [J('court-think', 'face')], '聖徳太子とは\n[何者]だったのか'),
    (4, [W('古い歴史書'), W('仏像に刻まれた文字'), W('木の年輪')]),
    (5, [A('<FourVerdicts />')]),
    (6, [A('<JuryBench highlightEmpty />')]),
    (7, [J('court-listen', 'wide')]),
])

clue(1, [
    (0, [P('yumedono-2', 'in')]),
    (1, [Y(739, '行信が夢殿を建てる', '聖徳太子の住まい、斑鳩宮の跡に'), M('yamato', pins=[('yumedono', '夢殿（斑鳩宮の跡）', True), ('asuka', '飛鳥')], focus='yumedono', zoom=1.35)]),
    (2, [P('toin-gate', 'in'), Q('昭和の修理', 'お堂の下から／飛鳥時代の／柱の跡', tone='stone')]),
    (3, [P('guze-ogawa', 'in')]),
    (4, [P('guze-ogawa', 'up', (50, 59, 1.15)), Q('寺の伝え', 'クスノキの一木から彫り出し／全身に金箔', tone='gold')]),
    (5, [P('fenollosa-2', 'in'), P('okakura-2', 'in')]),
    (6, [A('<ClothUnwrap reveal={false} />'), Q('フェノロサの記録', '500ヤードの／木綿の布')]),
    (7, [A('<ClothUnwrap />'), P('guze-ogawa', 'out', (50, 75, 1.1))], '世界にふたつとない[彫像]'),
    ('V', 8, 'proven', [J('court-think', 'face')]),
    (11, [W('何百年？', '人の目から、隠されていた時間')]),
])

clue(2, [
    (0, [N(200, '年以上', '誰の目にも触れていない')]),
    (1, [SC('フェノロサ', 'アメリカの美術研究家', '200年という数字は、僧侶から聞いた話', '1884年')]),
    (2, [A('<YearsHidden />'), Y(1227, '救世観音は、すでに秘仏', '鎌倉時代', frm=1180)], '[1227年]には、すでに秘仏'),
    (3, [Q('平安時代の終わり', '僧侶でさえ／扉を開けることを／禁じられた', tone='stone')]),
    (4, [W('何百年、闇の中に？')]),
    (5, [Y(1886, '扉が開かれた年？', '奈良県の資料', frm=1884), W('1884年か、1886年か')]),
    (6, [W('開ければ雷が落ちる', hue='#cfd8ff'), W('古い出どころは、確かめられない')]),
    ('V', 7, 'insufficient', [J('court-think', 'left'), J('court-verdict', 'face')]),
    (10, [P('shoryoin-taishi', 'in')]),
])

clue(3, [
    (0, [P('guze-1900', 'up'), P('guze-1900', 'in', (45, 12, 1.25))]),
    (1, [N(179, 'センチ', '飛鳥時代としては、かなりの長身', frm=150)]),
    (2, [P('shaka-1910', 'in')]),
    (3, [P('shaka-inscription', 'in'), N(196, '字', '光背に刻まれた文字')]),
    (4, [Q('光背の銘文', '妃と王子たち／太子の背丈と同じ／釈迦の像をつくると誓う', tone='gold'), P('shaka-ogawa', 'in')]),
    (5, [A('<HeightCompare />')], '太子の背丈の仏が\n[二つ]'),
    (6, [P('guze-1900', 'out', (45, 50, 1.15))]),
    (7, [W('聖徳太子伝暦', '10世紀のはじめの伝記'), N(300, '年後', '太子が亡くなってから')]),
    ('V', 8, 'insufficient', [J('court-verdict', 'right')]),
    (11, [P('guze-1900', 'in', (40, 30, 1.15))]),
])

clue(4, [
    (0, [Y(1972, 'ひとりの哲学者の説', frm=1950), W('衝撃的な説', hue='#ff9b5e')]),
    (1, [SC('梅原猛', '哲学者', '法隆寺は、太子の怨霊を封じる寺だ', '1972年『隠された十字架』')]),
    (2, [P('saiin-1', 'in'), W('怨霊を封じる寺？', hue='#ff9b5e')]),
    (3, [P('guze-1910', 'in', (25, 0, 1.8))]),
    (4, [A('<UmeharaClaims step={1} />'), P('chumon', 'in')]),
    (6, [A('<UmeharaClaims step={2} />')]),
    (7, [A('<UmeharaClaims step={3} />')]),
    (8, [A('<ScholarDebate left="梅原猛" right="反論した研究者" />')]),
    (9, [A('<UmeharaClaims step={2} rebut />'), P('guze-1910', 'up')], '背中は[空洞ではない]'),
    (10, [P('guze-halo-1910', 'in'), A('<UmeharaClaims step={3} rebut />')]),
    (11, [SC('坂本太郎', '歴史学者', '怨霊を恐れて寺を建てる考えは、奈良時代の終わりから', side='right', hue='#8fb8ff'), Q('坂本太郎の批判', '飛鳥時代の法隆寺とは／時代が合わない', tone='stone')]),
    ('V', 12, 'refuted', [J('court-think', 'face'), J('court-listen', 'left'), P('guze-1910', 'in', (80, 8, 1.5))]),
    ('D', 17, {'A': 2, 'B': 5}),
    (21, [P('guze-halo-1910', 'out', (50, 40, 1.5))]),
    (22, [W('7人目の裁判員として', 'あなたの評決を、番号で')]),
    (23, [W('生きていたころの名は？')]),
])

clue(5, [
    (0, [Y(574, '厩戸皇子、誕生', frm=550), W('父・用明天皇　母・穴穂部間人皇女')]),
    (1, [A('<NameTimeline />')]),
    (2, [P('nihonshoki', 'in'), Q('日本書紀', '厩戸豊聡耳皇子／上宮厩戸豊聡耳太子')]),
    (3, [Y(751, '懐風藻', '「聖徳太子」の名が初めて現れる', frm=720), N(130, '年後', '太子が亡くなってから')]),
    (4, [P('hokkiji-to', 'up'), Q('法起寺の塔の銘', '上宮太子聖徳皇', tone='gold')]),
    (5, [Q('鎌倉時代の本', '銘文の写しが／伝わる'), W('信頼できる史料')]),
    (6, [W('厩戸王', vertical=True), W('研究者がつけた、仮の呼び名')]),
    (7, [Y(2017, '教科書の書き方を変える案', frm=2000), A('<TextbookChange />')]),
    ('V', 8, 'refuted', [J('court-listen', 'face')]),
    (11, [W('もうひとつの名、厩戸')]),
])

clue(6, [
    (0, [P('eden-met', 'in', (50, 50, 1.3))]),
    (1, [A('<StableBirth />'), Q('日本書紀', '厩の戸に当りて／労みたまはずして／忽に産れませり')]),
    (2, [W('厩戸', vertical=True)]),
    (3, [P('nativity-giotto', 'in')]),
    (4, [P('nativity-geertgen', 'in')], '[飼い葉おけ]に寝かされた子'),
    (5, [SC('久米邦武', '明治の歴史学者', '太子の誕生の話には、キリスト教の影響がある', '1905年'), Y(1905, '久米邦武の説', frm=1880)]),
    (6, [P('nestorian-stele', 'in'), M('eastasia', pins=[('choan', '唐の都・長安', True), ('asuka', '飛鳥')], lines=[(['choan', 'asuka'], None, '伝わった？')])], '[635年]、唐に景教'),
    (7, [P('nestorian-rubbing', 'in', (50, 30, 1.6)), W('証拠は、ほかにない')]),
    (8, [Q('研究者の読み', '育てた一族の名／宮の名から', tone='stone'), P('eden-met', 'in', (70, 60, 1.6))]),
    ('V', 9, 'insufficient', [J('court-think', 'right'), J('court-verdict', 'face')]),
    ('D', 13, {'A': 0, 'B': 3}),
    (17, [P('eden-met', 'out', (30, 30, 1.6))]),
    (18, [W('あなたなら、どう裁く', hue='#ff9b5e'), W('皇子の、不思議な力')]),
])

clue(7, [
    (0, [A('<TenVoices />')]),
    (1, [W('日本書紀に、たしかに')]),
    (2, [Q('日本書紀', '生れましながら能く言ふ／聖の智有り')]),
    (3, [Q('日本書紀', '一に十人の訴を聞きたまひて／失ちたまはずして能く弁へたまふ', tone='gold'), W('豊聡耳', 'よく聞こえる耳の皇子', vertical=True)]),
    (4, [Q('日本書紀', '兼ねて未然を知ろしめす', tone='stone')]),
    (5, [N(10, '人', '日本書紀')]),
    (6, [N(8, '人', '上宮聖徳法王帝説・聖徳太子伝暦', frm=10, hue='#ff9b5e')]),
    ('V', 7, 'insufficient', [J('court-listen', 'right')]),
    (10, [W('不思議な話は、まだある')]),
])

clue(8, [
    (0, [P('eden-1', 'in'), P('eden-1', 'in', (30, 40, 1.8))]),
    (1, [Y(598, '甲斐の国から、黒い馬', '4本の脚だけが白い', frm=590), M('japan', pins=[('kai', '甲斐', True), ('asuka', '飛鳥')])]),
    (2, [P('kurokoma-fuji', 'in', (80, 8, 1.6))]),
    (3, [A('<BlackHorseFuji />')], '馬は[天]に駆け上がった'),
    (4, [M('chubu', pins=[('fuji', '富士山', True), ('suwa', '信濃')], lines=[(['kai', 'fuji', 'suwa'], None)])]),
    (5, [P('kurokoma-fuji', 'in', (40, 40, 1.4)), W('日本書紀には、一行もない')]),
    (6, [P('kurokoma-fuji', 'out', (20, 70, 1.5))]),
    ('V', 7, 'insufficient', [J('court-think', 'wide')]),
    (10, [W('日本書紀の、いちばん不思議な話')]),
])

clue(9, [
    (0, [Y(613, '冬、片岡で', frm=600)]),
    (1, [M('ikaruga', pins=[('kataoka', '片岡', True), ('ikaruga', '斑鳩')], focus='kataoka', zoom=1.3), A('<EmptyTomb phase="roadside" />')]),
    (2, [Q('日本書紀', '飲食を与へ／衣裳を脱きて覆ひたまふ')]),
    (3, [A('<EmptyTomb phase="tomb" />')]),
    (4, [Q('日本書紀', '彼の飢者は／凡人に非じ', tone='gold'), W('真人', 'ひじり＝聖人', vertical=True)]),
    (5, [W('墓を、見に行かせた'), Q('使いの報告', '墓は動かされていない／開けると／遺体は骨さえ消えていた', tone='stone')]),
    (7, [W('衣だけが、棺の上に')]),
    (8, [Q('日本書紀', '聖の聖を知ること／其れ実なるかな', tone='gold'), P('eden-asa', 'in')]),
    (9, [P('daruma-togan', 'in'), P('darumaji-hondo', 'in')]),
    ('V', 10, 'insufficient', [J('court-listen', 'face'), J('court-think', 'left')]),
    ('D', 14, {'A': 4, 'B': 1}),
    (18, [P('daruma-togan', 'out', (50, 70, 1.1))]),
    (19, [W('評決は、あなたに'), W('太子のまわりの人々')]),
])

clue(10, [
    (0, [Y(603, '太子が問う', '尊い仏像を、拝む者はいないか', frm=590), A('<HatanoKawakatsu />')]),
    (1, [P('kawakatsu-statue', 'in'), P('koryuji-taishiden', 'in')]),
    (2, [M('eastasia', pins=[('shiragi', '朝鮮半島'), ('uzumasa', '太秦', True)], lines=[(['shiragi', 'uzumasa'], None, '海を渡る')])]),
    (3, [Y(1908, 'ひとりの学者の、驚くべき説', frm=1884)]),
    (4, [SC('佐伯好郎', '学者', '秦氏は、ユダヤ人の景教徒だった', '1908年')]),
    (5, [A('<DavidCharacters />'), P('osake-torii', 'in')]),
    (6, [A('<TripleTorii />'), P('kaiko-mihashira', 'in')], 'なぜ[三本]なのか'),
    (7, [W('学界は、相手にしなかった')]),
    (8, [Y(635, '景教が唐に伝わる', '秦氏の渡来は、それよりずっと前', frm=500)]),
    (9, [Q('字の違い', '大闢（経典）／大辟（神社）', tone='stone')]),
    (10, [SC('服部之総', '歴史家', '佐伯は晩年、ユダヤの資本を呼びこむ構想だったと語った', side='right', hue='#8fb8ff'), P('kawakatsu-portrait', 'in')]),
    ('V', 11, 'refuted', [J('court-verdict', 'left'), J('court-think', 'face')]),
    (14, [W('教科書の、あの有名な決まり')]),
])

clue(11, [
    (0, [Y(604, '憲法十七条', '日本書紀', frm=590), Q('日本書紀', '皇太子、親ら肇めて／憲法十七条を作りたまふ')]),
    (1, [W('以和為貴', '和をもって貴しとなす', vertical=True)]),
    (2, [A('<SeventeenArticles />')]),
    (3, [Q('十七条憲法 第二条', '篤く三宝を敬へ／三宝とは仏法僧なり')]),
    (4, [Q('十七条憲法 第三条', '詔を承りては／必ず謹め', tone='gold')]),
    (5, [W('役人たちの心がまえ')]),
    (6, [Y(603, '冠位十二階', '家柄ではなく、働きで位を', frm=600), N(12, '階', '冠の色で示した位')]),
    (7, [W('本当に、太子の時代に？', hue='#ff9b5e'), Q('昔からの疑問', '本当に／604年の文章か', tone='stone')]),
    (8, [SC('津田左右吉', '歴史学者', '「国司」は、のちの時代の役職の名だ'), Q('十七条憲法 第十二条', '国司国造／百姓に斂めとること勿れ', tone='stone')]),
    (9, [SC('坂本太郎', '歴史学者', '推古天皇の時代にも、そうした役職はあった', side='right', hue='#8fb8ff'), Q('坂本太郎の反論', '推古天皇の時代にも／国司はあった', tone='gold')]),
    (10, [SC('森博達', '言語学者', '漢文の書き方の癖から、日本書紀をまとめたときの作だ', hue='#e07a5f'), Q('森博達の読み', '日本書紀の編者の／漢文の癖', tone='stone')]),
    (11, [SC('石井公成', '仏教学者', '新しい資料とコンピュータの分析から、太子の作と見てよい', side='right', hue='#7fd1a8'), A('<ScholarDebate left="のちの時代の作" right="太子の作" />')]),
    ('V', 12, 'pending', [J('court-think', 'left'), J('court-listen', 'face')]),
    ('D', 15, {'A': 5, 'B': 2}),
    (19, [W('あなたの評決は、何番か'), W('皇帝に送った、あの手紙')]),
])

clue(12, [
    (0, [Y(607, '遣隋使・小野妹子', frm=600), A('<EnvoyShip phase="voyage" />')]),
    (1, [M('eastasia', pins=[('asuka', '倭'), ('rakuyo', '隋', True)], lines=[(['asuka', 'rakuyo'], None, '607年')])]),
    (2, [A('<SuiLetter />')]),
    (3, [Q('隋書（いまの言葉で）', '日の昇る国の天子が／日の沈む国の天子に／手紙を送ります')]),
    (4, [P('yangdi', 'in'), A('<EnvoyShip phase="court" />')], '[無礼な手紙]は\n二度と取り次ぐな'),
    (5, [W('天子', '皇帝と同じ名乗り', vertical=True), Q('研究者の読み', '日の沈む国ではなく／「天子」の二文字', tone='stone')]),
    (6, [W('太子が書いた手紙？')]),
    (7, [Q('隋書', '聖徳太子の名……なし／推古天皇の名……なし', tone='stone')]),
    (8, [Y(600, '最初の遣隋使', '隋書だけが書いている', frm=590), W('日本書紀には、一行もない', hue='#ff9b5e')]),
    (9, [W('多利思北孤', vertical=True)]),
    (10, [Q('隋書', '王の妻は雞彌と号す／後宮に女六七百人有り', tone='stone'), W('男の王？', hue='#ff9b5e')]),
    (11, [A('<TwoRulers />')]),
    ('V', 12, 'pending', [J('court-think', 'face'), J('court-verdict', 'right')]),
    ('D', 16, {'A': 3, 'B': 0}, {20: [SC('古田武彦', '歴史学者', 'この王は、九州にあった別の王朝の王だ'), M('japan', pins=[('aso', '阿蘇山', True), ('asuka', '飛鳥')])]}),
    (21, [W('あなたは、誰だと裁く', hue='#ff9b5e')]),
    (22, [W('国の歴史を、どう残したか')]),
])

clue(13, [
    (0, [Y(620, '天皇記・国記', '太子と蘇我馬子がまとめる', frm=604), Q('日本書紀', '天皇記及び国記／臣連伴造国造百八十部／并て公民等の本記')]),
    (1, [W('日本で最初の歴史書？')]),
    (2, [A('<BurningRecords />'), P('iruka-tonomine', 'in'), P('ishibutai', 'in')], '[歴史書]を自ら焼いた'),
    (4, [A('<IsshiIncident />'), Q('日本書紀', '船史恵尺／焼かるる国記を取りて', tone='gold')]),
    (5, [P('asukadera', 'in'), W('名前のほかに、何も残っていない')]),
    ('V', 6, 'insufficient', [J('court-listen', 'left')]),
    (9, [W('聖徳太子は、本当にいたのか', hue='#ff9b5e')]),
])

clue(14, [
    (0, [Y(1999, '『聖徳太子の誕生』', frm=1970)]),
    (1, [SC('大山誠一', '歴史学者', '聖人としての太子は、のちにつくられた', '1999年')]),
    (2, [W('大山説の、本当の中身')]),
    (3, [Q('大山誠一の主張', '厩戸王はいた／業績の多くは／のちにつくられた', tone='stone'), W('冠位十二階と、遣隋使のほかは')]),
    (4, [Y(720, '日本書紀がまとめられる', '聖人・聖徳太子の姿がつくられた？', frm=700), W('つくられた聖人？', hue='#ff9b5e')]),
    (5, [A('<ScholarDebate left="大山誠一" right="反論" />'), P('chuguji-2', 'in'), Q('反論', '斑鳩に宮を構え／多くの人を従えた人物が／政治に関わらないはずがない', tone='stone')]),
    (7, [SC('倉本一宏', '歴史学者', '厩戸王という人はいたわけです', side='right', hue='#8fb8ff')]),
    (8, [Y(2021, '石井公成の指摘', frm=1999), Q('石井公成', '大山説を積極的に認める論文は／この10年以上出ていない', tone='stone')]),
    (9, [Y(2026, '國學院大學で', '聖徳太子像を問い直すシンポジウム', frm=2021), W('研究は、いまも動いている')]),
    ('V', 10, 'refuted', [J('court-think', 'face'), J('court-verdict', 'wide')]),
    (13, [N(10000, '円', 'あの顔は、本当に聖徳太子？')]),
])

clue(15, [
    (0, [A('<BanknoteCount />'), Y(1930, '初めて、お札の顔に', frm=1900)], 'お札に[7回]'),
    (1, [P('toubon-miei', 'in'), P('toubon-miei', 'in', (50, 35, 1.8))]),
    (2, [Y(1878, '法隆寺から、皇室へ献納', frm=1868)]),
    (3, [P('toubon-miei', 'out', (22, 45, 1.9))]),
    (4, [N(60, '年以上', '太子が亡くなってから')]),
    (5, [Y(1983, '「川原寺」と読める文字？', frm=1960), W('別の人物の絵？', hue='#ff9b5e')]),
    (6, [P('toubon-miei', 'in', (60, 85, 3.0))], '[康]の字の、銀の糸'),
    ('V', 7, 'insufficient', [J('court-listen', 'face')]),
    (10, [W('太子の時代のまま？')]),
])

clue(16, [
    (0, [P('saiin-pano', 'in'), Y(1993, '日本で初めての世界文化遺産', '姫路城とともに', frm=1980)]),
    (1, [Q('薬師如来像の光背銘', '推古天皇と聖徳太子／この像を完成させた', tone='gold'), Y(607, '薬師如来像の完成？', '光背の銘文', frm=600)]),
    (2, [P('shoki-670', 'in'), Y(670, '法隆寺、全焼', '日本書紀「一屋も余ること無し」', frm=660)], '[一つの建物]も残らなかった'),
    (3, [A('<ScholarDebate left="焼けて建て直した" right="焼け残った" />'), W('どちらが本当か')]),
    (4, [P('wakakusa-1939', 'in'), P('wakakusa-site', 'in')]),
    (5, [A('<GaranLayouts />'), P('wakakusa-shinso', 'in')]),
    (6, [P('wakakusa-burnt', 'in')], '[1000度]を超える熱'),
    ('V', 7, 'refuted', [J('court-verdict', 'face')]),
    (10, [P('pagoda-wide', 'up')]),
])

clue(17, [
    (0, [P('tree-rings-2', 'in'), A('<TreeRings />')]),
    (1, [P('tree-rings', 'in', (50, 50, 1.6)), W('年輪年代法')]),
    (2, [SC('光谷拓実', '奈良文化財研究所', '心柱の根元を切った円盤を調べる'), W('心柱の根元の円盤')]),
    (3, [N(351, '本', '数えた年輪')]),
    (4, [N(594, '年', 'この木が切られた年', frm=591), Y(2001, '年輪年代法が割り出す', frm=1990)]),
    (5, [P('pagoda-tall', 'up'), N(76, '年', '火事より前に、切られていた')]),
    (6, [Q('年輪年代法', '金堂の天井板　667〜669年／五重塔の部材　673年ごろ', tone='stone'), P('kondo-to-3', 'in')]),
    (7, [W('心柱だけが、太子の時代の木', hue='#ff9b5e')]),
    ('V', 8, 'proven', [J('court-listen', 'wide'), J('court-think', 'face')]),
    ('D', 12, {'A': 2, 'B': 0}),
    (16, [P('pagoda-tall', 'in', (50, 30, 2.0))]),
    (17, [W('太子の最期')]),
])

clue(18, [
    (0, [Y(621, '2月5日、斑鳩の宮で', '日本書紀が書く、太子の死', frm=610), W('日本書紀の記録')]),
    (1, [P('shaka-1900', 'in')]),
    (2, [Q('釈迦三尊像の光背銘', '621年12月／太子の母、亡くなる', tone='gold')]),
    (3, [Q('釈迦三尊像の光背銘', '太子、病に倒れ／妃も労疾にて／並びて床に就く', tone='stone'), A('<MotherWifePrince />')]),
    (4, [Y(622, '2月21日 妃　2月22日 太子', frm=621), P('shaka-1900', 'in', (50, 20, 2.0))]),
    (5, [A('<ThreeDeaths />')], '[2か月]で、3人が'),
    (6, [P('tenjukoku', 'in')]),
    (7, [P('chuguji', 'in'), P('tenjukoku-man', 'in')]),
    (8, [Q('天寿国繍帳の銘', '世間虚仮／唯仏是真', tone='gold'), P('tenjukoku', 'in', (50, 50, 2.0))]),
    ('V', 9, 'pending', [J('court-think', 'left'), J('court-verdict', 'face')]),
    ('D', 13, {'A': 5, 'B': 3}),
    (17, [W('母と、妃と、太子')]),
    (18, [M('ikaruga', pins=[('ikaruga', '斑鳩宮', True)], focus='ikaruga', zoom=1.25)]),
])

clue(19, [
    (0, [W('山背大兄王', '太子の子', vertical=True)]),
    (1, [Y(643, '蘇我入鹿、斑鳩の宮を襲う', frm=622), A('<ClanFall />')]),
    (2, [M('yamato', pins=[('ikaruga', '斑鳩宮'), ('ikoma', '生駒山', True)], lines=[(['ikaruga', 'ikoma'], '#ff7a2e')], focus='ikoma', zoom=1.4)]),
    (3, [Q('三輪文屋君の進言', '東の国へ行き／兵を集めて戦おう', tone='stone')]),
    (4, [Q('山背大兄王の言葉', 'わが身ひとつのために／人々を苦しめたくはない', tone='gold'), W('戦わない')]),
    (5, [P('saiin-2', 'in')]),
    (6, [N(20, '年', '太子の死から、一族が絶えるまで'), W('上宮王家、絶える')]),
    (7, [Q('つながり', '蘇我馬子の娘が／山背大兄王の母', tone='stone'), Y(645, '乙巳の変', '入鹿も討たれる', frm=643)]),
    ('V', 8, 'proven', [J('court-bow', 'wide')]),
    (11, [W('太子は、どこに')]),
])

clue(20, [
    (0, [M('yamato', pins=[('eifukuji', '叡福寺（太子町）', True), ('shitennoji', '四天王寺'), ('horyuji', '法隆寺')], focus='eifukuji', zoom=1.3)]),
    (1, [P('eifukuji-funkyu', 'in')]),
    (2, [W('三骨一廟', vertical=True), P('eifukuji-gobyo', 'in')]),
    (3, [N(3, '人', 'ひとつの墓に眠る？'), W('母、妃、そして太子')]),
    (4, [P('eifukuji-haisho', 'in'), W('中を、調べることはできない')]),
    (5, [P('eifukuji-gobyo-2', 'in'), Q('寺の伝え', '空海／親鸞／日蓮', tone='stone')]),
    ('V', 6, 'insufficient', [J('court-listen', 'right')]),
    (9, [W('死んだあとの時代へ')]),
])

clue(21, [
    (0, [Y(1332, '楠木正成、四天王寺へ', frm=1300), P('kusunoki-statue', 'in')]),
    (1, [P('taiheiki-scroll', 'scroll')]),
    (2, [P('kusunoki-shitennoji', 'in'), A('<MasashigeReads />')], '太子の[未来記]'),
    (3, [A('<ProphecyScroll />'), P('shitennoji-ukiyoe', 'in')]),
    (4, [Q('太平記', '人王九十五代に当たって／天下一たび乱れて', tone='gold'), Q('太平記', '東魚来たりて／四海を呑む', tone='stone'), Q('太平記', '日西天に没すること／三百七十余箇日／西鳥来たりて東魚を食らふ')]),
    (6, [P('godaigo', 'in'), M('japan', pins=[('kamakura', '鎌倉（北条氏）', True), ('kyoto', '京'), ('oki', '隠岐')], lines=[(['kyoto', 'oki'], '#8fb8ff', '流される')]), W('東の魚＝北条', hue='#ff9b5e')]),
    (7, [P('oki-matengai', 'in'), Y(1333, '鎌倉幕府、滅ぶ', frm=1332)], '予言どおり[幕府]が滅ぶ'),
    (8, [N(400, '年後', '未来記が書物に現れるまで'), A('<ForgedTexts />')]),
    ('V', 9, 'insufficient', [J('court-think', 'face'), J('court-listen', 'left')]),
    ('D', 13, {'A': 4, 'B': 2}),
    (17, [P('kusunoki-shitennoji', 'out', (50, 40, 1.6))]),
    (18, [W('人々は、太子をどう祀ったか')]),
])

clue(22, [
    (0, [P('eden-nara', 'in')]),
    (1, [A('<FaithSpread />')]),
    (2, [W('慧思', '中国の高僧の生まれ変わり？', vertical=True)]),
    (3, [Q('聖徳太子伝暦', '救世観音の化身', tone='gold'), P('eden-nara', 'in', (70, 30, 1.8))]),
    (4, [P('rokkakudo-ukiyoe', 'in')]),
    (5, [A('<ShinranDream />'), P('honen-kagami', 'in')]),
    (6, [P('shinran-eden', 'in'), N(191, '首', '親鸞が太子をたたえた歌')], '太子は[和国の教主]'),
    (7, [Y(1322, '太子の700回忌', '太子信仰が、いちばん盛んな時代', frm=1300), W('太子信仰の頂点')]),
    ('V', 8, 'refuted', [J('court-verdict', 'left'), J('court-think', 'wide')]),
    (11, [W('寺の宝は、どう守られたか')]),
])

clue(23, [
    (0, [P('mural6', 'in'), P('mural6', 'in', (30, 40, 1.8))]),
    (1, [P('kondo-1949', 'in'), Y(1949, '1月26日の朝、金堂から火', frm=1940)], '壁画の[大半]が焼けた'),
    (2, [Y(1950, '文化財保護法', frm=1949), Y(1955, '1月26日、文化財防火デー', frm=1950)]),
    (3, [P('mural6-after', 'in'), P('mural-wada', 'in')]),
    (4, [A('<MuralColor />')], '[2026年]、色がよみがえる'),
    (5, [A('<GlassPlateCamera />'), Y(1935, '便利堂が、ガラス原板に撮影', frm=1930)]),
    (6, [P('mural6-top', 'in'), P('mural-apsara', 'in')]),
    (7, [N(8, '億画素', 'よみがえった画像')]),
    (8, [N(300, '億画素', 'もとになった白黒写真'), W('焼けた壁画そのものも、公開')]),
    ('V', 9, 'proven', [J('court-listen', 'face'), J('court-verdict', 'right')]),
    (12, [W('信仰は、いまも生きているか')]),
])

clue(24, [
    (0, [P('shitennoji', 'in')]),
    (1, [A('<CraftsmenPrayer />')], '毎年[11月22日]'),
    (2, [P('tamamushi-detail', 'in')]),
    (3, [A('<PilgrimsOpenDoor />'), W('春と秋、年2回')]),
    (4, [P('yumedono-3', 'in')]),
    ('V', 5, 'proven', [J('court-bow', 'face')]),
    (8, [W('すべての手がかりが、そろった', hue='#f3d58a')]),
])

S['RootsStory'] = ('', '', [
    (0, [P('nandaimon', 'in')]),
    (1, [Y(574, '厩戸という名の皇子', frm=560), W('馬小屋の戸の前で')]),
    (2, [P('asukadera-2', 'in'), M('eastasia', pins=[('ikaruga', '斑鳩', True), ('choan', '隋')], lines=[(['ikaruga', 'choan'], None)])]),
    (3, [W('多利思北孤', '隋の記録に残った、男の王の名', hue='#ff9b5e')]),
    (4, [Y(622, '母と、妃と、皇子', '2か月のうちに', frm=574), W('何の病だったのか')]),
    (5, [Y(670, '寺が焼ける', '一族が滅んで、27年後', frm=643)]),
    (6, [P('kondo-to', 'in')]),
    (7, [P('tamamushi-interior', 'in'), Q('日本書紀が描いた皇子', '十人の訴えを聞き分け／未来を知り／聖人を見抜く', tone='gold')]),
    (8, [W('聖徳', vertical=True, hue='#f3d58a')]),
    (9, [P('kurokoma-tanzan', 'in'), W('観音の化身・空飛ぶ馬・予言')]),
    (10, [P('yumedono-pano', 'in'), W('布に巻かれて、眠り続けた')], '[何百年]も眠り続けた'),
    (11, [W('聖徳太子とは、何者だったのか', hue='#f3d58a')]),
    (12, [M('yamato', pins=[('ikaruga', '斑鳩宮', True), ('asuka', '飛鳥')], focus='ikaruga', zoom=1.25), W('厩戸という皇子は、確かにいた', hue='#f3d58a')]),
    (13, [W('ここまでが、言えること'), W('その先は、読み方しだい')]),
    ('X', 15, [A('<EmptySeatQuestion />')]),
])

_RECAP = [
    ('救世観音は、布で巻かれて封印されていた', 'proven'), ('200年、誰も見ていなかった', 'insufficient'), ('救世観音は、太子の等身の像', 'insufficient'),
    ('法隆寺は、太子の怨霊を封じる寺', 'refuted'), ('生きていたころから、聖徳太子と呼ばれた', 'refuted'), ('キリストと同じく、馬小屋で生まれた', 'insufficient'),
    ('10人の話を聞き分けた', 'insufficient'), ('黒駒で富士山を越えた', 'insufficient'), ('男の墓から、遺体が消えた', 'insufficient'),
    ('秦氏は、ユダヤから来た', 'refuted'), ('十七条憲法は、太子がつくった', 'pending'), ('日出づる処の手紙は、太子が書いた', 'pending'),
    ('太子と馬子は、歴史書をつくった', 'insufficient'), ('聖徳太子は、実在しなかった', 'refuted'), ('お札の顔は、太子本人', 'insufficient'),
    ('法隆寺は、太子が建てたまま', 'refuted'), ('心柱は、焼ける前の木', 'proven'), ('母と妃と太子が、相次いで亡くなった', 'pending'),
    ('太子の一族は、20年ほどで滅んだ', 'proven'), ('太子の墓には、3人が眠る', 'insufficient'), ('太子は、未来を予言していた', 'insufficient'),
    ('亡くなってすぐ、観音の化身に', 'refuted'), ('金堂の壁画は、火事で失われた', 'proven'), ('聖徳太子は、いまも祈られている', 'proven'),
]
S['Summary'] = ('', '', [(0, [W('今夜の判決', hue='#f3d58a')])] + [(i + 1, [A(f'<RecapCard n={{{i + 1}}} q="{q}" v="{v}" />')]) for i, (q, v) in enumerate(_RECAP)])

_Q4 = ['救世観音は、なぜ\\n450メートルの布で巻かれたのか', '隋に手紙を送った男の王\\n多利思北孤とは、誰か', '建て直された塔の中心に\\nなぜ太子の時代の木が', '母と妃と太子は\\nなぜ2か月で相次いで亡くなったのか']
S['FinalDeliberation'] = ('', '', [
    (0, [A('<CourtCrowd />'), A('<JuryBench highlightEmpty dim={0.2} />')]),
    ('X', 2, [A('<CourtCrowd questions={[' + ', '.join(f'"{q}"' for q in _Q4) + ']} at={[4, 202, 385, 613]} />')]),
    ('T', 40000, 44900, [A('<VerdictCard items={verdictCards.FinalDeliberation[0].items} />')]),
    (6, [W('最後の評決は、あなたが', hue='#f3d58a')]),
    (7, [W('コメント欄に、問いの番号を')]),
])

# 強調テロップの追加（写真・図解の上だけ。顔のある写真・地図・文字の画には置かない）
EMPH = {
    'Intro': {1: '扉の奥に、[何]が？'},
    'Clue1': {0: '[八角形]のお堂', 2: '太子の[宮の跡]', 6: '布の長さ\n[450メートル]'},
    'Clue3': {3: '光背に刻まれた[196字]'},
    'Clue4': {4: '入り口の[真ん中]に柱', 6: '背中は[空洞]？', 7: '頭の後ろに[太い釘]'},
    'Clue5': {1: '[聖徳太子]の名は、いつから？', 4: '[706年]の銘文'},
    'Clue6': {1: '厩の[戸]の前で', 7: '[証拠]はあるのか'},
    'Clue7': {0: '一度に[10人]'},
    'Clue8': {2: '[神の馬]'},
    'Clue9': {3: '翌日、男は[死んでいた]'},
    'Clue10': {5: 'ダビデ＝[大闢]？'},
    'Clue11': {2: '[争わない]ことを、何より'},
    'Clue12': {2: '[日出づる処]の天子', 11: 'そのとき天皇は[女性]'},
    'Clue13': {4: '焼かれる[国記]を取り出す'},
    'Clue16': {0: '[世界最古]の木造建築', 4: '[1939年]の発掘', 5: '並び方が[まったく違う]'},
    'Clue17': {0: '木は一年に[一本]'},
    'Clue18': {6: '[天寿国繍帳]'},
    'Clue19': {5: '[一族]とともに'},
    'Clue20': {1: '宮内庁が管理する[墓]', 5: '[空海・親鸞・日蓮]'},
    'Clue21': {1: '[太平記]は書く', 3: '[金の軸]の巻物'},
    'Clue22': {1: '信仰は[少しずつ]', 5: '[夢のお告げ]'},
    'Clue23': {3: '焼けた壁画は[捨てられなかった]', 6: '[白黒]と[色]のガラス原板'},
    'Clue24': {0: '太子が[建て始めた]寺', 4: '[会いに行ける]仏'},
    'RootsStory': {0: '[手がかり]をつなぐ', 2: '[仏教]の国づくり', 6: '塔の中心に\n[太子の時代の木]', 7: '[聖人]として描かれた'},
}

for _k, _v in {'Clue4': {2: '[怨霊]を封じる寺？'}, 'Clue6': {0: '日本書紀が描く[誕生]'}, 'Clue8': {0: '[300年後]の伝記', 5: '[空を飛ぶ馬]'}, 'Clue13': {5: '[何]が書かれていたのか'}, 'Clue16': {10: '[何]が使われていたのか'}, 'Clue17': {1: '年輪で[年]を割り出す', 5: '心柱は[594年]の木'}, 'Clue18': {7: '[推古天皇]に願い出た'}, 'Clue20': {4: '[中]は調べられない'}, 'Clue22': {4: '京都の[六角堂]'}, 'Clue23': {5: '[1935年]のガラス写真'}, 'Clue24': {2: '[職人]の守り神'}, 'RootsStory': {9: '[伝説]が重なる'}}.items():
    EMPH.setdefault(_k, {}).update(_v)
