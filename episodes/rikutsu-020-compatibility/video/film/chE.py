"""結び：場面とテロップ"""
from _hdr import *
B = [
 dict(from_='chap', st='chap'),
 dict(from_='g001', st='word', cam='push', cut='black', args=dict(fig='hero', words=[W('相性は', 'g001'), W('出会うものではない', 'g001:出会う', True)])),
 dict(from_='g002', st='crowd', cam='wide', args=dict(burn=0.3, hero=True, heroPhone=1, word=dict(s='いつか運命の人に…', at='g002:いつか'))),
 dict(from_='g003', st='word', cam='low', args=dict(fig='hero', droop=0.8, glow=0.1, words=[W('運命の人を待つ男は', 'g003'), W('一生待つ', 'g003:一生', True)])),
 dict(from_='g004', st='duo', cam='orbitL', args=dict(herGlowAt='g004:なぜか', thought=dict(s='なぜか合う', at='g004:なぜか'))),
 dict(from_='g005', st='list', cam='pull', args=dict(items=[dict(n='1', s='返事のテンポ', at='g005'), dict(n='2', s='同時に笑う', at='g005:同時'), dict(n='3', s='嬉しい話', at='g005:嬉しい'), dict(n='4', s='気持ちを言葉に', at='g005:気持ち')])),
 dict(from_='g006', st='tabs', cam='drift', args=dict(items=['お金はかからない', '見た目も年齢も関係ない', '今日の会話から変えられる'])),
 dict(from_='g007', st='word', cam='push', cut='black', args=dict(fig='hero', glow=0.6, words=[W('相性が悪かったのではない', 'g007'), W('返し方を知らなかっただけ', 'g008', True)])),
 dict(from_='g009', st='tempo', args=dict(mode='fast', at='g009:彼女の', label='彼女の話のリズムに乗る')),
 dict(from_='g010', st='cafe', cam='orbitR', args=dict(talk=0.5, herGlowAt='g010:どうやって', says=[D('昇進決まったの！', 'g010', 'C'), D('どうやって決まったの？', 'g010:どうやって')])),
 dict(from_='g011', st='mirror', cam='orbitL', args=dict(litAt='g011', word=dict(s='「なぜか合う男」', at='g011:なぜか'))),
 dict(from_='g012', st='word', cam='push', cut='flash', args=dict(words=[W('恋にも欲にも', 'g012'), W('理屈がある', 'g012:理屈', True)])),
 dict(from_='g013', st='end', args=dict(endAt='g014')),
]
T = []
dump(B, T, __file__)
