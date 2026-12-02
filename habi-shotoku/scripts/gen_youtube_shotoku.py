"""聖徳太子判決：youtube.md（タイトル案・概要欄・チャプター・参考資料・クレジット）と時刻入り台本を作る。
  python3 scripts/gen_youtube_shotoku.py"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / 'scripts/build-voice.py').read_text()
order = eval(src[src.index('IDS = ') + 6:src.index('\n', src.index('IDS = '))])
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
CHAP = ['450mの布で封じられた仏', 'ハビ判事、開廷', '夢殿の扉が開いた日', '誰も見ていなかった200年', '太子と同じ背丈の仏', '怨霊を封じる寺？', '生前、その名はなかった', '馬小屋の誕生', '10人の声', '富士山を越えた黒い馬', '消えた遺体', '秦氏の祖先', '十七条憲法の作者', '日出づる処の天子', '消えた歴史書', '聖徳太子はいなかった？', 'お札の顔', '建てたままの寺？', '焼ける前の木', '2か月で3人', '滅んだ一族', '3人が眠る墓', '未来記', '観音の化身', '77年ぶりの色', 'いまも続く祈り', '厩戸皇子の物語', '24の判決', '最終評議', '閉廷']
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
(ROOT / '台本_聖徳太子判決.txt').write_text(f'ハビ判事 台本：聖徳太子判決\n（ナレーション：VOICEVOX 雀松朱司／ハビ判事：VOICEVOX 玄野武宏／裁判員：VOICEVOX 青山龍星・冥鳴ひまり／動画の長さ {dur}。見出しの時刻は完成動画の実際の位置）\n\n' + '\n'.join(out).lstrip('\n') + '\n')

# 写真の登場順クレジット
ids = []
for sc in order:
    for x in re.findall(r'Photo id="([^"]+)"', (ROOT / f'src/scenes/{sc}.tsx').read_text()):
        if x not in ids:
            ids.append(x)
ph = (ROOT / 'src/data/photos.ts').read_text()
cred = {m.group(1): m.group(2) for m in re.finditer(r"\t'([\w-]+)': \{file: '[^']+', credit: '([^']+)'", ph)}
credits_full = '\n'.join('・' + cred[i].replace(' / Wikimedia Commons', '') for i in ids)
(ROOT / '写真クレジット一覧.md').write_text('# 聖徳太子判決：写真・資料のクレジット（登場順・すべて Wikimedia Commons ほか）\n\n' + credits_full + '\n')

# 概要欄は5000字までなので、写真のクレジットはライセンスごとに撮影者・作者名をまとめる
import json, collections
cj = json.loads((ROOT / 'public/photos/credits.json').read_text())
NAME = {'by Reggaeman (Edited by 663h)': 'Reggaeman・663highland', 'Unknown authorUnknown author': '作者不明', 'Unknown': '作者不明'}
PD_WORKS = ('古写真・古文書・絵巻（小川一真の写真、聖徳太子絵伝、日本書紀の古写本、唐本御影 ほか）')
by = collections.defaultdict(list)
pd = []
for i in ids:
    v = cj[i]
    lic = v['license']
    if lic == 'オリジナル':
        continue
    if lic in ('Public domain', 'CC0'):
        if lic == 'CC0' and NAME.get(v['artist'], v['artist']) != '作者不明':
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

md = f'''# YouTube 投稿用テキスト：聖徳太子判決

## タイトル（確定：2026-12-02）

- ★【禁断】1万円札の偉人 聖徳太子は本当にいたのか

サムネ：上「聖徳太子」／中「1400年の謎に」／下（赤）「新事実」。サムネは今年の新事実、タイトルは実在の問いと、役割を分ける。

予備：
- 【77年ぶり】焼けた法隆寺の壁画が語りだす 聖徳太子は何を遺したのか
- 【禁忌】450mの布で封印された聖徳太子の仏 人々は何を恐れたのか

（「ハビ判事が検証」は入れない。答えや判決は書かない）

## 概要欄

1884年の夏、奈良・法隆寺の夢殿。扉を開ければ災いが起こると信じられてきたその奥から、白い布にぐるぐると巻かれた仏像が現れました。布の長さは、およそ450メートル。聖徳太子の等身の姿と伝えられてきた秘仏、救世観音です。
1万円札の顔として誰もが知る聖徳太子。けれど、生きていたころにその名で呼ばれた記録は一つもありません。隋の歴史書に残る「男の王」、焼けたあとに建て直された五重塔に立つ594年の木、そして2026年、90年前のガラスの写真からよみがえった金堂壁画の色。
古い歴史書と、仏像に刻まれた文字と、木の年輪をもとに、24の手がかりを閉園後の法廷でハビ判事がひとつずつ裁きます。答えの出ない謎は、7人目の裁判員、あなたの評決を待っています。

▼チャプター
{chap}

▼最終評議：あなたの評決をコメント欄に（例「①-3 ②-1」）
① 救世観音は、なぜ450メートルの布で巻かれたのか
　1 敬って隠した／2 傷まないよう守った／3 何かを封じた
② 隋に手紙を送った男の王、多利思北孤とは誰か
　1 王を指す呼び名／2 聖徳太子／3 九州にあった別の王朝の王
③ 建て直された五重塔の中心に、なぜ太子の時代の木が立っているのか
　1 蓄えていた木／2 ほかの寺から運んだ／3 太子の時代の柱を、あえて据えた
④ 母と妃と太子は、なぜ2か月のうちに相次いで亡くなったのか
　1 疫病／2 看病の疲れが重なった／3 記録に残せない何かがあった

▼参考資料
・光谷拓実 奈良文化財研究所紀要 2001（五重塔心柱の年輪年代）https://sitereports.nabunken.go.jp/article/10011
・小原二郎の論文（京都大学学術情報リポジトリ）https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/51382/1/KJ00000153083.pdf
・懐風藻（国立国会図書館・ジャパンサーチ）https://jpsearch.go.jp/gallery/ndl-19olgvG91dN
・文化庁（法隆寺金堂壁画のガラス原板）https://www.bunka.go.jp/kindai/showa100th/03/
・文化庁「文化財防火デー」https://www.bunka.go.jp/seisaku/bunkazai/hogofukyu/boka_day.html
・共同通信 2026年7月17日（金堂壁画 第6号壁の色の復元）https://373news.com/news/national/photo/2026071701001681/
・NHK 2026年10月3日（焼けた壁画の原本の公開）https://news.web.nhk/newsweb/na/nd-20261003de54056
・國學院大學シンポジウム「聖徳太子像を問い直す」（2026年3月7日）https://www2.kokugakuin.ac.jp/oardijcc/img/Taishi_Kokugakuin-Symposium_20260307.pdf
・中宮寺「中宮寺の歴史」https://www.chuguji.jp/history/
・四天王寺「四天王寺の歴史」https://www.shitennoji.or.jp/history.html
・ユネスコ世界遺産「法隆寺地域の仏教建造物」https://whc.unesco.org/ja/list/?cid=31&iso=jp&lother=ja&mode=table&search=

▼ハビ判事とは
信じるのは、話の面白さではなく証拠だけ。
閉園後の動物園の法廷で、ネットや歴史の“あの説”に判決を下すハシビロコウの裁判官です。

▼クレジット
ナレーション：VOICEVOX:雀松朱司
ハビ判事：VOICEVOX:玄野武宏
裁判員：VOICEVOX:青山龍星、VOICEVOX:冥鳴ひまり
BGM・効果音：オリジナル
地図：Mapzen Terrain Tiles（SRTM ほか）の標高データをもとに作成
図解・イラスト・アニメーション：独自に制作
ハビ判事の登場シーンの映像：画像生成AI（Google Gemini）で制作
写真・資料（Wikimedia Commons ほか）
{credits}
写真ごとの出典の一覧：https://github.com/tubex-cpu/TUBEX/blob/claude/nice-wright-du0dch/habi-shotoku/写真クレジット一覧.md

#聖徳太子 #法隆寺 #救世観音 #夢殿 #日本書紀 #日本の謎 #ハビ判事
'''
(ROOT / 'youtube.md').write_text(md)
print(chap)
print(len(ids), dur)
d = md[md.index('## 概要欄') + 7:]
print('概要欄', len(d), '字')
assert len(d) <= 5000
