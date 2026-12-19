"""序章の残り（タイトルの後〜第1章の前）：場面とテロップ"""
import json
B = [
 dict(from_='p01', st='tabs', cam='push', args=dict(items=['マズローの受け売り', 'アドラーの受け売り', '薄っぺらいモテテク'], rotAt='p01:いったん')),
 dict(from_='p02', st='brain', cam='crane', cut='black', args=dict(beams=['脳科学', '進化生物学', 'AI時代の環境変化'], word=dict(s='承認欲求の最終解答', at='p02:承認欲求'))),
 dict(from_='p03', st='list', cam='pull', args=dict(items=[dict(n='全肯定する男', s='飽きられる', at='p03:全肯定'), dict(n='駆け引きする男', s='ブロック', at='p03:駆け引き'), dict(n='ある振る舞いの男', s='心を独占', at='p03:ある特定')])),
 dict(from_='p04', st='bomb', cam='orbitL', args=dict(at='p04:落とし穴', word=dict(s='3つの落とし穴', at='p04:落とし穴'))),
 dict(from_='p04:現場で', st='signal', cam='push', cut='flash', args=dict(on=2, at='p04:判定', labels=['反応', '判定テスト', '本音'])),
 dict(from_='p05', st='cafe', cam='orbitR', cut='black', args=dict(tint='#ffd9a8')),
 dict(from_='p06', st='brain', cam='push', args=dict(xray=True, word=dict(s='レントゲン写真のように', at='p06:レントゲン'))),
]
T = []
out = {'head': '', 'beats': [{('from' if k == 'from_' else k): v for k, v in b.items()} for b in B], 'tels': T}
json.dump(out, open(__file__.replace('.py', '.json'), 'w'), ensure_ascii=False, indent=0)
