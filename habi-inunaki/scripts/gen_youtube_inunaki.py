"""犬鳴村・杉沢村判決：youtube.md（タイトル案・概要欄・チャプター・参考資料・クレジット）と時刻入り台本を作る。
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


import json as _j
_caps = (ROOT / 'src/data/captions.ts').read_text()
def _at(scene, prefix):
    var = scene[0].lower() + scene[1:] + 'Captions'
    c = _j.loads(re.search(r'export const ' + var + r': Caption\[\] = (\[[\s\S]*?\n\]);', _caps).group(1))
    x = next(x for x in c if x['text'].startswith(prefix))
    return starts[order.index(scene)] + round(x['startMs'] / 1000 * 30)
# チャプター名：短く、答えを言わずに引っかかる言い方
CH = [('Intro', None, '憲法が通用しない村'), ('JudgeEntrance', None, 'ハビ判事、開廷'),
      ('Issue1', None, '消えた村の住人'), ('Issue1', '猟師の犬が', '犬が鳴く谷'), ('Issue1', '険しい山が', '藩主の逃げ場所'),
      ('Issue1', '1983年から', '湖底の祭り'), ('Issue1', 'ところが、「杉沢村」', 'もう一つの杉沢村'),
      ('Issue2', None, '封じられたトンネル'), ('Issue2', 'そして、1988年', '1988年12月'), ('Issue2', 'この伝説のもとに', '一夜で奪われた7人'),
      ('Issue2', 'そして2001年12月', 'りんご畑の男'), ('Issue3', None, '最初の書き込み'), ('Issue3', '二つ目は、2001年', '生中継の探索'),
      ('Issue3', '三つ目は、2020年', '映画の村'), ('Issue3', 'そして同じ夏', 'テレビが来た夏'), ('Issue4', None, '本当の物語'),
      ('Issue4', '伝説として', '最終評議'), ('Closing', None, '閉廷')]
chap = '\n'.join(f'{hms(starts[order.index(sc)] if p is None else _at(sc, p))} {n}' for sc, p, n in CH)

lines = (ROOT / 'scripts/script.txt').read_text().splitlines()
out, i = [], 0
for ln in lines:
    if ln.startswith('0:00 '):
        out.append(f'\n■ {hms(starts[i])} {ln[5:]}')
        i += 1
    else:
        out.append(ln)
dur = hms(total)
(ROOT / '台本_犬鳴村・杉沢村判決.txt').write_text(f'ハビ判事 台本：犬鳴村・杉沢村判決\n（ナレーション：VOICEVOX 雀松朱司／ハビ判事：VOICEVOX 玄野武宏／裁判員：VOICEVOX 青山龍星・冥鳴ひまり／動画の長さ {dur}。見出しの時刻は完成動画の実際の位置）\n\n' + '\n'.join(out).lstrip('\n') + '\n')

# 写真の登場順クレジット
ids = []
for sc in order:
    for x in re.findall(r'Photo id="([^"]+)"', (ROOT / f'src/scenes/{sc}.tsx').read_text()):
        if x not in ids:
            ids.append(x)
ph = (ROOT / 'src/data/photos.ts').read_text()
cred = {m.group(1): m.group(2) for m in re.finditer(r"\t'([\w-]+)': \{file: '[^']+', credit: '([^']+)'", ph)}
credits_full = '\n'.join('・' + cred[i].replace(' / Wikimedia Commons', '') for i in ids)
(ROOT / '写真クレジット一覧.md').write_text('# 犬鳴村・杉沢村判決：写真・資料のクレジット（登場順・すべて Wikimedia Commons ほか）\n\n' + credits_full + '\n')

# 概要欄は5000字までなので、写真のクレジットはライセンスごとに撮影者・作者名をまとめる
import json, collections
cj = json.loads((ROOT / 'public/photos/credits.json').read_text())
NAME = {'不明': '作者不明', '水だらけのプール': '水だらけのプール', 'by Reggaeman (Edited by 663h)': 'Reggaeman・663highland', 'Unknown authorUnknown author': '作者不明', 'Unknown': '作者不明'}
PD_WORKS = ('古写真・浮世絵・肖像画（犬鳴分校の集合写真、加藤司書・黒田長溥・貝原益軒の肖像、西南戦争の錦絵 ほか）')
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

md = f'''# YouTube 投稿用テキスト：犬鳴村・杉沢村判決

## タイトル（確定：2026-12-02）

- ★【立入禁止】地図から抹消された犬鳴村と杉沢村が怖すぎた

サムネ：上「犬鳴村と〇〇村」（〇〇は伏せ字）／中「こっちの方が」／下（赤）「断然最恐の地」。画面を左右に分け、伏せ字の村（杉沢村）に赤い矢印。

（「ハビ判事が検証」は入れない。答えや判決は書かない）

## 概要欄

「この先、日本国憲法は通用せず」。福岡の山奥には地図から消された村があり、青森の山中には村人全員が殺された村がある。四半世紀にわたって日本最恐と語られてきた、犬鳴村と杉沢村の伝説です。
けれど、江戸時代の記録をたどると、犬鳴の谷には福岡藩が送り込んだ足軽たちの村が本当にありました。その村はダムの底に沈み、湖になる直前には、空っぽの湖底で祭りが開かれています。一方、杉沢村のもとと語られる事件の男は、自ら命を絶ってはいませんでした。
藩の記録、ダムの記録、事件の記録、そして2026年に発表された26年分の掲示板の記録をもとに、閉園後の法廷でハビ判事が二つの村を裁きます。どちらが本当に恐ろしいのか。7人目の裁判員、あなたの評決を待っています。

※1988年の事件で亡くなった方のご冥福をお祈りします。旧犬鳴トンネルは封鎖されており、立ち入りは法律で禁じられています。現地へは行かないでください。

▼チャプター
{chap}

▼評決：あなたの評決をコメント欄に（例「最終① 1-② 2-③ 3-②」）
【最終評議】日本最恐の地はどちらか
　① 現実の重みがある「犬鳴村」／② 純粋な恐怖の物語「杉沢村」
【評議1】地図から消えた村の正体は
　① 実在した土地の空白が噂を呼んだ／② どこか別の土地の記憶が混ざった／③ はじめから作り話だった
【評議2】杉沢村の惨劇を生んだのは
　① 新和村の事件の記憶／② 津山事件との混ざり合い／③ 恐怖を足し続けた語り手たち
【評議3】二つの伝説を育てた最大の力は
　① 現地へ行った人たち／② 行かずに書きこんだ人たち／③ テレビや映画などのメディア

▼参考資料
・福岡県「犬鳴ダム」 https://www.pref.fukuoka.lg.jp/contents/inunaki.html
・福岡県 犬鳴ダムパンフレット『犬鳴ダム 司書の湖』 https://www.pref.fukuoka.lg.jp/uploaded/life/719049_62056551_misc.pdf
・宮若市「旧犬鳴トンネルについて」 https://www.city.miyawaka.lg.jp/kiji003447582/index.html
・宮若市「福岡藩犬鳴別館」 https://www.city.miyawaka.lg.jp/kiji003443643/index.html
・国土技術政策総合研究所 ダム諸元表 https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0733_3pdf/ks0733_3_13.pdf
・吉田悠軌「犬鳴村伝説」（現代ビジネス 2020年2月6日） https://gendai.media/articles/-/70106
・鳥飼かおる「犬鳴村伝説」の論文（立教大学） https://rikkyo.repo.nii.ac.jp/records/11153
・青森県「市町村の変遷」 https://www.pref.aomori.lg.jp/soshiki/zaimu/shichoson/files/hensen-hatisan.pdf
・文春オンライン（杉沢村伝説） https://bunshun.jp/articles/-/89035
・北岡さつき（和歌山大学観光学部）観光学術学会 第15回大会 ポスター（2026年7月） https://www.wakayama-u.ac.jp/tourism/news/2026070600054/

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
写真ごとの出典の一覧：https://github.com/tubex-cpu/TUBEX/blob/claude/nice-wright-du0dch/habi-inunaki/写真クレジット一覧.md

#犬鳴村 #杉沢村 #犬鳴トンネル #都市伝説 #日本の謎 #ハビ判事
'''
(ROOT / 'youtube.md').write_text(md)
print(chap)
print(len(ids), dur)
d = md[md.index('## 概要欄') + 7:]
print('概要欄', len(d), '字')
assert len(d) <= 5000
