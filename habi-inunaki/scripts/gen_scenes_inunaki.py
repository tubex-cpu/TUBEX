"""犬鳴村・杉沢村判決：場面ファイル（src/scenes/*.tsx）を、scripts/inunaki_spec.py の割り付けから作る。
  python3 scripts/gen_scenes_inunaki.py
決まり（守れていないと止まる）：
  ・1カットは8秒まで（ビートの長さ ÷ カット数）。内側で画が変わる部品（評議・最終評議）は除く
  ・同じ写真は1つの場面の中だけ（寄りの画 crop で何度か使うのはよい）。同じ図解（JSX）は1回だけ
  ・神社・寺の外観や風景の写真は全カットの1割まで、2カット続けない
ビートの書き方（shotoku_spec.py）：
  (行, [カット...], 強調テロップ)            ふつうのビート（行＝その場面の字幕の番号）
  ('V', 行, 判決, [カット...])               判決：小槌の画のあと、判事のカットを並べる
  ('D', 行, {'A': 席, 'B': 席}, {行: [カット]})  評議：A・Bの最初の行。カードの前のナレーションの行は上に重ねる
  ('T', 開始ms, 終了ms, [カット...])         時刻で区切るビート（最終評議のカードなど）
  ('X', 行, [カット], 強調)                  内側で画が変わる部品の、長いビート（8秒の確認をしない）
"""
import json, math, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from inunaki_spec import S, EXT, EMPH  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FPS = 30
MAX_CUT = 8000
MODS = ['InunakiArt', 'InunakiNet', 'ShotokuArt', 'ShotokuScenes', 'ShotokuKit', 'IzumoMap', 'Jury', 'CourtImage']
EXPORTS = {m: set(re.findall(r'^export const (\w+)', (ROOT / f'src/components/{m}.tsx').read_text(), re.M)) for m in MODS}
caps_src = (ROOT / 'src/data/captions.ts').read_text()
spk_src = (ROOT / 'src/data/speakers.ts').read_text()
tl_src = (ROOT / 'src/data/timeline.ts').read_text()
known = set(re.findall(r"^\t'([\w-]+)':", (ROOT / 'src/data/photos.ts').read_text(), re.M))
SPEAKERS = json.loads(re.search(r'captionSpeakers[^=]*= (\{.*?\});', spk_src, re.S).group(1))
CARDS = json.loads(re.search(r'verdictCards[^=]*= (\{.*?\});', spk_src, re.S).group(1))
DUR = {k: int(v) for k, v in re.findall(r'^\t(\w+): (\d+),', tl_src, re.M)}


def captions(scene):
    var = scene[0].lower() + scene[1:] + 'Captions'
    m = re.search(r'export const ' + var + r': Caption\[\] = (\[[\s\S]*?\n\]);', caps_src)
    return var, json.loads(m.group(1))


EMPH_STYLES = ['stamp', 'type', 'slide', 'band']
counter = {'emph': 0, 'cuts': 0, 'ext': 0}
used_photo_scene, used_jsx, errors, warns = {}, set(), [], []
# ナレーションを文字で繰り返す画・同じ型の画（年号の帯・数字の文字盤・縦書きの一文・研究者の影絵・説の対比）は1本に1回まで（2026-12-02）
ONCE = {'InkWord', 'YearMark', 'NumberShot', 'Quote', 'Scholar', 'ScholarDebate', 'BigText'}
type_count = {}
seq_kinds = []  # 動画全体のカットの並び（外観かどうか）


def shot_jsx(sh, scene, verdict):
    kind = sh[0]
    if kind == 'p':
        _, pid, mv, crop = sh
        if pid not in known:
            errors.append(f'{scene}: 写真がない {pid}')
        prev = used_photo_scene.get(pid)
        if prev and prev != scene:
            errors.append(f'{scene}: 写真 {pid} は {prev} でも使っている')
        used_photo_scene[pid] = scene
        seq_kinds.append((scene, pid, pid in EXT))
        c = f' crop={{[{crop[0]}, {crop[1]}, {crop[2]}]}}' if crop else ''
        return f'<Photo id="{pid}" move="{mv}"{c} />'
    if kind == 'j':
        _, shot, framing, jv = sh
        seq_kinds.append((scene, 'judge', False))
        v = f' verdict="{jv}"' if jv else ''
        return f'<JudgeTalk shot="{shot}" framing="{framing}"{v} />'
    jsx = sh[1]
    tag = re.match(r'<(\w+)', jsx).group(1)
    type_count[tag] = type_count.get(tag, 0) + 1
    if tag in ONCE and type_count[tag] > 1:
        errors.append(f'{scene}: 同じ型の画を2回以上使っている {tag}（ナレーションを文字で繰り返す画・同じ型の画は1本に1回まで）')
    if tag == 'Tableau':
        m = re.search(r'set="(\w+)"', jsx)
        if m and seq_kinds and seq_kinds[-1][1].startswith('<Tableau') and f'set="{m.group(1)}"' in seq_kinds[-1][1]:
            errors.append(f'{scene}: 同じ舞台（{m.group(1)}）の場面のイラストが続く')
    if jsx in used_jsx:
        errors.append(f'{scene}: 図解の重複 {jsx[:70]}')
    used_jsx.add(jsx)
    seq_kinds.append((scene, jsx[:30] if tag != 'Tableau' else jsx[:24], False))
    return jsx


def emph_jsx(text, delay=None):
    st = EMPH_STYLES[counter['emph'] % len(EMPH_STYLES)]
    counter['emph'] += 1
    d = f' delay={{{delay}}}' if delay else ''
    return f'<Emphasis text={{{json.dumps(text, ensure_ascii=False)}}} variant="{st}"{d} />'


def beat_block(name, start, end, shots, emph, scene, verdict, check=True):
    span = end - start
    n = len(shots)
    if check and span / n > MAX_CUT:
        errors.append(f'{scene} {name}: 1カット {span / n / 1000:.1f}秒（{span / 1000:.1f}秒を{n}カット）→ {math.ceil(span / MAX_CUT)}カット必要')
    counter['cuts'] += n
    inner = [shot_jsx(s, scene, verdict) for s in shots]
    if n == 1:
        body = '\t\t\t\t' + inner[0]
    else:
        body = '\t\t\t\t<Shots>\n' + '\n'.join('\t\t\t\t\t' + x for x in inner) + '\n\t\t\t\t</Shots>'
    if emph:
        if re.match(r'<(Quote|InkWord|Scholar|NumberShot|YearMark|RecapCard)', inner[0]):
            errors.append(f'{scene} {name}: 強調テロップが文字の画（{inner[0][:20]}）に重なる')
        body += '\n\t\t\t\t' + emph_jsx(emph)
    return f'\t\t\t<Beat name={json.dumps(name, ensure_ascii=False)} captions={{c}} from={{0}} startMs={{{int(start)}}} endMs={{{int(end)}}}>\n{body}\n\t\t\t</Beat>'


def build(scene, spec):
    label, title, beats = spec
    var, cl = captions(scene)
    n = len(cl)
    total = DUR[scene] / FPS * 1000
    spk = SPEAKERS.get(scene, [])
    cards = CARDS.get(scene, [])
    verdict = None
    for b in beats:
        if b[0] == 'V':
            verdict = b[2]

    def line_start(i):
        if i >= n:
            errors.append(f'{scene}: 字幕番号が範囲外 {i}（{n}文）')
            return total
        return 0 if i == 0 else cl[i]['startMs'] - 150

    # 各ビートの開始時刻
    def b_start(b):
        if b[0] == 'T':
            return b[1]
        if b[0] in ('V', 'D', 'X'):
            return line_start(b[1]) if b[0] != 'D' else cl[b[1]]['startMs'] - 270
        return line_start(b[0])

    starts = [b_start(b) for b in beats]
    out, extras = [], []
    has_v = has_d = False
    covered = set()
    for k, b in enumerate(beats):
        st = starts[k]
        en = starts[k + 1] if k + 1 < len(beats) else total
        if b[0] == 'D':
            has_d = True
            ln, seats = b[1], b[2]
            over = b[3] if len(b) > 3 else {}
            j = ln
            while j < n and spk[j] in ('A', 'B'):
                j += 1
            last = j - 1
            card = cards[sum(1 for bb in beats[:k] if bb[0] == 'D')] if cards else None
            card_i = sum(1 for bb in beats[:k] if bb[0] == 'D')
            seat_s = '{' + ', '.join(f'{a}: {v}' for a, v in seats.items()) + '}'
            out.append(
                f'\t\t\t<Deliberation captions={{c}} speakers={{captionSpeakers.{scene}}} from={{{ln}}} to={{{last}}} card={{verdictCards.{scene}[{card_i}]}} />'
            )
            d_end = max(cl[last]['endMs'], card['endMs'] if card else 0) + 350
            if en < d_end - 20:
                errors.append(f'{scene}: 評議の後のビートが早すぎる（{en:.0f} < {d_end:.0f}）')
            for ol, shots in over.items():
                os_, oe = cl[ol]['startMs'] - 150, (card['startMs'] if card else cl[ol]['endMs']) - 100
                extras.append(beat_block(f'評議中のナレーション{ol}', os_, oe, shots, None, scene, verdict))
            continue
        if b[0] == 'V':
            has_v = True
            ln, v, shots = b[1], b[2], b[3]
            g_end = cl[ln + 1]['endMs'] + 2500
            strike = round((cl[ln + 1]['startMs'] - st) / 1000 * FPS)
            if g_end - st > MAX_CUT + 1500:
                warns.append(f'{scene}: 小槌の画が長い {(g_end - st) / 1000:.1f}秒')
            out.append(
                f'\t\t\t<Beat name="判決" captions={{c}} from={{0}} startMs={{{int(st)}}} endMs={{{int(g_end)}}}>\n\t\t\t\t<GavelVerdict verdict="{v}" strikeAt={{{strike}}} />\n\t\t\t</Beat>'
            )
            counter['cuts'] += 1
            seq_kinds.append((scene, 'gavel', False))
            if shots:
                out.append(beat_block('判決の説明', g_end, en, shots, None, scene, v))
            elif en - g_end > 1500:
                errors.append(f'{scene}: 判決のあとに画がない（{(en - g_end) / 1000:.1f}秒）')
            continue
        if b[0] == 'T':
            out.append(beat_block('カード', b[1], b[2], b[3], None, scene, verdict, check=False))
            continue
        if b[0] == 'X':
            ln, shots, emph = b[1], b[2], (b[3] if len(b) > 3 else None)
            out.append(beat_block(f'{ln}', st, en, shots, emph, scene, verdict, check=False))
            continue
        ln, shots = b[0], b[1]
        emph = b[2] if len(b) > 2 else EMPH.get(scene, {}).get(ln)
        if ln in EMPH.get(scene, {}) and len(b) > 2:
            errors.append(f'{scene} {ln}: 強調テロップが2つ')
        out.append(beat_block(cl[ln]['text'][:16], st, en, shots, emph, scene, verdict))
    body = '\n'.join(out + extras)
    comps = set(re.findall(r'<(\w+)', body))
    imports = ["import {Beat, Shots} from '../components/Beat';" if '<Shots>' in body else "import {Beat} from '../components/Beat';"]
    for m in MODS:
        need = sorted(c for c in comps if c in EXPORTS[m])
        if m == 'IzumoMap' and re.search(r'\bP\.', body):
            need = sorted(set(need) | {'P'})
        if need:
            imports.append(f"import {{{', '.join(need)}}} from '../components/{m}';")
    for c in comps - set().union(*EXPORTS.values()) - {'Beat', 'Shots', 'Photo', 'Emphasis', 'GavelVerdict', 'Deliberation', 'SceneFrame'}:
        errors.append(f'{scene}: 不明な部品 {c}')
    if 'GavelVerdict' in comps:
        imports.append("import {GavelVerdict} from '../components/GavelVerdict';")
    if 'Emphasis' in comps:
        imports.append("import {Emphasis} from '../components/Emphasis';")
    if 'Photo' in comps:
        imports.append("import {Photo} from '../components/Photo';")
    imports.append("import {SceneFrame} from '../components/SceneFrame';")
    imports.append(f"import {{{var} as c}} from '../data/captions';")
    if has_d or 'verdictCards' in body:
        imports.append("import {captionSpeakers, verdictCards} from '../data/speakers';" if has_d else "import {verdictCards} from '../data/speakers';")
    head = f' label="{label}" title="{title}"' if label else ''
    src = (
        '\n'.join(imports)
        + f"\n\n// {title or scene}（scripts/gen_scenes_inunaki.py が scripts/inunaki_spec.py から作る。手で直さない）\nexport const {scene} = () => (\n\t<SceneFrame captions={{c}} voice=\"{scene}\"{head}>\n{body}\n\t</SceneFrame>\n);\n"
    )
    (ROOT / f'src/scenes/{scene}.tsx').write_text(src)


for scene, spec in S.items():
    build(scene, spec)

# 外観・風景の写真：1割まで、2カット続けない
ext_n = sum(1 for _, _, e in seq_kinds if e)
for a, b in zip(seq_kinds, seq_kinds[1:]):
    if a[2] and b[2]:
        errors.append(f'外観が2カット続く：{a[0]} {a[1]} → {b[1]}')
total_cuts = counter['cuts']
if ext_n > total_cuts * 0.1:
    errors.append(f'外観・風景の写真が多い {ext_n}/{total_cuts}')
print(f'カット {total_cuts}（外観 {ext_n}）／強調テロップ {counter["emph"]}／写真 {len(used_photo_scene)}／未使用の写真 {sorted(known - set(used_photo_scene))}')
for w in warns:
    print('注意：', w)
if errors:
    print('\n'.join(errors))
    sys.exit(1)
