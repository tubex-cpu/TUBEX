"""カット：SCENE 12〜21（章11〜20）：江戸の昼の暗闇／2日後／雨／消える明かり／閉じ込め／断水／動けない車／発電所／逃げられない東京／ふもとの町"""
from fs1 import *


# ---------------- SCENE 12 江戸の昼の暗闇（章11・回想は和紙の色） ----------------
def edo(n, night=False, dark=0.0, fall=None, people=8, seed=401, f_dark=None):
    ps = edo_street(n, seed=seed, people=people)
    if night:
        night_light('#141824', 0.15)
        mbox([(x, sy * 5.6, 1.4, 1.4, 0.08, 0.9) for x in range(-70, 71, 18) for sy in (-1, 1)], (1.0, 0.78, 0.45), 'edolit')
    elif f_dark is not None:
        darken(n, f_dark[0], f_dark[1], f_dark[2], f_dark[3], 0.45, -0.3, blue=False)
    else:
        ash_sky(dark)
    if fall:
        ashfall(n, (-30, 30), (-20, 20), top=14, k=fall[0], r=fall[1], c=fall[2], seed=seed)
    return ps


def washi(amt=0.8):
    tint_all('washi', amt)


def fEdoNight(n):  # 三百年前。江戸の町（夜）
    edo(n, night=True, people=0)
    washi(0.7)
    C(n, ((-40, -60, 22), (0, 0, 2)), ((-36, -56, 21), (4, 0, 2)), lens=28)
    return NB('night')


def fEdoFuji(n):  # 富士山は、同じように、朝の十時ごろに噴火した
    day_light('#c8d0cc', 0.45)
    ground(size=20000, rgb=hexc('#8a9a6a'))
    F = fuji((0, 0, 0), 1300, 640, body=hexc('#5f6e84'))
    src = flank_point(F, 1300, 640, 0.33, -math.pi / 4)
    eruption(n, src, f0=1, H=640, k=170, rise=640 * 3.6, drift=(640 * 0.9, 100), grow=int(n * 0.7), r1=640 * 0.55)
    washi(0.85)
    C(n, ((-800, -4400, 200), (200, 0, 700)), ((-760, -4300, 210), (240, 0, 800)), lens=36, clip=20000)
    return NB('wind', rumble=[(1, n, 0.2)])


def fEdoQuake(n):  # 百キロ離れた江戸では、前の晩から地震が続いていた
    edo(n, night=True, people=0, seed=402)
    rnd = random.Random(402)
    for o in bpy.data.objects:
        if o.name.startswith('es') and o.parent is None and rnd.random() < 0.6:
            jitter(o, 6, n, amp=0.06, seed=rnd.randint(0, 99))
    p = kimono_person((0, 0, 0), rnd, rot_z=0.4, name='wake')
    washi(0.7)
    C(n, ((8, -3.5, 2.2), (-4, 3, 1.6)), ((7.6, -3.4, 2.2), (-4, 3, 1.6)), lens=28)
    return NB('night', rumble=[(6, n, 0.2)])


def fEdoThunder(n):  # 昼の前、遠くで雷のような音が鳴る
    edo(n, people=10, seed=403)
    exposure_keys([(1, 0.45), (int(n * 0.4), 0.45), (int(n * 0.4) + 2, 0.85), (int(n * 0.4) + 5, 0.45)])
    washi(0.8)
    C(n, ((-50, 0, 2.0), (40, 0, 3)), ((-46, 0, 2.0), (40, 2, 3)), lens=30)
    return NB('day', rumble=[(int(n * 0.35), int(n * 0.65), 0.3)])


def fHakuseki(n):  # 江戸に住む学者、新井白石が、家の外へ出ると、雪のようなものが降ってくる
    edo(n, people=0, seed=404, fall=(1800, 0.022, hexc('#f4f2ee')))
    rnd = random.Random(404)
    p = kimono_person((2, 0.5, 0), rnd, rot_z=math.pi * 0.85, name='hakuseki', c=hexc('#3a3a4a'))
    arm_to(p, 1, (0.3, -0.45, 1.05))
    link(box((0.3, -0.5, 1.07), (0.2, 0.2, 0.02), hexc('#f4f2ee')), O[p['rig']])
    O[p['head']].rotation_euler = (-0.35, 0, 0)
    washi(0.75)
    C(n, ((4.6, -3.8, 1.8), (2, 0.5, 1.4)), ((4.3, -3.5, 1.8), (2, 0.5, 1.45)), lens=34)
    return NB('day')


def fEdoLightning(n):  # 南西の空には黒い雲が広がり、稲光が何度も走る
    edo(n, people=4, seed=405)
    ash_cloud_layer(260, size=6000, c=hexc('#2e2a28'), a=0.9, f0=1, f1=n, x0=-4500, x1=-2600)
    rnd = random.Random(405)
    for k in range(6):
        f = rnd.randint(10, max(11, n - 10))
        bolt = mbar([((-900 + rnd.uniform(-60, 60), 300 + rnd.uniform(-100, 100), 240), (-880 + rnd.uniform(-60, 60), 300, 120), 3.0),
                     ((-880, 300, 120), (-900 + rnd.uniform(-40, 40), 300, 40), 2.5)], (1.0, 1.0, 0.9), f'bolt{k}', segs=4)
        vanish(bolt, 1)
        bolt.scale = (0, 0, 0); bolt.keyframe_insert('scale', frame=f - 1); bolt.scale = (1, 1, 1); bolt.keyframe_insert('scale', frame=f)
        bolt.scale = (0, 0, 0); bolt.keyframe_insert('scale', frame=f + 3)
        set_interp(bolt, 'CONSTANT', 'scale')
    washi(0.75)
    C(n, ((40, -1, 7), (-400, 60, 90)), ((40, -0.5, 7), (-400, 70, 100)), lens=26)
    return NB('day', rumble=[(1, n, 0.2)])


def fEdoDark(n):  # 灰は江戸の空をおおい、町は、昼なのに暗くなる
    edo(n, people=10, seed=406, f_dark=(1, int(n * 0.7), 0.2, 0.8), fall=(1600, 0.02, hexc('#e8e6e0')))
    washi(0.75)
    C(n, ((-40, -60, 22), (0, 0, 2)), ((-36, -56, 21), (4, 0, 2)), lens=28)
    return NB('day')


def fEdoCandle(n):  # 人々は、昼間の家の中で、明かりをともした
    s = bpy.context.scene
    sky(hexc('#2a2622')); s.view_settings.exposure = 0.15; no_shadow()
    interior_box(7, 6, 2.6, hexc('#a8885a'), hexc('#d8c8a8'))
    box((0, 2.95, 1.3), (3.0, 0.05, 1.6), hexc('#e8dcc0'))
    rnd = random.Random(407)
    cyl((0.6, 0.6, 0.45), 0.05, 0.9, hexc('#3a2a1a'))
    fl = ball((0.6, 0.6, 0.98), 0.07, (1.0, 0.75, 0.35), seg=10, name='flame')
    halo = ball((0.6, 0.6, 0.98), 0.5, (1.0, 0.7, 0.35), a=0.12, seg=12, name='halo')
    for f in range(1, n + 2, 4):
        fl.scale = (1, 1, 1 + 0.25 * math.sin(f * 0.9)); fl.keyframe_insert('scale', frame=f)
    for i in range(3):
        kimono_person((-0.8 + i * 0.7, 0.2 + rnd.uniform(-0.3, 0.3), 0), rnd, rot_z=rnd.uniform(-1, 1), pose='sit', name=f'ec{i}')
    washi(0.6)
    C(n, ((-2.2, -2.4, 1.6), (0.3, 0.6, 0.8)), ((-2.0, -2.2, 1.55), (0.3, 0.6, 0.8)), lens=30)
    return NB('room')


def fEdoBlackAsh(n):  # 夕方になると、降ってくる灰は、白から黒に変わる。二日たっても、やまない
    edo(n, people=6, seed=408, dark=0.55)
    ashfall(n, (-30, 30), (-20, 20), top=14, k=1200, r=0.022, c=hexc('#f0eee8'), seed=1)
    for o in bpy.data.objects:
        if o.name.startswith('ashf'):
            vanish(o, int(n * 0.45))
    ashfall(n, (-30, 30), (-20, 20), top=14, k=2200, r=0.024, c=hexc('#1a1816'), seed=2, f0=int(n * 0.4))
    washi(0.75)
    C(n, ((12, -3.5, 2.4), (-10, 4, 3)), ((11, -3.4, 2.4), (-10, 4, 3.3)), lens=28)
    return NB('wind')


def fEdoCough(n):  # 積もった灰は、風が吹くたびに舞い上がり、江戸の人々は咳が止まらない
    ps = edo(n, people=12, seed=409, dark=0.45)
    ash_blanket((-200, 200), (-6, 6), z=0.03, c=hexc('#2e2a28'))
    rnd = random.Random(409)
    for k in range(4):
        ash_gust(n, (rnd.uniform(-30, 30), rnd.uniform(-3, 3), 0.6), f0=1 + k * 30, k=8, every=40, r=(2.0, 4.0), c=hexc('#3a3634'), a=0.35, drift=(5, 0), seed=k)
    for i, p in enumerate(ps[:6]):
        hanky(p, k=i % 2)
    washi(0.75)
    C(n, ((-20, -3.6, 2.0), (10, 0, 1.4)), ((-18, -3.5, 2.0), (12, 0, 1.4)), lens=30)
    return NB('wind')


def fEdoPoem(n):  # 当時の人は、こんな歌を詠んでいる「行くも帰るも、風ひきて…」
    edo(n, people=0, seed=410, dark=0.45)
    ash_blanket((-200, 200), (-6, 6), z=0.03, c=hexc('#2e2a28'))
    rnd = random.Random(410)
    for i in range(5):
        x = -6 + i * 3
        p = kimono_person((x, rnd.uniform(-1.5, 1.5), 0), rnd, rot_z=rnd.choice([-1, 1]) * math.pi / 2, name=f'ep{i}')
        hanky(p, k=i % 2)
        move(p, [(1, tuple(p.location)), (n, (x + (1 if p.rotation_euler.z < 0 else -1) * 0.9 * n / FPS, p.location.y, 0))])
    ash_gust(n, (0, 0, 0.6), f0=1, k=12, every=30, r=(2.0, 3.5), c=hexc('#3a3634'), a=0.3, drift=(4, 0))
    washi(0.75)
    C(n, ((-10, -4, 1.8), (5, 1, 1.3)), ((-9.5, -3.9, 1.8), (6, 1, 1.3)), lens=30)
    return NB('wind')


def fHongo(n):  # 今も、東京の本郷の地面を掘ると、白い灰の上に黒い灰の層が出てくる（断面・模式）
    s = bpy.context.scene
    sky(hexc('#dfe2e4')); s.view_settings.exposure = 0.5; no_shadow()
    box((0, 0, -3), (16, 8, 6), hexc('#7a6248'))
    for k, (z, h, c) in enumerate([(-0.4, 0.8, hexc('#6a5038')), (-1.6, 1.2, hexc('#8a7050')), (-3.4, 2.0, hexc('#6a5a44'))]):
        box((0, -4.02, z), (16, 0.04, h), c)
    box((0, -4.04, -2.05), (16, 0.05, 0.12), hexc('#f2f0ea'))
    box((0, -4.04, -1.88), (16, 0.05, 0.22), hexc('#1e1c1a'))
    box((0, 0, 0.05), (16, 8, 0.1), hexc('#7a8a5a'))
    rnd = random.Random(411)
    wk = worker((5, -5, 0), rnd, rot_z=0.4, name='dig', vest=hexc('#4a6a8a'))
    C(n, ((-3, -12, -1.0), (0, -4, -1.95)), ((-2.4, -10.5, -1.2), (0, -4, -1.95)), lens=32)
    return NB('silent')


# ---------------- SCENE 13 どかしても、また積もる（章12） ----------------
def fDay2(n):  # 噴火から二日後。新宿の灰は、日ごとに厚くなっていく
    tokyo_street(n, ash=0.55, dark=0.45, cars=10, seed=211, people=6, fall=((-60, 60), (-30, 30), 20, 2200, 0.04))
    ash_blanket((-600, 600), (-18, 18), z=0.06, c=hexc('#a29d94'))
    C(n, ((80, -12, 6), (-40, 0, 3)), ((74, -11, 6), (-40, 0, 3)), lens=26)
    return NB('city')


def fBikes(n):  # 車の屋根も、ビルの植え込みも、駐輪場の自転車も、灰色一色
    day_light('#b7cfe6', 0.5)
    ground(size=600, rgb=hexc('#9a9690'))
    rnd = random.Random(212)
    for k in range(16):
        bike((-8 + k * 1.0, 0, 0), rot_z=math.pi / 2 + rnd.uniform(-0.1, 0.1), down=False, c=rnd.choice([hexc('#3a6a9a'), hexc('#c0503e'), hexc('#2a2a2a'), hexc('#e8e8e4')]))
    box((0, 3, 0.4), (20, 1.2, 0.8), hexc('#7a8a6a'))
    msph([(x, 3, 1.0, 0.7) for x in range(-9, 10, 2)], hexc('#4a7a4a'), 'hedge', sub=1)
    for k in range(3):
        car_s((8 + k * 6, -7, 0), rot_z=math.pi / 2)
    tw((0, 20, 0), 40, 14, 80, hexc('#c9ced3'))
    ashify(0.75, c=ASH)
    ash_sky(0.45)
    ashfall(n, (-14, 14), (-12, 8), top=10, k=1600, r=0.02, seed=212)
    rnd2 = random.Random(213)
    p = crowd_person((10, -2, 0), rnd2, rot_z=math.pi / 2, name='bw'); mask_on(p)
    move(p, [(1, (10, -2, 0)), (n, (10 - 1.0 * n / FPS, -2, 0))])
    C(n, ((-4, -12, 2.4), (0, 1, 0.8)), ((-2.5, -11.5, 2.3), (1, 1, 0.8)), lens=30)
    return NB('city')


def fSweepers(n):  # 灰を掃き集める車と、灰をすくう重機が、休まず走る
    tokyo_street(n, ash=0.5, dark=0.45, cars=0, seed=214, people=0, fall=((-50, 50), (-20, 20), 20, 1800, 0.04))
    ash_blanket((-600, 600), (-18, 18), z=0.06, c=hexc('#a29d94'))
    sw = sweeper((-30, -3, 0.06), rot_z=-math.pi / 2, n=n); drive(sw, n, 2.0 * n / FPS, axis=0)
    wl = wheel_loader((10, 3, 0.06), rot_z=math.pi / 2, n=n)
    dump_truck((24, 4, 0.06), rot_z=math.pi / 2)
    ash_gust(n, (-30, -3, 0.4), f0=1, k=14, every=16, r=(1, 2.2), a=0.3, drift=(2, 0))
    C(n, ((-10, -22, 6), (0, 0, 1)), ((-6, -21, 5.6), (4, 0, 1)), lens=28)
    return NB('city')


def fReAsh(n):  # きれいになった道に、また上から灰が降り積もる（早回し）
    tokyo_street(n, ash=0.5, dark=0.45, cars=0, seed=215, people=0, fall=((-40, 40), (-20, 20), 16, 2600, 0.04))
    ash_blanket((-600, 600), (2, 18), z=0.06, c=hexc('#a29d94'))
    lane = plane((0, -4, 0.07), (1200, 9), ASPH, name='clean')
    color_ramp(lane, [(1, ASPH), (int(n * 0.9), hexc('#a29d94'))])
    sw = sweeper((40, -3, 0.06), rot_z=-math.pi / 2, n=n); drive(sw, n, 3.0 * n / FPS, axis=0)
    C(n, ((-30, -10, 4), (10, -3, 0)), ((-28, -10, 3.8), (14, -3, 0)), lens=28)
    return NB('city')


def fDay2Wide(n):  # 地震なら、揺れは一度で終わる。噴火は、終わらない
    shinjuku(n)
    ashify(0.5)
    ash_sky(0.5)
    ashfall(n, (-80, 80), (-120, -40), top=60, k=2600, r=0.08, seed=216)
    F = fuji((0, 5200, -100), 1300, 640, body=hexc('#4a4e56'))
    src = flank_point(F, 1300, 640, 0.3, -math.pi / 2, (0, 5200, -100))
    eruption(n, src, f0=1, H=640, k=120, white=False, rise=640 * 3, drift=(-300, -2000), grow=20, r1=640 * 0.6)
    C(n, ((-20, -140, 4), (10, 60, 120)), ((-14, -130, 4), (10, 60, 140)), lens=26, clip=20000)
    return NB('city')


def fSweepAgain(n):  # 片付けても、片付けても、空から、次の灰が降ってくる
    tokyo_street(n, ash=0.55, dark=0.5, cars=0, seed=217, people=0, fall=((-30, 30), (-16, 16), 16, 2400, 0.035))
    ash_blanket((-600, 600), (-18, 18), z=0.06, c=hexc('#a29d94'))
    rnd = random.Random(217)
    for i in range(6):
        p = worker((-6 + i * 2.4, -12 + rnd.uniform(-1, 1), 0.06), rnd, rot_z=math.pi + rnd.uniform(-0.4, 0.4), name=f'sa{i}')
        mask_on(p)
        shovel_arms(p, n, seed=i)
    C(n, ((7, -22, 2.6), (0, -12, 1)), ((6.4, -21.6, 2.5), (0, -12, 1)), lens=30)
    return NB('city')


# ---------------- SCENE 14 雨が降る（章13） ----------------
def town_rain(n, seed=221, night=False, mud=True, rain_k=1800, people=0):
    """東京の住宅街（模式）。灰が積もり、雨で泥になる。道は y=0（x 方向）"""
    day_light('#9aa4ae', 0.35) if not night else night_light('#0e1016', 0.0)
    ground(size=2000, rgb=hexc('#8a857c'))
    plane((0, 0, 0.02), (600, 7), ASPH)
    rnd = random.Random(seed)
    for i in range(-10, 11):
        for j in (-1, 1):
            j_house((i * 11 + rnd.uniform(-1, 1), j * 9.5, 0), rot_z=0 if j > 0 else math.pi, rnd=rnd, lit=0.6 if night else None, name=f'th{i}{j}')
            j_house((i * 11 + rnd.uniform(-1, 1), j * 21, 0), rot_z=0 if j > 0 else math.pi, rnd=rnd, lit=0.6 if night else None, name=f'th2{i}{j}')
    utility_poles(list(range(-110, 111, 28)), -4.4)
    ashify(0.5, c=MUD if mud else ASH)
    if not night:
        ash_sky(0.5, exp=0.3)
    if mud:
        m = ash_blanket((-300, 300), (-3.5, 3.5), z=0.06, c=hexc('#5e564a'))
        msph([(rnd.uniform(-60, 60), rnd.uniform(-3, 3), 0.05, 1, rnd.uniform(0.4, 1.4), rnd.uniform(0.4, 1.4), 0.02) for _ in range(80)], hexc('#3e4248'), 'puddle', sub=1)
    rain(n, (-40, 40), (-20, 20), top=16, k=rain_k, seed=seed, c=(0.7, 0.74, 0.78), a=0.45)
    ps = []
    for i in range(people):
        x = rnd.uniform(-20, 20); y = rnd.uniform(-2.5, 2.5)
        p = crowd_person((x, y, 0.06), rnd, rot_z=rnd.choice([-math.pi / 2, math.pi / 2]), name=f'rp{i}')
        umbrella_on(p, rnd=rnd); mask_on(p)
        move(p, [(1, (x, y, 0.06)), (n, (x + (1 if p.rotation_euler.z < 0 else -1) * 0.7 * n / FPS, y, 0.06))])
        ps.append(p)
    return ps


def fRainStarts(n):  # 噴火から四日目。東京に、雨が降り出す
    town_rain(n, mud=False, people=4)
    C(n, ((-40, -2.5, 3.0), (20, 1, 2)), ((-36, -2.4, 3.0), (24, 1, 2)), lens=28)
    return NB('city')


def fMudStreet(n):  # 雨にぬれた灰は、ぬかるんだ田んぼの泥のようになる
    town_rain(n, seed=222, people=3)
    C(n, ((-10, -2.8, 1.4), (10, 0, 0.0)), ((-9, -2.7, 1.35), (12, 0, 0.0)), lens=30)
    return NB('city')


def fBikeFall(n):  # 歩道では、靴が泥に沈み、自転車が滑って倒れる
    town_rain(n, seed=223, people=2)
    rnd = random.Random(223)
    pv = pivot((2, -1.5, 0.06), 0, 'bpv')
    b = bike((0, 0, 0), rot_z=math.pi / 2, down=False)
    b.parent = pv
    rider = crowd_person((0, 0.0, 0.5), rnd, rot_z=-math.pi / 2, name='rider'); rider.parent = pv
    pv.keyframe_insert('location', frame=1); pv.location.x = 6; pv.keyframe_insert('location', frame=int(n * 0.45)); linear(pv, 'location')
    tip(pv, int(n * 0.45), axis=0, ang=-0.5, dur=10)
    # 2026-12-01 社長「画面に何も出ずにバグっている」：カメラ (0,-8) が家（y=-9.5）の中だった → 道の上（家の手前）へ
    C(n, ((-3.5, -3.0, 1.5), (4, -1.5, 0.5)), ((-3.0, -2.9, 1.5), (5, -1.5, 0.5)), lens=30)
    return NB('city', crash=[(int(n * 0.45) + 8, 0.15)])


def fHoodMud(n):  # 細かい灰は雨で流れず、地面や車にこびりつく
    town_rain(n, seed=224)
    c = car_s((0, -1.6, 0.06), rot_z=math.pi / 2, c=hexc('#2f4a6b'))
    link(box((0, -1.5, 1.04), (1.7, 1.3, 0.05), hexc('#6a6256')), c)
    link(box((0, 0.3, 1.57), (1.55, 2.1, 0.04), hexc('#6a6256')), c)
    C(n, ((-3.4, -4.4, 2.0), (-1, -1.6, 1.0)), ((-3.2, -4.2, 1.95), (-0.8, -1.6, 1.0)), lens=32)
    return NB('city')


def fMudDry(n):  # 乾くと、セメントのように固まる
    town_rain(n, seed=225, rain_k=200)
    rnd = random.Random(225)
    cracks(k=40, xr=(-6, 6), yr=(-3, 3), seed=225, c=hexc('#3a342c'))
    C(n, ((-6, -4, 2.2), (0, 0, 0)), ((-5.6, -3.6, 2.1), (0, 0.2, 0)), lens=30)
    return NB('city')


def fMudHeavy(n):  # ぬれた灰は、乾いた時より、ずっと重くなる（屋根の泥）
    town_rain(n, seed=226)
    C(n, ((-30, -3, 9), (-10, 9.5, 6)), ((-28, -3, 9), (-8, 9.5, 6)), lens=28)
    return NB('city')


# ---------------- SCENE 15 消える街の明かり（章14） ----------------
def setagaya(n, seed=231, spark_f=None, blocks_out=None, signal=True):
    town_rain(n, seed=seed, night=True, mud=True)
    for x in range(-110, 111, 28):
        insulator_pole((x, -4.4, 0), n, spark_f=spark_f, seed=x + 200, h=9.0)
    if signal:
        for x in (-30, 30):
            lamp_post((x, 4.2), h=6.0, lit=True)
    return


def fSetagaya(n):  # 夜七時。世田谷の住宅街
    setagaya(n)
    C(n, ((-50, -2.5, 3), (20, 1, 4)), ((-46, -2.4, 3), (24, 1, 4)), lens=28)
    return NB('night')


def fInsulator(n):  # 電柱のてっぺんの、電線を支える白い器具に、ぬれた灰がこびりつく
    setagaya(n, seed=232)
    for o in bpy.data.objects:
        if o.name.startswith('cyl') and abs(o.location.z - 8.68) < 0.5:
            pass
    msph([(x + dx, -4.4, 9.0, 1, 0.11, 0.11, 0.06) for x in range(-110, 111, 28) for dx in (-1, 0, 1)], hexc('#6a6256'), 'wetash', sub=1)
    C(n, ((-2.5, -1.2, 8.0), (0, -4.4, 8.8)), ((-2.3, -1.1, 8.0), (0, -4.4, 8.8)), lens=40)
    return NB('night')


def fSpark(n):  # ばちっ、と青い火花が散り、電気が漏れ出す
    setagaya(n, seed=233, spark_f=6)
    C(n, ((-3.5, -0.8, 7.2), (0, -4.4, 8.8)), ((-3.3, -0.8, 7.3), (0, -4.4, 8.8)), lens=36)
    return NB('night', crash=[(f, 0.08) for f in range(8, n, 40)])


def fBlocksOut(n):  # 住宅街の明かりが、ひと区画ずつ消えていく（上空から）
    night_light('#0a0c12', 0.1)
    ground(size=3000, rgb=hexc('#1a1c22'))
    bl = city_blocks(nx=11, ny=11, pitch=26, seed=234, lit=0.6, night=True, hr=(6, 14))
    lights_out(bl, int(n * 0.1), int(n * 0.9), order='sweep')
    rain(n, (-60, 60), (-80, 40), top=40, k=1800, seed=234, c=(0.6, 0.64, 0.7), a=0.35)
    C(n, ((0, -260, 200), (0, 0, 0)), ((10, -250, 190), (0, 10, 0)), lens=30)
    return NB('night')


def fSignalOff(n):  # 信号が消え、街灯が消える
    town_rain(n, seed=235, night=True)
    s1 = signal_head((6, -4.2, 0), math.pi, n, state='red') if False else None
    pole = box((6, -4.4, 2.5), (0.2, 0.2, 5), hexc('#5a5e64'))
    box((6, -4.4, 5.2), (0.5, 1.4, 0.45), hexc('#2a2e34'))
    sig = ball((6, -4.75, 5.35), 0.16, (1.0, 0.15, 0.1), seg=10, name='sig')
    vanish(sig, int(n * 0.3))
    lamps = [lamp_post((x, 4.2), h=6.0, lit=True) for x in (-20, 0, 20)]
    for k, l in enumerate(lamps):
        vanish(l, int(n * 0.45) + k * 8)
    for o in bpy.data.objects:
        if o.name.startswith('th') and o.parent is None:
            for ch in o.children:
                if ch.data and ch.data.materials and ch.data.materials[0].diffuse_color[0] > 0.9:
                    vanish(ch, int(n * 0.55))
    C(n, ((-14, -2.5, 2.4), (6, -4.4, 4.6)), ((-13, -2.4, 2.4), (6, -4.4, 4.8)), lens=30)
    return NB('night')


def fKengai(n):  # 携帯電話の基地局も、予備の電気が尽きた所から、電波が止まる（スマホ：架空の表示）
    phone_close(n, phone_tex('fj_ph_kengai', ['圏外', 'ネットワークに', '接続できません'], sub='圏外'), night=True)
    C(n, ((0.0, -3.4, 0.1), (0, 0, -0.1)), ((0.0, -3.1, 0.1), (0, 0, -0.1)), lens=40)
    return NB('night')


def fLandline(n):  # 家の固定電話も、使えない
    night_room(n, seed=236, lamp=False)
    rnd = random.Random(236)
    box((1.5, 2.6, 0.45), (1.2, 0.5, 0.9), hexc('#8a6a48'))
    box((1.5, 2.6, 0.95), (0.5, 0.35, 0.1), hexc('#e8e4dc'))
    p = person((1.2, 1.7, 0), hexc('#7a8a9a'), skin=SKIN[1], name='tel', rot_z=math.pi)
    j = arm_to(p, 1, (0.18, -0.05, 1.58))
    link(box((0, 0, -0.62), (0.07, 0.05, 0.22), hexc('#e8e4dc')), j)
    flashlight(p, k=0, beam=3.0, a=0.15)
    C(n, ((-1.0, -1.0, 1.7), (1.3, 2.0, 1.2)), ((-0.8, -0.8, 1.65), (1.3, 2.0, 1.2)), lens=32)
    return NB('night')


def fDarkRain(n):  # 真っ暗な街に、雨の音だけが響く
    town_rain(n, seed=237, night=True, rain_k=2400)
    for o in bpy.data.objects:
        if o.name.startswith('th') and o.parent is None:
            for ch in o.children:
                if ch.data and ch.data.materials and ch.data.materials[0].diffuse_color[0] > 0.9:
                    vanish(ch, 1)
    bpy.context.scene.view_settings.exposure = -0.3
    C(n, ((-30, -2.5, 2.0), (20, 0, 2)), ((-28, -2.4, 2.0), (22, 0, 2)), lens=28)
    return NB('night')


# ---------------- SCENE 16 閉じ込められる人たち（章15） ----------------
def subway(n, walk=False, seed=241):
    tunnel(n, lamps=False, dark=not walk)
    tr = commuter((40, -1.0, 0.0), cars=4, lit=True, stripe=hexc('#f0a020'))
    msph([(x, 5.0, 3.0, 0.12) for x in range(-150, 150, 18)], (0.9, 0.4, 0.3), 'emlamp', sub=1)
    box((0, 3.6, 0.5), (300, 2.2, 1.0), hexc('#5a5852'))
    ps = []
    if walk:
        rnd = random.Random(seed)
        for i in range(14):
            x = 20 - i * 1.6
            p = crowd_person((x, 3.6, 1.0), rnd, rot_z=math.pi / 2, name=f'sw{i}')
            move(p, [(1, (x, 3.6, 1.0)), (n, (x - 0.9 * n / FPS, 3.6, 1.0))])
            if i % 4 == 0:
                flashlight(p, k=1, beam=4.0, a=0.18)
            ps.append(p)
        lead = worker((22, 3.6, 1.0), rnd, rot_z=math.pi / 2, name='crew', vest=hexc('#2a3a5a'))
        move(lead, [(1, (22, 3.6, 1.0)), (n, (22 - 0.9 * n / FPS, 3.6, 1.0))])
        flashlight(lead, k=1, beam=6.0, a=0.2)
    return tr


def fSubway(n):  # 停電した地域では地下鉄も止まる。車内は非常灯の明かりだけ
    subway(n)
    C(n, ((60, -3.8, 2.8), (0, 0.5, 2.2)), ((55, -3.6, 2.6), (0, 0.5, 2.2)), lens=26)
    return NB('room')


def fTrackWalk(n):  # 乗客は、線路の脇を、一列になって歩き、次の駅を目指す
    subway(n, walk=True)
    C(n, ((-30, 1.0, 3.2), (10, 3.6, 1.8)), ((-34, 1.0, 3.2), (4, 3.6, 1.8)), lens=28)
    return NB('room')


def fExitStairs(n):  # 階段を上って地上に出ても、外は真っ暗な灰の雨
    s = bpy.context.scene
    sky(hexc('#08090c')); s.view_settings.exposure = 0.0; no_shadow()
    for k in range(20):
        box((0, k * 0.32, k * 0.18), (3.0, 0.32, 0.18), hexc('#7a7670'))
    box((-1.6, 3, 2.5), (0.2, 8, 5), hexc('#9a968e')); box((1.6, 3, 2.5), (0.2, 8, 5), hexc('#9a968e'))
    box((0, 3, 5.1), (3.4, 8, 0.2), hexc('#9a968e'))
    plane((0, 12, 3.6), (40, 12), hexc('#2a2824'))
    rain(n, (-6, 6), (7, 14), top=8, k=900, seed=242, c=(0.55, 0.58, 0.62), a=0.4)
    rnd = random.Random(242)
    for i in range(5):
        y = i * 0.9; z = y / 0.32 * 0.18
        p = crowd_person((rnd.uniform(-0.8, 0.8), y, z), rnd, rot_z=math.pi, name=f'es{i}')
        move(p, [(1, (p.location.x, y, z)), (n, (p.location.x, y + 0.5 * n / FPS, z + 0.5 * n / FPS * 0.56))])
        if i == 0:
            flashlight(p, k=1, beam=4.0, a=0.16)
    C(n, ((0, -3.5, 1.5), (0, 8, 3.6)), ((0, -3.0, 1.6), (0, 8, 3.7)), lens=28)
    return NB('night')


def bay_tower(n, seed=243, dark=True):
    night_light('#0a0c12', 0.05)
    ground(size=3000, rgb=hexc('#1a1c22'))
    plane((0, 300, -0.5), (3000, 400), hexc('#0e1620'))
    for k, (x, y, h) in enumerate([(0, 0, 160), (60, 30, 140), (-60, 40, 130)]):
        tw((x, y, 0), 34, 34, h, hexc("#3a3e46"), win=hexc("#1c2028"))
        rnd = random.Random(seed + k)
        mbox([(x + rnd.uniform(-15, 15), y - 17.1, z, 2.0, 0.1, 1.4) for z in range(4, h, 4) if rnd.random() < 0.05], (1.0, 0.85, 0.55), 'candle')
    rain(n, (-100, 100), (-80, 0), top=80, k=2000, seed=seed, c=(0.5, 0.52, 0.56), a=0.3)


def fBayTower(n):  # 湾岸の高層マンションでは、エレベーターが止まる
    bay_tower(n)
    C(n, ((-40, -260, 20), (0, 0, 80)), ((-30, -250, 20), (0, 0, 90)), lens=30)
    return NB('night')


def fElevTrap(n):  # 中に閉じ込められた人が、非常ボタンを押し続ける
    elevator_inside(n, dim=True, press=True, seed=244)
    C(n, ((-0.6, -0.8, 1.6), (1.0, -0.6, 1.0)), ((-0.5, -0.85, 1.55), (1.0, -0.6, 1.0)), lens=30)
    return NB('room')


def fElder40(n):  # 四十階に住むお年寄りは、もう、自分の足で下りることができない
    night_room(n, seed=245, lamp=False)
    box((0, 2.95, 1.3), (5.0, 0.05, 2.0), hexc('#0a0c12'))
    below(lambda: city_blocks(nx=8, ny=4, pitch=26, seed=246, lit=0.04, night=True, hr=(6, 30), cy=200), -120)
    rnd = random.Random(245)
    e = person((0.3, 2.2, 0), hexc('#b8a890'), pants=hexc('#5a5048'), hair=hexc('#d8d8d4'), s=0.92, name='old', rot_z=math.pi)
    box((-1.5, 2.0, 0.4), (1.2, 0.8, 0.8), hexc('#6a5a4a'))
    ball((-1.5, 2.0, 0.95), 0.08, (1.0, 0.82, 0.5), seg=8, name='ld')
    C(n, ((-1.6, -2.4, 1.6), (0.3, 2.6, 1.3)), ((-1.4, -2.2, 1.6), (0.3, 2.6, 1.3)), lens=30)
    return NB('night')


def fFamilyStairs(n):  # 赤ちゃんを抱えた家族は、懐中電灯ひとつで、四十階分の階段を上るしかない
    ps = stairwell(n, k=0, seed=247)
    s = bpy.context.scene
    sky(hexc('#050608')); s.view_settings.exposure = -0.2
    rnd = random.Random(247)
    m = person((1.5, -1.0, 0.75), hexc('#7a5a8a'), skin=SKIN[0], name='mom', rot_z=math.pi / 2)
    baby = sphere((0, 0, 0), 0.16, hexc('#f2e6d8'), seg=12); baby.parent = O[m['rig']]; baby.location = (0, -0.25, 1.15)
    hand_chest(m, 0)
    d = person((0.4, -1.0, 0.36), hexc('#3d5a80'), skin=SKIN[1], name='dad', rot_z=math.pi / 2)
    flashlight(d, k=1, beam=5.0, a=0.22)
    for p, (x, z) in ((m, (1.5, 0.75)), (d, (0.4, 0.36))):
        move(p, [(1, (x, -1.0, z)), (n, (x - 0.35 * n / FPS, -1.0, z - 0.35 * n / FPS * 0.36))])
    C(n, ((-3, -6, 1.8), (0.8, -1.0, 1.4)), ((-3.4, -6, 1.6), (0.2, -1.0, 1.2)), lens=26)
    return NB('room')


# ---------------- SCENE 17 水が出ない、流せない（章16） ----------------
def fTapDry(n):  # 翌朝。台所の蛇口をひねっても、水が出ない
    return nTapDry(n)


def fPumpStop(n):  # 停電で、浄水場や水を送るポンプが止まる。高層マンションのポンプも
    day_light('#9aa4ae', 0.35)
    ground(size=2000, rgb=hexc('#8a857c'))
    for k in range(4):
        cyl((-30 + k * 20, 0, 3), 7, 6, hexc('#9aa6a8'), verts=24)
        cyl((-30 + k * 20, 0, 6.1), 7.2, 0.2, hexc('#6a7a8a'), verts=24)
    box((0, -20, 4), (30, 10, 8), hexc('#d8d4cc'))
    mbar([((-30 + k * 20, -6, 1.0), (-30 + k * 20, -15, 1.0), 0.6) for k in range(4)], hexc('#4a6a8a'), 'pipe', segs=8)
    ashify(0.5)
    ash_sky(0.5, exp=0.3)
    ashfall(n, (-60, 60), (-50, 20), top=30, k=1800, r=0.06, seed=251)
    C(n, ((40, -60, 22), (-5, 0, 3)), ((36, -56, 21), (-5, 0, 3)), lens=30)
    return NB('silent')


def fDrainClog(n):  # 雨水の入り口が灰の泥でふさがり、行き場をなくした水が道にあふれる
    town_rain(n, seed=252, rain_k=1200)
    box((3, -3.3, 0.04), (1.2, 0.5, 0.06), hexc('#2a2a2a'))
    box((3, -3.3, 0.08), (1.2, 0.5, 0.04), hexc('#5e564a'))
    w = flood((0, 0, 0), (40, 8), 0.0, 0.2, 1, n, c=hexc('#6a6a64'), a=0.75)
    C(n, ((-3, -6, 1.6), (3, -2, 0)), ((-2.6, -5.6, 1.55), (3, -2, 0)), lens=30)
    return NB('city')


def sewer_section(n, seed=253):
    """下水の管の断面（模式）：地面の下を通る1本の管に、雨水と家の水が流れ込み、底に灰の泥がたまる"""
    s = bpy.context.scene
    sky(hexc('#dfe2e4')); s.view_settings.exposure = 0.5; no_shadow()
    box((0, 2, -4), (40, 4, 8), hexc('#8a7058'))
    box((0, 2, 0.1), (40, 4, 0.2), hexc('#6a6a6e'))
    box((0, -0.01, -4), (40, 0.04, 3.2), hexc('#3a3a3c'))
    box((0, -0.03, -4), (40, 0.04, 2.8), hexc('#dfe4e6'))
    for x, nm in ((-10, '雨水'), (8, '家の水')):
        box((x, -0.03, -1.3), (0.8, 0.04, 2.6), hexc('#cfd4d6'))
        text3d(nm, (x, -0.1, 0.9), 0.9, (0.15, 0.2, 0.35), rot=(math.pi / 2, 0, 0))
    j_house((14, 2.5, 0.2), rnd=random.Random(seed))
    flow_streaks(n, -18, 18, -0.08, -0.06, -4.9, dirv=(1, 0), speed=3, k=60, c=hexc('#5aa0d0'), seed=seed)
    mud = box((0, -0.06, -5.35), (40, 0.04, 0.1), hexc('#6a5a44'))
    mud.keyframe_insert('scale', frame=1); mud.keyframe_insert('location', frame=1)
    mud.scale = (1, 1, 10); mud.location.z = 0.45; mud.keyframe_insert('scale', frame=n); mud.keyframe_insert('location', frame=n)
    rain(n, (-20, 20), (-3, 3), top=14, k=600, seed=seed, c=(0.6, 0.7, 0.8), a=0.4)


def fSewerShare(n):  # 二十三区のおよそ八割では、雨水とトイレや台所の水が同じ下水の管を流れる（断面・模式）
    sewer_section(n)
    C(n, ((0, -34, -1.5), (0, 0, -2.5)), ((0, -31, -1.8), (0, 0, -2.8)), lens=32)
    return NB('silent')


def fPipeMud(n):  # その管の中に、灰の泥がたまっていく（断面・模式）
    sewer_section(n, seed=254)
    C(n, ((-4, -12, -3.6), (0, 0, -4.6)), ((-3, -10.5, -3.8), (1, 0, -4.6)), lens=32)
    return NB('silent')


def fToilet(n):  # トイレの水は、流せない
    return nToilet(n)


def fWaterTruck(n):  # 給水車がたどり着いた公園には、バケツとペットボトルを持った人の長い列
    day_light('#c8d0d8', 0.42)
    ground(size=300, rgb=hexc('#9a9488'))
    ash_blanket((-100, 100), (-100, 100), z=0.04, c=hexc('#a8a298'))
    rnd = random.Random(255)
    t = truck((4, 12, 0), rot_z=math.pi / 2, c=hexc('#3a6ab0'), cargo=hexc('#9ab8d8'))
    for i in range(32):
        y = 8 - i * 1.0; x = rnd.uniform(-0.3, 0.3) + (0 if i < 16 else (i - 16) * 0.8)
        p = crowd_person((x, y, 0), rnd, rot_z=math.pi + rnd.uniform(-0.3, 0.3), name=f'wq{i}')
        mask_on(p)
        box((0.3, -0.1, 0.6), (0.3, 0.3, 0.35), rnd.choice([hexc('#3a6ab0'), hexc('#f0c040'), hexc('#9fd0f0')])).parent = O[p['rig']]
        move(p, [(1, (x, y, 0)), (n, (x, y + 0.8, 0))])
    for i in range(2):
        worker((2 + i * 1.6, 10, 0), rnd, rot_z=math.pi, name=f'wt{i}')
    for i in range(14):
        tree((rnd.uniform(-40, 40), rnd.uniform(20, 40), 0), s=1.6)
    ashify(0.35)
    ash_sky(0.35)
    C(n, ((14, -18, 5), (0, 0, 1)), ((12, -16, 4.6), (0, 2, 1)), lens=28)
    return NB('day')


# ---------------- SCENE 18 動けない車、届かない荷物（章17） ----------------
def mud_slope(n, seed=261, cars=4, trucks=0, fwd=False):
    day_light('#9aa4ae', 0.35)
    def hfn(x, y):
        return max(0.0, x) * 0.12
    terrain((400, 120), 40, hfn, hexc('#5e564a'), 'slope', x0=-200, y0=-60)
    rnd = random.Random(seed)
    for i in range(-14, 15):
        for j in (-1, 1):
            x = i * 11; y = j * 11
            j_house((x, y, hfn(x, y)), rot_z=0 if j > 0 else math.pi, rnd=rnd, name=f'mh{i}{j}')
    ashify(0.5, c=MUD)
    ash_sky(0.5, exp=0.3)
    out = []
    for k in range(cars):
        x = 10 + k * 9; z = hfn(x, 0)
        c = car_s((x, -1.6 + (k % 2) * 3.2, z + 0.05), rot_z=-math.pi / 2)
        c.rotation_euler.y = -math.atan(0.12)
        jitter(c, 1, n, amp=0.04, seed=k)
        out.append(c)
        ash_gust(n, (x + 2.3, c.location.y, z + 0.3), f0=1 + k * 7, k=8, every=24, r=(0.5, 1.0), c=hexc('#5e564a'), a=0.5, rise=0.6, drift=(1.5, 0), seed=k)
    for k in range(trucks):
        x = -40 + k * 18
        t = truck((x, -1.8, hfn(x, 0) + 0.05), rot_z=-math.pi / 2, c=hexc('#f2f2ee'), cargo=hexc('#d9c08a'))
        drive(t, n, 0.6 * n / FPS, axis=0)
    if fwd:
        c = car_s((-60, 1.6, 0.05), rot_z=-math.pi / 2, c=hexc('#3a4a3a'))
        for o in c.children:
            if o.name.startswith('cyl'):
                o.scale = (1.3, 1.3, 1.6)
        c.location.z = 0.3
        drive(c, n, 1.8 * n / FPS, axis=0)
        ash_gust(n, (-62, 1.6, 0.5), f0=1, k=20, every=12, r=(0.8, 1.6), c=hexc('#7a7064'), a=0.4, drift=(1.8, 0))
    return out


def fMudCars(n):  # 灰の泥が積もった道では、ふつうの乗用車が動けなくなる
    mud_slope(n)
    rain(n, (-20, 60), (-20, 20), top=16, k=1200, seed=261, c=(0.7, 0.74, 0.78), a=0.4)
    C(n, ((-20, -3.5, 4), (20, 0, 3)), ((-18, -3.4, 3.8), (22, 0, 3)), lens=28)
    return NB('city')


def fSpin(n):  # 坂道では、タイヤの溝が泥で埋まり、空回りする
    cs = mud_slope(n, seed=262, cars=2)
    for c in cs:
        for o in c.children:
            if o.name.startswith('cyl'):
                o.keyframe_insert('rotation_euler', frame=1); o.rotation_euler.x = n * 0.6; o.keyframe_insert('rotation_euler', frame=n); linear(o, 'rotation_euler')
    C(n, ((6, -6, 2.0), (14, -1.6, 1.6)), ((6.4, -5.8, 2.0), (14, -1.6, 1.6)), lens=32)
    return NB('city')


def fTruckSlow(n):  # 物を運ぶトラックも、思うように進めない。店に荷物が届かない
    mud_slope(n, seed=263, cars=2, trucks=3)
    C(n, ((-70, -3.5, 4), (-30, 0, 2)), ((-66, -3.4, 3.8), (-26, 0, 2)), lens=28)
    return NB('city')


def fShelfStill(n):  # 空になったコンビニの棚は、空のまま、埋まらない
    konbini(n, fill=0.03, seed=264, people=2, night=False)
    C(n, ((-6, -4.5, 1.9), (2, 4.6, 1.0)), ((-5.5, -4.2, 1.85), (2.5, 4.6, 1.0)), lens=28)
    return NB('room')


def f4WD(n):  # 灰の中で、四輪駆動の車だけが、ゆっくりと進んでいく
    mud_slope(n, seed=265, cars=3, fwd=True)
    C(n, ((-70, -3.6, 2.6), (-50, 1.6, 1.0)), ((-58, -3.6, 2.6), (-38, 1.6, 1.0)), lens=30)
    return NB('city')


# ---------------- SCENE 19 発電所と、燃料の船（章18） ----------------
def plant(n, seed=271, workers=False, filters_f=None, haze=0.45):
    day_light('#9aa4ae', 0.4)
    ground(size=3000, rgb=hexc('#8a857c'))
    plane((0, 300, -0.5), (3000, 500), hexc('#4a5a64'))
    box((0, 0, 12), (60, 30, 24), hexc('#d8d4cc'))
    for x in (-15, 15):
        cyl((x, 20, 50), 4, 100, hexc('#e2ddd2'), verts=20)
        mbox([(x, 20, 90 + dz, 8.2, 8.2, 3) for dz in (0, 6)], hexc('#c0503e'), 'band')
    for k in range(3):
        cyl((-60 + k * 18, 30, 8), 7, 16, hexc('#c8c4bc'), verts=24)
    fl = []
    for k in range(6):
        f = box((-25 + k * 10, -15.2, 6), (8, 0.4, 6), hexc('#e8e6e0'))
        if filters_f:
            color_ramp(f, [(1, hexc('#e8e6e0')), (filters_f, hexc('#7a766e'))])
        fl.append(f)
    ashify(0.35)
    ash_sky(haze)
    ashfall(n, (-60, 60), (-60, 0), top=40, k=2200, r=0.06, seed=seed)
    if workers:
        rnd = random.Random(seed)
        for i in range(5):
            p = worker((-24 + i * 10, -17, 0), rnd, rot_z=rnd.uniform(-0.4, 0.4), name=f'pw{i}')
            mask_on(p, goggles=True)
            arm_to(p, 1, (0.2, -0.6, 1.6), f=20 + i * 10)
    return fl


def fPlant(n):  # 一週間後。東京湾沿いの火力発電所
    plant(n)
    C(n, ((-120, -150, 40), (0, 0, 20)), ((-110, -140, 38), (6, 0, 20)), lens=30)
    return NB('sea')


def fFilter(n):  # 吸い込み口のフィルターが、灰ですぐにつまる
    plant(n, seed=272, filters_f=n)
    C(n, ((-6, -40, 6), (-5, -15, 6)), ((-4, -38, 6), (-4, -15, 6)), lens=30)
    return NB('sea')


def fWorkers(n):  # 作業員が何度替えても、灰は、また降ってくる。指の長さほど積もれば止まる
    plant(n, seed=273, workers=True)
    C(n, ((-10, -30, 3.0), (-5, -16, 3)), ((-8, -29, 3.0), (-3, -16, 3)), lens=30)
    return NB('sea')


def fTanker(n):  # 沖では、燃料を運んできた船が、灰で前が見えず、港に入れない
    day_light('#9aa4ae', 0.4)
    plane((0, 0, -0.5), (6000, 6000), hexc('#4a5a64'))
    rnd = random.Random(274)
    for k in range(3):
        t = tanker((rnd.uniform(-300, 300), 300 + k * 160, 0), rot_z=rnd.uniform(-0.3, 0.3))
        bob_rock(t, n, amp=0.3, rot=0.01, seed=k)
    msph([(rnd.uniform(-900, 900), rnd.uniform(600, 1300), rnd.uniform(0, 60), 1, rnd.uniform(60, 120), rnd.uniform(60, 120), rnd.uniform(15, 30)) for _ in range(40)], hexc('#8a8680'), 'haze', sub=1, smooth=True)
    ash_sky(0.5)
    ashfall(n, (-100, 100), (-40, 120), top=60, k=1600, r=0.15, seed=274)
    C(n, ((0, -120, 20), (0, 400, 10)), ((20, -110, 20), (0, 400, 10)), lens=34)
    return NB('sea')


def fDimCity(n):  # 停電は、雨の降った街だけでは、終わらなくなる
    night_light('#0a0c12', 0.1)
    ground(size=3000, rgb=hexc('#1a1c22'))
    bl = city_blocks(nx=13, ny=9, pitch=26, seed=275, lit=0.5, night=True, hr=(8, 50))
    lights_out(bl, int(n * 0.05), int(n * 0.95), order='random')
    C(n, ((-200, -300, 160), (0, 0, 0)), ((-180, -290, 150), (10, 0, 0)), lens=30)
    return NB('night')


# ---------------- SCENE 20 逃げられない東京（章19） ----------------
def fClosedTown(n):  # 一週間たっても、東京の人の多くは、家の中にいる
    town_rain(n, seed=281, mud=False, rain_k=0)
    ashify(0.45)
    ash_sky(0.45)
    ashfall(n, (-40, 40), (-20, 20), top=20, k=1800, r=0.035, seed=281)
    C(n, ((-50, -40, 20), (0, 0, 2)), ((-46, -38, 19), (4, 0, 2)), lens=28)
    return NB('silent')


def fDeadStation(n):  # 電車は動かず、道路は泥と灰で、車も進まない
    yamanote(n, seed=282, dark=0.4)
    for o in bpy.data.objects:
        if o.name.startswith('emu') and o.parent is None:
            o.location.x = 0
    C(n, ((-60, -40, 16), (0, 0, 6)), ((-56, -38, 15), (4, 0, 6)), lens=28)
    return NB('silent')


def fWalkOut(n):  # 東京から出ていく手段は、ほとんど、歩くことしかない
    cs, ps = tokyo_street(n, ash=0.55, dark=0.4, cars=8, seed=283, people=0, fall=((-60, 60), (-30, 30), 20, 1800, 0.04))
    ash_blanket((-600, 600), (-18, 18), z=0.06, c=hexc('#a29d94'))
    rnd = random.Random(283)
    for i in range(30):
        x = rnd.uniform(-60, 20); y = rnd.choice([-14, 14]) + rnd.uniform(-2, 2)
        p = crowd_person((x, y, 0.06), rnd, rot_z=-math.pi / 2, name=f'wo{i}')
        mask_on(p, goggles=rnd.random() < 0.3)
        box((0.0, 0.2, 1.1), (0.4, 0.25, 0.5), hexc('#4a5a7a')).parent = O[p['rig']]
        move(p, [(1, (x, y, 0.06)), (n, (x + 1.1 * n / FPS, y, 0.06))])
    C(n, ((70, -11, 6), (0, 0, 1)), ((66, -11, 5.8), (-4, 0, 1)), lens=28)
    return NB('city')


def home_room(n, seed=284, window=True, outside_ash=True):
    s = bpy.context.scene
    sky(hexc('#6e6a64')); s.view_settings.exposure = 0.35; no_shadow()
    light_dir((0.2, -0.3, 0.9))
    interior_box(7, 6, 2.6, hexc('#b48a63'), hexc('#efe8dc'))
    if window:
        box((0, 2.95, 1.4), (3.0, 0.04, 1.6), hexc('#9a968e'))
        mbox([(0, 2.93, 1.4, 0.05, 0.05, 1.6), (0, 2.93, 2.2, 3.0, 0.05, 0.05), (0, 2.93, 0.6, 3.0, 0.05, 0.05)], hexc('#6a6a6a'), 'frame')
    sofa((1.8, -1.5, 0), rot_z=math.pi)
    return random.Random(seed)


def fTape(n):  # 窓を閉め切り、すき間を、テープでふさぐ
    rnd = home_room(n, seed=285)
    p = person((0.2, 2.3, 0), hexc('#4a6b4a'), skin=SKIN[0], name='tape', rot_z=0)
    arm_to(p, 0, (-0.3, 0.5, 1.7)); arm_to(p, 0, (0.4, 0.5, 1.5))
    tp = box((-1.5, 2.9, 2.2), (0.05, 0.03, 0.06), hexc('#e8d8a0'))
    tp.keyframe_insert('scale', frame=1); tp.keyframe_insert('location', frame=1)
    tp.scale = (60, 1, 1); tp.location.x = 0.0; tp.keyframe_insert('scale', frame=n); tp.keyframe_insert('location', frame=n)
    ashfall(n, (-2, 2), (3.2, 6), top=4, k=500, r=0.012, seed=285)
    C(n, ((-1.4, -1.2, 1.7), (0.2, 2.6, 1.6)), ((-1.2, -1.0, 1.7), (0.2, 2.6, 1.6)), lens=30)
    return NB('room')


def fDustTV(n):  # 細かい灰は、家の中に入り込み、テレビやパソコンのすき間にも入り込む
    rnd = home_room(n, seed=286)
    tv = tv_set((0, 2.6, 1.0), w=1.6)
    box((0, 2.65, 0.3), (2.0, 0.5, 0.6), hexc('#6a5040'))
    laptop((1.2, 1.0, 0.72)); table((1.2, 1.0, 0), w=1.0, d=0.6)
    for i in range(80):
        g = ball((rnd.uniform(-0.8, 0.8), 2.3 + rnd.uniform(-0.1, 0.1), 0.62 + rnd.uniform(0, 0.02)), 0.012, (0.62, 0.6, 0.56), seg=6, name='dust')
        appear(g, 1 + int(i * n * 0.8 / 80), grow=2)
    ashfall(n, (-1.5, 1.5), (0.5, 2.6), top=2.5, k=400, r=0.006, c=hexc('#cfcac0'), seed=286)
    C(n, ((-0.8, 0.8, 1.2), (0, 2.5, 0.9)), ((-0.7, 0.9, 1.15), (0, 2.5, 0.9)), lens=32)
    return NB('room')


def fGoggles(n):  # 外へ出る時は、マスクとゴーグル
    cs, ps = tokyo_street(n, ash=0.5, dark=0.4, cars=2, seed=287, people=0, fall=((-10, 10), (-20, 0), 10, 1600, 0.02))
    rnd = random.Random(287)
    p = crowd_person((7, -14, 0.06), rnd, rot_z=0.1, name='gog')
    mask_on(p, goggles=True)
    move(p, [(1, (7, -14, 0.06)), (n, (7, -14 - 0.5 * n / FPS, 0.06))])
    C(n, ((7.4, -19, 1.65), (7, -14, 1.5)), ((7.4, -19.4, 1.65), (7, -14.8, 1.5)), lens=40)
    return NB('city')


def fCough(n):  # ぜんそくや心臓の病気を持つ人は、息苦しさがひどくなる
    rnd = home_room(n, seed=288)
    e = person((0.6, -1.4, 0.15), hexc('#b8a890'), pants=hexc('#5a5048'), hair=hexc('#d8d8d4'), s=0.92, name='oldc', rot_z=math.pi, pose='sit')
    hand_chest(e, 0)
    hanky(e, k=0)
    C(n, ((-1.0, 0.8, 1.4), (0.6, -1.4, 1.0)), ((-0.8, 0.6, 1.4), (0.6, -1.4, 1.0)), lens=32)
    return NB('room')


def fBalcony(n):  # ベランダの灰を、ちりとりで袋に詰めても、翌朝には、また積もっている
    day_light('#9aa4ae', 0.35)
    box((0, 0, -0.1), (8, 2.5, 0.2), hexc('#c8c4bc'))
    box((0, -1.25, 0.55), (8, 0.1, 1.1), hexc('#c8c4bc'))
    box((0, 1.3, 1.5), (8, 0.2, 3.0), hexc('#e8e4dc'))
    box((0, 1.2, 1.1), (2.4, 0.05, 2.2), hexc('#5a6a7a'))
    ash_blanket((-4, 4), (-1.2, 1.2), z=0.05, c=hexc('#a8a298'))
    below(lambda: town_grid(cx=0, cy=-80, nx=8, ny=4, pitch=14, seed=289), -12)
    ashify(0.45)
    ash_sky(0.45)
    rnd = random.Random(289)
    for i in range(2):
        p = crowd_person((-1.5 + i * 2.2, 0.0, 0.05), rnd, rot_z=rnd.uniform(-0.6, 0.6), name=f'bl{i}')
        mask_on(p)
        shovel_arms(p, n, seed=i)
    bags_ = mbox([(2.8, 0.6, 0.25, 0.5, 0.4, 0.5), (3.3, 0.5, 0.25, 0.5, 0.4, 0.5)], hexc('#e8e4d8'), 'bbag')
    ashfall(n, (-5, 5), (-6, 1), top=8, k=900, r=0.015, seed=289)
    C(n, ((-3.6, -3.4, 2.4), (0.5, 0.4, 0.4)), ((-3.3, -3.2, 2.35), (0.7, 0.4, 0.4)), lens=28)
    return NB('city')


def fBagsDoor(n):  # 灰の袋が、玄関の前に、積み上がっていく
    town_rain(n, seed=290, mud=False, rain_k=0)
    ashify(0.45)
    ash_sky(0.45)
    rnd = random.Random(290)
    items = []
    for k in range(40):
        items.append((rnd.uniform(-2.2, 2.2), -4.3 - rnd.uniform(0, 1.2), 0.22 + (k // 12) * 0.4, 0.72, 0.5, 0.42))
    for k, it in enumerate(items):
        b = box(it[:3], it[3:], hexc('#e8e4d8'))
        appear(b, 1 + int(k * n * 0.85 / len(items)), grow=3)
    ashfall(n, (-10, 10), (-10, 0), top=10, k=1200, r=0.02, seed=290)
    C(n, ((-3, -0.5, 2.2), (0, -5.2, 0.8)), ((-2.8, -0.6, 2.15), (0, -5.2, 0.8)), lens=30)
    return NB('city')


def fHousesStand(n):  # 東京の家は、灰の重みではつぶれない。だから、この灰の中で暮らし続ける
    town_rain(n, seed=291, mud=False, rain_k=0, night=False)
    ashify(0.45)
    ash_sky(0.4)
    ashfall(n, (-40, 40), (-30, 20), top=20, k=1600, r=0.035, seed=291)
    C(n, ((40, -50, 26), (0, 0, 2)), ((36, -48, 25), (-4, 0, 2)), lens=28)
    return NB('silent')


# ---------------- SCENE 21 人のいないふもとの町（章20） ----------------
def foothill(n, seed=301, sag_f=None, paddy=False):
    day_light('#8a8e92', 0.3)
    ground(size=8000, rgb=hexc('#5e5852'))
    plane((0, 0, 0.02), (600, 7), ASPH)
    rnd = random.Random(seed)
    roofs = []
    for i in range(-8, 9):
        for j in (-1, 1):
            r, _ = j_house((i * 12 + rnd.uniform(-1, 1), j * 10, 0), rot_z=0 if j > 0 else math.pi, rnd=rnd, name=f'fh{i}{j}')
            roofs.append(r)
    for k in range(4):
        c = car_s((-30 + k * 18, rnd.choice([-1.6, 1.6]), 0.0), rot_z=math.pi / 2)
    fuji((0, 2400, 0), 1300, 640, body=hexc('#3e3a38'), snow=False)
    ashify(0.75, c=hexc('#4e4842'))
    ash_blanket((-400, 400), (-60, 60), z=0.55, c=hexc('#5a544c'))
    if paddy:
        rice_field(-200, 200, 30, 200, c=hexc('#5a544c'))
    ash_sky(0.7)
    ashfall(n, (-50, 50), (-30, 30), top=24, k=2400, r=0.05, c=hexc('#7a746c'), seed=seed)
    return roofs


def fFoothill(n):  # 富士山のふもと、御殿場や、小山町
    foothill(n)
    C(n, ((-60, -60, 26), (0, 0, 4)), ((-54, -56, 25), (4, 0, 4)), lens=28)
    return NB('wind')


def fKneeAsh(n):  # 灰と石は、ひざの高さを超えて、積もっている
    foothill(n, seed=302)
    rnd = random.Random(302)
    stake = box((2, -2.5, 0.5), (0.08, 0.08, 1.0), hexc('#c8a060'))
    C(n, ((-4, -5, 1.2), (2, 0, 0.5)), ((-3.6, -4.8, 1.2), (2.4, 0, 0.5)), lens=30)
    return NB('wind')


def fRoofSag(n):  # 雨を吸った灰の重みで、古い木の家の屋根が、たわみ、つぶれていく（人のいない家）
    foothill(n, seed=303)
    for o in list(bpy.data.objects):
        if o.name == 'fh01' or (o.parent is not None and o.parent.name == 'fh01'):
            bpy.data.objects.remove(o, do_unlink=True)
    pv = pivot((0, 10.5, 0), 0, 'oldh')
    link(box((0, 0, 2.2), (8, 6, 4.4), hexc('#6a5e50')), pv)
    rf = roof((0, 0, 4.4), 9, 7, 2.2, hexc('#4e4842'), rot_z=math.pi / 2); link(rf, pv)
    ash_r = box((0, 0, 6.3), (8.6, 6.4, 0.5), hexc('#5a544c')); link(ash_r, pv)
    pv.keyframe_insert('scale', frame=1)
    pv.scale = (1.0, 1.0, 0.62); pv.keyframe_insert('scale', frame=int(n * 0.85))
    jitter(pv, int(n * 0.3), int(n * 0.85), amp=0.03, seed=2)
    C(n, ((-6, -2.5, 3.0), (0, 10.5, 3)), ((-5.4, -2.3, 2.9), (0, 10.5, 2.6)), lens=30)
    return NB('wind', crash=[(int(n * 0.85), 0.2)])


def fNoPeople(n):  # 町の人は、もう、ここにはいない
    foothill(n, seed=304)
    C(n, ((-40, -1.5, 2.2), (40, 0, 2)), ((-36, -1.5, 2.2), (44, 0, 2)), lens=30)
    return NB('wind')


def fNoMachine(n):  # 道を開ける重機も、ここまでは入ってこない
    foothill(n, seed=305)
    box((-120, 0, 1.2), (6, 8, 2.4), hexc('#5a544c'))
    C(n, ((-60, -2, 3), (-140, 0, 1)), ((-62, -2, 3), (-142, 0, 1)), lens=30)
    return NB('wind')


def fBuriedPaddy(n):  # 灰に埋もれた田んぼと、人のいない家並みに、灰が降り続ける
    foothill(n, seed=306, paddy=True)
    C(n, ((-80, 200, 30), (0, 20, 2)), ((-74, 196, 29), (4, 20, 2)), lens=28)
    return NB('wind')
