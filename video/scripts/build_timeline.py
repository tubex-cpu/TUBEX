"""Build narration audio + frame-accurate timeline for a data-driven episode (free, local).

Usage: python3 video/scripts/build_timeline.py <episode-id> [--no-audio]

Source of truth: episodes/<id>/script.json (shots -> lines, with [[cue]] markers and a readings table).
Outputs:
  episodes/<id>/data/shots.json        absolute-frame timeline (shots, lines, cues, captions)
  episodes/<id>/script/narration.md    display text + reading text, per shot
  episodes/<id>/out/ocean-ja.srt       subtitles (same timing as burned-in captions)
  episodes/<id>/qc/pron.txt            Open JTalk pronunciation per line (for reading checks)
  video/public/episodes/<id>/master.mp3  narration + self-synthesized SFX/pad, loudness-normalised
Narration: Open JTalk + nitech voice (CC BY 3.0). All SFX/music are synthesized here with numpy.
"""
import hashlib
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
DIC = "/var/lib/mecab/dic/open-jtalk/naist-jdic"
VOICE = "/usr/share/hts-voice/nitech-jp-atr503-m001/nitech_jp_atr503_m001.htsvoice"
SR = 48000
CUE_LEAD = 4  # frames: show the object slightly before the word is spoken
MAX_LINE = 19
CONTENT = {"名詞", "動詞", "形容詞", "副詞", "連体詞", "接続詞", "感動詞", "接頭詞"}


def jtalk(text: str, rate: float, cache: Path):
    key = hashlib.sha1(f"{rate}|{text}".encode()).hexdigest()[:16]
    wav, log = cache / f"{key}.wav", cache / f"{key}.log"
    if not (wav.exists() and log.exists()):
        subprocess.run(["open_jtalk", "-x", DIC, "-m", VOICE, "-r", str(rate), "-ow", str(wav), "-ot", str(log)],
                       input=text, text=True, check=True)
    return wav, log


def parse_log(log: Path):
    tokens, labels, mode = [], [], None
    for ln in log.read_text(encoding="utf-8", errors="ignore").splitlines():
        if ln.startswith("[Text analysis result]"):
            mode = "tok"; continue
        if ln.startswith("[Output label]"):
            mode = "lab"; continue
        if ln.startswith("["):
            mode = None; continue
        if mode == "tok" and ln.strip():
            f = ln.split(",")
            if len(f) >= 10:
                tokens.append({"s": f[0], "pos": f[1], "pos1": f[2], "pron": f[9]})
        elif mode == "lab" and ln.strip():
            m = re.match(r"(\d+) (\d+) \S*?\^\S*?-(\w+)\+", ln)
            if m:
                labels.append((int(m.group(1)) / 1e7, int(m.group(2)) / 1e7, m.group(3)))
    return tokens, labels


def read_wav(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as w:
        assert w.getframerate() == SR and w.getnchannels() == 1
        return np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float64) / 32768


def char_weight(c: str) -> float:
    if c == "、": return 1.5
    if c in "。？": return 3.0
    if "\u4e00" <= c <= "\u9fff" or c.isdigit(): return 2.0
    if c in "ーっゃゅょッャュョ": return 0.6
    return 1.0


def break_points(display: str, tokens) -> set:
    """Character indices where a caption line may break (bunsetsu starts)."""
    pts, pos, prev = set(), 0, None
    for t in tokens:
        n = len(t["s"])
        if prev is not None and t["pos"] in CONTENT and (t["pos1"] not in ("非自立", "接尾", "数") or (t["pos1"] == "数" and prev["s"] in ("から", "は", "が", "を", "に", "で", "と", "も"))) \
                and prev["pos"] in ("助詞", "助動詞", "記号", "動詞", "形容詞") and prev["s"] not in ("「", "（", "の"):
            pts.add(pos)
        pos += n
        prev = t
    if pos != len(display):  # tokenizer normalised something: re-align token by token
        pts, pos, prev = set(), 0, None
        for t in tokens:
            i = display.find(t["s"], pos)
            if i < 0 or i - pos > (14 if len(t["s"]) == 1 else 40):
                prev = None; continue
            if prev is not None and t["pos"] in CONTENT and (t["pos1"] not in ("非自立", "接尾", "数") or (t["pos1"] == "数" and prev["s"] in ("から", "は", "が", "を", "に", "で", "と", "も"))) \
                    and prev["pos"] in ("助詞", "助動詞", "記号", "動詞", "形容詞") and prev["s"] not in ("「", "（", "の"):
                pts.add(i)
            pos = i + len(t["s"]); prev = t
    for i, c in enumerate(display):
        if c in "、。？" and i + 1 < len(display):
            pts.add(i + 1)
    return pts


def clean(s: str) -> str:
    return s.replace("。", "").replace("、", " ").strip()


def make_captions(display: str, tokens):
    pts = sorted(break_points(display, tokens) | {len(display)})
    L = lambda a, b: len(clean(display[a:b]))
    # 1) clauses (split at punctuation); over-long clauses are halved at a bunsetsu boundary
    clauses, a = [], 0
    for i, c in enumerate(display):
        if c in "、。？":
            clauses.append((a, i + 1)); a = i + 1
    if a < len(display): clauses.append((a, len(display)))
    def halve(a, b):
        if L(a, b) <= 2 * MAX_LINE - 2: return [(a, b)]
        inner = [p for p in pts if a < p < b]
        if not inner: return [(a, b)]
        m = min(inner, key=lambda p: abs(L(a, p) - L(p, b)))
        return halve(a, m) + halve(m, b)
    clauses = [h for c in clauses for h in halve(*c)]
    # 2) pack clauses into captions
    caps = []
    for (a, b) in clauses:
        hard = caps and display[caps[-1][1] - 1] in "。？"
        if caps and not hard and L(caps[-1][0], b) <= 2 * MAX_LINE - 6 and (L(caps[-1][0], caps[-1][1]) < 12 or L(a, b) < 12):
            caps[-1] = (caps[-1][0], b)
        else:
            caps.append((a, b))
    # 3) line break inside each caption
    out = []
    for (a, b) in caps:
        if L(a, b) <= MAX_LINE:
            out.append({"a": a, "text": clean(display[a:b])}); continue
        inner = [p for p in pts if a < p < b and L(a, p) <= MAX_LINE + 1 and L(p, b) <= MAX_LINE + 1]
        if not inner:
            cand = [p for p in pts if a < p < b]
            if not cand:
                out.append({"a": a, "text": clean(display[a:b])}); continue
            m = min(cand, key=lambda p: abs(L(a, p) - L(p, b)))
            out.append({"a": a, "text": clean(display[a:m])}); out.append({"a": m, "text": clean(display[m:b])}); continue
        m = min(inner, key=lambda p: abs(L(a, p) - L(p, b)) - (3 if display[p - 1] == "、" else 0))
        out.append({"a": a, "text": clean(display[a:m]) + "\n" + clean(display[m:b])})
    return out


# ---------- synthesized sound (no third-party material) ----------
def lowpass(x, alpha):
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += alpha * (x[i] - acc); y[i] = acc
    return y


def noise_band(n, rng, lo, hi):
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.abs(x).max() + 1e-9)


def env(n, fade_in, fade_out):
    e = np.ones(n)
    a, b = min(n // 2, int(fade_in * SR)), min(n // 2, int(fade_out * SR))
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.linspace(1, 0, b)
    return e


def sfx(kind, n, rng):
    t = np.arange(n) / SR
    if kind == "sand":  # soft grainy digging strokes + distant surf
        x = noise_band(n, rng, 1500, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.9 * t)) ** 4 * 0.5
        x += noise_band(n, rng, 200, 1200) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * t + 1)) * 0.5
        return x * 0.10
    if kind == "deep":  # low underwater rumble
        x = noise_band(n, rng, 30, 160) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.07 * t))
        return x * 0.16
    if kind == "rain":
        x = noise_band(n, rng, 2500, 11000) * 0.6
        drops = np.zeros(n)
        for s in rng.integers(0, max(1, n - 2000), size=int(n / SR * 14)):
            L = 1500
            drops[s:s + L] += np.sin(2 * np.pi * rng.uniform(900, 2600) * np.arange(L) / SR) * np.exp(-np.arange(L) / 220) * rng.uniform(0.2, 0.8)
        return (x * 0.10 + drops * 0.05)
    raise ValueError(kind)


def pad(n, rng):
    """Very quiet evolving drone (own synthesis)."""
    t = np.arange(n) / SR
    out = np.zeros(n)
    for f, ph, lf in ((55.0, 0, 0.011), (82.4, 1, 0.017), (110.0, 2, 0.013), (164.8, 3, 0.019), (220.0, 4, 0.007)):
        amp = 0.5 + 0.5 * np.sin(2 * np.pi * lf * t + ph)
        out += np.sin(2 * np.pi * f * t + ph) * amp / (f / 55.0)
        out += np.sin(2 * np.pi * (f * 1.003) * t) * amp * 0.5 / (f / 55.0)
    return out / np.abs(out).max()


def write_wav(path, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())


def loud(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", "loudnorm=I=-15:TP=-1:print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    j = json.loads(r.stderr[r.stderr.rindex("{"):])
    return float(j["input_i"]), float(j["input_tp"])


def main():
    ep = sys.argv[1]
    no_audio = "--no-audio" in sys.argv
    ep_dir = ROOT / "episodes" / ep
    data = json.loads((ep_dir / "script.json").read_text(encoding="utf-8"))
    fps = data["fps"]; v = data["voice"]
    cache = ROOT / "video" / ".cache" / ep; cache.mkdir(parents=True, exist_ok=True)
    for d in ("data", "script", "out", "qc"): (ep_dir / d).mkdir(exist_ok=True)
    pub = ROOT / "video" / "public" / "episodes" / ep; pub.mkdir(parents=True, exist_ok=True)
    readings = sorted(data["readings"].items(), key=lambda kv: -len(kv[0]))
    fr = lambda sec: int(round(sec * fps))

    t = 0.0
    clips, shots, md, pron, srt = [], [], [f"# {data['title']}｜ナレーション原稿\n", "表示テキスト（字幕の元）と読み原稿（Open JTalk に渡す文）を分けて記録する。`script.json` から自動生成。\n"], [], []
    for shot in data["shots"]:
        s = {"id": shot["id"], "chapter": shot["chapter"], "refTime": shot["refTime"], "scene": shot["scene"], "view": shot["view"],
             "narration": "", "assetIds": shot["assetIds"], "claimIds": shot["claimIds"], "sfx": shot.get("sfx"),
             "lines": [], "cues": [], "captions": []}
        md.append(f"\n## {shot['id']}（参照 {shot['refTime']}・{shot['view']}）\n")
        for ln in shot["lines"]:
            raw, pause = (ln, v["defaultPause"]) if isinstance(ln, str) else (ln["t"], ln.get("p", v["defaultPause"]))
            display, marks, last = "", [], 0
            for m in re.finditer(r"\[\[(\w+)\]\]", raw):
                display += raw[last:m.start()]; marks.append((m.group(1), len(display))); last = m.end()
            display += raw[last:]
            read = display
            for k, val in readings: read = read.replace(k, val)
            wav, log = jtalk(read, v["rate"], cache)
            _, labels = parse_log(log)
            voiced = [l for l in labels if l[2] not in ("sil",)]
            a, b = max(0.0, voiced[0][0] - 0.03), voiced[-1][1] + 0.06
            x = read_wav(wav)[int(a * SR):int(b * SR)]
            dur = len(x) / SR
            _, dlog = jtalk(display, v["rate"], cache)
            dtok, _ = parse_log(dlog)
            rtok, _ = parse_log(log)
            pron.append(f"{shot['id']} | {display}\n      -> {''.join(tk['pron'] for tk in rtok)}")
            w = np.cumsum([0.0] + [char_weight(c) for c in display])
            at = lambda idx: t + dur * (w[idx] / w[-1])
            clips.append((t, x))
            s["lines"].append({"startFrame": fr(t), "endFrame": fr(t + dur), "text": display})
            s["narration"] += display
            for name, idx in marks:
                s["cues"].append({"frame": fr(at(idx)) - CUE_LEAD, "event": "cue", "target": name})
            caps = make_captions(display, dtok)
            for i, c in enumerate(caps):
                st = at(c["a"]) if i else t
                en = at(caps[i + 1]["a"]) if i + 1 < len(caps) else t + dur + min(pause, 0.25)
                s["captions"].append({"startFrame": fr(st), "endFrame": fr(en), "text": c["text"]})
            md.append(f"- {display}" + (f"\n  - 読み：{read}" if read != display else "") + (f"\n  - 間：{pause}秒" if pause != v['defaultPause'] else ""))
            t += dur + pause
        shots.append(s)
    total = t - v["defaultPause"] + v["tail"]
    total_frames = fr(total)
    for i, s in enumerate(shots):
        s["startFrame"] = 0 if i == 0 else max(shots[i - 1]["lines"][-1]["endFrame"], s["lines"][0]["startFrame"] - CUE_LEAD)
    for i, s in enumerate(shots):
        s["endFrame"] = shots[i + 1]["startFrame"] if i + 1 < len(shots) else total_frames
        for c in s["cues"]: c["frame"] = max(s["startFrame"], c["frame"])
        # captions must stay inside their shot
        for c in s["captions"]:
            c["startFrame"] = max(c["startFrame"], s["startFrame"]); c["endFrame"] = min(c["endFrame"], s["endFrame"])
    out = {"episodeId": ep, "title": data["title"], "fps": fps, "width": data["width"], "height": data["height"],
           "durationInFrames": total_frames, "audio": f"episodes/{ep}/master.mp3", "shots": shots}
    (ep_dir / "data" / "shots.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (ep_dir / "script" / "narration.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    (ep_dir / "qc" / "pron.txt").write_text("\n".join(pron) + "\n", encoding="utf-8")
    def tc(f):
        ms = round(f * 1000 / fps); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    n = 0
    for s in shots:
        for c in s["captions"]:
            n += 1; srt.append(f"{n}\n{tc(c['startFrame'])} --> {tc(c['endFrame'])}\n{c['text']}\n")
    (ep_dir / "out" / "ocean-ja.srt").write_text("\n".join(srt), encoding="utf-8")
    chars = sum(len(s["narration"]) for s in shots)
    print(f"shots {len(shots)}  lines {sum(len(s['lines']) for s in shots)}  chars {chars}  total {total:.1f}s ({total // 60:.0f}:{total % 60:04.1f})  frames {total_frames}")
    for s in shots:
        if s["id"] in ("s01", "s06", "s11", "s16", "s21", "s24", "s28", "s31"): print(f"  {s['id']} starts {s['startFrame'] / fps:7.1f}s  (ref {s['refTime']})")
    if no_audio: return

    N = int(total * SR) + SR
    rng = np.random.default_rng(7)
    voice = np.zeros(N)
    for (st, x) in clips:
        i = int(st * SR); voice[i:i + len(x)] += x
    voice /= np.abs(voice).max() / 0.8
    bed = np.zeros(N)
    for s in shots:
        if s["sfx"]:
            a, b = int(s["startFrame"] / fps * SR), min(N, int(s["endFrame"] / fps * SR))
            bed[a:b] += sfx(s["sfx"], b - a, rng) * env(b - a, 0.5, 0.8)
    music = pad(N, rng) * 0.022
    duck = np.ones(N)  # thin the pad just before the diamond discovery
    for s in shots:
        if s["id"] == "s20":
            a, b = int(s["startFrame"] / fps * SR), int(s["endFrame"] / fps * SR)
            duck[a:b] = 0.15
    k = int(1.5 * SR); cs = np.cumsum(np.concatenate([np.full(k, duck[0]), duck, np.full(k, duck[-1])])); duck = ((cs[2 * k:] - cs[:-2 * k]) / (2 * k))[:N]
    music *= duck * env(N, 3.0, 3.5)
    mix = voice + bed + music
    tmp = cache / "mix.wav"; write_wav(tmp, mix / max(1.0, np.abs(mix).max()))
    i_lufs, _ = loud(tmp)
    gain = -14.3 - i_lufs
    dst = pub / "master.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"volume={gain:.2f}dB,alimiter=limit=0.84:attack=3:release=60:level=disabled",
                    "-ar", str(SR), "-ac", "2", "-codec:a", "libmp3lame", "-b:a", "192k", str(dst)], check=True)
    i2, tp2 = loud(dst)
    (ep_dir / "qc" / "audio_loudness.txt").write_text(f"integrated {i2:.1f} LUFS, true peak {tp2:.1f} dBTP (target -16..-14 LUFS, <= -1 dBTP)\nmeasured with ffmpeg loudnorm on {dst.name}\n", encoding="utf-8")
    print(f"audio: {dst}  {i2:.1f} LUFS  TP {tp2:.1f} dBTP")


if __name__ == "__main__":
    main()
