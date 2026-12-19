"""時刻指定（'id' / 'id:語'）が時間割に全部あるか確かめる。usage: python3 check.py 1"""
import json, re, sys
from pathlib import Path
P = sys.argv[1]; H = Path(__file__).parent
d = json.load(open(H / f'ch{P}.json', encoding='utf-8'))
L = {l['id']: l for l in json.load(open(H.parent / f'part{P}_timeline.json', encoding='utf-8'))['lines']}
bad = []
def chk(v, w):
    if isinstance(v, str) and re.match(r'^(chap|title|[a-go]\d{2,3})(:|$)', v):
        i, _, x = v.partition(':')
        if i not in L: bad.append(f'{w}: no {i}')
        elif x and x not in L[i]['text']: bad.append(f'{w}: "{x}" not in {i}「{L[i]["text"][:40]}」')
    elif isinstance(v, dict):
        for k, y in v.items():
            if k not in ('s', 'title', 'label', 'place', 'text', 'tag', 'rows') or isinstance(y, (dict, list)): chk(y, w)
    elif isinstance(v, list):
        for y in v: chk(y, w)
for i, b in enumerate(d['beats']): chk(b, f'beat{i}({b["from"]})')
for i, t in enumerate(d['tels']): chk({'at': t['at'], 'to': t.get('to')}, f'tel{i}')
prev = -1
for b in d['beats']:
    i = b['from'].split(':')[0]; s = L[i]['start'] if i in L else -1
    if s < prev: bad.append(f'order {b["from"]}')
    prev = s
print('\n'.join(bad) if bad else f'ch{P} OK beats={len(d["beats"])}')
