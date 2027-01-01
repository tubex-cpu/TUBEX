from _h import *
B = [
 dict(from_='o01', k='phone', args=dict(title='マッチング成立', who='M', msgs=[I('価値観マッチ95％', 'o01'), I('趣味もドンピシャ！', 'o01:趣味'), I('MBTIの相性も最高', 'o01:MBTI')],
   tags=[dict(s='条件は完璧', at='o01:MBTI', x=520, y=300)])),
 dict(from_='o01:それなのに', k='pair', args=dict(bg='izakaya', droop=0.3, says=[S('…', 'o01:会話', 'W', think=True), S('（話が続かない）', 'o01:弾まず', 'M', think=True)])),
 dict(from_='o01:2回目', k='phone', args=dict(title='2回目のデートのあと', who='M', droop=0.6, msgs=[I('今日はありがとう！', 'o01:2回目', me=True, read=True), I('また行こうね', 'o01:デート', me=True, read=True), I('今週末どうかな？', 'o01:フェード', me=True, read=False)],
   tags=[dict(s='フェードアウト', at='o01:フェード', x=520, y=300, col='#ff7a7a')])),
 dict(from_='o02', k='host', args=dict(title='女が男に惚れるかどうかと…', items=[I('マッチングアプリの価値観マッチ', 'o02', strike='o02:ほぼ'), I('MBTIの相性診断', 'o02:MBTI', strike='o02:ほぼ'), I('ほぼ関係ありません', 'o02:ほぼ', hot=True)])),
 dict(from_='o03', k='pair', args=dict(rival=True, rivalAt='o03:趣味', grey='o03:落とされ', turn='o03:あっさり', glowW='o03:あっさり',
   says=[S('プロフィール上は相性抜群', 'o03', 'M', y=300), S('共通点ゼロ', 'o03:趣味', 'R', y=300)], marks=[dict(at='o03:落とされ', who='M', good=False), dict(at='o03:あっさり', who='R', good=True)])),
 dict(from_='o04', k='crowd', args=dict(women=True, cap=R('いい女を逃し続ける', 'o04:いい女', True))),
 dict(from_='o05', k='solo', args=dict(who='W', glow='rgba(255,120,170,0.25)', says=[S('この人とは、なぜか合う', 'o05:この人', gold=True)], cap=R('いったい何で決まっているのか', 'o05:いったい'))),
 dict(from_='o06', k='study', args=dict(place='恋愛研究', title='過去300以上の研究と、会話を録画した実験', big=R('300以上', 'o06:300'))),
 dict(from_='o07', k='host', args=dict(title='それは…', items=[I('生まれ持った才能', 'o07:生まれ', strike='o07:今日'), I('顔や年収', 'o07:顔', strike='o07:今日'), I('今日の会話から男が作れるもの', 'o07:今日', hot=True)])),
 dict(from_='o08', k='checks', args=dict(title='最後まで見れば分かること', items=[I('診断結果やネットの嘘に振り回されない', 'o08:診断'), I('共通点ゼロでも一気に距離を詰める返し方', 'o08:具体的', ok=True), I('相性が作れているかの判定基準', 'o08:判定', ok=True)])),
 dict(from_='title', k='title', args=dict(rows=[['本当に相性のいい', False], ['男女に起きること', True], ['価値観マッチもMBTIも、恋愛では意味がない', False]])),
]
T = [
 dict(at='o04:あとから', to='o04', rows=[[['あとから必ず', False]], [['後悔します', True]]]),
]
dump(B, T, __file__, flare=['o02', 'o05', 'title'])
