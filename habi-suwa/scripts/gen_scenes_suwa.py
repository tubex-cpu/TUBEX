"""諏訪大社判決：冒頭〜まだ解けていない謎の場面ファイル（src/scenes/*.tsx）を作る。
  python3 scripts/gen_scenes_suwa.py
ビート： (from, to, 種類, ...)  to=None はその場面の最後まで
  ('p', 写真ID, テロップ, 動き)            写真
  ('a', 'JSXの図解', テロップ, 下に置くか)  図解（全画面）
  ('v', 'right'|'half'|'wrong')          判決（from は「この手がかりの判決。」の行）
同じ写真・同じ図解を2回使うと止まる。手書きの場面（判事登場・まとめ）で使った写真も重複チェックに含める。"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODS = {m: set(re.findall(r'^export const (\w+)', (ROOT / f'src/components/{m}.tsx').read_text(), re.M)) for m in ('SokushinArt', 'IzumoKit', 'IzumoMap', 'KagamiArt', 'JomonArt', 'SuwaFigures', 'SuwaLand', 'SuwaStory')}

from suwa_spec import S, NEW_RULES
from land_map import LAND

INTRO_PHOTOS = set()
for f in ('JudgeEntrance', 'Summary'):
    INTRO_PHOTOS |= set(re.findall(r'Photo id="([^"]+)"', (ROOT / f'src/scenes/{f}.tsx').read_text()))
known = set(re.findall(r"^\t'([\w-]+)':", (ROOT / 'src/data/photos.ts').read_text(), re.M))
caps = (ROOT / 'src/data/captions.ts').read_text()


def ncaps(var):
    a = caps.index(f'export const {var}')
    return caps[a:caps.index('];', a)].count('"startMs"')


EMPH_STYLES = ['stamp', 'type', 'slide', 'band']
emph_n = [0]


QW = ['何者', '何', '誰', 'なぜ', 'どこ', 'いつ', 'どう', 'どんな', 'どの']


def keyword(lab):
    # 強調テロップで赤くする語：数字（＋単位）、なければ問いの言葉、なければいちばん長い漢字のかたまり
    m = re.search(r'\d[\d,]*(?:\.\d+)?(?:年前|年|季|頭|社|本|回|台|日|月|万|人|枚|か所|度|メートル|m)?', lab)
    if m:
        return lab.replace(m.group(0), f'[{m.group(0)}]', 1)
    for w in QW:
        if w in lab:
            return lab.replace(w, f'[{w}]', 1)
    runs = re.findall(r'[一-龥々ヶ]+|[ァ-ヴー]{2,}', lab)
    if runs:
        r = max(runs, key=len)
        return lab.replace(r, f'[{r}]', 1)
    return lab


FACES = set(json.load(open(ROOT / 'scripts/photo-face.json')))
EMPH_FIX = {
    '生きるために': '[生きる]ために', 'にわかに吹いた風': 'にわかに吹いた[風]', 'これまでにない動き': 'これまでにない[動き]',
    '分かったことは': '[分かった]ことは', '明けの海': '[明けの海]', '地の底をさまよう': '[地の底]をさまよう', '国譲り': '[国譲り]',
    '冠落し': '[冠落し]', 'もう一つの神の道': 'もう一つの[神の道]', 'すべての手がかりがそろった': 'すべての[手がかり]がそろった',
    'しめ縄をたき上げる': '[しめ縄]をたき上げる', '史上初めての運び方': '[史上初めて]の運び方', '本当に、戦場に現れたのか': '本当に、[戦場]に現れたのか',
    'どうやって全国に？': 'どうやって[全国]に？', 'どうしてできるのか': '[どうして]できるのか', '神が渡る湖は、どう生まれたのか': '神が渡る湖は\n[どう]生まれたのか',
    '科学は、どう読み解いたのか': '[科学]は、どう読み解いたのか', '元旦の蛙狩り': '元旦の[蛙狩り]', '元日の朝、遠州の池に？': '元日の朝、[遠州の池]に？',
    '雲に乗る大きな龍': '雲に乗る[大きな龍]', '氷の柱、剣の刃': '[氷の柱]、剣の刃', 'すわの海とは': '[すわの海]とは', '湖の神、水の神': '湖の神、[水の神]',
    '何年も前から': '[何年も前]から', '汗にぬれた神の馬': '汗にぬれた[神の馬]', 'もとからいた神？': '[もとからいた]神？', '山、杉、イチイ': '[山、杉、イチイ]',
    '上社が拝む山は？': '上社が拝む[山]は？', '生き神とされた神官': '[生き神]とされた神官', 'その前の諏訪に、神は？': 'その前の諏訪に、[神]は？',
    '負けた洩矢の神は？': '負けた[洩矢の神]は？', '逃げ込んだ場所として': '[逃げ込んだ]場所として', '頼朝、信玄、家康': '[頼朝、信玄、家康]',
    '高さ27センチの土偶': '高さ[27センチ]の土偶', '最後に現れたのは': '[最後]に現れたのは', '少し違う中身': '少し違う[中身]',
}


def auto_emph(scene, beats, cl):
    # 手で指定していない場面は、写真・描いた場面のビートから、約20秒以上あけて強調テロップを選ぶ
    if any(len(b) > 6 and b[6] for b in beats):
        return beats
    out, last = [], -99.0
    for b in beats:
        t0 = cl[b[0]]['startMs'] / 1000 if b[0] < len(cl) else 0
        # 写真か描いた風景のビートだけ（数字の図解・人の顔の写真には重ねない）
        drawn = b[2] == 'p' and b[3] in LAND
        ok = b[2] == 'p' and b[4] and t0 - last >= 12 and t0 > 4 and b[3] not in FACES and (not drawn or LAND[b[3]].startswith(('<Land', '<IceRidge')))
        if ok:
            out.append(tuple(b[:6]) + (EMPH_FIX.get(b[4], keyword(b[4])),))
            last = t0
        else:
            out.append(b)
    return out


def emph(b):
    # 演出ルール：強調テロップ（7番目の要素。[ ] は赤くする語、\n で2行まで）
    # 出方は毎回変える：8番目の要素で指定（stamp/type/slide/band）、なければ順に回す
    if len(b) > 6 and b[6]:
        st = b[7] if len(b) > 7 else EMPH_STYLES[emph_n[0] % len(EMPH_STYLES)]
        emph_n[0] += 1
        dl = f' delay={{{b[8]}}}' if len(b) > 8 else ''
        return f'\n\t\t\t\t<Emphasis text={{{json.dumps(b[6], ensure_ascii=False)}}} variant="{st}"{dl} />'
    return ''


used_p, used_a, errors = list(INTRO_PHOTOS), [], []
for scene, (label, title, beats) in S.items():
    var = scene[0].lower() + scene[1:] + 'Captions'
    n = ncaps(var)
    imps = {m: set() for m in MODS}
    body = []
    has_v = False
    new = scene in NEW_RULES
    if new:
        m = re.search(r'export const ' + var + r': Caption\[\] = (\[[\s\S]*?\n\]);', caps)
        beats = auto_emph(scene, beats, json.loads(m.group(1)))
    for b in beats:
        # 風景の写真は、描いた場面に置きかえる（テロップ・強調テロップの指定はそのまま）
        if b[2] == 'p' and b[3] in LAND:
            b = (b[0], b[1], 'a', LAND[b[3]], b[4], False) + tuple(b[6:])
        fr, to, kind = b[0], b[1], b[2]
        if fr >= n or (to is not None and to >= n):
            errors.append(f'{scene}: 字幕番号が範囲外 {fr}-{to}（{n}文）')
        if kind == 'v':
            has_v = True
            body.append(f'\t\t\t<Beat name="判決" captions={{c}} from={{{fr}}} to={{{fr + 2}}}>\n\t\t\t\t<GavelVerdict verdict="{'correct' if b[3] == 'right' else b[3]}" strikeAt={{captionFrame(c, {fr}, {fr + 1}, fps)}} />\n\t\t\t</Beat>')
            continue
        rng = f'from={{{fr}}}' + (f' to={{{to}}}' if to is not None else '')
        if kind == 'p':
            pid, lab, mv = b[3], b[4], b[5]
            if pid not in known:
                errors.append(f'{scene}: 写真がない {pid}')
            if pid in used_p:
                errors.append(f'{scene}: 写真の重複 {pid}')
            used_p.append(pid)
            if new:
                body.append(f'\t\t\t<Beat name="{lab}" captions={{c}} {rng}>\n\t\t\t\t<Photo id="{pid}" move="{mv}" />{emph(b)}\n\t\t\t</Beat>')
            else:
                body.append(f'\t\t\t<Beat name="{lab}" captions={{c}} {rng}>\n\t\t\t\t<Photo id="{pid}" move="{mv}" label="{lab}" />\n\t\t\t</Beat>')
        else:
            jsx, lab, bottom = b[3], b[4], b[5]
            if jsx in used_a:
                errors.append(f'{scene}: 図解の重複 {jsx[:40]}')
            used_a.append(jsx)
            comp = re.match(r'<(\w+)', jsx).group(1)
            mod = next((m for m, ex in MODS.items() if comp in ex), None)
            if mod is None:
                errors.append(f'不明な図解 {comp}')
            else:
                imps[mod].add(comp)
            if re.search(r'\bP\.', jsx):
                imps['IzumoMap'].add('P')
            if new:
                body.append(f'\t\t\t<Beat name="{lab}" captions={{c}} {rng}>\n\t\t\t\t<Stage>\n\t\t\t\t\t{jsx}\n\t\t\t\t</Stage>{emph(b)}\n\t\t\t</Beat>')
            else:
                body.append(f'\t\t\t<Beat name="{lab}" captions={{c}} {rng}>\n\t\t\t\t<Stage label="{lab}"{" labelBottom" if bottom else ""}>\n\t\t\t\t\t{jsx}\n\t\t\t\t</Stage>\n\t\t\t</Beat>')
    imports = []
    if has_v:
        imports.append("import {useVideoConfig} from 'remotion';")
        imports.append("import {Beat, captionFrame} from '../components/Beat';")
    else:
        imports.append("import {Beat} from '../components/Beat';")
    if any(b[2] == 'a' for b in beats):
        imports.append("import {Stage} from '../components/Cinema';")
    for m in sorted(imps):
        if imps[m]:
            imports.append(f"import {{{', '.join(sorted(imps[m]))}}} from '../components/{m}';")
    if has_v:
        imports.append("import {GavelVerdict} from '../components/GavelVerdict';")
    if new and any(len(b) > 6 and b[6] for b in beats):
        imports.append("import {Emphasis} from '../components/Emphasis';")
    if any('<Photo ' in x for x in body):
        imports.append("import {Photo} from '../components/Photo';")
    imports.append("import {SceneFrame} from '../components/SceneFrame';")
    imports.append(f"import {{{var} as c}} from '../data/captions';")
    head = f'label="{label}" title="{title}"' if label else ''
    fps = '\tconst {fps} = useVideoConfig();\n' if has_v else ''
    src = '\n'.join(imports) + f"\n\n// {title or scene}（素材はすべてこの場面だけで使う。scripts/gen_scenes_suwa.py が作る）\nexport const {scene} = () => {{\n{fps}\treturn (\n\t\t<SceneFrame captions={{c}} voice=\"{scene}\" {head}>\n" + '\n'.join(body) + '\n\t\t</SceneFrame>\n\t);\n};\n'
    (ROOT / f'src/scenes/{scene}.tsx').write_text(src)

if errors:
    print('\n'.join(errors))
    sys.exit(1)
unused = sorted(known - set(used_p))
print('写真', len(set(used_p)), '／未使用', len(unused), ' '.join(unused))
print('図解', len(used_a))
