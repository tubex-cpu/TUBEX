"""Mechanical QC for chikyu-001-ocean. Usage: python3 video/scripts/qc_ocean.py [--video] [--sheets]
Writes episodes/chikyu-001-ocean/qc/auto_checks.md (+ contact sheets under qc/sheets/ with --sheets)."""
import csv, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EP = ROOT / "episodes" / "chikyu-001-ocean"
PUB = ROOT / "video" / "public" / "episodes" / "chikyu-001-ocean"
out, fails = [], 0

def check(name, ok, detail=""):
    global fails
    fails += 0 if ok else 1
    out.append(f"- [{'x' if ok else ' '}] {name}{'：' + detail if detail else ''}")

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def probe(path):
    r = run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)])
    return json.loads(r.stdout)

tl = json.loads((EP / "data" / "shots.json").read_text(encoding="utf-8"))
shots, fps, total = tl["shots"], tl["fps"], tl["durationInFrames"]
out.append(f"# 機械検査（自動生成）\n\n総フレーム {total}（{total / fps:.2f} 秒 = {int(total / fps // 60)}分{total / fps % 60:04.1f}秒）／ショット {len(shots)}／字幕 {sum(len(s['captions']) for s in shots)} 枚\n\n## タイムライン")
check("先頭ショットが 0 フレーム開始", shots[0]["startFrame"] == 0)
gaps = [(a["id"], b["id"]) for a, b in zip(shots, shots[1:]) if a["endFrame"] != b["startFrame"]]
check("ショット間の穴・重複なし（終了＝次の開始、終了は含まない）", not gaps, str(gaps))
check("最終ショットが総フレームで終わる", shots[-1]["endFrame"] == total)
check("全ショット長 > 0", all(s["endFrame"] > s["startFrame"] for s in shots))
bad = [(s["id"], c["text"]) for s in shots for c in s["captions"] if c["startFrame"] < s["startFrame"] or c["endFrame"] > s["endFrame"] or c["endFrame"] <= c["startFrame"]]
check("字幕がショット範囲内・長さ > 0", not bad, str(bad[:3]))
caps = [c for s in shots for c in s["captions"]]
ov = [(a["text"], b["text"]) for a, b in zip(caps, caps[1:]) if a["endFrame"] > b["startFrame"]]
check("字幕同士の重複なし", not ov, str(ov[:3]))
check("字幕は最大2行", all(c["text"].count("\n") <= 1 for c in caps))
longest = max(len(l) for c in caps for l in c["text"].split("\n"))
check("字幕1行 22字以内（目安18字前後）", longest <= 22, f"最長 {longest} 字")
short = [c["text"] for c in caps if c["endFrame"] - c["startFrame"] < 24]
check("字幕の表示時間 0.8 秒以上", not short, str(short[:5]))
split_num = [c["text"] for c in caps if re.search(r"\d\n|\n(ミリ|キロ|メートル|パーセント|度|倍|年|センチ|メガ)", c["text"])]
check("数値と単位が行で分離していない", not split_num, str(split_num))
bc = [(s["id"], c["target"]) for s in shots for c in s["cues"] if not (s["startFrame"] <= c["frame"] < s["endFrame"])]
check("cue がショット範囲内", not bc, str(bc))

out.append("\n## データ整合")
script = json.loads((EP / "script.json").read_text(encoding="utf-8"))
used = {s["id"]: re.findall(r"\[\[(\w+)\]\]", json.dumps(s["lines"], ensure_ascii=False)) for s in script["shots"]}
src = "".join(p.read_text(encoding="utf-8") for p in (ROOT / "video" / "src" / "ocean").rglob("*.tsx"))
unused = [(sid, c) for sid, cs in used.items() for c in cs if f"'{c}'" not in src and not (c[-1].isdigit() and f"`{c[:-1]}$" in src)]
check("script.json の cue がすべて実装で参照されている", not unused, str(unused))
views = set(re.findall(r"^\s*(?:export const views[^=]*= \{)?([^;]*)\};?$", "", re.M))
missing_view = [s["view"] for s in shots if not re.search(rf"\b{s['view']}\b", src)]
check("全ショットの view が実装済み", not missing_view, str(missing_view))
check("Placeholder が本編で使われない（views に全登録）", all(re.search(rf"[{{,\s]{s['view']}[,}}:\s]", src) for s in shots))
claims = {r["id"] for r in csv.DictReader((EP / "data" / "claims.csv").open(encoding="utf-8"))}
assets = list(csv.DictReader((EP / "data" / "assets.csv").open(encoding="utf-8")))
aid = {r["assetId"] for r in assets}
mc = sorted({c for s in shots for c in s["claimIds"]} - claims)
ma = sorted({a for s in shots for a in s["assetIds"]} - aid)
check("claimIds がすべて claims.csv にある", not mc, str(mc))
check("assetIds がすべて assets.csv にある", not ma, str(ma))
files = ["map_pacific.jpg", "globe_pacific.png", "globe_americas.png", "globe_mars.png", "tex_rock.jpg", "tex_sand.jpg", "master.mp3"]
mf = [f for f in files if not (PUB / f).exists()]
check("素材ファイルの欠損なし", not mf, str(mf))
refs = set(re.findall(r"ASSET\('([^']+)'\)", src))
check("コードが参照する素材がすべて存在", all((PUB / r).exists() for r in refs), str(sorted(refs)))
check("外部URLへのホットリンクなし", not re.search(r"https?://", src))
check("Math.random / Date.now を使っていない", not re.search(r"Math\.random|Date\.now|new Date", src))

out.append("\n## 音声マスター")
a = probe(PUB / "master.mp3")
adur = float(a["format"]["duration"])
check("音声の長さが映像尺をカバー", adur >= total / fps - 0.05, f"音声 {adur:.2f}s / 映像 {total / fps:.2f}s")
r = run(["ffmpeg", "-hide_banner", "-i", str(PUB / "master.mp3"), "-af", "loudnorm=print_format=json", "-f", "null", "-"])
j = json.loads(r.stderr[r.stderr.rindex("{"):])
check("ラウドネス -16〜-14 LUFS-I", -16.05 <= float(j["input_i"]) <= -13.95, f"{j['input_i']} LUFS")
check("トゥルーピーク -1 dBTP 以下", float(j["input_tp"]) <= -1.0, f"{j['input_tp']} dBTP")
r = run(["ffmpeg", "-hide_banner", "-i", str(PUB / "master.mp3"), "-af", "silencedetect=noise=-50dB:d=1.5", "-f", "null", "-"])
sil = re.findall(r"silence_start: ([\d.]+)", r.stderr)
check("意図しない無音（-50dB 以下が1.5秒以上）なし", not sil, f"開始位置 {sil}")
last_end = shots[-1]["lines"][-1]["endFrame"]
check("末尾に返答の間（3秒以上）がある", (total - last_end) / fps >= 3.0, f"{(total - last_end) / fps:.1f} 秒")
# mono fold-down keeps level (voice is centre-panned)
r = run(["ffmpeg", "-hide_banner", "-i", str(PUB / "master.mp3"), "-ac", "1", "-af", "loudnorm=print_format=json", "-f", "null", "-"])
jm = json.loads(r.stderr[r.stderr.rindex("{"):])
check("モノラル合成時の音量低下 1 LU 以内（位相打ち消しなし）", abs(float(jm["input_i"]) - float(j["input_i"])) < 1.0, f"mono {jm['input_i']} LUFS")

if "--video" in sys.argv:
    out.append("\n## 書き出しファイル")
    for name in ("ocean-ja.mp4", "ocean-clean.mp4"):
        p = EP / "out" / name
        if not p.exists():
            check(f"{name} が存在", False); continue
        d = probe(p)
        v = next(s for s in d["streams"] if s["codec_type"] == "video"); au = next(s for s in d["streams"] if s["codec_type"] == "audio")
        dur = float(d["format"]["duration"])
        check(f"{name}: H.264 / yuv420p / 1920x1080 / 30fps", v["codec_name"] == "h264" and v["pix_fmt"] == "yuv420p" and v["width"] == 1920 and v["height"] == 1080 and v["r_frame_rate"] == "30/1", f"{v['codec_name']} {v['pix_fmt']} {v['width']}x{v['height']} {v['r_frame_rate']}")
        check(f"{name}: AAC 48kHz", au["codec_name"] == "aac" and au["sample_rate"] == "48000", f"{au['codec_name']} {au['sample_rate']}")
        check(f"{name}: 実尺がタイムラインと一致（±0.1秒）", abs(dur - total / fps) < 0.1, f"{dur:.2f}s")
        r = run(["ffmpeg", "-hide_banner", "-i", str(p), "-vf", "blackdetect=d=0.3:pix_th=0.06", "-an", "-f", "null", "-"])
        blk = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r.stderr)
        check(f"{name}: 黒味（0.3秒以上）なし", not blk, str(blk[:5]))
        r = run(["ffmpeg", "-hide_banner", "-i", str(p), "-vf", "freezedetect=n=-60dB:d=4", "-an", "-f", "null", "-"])
        frz = re.findall(r"freeze_start: ([\d.]+)", r.stderr); fe = re.findall(r"freeze_duration: ([\d.]+)", r.stderr)
        check(f"{name}: 4秒以上の完全静止なし（末尾の返答の間を除く）", all(float(s) > total / fps - 6 for s in frz), str(list(zip(frz, fe))[:8]))
    ja, cl = EP / "out" / "ocean-ja.mp4", EP / "out" / "ocean-clean.mp4"
    if ja.exists() and cl.exists():
        check("字幕入りと字幕なしが同尺", abs(float(probe(ja)["format"]["duration"]) - float(probe(cl)["format"]["duration"])) < 0.05)
    srt = (EP / "out" / "ocean-ja.srt").read_text(encoding="utf-8")
    ends = re.findall(r"--> (\d+):(\d+):(\d+),(\d+)", srt)
    last = max(int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 for h, m, s, ms in ends)
    check("SRT の枚数＝字幕枚数、最終時刻が尺内", len(ends) == len(caps) and last <= total / fps, f"{len(ends)} 枚, 最終 {last:.2f}s")

if "--sheets" in sys.argv:
    ja = EP / "out" / "ocean-ja.mp4"
    sh = EP / "qc" / "sheets"; sh.mkdir(parents=True, exist_ok=True)
    for old in sh.glob("*.jpg"): old.unlink()
    # every 5 s, 6x6 per sheet
    run(["ffmpeg", "-v", "error", "-y", "-i", str(ja), "-vf", "fps=1/5,scale=480:-1,tile=6x6", "-q:v", "5", str(sh / "every5s_%02d.jpg")])
    # one frame before / after each shot boundary
    sel = "+".join(f"eq(n\\,{s['startFrame'] - 1})+eq(n\\,{s['startFrame'] + 1})" for s in shots[1:])
    run(["ffmpeg", "-v", "error", "-y", "-i", str(ja), "-vf", f"select='{sel}',scale=480:-1,tile=6x6", "-vsync", "0", "-q:v", "5", str(sh / "boundaries_%02d.jpg")])
    # phone-width (360 px) samples at the middle of each shot
    sel = "+".join(f"eq(n\\,{(s['startFrame'] + s['endFrame']) // 2})" for s in shots)
    run(["ffmpeg", "-v", "error", "-y", "-i", str(ja), "-vf", f"select='{sel}',scale=360:-1,tile=5x8", "-vsync", "0", "-q:v", "4", str(sh / "phone360.jpg")])
    out.append(f"\n## 一覧画像\n`qc/sheets/` に 5秒ごと（every5s_*.jpg）、全境界の前後（boundaries_*.jpg）、幅360px（phone360.jpg）を出力：{len(list(sh.glob('*.jpg')))} 枚")

out.append(f"\n不合格 {fails} 件")
(EP / "qc" / "auto_checks.md").write_text("\n".join(out) + "\n", encoding="utf-8")
print("\n".join(l for l in out if l.startswith("- [ ]")) or "all checks passed"); print(f"fails {fails}")
