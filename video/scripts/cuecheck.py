"""場面の合図の語が台本の字幕に実在するかを、書き出しの前に全部調べる（途中で止まるのを防ぐ）。
使い方: python3 video/scripts/cuecheck.py 040-osukan 40"""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; ep, n = sys.argv[1:3]; bad = tot = 0
norm = lambda s: re.sub(r'[「」『』、。！？!?…\s（）“”"・]', '', s)
for f in sorted((R / f'video/src/rikutsu{n}').glob('P[0-9]*.tsx'), key=lambda p: int(p.stem[1:])):
    k = int(f.stem[1:]); tl = R / f'episodes/rikutsu-{ep}/video/part{k}_timeline.json'
    if not tl.exists(): print('no timeline', k); continue
    D = json.load(open(tl)); L = {l['id']: l for l in D['lines']}; s = f.read_text()
    C = set(re.findall(r"'((?:\d+|[a-z]+\d*):[^']+)'", s)) | set(re.findall(r"\b(?:at|end)\('([^']+)'\)", s)) | set(re.findall(r"\bat: '([^']+)'", s)) | set(re.findall(r"\bto=?:? ?'(\d+[^']*)'", s))
    C |= set(re.findall(r'="(\d+(?::[^"]+)?)"', s)) - set(re.findall(r'(?:no|s|lab|clock)="(\d+(?::[^"]+)?)"', s))
    for m in re.finditer(r'\b(?:hide|judge|hud|gauge|guard|now|her|trip|five|quiz|take)\w*: (\[\[.*?\]\])', s):  # 計器の合図。[合図, 値] と [合図, 合図]
        for q in re.findall(r"\['([^']*)'(?:, '([^']*)')?", m[1]): C |= {x for x in q if x}
    for c in sorted(C):
        i, _, w = c.partition(':'); tot += 1
        if c == '0': continue
        l = L.get(f'{k:02d}{int(i):03d}' if i.isdigit() else i)
        if not l:
            if i.isdigit() or i in ('title', 'chap', 'end', 'tail') or i.startswith('end'): print(f'P{k} 行なし {c}'); bad += 1
            continue
        t = ''.join(norm(x['text']) for x in D['subs'] if x['start'] >= l['start'] - .06 and x['end'] <= l['end'] + .3)
        if w and norm(w) not in t: print(f'P{k} 語なし {c} ← {t[:60]}'); bad += 1
print(n, '調べた合図', tot, '見つからない', bad)
