import json
S = lambda s, at, who='M', **k: dict(s=s, at=at, who=who, **k)
R = lambda s, at, hot=False, **k: dict(s=s, at=at, hot=hot, **k)
I = lambda s, at, **k: dict(s=s, at=at, **k)
def dump(B, T, f, flare=None, end=False):
    B = [{('from' if k == 'from_' else k): v for k, v in b.items()} for b in B]
    json.dump({'beats': B, 'tels': T, 'flare': flare or [], 'end': end}, open(f.replace('.py', '.json'), 'w'), ensure_ascii=False, indent=0)
