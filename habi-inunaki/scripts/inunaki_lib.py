"""犬鳴村・杉沢村判決：場面の割り付けを書くための小さな道具（inunaki_spec.py が使う）。"""
import json


def js(v):
    return json.dumps(v, ensure_ascii=False)


def P(pid, mv='in', crop=None):
    """写真。crop=(横%, 縦%, 倍率) で寄りの画"""
    return ('p', pid, mv, crop)


def A(jsx):
    """図解・アニメーション（JSXそのまま）"""
    return ('a', jsx)


def Q(src, text, note=None, tone='paper'):
    """書物・銘文の一文（縦書き）。「／」で行を分ける"""
    n = f' note={{{js(note)}}}' if note else ''
    t = f' tone="{tone}"' if tone != 'paper' else ''
    return A(f'<Quote src={{{js(src)}}} text={{{js(text)}}}{n}{t} />')


def SC(name, role, claim, year=None, side='left', hue=None):
    """研究者・人物（影絵＋名前＋唱えたこと）"""
    y = f' year={{{js(year)}}}' if year else ''
    s = ' side="right"' if side == 'right' else ''
    h = f' hue="{hue}"' if hue else ''
    return A(f'<Scholar name={{{js(name)}}} role={{{js(role)}}} claim={{{js(claim)}}}{y}{s}{h} />')


def Y(year, text, sub=None, frm=None):
    s = f' sub={{{js(sub)}}}' if sub else ''
    f = f' from={{{frm}}}' if frm is not None else ''
    return A(f'<YearMark year={{{year}}} text={{{js(text)}}}{s}{f} />')


def N(to, unit, cap, frm=0, dec=0, hue=None):
    f = f' from={{{frm}}}' if frm else ''
    d = f' decimals={{{dec}}}' if dec else ''
    h = f' hue="{hue}"' if hue else ''
    return A(f'<NumberShot to={{{to}}} unit={{{js(unit)}}} caption={{{js(cap)}}}{f}{d}{h} />')


def W(word, sub=None, vertical=False, hue=None):
    s = f' sub={{{js(sub)}}}' if sub else ''
    v = ' vertical' if vertical else ''
    h = f' hue="{hue}"' if hue else ''
    return A(f'<InkWord word={{{js(word)}}}{s}{v}{h} />')


def J(shot='court-think', framing='wide', v=None):
    """判決の説明の、判事のカット。v：そのカットに出す判決（なければ判決の言葉を出さない）"""
    return ('j', shot, framing, v)


def M(view, pins=(), lines=(), areas=(), focus=None, zoom=1.12):
    """実際の地形の地図。pins=[(地点キー, 名前, 大きいか)]、lines=[([地点キー...], 色, ラベル)]、areas=[(地点キー, 半径, ラベル)]"""
    ps = ', '.join(
        f'{{at: P.{k}, name: {js(n)}' + (', big: true' if len(p) > 2 and p[2] else '') + f', t: {12 + i * 14}}}'
        for i, p in enumerate(pins)
        for k, n in [p[:2]]
    )
    ls = ', '.join(
        '{pts: [' + ', '.join(f'P.{k}' for k in l[0]) + ']' + (f', color: {js(l[1])}' if len(l) > 1 and l[1] else '') + (f', label: {js(l[2])}' if len(l) > 2 else '') + f', t: {20 + i * 20}, arrow: true}}'
        for i, l in enumerate(lines)
    )
    ar = ', '.join(f'{{at: P.{a[0]}, r: {a[1]}' + (f', label: {js(a[2])}' if len(a) > 2 else '') + '}' for a in areas)
    out = f'<ReliefMap view="{view}"'
    if pins:
        out += f' pins={{[{ps}]}}'
    if lines:
        out += f' lines={{[{ls}]}}'
    if areas:
        out += f' areas={{[{ar}]}}'
    if focus:
        out += f' focus={{P.{focus}}}'
    if zoom != 1.12:
        out += f' zoom={{{zoom}}}'
    return A(out + ' />')


def _obj(d):
    parts = []
    for k, v in d.items():
        if isinstance(v, bool):
            parts.append(f'{k}: {"true" if v else "false"}')
        elif isinstance(v, (int, float)):
            parts.append(f'{k}: {v}')
        else:
            parts.append(f'{k}: {js(v)}')
    return '{' + ', '.join(parts) + '}'


def C(k, x, s=0.6, **kw):
    """場面のイラストの人物。kw: y, flip, pose, enter('left'|'right'|'fade'|'up'), at, gone, walk, rim, lit"""
    return {'k': k, 'x': x, 's': s, **kw}


def R(k, x, y, s=1, **kw):
    """場面のイラストの小道具。kw: at, v, flip, drift, front"""
    return {'k': k, 'x': x, 'y': y, 's': s, **kw}


def T(set_, cast=(), props=(), cam='push', focus=None, tint=None):
    """ナレーションの情景を描く場面のイラスト（ShotokuScenes の Tableau）"""
    out = f'<Tableau set="{set_}"'
    if cast:
        out += ' cast={[' + ', '.join(_obj(c) for c in cast) + ']}'
    if props:
        out += ' props={[' + ', '.join(_obj(p) for p in props) + ']}'
    if cam != 'push':
        out += f' cam="{cam}"'
    if focus:
        out += f' focus={{[{focus[0]}, {focus[1]}]}}'
    if tint:
        out += f' tint="{tint}"'
    return A(out + ' />')
