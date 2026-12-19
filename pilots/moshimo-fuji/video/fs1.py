"""カット：SCENE 01〜11（章0〜10）：新宿の朝10時／御殿場に石／東へ流れる煙／昼の新宿が暗くなる／止まる山手線／羽田／新宿駅／電話／首都高／コンビニ／甲州街道"""
from fj import *
from fj import _obj, _font


def C(n, a, b, lens=30, clip=6000):
    cam = camera(lens)
    cam_path(cam, [(0, a[0], a[1]), (1, b[0], b[1])], n)
    cam.data.clip_end = clip
    return cam


FUJI_FAR = dict(loc=(900, -5200, -150), R=1300, H=640)


def far_fuji(crater=False, **kw):
    d = dict(FUJI_FAR); d.update(kw)
    F = fuji(d['loc'], d['R'], d['H'], body=hexc('#6a7a90'), crater=crater)
    return F, d


def far_eruption(n, F, d, f0=1, white=True, k=80, grow=150):
    src = flank_point(F, d['R'], d['H'], 0.3, -math.pi / 2 + 0.3, d['loc'])
    return eruption(n, src, f0=f0, H=d['H'], k=150, white=white, rise=d['H'] * 3.4, drift=(d['H'] * 0.9, d['H'] * 0.2), grow=grow, r0=d['H'] * 0.06, r1=d['H'] * 0.5)


# ---------------- SCENE 01 新宿、朝10時の窓（章0） ----------------
def office30(n, erupt_f=None, people=True, seed=62, crowd_window=False, phones_f=None, band=None):
    H = office_floor(n, seed=seed, people=False)
    rnd = random.Random(seed)
    fl = H['floor']
    below(lambda: skyline(n, cx=0, cy=-500, nx=9, ny=5, pitch=70, hr=(40, 200), seed=seed + 1), -120)
    ground(size=12000, rgb=hexc('#8a8a86')).location.z = -120
    far_hills(y=-3800, x=(-4000, 4000), k=14, seed=5, c=hexc('#8a9aae'), h=(80, 200))
    F, d = far_fuji()
    if erupt_f is not None:
        far_eruption(n, F, d, f0=erupt_f, grow=max(60, int(n * 0.8)) if erupt_f > 1 else 40)
    if band:
        f0, f1 = band
        ash_band(n, f0, f1)
    ps = []
    if people:
        for i in range(4):
            for j in range(2):
                for k in (-1, 1):
                    if rnd.random() < 0.55:
                        x = -9 + i * 6 + k * 1.0; y = -2 + j * 5 - 1.1
                        if crowd_window:
                            p = crowd_person((x * 0.6 + rnd.uniform(-1, 1), -6.6 + rnd.uniform(-0.8, 0.6), 0), rnd, rot_z=rnd.uniform(-0.3, 0.3), name=f'ow{i}{j}{k}')
                        else:
                            p = crowd_person((x, y, 0.0), rnd, rot_z=math.pi, pose='sit', name=f'ow{i}{j}{k}', act='type' if phones_f is None else 'phone')
                        p.parent = fl
                        ps.append(p)
                        if phones_f is not None:
                            phone_glow((x + 0.15, y - 0.35, 1.05), f=phones_f + rnd.randint(0, 6))
    return H, ps


def fOffice(n):  # 平日の朝十時。新宿の高層ビル、三十階
    office30(n)
    C(n, ((-11, 7, 2.4), (3, -6, 1.4)), ((-10, 6, 2.3), (4, -6, 1.5)), lens=24)
    return NB('room')


def fMeeting(n):  # 朝の会議が始まっている
    office30(n, seed=64)
    C(n, ((6, 5, 1.9), (-4, -2, 0.9)), ((5.4, 4.6, 1.9), (-4, -2.4, 0.9)), lens=30)
    return NB('room')


def fWindowFuji(n):  # 窓の外、はるか西の空に、富士山
    office30(n, people=False)
    C(n, ((0, -2, 1.7), (900, -5200, 120)), ((0, -4, 1.7), (900, -5200, 150)), lens=40)
    return NB('room')


def fFujiCloud(n):  # 山の中腹から、白い雲のようなものが湧き上がる
    office30(n, erupt_f=int(n * 0.1), people=False)
    C(n, ((0, -6, 1.7), (900, -5200, 250)), ((0, -6.5, 1.7), (900, -5200, 420)), lens=70)
    return NB('room')


def fPhonesRing(n):  # 会議室のスマホが、一斉に鳴り出す
    office30(n, erupt_f=1, phones_f=12, seed=66)
    C(n, ((6, 6, 2.0), (-3, -2, 0.9)), ((5.6, 5.6, 2.0), (-3, -2.2, 0.9)), lens=28)
    return NB('room', alert=[12])


def fErupt(n):  # 富士山が、噴火しました（遠景）
    day_light('#b7cfe6', 0.5)
    ground(size=20000, rgb=hexc('#8f9a7a'))
    F = fuji((0, 0, 0), 1300, 640, body=hexc('#5f6e84'))
    src = flank_point(F, 1300, 640, 0.3, -math.pi / 2 + 0.3)
    eruption(n, src, f0=1, H=640, k=170, rise=640 * 3.6, drift=(640 * 0.8, 120), grow=int(n * 0.7), r1=640 * 0.55)
    clouds(k=10, R=3200, el=(0.1, 0.2), seed=3, c=(0.95, 0.96, 0.97), a=0.8, az=(1.2, 2.0), center=(0, -4200, 0))
    C(n, ((0, -4600, 220), (200, 0, 700)), ((80, -4400, 230), (240, 0, 900)), lens=38, clip=20000)
    return NB('wind', rumble=[(1, n, 0.25)])


def fColumn(n):  # 煙の柱は、空の雲を突き抜けて、まだ上へ伸びていく
    day_light('#a9c4e0', 0.5)
    ground(size=20000, rgb=hexc('#8f9a7a'))
    F = fuji((0, 0, 0), 1300, 640, body=hexc('#5f6e84'))
    src = flank_point(F, 1300, 640, 0.3, -math.pi / 2 + 0.3)
    eruption(n, src, f0=1, H=640, k=200, rise=640 * 5, drift=(640 * 0.6, 0), grow=int(n * 0.9), r0=640 * 0.12, r1=640 * 0.5, white=False, seed=5)
    msph([(RK.uniform(-3000, 3000), RK.uniform(-3000, 3000), 1500 + RK.uniform(-40, 40), RK.uniform(150, 300), 1, 1, 0.25) for _ in range(40)], (0.95, 0.96, 0.97), 'cl', sub=2, smooth=True)
    C(n, ((-600, -3600, 100), (200, 0, 1200)), ((-560, -3500, 100), (220, 0, 1700)), lens=30, clip=20000)
    return NB('wind', rumble=[(1, n, 0.3)])


def fWindowCrowd(n):  # 誰も、窓の前から、動けない
    office30(n, erupt_f=1, crowd_window=True, seed=68)
    C(n, ((0, 4, 1.7), (0, -60, 6)), ((0, 3.4, 1.7), (0, -60, 8)), lens=26)
    return NB('room')


# ---------------- SCENE 02 石が降る町（章1） ----------------
def gotemba(n, dark=(1, 0.0, 0.0), stones=None, ash=0.0, people=0, seed=101, fuji_=True, cars=4, lights_f=None):
    """御殿場のような住宅街（模式）。後ろに富士山（すぐ近く）"""
    day_light('#a9c4e0', 0.5)
    ground(size=6000, rgb=hexc('#8f9a7a'))
    rnd = random.Random(seed)
    plane((0, 0, 0.02), (600, 8), ASPH)
    for i in range(-10, 11):
        for j in (-1, 1):
            j_house((i * 12 + rnd.uniform(-1, 1), j * 12, 0), rot_z=0 if j > 0 else math.pi, rnd=rnd, name=f'gh{i}{j}')
            j_house((i * 12 + rnd.uniform(-1, 1), j * 26, 0), rot_z=0 if j > 0 else math.pi, rnd=rnd, name=f'gh2{i}{j}')
    utility_poles(list(range(-120, 121, 30)), -5.2)
    box((30, 18, 8), (14, 10, 16), hexc('#c8c4bc'), name='concrete')
    if fuji_:
        fuji((0, 2600, 0), 1300, 640, body=hexc('#4f5b6c'), snow=True)
    cs = []
    for k in range(cars):
        c = lit_car((-40 + k * 22, -1.8 if k % 2 else 1.8, 0), rot_z=math.pi / 2 if k % 2 else -math.pi / 2, name=f'gc{k}', head=lights_f is not None, tail=lights_f is not None)
        cs.append(c)
    if ash:
        ashify(ash, c=ASH_DARK)
    f, d0, d1 = dark
    if d1 > d0:
        darken(n, f, f + 60, d0, d1, 0.5, -0.45)
    else:
        ash_sky(d0)
    if stones:
        f0, k, r = stones
        ashfall(n, (-60, 60), (-40, 40), top=24, k=k, r=r, period=36, c=hexc('#5a524a'), seed=seed, f0=f0)
    ps = []
    for i in range(people):
        x = rnd.uniform(-20, 20); y = rnd.uniform(-3, 3)
        p = crowd_person((x, y, 0.02), rnd, name=f'gp{i}')
        hand_chest(p, 0); hand_chest(p, 0)
        for a in list(p['arms']):
            pass
        run_to(p, [(x, y, 0.02), (x + rnd.uniform(-3, 3), 6, 0.02), (30 + rnd.uniform(-3, 3), 12, 0.02)], 1 + rnd.randint(0, 12), speed=rnd.uniform(2.4, 3.2))
        ps.append(p)
    return cs, ps


def fGotemba(n):  # 富士山の東のふもと、御殿場の町。朝の空が黒い煙におおわれる
    gotemba(n, dark=(int(n * 0.2), 0.0, 0.88))
    F = fuji((0, 2600, 0), 1300, 640, snow=False, body=hexc('#4f5b6c'))
    src = flank_point(F, 1300, 640, 0.3, -math.pi / 2 + 0.3, (0, 2600, 0))
    eruption(n, src, f0=1, H=640, k=170, dark=True, rise=640 * 3, drift=(200, -900), grow=60, r1=640 * 0.7)
    C(n, ((-30, -60, 8), (0, 800, 150)), ((-28, -56, 8), (0, 800, 190)), lens=26, clip=20000)
    return NB('wind', rumble=[(1, n, 0.35)])


def fNightNoon(n):  # 昼の前なのに、夜のような暗さ
    gotemba(n, dark=(1, 0.88, 0.88), lights_f=1, stones=(1, 1600, 0.07))
    street_lamps(list(range(-100, 101, 25)), -5.0, f_on=1)
    C(n, ((-30, -2.5, 2.6), (20, 4, 3)), ((-27, -2.4, 2.6), (24, 4, 3)), lens=28)
    return NB('night', crash=[(f, 0.12) for f in range(6, n, 9)])


def fPumice(n):  # 空から、ばらばらと、小石が降ってくる。軽くて穴だらけの焼けた石
    gotemba(n, dark=(1, 0.8, 0.8), stones=(1, 2400, 0.09), ash=0.25)
    C(n, ((4, -2.5, 1.6), (0, 10, 4)), ((4, -2.3, 1.6), (0, 10, 4.6)), lens=30)
    return NB('night', crash=[(f, 0.15) for f in range(4, n, 7)])


def fRoofHit(n):  # 屋根の瓦を、車の屋根を、石が叩き続ける
    gotemba(n, dark=(1, 0.78, 0.78), stones=(1, 3000, 0.08), ash=0.35, cars=2, lights_f=1)
    C(n, ((-34, -3.2, 3.0), (-40, 1.8, 1.0)), ((-33.6, -3.0, 2.9), (-40, 1.8, 1.0)), lens=34)
    return NB('night', crash=[(f, 0.18) for f in range(3, n, 6)])


def fRunInside(n):  # 外にいた人は、頭をかばって、近くの建物へ駆け込む
    gotemba(n, dark=(1, 0.75, 0.75), stones=(1, 2200, 0.08), ash=0.3, people=8, seed=103)
    C(n, ((-6, -3, 3.0), (20, 10, 1.4)), ((-4, -3, 3.0), (24, 12, 1.4)), lens=28)
    return NB('night', crash=[(f, 0.12) for f in range(5, n, 8)])


def fRoadGone(n):  # 道路は、石と灰で見えなくなる。車で逃げることもできない
    gotemba(n, dark=(1, 0.85, 0.85), stones=(1, 1800, 0.08), ash=0.55, lights_f=1, cars=6, seed=104)
    ash_blanket((-300, 300), (-4, 4), z=0.12, c=hexc('#5a544c'))
    C(n, ((-70, -3, 2.2), (0, 0, 1)), ((-66, -2.8, 2.2), (0, 0, 1)), lens=34)
    return NB('night', crash=[(f, 0.1) for f in range(6, n, 10)])


# ---------------- SCENE 03 東へ流れる煙（章2） ----------------
def fMapPlume(n):  # 噴煙は、西からの風に乗り、神奈川の山を越えて東へ（地図・模式）
    kanto_map('fj_kanto')
    map_plume(n, 10, n, upto=0.5)
    pulse_rings(KP(138.73, 35.36), n, 4, period=30, r1=14, a=0.25)
    kanto_cam(n, (139.2, 35.2, 260), (139.25, 35.25, 230))
    return NB('silent')


def fMapYokohama(n):  # やがて、横浜の空に、灰色の帯がかかり始める（地図・模式）
    kanto_map('fj_kanto')
    map_plume(n, 1, int(n * 0.7), upto=0.6)
    for o in bpy.data.objects:
        if o.name.startswith('mp'):
            pass
    kanto_cam(n, (139.4, 35.3, 170), (139.5, 35.38, 150))
    return NB('silent')


def tokyo_street(n, ash=0.0, dark=0.0, f_dark=None, lamps_f=None, cars=10, carlights=False, people=14, seed=131, fall=None, west_band=False,
                 cleared=None, bagsw=False, trucks=0, gust=None, sun=False):
    """新宿のような大通り（x 方向、y=0）。両側に高層ビル、歩道に人"""
    if sun:
        day_light('#c8d4de', 0.5)
    else:
        day_light('#b7cfe6', 0.5)
    ground(size=3000, rgb=hexc('#9a9690'))
    plane((0, 0, 0.02), (1200, 20), ASPH, name='avenue')
    mbox([(x, 0, 0.04, 6, 0.25, 0.01) for x in range(-500, 501, 12)], hexc('#f2f2ee'), 'lane')
    for sy in (-1, 1):
        plane((0, sy * 14, 0.06), (1200, 8), hexc('#b0aaa0'))
    rnd = random.Random(seed)
    for sy in (-1, 1):
        for i in range(-8, 9):
            h = rnd.uniform(40, 160)
            tw((i * 36 + rnd.uniform(-4, 4), sy * 40, 0), rnd.uniform(24, 32), rnd.uniform(20, 30), h, rnd.choice([hexc('#c9ced3'), hexc('#aeb8c2'), hexc('#d8d4cc'), hexc('#b8c2c8')]))
    for sy in (-1, 1):
        for i in range(-30, 31):
            tree((i * 14, sy * 18.5, 0.05), s=1.0)
    if ash:
        ashify(ash, c=ASH)
    if f_dark is not None:
        darken(n, f_dark[0], f_dark[1], f_dark[2], f_dark[3], 0.5, 0.45 - 1.0 * f_dark[3])
    else:
        ash_sky(dark)
    if lamps_f is not None:
        for sy in (-1, 1):
            street_lamps(list(range(-300, 301, 28)), sy * 10.5, h=8.0, f_on=lamps_f if lamps_f > 0 else None, side=-sy)
    cs = []
    for k in range(cars):
        lane = rnd.choice([-6, -2, 2, 6])
        if cleared is not None and lane > 0:
            lane = -lane
        x = rnd.uniform(-160, 160)
        c = lit_car((x, lane, 0.04), rot_z=math.pi / 2 if lane < 0 else -math.pi / 2, name=f'tc{k}', head=carlights, tail=carlights)
        if carlights or cleared is not None:
            drive(c, n, (1 if lane < 0 else -1) * rnd.uniform(1.5, 3.0) * n / FPS, axis=0)
        cs.append(c)
    for k in range(trucks):
        t = truck((-200 + k * 22, -3.5, 0.04), rot_z=-math.pi / 2, c=hexc('#f2f2ee'), cargo=hexc('#8a8a80'))
        drive(t, n, 3.0 * n / FPS, axis=0)
    ps = []
    for i in range(people):
        sy = rnd.choice([-1, 1]); x = rnd.uniform(-60, 60); y = sy * 14 + rnd.uniform(-2.5, 2.5)
        p = crowd_person((x, y, 0.06), rnd, rot_z=rnd.choice([-math.pi / 2, math.pi / 2]), name=f'tp{i}')
        sp = rnd.uniform(1.0, 1.6) * rnd.choice([-1, 1])
        p.rotation_euler.z = -math.pi / 2 if sp > 0 else math.pi / 2
        move(p, [(1, (x, y, 0.06)), (n, (x + sp * n / FPS, y, 0.06))])
        ps.append(p)
    if cleared is not None:
        plane((0, -4, 0.07), (1200, 8.5), ASPH, name='cleared')
        ash_blanket((-600, 600), (0.5, 10), z=0.12, c=hexc('#a8a298'))
    if bagsw:
        for sy in (-1, 1):
            bag_wall(-300, 300, sy * 11.2, z=0.06, rows=2, seed=seed + sy)
    if fall:
        ashfall(n, fall[0], fall[1], top=fall[2], k=fall[3], r=fall[4], seed=seed)
    if west_band:
        ash_cloud_layer(380, size=6000, c=hexc('#7a7672'), a=0.65, f0=1, f1=n, x0=-6000, x1=-3600)
    return cs, ps


def fTokyoBlue(n):  # 東京の空は、まだ青いまま
    tokyo_street(n, west_band=True, seed=132)
    C(n, ((60, -12, 2.0), (-400, 10, 120)), ((60, -12, 2.0), (-400, 10, 140)), lens=24)
    return NB('city')


def fOfficeBand(n):  # 新宿のオフィスの窓から、灰色の帯が近づいてくるのが見える
    office30(n, crowd_window=True, seed=70, band=(1, n))
    C(n, ((3, 6, 1.8), (20, -80, 8)), ((2.5, 5.4, 1.8), (20, -80, 10)), lens=26)
    return NB('room')


# ---------------- SCENE 04 昼の新宿が暗くなる（章3） ----------------
def fShinjukuDark(n):  # 午後一時。新宿の空が、急に暗くなる
    shinjuku(n)
    ashify(0.15)
    darken(n, 6, int(n * 0.8), 0.15, 0.72, 0.5, -0.3)
    C(n, ((-20, -120, 3), (10, 60, 120)), ((-14, -110, 3), (10, 60, 140)), lens=26)
    return NB('city')


def fLampsOn(n):  # 昼なのに日が沈んだ後のよう。街灯が、ひとりでに点き始める
    tokyo_street(n, dark=0.7, lamps_f=int(n * 0.35), cars=8, seed=133, ash=0.1)
    C(n, ((80, -12, 2.2), (-40, 0, 6)), ((74, -11, 2.2), (-40, 0, 6.5)), lens=26)
    return NB('city')


def fHeadlights(n):  # 交差点の車が、ライトをつけて、ゆっくり進む
    tokyo_street(n, dark=0.72, lamps_f=-1, cars=16, carlights=True, seed=134, ash=0.15, fall=((-40, 40), (-30, 30), 16, 1600, 0.03))
    C(n, ((30, -24, 6), (0, 0, 1)), ((28, -22, 5.6), (-4, 0, 1)), lens=28)
    return NB('city')


def fAshSnow(n):  # 空から、細かい灰が、粉雪のように降ってくる。けれど溶けない
    tokyo_street(n, dark=0.68, lamps_f=-1, cars=6, carlights=True, seed=135, ash=0.25, fall=((-14, 14), (-24, 6), 12, 2600, 0.018))
    C(n, ((6, -16, 1.7), (-10, 10, 4)), ((6, -15.4, 1.7), (-10, 10, 4.4)), lens=30)
    return NB('city')


def fPalm(n):  # 手のひらで受けると、ざらざらとした細かいガラスと石のかけら（模式）
    s = bpy.context.scene
    sky(hexc('#2e2c2a')); s.view_settings.exposure = 0.35; no_shadow()
    hand = empty((0, 0, 0), 'palm')
    link(box((0, 0, 0), (1.0, 1.2, 0.18), SKIN[0]), hand)
    for k in range(4):
        link(box((-0.36 + k * 0.24, 0.85, 0.02), (0.18, 0.55, 0.14), SKIN[0]), hand)
    link(box((0.62, -0.1, 0.05), (0.2, 0.5, 0.14), SKIN[0], rot=(0, 0, -0.5)), hand)
    rnd = random.Random(7)
    grains = []
    for i in range(160):
        g = box((rnd.uniform(-0.4, 0.4), rnd.uniform(-0.5, 0.5), 0.1 + rnd.uniform(0, 0.02)), (rnd.uniform(0.02, 0.06),) * 3,
                rnd.choice([hexc('#8a8680'), hexc('#5a5650'), hexc('#c8ccd0'), hexc('#a8a49c')]), rot=(rnd.uniform(0, 3), rnd.uniform(0, 3), rnd.uniform(0, 3)))
        link(g, hand)
        appear(g, 1 + int(i * (n * 0.8) / 160), grow=2)
    ashfall(n, (-1.2, 1.2), (-1.2, 1.2), z0=0.0, top=3, k=300, r=0.012, period=60, c=hexc('#cfcac0'), seed=8)
    for f in range(1, n + 2, 24):
        hand.location = (0.01 * math.sin(f * 0.1), 0, 0.01 * math.cos(f * 0.13)); hand.keyframe_insert('location', frame=f)
    C(n, ((0, -1.6, 1.4), (0, 0, 0.05)), ((0, -1.4, 1.2), (0, 0, 0.05)), lens=40)
    return NB('city')


def fRubEyes(n):  # 目に入ると、ちくちく痛み、のどがいがらっぽくなる
    cs, ps = tokyo_street(n, dark=0.68, lamps_f=-1, cars=4, carlights=True, seed=136, ash=0.25, people=0, fall=((-10, 10), (-22, 2), 10, 1800, 0.018))
    rnd = random.Random(136)
    for i in range(3):
        p = crowd_person((5.8 + i * 1.3, -14.5, 0.06), rnd, rot_z=math.pi + rnd.uniform(-0.4, 0.4), name=f're{i}')
        rub_eyes(p, n, k=i % 2, period=18 + i * 4)
    ash_people([O['re0'], O['re1'], O['re2']] if False else [], 0)
    C(n, ((7, -10.8, 1.7), (7, -15, 1.4)), ((7.2, -11.0, 1.7), (7, -15, 1.45)), lens=34)
    return NB('city')


def fHanky(n):  # 歩道の人は、ハンカチで口を押さえて、ビルの中へ急ぐ
    cs, ps = tokyo_street(n, dark=0.66, lamps_f=-1, cars=6, carlights=True, seed=137, ash=0.25, people=0, fall=((-20, 20), (-26, 4), 12, 2000, 0.02))
    rnd = random.Random(137)
    for i in range(9):
        x = rnd.uniform(-14, 10); y = -14 + rnd.uniform(-2, 2)
        p = crowd_person((x, y, 0.06), rnd, rot_z=-math.pi / 2, name=f'hk{i}')
        hanky(p, k=rnd.randint(0, 1))
        run_to(p, [(x, y, 0.06), (x + 6, -16, 0.06), (x + 8, -26, 0.06)], 1 + rnd.randint(0, 10), speed=rnd.uniform(1.8, 2.4))
    C(n, ((8, -9, 2.0), (-2, -16, 1.2)), ((7.5, -9.4, 2.0), (0, -17, 1.2)), lens=30)
    return NB('city')


# ---------------- SCENE 05 止まる山手線（章4） ----------------
def yamanote(n, stop_f=None, dark=0.62, seed=141, fall=True, inside=False):
    tokyo_low = random.Random(seed)
    day_light('#b7cfe6', 0.5)
    ground(size=3000, rgb=hexc('#8f8a82'))
    viaduct(-500, 500, 0, z=7.0)
    low_town(nx=14, ny=3, pitch=14, seed=seed, cx=0, cy=-30)
    low_town(nx=14, ny=3, pitch=14, seed=seed + 1, cx=0, cy=30)
    skyline(n, cx=0, cy=320, nx=8, ny=2, pitch=70, hr=(40, 140), seed=seed)
    ashify(0.2)
    ash_sky(dark)
    tr = commuter((40, -2.2, 7.1), cars=6, lit=True)
    if stop_f is not None:
        x0 = -40
        tr.location.x = x0; tr.keyframe_insert('location', index=0, frame=1)
        for k in range(1, 9):
            u = k / 8
            tr.location.x = x0 + 80 * (1 - (1 - u) ** 2); tr.keyframe_insert('location', index=0, frame=1 + int((stop_f - 1) * u))
    ash_blanket((-500, 500), (-4.5, 4.5), z=0.02, c=hexc('#bab4aa')).location.z = 7.13
    if fall:
        ashfall(n, (-60, 60), (-40, 40), top=26, k=2400, r=0.05, seed=seed)
    return tr


def fYamanote(n):  # 山手線の電車が、駅と駅の間で止まる
    yamanote(n, stop_f=int(n * 0.55))
    C(n, ((10, -50, 24), (20, 0, 8)), ((16, -48, 23), (30, 0, 8)), lens=28)
    return NB('city')


def fRailThin(n):  # 線路に積もった灰は、まだ紙一枚の厚さもない。それでも動けない
    yamanote(n, seed=142)
    C(n, ((-104, 0.4, 7.9), (-84, -2.2, 7.3)), ((-103, 0.4, 7.85), (-83, -2.2, 7.3)), lens=26)
    return NB('city')


def fRailGate(n):  # 踏切は、遮断機が下りたまま、上がらない
    day_light('#b7cfe6', 0.5)
    ground(size=2000, rgb=hexc('#8f8a82'))
    rails(-400, 400, 0, k=2)
    plane((0, 0, 0.03), (10, 200), ASPH)
    rail_gate((-6, -6, 0), n, rot_z=0)
    rail_gate((6, 6, 0), n, rot_z=math.pi)
    rnd = random.Random(143)
    for k in range(5):
        lit_car((-2.4, -12 - k * 6.5, 0.02), rot_z=0, name=f'wc{k}', head=True, tail=True)
    for k in range(3):
        lit_car((2.4, 12 + k * 6.5, 0.02), rot_z=math.pi, name=f'wd{k}', head=True, tail=True)
    low_town(nx=6, ny=2, pitch=14, seed=143, cx=-40, cy=-30)
    low_town(nx=6, ny=2, pitch=14, seed=144, cx=40, cy=30)
    ashify(0.25)
    ash_sky(0.62)
    ashfall(n, (-30, 30), (-30, 30), top=16, k=1800, r=0.03, seed=143)
    C(n, ((3, -62, 6), (0, 0, 1.5)), ((3, -60, 5.8), (0, 0, 1.5)), lens=34)
    return NB('city', speaker=[(1, n)])


def fLinesMap(n):  # 中央線も、京浜東北線も、地上を走る電車は、次々に止まる（路線の模式図）
    s = bpy.context.scene
    sky(hexc('#1a2030')); s.view_settings.exposure = 0.4; no_shadow()
    plane((0, 0, 0), (200, 120), hexc('#e8e6e0'))
    loop = [(30 * math.cos(a), 22 * math.sin(a)) for a in [2 * math.pi * k / 24 for k in range(25)]]
    lines = [('山手線', loop, hexc('#8cc63f')),
             ('中央線', [(-90, 2), (-30, 2), (0, 0), (30, -2)], hexc('#f15a22')),
             ('京浜東北線', [(10, 60), (22, 30), (30, 0), (24, -30), (10, -60)], hexc('#00b2e5'))]
    k = 0
    for nm, pts, c in lines:
        items = [((pts[i][0], pts[i][1], 0.2), (pts[i + 1][0], pts[i + 1][1], 0.2), 1.0) for i in range(len(pts) - 1)]
        mbar(items, c, 'ln' + nm, segs=6)
        g = mbar([((a[0], a[1], 0.4), (b[0], b[1], 0.4), 1.15) for (a, b, _) in items], hexc('#8a8a8a'), 'lg' + nm, segs=6)
        appear(g, int(n * (0.2 + 0.25 * k)), grow=8)
        tx = text3d(nm, (pts[len(pts) // 2][0] + 10, pts[len(pts) // 2][1] + 7, 0.6), 7.0, (0.15, 0.15, 0.18), rot=(0, 0, 0))
        k += 1
    msph([(30 * math.cos(a), 22 * math.sin(a), 0.6, 1.6) for a in [2 * math.pi * k / 8 for k in range(8)]], hexc('#ffffff'), 'stations', sub=1)
    C(n, ((0, -80, 110), (0, 0, 0)), ((0, -70, 100), (0, 0, 0)), lens=35)
    return NB('silent')


def fTrainInside(n):  # 止まった車内で、乗客は、窓の外の灰を、黙って見つめる
    s = bpy.context.scene
    sky(hexc('#5a5854')); s.view_settings.exposure = 0.3; no_shadow()
    L = 20
    box((0, 0, -0.05), (L, 2.8, 0.1), hexc('#6a6e74'))
    box((0, 0, 2.45), (L, 2.8, 0.1), hexc('#eeeeea'))
    for sy in (-1, 1):
        box((0, sy * 1.42, 0.5), (L, 0.06, 1.0), hexc('#c8ccd0'))
        box((0, sy * 1.42, 2.15), (L, 0.06, 0.6), hexc('#c8ccd0'))
        for d in range(5):
            box((-8 + d * 4, sy * 1.42, 1.4), (0.3, 0.06, 0.9), hexc('#c8ccd0'))
        mbox([(x, sy * 1.15, 0.45, 3.2, 0.5, 0.1) for x in range(-8, 9, 4)], hexc('#4a7a5a'), 'seat')
    mbox([(x, 0, 2.35, 3, 0.3, 0.04) for x in range(-8, 9, 4)], hexc('#ffffff'), 'tl')
    rnd = random.Random(145)
    for i in range(14):
        x = rnd.uniform(-8, 8)
        if rnd.random() < 0.5:
            crowd_person((x, rnd.choice([-1.1, 1.1]), 0.0), rnd, rot_z=math.pi / 2 * rnd.choice([-1, 1]) + rnd.uniform(-0.3, 0.3), pose='sit', name=f'ti{i}')
        else:
            crowd_person((x, rnd.uniform(-0.4, 0.4), 0), rnd, rot_z=rnd.choice([0, math.pi]) + rnd.uniform(-0.4, 0.4), name=f'ts{i}')
    # 窓の外：灰の降る街
    below(lambda: low_town(nx=12, ny=2, pitch=14, seed=146, cx=0, cy=-30), -7)
    ashify(0.2, keep=())
    ashfall(n, (-14, 14), (-12, -1.6), z0=-4, top=10, k=1400, r=0.025, seed=146)
    C(n, ((6, 1.0, 1.6), (-4, -1.4, 1.4)), ((5.5, 0.9, 1.6), (-4, -1.5, 1.4)), lens=26)
    return NB('room')


# ---------------- SCENE 06 羽田、降りられない空（章5） ----------------
def fHaneda(n):  # 同じころ、羽田空港。滑走路に、うっすらと灰
    airport(n)
    ashify(0.35)
    ash_sky(0.5)
    ashfall(n, (-200, 0), (-200, 0), top=60, k=2000, r=0.12, seed=151)
    C(n, ((-220, -160, 40), (0, 0, 0)), ((-200, -150, 38), (20, 0, 0)), lens=30)
    return NB('wind')


def fRunwayAsh(n):  # 灰を取り除くまで、滑走路は使えない
    airport(n, parked=False)
    ashify(0.4)
    ash_sky(0.5)
    ash_blanket((-450, 450), (-30, 30), z=0.03, c=hexc('#b4aea4'))
    ashfall(n, (-60, 20), (-60, 0), top=20, k=1600, r=0.05, seed=152)
    airliner((80, 10, 4.0), rot_z=math.pi * 0.6, name='parked')
    sw = sweeper((30, -6, 0.03), rot_z=-math.pi / 2, n=n); drive(sw, n, 2.0 * n / FPS, axis=0)
    C(n, ((-40, -40, 3), (60, 0, 0.5)), ((-34, -38, 2.8), (60, 0, 0.5)), lens=30)
    return NB('wind')


def fPlaneAsh(n):  # 灰の雲の中を飛ぶと、エンジンを止めてしまう（模式）
    sky_above(n, clouds_z=-60)
    ash_sky(0.45, exp=0.35)
    for g in range(3):
        o = msph([(RK.uniform(-500, 500), RK.uniform(150, 700), RK.uniform(-30, 80), RK.uniform(40, 90)) for _ in range(30)], hexc('#7a7672'), f'ac{g}', sub=1, smooth=True)
    p = airliner((0, 0, 20), rot_z=math.pi / 2, s=1.0, name='ap')
    p.keyframe_insert('location', frame=1); p.location.x = -30; p.keyframe_insert('location', frame=n); linear(p, 'location')
    p.keyframe_insert('rotation_euler', frame=1); p.rotation_euler = (0.35, 0, math.pi / 2 + 0.6); p.keyframe_insert('rotation_euler', frame=n)
    C(n, ((40, -80, 30), (0, 0, 20)), ((30, -76, 30), (-20, 0, 20)), lens=35)
    return NB('wind')


def fPlanesAway(n):  # 着陸するはずだった飛行機は、灰の雲を避けて、遠くの空港へ
    sky_above(n, clouds_z=-60)
    ash_sky(0.3, exp=0.4)
    circling(5, n, (0, 0), 150, 0, seed=3, laps=0.12)
    msph([(RK.uniform(-900, 300), RK.uniform(300, 900), RK.uniform(-20, 80), RK.uniform(60, 120)) for _ in range(30)], hexc('#6e6a66'), 'acw', sub=1, smooth=True)
    C(n, ((-250, -260, 60), (0, 0, 10)), ((-240, -250, 60), (0, 0, 10)), lens=40)
    return NB('wind')


def draw_kekko(im, d):
    d.rectangle((0, 0, 1600, 900), fill=(12, 16, 26))
    f = _font(52); fh = _font(40)
    d.text((40, 24), '出発　DEPARTURES', font=fh, fill=(240, 200, 80))
    d.text((40, 90), '時刻　　便名　　行き先　　　　　　状況', font=fh, fill=(170, 180, 200))
    rows = [('10:55', '第101便', '札幌'), ('11:20', '第205便', '福岡'), ('11:40', '第311便', '大阪'), ('12:05', '第417便', '那覇'),
            ('12:30', '第523便', '広島'), ('13:10', '第629便', '鹿児島'), ('13:45', '第731便', '仙台'), ('14:20', '第843便', '松山')]
    for i, (t, b, dst) in enumerate(rows):
        y = 160 + i * 88
        d.text((40, y), t, font=f, fill=(235, 235, 235)); d.text((260, y), b, font=f, fill=(235, 235, 235)); d.text((560, y), dst, font=f, fill=(235, 235, 235))
        d.rectangle((1150, y - 4, 1450, y + 62), fill=(200, 40, 40))
        d.text((1230, y), '欠航', font=f, fill=(255, 255, 255))
    d.text((40, 860), '※ 架空の表示', font=_font(26), fill=(150, 150, 160))


def fKekko(n):  # 出発ロビーの表示が、端から、欠航で埋まっていく
    station(n, seed=153, k=60, sit=0.5, board=False, gates=False)
    b = tex_board('fj_kekko', draw_kekko, (0, -0.5, 5.0), 9.6, 5.4, size=(1600, 900))
    cov = box((0.1, -0.56, 5.0), (3.2, 0.04, 5.0), hexc('#0c101a'))
    cov.keyframe_insert('scale', frame=1); cov.keyframe_insert('location', frame=1)
    cov.scale = (1, 1, 0.02); cov.location = (0.1, -0.56, 7.4); cov.keyframe_insert('scale', frame=int(n * 0.7)); cov.keyframe_insert('location', frame=int(n * 0.7))
    cov.location.x = 3.0
    C(n, ((-3, -14, 2.0), (0, 0, 4.6)), ((-2.4, -12, 2.0), (0, 0, 4.8)), lens=32)
    return NB('city', speaker=[(int(n * 0.4), n)])


# ---------------- SCENE 07 新宿駅の人の海（章6） ----------------
def ash_station(n, **kw):
    ps = station(n, **kw)
    ash_people(ps)
    return ps


def fStation3pm(n):  # 午後三時。新宿駅
    ash_station(n, seed=161, k=150)
    C(n, ((-20, -12, 7), (0, 10, 1)), ((-18, -11, 6.5), (2, 12, 1)), lens=26)
    return NB('city', speaker=[(int(n * 0.5), n)])


def fWorldBusiest(n):  # いつもなら一日に三百万人が乗り降りする、世界一混む駅
    ps = ash_station(n, seed=162, k=180, sit=0.05)
    rnd = random.Random(162)
    for p in ps[:60]:
        move(p, [(1, tuple(p.location)), (n, (p.location.x + rnd.uniform(-2, 2), p.location.y + rnd.uniform(1, 3), 0))])
    C(n, ((0, -13, 7.4), (0, 14, 0)), ((0, -12, 7.2), (0, 16, 0)), lens=26)
    return NB('city')


def fToSubway(n):  # 地上の電車が止まり、人は地下鉄に押し寄せる
    ps = ash_station(n, seed=163, k=170, sit=0.05)
    rnd = random.Random(163)
    for p in ps:
        if rnd.random() < 0.7:
            p.rotation_euler.z = math.pi * 0.0
            move(p, [(1, tuple(p.location)), (n, (p.location.x * 0.8, p.location.y + 1.5 * n / FPS * 0.5, 0))])
    C(n, ((6, -16, 3.2), (-2, 10, 1.2)), ((5, -15, 3.0), (-3, 12, 1.2)), lens=28)
    return NB('city')


def fLineStill(n):  # 改札の前から、地上の出口の階段まで、人の列が動かない
    ash_station(n, seed=164, k=190, sit=0.05)
    C(n, ((6, 10, 3.2), (-2, -6, 1.2)), ((5, 9, 3.0), (-3, -8, 1.2)), lens=28)
    return NB('city')


def fFewTrains(n):  # 電車の数も、乗務員も足りなくなる。地下鉄も止まっていく（案内板）
    ash_station(n, seed=165, k=100)
    C(n, ((2, -16, 2.4), (0, 0, 5.0)), ((1.5, -14, 2.4), (0, 0, 5.2)), lens=30)
    return NB('city', speaker=[(1, n)])


def fSpeaker(n):  # 構内の放送は、運転再開の見込みが立たないことを、何度も繰り返す
    ash_station(n, seed=166, k=90)
    for x in (-8, 8):
        box((x, -0.4, 7.4), (0.8, 0.5, 0.5), hexc('#f2f2ee'))
        sound_rings((x, -1.0, 7.2), n, 4 + (x > 0) * 9, period=18, r1=3.0, a=0.15)
    C(n, ((-6, -12, 3.0), (-8, 0, 7.0)), ((-5.5, -11, 3.0), (-8, 0, 7.0)), lens=30)
    return NB('city', speaker=[(1, n)])


def fSitDown(n):  # 改札の前の床に、座り込む人
    ash_station(n, seed=167, k=120, sit=0.75, board=False)
    C(n, ((-6, 16, 1.4), (0, 22, 0.5)), ((-5, 15.5, 1.3), (1, 22, 0.5)), lens=32)
    return NB('city')


def fAshShoulder(n):  # 灰で白くなった肩のまま、立ち尽くす人
    s = bpy.context.scene
    ps = ash_station(n, seed=168, k=70, sit=0.1, board=False)
    rnd = random.Random(168)
    p = crowd_person((0, -10, 0), rnd, rot_z=0.2, name='ashman')
    link(box((0, 0, 1.43), (0.5, 0.3, 0.05), hexc('#d8d4cc')), O[p['rig']])
    ash_people([p])
    C(n, ((1.2, -13.5, 1.7), (0, -10, 1.45)), ((1.0, -13.0, 1.7), (0, -10, 1.45)), lens=40)
    return NB('city')


def fMemory311(n):  # 東日本大震災の日にも、首都圏では、大勢の人が家に帰れなかった（回想）
    station(n, seed=169, k=170, sit=0.2)
    tint_all('gray', 0.85)
    C(n, ((-20, -12, 7), (0, 10, 1)), ((-18, -11, 6.5), (2, 12, 1)), lens=26)
    return NB('city')


def fNoOneKnows(n):  # この日は、灰がいつやむのか、誰にも分からない（駅の出口から外を見る）
    station(n, seed=170, k=60, sit=0.2, board=False, gates=False)
    for sx in (-1, 1):
        box((sx * 23, -14.2, 4), (34, 0.3, 8), hexc('#d8d2c6'))
    box((0, -14.2, 6.5), (12, 0.3, 3), hexc('#d8d2c6'))
    plane((0, -40, 0.0), (200, 50), hexc('#6e6a64'))
    for k in range(6):
        tw((-30 + k * 12, -60, 0), 10, 8, 30, hexc('#5a5650'), win=hexc('#3a3834'))
    ashfall(n, (-8, 8), (-30, -15), top=10, k=1400, r=0.025, seed=170)
    rnd = random.Random(171)
    for i in range(6):
        crowd_person((-4 + i * 1.6, -11.5 + rnd.uniform(-0.6, 0.6), 0), rnd, rot_z=math.pi + rnd.uniform(-0.3, 0.3), name=f'nk{i}')
    sky(hexc('#2a2826'))
    C(n, ((0, -2, 1.8), (0, -30, 1.6)), ((0, -3, 1.8), (0, -30, 1.7)), lens=28)
    return NB('city')


# ---------------- SCENE 08 つながらない電話（章7） ----------------
def fCalls(n):  # 家族に電話をかけても、つながらない
    ps = station(n, seed=172, k=90, phones=0.9, sit=0.2)
    ash_people(ps)
    C(n, ((4, 18, 1.7), (0, 26, 1.4)), ((3.5, 17.5, 1.7), (0.5, 26, 1.4)), lens=36)
    return NB('city')


def fPhoneNG(n):  # 東京中の人が、同じ時に、電話をかけている（スマホの画面：架空の表示）
    phone_close(n, phone_tex('fj_ph_ng', ['発信できません', '', '※ 架空の表示'][:2], sub=''))
    C(n, ((0.0, -3.4, 0.1), (0, 0, -0.1)), ((0.0, -3.1, 0.1), (0, 0, -0.1)), lens=40)
    return NB('room')


def fMother(n):  # 保育園に子どもを預けた母親が、何度もかけ直す
    station(n, seed=173, k=40, sit=0.2, board=False)
    rnd = random.Random(173)
    m = person((0, 28, 0), hexc('#c46a8a'), skin=SKIN[0], hair=hexc('#2b2420'), name='mom', rot_z=0.3)
    j = arm_to(m, 1, (0.13, -0.05, 1.6))
    link(box((0, 0, -0.62), (0.08, 0.02, 0.15), hexc('#1a1a1c')), j)
    for f in range(1, n, 40):
        O[m['head']].rotation_euler = (0.25, 0, 0); O[m['head']].keyframe_insert('rotation_euler', frame=f)
        O[m['head']].rotation_euler = (-0.05, 0, 0.2); O[m['head']].keyframe_insert('rotation_euler', frame=f + 20)
    box((0, 30.2, 2.0), (6, 0.3, 4), hexc('#d8d2c6'))
    C(n, ((1.4, 25.4, 1.6), (0, 28, 1.45)), ((1.2, 25.8, 1.6), (0, 28, 1.45)), lens=40)
    return NB('city')


def fSending(n):  # 送ったメッセージは、送信中のまま、届かない
    phone_close(n, phone_tex('fj_ph_send', ['送信中…'], spin=True))
    C(n, ((0.0, -3.4, 0.1), (0, 0, -0.1)), ((0.0, -3.1, 0.1), (0, 0, -0.1)), lens=40)
    return NB('room')


# ---------------- SCENE 09 首都高の白線が消える（章8） ----------------
def shutoko(n, seed=181, dusk=True, amb=False, gusts=False, moving=0.6):
    day_light('#c8a888', 0.35)
    ground(size=3000, rgb=hexc('#8a857c'))
    expressway(-600, 600, 0, z=10)
    deck = 10.02
    ash_blanket((-600, 600), (-7, 7), z=0.04, c=hexc('#a8a298')).location.z = deck
    low_town(nx=16, ny=2, pitch=16, seed=seed, cx=0, cy=-40)
    skyline(n, cx=0, cy=200, nx=8, ny=2, pitch=70, hr=(40, 160), seed=seed)
    plane((0, -16, 0.03), (1200, 10), ASPH)
    ashify(0.3)
    ash_sky(0.6 if dusk else 0.4)
    rnd = random.Random(seed)
    cs = []
    for lane in (-4.5, -1.5, 1.5, 4.5):
        x = -300
        while x < 300:
            c = lit_car((x, lane, deck), rot_z=math.pi / 2 if lane < 0 else -math.pi / 2, name='xc', head=True, tail=True)
            drive(c, n, (1 if lane < 0 else -1) * moving * n / FPS, axis=0)
            cs.append(c)
            x += rnd.uniform(6.5, 9)
    for k in range(12):
        c = lit_car((-120 + k * 7.5, -16 + rnd.choice([-2, 2]), 0.03), rot_z=math.pi / 2, name='gc', head=True, tail=True)
    if amb:
        ambulance((-40, -14, 0.03), rot_z=math.pi / 2, n=n)
    ashfall(n, (-60, 60), (-30, 30), z0=deck - 4, top=18, k=1800, r=0.04, seed=seed)
    if gusts:
        for k, c in enumerate(cs[:30:3]):
            ash_gust(n, (c.location.x + 3, c.location.y, deck + 0.6), f0=1 + k * 6, k=6, every=20, r=(1.0, 2.2), a=0.3, drift=(1.5, 0), seed=k)
    return cs


def fShutoko(n):  # 夕方五時。首都高速。路面の白い線が、灰に隠れて見えない
    shutoko(n)
    C(n, ((-40, -2, 12.0), (40, 1, 10)), ((-34, -2, 12.0), (40, 1, 10)), lens=30)
    return NB('city')


def fSkid(n):  # 少しの灰でも、タイヤは雪道のように滑る。前の車が巻き上げた灰で、前が白く煙る
    shutoko(n, seed=182, gusts=True)
    C(n, ((-20, -1.5, 11.6), (20, -1.5, 10.8)), ((-17, -1.5, 11.6), (22, -1.5, 10.8)), lens=30)
    return NB('city')


def fJam(n):  # 道路は、どこまでも渋滞する。人が歩くような速さでしか進まない
    shutoko(n, seed=183, moving=0.4)
    C(n, ((-200, -90, 70), (60, 0, 8)), ((-190, -86, 66), (80, 0, 8)), lens=30)
    return NB('city')


def fAmbulance(n):  # 下の道でも、救急車が、渋滞の中で立ち往生する
    shutoko(n, seed=184, amb=True)
    C(n, ((-56, -26, 3.2), (-40, -14, 1.5)), ((-54, -25, 3.1), (-40, -14, 1.5)), lens=32)
    return NB('city', speaker=[])


# ---------------- SCENE 10 空になる棚（章9） ----------------
def ash_konbini(n, fill, people, seed):
    konbini(n, fill=fill, seed=seed, people=0)
    rnd = random.Random(seed)
    ps = []
    for i in range(people):
        p = crowd_person((rnd.uniform(-5.5, 5.5), rnd.uniform(-4.2, 3.8), 0), rnd, rot_z=rnd.uniform(-3, 3), name=f'kp{i}')
        move(p, [(1, tuple(p.location)), (n, (p.location.x + rnd.uniform(-1.5, 1.5), p.location.y + rnd.uniform(-0.6, 0.6), 0))])
        ps.append(p)
    ash_people(ps)
    return ps


def fKonbini(n):  # 夜八時。新宿のコンビニ。帰れなくなった人たちが押し寄せる
    ash_konbini(n, 0.5, 18, 191)
    C(n, ((-6.5, -4.8, 2.6), (2, 3, 0.8)), ((-6, -4.4, 2.5), (3, 3, 0.8)), lens=24)
    return NB('room')


def fShelvesGo(n):  # 水、おにぎり、パン、カップ麺。棚が、みるみる空になっていく
    konbini(n, fill=0.55, seed=192, people=0)
    rnd = random.Random(192)
    for o in bpy.data.objects:
        if o.name.startswith('item') or 'shelfit' in o.name:
            vanish(o, rnd.randint(int(n * 0.1), int(n * 0.9)))
    cnt = 0
    objs = [o for o in bpy.data.objects if o.parent is None and o.type == 'MESH' and o.dimensions.z < 0.5 and o.location.z > 0.2]
    for o in objs:
        if rnd.random() < 0.85:
            vanish(o, rnd.randint(int(n * 0.1), int(n * 0.9))); cnt += 1
    for i in range(6):
        p = crowd_person((rnd.uniform(-1, 5), rnd.uniform(-3.5, -1.5), 0), rnd, rot_z=rnd.uniform(-1, 1), name=f'ks{i}')
        move(p, [(1, tuple(p.location)), (n, (p.location.x + rnd.uniform(-3, 3), p.location.y, 0))])
    C(n, ((-6, -4.5, 1.9), (2, 4.6, 1.0)), ((-5, -4.0, 1.8), (3, 4.6, 1.0)), lens=28)
    return NB('room')


def fKonbiniOut(n):  # 店の外の道路の灰は、まだうっすらとしか積もっていない
    night_light('#141210', 0.1)
    ground(size=1000, rgb=hexc('#3a3834'))
    plane((0, -10, 0.02), (300, 12), hexc('#4a4844'))
    box((0, 6, 3), (16, 10, 6), hexc('#e8e6e0'))
    g = box((0, 0.95, 1.6), (14, 0.1, 2.8), hexc('#fff6dc'))
    box((0, 0.9, 4.4), (16, 0.2, 1.0), hexc('#3a7a5a'))
    ashify(0.15)
    ash_blanket((-150, 150), (-16, -4), z=0.03, c=hexc('#7a766e'))
    rnd = random.Random(193)
    for i in range(10):
        x = rnd.uniform(-8, 8); y = rnd.uniform(-4, 0)
        p = crowd_person((x, y, 0), rnd, rot_z=rnd.uniform(-3, 3), name=f'ko{i}')
        move(p, [(1, (x, y, 0)), (n, (x + rnd.uniform(-2, 2), y + rnd.uniform(-1, 1), 0))])
    street_lamps([-30, 0, 30], -17, h=7)
    ashfall(n, (-20, 20), (-20, 0), top=10, k=1400, r=0.025, seed=193)
    C(n, ((7, -15, 2.4), (0, 0, 1.8)), ((6, -14, 2.4), (0, 0, 1.8)), lens=30)
    return NB('night')


def fClerk(n):  # 明日の朝、荷物のトラックが来るのかどうか、店員にも分からない
    konbini(n, fill=0.04, seed=194, people=0)
    rnd = random.Random(194)
    box((5.5, -3.5, 0.5), (2.6, 0.8, 1.0), hexc('#d8d4cc'))
    c = person((5.5, -2.8, 0), hexc('#4a8ab0'), skin=SKIN[1], name='clerk', rot_z=math.pi)
    C(n, ((3.0, -6.0, 1.8), (5.5, -2.8, 1.3)), ((3.2, -5.6, 1.75), (5.5, -2.8, 1.35)), lens=34)
    return NB('room')


# ---------------- SCENE 11 灰の中を歩いて帰る（章10） ----------------
def koshu_night(n, walkers=110, seed=201, cars=True, gust=False):
    ps = night_avenue(n, walkers=walkers, seed=seed, speed=1.1)
    rnd = random.Random(seed)
    for p in ps:
        if rnd.random() < 0.7:
            umbrella_on(p, rnd=rnd)
        mask_on(p)
    ashify(0.2)
    ash_blanket((-30, 30), (-1000, 1000), z=0.04, c=hexc('#4a4844'))
    ashfall(n, (-24, 24), (-40, 60), top=16, k=2600, r=0.03, seed=seed)
    if cars:
        for k in range(10):
            c = lit_car((rnd.choice([-5, -2, 2, 5]), rnd.uniform(-200, 200), 0.04), rot_z=math.pi, name=f'kc{k}')
            drive(c, n, rnd.uniform(4, 7) * n / FPS, axis=1)
            if gust:
                ash_gust(n, (c.location.x, c.location.y - 2, 0.6), f0=1, k=10, every=14, r=(1.2, 2.6), a=0.25, drift=(0, 3), seed=k)
    return ps


def fKoshu(n):  # 夜十時。新宿から西へ延びる、甲州街道の歩道
    koshu_night(n)
    C(n, ((0, -40, 7), (16, 20, 1)), ((0, -34, 7), (16, 26, 1)), lens=30)
    return NB('night')


def fKoshuLine(n):  # 歩いて家に帰る人の列が、何キロも続く
    koshu_night(n, walkers=130, seed=202)
    C(n, ((40, -60, 40), (14, 60, 0)), ((38, -50, 38), (14, 70, 0)), lens=30)
    return NB('night')


def fUmbrellas(n):  # 傘をさし、マスクをして、灰の中を歩く
    koshu_night(n, walkers=90, seed=203)
    C(n, ((10, 10, 1.7), (16, 60, 1.4)), ((10, 12, 1.7), (16, 62, 1.4)), lens=34)
    return NB('night')


def fFeet(n):  # 足元では、灰が乾いた砂のように、じゃりじゃりと鳴る
    koshu_night(n, walkers=60, seed=204, cars=False)
    C(n, ((13, -6, 0.35), (16, 10, 0.3)), ((13, -5, 0.35), (16, 11, 0.3)), lens=30)
    return NB('night')


def fGust(n):  # 車が通るたびに灰が舞い上がり、前の人の背中がかすむ
    koshu_night(n, walkers=80, seed=205, gust=True)
    C(n, ((9.5, -8, 1.6), (14, 30, 1.2)), ((9.5, -6, 1.6), (14, 32, 1.2)), lens=32)
    return NB('night')


def fRestHedge(n):  # 目をこすると、よけいに痛む。家まで、まだ何時間も
    koshu_night(n, walkers=50, seed=206, cars=False)
    rnd = random.Random(206)
    box((20.5, 4, 0.35), (1.0, 12, 0.7), hexc('#3a4a3a'))
    p = crowd_person((20.2, 3, 0.0), rnd, rot_z=math.pi / 2, pose='sit', name='rest')
    O[p['rig']].location.z = 0.35
    mask_on(p)
    rub_eyes(p, n, k=0, period=22)
    C(n, ((17.2, 0.2, 1.4), (20.2, 3, 1.0)), ((17.4, 0.4, 1.4), (20.2, 3, 1.0)), lens=34)
    return NB('night')
