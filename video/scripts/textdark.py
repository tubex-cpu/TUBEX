"""提出前の明るさ点検：python3 textdark.py <mp4> <タイムライン> <映像ソースの番号>
1) 下の字幕＝全部の字幕を10コマ/秒で見る  2) 強調テロップ・題字＝出ている間の画面中央の明るさ（最も明るい2%）を見る
暗い所の時刻を出す。0件になるまで提出しない（docs/動画の演出ルール.md「提出前の明るさ点検」）"""
import json,re,subprocess,sys,numpy as np
from pathlib import Path
R=Path('/home/user/TUBEX'); f,ep,n=sys.argv[1:4]; order=[int(x) for x in sys.argv[4].split(',')]
norm=lambda s:re.sub(r"[「」『』、。！？!?…\s（）“”\"・【】]",'',s)
def grab(vf,w,h,fps): 
    r=subprocess.run(['ffmpeg','-v','error','-threads','2','-i',f,'-vf',vf+f',fps={fps},scale={w}:{h}:flags=area,format=gray','-f','rawvideo','-'],capture_output=True).stdout; return np.frombuffer(r,np.uint8).reshape(-1,h,w)
a=grab('crop=1920:128:0:948',480,32,10); b=np.percentile(a.reshape(len(a),-1),99.3,axis=1)
c=grab('crop=1700:640:110:230',340,128,5); q=np.percentile(c.reshape(len(c),-1),98,axis=1)
off=0; ns=nt=0; bad=[]
for k in order:
    d=json.load(open(R/f'episodes/{ep}/video/part{k}_timeline.json')); L={l['id']:l for l in d['lines']}
    for s in d['subs']:
        ns+=1; v=b[int((s['start']+off)*10)+1:int((s['end']+off)*10)]
        if len(v) and (np.median(v)<170 or (v<150).sum()>=2): bad.append(('字幕',round(s['start']+off,1),int(v.min()),s['text'][:18]))
    src=open(R/f'video/src/rikutsu{n}/P{k}.tsx').read().split('beats: [')[0]
    for i,w,fx,h in re.findall(r"\{at: '(\w+):?([^']*)', fx: '(\w+)'.*?hold: ([\d.]+)",src):
        l=L.get(f'{k:02d}{int(i):03d}' if i.isdigit() else i); t=l['start']; w=norm(w); 
        if w:
            m=0; X=[x for x in d['subs'] if x['start']>=l['start']-.06 and x['end']<=l['end']+.3]; p=''.join(norm(x['text']) for x in X).find(w)
            for x in X:
                g=len(norm(x['text']))
                if p<m+g: t=x['start']+(x['end']-x['start'])*(p-m)/g; break
                m+=g
        nt+=1; v=q[int((t+off+0.8)*5):int((t+off+float(h)-0.25)*5)]
        if len(v) and v.min()<140: bad.append(('テロップ',round(t+off,1),int(v.min()),fx))
    off+=-(-d['duration']*30//1)/30
print('字幕',ns,'テロップ',nt,'暗い',len(bad)); print(*bad[:40],sep='\n')
