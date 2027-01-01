"""「もしも富士山が噴火したら」用の部品。南海トラフの動画の部品とカット（nk.py・ns1〜ns4.py）の上に足す。
- 灰：降る灰 ashfall()、積もった灰の色 ashify()（材質をまとめて灰色へ寄せる）、灰の空 ash_sky()、舞い上がる灰 ash_gust()
- 富士山 fuji()（裾の広い山・雪・宝永火口）、噴火 eruption()（白い雲のような噴煙が湧き上がり、柱になる）
- 関東の地図（模式）kanto_map()：land.geojson から描く。灰の帯 map_plume()、酒匂川の線
- 電車（山手線のような通勤電車、社名・ロゴなし）commuter()、高架、踏切、首都高の高架、救急車、ライトをつけた車
- 電柱の白い器具（碍子）と火花、発電所、灰の袋・青いシートの山、掃除車・重機
- 江戸の町・小田原の城・小判・むしろ旗（回想は和紙の色 tint_all('washi')）
方針：遺体・犠牲者・けが人は描かない。燃える建物は出さない。実在の社名・ロゴは出さない（路線名・道路名・地名だけ）。
"""
import os, sys, math, random
NK = '/home/user/TUBEX/pilots/moshimo-nankai/video'
if NK not in sys.path:
    sys.path.insert(0, NK)
from ns4 import *
from nk import _obj, _font, _save_atomic
import bmesh

FTEX = ASSETS + '/fuji'
os.makedirs(FTEX, exist_ok=True)

ASH = hexc('#a19c93')
ASH_LIGHT = hexc('#c9c4ba')
ASH_DARK = hexc('#6f6a63')
MUD = hexc('#6b6257')


# ======================================================================
# 灰
# ======================================================================
def ashify(amt=0.5, c=ASH, keep=()):
    """場面の材質（mat() で作った色）をまとめて灰色へ寄せる。光る物（gmat：街灯・火花・画面）は変えない"""
    for m in bpy.data.materials:
        if not m.name.startswith('(') or m.name in keep:
            continue
        d = m.diffuse_color
        l = 0.3 * d[0] + 0.59 * d[1] + 0.11 * d[2]
        t = (c[0] * (0.55 + 0.6 * l), c[1] * (0.55 + 0.6 * l), c[2] * (0.55 + 0.6 * l))
        m.diffuse_color = (d[0] * (1 - amt) + t[0] * amt, d[1] * (1 - amt) + t[1] * amt, d[2] * (1 - amt) + t[2] * amt, d[3])


_DIM = {}


def dim_all(k):
    """場面の物（mat() の色）をまとめて暗くする。光る物（gmat）はそのまま"""
    for m in bpy.data.materials:
        if m.name.startswith('('):
            d = m.diffuse_color
            m.diffuse_color = (d[0] * k, d[1] * k, d[2] * k, d[3])


def dim_keys(keys):
    """keys=[(f, k), ...]：物の暗さを時間で変える（材質の色にキーを打つ）"""
    for m in bpy.data.materials:
        if m.name.startswith('('):
            d0 = tuple(m.diffuse_color)
            for f, k in keys:
                m.diffuse_color = (d0[0] * k, d0[1] * k, d0[2] * k, d0[3]); m.keyframe_insert('diffuse_color', frame=f)


def NB(amb='city', **kw):
    """カットの最後に呼ぶ：暗さ（ash_sky / darken で予約したもの）を、人も含めた全部の物にかけてから音のメタを返す"""
    if _DIM.get('keys'):
        dim_keys(_DIM['keys'])
    elif _DIM.get('k') is not None and _DIM['k'] < 0.999:
        dim_all(_DIM['k'])
    _DIM.clear()
    return MB(amb, **kw)


def ash_sky(dark=0.0, exp=None, f=None):
    """灰の空：dark=0（灰色にかすむ昼）〜1（夜のような暗さ）。物の暗さはカットの最後（NB）でかける"""
    a = (0.62, 0.6, 0.56); b = (0.07, 0.065, 0.06)
    c = tuple(a[i] * (1 - dark) + b[i] * dark for i in range(3))
    s = bpy.context.scene
    if f is None:
        sky(c)
        s.view_settings.exposure = exp if exp is not None else 0.45 - 0.35 * dark
        _DIM['k'] = 1.0 - 0.85 * dark
        _DIM.pop('keys', None)
    else:
        sky_keys([(f, c)])
    return c


def darken(n, f0, f1, d0=0.0, d1=0.85, e0=0.45, e1=-0.15, blue=True):
    """f0〜f1 で空がみるみる暗くなる（blue=True なら青空から）"""
    a = (0.55, 0.68, 0.84) if blue else (0.62, 0.6, 0.56); b = (0.07, 0.065, 0.06)
    def col(d):
        return tuple(a[i] * (1 - d) + b[i] * d for i in range(3))
    sky_keys([(1, col(d0)), (max(2, f0), col(d0)), (max(3, f1), col(d1))])
    exposure_keys([(1, e0), (max(2, f0), e0), (max(3, f1), max(e1, e0 - 0.35 * (d1 - d0)))])
    _DIM['keys'] = [(1, 1.0 - 0.85 * d0), (max(2, f0), 1.0 - 0.85 * d0), (max(3, f1), 1.0 - 0.85 * d1)]


def ashfall(n, xr, yr, z0=0.0, top=16.0, k=1400, r=0.035, period=150, c=ASH_LIGHT, seed=3, drift=(0.0, 0.0), f0=None):
    """降る灰：粉雪のように、ゆっくり降る小さな粒（2層をずらしてくり返す）。drift で風に流す"""
    rnd = random.Random(seed)
    out = []
    for layer in range(2):
        items = [(rnd.uniform(*xr), rnd.uniform(*yr), z0 + rnd.uniform(0, top * 2), r * rnd.uniform(0.6, 1.4)) for _ in range(k // 2)]
        o = msph(items, c, f'ashf{layer}', sub=0)
        o.data.materials.clear(); o.data.materials.append(gmat(c, 1.0, 'ashfm'))
        ph = layer * period // 2
        for f in range(1, n + period + 2, period):
            ff = f - ph
            o.location = (0, 0, 0); o.keyframe_insert('location', frame=max(1, ff))
            o.location = (drift[0] * period / FPS, drift[1] * period / FPS, -top); o.keyframe_insert('location', frame=ff + period - 1)
        linear(o, 'location')
        if f0 is not None:
            appear(o, f0, grow=2)
        out.append(o)
    return out


def ash_gust(n, center, f0=1, k=10, r=(1.5, 4.0), c=hexc('#cfc9be'), a=0.35, rise=2.0, seed=4, life=60, every=None, drift=(4.0, 0.0)):
    """舞い上がる灰（車が通るたび・風が吹くたび）：半透明の灰色の煙"""
    rnd = random.Random(seed)
    out = []
    starts = [f0 + i * (every or 0) for i in range(k)] if every else [f0 + rnd.randint(0, 20) for _ in range(k)]
    for i, st in enumerate(starts):
        if st > n:
            break
        o = ball((center[0] + rnd.uniform(-2, 2), center[1] + rnd.uniform(-2, 2), center[2]), 1.0, c, a=a, seg=10, name='gust')
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=max(1, st))
        rr = rnd.uniform(*r)
        o.scale = (rr, rr, rr * 0.6); o.keyframe_insert('scale', frame=st + life // 2)
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=st + life)
        o.keyframe_insert('location', frame=max(1, st))
        o.location = (o.location.x + drift[0] * life / FPS, o.location.y + drift[1] * life / FPS, o.location.z + rise)
        o.keyframe_insert('location', frame=st + life)
        out.append(o)
    return out


def ash_blanket(xr, yr, z=0.05, c=ASH, name='ashb'):
    """積もった灰の層（地面をおおう灰色の板）"""
    return box(((xr[0] + xr[1]) / 2, (yr[0] + yr[1]) / 2, z / 2), (xr[1] - xr[0], yr[1] - yr[0], max(0.02, z)), c, name=name)


def street_lamps(xs, y, h=7.0, f_on=None, side=1):
    """街灯の列。f_on のフレームで、ひとりでに点く"""
    mbox([(x, y, h / 2, 0.2, 0.2, h) for x in xs], hexc('#5a5e64'), 'slpole')
    mbox([(x, y - side * 0.8, h, 1.6, 0.15, 0.15) for x in xs], hexc('#5a5e64'), 'slarm')
    L = msph([(x, y - side * 1.5, h - 0.2, 0.35) for x in xs], (1.0, 0.86, 0.55), 'slamp', sub=1)
    L.data.materials.clear(); L.data.materials.append(gmat((1.0, 0.86, 0.55), 1.0, 'slampg'))
    if f_on is not None:
        appear(L, f_on, grow=2)
    return L


def lit_car(loc, rot_z=0.0, c=None, head=True, tail=True, name='lcar'):
    """ライトをつけた車（前は -y）"""
    r = car_s(loc, rot_z=rot_z, c=c, name=name)
    if head:
        for sx in (-0.6, 0.6):
            ball((sx, -2.17, 0.75), 0.13, (1.0, 0.97, 0.85), seg=8, parent=r, name='hl')
    if tail:
        for sx in (-0.65, 0.65):
            ball((sx, 2.17, 0.8), 0.11, (1.0, 0.12, 0.08), seg=8, parent=r, name='tl')
    return r


def drive(o, n, d, axis=1, f0=1):
    """o を n フレームで d だけ進める（等速）"""
    o.keyframe_insert('location', frame=f0)
    p = list(o.location); p[axis] += d; o.location = p
    o.keyframe_insert('location', frame=n)
    linear(o, 'location')


def mask_on(p, goggles=False):
    h = O[p['head']]
    link(box((0, -0.115, -0.03), (0.17, 0.05, 0.1), hexc('#f2f2ee')), h)
    if goggles:
        link(box((0, -0.12, 0.04), (0.2, 0.05, 0.06), hexc('#3a4a5a')), h)
    return p


def umbrella_on(p, c=None, rnd=None):
    rnd = rnd or RK
    c = c or rnd.choice([hexc('#2a2e36'), hexc('#3d5a80'), hexc('#e8e8e4'), hexc('#7a2e3a'), hexc('#4a6b4a')])
    rig = O[p['rig']]
    link(cyl((0.18, -0.1, 1.85), 0.015, 0.8, hexc('#3a3a3a')), rig)
    link(cone((0.18, -0.1, 2.28), 0.62, 0.28, c, verts=10), rig)
    return p


def hanky(p, k=1):
    """ハンカチで口を押さえる（片腕を顔へ）"""
    j = arm_to(p, k, (0.0, -0.18, 1.55))
    link(box((0, 0, -0.6), (0.14, 0.06, 0.12), hexc('#f2f2ee')), j)
    return j


def rub_eyes(p, n, k=0, period=20):
    """目をこする（腕を顔の前で小さく動かす）"""
    j = O[p['arms'][k]]
    for f in range(1, n + period, period // 2):
        u = (f // (period // 2)) % 2
        j.rotation_euler = (-2.5 - 0.15 * u, 0, (0.35 if k else -0.35) + 0.1 * u); j.keyframe_insert('rotation_euler', frame=f)
    arms = list(p['arms']); arms.remove(j.name); p['arms'] = arms


def ash_people(people, amt=0.45):
    """人の肩と髪に灰（頭と体の上に薄い灰色の層）"""
    for p in people:
        h = O[p['head']]
        link(sphere((0, 0.02, 0.09), 0.12, hexc('#d6d2ca'), scale=(0.95, 1.0, 0.5), seg=10), h)


# ======================================================================
# 富士山と噴火
# ======================================================================
def fuji(loc=(0, 0, 0), R=600.0, H=330.0, body=hexc('#4f5b6c'), snow=True, snow_c=hexc('#eef2f6'), crater=False, rings=36, segs=72, name='fuji'):
    """裾の広い山（反りのある円すい）。雪は山頂から 0.3R ほど（ぎざぎざ）。crater=True で東南の斜面に宝永火口"""
    x0, y0, z0 = loc
    def zf(r):
        u = min(1.0, r / R)
        return H * (1 - u) ** 1.75
    bm = bmesh.new()
    vs = []
    r_top = R * 0.045
    radii = [r_top + (R - r_top) * (i / rings) ** 1.3 for i in range(rings + 1)]
    for i, r in enumerate(radii):
        row = []
        for k in range(segs):
            a = 2 * math.pi * k / segs
            z = zf(r) if i > 0 else zf(r_top) - H * 0.012
            row.append(bm.verts.new((x0 + r * math.cos(a), y0 + r * math.sin(a), z0 + z)))
        vs.append(row)
    for i in range(rings):
        for k in range(segs):
            k2 = (k + 1) % segs
            bm.faces.new((vs[i][k], vs[i + 1][k], vs[i + 1][k2], vs[i][k2]))
    bm.faces.new(list(reversed(vs[0])))
    o = _obj(bm, body, name)
    out = {'body': o, 'top': (x0, y0, z0 + zf(r_top)), 'zf': zf}
    if snow:
        bm = bmesh.new()
        rs = 18
        rows = []
        for i in range(rs + 1):
            row = []
            for k in range(segs):
                a = 2 * math.pi * k / segs
                lim = R * 0.27 * (1 + 0.16 * math.sin(5 * a) + 0.1 * math.sin(13 * a + 1) + 0.06 * math.sin(29 * a))
                r = r_top + (lim - r_top) * i / rs
                row.append(bm.verts.new((x0 + r * math.cos(a), y0 + r * math.sin(a), z0 + zf(r) + H * 0.004)))
            rows.append(row)
        for i in range(rs):
            for k in range(segs):
                k2 = (k + 1) % segs
                bm.faces.new((rows[i][k], rows[i + 1][k], rows[i + 1][k2], rows[i][k2]))
        out['snow'] = _obj(bm, snow_c, name + '_snow')
    if crater:
        a = -math.pi / 4  # 東南
        r = R * 0.33
        cx, cy = x0 + r * math.cos(a), y0 + r * math.sin(a)
        cz = z0 + zf(r)
        c = sphere((cx, cy, cz + H * 0.004), 1.0, hexc('#2e2a28'), seg=24, name='hoei')
        c.scale = (R * 0.09, R * 0.06, H * 0.02); c.rotation_euler = (0.45 * math.sin(a), -0.45 * math.cos(a), a)
        out['crater'] = (cx, cy, cz)
    return out


def flank_point(F, R, H, r_frac=0.35, ang=-math.pi / 4, loc=(0, 0, 0)):
    """斜面の一点（中腹）"""
    r = R * r_frac
    return (loc[0] + r * math.cos(ang), loc[1] + r * math.sin(ang), loc[2] + F['zf'](r))


def eruption(n, src, f0=1, H=330.0, k=150, white=True, rise=None, drift=None, period=None, seed=3, r0=None, r1=None, dark=False, grow=None):
    """噴火：中腹から白い雲のようなものが湧き上がり、見る間にふくらみ、柱になって上へ伸び続ける。
    球を柱の形に重ね、下から順に現れる（grow フレームで上まで）。現れた球はゆっくり波打つ"""
    rnd = random.Random(seed)
    rise = rise or H * 3.2
    drift = drift or (H * 0.5, 0.0)
    grow = grow or 150
    r0 = r0 or H * 0.06; r1 = r1 or H * 0.42
    if dark:
        pal = [hexc('#4a4642'), hexc('#5a5652'), hexc('#3e3a36'), hexc('#6a6662')]
    elif white:
        pal = [hexc('#f2f0ec'), hexc('#e2e0dc'), hexc('#d4d2ce'), hexc('#c8c6c2')]
    else:
        pal = [hexc('#8a8682'), hexc('#9a9692'), hexc('#7a7672'), hexc('#aaa6a2')]
    mats = [gmat(c, 1.0, 'puffm') for c in pal]
    out = []
    for i in range(k):
        u = (i / (k - 1)) ** 0.85
        r = (r0 + (r1 - r0) * u ** 0.75) * rnd.uniform(0.75, 1.2)
        if u > 0.88:
            r *= 1.35
        ox = drift[0] * u ** 2 + rnd.uniform(-1, 1) * r * 0.55
        oy = drift[1] * u ** 2 + rnd.uniform(-1, 1) * r * 0.55
        loc = (src[0] + ox, src[1] + oy, src[2] + rise * u + rnd.uniform(-0.3, 0.3) * r)
        o = sphere(loc, 1.0, (1, 1, 1), seg=14, name='puff')
        o.data.materials.clear(); o.data.materials.append(mats[rnd.randrange(len(mats))])
        fa = f0 + int(grow * u) + rnd.randint(0, 6)
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1)
        if fa > 1:
            o.keyframe_insert('scale', frame=fa)
        ph = rnd.uniform(0, 6.28); per = rnd.randint(50, 90)
        for f in range(fa + 12, max(n, fa + 12) + per, per // 3):
            s_ = r * (1 + 0.1 * math.sin(ph + 2 * math.pi * f / per))
            o.scale = (s_, s_, s_ * 0.9); o.keyframe_insert('scale', frame=f)
        out.append(o)
    return out


def ash_column(n, base, H=330.0, top=None, f0=1, c=hexc('#8c8884'), k=26, seed=5, thin_f=None, a=1.0):
    """立ちのぼり続ける灰の柱（球を積み重ね、ゆっくり湧き上がる）。thin_f で細くなって止まる"""
    rnd = random.Random(seed)
    top = top or H * 3.5
    out = []
    for i in range(k):
        u = i / (k - 1)
        z = base[2] + top * u
        r = H * (0.08 + 0.32 * u ** 0.8)
        o = ball((base[0] + H * 0.6 * u ** 1.5, base[1], z), 1.0, c if i % 3 else hexc('#a29e98'), a=a, seg=12, name='col')
        o.scale = (r, r, r * 0.8)
        o.keyframe_insert('scale', frame=1)
        # ゆっくり湧く（大きさが波打つ）
        ph = rnd.uniform(0, 6.28)
        for f in range(1, n + 2, 24):
            s = 1 + 0.08 * math.sin(ph + f * 0.05)
            if thin_f is not None and f > thin_f:
                s *= max(0.0, 1 - (f - thin_f) / max(1, n - thin_f)) * (1 - 0.5 * (1 - u))
            o.scale = (r * s, r * s, r * 0.8 * s); o.keyframe_insert('scale', frame=f)
        if f0 > 1:
            o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1)
            o.keyframe_insert('scale', frame=f0 + int(u * 40))
            o.scale = (r, r, r * 0.8); o.keyframe_insert('scale', frame=f0 + int(u * 40) + 30)
        out.append(o)
    return out


def ash_band(n, f0, f1, y0=-5200, y1=-1800, x=900, z=(250, 700), k=70, c=hexc('#6e6a66'), seed=4):
    """遠くの空の灰色の帯（富士山の方から、こちらへ近づく）"""
    rnd = random.Random(seed)
    o = msph([(x + rnd.uniform(-3000, 3000), rnd.uniform(-1500, 0), rnd.uniform(*z), 1, rnd.uniform(250, 600), rnd.uniform(250, 600), rnd.uniform(80, 160)) for _ in range(k)], c, 'band', sub=1, smooth=True)
    o.location.y = y0; o.keyframe_insert('location', index=1, frame=1); o.keyframe_insert('location', index=1, frame=f0)
    o.location.y = y1; o.keyframe_insert('location', index=1, frame=f1)
    return o


def ash_cloud_layer(z, size=4000, c=hexc('#5a5652'), a=0.85, f0=None, f1=None, x0=None, x1=None):
    """空をおおう灰色の雲の層（西から東へ広がる）。f0〜f1 で x0 → x1 へ前縁が進む"""
    o = box((0, 0, z), (size, size, 30), c, name='ashcloud')
    o.data.materials.clear(); o.data.materials.append(gmat(c, a, 'ashcloud'))
    if f0 is not None:
        o.location.x = x0; o.keyframe_insert('location', frame=1); o.keyframe_insert('location', frame=f0)
        o.location.x = x1; o.keyframe_insert('location', frame=f1)
    return o


def pebbles(n, path, k=12, r=(0.08, 0.2), seed=6, c=hexc('#2e2a28'), period=(40, 90)):
    """斜面を転がり落ちる小石（くり返し）"""
    rnd = random.Random(seed)
    for i in range(k):
        o = sphere(path[0], 1.0, c, seg=8, name='peb')
        rr = rnd.uniform(*r); o.scale = (rr, rr * 0.9, rr * 0.8)
        T = rnd.randint(*period); ph = rnd.randint(0, T)
        off = (rnd.uniform(-1.5, 1.5), rnd.uniform(-1.5, 1.5))
        for f in range(1 - ph, n + T, T):
            for j, p in enumerate(path):
                ff = f + int(T * j / (len(path) - 1))
                if ff < 1:
                    continue
                o.location = (p[0] + off[0], p[1] + off[1], p[2] + rr); o.keyframe_insert('location', frame=ff)
                o.rotation_euler = (ff * 0.4, ff * 0.2, 0); o.keyframe_insert('rotation_euler', frame=ff)
        set_interp(o, 'LINEAR')


# ======================================================================
# 関東の地図（模式）
# ======================================================================
K_R = (138.25, 140.35, 34.85, 36.05)
K_K = 160.0
K_COS = math.cos(math.radians(35.4))
K_LABELS = [('富士山', 138.73, 35.36), ('御殿場', 138.93, 35.30), ('小田原', 139.16, 35.26), ('横浜', 139.64, 35.45), ('東京・新宿', 139.70, 35.69)]
SAKAWA = [(138.93, 35.38), (138.99, 35.35), (139.05, 35.33), (139.10, 35.31), (139.14, 35.28), (139.17, 35.255)]


def KP(lon, lat, z=0.0):
    cx = (K_R[0] + K_R[1]) / 2; cy = (K_R[2] + K_R[3]) / 2
    return ((lon - cx) * K_COS * K_K, (lat - cy) * K_K, z)


def kanto_tex(name, labels=K_LABELS, river=False, W=2400, sea_labels=(('相模湾', 139.3, 35.05), ('東京湾', 139.82, 35.45)), edo=False):
    """land.geojson（陸地の多角形）から描いた関東・東海の模式図（PNG）。同じ名前があれば作り直さない"""
    from PIL import Image, ImageDraw, ImageFilter
    import json
    path = f'{FTEX}/{name}.png'
    if os.path.exists(path):
        return path
    Wm = (K_R[1] - K_R[0]) * K_COS; Hm = K_R[3] - K_R[2]
    H = int(W * Hm / Wm)
    S = 2
    def px(lo, la):
        return ((lo - K_R[0]) / (K_R[1] - K_R[0]) * W * S, (K_R[3] - la) / (K_R[3] - K_R[2]) * H * S)
    L = Image.new('L', (W * S, H * S), 0); dl = ImageDraw.Draw(L)
    g = json.load(open(ASSETS + '/land.geojson'))
    for ft in g['features']:
        geo = ft['geometry']
        polys = geo['coordinates'] if geo['type'] == 'MultiPolygon' else [geo['coordinates']]
        for poly in polys:
            ring = poly[0]
            if not any(K_R[0] - 3 < x < K_R[1] + 3 and K_R[2] - 3 < y < K_R[3] + 3 for x, y in ring[::5] + [ring[0]]):
                continue
            dl.polygon([px(x, y) for x, y in ring], fill=255)
            for hole in poly[1:]:
                dl.polygon([px(x, y) for x, y in hole], fill=0)
    L = L.filter(ImageFilter.GaussianBlur(3)).point(lambda v: 255 if v > 127 else 0).resize((W, H), Image.LANCZOS)
    sea = (18, 36, 60) if not edo else (60, 52, 40)
    land = (206, 196, 170) if not edo else (214, 196, 158)
    im = Image.new('RGB', (W, H), sea)
    gr = Image.linear_gradient('L').resize((W, H)).point(lambda v: int(v * 0.25))
    im = Image.composite(Image.new('RGB', (W, H), (10, 22, 40) if not edo else (44, 38, 30)), im, gr)
    im.paste((240, 234, 216), mask=L.filter(ImageFilter.MaxFilter(5)))
    im.paste(land, mask=L)
    d = ImageDraw.Draw(im)
    # 山地（模式）：富士山のまわりと丹沢・箱根を少し濃く
    for lo, la, rr in ((138.73, 35.36, 0.18), (139.15, 35.47, 0.16), (139.03, 35.22, 0.09)):
        x, y = px(lo, la); x /= S; y /= S; r = rr / (K_R[1] - K_R[0]) * W
        blob = Image.new('L', (W, H), 0); ImageDraw.Draw(blob).ellipse((x - r, y - r * 0.8, x + r, y + r * 0.8), fill=70)
        blob = blob.filter(ImageFilter.GaussianBlur(r * 0.4))
        im = Image.composite(Image.new('RGB', (W, H), (150, 150, 120)), im, Image.fromarray(__import__('numpy').minimum(__import__('numpy').asarray(blob), __import__('numpy').asarray(L))))
    d = ImageDraw.Draw(im)
    if river:
        pts = [tuple(v / S for v in px(lo, la)) for lo, la in SAKAWA]
        d.line(pts, fill=(70, 130, 190), width=9, joint='curve')
    # 富士山の印（白い三角）
    fx, fy = px(138.73, 35.36); fx /= S; fy /= S
    d.polygon([(fx, fy - 34), (fx - 40, fy + 22), (fx + 40, fy + 22)], fill=(90, 96, 110))
    d.polygon([(fx, fy - 34), (fx - 15, fy - 13), (fx + 15, fy - 13)], fill=(250, 250, 250))
    f = _font(int(W * 0.026))
    for t, lo, la in labels:
        x, y = px(lo, la); x /= S; y /= S
        if t != '富士山':
            d.ellipse((x - 10, y - 10, x + 10, y + 10), fill=(40, 44, 52), outline=(255, 255, 255), width=3)
        d.text((x + 18, y - 40 if t != '富士山' else y + 26), t, font=f, fill=(34, 38, 46), stroke_width=5, stroke_fill=(250, 248, 240))
    fs = _font(int(W * 0.022))
    for t, lo, la in sea_labels:
        x, y = px(lo, la); x /= S; y /= S
        d.text((x, y), t, font=fs, fill=(170, 196, 222) if not edo else (200, 180, 150))
    _save_atomic(im, path)
    return path


def kanto_map(name='fj_kanto', labels=K_LABELS, river=False, edo=False, sea_labels=(('相模湾', 139.3, 35.05), ('東京湾', 139.82, 35.45))):
    Wm = (K_R[1] - K_R[0]) * K_COS * K_K; Hm = (K_R[3] - K_R[2]) * K_K
    path = kanto_tex(name, labels=labels, river=river, edo=edo, sea_labels=sea_labels)
    o = img_plane(path, (0, 0, 0), Wm, Hm, name='kmap')
    plane((0, 0, -0.05), (Wm * 6, Hm * 6), (0.006, 0.016, 0.04) if not edo else (0.05, 0.04, 0.03), name='kmapsea')
    s = bpy.context.scene
    sky(hexc('#0c1626') if not edo else hexc('#2a2218')); s.view_settings.exposure = 0.35
    no_shadow()
    return o


def kanto_cam(n, a, b, tilt=0.55, lens=35):
    """地図を斜め上から見る。a, b = (経度, 緯度, 高さ)"""
    cam = camera(lens)
    def key(p):
        x, y, _ = KP(p[0], p[1]); h = p[2]
        return (x, y - h * tilt, h), (x, y, 0)
    pa, ta = key(a); pb, tb = key(b)
    cam_path(cam, [(0, pa, ta), (1, pb, tb)], n)
    cam.data.clip_end = 4000
    return cam


PLUME_PATH = [(138.73, 35.36), (138.95, 35.40), (139.2, 35.44), (139.45, 35.46), (139.64, 35.47), (139.72, 35.58), (139.82, 35.68), (140.05, 35.74), (140.3, 35.78)]


def _interp(path, u):
    L = len(path) - 1
    x = u * L; i = min(L - 1, int(x)); t = x - i
    return (path[i][0] * (1 - t) + path[i + 1][0] * t, path[i][1] * (1 - t) + path[i + 1][1] * t)


def map_plume(n, f0, f1, upto=1.0, w0=3.0, w1=16.0, k=60, z=2.0, c=hexc('#8a8680'), a=0.6, seed=9, path=PLUME_PATH, dark=False):
    """地図の上の灰の帯：富士山から東へ、f0〜f1 で先端が upto まで伸びる（半透明の灰色の円を並べる）"""
    rnd = random.Random(seed)
    m = gmat(c if not dark else hexc('#5a5652'), a, 'mplume')
    out = []
    for i in range(k):
        u = upto * i / (k - 1)
        lo, la = _interp(path, u)
        x, y, _ = KP(lo, la, z)
        r = w0 + (w1 - w0) * u ** 0.8
        o = sphere((x + rnd.uniform(-1, 1) * r * 0.2, y + rnd.uniform(-1, 1) * r * 0.25, z + i * 0.01), 1.0, (1, 1, 1), seg=16, name='mp')
        o.data.materials.clear(); o.data.materials.append(m)
        o.scale = (r, r * 0.8, 0.3)
        fa = f0 + int((f1 - f0) * i / (k - 1))
        s0 = tuple(o.scale)
        o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=max(1, fa))
        o.scale = s0; o.keyframe_insert('scale', frame=fa + 12)
        out.append(o)
    return out


# ======================================================================
# 東京の街の部品
# ======================================================================
def commuter(loc, cars=5, rot_z=0.0, stripe=hexc('#8cc63f'), body=hexc('#c9ced3'), lit=True, name='emu'):
    """通勤電車（ステンレスの車体に色の帯。社名・ロゴなし。前は +x、長さ 20/両）"""
    root = empty(loc, name); root.rotation_euler = (0, 0, rot_z)
    items, st, win = [], [], []
    for k in range(cars):
        x = -k * 20.6
        items.append((x, 0, 2.1, 20, 2.9, 3.4))
        for sy in (-1.46, 1.46):
            st.append((x, sy, 2.25, 19.6, 0.04, 0.32))
            for d in range(4):
                win.append((x - 7.5 + d * 5, sy * 1.005, 2.85, 2.6, 0.04, 0.9))
    link(mbox(items, body, name + 'b'), root)
    link(mbox(st, stripe, name + 's'), root)
    link(mbox(win, hexc('#ffe9b8') if lit else hexc('#3a4652'), name + 'w'), root)
    link(box((10.05, 0, 2.6), (0.1, 2.6, 1.2), hexc('#2a3440')), root)
    return root


def viaduct(x0, x1, y, z=7.0, w=10.0, c=hexc('#b8b4aa')):
    box(((x0 + x1) / 2, y, z - 0.6), (x1 - x0, w, 1.2), c, name='via')
    mbox([(x, y, (z - 1.2) / 2, 1.4, 3.0, z - 1.2) for x in range(int(x0), int(x1) + 1, 24)], c, 'viap')
    mbox([((x0 + x1) / 2, y + dy, z + 0.1, x1 - x0, 0.12, 0.15) for dy in (-2.3, -0.9, 0.9, 2.3)], hexc('#7a7068'), 'viar')
    mbox([((x0 + x1) / 2, y + sy * w / 2, z + 0.5, x1 - x0, 0.2, 1.0) for sy in (-1, 1)], c, 'viaw')


def rail_gate(loc, n, rot_z=0.0, down=True):
    """踏切（遮断機が下りたまま、赤い光が交互に点滅）"""
    root = empty(loc, 'gate'); root.rotation_euler = (0, 0, rot_z)
    link(box((0, 0, 1.6), (0.18, 0.18, 3.2), hexc('#2a2a2a')), root)
    link(box((0, 0, 1.6), (0.2, 0.2, 0.4), hexc('#f2c200')), root)
    for k, sx in enumerate((-0.35, 0.35)):
        b = ball((sx, -0.15, 2.9), 0.16, (1.0, 0.12, 0.08), seg=10, parent=root, name='glamp')
        blink(b, n, 12, phase=k)
    bar = box((3.5 if down else 0.2, -0.3, 1.0 if down else 4.0), (7.0, 0.1, 0.1) if down else (0.1, 0.1, 7.0), hexc('#f2c200'))
    link(bar, root)
    for k in range(5):
        if down:
            link(box((0.9 + k * 1.4, -0.31, 1.0), (0.6, 0.11, 0.11), hexc('#1a1a1a')), root)
    return root


def expressway(x0, x1, y, z=10.0, w=14.0):
    """首都高のような高架の道路"""
    box(((x0 + x1) / 2, y, z - 0.5), (x1 - x0, w, 1.0), hexc('#8a8884'), name='xw')
    mbox([(x, y, (z - 1.0) / 2, 2.0, 4.0, z - 1.0) for x in range(int(x0), int(x1) + 1, 30)], hexc('#a8a49c'), 'xwp')
    mbox([((x0 + x1) / 2, y + sy * w / 2, z + 0.5, x1 - x0, 0.3, 1.0) for sy in (-1, 1)], hexc('#b8b4ac'), 'xwwall')


def ambulance(loc, rot_z=0.0, n=None, name='amb'):
    root = empty(loc, name); root.rotation_euler = (0, 0, rot_z)
    link(box((0, 0.4, 1.4), (2.0, 5.0, 2.2), hexc('#f4f4f2')), root)
    link(box((0, -2.4, 1.0), (1.9, 1.2, 1.4), hexc('#f4f4f2')), root)
    link(box((0, 0.4, 1.1), (2.02, 5.02, 0.25), hexc('#d03030')), root)
    for sx in (-0.8, 0.8):
        for sy in (-2.2, 1.9):
            link(cyl((sx, sy, 0.38), 0.38, 0.26, hexc('#1e1e1e'), rot=(0, math.pi / 2, 0), verts=12), root)
    lamps = []
    for k, sx in enumerate((-0.5, 0.5)):
        b = ball((sx, -1.6, 2.6), 0.2, (1.0, 0.1, 0.08), seg=10, parent=root, name='amlamp')
        if n:
            blink(b, n, 6, phase=k)
        lamps.append(b)
    return root


def insulator_pole(loc, n, spark_f=None, spark_every=17, seed=1, h=10.0):
    """電柱：てっぺんの腕木に白い器具（碍子）が並ぶ。spark_f から青白い火花が散る"""
    x, y = loc[0], loc[1]
    box((x, y, h / 2), (0.32, 0.32, h), hexc('#8f8b84'))
    box((x, y, h - 0.6), (2.6, 0.18, 0.18), hexc('#5a5e64'))
    ins = []
    for dx in (-1.0, 0.0, 1.0):
        ins.append(cyl((x + dx, y, h - 0.32), 0.09, 0.36, hexc('#f2f2ee'), verts=10))
    if spark_f is not None:
        rnd = random.Random(seed)
        for k in range(6):
            dx = rnd.choice((-1.0, 0.0, 1.0))
            sp = ball((x + dx, y - 0.15, h - 0.2), 0.32, (0.65, 0.85, 1.0), seg=10, name='spark')
            sp.scale = (0, 0, 0); sp.keyframe_insert('scale', frame=1)
            for f in range(spark_f + rnd.randint(0, spark_every), n, spark_every * 2 + rnd.randint(0, 12)):
                sp.scale = (0, 0, 0); sp.keyframe_insert('scale', frame=max(1, f - 1))
                sp.scale = (1, 1, 1); sp.keyframe_insert('scale', frame=f)
                sp.scale = (0, 0, 0); sp.keyframe_insert('scale', frame=f + 3)
            set_interp(sp, 'CONSTANT', 'scale')
    return ins


def bag_wall(x0, x1, y, z=0.0, rows=2, c=hexc('#e8e4d8'), seed=3, name='bagw'):
    rnd = random.Random(seed)
    items = []
    x = x0
    while x < x1:
        for r in range(rows):
            items.append((x + rnd.uniform(-0.05, 0.05) + (0.35 if r % 2 else 0), y + rnd.uniform(-0.08, 0.08), z + 0.22 + r * 0.42, 0.72, 0.5, 0.42))
        x += 0.78
    return mbox(items, c, name)


def bag_mound(loc, r=8.0, h=4.0, tarp=True, seed=5, name='mound'):
    """灰の袋の山。tarp=True で青いシートをかける"""
    rnd = random.Random(seed)
    x, y, z = loc
    items = []
    for i in range(int(r * r * 1.6)):
        a = rnd.uniform(0, 6.28); d = r * math.sqrt(rnd.random())
        hh = h * (1 - (d / r) ** 1.6)
        items.append((x + d * math.cos(a), y + d * math.sin(a), z + rnd.uniform(0.2, max(0.3, hh)), 0.75, 0.5, 0.42))
    o = mbox(items, hexc('#e2ded2'), name)
    if tarp:
        t = sphere((x, y, z), 1.0, hexc('#2f6ab0'), seg=24, name='tarp')
        t.scale = (r * 0.92, r * 0.92, h * 1.05)
    return o


def sweeper(loc, rot_z=0.0, n=None, name='swp'):
    """路面清掃車（ブラシが回る）"""
    root = empty(loc, name); root.rotation_euler = (0, 0, rot_z)
    link(box((0, 0.6, 1.4), (2.2, 4.0, 2.0), hexc('#f0f0ea')), root)
    link(box((0, -2.0, 1.1), (2.1, 1.6, 1.6), hexc('#f0c040')), root)
    for sx in (-0.85, 0.85):
        for sy in (-2.0, 1.8):
            link(cyl((sx, sy, 0.4), 0.4, 0.28, hexc('#1e1e1e'), rot=(0, math.pi / 2, 0), verts=12), root)
    for sx in (-1.2, 1.2):
        br = cyl((sx, -2.9, 0.15), 0.55, 0.12, hexc('#3a3a3a'), verts=12)
        link(br, root)
        if n:
            br.keyframe_insert('rotation_euler', frame=1); br.rotation_euler.z = n * 0.5; br.keyframe_insert('rotation_euler', frame=n); linear(br, 'rotation_euler')
    return root


def wheel_loader(loc, rot_z=0.0, n=None, name='wl'):
    root = empty(loc, name); root.rotation_euler = (0, 0, rot_z)
    link(box((0, 0.8, 1.6), (2.4, 4.4, 1.8), hexc('#e0a92a')), root)
    link(box((0, 1.6, 3.2), (1.8, 1.8, 1.6), hexc('#e0a92a')), root)
    link(box((0, 1.6, 3.2), (1.82, 1.6, 1.0), hexc('#4d5d6b')), root)
    for sx in (-1.2, 1.2):
        for sy in (-0.6, 2.4):
            link(cyl((sx, sy, 0.75), 0.75, 0.5, hexc('#1e1e1e'), rot=(0, math.pi / 2, 0), verts=14), root)
    arm = empty((0, -0.8, 1.6), 'wlarm'); link(arm, root)
    link(box((0, -1.4, 0), (0.4, 2.6, 0.4), hexc('#e0a92a')), arm)
    link(box((0, -2.9, -0.8), (2.8, 0.9, 1.0), hexc('#6a6e74')), arm)
    link(box((0, -2.75, -0.35), (2.7, 0.8, 0.25), ASH), arm)
    if n:
        for f in range(1, n + 48, 48):
            arm.rotation_euler.x = 0.0; arm.keyframe_insert('rotation_euler', frame=f)
            arm.rotation_euler.x = 0.45; arm.keyframe_insert('rotation_euler', frame=f + 24)
    return root


def phone_tex(name, lines, sub='', spin=False):
    """スマホの画面（架空の表示）"""
    def draw(im, d):
        d.rectangle((0, 0, 1080, 1920), fill=(18, 22, 30))
        d.text((60, 50), '9:41' if False else '', font=_font(44), fill=(220, 220, 220))
        d.text((780, 50), sub, font=_font(46), fill=(230, 230, 230))
        f = _font(92)
        y = 760
        for l in lines:
            w = d.textlength(l, font=f)
            d.text(((1080 - w) / 2, y), l, font=f, fill=(240, 240, 240)); y += 130
        if spin:
            for k in range(8):
                a = 2 * math.pi * k / 8
                cx, cy = 540 + 70 * math.cos(a), 1300 + 70 * math.sin(a)
                v = 80 + k * 22
                d.ellipse((cx - 16, cy - 16, cx + 16, cy + 16), fill=(v, v, v))
    return name, draw


def phone_close(n, tex, seed=1, night=False, hand_c=SKIN[0], bg=None):
    """手に持ったスマホの寄り（画面は架空の表示）"""
    s = bpy.context.scene
    sky(bg or (hexc('#30343a') if not night else hexc('#0b0d12'))); s.view_settings.exposure = 0.3; no_shadow()
    name, draw = tex
    ph = empty((0, 0, 0), 'phone')
    link(box((0, 0.02, 0), (0.75, 0.04, 1.45), hexc('#111317')), ph)
    scr = tex_board(name, draw, (0, -0.005, 0), 0.68, 1.3, size=(1080, 1920))
    link(scr, ph)
    link(box((0.0, 0.1, -0.95), (0.8, 0.3, 0.5), hand_c), ph)
    link(box((-0.42, 0.06, -0.55), (0.14, 0.18, 0.5), hand_c, rot=(0, 0.3, 0)), ph)
    ph.rotation_euler = (0.25, 0, 0.12)
    for f in range(1, n + 2, 24):
        ph.location = (0.01 * math.sin(f * 0.13 + seed), 0, 0.01 * math.cos(f * 0.11)); ph.keyframe_insert('location', frame=f)
    return ph


def kimono_person(loc, rnd, rot_z=0.0, name='ed', c=None, s=1.0, pose='stand'):
    c = c or rnd.choice([hexc('#4a5a7a'), hexc('#7a6a4a'), hexc('#5a4a3a'), hexc('#6a5a6a'), hexc('#3a4a3a')])
    p = person(loc, c, pants=c, skin=rnd.choice(SKIN[:3]), hair=hexc('#1a1a1a'), rot_z=rot_z, name=name, s=s, pose=pose)
    link(box((0, 0.02, 0.17), (0.06, 0.14, 0.06), hexc('#1a1a1a')), O[p['head']])  # 髷
    return p


def edo_street(n, seed=401, rows=4, people=0, crushed=False, wall=hexc('#d8ccb0'), roofc=hexc('#3c3c3c')):
    """江戸の町並み（模式）：長屋の切妻屋根が並ぶ。道は y=0（x 方向）"""
    ground(size=1200, rgb=hexc('#b8a888'))
    rnd = random.Random(seed)
    for side in (-1, 1):
        for r in range(rows):
            for i in range(-8, 9):
                x = i * 9 + rnd.uniform(-0.5, 0.5); y = side * (9 + r * 12)
                if crushed:
                    flat_house((x, y, 0), rot_z=rnd.uniform(-0.2, 0.2), name=f'ec{side}{r}{i}')
                else:
                    j_house((x, y, 0), w=8.2, d=7.0, h=4.2, rot_z=0 if side < 0 else math.pi, wall=wall, roofc=roofc, rnd=rnd, name=f'es{side}{r}{i}')
    ps = []
    for i in range(people):
        x = rnd.uniform(-40, 40); y = rnd.uniform(-3, 3)
        p = kimono_person((x, y, 0), rnd, rot_z=rnd.choice([-math.pi / 2, math.pi / 2]), name=f'et{i}')
        move(p, [(1, (x, y, 0)), (n, (x + rnd.choice([-1, 1]) * 1.1 * n / FPS, y, 0))])
        ps.append(p)
    return ps


def castle(loc, s=1.0, name='castle'):
    """お城（模式）：石垣の上に白壁と黒っぽい屋根を三重に"""
    x, y, z = loc
    base = box((x, y, z + 4 * s), (30 * s, 26 * s, 8 * s), hexc('#9a948a'))
    for v in base.data.vertices:
        if v.co.z > z + 4 * s:
            v.co.x = x + (v.co.x - x) * 0.86; v.co.y = y + (v.co.y - y) * 0.86
    zz = z + 8 * s
    for k, (w, d, h) in enumerate([(22, 18, 6), (16, 13, 5), (10, 8, 4.5)]):
        box((x, y, zz + h * s / 2), (w * s, d * s, h * s), hexc('#f2efe6'))
        roof((x, y, zz + h * s), (w + 3) * s, (d + 3) * s, 2.4 * s, hexc('#4a5058'))
        zz += (h + 1.6) * s
    return (x, y, zz)


def koban(loc, r=1.3):
    o = cyl(loc, r, 0.25, hexc('#e8c040'), verts=16)
    o.scale = (1.0, 0.62, 1.0)
    return o


def straw_flag(p, c=hexc('#c8b890')):
    """むしろ旗（竹の竿に、むしろの旗）"""
    rig = O[p['rig']]
    link(cyl((0.3, 0, 1.9), 0.03, 3.8, hexc('#8a7a4a')), rig)
    link(box((0.75, 0, 3.2), (0.9, 0.04, 1.2), c), rig)
    return p


def rice_field(x0, x1, y0, y1, c=hexc('#8a8a6a'), name='paddy'):
    o = plane(((x0 + x1) / 2, (y0 + y1) / 2, 0.02), (x1 - x0, y1 - y0), c, name=name)
    mbox([((x0 + x1) / 2, y, 0.08, x1 - x0, 0.4, 0.16) for y in range(int(y0), int(y1) + 1, 12)] +
         [(x, (y0 + y1) / 2, 0.08, 0.4, y1 - y0, 0.16) for x in range(int(x0), int(x1) + 1, 16)], hexc('#7a6a50'), name + 'b')
    return o


def bob(o, n, amp=0.05, period=30, seed=1, axis=2):
    """わずかに上下（止まった物も、少し動かす）"""
    rnd = random.Random(seed); ph = rnd.uniform(0, 6.28)
    base = o.location[axis]
    for f in range(1, n + 2, 6):
        p = list(o.location); p[axis] = base + amp * math.sin(ph + 2 * math.pi * f / period); o.location = p
        o.keyframe_insert('location', index=axis, frame=f)


def tw(loc, w, d, h, wall, win=hexc('#7f97ab'), name='tw'):
    """高いビル（窓の帯を1つのメッシュにまとめた軽い版。kit.tower は階ごとに物を作るので重い）"""
    x, y, z = loc
    box((x, y, z + h / 2), (w, d, h), wall, name=name)
    items = []
    for k in range(int(h / 4)):
        zz = z + 2 + k * 4
        for sy in (-1, 1):
            items.append((x, y + sy * (d / 2 + 0.05), zz, w * 0.88, 0.1, 1.6))
        for sx in (-1, 1):
            items.append((x + sx * (w / 2 + 0.05), y, zz, 0.1, d * 0.88, 1.6))
    if items:
        mbox(items, win, name + 'w')
