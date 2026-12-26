"""第4章：場面とテロップ"""
from _hdr import *
S3 = lambda cur: dict(title='明日から使える3つの返し方', items=[dict(n='場面1', s='共通点や違い', at='d007'), dict(n='場面2', s='嬉しい報告', at='d013' if cur >= 2 else 'd007'), dict(n='場面3', s='愚痴や本音', at='d020' if cur >= 3 else 'd007')])
B = [
 dict(from_='chap', st='chap'),
 dict(from_='d001', st='list', cam='pull', cut='black', args=dict(title='明日から使える3つの返し方', items=[dict(n='場面1', s='？', at='d001'), dict(n='場面2', s='？', at='d001:3つ'), dict(n='場面3', s='？', at='d001:絞って')])),
 dict(from_='d002', st='word', cam='push', args=dict(fig='hero', words=[W('なぜ男は', 'd002'), W('共通点に逃げるのか', 'd002:共通点', True)])),
 dict(from_='d003', st='scale', cam='orbitL', args=dict(stuck='安全', word=dict(s='傷つかない代わりに心も動かない', at='d003:傷つかない'))),
 dict(from_='d004', st='chat', args=dict(panels=[dict(title='マッチングアプリ', name='彼女', msgs=[
   dict(s='趣味合いますね', side='R', at='d004:趣味'), dict(s='そうですね', side='L', at='d004:趣味'), dict(s='休日の過ごし方似てますね', side='R', at='d004:休日'), dict(s='はい', side='L', at='d004:確認')])], word=dict(s='ただの採用面接', at='d004:採用'))),
 dict(from_='d005', st='duo', cam='orbitR', args=dict(heroQ='grey', droop=0.3, says=[D('ご趣味は？', 'd005:面接官')], thought=None)),
 dict(from_='d006', st='word', cam='close', cut='black', args=dict(fig='hero', glow=0.7, words=[W('今日から', 'd006'), W('面接官をやめる', 'd006:面接官', True)])),
 dict(from_='d007', st='list', cam='push', cut='flash', args=S3(1)),
 dict(from_='d008', st='cafe', cam='orbitL', args=dict(talk=0.7, says=[D('俺もそのバンド好き！', 'd008:俺も'), D('やったことないけど興味はあるよ', 'd008:やったこと')])),
 dict(from_='d009', st='cafe', cam='orbitR', args=dict(talk=0.5, herGlowAt='d010', says=[D('え、どの曲でハマったの？', 'd010')])),
 dict(from_='d010:彼女の感情', st='word', cam='drift', args=dict(fig='her', glow=0.8, words=[W('彼女の感情の', 'd010:彼女の感情'), W('入り口に潜る', 'd010:入り口', True)])),
 dict(from_='d011', st='cafe', cam='push', args=dict(talk=0.6, herGlowAt='d011:一番', says=[D('俺は全然知らない世界だな', 'd011:俺は'), D('一番面白いところって何？', 'd011:一番')])),
 dict(from_='d012', st='word', cam='low', args=dict(words=[W('面接が', 'd012'), W('「楽しい会話」に変わる', 'd012:楽しい', True)])),
 dict(from_='d013', st='list', cam='orbitL', cut='flash', args=S3(2)),
 dict(from_='d014', st='cafe', cam='drift', args=dict(talk=0.6, says=[D('すごいね', 'd014:すごい'), D('これから大変になるよ', 'd014:これから')])),
 dict(from_='d015', st='cafe', cam='orbitR', args=dict(talk=0.6, herGlowAt='d016', says=[D('え、マジで？', 'd016'), D('どうやって決まったの？', 'd016:どうやって'), D('ずっと行きたがってたもんね', 'd017'), D('何食べるの？', 'd017:何食べる')])),
 dict(from_='d018', st='duo', cam='push', args=dict(herGlowAt='d018', says=[D('それでね、', 'd018:もう一度', 'C'), D('実はね、', 'd018:語らせ', 'C')])),
 dict(from_='d019', st='word', cam='close', args=dict(fig='her', glow=1.0, words=[W('嬉しい話を2回話させた男を', 'd019'), W('女は絶対に忘れない', 'd019:女は', True)])),
 dict(from_='d020', st='list', cam='pull', cut='flash', args=S3(3)),
 dict(from_='d021', st='cafe', cam='orbitL', args=dict(talk=0.8, says=[D('分かる分かる', 'd021:分かる'), D('俺も昔さ〜', 'd021:俺も')])),
 dict(from_='d022', st='cafe', cam='orbitR', args=dict(talk=0.5, herGlowAt='d023', says=[D('それは悔しかったね', 'd023'), D('ずっと頑張ってたもんね', 'd023:ずっと')])),
 dict(from_='d023:出来事', st='word', cam='drift', args=dict(words=[W('出来事ではなく', 'd023:出来事'), W('気持ちに名前をつける', 'd023:気持ち', True)])),
 dict(from_='d024', st='cafe', cam='push', args=dict(talk=0.6, herGlowAt='d024:認めて', says=[D('悔しいっていうより', 'd024:悔しい'), D('認めてほしかったんじゃない？', 'd024:認めて')])),
 dict(from_='d025', st='mirror', cam='orbitL', args=dict(litAt='d025:ほかの', word=dict(s='私を分かってくれる人', at='d025:私を'))),
]
T = [
 dict(at='d005', to='d005', rows=[[['面接官に', False]], [['抱かれたい女はいない', True]]]),
 dict(at='d012', to='d012', rows=[[['面接が', False]], [['楽しい会話に変わる', True]]]),
 dict(at='d019', to='d019', rows=[[['2回話させた男を', False]], [['女は忘れない', True]]]),
]
dump(B, T, __file__)
