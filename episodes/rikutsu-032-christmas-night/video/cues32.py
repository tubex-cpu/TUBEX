"""効果音は最小限：章の扉のベルと、LINE が届く場面の小さな通知音だけ（静かめ）"""
MSG = ['急だけど、明日の夜', '今日って何してる', '駅前のツリー', '「今日、寒かったね', 'ケーキ食べすぎました', '「この前はありがとう']
def cues(k, L, put, kw, glow, swell, tick):
    if 'chap' in L: put(glow(784.0), L['chap']['start'] + 0.4, 0.28); put(glow(1174.7), L['chap']['start'] + 0.75, 0.16)
    for l in L.values():
        if any(m in l['text'] for m in MSG): put(glow(1318.5, 1.2), max(0, l['start'] - 0.35), 0.16)
