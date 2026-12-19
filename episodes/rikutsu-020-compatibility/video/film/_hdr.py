import json, sys
W = lambda s, at, key=False: {'s': s, 'at': at} | ({'key': True} if key else {})
D = lambda s, at, who='L', to=None: {k: v for k, v in dict(s=s, at=at, who=who, to=to).items() if v is not None}
def dump(B, T, f):
    out = {'head': '', 'beats': [{('from' if k == 'from_' else k): v for k, v in b.items()} for b in B], 'tels': T}
    json.dump(out, open(f.replace('.py', '.json'), 'w'), ensure_ascii=False, indent=0)
