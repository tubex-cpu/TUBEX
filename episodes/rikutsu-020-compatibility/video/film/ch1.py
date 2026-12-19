"""第1章：場面とテロップ"""
from _hdr import *
B = [
 dict(from_='chap', st='chap'),
 dict(from_='a001', st='word', cam='push', cut='black', args=dict(fig='hero', words=[W('ほとんどの男が探すのは', 'a001'), W('「共通点」', 'a001:共通点', True)])),
 dict(from_='a002', st='list', cam='pull', args=dict(items=[dict(n='同じ', s='趣味', at='a002'), dict(n='近い', s='出身', at='a002:出身'), dict(n='同じ', s='好きな食べ物', at='a002:好きな')])),
 dict(from_='a003', st='cafe', cam='orbitL', args=dict(talk=0.7, says=[D('え、そのバンド好きなの？', 'a004'), D('俺も！', 'a004:俺も')], herGlowAt='a005')),
 dict(from_='a006', st='duo', cam='drift', cut='black', args=dict(heroPhone=1, says=[D('1回目は楽しかった', 'a008'), D('LINEも続いた', 'a008:LINE')])),
 dict(from_='a009', st='duo', cam='low', args=dict(talk=0.0, droop=0.5, turnAt='a010:距離', thought=dict(s='話すことがなくなっていく', at='a009:話す'))),
 dict(from_='a011', st='word', cam='close', cut='black', args=dict(words=[W('共通点の話は', 'a012:共通点'), W('1回話せば終わる', 'a012:1回', True)])),
 dict(from_='a013', st='cafe', cam='wide', args=dict(talk=0.0)),
 dict(from_='a014', st='lab', cam='orbitR', cut='flash', args=dict(word=dict(s='300以上の恋愛研究', at='a014:300'))),
 dict(from_='a015', st='word', cam='push', args=dict(words=[W('実際に似ているか', 'a015:実際'), W('好意と関係なし', 'a015:まったく', True)])),
 dict(from_='a016', st='crowd', cam='high', args=dict(burn=0.2, hero=False, phone=0, word=dict(s='スピードデートの実験', at='a016'))),
 dict(from_='a017', st='mirror', cam='orbitL', args=dict(litAt='a017:似ている', word=dict(s='「似ている」と感じるか', at='a017:似ている'))),
 dict(from_='a018', st='lab', cam='drift', args=dict(word=dict(s='2023年 イギリスの夫婦研究', at='a018:2023'))),
 dict(from_='a019', st='duo', cam='orbitR', args=dict(hero=True, talk=0.0, says=[D('無口な夫', 'a019', 'L'), D('おしゃべりな妻', 'a019:おしゃべり', 'C'), D('インドア派の夫', 'a019:インドア', 'L'), D('旅行好きの妻', 'a019:旅行', 'C')])),
 dict(from_='a020', st='word', cam='push', args=dict(fig='her', glow=0.8, words=[W('性格ではなく', 'a020'), W('「空気」が合っている', 'a021', True)])),
 dict(from_='a022', st='tabs', cam='drift', cut='black', args=dict(items=['価値観マッチ', 'MBTIの相性診断', 'プロフィールの条件'], rotAt='a022:プロフィール')),
 dict(from_='a022:実際に会った', st='word', cam='low', args=dict(words=[W('会った瞬間の「空気」', 'a022:実際に会った'), W('合わなければ終わり', 'a022:その瞬間', True)])),
 dict(from_='a023', st='duo', cam='close', cut='black', args=dict(hero=False, focus=[0.2, 2.2, 0], thought=dict(s='女の頭の中の本音', at='a023:リアル'))),
 dict(from_='a024', st='cafe', cam='orbitL', args=dict(talk=0.2, says=[D('最近、陶芸を始めたんです', 'a024:最近', 'C')])),
 dict(from_='a025', st='cafe', cam='orbitR', args=dict(talk=0.8, says=[D('陶芸かあ…', 'a026'), D('焼き物なら好きだよ', 'a026:焼き物')])),
 dict(from_='a027', st='duo', cam='close', args=dict(hero=False, focus=[0.2, 2.2, 0], thought=dict(s='必死に合わせてきて余裕がない', at='a028'))),
 dict(from_='a029', st='duo', cam='orbitL', args=dict(hero=False, focus=[0.2, 2.2, 0], thought=dict(s='自分の土俵に持っていきたいだけ', at='a029:自分の'))),
 dict(from_='a030', st='folder', cam='high', args=dict(shutAt='a030:都合', word=dict(s='恋愛対象外フォルダ', at='a030:恋愛'))),
 dict(from_='a031', st='cafe', cam='push', cut='black', args=dict(talk=0.6, says=[D('陶芸？意外だね', 'a032'), D('何がきっかけだったの？', 'a032:何が')], herGlowAt='a033')),
 dict(from_='a034', st='duo', cam='orbitR', args=dict(herGlowAt='a034', thought=dict(s='もっと話したい', at='a034:もっと'))),
 dict(from_='a035', st='word', cam='drift', args=dict(fig='her', glow=1.0, words=[W('何一つ', 'a035'), W('似ていないのに', 'a035:似て', True)])),
 dict(from_='a036', st='word', cam='push', cut='flash', args=dict(words=[W('似ているから合う', 'a036'), W('合ったから似ていると感じる', 'a037', True)])),
]
T = [
 dict(at='a038', to='a038', rows=[[['順番が', False]], [['完全に逆', True]]]),
 dict(at='a021', to='a021', rows=[[['合っているのは', False]], [['「空気」', True]]]),
 dict(at='a030:都合', to='a030', rows=[[['都合のいい', False]], [['女友達枠', True]]]),
 dict(at='a033', to='a033', rows=[[['たったこれだけ', True]]]),
]
T.sort(key=lambda x: 0)
dump(B, T, __file__)
