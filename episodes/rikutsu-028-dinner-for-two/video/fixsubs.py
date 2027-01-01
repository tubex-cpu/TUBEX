import json
F={3:[("と","して査定",-1),("の","か――",1),("ちょっと","した雑談",-4)],4:[("異性と","してのスイッチ",-1),("もら","ったから",3)],5:[("だからこそも","っとも",-1)],6:[("男性に","だけ起きる",2)]}
D='/home/user/TUBEX/episodes/rikutsu-028-dinner-for-two/video/'
for k,rs in F.items():
    p=f'{D}part{k}_timeline.json'; d=json.load(open(p)); S=d['subs']
    for e,st,n in rs:
        hit=[(a,b) for a,b in zip(S,S[1:]) if a['text'].endswith(e) and b['text'].startswith(st)]
        print(k,e,st,len(hit))
        for a,b in hit:
            r=(b['end']-b['start'])/len(b['text']) if n>0 else (a['end']-a['start'])/len(a['text'])
            if n>0: a['text']+=b['text'][:n]; b['text']=b['text'][n:]
            else: b['text']=a['text'][n:]+b['text']; a['text']=a['text'][:n]
            a['end']=round(a['end']+n*r,3); b['start']=round(b['start']+n*r,3); print('  ',a['text'],'|',b['text'])
    json.dump(d,open(p,'w'),ensure_ascii=False,indent=None if '\n' not in open(p).read(200) else 1)
