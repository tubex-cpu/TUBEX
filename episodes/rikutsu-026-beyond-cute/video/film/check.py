"""場面の JSON の時刻指定（'id' / 'id:語'）が台本の時間割に全部あるか確かめ、章題（head）を入れる。
usage: python3 check.py 1   （ch1.json と ../part1_timeline.json）"""
import json, re, sys
from pathlib import Path
P = sys.argv[1]; H = Path(__file__).parent
d = json.load(open(H / f'ch{P}.json', encoding='utf-8'))
tl = json.load(open(H.parent / f'part{P}_timeline.json', encoding='utf-8'))
L = {l['id']: l for l in tl['lines']}
bad = []
def chk(v, where):
    if isinstance(v, str) and re.match(r'^(chap|[a-g]\d{2,3}[a-f]?)(:|$)', v):
        i, _, w = v.partition(':')
        if i not in L: bad.append(f'{where}: no line {i}')
        elif w and w not in L[i]['text']: bad.append(f'{where}: "{w}" not in {i}「{L[i]["text"][:40]}」')
    elif isinstance(v, dict):
        for k, x in v.items():
            if k in ('at', 'to', 'from', 'sync', 'sugar', 'turnAt', 'greyAt', 'herGlowAt', 'burnAt', 'shutAt', 'openAt', 'seatAt', 'fallAt', 'litAt', 'herSeat', 'crazyAt', 'scrambleAt', 'rotAt') or isinstance(x, (dict, list)):
                chk(x, where)
    elif isinstance(v, list):
        for x in v: chk(x, where)
for i, b in enumerate(d['beats']): chk(b, f'beat{i}({b["from"]})')
for i, t in enumerate(d['tels']): chk(t, f'tel{i}')
# 場面の順が時刻順か
prev = -1
for b in d['beats'][1:]:
    i = b['from'].split(':')[0]
    if i in L:
        s = L[i]['start']
        if s < prev: bad.append(f'order: {b["from"]}')
        prev = s
script = (H.parents[1] / '03_script_narration.txt').read_text(encoding='utf-8').split('\n')
heads = [s for s in script if re.match(r'^(序章|第\d章|終章) ', s)]
k = {'1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, 'E': 7}.get(P)
if k: d['head'] = heads[k]
json.dump(d, open(H / f'ch{P}.json', 'w'), ensure_ascii=False, indent=0)
print('\n'.join(bad) if bad else f'ch{P} OK  beats={len(d["beats"])} tels={len(d["tels"])} dur={tl["duration"]:.0f}s head={d.get("head")}')
