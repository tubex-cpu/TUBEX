from _h import *
SC = lambda cur: dict(title='明日から使える3つの返し方', items=[I('場面1　共通点や「違い」が出たとき', 'd007', ok=cur >= 1), I('場面2　嬉しそうに報告してきたとき', 'd013' if cur >= 2 else 'd007:場面', ok=cur >= 2), I('場面3　愚痴や本音をこぼしたとき', 'd020' if cur >= 3 else 'd007:場面', ok=cur >= 3)])
B = [
 dict(from_='chap', k='chap', args=dict(label='第4章', title=['明日から「なぜか合う男」になる', '実戦フレーズ集'])),
 dict(from_='d001', k='checks', args=dict(title='明日からそのまま使える返し方', items=[I('場面1', 'd001:3つ'), I('場面2', 'd001:場面'), I('場面3', 'd001:絞って')])),
 dict(from_='d002', k='solo', args=dict(cap=R('なぜ多くの男が、共通点に逃げるのか', 'd002'), says=[S('共通点の話なら安全', 'd003', think=True)])),
 dict(from_='d003:傷つかない', k='word', args=dict(rows=[R('傷つかない代わりに', 'd003:傷つかない'), R('相手の心も1ミリも動かない', 'd003:相手', True)])),
 dict(from_='d004', k='phone', args=dict(title='マッチングアプリ', who='M', msgs=[I('趣味合いますね', 'd004:趣味', me=True), I('そうですね', 'd004:休日'), I('休日の過ごし方似てますね', 'd004:休日', me=True), I('はい', 'd004:確認')], tags=[dict(s='ただの採用面接', at='d004:採用', x=520, y=260, col='#ff9a9a')])),
 dict(from_='d005', k='office' if False else 'pair', args=dict(bg='office', manCol='#9aa3b8', says=[S('ご趣味は？', 'd005', stay=True)], cap=R('面接官に抱かれたいと思う女は、この世にいない', 'd005', True))),
 dict(from_='d006', k='word', args=dict(rows=[R('今日から', 'd006'), R('面接官をやめる', 'd006:面接官', True)])),
 dict(from_='d007', k='checks', args=SC(1)),
 dict(from_='d008', k='pair', args=dict(bg='izakaya', says=[S('俺もそのバンド好き！', 'd008:俺も'), S('やったことないけど興味はあるよ', 'd008:やったこと')], stamp=dict(s='NG', at='d008'))),
 dict(from_='d009', k='pair', args=dict(bg='izakaya', manCol='#ffe2a8', glowW='d010', says=[S('え、どの曲でハマったの？', 'd010', stay=True, gold=True)], cap=R('彼女の感情の入り口に潜る', 'd010:彼女の感情', True))),
 dict(from_='d011', k='pair', args=dict(bg='izakaya', manCol='#ffe2a8', glowW='d011:一番', says=[S('俺は全然知らない世界だな', 'd011:俺は', stay=True), S('一番面白いところって何？', 'd011:一番', stay=True, gold=True)], cap=R('違いを面白がる', 'd011:違いを'))),
 dict(from_='d012', k='word', args=dict(glow='rgba(255,170,90,0.2)', rows=[R('面接が', 'd012'), R('「楽しい会話」に変わる', 'd012:楽しい', True)])),
 dict(from_='d013', k='checks', args=SC(2)),
 dict(from_='d014', k='pair', args=dict(says=[S('すごいね', 'd014:すごい'), S('これから大変になるよ', 'd014:これから')], stamp=dict(s='NG', at='d014'))),
 dict(from_='d015', k='pair', args=dict(manCol='#ffe2a8', glowW='d016', says=[S('え、マジで？どうやって決まったの？', 'd016', stay=True, gold=True, size=40), S('ずっと行きたがってたもんね、何食べるの？', 'd017', stay=True, gold=True, size=40)])),
 dict(from_='d018', k='solo', args=dict(who='W', glow='rgba(255,120,170,0.25)', says=[S('それでね、実はね…', 'd018:もう一度', gold=True)], cap=R('その喜びを、もう一度語らせる', 'd018:もう一度'))),
 dict(from_='d019', k='word', args=dict(rows=[R('嬉しい話を2回話させてくれた男を', 'd019'), R('女は絶対に忘れない', 'd019:女は', True)])),
 dict(from_='d020', k='checks', args=SC(3)),
 dict(from_='d021', k='pair', args=dict(says=[S('分かる分かる、俺も昔さ〜', 'd021:分かる')], stamp=dict(s='NG', at='d021'))),
 dict(from_='d022', k='pair', args=dict(manCol='#ffe2a8', glowW='d023', says=[S('それは悔しかったね', 'd023', stay=True), S('ずっと頑張ってたもんね', 'd023:ずっと', stay=True)], cap=R('出来事ではなく、気持ちに名前をつける', 'd023:出来事'))),
 dict(from_='d024', k='pair', args=dict(manCol='#ffe2a8', glowW='d024:認めて', says=[S('悔しいっていうより、認めてほしかったんじゃない？', 'd024:悔しい', stay=True, gold=True, size=38)], cap=R('一歩奥の感情を言い当てる', 'd024:一歩'))),
 dict(from_='d025', k='crowd', args=dict(hi='d025:ほかの', cap=R('「私を分かってくれる人」', 'd025:私を', True))),
]
T = [
 dict(at='d012', to='d012', rows=[[['面接が', False]], [['楽しい会話に変わる', True]]]),
]
dump(B, T, __file__, flare=['chap', 'd007', 'd013', 'd020'])
