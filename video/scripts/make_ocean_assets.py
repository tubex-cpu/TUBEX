"""Generate original image assets for chikyu-001-ocean (no third-party photos).

Usage: python3 video/scripts/make_ocean_assets.py <path-to-HYP_LR_SR_OB_DR.tif>
Source raster: Natural Earth "Cross Blended Hypso with Shaded Relief, Water, Drainages and Ocean Bottom" (public domain)
  https://naturalearth.s3.amazonaws.com/10m_raster/HYP_LR_SR_OB_DR.zip
Everything else (rock/sand textures, Mars globe) is procedural numpy noise with fixed seeds.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
OUT = Path(__file__).resolve().parents[1] / "public" / "episodes" / "chikyu-001-ocean"
OUT.mkdir(parents=True, exist_ok=True)


def fbm(h, w, rng, octaves=6, base=4, persistence=0.55):
    out = np.zeros((h, w)); amp = 1.0; tot = 0
    for o in range(octaves):
        n = base * 2 ** o
        g = rng.random((max(2, int(n * h / w) + 2), n + 2)).astype(np.float32)
        img = Image.fromarray((g * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        out += np.asarray(img, dtype=np.float64) / 255 * amp; tot += amp; amp *= persistence
    return out / tot


def save_rgb(arr, name, q=88):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).save(OUT / name, quality=q)
    print(name)


def textures():
    rng = np.random.default_rng(11)
    h, w = 1080, 1920
    n = fbm(h, w, rng, 7, 6, 0.6); fine = rng.random((h, w))
    v = 0.5 * n + 0.2 * fine + 0.12 * (fbm(h, w, rng, 3, 60, 0.7) - 0.5)
    rock = np.stack([52 + 60 * (v - 0.45), 62 + 64 * (v - 0.45), 73 + 70 * (v - 0.45)], -1)
    save_rgb(rock, "tex_rock.jpg")
    n = fbm(h, w, rng, 6, 5, 0.55); fine = rng.random((h, w)); fine2 = np.asarray(Image.fromarray((rng.random((h // 2, w // 2)) * 255).astype(np.uint8)).resize((w, h)), dtype=float) / 255
    v = 0.5 * n + 0.28 * fine + 0.22 * fine2
    sand = np.stack([150 + 120 * (v - 0.35), 124 + 108 * (v - 0.35), 88 + 90 * (v - 0.35)], -1)
    save_rgb(sand, "tex_sand.jpg")


def globe(tex, lon0, lat0, size, name, light=(0.75, 0.25, 0.6), rim=(90, 170, 255), ambient=0.06):
    th, tw = tex.shape[:2]
    R = size * 0.46; c = size / 2
    y, x = np.mgrid[0:size, 0:size].astype(np.float64)
    X, Y = (x - c) / R, (c - y) / R
    r2 = X * X + Y * Y; inside = r2 <= 1
    Z = np.sqrt(np.clip(1 - r2, 0, 1))
    la0, lo0 = np.radians(lat0), np.radians(lon0)
    lat = np.arcsin(np.clip(Y * np.cos(la0) + Z * np.sin(la0), -1, 1))
    lon = lo0 + np.arctan2(X, Z * np.cos(la0) - Y * np.sin(la0))
    u = ((np.degrees(lon) + 180) % 360) / 360 * (tw - 1); v = (90 - np.degrees(lat)) / 180 * (th - 1)
    col = tex[v.astype(int), u.astype(int)].astype(np.float64)
    L = np.array(light) / np.linalg.norm(light)
    d = X * L[0] + Y * L[1] + Z * L[2]
    shade = ambient + (1 - ambient) * np.clip(d * 1.25 + 0.12, 0, 1) ** 0.85
    col *= shade[..., None]
    fres = (1 - Z) ** 3 * np.clip(d + 0.15, 0, 1) ** 1.5
    col += np.array(rim)[None, None, :] * fres[..., None] * 0.9
    rr = np.sqrt(r2)
    alpha = np.clip((1 - rr) * R / 1.5, 0, 1)
    halo = np.clip(1 - (rr - 1) / 0.055, 0, 1) ** 2 * (rr > 1) * np.clip(X * L[0] + Y * L[1] + 0.55, 0, 1) * 0.55
    rgba = np.zeros((size, size, 4))
    rgba[..., :3] = np.where(inside[..., None], col, np.array(rim)[None, None, :])
    rgba[..., 3] = np.where(inside, alpha, halo) * 255
    Image.fromarray(np.clip(rgba, 0, 255).astype(np.uint8), "RGBA").save(OUT / name)
    print(name)


def mars_texture(rng):
    h, w = 1024, 2048
    n = fbm(h, w, rng, 7, 4, 0.6); n2 = fbm(h, w, rng, 5, 3, 0.5)
    base = np.stack([188 + 70 * (n - 0.5), 104 + 60 * (n - 0.5), 62 + 40 * (n - 0.5)], -1)
    dark = np.clip((n2 - 0.52) * 6, 0, 1)[..., None]
    tex = base * (1 - 0.45 * dark)
    yy, xx = np.mgrid[0:h, 0:w]
    for _ in range(110):  # generic craters (not a map of real Mars)
        cy, cx, r = rng.integers(60, h - 60), rng.integers(0, w), rng.uniform(2, 13)
        dx = np.minimum(np.abs(xx[cy - 40:cy + 40, :] - cx), w - np.abs(xx[cy - 40:cy + 40, :] - cx)); dy = yy[cy - 40:cy + 40, :] - cy
        dd = np.sqrt(dx ** 2 + dy ** 2) / r
        ring = np.exp(-((dd - 1) / 0.18) ** 2) * 9 - np.exp(-(dd / 0.8) ** 2) * 9
        tex[cy - 40:cy + 40, :, :] += ring[..., None]
    lat = np.abs(np.linspace(90, -90, h))[:, None]
    cap = np.clip((lat - 80 + 6 * (n - 0.5)) / 4, 0, 1)[..., None]
    tex = tex * (1 - cap) + np.array([235, 232, 228]) * cap
    return np.clip(tex, 0, 255)


def main():
    textures()
    src = Image.open(sys.argv[1]).convert("RGB")
    W, H = src.size; ppd = W / 360
    # Pacific-centred plate carree crop: lon 95E..335E, lat 62N..62S, 24 px/deg -> 5760x2976
    a = src.crop((int((95 + 180) * ppd), int((90 - 62) * ppd), W, int((90 + 62) * ppd)))
    b = src.crop((0, int((90 - 62) * ppd), int((335 - 360 + 180) * ppd), int((90 + 62) * ppd)))
    m = Image.new("RGB", (a.width + b.width, a.height)); m.paste(a, (0, 0)); m.paste(b, (a.width, 0))
    m = m.resize((5760, 2976), Image.LANCZOS)
    arr = np.asarray(m, dtype=np.float64)
    grey = arr.mean(-1, keepdims=True)
    arr = (grey + (arr - grey) * 0.8) * 0.86  # slightly muted so overlays read clearly
    save_rgb(arr, "map_pacific.jpg", 86)
    small = np.asarray(src.resize((4096, 2048), Image.LANCZOS), dtype=np.float64)
    rng = np.random.default_rng(5)
    cl = fbm(2048, 4096, rng, 7, 6, 0.62)
    K = 500; tt = np.linspace(0.5, 1, K)[None, :]  # make the cloud field continuous across the date line
    left, right = cl[:, :K].copy(), cl[:, -K:][:, ::-1].copy()
    cl[:, :K] = left * tt + right * (1 - tt); cl[:, -K:] = (right * tt + left * (1 - tt))[:, ::-1]
    cloud = np.clip((cl - 0.5) * 5.0, 0, 1)[..., None] * 0.75
    earth = small * 0.9 * (1 - cloud) + 245 * cloud
    globe(earth, -150, 8, 1400, "globe_pacific.png")
    globe(earth, -75, -12, 1400, "globe_americas.png")
    globe(mars_texture(np.random.default_rng(3)), 0, 10, 1400, "globe_mars.png", rim=(255, 170, 120), ambient=0.05)


if __name__ == "__main__":
    main()
