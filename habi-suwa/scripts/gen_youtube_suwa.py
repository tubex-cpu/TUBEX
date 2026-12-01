"""諏訪大社判決：youtube.md（タイトル案・概要欄・チャプター・参考資料・クレジット）と時刻入り台本を作る。
  python3 scripts/gen_youtube_suwa.py"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / 'scripts/build-voice.py').read_text()
order = eval(src[src.index('IDS = ') + 6:src.index(']', src.index('IDS = ')) + 1])
tl = (ROOT / 'src/data/timeline.ts').read_text()
T = int(re.search(r'TRANSITION_FRAMES = (\d+)', tl).group(1))
d = {k: int(v) for k, v in re.findall(r'\t(\w+): (\d+),', tl)}
total = int(re.search(r'TOTAL_FRAMES = (\d+)', tl).group(1))
starts, t = [], 0
for k in order:
    starts.append(t)
    t += d[k] - T


def hms(f):
    s = int(f / 30)
    return f'{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}' if s >= 3600 else f'{s // 60}:{s % 60:02d}'


# チャプター名：短く、答えを言わずに引っかかる言い方
CHAP = ['本殿のない神社の謎', 'ハビ判事、開廷', '負けて逃げた神', '日本書紀に消えた名前', '逆らったもう一柱', 'どちらが古い神社か', '本殿がない？', '引っ越す神', '山か、人か', '神の体になった子ども', 'もとからいた神', '78代続く家', '石に降りる神', '国宝の土偶が眠る土地', '75頭の鹿の頭', '七つの不思議', 'おこうの伝承', '肉を許すお札', '負けた神が戦の神に', '龍になった神', '1万社に広がった理由', '蛇の姿', '7年に一度？', '人が曳かなかった御柱', '個人の森の御柱', '氷の道の正体', '580年の記録', '8季続いた明けの海', '世界が読んだ神社の記録', '大地の裂け目の湖', '諏訪の神の本当の物語', '残された謎', '28の判決', '閉廷']
assert len(CHAP) == len(order)
chap = '\n'.join(f'{hms(s)} {c}' for s, c in zip(starts, CHAP))

lines = (ROOT / 'scripts/script.txt').read_text().splitlines()
out, i = [], 0
for ln in lines:
    if ln.startswith('0:00 '):
        out.append(f'\n■ {hms(starts[i])} {ln[5:]}')
        i += 1
    else:
        out.append(ln)
dur = hms(total)
(ROOT / '台本_諏訪大社判決.txt').write_text(f'ハビ判事 台本：諏訪大社判決\n（ナレーション：VOICEVOX 玄野武宏／動画の長さ {dur}。見出しの時刻は完成動画の実際の位置）\n\n' + '\n'.join(out).lstrip('\n') + '\n')

# 写真の登場順クレジット
ids = []
for sc in order:
    for x in re.findall(r'Photo id="([^"]+)"', (ROOT / f'src/scenes/{sc}.tsx').read_text()):
        if x not in ids:
            ids.append(x)
ph = (ROOT / 'src/data/photos.ts').read_text()
cred = {m.group(1): m.group(2) for m in re.finditer(r"\t'([\w-]+)': \{file: '[^']+', credit: '([^']+)'", ph)}
credits_full = '\n'.join('・' + cred[i].replace(' / Wikimedia Commons', '') for i in ids)
(ROOT / '写真クレジット一覧.md').write_text('# 諏訪大社判決：写真・資料のクレジット（登場順・すべて Wikimedia Commons ほか）\n\n' + credits_full + '\n')

# 概要欄は5000字までなので、写真のクレジットはライセンスごとに撮影者・作者名をまとめる
import json, collections
cj = json.loads((ROOT / 'public/photos/credits.json').read_text())
NAME = {
    'photo: Qurren (talk) Taken with Canon IXY 430F (Digital IXUS 245 HS)': 'Qurren', 'photo: Qurren (talk) Taken with Canon IXY 430F (Digital IXUS 245 HS) This image was created with Photoshop Photomerge (stitched images may differ from reality).': 'Qurren', 'Big Ben in Japan from Kawasaki, Japan': 'Big Ben in Japan', 'm-louis .® from Osaka, Japan': 'm-louis', 'Daniel Lu (User:dllu)': 'Daniel Lu', 'Unknown authorUnknown author': '作者不明', 'Methem (Mikko J. Putkonen)': 'Mikko J. Putkonen',
    'Göhring, Herman ; Mondejar, [?]': 'Herman Göhring', 'Scott Umstattd scott_umstattd': 'Scott Umstattd', 'John Kutcher jmkutcher': 'John Kutcher', 'Preben Nilsen (@prebz22) on Unsplash': 'Preben Nilsen', 'Felipe Guamán Poma de Ayala (1616)': 'Felipe Guamán Poma de Ayala', 'David Berkowitz from New York, NY, USA': 'David Berkowitz', 'Jorge Láscar from Australia': 'Jorge Láscar', 'McKay Savage from London, UK': 'McKay Savage',
    'Nankou Oronain (as36…': 'Nankou Oronain', 'ja:User:Sanjo': 'Sanjo',
    'そらみみ (Soramimi)': 'そらみみ', 'Gary Todd from Xinzheng, China': 'Gary Todd', 'Gary Lee Todd, Ph.D.': 'Gary Todd',
    'Hot cake syrup (talk)': 'Hot cake syrup', 'Original file is made by Ksiom, modified by Pekachu.': 'Ksiom, Pekachu',
    'Korea.net / Korean Culture and Information Service (Jeon Han)': 'Korea.net（Jeon Han）',
    'ウィキ太郎 (Wiki Taro)': 'ウィキ太郎', 'MODIS Land Rapid Response Team, NASA GSFC': 'NASA',
    'Ismoon (talk) (merci Gaspard !)': 'Ismoon', 'Ismoon (talk) (merci Gaspard)': 'Ismoon', 'Ismoon (talk)': 'Ismoon', 'harum.koh from Kobe city, Japan': 'harum.koh', 'Kuru man from Japan': 'Kuru man', 'Raita Futo from Tokyo, Japan': 'Raita Futo',
    'photo: Qurren (talk) Taken with Canon IXY 10S (Digital IXUS 210)': 'Qurren', 'Original uploader was Nnn at ja.wikipedia': 'Nnn', 'Creative Tools from Halmdstad, Sweden': 'Creative Tools', 'nobu3withfoxy from Iga,Mie, Japan': 'nobu3withfoxy', 'Stiller Beobachter from Ansbach, Germany': 'Stiller Beobachter',
}
PD_WORKS = ('古文書・古写真・浮世絵（古事記 真福寺本、日本書紀の古写本、諏訪大明神絵詞、北斎・広重・国芳 ほか）')
by = collections.defaultdict(list)
pd = []
for i in ids:
    v = cj[i]
    lic = v['license']
    if lic == 'オリジナル':
        continue
    if lic in ('Public domain', 'CC0'):
        if lic == 'CC0' and v['artist'] != '作者不明':
            pd.append(NAME.get(v['artist'], v['artist']))
        continue
    n = NAME.get(v['artist'], v['artist'])
    if n not in by[lic]:
        by[lic].append(n)
ORDER = ['CC BY-SA 4.0', 'CC BY-SA 3.0', 'CC BY-SA 2.0', 'CC BY 4.0', 'CC BY 3.0', 'CC BY 2.5', 'CC BY 2.0', 'Attribution']
missing = {v['license'] for k, v in cj.items() if k in ids} - set(ORDER) - {'Public domain', 'CC0', 'オリジナル'}
assert not missing, missing
lines = [f"{'出典表示' if l == 'Attribution' else l}：" + '、'.join(by[l]) for l in ORDER if by[l]]
lines.append('パブリックドメイン・CC0：' + PD_WORKS + ('、写真：' + '、'.join(dict.fromkeys(pd)) if pd else ''))
credits = '\n'.join(lines)

md = f'''# YouTube 投稿用テキスト：諏訪大社判決

## タイトル案

- 【諏訪大社の謎】本当は何が祀られているのか（推奨・確定）
- 【諏訪大社】本殿のない神社に何が祀られているのか
- 【諏訪大社】祀られているのは本当に建御名方神なのか

（サムネ「未だに正体不明／何が祀られている？」と組む。「ハビ判事が検証」「最新AI」は入れない。答えは書かない）

## 概要欄

諏訪大社の三つの宮には、神をまつる本殿がありません。かつて神の体とされたのは幼い男の子で、春の祭りには75頭分の鹿の頭が供えられたと伝えられます。いったい諏訪には、何が祀られてきたのか。
諏訪大社に祀られる神、建御名方神。古事記では、出雲の国譲りで力くらべに負け、諏訪まで逃げてきた神として描かれています。その負けた神が、なぜ武士たちの戦の神となり、全国約1万の神社に祀られるようになったのか。
2026年2月4日、諏訪湖の御神渡りは今年も現れず、8季続けての「明けの海」は、室町時代の記録に残る最も長い記録に並びました。神職たちが580年あまり書き継いできたその記録も手がかりに、古い書物と神社の記録をたどり、28の手がかりを閉園後の法廷でハビ判事がひとつずつ裁きます。

▼チャプター
{chap}

▼参考資料
・諏訪大社「諏訪大社の歴史と神話」https://suwataisha.or.jp/about/history/
・諏訪大社「御柱祭」https://suwataisha.or.jp/events/onbashira/
・『国史大系 第7巻』古事記 上巻（国立国会図書館デジタルコレクション）https://dl.ndl.go.jp/pid/991097/1/38
・『国史大系 第1巻』日本書紀 巻第二（国立国会図書館デジタルコレクション）https://dl.ndl.go.jp/pid/991091/1/30
・Sharma ほか「Direct observations of ice seasonality reveal changes in climate over the past 320–570 years」Scientific Reports 2016年 https://pmc.ncbi.nlm.nih.gov/articles/PMC4844970/
・長谷川直子・平野淳平・三上岳彦「諏訪湖の結氷・御神渡り記録の出典付データベース」日本地理学会 2024年 https://www.jstage.jst.go.jp/article/ajg/2024a/0/2024a_28/_article/-char/ja
・北村皆雄 アジア民族文化研究 10号（2011年）https://www.jstage.jst.go.jp/article/ajiaminzokukenkyu/10/0/10_211/_article/-char/ja
・石井「八ヶ岳山麓・諏訪地方におけるニホンジカおよび原初的祭祀についての文化史的考察」麻布大学雑誌 37巻（2025年）https://www.jstage.jst.go.jp/article/azabuuniversity/37/0/37_1/_article/-char/ja
・グリーンピース・ジャパン 諏訪湖の結氷と気温の報告（2026年2月）https://www.greenpeace.org/japan/wp/wp-content/uploads/2026/02/JPN_-Suwa-Briefing-Paper-2.pdf
・茅野市「縄文のビーナス」https://www.city.chino.lg.jp/soshiki/bunkazai/1639.html
・諏訪市「大祝諏方家」https://www.city.suwa.lg.jp/site/bunkazai/2164.html
・長野日報 2025年2月12日 https://www.nagano-np.co.jp/news/detail.php?id=3137

▼ハビ判事とは
信じるのは、話の面白さではなく証拠だけ。
閉園後の動物園の法廷で、ネットや歴史の“あの説”に判決を下すハシビロコウの裁判官です。

▼クレジット
ナレーション：VOICEVOX:玄野武宏
BGM・効果音：オリジナル
地図：Mapzen Terrain Tiles（SRTM ほか）の標高データをもとに作成
風景・神話の場面のイラストとアニメーション：独自に制作
ハビ判事の登場シーンの映像：画像生成AI（Google Gemini）で制作
写真・資料（Wikimedia Commons ほか）
{credits}
写真ごとの出典の一覧：https://github.com/tubex-cpu/TUBEX/blob/claude/nice-wright-du0dch/habi-suwa/写真クレジット一覧.md

#諏訪大社 #御神渡り #御柱祭 #建御名方神 #古事記 #日本の神話 #ハビ判事
'''
(ROOT / 'youtube.md').write_text(md)
print(chap)
print(len(ids), dur)
d = md[md.index('## 概要欄') + 7:]
print('概要欄', len(d), '字')
assert len(d) <= 5000
