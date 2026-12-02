"""聖徳太子判決：場面ごとの画の割り付け（gen_scenes_shotoku.py が読む）。
行の番号は、その場面の字幕の番号（src/data/captions.ts）。1カット8秒まで。"""
import re
from pathlib import Path

from shotoku_lib import A, C, J, M, N, P, Q, R, SC, T, W, Y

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


# 2026-12-02 作り直し：ナレーションを文字で繰り返す画（InkWord）・年号の帯（YearMark）・数字の文字盤（NumberShot）・
# 縦書きの一文（Quote）・研究者の影絵（Scholar）の使い回しをやめ、情景のイラスト（T）と写真で語りを補う。

# ---------------- 謎の先出し ----------------
S['Intro'] = ('', '', [
    (0, [T('night', cast=[C('westerner', 520, 0.62, enter='left', walk=260), C('youth', 340, 0.55, enter='left', at=0.1, walk=260)], props=[R('hall', 1400, 900, 1.15), R('moon', 1650, 160)], cam='panL')]),
    (1, [P('yumedono-1', 'in')]),
    (2, [A('<MonksFear />')]),
    (3, [P('fenollosa', 'in'), P('okakura', 'in')]),
    (4, [T('templein', cast=[C('monk', 380, 0.6, pose=0.8), C('westerner', 1560, 0.62, flip=True, pose=0.6)], props=[R('cocoon', 960, 880, 0.72), R('glow', 960, 520, 1.2)], focus=(960, 500))]),
    (5, [A('<ClothLength />')]),
    (6, [P('guze-1910-2', 'up'), P('guze-1910-2', 'in', (50, 20, 1.15))]),
    (7, [A('<CursedRelic />')]),
    (8, [A('<HiddenRecordsGap />'), T('archive', cast=[C('monkpray', 960, 0.55)], props=[R('smoke', 1300, 900)], cam='pull')]),
    (9, [P('toubon-kano', 'in')]),
    (10, [A('<YenNote />')]),
    (11, [T('village', cast=[C('prince', 980, 0.62, walk=-200), C('prayer', 520, 0.6), C('prayer', 1500, 0.6, flip=True, pose=1)], cam='panR')], '生前の名は[厩戸]'),
    (12, [T('sui', cast=[C('king', 960, 0.72), C('envoybow', 520, 0.55, pose=1), C('soldier', 1560, 0.6, flip=True)], props=[R('letter', 740, 560, 0.4, front=True, at=0.2)]), P('suiko-2', 'in')]),
    (13, [T('tombnight', cast=[C('person', 640, 0.6, enter='left')], props=[R('mound', 1220, 820)]), T('mist', props=[R('coffin', 960, 760, 1.2, at=0.1), R('robe', 960, 640, 1.2, front=True)], focus=(960, 680))]),
    (14, [P('chumon-pagoda', 'in'), T('night', props=[R('pagoda', 960, 900, 1.15), R('glow', 960, 560, 0.7)], cam='rise', focus=(960, 400))]),
    (15, [T('lab', cast=[C('scholar', 520, 0.7, pose=1)], props=[R('disc', 1080, 560, 0.95, at=0.1)])]),
    (16, [T('meiji', cast=[C('scholar', 1300, 0.66, flip=True)], props=[R('camera', 760, 560, 0.9, at=0.05)]), T('museum', props=[R('plates', 960, 640, 1.3, v=7, at=0.05)])]),
    (17, [P('guze-1910-2', 'out', (50, 57, 1.1)), P('toubon-kano', 'in', (55, 0, 1.2))], '仏と太子は、[同じ人]なのか'),
])

# ---------------- ハビ判事登場 ----------------
S['JudgeEntrance'] = ('', '', [
    (0, [A('<CourtWithJury pullBack={[50, 130]} />')]),
    (1, [A('<JuryBench highlightEmpty dim={0.1} />')]),
    (2, [J('court-think', 'face')]),
    (4, [T('archive', props=[R('scroll', 960, 520, 1.25, v=12, at=0.05)]), T('lab', cast=[C('scholar', 1380, 0.66, flip=True)], props=[R('disc', 760, 560, 0.8, at=0.05)])]),
    (5, [A('<FourVerdicts />')]),
    (6, [A('<JuryBench highlightEmpty />')]),
    (7, [J('court-listen', 'wide')]),
])

clue(1, [
    (0, [P('yumedono-2', 'in')]),
    (1, [T('road', cast=[C('monk', 600, 0.6, walk=300), C('craftsman', 1300, 0.56, flip=True)], props=[R('hall', 1320, 900, 0.6, at=0.3)]), M('yamato', pins=[('yumedono', '夢殿（斑鳩宮の跡）', True), ('asuka', '飛鳥')], focus='yumedono', zoom=1.35)]),
    (2, [P('toin-gate', 'in'), T('lab', cast=[C('craftsman', 600, 0.6), C('scholar', 1300, 0.6, flip=True)], props=[R('glow', 960, 860, 0.8)], focus=(960, 700))]),
    (3, [P('guze-ogawa', 'in')]),
    (4, [P('guze-ogawa', 'up', (50, 59, 1.15)), T('templein', cast=[C('craftsman', 640, 0.62), C('craftsman', 1300, 0.6, flip=True)], props=[R('kannon', 960, 860, 0.45, at=0.3), R('glow', 960, 560, 0.9)])]),
    (5, [P('fenollosa-2', 'in'), P('okakura-2', 'in')]),
    (6, [A('<ClothUnwrap reveal={false} />'), T('meiji', cast=[C('westerner', 520, 0.64)], props=[R('paper', 1180, 560, 0.7, at=0.05)])]),
    (7, [A('<ClothUnwrap />'), P('guze-ogawa', 'out', (50, 75, 1.1))]),
    ('V', 8, 'proven', [J('court-think', 'face')]),
    (11, [T('templein', props=[R('cocoon', 960, 880, 0.7), R('smoke', 520, 900), R('smoke', 1400, 900)], cam='pull')]),
])

clue(2, [
    (0, [T('study', cast=[C('westerner', 600, 0.66)], props=[R('paper', 600, 560, 0.55, front=True, at=0.05), R('books', 1500, 880, 0.7)])]),
    (1, [T('templein', cast=[C('elder', 620, 0.62, lit=True), C('westerner', 1360, 0.64, flip=True)], props=[R('altar', 960, 900, 0.9)])]),
    (2, [A('<YearsHidden />'), T('archive', cast=[C('monkpray', 760, 0.55)], props=[R('scroll', 1260, 560, 0.8, at=0.1)])]),
    (3, [T('mist', cast=[C('monk', 640, 0.6, pose=0.5), C('monk', 1280, 0.58, flip=True, pose=0.3)], props=[R('gate', 960, 900, 1.2)], focus=(960, 560))]),
    (4, [T('night', props=[R('hall', 960, 900, 1.1), R('moon', 1600, 170)], cam='pull')]),
    (5, [T('study', cast=[C('scholarwrite', 1300, 0.7, flip=True)], props=[R('paper', 700, 520, 0.9, v=4, at=0.05)]), T('meiji', cast=[C('westerner', 700, 0.62), C('youth', 1200, 0.56, flip=True)], props=[R('lantern', 1600, 900)])]),
    (6, [T('tombnight', props=[R('rain', 960, 900), R('hall', 960, 900, 1.0)], tint='#a8c0ff'), T('archive', cast=[C('scholar', 960, 0.62)], props=[R('books', 500, 900, 0.8), R('books', 1420, 900, 0.8, v=4)])]),
    ('V', 7, 'insufficient', [J('court-think', 'left'), J('court-verdict', 'face')]),
    (10, [P('shoryoin-taishi', 'in')]),
])

clue(3, [
    (0, [P('guze-1900', 'up'), P('guze-1900', 'in', (45, 12, 1.25))]),
    (1, [A('<HeightCompare />'), T('village', cast=[C('person', 520, 0.55), C('woman', 760, 0.5), C('prince', 1180, 0.66, lit=True), C('person', 1500, 0.53, flip=True)])]),
    (2, [P('shaka-1910', 'in')]),
    (3, [P('shaka-inscription', 'in'), P('shaka-inscription', 'in', (50, 50, 1.6))]),
    (4, [T('palace', cast=[C('lying', 760, 0.7), C('womankneel', 1180, 0.7), C('child', 1460, 0.6, flip=True)], props=[R('bed', 760, 900, 0.9), R('lantern', 320, 900)]), P('shaka-ogawa', 'in')]),
    (5, [P('shaka-ogawa', 'in', (50, 30, 1.6))]),
    (6, [P('guze-1900', 'out', (45, 50, 1.15))]),
    (7, [T('archive', cast=[C('monkpray', 560, 0.58)], props=[R('scroll', 1180, 540, 0.85, v=10, at=0.1)]), T('mist', cast=[C('prince', 960, 0.66, gone=0.45)], props=[R('kannon', 960, 900, 0.6, at=0.5), R('glow', 960, 500, 1.0)])]),
    ('V', 8, 'insufficient', [J('court-verdict', 'right')]),
    (11, [P('guze-1900', 'in', (40, 30, 1.15))]),
])

clue(4, [
    (0, [T('study', cast=[C('scholarwrite', 620, 0.7)], props=[R('paper', 620, 540, 0.55, front=True, at=0.1), R('lantern', 1500, 900)]), P('guze-1910', 'in', (50, 50, 1.3))]),
    (1, [T('museum', cast=[C('scholar', 960, 0.7, lit=True)], props=[R('books', 600, 900, 0.9, v=5), R('books', 1320, 900, 0.9, v=7)])]),
    (2, [P('saiin-1', 'in'), T('tombnight', cast=[C('prince', 960, 0.62, enter='fade', rim='#9fe0c0')], props=[R('hall', 960, 900, 1.2, front=True), R('smoke', 960, 900)], tint='#2a6a4a')]),
    (3, [P('guze-1910', 'in', (25, 0, 1.8))]),
    (4, [A('<UmeharaClaims step={1} />'), P('chumon', 'in')]),
    (6, [A('<UmeharaClaims step={2} />')]),
    (7, [A('<UmeharaClaims step={3} />')]),
    (8, [A('<ScholarDebate left="梅原猛" right="反論した研究者" />')]),
    (9, [A('<UmeharaClaims step={2} rebut />'), P('guze-1910', 'up')]),
    (10, [P('guze-halo-1910', 'in'), A('<UmeharaClaims step={3} rebut />')]),
    (11, [T('village', cast=[C('craftsman', 560, 0.58), C('craftsman', 1400, 0.58, flip=True)], props=[R('hall', 960, 900, 0.9, at=0.1)]), T('study', cast=[C('scholar', 1300, 0.68, flip=True)], props=[R('books', 600, 900, 0.9, v=7)])]),
    ('V', 12, 'refuted', [J('court-think', 'face'), J('court-listen', 'left'), P('guze-1910', 'in', (80, 8, 1.5))]),
    ('D', 17, {'A': 2, 'B': 3}),
    (21, [P('guze-halo-1910', 'out', (50, 40, 1.5))]),
    (22, [A('<JuryBench highlightEmpty dim={0.3} />')]),
    (23, [T('mist', cast=[C('prince', 960, 0.66, lit=True), C('envoybow', 520, 0.52, pose=1), C('envoybow', 1400, 0.52, flip=True, pose=1)], focus=(960, 520))]),
])

clue(5, [
    (0, [T('palace', cast=[C('king', 600, 0.64), C('womankneel', 1180, 0.68), C('baby', 1360, 0.9, y=860)], props=[R('lantern', 1700, 900), R('glow', 1280, 700, 0.6)]), T('night', cast=[C('baby', 960, 1.6, y=760)], props=[R('glow', 960, 700, 0.8), R('moon', 1600, 170)])]),
    (1, [A('<NameTimeline />')]),
    (2, [P('nihonshoki', 'in'), P('nihonshoki', 'in', (50, 40, 1.7))]),
    (3, [T('palace', cast=[C('envoy', 600, 0.6), C('envoy', 1320, 0.6, flip=True)], props=[R('brush', 960, 860, 1.0), R('scroll', 960, 520, 0.8, at=0.1)]), T('archive', props=[R('books', 700, 900, 1.0, v=7), R('paper', 1200, 520, 0.8, at=0.1)])]),
    (4, [P('hokkiji-to', 'up'), T('road', cast=[C('craftsman', 600, 0.58)], props=[R('pagoda', 1300, 900, 0.7, at=0.1)])]),
    (5, [T('archive', cast=[C('monk', 1360, 0.58, flip=True)], props=[R('books', 620, 900, 0.9, v=8), R('paper', 900, 520, 0.6, at=0.1)]), T('study', cast=[C('scholar', 600, 0.66)], props=[R('paper', 1150, 520, 0.7, at=0.1, v=2)])]),
    (6, [T('lab', cast=[C('scholarwrite', 760, 0.7)], props=[R('paper', 1280, 540, 0.7, at=0.05)]), T('meiji', props=[R('books', 700, 900, 1.0, v=8), R('paper', 1200, 520, 0.7, v=1, at=0.1)])]),
    (7, [A('<TextbookChange />'), T('village', cast=[C('person', x, 0.5, flip=x > 960, pose=1) for x in (300, 520, 740, 1180, 1400, 1620)], props=[R('paper', 960, 420, 0.6, at=0.2)])]),
    ('V', 8, 'refuted', [J('court-listen', 'face')]),
    (11, [T('village', cast=[C('horse', 1080, 0.85)], props=[R('gate', 640, 900, 1.0)], cam='panL')]),
])

clue(6, [
    (0, [P('eden-met', 'in', (50, 50, 1.3))]),
    (1, [A('<StableBirth />'), T('palace', cast=[C('woman', 720, 0.62, walk=160), C('horse', 1360, 0.7, flip=True)], props=[R('gate', 1080, 900, 0.9)])]),
    (2, [T('village', cast=[C('womankneel', 900, 0.7)], props=[R('gate', 1240, 900, 0.95), R('glow', 900, 700, 0.6)], focus=(1000, 700))]),
    (3, [P('nativity-giotto', 'in')]),
    (4, [P('nativity-geertgen', 'in')]),
    (5, [P('kume', 'in'), T('meiji', cast=[C('scholarwrite', 760, 0.7)], props=[R('books', 1360, 900, 0.9), R('paper', 760, 560, 0.5, front=True, at=0.1)])]),
    (6, [P('nestorian-stele', 'in'), M('eastasia', pins=[('choan', '唐の都・長安', True), ('asuka', '飛鳥')], lines=[(['choan', 'asuka'], None, '伝わった？')])]),
    (7, [P('nestorian-rubbing', 'in', (50, 30, 1.6)), T('sea', props=[R('ship', 960, 700, 0.9, drift=-300), R('moon', 1600, 200)])]),
    (8, [T('village', cast=[C('woman', 560, 0.56), C('child', 820, 0.6), C('person', 1300, 0.6, flip=True)], props=[R('hall', 1600, 900, 0.5)]), P('eden-met', 'in', (70, 60, 1.6))]),
    ('V', 9, 'insufficient', [J('court-think', 'right'), J('court-verdict', 'face')]),
    ('D', 13, {'A': 2, 'B': 3}),
    (17, [P('eden-met', 'out', (30, 30, 1.6))]),
    (18, [T('palace', cast=[C('prince', 960, 0.64, lit=True)], props=[R('glow', 960, 520, 1.0)], cam='pull'), P('eden-met', 'in', (50, 20, 1.8))]),
])

clue(7, [
    (0, [A('<TenVoices />')]),
    (1, [P('shoki-iwasaki', 'in')]),
    (2, [T('mist', cast=[C('womankneel', 760, 0.66), C('baby', 980, 0.9, y=820)], props=[R('glow', 960, 700, 0.7)], focus=(960, 700))]),
    (3, [T('palace', cast=[C('prince', 960, 0.64, lit=True)] + [C('person', x, 0.42, flip=x > 960) for x in (160, 300, 440, 580, 720, 1200, 1340, 1480, 1620, 1760)], cam='pull'), T('mist', cast=[C('prince', 960, 0.7)], props=[R('glow', 900, 420, 0.5), R('glow', 1020, 420, 0.5)], focus=(960, 400))]),
    (4, [T('night', cast=[C('prince', 760, 0.64)], props=[R('moon', 1300, 260)], cam='rise')]),
    (5, [T('study', props=[R('books', 700, 900, 1.0, v=6), R('scroll', 1200, 520, 0.8, v=10)])]),
    (6, [T('archive', cast=[C('monkpray', 600, 0.56)], props=[R('scroll', 1200, 520, 0.9, v=8, at=0.1)])]),
    ('V', 7, 'insufficient', [J('court-listen', 'right')]),
    (10, [P('eden-fuji', 'in', (80, 10, 3.2))]),
])

clue(8, [
    (0, [P('eden-1', 'in'), P('eden-1', 'in', (30, 40, 1.8))]),
    (1, [T('palace', cast=[C('prince', 600, 0.6), C('horse', 1240, 0.8)], props=[R('lantern', 300, 900)]), M('japan', pins=[('kai', '甲斐', True), ('asuka', '飛鳥')])]),
    (2, [P('kurokoma-fuji', 'in', (80, 8, 1.6))]),
    (3, [A('<BlackHorseFuji />')]),
    (4, [M('chubu', pins=[('fuji', '富士山', True), ('suwa', '信濃')], lines=[(['kai', 'fuji', 'suwa'], None)])]),
    (5, [P('kurokoma-fuji', 'in', (40, 40, 1.4)), T('archive', props=[R('scroll', 700, 520, 0.8, v=8), R('scroll', 1260, 520, 0.8, v=5, at=0.3)])]),
    (6, [P('kurokoma-fuji', 'out', (20, 70, 1.5))]),
    ('V', 7, 'insufficient', [J('court-think', 'wide')]),
    (10, [T('tombnight', props=[R('mound', 1100, 860, 1.0)], cam='pull')]),
])

clue(9, [
    (0, [T('road', cast=[C('prince', 760, 0.6, walk=200), C('envoy', 520, 0.52, walk=200)], props=[R('rain', 960, 900)], tint='#c8d8ff', cam='panL')]),
    (1, [M('ikaruga', pins=[('kataoka', '片岡', True), ('ikaruga', '斑鳩')], focus='kataoka', zoom=1.3), A('<EmptyTomb phase="roadside" />')]),
    (2, [T('village', cast=[C('prince', 760, 0.62, pose=1), C('lying', 1180, 0.7)], props=[R('bowl', 1020, 880, 1.0), R('robe', 1200, 830, 1.0, at=0.5, front=True)])]),
    (3, [A('<EmptyTomb phase="tomb" />')]),
    (4, [T('palace', cast=[C('prince', 760, 0.64, lit=True), C('envoybow', 1300, 0.56, flip=True, pose=1)], props=[R('lantern', 1700, 900)]), T('mist', cast=[C('lying', 960, 0.8, enter='fade')], props=[R('glow', 960, 760, 1.0)])]),
    (5, [T('road', cast=[C('envoy', 600, 0.6, walk=500)], cam='panR'), T('tombnight', cast=[C('envoy', 640, 0.58)], props=[R('coffin', 1220, 860, 1.0, at=0.4), R('mound', 1300, 900, 0.7)])]),
    (7, [T('mist', props=[R('coffin', 960, 780, 1.3), R('robe', 960, 650, 1.4, front=True)], cam='rise', focus=(960, 650))]),
    (8, [T('palace', cast=[C('prince', 960, 0.64), C('prayer', 520, 0.6), C('prayer', 1400, 0.6, flip=True, pose=1)], props=[R('robe', 960, 880, 0.9, front=True)]), P('eden-asa', 'in')]),
    (9, [P('daruma-togan', 'in'), P('darumaji-hondo', 'in')]),
    ('V', 10, 'insufficient', [J('court-listen', 'face'), J('court-think', 'left')]),
    ('D', 14, {'A': 2, 'B': 3}),
    (18, [P('daruma-togan', 'out', (50, 70, 1.1))]),
    (19, [T('village', cast=[C('prince', 960, 0.64, lit=True), C('envoy', 420, 0.54), C('envoy', 640, 0.52), C('envoy', 1300, 0.52, flip=True), C('envoy', 1520, 0.54, flip=True)]), P('eden-asa', 'in', (40, 40, 1.6))]),
])

clue(10, [
    (0, [T('palace', cast=[C('prince', 960, 0.64, pose=1, lit=True), C('envoy', 420, 0.54), C('envoy', 1500, 0.54, flip=True)], props=[R('kannon', 1240, 860, 0.35)]), A('<HatanoKawakatsu />')]),
    (1, [P('kawakatsu-zenken', 'in'), P('kawakatsu-statue', 'in')]),
    (2, [M('eastasia', pins=[('shiragi', '朝鮮半島'), ('uzumasa', '太秦', True)], lines=[(['shiragi', 'uzumasa'], None, '海を渡る')])]),
    (3, [T('meiji', cast=[C('scholarwrite', 1200, 0.7, flip=True)], props=[R('books', 500, 900, 0.9, v=6), R('lantern', 260, 900)])]),
    (4, [T('sea', props=[R('ship', 1500, 720, 0.8, drift=-700), R('moon', 300, 170)], cam='panR')]),
    (5, [A('<DavidCharacters />'), P('osake-torii', 'in')]),
    (6, [A('<TripleTorii />'), P('kaiko-mihashira', 'in')]),
    (7, [T('study', cast=[C('scholar', 400, 0.6), C('scholar', 760, 0.6), C('scholar', 1200, 0.62, flip=True, lit=True)], props=[R('books', 1600, 900, 0.8)])]),
    (8, [A('<ArrivalOrder />')]),
    (9, [P('osake-torii', 'in', (50, 40, 1.8))]),
    (10, [T('archive', cast=[C('scholarwrite', 760, 0.7)], props=[R('paper', 1260, 520, 0.6, at=0.1)]), P('kawakatsu-portrait', 'in')]),
    ('V', 11, 'refuted', [J('court-verdict', 'left'), J('court-think', 'face')]),
    (14, [T('palace', cast=[C('prince', 760, 0.64)], props=[R('brush', 1180, 860, 1.0), R('paper', 1180, 560, 0.7, at=0.05)])]),
])

clue(11, [
    (0, [T('archive', cast=[C('prince', 600, 0.64)], props=[R('scroll', 1180, 520, 0.95, v=17, at=0.1)]), T('palace', cast=[C('prince', 760, 0.62)], props=[R('brush', 1200, 860, 1.0), R('paper', 1200, 560, 0.7, at=0.1)])]),
    (1, [T('village', cast=[C('person', 700, 0.6), C('person', 1220, 0.6, flip=True)], props=[R('glow', 960, 520, 0.8)], cam='pull')]),
    (2, [A('<SeventeenArticles />')]),
    (3, [T('templein', cast=[C('prince', 760, 0.62), C('monkpray', 1200, 0.56)], props=[R('kannon', 960, 860, 0.45)])]),
    (4, [T('palace', cast=[C('empress', 960, 0.64), C('envoybow', 520, 0.55, pose=1), C('envoybow', 1400, 0.55, flip=True, pose=1)])]),
    (5, [T('village', cast=[C('envoy', x, 0.5) for x in (360, 620, 880, 1140, 1400)], props=[R('scroll', 960, 300, 0.6)], cam='panL')]),
    (6, [T('sui', cast=[C('envoy', 520, 0.58), C('envoy', 1400, 0.58, flip=True)], props=[R('caps', 960, 560, 0.9, at=0.05)], focus=(960, 560)), T('palace', cast=[C('empress', 960, 0.6), C('envoybow', 600, 0.55, pose=1)], props=[R('lantern', 1500, 900)])]),
    (7, [T('study', cast=[C('scholar', 960, 0.66)], props=[R('scroll', 960, 400, 0.6)], cam='pull'), T('archive', props=[R('scroll', 960, 520, 1.1, v=17)], cam='panL')]),
    (8, [P('tsuda', 'in'), T('archive', props=[R('paper', 960, 520, 1.1, v=6, at=0.05)])]),
    (9, [T('palace', cast=[C('envoy', 600, 0.6), C('person', 1300, 0.56, flip=True)], props=[R('lantern', 1700, 900)]), T('road', cast=[C('envoy', 600, 0.58, walk=300), C('soldier', 380, 0.52, walk=300)], cam='panL')]),
    (10, [T('study', cast=[C('scholar', 600, 0.68)], props=[R('paper', 1200, 520, 0.9, v=5, at=0.05)]), T('archive', props=[R('books', 960, 900, 1.1, v=8)], cam='rise')]),
    (11, [T('lab', cast=[C('scholar', 600, 0.68)], props=[R('screen', 1200, 520, 1.0, at=0.05)]), T('meiji', cast=[C('scholar', 600, 0.64), C('scholar', 1320, 0.64, flip=True)], props=[R('scroll', 960, 400, 0.6)])]),
    ('V', 12, 'pending', [J('court-think', 'left'), J('court-listen', 'face')]),
    ('D', 15, {'A': 2, 'B': 3}),
    (19, [T('sea', props=[R('ship', 1400, 720, 0.9, drift=-600), R('moon', 300, 170)], cam='panR'), T('sui', cast=[C('king', 960, 0.72)], props=[R('letter', 960, 520, 0.5, at=0.3)])]),
])

clue(12, [
    (0, [P('imoko', 'in'), A('<EnvoyShip phase="voyage" />')]),
    (1, [M('eastasia', pins=[('asuka', '倭'), ('rakuyo', '隋', True)], lines=[(['asuka', 'rakuyo'], None, '607年')])]),
    (2, [A('<SuiLetter />')]),
    (3, [A('<SunriseSunset />')]),
    (4, [P('yangdi', 'in'), A('<EnvoyShip phase="court" />')]),
    (5, [T('sui', cast=[C('king', 960, 0.72, lit=True)], props=[R('glow', 960, 500, 1.1)]), P('yangdi', 'in', (50, 25, 1.8))]),
    (6, [T('palace', cast=[C('prince', 760, 0.64)], props=[R('letter', 1200, 560, 0.6, at=0.05)])]),
    (7, [T('study', cast=[C('scholar', 600, 0.66, pose=1)], props=[R('scroll', 1200, 520, 0.9, v=11)])]),
    (8, [T('sea', props=[R('ship', 1400, 720, 0.8, drift=-400)], cam='panR'), T('archive', props=[R('scroll', 640, 520, 0.8, v=10), R('scroll', 1280, 520, 0.8, v=3, at=0.3)])]),
    (9, [T('sui', cast=[C('king', 960, 0.75)], props=[R('banner', 960, 900, 1.0)], cam='pull')]),
    (10, [T('palace', cast=[C('king', 960, 0.66)] + [C('woman', x, 0.42, flip=x > 960) for x in (300, 470, 640, 1280, 1450, 1620)], props=[R('lantern', 120, 900), R('lantern', 1800, 900)]), T('night', props=[R('lantern', 600, 900), R('lantern', 960, 900), R('lantern', 1320, 900)], cam='panL')]),
    (11, [A('<TwoRulers />')]),
    ('V', 12, 'pending', [J('court-think', 'face'), J('court-verdict', 'right')]),
    ('D', 16, {'A': 2, 'B': 3}, {20: [T('study', cast=[C('scholarwrite', 760, 0.7)], props=[R('books', 1400, 900, 0.9)]), M('japan', pins=[('aso', '阿蘇山', True), ('asuka', '飛鳥')])]}),
    (21, [T('night', cast=[C('king', 960, 0.7, enter='fade')], props=[R('moon', 1500, 200)], tint='#3a2a6a')]),
    (22, [T('archive', cast=[C('prince', 760, 0.62), C('king', 1240, 0.62, flip=True)], props=[R('scroll', 960, 360, 0.6)])]),
])

clue(13, [
    (0, [P('umako', 'in'), T('palace', cast=[C('prince', 620, 0.62), C('king', 1300, 0.64, flip=True)], props=[R('scroll', 960, 640, 0.6, front=True, at=0.1), R('books', 960, 900, 0.6)])]),
    (1, [T('archive', props=[R('books', 960, 900, 1.2, v=9), R('glow', 960, 600, 1.0)], cam='rise')]),
    (2, [A('<BurningRecords />'), P('iruka-kill', 'in'), P('iruka-tonomine', 'in')]),
    (4, [A('<IsshiIncident />'), T('burning', cast=[C('person', 760, 0.62, walk=-200)], props=[R('scroll', 900, 620, 0.4, front=True, drift=-200)])]),
    (5, [P('asukadera', 'in'), T('night', props=[R('chest', 960, 820, 1.2, at=0.1), R('smoke', 960, 820)])]),
    ('V', 6, 'insufficient', [J('court-listen', 'left')]),
    (9, [T('mist', cast=[C('prince', 960, 0.66, enter='fade', gone=0.75)], cam='pull')]),
])

clue(14, [
    (0, [T('study', cast=[C('scholarwrite', 1200, 0.7, flip=True)], props=[R('books', 500, 900, 1.0, v=8), R('paper', 1200, 520, 0.55, front=True, at=0.1)])]),
    (1, [T('meiji', cast=[C('scholar', 520, 0.62), C('scholar', 860, 0.62, flip=True), C('scholar', 1280, 0.62), C('scholar', 1560, 0.62, flip=True)], props=[R('books', 1060, 900, 0.7)])]),
    (2, [T('lab', cast=[C('scholar', 960, 0.7, lit=True)], cam='pull')]),
    (3, [T('village', cast=[C('prince', 960, 0.66, lit=True)]), T('sui', cast=[C('envoybow', 760, 0.58, pose=1), C('king', 1300, 0.66, flip=True)])]),
    (4, [T('palace', cast=[C('envoy', 560, 0.6), C('envoy', 1360, 0.6, flip=True)], props=[R('brush', 960, 860, 1.0), R('scroll', 960, 520, 0.9, at=0.05, v=14)]), T('mist', cast=[C('prince', 960, 0.7, enter='up')], props=[R('glow', 960, 500, 1.2)])]),
    (5, [T('archive', props=[R('books', 600, 900, 1.0, v=8), R('scroll', 1250, 520, 0.8)]), P('chuguji-2', 'in'), T('village', cast=[C('prince', 960, 0.64, lit=True)] + [C('person', x, 0.46, flip=x > 960) for x in (300, 480, 1440, 1620)])]),
    (7, [T('study', cast=[C('scholar', 760, 0.68)], props=[R('books', 1360, 900, 0.9)])]),
    (8, [T('meiji', cast=[C('scholarwrite', 760, 0.7)], props=[R('paper', 760, 560, 0.5, front=True, at=0.1)]), T('archive', props=[R('books', 600, 900, 1.0, v=8), R('books', 1300, 900, 1.0, v=5)])]),
    (9, [T('museum', cast=[C('scholar', x, 0.5) for x in (500, 760, 1160, 1420)], props=[R('screen', 960, 420, 0.8)]), T('lab', cast=[C('scholar', 600, 0.64)], props=[R('scroll', 1200, 520, 0.8)])]),
    ('V', 10, 'refuted', [J('court-think', 'face'), J('court-verdict', 'wide')]),
    (13, [T('mist', cast=[C('prince', 960, 0.7, lit=True)], props=[R('glow', 960, 420, 0.8)])]),
])

clue(15, [
    (0, [A('<BanknoteCount />'), P('toubon-miei', 'in', (50, 25, 1.5))]),
    (1, [P('toubon-miei', 'in'), P('toubon-miei', 'in', (50, 35, 1.8))]),
    (2, [T('meiji', cast=[C('monk', 600, 0.6), C('envoy', 1300, 0.6, flip=True)], props=[R('chest', 960, 900, 0.9, at=0.1)])]),
    (3, [P('toubon-miei', 'out', (22, 45, 1.9))]),
    (4, [T('palace', cast=[C('prince', 600, 0.62, gone=0.35), C('person', 1300, 0.6, flip=True)], props=[R('brush', 1100, 860, 1.0), R('paper', 1100, 560, 0.7, at=0.4)])]),
    (5, [T('study', cast=[C('scholar', 600, 0.66, pose=1)], props=[R('paper', 1200, 520, 0.8, v=3, at=0.1)]), P('toubon-miei', 'in', (60, 80, 2.2))]),
    (6, [P('toubon-miei', 'in', (60, 85, 3.0))]),
    ('V', 7, 'insufficient', [J('court-listen', 'face')]),
    (10, [T('road', cast=[C('craftsman', 600, 0.58)], props=[R('hall', 1300, 900, 0.8)])]),
])

clue(16, [
    (0, [P('saiin-pano', 'in'), T('night', props=[R('pagoda', 700, 900, 0.9), R('hall', 1280, 900, 0.9), R('moon', 1650, 170)], cam='pull')]),
    (1, [P('suiko', 'in'), T('templein', cast=[C('empress', 600, 0.56), C('prince', 1340, 0.6, flip=True)], props=[R('kannon', 960, 860, 0.5)])]),
    (2, [P('shoki-670', 'in'), T('burning', props=[R('pagoda', 760, 900, 0.8), R('hall', 1300, 900, 0.8)])]),
    (3, [T('mist', props=[R('hall', 960, 900, 1.1), R('smoke', 960, 700)], cam='pull'), T('village', cast=[C('craftsman', 500, 0.58), C('craftsman', 760, 0.58)], props=[R('hall', 1340, 900, 0.8, at=0.2)])]),
    (4, [P('wakakusa-1939', 'in'), P('wakakusa-site', 'in')]),
    (5, [A('<GaranLayouts />'), P('wakakusa-shinso', 'in')]),
    (6, [P('wakakusa-burnt', 'in')]),
    ('V', 7, 'refuted', [J('court-verdict', 'face')]),
    (10, [P('pagoda-wide', 'up')]),
])

clue(17, [
    (0, [P('tree-rings-2', 'in'), A('<TreeRings />')]),
    (1, [P('tree-rings', 'in', (50, 50, 1.6)), T('lab', cast=[C('scholar', 500, 0.66)], props=[R('screen', 1200, 520, 1.0, at=0.05)])]),
    (2, [T('templein', cast=[C('scholar', 600, 0.64), C('craftsman', 1400, 0.6, flip=True)], props=[R('disc', 960, 700, 0.6, at=0.1)]), P('tree-rings-2', 'in', (40, 50, 1.8))]),
    (3, [T('lab', cast=[C('scholar', 500, 0.66, pose=1)], props=[R('disc', 1100, 540, 1.0, at=0.02)])]),
    (4, [P('tree-rings', 'in', (85, 50, 2.4)), T('museum', props=[R('screen', 960, 540, 1.2, at=0.05)])]),
    (5, [P('pagoda-tall', 'up'), A('<GapYears to={670} from={594} label="火事より前に切られていた" />')]),
    (6, [T('road', cast=[C('craftsman', 500, 0.6), C('craftsman', 760, 0.58)], props=[R('hall', 1340, 900, 0.8, at=0.2)]), P('kondo-to-3', 'in')]),
    (7, [T('night', props=[R('pagoda', 960, 900, 1.2), R('glow', 960, 420, 0.5)], cam='rise', focus=(960, 360))], 'なぜ[一本だけ]古いのか'),
    ('V', 8, 'proven', [J('court-listen', 'wide'), J('court-think', 'face')]),
    ('D', 12, {'A': 2, 'B': 3}),
    (16, [P('pagoda-tall', 'in', (50, 30, 2.0))]),
    (17, [T('templein', props=[R('altar', 960, 900, 1.0), R('smoke', 960, 760)])]),
])

clue(18, [
    (0, [T('palace', cast=[C('lying', 960, 0.74)], props=[R('bed', 960, 900, 0.95), R('lantern', 500, 900), R('lantern', 1420, 900)], focus=(960, 760)), P('shaka-1900', 'in', (50, 80, 1.8))]),
    (1, [P('shaka-1900', 'in')]),
    (2, [T('village', cast=[C('prayer', 600, 0.6), C('prayer', 1320, 0.6, flip=True)], props=[R('smoke', 960, 900), R('altar', 960, 900, 0.7)])]),
    (3, [A('<MotherWifePrince />'), T('palace', cast=[C('womankneel', 1100, 0.66)], props=[R('bed', 760, 900, 0.9), R('lantern', 1600, 900)])]),
    (4, [T('night', props=[R('lantern', 760, 900), R('lantern', 1160, 900), R('moon', 1600, 170)], cam='pull'), P('shaka-1900', 'in', (50, 20, 2.0))]),
    (5, [A('<ThreeDeaths />')]),
    (6, [P('tenjukoku', 'in')]),
    (7, [P('chuguji', 'in'), P('tenjukoku-man', 'in')]),
    (8, [P('tenjukoku', 'in', (50, 50, 2.0)), T('mist', props=[R('kannon', 960, 900, 0.6), R('glow', 960, 500, 1.2)], cam='pull')]),
    ('V', 9, 'pending', [J('court-think', 'left'), J('court-verdict', 'face')]),
    ('D', 13, {'A': 2, 'B': 3}),
    (17, [T('night', props=[R('altar', 960, 900, 1.0), R('smoke', 760, 800), R('smoke', 1160, 800)])]),
    (18, [P('tenjukoku-man', 'in', (40, 60, 1.6))]),
])

clue(19, [
    (0, [T('palace', cast=[C('prince', 960, 0.62), C('woman', 1360, 0.56, flip=True), C('child', 1560, 0.55, flip=True)], props=[R('lantern', 360, 900)])]),
    (1, [P('yamashiro-attack', 'in'), A('<ClanFall />')]),
    (2, [M('yamato', pins=[('ikaruga', '斑鳩宮'), ('ikoma', '生駒山', True)], lines=[(['ikaruga', 'ikoma'], '#ff7a2e')], focus='ikoma', zoom=1.4)]),
    (3, [T('mountain', cast=[C('prince', 1100, 0.6), C('envoybow', 700, 0.55, pose=0.6)], props=[R('moon', 1600, 160)])]),
    (4, [T('templein', cast=[C('prince', 760, 0.62, lit=True), C('person', 1200, 0.52, flip=True)], props=[R('glow', 760, 600, 0.7)], cam='pull'), T('village', cast=[C('person', x, 0.5, flip=x > 960) for x in (300, 520, 740, 1180, 1400, 1620)])]),
    (5, [P('saiin-2', 'in')]),
    (6, [T('night', cast=[C('soldier', x, 0.55, pose=i) for i, x in enumerate((300, 520, 740))], props=[R('hall', 1300, 900, 0.9), R('smoke', 1300, 700)], cam='pull'), T('mist', props=[R('altar', 960, 900, 1.0)])]),
    (7, [A('<SogaTree />'), P('iruka-yoshitoshi', 'in')]),
    ('V', 8, 'proven', [J('court-bow', 'wide')]),
    (11, [P('eifukuji', 'in')]),
])

clue(20, [
    (0, [M('yamato', pins=[('eifukuji', '叡福寺（太子町）', True), ('shitennoji', '四天王寺'), ('horyuji', '法隆寺')], focus='eifukuji', zoom=1.3)]),
    (1, [P('eifukuji-funkyu', 'in')]),
    (2, [T('templein', props=[R('altar', 960, 900, 1.0), R('glow', 960, 560, 0.9)]), P('eifukuji-gobyo', 'in')]),
    (3, [T('tombnight', cast=[C('woman', 640, 0.5, enter='fade'), C('womankneel', 960, 0.6, enter='fade', at=0.15), C('prince', 1280, 0.56, enter='fade', at=0.3)], props=[R('mound', 1000, 900, 0.9)], tint='#5a6a9a'), T('night', props=[R('mound', 960, 860, 1.0), R('moon', 1600, 170)], cam='pull')]),
    (4, [T('mountain', props=[R('gate', 960, 900, 1.2), R('mound', 960, 760, 0.7)], cam='pull'), P('eifukuji-haisho', 'in')]),
    (5, [T('tombnight', cast=[C('monkpray', 560, 0.56), C('monkpray', 960, 0.56), C('monkpray', 1360, 0.56)], props=[R('mound', 960, 620, 0.6)]), P('eifukuji-gobyo-2', 'in')]),
    ('V', 6, 'insufficient', [J('court-listen', 'right')]),
    (9, [T('night', props=[R('scroll', 960, 520, 1.0, v=12, at=0.05)], cam='rise')]),
])

clue(21, [
    (0, [T('road', cast=[C('warrior', 700, 0.64, walk=240)], props=[R('pagoda', 1500, 900, 0.6)], cam='panL'), P('kusunoki-statue', 'in')]),
    (1, [P('taiheiki-scroll', 'scroll')]),
    (2, [P('kusunoki-shitennoji', 'in'), A('<MasashigeReads />')]),
    (3, [A('<ProphecyScroll />'), P('shitennoji-ukiyoe', 'in')]),
    (4, [P('taiheiki-scroll', 'in', (40, 50, 1.8)), A('<ProphecyVerse />'), T('sea', props=[R('moon', 1600, 170)], cam='panR')]),
    (6, [P('godaigo', 'in'), M('japan', pins=[('kamakura', '鎌倉（北条氏）', True), ('kyoto', '京'), ('oki', '隠岐')], lines=[(['kyoto', 'oki'], '#8fb8ff', '流される')]), T('sea', cast=[], props=[R('ship', 600, 720, 0.8, drift=500), R('moon', 1600, 180)], cam='panL')]),
    (7, [P('oki-matengai', 'in'), T('burning', cast=[C('warrior', 600, 0.62), C('soldier', 1300, 0.56, flip=True)], props=[R('banner', 960, 900, 0.8)])]),
    (8, [A('<ForgedTexts />'), T('archive', cast=[C('monk', 600, 0.6)], props=[R('scroll', 1200, 520, 0.9, v=9, at=0.1)])]),
    ('V', 9, 'insufficient', [J('court-think', 'face'), J('court-listen', 'left')]),
    ('D', 13, {'A': 2, 'B': 3}),
    (17, [P('kusunoki-shitennoji', 'out', (50, 40, 1.6))]),
    (18, [T('templein', cast=[C('prayer', 560, 0.6), C('prayer', 1360, 0.6, flip=True, pose=1)], props=[R('kannon', 960, 860, 0.5)])]),
])

clue(22, [
    (0, [P('eden-nara', 'in')]),
    (1, [A('<FaithSpread />')]),
    (2, [T('sea', props=[R('ship', 1400, 720, 0.8, drift=-600)], cam='panR'), P('eden-nara', 'in', (30, 60, 1.8))]),
    (3, [T('archive', cast=[C('monkpray', 600, 0.58)], props=[R('scroll', 1200, 520, 0.9, at=0.1)]), P('eden-nara', 'in', (70, 30, 1.8))]),
    (4, [P('rokkakudo-ukiyoe', 'in')]),
    (5, [A('<ShinranDream />'), P('honen-kagami', 'in')]),
    (6, [P('shinran-eden', 'in'), A('<PoemSlips />')]),
    (7, [T('templein', cast=[C('prayer', x, 0.5, flip=x > 960, pose=i % 2) for i, x in enumerate((260, 440, 620, 1300, 1480, 1660))], props=[R('kannon', 960, 860, 0.55)], cam='pull'), P('shinran-eden', 'in', (50, 40, 1.6))]),
    ('V', 8, 'refuted', [J('court-verdict', 'left'), J('court-think', 'wide')]),
    (11, [P('tamamushi', 'in')]),
])

clue(23, [
    (0, [P('mural6', 'in'), P('mural6', 'in', (30, 40, 1.8))]),
    (1, [P('kondo-1949', 'in'), A('<KondoFire />')]),
    (2, [T('meiji', cast=[C('scholar', x, 0.56, flip=x > 960) for x in (500, 760, 1160, 1420)], props=[R('books', 960, 900, 0.8)]), T('night', cast=[C('person', 600, 0.56, walk=200), C('person', 860, 0.56, walk=200)], props=[R('hall', 1400, 900, 0.9), R('lantern', 760, 900)], cam='panL')]),
    (3, [P('mural6-after', 'in'), P('mural-wada', 'in')]),
    (4, [A('<MuralColor />')]),
    (5, [A('<GlassPlateCamera />'), P('mural6-top', 'in', (50, 30, 1.6))]),
    (6, [P('mural6-top', 'in'), P('mural-apsara', 'in')]),
    (7, [A('<PixelZoom />')]),
    (8, [T('museum', cast=[C('person', x, 0.52, flip=x > 960, walk=60) for x in (360, 600, 1320, 1560)], props=[R('glow', 960, 500, 1.0)]), T('templein', cast=[C('person', 700, 0.56), C('person', 1200, 0.56, flip=True)], props=[R('fire', 960, 860, 0.2), R('smoke', 960, 860)])]),
    ('V', 9, 'proven', [J('court-listen', 'face'), J('court-verdict', 'right')]),
    (12, [P('tamamushi-tigress', 'in')]),
])

clue(24, [
    (0, [P('shitennoji', 'in')]),
    (1, [A('<CraftsmenPrayer />'), P('carpenter-square', 'in')]),
    (2, [P('tamamushi-detail', 'in')]),
    (3, [A('<PilgrimsOpenDoor />'), T('village', cast=[C('person', 500, 0.56, walk=300), C('woman', 700, 0.54, walk=300), C('child', 880, 0.58, walk=300)], props=[R('gate', 1500, 900, 0.9)], cam='panL')]),
    (4, [P('yumedono-3', 'in')]),
    ('V', 5, 'proven', [J('court-bow', 'face')]),
    (8, [T('templein', cast=[C('prayer', 700, 0.6), C('prayer', 1220, 0.6, flip=True)], props=[R('cocoon', 960, 880, 0.55), R('glow', 960, 500, 1.0)])]),
])

S['RootsStory'] = ('', '', [
    (0, [P('nandaimon', 'in')]),
    (1, [T('village', cast=[C('womankneel', 760, 0.66)], props=[R('gate', 1120, 900, 0.9), R('moon', 1600, 180)]), T('night', cast=[C('baby', 960, 1.4, y=760)], props=[R('glow', 960, 720, 0.6)], cam='pull')]),
    (2, [P('asukadera-2', 'in'), T('sea', props=[R('ship', 1400, 720, 0.9, drift=-500)], cam='panR')]),
    (3, [T('sui', cast=[C('king', 960, 0.72, enter='fade')], props=[R('scroll', 960, 340, 0.55)])]),
    (4, [T('palace', cast=[C('lying', 600, 0.6), C('lying', 1300, 0.6)], props=[R('bed', 600, 900, 0.8), R('bed', 1300, 900, 0.8), R('lantern', 960, 900)]), T('night', props=[R('altar', 960, 900, 1.0), R('smoke', 960, 820)])]),
    (5, [T('burning', cast=[C('soldier', x, 0.5) for x in (500, 700, 1300)], props=[R('pagoda', 960, 900, 0.7)])]),
    (6, [P('kondo-to', 'in')]),
    (7, [P('tamamushi-interior', 'in'), T('archive', cast=[C('envoy', 600, 0.6)], props=[R('scroll', 1200, 520, 0.9, at=0.1, v=14)])]),
    (8, [T('mist', cast=[C('prince', 960, 0.7)], props=[R('glow', 960, 420, 0.8)], cam='rise')]),
    (9, [P('kurokoma-tanzan', 'in'), T('fuji', cast=[C('horse', 1300, 0.6, y=520, pose=1, walk=-500)], cam='panL')]),
    (10, [P('yumedono-pano', 'in'), T('templein', props=[R('cocoon', 960, 880, 0.7), R('smoke', 520, 900)], cam='pull')]),
    (11, [T('night', cast=[C('prince', 960, 0.66, enter='fade')], cam='pull')]),
    (12, [M('yamato', pins=[('ikaruga', '斑鳩宮', True), ('asuka', '飛鳥')], focus='ikaruga', zoom=1.25), T('palace', cast=[C('prince', 960, 0.62), C('king', 560, 0.6)], props=[R('kannon', 1400, 860, 0.4)])]),
    (13, [T('road', cast=[C('prince', 960, 0.6, walk=200)], cam='panL'), T('mist', cast=[C('prince', 960, 0.66, gone=0.6)], cam='pull')]),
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
S['Summary'] = ('', '', [(0, [A('<CourtWithJury pullBack={[0, 90]} />')])] + [(i + 1, [A(f'<RecapCard n={{{i + 1}}} q="{q}" v="{v}" />')]) for i, (q, v) in enumerate(_RECAP)])

_Q4 = ['救世観音は、なぜ\\n450メートルの布で巻かれたのか', '隋に手紙を送った男の王\\n多利思北孤とは、誰か', '建て直された塔の中心に\\nなぜ太子の時代の木が', '母と妃と太子は\\nなぜ2か月で相次いで亡くなったのか']
S['FinalDeliberation'] = ('', '', [
    (0, [A('<CourtCrowd />'), A('<JuryBench highlightEmpty dim={0.2} />')]),
    ('X', 2, [A('<CourtCrowd questions={[' + ', '.join(f'"{q}"' for q in _Q4) + ']} at={[4, 202, 385, 613]} />')]),
    ('T', 40000, 44900, [A('<VerdictCard items={verdictCards.FinalDeliberation[0].items} />')]),
    (6, [A('<JuryBench highlightEmpty dim={0.5} />')]),
    (7, [A('<JuryBench dim={0.65} />')]),
])

# 強調テロップ：ナレーションにない一言（疑問・矛盾・対比）を足すときだけ（2026-12-02）。写真・場面のイラストの上だけに置く
EMPH = {
    'Intro': {1: '扉の奥に、[何]が？'},
    'Clue1': {7: '巻いた[理由]は、どこにも書かれていない'},
    'Clue6': {7: '[証拠]はあるのか'},
    'Clue9': {7: '[誰]が衣をたたんだのか'},
    'Clue12': {10: '隋が会った王は、[誰]なのか'},
    'Clue13': {5: '[天皇記]は、どこへ消えた'},
    'Clue19': {7: '同じ[蘇我]の血'},
    'Clue21': {8: 'なぜ[太子の名]を借りたのか'},
}
