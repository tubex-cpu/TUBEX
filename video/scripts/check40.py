"""040 の場面の時刻・順番・強調テロップの重複を調べる：python3 scripts/check40.py [部分…]"""
import json,re,sys
from pathlib import Path
R=Path(__file__).resolve().parents[2]; ks=[int(x) for x in sys.argv[1:]] or [0,1,2,3,4,5,6,9,10,11,12,15,7,8,13,14]; seen={}
norm=lambda s:re.sub(r"[「」『』、。！？!?…\s（）“”\"・]",'',s)
for k in ks:
    d=json.load(open(R/f'episodes/rikutsu-040-osukan/video/part{k}_timeline.json')); L={l['id']:l for l in d['lines']}; s=open(R/f'video/src/rikutsu40/P{k}.tsx').read()
    def at(q):
        i,_,w=q.partition(':'); key=(f'{k:02d}{int(i):03d}' if i.isdigit() else i); l=L.get(key)
        if not l: print(k,'行なし',q); return 0
        if not w: return l['start']
        w=norm(w); S=[x for x in d['subs'] if x['start']>=l['start']-.06 and x['end']<=l['end']+.3]; full=''.join(norm(x['text']) for x in S); p=full.find(w)
        if p<0: print(k,'言葉なし',q,'|',full[:60]); return l['start']
        n=0
        for x in S:
            m=len(norm(x['text']))
            if p<n+m: return x['start']+(x['end']-x['start'])*(p-n)/m
            n+=m
    for q in set(re.findall(r"(?:at|end)\('([^']+)'\)",s))|set(re.findall(r"'(\d+:[^']+)'",s))-set(): at(q) if "' +" not in q else None
    tl,bt=s.split('beats: [',1)[0],s.split('beats: [',1)[1]
    B=[0 if q=='0' else at(q) for q in re.findall(r"^  \{at: '([^']+)'",bt,re.M)]
    for a,b in zip(B,B[1:]):
        if b-a<1.2: print(k,'短い場面',round(a,1),round(b-a,2))
        if b-a>9.5: print(k,'長い場面',round(a,1),round(b-a,1))
    T=sorted([(at(a),fx,float(h or 3)) for a,fx,h in re.findall(r"\{at: '([^']+)', fx: '(\w+)'.*?(?:hold: ([\d.]+))?\}",tl)])
    for i,(a,fx,h) in enumerate(T):
        if fx in seen: print(k,'テロップ重複',fx,seen[fx])
        seen[fx]=k
        if i+1<len(T) and a+h>T[i+1][0]: print(k,'テロップが重なる',fx,round(a,1))
        for b in B:
            if a+0.3<b<a+h-0.5 and h>1: pass
    print(f'P{k}: 場面{len(B)} テロップ{len(T)} 平均{d["duration"]/max(1,len(B)):.1f}秒')
