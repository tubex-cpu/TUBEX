"""効果音は最小限：章の扉と型の札のベル、LINE の文面が出る所の小さな通知音だけ（静かめ）"""
def cues(k, L, put, kw, glow, swell, tick):
    for i, l in L.items():
        if i == 'chap' or i.startswith('sec'): put(glow(784.0), l['start'] + 0.3, 0.26); put(glow(1174.7), l['start'] + 0.6, 0.15)
        x = l['text']
        if x.startswith('「メリークリスマス') or x.startswith('「街がカップル') or x.startswith('「チキンも') or x.startswith('「お疲れ様です。') or x.startswith('「あけまして') or x.startswith('「そっか') or x.startswith('「そうなんですね'):
            put(glow(1318.5, 1.2), max(0, l['start'] - 0.35), 0.15)
