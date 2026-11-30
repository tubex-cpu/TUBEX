"""v6 の仕上げ（全チャンネル共通の動画の演出ルール、社長指示 2026-11-30：docs/動画の演出ルール.md）。
3D の絵（文字なし）と、文字・図解・画像の重ね合わせを分ける。重ね合わせだけをやり直せる（AI 画像が届いたあとなど）。

  python overlay.py clean <shot>...   … 描画したコマ（720p）→ 文字なしのカット clean/<shot>.mp4（影の人・周辺減光だけ焼き込む）
  python overlay.py ovl <shot>...     … clean/<shot>.mp4 → 1920x1080 に、ゆっくり寄る動き・AI 画像・字幕・強調テロップ・図解（カウントアップ）・
                                        場所のパネル・経過バー・章の見出し・要点カードを重ねて ovl/<shot>.mp4
  python overlay.py final             … ovl/*.mp4 をつなぎ、mix.wav を合わせて neko_full.mp4
  python overlay.py plan              … 強調テロップ・図解・画像の時刻表と、重なり・欠けた画像の記録（$NEKO_OUT/overlay_plan.txt）
  python overlay.py still <秒>...     … その時刻の1コマを $NEKO_OUT/test/v6_<秒>.png に書く（clean/ のカットが必要）
  python overlay.py pack              … 描いたテロップ（透明 PNG）を切り抜いた WebP にまとめる（ディスク節約）
  python overlay.py assets            … 自作イラストと強調テロップの書き出し表 $NEKO_OUT/v6_assets.json（../../../video/scripts/render_v6_assets.mjs が Remotion で描く）

社長指示 2026-11-30：「AI生成の画像待ち →これは画像生成ではなく、Remotionで制作したイラストやアニメーションで対応してみてください」
「強調テロップのパターンが全て同じなので変えたい →添付画像のようにイラストで強調するのもありです」
→ IMAGES の枠は Remotion の自作イラスト（video/src/v6/illus*.tsx、id は ILLUS_PREFIX＋番号）。左下の「（AI）」表示は出さない（自作の絵なので）。
→ 強調テロップは型を使い分ける（title／warn／question／stamp／icon／map、video/src/v6/telop.tsx）。pick_tpl が文言から選び、続けて同じ型にしない。
  EMPH の5つ目に {'tpl': ..., 'icon': ..., 'num': {'to': 32, 'fmt': '…{}…'}} を書くと、その型・アイコン・数字の行に固定する（数字は語りにあるものだけ）。

企画ごとの設定は NEKO_OVL（NEKO_PROJECT_DIR にあるモジュール名。例 ovl_nankai）：
  EMPH   = [(章, 行, '1行目\\n2行目', '赤〜オレンジにする語'), ...]     強調テロップ（台本の語りの言葉だけ・数字は台本にあるものだけ）
  FIGS   = [(章, 行, {'type': ..., ...}), ...]                          数字の行の図解（カウントアップ）
  IMAGES = [(番号, 章, 行[, 秒]), ...]                                   画像の枠（自作イラスト ILLUS_PREFIX＋番号。描けていなければ 3D のまま）
"""
import json, os, sys, glob, subprocess, re, math, importlib, hashlib
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
os.environ.setdefault('NEKO_STYLE', 'v6')
import compose as C

OUT = C.OUT
W, H, FPS = 1920, 1080, 24
CW, CHH = 1280, 720
FONTS = C.FONTS
BLACK = f'{FONTS}/NotoSansCJKjp-Black.otf'
BOLD = f'{FONTS}/NotoSansJP-Bold.otf'
ASSETS = os.environ.get('NEKO_ASSETS', f'{OUT}/v6assets')
TELOP_H = 700
TELOP_STYLE = 'noframe'  # telop.tsx の見た目を変えたら変える（描き直しの印）。2026-11-30 黒枠なし
TELOP_TOP = int(H / 2 - 30 - TELOP_H / 2)  # テロップの絵（1920x700）の中心＝画面の中央の少し上（従来の帯と同じ高さ）
ORANGE = (255, 150, 30)
RED = (238, 52, 40)
WHITE = (255, 255, 255)
_ff = {}


def F(path, size):
    k = (path, size)
    if k not in _ff:
        _ff[k] = ImageFont.truetype(path, size)
    return _ff[k]


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def smooth(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


def ease_out(x):
    x = clamp(x)
    return 1 - (1 - x) ** 3


def cfg():
    sys.path.insert(0, os.environ.get('NEKO_PROJECT_DIR', HERE))
    return importlib.import_module(os.environ['NEKO_OVL'])


# ---------------------------------------------------------------- 時刻表
def image_labels(md):
    """08_ai_images.md の「## 01 …」と「- 画面の表示：「…」」から番号→表示ラベル"""
    lab, cur = {}, None
    for line in open(md, encoding='utf-8'):
        m = re.match(r'^## (\d+)', line)
        if m:
            cur = int(m.group(1))
        m = re.search(r'画面の表示：「(.+)」', line)
        if m and cur is not None:
            lab[cur] = m.group(1)
    return lab


def find_image(d, no):
    for ext in ('png', 'jpg', 'jpeg', 'webp', 'PNG', 'JPG'):
        for nm in (f'{no:02d}.{ext}', f'{no}.{ext}'):
            p = f'{d}/{nm}'
            if os.path.exists(p):
                return p
    return None


def overlaps(a0, a1, b0, b1):
    return a0 < b1 and b0 < a1


_sched = None
def schedule():
    global _sched
    if _sched is not None:
        return _sched
    tl, table = C.tl_info()
    P = cfg()
    T = C._telops()
    chap = {c['no']: c for c in tl['chapters']}
    last_ch = max(chap)
    log = []

    def L(ch, li):
        return chap[ch]['lines'][li]

    titles = []
    for c in tl['chapters']:
        if 0 < c['no'] < last_ch:
            fl = c['lines'][0]['start'] if c['lines'] else c['start'] + 3
            titles.append((c['start'], fl + 0.45))
    # 画像の枠 → 自作イラスト（Remotion）。社長指示 2026-11-30
    prefix = getattr(P, 'ILLUS_PREFIX', os.environ['NEKO_OVL'].split('_')[-1][:1])
    images = []
    for row in P.IMAGES:
        no, ch, li = row[:3]
        dur = row[3] if len(row) > 3 else 5.5
        t0 = L(ch, li)['start'] - 0.3
        nf = int(round(dur * FPS)) + 2
        iid = f'{prefix}{no:02d}'
        d = f'{ASSETS}/illus/{iid}_{nf}'
        if not os.path.exists(f'{d}/.done'):
            log.append(f'イラストがまだない（3Dのまま）: {iid} 章{ch} 行{li} {t0:.1f}s')
        images.append({'no': no, 'id': iid, 'dir': d, 'frames': nf, 't0': t0, 't1': t0 + dur, 'dir_': 1 if no % 2 else -1})
    # 図解
    figs = []
    for ch, li, spec in P.FIGS:
        span = spec.get('span', 1)
        t0 = L(ch, li)['start'] - 0.15 + spec.get('dt', 0)
        t1 = L(ch, li + span - 1)['end'] + spec.get('hold', 0.9)
        if 'dur' in spec:
            t1 = t0 + spec['dur']
        for a, b in titles:
            if overlaps(t0, t1, a, b):
                t0 = max(t0, b + 0.1)
        t1 = max(t1, t0 + spec.get('min', 3.2))  # 短い行でも、数字が読めるだけ出しておく
        for im in images:
            if overlaps(t0, t1, im['t0'], im['t1']):
                if im['t0'] >= t0 + 2.5:
                    t1 = im['t0'] - 0.1
                else:
                    log.append(f'図解と画像が重なる → 図解を出さない: 章{ch} 行{li}'); t0 = t1
        if t1 - t0 < 1.5:
            continue
        figs.append({'t0': t0, 't1': t1, 'spec': spec, 'ch': ch, 'li': li})
    figs.sort(key=lambda f: f['t0'])
    for a, b in zip(figs, figs[1:]):
        a['t1'] = min(a['t1'], b['t0'] - 0.1)
    # 強調テロップ（タイトル・画像・図解のあと、1カットに1つまで、約3秒）
    def shot_at(t):
        for r in table:
            if r['start'] <= t < r['end']:
                return r['shot']
        return None
    blockers = [(a, b) for a, b in titles] + [(i['t0'], i['t1']) for i in images] + [(f['t0'], f['t1']) for f in figs]
    blockers.sort()
    emph, used = [], set()
    for row in P.EMPH:
        ch, li, text, key = row[:4]
        l = L(ch, li)
        t0 = l['start'] + 0.1
        for _ in range(4):
            hit = [b for b in blockers if overlaps(t0, t0 + 0.6, b[0], b[1])]
            if not hit:
                break
            t0 = max(b[1] for b in hit) + 0.15
        nxt = [b[0] for b in blockers if b[0] > t0] + [e['t0'] for e in emph if e['t0'] > t0]
        t1 = min([t0 + 3.0] + [x - 0.1 for x in nxt])
        if t0 > l['end'] + 1.5 or t1 - t0 < 1.8:
            log.append(f'強調テロップを出さない（空きがない）: 章{ch} 行{li} {text!r}'); continue
        sh = shot_at(t0)
        if sh in used:
            log.append(f'強調テロップを出さない（同じカットに2つ目）: 章{ch} 行{li} {text!r}'); continue
        if key and key not in text:
            log.append(f'強調の語が文言にない: {key!r} / {text!r}')
        used.add(sh)
        emph.append({'t0': t0, 't1': t1, 'text': text, 'key': key, 'ch': ch, 'li': li, 'opt': row[4] if len(row) > 4 else {}, 'line': l['text']})
    emph.sort(key=lambda e: e['t0'])
    prev = []
    for i, e in enumerate(emph):
        nxt = emph[i + 1]['opt'].get('tpl') if i + 1 < len(emph) else None  # 次が型を固定していれば、それとも同じにしない
        tpl, icon = pick_tpl(e, prev, last_ch, nxt)
        e['tpl'], e['icon'] = tpl, icon
        e['num'] = e['opt'].get('num')
        prev.append(tpl)
        nf = max(1, int(round((e['t1'] - e['t0']) * FPS)))
        hh = hashlib.md5(json.dumps([e['text'], e['key'], e['num'], icon, TELOP_STYLE], ensure_ascii=False).encode()).hexdigest()[:6]
        e['frames'] = nf
        e['dir'] = f'{ASSETS}/telop/{e["ch"]:02d}_{e["li"]:02d}_{tpl}_{nf}_{hh}'
    # 字幕
    subs = []
    for c in tl['chapters']:
        for l in c['lines']:
            subs += C.split_sub(l['text'], l['start'] - 0.1, l['end'] + 0.25)
    # 要点カード（強調テロップ・図解・画像と重なるものは出さない）
    cards = []
    for cno, li, txt in T.POINTS:
        l = L(cno, li)
        cards.append([l['start'] - 0.05, l['end'] + 1.0, txt])
    cards.sort()
    for i in range(len(cards) - 1):
        cards[i][1] = min(cards[i][1], cards[i + 1][0] - 0.05)
    busy = [(e['t0'], e['t1']) for e in emph] + [(f['t0'], f['t1']) for f in figs] + [(i['t0'], i['t1']) for i in images]
    cards = [c for c in cards if not any(overlaps(c[0], c[1], a - 0.3, b + 0.3) for a, b in busy)]
    _sched = {'tl': tl, 'table': table, 'chap': chap, 'last_ch': last_ch, 'titles': titles, 'images': images,
              'figs': figs, 'emph': emph, 'subs': subs, 'cards': cards, 'log': log, 'T': T}
    return _sched


# ---------------------------------------------------------------- 強調テロップの型（社長指示 2026-11-30「強調テロップのパターンが全て同じなので変えたい」）
ICONS = [('津波', 'wave'), ('新幹線', 'train'), ('電車', 'train'), ('列車', 'train'), ('地下鉄', 'train'), ('滑走路', 'plane'), ('エンジン', 'plane'),
         ('欠航', 'plane'), ('エレベーター', 'building'), ('おにぎり', 'shelf'), ('棚', 'shelf'), ('店', 'shelf'), ('荷物', 'shelf'), ('電池', 'bolt'),
         ('停電', 'bolt'), ('発電', 'bolt'), ('電気', 'bolt'), ('非常', 'bolt'), ('噴火', 'volcano'), ('灰', 'ash'), ('電話', 'phone'), ('スマホ', 'phone'),
         ('屋根', 'house'), ('家', 'house'), ('ビル', 'building'), ('時間', 'clock'), ('昼', 'clock'), ('夜', 'clock'), ('火', 'flame'), ('雨', 'drop'),
         ('水', 'drop'), ('波', 'wave'), ('川', 'wave'), ('海', 'wave')]  # 先にあるものほど優先
PLACES = ['東京', '大阪', '名古屋', '宮城', '伊勢湾', '江戸', '酒匂川', '公園', '下流の村', '東と西', '東へ', '日本中', '日本の', '高知', '駅に',
          '地下', '自分の町', '真下の海', '高い所へ']
WARN = ['津波です', '巨大地震', '噴火し', '逃げ', '時間がない', '止まる', '止まって', '停電', '崩れ', '押し寄せ', '堤防', '立っていられない',
        '警戒', '注意', '鳴り出す', 'のまれ', '奪って', 'つぶれていく', '飢え', '一揆', '切り離', '電気を通す', 'あふれ', '取り残']
TURN = ('けれど', 'ところが', 'それでも', 'でも', 'そのうち', 'だから', 'よく見ると', 'ある夏')
DECISIVE = ('ない', 'ではない', '初めて', '初めてではない', '終わりません', 'いない', '戻らないで', '高い所へ', '始まる', 'とどまる', 'ひとつずつ\n直されていく')


def pick_tpl(e, prev, last_ch, nxt=None):
    """文言から型を選ぶ。EMPH の5つ目の指定が最優先。続けて同じ型にしない（直前2つも避けられるなら避ける）"""
    o = e.get('opt') or {}
    flat = e['text'].replace('\n', '')
    icon = o.get('icon')
    if not icon:
        for w, ic in ICONS:
            if w in flat:
                icon = ic
                break
    if o.get('tpl'):
        return o['tpl'], icon
    cand = []
    if '\n' not in e['text'] and len(flat) <= 8 or any(w in flat for w in ('大動脈', '噴火しました', '終わりました', '巨大地震警戒', '二回目')):
        cand.append('title')
    if any(w in flat for w in WARN):
        cand.append('warn')
    if re.search(r'のか(\n|、|$)', e['text']) or '？' in flat or e['line'].startswith(TURN) or 'まだ' in flat:
        cand.append('question')
    if any(w in flat for w in PLACES):
        cand.append('map')
    if flat.endswith(DECISIVE) or e['ch'] >= last_ch - 1:
        cand.append('stamp')
    if icon:
        cand.append('icon')
    fallback = (['icon'] if icon else []) + ['stamp', 'title']
    for pool in (cand, cand + fallback, ['icon' if icon else 'stamp', 'title', 'stamp', 'question']):
        for avoid in (prev[-2:] + [nxt], prev[-1:] + [nxt]):
            for c in pool:
                if c not in avoid:
                    return c, (icon or 'clock') if c == 'icon' else icon
    return 'stamp', icon


_tlc = {}
def telop_frame(e, t):
    """Remotion で描いたテロップのその時刻のコマと貼る位置。pack 済みなら切り抜いた WebP。なければ (None, None)"""
    d = e['dir']
    if d not in _tlc:
        if os.path.exists(f'{d}/.packed'):
            _tlc[d] = ('webp', json.load(open(f'{d}/.packed')))
        elif os.path.exists(f'{d}/.done'):
            _tlc[d] = ('png', [0, 0])
        else:
            _tlc[d] = None
    if not _tlc[d]:
        return None, None
    ext, off = _tlc[d]
    k = max(0, min(e['frames'] - 1, int(round((t - e['t0']) * FPS))))
    p = f'{d}/{k:04d}.{ext}'
    if not os.path.exists(p):
        return None, None
    return Image.open(p).convert('RGBA'), (int(off[0]), TELOP_TOP + int(off[1]))


def pack_dir(d):
    """透明 PNG の連番を、全コマの不透明な範囲で切り抜いた WebP にする（ディスクを約3分の1に）"""
    if os.path.exists(f'{d}/.packed') or not os.path.exists(f'{d}/.done'):
        return False
    fs = sorted(glob.glob(f'{d}/*.png'))
    box = None
    for f in fs:
        b = Image.open(f).getchannel('A').getbbox()
        if b:
            box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    box = box or (0, 0, 2, 2)
    for f in fs:
        Image.open(f).crop(box).save(f[:-4] + '.webp', quality=92, alpha_quality=100, method=2)
    json.dump([box[0], box[1]], open(f'{d}/.packed', 'w'))
    for f in fs:
        os.remove(f)
    return True


def pack():
    n = 0
    for d in sorted(glob.glob(f'{ASSETS}/telop/*')):
        if not d.endswith('.tmp') and pack_dir(d):
            n += 1
    print('packed', n)


_emc = {}
def emph_layer(text, key):
    """中央の大きな文字：要の語は赤→オレンジ、ほかは白。黒の太いフチ。最大2行"""
    k = (text, key)
    if k in _emc:
        return _emc[k]
    lines = text.split('\n')[:2]
    size = 112
    while True:
        f = F(BLACK, size)
        wmax = max(f.getlength(l) for l in lines)
        if wmax < 1700 or size <= 70:
            break
        size -= 6
    lh = int(size * 1.28); pad = 24; st = 10
    w = int(wmax) + pad * 2 + st * 2; h = lh * len(lines) + pad * 2
    txt = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(txt)
    mask = Image.new('L', (w, h), 0); dm = ImageDraw.Draw(mask)
    for i, l in enumerate(lines):
        x = (w - f.getlength(l)) / 2; y = pad + i * lh
        pass  # 黒い縁なし（社長 2026-11-30）
    for i, l in enumerate(lines):
        x = (w - f.getlength(l)) / 2; y = pad + i * lh
        d.text((x, y), l, font=f, fill=WHITE + (255,))
        j = l.find(key) if key else -1
        if j >= 0:
            x2 = x + f.getlength(l[:j])
            dm.text((x2, y), key, font=f, fill=255)
    # 要の語：上が赤、下がオレンジ
    grad = np.zeros((h, w, 4), np.uint8)
    yy = np.zeros(h, np.float32)
    for i in range(len(lines)):  # 行ごとに、字の上が赤・下がオレンジ
        y0_ = pad + i * lh + int(size * 0.15); y1_ = y0_ + int(size * 1.05)
        yy[y0_:y1_] = np.linspace(0, 1, y1_ - y0_)
        yy[y1_:] = 1.0
    yy = yy[:, None]
    for c in range(3):
        grad[:, :, c] = (RED[c] * (1 - yy) + ORANGE[c] * yy).astype(np.uint8)
    grad[:, :, 3] = np.asarray(mask)
    txt.alpha_composite(Image.fromarray(grad, 'RGBA'))
    _emc[k] = txt
    return txt


def draw_emph(base, e, t):
    tt = t - e['t0']; dur = e['t1'] - e['t0']
    a = min(1, tt / 0.12, (dur - tt) / 0.35)
    if a <= 0:
        return
    lay = emph_layer(e['text'], e['key'])
    # 帯（暗い帯を画面の横いっぱいに）
    bh = lay.height + 30
    band = Image.new('RGBA', (W, bh), (0, 0, 0, 0))
    arr = np.zeros((bh, W, 4), np.uint8)
    xs = np.abs(np.linspace(-1, 1, W))
    edge = np.clip((1 - xs) / 0.25, 0, 1)
    arr[:, :, 3] = 0  # 暗い帯なし（社長 2026-11-30「字幕、テロップの黒枠削除」）
    band = Image.fromarray(arr, 'RGBA')
    cy = H / 2 - 30
    base.alpha_composite(band, (0, int(cy - bh / 2)))
    # ぽんと出る：0.7 → 1.08 → 1.0
    if tt < 0.14:
        sc = 0.7 + 0.38 * (tt / 0.14)
    elif tt < 0.26:
        sc = 1.08 - 0.08 * ((tt - 0.14) / 0.12)
    else:
        sc = 1.0
    if abs(sc - 1) > 0.002:
        lay = lay.resize((max(1, int(lay.width * sc)), max(1, int(lay.height * sc))), Image.BILINEAR)
    C.paste(base, lay, W / 2, cy, a)


# ---------------------------------------------------------------- 図解（カウントアップ）
PW, PH = 580, 540
FX, FY = W - 50 - PW, 168
DIM = (90, 98, 112)
BLUE = (70, 140, 210)


def fmt_count(spec, p):
    if 'to' not in spec:
        return spec.get('text', '')
    v0 = spec.get('from', 0); v = v0 + (spec['to'] - v0) * ease_out(p)
    f = spec.get('fmt', '{:.0f}')
    if callable(f):
        return f(v)
    if f == 'ms':  # 秒 → 「45秒」「1分」「4分20秒」
        v = int(round(v)); m, s = divmod(v, 60)
        return f'{s}秒' if not m else (f'{m}分' + (f'{s}秒' if s else ''))
    if f == 'hm':  # 分 → 「45分」「1時間」
        v = int(round(v)); h, m = divmod(v, 60)
        return f'{m}分' if not h else (f'{h}時間' + (f'{m}分' if m else ''))
    if f == 'dh':  # 時間 → 「20時間」「1日」
        v = int(round(v))
        return f'{v}時間' if v < 24 else '1日'
    if f == 'man':  # 4万3千 のように
        v = int(round(v / 1000.0)) * 1000
        m, s = v // 10000, (v % 10000) // 1000
        txt = (f'{m}万' if m else '') + (f'{s}千' if s else '') or '0'
        return spec.get('pre', '') + txt + spec.get('suf', '')
    return spec.get('pre', '') + f.format(v) + spec.get('suf', '')


def glyph(d, kind, x, y, s, col):
    """自作の小さな絵（人・飛行機・家・球場・道・日）"""
    if kind == 'person':
        r = s * 0.17
        d.ellipse((x + s / 2 - r, y + s * 0.06, x + s / 2 + r, y + s * 0.06 + 2 * r), fill=col)
        d.rounded_rectangle((x + s * 0.24, y + s * 0.44, x + s * 0.76, y + s * 0.98), radius=s * 0.14, fill=col)
    elif kind == 'plane':
        cx, cy = x + s / 2, y + s / 2
        d.polygon([(cx, y + s * 0.05), (cx + s * 0.08, cy - s * 0.1), (cx + s * 0.46, cy + s * 0.1), (cx + s * 0.46, cy + s * 0.2),
                   (cx + s * 0.08, cy + s * 0.08), (cx + s * 0.06, cy + s * 0.34), (cx + s * 0.18, cy + s * 0.44), (cx, cy + s * 0.4),
                   (cx - s * 0.18, cy + s * 0.44), (cx - s * 0.06, cy + s * 0.34), (cx - s * 0.08, cy + s * 0.08), (cx - s * 0.46, cy + s * 0.2),
                   (cx - s * 0.46, cy + s * 0.1), (cx - s * 0.08, cy - s * 0.1)], fill=col)
    elif kind == 'house':
        d.polygon([(x + s * 0.08, y + s * 0.48), (x + s / 2, y + s * 0.1), (x + s * 0.92, y + s * 0.48)], fill=col)
        d.rectangle((x + s * 0.18, y + s * 0.48, x + s * 0.82, y + s * 0.92), fill=col)
    elif kind == 'stadium':
        d.ellipse((x + s * 0.04, y + s * 0.2, x + s * 0.96, y + s * 0.8), outline=col, width=max(3, int(s * 0.12)))
        d.ellipse((x + s * 0.3, y + s * 0.4, x + s * 0.7, y + s * 0.6), fill=col)
    elif kind == 'road':
        d.rectangle((x + s * 0.4, y + s * 0.02, x + s * 0.6, y + s * 0.98), fill=col)
    elif kind == 'box':
        d.rounded_rectangle((x + s * 0.06, y + s * 0.06, x + s * 0.94, y + s * 0.94), radius=s * 0.12, fill=col)


def body_icons(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    n, cols = sp['n'], sp.get('cols', 10)
    if sp['glyph'] == 'comb':  # 櫛の歯：上の横線（内陸の道）から、下（海沿いの町）へ道が1本ずつ延びる
        k = ease_out(p) * n
        d.rectangle((x0, y0 + 10, x1, y0 + 26), fill=WHITE)
        d.text((x0, y0 + 30), sp.get('top', ''), font=F(BOLD, 24), fill=(200, 205, 215))
        d.rectangle((x0, y1 - 14, x1, y1), fill=BLUE)
        d.text((x1, y1 - 18), sp.get('bottom', ''), font=F(BOLD, 24), fill=(200, 205, 215), anchor='rd')
        for i in range(n):
            xx = x0 + 16 + (x1 - x0 - 32) * i / (n - 1)
            q = clamp(k - i)
            if q > 0:
                d.rectangle((xx - 5, y0 + 26, xx + 5, y0 + 26 + (y1 - y0 - 40) * q), fill=ORANGE)
        return
    rows = math.ceil(n / cols)
    s = min((x1 - x0) / cols, (y1 - y0) / rows)
    ox = x0 + ((x1 - x0) - s * cols) / 2; oy = y0 + ((y1 - y0) - s * rows) / 2
    k = int(round(ease_out(p) * n))
    for i in range(n):
        r, c = divmod(i, cols)
        glyph(d, sp['glyph'], ox + c * s + s * 0.08, oy + r * s + s * 0.08, s * 0.84, ORANGE if i < k else DIM)
    if sp.get('unit'):
        d.text((x1, y1 + 4), sp['unit'], font=F(BOLD, 24), fill=(200, 205, 215), anchor='ra')


def body_bars(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    items = sp['items']; n = len(items)
    vmax = max(it[1] for it in items) * 1.05
    bw = (x1 - x0) / n * 0.5
    base = y1 - 40
    for i, it in enumerate(items):
        lab, v = it[0], it[1]
        txt = it[2] if len(it) > 2 else None
        hi = it[3] if len(it) > 3 else (i == n - 1)
        cx = x0 + (x1 - x0) * (i + 0.5) / n
        q = ease_out(clamp(p * 1.15 - i * 0.12))
        hh = (base - y0 - 50) * v / vmax * q
        d.rectangle((cx - bw / 2, base - hh, cx + bw / 2, base), fill=ORANGE if hi else (150, 160, 178))
        d.text((cx, base + 6), lab, font=F(BOLD, 28), fill=WHITE, anchor='ma')
        if txt:
            val = txt(v * ease_out(q)) if callable(txt) else txt
            d.text((cx, base - hh - 8), val, font=F(BLACK, 34), fill=WHITE, anchor='md')
    d.line((x0, base, x1, base), fill=(200, 205, 215), width=3)


def body_floors(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    n = sp['n']
    bw = 150 if n > 5 else 200
    cx = (x0 + x1) / 2 - (40 if sp.get('arrow') else 0)
    fh = min(90 if n <= 3 else 40, (y1 - y0 - 70) / n)
    top = y1 - fh * n
    k = int(math.ceil(ease_out(p) * n - 1e-6))
    if sp.get('roof'):
        d.polygon([(cx - bw / 2 - 16, top), (cx, top - 60), (cx + bw / 2 + 16, top)], fill=(150, 160, 178))
    for i in range(n):
        yb = y1 - i * fh
        on = i < k and not sp.get('water')
        d.rectangle((cx - bw / 2, yb - fh + 1, cx + bw / 2, yb - 1), fill=ORANGE if on else (150, 160, 178))
        if fh >= 12:
            for wx in range(int(cx - bw / 2 + 12), int(cx + bw / 2 - 12), 26):
                d.rectangle((wx, yb - fh * 0.7, wx + 12, yb - fh * 0.3), fill=(60, 68, 84))
    if sp.get('water'):
        lvl = sp['water'] * ease_out(p)
        wy = y1 - fh * n * lvl
        arr = Image.new('RGBA', im.size, (0, 0, 0, 0)); da = ImageDraw.Draw(arr)
        da.rectangle((x0 + 10, wy, x1 - 10, y1), fill=BLUE + (175,))
        for xx in range(int(x0 + 10), int(x1 - 10), 36):
            da.arc((xx, wy - 10, xx + 36, wy + 10), 180, 360, fill=(200, 225, 255, 230), width=4)
        im.alpha_composite(arr)
    if sp.get('arrow') == 'down':
        ax = cx + bw / 2 + 60
        ya = top + (y1 - top) * ease_out(p)
        d.line((ax, top, ax, ya), fill=WHITE, width=8)
        d.polygon([(ax - 18, ya - 4), (ax + 18, ya - 4), (ax, ya + 24)], fill=WHITE)
    d.line((x0, y1, x1, y1), fill=(200, 205, 215), width=3)


def body_height(im, d, box, p, sp):
    """高さ比べ：items=[(ラベル, 値, 'wave'|'bld'|'house'|'layer')]。最初の項目がカウントアップの主役"""
    x0, y0, x1, y1 = box
    items = sp['items']; n = len(items)
    vmax = sp.get('max', max(it[1] for it in items) * 1.12)
    base = y1 - 38
    sc = (base - y0) / vmax
    for i, it in enumerate(items):
        lab, v, kind = it[0], it[1], it[2]
        cx = x0 + (x1 - x0) * (i + 0.5) / n; bw = (x1 - x0) / n * 0.62
        q = ease_out(p) if i == 0 else ease_out(clamp(p * 2))
        hh = v * sc * q
        if kind == 'wave':
            top = base - hh
            ch_ = min(36, hh * 0.3)
            d.polygon([(cx - bw / 2, base), (cx - bw / 2, top + ch_), (cx - bw * 0.15, top), (cx + bw * 0.45, top + ch_ * 0.3),
                       (cx + bw / 2, top + ch_), (cx + bw / 2, base)], fill=BLUE)
            d.line([(cx - bw / 2, top + ch_), (cx - bw * 0.15, top), (cx + bw * 0.45, top + ch_ * 0.3)], fill=(220, 236, 255), width=6)
        elif kind == 'house':
            rh = min(40, hh * 0.35)
            d.rectangle((cx - bw / 2, base - hh + rh, cx + bw / 2, base), fill=(150, 160, 178))
            d.polygon([(cx - bw / 2 - 8, base - hh + rh), (cx, base - hh), (cx + bw / 2 + 8, base - hh + rh)], fill=(150, 160, 178))
        elif kind == 'paper':
            d.rectangle((cx - bw / 2, base - hh, cx + bw / 2, base), fill=(245, 245, 240))
        elif kind == 'layer':
            d.rectangle((cx - bw / 2, base - hh, cx + bw / 2, base), fill=(120, 110, 100))
            for yy in range(int(base - hh) + 6, int(base), 14):
                d.line((cx - bw / 2 + 6, yy, cx + bw / 2 - 6, yy), fill=(150, 140, 128), width=2)
        else:
            d.rectangle((cx - bw / 2, base - hh, cx + bw / 2, base), fill=(150, 160, 178))
            fl = sp.get('floors', 10)
            if hh > 20:
                for j in range(fl):
                    yy = base - hh * (j + 0.55) / fl
                    d.line((cx - bw / 2 + 10, yy, cx + bw / 2 - 10, yy), fill=(70, 78, 94), width=3)
        d.text((cx, base + 6), lab, font=F(BOLD, 26), fill=WHITE, anchor='ma')
    d.line((x0, base, x1, base), fill=(200, 205, 215), width=3)


def body_meter(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    x0, x1 = x0 + 24, x1 - 34
    lo, hi, v = sp.get('lo', 0), sp['hi'], sp['to']
    cy = (y0 + y1) / 2 + 10
    d.rounded_rectangle((x0, cy - 22, x1, cy + 22), radius=22, fill=(60, 68, 84))
    q = (v - lo) / (hi - lo) * ease_out(p)
    xe = x0 + (x1 - x0) * q
    if xe > x0 + 30:
        d.rounded_rectangle((x0, cy - 22, xe, cy + 22), radius=22, fill=ORANGE)
    for tv, tl_ in sp.get('ticks', []):
        tx = x0 + (x1 - x0) * (tv - lo) / (hi - lo)
        d.line((tx, cy + 28, tx, cy + 44), fill=(200, 205, 215), width=3)
        d.text((tx, cy + 50), tl_, font=F(BOLD, 26), fill=(200, 205, 215), anchor='ma')
    d.polygon([(xe - 14, cy - 44), (xe + 14, cy - 44), (xe, cy - 26)], fill=WHITE)


def body_steps(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    n, k = sp['n'], sp['k']
    gap = 8; bw = ((x1 - x0) - gap * (n - 1)) / n
    kk = int(math.ceil(ease_out(p) * k - 1e-6))
    for i in range(n):
        xa = x0 + i * (bw + gap)
        if sp.get('rise'):  # 階段のように上がる（震度の目盛り）
            hh = (y1 - y0 - 50) * (i + 1) / n; ya = y1 - 40 - hh
        else:
            ya = (y0 + y1) / 2 - 60; hh = 120
        on = i < kk
        d.rounded_rectangle((xa, ya, xa + bw, ya + hh), radius=6, fill=ORANGE if on else DIM)
    for i, lab in sp.get('labels', {}).items():
        xa = x0 + i * (bw + gap) + bw / 2
        d.text((xa, y1 - 32 if sp.get('rise') else (y0 + y1) / 2 + 74), lab, font=F(BOLD, 26), fill=WHITE, anchor='ma')


def body_ring(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    r = min(x1 - x0, y1 - y0) / 2 - 6
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=DIM, width=40)
    ang = 360 * sp['pct'] / 100 * ease_out(p)
    if ang > 1:
        d.arc((cx - r, cy - r, cx + r, cy + r), -90, -90 + ang, fill=ORANGE, width=40)
    if sp.get('center'):
        d.text((cx, cy), sp['center'], font=F(BOLD, 30), fill=WHITE, anchor='mm')


def body_timer(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    r = min(x1 - x0, y1 - y0) / 2 - 6
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(32, 38, 50), outline=(200, 205, 215), width=6)
    for i in range(12):
        a = math.radians(i * 30)
        d.line((cx + (r - 22) * math.sin(a), cy - (r - 22) * math.cos(a), cx + (r - 8) * math.sin(a), cy - (r - 8) * math.cos(a)), fill=(200, 205, 215), width=4)
    turns = sp.get('turns', 1.0)
    ang = 360 * turns * ease_out(p)
    if ang > 1:
        d.pieslice((cx - r + 14, cy - r + 14, cx + r - 14, cy + r - 14), -90, -90 + min(ang, 359.9), fill=ORANGE + (255,))
    a = math.radians(ang)
    d.line((cx, cy, cx + (r - 30) * math.sin(a), cy - (r - 30) * math.cos(a)), fill=WHITE, width=8)
    d.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), fill=WHITE)


def body_days(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    n = sp['n']; cols = min(n, sp.get('cols', 7)); rows = math.ceil(n / cols)
    s = min((x1 - x0) / cols, (y1 - y0) / rows, 110)
    ox = x0 + ((x1 - x0) - s * cols) / 2; oy = y0 + ((y1 - y0) - s * rows) / 2
    k = int(math.ceil(ease_out(p) * n - 1e-6))
    for i in range(n):
        r, c = divmod(i, cols)
        xa, ya = ox + c * s + 5, oy + r * s + 5
        d.rounded_rectangle((xa, ya, xa + s - 10, ya + s - 10), radius=10, fill=ORANGE if i < k else DIM)
        d.rectangle((xa, ya, xa + s - 10, ya + (s - 10) * 0.22), fill=(200, 60, 50) if i < k else (70, 76, 90))
        d.text((xa + (s - 10) / 2, ya + (s - 10) * 0.62), str(i + 1), font=F(BLACK, int(s * 0.36)), fill=(30, 30, 36), anchor='mm')


def body_timeline(im, d, box, p, sp):
    x0, y0, x1, y1 = box
    cy = (y0 + y1) / 2
    xa, xb = x0 + 40, x1 - 40
    d.line((xa, cy, xb, cy), fill=DIM, width=10)
    xe = xa + (xb - xa) * ease_out(p)
    d.line((xa, cy, xe, cy), fill=ORANGE, width=10)
    d.polygon([(xe - 4, cy - 22), (xe + 26, cy), (xe - 4, cy + 22)], fill=ORANGE)
    d.ellipse((xa - 16, cy - 16, xa + 16, cy + 16), fill=WHITE)
    if p > 0.95:
        d.ellipse((xb - 16, cy - 16, xb + 16, cy + 16), fill=WHITE)
    la, lb = sp.get('left', ''), sp.get('right', '')
    d.text((xa - 10, cy + 34), la, font=F(BOLD, 30), fill=WHITE, anchor='la')
    d.text((xb + 10, cy + 34), lb, font=F(BOLD, 30), fill=WHITE if p > 0.9 else DIM, anchor='ra')
    if sp.get('glyph'):
        g = sp['glyph']; s = 60
        glyph(d, g, xa - s / 2, cy - s - 30, s, WHITE)
        glyph(d, g, xb - s / 2, cy - s - 30, s, WHITE if p > 0.9 else DIM)


BODY = {'icons': body_icons, 'bars': body_bars, 'floors': body_floors, 'height': body_height, 'meter': body_meter,
        'steps': body_steps, 'ring': body_ring, 'timer': body_timer, 'days': body_days, 'timeline': body_timeline}


def fig_panel(f, t):
    sp = f['spec']; tt = t - f['t0']; dur = f['t1'] - f['t0']
    a = min(1, tt / 0.25, (dur - tt) / 0.35)
    if a <= 0:
        return None, 0
    p = clamp((tt - 0.3) / sp.get('grow', 1.8))
    im = Image.new('RGBA', (PW, PH), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, PW - 1, PH - 1), 22, fill=(14, 18, 26, 205), outline=(255, 255, 255, 50), width=2)
    d.rounded_rectangle((0, 0, PW - 1, 10), 5, fill=ORANGE + (255,))
    d.text((30, 26), sp.get('cap', ''), font=F(BOLD, 36), fill=WHITE)
    note = sp.get('note')
    BODY[sp['type']](im, d, (34, 88, PW - 34, PH - (170 if note else 142)), p, sp)
    txt = fmt_count(sp, p)
    if txt:
        size = 84 if note else 92
        while F(BLACK, size).getlength(txt) > PW - 50 and size > 40:
            size -= 4
        d.text((PW / 2, PH - (104 if note else 74)), txt, font=F(BLACK, size), fill=ORANGE, anchor='mm')
    if note:
        d.text((PW / 2, PH - 18), note, font=F(BOLD, 28), fill=(200, 206, 216), anchor='md')
    sc = 0.9 + 0.1 * ease_out(tt / 0.25)
    if sc < 0.999:
        im = im.resize((int(PW * sc), int(PH * sc)), Image.BILINEAR)
    return im, a


# ---------------------------------------------------------------- AI 画像（ゆっくりズーム＋横移動）
_imgc = {}
def kb_frame(im, t):
    if im['path'] not in _imgc:
        src = cv2.imread(im['path'], cv2.IMREAD_COLOR)[:, :, ::-1]
        h0, w0 = src.shape[:2]
        s = max(W * 1.22 / w0, H * 1.22 / h0)  # 1.22 倍の大きさに（動ける余白）
        src = cv2.resize(src, (int(w0 * s + 0.5), int(h0 * s + 0.5)), interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC)
        _imgc[im['path']] = np.ascontiguousarray(src)
    src = _imgc[im['path']]
    ih, iw = src.shape[:2]
    u = clamp((t - im['t0']) / (im['t1'] - im['t0']))
    s = (1.06 + 0.12 * u) / 1.22  # 元画像 → 出力の倍率：ゆっくり寄る（見える範囲 1.15 → 1.03 倍の幅）
    vis_w = W / s
    margin = (iw - vis_w) / 2
    cx = iw / 2 + im['dir'] * margin * 0.85 * (2 * u - 1) * 0.9
    cy = ih / 2
    M = np.float32([[s, 0, W / 2 - s * cx], [0, s, H / 2 - s * cy]])
    return cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


_labc = {}
def ai_label(text):
    if text not in _labc:
        f = F(BOLD, 28)
        w = int(f.getlength(text)) + 32; h = 46
        im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.rounded_rectangle((0, 0, w - 1, h - 1), 10, fill=(0, 0, 0, 150))
        d.text((16, h / 2), text, font=f, fill=(240, 240, 240, 255), anchor='lm')
        _labc[text] = im
    return _labc[text]


# ---------------------------------------------------------------- 1コマ
_vig = None
def vignette720():
    global _vig
    if _vig is None:
        yy, xx = np.mgrid[0:CHH, 0:CW]
        r = np.sqrt(((xx - CW / 2) / (CW / 2)) ** 2 + ((yy - CHH / 2) / (CHH / 2)) ** 2)
        _vig = (1 - 0.22 * np.clip(r - 0.55, 0, 1) ** 1.5)[..., None].astype(np.float32)
    return _vig


def push_in(src, row, i, idx):
    """3D の絵を止めない：カットごとにゆっくり寄り（1.02→1.06）、左右に少し流す"""
    n = row['n']; u = i / max(1, n - 1)
    z = 1.02 + 0.04 * u
    margin = CW / 2 * (1 - 1 / z)
    dr = 1 if idx % 2 == 0 else -1
    cx = CW / 2 + dr * margin * 0.8 * (2 * u - 1)
    cy = CHH / 2
    s = W / CW * z
    M = np.float32([[s, 0, W / 2 - s * cx], [0, s, H / 2 - s * cy]])
    return cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)


def frame(S, row, idx, i, src):
    T = S['T']
    t = (row['f0'] + i) / FPS
    ch = S['chap'][row['chapter']]
    n = row['n']
    big = push_in(src, row, i, idx)
    is_first_shot = abs(row['start'] - ch['start']) < 1e-6
    fade = 1.0
    if is_first_shot and i < 12:
        fade = (i + 1) / 12
    if i >= n - 8 and row['end'] >= ch['end'] - 1e-6:
        fade = min(fade, (n - i) / 9)
    # 自作イラスト（Remotion で描いた連番。ゆっくりした寄り・横移動は絵の中に入っている）
    img_a, img = 0.0, None
    for im in S['images']:
        if im['t0'] <= t < im['t1']:
            k = max(0, min(im['frames'] - 1, int(round((t - im['t0']) * FPS))))
            pth = f'{im["dir"]}/{k:04d}.jpg'
            if not os.path.exists(pth):
                break
            img = im; img_a = smooth(min((t - im['t0']) / 0.45, (im['t1'] - t) / 0.45))
            kb = cv2.imread(pth, cv2.IMREAD_COLOR)[:, :, ::-1]
            if kb.shape[1] != W:
                kb = cv2.resize(kb, (W, H), interpolation=cv2.INTER_LINEAR)
            big = (big.astype(np.float32) * (1 - img_a) + kb.astype(np.float32) * img_a)
            break
    if fade < 1:
        big = big.astype(np.float32) * fade
    base = Image.fromarray(np.clip(big, 0, 255).astype(np.uint8)).convert('RGBA')
    vis = 1 - img_a  # 画像の間は、場所のパネル・経過バーを消す
    last_ch = S['last_ch']
    titled = 0 < ch['no'] < last_ch
    first_line = ch['lines'][0]['start'] if ch['lines'] else ch['start'] + 3
    t_title0, t_title1 = ch['start'] + 0.4, first_line - 0.2
    in_title = titled and t_title0 <= t <= t_title1 + 0.6
    label = ch['label']
    if in_title:
        a = min(1, (t - t_title0) / 0.6, (t_title1 + 0.6 - t) / 0.6)
        sub = ch['title'].split(' ― ')[-1]
        if sub == label:
            sub = ''
        # 章の見出しも黒い縁・影なし（社長 2026-11-30「字幕、テロップの黒枠削除」）
        C.paste(base, C.text_layer([label], 120, stroke=0, shadow=False), W / 2, H / 2 - 50, a)
        C.paste(base, C.text_layer([sub], 54, stroke=0, shadow=False, w='Regular'), W / 2, H / 2 + 70, a)
        if 2 <= ch['no'] < last_ch:
            rc = C.recap(ch['no'])
            C.paste(base, rc, 70, H / 2 - rc.height / 2 - 20, a, anchor='tl')
    info = T.SHOT_INFO.get(row['shot'], '')
    if not in_title and info and vis > 0.01:
        a = min(1, i / 10, (n - i) / 8) if not (titled and t < t_title1 + 1.2) else min(1, (t - t_title1 - 0.6) / 0.6, (n - i) / 8)
        when = label if ch['no'] > 0 else getattr(T, 'FIRST_WHEN', '')
        C.paste(base, C.panel([when, info], [36, 46]), 50, 40, a * vis, anchor='tl')
    pg = C.progress(ch['no']) if titled else None
    pw_info = C.panel([label if ch['no'] > 0 else getattr(T, 'FIRST_WHEN', ''), info], [36, 46]).width if info else 0
    if pg is not None and 50 + pw_info + 30 > W - pg.width - 50:
        pg = None  # 場所のパネルが長いときは、経過バーを出さない（重ねない）
    if pg is not None and not in_title and vis > 0.01:
        a = min(1, (t - t_title1 - 0.6) / 0.6) if t < t_title1 + 1.2 else 1.0
        C.paste(base, pg, W - pg.width - 50, 40, a * 0.95 * vis, anchor='tl')
    # 要点カード（重なるものは時刻表の段階で外してある）
    if not in_title:
        for c0, c1, txt in S['cards']:
            if c0 <= t < c1:
                a = min(1, (t - c0) / 0.2, (c1 - t) / 0.25)
                lay = C.point_card(txt)
                sc = 0.86 + 0.14 * min(1, (t - c0) / 0.18)
                if sc < 0.999:
                    lay = lay.resize((int(lay.width * sc), int(lay.height * sc)), Image.BILINEAR)
                C.paste(base, lay, W / 2, 250, a)
    # 図解
    for f in S['figs']:
        if f['t0'] <= t < f['t1']:
            lay, a = fig_panel(f, t)
            if lay is not None:
                C.paste(base, lay, FX + PW / 2, FY + PH / 2, a)
    # 強調テロップ
    for e in S['emph']:
        if e['t0'] <= t < e['t1']:
            lay, pos = telop_frame(e, t)
            if lay is not None:
                base.alpha_composite(lay, pos)
            else:
                draw_emph(base, e, t)
    # 字幕（1行・白文字＋黒の太いフチ）
    for s0, s1, txt in S['subs']:
        if s0 <= t < s1:
            a = min(1, (t - s0) / 0.12, (s1 - t) / 0.12)
            C.paste(base, C.sub_layer(txt), W / 2, H - 135, a)
    # 自作イラストなので、左下の「〇〇のイメージ（AI）」は出さない（社長指示 2026-11-30 の差し替え）
    return np.asarray(base.convert('RGB'))


# ---------------------------------------------------------------- 書き出し
def enc(path, w, h, crf, preset='medium'):
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{h}', '-r', str(FPS), '-i', '-',
                             '-c:v', 'libx264', '-preset', preset, '-crf', str(crf), '-pix_fmt', 'yuv420p', path], stdin=subprocess.PIPE)


def row_of(name):
    tl, table = C.tl_info()
    for idx, r in enumerate(table):
        if r['shot'] == name:
            return idx, r
    raise KeyError(name)


def clean(name):
    idx, row = row_of(name)
    n = row['n']
    frames = sorted(glob.glob(f'{OUT}/frames/{name}/*.png'))
    ghosts = sorted(glob.glob(f'{OUT}/frames/{name}_ghost/*.png'))
    assert len(frames) >= n, (name, len(frames), n)
    os.makedirs(f'{OUT}/clean', exist_ok=True)
    tmp = f'{OUT}/clean/{name}.tmp.mp4'
    ff = enc(tmp, CW, CHH, 14, 'fast')
    vig = vignette720()
    for i in range(n):
        img = cv2.imread(frames[i], cv2.IMREAD_COLOR)[:, :, ::-1]
        if img.shape[1] != CW:
            img = cv2.resize(img, (CW, CHH), interpolation=cv2.INTER_AREA)
        img = img.astype(np.float32)
        if ghosts:
            g = cv2.imread(ghosts[i], cv2.IMREAD_UNCHANGED)
            a = (g[:, :, 3:4].astype(np.float32) / 255) * 0.42
            gc = g[:, :, 2::-1].astype(np.float32) * 0.6 + np.array([90, 110, 140], np.float32) * 0.4
            img = img * (1 - a) + gc * a
        img = np.clip(img * vig, 0, 255).astype(np.uint8)
        ff.stdin.write(img.tobytes())
    ff.stdin.close(); ff.wait()
    assert ff.returncode == 0
    os.replace(tmp, f'{OUT}/clean/{name}.mp4')
    print('clean', name, n)


def read_clean(name, n):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f'{OUT}/clean/{name}.mp4', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    last = None
    for i in range(n):
        b = p.stdout.read(CW * CHH * 3)
        if len(b) == CW * CHH * 3:
            last = np.frombuffer(b, np.uint8).reshape(CHH, CW, 3)
        yield last
    p.stdout.close(); p.wait()


def ovl(name):
    S = schedule()
    idx, row = row_of(name)
    n = row['n']
    os.makedirs(f'{OUT}/ovl', exist_ok=True)
    tmp = f'{OUT}/ovl/{name}.tmp.mp4'
    ff = enc(tmp, W, H, 19)
    for i, src in enumerate(read_clean(name, n)):
        ff.stdin.write(frame(S, row, idx, i, src).tobytes())
    ff.stdin.close(); ff.wait()
    assert ff.returncode == 0
    os.replace(tmp, f'{OUT}/ovl/{name}.mp4')
    print('ovl', name, n)


def still(ts):
    S = schedule()
    os.makedirs(f'{OUT}/test', exist_ok=True)
    for t in ts:
        for idx, r in enumerate(S['table']):
            if r['start'] <= t < r['end']:
                i = int(round(t * FPS)) - r['f0']
                i = max(0, min(r['n'] - 1, i))
                p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{i / FPS:.3f}', '-i', f'{OUT}/clean/{r["shot"]}.mp4', '-frames:v', '1',
                                    '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
                src = np.frombuffer(p[:CW * CHH * 3], np.uint8).reshape(CHH, CW, 3)
                out = f'{OUT}/test/v6_{t:.2f}.png'
                Image.fromarray(frame(S, r, idx, i, src)).save(out)
                print(out, r['shot'])
                break


def plan():
    S = schedule()
    lines = []
    def hm(t):
        return f'{int(t // 60)}:{t % 60:05.2f}'
    lines.append(f'# 強調テロップ {len(S["emph"])} 個（{S["tl"]["duration"] / 60:.1f} 分 → 1分あたり {len(S["emph"]) / (S["tl"]["duration"] / 60):.2f}）')
    for e in S['emph']:
        lines.append(f'  {hm(e["t0"])}〜{hm(e["t1"])} 章{e["ch"]} 行{e["li"]}  {e["tpl"]:8s}{("(" + e["icon"] + ")") if e["tpl"] == "icon" else ""}  {e["text"].replace(chr(10), " / ")}  ［{e["key"]}］'
                     + (f'  数字 {e["num"]["fmt"].replace("{}", str(e["num"]["to"]))}' if e.get('num') else ''))
    from collections import Counter
    lines.append('  型の数: ' + ', '.join(f'{k} {v}' for k, v in Counter(e['tpl'] for e in S['emph']).most_common()))
    lines.append(f'# 図解 {len(S["figs"])} 個')
    for f in S['figs']:
        sp = f['spec']
        lines.append(f'  {hm(f["t0"])}〜{hm(f["t1"])} 章{f["ch"]} 行{f["li"]}  {sp["type"]}  {sp.get("cap", "")}  → {fmt_count(sp, 1.0)}')
    lines.append(f'# 自作イラスト {len(S["images"])} 場面（Remotion、AI 画像の差し替え）')
    for im in S['images']:
        lines.append(f'  {hm(im["t0"])}〜{hm(im["t1"])} {im["id"]}  {im["frames"]}コマ  {"済" if os.path.exists(im["dir"] + "/.done") else "未"}')
    lines.append(f'# 要点カード（残したもの）{len(S["cards"])} 枚')
    lines.append('# 記録')
    lines += ['  ' + l for l in S['log']]
    txt = '\n'.join(lines)
    open(f'{OUT}/overlay_plan.txt', 'w').write(txt + '\n')
    print(txt)


def assets():
    """Remotion で描くものの表（render_v6_assets.mjs が読む）"""
    S = schedule()
    jobs = {'illus': [{'id': im['id'], 'frames': im['frames'], 'dir': im['dir']} for im in S['images']],
            'telops': [{'tpl': e['tpl'], 'text': e['text'], 'keyw': e['key'] or '', 'num': e.get('num'), 'icon': e['icon'] if e['tpl'] == 'icon' else None,
                        'frames': e['frames'], 'dir': e['dir']} for e in S['emph']]}
    dst = f'{OUT}/v6_assets.json'
    json.dump(jobs, open(dst, 'w'), ensure_ascii=False, indent=1)
    print(dst, len(jobs['illus']), len(jobs['telops']))


def final():
    tl, table = C.tl_info()
    lst = f'{OUT}/ovl/list.txt'
    with open(lst, 'w') as f:
        for r in table:
            f.write(f"file '{OUT}/ovl/{r['shot']}.mp4'\n")
    dst = f'{OUT}/neko_full.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-i', f'{OUT}/mix.wav',
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', dst], check=True)
    print('final', dst)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'clean':
        for nm in sys.argv[2:]:
            clean(nm)
    elif cmd == 'ovl':
        for nm in sys.argv[2:]:
            ovl(nm)
    elif cmd == 'still':
        still([float(x) for x in sys.argv[2:]])
    elif cmd == 'plan':
        plan()
    elif cmd == 'assets':
        assets()
    elif cmd == 'pack':
        pack()
    elif cmd == 'final':
        final()
