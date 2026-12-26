"""第3章：場面とテロップ"""
from _hdr import *
J = lambda cur: dict(title='相性の判定基準', items=[dict(n='基準1', s='嬉しい話の一次報告先', at='c005'), dict(n='基準2', s='テンポと文字量', at='c012' if cur >= 2 else 'c005'), dict(n='基準3', s='向こうから質問', at='c017' if cur >= 3 else 'c005')])
B = [
 dict(from_='chap', st='chap'),
 dict(from_='c001', st='duo', cam='orbitL', cut='black', args=dict(thought=dict(s='本当に相性が作れているのか？', at='c001:本当に'))),
 dict(from_='c002', st='tabs', cam='drift', args=dict(items=['LINEの返信が早い', 'よく目が合う', '会話が途切れない'], rotAt='c002:まったく')),
 dict(from_='c003', st='duo', cam='orbitR', args=dict(herPhone=1, says=[D('ありがとうございます！', 'c003:笑顔', 'C'), D('楽しかったです', 'c003:礼儀', 'C')])),
 dict(from_='c004', st='list', cam='pull', cut='flash', args=dict(title='相性の判定基準', items=[dict(n='基準1', s='？', at='c004'), dict(n='基準2', s='？', at='c004:3つ'), dict(n='基準3', s='？', at='c004:判定')])),
 dict(from_='c005', st='list', cam='push', args=J(1)),
 dict(from_='c006', st='duo', cam='drift', args=dict(talk=0.1, says=[D('仕事の愚痴', 'c006', 'C'), D('悩み相談', 'c006:悩み', 'C')], word=None, thought=dict(s='便利な相談役', at='c006:便利'))),
 dict(from_='c008', st='phone', cam='push', args=dict(at='c008', burst=0.5, msgs=['欲しかったバッグ買えた！', '仕事で褒められた', '美味しい店見つけた'])),
 dict(from_='c009', st='duo', cam='orbitL', args=dict(herPhone=1, herGlowAt='c009:真っ先', thought=dict(s='真っ先にあなたへ報告', at='c009:真っ先'))),
 dict(from_='c010', st='mirror', cam='orbitR', args=dict(litAt='c010:水を', word=dict(s='水を差されない安全な相手', at='c010:水を'))),
 dict(from_='c011', st='folder', cam='crane', args=dict(word=dict(s='すでに特別な枠', at='c011:特別'))),
 dict(from_='c012', st='list', cam='orbitL', cut='flash', args=J(2)),
 dict(from_='c013', st='tempo', args=dict(mode='slow', at='c013:数秒', label='数秒の沈黙')),
 dict(from_='c014', st='chat', args=dict(panels=[dict(title='彼女は2行 あなたは10行', name='彼女', msgs=[
   dict(s='今日はありがとう！', side='L', at='c014'), dict(s='楽しかった', side='L', at='c014:2行'),
   dict(s='こちらこそ本当に', side='R', at='c014:10行'), dict(s='ありがとう。お店も', side='R', at='c014:10行'), dict(s='前から気になってて…', side='R', at='c014:10行'), dict(s='（まだ7行続く）', side='R', at='c014:10行')])])),
 dict(from_='c015', st='tempo', args=dict(mode='fast', at='c015:返事', label='テンポと文字量が揃う')),
 dict(from_='c016', st='duo', cam='close', args=dict(her=False, focus=[-1.4, 2.2, 0.4], droop=0.3, thought=dict(s='気の利いた返しをひねり出す', at='c016:気の'))),
 dict(from_='c017', st='list', cam='pull', cut='flash', args=J(3)),
 dict(from_='c018', st='cafe', cam='wide', args=dict(talk=0.0)),
 dict(from_='c019', st='duo', cam='orbitR', args=dict(herGlowAt='c019:違い', thought=dict(s='あなたとの「違い」に興味', at='c019:違い'))),
 dict(from_='c020', st='cafe', cam='orbitL', args=dict(talk=0.3, herGlowAt='c020', says=[D('それってどういうところが面白いの？', 'c020', 'C'), D('休みの日は普段どんなことしてるの？', 'c020:休み', 'C')])),
 dict(from_='c021', st='crowd', cam='high', args=dict(burn=0.2, hero=False, phone=0, word=dict(s='ハーバード大学 スピードデート研究', at='c021'))),
 dict(from_='c022', st='word', cam='push', args=dict(fig='her', glow=1.0, words=[W('彼女からの質問が増えたら', 'c022'), W('相性は確実に作れている', 'c022:相性', True)])),
]
T = [
 dict(at='c002:まったく', to='c002', rows=[[['ネットのサインは', False]], [['まったく当てにならない', True]]]),
 dict(at='c011', to='c011', rows=[[['一次報告先なら', False]], [['特別な枠', True]]]),
 dict(at='c021:2回目', to='c021', rows=[[['質問が出る会話ほど', False]], [['2回目のデートへ', True]]]),
]
dump(B, T, __file__)
