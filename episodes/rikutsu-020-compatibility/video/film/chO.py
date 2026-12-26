"""冒頭：場面とテロップ"""
from _hdr import *
B = [
 dict(from_='#0', st='chat', args=dict(panels=[dict(title='マッチング成立', name='彼女', msgs=[
   dict(s='価値観マッチ95％', side='L', at='o01'), dict(s='趣味もドンピシャ！', side='L', at='o01:趣味'), dict(s='MBTIの相性も最高', side='L', at='o01:MBTI')])])),
 dict(from_='o01:それなのに', st='cafe', cam='orbitL', cut='black', args=dict(talk=0.6, says=[D('…', 'o01:会話')])),
 dict(from_='o01:2回目', st='chat', cut='flash', args=dict(panels=[dict(title='2回目のデートのあと', name='彼女', msgs=[
   dict(s='また行きましょう！', side='R', at='o01:2回目', read=True), dict(s='今週末どうかな？', side='R', at='o01:フェード')])], word=dict(s='フェードアウト', at='o01:フェード'))),
 dict(from_='o02', st='tabs', cam='drift', cut='black', args=dict(items=['価値観マッチ機能', 'MBTI相性診断'], rotAt='o02:ほぼ')),
 dict(from_='o03', st='duo', cam='orbitR', args=dict(rival='grey', turnAt='o03:あっさり', greyAt='o03:落とされ', says=[D('プロフィール相性 抜群', 'o03', 'L'), D('共通点ゼロ', 'o03:趣味', 'R')])),
 dict(from_='o04', st='crowd', cam='wide', cut='black', args=dict(burnAt='o04:いい女', hero=True, dim=0.4)),
 dict(from_='o05', st='word', cam='push', args=dict(fig='her', glow=0.9, words=[W('なぜか合う', 'o05:なぜか', True), W('何で決まっているのか', 'o05:いったい')])),
 dict(from_='o06', st='lab', cam='orbitL', cut='flash', args=dict(word=dict(s='300以上の恋愛研究', at='o06:300'))),
 dict(from_='o07', st='list', cam='pull', args=dict(items=[dict(n='×', s='才能', at='o07:生まれ'), dict(n='×', s='顔', at='o07:顔'), dict(n='×', s='年収', at='o07:年収'), dict(n='○', s='今日の会話', at='o07:今日')])),
 dict(from_='o08', st='mirror', cam='orbitR', args=dict(litAt='o08:なんか')),
 dict(from_='title', st='title', cut='flash', args=dict(main='本当に相性のいい男女に起きること', sub='価値観マッチもMBTIも 恋愛では意味がない')),
]
T = [
 dict(at='o02:ほぼ', to='o02', rows=[[['ほぼ', False]], [['関係ありません', True]]]),
 dict(at='o04:あとから', to='o04', rows=[[['あとから必ず', False]], [['後悔します', True]]]),
 dict(at='o07:今日の', to='o07', rows=[[['今日の会話から', False]], [['男が作れる', True]]]),
]
dump(B, T, __file__)
