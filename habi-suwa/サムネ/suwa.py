src=open('jgen5.py').read() if False else open('/home/user/TUBEX/habi-jomon/サムネ/jgen.py').read()
HEAD=src.split("HEAD='''")[1].split("'''")[0]
FIT=src.split("FIT='''")[1].split("'''")[0]
def grp(id,txt,kind,n):
    a,b=('b','w') if kind=='w' else ('rb','r')
    return f'<div id={id} data-n={n}><div class="L {a}"><span class=x>{txt}</span></div><div class="L {b}"><span class=x>{txt}</span></div></div>\n'
Q='<span class=q>？</span>'
for k,top in [('suwa1','いまだに正体不明'),('suwa1-orig','今だに正体不明')]:
    body=grp('top',top,'w',8)+grp('bot','何が祀られている'+Q,'r',9)
    open(k+'.html','w').write(HEAD.replace('BG','suwa-bg.jpg')+body+FIT+'</body></html>')
