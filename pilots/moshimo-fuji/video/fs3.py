"""カット：SCENE 22〜30（章21〜29）とエンドカード（章30）：15日目／灰の行き先／晴れても舞う灰／山を下りる泥／焼け砂の村／切れた堤防／戻らない田んぼ／一か月後／今も動く灰"""
from fs2 import *


# ---------------- SCENE 22 15日目（章21） ----------------
def fuji_view(n, thin_f=None, seed=311, ash_c=hexc('#5a5450'), sky_dark=0.35, dusk=False, plume=True, crater=False):
    day_light('#a9b4c0', 0.45)
    ground(size=20000, rgb=hexc('#6e6a60'))
    F = fuji((0, 0, 0), 1300, 640, body=hexc('#4f5660'), snow=True, crater=crater)
    if plume:
        src = flank_point(F, 1300, 640, 0.33, -math.pi / 4)
        cs = eruption(thin_f or n, src, f0=1, H=640, k=150, white=False, rise=640 * 3, drift=(640 * 0.6, 0), grow=10, r0=640 * 0.05, r1=640 * 0.45, seed=seed)
        if thin_f is not None:
            rnd = random.Random(seed)
            for o in cs:
                o.keyframe_insert('scale', frame=thin_f)
                o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=thin_f + rnd.randint(int((n - thin_f) * 0.3), max(int((n - thin_f) * 0.3) + 1, n - thin_f)))
    if dusk:
        day_light('#e8a878', 0.3)
        sky_keys([(1, hexc('#e8a878')), (n, hexc('#b08090'))])
    else:
        ash_sky(sky_dark)
    return F


def fDay15Fuji(n):  # 噴火から十五日後
    fuji_view(n)
    C(n, ((-900, -4600, 200), (200, 0, 700)), ((-860, -4500, 210), (220, 0, 760)), lens=36, clip=20000)
    return NB('wind')


def fPlumeThin(n):  # 富士山の噴煙が細くなり、やがて止まる。噴火が終わった
    fuji_view(n, thin_f=int(n * 0.15), seed=312)
    C(n, ((-700, -4300, 180), (200, 0, 600)), ((-680, -4250, 180), (200, 0, 560)), lens=38, clip=20000)
    return NB('wind')


def fDay15Avenue(n):  # この日、東京の灰は、一番厚くなっている（甲州街道と首都高の高架）
    tokyo_street(n, ash=0.75, dark=0.25, cars=14, seed=313, people=0)
    expressway(-600, 600, 0, z=14, w=12)
    ash_blanket((-600, 600), (-6, 6), z=0.1, c=hexc('#bcb6ac')).location.z = 14.0
    ash_blanket((-600, 600), (-18, 18), z=0.14, c=hexc('#bcb6ac'))
    for o in bpy.data.objects:
        if o.name.startswith('tc') and o.parent is None:
            link(box((0, 0.3, 1.6), (1.7, 2.4, 0.12), hexc('#c8c2b8')), o)
    C(n, ((90, -10, 4), (-60, 0, 6)), ((84, -9, 4), (-60, 0, 6.5)), lens=26)
    return NB('silent')


def fNoTracks(n):  # 首都高にも、甲州街道にも、車のタイヤの跡がない
    tokyo_street(n, ash=0.75, dark=0.25, cars=4, seed=314, people=0)
    ash_blanket((-600, 600), (-18, 18), z=0.14, c=hexc('#bcb6ac'))
    rnd = random.Random(314)
    msph([(rnd.uniform(-30, 30), rnd.uniform(-9, 9), 0.15, 1, rnd.uniform(0.6, 1.8), rnd.uniform(0.6, 1.8), 0.04) for _ in range(60)], hexc('#c4beb4'), 'drift', sub=1)
    ash_gust(n, (-10, 0, 0.3), f0=1, k=10, every=40, r=(1.5, 3), a=0.18, rise=0.6, drift=(3, 0))
    C(n, ((-20, -2, 1.0), (20, 0, 0.0)), ((-17, -2, 1.0), (23, 0, 0.0)), lens=30)
    return NB('silent')


def fGreyDesert(n):  # 街は、灰色の砂漠のように、静まり返っている（上空から）
    day_light('#c8c4bc', 0.45)
    ground(size=4000, rgb=hexc('#a8a298'))
    bl = city_blocks(nx=12, ny=12, pitch=30, seed=315, lit=0.0, night=False, hr=(10, 80))
    skyline(n, cx=0, cy=0, nx=4, ny=4, pitch=80, hr=(80, 200), seed=315)
    ashify(0.8, c=hexc('#a8a298'))
    ash_sky(0.25)
    C(n, ((-300, -400, 260), (0, 0, 0)), ((-280, -380, 250), (20, 10, 0)), lens=30)
    return NB('silent')


# ---------------- SCENE 23 灰の行き先（章22） ----------------
def cleanup_street(n, seed=321, loaders=2, dumps=4, workers=8, bags_=True):
    tokyo_street(n, ash=0.6, dark=0.2, cars=0, seed=seed, people=0, sun=True)
    ash_blanket((-600, 600), (-18, 18), z=0.1, c=hexc('#b4aea4'))
    rnd = random.Random(seed)
    for k in range(loaders):
        wheel_loader((-20 + k * 30, 2, 0.1), rot_z=math.pi / 2 + rnd.uniform(-0.3, 0.3), n=n)
    for k in range(dumps):
        d = dump_truck((-60 + k * 14, -5, 0.1), rot_z=-math.pi / 2)
        if k == 0:
            drive(d, n, 3 * n / FPS, axis=0)
    for i in range(workers):
        p = worker((rnd.uniform(-30, 30), rnd.choice([-12, 12]) + rnd.uniform(-1.5, 1.5), 0.1), rnd, rot_z=rnd.uniform(0, 6.28), name=f'cw{i}')
        mask_on(p, goggles=True)
        shovel_arms(p, n, seed=i)
    if bags_:
        for sy in (-1, 1):
            bag_wall(-200, 200, sy * 11.2, z=0.1, rows=2, seed=seed + sy)


def fCleanStart(n):  # 噴火が止まって、灰の片付けが、本当に始まる
    cleanup_street(n)
    C(n, ((80, -12, 14), (0, 0, 1)), ((74, -12, 13), (-4, 0, 1)), lens=28)
    return NB('city')


def fLoaders(n):  # 道路の灰は、重機ですくい、ダンプカーで運び出す
    cleanup_street(n, seed=322, workers=2)
    C(n, ((-34, -16, 5), (-10, 0, 1.5)), ((-30, -15, 4.8), (-6, 0, 1.5)), lens=28)
    return NB('city')


def fBagFill(n):  # 家の灰は、土のう袋に詰めて
    town_rain(n, seed=323, mud=False, rain_k=0)
    ashify(0.5)
    day_light('#c8d4de', 0.45)
    ash_blanket((-300, 300), (-3.5, 3.5), z=0.08, c=hexc('#b4aea4'))
    rnd = random.Random(323)
    for i in range(4):
        p = crowd_person((-3 + i * 2, -2.5 + rnd.uniform(-0.4, 0.4), 0.08), rnd, rot_z=math.pi + rnd.uniform(-0.5, 0.5), name=f'bf{i}')
        mask_on(p)
        shovel_arms(p, n, seed=i)
    for k in range(16):
        b = box((-4 + (k % 8) * 0.8, -4.6 - (k // 8) * 0.55, 0.3), (0.72, 0.5, 0.42), hexc('#e8e4d8'))
        appear(b, 1 + int(k * n * 0.8 / 16), grow=3)
    C(n, ((4, -0.5, 2.4), (-1, -3.5, 0.8)), ((3.7, -0.6, 2.35), (-1, -3.5, 0.8)), lens=30)
    return NB('city')


def park(n, seed=331, mounds=4, people=6):
    day_light('#c8d4de', 0.45)
    ground(size=1200, rgb=hexc('#b4aea4'))
    rnd = random.Random(seed)
    for i in range(30):
        x = rnd.uniform(-90, 90); y = rnd.uniform(-60, 60)
        if abs(x) > 40 or abs(y) > 30:
            tree((x, y, 0), s=rnd.uniform(1.4, 2.0))
    for k in range(mounds):
        bag_mound((-24 + (k % 2) * 34, -10 + (k // 2) * 22, 0), r=rnd.uniform(7, 10), h=rnd.uniform(3, 5), seed=seed + k, name=f'm{k}')
    town_grid(cx=0, cy=0, nx=10, ny=10, pitch=40, seed=seed, skip=lambda x, y: abs(x) < 100 and abs(y) < 80)
    ashify(0.55)
    for i in range(people):
        p = worker((rnd.uniform(-30, 30), rnd.uniform(-30, 30), 0), rnd, rot_z=rnd.uniform(0, 6.28), name=f'pk{i}')
        mask_on(p)
        move(p, [(1, tuple(p.location)), (n, (p.location.x + rnd.uniform(-3, 3), p.location.y + rnd.uniform(-3, 3), 0))])


def fTarps(n):  # 風で飛ばないように、灰の山には、青いシートがかけられる
    park(n)
    C(n, ((-50, -50, 14), (-10, 0, 2)), ((-46, -48, 13.4), (-6, 0, 2)), lens=28)
    return NB('wind')


def fParksFill(n):  # 灰の山は、公園を一つ、また一つと、埋めていく（上空から）
    day_light('#c8d4de', 0.45)
    ground(size=4000, rgb=hexc('#b4aea4'))
    bl = city_blocks(nx=12, ny=12, pitch=30, seed=332, lit=0.0, night=False, hr=(8, 40), skip=lambda x, y: (abs(x - 45) < 20 and abs(y - 45) < 20) or (abs(x + 75) < 20 and abs(y + 15) < 20) or (abs(x - 105) < 20 and abs(y + 105) < 20))
    ashify(0.6)
    for k, (x, y) in enumerate([(45, 45), (-75, -15), (105, -105)]):
        m = bag_mound((x, y, 0), r=17, h=8, seed=k, name=f'pm{k}')
        for o in bpy.data.objects:
            if o.name.startswith('tarp') and abs(o.location.x - x) < 1 and abs(o.location.y - y) < 1:
                appear(o, int(n * (0.2 + 0.25 * k)), grow=10)
        appear(m, int(n * (0.15 + 0.25 * k)), grow=10)
    C(n, ((-120, -230, 170), (20, 0, 0)), ((-112, -220, 164), (24, 0, 0)), lens=30)
    return NB('wind')


# ---------------- SCENE 24 晴れても舞う灰（章23） ----------------
def fSunnyAsh(n):  # 晴れた日も、灰は消えない
    tokyo_street(n, ash=0.6, dark=0.0, cars=4, seed=341, people=4, sun=True)
    ash_blanket((-600, 600), (-18, 18), z=0.08, c=hexc('#c0baae'))
    sky(hexc('#b8cfe6'))
    C(n, ((80, -12, 6), (-40, 0, 3)), ((74, -11, 6), (-40, 0, 3)), lens=26)
    return NB('wind')


def fWindAsh(n):  # 風が吹くたびに、乾いた灰が道から舞い上がり、街が白くかすむ
    tokyo_street(n, ash=0.6, dark=0.0, cars=2, seed=342, people=6, sun=True)
    ash_blanket((-600, 600), (-18, 18), z=0.08, c=hexc('#c0baae'))
    sky(hexc('#c8d4de'))
    for k in range(8):
        ash_gust(n, (-60 + k * 14, RK.uniform(-14, 14), 0.8), f0=1 + k * 10, k=10, every=36, r=(3, 7), c=hexc('#e2ddd4'), a=0.28, rise=4, drift=(6, 0), seed=k, life=90)
    C(n, ((60, -24, 4), (-20, 0, 3)), ((56, -23, 4), (-24, 0, 3)), lens=28)
    return NB('wind')


def fCarAsh(n):  # 車が走るたびに、また舞い上がる
    cs, ps = tokyo_street(n, ash=0.6, dark=0.0, cars=0, seed=343, people=2, sun=True)
    ash_blanket((-600, 600), (-18, 18), z=0.08, c=hexc('#c0baae'))
    for k in range(3):
        c = car_s((-30 - k * 30, -2 - (k % 2) * 4, 0.08), rot_z=-math.pi / 2)
        drive(c, n, 9 * n / FPS, axis=0)
        for f0 in range(1, n, 8):
            pass
        ash_gust(n, (-30 - k * 30 - 2, c.location.y, 0.5), f0=1, k=n // 6, every=6, r=(1.0, 2.4), c=hexc('#e2ddd4'), a=0.3, rise=1.4, drift=(9, 0), seed=k, life=40)
    C(n, ((40, -14, 2.0), (-20, -2, 1.2)), ((38, -14, 2.0), (-14, -2, 1.2)), lens=28)
    return NB('city')


def fHose(n):  # 水で洗い流すと、流れた灰が、下水の管をつまらせる
    town_rain(n, seed=344, mud=False, rain_k=0)
    ashify(0.5)
    day_light('#c8d4de', 0.45)
    ash_blanket((-300, 300), (-3.5, 3.5), z=0.06, c=hexc('#b4aea4'))
    rnd = random.Random(344)
    p = crowd_person((0, -4.2, 0.06), rnd, rot_z=0.3, name='hose')
    j = arm_to(p, 1, (0.2, -0.6, 0.9))
    w = cone((0.3, -1.4, 0.3), 0.15, 1.2, (0.7, 0.85, 1.0), rot=(math.pi / 2 + 0.6, 0, 0), verts=10)
    w.data.materials.clear(); w.data.materials.append(gmat((0.7, 0.85, 1.0), 0.5, 'water'))
    link(w, O[p['rig']])
    vanish(w, int(n * 0.6))
    box((1.2, -2.6, 0.04), (1.0, 0.45, 0.06), hexc('#2a2a2a'))
    flood((1, -2.0, 0), (5, 3), 0.0, 0.1, 1, n, c=hexc('#7a746a'), a=0.8)
    C(n, ((-3.4, -0.6, 2.0), (0.5, -3.6, 0.6)), ((-3.1, -0.7, 2.0), (0.5, -3.6, 0.6)), lens=30)
    return NB('city')


def fLaundry(n):  # 洗濯物は、外に干せない
    day_light('#c8d4de', 0.45)
    box((0, 0, -0.1), (8, 2.5, 0.2), hexc('#c8c4bc'))
    box((0, -1.25, 0.55), (8, 0.1, 1.1), hexc('#c8c4bc'))
    box((0, 1.3, 1.5), (8, 0.2, 3.0), hexc('#e8e4dc'))
    box((0, 1.2, 1.1), (2.4, 0.05, 2.2), hexc('#5a6a7a'))
    cyl((0, 0.2, 2.1), 0.03, 6, hexc('#c0c4c8'), rot=(0, math.pi / 2, 0))
    mbox([(x, 0.2, 2.0, 0.04, 0.04, 0.2) for x in (-2, -1, 0, 1, 2)], hexc('#c0c4c8'), 'hangers')
    ash_blanket((-4, 4), (-1.2, 1.2), z=0.05, c=hexc('#b4aea4'))
    below(lambda: town_grid(cx=0, cy=-80, nx=8, ny=4, pitch=14, seed=345), -12)
    ashify(0.5)
    sky(hexc('#c8d4de'))
    ash_gust(n, (0, -6, -2), f0=1, k=8, every=40, r=(3, 6), c=hexc('#e2ddd4'), a=0.2, rise=3, drift=(4, 0), life=80)
    C(n, ((-3.4, -3.0, 2.0), (0.5, 0.4, 1.6)), ((-3.2, -2.8, 2.0), (0.6, 0.4, 1.6)), lens=28)
    return NB('wind')


def fClosedWindow(n):  # 窓を開けることも、できない
    rnd = home_room(n, seed=346)
    sky(hexc('#c8d4de'))
    p = person((0.3, 2.2, 0), hexc('#c46a4a'), skin=SKIN[1], name='win', rot_z=0)
    ash_gust(n, (0, 6, 1.2), f0=1, k=8, every=40, r=(1.5, 3), c=hexc('#e2ddd4'), a=0.3, rise=1.5, drift=(3, 0), life=80)
    C(n, ((-1.4, -1.2, 1.7), (0.2, 2.6, 1.5)), ((-1.2, -1.0, 1.7), (0.2, 2.6, 1.5)), lens=30)
    return NB('room')


# ---------------- SCENE 25 山を下りる泥（章24） ----------------
def ash_valley(n, rain_=False, flow_f=None, river_mud=None, seed=351):
    day_light('#8a9098', 0.35)
    terrain((360, 400), 72, valley_h, hexc('#5a544c'), 'valley', x0=-180, y0=-200)
    rnd = random.Random(seed)
    pts = [(rnd.uniform(-170, 170), rnd.uniform(-190, 190)) for _ in range(160)]
    ever_trees([(x, y, valley_h(x, y)) for x, y in pts if abs(x) > 14], seed=seed, s=(1.6, 2.6), cols=[hexc('#5a5a50'), hexc('#4e4e46')])
    rv = box((0, 0, 0), (8, 400, 0.4), hexc('#5f8fb0') if river_mud is None else hexc('#7a6248'))
    rv.rotation_euler.x = math.atan(0.12); rv.location.z = 6.3
    if river_mud is not None:
        color_ramp(rv, [(1, hexc('#5f8fb0')), (river_mud, hexc('#7a6248'))])
    ash_sky(0.45, exp=0.3)
    if rain_:
        rain(n, (-60, 60), (-80, 40), top=30, k=2000, seed=seed, c=(0.7, 0.74, 0.78), a=0.4)
    if flow_f is not None:
        flow = msph([(rnd.uniform(-5, 5), y, valley_h(0, y) + 0.8, 1, rnd.uniform(1.0, 2.4), rnd.uniform(1.0, 2.4), 0.6) for y in range(-150, 150, 2)], hexc('#6a5a44'), 'mudflow', sub=1, smooth=True)
        flow.keyframe_insert('location', frame=1)
        flow.location.y = -40; flow.keyframe_insert('location', frame=n); linear(flow, 'location')
        flow.scale = (1, 0.0, 1); flow.keyframe_insert('scale', frame=1)
        flow.scale = (1, 1, 1); flow.keyframe_insert('scale', frame=max(2, flow_f + 40))
        flow_streaks(n, -4, 4, -150, 150, valley_h(0, 0) + 1.2, dirv=(0, -1), speed=8, k=120, c=hexc('#8a7458'), seed=seed)
        rocks = msph([(rnd.uniform(-4, 4), rnd.uniform(-100, 100), valley_h(0, 0) + 1.5, rnd.uniform(0.5, 1.2)) for _ in range(60)], hexc('#3e3a36'), 'rocks', sub=1)
        saw(rocks, n, 1, 60, -60, 90)


def fValley(n):  # 富士山の東のふもとでは、灰が、雨を待っている
    ash_valley(n)
    cam = C(n, ((-60, -160, 60), (0, 40, 10)), ((-54, -150, 58), (0, 50, 10)), lens=28)
    return NB('wind')


def fValleyRain(n):  # 灰が積もった山の斜面では、少しの雨でも、泥が流れ出す
    ash_valley(n, rain_=True, seed=352)
    for k in range(6):
        s_ = mbar([((60 + k * 8, -40 + k * 10, valley_h(60 + k * 8, -40 + k * 10) + 0.3), (20 + k * 4, -46 + k * 10, valley_h(20 + k * 4, -46 + k * 10) + 0.3), 0.6)], hexc('#6a5a44'), f'rill{k}', segs=4)
        grow(s_, 10 + k * 12, 80 + k * 12)
    C(n, ((110, -150, 75), (40, -30, 10)), ((106, -144, 72), (40, -26, 10)), lens=30)
    return NB('wind')


def fSeal(n):  # 灰が、地面のすき間をふさいで、雨をしみこませない（断面・模式）
    s = bpy.context.scene
    sky(hexc('#dfe2e4')); s.view_settings.exposure = 0.5; no_shadow()
    box((0, 0, -2), (16, 6, 4), hexc('#7a6248'))
    rnd = random.Random(353)
    msph([(rnd.uniform(-7.5, 7.5), -3.05, rnd.uniform(-3.6, -0.4), 1, rnd.uniform(0.15, 0.35), 0.02, rnd.uniform(0.15, 0.35)) for _ in range(140)], hexc('#5a4632'), 'pores', sub=1)
    box((0, 0, 0.15), (16, 6, 0.3), hexc('#8a8680'))
    rain(n, (-8, 8), (-3, 3), top=8, k=500, seed=353, c=(0.6, 0.7, 0.85), a=0.5)
    flow_streaks(n, -8, 8, -3.2, -3.1, 0.35, dirv=(1, 0), speed=2.5, k=40, c=hexc('#5aa0d0'), seed=353)
    C(n, ((0, -14, 2.0), (0, 0, -0.5)), ((0.5, -12.5, 1.6), (0.5, 0, -0.5)), lens=34)
    return NB('silent')


def fDebris(n):  # 泥と石の流れが、谷を駆け下り、川へ流れ込む
    ash_valley(n, rain_=True, flow_f=1, seed=354, river_mud=int(n * 0.4))
    C(n, ((-40, -120, 30), (0, -20, 8)), ((-36, -112, 28), (0, -30, 8)), lens=28)
    return NB('wind', roar=[(1, n, 0.4)])


def fSakawa(n):  # 神奈川へ流れる酒匂川に、茶色い濁流が押し寄せる
    day_light('#8a9098', 0.35)
    ground(size=3000, rgb=hexc('#6a7050'))
    w = plane((0, 0, 0.3), (1200, 40), hexc('#7a6248'), name='river')
    for sy in (-1, 1):
        levee(0, -600, 600, w=10, h=4) if False else box((0, sy * 26, 2), (1200, 10, 4), hexc('#6a7a50'))
    flow_streaks(n, -400, 400, -18, 18, 0.5, dirv=(1, 0), speed=9, k=300, c=hexc('#9a8264'), seed=355)
    debris_field(n, -400, 400, -16, 16, 0.6, dirv=(1, 0), speed=7, k=40, seed=355)
    rnd = random.Random(355)
    for i in range(-10, 11):
        j_house((i * 16, -48, 0), rot_z=math.pi, rnd=rnd)
    ash_sky(0.4, exp=0.3)
    rain(n, (-60, 60), (-40, 40), top=30, k=1500, seed=355, c=(0.7, 0.74, 0.78), a=0.35)
    C(n, ((-30, -48, 16), (10, 0, 0)), ((-24, -46, 15.4), (16, 0, 0)), lens=28)
    return NB('wind', roar=[(1, n, 0.45)])


def fSakawaMap(n):  # 噴火が止まった後も、雨が降るたびに、この流れは何度もやってくる（地図・模式）
    kanto_map('fj_kanto_river', river=True, labels=K_LABELS + [('酒匂川', 139.03, 35.37)])
    pts = [(lo, la) for lo, la in SAKAWA]
    for k in range(3):
        for i in range(len(pts) - 1):
            a = KP(*pts[i], 1.5); b = KP(*pts[i + 1], 1.5)
            o = mbar([(a, b, 1.6)], hexc('#9a7a54'), f'sk{k}{i}', segs=6)
            f = int(n * (0.05 + 0.3 * k)) + i * 6
            o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=f)
            o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=f + 4)
            o.keyframe_insert('scale', frame=f + 30); o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=f + 40)
    kanto_cam(n, (139.05, 35.12, 120), (139.08, 35.16, 105))
    return NB('silent')


# ---------------- SCENE 26 焼け砂の村（章25・回想） ----------------
def hoei_village(n, sand=3.0, seed=361, people=0, crushed=True, f_sand=None, fields=True, castle_=False):
    """富士山の東のふもとの村（江戸時代・模式）：茅葺きの家が黒い焼け砂に埋まる"""
    day_light('#a8a090', 0.4)
    ground(size=8000, rgb=hexc('#6a7a4a'))
    rnd = random.Random(seed)
    hs = []
    for i in range(-6, 7):
        for j in range(-2, 3):
            x = i * 16 + rnd.uniform(-2, 2); y = j * 16 + rnd.uniform(-2, 2)
            if crushed and rnd.random() < 0.5:
                flat_house((x, y, 0), rot_z=rnd.uniform(-0.3, 0.3), name=f'hc{i}{j}')
            else:
                thatched((x, y, 0), rot_z=rnd.uniform(-0.2, 0.2), name=f'hv{i}{j}')
    for k in range(4):
        box((-60 + k * 40, 40, 2.5), (6, 5, 5), hexc('#f0ece0'), name='kura')
        roof((-60 + k * 40, 40, 5), 7, 6, 1.8, hexc('#3a3a3a'))
    if fields:
        rice_field(-200, 200, -200, -50, c=hexc('#6a7a4a'))
    fuji((0, 2600, 0), 1300, 640, body=hexc('#4a4a50'), snow=False)
    if sand:
        sb = ash_blanket((-400, 400), (-400, 400), z=sand, c=hexc('#2e2a28'), name='sand')
        if f_sand:
            sb.scale = (1, 1, 0.02); sb.keyframe_insert('scale', frame=1); sb.keyframe_insert('scale', frame=f_sand[0])
            sb.scale = (1, 1, 1); sb.keyframe_insert('scale', frame=f_sand[1])
    ps = []
    for i in range(people):
        p = kimono_person((rnd.uniform(-20, 20), rnd.uniform(-60, -52), sand), rnd, rot_z=rnd.uniform(0, 6.28), name=f'hp{i}')
        ps.append(p)
    return ps


def fHoeiVillage(n):  # 三百年前の噴火で一番ひどい目にあったのは、富士山の東のふもとの村
    hoei_village(n, sand=1.2)
    ash_sky(0.5)
    washi(0.8)
    C(n, ((-80, -140, 40), (0, 0, 2)), ((-74, -134, 38), (4, 0, 2)), lens=28, clip=20000)
    return NB('wind')


def fSand3m(n):  # 今の御殿場から小山町のあたりには、焼けた砂と石が、一番深い所で三メートルも
    hoei_village(n, sand=3.0, f_sand=(1, int(n * 0.8)), seed=362)
    ashfall(n, (-40, 40), (-60, 0), top=20, k=2400, r=0.06, c=hexc('#2a2624'), seed=362)
    ash_sky(0.6)
    washi(0.8)
    C(n, ((-30, -60, 8), (0, 0, 2)), ((-28, -56, 7.6), (2, 0, 2)), lens=28)
    return NB('wind')


def fSandHigh(n):  # 家の天井より、高い厚さ
    hoei_village(n, sand=3.0, seed=363, crushed=False)
    ash_sky(0.5)
    washi(0.8)
    C(n, ((-10, -20, 3.6), (0, 0, 3.0)), ((-9, -19, 3.5), (1, 0, 3.0)), lens=30)
    return NB('wind')


def fKura(n):  # 家も、蔵も、つぶれ、蓄えていた食べ物も、なくなった（中の人は描かない）
    hoei_village(n, sand=1.6, seed=364, crushed=True, fields=False)
    for o in bpy.data.objects:
        if o.name.startswith('kura'):
            o.scale = (1, 1, 0.45)
    ash_sky(0.5)
    washi(0.8)
    C(n, ((-80, 10, 6), (-60, 40, 2)), ((-78, 12, 5.8), (-58, 40, 2)), lens=30)
    return NB('wind')


def fCanal(n):  # 田んぼも畑も、焼け砂に埋まり、水を引く用水路も埋まった
    hoei_village(n, sand=0.0, seed=365)
    rice_field(-200, 200, -200, -50, c=hexc('#2e2a28'))
    cn = box((0, -60, 0.1), (400, 2.0, 0.2), hexc('#5f8fb0'))
    color_ramp(cn, [(1, hexc('#5f8fb0')), (int(n * 0.6), hexc('#2e2a28'))])
    ash_sky(0.45)
    washi(0.8)
    C(n, ((-40, -160, 14), (0, -80, 0)), ((-36, -154, 13.4), (4, -80, 0)), lens=28)
    return NB('wind')


def fHunger(n):  # 村は、ひどい飢えに襲われる（空の米びつ）
    s = bpy.context.scene
    sky(hexc('#2a2622')); s.view_settings.exposure = 0.25; no_shadow()
    interior_box(6, 5, 2.4, hexc('#8a7050'), hexc('#c8b898'))
    box((0, 1.6, 0.4), (1.2, 0.8, 0.8), hexc('#6a5038'))
    box((0, 1.6, 0.42), (1.05, 0.65, 0.78), hexc('#2a1e14'))
    lid = box((0.75, 1.2, 0.05), (1.2, 0.8, 0.06), hexc('#7a5a40'))
    rnd = random.Random(366)
    for i in range(3):
        kimono_person((-1.2 + i * 0.9, 0.4, 0), rnd, rot_z=rnd.uniform(-0.6, 0.6), pose='sit', name=f'hg{i}', c=hexc('#6a5e50'))
    washi(0.7)
    C(n, ((-1.8, -1.8, 1.6), (0, 1.4, 0.5)), ((-1.6, -1.6, 1.55), (0, 1.4, 0.5)), lens=30)
    return NB('room')


def odawara(n, seed=367, people=6, messenger=False):
    day_light('#c8d0cc', 0.45)
    ground(size=4000, rgb=hexc('#8a9a6a'))
    top = castle((0, 30, 0), s=1.6)
    plane((0, -10, 0.02), (400, 8), hexc('#b8a888'))
    rnd = random.Random(seed)
    lord = kimono_person((0, -4, 0), rnd, rot_z=0.0, name='lord', c=hexc('#5a3a6a'))
    for i in range(people):
        kimono_person((-4 + i * 1.6, -7 + rnd.uniform(-0.3, 0.3), 0), rnd, rot_z=math.pi, pose='sit', name=f'rt{i}', c=hexc('#3a4a5a'))
    if messenger:
        m = kimono_person((10, -10, 0), rnd, rot_z=-math.pi / 2, name='msg', c=hexc('#7a6a4a'))
        move(m, [(1, (10, -10, 0)), (n, (10 + 2.2 * n / FPS, -10, 0))])
    washi(0.8)


def fOdawara(n):  # 村を治めていた小田原の殿様は、自分の力では、もう救えなかった
    odawara(n)
    C(n, ((-20, -40, 10), (0, 10, 10)), ((-18, -38, 9.6), (0, 12, 10)), lens=30)
    return NB('wind')


def fLordPlea(n):  # 殿様は、領地の半分を幕府に差し出して、助けを求める
    odawara(n, seed=368, messenger=True)
    C(n, ((-6, -20, 2.4), (6, -8, 1.4)), ((-4, -19, 2.4), (10, -9, 1.4)), lens=30)
    return NB('wind')


def coin_map(n, seed=369, away=None):
    japan_map(name='fj_japan_edo', labels=[('江戸', 139.69, 35.69), ('小田原', 139.16, 35.26), ('大坂', 135.5, 34.69)])
    tint_all('washi', 0.5)
    rnd = random.Random(seed)
    srcs = [(130.6, 32.8), (132.5, 34.4), (133.9, 34.4), (135.2, 34.7), (136.6, 36.6), (138.2, 36.6), (140.1, 38.3), (140.9, 40.8), (139.9, 37.5), (134.4, 35.4), (131.4, 33.9), (136.9, 35.2)]
    E = MP(139.69, 35.69, 0.8)
    for k, (lo, la) in enumerate(srcs):
        for j in range(3):
            c = koban(MP(lo, la, 0.8), r=0.7)
            f0 = 1 + int(n * 0.6 * (k + j * len(srcs)) / (3 * len(srcs)))
            c.keyframe_insert('location', frame=f0)
            c.location = (E[0] + rnd.uniform(-1.5, 1.5), E[1] + rnd.uniform(-1.5, 1.5), 0.8 + j * 0.3); c.keyframe_insert('location', frame=f0 + 40)
            if away and rnd.random() < 0.6:
                c.keyframe_insert('location', frame=away)
                c.location = (E[0] + 30 + rnd.uniform(-3, 3), E[1] + 10 + rnd.uniform(-3, 3), 0.8); c.keyframe_insert('location', frame=away + 40)
    return E


def fCoins(n):  # 幕府は、全国の大名から、お金を集めた（地図・模式）
    coin_map(n)
    map_cam(n, (137.0, 34.6, 60), (137.6, 35.0, 52))
    return NB('silent')


def fCoinsTax(n):  # 米の取れ高、百石につき、金二両。日本中から集めたのは、この時が初めて
    coin_map(n, seed=370)
    map_cam(n, (139.2, 35.2, 26), (139.4, 35.4, 22))
    return NB('silent')


def fCoinsAway(n):  # 集まったお金の、半分以上は、村の救済には使われなかった（地図・模式）
    E = coin_map(n, seed=371, away=int(n * 0.55))
    v = MP(138.95, 35.33, 0.8)
    for k in range(5):
        c = koban(v, r=0.7); c.location.z = 0.8 + k * 0.3
        appear(c, int(n * 0.6), grow=6)
    map_cam(n, (139.3, 35.0, 30), (139.4, 35.2, 26))
    return NB('silent')


def fDig(n):  # 村人たちは、自分たちの手で、田んぼの焼け砂を掘り起こし、運び出した
    hoei_village(n, sand=0.0, seed=372)
    rice_field(-200, 200, -200, -50, c=hexc('#2e2a28'))
    rnd = random.Random(372)
    for i in range(10):
        p = kimono_person((rnd.uniform(-20, 20), rnd.uniform(-80, -64), 0), rnd, rot_z=rnd.uniform(0, 6.28), name=f'dg{i}', c=hexc('#5a5040'))
        shovel_arms(p, n, seed=i)
    for i in range(3):
        p = kimono_person((-24 + i * 2, -60, 0), rnd, rot_z=-math.pi / 2, name=f'cr{i}', c=hexc('#5a5040'))
        link(box((0, 0.25, 1.4), (0.6, 0.5, 0.4), hexc('#8a7a5a')), O[p['rig']])
        move(p, [(1, (-24 + i * 2, -60, 0)), (n, (-24 + i * 2 + 1.0 * n / FPS, -60, 0))])
    ash_sky(0.3)
    washi(0.8)
    C(n, ((-30, -100, 8), (0, -70, 1)), ((-28, -98, 7.6), (2, -70, 1)), lens=28)
    return NB('wind')


def fSandPile(n):  # 運んだ砂は、砂捨て場に、山のように積み上げた
    hoei_village(n, sand=0.0, seed=373)
    rnd = random.Random(373)
    for k in range(3):
        m = cone((-40 + k * 26, -100, 0), 10, 9, hexc('#2e2a28'), verts=24)
        m.keyframe_insert('scale', frame=1)
        m.scale = (1, 1, 1.4); m.keyframe_insert('scale', frame=n)
    for i in range(8):
        p = kimono_person((rnd.uniform(-50, 20), rnd.uniform(-88, -84), 0), rnd, rot_z=math.pi, name=f'sp{i}', c=hexc('#5a5040'))
        link(box((0, 0.25, 1.4), (0.6, 0.5, 0.4), hexc('#2e2a28')), O[p['rig']])
        move(p, [(1, tuple(p.location)), (n, (p.location.x, p.location.y - 0.8 * n / FPS, 0))])
    ash_sky(0.3)
    washi(0.8)
    C(n, ((20, -60, 10), (-20, -100, 4)), ((18, -58, 9.6), (-22, -100, 4)), lens=28)
    return NB('wind')


# ---------------- SCENE 27 切れた堤防（章26・回想） ----------------
def ashigara(n, seed=381, flood_f=None, z1=1.4, rain_=True, breach_f=None, people_roof=False, shallow=False):
    """足柄平野（模式）：酒匂川（y=0、x 方向）と大きな堤防、田んぼと村（y<0）"""
    day_light('#8a9098', 0.35)
    ground(size=4000, rgb=hexc('#6a7a4a'))
    rice_field(-300, 300, -260, -30, c=hexc('#7a8a50'))
    rv = plane((0, 0, 0.6 if shallow else 0.2), (1400, 30), hexc('#b08a5a'), name='river')
    if shallow:
        rv.keyframe_insert('location', frame=1); rv.location.z = 3.6; rv.keyframe_insert('location', frame=n)
    flow_streaks(n, -500, 500, -12, 12, 0.8 if not shallow else 3.8, dirv=(1, 0), speed=8, k=200, c=hexc('#9a8264'), seed=seed)
    lv = box((0, -20, 2.2), (1400, 8, 4.4), hexc('#6a7a50'), name='lvs')
    box((0, 20, 2.2), (1400, 8, 4.4), hexc('#6a7a50'), name='lvn')
    if breach_f is not None:
        gap = box((0, -20, 2.2), (40, 8.4, 4.6), hexc('#7a6248'), name='gap')
        appear(gap, breach_f, grow=8)
    rnd = random.Random(seed)
    roofs = []
    for i in range(-8, 9):
        for j in range(2):
            x = i * 18 + rnd.uniform(-2, 2); y = -90 - j * 20
            thatched((x, y, 0), rot_z=rnd.uniform(-0.2, 0.2), name=f'ag{i}{j}')
            roofs.append((x, y))
    if flood_f is not None:
        flood((0, -150, 0), (1400, 260), -0.2, z1, flood_f, n, c=hexc('#6a5a44'), a=0.92)
        flow_streaks(n, -300, 300, -260, -30, z1 + 0.05, dirv=(0, -1), speed=4, k=150, c=hexc('#8a7458'), seed=seed + 1)
    if rain_:
        rain(n, (-80, 80), (-80, 40), top=40, k=2200, seed=seed, c=(0.7, 0.74, 0.78), a=0.4)
    if people_roof:
        for k in range(3):
            x, y = roofs[5 + k]
            kimono_person((x, y, 5.8), rnd, rot_z=math.pi, name=f'rw{k}', c=hexc('#5a5040'))
    ash_sky(0.3, exp=0.35)
    return roofs


def fSummer(n):  # 噴火の翌年の夏
    ashigara(n, rain_=False)
    sky(hexc('#8a9aa8'))
    washi(0.8)
    C(n, ((-200, -300, 90), (0, -60, 0)), ((-190, -290, 86), (10, -60, 0)), lens=28)
    return NB('wind')


def fHeavyRain(n):  # ふもとに、大雨が降り続く
    ash_valley(n, rain_=True, seed=382)
    washi(0.75)
    C(n, ((-60, -160, 60), (0, 40, 10)), ((-54, -150, 58), (0, 50, 10)), lens=28)
    return NB('wind')


def fSandSlide(n):  # 斜面の灰と、砂捨て場の砂の山が、雨で崩れ、泥の流れになって酒匂川へ
    ash_valley(n, rain_=True, flow_f=1, seed=383)
    washi(0.75)
    C(n, ((-40, -120, 30), (0, -20, 8)), ((-36, -112, 28), (0, -30, 8)), lens=28)
    return NB('wind', roar=[(1, n, 0.35)])


def fShallow(n):  # 川の底は、流れ込んだ灰で、すでに浅くなっていた
    ashigara(n, shallow=True, seed=384)
    washi(0.75)
    C(n, ((-60, -50, 10), (0, 0, 2)), ((-56, -48, 9.6), (4, 0, 2)), lens=28)
    return NB('wind', roar=[(1, n, 0.3)])


def fLeveeBreak(n):  # あふれた泥の水が、酒匂川の大きな堤防を切る
    ashigara(n, seed=385, breach_f=int(n * 0.35), flood_f=int(n * 0.4), z1=0.8)
    washi(0.75)
    C(n, ((-60, -70, 16), (0, -20, 2)), ((-56, -68, 15.4), (2, -24, 2)), lens=28)
    return NB('wind', roar=[(1, n, 0.5)], crash=[(int(n * 0.35), 0.3)])


def fFloodPlain(n):  # 灰まじりの濁流が、足柄平野の田んぼと村を、のみ込む
    ashigara(n, seed=386, breach_f=1, flood_f=1, z1=1.6)
    washi(0.75)
    C(n, ((-200, -300, 90), (0, -60, 0)), ((-190, -290, 86), (10, -60, 0)), lens=28)
    return NB('wind', roar=[(1, n, 0.45)])


def fVillageWater(n):  # 水につかる村が、次々に出た
    ashigara(n, seed=387, breach_f=1, flood_f=1, z1=2.2, rain_=True)
    washi(0.75)
    C(n, ((-60, -150, 12), (0, -100, 2)), ((-56, -148, 11.6), (4, -100, 2)), lens=28)
    return NB('wind', roar=[(1, n, 0.35)])


def fRoofWatch(n):  # 灰を掘り出して、やっと取り戻しかけた田んぼが、また灰の泥に埋まる
    roofs = ashigara(n, seed=388, breach_f=1, flood_f=1, z1=2.4, people_roof=True)
    x, y = roofs[6]
    washi(0.75)
    C(n, ((x, y - 12, 8.5), (x, y - 60, 2)), ((x + 0.5, y - 11.5, 8.4), (x, y - 60, 2)), lens=28)
    return NB('wind', roar=[(1, n, 0.3)])


def fFloodYears(n):  # 川があふれる水害は、この後、およそ百年、繰り返された
    ashigara(n, seed=389, breach_f=1, flood_f=1, z1=1.2, rain_=True)
    exposure_keys([(f, 0.3 if (f // 24) % 2 else 0.15) for f in range(1, n + 2, 24)])
    washi(0.85)
    C(n, ((-300, -400, 160), (0, -60, 0)), ((-280, -380, 150), (10, -60, 0)), lens=28)
    return NB('wind')


# ---------------- SCENE 28 戻らない田んぼ（章27・回想） ----------------
def fields_years(n, seed=391, green=None, people=0, flags=0, barren=True):
    day_light('#c8c0a8', 0.45)
    ground(size=4000, rgb=hexc('#6a6a50'))
    pd = rice_field(-300, 300, -260, -30, c=hexc('#4a443c') if barren else hexc('#6a8a40'))
    if green:
        color_ramp(pd, [(1, hexc('#4a443c'))] + [(int(green * i / 5) + 1, hexc('#4a443c') if i % 2 == 0 and i < 4 else hexc('#62704a')) for i in range(1, 5)] + [(green, hexc('#7a8a50'))])
    rnd = random.Random(seed)
    for i in range(-6, 7):
        for j in range(2):
            thatched((i * 18 + rnd.uniform(-2, 2), -300 - j * 20 + rnd.uniform(-2, 2), 0), rot_z=rnd.uniform(-0.2, 0.2), name=f'fy{i}{j}')
    fuji((0, 2600, 0), 1300, 640, body=hexc('#5f6e84'))
    ps = []
    for i in range(people):
        p = kimono_person((rnd.uniform(-60, 60), rnd.uniform(-200, -60), 0), rnd, rot_z=rnd.uniform(0, 6.28), name=f'fw{i}', c=hexc('#5a5040'))
        shovel_arms(p, n, seed=i)
        ps.append(p)
    for i in range(flags):
        p = kimono_person((rnd.uniform(-20, 20), -280 + rnd.uniform(-8, 8), 0), rnd, rot_z=math.pi + rnd.uniform(-0.3, 0.3), name=f'ik{i}', c=hexc('#5a5040'))
        if i % 3 == 0:
            straw_flag(p)
        move(p, [(1, tuple(p.location)), (n, (p.location.x, p.location.y + 0.8 * n / FPS, 0))])
        ps.append(p)
    return ps


def fBarren(n):  # 噴火から二十年近くたっても、元に戻らない村が、たくさんあった
    fields_years(n)
    washi(0.8)
    C(n, ((-200, -460, 60), (0, -150, 0)), ((-190, -450, 58), (10, -150, 0)), lens=28)
    return NB('wind')


def fYoshimune(n):  # 八代将軍、徳川吉宗は、田中休愚という男に、酒匂川の立て直しを命じる
    day_light('#c8d0cc', 0.45)
    ground(size=4000, rgb=hexc('#8a9a6a'))
    castle((0, 40, 0), s=2.2)
    rnd = random.Random(392)
    kimono_person((0, -2, 0), rnd, rot_z=0, name='shogun', c=hexc('#4a3a5a'))
    kimono_person((0, -6, 0), rnd, rot_z=math.pi, pose='sit', name='kyugu', c=hexc('#5a4a3a'))
    for i in range(4):
        kimono_person((-5 + i * 3.3, -9, 0), rnd, rot_z=math.pi, pose='sit', name=f'ys{i}', c=hexc('#3a4a5a'))
    washi(0.8)
    C(n, ((-14, -24, 4), (0, 0, 4)), ((-12, -22, 3.8), (0, 0, 4.4)), lens=30)
    return NB('wind')


def fKyugu(n):  # 休愚は、あふれ続ける酒匂川の立て直しに、取りかかる
    ashigara(n, seed=393, rain_=False)
    sky(hexc('#a8b4c0'))
    rnd = random.Random(393)
    k = kimono_person((-10, -26, 4.4), rnd, rot_z=math.pi / 2, name='kyugu2', c=hexc('#5a4a3a'))
    arm_to(k, 1, (0.0, -0.6, 1.5))
    for i in range(12):
        p = kimono_person((rnd.uniform(-30, 30), -25 + rnd.uniform(-2, 2), 4.4), rnd, rot_z=rnd.uniform(0, 6.28), name=f'nk{i}', c=hexc('#6a5e50'))
        shovel_arms(p, n, seed=i)
    washi(0.8)
    C(n, ((-22, -40, 7), (-8, -24, 5)), ((-21, -39, 6.8), (-7, -24, 5)), lens=28)
    return NB('wind')


def fPaddyYears(n):  # 小田原の田んぼで、米が噴火の前と同じだけ取れるまで、九十年ほどかかった（年月が流れる）
    fields_years(n, seed=394, green=n, people=10)
    exposure_keys([(f, 0.45 if (f // 18) % 2 else 0.38) for f in range(1, n + 2, 18)])
    washi(0.7)
    C(n, ((-120, -10, 30), (0, -150, 0)), ((-110, -14, 28), (10, -150, 0)), lens=28)
    return NB('wind')


def fMikuriya(n):  # ふもとの御厨の村では、田畑の力が、なかなか戻らなかった
    fields_years(n, seed=395)
    washi(0.8)
    C(n, ((60, -200, 14), (0, -300, 2)), ((56, -204, 13.6), (-4, -300, 2)), lens=28)
    return NB('wind')


def fFamine(n):  # 噴火から、およそ八十年後
    fields_years(n, seed=396)
    ash_sky(0.2)
    washi(0.85)
    C(n, ((-200, -460, 60), (0, -150, 0)), ((-190, -450, 58), (10, -150, 0)), lens=28)
    return NB('wind')


def fIkki(n):  # 大きな飢饉が重なり、村の人たちは、ついに一揆を起こす
    fields_years(n, seed=397, flags=24)
    washi(0.8)
    C(n, ((6, -262, 2.5), (0, -285, 1.6)), ((6, -259, 2.5), (0, -282, 1.6)), lens=30)
    return NB('wind')


def fGenerations(n):  # 三百年前の富士山の灰は、ひ孫の代まで、ふもとの暮らしを苦しめ続けた
    fields_years(n, seed=398, people=4)
    sky_keys([(1, hexc('#c8a888')), (n, hexc('#a88878'))])
    washi(0.85)
    C(n, ((0, -500, 40), (0, 400, 300)), ((0, -490, 42), (0, 400, 330)), lens=30, clip=20000)
    return NB('wind')


# ---------------- SCENE 29 一か月後の東京（章28） ----------------
def fMonth(n):  # 噴火から、一か月後。東京
    shinjuku(n)
    ashify(0.4)
    sky(hexc('#c0ccd8'))
    C(n, ((-20, -120, 3), (10, 60, 120)), ((-14, -110, 3), (10, 60, 140)), lens=26)
    return NB('city')


def fOneLane(n):  # 甲州街道は、片側の車線だけ灰が取り除かれ、トラックが一列に走っている
    tokyo_street(n, ash=0.55, dark=0.1, cars=0, seed=401, people=0, cleared=True, trucks=10, sun=True)
    C(n, ((-60, -12, 10), (40, -3, 1)), ((-56, -12, 9.6), (44, -3, 1)), lens=28)
    return NB('city')


def fBagsWalk(n):  # 歩道の脇には、灰の袋が、どこまでも並んでいる
    tokyo_street(n, ash=0.55, dark=0.1, cars=0, seed=402, people=6, cleared=True, trucks=4, bagsw=True, sun=True)
    C(n, ((-20, -15, 1.8), (40, -11, 0.6)), ((-17, -15, 1.8), (43, -11, 0.6)), lens=30)
    return NB('city')


def fPlatform(n):  # 駅のホームの端にも、掃き集めた灰の袋が積まれている
    day_light('#c0ccd8', 0.45)
    ground(size=2000, rgb=hexc('#8f8a82'))
    box((0, 0, 0.55), (120, 8, 1.1), hexc('#c8c4bc'))
    box((0, 0, 4.5), (120, 9, 0.3), hexc('#d8d4cc'))
    mbox([(x, 0, 2.5, 0.4, 0.4, 4.0) for x in range(-55, 56, 10)], hexc('#9aa0a6'), 'pil')
    rails(-200, 200, -6.5, k=1); rails(-200, 200, 6.5, k=1)
    box((0, -3.6, 1.12), (120, 0.3, 0.02), hexc('#f2c200'))
    bag_wall(40, 58, 2.8, z=1.1, rows=3, seed=403)
    ashify(0.35)
    rnd = random.Random(403)
    for i in range(10):
        p = crowd_person((rnd.uniform(-30, 30), rnd.uniform(-2, 2), 1.1), rnd, rot_z=rnd.uniform(0, 6.28), name=f'pf{i}')
        mask_on(p)
    tr = commuter((-60, -6.5, 0.4), cars=5, lit=True)
    drive(tr, n, 4 * n / FPS, axis=0)
    C(n, ((30, -12, 3.0), (50, 2, 1.4)), ((32, -11, 3.0), (52, 2, 1.4)), lens=30)
    return NB('city')


def fParkTarp(n):  # 公園の灰の山には、青いシートが、かけられたまま
    park(n, seed=404, people=2)
    C(n, ((40, -50, 10), (0, 0, 2)), ((36, -48, 9.6), (-4, 0, 2)), lens=28)
    return NB('wind')


def fWindy(n):  # 風の強い日には、今も、街が白くかすむ
    tokyo_street(n, ash=0.45, dark=0.0, cars=6, carlights=False, seed=405, people=8, cleared=True, sun=True)
    for k in range(8):
        ash_gust(n, (-60 + k * 14, RK.uniform(-14, 14), 0.8), f0=1 + k * 10, k=10, every=36, r=(3, 7), c=hexc('#e2ddd4'), a=0.25, rise=4, drift=(6, 0), seed=k, life=90)
    C(n, ((60, -24, 4), (-20, 0, 3)), ((56, -23, 4), (-24, 0, 3)), lens=28)
    return NB('wind')


def office_month(n, seed=406):
    H = office_floor(n, seed=seed, people=False)
    below(lambda: skyline(n, cx=0, cy=-500, nx=9, ny=5, pitch=70, hr=(40, 200), seed=63), -120)
    ground(size=12000, rgb=hexc('#a8a298')).location.z = -120
    ashify(0.3)
    far_hills(y=-3800, x=(-4000, 4000), k=14, seed=5, c=hexc('#8a9aae'), h=(80, 200))
    far_fuji()
    rnd = random.Random(seed)
    for i in range(5):
        p = crowd_person((-9 + i * 4, -2 + rnd.uniform(-1, 1), 0), rnd, rot_z=math.pi, pose='sit', name=f'om{i}', act='type')
        p.parent = H['floor']
    box((0, -7.9, 0.9), (24, 0.3, 0.06), hexc('#d8d6d0'))
    box((0, -7.75, 0.94), (18, 0.05, 0.02), hexc('#7a766e'))
    return H


def fOffice30b(n):  # 新宿の、三十階のオフィス
    office_month(n)
    C(n, ((-11, 7, 2.4), (3, -6, 1.4)), ((-10, 6, 2.3), (4, -6, 1.5)), lens=24)
    return NB('room')


def fFujiQuiet(n):  # 窓の外、西の空に、噴煙の止まった富士山が見える
    office_month(n, seed=407)
    C(n, ((0, -2, 1.7), (900, -5200, 120)), ((0, -4, 1.7), (900, -5200, 150)), lens=40)
    return NB('room')


def fSill(n):  # 窓の桟には、拭いても拭いても取れない、灰色の筋が残っている
    office_month(n, seed=408)
    rnd = random.Random(408)
    j = empty((0.4, -7.6, 1.0), 'wipe')
    link(box((0, 0, 0), (0.25, 0.12, 0.08), hexc('#f2f2ee')), j)
    link(box((0.2, 0.05, 0.03), (0.35, 0.1, 0.06), SKIN[0]), j)
    for f in range(1, n + 2, 20):
        j.location.x = 0.4 + 0.5 * math.sin(f * 0.16); j.keyframe_insert('location', index=0, frame=f)
    C(n, ((-1.4, -6.2, 1.5), (0.3, -7.75, 0.94)), ((-1.3, -6.3, 1.45), (0.3, -7.75, 0.94)), lens=34)
    return NB('room')


# ---------------- SCENE 30 今も動く灰（章29）・エンドカード（章30） ----------------
def crater_slope(n, seed=411, road=False):
    """宝永火口の下の斜面（模式）：黒い小石と灰の斜面。小さな石が転がり落ちる"""
    day_light('#b8cfe6', 0.5)
    def hfn(x, y):
        return max(0.0, y) * 0.55 + 2 * math.sin(x * 0.05)
    terrain((300, 300), 60, hfn, hexc('#3a3230'), 'slope', x0=-150, y0=-100)
    rnd = random.Random(seed)
    msph([(rnd.uniform(-140, 140), y, hfn(0, y) + 0.2, rnd.uniform(0.2, 0.6)) for y in [rnd.uniform(-90, 190) for _ in range(400)]], hexc('#2a2422'), 'scoria', sub=1)
    for k in range(3):
        pebbles(n, [(rnd.uniform(-30, 30), y, hfn(0, y)) for y in (120, 80, 40, 10, -20)], k=10, r=(0.2, 0.6), seed=seed + k)
    if road:
        plane((0, -60, 0.05), (300, 8), ASPH)
        msph([(rnd.uniform(-20, 20), rnd.uniform(-64, -56), 0.3, rnd.uniform(0.2, 0.7)) for _ in range(60)], hexc('#3a3230'), 'onroad', sub=1)
        box((0, -60, 0.15), (30, 6, 0.3), hexc('#5a4e48'))
    return hfn


def fHoeiCrater(n):  # 富士山の東南の斜面には、三百年前の噴火で開いた、大きな火口が、今も残っている
    day_light('#b8cfe6', 0.5)
    ground(size=20000, rgb=hexc('#6a7a5a'))
    F = fuji((0, 0, 0), 1300, 640, body=hexc('#4f5b6c'), crater=True)
    cx, cy, cz = F['crater']
    C(n, ((cx + 1400, cy - 1800, 300), (cx, cy, cz)), ((cx + 1300, cy - 1700, 320), (cx, cy, cz)), lens=40, clip=20000)
    return NB('wind')


def fSlope(n):  # その下の斜面では、三百年前の灰と黒い小石が、今も少しずつ動いている
    crater_slope(n)
    C(n, ((-30, -60, 30), (0, 60, 30)), ((-26, -56, 30), (2, 60, 32)), lens=30)
    return NB('wind')


def fRoadDebris(n):  # 数年に一度、崩れた灰と石が、ふもとの道路を襲う（人のいない道）
    crater_slope(n, seed=412, road=True)
    C(n, ((-50, -90, 10), (0, -50, 4)), ((-46, -88, 9.6), (2, -50, 4)), lens=30)
    return NB('wind')


def fPebbles(n):  # からから、と、小さな石が、斜面を転がり落ちていく
    hfn = crater_slope(n, seed=413)
    C(n, ((6, 10, 9), (0, 60, 30)), ((6, 12, 10), (0, 60, 32)), lens=34)
    return NB('wind', crash=[(f, 0.05) for f in range(10, n, 23)])


def lesson_tokyo(n, seed=421):
    """夕暮れの富士山と、灰の残る東京の街並み"""
    ground(size=20000, rgb=hexc('#8a857c'))
    skyline(n, cx=0, cy=200, nx=10, ny=4, pitch=70, hr=(40, 200), seed=seed, lit=0.3)
    low_town(nx=16, ny=4, pitch=14, seed=seed, cx=0, cy=-40)
    ashify(0.4)
    fuji((600, 5200, -100), 1300, 640, body=hexc('#3e3a48'))
    day_light('#e8a878', 0.32)
    sky_keys([(1, hexc('#e8a878')), (n, hexc('#c08890'))])
    sun_disc(1.62, 0.05, R=9000, r=200, c=(1.0, 0.62, 0.3))


def fLessonTokyo(n):  # 富士山が噴火しても、東京の家は、灰の重みではつぶれない
    lesson_tokyo(n)
    C(n, ((-60, -520, 150), (300, 5200, 260)), ((-50, -510, 150), (310, 5200, 270)), lens=28, clip=20000)
    return NB('city')


def fLessonHome(n):  # だから、灰が降り出したら、外へ出ず、家の中にとどまってください
    rnd = home_room(n, seed=422)
    sky(hexc('#8a8680'))
    ashfall(n, (-2, 2), (3.2, 6), top=4, k=600, r=0.012, seed=422)
    for i, (x, pose) in enumerate([(-0.6, 'sit'), (0.4, 'sit'), (1.4, 'stand')]):
        crowd_person((x + 0.5, -1.3 if pose == 'sit' else 0.5, 0.15 if pose == 'sit' else 0), rnd, rot_z=math.pi if pose == 'sit' else 0.3, pose=pose, name=f'lh{i}')
    C(n, ((-2.4, -2.6, 1.7), (0.4, 1.8, 1.0)), ((-2.2, -2.4, 1.7), (0.4, 1.8, 1.0)), lens=28)
    return NB('room')


def fLessonMask(n):  # 外へ出る時は、マスクと、ゴーグル
    cs, ps = tokyo_street(n, ash=0.5, dark=0.4, cars=2, seed=423, people=0, fall=((-10, 10), (-20, 0), 10, 1600, 0.02))
    rnd = random.Random(423)
    for i in range(3):
        p = crowd_person((5.8 + i * 1.2, -14, 0.06), rnd, rot_z=0.1, name=f'lm{i}')
        mask_on(p, goggles=True)
        move(p, [(1, (5.8 + i * 1.2, -14, 0.06)), (n, (5.8 + i * 1.2, -14 - 0.5 * n / FPS, 0.06))])
    C(n, ((7.4, -20, 1.65), (7, -14, 1.4)), ((7.4, -20.4, 1.65), (7, -14.8, 1.4)), lens=36)
    return NB('city')


def fLessonRiver(n):  # ふもとの川や谷のそばでは、噴火が止まっても、雨が降ったら、高い所へ
    ash_valley(n, rain_=True, seed=424)
    rnd = random.Random(424)
    for i in range(6):
        x = 40 + i * 2; y = -60 + rnd.uniform(-2, 2)
        p = crowd_person((x, y, valley_h(x, y)), rnd, rot_z=-math.pi / 2, name=f'up{i}')
        umbrella_on(p, rnd=rnd)
        x2 = x + 1.1 * n / FPS
        move(p, [(1, (x, y, valley_h(x, y))), (n, (x2, y, valley_h(x2, y)))])
    C(n, ((20, -90, 20), (50, -60, 14)), ((22, -88, 20), (56, -60, 16)), lens=30)
    return NB('wind')


def fLessonFuji(n):  # 噴火は、いつか止まります。灰との暮らしは、そこから始まります
    lesson_tokyo(n, seed=425)
    C(n, ((-20, -420, 190), (600, 5200, 300)), ((-10, -410, 194), (600, 5200, 320)), lens=34, clip=20000)
    return NB('city')


def fEnd(n):  # エンドカード：夕暮れの東京の高層ビル群と、遠くの富士山
    lesson_tokyo(n, seed=426)
    C(n, ((-80, -560, 160), (300, 5200, 260)), ((-70, -550, 160), (310, 5200, 270)), lens=30, clip=20000)
    return NB('city')
