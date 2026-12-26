"""全章を通して、同じ場面（同じ舞台）が2回目以降に出るとき、カメラの動き・照明の色・並べ方を変える。
社長 2026-12-18「全く同じカットは複数回使用しないでください」。chX.py → check.py のあとに実行する。
usage: python3 vary.py"""
import json
from pathlib import Path
H = Path(__file__).parent
ORDER = 'O1234E'
CAMS = ['push', 'orbitL', 'orbitR', 'low', 'high', 'drift', 'crane', 'pull', 'close', 'wide']
WIDE_ONLY = {'list', 'tabs', 'rank', 'signal', 'rules', 'lab', 'crowd', 'fan', 'chat', 'games', 'dopa'}   # 寄りすぎると見切れる舞台
TINTS = ['#ffcf9a', '#9fd8ff', '#ffb3c7', '#c9b3ff', '#ffe08a', '#a8ffd8', '#ffa98a']
seen = {}   # st → [(cam, tint)]
for P in ORDER:
    f = H / f'ch{P}.json'; d = json.load(open(f, encoding='utf-8'))
    for b in d['beats']:
        st = b['st']
        if st in ('chap', 'end', 'title', 'tempo', 'chat'): continue
        b.pop('var', None)
        if '_cam0' in b: b['cam'] = b['_cam0']
        else: b['_cam0'] = b.get('cam')
        a = b.setdefault('args', {})
        if '_tint0' in a:
            a['tint'] = a['_tint0']
            if a['tint'] is None: a.pop('tint')
        else: a['_tint0'] = a.get('tint')
        prev = seen.setdefault(st, [])
        n = len(prev)
        if n:
            b['var'] = n
            used = [c for c, _ in prev]
            pool = [c for c in CAMS if not (st in WIDE_ONLY and c in ('close', 'wide'))]
            if st == 'list' and len(a.get('items', [])) > 4: pool = [c for c in pool if c != 'push']
            if st == 'phone': pool = ['push', 'orbitL', 'orbitR', 'drift', 'pull']   # スマホと文字が重ならない向きだけ
            fresh = [c for c in pool if c not in used] or [c for c in pool if c != used[-1]]
            b['cam'] = fresh[n % len(fresh)]
            if a.get('_tint0') is None:
                a['tint'] = TINTS[n % len(TINTS)]
        prev.append((b.get('cam'), a.get('tint')))
    json.dump(d, open(f, 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in seen.items()})
