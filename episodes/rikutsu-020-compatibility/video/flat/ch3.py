from _h import *
J = lambda cur: dict(title='相性の判定基準', items=[I('基準1　嬉しいニュースの一次報告先か', 'c005', ok=cur >= 1), I('基準2　テンポと文字量が揃っているか', 'c012' if cur >= 2 else 'c005:判定', ok=cur >= 2), I('基準3　向こうから質問してくるか', 'c017' if cur >= 3 else 'c005:判定', ok=cur >= 3)])
B = [
 dict(from_='chap', k='chap', args=dict(label='第3章', title=['ネットの脈ありサインは嘘', '「相性が作れているか」を見抜く判定基準3つ'])),
 dict(from_='c001', k='solo', args=dict(says=[S('目の前の彼女とは、本当に相性が作れているのか？', 'c001:目の前', think=True, size=40)])),
 dict(from_='c002', k='host', args=dict(title='よく言われる脈ありサイン', items=[I('LINEの返信が早い', 'c002:LINE', strike='c002:まったく'), I('よく目が合う', 'c002:よく目', strike='c002:まったく'), I('会話が途切れない', 'c002:会話', strike='c002:まったく'), I('まったく当てにならない', 'c002:まったく', hot=True)])),
 dict(from_='c003', k='pair', args=dict(says=[S('そうなんですね！', 'c003:笑顔', 'W'), S('ありがとうございます', 'c003:礼儀', 'W')], cap=R('恋愛対象外の男にも、礼儀正しく返す', 'c003:恋愛'))),
 dict(from_='c004', k='checks', args=dict(title='見るべきは、この3つだけ', items=[I('判定基準1', 'c004:次'), I('判定基準2', 'c004:3つ'), I('判定基準3', 'c004:判定')])),
 dict(from_='c005', k='head', args=dict(tag='判定基準1', text=['「愚痴」ではなく', '「ちょっとした嬉しいニュース」の一次報告先か'])),
 dict(from_='c006', k='pair', args=dict(says=[S('仕事の愚痴、聞いて…', 'c006:仕事', 'W'), S('（便利な相談役）', 'c006:便利', 'M', think=True)], cap=R('見るべきはそこではない', 'c007'))),
 dict(from_='c008', k='phone', args=dict(title='彼女', who='M', msgs=[I('欲しかったバッグ買えた！', 'c008'), I('仕事で褒められた〜', 'c008:仕事'), I('美味しい店見つけた！', 'c008:美味しい')], tags=[dict(s='真っ先にあなたへ報告してくるか', at='c009', x=520, y=260)])),
 dict(from_='c010', k='solo', args=dict(who='W', glow='rgba(255,120,170,0.22)', cap=R('嬉しい話は「水を差されない安全な相手」にだけ', 'c010:嬉しい'))),
 dict(from_='c011', k='crowd', args=dict(hi='c011:すでに', cap=R('すでに特別な枠に入っている', 'c011:すでに', True))),
 dict(from_='c012', k='head', args=dict(tag='判定基準2', cool=True, text=['会話の「コンマ2秒のラリー」と', 'LINEのリズムが揃っているか'])),
 dict(from_='c013', k='rhythm', args=dict(cap=R('「何て返そう…」で数秒の沈黙', 'c013:数秒', True), rows=[dict(label='彼女', at='c013', col='pink'), dict(label='あなた', at='c013', gap='c013:数秒', col='teal')])),
 dict(from_='c014', k='phone', args=dict(title='彼女', who='M', droop=0.3, msgs=[I('今日はありがとう！', 'c014'), I('楽しかった', 'c014:2行'), I('こちらこそ本当にありがとう。今日のお店は前から気になっていて、話も弾んで、あっという間で…（まだ続く）', 'c014:10行', me=True)],
   tags=[dict(s='彼女は2行　あなたは10行', at='c014:10行', x=520, y=260, col='#ff9a9a')])),
 dict(from_='c015', k='rhythm', args=dict(cap=R('テンポと文字量が自然と揃う', 'c015:返事', True), rows=[dict(label='彼女', at='c015', col='pink'), dict(label='あなた', at='c015', col='amber')])),
 dict(from_='c016', k='solo', args=dict(droop=0.3, says=[S('気の利いた返しをひねり出す…', 'c016:気の', think=True)], cap=R('その違和感は、確実に伝わっている', 'c016:違和感'))),
 dict(from_='c017', k='head', args=dict(tag='判定基準3', text=['共通点が尽きたあと', '向こうから「あなたの知らない世界」を聞いてくるか'])),
 dict(from_='c018', k='pair', args=dict(gap=800, says=[S('……', 'c018:しゃべり', 'W', think=True)], cap=R('友達止まりは、共通の話題が尽きたら終わる', 'c018'))),
 dict(from_='c019', k='pair', args=dict(glowW='c019:違い', says=[S('それってどういうところが面白いの？', 'c020', 'W', stay=True, size=40), S('休みの日は普段どんなことしてるの？', 'c020:休み', 'W', stay=True, size=40)], cap=R('惹かれ始めた女性は「違い」に興味を持つ', 'c019:違い'))),
 dict(from_='c021', k='study', args=dict(place='ハーバード大学', title='スピードデートの会話', big=R('質問が重なる会話ほど 2回目のデートへ', 'c021:2回目', size=72, y=470))),
 dict(from_='c022', k='word', args=dict(glow='rgba(255,170,90,0.2)', rows=[R('彼女からの質問が増えているなら', 'c022'), R('相性は確実に作れている', 'c022:相性', True)])),
]
T = [
 dict(at='c011', to='c011', rows=[[['一次報告先なら', False]], [['特別な枠', True]]]),
]
dump(B, T, __file__, flare=['chap', 'c005', 'c012', 'c017'])
