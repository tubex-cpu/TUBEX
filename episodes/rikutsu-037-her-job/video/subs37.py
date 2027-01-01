"""字幕を文節で切る（033 から）。1行 24 字まで。語の途中では絶対に切らず、句読点 → かぎ括弧の前 → 文節 の順に良い切れ目を選ぶ。
「」の直後の「と・を・に・の・は・が・です」などは前の行に残す。"""
import re, warnings
warnings.filterwarnings('ignore')
from sudachipy import dictionary
_tk = dictionary.Dictionary().create()
MAX = 24
HEAD = ('名詞', '動詞', '形容詞', '副詞', '連体詞', '接続詞', '感動詞', '代名詞', '接頭辞', '形状詞')
SUB_V = {'目', 'いる', '居る', 'ある', '有る', 'する', '為る', 'しまう', '仕舞う', 'くれる', '呉れる', 'くる', '来る', 'いく', '行く', 'みる', '見る', 'おく', '置く', 'もらう', '貰う', 'なる', '成る', 'できる', '出来る', 'やる', 'ない', '無い', 'いい', '良い', 'ちゃう', 'こと', '事', 'もの', '物', 'ため', '為', 'とき', '時', 'よう', '様', 'ところ', '所', 'まま', '侭', 'ほう', '方', 'わけ', '訳', 'はず', '筈', 'うち', '内'}


def vis(s): return len(re.sub('[「」]', '', s))


def breaks(text):
    """切ってよい位置 → 値段（小さいほど良い）"""
    ms = _tk.tokenize(text); pos, out, prev, depth = 0, {}, None, 0
    for m in ms:
        s, p = m.surface(), m.part_of_speech()
        if not s: continue
        if prev is not None and pos > 0:
            pv = text[pos - 1]; c = None
            if s[0] in '、。？！」）』…―—：' : c = None
            elif pv in '。？！': c = 0
            elif pv in '、：' or text[pos - 2:pos] in ('——', '……'): c = 0.6
            elif s[0] in '「（『': c = 1.4 if prev.part_of_speech()[0] in ('助詞', '助動詞', '補助記号') or pv in '」）' else 3
            elif s.startswith('—'): c = 0.8
            elif pv in '」）』': c = 2.5 if p[0] in HEAD else 9
            elif p[0] in HEAD and prev.part_of_speech()[0] in ('助詞', '助動詞', '副詞', '接続詞', '動詞', '形容詞', '連体詞', '感動詞') and not (m.dictionary_form() in SUB_V or p[1] == '非自立可能' and prev.surface() in ('て', 'で')):
                c = 9 if prev.part_of_speech()[0] in ('連体詞',) else 9 if m.dictionary_form() in ('いう', '言う') and pv == 'と' else 6 if pv == 'の' else 3.2
            if pv == '】': c = 0.3
            elif c is not None and text[:pos].count('【') > text[:pos].count('】'): c += 6   # 見出しの【】の中では切らない
            if c is not None: out[pos] = c + (0.8 if depth else 0)
        depth += s.count('「') - s.count('」'); pos += len(s); prev = m
    return out


def chunks(text):
    n = len(text); br = {**breaks(text), n: 0}; P = [0] + sorted(br); best = {0: (0.0, None)}
    for lim in (MAX, MAX + 4, 60):
        best = {0: (0.0, None)}
        for b in P[1:]:
            for a in [x for x in P if x < b and x in best]:
                v = vis(text[a:b].rstrip('。'))
                if v > lim: continue
                short = 6 if v < 5 else 0
                seg = text[a:b]; j = seg.rfind('「')
                if j > 0 and '」' not in seg[j:] and len(seg) - j - 1 < 6: short += 6   # セリフの頭だけを前の行に残さない
                c = best[a][0] + br[b] + 1.0 + short + 0.012 * max(0, 15 - v) ** 2
                if b not in best or c < best[b][0]: best[b] = (c, a)
        if n in best: break
    cut, b = [], n
    while b: a = best[b][1]; cut.append(text[a:b]); b = a
    return cut[::-1]


FIX = ['お姉ちゃんだから|我慢しなさい', 'この歳になってようやく|『まあ、', '重すぎる／|触れたくなさそうな', 'すべて|出し切った', '最初から|いい顔', '完全実演と|「4つの', '「テンポがいい」|「相手が', '仲いいの？」|「前の彼氏', '向かう力」の|2つの', '飲みたいけど、|人目が', '同僚、|どちらと本音で']   # 自動では自然に切れない所の切れ目
def fixed(text):
    cs = chunks(text)
    for f in FIX:
        a, b = f.split('|'); i = text.find(a + b)
        if i < 0: continue
        q, br = i + len(a), []; n = 0
        for c in cs[:-1]: n += len(c); br.append(n)
        br = [0] + sorted({x for x in br if abs(x - q) > 8} | {q}) + [len(text)]
        cs = [text[x:y] for x, y in zip(br, br[1:])]
    return cs


def make(text, start, end, mora_cut):
    cs, res, t, pos, op = fixed(text), [], start, 0, False
    for i, c in enumerate(cs):
        pos += len(c); e = end if i == len(cs) - 1 else min(end, max(t + 0.3, start + mora_cut(text, pos, end - start)))
        tx = ('「' if op else '') + c.rstrip('。'); op = tx.count('「') > tx.count('」'); tx += '」' if op else ''
        tx = re.sub(r'[【】]', '', re.sub(r'】(?=.)', '　', re.sub(r'^——|——$', '', tx)))
        res.append({'text': tx, 'start': round(t, 3), 'end': round(e, 3)}); t = e
    return res
