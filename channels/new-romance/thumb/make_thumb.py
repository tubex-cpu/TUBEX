"""恋と欲の化学 サムネの形式（社長 2026-12-02）：上の行は白、下の行は紫のグラデーション。極太の明朝体（Noto Serif CJK JP Black、OFL。社長 2026-12-02「フォントは明朝体にして」）。黒の太いフチ＋紫の淡い光。字間を詰める。
使い方: THUMB_FONT=<NotoSerifCJKjp-Black.otf のパス> python3 make_thumb.py <背景画像> <上の行> <下の行> <出力.png>"""
import os
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
W, H = 1280, 720
F = os.environ.get('THUMB_FONT', 'NotoSerifCJKjp-Black.otf')  # OFL。apt fonts-noto-cjk-extra の NotoSerifCJK-Black.ttc から取り出す（リポジトリには入れない）
TRACK = -0.04  # 字間（文字の大きさに対する割合）
# 色（社長 2026-12-02「サムネはチャンネルや動画の世界観に合わせたいので色も変えたい」→ 環境変数で切り替え。例 THUMB_COLORS=crimson）
PALETTES = {
    'purple':  dict(top=(255, 255, 255), grad=((255, 120, 248), (150, 40, 255)), glow=(150, 50, 255)),   # 旧案（歴史チャンネル風の紫）
    'crimson': dict(top=(255, 246, 232), grad=((255, 96, 116), (226, 34, 64)), glow=(196, 22, 46)),       # 動画の深紅（#ff3b55〜#c4162e）
    'gold':    dict(top=(255, 246, 232), grad=((255, 233, 170), (201, 150, 62)), glow=(217, 150, 60)),   # 動画の金（#ffd98a〜#d9b36a）
    'ember':   dict(top=(255, 217, 138), grad=((255, 122, 46), (196, 22, 46)), glow=(220, 60, 30)),      # 上＝金、下＝オレンジ→深紅（強調テロップの色）
}
_P = PALETTES[os.environ.get('THUMB_COLORS', 'crimson')]
TOP, GRAD, GLOW = _P['top'], _P['grad'], _P['glow']
SMALL = set('ぁぃぅぇぉっゃゅょァィゥェォッャュョ')

def layout(text, size):
    f = ImageFont.truetype(F, size); x = 0; pos = []
    for ch in text:
        w = f.getlength(ch); pos.append((ch, x)); x += w + size * (TRACK - (0.06 if ch in SMALL else 0))
    return f, pos, x - size * TRACK

def line(text, size, y, grad=None, maxw=1120, stroke=16):
    f, pos, tw = layout(text, size)
    while tw > maxw:
        size -= 4; f, pos, tw = layout(text, size)
    x0 = (W - tw) / 2
    def mask(sw):
        m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
        for ch, x in pos: d.text((x0 + x, y), ch, font=f, fill=255, stroke_width=sw)
        return m
    out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g = Image.new('RGBA', (W, H), GLOW + (0,)); g.putalpha(mask(stroke + 12).filter(ImageFilter.GaussianBlur(16)).point(lambda v: int(v * 0.6))); out = Image.alpha_composite(out, g)
    b = Image.new('RGBA', (W, H), (10, 6, 16, 255)); b.putalpha(mask(stroke)); out = Image.alpha_composite(out, b)
    m = mask(0)
    if grad:
        (t, u) = grad; bb = m.getbbox(); a = np.zeros((H, W, 4), np.uint8)
        k = np.clip((np.arange(H) - bb[1]) / max(1, bb[3] - bb[1]), 0, 1)[:, None]
        for i in range(3): a[:, :, i] = (t[i] + (u[i] - t[i]) * k).astype(np.uint8)
        a[:, :, 3] = np.array(m); fl = Image.fromarray(a, 'RGBA')
    else:
        fl = Image.new('RGBA', (W, H), TOP + (255,)); fl.putalpha(m)
    return Image.alpha_composite(out, fl)

bg = Image.open(sys.argv[1]).convert('RGB')
r = max(W / bg.width, H / bg.height); bg = bg.resize((int(bg.width * r + .5), int(bg.height * r + .5)), Image.LANCZOS)
bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H)).convert('RGBA')
out = Image.alpha_composite(bg, line(sys.argv[2], 150, 26))
out = Image.alpha_composite(out, line(sys.argv[3], 186, 452, grad=GRAD, maxw=1080))
out.convert('RGB').save(sys.argv[4])
out.convert('RGB').resize((320, 180), Image.LANCZOS).save(sys.argv[4].replace('.png', '_320.png'))
