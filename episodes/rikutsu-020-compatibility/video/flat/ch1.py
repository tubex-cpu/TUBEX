from _h import *
B = [
 dict(from_='chap', k='chap', args=dict(label='第1章', title=['「共通点探し」をした瞬間に', '恋愛対象外フォルダにぶち込まれる'])),
 dict(from_='a001', k='solo', args=dict(cap=R('ほとんどの男が真っ先に探すのは', 'a001'), says=[S('「共通点」', 'a001:共通点', gold=True)])),
 dict(from_='a002', k='checks', args=dict(title='男が探す共通点', items=[I('趣味が同じ', 'a002'), I('出身が近い', 'a002:出身'), I('好きな食べ物が同じ', 'a002:好きな')])),
 dict(from_='a003', k='pair', args=dict(bg='izakaya', glowW='a005', says=[S('え、そのバンド好きなの？', 'a004', stay=True), S('俺も！', 'a004:俺も', stay=True)], cap=R('2人の距離は一気に縮まった…ように感じる', 'a005'))),
 dict(from_='a006', k='phone', args=dict(title='彼女', who='M', msgs=[I('楽しかった！', 'a008'), I('またね〜', 'a008:LINE'), I('次はいつ会える？', 'a009', me=True), I('うーん、また連絡するね', 'a010')],
   tags=[dict(s='1回目は楽しかった', at='a008', x=520, y=260), dict(s='話すことがなくなっていく', at='a009:話す', x=520, y=340, col='#ff9a9a')])),
 dict(from_='a010', k='pair', args=dict(gap=900, droop=0.4, says=[S('いい人だけど…', 'a010:いい人', 'W', think=True)], cap=R('気づけば「いい人」のまま距離ができている', 'a010:気づけば'))),
 dict(from_='a011', k='word', args=dict(rows=[R('なぜこうなるのか', 'a011'), R('共通点の話は', 'a012:共通点'), R('1回話せば終わる', 'a012:1回', True)])),
 dict(from_='a013', k='pair', args=dict(bg='izakaya', says=[S('……', 'a013:同じ', 'M', think=True), S('……', 'a013:残る', 'W', think=True)], cap=R('あとに残るものは、何もない', 'a013:何も'))),
 dict(from_='a014', k='study', args=dict(place='過去300以上の恋愛研究', title='「似ているほど好きになる」は本当か', big=R('付き合っている男女では', 'a015:すでに', size=70, y=420))),
 dict(from_='a015:実際に', k='versus', args=dict(L=dict(title='実際に似ているか', items=[I('好意と関係なし', 'a015:まったく', hot=False)]), R=dict(title='「似ている」と感じるか', items=[I('恋愛感情を決めていた', 'a017', hot=True)]))),
 dict(from_='a018', k='study', args=dict(place='2023年 イギリスの大規模データ', title='長く続く夫婦の性格は？', figs=6, big=R('ほとんど似ていない', 'a018:ほとんど', size=96, y=420))),
 dict(from_='a019', k='pair', args=dict(says=[S('無口な夫', 'a019', 'M', stay=True), S('おしゃべりな妻', 'a019:おしゃべり', 'W', stay=True), S('インドア派の夫', 'a019:インドア', 'M', stay=True), S('旅行好きの妻', 'a019:旅行', 'W', stay=True)])),
 dict(from_='a020', k='word', args=dict(glow='rgba(255,170,90,0.2)', rows=[R('性格が合っているからではない', 'a020'), R('話しているときの「空気」', 'a021:話して', True)])),
 dict(from_='a022', k='host', args=dict(title='恋愛の勝ち筋とズレているもの', items=[I('マッチングアプリの「価値観マッチ」', 'a022', strike='a022:ズレて'), I('MBTIの「このタイプと相性抜群」', 'a022:MBTI', strike='a022:ズレて'), I('会ったときの「空気」が合わなければ終わり', 'a022:実際に会った', hot=True)])),
 dict(from_='a023', k='solo', args=dict(who='W', cap=R('女性の頭の中のリアルな本音', 'a023:リアル'))),
 dict(from_='a024', k='pair', args=dict(bg='izakaya', says=[S('最近、陶芸を始めたんです', 'a024:最近', 'W')], cap=R('初めての食事', 'a024:初めて'))),
 dict(from_='a025', k='pair', args=dict(bg='izakaya', says=[S('陶芸かあ', 'a026'), S('俺はやったことないけど、焼き物なら好きだよ', 'a026:俺は', size=38)], marks=[dict(at='a027', who='M', good=False)])),
 dict(from_='a027', k='solo', args=dict(who='W', glow='rgba(110,170,255,0.18)', says=[S('この人、必死に合わせてきて余裕がないな', 'a028', think=True, size=40), S('自分の土俵に持っていきたいだけだな', 'a029', think=True, size=40)])),
 dict(from_='a030', k='folder', args=dict(at='a030:恋愛対象外', label='恋愛対象外', card='あなた', cap=R('ただの都合のいい女友達枠', 'a030:ただの', True))),
 dict(from_='a031', k='pair', args=dict(bg='izakaya', manCol='#ffe2a8', glowW='a034', says=[S('陶芸？意外だね', 'a032', stay=True), S('何がきっかけだったの？', 'a032:何が', stay=True, gold=True)], marks=[dict(at='a033', who='M', good=True)], cap=R('共通点がゼロでも', 'a031:共通点'))),
 dict(from_='a034', k='solo', args=dict(who='W', glow='rgba(255,120,170,0.25)', says=[S('もっと話したい', 'a034:もっと', think=True), S('この人とは話が合う', 'a034:この人', gold=True)], cap=R('何一つ似ていないのに', 'a035'))),
 dict(from_='a036', k='word', args=dict(rows=[R('似ているから話が合う', 'a036', col='#8a93a8'), R('話が合ったから、似ていると感じる', 'a037', True)])),
]
T = [
 dict(at='a033', to='a033', rows=[[['たったこれだけ', True]]]),
 dict(at='a038', to='a038', rows=[[['順番が', False]], [['完全に逆', True]]]),
]
dump(B, T, __file__, flare=['chap', 'a014', 'a031'])
