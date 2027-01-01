# 027: 文字・数字・時計が上下の黒帯や画面の端で切れない距離まで、カメラの距離 d を広げる（縮めない）
import re,glob,sys
K=dict(push=.84,pull=.8,orbitL=1,orbitR=1,low=.9,high=.8,drift=.94,driftR=.94,close=.67,wide=1.18,crane=.86,dolly=.9)
D='/home/user/TUBEX/video/src/rikutsu27/'; W='--write' in sys.argv
num=lambda s: float(re.match(r'\s*(-?[\d.]+)\s*$',s)[1])
for k in range(17):
    f=f'{D}P{k}.tsx'; out=[]
    for l in open(f).read().split('\n'):
        m=re.match(r"  \{at: '([^']*)', k: '(\w+)'",l); fm=re.search(r'\bf: \[([^\]]*)\]',l); dm=re.search(r'\bd: ([\d.]+)',l)
        if not(m and fm and m[2] in K and 'path:' not in l): out.append(l); continue
        d=float(dm[1]) if dm else 5; fx,fy,fz=[num(x) for x in fm[1].split(',')]; need=0; why=''
        for tag,body in re.findall(r'<(Tx|Cnt|Plate)\b(.*?)/>',l):
            p=re.search(r'p=\{\[([^\]]*)\]\}',body)
            if not p: continue
            try: x,y,z=[num(q) for q in p[1].split(',')]
            except Exception: continue
            h=float((re.search(r'\bh=\{([\d.]+)\}',body) or [0,.4])[1]); s=float((re.search(r'\bs=\{([\d.]+)\}',body) or [0,1])[1]); t=(re.search(r's="([^"]*)"',body) or [0,''])[1]
            w=len(t)*h/2+(h*.5 if tag=='Plate' else 0) if tag in('Tx','Plate') else 1.3*h if tag=='Cnt' else 1.15*s; v=h*.62 if tag in('Tx','Cnt','Plate') else 1.15*s
            q=max((abs(y-fy)+v+.06)/.2708,(abs(x-fx)+w)/.60)/(1.1*K[m[2]])+max(0,z-fz)/(1.1*K[m[2]])
            if q>need: need,why=q,(tag,t,y)
        n=min(round(need+.05,1),7.6)
        if n>d+.15:
            print(k,m[1],m[2],d,'→',n,why)
            l=l.replace(dm[0],f'd: {n}',1) if dm else l
        out.append(l)
    if W: open(f,'w').write('\n'.join(out))
