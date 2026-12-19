from _h import *
B = [
 dict(from_='chap', k='chap', args=dict(label='結び', title=['運命の人を待つ男は', '一生待つ'])),
 dict(from_='g001', k='word', args=dict(rows=[R('相性は', 'g001'), R('出会うものではない', 'g001:出会う', True)])),
 dict(from_='g002', k='solo', args=dict(droop=0.3, says=[S('同じ趣味の女を探し…', 'g002', think=True), S('同じ価値観の女を探し…', 'g002:同じ価値', think=True), S('いつか本当に相性のいい人に…', 'g002:いつか', think=True)])),
 dict(from_='g003', k='word', args=dict(rows=[R('運命の人を待つ男は', 'g003'), R('一生待つ', 'g003:一生', True)])),
 dict(from_='g004', k='checks', args=dict(title='女が「なぜか合う」と感じるのは', items=[I('返事のテンポ', 'g005'), I('同時に笑うこと', 'g005:同時'), I('嬉しい話を一緒に喜ぶこと', 'g005:嬉しい'), I('気持ちを言葉にしてあげること', 'g005:気持ち', ok=True)])),
 dict(from_='g006', k='host', args=dict(title='どれも', items=[I('お金もかからない', 'g006'), I('見た目も年齢も関係ない', 'g006:見た目'), I('今日の会話から変えられる', 'g006:今日', hot=True)])),
 dict(from_='g007', k='word', args=dict(rows=[R('相性が悪かったからではない', 'g007'), R('返し方を知らなかっただけ', 'g008', True)])),
 dict(from_='g009', k='rhythm', args=dict(cap=R('彼女の話のリズムに乗る', 'g009:彼女の', True), rows=[dict(label='彼女', at='g009', col='pink'), dict(label='あなた', at='g009:彼女の', col='amber')])),
 dict(from_='g010', k='pair', args=dict(manCol='#ffe2a8', glowW='g010:どうやって', says=[S('「すごいね」で終わらせず', 'g010:すごいね', think=True), S('どうやって決まったの？', 'g010:どうやって', stay=True, gold=True)])),
 dict(from_='g011', k='crowd', args=dict(hi='g011', cap=R('彼女にとって「なぜか合う男」になる', 'g011:彼女', True))),
 dict(from_='g012', k='end', args=dict(like='g013', sub='g014:チャンネル')),
]
T = []
dump(B, T, __file__, flare=['chap', 'g012'], end=True)
