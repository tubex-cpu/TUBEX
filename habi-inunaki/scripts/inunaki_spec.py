"""犬鳴村・杉沢村判決：場面ごとの画の割り付け（gen_scenes_inunaki.py が読む）。
行の番号は、その場面の字幕の番号（src/data/captions.ts）。1カット8秒まで。"""
import json
import re
from pathlib import Path

from inunaki_lib import A, C, J, M, P, R, T, js

ROOT = Path(__file__).resolve().parent.parent
_caps = (ROOT / 'src/data/captions.ts').read_text()


def cap(scene):
    var = scene[0].lower() + scene[1:] + 'Captions'
    return json.loads(re.search(r'export const ' + var + r': Caption\[\] = (\[[\s\S]*?\n\]);', _caps).group(1))


# 外観・風景の写真（全カットの1割まで、2カット続けない）
EXT = {
    'inunaki-river', 'river-lily-1', 'river-lily-2', 'inunaki-dam', 'inunaki-dam-2', 'miyawaka-aerial', 'hakkoda-winter', 'iwaki',
    'aomori-airport', 'mitsuke', 'apple-iwaki', 'tsuyama-aerial', 'fuji-tv', 'ritsumeikan', 'wakayama-u', 'fukuoka-castle',
}

S = {}


def X(name, **kw):
    """図解の部品（JSX）を作る"""
    parts = []
    for k, v in kw.items():
        if v is True:
            parts.append(k)
        elif isinstance(v, (int, float)):
            parts.append(f'{k}={{{v}}}')
        elif isinstance(v, str):
            parts.append(f'{k}={js(v)}')
        else:
            parts.append(f'{k}={{{js(v)}}}')
    return A(f'<{name}' + (' ' + ' '.join(parts) if parts else '') + ' />')


SIGN = 'この先、／日本国憲法／つうじません'

# ---------------- 導入 ----------------
S['Intro'] = ('', '', [
    (0, [M('chikuzen', pins=[('miyawaka', '宮若市'), ('inunakiPass', '犬鳴峠', True), ('hisayama', '久山町')], focus='inunakiPass', zoom=1.3)]),
    (1, [X('OldTunnel', state='fenced')]),
    (2, [X('LegendSign', text=SIGN, rumor=True), X('Valley', era='empty', houses=18)]),
    (3, [M('japan2', pins=[('inunakiJ', '福岡・犬鳴'), ('kosugi', '青森', True)], lines=[(['inunakiJ', 'kosugi'], '#ff8f74')])]),
    (4, [T('burning', cast=[C('person', 960, 0.6, enter='fade')], props=[R('smoke', 520, 900), R('smoke', 1400, 900)]), P('hakkoda-winter', 'in')]),
    (5, [P('village-map', 'in')], '本当に、[村]はあったのか'),
    (6, [T('archive', props=[R('scroll', 960, 520, 1.2, v=3, at=0.05)]), T('lab', cast=[C('scholarwrite', 760, 0.7)], props=[R('books', 1400, 900, 0.9)])]),
])

# ---------------- ハビ判事登場 ----------------
S['JudgeEntrance'] = ('', '', [
    (0, [A('<CourtWithJury pullBack={[50, 130]} />')]),
    (1, [A('<JuryBench dim={0.1} />')]),
    (2, [A('<JuryBench highlightEmpty />')]),
    (3, [J('court-think', 'face')]),
    (4, [J('court-listen', 'left')]),
    (5, [J('court-verdict', 'right')]),
    (6, [T('archive', props=[R('scroll', 960, 520, 1.25, v=12, at=0.05)]), T('lab', cast=[C('scholar', 1380, 0.66, flip=True)], props=[R('screen', 760, 560, 0.8, at=0.05)])]),
    (7, [A('<FourVerdicts />')]),
    (8, [J('court-listen', 'wide')]),
])

# ---------------- 争点1 ----------------
S['Issue1'] = ('争点1', '二つの村は、本当に存在し、地図から消されたのか？', [
    (0, [P('inunaki-river', 'in')]),
    (1, [X('Valley', era='empty', houses=20)]),
    (2, [M('chikuzen', pins=[('fukuokaCity', '福岡市'), ('hisayama', '久山町'), ('miyawaka', '宮若市'), ('inunakiPass', '犬鳴峠', True)], areas=[('inunakiDam', 30, '犬鳴の谷')]), P('inunaki-aerial', 'in')]),
    (3, [T('tombnight', props=[R('stele', 960, 860, 1.0), R('moon', 1550, 180)]), T('archive', cast=[C('scholarwrite', 1300, 0.66, flip=True)], props=[R('scroll', 700, 520, 1.0, v=4, at=0.05)])]),
    (4, [P('ashigaru', 'in')]),
    (5, [T('road', cast=[C('soldier', 500, 0.5, walk=320), C('soldier', 680, 0.5, walk=320), C('person', 860, 0.48, walk=320), C('child', 980, 0.36, walk=320)], cam='panL')]),
    (6, [T('village', cast=[C('elder', 960, 0.62), C('soldier', 520, 0.5, pose=1), C('soldier', 1400, 0.5, flip=True)], props=[R('scroll', 760, 560, 0.5, at=0.2, front=True)])]),
    (7, [M('chikuzen', pins=[('inoShrine', '伊野天照皇大神宮', True), ('inunakiPass', '犬鳴峠')], lines=[(['inunakiPass', 'inoShrine'], '#f6dea0')], focus='inoShrine', zoom=1.6), X('StoneBasin')]),
    (8, [P('ashigaru-2', 'in')]),
    (9, [T('archive', cast=[C('scholarwrite', 760, 0.7)], props=[R('books', 1400, 900, 0.9)]), X('Valley', era='edo', houses=31)]),
    (10, [A('<HouseCount title="1872年" groups={[{n: 3, color: "#e2bb63", label: "士族"}, {n: 28, color: "#9ab0c8", label: "もと足軽"}]} cols={11} />')]),
    (11, [P('ashigaru', 'out', (45, 45, 1.5))]),
    (12, [T('study', cast=[C('scholarwrite', 1300, 0.66, flip=True)], props=[R('books', 600, 900, 0.9), R('paper', 900, 560, 0.6, at=0.1)]), M('chikuzen', pins=[('wakita', '脇田'), ('inunakiDam', '犬鳴', True)], lines=[(['wakita', 'inunakiDam'], '#f6dea0')], focus='inunakiDam', zoom=1.8)], '村の始まりは、[いつ]なのか'),
    (13, [P('river-lily-1', 'in')]),
    (14, [X('NameOrigin', kind='wolf')]),
    (15, [X('NameOrigin', kind='hunter')]),
    (16, [M('japan2', pins=[('inunakiJ', '犬鳴（福岡）', True), ('izumisano', '犬鳴山（大阪）')], zoom=1.3)]),
    (17, [X('NameOrigin', kind='inaki'), P('wolf', 'in')]),
    (18, [X('NameOrigin', kind='dialect')]),
    (19, [P('ekiken', 'in'), T('mountain', props=[R('moon', 1500, 200)], cam='pull')]),
    (20, [P('inunaki-aerial', 'out', (50, 50, 1.5))]),
    (21, [T('village', cast=[C('person', 600, 0.55, walk=200), C('woman', 1200, 0.55, flip=True), C('child', 1400, 0.4)], cam='panR')]),
    (22, [X('MountainWork', kind='forest')]),
    (23, [X('MountainWork', kind='charcoal'), P('washi', 'in')]),
    (24, [P('ginseng', 'in'), X('MountainWork', kind='ginseng')]),
    (25, [P('tatara', 'in'), X('MountainWork', kind='tatara')]),
    (26, [P('seinan', 'in'), X('MenToWar'), X('Valley', era='meiji', houses=26)]),
    (27, [X('Valley', era='showa', houses=36), P('bunko-class', 'in')]),
    (28, [P('bunko-class', 'out', (50, 40, 1.5))]),
    (29, [P('gobekkan', 'in'), X('RefugeFort', mode='lord')]),
    (30, [P('kato-shisho', 'in')]),
    (31, [P('gobekkan', 'out', (40, 60, 1.5)), X('RefugeFort', mode='plan')]),
    (32, [P('kuroda', 'in')]),
    (33, [X('Purge', mode='accuse'), P('fukuoka-castle', 'in')]),
    (34, [P('kuroda-2', 'in')]),
    (35, [P('kato-shisho', 'out', (50, 35, 1.5))]),
    (36, [X('Purge', mode='purge'), P('kato-stele', 'in')]),
    (37, [P('inunaki-dam', 'in')]),
    (38, [X('DamReason', kind='rain'), X('DamReason', kind='drought')]),
    (39, [X('MovingDown'), P('miyawaka-aerial', 'in')]),
    (40, [A('<HouseCount groups={[{n: 28, color: "#9ab0c8", label: "住まい"}, {n: 1, color: "#d9442e", label: "神社", icon: "shrine"}, {n: 1, color: "#e2bb63", label: "公民館", icon: "hall"}, {n: 1, color: "#8fd09a", label: "小学校", icon: "school"}]} cols={11} />')]),
    (41, [P('inunaki-dam-2', 'in')]),
    (42, [X('MovingDown', shrine=True)]),
    (43, [M('chikuzen', pins=[('inunakiDam', '犬鳴の谷'), ('wakita', '脇田', True)], lines=[(['inunakiDam', 'wakita'], '#e2bb63')], focus='wakita', zoom=1.8)]),
    (44, [P('river-lily-2', 'in')]),
    (45, [X('LakebedFestival')]),
    (46, [P('shimotani-bridge', 'in')]),
    (47, [X('Valley', era='flood', houses=24), P('inunaki-dam', 'out', (60, 50, 1.4))]),
    (48, [X('Valley', era='lake', houses=0)]),
    (49, [M('inunaki', pins=[('inunakiDam', '大字犬鳴', True), ('oldTunnel', '旧犬鳴トンネル')], zoom=1.15)]),
    (50, [P('inunaki-dam-2', 'out', (30, 40, 1.5))]),
    (51, [X('Valley', era='empty', houses=12)]),
    (52, [P('inunaki-aerial', 'in', (45, 55, 1.6))]),
    (53, [P('abandoned-1', 'in')]),
    (54, [T('mist', props=[R('hall', 960, 860, 0.8)], cam='pull')], '[誰]が消したのか'),
    (55, [X('MergeLedger', mode='aomori'), T('archive', cast=[C('scholar', 1300, 0.62, flip=True)], props=[R('books', 600, 900, 0.9)])]),
    (56, [M('tsugaru', pins=[('aomoriCity', '青森市'), ('hirosaki', '弘前市')])]),
    (57, [M('japan2', pins=[('mitsuke', '新潟県見附市', True), ('kosugi', '青森')])]),
    (58, [P('mitsuke', 'in')]),
    (59, [X('MergeLedger', mode='niigata'), T('meiji', cast=[C('elder', 760, 0.62)], props=[R('paper', 1200, 560, 0.6, at=0.1)])]),
    (60, [P('mitsuke', 'out', (30, 50, 1.6))]),
    (61, [T('night', props=[R('hall', 960, 880, 0.7), R('moon', 1500, 200)], cam='pull')]),
    (62, [T('mountain', cast=[C('person', 960, 0.5, gone=0.7)])]),
    (63, [P('aomori-airport', 'in')]),
    (64, [M('tsugaru', pins=[('kosugi', '小杉', True), ('aomoriAirport', '青森空港')], focus='kosugi', zoom=1.5), T('village', cast=[C('elder', 700, 0.6), C('woman', 1250, 0.58, flip=True)])]),
    (65, [T('road', cast=[C('person', 700, 0.55, walk=300), C('woman', 900, 0.52, walk=300)], cam='panR'), T('palace', cast=[C('elder', 960, 0.62)], props=[R('scroll', 1300, 560, 0.5, at=0.2)])]),
    (66, [X('SnowHamlet')]),
    (67, [T('study', props=[R('paper', 760, 560, 0.7, at=0.05), R('paper', 1160, 560, 0.7, at=0.2)])]),
    (68, [X('MissingClipping'), P('iwaki', 'in')]),
    ('V', 69, 'proven', [J('court-think', 'face', 'refuted')]),
    (72, [J('court-listen', 'left', 'refuted')]),
    (73, [J('court-think', 'right', 'refuted')]),
    (74, [J('court-verdict', 'face', 'insufficient')]),
    ('D', 75, {'A': 2, 'B': 3}),
    (80, [P('abandoned-2', 'in')]),
])

# ---------------- 争点2 ----------------
S['Issue2'] = ('争点2', '語られる惨劇と事件は、どこまでが本当なのか？', [
    (0, [P('old-tunnel-2', 'in')]),
    (1, [M('inunaki', pins=[('oldTunnel', '旧犬鳴トンネル', True)], focus='oldTunnel', zoom=1.4)]),
    (2, [T('meiji', cast=[C('elder', 700, 0.62), C('person', 1200, 0.58, flip=True)], props=[R('paper', 960, 560, 0.5, at=0.2)])]),
    (3, [X('OldTunnel', state='open', extra='opening'), P('old-tunnel', 'in', (50, 50, 1.5))]),
    (4, [X('OldTunnel', state='open', extra='bus')]),
    (5, [X('TwinTunnels'), P('shin-tunnel', 'in')]),
    (6, [X('OldTunnel', state='open', cam='pull')]),
    (7, [X('OldTunnel', state='open', extra='ghost'), T('mountain', cast=[C('person', 700, 0.5), C('youth', 1200, 0.5, flip=True)], cam='pull')], '[誰]が言い出したのか'),
    (8, [M('chikuzen', pins=[('rikimaru', '力丸ダム', True), ('oldTunnel', '旧犬鳴トンネル')], lines=[(['rikimaru', 'oldTunnel'], '#ff8f74')], zoom=1.5), T('tombnight', props=[R('moon', 1500, 200)], cam='pull')]),
    (9, [X('Incident', mode='night')]),
    (10, [T('night', cast=[C('person', 960, 0.6)], props=[R('moon', 1400, 220, 0.9)], cam='push')]),
    (11, [M('chikuzen', pins=[('tagawa', '田川市', True), ('oldTunnel', '旧犬鳴トンネル')], lines=[(['tagawa', 'oldTunnel'], '#ff8f74')]), T('night', cast=[C('youth', 600, 0.55), C('youth', 760, 0.55), C('person', 1300, 0.58, flip=True)])]),
    (12, [T('mountain', props=[R('moon', 420, 220, 0.8)], cam='pull'), X('OldTunnel', state='open', cam='pan')]),
    (13, [T('mist', props=[R('smoke', 960, 900)], cam='pull')]),
    (14, [X('Incident', mode='arrest'), T('archive', props=[R('paper', 960, 560, 0.7, at=0.1)])]),
    (15, [X('Incident', mode='flowers')]),
    (16, [T('study', cast=[C('scholarwrite', 760, 0.7)], props=[R('books', 1400, 900, 0.9)])]),
    (17, [X('OldTunnel', state='open', extra='kimodameshi'), X('CurveSkid')]),
    (18, [X('OldTunnel', state='blocked'), X('OldTunnel', state='fenced', cam='pan')]),
    (19, [P('old-tunnel-2', 'out', (50, 50, 1.5)), X('OldTunnel', state='fenced', cam='pull')]),
    (20, [X('OldTunnel', state='fenced', extra='police'), T('night', cast=[C('youth', 700, 0.55), C('youth', 900, 0.55)], props=[R('lantern', 1300, 760, 0.5)])]),
    (21, [X('OldTunnel', state='blocked', cam='pull'), T('archive', props=[R('paper', 760, 560, 0.7, at=0.05), R('scroll', 1250, 520, 0.8, v=5, at=0.2)])]),
    (22, [P('apple-iwaki', 'in')]),
    (23, [T('tombnight', props=[R('mound', 960, 860, 1.0)], cam='pull')]),
    (24, [T('study', cast=[C('scholar', 600, 0.66)], props=[R('books', 1400, 900, 0.9)]), T('archive', cast=[C('scholarwrite', 1300, 0.66, flip=True)])]),
    (25, [X('SnowStorehouse')]),
    (26, [M('tsugaru', pins=[('shinwa', '新和村（いまの弘前市）', True), ('hirosaki', '弘前')], focus='shinwa', zoom=1.4)]),
    (27, [T('archive', props=[R('chest', 960, 820, 1.0)], cam='pull')]),
    (28, [X('SnowStorehouse', fire=True)]),
    (29, [T('road', cast=[C('person', 960, 0.6, walk=-200)], cam='panL')]),
    (30, [P('apple', 'in')]),
    (31, [X('Court1956'), T('meiji', cast=[C('scholar', 960, 0.62)], props=[R('paper', 1300, 560, 0.5, at=0.1)])]),
    (32, [T('study', props=[R('paper', 960, 560, 0.8, at=0.05)])]),
    (33, [T('archive', props=[R('scroll', 960, 520, 1.0, v=6, at=0.05)])]),
    (34, [T('village', cast=[C('person', 1300, 0.58, walk=-300)], cam='panL')]),
    (35, [X('AppleYears')]),
    (36, [T('mist', cast=[C('person', 960, 0.6, gone=0.6)], cam='pull')]),
    (37, [P('apple-iwaki', 'out', (50, 50, 1.4))], '男は、[伝説]を知っていたのか'),
    (38, [T('study', cast=[C('scholarwrite', 1300, 0.66, flip=True)], props=[R('paper', 700, 560, 0.7, at=0.1)]), T('lab', cast=[C('scholar', 700, 0.66)], props=[R('screen', 1250, 560, 0.8, at=0.05)])]),
    (39, [T('archive', props=[R('books', 960, 900, 1.1)], cam='pull')]),
    (40, [X('LegendParts', step=1)]),
    (41, [X('LegendParts', step=2), P('tsuyama-aerial', 'in'), M('japan2', pins=[('tsuyama', '津山（岡山）', True), ('shinwa', '新和村（青森）', True)])]),
    (42, [T('tombnight', props=[R('mound', 700, 860, 0.8), R('mound', 1250, 880, 0.7)])]),
    (43, [T('mist', props=[R('scroll', 960, 520, 0.9, v=2, at=0.05)])]),
    (44, [T('night', props=[R('moon', 1500, 200), R('smoke', 960, 900)], cam='pull'), T('archive', cast=[C('scholar', 700, 0.62)], props=[R('scroll', 1250, 520, 0.8, v=7, at=0.1)])]),
    (45, [T('study', cast=[C('scholar', 1300, 0.62, flip=True)], props=[R('books', 600, 900, 0.9)]), T('archive', props=[R('scroll', 760, 520, 0.9, v=9, at=0.05), R('paper', 1250, 560, 0.6, at=0.3)])]),
    ('V', 46, 'proven', [J('court-think', 'face', 'pending')]),
    (49, [J('court-listen', 'left', 'refuted')]),
    (50, [J('court-verdict', 'right', 'pending')]),
    ('D', 51, {'A': 2, 'B': 3}),
    (57, [X('Award'), T('lab', cast=[C('scholarwrite', 760, 0.7)], props=[R('screen', 1300, 560, 0.8, at=0.05)])]),
])

# ---------------- 争点3 ----------------
S['Issue3'] = ('争点3', '伝説は、誰がどうやって育てたのか？', [
    (0, [P('crt', 'in'), T('lab', cast=[C('person', 1300, 0.6, flip=True)], props=[R('screen', 700, 560, 0.8, at=0.05)])]),
    (1, [X('LegendSign', text=SIGN)]),
    (2, [X('LegendSign', text='この先、／日本国憲法は／通用せず'), T('mountain', props=[R('gate', 960, 880, 0.9)], cam='push')]),
    (3, [T('study', cast=[C('scholar', 1300, 0.66, flip=True)], props=[R('paper', 600, 560, 0.7, at=0.05)]), P('imac', 'in')]),
    (4, [P('imac', 'out', (50, 40, 1.5)), X('BoardScreen', title='犬鳴峠', posts=[['名無しさん', '［1999年10月30日　スレッドが立つ］'], ['名無しさん', '［調査依頼ページの文章を転載］']])]),
    (5, [X('RequestPage'), T('lab', cast=[C('person', 700, 0.6)], props=[R('screen', 1250, 560, 0.8, at=0.05)])]),
    (6, [X('AnonWriter')]),
    (7, [T('mist', props=[R('gate', 960, 860, 1.0)], cam='pull')]),
    (8, [T('road', props=[R('gate', 1300, 900, 0.6)], cam='panL'), T('night', props=[R('lantern', 960, 700, 0.8)])]),
    (9, [X('AxeMen')]),
    (10, [P('crt', 'out', (50, 50, 1.5))]),
    (11, [T('mountain', props=[R('gate', 960, 880, 0.7)], cam='pull')], '立て札は、[本当]にあったのか'),
    (12, [X('OldTunnel', state='open', extra='kimodameshi', cam='pan'), T('study', cast=[C('person', 700, 0.6)], props=[R('screen', 1250, 560, 0.8, at=0.05)])]),
    (13, [X('WarningSigns'), T('village', cast=[C('elder', 700, 0.6), C('person', 1250, 0.58, flip=True)])]),
    (14, [X('WarningSigns', removed=True)]),
    (15, [X('LegendSign', text='この先／立入禁止', rumor=True)]),
    (16, [T('archive', props=[R('paper', 960, 560, 0.8, at=0.05)]), T('mountain', cast=[C('person', 700, 0.5)], props=[R('hall', 1250, 880, 0.6)]), T('night', props=[R('hall', 960, 880, 0.5), R('lantern', 1100, 760, 0.5)], cam='pull')]),
    (17, [T('archive', props=[R('camera', 960, 560, 0.9, at=0.05)], cam='pull')]),
    (18, [P('crt', 'in', (30, 30, 1.6))]),
    (19, [P('ritsumeikan', 'in'), M('japan2', pins=[('kyoto', '立命館大学（京都）', True), ('wakayama', '和歌山大学')], zoom=1.6)]),
    (20, [P('wakayama-u', 'in'), T('lab', cast=[C('scholarwrite', 1300, 0.66, flip=True)], props=[R('books', 600, 900, 0.9)])]),
    (21, [X('LogRuler'), P('imac', 'in', (60, 50, 1.6))]),
    (22, [X('ArchiveStack'), X('OstensionLoop')]),
    (23, [X('BoardScreen', title='犬鳴村', posts=[['名無しさん', '［転載された依頼文］']])]),
    (24, [X('BoardScreen', title='犬鳴村', posts=[['名無しさん', '［転載された依頼文］'], ['名無しさん', '誰か現地へ行ってこい']], highlight=1), T('road', cast=[C('youth', 600, 0.5, walk=300), C('youth', 760, 0.5, walk=300)], cam='panR')]),
    (25, [T('mountain', props=[R('hall', 1200, 860, 0.8), R('banner', 1300, 600, 0.6)], cam='pull'), X('BoardScreen', title='犬鳴村', posts=[['ホッケウルフ', '［デジカメの写真つきの報告］']], highlight=0)]),
    (26, [X('OldTunnel', state='open', extra='kimodameshi', cam='pull')]),
    (27, [X('BoardScreen', title='犬鳴峠（2001年）', posts=[['あてん', '［探索の様子を書き込む］']], dark=True)]),
    (28, [X('BoardScreen', title='犬鳴峠（2001年）', posts=[['あてん', '［探索の様子を書き込む］'], ['あてん', '［さらに書き込む］'], ['凡人', '［峠へ向かう］']]), X('LonePass')]),
    (29, [X('BoardScreen', title='犬鳴峠（2001年）', posts=[['あてん', '［探索の様子を書き込む］'], ['あてん', 'ネタでした']], highlight=1)]),
    (30, [T('mist', cast=[C('person', 960, 0.6)], cam='pull')], '[作り話]が、人を呼ぶ'),
    (31, [X('LonePass', arrive=True), T('night', cast=[C('youth', 600, 0.5), C('person', 800, 0.52), C('youth', 1100, 0.5, flip=True), C('person', 1300, 0.52, flip=True)])]),
    (32, [T('lab', cast=[C('scholarwrite', 1100, 0.7)], props=[R('screen', 600, 560, 0.8, at=0.05)]), T('study', cast=[C('person', 1300, 0.6, flip=True)], props=[R('paper', 700, 560, 0.6, at=0.1)])]),
    (33, [P('imac', 'out', (40, 60, 1.5))]),
    (34, [X('CinemaHall'), T('museum', cast=[C('person', 700, 0.55), C('woman', 1250, 0.55, flip=True)], props=[R('screen', 960, 520, 1.0)])]),
    (35, [M('chikuzen', pins=[('miyawaka', '宮若市', True), ('oldTunnel', '旧犬鳴トンネル')]), T('study', props=[R('screen', 960, 560, 1.0, at=0.05)], cam='pull')]),
    (36, [X('TaxiHaunted'), X('OldTunnel', state='fenced', extra='ghost')]),
    (37, [X('OldTunnel', state='fenced', extra='stickers'), T('night', cast=[C('youth', 760, 0.55), C('youth', 1200, 0.55, flip=True)], props=[R('camera', 960, 700, 0.5)])]),
    (38, [T('lab', cast=[C('scholar', 1300, 0.66, flip=True)], props=[R('books', 600, 900, 0.9)])]),
    (39, [T('village', cast=[C('person', 400, 0.5), C('youth', 700, 0.5), C('woman', 1000, 0.5), C('person', 1300, 0.5, flip=True), C('youth', 1600, 0.5, flip=True)]), T('study', cast=[C('scholarwrite', 1300, 0.66, flip=True)], props=[R('screen', 700, 560, 0.7, at=0.05)]), T('night', cast=[C('person', 800, 0.55), C('woman', 1100, 0.55, flip=True)], props=[R('screen', 960, 560, 0.6, at=0.05)])]),
    (40, [X('CoalEscape'), T('burning', props=[R('fire', 960, 860, 0.8)]), X('Valley', era='edo', houses=20)]),
    (41, [M('tsugaru', pins=[('aomoriCity', '青森'), ('kosugi', '小杉'), ('hirosaki', '弘前')], zoom=1.2)]),
    (42, [X('BoardScreen', title='杉沢村', posts=[['名無しさん', '［1997年7月の書き込み？］']], dark=True), P('imac', 'out', (50, 50, 1.5))]),
    (43, [T('road', cast=[C('child', 900, 0.4), C('woman', 1100, 0.55)], cam='panR')]),
    (44, [X('SummerTV', mode='magazine'), T('study', cast=[C('person', 1300, 0.6, flip=True)], props=[R('books', 600, 900, 0.9)])]),
    (45, [P('fuji-tv', 'in'), X('SummerTV', mode='tv')]),
    (46, [X('TimeWarp'), T('mist', props=[R('hall', 960, 860, 0.7), R('glow', 960, 600, 0.8)], cam='pull')]),
    (47, [T('study', cast=[C('scholarwrite', 760, 0.7)], props=[R('paper', 1300, 560, 0.6, at=0.1)])]),
    (48, [X('VanishingNames')]),
    (49, [T('road', cast=[C('elder', 960, 0.6, walk=-300)], cam='panL')]),
    (50, [T('night', props=[R('hall', 760, 880, 0.6), R('hall', 1200, 880, 0.5)], cam='pull')], '[消える村]と、生まれる村'),
    (51, [M('japan2', pins=[('inunakiJ', '犬鳴村'), ('kosugi', '杉沢村', True)], lines=[(['kosugi', 'inunakiJ'], '#f6dea0')], zoom=1.05)]),
    (52, [T('archive', props=[R('scroll', 760, 520, 0.9, v=5, at=0.05), R('scroll', 1200, 520, 0.9, v=8, at=0.3)]), T('study', cast=[C('scholar', 700, 0.64)], props=[R('paper', 1250, 560, 0.6, at=0.1)])]),
    (53, [T('mist', props=[R('paper', 960, 560, 0.7, at=0.05)], cam='pull'), T('night', cast=[C('person', 960, 0.55)], props=[R('moon', 1500, 200)])]),
    ('V', 54, 'proven', [J('court-think', 'face', 'refuted')]),
    (57, [J('court-listen', 'left', 'proven')]),
    (58, [J('court-think', 'right', 'insufficient')]),
    (59, [J('court-verdict', 'face', 'pending'), J('court-listen', 'right', 'pending')]),
    ('D', 60, {'A': 2, 'B': 3}),
    (66, [T('archive', props=[R('scroll', 960, 520, 1.1, v=11, at=0.05), R('glow', 960, 500, 0.9)], cam='pull')]),
])

# ---------------- 争点4 ----------------
_c4 = cap('Issue4')
_q_start = _c4[17]['startMs'] - 150
_QS = ['犬鳴谷村が生まれたのは\\n1691年か、1776年か', '旧犬鳴トンネルが\\n封じられたのは何年か', '「日本に在って日本でない村」\\nと書いたのは誰か', '杉沢村の小杉集落は\\nいつ無人になったのか']
_at = [4] + [round((_c4[i]['startMs'] - _q_start) / 1000 * 30) for i in (19, 20, 21)]
_spk = (ROOT / 'src/data/speakers.ts').read_text()
_card = json.loads(re.search(r'verdictCards[^=]*= (\{.*?\});', _spk, re.S).group(1))['Issue4'][0]
S['Issue4'] = ('争点4', '本当の物語・残された謎・最終評議', [
    (0, [X('Valley', era='edo', houses=28)]),
    (1, [T('road', cast=[C('soldier', 600, 0.5, walk=300), C('soldier', 760, 0.5, walk=300), C('woman', 940, 0.48, walk=300)], cam='panR')]),
    (2, [X('MountainWork', kind='paper'), T('templein', cast=[C('prayer', 760, 0.6)], props=[R('altar', 1200, 900, 0.8)])]),
    (3, [T('palace', cast=[C('warrior', 600, 0.55), C('warrior', 1300, 0.55, flip=True)]), T('templein', props=[R('lantern', 760, 760, 0.6), R('lantern', 1160, 760, 0.6)], cam='pull')]),
    (4, [X('Valley', era='meiji', houses=20)]),
    (5, [X('OldTunnel', state='open', extra='opening', cam='pull')]),
    (6, [X('OldTunnel')]),
    (7, [T('road', cast=[C('elder', 700, 0.55, walk=-300), C('woman', 860, 0.52, walk=-300), C('child', 1000, 0.38, walk=-300)], props=[R('banner', 1300, 600, 0.6)], cam='panL')]),
    (8, [T('mist', props=[R('lantern', 960, 700, 0.8)], cam='pull')]),
    (9, [X('Valley', era='flood', houses=16)]),
    (10, [T('lab', cast=[C('person', 760, 0.6)], props=[R('screen', 1250, 560, 0.8, at=0.05)], cam='pull'), T('night', cast=[C('person', 960, 0.6)], props=[R('lantern', 1250, 760, 0.5)])]),
    (11, [X('OldTunnel', state='open', extra='ghost', cam='pan'), T('village', cast=[C('youth', 700, 0.5), C('person', 1200, 0.5, flip=True)], props=[R('screen', 960, 560, 0.5, at=0.1)])]),
    (12, [X('Valley', era='empty', houses=31)]),
    (13, [T('mountain', props=[R('hall', 960, 880, 0.6)], cam='pull')], '記録にない村の[正体]'),
    (15, [T('mist', props=[R('scroll', 760, 520, 0.8, v=7, at=0.05), R('hall', 1250, 880, 0.5)])]),
    (16, [T('road', cast=[C('elder', 960, 0.6, walk=300)], cam='panR'), T('night', props=[R('hall', 960, 880, 0.6), R('moon', 1500, 200)], cam='pull')]),
    ('X', 17, [A('<CourtCrowd questions={[' + ', '.join(f'"{q}"' for q in _QS) + ']} at={[' + ', '.join(str(a) for a in _at) + ']} />')]),
    (22, [A('<CourtCrowd />')]),
    (23, [T('tombnight', props=[R('stele', 960, 860, 0.9), R('mound', 1400, 880, 0.6)], cam='pull'), T('mist', cast=[C('person', 960, 0.6, gone=0.5)])]),
    (24, [T('archive', props=[R('chest', 960, 820, 0.9)])]),
    (25, [T('mist', props=[R('glow', 960, 560, 1.0)], cam='pull')]),
    (26, [X('Valley', era='lake', houses=10)]),
    (27, [T('mist', props=[R('gate', 960, 860, 0.8)])]),
    (28, [T('archive', props=[R('scroll', 960, 520, 1.0, v=10, at=0.05)])]),
    (29, [T('palace', cast=[C('warrior', 960, 0.6)])]),
    (30, [X('Valley', era='flood', houses=28)]),
    (31, [T('night', props=[R('lantern', 960, 760, 0.7), R('moon', 1500, 200)])]),
    (32, [X('OldTunnel', state='fenced', extra='police', cam='pull')]),
    (33, [J('court-think', 'face')]),
    (34, [J('court-verdict', 'left')]),
    (35, [X('FearScales')]),
    (36, [J('court-listen', 'face')]),
    ('T', _card['startMs'] - 100, _card['endMs'] + 200, [A('<VerdictCard items={verdictCards.Issue4[0].items} />')]),
    (37, [A('<JuryBench highlightEmpty dim={0.4} />')]),
])

# 強調テロップは、上の各ビートの3つ目に書いた（ナレーションにない一言だけ）
EMPH = {}
