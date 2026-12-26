// 恋と欲の化学 rikutsu-015「人生後半イケおじになる男」パートB（第3章 分かれ道②「50代で急にモテる男は、40代で食べるものを変えた」）。
// 文ごとの時間は episodes/rikutsu-015-ikeoji/video/partB_timeline.json。台本は 03_script_narration.txt（v3.7）。
// このパートの工夫：
//   ①「血色スライダー」：顔なしの頭の肌の色を、赤み・黄み・明るさの3本のスライダーで足していく（304〜306）
//   ②「色の旅」：ニンジン・トマト・カボチャの色の粒が、血管を流れて肌の層にたまっていく（309〜312）
//   ③ 顔の血色は顔なしの人影の色（WARM↔ASH）で表し、皿が変わると顔の色が変わる。最後の 360 は 10年後ミラー（k=0.5）と光る皿で山場にする
//   ④ 分かれ道マップ（右上）は cur=2・shown=2。章カードでは1本の光が2本に分かれる（分岐のチャイムと同じ瞬間）
// 絵はすべて SVG/HTML の自作。研究の場面は実験写真を装わない図にする。画面の数字は台本にあるものだけ
// （30人・7皿・4週間・35人・6週間・約3皿分・約3.3皿分・3皿・453人・約3割・890人・60歳・約2割・24・10年・50代・40代・半年）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Bust, Fig, Tag, Say, ChapterCard, Slam, slamLands, SW, Telop2, TType, FactTelop, CountUp, useBokeh, WOMAN, NG,
} from '../rikutsu10/Kit10';
import {ForkMap, MirrorPair, WARM, WARM2, ASH, ASH2} from './Kit15';

export type Body15BProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const SUIT = '#2b3556', SUIT2 = '#222b48', SHIRT = '#e9e2d2', PANTS = '#1b2136', HAIR = '#17151d';
const CARROT = '#ff8a2a', TOMATO = '#e8402e', PUMPKIN = '#f2b632', LEAF = '#5fae4e';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 44, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
const K: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.key, children}) => <span style={{color: c}}>{children}</span>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 肌の色：赤み・黄み・明るさを足す（0〜1） */
const skinRGB = (red: number, yel: number, bri: number) => {
  const base = [168, 156, 152];
  const v = base.map((b, i) => (b + [34, -6, -10][i] * red + [22, 18, -24][i] * yel) * (1 + 0.2 * bri));
  return `rgb(${v.map((x) => Math.round(Math.min(255, Math.max(0, x)))).join(',')})`;
};
/** 色を混ぜる（#rrggbb と rgb(...) のどちらでも受ける） */
const toRGB = (c: string) => (c.startsWith('#') ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/\d+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number));
const mixc = (a: string, b: string, k: number) => {
  const A = toRGB(a), B = toRGB(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(',')})`;
};
/** 顔色：0＝くすんだ灰色、1＝血色のいい暖色 */
const face = (k: number) => mixc(ASH, WARM, k);
const keyed = (t: number, ks: [number, number][]) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], ramp(t, ks[i - 1][0], ks[i][0]));
  return ks[ks.length - 1][1];
};

// =====================================================================
// 人影（顔なし）：スーツの男。顔の色＝血色、belly＝お腹まわり、wr＝しわ、glow＝血色の光
// =====================================================================
const Man: React.FC<{t: number; x: number; y: number; s?: number; skin: string; belly?: number; droop?: number; ph?: number; o?: number; glow?: number; wr?: number; walk?: number; arm?: number; suit?: string}> = ({t, x, y, s = 1, skin, belly = 0, droop = 0, ph = 0, o = 1, glow = 0, wr = 0, walk = 0, arm = 0, suit = SUIT}) => {
  const br = Math.sin(t * 1.6 + ph) * 2.5;
  const sw = Math.sin(t * 4 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 4 + ph)) * 5 * walk;
  const sh = -300 + 16 * droop + br;
  const hd = Math.sin(t * 0.9 + ph) * 3 + droop * 12;
  const bx = 60 + 50 * belly, hx = 46 + 14 * belly;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={96 + 30 * belly} ry={13} fill="#000" opacity={0.35} />
      <g transform={`rotate(${sw * 16},-16,-150)`}><rect x={-34} y={-152} width={30} height={152} rx={12} fill={PANTS} /></g>
      <g transform={`rotate(${-sw * 16},16,-150)`}><rect x={4} y={-152} width={30} height={152} rx={12} fill={PANTS} /></g>
      <path d={`M-56,${sh + 18} Q-58,${sh} -36,${sh} L36,${sh} Q58,${sh} 56,${sh + 18} C${bx},${sh + 70} ${bx + 4},-176 ${hx},-148 Q0,${-140 + 10 * belly} ${-hx},-148 C${-bx - 4},-176 ${-bx},${sh + 70} -56,${sh + 18} Z`} fill={suit} />
      <path d={`M-16,${sh} L16,${sh} L0,${sh + 74} Z`} fill={SHIRT} />
      <path d={`M-5,${sh + 8} L5,${sh + 8} L4,${sh + 70} L0,${sh + 80} L-4,${sh + 70} Z`} fill={C.crimson} />
      {/* 腕 */}
      <g transform={`rotate(${10 + 8 * belly - sw * 18 + Math.sin(t * 1.2 + ph) * 2 - arm * 70},-56,${sh + 14})`}><rect x={-70} y={sh + 6} width={24} height={150} rx={12} fill={SUIT2} /><circle cx={-58} cy={sh + 166} r={14} fill={skin} /></g>
      <g transform={`rotate(${-10 - 8 * belly + sw * 18 - Math.sin(t * 1.2 + ph) * 2},56,${sh + 14})`}><rect x={46} y={sh + 6} width={24} height={150} rx={12} fill={SUIT2} /><circle cx={58} cy={sh + 166} r={14} fill={skin} /></g>
      {/* 首と頭（顔なし。横分けの髪） */}
      <rect x={-12} y={sh - 26} width={24} height={34} rx={6} fill={skin} />
      <g transform={`translate(0,${sh - 14}) rotate(${hd})`}>
        {glow > 0 && <circle cx={0} cy={-46} r={78} fill={WARM2} opacity={0.32 * glow} style={{filter: 'blur(22px)'}} />}
        <ellipse cx={0} cy={-46} rx={38} ry={46} fill={skin} />
        <path d="M-40,-46 Q-44,-98 2,-96 Q44,-96 40,-46 Q36,-72 14,-74 Q-6,-80 -16,-70 Q-28,-62 -40,-46 Z" fill={HAIR} />
        {glow > 0 && <ellipse cx={0} cy={-30} rx={30} ry={14} fill="#ff9c7a" opacity={0.28 * glow} style={{filter: 'blur(6px)'}} />}
        {wr > 0 && (
          <g stroke="rgba(40,42,56,0.75)" strokeWidth={2.4} fill="none" opacity={wr} strokeLinecap="round">
            <path d="M-22,-62 Q0,-68 22,-62" /><path d="M-18,-54 Q0,-59 18,-54" />
            <path d="M-30,-26 Q-26,-14 -30,-4" /><path d="M30,-26 Q26,-14 30,-4" />
          </g>
        )}
      </g>
    </g>
  );
};
/** 胸から上の大きな頭（顔なし）。実験の「顔写真」ではなく、色だけを見せる影 */
const Portrait: React.FC<{t: number; x: number; y: number; s?: number; skin: string; glow?: number; ph?: number; o?: number; wr?: number}> = ({t, x, y, s = 1, skin, glow = 0, ph = 0, o = 1, wr = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.5 + ph) * 3}) scale(${s})`} opacity={o}>
    <path d="M-150,170 Q-150,60 -70,40 L70,40 Q150,60 150,170 Z" fill={SUIT} />
    <path d="M-30,40 L30,40 L0,120 Z" fill={SHIRT} />
    <rect x={-22} y={0} width={44} height={50} rx={10} fill={skin} />
    <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 3},0,0)`}>
      {glow > 0 && <circle cx={0} cy={-70} r={140} fill={WARM2} opacity={0.3 * glow} style={{filter: 'blur(30px)'}} />}
      <ellipse cx={0} cy={-70} rx={78} ry={96} fill={skin} />
      <path d="M-82,-70 Q-90,-176 4,-172 Q90,-172 82,-70 Q74,-124 28,-128 Q-12,-140 -32,-120 Q-58,-106 -82,-70 Z" fill={HAIR} />
      {glow > 0 && [-1, 1].map((d) => <ellipse key={d} cx={d * 44} cy={-40} rx={26} ry={16} fill="#ff8f72" opacity={0.35 * glow} style={{filter: 'blur(8px)'}} />)}
      {wr > 0 && (
        <g stroke="rgba(40,42,56,0.7)" strokeWidth={3.5} fill="none" opacity={wr} strokeLinecap="round">
          <path d="M-44,-108 Q0,-120 44,-108" /><path d="M-36,-94 Q0,-104 36,-94" /><path d="M-60,-40 Q-52,-16 -58,6" /><path d="M60,-40 Q52,-16 58,6" />
        </g>
      )}
    </g>
  </g>
);

// =====================================================================
// 食べもの（すべて自作の簡単な絵）
// =====================================================================
const Carrot: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = -30}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-6,-70 Q-22,-96 -30,-110 M0,-72 Q0,-100 4,-118 M6,-70 Q22,-94 32,-104" stroke={LEAF} strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M-26,-70 Q0,-80 26,-70 Q18,10 0,80 Q-18,10 -26,-70 Z" fill={CARROT} />
    {[-40, -10, 20].map((yy, i) => <path key={i} d={`M${-16 + i * 3},${yy} L${-4 + i * 3},${yy + 4}`} stroke="rgba(120,50,0,0.45)" strokeWidth={3} />)}
  </g>
);
const Tomato: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={62} ry={54} fill={TOMATO} />
    <ellipse cx={-22} cy={-18} rx={16} ry={10} fill="rgba(255,255,255,0.3)" />
    <path d="M0,-52 L-26,-66 L-8,-56 L-14,-76 L0,-58 L14,-76 L8,-56 L26,-66 Z" fill={LEAF} />
  </g>
);
const Pumpkin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[-38, 38, 0].map((dx, i) => <ellipse key={i} cx={dx} cy={0} rx={i === 2 ? 40 : 46} ry={50} fill={i === 2 ? '#ffc94a' : PUMPKIN} stroke="rgba(150,90,0,0.4)" strokeWidth={3} />)}
    <path d="M0,-48 Q4,-68 14,-74" stroke="#6b5a2a" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);
const Plate: React.FC<{x: number; y: number; s?: number; o?: number; glow?: number; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, glow = 0, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <ellipse cx={0} cy={0} rx={170} ry={70} fill={C.goldHi} opacity={0.35 * glow} style={{filter: 'blur(24px)'}} />}
    <ellipse cx={0} cy={6} rx={130} ry={48} fill="rgba(0,0,0,0.35)" />
    <ellipse cx={0} cy={0} rx={130} ry={46} fill="#ece6da" />
    <ellipse cx={0} cy={0} rx={96} ry={32} fill="#f8f4ec" stroke="rgba(180,170,150,0.6)" strokeWidth={2} />
    {children}
  </g>
);
/** 色とりどりの野菜の皿（小さな粒の盛り付け） */
const VegHeap: React.FC<{rich?: number}> = ({rich = 1}) => {
  const cols = rich > 0.5 ? [CARROT, TOMATO, PUMPKIN, LEAF, CARROT, TOMATO, PUMPKIN] : ['#b9d38a', '#d9e7b8', '#cfe0a0', '#e8efd2', '#a9c77a', '#dfe8c8', '#c6d995'];
  return <g>{cols.map((c, i) => <ellipse key={i} cx={-60 + i * 20} cy={-10 + (i % 2) * 12} rx={22} ry={14} fill={c} />)}</g>;
};
const Bowl: React.FC<{x: number; y: number; s?: number; o?: number; fill: string; top?: React.ReactNode}> = ({x, y, s = 1, o = 1, fill, top}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-80,-10 Q-76,60 0,66 Q76,60 80,-10 Z" fill="#7a3a2a" />
    <path d="M-80,-10 Q-76,60 0,66 Q76,60 80,-10" fill="none" stroke="#a85a40" strokeWidth={3} />
    <ellipse cx={0} cy={-10} rx={80} ry={22} fill={fill} />
    {top}
  </g>
);
const Fried: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-10} width={180} height={40} rx={8} fill="#e9e2d2" opacity={0.9} />
    {[-50, 0, 50].map((dx, i) => <path key={i} d={`M${dx - 30},10 Q${dx - 34},-30 ${dx},-36 Q${dx + 34},-30 ${dx + 30},10 Z`} fill={['#b8742a', '#c98634', '#a9661f'][i]} stroke="#7a4a14" strokeWidth={2} />)}
  </g>
);
const Beer: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-40} y={-110} width={80} height={120} rx={8} fill="#f0a826" opacity={0.92} />
    <path d="M-44,-110 Q-30,-136 -8,-122 Q8,-140 26,-120 Q46,-130 44,-108 Z" fill="#fbf6ea" />
    <path d="M40,-86 Q76,-80 72,-46 Q68,-20 40,-24" fill="none" stroke="#f0a826" strokeWidth={10} />
  </g>
);
const Fish: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-70,0 Q-20,-40 40,0 Q-20,40 -70,0 Z" fill="#9fb4c8" />
    <path d="M36,0 L76,-26 L70,0 L76,26 Z" fill="#8aa0b6" />
    <path d="M-20,-20 Q-10,0 -20,20" stroke="rgba(255,255,255,0.4)" strokeWidth={3} fill="none" />
  </g>
);
const Tofu: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-40,-20 L10,-40 L50,-24 L0,-4 Z" fill="#fffdf6" />
    <path d="M-40,-20 L0,-4 L0,40 L-40,24 Z" fill="#ebe6da" />
    <path d="M0,-4 L50,-24 L50,20 L0,40 Z" fill="#ddd7c9" />
  </g>
);
const Fruit: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={0} r={52} fill="#ff9a2e" />
    <circle cx={-16} cy={-18} r={12} fill="rgba(255,255,255,0.3)" />
    <path d="M0,-50 Q14,-70 34,-66 Q22,-52 0,-50 Z" fill={LEAF} />
  </g>
);
/** 血液のしずく（中がオレンジ色で満ちていく） */
const Drop: React.FC<{x: number; y: number; s?: number; fill: number; o?: number; id: string}> = ({x, y, s = 1, fill, o = 1, id}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs><clipPath id={id}><path d="M0,-120 Q70,-20 70,30 Q70,100 0,100 Q-70,100 -70,30 Q-70,-20 0,-120 Z" /></clipPath></defs>
    <path d="M0,-120 Q70,-20 70,30 Q70,100 0,100 Q-70,100 -70,30 Q-70,-20 0,-120 Z" fill="#7a1022" />
    <g clipPath={`url(#${id})`}><rect x={-80} y={100 - 220 * fill} width={160} height={220} fill={CARROT} opacity={0.85} /></g>
    <path d="M0,-120 Q70,-20 70,30 Q70,100 0,100 Q-70,100 -70,30 Q-70,-20 0,-120 Z" fill="none" stroke="rgba(255,235,210,0.7)" strokeWidth={4} />
  </g>
);
/** テストステロンの量を示す縦の小びん（数字なし） */
const Vial: React.FC<{x: number; y: number; v: number; o?: number; h?: number; color?: string}> = ({x, y, v, o = 1, h = 260, color = C.goldHi}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-30} y={-h} width={60} height={h} rx={28} fill="rgba(8,10,20,0.6)" stroke="rgba(243,236,224,0.6)" strokeWidth={3} />
    <rect x={-22} y={-8 - (h - 16) * cl(v)} width={44} height={(h - 16) * cl(v)} rx={20} fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
  </g>
);
/** 肌の断面（たまっていく色の粒） */
const SkinLayer: React.FC<{x: number; y: number; w: number; fill: number; t: number}> = ({x, y, w, fill, t}) => {
  const dots = useMemo(() => { const r = rng(51); return Array.from({length: 60}, () => ({x: r(), y: r(), c: [CARROT, TOMATO, PUMPKIN][Math.floor(r() * 3)]})); }, []);
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={0} width={w} height={60} rx={10} fill={skinRGB(0.3 + 0.5 * fill, 0.3 + 0.6 * fill, 0.2 + 0.4 * fill)} />
      <rect x={0} y={60} width={w} height={90} rx={10} fill="#8c4a4a" opacity={0.7} />
      {dots.map((d, i) => i / dots.length < fill && <circle key={i} cx={10 + d.x * (w - 20)} cy={8 + d.y * 46} r={5 + Math.sin(t * 2 + i) * 0.8} fill={d.c} />)}
    </g>
  );
};
/** 2次ベジェ上の点 */
const bz = (p0: number[], p1: number[], p2: number[], u: number) => [0, 1].map((i) => (1 - u) * (1 - u) * p0[i] + 2 * (1 - u) * u * p1[i] + u * u * p2[i]);

/** 分岐のチャイムに合わせて、1本の光が2本に分かれる */
const SplitLight: React.FC<{t: number; a: number; o: number}> = ({t, a, o}) => {
  if (o <= 0) return null;
  const trunk = ramp(t, a - 0.35, a), br = ramp(t, a, a + 0.6), fl = t >= a ? Math.exp(-(t - a) * 5) : 0;
  const sx = 560, ex = 960, y = 820;
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <line x1={sx} y1={y} x2={lerp(sx, ex, trunk)} y2={y} stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.goldHi})`}} />
      {br > 0 && [[1360, 760, WARM], [1360, 880, ASH]].map(([x2, y2, c], i) => (
        <path key={i} d={`M${ex},${y} Q${ex + 160},${y} ${lerp(ex, x2 as number, br)},${lerp(y, y2 as number, br)}`} fill="none" stroke={c as string} strokeWidth={5} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${c})`}} />
      ))}
      <circle cx={ex} cy={y} r={10 + 50 * fl} fill={C.goldHi} opacity={0.2 + 0.7 * fl} style={{filter: 'blur(4px)'}} />
    </svg>
  );
};

/** 小数のカウントアップ（約3.3皿分など） */
const CountDec: React.FC<{t: number; a: number; to: number; dec?: number; unit: string; pre?: string; size?: number; dur?: number; color?: string}> = ({t, a, to, dec = 0, unit, pre = '', size = 140, dur = 1.2, color = C.goldHi}) => {
  const p = out3(cl((t - a) / dur));
  if (t < a - 0.05) return null;
  return (
    <div style={{fontFamily: SERIF, color: C.ink, whiteSpace: 'nowrap', textAlign: 'center'}}>
      {pre && <span style={{fontSize: size * 0.42, marginRight: 8}}>{pre}</span>}
      <span style={{fontSize: size, color, textShadow: `0 0 40px ${color}55`}}>{dec === 0 && to >= 2 ? Math.max(1, Math.round(to * p)) : (to * p).toFixed(dec)}</span>
      <span style={{fontSize: size * 0.42, marginLeft: 8}}>{unit}</span>
    </div>
  );
};
const At: React.FC<{x: number; y: number; w?: number; o?: number; children: React.ReactNode}> = ({x, y, w = 600, o = 1, children}) =>
  o <= 0 ? null : <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, display: 'flex', justifyContent: 'center'}}>{children}</div>;

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number; dimK?: number};

// =====================================================================
export const Body15B: React.FC<Body15BProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;

  // ---- 強調テロップ（約3分50秒で9個。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '316', a: S('316') - 0.05, b: E('316') + 0.4, parts: [['食べた色が、', false], ['そのまま肌の色', true], ['になる', false]], type: 'title', size: 88},
    {id: '341', a: S('341') - 0.05, b: E('341') + 0.4, parts: [['食事で', true], ['取り戻せる', false]], type: 'serif', size: 112},
    {id: '359', a: S('359') - 0.05, b: E('359') + 0.3, parts: [['50代の顔は、', false], ['40代の食卓', true], ['で作られる', false]], type: 'serif', size: 92},
  ];
  const FT = [{id: '336', a: S('336') - 0.05, b: E('336') + 0.35, label: 'アメリカ・890人の研究', parts: [['太っている男ほど、', false], ['テストステロンは低い', true]] as [string, boolean][], size: 84}];
  const SL: SlamT[] = [
    {id: '307', a: S('307') + 0.0, b: E('307') + 0.4, rows: [[['顔の形より先に', false]], [['血色', true], ['で見分けている', false]]], size: 104},
    {id: '323', a: S('323') - 0.05, b: E('323') + 0.35, rows: [[['6週間', false], ['1日', false], ['3皿', true]]], size: 140, mode: 'zoom'},
    {id: '338', a: S('338') - 0.05, b: E('338') + 0.45, rows: [[['でも、これは', false]], [['取り戻せます', true]]], size: 116},
    {id: '349', a: S('349') + 0.0, b: E('349') + 0.4, rows: [[['どれだけいい服を着ても', false]], [['顔だけが', false], ['「疲れたおじさん」', true]]], size: 96},
    {id: '360', a: S('360') - 0.05, b: duration - 0.2, rows: [[['50代で急にモテる男の', false], ['正体', true], ['は', false]], [['40代で変えた', false], ['毎日の食事', true]]], size: 92, y: 90, dimK: 0.2},
  ];
  const winAll = [...TT.map((x) => ({a: x.a, b: x.b, k: 1})), ...FT.map((x) => ({a: x.a, b: x.b, k: 1})), ...SL.map((x) => ({a: x.a, b: x.b, k: x.dimK ?? 1}))];
  const dim = Math.max(0, ...winAll.map((x) => x.k * fadeWin(t, x.a, x.b, 0.3)));
  const dimBlur = Math.max(0, ...winAll.filter((x) => x.k >= 0.5).map((x) => x.k * fadeWin(t, x.a, x.b, 0.3)));
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...FT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
  ];

  // ---- 山場の揺れと光 ----
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [at('303', 0.3), S('306') + 0.2, at('329', 0.45), at('347', 0.85), slamLands(SL[4].a, SL[4].rows).slice(-1)[0] + 0.05];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.45 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.7 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 11 * shake, shy = Math.cos(t * 77) * 8 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 8) : 0)));
  const bokeh = useBokeh(1502, 22);

  // ---- 暖色（人生後半の明るさ）と灰色（くすみ）の差し色：場面で変える ----
  const warmK = keyed(t, [[0, 0.3], [S('310'), 0.55], [E('316'), 0.6], [S('331'), 0.25], [S('343'), 0.2], [S('347'), 0.05], [E('350'), 0.05], [S('351') + 1, 0.6], [S('356'), 0.85], [S('360'), 1]]);
  const ashK = keyed(t, [[0, 0], [S('347'), 0], [S('348'), 0.6], [E('350'), 0.6], [S('351') + 1, 0]]);

  const g = {
    A1: win('301', '301', 0.2, 0.35),
    A2: win('302', '303'),
    B1: win('304', '306'),
    B2: win('307', '308', 0.35, 0.3),
    C1: win('309', '311'),
    C2: win('312', '312'),
    D1: win('313', '313'),
    D2: win('314', '316', 0.35, 0.3),
    E1: win('317', '319'),
    F1: win('320', '322'),
    F2: win('323', '324', 0.3, 0.35),
    G1: win('325', '326'),
    G2: win('327', '328'),
    G3: win('329', '330'),
    H1: win('331', '333'),
    H2: win('334', '335'),
    H3: win('336', '337'),
    I1: win('338', '339', 0.35, 0.3),
    I2: win('340', '341'),
    J1: win('342', '342'),
    J2: win('343', '346'),
    J3: win('347', '350'),
    K1: win('351', '351'),
    K2: win('352', '355'),
    K3: win('356', '357'),
    L1: win('358', '359'),
    L2: [S('360') - 0.35, duration + 1] as const,
  };
  const mapO = ramp(t, E('c3') + 0.2, E('c3') + 0.8) * (1 - dim) * (1 - ramp(t, S('360') - 0.4, S('360')));

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dimBlur > 0.01 ? `blur(${dimBlur * 7}px)` : undefined}}>
          <LabBackground t={t + 520} warm={0.4 + 0.3 * warmK} />
          {/* 朝〜夕方の暖色（人生後半の明るさ）と、くすみの灰色 */}
          <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 50% at ${40 + 15 * Math.sin(t * 0.05)}% 38%, ${WARM}${Math.round(0x22 * warmK).toString(16).padStart(2, '0')} 0%, transparent 72%)`}} />
          <AbsoluteFill style={{background: `rgba(90,96,115,${0.22 * ashK})`, mixBlendMode: 'saturation' as React.CSSProperties['mixBlendMode']}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={i % 3 ? WARM : b.c} opacity={(0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)) * (1 - 0.6 * ashK)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          <ChapterCard t={t} a={0} b={E('c3') + 0.25} no="第3章" num="03" title={['50代で急にモテる男は、', '40代で食べるものを変えた']} size={74} color={WARM2} />
          <SplitLight t={t} a={S('c3') + 0.35} o={fadeWin(t, 0, E('c3') + 0.25, 0.4)} />

          {/* ===== 301：2つ目の分かれ道は、毎日の皿の上 ===== */}
          <Shot t={t} w={g.A1} enter="blur" exit="whipL" cam={[1.0, 1.07, 0, 0, 0, -20]}>
            {(() => {
              const a = S('301');
              return (
                <>
                  <Svg>
                    <path d={`M960,1000 L960,760 Q960,640 ${lerp(960, 600, r(a, 1))},520 M960,760 Q960,640 ${lerp(960, 1320, r(a, 1))},520`} stroke={C.gold} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.5} />
                    <Plate x={960} y={650} s={1.5} glow={0.6 + 0.3 * Math.sin(t * 3)} o={r(a + 0.3, 0.6)}><VegHeap /></Plate>
                  </Svg>
                  <Label o={r(a + 0.1)} x={960} y={150} text={<>2つ目の<K c={C.goldHi}>分かれ道</K></>} size={66} />
                  <Label o={r(a + 1.0)} x={960} y={260} text={<><K c={WARM2}>毎日の食事</K>にある</>} size={58} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 302〜303：「なんか元気そう」「なんか疲れてそう」→ 見ているのは顔の形ではなく、肌の色 ===== */}
          <Shot t={t} w={g.A2} enter="whipL" exit="zoom" cam={[1.0, 1.05, 20, -20]}>
            {(() => {
              const a = S('302'), b = S('303');
              const look = r(b - 0.2, 0.5);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={300} y={620} s={1.5} color={WOMAN} female ph={2} />
                    <Portrait t={t} x={900} y={720} s={1.05} skin={face(0.9)} glow={0.6 + 0.5 * look} ph={1} />
                    <Portrait t={t} x={1350} y={720} s={1.05} skin={face(0.05)} ph={3} />
                    <path d={`M380,560 Q640,${420 - 20 * Math.sin(t)} 840,600`} stroke={WOMAN} strokeWidth={3} strokeDasharray="10 12" fill="none" strokeDashoffset={-t * 40} opacity={0.7 * r(a + 0.4)} />
                    <path d={`M380,560 Q860,${380 - 20 * Math.sin(t)} 1290,600`} stroke={WOMAN} strokeWidth={3} strokeDasharray="10 12" fill="none" strokeDashoffset={-t * 40} opacity={0.7 * r(a + 1.6)} />
                    {/* 顔の輪郭の点線（形）→ 消える */}
                    {[900, 1350].map((x) => <ellipse key={x} cx={x} cy={650} rx={92} ry={110} fill="none" stroke="#9fd0ff" strokeWidth={3} strokeDasharray="8 8" opacity={r(at('302', 0.6)) * (1 - look)} />)}
                  </Svg>
                  <Say x={900} y={140} p={r(a + 0.5, 0.4)} lines={['「なんか元気そう」']} size={38} think />
                  <Say x={1380} y={140} p={r(a + 1.7, 0.4)} lines={['「なんか疲れてそう」']} size={38} think />
                  <Tag x={1120} y={330} o={r(at('302', 0.6)) * (1 - look)} text="顔の形" color="#9fd0ff" size={44} w={400} strike={r(at('302', 0.8), 0.4)} />
                  <Label o={look} x={1120} y={310} text={<>見ているのは<K>肌の色</K></>} size={70} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 304〜306：血色スライダー。赤み・黄み・明るさを足す ===== */}
          <Shot t={t} w={g.B1} enter="zoom" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('304'), b = S('305'), c = S('306');
              const wig = (k: number) => 0.25 + 0.08 * Math.sin(t * 2.3 + k) * (1 - r(b + 1, 0.5));
              const sR = Math.max(wig(0), r(at('305', 0.52), 0.6) * 0.95), sY = Math.max(wig(2), r(at('305', 0.7), 0.6) * 0.9), sB = Math.max(wig(4), r(at('305', 0.86), 0.6) * 0.85);
              const fin = r(c, 0.6);
              const sliders: [string, number, string][] = [['赤み', sR, '#ff6f61'], ['黄み', sY, PUMPKIN], ['明るさ', sB, '#fff1c8']];
              return (
                <>
                  <Svg>
                    <Portrait t={t} x={560} y={700} s={1.55} skin={skinRGB(sR, sY, sB)} glow={fin} ph={1} />
                    {fin > 0 && <ellipse cx={560} cy={600} rx={200 + 20 * Math.sin(t * 3)} ry={250} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={0.6 * fin} strokeDasharray="12 10" />}
                  </Svg>
                  <Label o={r(a + 0.1)} x={1220} y={130} text={<>肌の<K c={C.goldHi}>色だけ</K>を変えられる実験</>} size={50} />
                  <div style={{position: 'absolute', left: 960, top: 240, width: 560, opacity: r(a + 0.6)}}>
                    {sliders.map(([n, v, col], i) => (
                      <div key={n} style={{marginBottom: 54}}>
                        <div style={{fontFamily: SANS, fontSize: 36, color: C.ink, letterSpacing: 6, marginBottom: 14, display: 'flex', justifyContent: 'space-between'}}>
                          <span>{n}</span>
                          <span style={{color: col, opacity: r([at('305', 0.52), at('305', 0.7), at('305', 0.86)][i]), fontFamily: SERIFB}}>＋ 足す</span>
                        </div>
                        <div style={{position: 'relative', height: 16, borderRadius: 8, background: 'rgba(243,236,224,0.18)'}}>
                          <div style={{position: 'absolute', left: 0, top: 0, height: 16, width: `${v * 100}%`, borderRadius: 8, background: col, boxShadow: `0 0 18px ${col}`}} />
                          <div style={{position: 'absolute', left: `calc(${v * 100}% - 22px)`, top: -14, width: 44, height: 44, borderRadius: 22, background: '#fff', border: `4px solid ${col}`}} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <Say x={1240} y={640} p={r(b + 0.1, 0.4) * (1 - r(at('305', 0.5)))} lines={['「いちばん健康そうに', '見える顔にしてください」']} size={36} />
                  <Label o={fin} x={1240} y={640} text={<>＝ <K>血色のいい顔</K></>} size={66} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 307〜308：形は同じでも、血色で見分ける → 血色は食べるもので変わる ===== */}
          <Shot t={t} w={g.B2} enter="fade" exit="whipL" cam={[1.02, 1.07, 0, 0, 0, -20]}>
            {(() => {
              const b = S('308');
              const pl = r(b + 0.1, 0.6);
              return (
                <>
                  <Svg>
                    <Portrait t={t} x={620} y={620} s={1.2} skin={face(0.95)} glow={0.8} ph={1} />
                    <Portrait t={t} x={1300} y={620} s={1.2} skin={face(0.0)} ph={2} />
                    <Plate x={960} y={880} s={1.1 * (0.6 + 0.4 * out3(pl))} o={pl} glow={pl}><VegHeap /></Plate>
                    {pl > 0 && [620, 1300].map((x, i) => <path key={i} d={`M960,830 Q${(960 + x) / 2},760 ${x},${790}`} fill="none" stroke={i ? ASH : WARM} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 60} opacity={pl} />)}
                  </Svg>
                  <Label o={r(b + 0.5)} x={960} y={120} text={<>血色は、<K c={WARM2}>食べるもの</K>で変わる</>} size={62} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 309〜311：カロテノイド。ニンジンのオレンジ・トマトの赤・カボチャの黄色 ===== */}
          <Shot t={t} w={g.C1} enter="whipL" exit="whipL" cam={[1.0, 1.06, -20, 20]}>
            {(() => {
              const a = S('309'), c = S('311');
              const v1 = r(at('310', 0.02), 0.5), v2 = r(at('310', 0.38), 0.5), v3 = r(at('310', 0.7), 0.5);
              const rise = r(c + 0.2, 2.2);
              const veg: [number, string, string, number][] = [[480, 'オレンジ', CARROT, v1], [960, '赤', TOMATO, v2], [1440, '黄色', PUMPKIN, v3]];
              return (
                <>
                  <Svg>
                    <Carrot x={480} y={600 - 10 * Math.sin(t * 1.2)} s={1.6 * (0.7 + 0.3 * out3(v1))} o={v1} rot={-25 + 4 * Math.sin(t)} />
                    <Tomato x={960} y={610 - 10 * Math.sin(t * 1.2 + 1)} s={1.5 * (0.7 + 0.3 * out3(v2))} o={v2} />
                    <Pumpkin x={1440} y={610 - 10 * Math.sin(t * 1.2 + 2)} s={1.5 * (0.7 + 0.3 * out3(v3))} o={v3} />
                    {/* 色の粒が抜け出して、上の光にあつまる */}
                    {rise > 0 && veg.map(([x, , col], i) => Array.from({length: 9}, (_, k) => {
                      const u = cl(rise * 1.3 - k * 0.05);
                      const q = ((t * 0.4 + k / 9) % 1);
                      const [px, py] = bz([x + (k - 4) * 12, 600], [x, 380], [960, 300], u * (0.6 + 0.4 * q));
                      return <circle key={`${i}-${k}`} cx={px} cy={py} r={9} fill={col} opacity={u * 0.9} style={{filter: `drop-shadow(0 0 8px ${col})`}} />;
                    }))}
                    {rise > 0.5 && <circle cx={960} cy={300} r={30 + 26 * rise + 6 * Math.sin(t * 4)} fill={CARROT} opacity={0.35 * rise} style={{filter: 'blur(14px)'}} />}
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(c - 0.1))} x={960} y={110} text={<><K c={CARROT}>カロテノイド</K>という色素</>} size={70} />
                  {veg.map(([x, n, col, v]) => <Label key={n} o={v} x={x} y={790} text={<span style={{color: col}}>{n}</span>} size={52} />)}
                  <Label o={r(c + 0.1)} x={960} y={110} text={<>あの鮮やかな色の<K>正体</K></>} size={66} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 312：食べた色が、血液にのって、肌にたまる ===== */}
          <Shot t={t} w={g.C2} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('312');
              const p1 = r(a - 0.4, 0.5), p2 = r(at('312', 0.3), 0.6), p3 = r(at('312', 0.7), 0.6);
              const P0 = [420, 520], P1 = [960, 200], P2 = [1440, 520];
              const fill = ramp(t, at('312', 0.6), E('312') + 0.3);
              return (
                <>
                  <Svg>
                    <Plate x={330} y={600} s={1.0} o={p1}><VegHeap /></Plate>
                    <path d={`M${P0[0]},${P0[1]} Q${P1[0]},${P1[1]} ${P2[0]},${P2[1]}`} fill="none" stroke="#8a1a2c" strokeWidth={46} strokeLinecap="round" opacity={p2} />
                    <path d={`M${P0[0]},${P0[1]} Q${P1[0]},${P1[1]} ${P2[0]},${P2[1]}`} fill="none" stroke="#c4283f" strokeWidth={30} strokeLinecap="round" opacity={p2} />
                    {p2 > 0 && Array.from({length: 16}, (_, i) => {
                      const u = (t * 0.35 + i / 16) % 1;
                      const [x, y] = bz(P0, P1, P2, u);
                      return <circle key={i} cx={x} cy={y} r={9} fill={[CARROT, TOMATO, PUMPKIN][i % 3]} opacity={p2 * Math.min(1, u * 6, (1 - u) * 6)} />;
                    })}
                    <g opacity={p3}><SkinLayer x={1340} y={560} w={300} fill={fill} t={t} /></g>
                  </Svg>
                  <Label o={p1} x={330} y={700} text="食べる" size={48} />
                  <Label o={p2} x={960} y={420} text={<>血液にのって<K c={TOMATO}>運ばれ</K></>} size={48} />
                  <Label o={p3} x={1490} y={740} text={<>肌に<K c={CARROT}>たまる</K></>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 313：若い女性30人・1日7皿・4週間 ===== */}
          <Shot t={t} w={g.D1} enter="whipL" exit="fade" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const a = S('313');
              const k1 = at('313', 0.05), k2 = at('313', 0.5), k3 = at('313', 0.75);
              return (
                <>
                  <Svg>
                    {Array.from({length: 30}, (_, i) => <Fig key={i} t={t} x={170 + (i % 15) * 62} y={300 + Math.floor(i / 15) * 140} s={0.48} color={WOMAN} female ph={i * 0.7} o={r(k1 + i * 0.03, 0.3)} />)}
                    {Array.from({length: 7}, (_, i) => (
                      <Plate key={i} x={230 + i * 130} y={600} s={0.42} o={r(k2 + i * 0.12, 0.3)} glow={0.4}><VegHeap /></Plate>
                    ))}
                    {Array.from({length: 28}, (_, i) => (
                      <rect key={i} x={170 + i * 33 + Math.floor(i / 7) * 14} y={760} width={27} height={44} rx={5}
                        fill={r(k3 + i * 0.05, 0.2) > 0.5 ? CARROT : 'rgba(243,236,224,0.12)'} stroke="rgba(243,236,224,0.35)" strokeWidth={2} opacity={r(k3 - 0.4)} />
                    ))}
                    {[0, 1, 2, 3].map((w) => <text key={w} x={170 + w * (7 * 33 + 14) + 115} y={840} textAnchor="middle" fontFamily={SANS} fontSize={24} fill={C.dim} opacity={r(k3 + w * 0.35)}>{w + 1}週目</text>)}
                  </Svg>
                  <Label o={r(k1 + 0.1)} x={1300} y={130} text="若い女性" size={42} />
                  <At x={1300} y={180} w={360} o={r(k1)}><CountUp t={t} a={k1} to={30} unit="人" size={110} /></At>
                  <Label o={r(k2 - 0.2)} x={660} y={455} text={<>カロテノイドの<K c={CARROT}>多い</K>野菜と果物</>} size={40} />
                  <Label o={r(k2 + 0.2)} x={1300} y={480} text="1日" size={40} />
                  <At x={1300} y={520} w={360} o={r(k2)}><CountUp t={t} a={k2} to={7} unit="皿" size={110} dur={0.9} color={CARROT} /></At>
                  <Label o={r(k3)} x={1300} y={730} text={<><K c={C.goldHi}>4</K>週間</>} size={70} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 314〜316：多い皿／少ない皿で肌の黄みを比べる → 血液のベータカロテン ===== */}
          <Shot t={t} w={g.D2} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('314'), b = S('315'), c = S('316');
              const yl = r(at('314', 0.6), 1.4);
              const dr = r(b + 0.2, 0.5), df = ramp(t, at('315', 0.5), E('315'));
              const fade = 1 - 0.75 * dr * (1 - r(c));
              return (
                <>
                  <Svg>
                    <g opacity={fade}>
                      <Plate x={500} y={860} s={0.85} glow={0.4}><VegHeap /></Plate>
                      <Plate x={1260} y={860} s={0.85}><VegHeap rich={0} /></Plate>
                      <Portrait t={t} x={500} y={640} s={1.05} skin={skinRGB(0.35 + 0.2 * yl, 0.25 + 0.75 * yl, 0.35 + 0.2 * yl)} glow={yl * 0.7} ph={1} />
                      <Portrait t={t} x={1260} y={640} s={1.05} skin={skinRGB(0.35, 0.25, 0.35)} ph={2} />
                    </g>
                    <Drop x={880} y={520} s={1.6} fill={df} o={dr * (1 - r(c, 0.3))} id="d315" />
                  </Svg>
                  <Label o={r(a + 0.1) * fade} x={500} y={110} text={<>カロテノイドが<K c={CARROT}>多い</K></>} size={44} />
                  <Label o={r(a + 0.3) * fade} x={1260} y={110} text={<>カロテノイドが<span style={{color: '#b9d38a'}}>少ない</span></>} size={44} />
                  <Label o={r(a + 0.6) * fade} x={880} y={170} text="同じ量" size={40} color={C.dim} />
                  <Tag x={500} y={190} o={r(at('314', 0.6)) * fade} text="肌の黄み ↑" color={PUMPKIN} size={44} w={400} />
                  <Label o={dr * (1 - r(c, 0.3))} x={1330} y={380} text={<><K c={CARROT}>ベータカロテン</K></>} size={60} />
                  <Label o={r(at('315', 0.5)) * (1 - r(c, 0.3))} x={1330} y={480} text="ニンジンのオレンジ色のもと" size={38} color={C.dim} />
                  <Label o={r(at('315', 0.6)) * (1 - r(c, 0.3))} x={880} y={760} text="血液の中で増えた" size={42} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 317〜319：35人・6週間。野菜と果物が増えた人ほど、赤みと黄み ↑（日焼けではない） ===== */}
          <Shot t={t} w={g.E1} enter="whipL" exit="fade" cam={[1.0, 1.05, -10, 10]}>
            {(() => {
              const a = S('317'), b = S('318'), c = S('319');
              const rr = rng(317);
              const ord = Array.from({length: 35}, () => rr());
              const grow = ramp(t, b + 0.3, E('318'));
              const sunX = r(at('319', 0.35), 0.4);
              return (
                <>
                  <Svg>
                    {ord.map((v, i) => {
                      const k = cl((grow - v * 0.7) * 3) * (v < 0.75 ? 1 : 0.15);
                      return <Fig key={i} t={t} x={200 + (i % 7) * 120} y={380 + Math.floor(i / 7) * 130} s={0.55} color={face(0.25 + 0.75 * k)} ph={i} o={r(a + 0.2 + i * 0.02, 0.3)} />;
                    })}
                    {/* 6週間 */}
                    {Array.from({length: 6}, (_, i) => <rect key={i} x={1120 + i * 78} y={300} width={64} height={46} rx={8} fill={r(a + 0.8 + i * 0.25, 0.2) > 0.5 ? C.goldHi : 'rgba(243,236,224,0.14)'} opacity={r(a + 0.6)} />)}
                    {/* 日焼けではない */}
                    <g opacity={r(c + 0.1)} transform="translate(1250,620)">
                      <circle cx={0} cy={0} r={46} fill="#ffd34a" />
                      {Array.from({length: 10}, (_, i) => { const an = (i / 10) * Math.PI * 2 + t * 0.4; return <line key={i} x1={Math.cos(an) * 60} y1={Math.sin(an) * 60} x2={Math.cos(an) * 84} y2={Math.sin(an) * 84} stroke="#ffd34a" strokeWidth={6} strokeLinecap="round" />; })}
                      <line x1={-90} y1={-90} x2={-90 + 180 * sunX} y2={-90 + 180 * sunX} stroke={C.crimsonHi} strokeWidth={10} strokeLinecap="round" />
                    </g>
                  </Svg>
                  <At x={1260} y={110} w={360} o={r(a)}><CountUp t={t} a={a + 0.2} to={35} unit="人" size={110} /></At>
                  <Label o={r(a + 0.6)} x={1340} y={360} text={<><K c={C.goldHi}>6</K>週間</>} size={44} />
                  <Tag x={1350} y={440} o={r(b + 0.2) * (1 - r(c - 0.1))} text="野菜と果物が増えた人ほど" color={WARM2} size={36} w={560} />
                  <Label o={r(b + 1.0) * (1 - r(c - 0.1))} x={1350} y={530} text={<>肌の<K c="#ff6f61">赤み</K>と<K c={PUMPKIN}>黄み</K>が増す</>} size={46} />
                  <Label o={r(c + 0.2)} x={1490} y={600} text={<span style={{color: C.dim}}>日焼け</span>} size={44} />
                  <Label o={r(at('319', 0.55))} x={1250} y={760} text={<>＝ <K c={CARROT}>カロテノイド</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 320〜322：他人の目に分かるのは？ 約3皿分／約3.3皿分 ===== */}
          <Shot t={t} w={g.F1} enter="fade" exit="zoom" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('320'), b = S('321'), c = S('322');
              const stack = (x: number, n: number, a0: number, glow: number) => Array.from({length: Math.ceil(n)}, (_, i) => {
                const part = Math.min(1, n - i);
                const p = r(a0 + i * 0.3, 0.35);
                return (
                  <g key={i} opacity={p} transform={`translate(0,${(1 - p) * -60})`}>
                    {part < 1 ? (
                      <g><defs><clipPath id={`pc${x}`}><rect x={x - 140} y={700 - i * 70 - 60} width={280 * part} height={120} /></clipPath></defs>
                        <g clipPath={`url(#pc${x})`}><Plate x={x} y={700 - i * 70} s={0.9}><VegHeap /></Plate></g>
                        <ellipse cx={x} cy={700 - i * 70} rx={117} ry={41} fill="none" stroke="rgba(243,236,224,0.4)" strokeDasharray="8 8" strokeWidth={2} /></g>
                    ) : <Plate x={x} y={700 - i * 70} s={0.9} glow={glow}><VegHeap /></Plate>}
                  </g>
                );
              });
              return (
                <>
                  <Svg>
                    {stack(560, 3, b + 0.6, 0.3)}
                    {stack(1300, 3.3, c + 0.4, 0.6)}
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.1))} x={960} y={240} text={<>どれくらい増やせば、<br /><K>他人の目に分かる</K>ほど変わるのか</>} size={60} />
                  <Label o={r(b)} x={560} y={110} text={<><K c={WARM2}>健康的</K>に見える</>} size={50} />
                  <Label o={r(b + 0.3)} x={560} y={180} text="今より1日に" size={34} color={C.dim} />
                  <At x={560} y={230} w={500} o={r(b + 0.4)}><CountDec t={t} a={b + 0.6} to={3} unit="皿分" pre="約" size={120} /></At>
                  <Label o={r(c)} x={1300} y={110} text={<><K>魅力的</K>に見える</>} size={50} />
                  <At x={1300} y={230} w={560} o={r(c + 0.2)}><CountDec t={t} a={c + 0.4} to={3.3} dec={1} unit="皿分" pre="約" size={120} color={C.key} /></At>
                </>
              );
            })()}
          </Shot>

          {/* ===== 323〜324：6週間、1日3皿。それだけで他人から見た顔の印象が変わる（10年後ミラーの予告） ===== */}
          <Shot t={t} w={g.F2} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const b = S('324');
              const k = 0.35 * r(b, 1.8);
              return (
                <>
                  <Svg><MirrorPair t={t} k={k} x={960} y={830} s={1.7} walk={0.5} label={0} /></Svg>
                  <Label o={r(b + 0.2)} x={960} y={100} text={<>他人から見た<K c={WARM2}>顔の印象</K>が変わる</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 325〜326：顔色だけではない。3つの国・453人・日に当たる肌のしわ ===== */}
          <Shot t={t} w={g.G1} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('325'), b = S('326');
              const pins: [number, number, string][] = [[1260, 760, 'オーストラリア'], [1050, 380, 'ギリシャ'], [1110, 220, 'スウェーデン']];
              return (
                <>
                  <Svg>
                    <Portrait t={t} x={480} y={700} s={1.25} skin={face(0.55)} wr={r(a + 0.8, 1.0)} ph={1} />
                    {/* 日に当たる */}
                    <g opacity={r(at('326', 0.75))}>
                      {Array.from({length: 5}, (_, i) => <line key={i} x1={220 + i * 40} y1={140} x2={340 + i * 50} y2={420} stroke="#ffd34a" strokeWidth={5} opacity={0.4 + 0.2 * Math.sin(t * 3 + i)} strokeLinecap="round" />)}
                    </g>
                    {pins.map(([x, y], i) => (
                      <g key={i} opacity={r(b + 0.4 + i * 0.5)} transform={`translate(${x},${y})`}>
                        <circle r={16 + 4 * Math.sin(t * 3 + i)} fill={C.goldHi} opacity={0.35} />
                        <circle r={9} fill={C.goldHi} />
                      </g>
                    ))}
                    {r(b + 1.8) > 0 && pins.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={1420} y2={540} stroke={C.gold} strokeWidth={2} strokeDasharray="6 8" opacity={0.6 * r(b + 1.8)} />)}
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.1))} x={1180} y={200} text={<>変わるのは<br /><K>顔色だけではない</K></>} size={62} />
                  {pins.map(([x, y, n], i) => <Label key={n} o={r(b + 0.4 + i * 0.5)} x={x} y={y + 22} text={n} size={34} />)}
                  <At x={1520} y={470} w={360} o={r(b + 1.8)}><CountUp t={t} a={b + 1.9} to={453} unit="人" size={100} /></At>
                  <Tag x={1500} y={640} o={r(at('326', 0.75))} text="日に当たる肌のしわ" color="#ffd34a" size={36} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 327〜328：野菜・豆・オリーブオイル → しわが少ない ／ バター・乳製品・甘いもの → しわが多い ===== */}
          <Shot t={t} w={g.G2} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('327'), b = S('328');
              const good = r(a + 0.3, 0.6), bad = r(b + 0.3, 0.6);
              const skin = (x: number, wr: number, o: number, col: string) => (
                <g opacity={o} transform={`translate(${x},380)`}>
                  <rect x={-190} y={-110} width={380} height={220} rx={26} fill={col} />
                  {Array.from({length: Math.round(2 + 10 * wr)}, (_, i) => {
                    const yy = -80 + (i * 160) / Math.max(1, 2 + 10 * wr);
                    return <path key={i} d={`M-150,${yy} Q-60,${yy + 10 * wr * Math.sin(i)} 0,${yy} T150,${yy}`} fill="none" stroke="rgba(60,40,40,0.5)" strokeWidth={1.5 + 2.5 * wr} />;
                  })}
                </g>
              );
              return (
                <>
                  <Svg>
                    {skin(520, 0.05, good, skinRGB(0.6, 0.6, 0.6))}
                    {skin(1340, 1, bad, skinRGB(0.15, 0.1, 0.1))}
                    <g opacity={good}>
                      <Plate x={520} y={790} s={1.0} glow={0.4}>
                        <ellipse cx={-50} cy={-8} rx={30} ry={18} fill={LEAF} />
                        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={6 + i * 14} cy={2} rx={8} ry={6} fill="#c9a26a" />)}
                      </Plate>
                      <g transform="translate(700,780)"><rect x={-22} y={-70} width={44} height={84} rx={10} fill="#b5b040" opacity={0.85} /><rect x={-10} y={-92} width={20} height={24} rx={4} fill="#5a5a2a" /></g>
                    </g>
                    <g opacity={bad}>
                      <Plate x={1340} y={790} s={1.0}>
                        <rect x={-70} y={-24} width={50} height={30} rx={4} fill="#ffe7a0" />
                        <path d="M10,0 L70,0 L60,-34 L18,-34 Z" fill="#f3d0dc" /><circle cx={40} cy={-40} r={8} fill={C.crimsonHi} />
                      </Plate>
                      <g transform="translate(1160,780)"><path d="M-24,14 L-24,-56 L0,-80 L24,-56 L24,14 Z" fill="#eef2f6" /><rect x={-24} y={-40} width={48} height={22} fill="#6fa8dc" /></g>
                    </g>
                  </Svg>
                  <Label o={good} x={520} y={90} text={<><K c={LEAF}>野菜・豆・オリーブオイル</K></>} size={40} />
                  <Label o={good} x={520} y={150} text="しわが少ない" size={48} />
                  <Label o={bad} x={1340} y={90} text={<><K c={NG}>バター・乳製品・甘いもの</K></>} size={40} />
                  <Label o={bad} x={1340} y={150} text="しわが多い" size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 329〜330：しわの差の約3割は、何を食べているか。老け方は遺伝と日焼けだけではない ===== */}
          <Shot t={t} w={g.G3} enter="zoom" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('329'), b = S('330');
              const sweep = r(at('329', 0.4), 1.0) * 0.3;
              const pieO = 1 - r(b - 0.1, 0.5);
              const R = 230, cx = 760, cy = 520;
              const end = -Math.PI / 2 + sweep * Math.PI * 2;
              const cards: [string, number, string][] = [['遺伝', b + 0.2, '#9fb0d0'], ['日焼け', b + 0.6, '#ffd34a'], ['食べるもの', at('330', 0.55), C.key]];
              return (
                <>
                  <Svg>
                    <g opacity={pieO}>
                      <circle cx={cx} cy={cy} r={R} fill="rgba(243,236,224,0.1)" stroke="rgba(243,236,224,0.35)" strokeWidth={3} />
                      {sweep > 0.001 && <path d={`M${cx},${cy} L${cx},${cy - R} A${R},${R} 0 0 1 ${cx + R * Math.cos(end)},${cy + R * Math.sin(end)} Z`} fill={C.key} style={{filter: `drop-shadow(0 0 20px ${C.key})`}} />}
                    </g>
                  </Svg>
                  <Label o={r(a + 0.1) * pieO} x={cx} y={150} text="しわの差のうち" size={46} color={C.dim} />
                  <At x={1360} y={360} w={600} o={r(at('329', 0.4)) * pieO}><CountDec t={t} a={at('329', 0.4)} to={3} unit="割" pre="約" size={160} color={C.key} /></At>
                  <Label o={r(at('329', 0.6)) * pieO} x={1360} y={590} text={<><K>何を食べているか</K>で説明できる</>} size={46} />
                  <Label o={r(b)} x={960} y={160} text={<>顔の<K c={WARM2}>老け方</K>は</>} size={56} />
                  <div style={{position: 'absolute', left: 260, top: 360, width: 1400, display: 'flex', justifyContent: 'center', gap: 50}}>
                    {cards.map(([s, k, col], i) => (
                      <div key={s} style={{opacity: r(k, 0.35), transform: `translateY(${(1 - r(k, 0.35)) * 30}px) scale(${i === 2 ? 1 + 0.08 * r(k, 0.5) : 1})`, padding: '34px 54px', borderRadius: 18,
                        border: `3px solid ${col}`, background: 'rgba(8,10,20,0.7)', fontFamily: SERIFB, fontSize: 64, color: i === 2 ? C.key : C.ink, whiteSpace: 'nowrap', boxShadow: i === 2 ? `0 0 40px ${C.key}88` : undefined}}>{s}</div>
                    ))}
                  </div>
                  <Label o={r(at('330', 0.4))} x={960} y={560} text={<>だけで決まるわけでは<K>ない</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 331〜333：もう1つ、皿の上で変わるもの＝テストステロン。アメリカ・890人の血液 ===== */}
          <Shot t={t} w={g.H1} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const a = S('331'), b = S('332'), c = S('333');
              const tubes = Array.from({length: 40}, (_, i) => i);
              const yrs = ramp(t, at('333', 0.5), E('333') + 0.3);
              return (
                <>
                  <Svg>
                    <Plate x={960} y={560} s={1.4 * (1 - 0.4 * r(b))} o={1 - r(c - 0.2)} glow={0.5 + 0.3 * Math.sin(t * 3)}><VegHeap /></Plate>
                    <g opacity={r(c + 0.2)}>
                      {tubes.map((i) => {
                        const x = 330 + (i % 20) * 62, y = 460 + Math.floor(i / 20) * 200;
                        const lv = 0.85 - 0.45 * yrs * ((i % 20) / 19);
                        return (
                          <g key={i} transform={`translate(${x},${y})`} opacity={r(c + 0.2 + i * 0.02, 0.2)}>
                            <rect x={-14} y={-120} width={28} height={130} rx={14} fill="rgba(8,10,20,0.6)" stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
                            <rect x={-9} y={5 - 112 * lv} width={18} height={112 * lv} rx={9} fill="#b3202f" />
                          </g>
                        );
                      })}
                    </g>
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.1))} x={960} y={160} text={<>もう1つ、<K c={WARM2}>食べるもので変わるもの</K></>} size={60} />
                  <Label o={r(b) * (1 - r(c - 0.1))} x={960} y={140} text="男性ホルモンの代表" size={42} color={C.dim} />
                  <Label o={r(b + 0.2) * (1 - r(c - 0.1))} x={960} y={210} text={<K c={C.goldHi}>テストステロン</K>} size={100} />
                  <Label o={r(c)} x={640} y={170} text="アメリカ" size={50} />
                  <At x={1120} y={110} w={460} o={r(c + 0.2)}><CountUp t={t} a={c + 0.3} to={890} unit="人" size={110} /></At>
                  <Label o={r(at('333', 0.5))} x={960} y={880} text={<>長い年月 <span style={{color: C.dim}}>→</span></>} size={40} color={C.dim} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 334〜335：毎年少しずつ減る。60歳を超えた男の約2割は「低すぎる」 ===== */}
          <Shot t={t} w={g.H2} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('334'), b = S('335');
              const p = r(a + 0.3, 2.4);
              const gO = 1 - r(b - 0.1, 0.5);
              const X = (u: number) => 360 + u * 1100, Y = (u: number) => 260 + u * 380 + Math.sin(u * 30) * 4;
              const pts = Array.from({length: 41}, (_, i) => i / 40).filter((u) => u <= p);
              const low = [3, 7];
              return (
                <>
                  <Svg>
                    <g opacity={gO}>
                      <line x1={320} y1={720} x2={1520} y2={720} stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
                      <line x1={320} y1={720} x2={320} y2={200} stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
                      {pts.length > 1 && <path d={pts.map((u, i) => `${i ? 'L' : 'M'}${X(u)},${Y(u)}`).join(' ')} fill="none" stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />}
                      {pts.length > 1 && <circle cx={X(pts[pts.length - 1])} cy={Y(pts[pts.length - 1])} r={14} fill={C.goldHi} />}
                    </g>
                    {Array.from({length: 10}, (_, i) => {
                      const isLow = low.includes(i) && r(at('335', 0.6)) > 0;
                      const k = r(at('335', 0.6) + low.indexOf(i) * 0.2, 0.4);
                      return <Man key={i} t={t} x={300 + i * 146} y={820} s={0.62} skin={isLow ? mixc(WARM, ASH, k) : face(0.6)} droop={isLow ? k : 0} ph={i * 0.9} o={r(b + 0.3 + i * 0.06, 0.3)} suit={isLow ? mixc(SUIT, '#3a3f4f', k) : SUIT} />;
                    })}
                    {low.map((i) => <circle key={i} cx={300 + i * 146} cy={560} r={96} fill="none" stroke={NG} strokeWidth={5} opacity={r(at('335', 0.6) + low.indexOf(i) * 0.2)} />)}
                  </Svg>
                  <Label o={r(a + 0.1) * gO} x={960} y={110} text={<>テストステロンは、毎年<K>少しずつ減る</K></>} size={54} />
                  <Label o={gO * r(a + 0.3)} x={1500} y={740} text="年齢" size={36} color={C.dim} />
                  <Label o={r(b)} x={700} y={130} text={<><K c={C.goldHi}>60</K>歳を超えた男</>} size={56} />
                  <At x={1260} y={70} w={420} o={r(at('335', 0.6))}><CountDec t={t} a={at('335', 0.6)} to={2} unit="割" pre="約" size={120} color={NG} /></At>
                  <Tag x={1260} y={250} o={r(at('335', 0.75))} text="医学的に「低すぎる」" color={NG} size={38} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 336〜337：太っている男ほど低い。筋肉と骨が減り、お腹まわりの脂肪が増える ===== */}
          <Shot t={t} w={g.H3} enter="fade" exit="fade" cam={[1.0, 1.05, 10, -10]}>
            {(() => {
              const b = S('337');
              const bl = r(b + 0.3, 2.4);
              return (
                <>
                  <Svg>
                    <Man t={t} x={620} y={880} s={1.35} skin={mixc(face(0.6), ASH, 0.6 * bl)} belly={0.2 + 0.8 * bl} droop={0.6 * bl} ph={1} />
                    <Vial x={1060} y={820} v={0.62 - 0.36 * bl} />
                  </Svg>
                  <Label o={r(b - 0.2)} x={1060} y={860} text="テストステロン" size={34} color={C.dim} />
                  {[['筋肉', '↓', 0.1], ['骨', '↓', 0.35], ['お腹まわりの脂肪', '↑', 0.65]].map(([s, ar, k], i) => (
                    <Tag key={s as string} x={1450} y={260 + i * 130} o={r(at('337', k as number))} text={`${s} ${ar}`} color={ar === '↑' ? NG : '#9fb0d0'} size={44} w={520} />
                  ))}
                  <Label o={r(b + 0.1)} x={760} y={90} text={<>テストステロンが<K>足りない体</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 338〜339：でも取り戻せる。24の研究 → 体重を落とした男ほど、テストステロンが上がる ===== */}
          <Shot t={t} w={g.I1} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('339');
              const gather = r(a + 0.2, 1.4);
              const lose = r(at('339', 0.55), 2.2);
              return (
                <>
                  <Svg>
                    {Array.from({length: 24}, (_, i) => {
                      const rr = rng(900 + i);
                      const sx = 200 + rr() * 1500, sy = 160 + rr() * 500;
                      const tx = 330 + (i % 6) * 70, ty = 330 + Math.floor(i / 6) * 90;
                      const x = lerp(sx, tx, out3(gather)), y = lerp(sy, ty, out3(gather));
                      return (
                        <g key={i} transform={`translate(${x},${y}) rotate(${(1 - gather) * (rr() * 40 - 20)})`} opacity={r(a + i * 0.03, 0.2) * (1 - 0.5 * r(at('339', 0.5)))}>
                          <rect x={-26} y={-34} width={52} height={68} rx={4} fill="#f3ece0" />
                          {[0, 1, 2, 3].map((k) => <line key={k} x1={-16} y1={-20 + k * 13} x2={16} y2={-20 + k * 13} stroke="#7a7466" strokeWidth={3} />)}
                        </g>
                      );
                    })}
                    <Man t={t} x={1060} y={880} s={1.25} skin={mixc(mixc(WARM, ASH, 0.6), WARM, lose)} belly={1 - 0.8 * lose} droop={0.6 - 0.6 * lose} glow={0.6 * lose} ph={1} o={r(at('339', 0.45))} />
                    <Vial x={1440} y={820} v={0.26 + 0.5 * lose} o={r(at('339', 0.45))} />
                  </Svg>
                  <At x={500} y={110} w={420} o={r(a + 0.1)}><CountUp t={t} a={a + 0.2} to={24} unit="の研究" size={110} /></At>
                  <Label o={r(at('339', 0.5))} x={1060} y={100} text={<>食事を減らして<K c={WARM2}>体重を落とした</K>男ほど</>} size={46} />
                  <Label o={r(at('339', 0.75))} x={1440} y={860} text={<>テストステロン <K c={C.goldHi}>↑</K></>} size={38} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 340〜341：落とした体重が多い男ほど、上がり幅も大きい ===== */}
          <Shot t={t} w={g.I2} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('340');
              const g3 = [0.25, 0.55, 0.9];
              return (
                <>
                  <Svg>
                    {g3.map((lv, i) => {
                      const p = r(a + 0.3 + i * 0.5, 1.0);
                      const x = 420 + i * 520;
                      return (
                        <g key={i} opacity={r(a + i * 0.5, 0.4)}>
                          <Man t={t} x={x - 90} y={860} s={1.0} skin={mixc(face(0.4), WARM, lv * p)} belly={1 - lv * p} glow={lv * p * 0.6} ph={i * 1.3} />
                          <Vial x={x + 110} y={820} v={0.25 + 0.6 * lv * p} h={300} />
                        </g>
                      );
                    })}
                  </Svg>
                  <Label o={r(a + 0.1)} x={960} y={90} text={<>落とした体重が<K c={WARM2}>多い</K>男ほど、上がり幅も<K>大きい</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 342：研究はここまで。ここから先は、何度も目にしてきた現実 ===== */}
          <Shot t={t} w={g.J1} enter="fade" exit="blur" cam={[1.0, 1.08]}>
            {(() => {
              const a = S('342');
              const sw = r(at('342', 0.45), 0.6);
              return (
                <>
                  <Svg>
                    <line x1={260} y1={400} x2={260 + 1400 * sw} y2={400} stroke={C.gold} strokeWidth={3} opacity={0.7} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                  </Svg>
                  <Label o={r(a + 0.05) * (1 - 0.6 * sw)} x={960} y={310} text={<>研究は<K c={C.goldHi}>ここまで</K></>} size={76} />
                  <Label o={sw} x={960} y={460} text={<>ここから先は、<K>何度も目にしてきた現実</K></>} size={58} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 343〜346：40代の男の昼ごはん。牛丼・ラーメン・コンビニの揚げ物、夜はビールと唐揚げ、野菜はネギだけ ===== */}
          <Shot t={t} w={g.J2} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('343'), b = S('344'), c = S('345'), d = S('346');
              const d1 = r(at('344', 0.02), 0.4), d2 = r(at('344', 0.35), 0.4), d3 = r(at('344', 0.62), 0.4);
              const night = r(c, 0.6);
              const zm = r(d, 0.7);
              const dishes = (
                <g>
                  <Bowl x={700} y={600} s={1.25} o={d1} fill="#9a5a2a" top={<g>{[-40, -10, 25].map((x, i) => <ellipse key={i} cx={x} cy={-14} rx={22} ry={8} fill="#7a4220" />)}<ellipse cx={30} cy={-18} rx={14} ry={6} fill="#f3e6b8" /></g>} />
                  <Bowl x={1060} y={600} s={1.25} o={d2} fill="#d8b070" top={<g>{Array.from({length: 7}, (_, i) => <circle key={i} cx={-40 + i * 13} cy={-12 + (i % 2) * 4} r={5} fill={LEAF} opacity={0.5 + 0.5 * zm} style={zm > 0 ? {filter: `drop-shadow(0 0 ${6 * zm}px ${LEAF})`} : undefined} />)}<ellipse cx={-30} cy={-6} rx={22} ry={8} fill="#e8c98a" /></g>} />
                  <Fried x={1420} y={600} s={1.25} o={d3} />
                </g>
              );
              return (
                <>
                  <Svg>
                    <g opacity={1 - night}>
                      <g transform={`translate(${1060 - 100 * zm},600) scale(${1 + 1.2 * zm}) translate(-1060,-600)`}>{dishes}</g>
                    </g>
                    <g opacity={night * (1 - zm)}>
                      <Beer x={760} y={680} s={1.5} />
                      <Fried x={1180} y={640} s={1.2} />
                      <circle cx={1500} cy={250} r={52} fill="#f3e6b8" opacity={0.85} />
                      <circle cx={1524} cy={234} r={46} fill="#0b1122" />
                    </g>
                    {zm > 0 && <g transform={`translate(${1060 - 100 * zm},600) scale(${1 + 1.2 * zm}) translate(-1060,-600)`} opacity={zm}>{dishes}</g>}
                    <Man t={t} x={330} y={900} s={1.25} skin={face(0.45)} belly={0.3} ph={1} o={r(a, 0.5) * (1 - zm)} />
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.1))} x={1060} y={200} text={<><K c={C.goldHi}>40</K>代の男の昼ごはん</>} size={64} />
                  {[['牛丼', 700, d1], ['ラーメン', 1060, d2], ['コンビニの揚げ物', 1420, d3]].map(([s, x, o]) => <Label key={s as string} o={(o as number) * (1 - night)} x={x as number} y={760} text={s as string} size={44} />)}
                  <Label o={night * (1 - zm)} x={960} y={160} text={<>夜は、<K c="#f0a826">ビールと唐揚げ</K></>} size={60} />
                  <Label o={zm} x={960} y={120} text={<>野菜は、<K c={LEAF}>ネギだけ</K></>} size={66} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 347〜350：10年続けた男の50代。くすんだ顔色・深いしわ・いい服でも顔だけ「疲れたおじさん」・ビール腹 ===== */}
          <Shot t={t} w={g.J3} enter="fade" exit="fade" cam={[1.0, 1.07, 0, 0, 0, -20]}>
            {(() => {
              const a = S('347'), b = S('348'), d = S('350');
              const yr = ramp(t, at('347', 0.3), at('347', 0.85));
              const dull = r(at('347', 0.85), 1.2);
              const wr = r(b + 0.6, 0.8);
              const bel = 0.35 + 0.65 * r(d + 0.2, 1.4);
              const mo = r(at('350', 0.55), 1.4);
              return (
                <>
                  <Svg>
                    <Man t={t} x={760} y={900} s={1.6} skin={mixc(face(0.55), ASH, dull)} belly={bel * yr} droop={0.3 + 0.7 * dull} wr={wr} ph={1} />
                    {/* 男としての勢い（矢印が下がる） */}
                    <g opacity={r(at('350', 0.5))} transform="translate(1360,560)">
                      <path d={`M-140,${-160 + 0 * mo} L${140},${-160 + 320 * mo}`} stroke={NG} strokeWidth={14} strokeLinecap="round" />
                      <path d={`M${140},${-160 + 320 * mo} l-40,-6 M${140},${-160 + 320 * mo} l-8,-40`} stroke={NG} strokeWidth={14} strokeLinecap="round" opacity={mo > 0.1 ? 1 : 0} />
                    </g>
                  </Svg>
                  <div style={{position: 'absolute', left: 1180, top: 150, width: 420, textAlign: 'center', opacity: r(a) * (1 - r(b - 0.1))}}>
                    <div style={{fontFamily: SANS, fontSize: 36, color: C.dim, letterSpacing: 6}}>この食事を</div>
                    <div style={{fontFamily: SERIF, fontSize: 150, color: C.goldHi}}>{Math.round(10 * yr)}<span style={{fontSize: 60, color: C.ink}}>年</span></div>
                    <div style={{fontFamily: SANS, fontSize: 36, color: C.dim, letterSpacing: 6}}>続けた男の<K c={C.ink}>50代</K></div>
                  </div>
                  <Tag x={1360} y={260} o={r(b + 0.1) * (1 - r(d - 0.2))} text="くすんだ顔色" color={ASH} size={48} w={460} />
                  <Tag x={1360} y={400} o={r(b + 0.6) * (1 - r(d - 0.2))} text="深いしわ" color={ASH} size={48} w={460} />
                  <Tag x={1360} y={150} o={r(d + 0.2)} text="ビール腹のまま50代へ" color={NG} size={42} w={560} />
                  <Label o={r(at('350', 0.55))} x={1360} y={800} text={<>男としての<K c={NG}>勢い</K>まで落ちる</>} size={46} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 351：一方、50代で急にモテ始める男は、40代のどこかで食べるものを変えている（10年後ミラー k=0.5） ===== */}
          <Shot t={t} w={g.K1} enter="whipR" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const a = S('351');
              const k = 0.2 + 0.3 * r(a + 0.5, 3.0);
              return (
                <>
                  <Svg><MirrorPair t={t} k={k} x={960} y={840} s={1.75} walk={0.6} label={ramp(k, 0.4, 0.48)} /></Svg>
                  <Label o={r(a + 0.1)} x={960} y={90} text={<>50代で<K c={WARM2}>急にモテ始める男</K>は</>} size={58} />
                  <Label o={r(at('351', 0.6))} x={960} y={175} text={<>40代のどこかで、<K>食べるもの</K>を変えている</>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 352〜355：朝に果物1つ・昼は定食に小鉢1つ・夜は揚げ物の代わりに魚と豆腐。特別なことは何もしていない ===== */}
          <Shot t={t} w={g.K2} enter="fade" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('352'), b = S('353'), c = S('354'), d = S('355');
              const cols: [string, number, string][] = [['朝', a, '#ffd9a0'], ['昼', b, '#ffe9c8'], ['夜', c, '#c9a8ff']];
              const sw = r(at('354', 0.5), 0.6);
              const calm = r(d, 0.6);
              return (
                <>
                  <Svg>
                    {cols.map(([, k, col], i) => (
                      <g key={i} opacity={r(k - 0.1, 0.4) * (1 - 0.3 * calm)}>
                        <rect x={260 + i * 480} y={200} width={420} height={560} rx={30} fill="rgba(8,10,20,0.55)" stroke={col} strokeWidth={2.5} />
                        <circle cx={470 + i * 480} cy={272} r={34} fill={col} opacity={0.85 + 0.1 * Math.sin(t * 2 + i)} />
                      </g>
                    ))}
                    <Fruit x={470} y={520 + 8 * Math.sin(t * 1.5)} s={1.6 * out3(r(a + 0.2, 0.5))} o={r(a + 0.2)} />
                    {/* 昼：定食＋小鉢 */}
                    <g opacity={r(b + 0.1)}>
                      <rect x={800} y={470} width={300} height={190} rx={16} fill="#5a3a26" />
                      <Bowl x={890} y={540} s={0.6} fill="#f6f1e4" />
                      <Bowl x={1010} y={540} s={0.6} fill="#c98a4a" />
                      <g transform={`translate(950,${620 - 60 * (1 - out3(r(at('353', 0.5), 0.5)))})`} opacity={r(at('353', 0.5), 0.4)}>
                        <Bowl x={0} y={0} s={0.45} fill={LEAF} />
                        <circle cx={0} cy={-10} r={60 + 6 * Math.sin(t * 4)} fill="none" stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 6" />
                      </g>
                    </g>
                    {/* 夜：揚げ物 → 魚と豆腐 */}
                    <g opacity={r(c + 0.1) * (1 - sw)}><Fried x={1430} y={540} s={1.0} /></g>
                    {sw > 0 && <line x1={1300} y1={480} x2={1300 + 260 * Math.min(1, sw * 2)} y2={600} stroke={C.crimsonHi} strokeWidth={8} opacity={1 - r(at('354', 0.8), 0.3)} />}
                    <g opacity={sw}><Fish x={1400} y={500} s={1.1} /><Tofu x={1480} y={600} s={1.1} /></g>
                  </Svg>
                  {cols.map(([n, k], i) => <Label key={n} o={r(k - 0.1, 0.4)} x={470 + i * 480} y={246} text={n} size={44} color="#10131f" font={SERIFB} />)}
                  <Label o={r(a + 0.3)} x={470} y={690} text={<>果物を<K c={C.goldHi}>1つ</K></>} size={42} />
                  <Label o={r(at('353', 0.5))} x={950} y={690} text={<>小鉢を<K c={C.goldHi}>1つ</K>足す</>} size={42} />
                  <Label o={sw} x={1430} y={690} text={<><K c="#9fd0ff">魚と豆腐</K></>} size={42} />
                  <Label o={calm} x={960} y={90} text={<>特別なことは、<K c={WARM2}>何もしていない</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 356〜357：半年後「最近、顔色いいね」。「清潔感がある」の中に、この顔色も入っている ===== */}
          <Shot t={t} w={g.K3} enter="fade" exit="fade" cam={[1.0, 1.06, -10, 10]}>
            {(() => {
              const a = S('356'), b = S('357');
              const glow = r(a + 0.3, 1.8);
              return (
                <>
                  <Svg>
                    <Man t={t} x={880} y={920} s={1.5} skin={mixc(face(0.45), WARM, glow)} glow={glow} ph={1} />
                    <Bust t={t} x={300} y={700} s={1.3} color="#a9b8d6" ph={2} o={r(a + 0.4)} />
                    <Bust t={t} x={1480} y={700} s={1.3} color={WOMAN} female ph={3} o={r(b)} />
                  </Svg>
                  <Label o={r(a + 0.05) * (1 - r(b - 0.2))} x={880} y={80} text={<K c={C.goldHi}>半年後</K>} size={54} />
                  <Say x={420} y={250} p={r(at('356', 0.45), 0.4)} lines={['「最近、顔色いいね」']} size={50} gold />
                  <Say x={1380} y={240} p={r(b + 0.4, 0.4)} lines={['「清潔感がある」']} size={50} think />
                  <Tag x={1380} y={450} o={r(at('357', 0.6))} text="この中に、顔色も入っている" color={WARM2} size={36} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 358〜359：高い化粧水を塗る前に、口に入れるものを変える ===== */}
          <Shot t={t} w={g.L1} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('358');
              const st = r(at('358', 0.35), 0.4);
              const pl = r(at('358', 0.5), 0.6);
              return (
                <>
                  <Svg>
                    <g transform={`translate(560,620) rotate(${-6 * st})`} opacity={1 - 0.55 * st}>
                      <rect x={-70} y={-200} width={140} height={260} rx={30} fill="rgba(200,220,255,0.25)" stroke="rgba(230,240,255,0.8)" strokeWidth={4} />
                      <rect x={-34} y={-250} width={68} height={56} rx={10} fill="#d9b36a" />
                      <rect x={-50} y={-110} width={100} height={70} rx={8} fill="rgba(255,255,255,0.7)" />
                    </g>
                    <line x1={400} y1={420} x2={400 + 320 * st} y2={820} stroke={C.crimsonHi} strokeWidth={12} strokeLinecap="round" />
                    <Plate x={1300} y={700} s={1.3 * (0.6 + 0.4 * out3(pl))} o={pl} glow={pl * (0.7 + 0.3 * Math.sin(t * 3))}><VegHeap /></Plate>
                  </Svg>
                  <Label o={r(a + 0.1)} x={560} y={160} text="高い化粧水を顔に塗る" size={44} />
                  <Label o={pl} x={1300} y={160} text={<><K c={WARM2}>口に入れるもの</K>を変える</>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 360：山場。50代で急にモテる男の正体は、40代で変えた毎日の皿（10年後ミラー k=0.5 と光る皿） ===== */}
          <Shot t={t} w={g.L2} enter="iris" exit="fade" cam={[1.0, 1.05, 0, 0, 0, 10]}>
            {(() => {
              const a = S('360');
              const land = slamLands(SL[4].a, SL[4].rows).slice(-1)[0];
              const shine = r(land - 0.2, 0.8);
              const rd = r(a, 1.2);
              return (
                <>
                  <Svg>
                    {/* 光る皿から、道が2本に分かれる（左：血色の道／右：くすみの道）。同じ男が10年後ミラーの k=0.5 で分かれて立つ */}
                    <path d="M720,960 L300,380 L760,380 Z" fill={WARM} opacity={(0.1 + 0.03 * Math.sin(t * 2)) * (0.4 + 0.6 * shine)} style={{filter: 'blur(26px)'}} />
                    <path d={`M880,950 Q760,${lerp(950, 990, rd)} ${lerp(880, 560, rd)},${lerp(950, 935, rd)}`} fill="none" stroke={WARM2} strokeWidth={22} strokeLinecap="round" opacity={0.55} style={{filter: `drop-shadow(0 0 ${14 + 14 * shine}px ${WARM2})`}} />
                    <path d={`M1040,950 Q1160,${lerp(950, 990, rd)} ${lerp(1040, 1380, rd)},${lerp(950, 935, rd)}`} fill="none" stroke={ASH2} strokeWidth={20} strokeLinecap="round" opacity={0.5} />
                    <Man t={t} x={600} y={930} s={1.05 * (1 + 0.04 * shine)} skin={mixc(face(0.7), WARM, shine)} glow={0.6 + 0.4 * shine} walk={0.25} ph={1} o={r(a + 0.1, 0.6)} />
                    <Man t={t * 0.7} x={1340} y={930} s={0.92} skin={face(0.05)} belly={0.8} droop={0.8} wr={0.8} ph={1} o={r(a + 0.3, 0.6) * (1 - 0.35 * shine)} suit="#2a3044" />
                    <Plate x={960} y={940} s={1.1} glow={0.6 + 0.6 * shine + 0.2 * Math.sin(t * 4)} o={r(a, 0.5)}><VegHeap /></Plate>
                    {Array.from({length: 18}, (_, i) => {
                      const q = (t * 0.32 + i / 18) % 1;
                      const [px, py] = bz([960 + Math.sin(i * 2.1) * 60, 910], [820, 640], [610, 560], q);
                      return <circle key={i} cx={px} cy={py} r={6 + 2 * Math.sin(i)} fill={[CARROT, TOMATO, PUMPKIN][i % 3]} opacity={(0.3 + 0.7 * shine) * Math.min(1, (1 - q) * 3, q * 6)} />;
                    })}
                  </Svg>
                  <Label o={r(a + 0.6) * 0.9} x={420} y={760} text={<K c={C.goldHi}>イケおじ</K>} size={40} />
                  <Label o={r(a + 0.8) * 0.8} x={1560} y={760} text={<span style={{color: 'rgba(200,204,216,0.8)'}}>老けて見えるだけ</span>} size={34} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 山場の光 */}
        <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.13 * flash, pointerEvents: 'none'}} />

        {/* 分かれ道マップ（右上） */}
        <ForkMap t={t} o={mapO} cur={2} shown={2} x={1600} y={30} s={0.78} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        {FT.map((x) => <FactTelop key={x.id} t={t} a={x.a} b={x.b} label={x.label} parts={x.parts} size={x.size} y={330} />)}
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y ?? 330} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} />
      {/* パートの頭は黒から、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.0, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu15B: React.FC<Body15BProps> = (p) => {
  useFonts();
  return <Body15B {...p} />;
};
