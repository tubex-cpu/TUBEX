// 恋と欲の化学 rikutsu-015「人生後半イケおじになる男」パートC（第4章〈分かれ道③ 居心地のいい場所から出られる男〉・第5章〈分かれ道④ 毎週会う人が、あなたの10年後を決める〉）。
// 社長 2026-12-10「これで動画制作をスタートして」（台本 v3.7）。文ごとの時間は episodes/rikutsu-015-ikeoji/video/partC_timeline.json。
// 015 の工夫：右上の分かれ道マップ（第4章 cur=3／第5章 cur=4）、10年後ミラー（第4章 k=0.65・第5章 k=0.8）、章カードで1本の光が2本に分かれる。
// このパートで足した工夫：同じ毎日の「ループ」（いつものもの4枚が輪になって回り、男は回し車の中で歩き続ける）、
// 人のつながりの網に「太る」が3人先まで広がる図、ランナーが1人ずつ走り出す連鎖、毎週会う人から男へ伸びる糸（操り糸）、
// 飲み会の5人が10年で同じ体型・同じ色にそろっていく変形、サムネ①の「〇〇」が「素直」に裏返る山場。
// 絵はすべて SVG/HTML の自作。数字は台本にあるものだけ。脳の絵はドーパミンの場面だけ。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  MAN, WOMAN, PERSON, out3, Shot, Fig, Bust, Heart, Tag, Stamp, Say, ChapterCard, Glass, useBokeh, CountUp, fmtNum,
} from '../rikutsu10/Kit10';
import {ForkMap, MirrorPair, WARM, WARM2, ASH, ASH2, mixc} from './Kit15';

export type Body15CProps = {duration: number; lines: Line[]; subs: Sub[]};

const RED = C.crimsonHi;
const YOUNG = '#ece4d4';
const FAT = '#e8955a';

/** キーフレーム補間 */
const keyed = (t: number, ks: [number, number][]) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (t <= ks[i][0]) {
      const [a, va] = ks[i - 1], [b, vb] = ks[i];
      return va + (vb - va) * ramp(t, a, b);
    }
  }
  return ks[ks.length - 1][1];
};

// ---------- 小さな部品 ----------
const Aura: React.FC<{x: number; y: number; r: number; color: string; o?: number; t: number; ph?: number}> = ({x, y, r, color, o = 1, t, ph = 0}) => (
  <ellipse cx={x} cy={y} rx={r} ry={r * 1.25} fill={color} opacity={o * (0.16 + 0.04 * Math.sin(t * 1.4 + ph))} style={{filter: 'blur(40px)'}} />
);
/** 居心地のいい場所（半球のドーム）。gray：灰色に沈む度合い */
const Dome: React.FC<{x: number; y: number; rx: number; ry: number; t: number; gray?: number; o?: number}> = ({x, y, rx, ry, t, gray = 0, o = 1}) => {
  const col = mixc(WARM, ASH, gray);
  return (
    <g opacity={o}>
      <ellipse cx={x} cy={y - ry * 0.45} rx={rx * 0.8} ry={ry * 0.6} fill={col} opacity={0.1} style={{filter: 'blur(30px)'}} />
      <path d={`M${x - rx},${y} A${rx},${ry} 0 0 1 ${x + rx},${y} Z`} fill={col} opacity={0.1} />
      <path d={`M${x - rx},${y} A${rx},${ry} 0 0 1 ${x + rx},${y}`} fill="none" stroke={col} strokeWidth={4} strokeDasharray="16 12" strokeDashoffset={-t * 18} opacity={0.85} />
      <ellipse cx={x} cy={y} rx={rx} ry={26} fill={col} opacity={0.14} />
    </g>
  );
};
/** 赤ちょうちん */
const Lantern: React.FC<{x: number; y: number; s?: number; t: number; text?: string; col?: string}> = ({x, y, s = 1, t, text = '酒', col = '#d8323f'}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(t * 1.5 + x) * 3})`}>
    <line x1={0} y1={-92} x2={0} y2={-64} stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={70} ry={60} fill={col} opacity={0.25} style={{filter: 'blur(16px)'}} />
    <rect x={-30} y={-66} width={60} height={10} rx={3} fill="#2a1a18" />
    <ellipse cx={0} cy={0} rx={44} ry={58} fill={col} />
    {[-34, -14, 6, 26].map((yy) => <path key={yy} d={`M${-Math.sqrt(Math.max(0, 1 - (yy / 58) ** 2)) * 44},${yy} L${Math.sqrt(Math.max(0, 1 - (yy / 58) ** 2)) * 44},${yy}`} stroke="rgba(0,0,0,0.22)" strokeWidth={2} />)}
    <rect x={-30} y={56} width={60} height={10} rx={3} fill="#2a1a18" />
    <text x={0} y={14} textAnchor="middle" fontFamily={SERIFB} fontSize={38} fill="#fff4e0">{text}</text>
  </g>
);
/** ハンガーにかかったジャケット */
const Jacket: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = '#5a6380'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-80 q10,0 10,-9 q0,-9 -10,-9" fill="none" stroke="rgba(243,236,224,0.7)" strokeWidth={3} />
    <path d="M0,-80 L-52,-56 L52,-56 Z" fill="none" stroke="rgba(243,236,224,0.7)" strokeWidth={3} />
    <path d="M-30,-58 L-58,-44 L-68,40 L-48,44 L-44,-4 L-42,70 L42,70 L44,-4 L48,44 L68,40 L58,-44 L30,-58 L0,12 Z" fill={col} />
    <path d="M-30,-58 L0,12 L-14,-48 Z M30,-58 L0,12 L14,-48 Z" fill="rgba(0,0,0,0.25)" />
    {[24, 44].map((yy) => <circle key={yy} cx={6} cy={yy} r={4} fill="rgba(0,0,0,0.35)" />)}
  </g>
);
/** デジタルカメラ */
const Camera: React.FC<{x: number; y: number; s?: number; t: number; flash?: number}> = ({x, y, s = 1, t, flash = 1}) => {
  const fl = flash * (((t * 0.6) % 1) < 0.07 ? 1 : 0);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-120} y={-70} width={240} height={150} rx={20} fill="#2a2d3a" stroke="rgba(243,236,224,0.7)" strokeWidth={3} />
      <rect x={-60} y={-92} width={80} height={26} rx={6} fill="#2a2d3a" stroke="rgba(243,236,224,0.7)" strokeWidth={3} />
      <rect x={70} y={-88} width={30} height={16} rx={4} fill={C.goldHi} />
      <circle cx={0} cy={6} r={52} fill="#111420" stroke="rgba(243,236,224,0.7)" strokeWidth={4} />
      <circle cx={0} cy={6} r={34} fill="#1d2440" stroke={C.gold} strokeWidth={2} />
      <circle cx={-12} cy={-6} r={9} fill="rgba(255,255,255,0.5)" />
      <rect x={-104} y={-56} width={34} height={20} rx={4} fill="#f3ece0" opacity={0.35 + 0.65 * fl} />
      {fl > 0 && <circle cx={-87} cy={-46} r={90} fill="#fff" opacity={0.45} style={{filter: 'blur(18px)'}} />}
    </g>
  );
};
/** キルト（布を継いでいく） */
const Quilt: React.FC<{x: number; y: number; q: number; t: number; size?: number}> = ({x, y, q, t, size = 74}) => {
  const n = 4, cols = [WARM2, C.crimson, C.gold, '#7fa6d8', '#e9dcc0', '#c45a72'];
  const k = Math.floor(q * n * n);
  return (
    <g transform={`translate(${x - (n * size) / 2},${y - (n * size) / 2})`}>
      <rect x={-8} y={-8} width={n * size + 16} height={n * size + 16} rx={8} fill="rgba(20,18,34,0.7)" stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
      {Array.from({length: n * n}, (_, i) => {
        const cx = (i % n) * size, cy = Math.floor(i / n) * size;
        const on = i < k ? 1 : i === k ? (q * n * n) % 1 : 0;
        const col = cols[(i * 7 + Math.floor(i / n)) % cols.length];
        return (
          <g key={i} opacity={0.15 + 0.85 * on}>
            <rect x={cx + 3} y={cy + 3} width={size - 6} height={size - 6} rx={4} fill={col} opacity={on > 0 ? 0.85 : 0.15} />
            {i % 3 === 0 && on > 0 && <path d={`M${cx + 8},${cy + size - 8} L${cx + size - 8},${cy + 8}`} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />}
            <rect x={cx + 6} y={cy + 6} width={size - 12} height={size - 12} rx={3} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={1.5} strokeDasharray="5 5" />
          </g>
        );
      })}
      {q < 1 && (() => {
        const cx = (k % n) * size + size / 2, cy = Math.floor(k / n) * size + size / 2;
        const wob = Math.sin(t * 9) * 14;
        return <line x1={cx - 20 + wob} y1={cy - 34} x2={cx + 18 + wob} y2={cy + 30} stroke="#f3ece0" strokeWidth={4} strokeLinecap="round" />;
      })()}
    </g>
  );
};
/** 横から見た脳（ドーパミンの場面だけ）。draw：線が描かれる 0〜1 */
const BRAIN = 'M-250,40 C-282,-60 -222,-170 -110,-192 C-40,-232 60,-228 122,-192 C212,-170 272,-100 262,-10 C286,50 252,112 182,122 C142,150 82,152 42,132 L24,204 Q14,232 -18,232 L-26,142 C-90,152 -170,152 -212,112 C-252,96 -262,72 -250,40 Z';
const SULCI = ['M-180,-60 Q-120,-100 -60,-70', 'M-40,-150 Q0,-90 60,-140', 'M100,-120 Q140,-60 200,-60', 'M-200,40 Q-130,10 -60,50', 'M40,-30 Q110,-10 170,40', 'M-90,-10 Q-30,-40 20,0'];
const Brain: React.FC<{t: number; x: number; y: number; s?: number; draw?: number; spot?: number; spotCol?: string; o?: number}> = ({t, x, y, s = 1, draw = 1, spot = 0, spotCol = C.goldHi, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d={BRAIN} fill="rgba(40,36,64,0.55)" stroke="rgba(243,236,224,0.8)" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    {SULCI.map((d, i) => <path key={i} d={d} fill="none" stroke="rgba(243,236,224,0.4)" strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl(draw * 1.4 - 0.4)} />)}
    {spot > 0 && (
      <g>
        <circle cx={10} cy={100} r={60 + 50 * spot} fill={spotCol} opacity={0.18 * spot} style={{filter: 'blur(20px)'}} />
        <circle cx={10} cy={100} r={16 + 10 * spot + 3 * Math.sin(t * 6)} fill={spotCol} opacity={spot} style={{filter: `drop-shadow(0 0 ${12 + 16 * spot}px ${spotCol})`}} />
      </g>
    )}
  </g>
);
/** 若葉マーク（初心者のしるし） */
const Wakaba: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,-34 L-26,-16 L-26,36 L0,18 Z" fill="#ffd23a" stroke="#fff" strokeWidth={2} />
    <path d="M0,-34 L26,-16 L26,36 L0,18 Z" fill="#2fa84f" stroke="#fff" strokeWidth={2} />
  </g>
);
/** たき火 */
const Fire: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-20} rx={60} ry={50} fill={WARM2} opacity={0.25 + 0.08 * Math.sin(t * 9)} style={{filter: 'blur(14px)'}} />
    <path d="M-30,0 L30,-12 M-30,-12 L30,0" stroke="#6a4a30" strokeWidth={8} strokeLinecap="round" />
    <path d={`M0,-58 Q${16 + Math.sin(t * 11) * 5},-30 12,-8 Q0,0 -12,-8 Q${-16 + Math.sin(t * 13) * 4},-30 0,-58 Z`} fill={C.key} />
    <path d={`M0,-38 Q${8 + Math.sin(t * 15) * 3},-20 6,-8 Q0,-4 -6,-8 Q-8,-20 0,-38 Z`} fill={C.goldHi} />
  </g>
);
/** 走る人の靴（運動の習慣のアイコン） */
const Shoe: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = C.goldHi}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,10 L-36,-20 Q-20,-22 -10,-10 L20,-4 Q40,0 42,12 L42,18 L-40,18 Z" fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-12,-8 L-4,4 M0,-4 L8,6" stroke={col} strokeWidth={4} />
  </g>
);
const Leaf: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = '#7fd08a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-30,24 Q-34,-26 30,-30 Q30,30 -30,24 Z" fill={col} opacity={0.85} />
    <path d="M-28,22 Q0,0 24,-24" stroke="#1f4a28" strokeWidth={3} fill="none" />
  </g>
);
/** 体重計 */
const Scale: React.FC<{x: number; y: number; s?: number; t: number; col?: string}> = ({x, y, s = 1, t, col = 'rgba(243,236,224,0.8)'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-30} width={160} height={70} rx={16} fill="#24223a" stroke={col} strokeWidth={4} />
    <path d="M-36,-2 A36,36 0 0 1 36,-2" fill="none" stroke={col} strokeWidth={3} />
    <line x1={0} y1={-2} x2={0} y2={-30} stroke={C.key} strokeWidth={4} strokeLinecap="round" transform={`rotate(${Math.sin(t * 3) * 20},0,-2)`} />
  </g>
);
/** 地球（線だけ） */
const Globe: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="rgba(30,40,80,0.5)" stroke={C.gold} strokeWidth={3} />
    {[-0.5, 0, 0.5].map((k) => <ellipse key={k} cx={0} cy={r * k} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.12} fill="none" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />)}
    {[0, 1, 2].map((i) => {
      const ph = ((t * 0.3 + i / 3) % 1) * Math.PI;
      return <ellipse key={i} cx={0} cy={0} rx={Math.abs(Math.cos(ph)) * r} ry={r} fill="none" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />;
    })}
  </g>
);
/** 写真（顔なしの人影） */
const Photo: React.FC<{t: number; x: number; y: number; w?: number; h?: number; color: string; female?: boolean; p: number; glow?: number; gray?: number; rot?: number; ph?: number; tall?: number}> =
  ({t, x, y, w = 300, h = 380, color, female, p, glow = 0, gray = 0, rot = 0, ph = 0, tall = 0}) =>
    p <= 0 ? null : (
      <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: cl(p * 1.5), transform: `translateY(${(1 - out3(p)) * 40}px) rotate(${rot}deg)`, padding: 14, paddingBottom: 46, background: '#f3ece0', borderRadius: 6,
        boxShadow: glow > 0 ? `0 0 ${40 + 40 * glow}px rgba(255,200,110,${0.35 + 0.4 * glow})` : '0 16px 40px rgba(0,0,0,0.55)', filter: gray > 0 ? `grayscale(${gray}) brightness(${1 - 0.35 * gray})` : undefined}}>
        <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: female ? 'linear-gradient(160deg,#ffd6c8,#b86a7a)' : 'linear-gradient(160deg,#9fb0d8,#39425e)'}}>
          <svg width={w - 28} height={h - 60} style={{position: 'absolute'}}>
            <Bust t={t} x={(w - 28) / 2} y={(h - 60) * (0.78 - 0.06 * tall)} s={1.45 + 0.25 * tall} color={color} female={female} ph={ph} />
          </svg>
        </div>
      </div>
    );
/** 縦のメーター（目盛りの数値なし） */
const Meter: React.FC<{x: number; y: number; h: number; v: number; color: string; o?: number; w?: number}> = ({x, y, h, v, color, o = 1, w = 64}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - h} width={w} height={h} rx={w / 2} fill="rgba(8,10,20,0.7)" stroke="rgba(243,236,224,0.4)" strokeWidth={2} />
    <rect x={x - w / 2 + 8} y={y - 8 - (h - 16) * cl(v)} width={w - 16} height={(h - 16) * cl(v)} rx={(w - 16) / 2} fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
  </g>
);
/** 場面の中の札（いつもの○○） */
const Tile: React.FC<{x: number; y: number; p: number; on: number; label: string; w?: number; h?: number; gray?: number; children: React.ReactNode}> = ({x, y, p, on, label, w = 360, h = 200, gray = 0, children}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: cl(p * 1.5), transform: `scale(${(0.8 + 0.2 * out3(p)) * (1 + 0.04 * on)})`, borderRadius: 18,
      background: 'linear-gradient(160deg, rgba(34,32,48,0.94), rgba(10,10,18,0.94))', border: `2px solid ${on ? C.goldHi : 'rgba(217,179,106,0.35)'}`, boxShadow: on ? '0 0 34px rgba(255,190,90,0.4)' : undefined,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', filter: gray ? `saturate(${1 - 0.8 * gray})` : undefined}}>
      <svg width={150} height={112} viewBox="-75 -62 150 112">{children}</svg>
      <div style={{fontFamily: SERIFB, fontSize: 34, color: C.ink, letterSpacing: 2, whiteSpace: 'nowrap', marginTop: 4}}>{label}</div>
    </div>
  );
/** 文字のカード（第4章の「珍しいもの」など） */
const Card: React.FC<{x: number; y: number; w?: number; p: number; on?: number; text: string; color?: string; o?: number; icon?: React.ReactNode}> = ({x, y, w = 470, p, on = 0, text, color = C.goldHi, o = 1, icon}) =>
  p <= 0 || o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: 120, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', borderRadius: 14, opacity: cl(p * 1.5) * o,
      transform: `translateX(${(1 - out3(p)) * 100}px) scale(${1 + 0.05 * on})`, background: `linear-gradient(90deg, rgba(40,30,20,${0.6 + 0.3 * on}), rgba(8,10,20,0.8))`,
      border: `2px solid ${on ? color : 'rgba(217,179,106,0.35)'}`, boxShadow: on ? `0 0 ${36 * on}px rgba(255,190,90,0.45)` : undefined}}>
      {icon && <svg width={76} height={76} viewBox="-38 -38 76 76" style={{flex: '0 0 auto'}}>{icon}</svg>}
      <span style={{fontFamily: SERIFB, fontSize: 42, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</span>
    </div>
  );
/** 数字の札（カウントアップ） */
const NumBox: React.FC<{x: number; y: number; w?: number; o: number; pre?: string; num: string; unit: string; label?: string; size?: number; color?: string}> = ({x, y, w = 600, o, pre, num, unit, label, size = 140, color = C.goldHi}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 16}px)`, fontFamily: SERIF, color: C.ink, whiteSpace: 'nowrap'}}>
      {label && <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 8, color: C.dim, marginBottom: 4}}>{label}</div>}
      {pre && <span style={{fontSize: size * 0.4, marginRight: 8}}>{pre}</span>}
      <span style={{fontSize: size, color, textShadow: `0 0 40px ${color}66`}}>{num}</span>
      <span style={{fontSize: size * 0.4, marginLeft: 8}}>{unit}</span>
    </div>
  );

// ---------- 015：章カードで1本の光が2本に分かれる（チャイムと同じ瞬間） ----------
const SplitLight: React.FC<{t: number; a: number; b: number; at: number}> = ({t, a, b, at}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const run = ramp(t, a, at), sp = ramp(t, at, at + 1.2);
  const flash = t > at ? Math.exp(-(t - at) * 4.5) : 0;
  const Y = 820, X0 = 120, XM = 860;
  const xm = X0 + (XM - X0) * out3(run);
  const up = `M${XM},${Y} C${XM + 260},${Y} ${XM + 420},${Y - 110} ${XM + 900},${Y - 140}`;
  const dn = `M${XM},${Y} C${XM + 260},${Y} ${XM + 420},${Y + 110} ${XM + 900},${Y + 140}`;
  const e = out3(sp);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', opacity: o}}>
      <line x1={X0} y1={Y} x2={xm} y2={Y} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
      {sp > 0 && (
        <>
          <path d={up} fill="none" stroke={WARM} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e} style={{filter: `drop-shadow(0 0 14px ${WARM2})`}} />
          <path d={dn} fill="none" stroke={ASH} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e} opacity={0.9} />
        </>
      )}
      {run < 1 && <circle cx={xm} cy={Y} r={12} fill="#fff" style={{filter: `drop-shadow(0 0 16px ${C.goldHi})`}} />}
      <circle cx={XM} cy={Y} r={14 + 70 * (1 - flash)} fill="none" stroke="#fff" strokeWidth={4} opacity={flash} />
      <circle cx={XM} cy={Y} r={30} fill="#fff" opacity={flash * 0.8} style={{filter: 'blur(10px)'}} />
    </svg>
  );
};

// ---------- 強調テロップ（型を使い分ける。暗い帯・黒枠なし） ----------
type Tok = [string, boolean];
type TK = 'plain' | 'line' | 'stamp' | 'title' | 'slamA' | 'reveal';
type TT = {a: number; b: number; kind: TK; rows: Tok[][]; size?: number; text: string; flipAt?: number};
const keyStyle: React.CSSProperties = {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.7)'};
const SLAM_STEP = 0.2;
const slamLands = (x: TT) => x.rows.flat().map((_, i) => x.a + 0.15 + i * SLAM_STEP);
/** サムネ①の回収：「〇〇」の札が裏返って「素直」になる */
const Reveal: React.FC<{t: number; x: TT}> = ({t, x}) => {
  const o = fadeWin(t, x.a, x.b, 0.3);
  if (o <= 0) return null;
  const flipAt = x.flipAt ?? x.a + 1;
  const pop = ramp(t, x.a, x.a + 0.4), lab = ramp(t, x.a, x.a + 0.5), row2 = ramp(t, x.a + 0.3, x.a + 0.8);
  const fl = ramp(t, flipAt, flipAt + 0.5), ang = out3(fl) * 180, front = ang > 90;
  const burst = t > flipAt + 0.25 ? Math.exp(-(t - flipAt - 0.25) * 2.6) : 0;
  const size = x.size ?? 108;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {burst > 0.01 && Array.from({length: 24}, (_, i) => {
          const an = (i / 24) * Math.PI * 2 + t * 0.2;
          const r0 = 120 + 300 * (1 - burst), r1 = r0 + 300 + 200 * (1 - burst);
          return <line key={i} x1={760 + Math.cos(an) * r0} y1={440 + Math.sin(an) * r0 * 0.6} x2={760 + Math.cos(an) * r1} y2={440 + Math.sin(an) * r1 * 0.6} stroke={C.goldHi} strokeWidth={4} opacity={burst * 0.7} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 90}}>
        <div style={{fontFamily: SANS, fontSize: 40, letterSpacing: 10, color: C.gold, opacity: lab, marginBottom: 34, whiteSpace: 'nowrap'}}>年下に「教えて」と言える</div>
        <div style={{display: 'flex', alignItems: 'center', fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', transform: `scale(${0.92 + 0.08 * pop})`, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
          <span style={{position: 'relative', display: 'inline-block', width: size * 2.45, height: size * 1.35, margin: '0 12px 0 0', perspective: 900}}>
            <span style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 16, transform: `rotateX(${front ? ang - 180 : ang}deg) scale(${1 + 0.12 * burst})`,
              background: front ? 'rgba(255,122,46,0.14)' : 'linear-gradient(160deg,#4a0a18,#1c0610)', border: `3px solid ${front ? C.key : C.goldHi}`,
              boxShadow: front ? `0 0 ${30 + 70 * burst}px rgba(255,122,46,${0.45 + 0.45 * burst})` : '0 0 30px rgba(196,22,46,0.5)'}}>
              <span style={front ? keyStyle : {color: '#fff'}}>{front ? '素直' : '〇〇'}</span>
            </span>
          </span>
          <span>な男性ほど確定で</span>
        </div>
        <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', marginTop: 22, opacity: row2, transform: `translateY(${(1 - row2) * 20}px)`, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
          女を虜にする<span style={keyStyle}>イケおじ</span>
        </div>
      </div>
    </div>
  );
};
const TelopX: React.FC<{t: number; x: TT}> = ({t, x}) => {
  if (x.kind === 'reveal') return <Reveal t={t} x={x} />;
  const o = fadeWin(t, x.a, x.b, 0.3);
  if (o <= 0) return null;
  const size = x.size ?? 100;
  const pop = ramp(t, x.a, x.a + 0.35);
  const base: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o, paddingBottom: 90};
  const rows = (font: string, ls = 6) =>
    x.rows.map((r, i) => (
      <div key={i} style={{fontFamily: font, fontSize: size, letterSpacing: ls, color: C.ink, lineHeight: 1.28, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
        {r.map(([s, k], j) => <span key={j} style={k ? keyStyle : undefined}>{s}</span>)}
      </div>
    ));
  if (x.kind === 'plain') return <div style={base}><div style={{transform: `translateY(${(1 - pop) * 24}px)`, textAlign: 'center'}}>{rows(SERIF)}</div></div>;
  if (x.kind === 'line') {
    const u = ramp(t, x.a + 0.1, x.a + 0.8);
    return (
      <div style={base}>
        {rows(SERIF, 5)}
        <div style={{marginTop: 26, height: 6, width: 1000 * u, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.goldHi}, transparent)`, boxShadow: `0 0 20px ${C.gold}`}} />
      </div>
    );
  }
  if (x.kind === 'stamp')
    return (
      <div style={base}>
        <div style={{padding: '18px 56px', border: `8px solid ${RED}`, borderRadius: 18, transform: `rotate(-3deg) scale(${1 + 0.8 * (1 - pop)})`, opacity: cl(pop * 2), boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)', textAlign: 'center'}}>{rows(SERIF)}</div>
      </div>
    );
  if (x.kind === 'title')
    return (
      <div style={base}>
        <div style={{padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)', transform: `scale(${0.9 + 0.1 * pop})`, textAlign: 'center'}}>{rows(SERIF)}</div>
      </div>
    );
  // slamA：語ごとに上から叩きつける
  let gi = 0;
  return (
    <div style={base}>
      {x.rows.map((r, i) => (
        <div key={i} style={{fontFamily: SERIF, fontSize: size, letterSpacing: 4, lineHeight: 1.3, whiteSpace: 'nowrap', color: C.ink}}>
          {r.map(([s, k], j) => {
            const land = x.a + 0.15 + gi++ * SLAM_STEP;
            const p = ramp(t, land - 0.2, land);
            const flash = t > land ? Math.exp(-(t - land) * 6) : 0;
            return (
              <span key={j} style={{display: 'inline-block', opacity: cl(p * 2.5), transform: `translateY(${-(1 - p) * 110}px) scale(${1 + 1.3 * (1 - p)})`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined,
                ...(k ? keyStyle : {textShadow: `0 0 ${30 + 40 * flash}px rgba(255,220,180,${0.35 + 0.5 * flash})`})}}>{s}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- 本体 ----------
const Body15C: React.FC<Body15CProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const kw = (id: string, k: string, endOf = true) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };
  const K = (id: string, k: string, pre = 0.35, d = 0.4) => ramp(t, kw(id, k, false) - pre, kw(id, k, false) - pre + d);
  const num = (a: number, to: number, dur = 1.2, style: 'plain' | 'comma' | 'man' = 'plain') => {
    const v = to * out3(cl((t - a) / dur));
    return fmtNum(to >= 100000 ? Math.round(v / 10000) * 10000 : v, style);
  };
  const bokeh = useBokeh(1504, 22);

  const TEL: TT[] = [
    {a: S('407') - 0.05, b: E('407') + 0.35, kind: 'slamA', size: 96, rows: [[['コンフォートゾーンに', false], ['10年', true], ['いると', false]], [['男は', false], ['停滞します', true]]], text: 'コンフォートゾーンに10年いると、男は停滞します'},
    {a: S('417') - 0.05, b: E('417') + 0.35, kind: 'line', size: 92, rows: [[['頭を鍛えたのは', false]], [['楽しい時間ではなく', false], ['新しい挑戦', true]]], text: '頭を鍛えたのは、楽しい時間ではなく、新しい挑戦'},
    {a: S('433') - 0.05, b: E('433') + 0.35, kind: 'plain', size: 92, rows: [[['新しいことを一緒に体験すると', false]], [['2人の関係そのものが', false], ['良くなる', true]]], text: '新しいことを一緒に体験すると、2人の関係そのものが良くなる'},
    {a: S('436') - 0.05, b: E('436') + 0.35, kind: 'stamp', size: 86, rows: [[['新しいことを始めない男には', false]], [['話せる', false], ['「今」がない', true]]], text: '新しいことを始めない男には、話せる「今」がない'},
    {a: S('443') - 0.05, b: E('443') + 0.35, kind: 'title', size: 86, rows: [[['年下に素直に「教えて」と言える', false]], [['50代の男は', false], ['女性から見て', false], ['最強', true]]], text: '年下に素直に「教えて」と言える50代の男は、女性から見て最強'},
    {a: S('450') - 0.05, b: E('450') + 0.6, kind: 'reveal', size: 108, rows: [], flipAt: S('450') + 1.15, text: '年下に「教えて」と言える素直な男性ほど、確定で女を虜にするイケおじ'},
    {a: S('507') - 0.05, b: E('507') + 0.35, kind: 'line', size: 96, rows: [[['運動の習慣は', false]], [['友人から友人へ', false], ['うつっていく', true]]], text: '運動の習慣は、友人から友人へうつっていく'},
    {a: S('516') - 0.05, b: E('516') + 0.35, kind: 'stamp', size: 88, rows: [[['モテる男の横に立つだけでは', false]], [['比べられて', false], ['損をする', true]]], text: 'モテる男の横に立つだけでは、比べられて損をする'},
    {a: S('518') - 0.05, b: E('518') + 0.4, kind: 'title', size: 96, rows: [[['モテる男の', false], ['習慣', true], ['を', false]], [['自分のものにする', false]]], text: 'モテる男の習慣を、自分のものにする'},
    {a: S('528') - 0.05, b: E('528') + 0.45, kind: 'slamA', size: 106, rows: [[['毎週会う人たちの', false], ['平均', true], ['が', false]], [['10年後のあなた', true], ['です', false]]], text: '毎週会う人たちの平均が、10年後のあなたです'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const BEATS = [...TEL.filter((x) => x.kind === 'slamA').flatMap(slamLands), S('450') + 1.4];
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const endFade = 1 - ramp(t, duration - 0.6, duration);

  // 015 の分かれ道マップ（章カードと強調テロップの間は隠す）
  const mapO = Math.max(fadeWin(t, S('401') - 0.2, E('450') + 0.2, 0.4), fadeWin(t, S('501') - 0.2, duration - 0.6, 0.4)) * (1 - dim);
  const ch5 = t >= S('c5') - 0.5;
  // 朝〜夕方の暖色（イケおじ側の場面で強く、止まる男の場面で弱く）
  const wv = keyed(t, [[0, 0.3], [S('405'), 0.12], [S('411'), 0.25], [S('415'), 0.45], [S('424'), 0.1], [S('429'), 0.45], [S('434'), 0.15], [S('438'), 0.05], [S('439'), 0.6], [E('450'), 0.85],
    [S('501'), 0.35], [S('514'), 0.2], [S('519'), 0.08], [S('523'), 0.05], [S('524'), 0.7], [E('527'), 0.8], [S('529'), 0.15]]);

  // 第4章・第5章の 10年後ミラー（524・528）の両側の仲間
  const mirrorScene = (k: number, ox = 960, oy = 800) => {
    const gap = 120 + 260 * k;
    const lx = ox - gap * 0.62, rx = ox + gap * 0.62;
    return (
      <>
        <ellipse cx={lx - 260} cy={560} rx={360} ry={300} fill={WARM2} opacity={0.12} style={{filter: 'blur(50px)'}} />
        <ellipse cx={rx + 260} cy={560} rx={360} ry={300} fill={ASH2} opacity={0.12} style={{filter: 'blur(50px)'}} />
        {/* 左：身なりに気をつかい、体を動かし、新しいことを楽しむ仲間 */}
        <Fig t={t} x={lx - 300} y={oy - 10} s={1.15} color={WARM} ph={1.1} lean={-0.12} />
        <Jacket x={lx - 300} y={oy - 380} s={0.55} col="#8a6a4a" />
        <Fig t={t} x={lx - 170} y={oy + 20} s={1.1} color={WARM2} walk={1.0} ph={2.2} lean={0.1} />
        <Fig t={t} x={lx - 430} y={oy + 20} s={1.1} color={WARM} ph={0.6} reach={0.6} />
        <Camera x={lx - 380} y={oy - 230} s={0.32} t={t} />
        {/* 右：同じ体型・同じ色で、背中が丸い仲間 */}
        {[0, 1, 2].map((i) => <Fig key={i} t={t * 0.6} x={rx + 170 + i * 130} y={oy + 10} s={1.12} color={ASH} ph={i} droop={0.7} lean={0.35} />)}
        <MirrorPair t={t} k={k} x={ox} y={oy} s={1.5} />
      </>
    );
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 5200} warm={0.45 + 0.3 * wv} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 55% at 50% 100%, rgba(255,176,112,${0.2 * wv}) 0%, transparent 70%)`}} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.5}}>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.3 + b.ph) * 30} cy={b.y + Math.cos(t * 0.25 + b.ph) * 20} r={b.s} fill={i % 3 ? WARM2 : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t + b.ph)} style={{filter: 'blur(8px)'}} />)}
          </svg>

          {/* ===== c4：第4章の扉（チャイムと同時に光が2本に分かれる） ===== */}
          <ChapterCard t={t} a={0.05} b={E('c4') + 0.3} no="第4章　分かれ道③" num="4" title={['居心地のいい場所から', '出られる男']} color={WARM2} />
          <SplitLight t={t} a={0.05} b={E('c4') + 0.3} at={S('c4') + 0.35} />

          {/* ===== 401：居心地のいい場所（ドーム）と、外へ続く明るい道 ===== */}
          <Shot t={t} w={[S('401') - 0.3, S('402') - 0.15]} enter="blur" exit="whipL" cam={[1.0, 1.07, 0, -20]}>
            {(() => {
              const ex = P('401', 1.4, 1.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={120} y1={820} x2={1800} y2={820} stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
                    <ellipse cx={1520} cy={600} rx={280} ry={200} fill={WARM2} opacity={0.08 + 0.18 * ex} style={{filter: 'blur(40px)'}} />
                    <circle cx={1520} cy={600} r={64} fill={WARM} opacity={0.2 + 0.5 * ex} style={{filter: 'blur(4px)'}} />
                    <Dome x={720} y={820} rx={430} ry={400} t={t} />
                    <rect x={790} y={736} width={130} height={12} rx={4} fill="#3a2418" />
                    <rect x={846} y={748} width={10} height={72} fill="#2a1a12" />
                    <Glass x={830} y={736} s={0.8} tilt={Math.sin(t * 0.8) * 5} />
                    <Fig t={t} x={640} y={820} s={2.1} color={MAN} ph={0.4} />
                    <path d="M1150,812 Q1340,800 1470,660" fill="none" stroke={WARM} strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={-t * 60} opacity={ex} strokeLinecap="round" />
                    <path d="M1440,690 L1474,654 L1490,700" fill="none" stroke={WARM} strokeWidth={8} strokeLinejoin="round" opacity={ex} />
                  </svg>
                  <Tag x={720} y={320} o={P('401', 0.2)} text="居心地のいい場所" color={WARM} size={44} w={520} />
                  <Tag x={1400} y={840} o={ex} text="出られるか" color={C.goldHi} size={44} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 402〜404：いつもの居酒屋・メンバー・話題・ジャケットが輪になって回り続ける ===== */}
          <Shot t={t} w={[S('402') - 0.3, E('404') + 0.35]} enter="whipR" exit="zoom" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const items = [S('402'), S('403'), S('404'), S('404') + 1.0];
              const cur = items.reduce((k, a, i) => (t >= a - 0.1 ? i : k), -1);
              const pos: [number, number][] = [[960, 230], [1420, 520], [960, 810], [500, 520]];
              const an = t * 1.7;
              const dx = 960 + Math.cos(an) * 460, dy = 520 + Math.sin(an) * 290;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={520} rx={460} ry={290} fill="none" stroke={ASH} strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={t * 80} opacity={0.7} />
                    {[45, 135, 225, 315].map((d) => {
                      const r = (d * Math.PI) / 180, px = 960 + Math.cos(r) * 460, py = 520 + Math.sin(r) * 290;
                      return <path key={d} d="M-14,-12 L10,0 L-14,12" transform={`translate(${px},${py}) rotate(${d + 90})`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />;
                    })}
                    <circle cx={dx} cy={dy} r={14} fill={C.goldHi} style={{filter: `drop-shadow(0 0 14px ${C.goldHi})`}} />
                    <Fig t={t} x={960} y={660} s={1.25} color={MAN} walk={0.8} ph={0.5} />
                    <ellipse cx={960} cy={664} rx={90} ry={14} fill="rgba(0,0,0,0.35)" />
                  </svg>
                  <Tile x={pos[0][0]} y={pos[0][1]} p={ramp(t, items[0] - 0.2, items[0] + 0.3)} on={cur === 0 ? 1 : 0} label="いつもの居酒屋">
                    <Lantern x={0} y={-4} s={0.8} t={t} />
                  </Tile>
                  <Tile x={pos[1][0]} y={pos[1][1]} p={ramp(t, items[1] - 0.2, items[1] + 0.3)} on={cur === 1 ? 1 : 0} label="いつものメンバー">
                    <Bust t={t} x={-44} y={2} s={0.42} color={ASH} />
                    <Bust t={t} x={44} y={2} s={0.42} color={ASH} ph={2} />
                    <Bust t={t} x={0} y={18} s={0.46} color={MAN} ph={1} />
                  </Tile>
                  <Tile x={pos[2][0]} y={pos[2][1]} p={ramp(t, items[2] - 0.2, items[2] + 0.3)} on={cur === 2 ? 1 : 0} label="いつもの話題">
                    <g>
                      <path d="M-56,-40 L56,-40 Q66,-40 66,-30 L66,14 Q66,24 56,24 L-10,24 L-30,44 L-28,24 L-56,24 Q-66,24 -66,14 L-66,-30 Q-66,-40 -56,-40 Z" fill="rgba(243,236,224,0.12)" stroke="rgba(243,236,224,0.8)" strokeWidth={3} />
                      {[-26, 0, 26].map((xx, i) => <circle key={i} cx={xx} cy={-8} r={7} fill={C.ink} opacity={0.4 + 0.6 * (Math.sin(t * 3 - i) > 0 ? 1 : 0.2)} />)}
                    </g>
                  </Tile>
                  <Tile x={pos[3][0]} y={pos[3][1]} p={ramp(t, items[3] - 0.2, items[3] + 0.3)} on={cur === 3 ? 1 : 0} label="いつものジャケット">
                    <Jacket x={0} y={0} s={0.62} />
                  </Tile>
                </>
              );
            })()}
          </Shot>

          {/* ===== 405〜406：慣れたものだけで回る毎日（回し車の中で歩き続ける）／失敗しない・恥もかかない ===== */}
          <Shot t={t} w={[S('405') - 0.3, E('406') + 0.4]} enter="zoom" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const rot = t * 40;
              const c1 = P('406', 0, 0.4), c2 = P('406', 0.9, 0.4);
              const CX = 1080, CY = 470, R = 320;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={CX} y={CY} r={300} color={ASH} t={t} o={0.6} />
                    <circle cx={CX} cy={CY} r={R + 20} fill="none" stroke={ASH} strokeWidth={12} />
                    <circle cx={CX} cy={CY} r={R - 10} fill="none" stroke="rgba(125,132,153,0.5)" strokeWidth={4} />
                    <g transform={`rotate(${rot},${CX},${CY})`}>
                      {Array.from({length: 12}, (_, i) => {
                        const a = (i / 12) * Math.PI * 2;
                        return <line key={i} x1={CX} y1={CY} x2={CX + Math.cos(a) * (R - 10)} y2={CY + Math.sin(a) * (R - 10)} stroke="rgba(125,132,153,0.35)" strokeWidth={3} />;
                      })}
                      {Array.from({length: 36}, (_, i) => {
                        const a = (i / 36) * Math.PI * 2;
                        return <line key={i} x1={CX + Math.cos(a) * (R - 10)} y1={CY + Math.sin(a) * (R - 10)} x2={CX + Math.cos(a) * (R + 20)} y2={CY + Math.sin(a) * (R + 20)} stroke={ASH} strokeWidth={4} />;
                      })}
                      {/* 縁に乗って回るいつものもの */}
                      <g transform={`translate(${CX + R + 90},${CY}) rotate(${-rot})`}><Lantern x={0} y={0} s={0.55} t={t} /></g>
                      <g transform={`translate(${CX - R - 90},${CY}) rotate(${-rot})`}><Jacket x={0} y={0} s={0.55} /></g>
                      <g transform={`translate(${CX},${CY - R - 90}) rotate(${-rot})`}><Glass x={0} y={40} s={0.9} /></g>
                    </g>
                    <circle cx={CX} cy={CY} r={22} fill={ASH2} />
                    <Fig t={t * 1.4} x={CX} y={CY + R - 14} s={1.45} color={MAN} walk={1.0} ph={0.2} lean={0.1} />
                  </svg>
                  <Tag x={330} y={180} o={P('405', 0, 0.5)} text="40代を過ぎると" color={C.gold} size={40} w={460} />
                  <Tag x={330} y={270} o={P('405', 1.6)} text="慣れたものだけで回る" color={ASH} fg={C.ink} size={38} w={520} />
                  {[['失敗しない', c1], ['恥もかかない', c2]].map(([s2, p], i) => (
                    <div key={i} style={{position: 'absolute', left: 130, top: 380 + i * 130, display: 'flex', alignItems: 'center', gap: 20, opacity: cl((p as number) * 1.5), transform: `translateX(${(1 - out3(p as number)) * -60}px)`}}>
                      <svg width={60} height={60}><rect x={4} y={4} width={52} height={52} rx={10} fill="none" stroke={WARM} strokeWidth={3} />
                        <path d="M14,32 L26,44 L48,16" fill="none" stroke={WARM} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - cl(((p as number) - 0.3) * 2))} /></svg>
                      <span style={{fontFamily: SERIFB, fontSize: 52, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 3}}>{s2 as string}</span>
                    </div>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 407：居心地のいい場所に10年。男は灰色になり、止まる ===== */}
          <Shot t={t} w={[S('407') - 0.3, E('407') + 0.4]} enter="fade" exit="whipL" cam={[1.02, 1.12, 0, -30]}>
            {(() => {
              const g = ramp(t, S('407') + 0.4, E('407'));
              const tt = S('407') + (t - S('407')) * (1 - g);
              const yr = Math.max(1, Math.round(1 + 9 * ramp(t, S('407') + 0.5, S('407') + 2.6)));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={120} y1={820} x2={1800} y2={820} stroke="rgba(243,236,224,0.2)" strokeWidth={2} />
                    <Dome x={760} y={820} rx={430} ry={400} t={tt} gray={g} />
                    <Fig t={tt} x={760} y={820} s={2.2} color={mixc('#cfd8ea', ASH, g)} droop={0.9 * g} lean={0.4 * g} ph={0.4} />
                    {/* めくれていく暦 */}
                    <g transform="translate(1420,470)">
                      <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#e9dcc0" />
                      <rect x={-130} y={-150} width={260} height={60} rx={14} fill={C.crimson} />
                      {[0, 1].map((i) => {
                        const q = ((t * 3.2 + i * 0.5) % 1);
                        return g < 0.98 && yr < 10 ? <rect key={i} x={-130} y={-90} width={260} height={240} rx={10} fill="#f3ece0" opacity={(1 - q) * 0.8} transform={`translate(0,${-q * 60}) rotate(${-q * 30},-130,-90)`} /> : null;
                      })}
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 1290, top: 430, width: 260, textAlign: 'center', fontFamily: SERIF, fontSize: 120, color: '#2a1a16'}}>{yr}<span style={{fontSize: 50}}>年</span></div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 408〜410（v3.9 追加）：停滞。去年と今年で何も変わらない／店も服も話も10年前のまま／女性の目には「もう止まっている」 ===== */}
          <Shot t={t} w={[S('408') - 0.3, E('410') + 0.35]} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const cards = P('408', 0.1, 0.5), same = P('408', 0.9, 0.4) * (1 - P('409', 0, 0.3));
              const items: [string, number][] = [['行く店', P('409', 0.2)], ['着る服', P('409', 0.8)], ['話すこと', P('409', 1.5)]];
              const stamp = P('409', 2.3, 0.3) * (1 - P('410', 0, 0.3));
              const she = P('410', 0, 0.5), freeze = ramp(t, kw('410', 'もう止まっている', false) - 0.2, kw('410', 'もう止まっている', false) + 0.6);
              const tt = S('410') + (t - S('410')) * (1 - freeze);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {/* 408：去年と今年。同じ男、同じ姿 */}
                    <g opacity={cards * (1 - P('409', 0, 0.3))}>
                      {[0, 1].map((i) => (
                        <g key={i} transform={`translate(${620 + i * 680},0)`}>
                          <rect x={-230} y={250} width={460} height={560} rx={18} fill="rgba(20,22,34,0.85)" stroke={i ? C.goldHi : 'rgba(243,236,224,0.4)'} strokeWidth={3} />
                          <Fig t={t * 0.3} x={0} y={720} s={1.5} color={mixc('#cfd8ea', ASH, 0.5)} droop={0.4} ph={0.3} />
                        </g>
                      ))}
                      <text x={960} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill={C.goldHi} opacity={same}>＝</text>
                    </g>
                    {/* 410：女性の目に映る、止まった男 */}
                    <g opacity={she}>
                      <Dome x={760} y={830} rx={400} ry={380} t={tt} gray={0.4 + 0.6 * freeze} />
                      <Fig t={tt} x={760} y={830} s={2.0} color={mixc('#cfd8ea', ASH, 0.4 + 0.6 * freeze)} droop={0.5 + 0.4 * freeze} lean={0.2} ph={0.6} />
                      <Fig t={t} x={1460} y={830} s={1.9} color={WOMAN} female dir={-1} ph={1.2} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 390, top: 180, width: 460, textAlign: 'center', fontFamily: SERIFB, fontSize: 52, color: C.dim, opacity: cards * (1 - P('409', 0, 0.3))}}>去年</div>
                  <div style={{position: 'absolute', left: 1070, top: 180, width: 460, textAlign: 'center', fontFamily: SERIFB, fontSize: 52, color: C.goldHi, opacity: cards * (1 - P('409', 0, 0.3))}}>今年</div>
                  {/* 409：行く店・着る服・話すこと → 10年前のまま */}
                  {items.map(([s2, p], i) => (
                    <div key={i} style={{position: 'absolute', left: 300 + i * 460, top: 400, width: 400, textAlign: 'center', opacity: p * (1 - P('410', 0, 0.3)), transform: `translateY(${(1 - out3(p)) * 30}px)`}}>
                      <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 64, color: C.ink, padding: '24px 40px', border: `2px solid ${ASH}`, borderRadius: 10, background: 'rgba(8,10,20,0.75)'}}>{s2}</span>
                    </div>
                  ))}
                  <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: stamp, transform: `scale(${1.4 - 0.4 * out3(stamp)}) rotate(-4deg)`}}>
                    <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 84, color: C.crimsonHi, padding: '10px 40px', border: `5px solid ${C.crimsonHi}`, borderRadius: 10}}>10年前のまま</span>
                  </div>
                  <Tag x={1460} y={300} o={P('410', 2.6)} text="もう止まっている" color={WOMAN} size={44} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 408：60歳〜90歳・3か月・2つのグループ ===== */}
          <Shot t={t} w={[S('411') - 0.3, S('412') - 0.15]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const sp = S('411');
              const split = ramp(t, sp + 2.9, sp + 3.9);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={480} x2={960} y2={900} stroke={C.goldHi} strokeWidth={4} strokeDasharray="12 10" opacity={split} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                    {Array.from({length: 12}, (_, i) => {
                      const col = i % 6, row = Math.floor(i / 6);
                      const left = col < 3;
                      const x = 660 + col * 120 + (row ? 60 : 0) + split * (left ? -230 : 230);
                      return <Fig key={i} t={t} x={x} y={780 + row * 80} s={0.95} color={PERSON} ph={i * 0.9} droop={0.25} o={P('411', 0.1 + i * 0.05, 0.4)} />;
                    })}
                  </svg>
                  <NumBox x={620} y={130} w={760} o={P('411', 0.1)} num={`${num(sp + 0.2, 60, 0.9)}〜${num(sp + 0.8, 90, 0.9)}`} unit="歳" label="60歳から90歳の人たち" size={130} />
                  <NumBox x={1330} y={130} w={420} o={P('411', 1.6)} num={num(sp + 1.7, 3, 0.7)} unit="か月間" label="期間" size={130} />
                  <Tag x={960} y={430} o={split} text="2つのグループ" color={C.goldHi} size={42} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 409〜410：片方は、キルトとデジタルカメラを一から習う。週に平均16時間以上 ===== */}
          <Shot t={t} w={[S('412') - 0.3, E('413') + 0.35]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const q = ramp(t, S('412') + 0.6, E('413'));
              const hrs = P('413', 0, 0.5);
              const hand = (t - S('413')) * 90;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={480} y={460} r={240} color={WARM2} t={t} o={0.7} />
                    <Quilt x={480} y={450} q={q} t={t} />
                    <Bust t={t} x={480} y={790} s={1.1} color={PERSON} />
                    <Aura x={1400} y={460} r={240} color={WARM2} t={t} o={0.7} ph={2} />
                    <Camera x={1400} y={440} s={1.1} t={t} />
                    <Bust t={t} x={1400} y={790} s={1.1} color={PERSON} ph={2} />
                    <g opacity={hrs} transform="translate(960,560)">
                      <circle r={190} fill="rgba(8,10,20,0.8)" stroke={C.goldHi} strokeWidth={4} opacity={0.8} />
                      {Array.from({length: 12}, (_, i) => {
                        const a = (i / 12) * Math.PI * 2;
                        return <line key={i} x1={Math.cos(a) * 196} y1={Math.sin(a) * 196} x2={Math.cos(a) * 212} y2={Math.sin(a) * 212} stroke="rgba(243,236,224,0.5)" strokeWidth={3} />;
                      })}
                      <circle cx={Math.sin((hand * Math.PI) / 180) * 190} cy={-Math.cos((hand * Math.PI) / 180) * 190} r={10} fill={C.goldHi} style={{filter: `drop-shadow(0 0 10px ${C.goldHi})`}} />
                    </g>
                  </svg>
                  <Tag x={960} y={40} o={P('412', 0.1)} text="片方は、一から習う" color={C.goldHi} size={42} w={520} />
                  <Tag x={480} y={170} o={P('412', 0.8)} text="キルト" color={WARM} size={40} w={300} />
                  <Tag x={1360} y={180} o={P('412', 1.8)} text="デジタルカメラの撮影" color={WARM} size={34} w={460} />
                  <div style={{position: 'absolute', left: 710, top: 440, width: 500, opacity: hrs}}>
                    <CountUp t={t} a={S('413') + 0.3} to={16} unit="時間以上" label="週に平均" size={140} dur={1.2} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 411：もう片方は、仲間と集まって頭を使わない活動／1人で簡単なパズル ===== */}
          <Shot t={t} w={[S('414') - 0.3, E('414') + 0.35]} enter="whipR" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const pz = ramp(t, S('414') + 2.4, E('414'));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', filter: 'saturate(0.55)'}}>
                    <line x1={960} y1={200} x2={960} y2={880} stroke="rgba(243,236,224,0.2)" strokeWidth={2} strokeDasharray="10 10" />
                    <ellipse cx={520} cy={720} rx={300} ry={60} fill="#2a2234" stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                    <Bust t={t} x={340} y={600} s={1.0} color={PERSON} />
                    <Bust t={t} x={520} y={570} s={1.0} color={ASH} ph={1.5} />
                    <Bust t={t} x={700} y={600} s={1.0} color={PERSON} ph={3} />
                    {[0, 1, 2].map((i) => <rect key={i} x={420 + i * 80} y={690} width={34} height={40} rx={6} fill="rgba(243,236,224,0.6)" />)}
                    {[0, 1, 2].map((i) => {
                      const q = ((t * 0.5 + i / 3) % 1);
                      return <text key={i} x={360 + i * 180} y={440 - q * 70} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.dim} opacity={(1 - q) * 0.9}>ははは</text>;
                    })}
                    <Bust t={t} x={1440} y={600} s={1.1} color={PERSON} ph={2} />
                    <rect x={1220} y={790} width={440} height={20} rx={6} fill="#3a2418" />
                    {[0, 1, 2, 3].map((i) => {
                      const tx = 1372 + (i % 2) * 70, ty = 694 + Math.floor(i / 2) * 48;
                      const p = cl(pz * 4 - i);
                      const sx = tx + (1 - p) * (i % 2 ? 160 : -160), sy = ty + (1 - p) * -20;
                      return <rect key={i} x={sx} y={sy} width={66} height={44} rx={6} fill={['#7fa6d8', '#e9dcc0', '#c45a72', C.gold][i]} opacity={0.9} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />;
                    })}
                  </svg>
                  <Tag x={960} y={40} o={P('414', 0)} text="もう片方は" color={ASH} fg={C.ink} size={42} w={360} />
                  <Tag x={520} y={190} o={P('414', 0.8)} text="頭を使わない活動" color={ASH} fg={C.ink} size={38} w={440} />
                  <Tag x={1440} y={190} o={P('414', 2.4)} text="1人で簡単なパズル" color={ASH} fg={C.ink} size={38} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 415〜417：3か月後、物覚えが良くなったのは新しいことを習ったグループだけ ===== */}
          <Shot t={t} w={[S('415') - 0.3, E('417') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const ga = ramp(t, S('415') + 1.4, S('415') + 3.4), gb = ramp(t, S('416') + 0.6, S('416') + 2.0);
              const BASE = 760, H = 460;
              const ha = 40 + (H - 40) * out3(ga) * 0.92, hb = 40 + 22 * gb;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={460} y1={BASE} x2={1480} y2={BASE} stroke="rgba(243,236,224,0.55)" strokeWidth={3} />
                    <line x1={460} y1={BASE} x2={460} y2={BASE - H - 40} stroke="rgba(243,236,224,0.55)" strokeWidth={3} />
                    <Aura x={720} y={BASE - ha / 2} r={160} color={C.goldHi} t={t} o={ga} />
                    <rect x={640} y={BASE - ha} width={160} height={ha} rx={12} fill={C.goldHi} opacity={0.9} style={{filter: `drop-shadow(0 0 18px ${C.gold})`}} />
                    {ga > 0.6 && <path d={`M720,${BASE - ha - 90} l-40,46 h26 v40 h28 v-40 h26 Z`} fill={C.goldHi} opacity={cl((ga - 0.6) * 3)} transform={`translate(0,${Math.sin(t * 4) * 6})`} />}
                    <rect x={1160} y={BASE - hb} width={160} height={hb} rx={12} fill={ASH} opacity={0.3 + 0.6 * P('416', 0, 0.4)} />
                  </svg>
                  <div style={{position: 'absolute', left: 476, top: 210, fontFamily: SANS, fontSize: 34, color: C.dim, letterSpacing: 4}}>物覚えの伸び</div>
                  <Tag x={960} y={40} o={P('415', 0, 0.5)} text="3か月後" color={C.goldHi} size={48} w={360} />
                  <Tag x={720} y={790} o={P('415', 1.0)} text="新しいことを習った" color={C.goldHi} size={36} w={460} />
                  <Tag x={1240} y={790} o={P('416', 0)} text="仲間と楽しく過ごしただけ" color={ASH} fg={C.ink} size={34} w={520} />
                  <Tag x={1240} y={520} o={P('416', 2.0)} text="ほとんど変わらない" color={ASH} fg={C.ink} size={34} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 415〜417：脳の奥の、ドーパミンを作る領域 ===== */}
          <Shot t={t} w={[S('418') - 0.3, E('420') + 0.35]} enter="iris" exit="whipL" cam={[1.0, 1.08, 0, -20]}>
            {(() => {
              const draw = P('418', 0.3, 1.6), spot = P('419', 0.8, 0.5), dop = P('420', 0.1, 0.6);
              const qm = P('418', 0, 0.3) * (1 - P('419', 0, 0.5));
              const BX = 900, BY = 460, BS = 1.25;
              const sx = BX + 10 * BS, sy = BY + 100 * BS;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Brain t={t} x={BX} y={BY} s={BS} draw={draw} spot={spot} />
                    {dop > 0 && Array.from({length: 14}, (_, i) => {
                      const q = ((t - S('420')) * 0.5 + i / 14) % 1;
                      const an = (i / 14) * Math.PI * 2 + i;
                      const r = 30 + q * 300;
                      return <circle key={i} cx={sx + Math.cos(an) * r} cy={sy + Math.sin(an) * r * 0.7 - q * 80} r={7 * (1 - q) + 3} fill={C.goldHi} opacity={dop * (1 - q)} style={{filter: `drop-shadow(0 0 8px ${C.goldHi})`}} />;
                    })}
                    {spot > 0 && <path d={`M${sx + 30},${sy + 10} L${1250},${700}`} stroke={C.goldHi} strokeWidth={3} opacity={spot} strokeDasharray="8 8" />}
                  </svg>
                  <div style={{position: 'absolute', left: 260, top: 160, fontFamily: SERIF, fontSize: 260, color: C.goldHi, opacity: qm, textShadow: `0 0 40px ${C.gold}`, transform: `rotate(${Math.sin(t * 2) * 6}deg)`}}>？</div>
                  <Tag x={1450} y={680} o={spot} text="ドーパミンを作る領域" color={C.goldHi} size={38} w={500} />
                  <Tag x={420} y={420} o={dop} text="やる気" color={C.key} size={48} w={300} />
                  <Tag x={420} y={540} o={P('420', 1.2, 0.5)} text="快感" color={C.key} size={48} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 418〜419：珍しいもの・怖いものより「初めて見るもの」に強く反応／ほかのものまで覚えやすく ===== */}
          <Shot t={t} w={[S('421') - 0.3, E('422') + 0.4]} enter="whipR" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const sp = S('421');
              const a0 = sp + 2.2, a1 = sp + 2.9, a2 = sp + 3.7;
              const k2 = ramp(t, a2 + 0.3, a2 + 0.9);
              const hit = (a: number) => (t > a + 0.4 ? Math.exp(-(t - a - 0.4) * 2.2) : 0);
              const spot = 0.25 + 0.3 * Math.max(hit(a0), hit(a1)) + 0.75 * k2;
              const sh = P('422', 0, 0.5);
              const BX = 540, BY = 470, BS = 0.95, sx = BX + 10 * BS, sy = BY + 100 * BS;
              const lit = (i: number) => ramp(t, S('422') + 1.6 + i * 0.4, S('422') + 2.0 + i * 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Brain t={t} x={BX} y={BY} s={BS} spot={spot} />
                    {[a0, a1, a2].map((a, i) => {
                      if (t < a + 0.2) return null;
                      const q = ((t - a - 0.2) * 0.9) % 1;
                      const cy = 310 + i * 180;
                      const big = i === 2 ? 1 : 0.4;
                      return (
                        <g key={i} opacity={(i < 2 ? 1 - sh : 1)}>
                          <path d={`M1110,${cy + 60} Q900,${(cy + 60 + sy) / 2} ${sx + 40},${sy}`} fill="none" stroke={i === 2 ? C.goldHi : 'rgba(243,236,224,0.35)'} strokeWidth={i === 2 ? 5 : 3} strokeDasharray="10 10" strokeDashoffset={t * 40} />
                          <circle cx={sx} cy={sy} r={30 + q * 160 * big} fill="none" stroke={i === 2 ? C.goldHi : 'rgba(243,236,224,0.5)'} strokeWidth={4} opacity={(1 - q) * (i === 2 ? 0.9 : 0.4)} />
                        </g>
                      );
                    })}
                    {/* 419：その場で見たほかのもの */}
                    <g opacity={sh}>
                      {[0, 1, 2].map((i) => {
                        const cx = 1180 + i * 170, cy = 560;
                        const l = lit(i);
                        const col = l > 0.5 ? C.goldHi : 'rgba(243,236,224,0.5)';
                        return (
                          <g key={i} transform={`translate(${cx},${cy})`}>
                            <rect x={-60} y={-60} width={120} height={120} rx={14} fill="rgba(20,18,34,0.85)" stroke={col} strokeWidth={3} style={l > 0.5 ? {filter: `drop-shadow(0 0 14px ${C.goldHi})`} : undefined} />
                            {i === 0 && <g stroke={col} strokeWidth={5} fill="none"><circle cx={-14} cy={0} r={16} /><path d="M2,0 L36,0 M26,0 L26,14 M34,0 L34,10" /></g>}
                            {i === 1 && <g stroke={col} strokeWidth={5} fill="none"><path d="M-24,-24 L24,-24 L18,30 L-18,30 Z" /><path d="M24,-12 Q40,-8 24,10" /></g>}
                            {i === 2 && <g stroke={col} strokeWidth={5} fill="none"><path d="M0,-26 L-34,-18 L-34,28 L0,20 L34,28 L34,-18 Z M0,-26 L0,20" /></g>}
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                  <Card x={1320} y={250} p={ramp(t, a0 - 0.3, a0 + 0.2)} o={1 - sh} text="珍しいもの" icon={<path d="M0,-30 L24,-6 L0,30 L-24,-6 Z M-24,-6 L24,-6" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />} />
                  <Card x={1320} y={430} p={ramp(t, a1 - 0.3, a1 + 0.2)} o={1 - sh} text="怖いもの" icon={<path d="M6,-32 L-14,4 L2,4 L-8,32 L16,-8 L0,-8 Z" fill={C.ink} />} />
                  <Card x={1320} y={610 - 360 * sh} p={ramp(t, a2 - 0.3, a2 + 0.2)} on={k2} text="初めて見るもの" icon={<g fill={C.goldHi}>{[0, 1, 2, 3].map((i) => <path key={i} d="M0,-30 L6,-6 L30,0 L6,6 L0,30 L-6,6 L-30,0 L-6,-6 Z" transform={`rotate(${i * 22 + t * 30}) scale(${i ? 0.4 : 1})`} opacity={i ? 0.5 : 1} />)}</g>} />
                  <Tag x={540} y={130} o={k2 * (1 - sh)} text="強く反応" color={C.goldHi} size={50} w={360} />
                  <Tag x={1350} y={680} o={lit(0)} text="ほかのものまで覚えやすく" color={C.goldHi} size={36} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 420〜421：初めての体験 → ドーパミン → 頭が動く／居心地のいい場所の男には出番がない ===== */}
          <Shot t={t} w={[S('423') - 0.3, E('424') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const chain = 1 - P('424', -0.2, 0.5), dome = P('424', 0, 0.6);
              const nodes: [number, string, number][] = [[420, '初めての体験', P('423', 0.2)], [960, 'ドーパミン', P('423', 1.5)], [1500, '頭が動く', P('423', 2.7)]];
              const g = ramp(t, S('424') + 0.6, E('424'));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={chain}>
                      {[0, 1].map((i) => (
                        <path key={i} d={`M${nodes[i][0] + 130},460 L${nodes[i + 1][0] - 130},460`} stroke={C.goldHi} strokeWidth={8} strokeDasharray="20 14" strokeDashoffset={-t * 80} opacity={nodes[i + 1][2]} strokeLinecap="round" />
                      ))}
                      {nodes.map(([x, , p], i) => (
                        <g key={i} opacity={p} transform={`translate(${x},460) scale(${0.7 + 0.3 * out3(p)})`}>
                          <circle r={120} fill="rgba(40,30,20,0.85)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${14 + 8 * Math.sin(t * 3 + i)}px ${C.gold})`}} />
                        </g>
                      ))}
                    </g>
                    <g opacity={dome}>
                      <Dome x={960} y={830} rx={440} ry={420} t={t} gray={0.8} />
                      <Fig t={t * 0.4} x={960} y={830} s={2.1} color={mixc('#cfd8ea', ASH, 0.5 + 0.5 * g)} droop={0.6} lean={0.3} />
                    </g>
                  </svg>
                  {nodes.map(([x, s2, p], i) => (
                    <div key={i} style={{position: 'absolute', left: x - 120, top: 430, width: 240, textAlign: 'center', fontFamily: SERIFB, fontSize: i === 0 ? 36 : 40, color: i === 1 ? C.goldHi : C.ink, opacity: p * chain, whiteSpace: 'nowrap'}}>{s2}</div>
                  ))}
                  <Tag x={960} y={230} o={dome} text="ドーパミンの出番がない" color={ASH} fg={C.ink} size={42} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 425〜428（v3.9 追加）：停滞した男は顔で分かる（目に力がない・表情が動かない）／イケおじは何かを一から習い、目が生きている／女性は「止まっていない感じ」に惹かれる ===== */}
          <Shot t={t} w={[S('425') - 0.3, E('428') + 0.35]} enter="whipR" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const left = P('425', 0, 0.5), dull = P('426', 0, 0.6);
              const right = P('427', 0, 0.5), learn = P('427', 1.6, 0.5), alive = K('427', '目が生きている', 0.2, 0.5);
              const pull = P('428', 0.2, 1.4);
              const blink = (ph: number) => (Math.sin(t * 2.2 + ph) > 0.97 ? 0.15 : 1);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {/* 左：停滞した男の顔 */}
                    <g opacity={left}>
                      <circle cx={560} cy={480} r={210} fill={mixc('#8a8f9e', '#5c6170', dull)} />
                      <ellipse cx={490} cy={470} rx={22} ry={8 + 4 * (1 - dull)} fill="#2a2c36" />
                      <ellipse cx={630} cy={470} rx={22} ry={8 + 4 * (1 - dull)} fill="#2a2c36" />
                      <line x1={500} y1={580} x2={620} y2={580} stroke="#2a2c36" strokeWidth={8} strokeLinecap="round" />
                      <rect x={300} y={700} width={520} height={170} rx={30} fill={mixc('#6d7282', ASH, dull)} />
                    </g>
                    {/* 右：イケおじの顔。まばたき・目の光・学びのしるし */}
                    <g opacity={right}>
                      <circle cx={1360} cy={480} r={210} fill="#d8a77c" />
                      <Aura x={1360} y={480} r={260} color={WARM2} t={t} o={0.3 + 0.5 * alive} />
                      <ellipse cx={1290} cy={465} rx={24} ry={18 * blink(0)} fill="#2a1a16" />
                      <ellipse cx={1430} cy={465} rx={24} ry={18 * blink(0)} fill="#2a1a16" />
                      <circle cx={1298} cy={458} r={6} fill="#fff" opacity={alive} />
                      <circle cx={1438} cy={458} r={6} fill="#fff" opacity={alive} />
                      <path d={`M1300,570 Q1360,${600 + 10 * Math.sin(t * 2)} 1420,570`} fill="none" stroke="#2a1a16" strokeWidth={8} strokeLinecap="round" />
                      <rect x={1100} y={700} width={520} height={170} rx={30} fill={MAN} />
                      <g opacity={learn} transform={`translate(1640,${300 + Math.sin(t * 2) * 8})`}>
                        <rect x={-70} y={-50} width={140} height={100} rx={14} fill="none" stroke={C.goldHi} strokeWidth={6} />
                        <circle r={30} fill="none" stroke={C.goldHi} strokeWidth={6} />
                      </g>
                    </g>
                    {/* 428：女性たちが右へ惹かれる */}
                    {[0, 1, 2].map((i) => (
                      <Fig key={i} t={t} x={760 + i * 140 + 260 * pull} y={980} s={1.05} color={WOMAN} female walk={pull > 0 && pull < 1 ? 0.8 : 0} ph={i * 1.3} o={P('428', 0, 0.4)} />
                    ))}
                    {[0, 1, 2].map((i) => { const q = ((t * 0.5 + i / 3) % 1); return <Heart key={i} x={1250 + i * 80} y={300 - q * 120} s={0.6} o={pull * (1 - q)} color={C.crimsonHi} />; })}
                  </svg>
                  <Tag x={560} y={120} o={left} text="停滞した男" color={ASH} fg={C.ink} size={44} w={420} />
                  <Tag x={560} y={900} o={dull * (1 - P('428', 0, 0.4))} text="目に力がない・表情が動かない" color={ASH} fg={C.ink} size={34} w={600} />
                  <Tag x={1360} y={120} o={right} text="イケおじ" color={C.goldHi} size={44} w={360} />
                  <Tag x={1360} y={900} o={learn * (1 - P('428', 0, 0.4))} text="50代でも一から習う" color={C.goldHi} size={34} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 422〜424：カップルの実験。初めてやる少し刺激的な課題を、たった7分 ===== */}
          <Shot t={t} w={[S('429') - 0.3, E('431') + 0.3]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const go = ramp(t, S('430') + 0.4, E('431') + 0.3);
              const cx = 420 + 640 * go;
              const tm = P('431', -0.2, 0.4);
              const ring = ramp(t, S('431'), S('431') + 1.0);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={120} y1={830} x2={1800} y2={830} stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
                    {[700, 960, 1220].map((x, i) => {
                      const on = P('430', 0.3 + i * 0.3);
                      return (
                        <g key={i} opacity={on}>
                          <path d={`M${x - 90},830 L${x - 90},640 Q${x},560 ${x + 90},640 L${x + 90},830`} fill="none" stroke={WARM2} strokeWidth={8} style={{filter: `drop-shadow(0 0 ${10 + 6 * Math.sin(t * 3 + i)}px ${WARM2})`}} />
                          <rect x={x - 50} y={780} width={100} height={16} rx={6} fill={WARM} opacity={0.6} />
                        </g>
                      );
                    })}
                    <Aura x={cx + 50} y={600} r={200} color={WARM2} t={t} o={0.4 + 0.6 * P('429', 0.5)} />
                    <Fig t={t} x={cx} y={830} s={1.7} color={MAN} walk={go > 0 && go < 1 ? 1 : 0.15} ph={0.3} />
                    <Fig t={t} x={cx + 110} y={830} s={1.6} color={WOMAN} female walk={go > 0 && go < 1 ? 1 : 0.15} ph={0.5} />
                    <g opacity={tm} transform="translate(1460,400)">
                      <circle r={140} fill="rgba(8,10,20,0.85)" stroke="rgba(243,236,224,0.35)" strokeWidth={14} />
                      <circle r={140} fill="none" stroke={C.goldHi} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90)" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 1460 - 140, top: 330, width: 280, textAlign: 'center', opacity: tm, fontFamily: SERIF, color: C.ink}}>
                    <span style={{fontSize: 120, color: C.goldHi}}>{num(S('431'), 7, 0.9)}</span><span style={{fontSize: 50}}>分</span>
                  </div>
                  <Tag x={1460} y={190} o={tm} text="たった" color={C.goldHi} size={36} w={240} />
                  <Tag x={760} y={40} o={P('429', 0) * (1 - P('430', 0, 0.3))} text="女性との関係にも" color={WOMAN} size={44} w={500} />
                  <Tag x={760} y={40} o={P('430', 0.1)} text="初めてやる、少し刺激的な課題" color={WARM} size={40} w={680} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 425〜426：いつもどおりの簡単な課題より、2人の関係の満足度が上がる ===== */}
          <Shot t={t} w={[S('432') - 0.3, E('433') + 0.4]} enter="whipR" exit="blur" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const up = ramp(t, S('432') + 2.0, S('432') + 3.6);
              const blk = (t * 0.8) % 1;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={240} x2={960} y2={880} stroke="rgba(243,236,224,0.2)" strokeWidth={2} strokeDasharray="10 10" />
                    <g style={{filter: 'saturate(0.4)'}}>
                      <Fig t={t * 0.6} x={380} y={830} s={1.5} color={MAN} ph={1} />
                      <Fig t={t * 0.6} x={600} y={830} s={1.45} color={WOMAN} female dir={-1} ph={2} />
                      {[0, 1, 2].map((i) => <rect key={i} x={460} y={790 - i * 36 - (i === 2 ? (1 - blk) * 20 : 0)} width={60} height={32} rx={4} fill="rgba(200,204,216,0.5)" />)}
                    </g>
                    <Aura x={1420} y={600} r={240} color={WARM2} t={t} o={0.5 + 0.5 * up} />
                    <path d="M1300,830 L1300,600 Q1420,520 1540,600 L1540,830" fill="none" stroke={WARM2} strokeWidth={7} opacity={0.6} />
                    <Fig t={t} x={1340} y={830} s={1.5} color={MAN} ph={0.3} reach={0.3} />
                    <Fig t={t} x={1500} y={830} s={1.45} color={WOMAN} female dir={-1} ph={0.6} reach={0.3} />
                    {Array.from({length: 4}, (_, i) => {
                      const q = ((t * 0.5 + i / 4) % 1);
                      return <Heart key={i} x={1380 + i * 40} y={460 - q * 200} s={0.7 + 0.3 * up} o={up * (1 - q)} color={C.crimsonHi} />;
                    })}
                    <Meter x={850} y={720} h={360} v={0.32} color={ASH} />
                    <Meter x={1070} y={720} h={360} v={0.32 + 0.5 * out3(up)} color={C.goldHi} />
                    {up > 0.7 && <path d={`M1070,${300 - Math.sin(t * 4) * 6} l-30,36 h20 v30 h20 v-30 h20 Z`} fill={C.goldHi} opacity={cl((up - 0.7) * 3)} />}
                  </svg>
                  <div style={{position: 'absolute', left: 760, top: 740, width: 400, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 4}}>関係の満足度</div>
                  <Tag x={480} y={150} o={P('432', 0.4)} text="いつもどおりの簡単な課題" color={ASH} fg={C.ink} size={34} w={520} />
                  <Tag x={1420} y={150} o={P('432', 0)} text="初めての課題" color={WARM} size={38} w={400} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 427〜429：数字では測れない話。居心地のいい場所の男は、昔の話だけになる ===== */}
          <Shot t={t} w={[S('434') - 0.3, E('436') + 0.4]} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const nf = 1 - P('435', -0.4, 0.5);
              const blow = ramp(t, S('434') + 0.8, E('434'));
              const bar = P('435', -0.2, 0.6);
              const g = ramp(t, S('435'), E('435') + 1);
              const NUMS: [string, number, number][] = [['60', 420, 300], ['90', 700, 220], ['3', 1000, 320], ['16', 1260, 240], ['7', 1500, 360]];
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: nf}}>
                    {NUMS.map(([n, x, y], i) => (
                      <div key={i} style={{position: 'absolute', left: x - 100 + blow * (i - 2) * 60, top: y - blow * 140 - i * 10 * blow, width: 200, textAlign: 'center', fontFamily: SERIF, fontSize: 160, color: C.goldHi, opacity: 0.5 * (1 - blow), filter: `blur(${blow * 14}px)`}}>{n}</div>
                    ))}
                    <Tag x={960} y={560} o={P('434', 0.3) * nf} text="数字では測れない話" color={C.goldHi} size={52} w={600} />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: bar}}>
                    <Dome x={720} y={840} rx={480} ry={460} t={t} gray={0.5 + 0.4 * g} />
                    <rect x={300} y={760} width={840} height={28} rx={6} fill="#3a2418" stroke="rgba(255,180,90,0.4)" strokeWidth={2} />
                    <Lantern x={360} y={500} s={0.8} t={t} />
                    <Bust t={t * 0.6} x={700} y={660} s={1.7} color={mixc('#cfd8ea', ASH, g)} bow={0.3} />
                    <Glass x={880} y={760} s={1.1} />
                  </svg>
                  <Say x={1270} y={170} p={P('435', 1.0, 0.4) * bar} lines={['……']} size={46} tail="l" />
                  <Say x={1380} y={350} p={P('435', 2.0, 0.4) * bar} lines={['……']} size={46} tail="l" />
                  <Say x={1260} y={530} p={P('435', 3.0, 0.4) * bar} lines={['……']} size={46} tail="l" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 430〜431：デートでも毎回同じ店・同じコース・同じ話。女性は離れていく ===== */}
          <Shot t={t} w={[S('437') - 0.3, E('438') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const away = ramp(t, S('438') + 1.0, E('438') + 0.4);
              const turn = t > S('438') + 0.8;
              return (
                <>
                  {[440, 900, 1360].map((x, i) => {
                    const p = P('437', 0.1 + i * 0.7, 0.4);
                    return p <= 0 ? null : (
                      <div key={i} style={{position: 'absolute', left: x - 190, top: 120, width: 380, height: 300, opacity: cl(p * 1.5), transform: `translateY(${(1 - out3(p)) * -40}px) rotate(${(i - 1) * 2}deg)`, borderRadius: 16,
                        background: 'linear-gradient(160deg, rgba(34,32,48,0.94), rgba(10,10,18,0.94))', border: '2px solid rgba(125,132,153,0.7)', filter: `saturate(${0.5})`}}>
                        <svg width={380} height={300} style={{position: 'absolute'}}>
                          <Lantern x={80} y={110} s={0.7} t={t} />
                          <text x={240} y={90} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill={C.ink}>いつもの店</text>
                          <text x={240} y={146} textAnchor="middle" fontFamily={SERIFB} fontSize={30} fill={C.dim}>同じコース</text>
                          <rect x={60} y={200} width={260} height={66} rx={30} fill="rgba(243,236,224,0.1)" stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
                          <text x={190} y={244} textAnchor="middle" fontFamily={SERIFB} fontSize={30} fill={C.ink}>……</text>
                        </svg>
                      </div>
                    );
                  })}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={200} y1={860} x2={1720} y2={860} stroke="rgba(243,236,224,0.2)" strokeWidth={2} />
                    <Fig t={t * 0.6} x={800} y={860} s={1.6} color={mixc('#cfd8ea', ASH, away)} droop={0.5 * away} ph={0.3} />
                    <g opacity={1 - 0.8 * away}>
                      <Fig t={t} x={1060 + 620 * away} y={860} s={1.55} color={WOMAN} female dir={turn ? 1 : -1} walk={turn ? 1 : 0} ph={1.2} />
                      <Heart x={1060 + 620 * away} y={500} s={1.3} color={WOMAN} outline o={P('438', 0, 0.4) * (0.5 + 0.5 * Math.sin(t * 5))} />
                    </g>
                  </svg>
                  <Tag x={960} y={480} o={P('438', 0.4)} text="何も新しいことが起きない" color={ASH} fg={C.ink} size={40} w={580} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 432〜435：50代で初心者になれる男は強い（料理教室・ジムで20代のトレーナー・キャンプや写真） ===== */}
          <Shot t={t} w={[S('439') - 0.3, E('442') + 0.35]} enter="iris" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const panels = [S('440'), S('441'), S('442')];
              const cur = panels.reduce((k, a, i) => (t >= a - 0.15 ? i : k), -1);
              const pnl = (i: number, label: string, sub: string, body: React.ReactNode) => {
                const p = ramp(t, panels[i] - 0.3, panels[i] + 0.2), on = cur === i ? 1 : 0;
                const x = 800 + i * 330;
                if (p <= 0) {
                  const ph0 = P('439', 0.5 + i * 0.25, 0.4);
                  return ph0 <= 0 ? null : (
                    <div key={i} style={{position: 'absolute', left: x - 150, top: 300, width: 300, height: 440, opacity: ph0 * 0.7, borderRadius: 18, border: '2px dashed rgba(255,207,154,0.5)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 120, color: 'rgba(255,207,154,0.45)'}}>？</div>
                  );
                }
                return (
                  <div key={i} style={{position: 'absolute', left: x - 150, top: 300, width: 300, height: 440, opacity: cl(p * 1.5), transform: `translateY(${(1 - out3(p)) * 60}px) scale(${1 + 0.04 * on})`, borderRadius: 18,
                    background: 'linear-gradient(170deg, rgba(60,40,24,0.92), rgba(12,10,8,0.92))', border: `2px solid ${on ? C.goldHi : 'rgba(217,179,106,0.35)'}`, boxShadow: on ? '0 0 36px rgba(255,190,90,0.45)' : undefined, overflow: 'hidden'}}>
                    <svg width={300} height={330} style={{position: 'absolute'}}>{body}</svg>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 326, textAlign: 'center', fontFamily: SERIFB, fontSize: 36, color: C.ink, whiteSpace: 'nowrap'}}>{label}</div>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 378, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.gold, whiteSpace: 'nowrap'}}>{sub}</div>
                  </div>
                );
              };
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={340} y={600} r={240} color={WARM2} t={t} />
                    <Fig t={t} x={340} y={840} s={2.0} color={mixc('#cfd8ea', WARM, 0.5)} ph={0.6} lean={-0.08} />
                    <Wakaba x={346} y={840 - 112 * 2} s={0.9 + 0.1 * P('439', 0.6, 0.3)} o={P('439', 0.6, 0.4)} />
                  </svg>
                  <Tag x={360} y={150} o={P('439', 0.2)} text="50代で、初心者になれる男" color={WARM} size={38} w={560} />
                  {pnl(0, '料理教室', '通い始める', (
                    <g>
                      <rect x={20} y={236} width={260} height={18} rx={4} fill="#5a4030" />
                      <Fig t={t} x={100} y={236} s={0.85} color={WARM} ph={0.3} reach={0.5} />
                      <rect x={84} y={236 - 125 * 0.85} width={34} height={70} rx={6} fill="#f3ece0" opacity={0.8} />
                      <ellipse cx={200} cy={224} rx={48} ry={12} fill="#2a2d3a" stroke="rgba(243,236,224,0.7)" strokeWidth={3} />
                      <line x1={248} y1={224} x2={290} y2={214} stroke="rgba(243,236,224,0.7)" strokeWidth={6} strokeLinecap="round" />
                      {[0, 1, 2].map((k) => <path key={k} d={`M${180 + k * 20},${200 - ((t * 30 + k * 12) % 40)} q8,-12 0,-24 q-8,-12 0,-24`} fill="none" stroke="rgba(243,236,224,0.5)" strokeWidth={3} opacity={1 - ((t * 30 + k * 12) % 40) / 40} />)}
                    </g>
                  ))}
                  {pnl(1, 'ジム', '20代のトレーナー', (
                    <g>
                      <Fig t={t} x={110} y={270} s={0.85} color={WARM} ph={0.1} reach={1.0} />
                      <line x1={40} y1={270 - 215 * 0.85} x2={180} y2={270 - 215 * 0.85} stroke="rgba(243,236,224,0.85)" strokeWidth={6} />
                      {[44, 176].map((x) => <rect key={x} x={x - 9} y={270 - 215 * 0.85 - 28} width={18} height={56} rx={4} fill="#5d6273" stroke="rgba(243,236,224,0.7)" strokeWidth={2} />)}
                      <Fig t={t} x={230} y={270} s={0.9} color={YOUNG} dir={-1} ph={1.6} reach={0.4 + 0.2 * Math.sin(t * 2)} />
                    </g>
                  ))}
                  {pnl(2, 'キャンプ・写真', '一から教わる', (
                    <g>
                      <path d="M30,250 L100,140 L170,250 Z" fill="#3e5a4a" stroke="rgba(243,236,224,0.6)" strokeWidth={3} />
                      <path d="M100,140 L84,250 L116,250 Z" fill="#1c2a22" />
                      <Fire x={220} y={250} s={0.9} t={t} />
                      <Camera x={210} y={90} s={0.3} t={t} />
                      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={30 + k * 60} cy={40 + (k % 2) * 16} r={2.5} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + k)} />)}
                    </g>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 436〜438：年下に「教えて」と言える。経験の厚みがあるのに、偉そうにしない ===== */}
          <Shot t={t} w={[S('443') - 0.3, E('445') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const rings = P('444', 0, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[0, 1, 2, 3].map((i) => (
                      <ellipse key={i} cx={640} cy={600} rx={150 + i * 50} ry={230 + i * 40} fill="none" stroke={C.goldHi} strokeWidth={4 - i * 0.6} opacity={rings * (0.6 - i * 0.12) * (0.8 + 0.2 * Math.sin(t * 2 + i))} />
                    ))}
                    <Aura x={640} y={600} r={220} color={WARM2} t={t} />
                    <Fig t={t} x={640} y={850} s={2.1} color={mixc('#cfd8ea', WARM, 0.6)} ph={0.3} lean={0.12} />
                    <Fig t={t} x={1120} y={850} s={2.0} color={YOUNG} dir={-1} ph={1.4} reach={0.5 * P('445', 0.6)} />
                    <Fig t={t} x={1530} y={850} s={1.6} color={WOMAN} female dir={-1} ph={2.2} />
                    <Heart x={1530} y={470} s={1.1 + 0.1 * Math.sin(t * 4)} color={C.crimsonHi} o={0.4 + 0.6 * P('444', 0.4)} />
                  </svg>
                  <Tag x={640} y={110} o={P('444', 0)} text="経験の厚み" color={C.goldHi} size={42} w={380} />
                  <Tag x={1120} y={110} o={P('444', 0.9)} text="偉そうにしない" color={WARM} size={42} w={420} />
                  <Say x={880} y={240} p={P('445', 0.2, 0.4)} lines={['「教えて」']} size={42} tail="l" gold />
                </>
              );
            })()}
          </Shot>

          {/* ===== 439〜441：その男と一緒だと、女性にも新しい体験が起きる（初めて行く店・初めて見る景色） ===== */}
          <Shot t={t} w={[S('446') - 0.3, E('448') + 0.35]} enter="whipR" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const pan = 1400 * ramp(t, S('446') + 0.3, E('448'));
              const heart = P('448', 0.5, 0.6);
              const sun = ramp(t, S('447') + 0.8, E('448'));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(${-pan},0)`}>
                      {/* 初めて行く店 */}
                      <g transform="translate(1700,830)">
                        <rect x={-200} y={-360} width={400} height={360} fill="#2a1e18" stroke="rgba(255,200,130,0.6)" strokeWidth={3} />
                        <path d="M-230,-360 L230,-360 L200,-420 L-200,-420 Z" fill="#3a2a20" stroke="rgba(255,200,130,0.6)" strokeWidth={3} />
                        <rect x={-150} y={-300} width={300} height={170} rx={8} fill={WARM} opacity={0.75 + 0.1 * Math.sin(t * 3)} style={{filter: `drop-shadow(0 0 30px ${WARM2})`}} />
                        {[0, 1, 2].map((i) => <rect key={i} x={-150 + i * 104} y={-110} width={92} height={110} fill={['#7a2030', '#2a3a5a', '#7a2030'][i]} opacity={0.9} />)}
                        {[-260, 260].map((x) => <Lantern key={x} x={x} y={-280} s={0.6} t={t} text="新" col="#e0a040" />)}
                      </g>
                      {/* 初めて見る景色 */}
                      <g>
                        <circle cx={2500} cy={560 - 160 * sun} r={80} fill={WARM} opacity={0.9} style={{filter: `drop-shadow(0 0 50px ${WARM2})`}} />
                        <ellipse cx={2500} cy={600} rx={700} ry={260} fill={WARM2} opacity={0.15 + 0.15 * sun} style={{filter: 'blur(50px)'}} />
                        <path d="M1950,830 L2200,520 L2380,700 L2560,440 L2800,760 L2950,600 L3250,830 Z" fill="#2a3150" stroke="rgba(255,207,154,0.5)" strokeWidth={3} />
                        <path d="M2560,440 L2510,500 L2560,490 L2600,510 Z" fill="#f3ece0" opacity={0.8} />
                      </g>
                    </g>
                    <line x1={0} y1={830} x2={1920} y2={830} stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
                    <Aura x={790} y={620} r={200} color={WARM2} t={t} o={0.5 + 0.5 * heart} />
                    <Fig t={t} x={740} y={830} s={1.7} color={mixc('#cfd8ea', WARM, 0.6)} walk={0.9} ph={0.3} />
                    <Fig t={t} x={850} y={830} s={1.6} color={WOMAN} female walk={0.9} ph={0.5} lean={-0.1 * heart} />
                    {Array.from({length: 3}, (_, i) => {
                      const q = ((t * 0.6 + i / 3) % 1);
                      return <Heart key={i} x={850 + i * 24} y={480 - q * 160} s={0.7 + 0.4 * heart} o={heart * (1 - q)} />;
                    })}
                  </svg>
                  <Tag x={960} y={40} o={P('446', 0.2) * (1 - P('447', -0.2, 0.3))} text="女性にも新しい体験" color={WOMAN} size={42} w={520} />
                  <Tag x={1300} y={160} o={P('447', 0) * (1 - P('447', 1.0, 0.3))} text="初めて行く店" color={WARM} size={44} w={420} />
                  <Tag x={1300} y={160} o={P('447', 1.1) * (1 - P('448', 0.2, 0.3))} text="初めて見る景色" color={WARM} size={44} w={460} />
                  <Tag x={960} y={40} o={P('448', 0.4)} text="新しい場所に連れ出してくれる男" color={WARM} size={40} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 442〜443：居心地のいい場所から一歩出た男だけが（10年後ミラー k=0.65） ===== */}
          <Shot t={t} w={[S('449') - 0.3, E('450') + 0.7]} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const k = keyed(t, [[S('449'), 0.4], [E('449'), 0.65]]);
              const gap = 120 + 260 * k, lx = 960 - gap * 0.62, rx = 960 + gap * 0.62;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={lx - 220} cy={420} rx={360} ry={260} fill={WARM2} opacity={0.2} style={{filter: 'blur(50px)'}} />
                    <circle cx={lx - 300} cy={360} r={60} fill={WARM} opacity={0.6} style={{filter: 'blur(4px)'}} />
                    <Dome x={rx + 160} y={800} rx={300} ry={340} t={t} gray={0.9} o={0.8} />
                    <MirrorPair t={t} k={k} x={960} y={780} s={1.6} />
                    <Fig t={t} x={lx - 140} y={790} s={1.45} color={WOMAN} female walk={0.6} ph={0.8} />
                    <Heart x={lx - 140} y={480} s={0.9} o={0.5 + 0.3 * Math.sin(t * 4)} />
                  </svg>
                  <Tag x={960} y={40} o={P('449', 0.2)} text="一歩出た男だけが" color={C.goldHi} size={44} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== c5：第5章の扉 ===== */}
          <ChapterCard t={t} a={S('c5') - 0.3} b={E('c5') + 0.3} no="第5章　分かれ道④" num="5" title={['毎週会う人が、', 'あなたの10年後を決める']} color={WARM2} />
          <SplitLight t={t} a={S('c5') - 0.3} b={E('c5') + 0.3} at={S('c5') + 0.35} />

          {/* ===== 501：誰と一緒にいるか（男のまわりを人が回る） ===== */}
          <Shot t={t} w={[S('501') - 0.3, S('502') - 0.1]} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const ppl = Array.from({length: 6}, (_, i) => {
                const a = (i / 6) * Math.PI * 2 + t * 0.25;
                return {x: 960 + Math.cos(a) * 560, y: 800 + Math.sin(a) * 90, z: Math.sin(a), i};
              }).sort((a, b) => a.z - b.z);
              const cols = [WARM, ASH, WARM2, PERSON, ASH2, WOMAN];
              const back = ppl.filter((p) => p.z < 0), front = ppl.filter((p) => p.z >= 0);
              const draw = (p: {x: number; y: number; z: number; i: number}) => <Fig key={p.i} t={t} x={p.x} y={p.y} s={1.2 + 0.15 * p.z} color={cols[p.i]} female={p.i === 5} ph={p.i} walk={0.4} o={0.6 + 0.4 * (p.z + 1) / 2} />;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={800} rx={560} ry={90} fill="none" stroke="rgba(217,179,106,0.35)" strokeWidth={3} strokeDasharray="12 10" />
                    {back.map(draw)}
                    <Aura x={960} y={620} r={200} color={C.goldHi} t={t} />
                    <Fig t={t} x={960} y={820} s={1.9} color={MAN} ph={0.2} />
                    {front.map(draw)}
                  </svg>
                  <Tag x={960} y={110} o={P('501', 0.3)} text="誰と一緒にいるか" color={C.goldHi} size={48} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 502：32年間・1万2,067人の人間関係と体重 ===== */}
          <Shot t={t} w={[S('502') - 0.3, E('502') + 0.3]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const sp = S('502');
              const tl = ramp(t, sp + 0.2, sp + 1.6);
              const dots = ramp(t, sp + 1.2, sp + 3.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={200} y1={600} x2={860} y2={600} stroke="rgba(243,236,224,0.3)" strokeWidth={14} strokeLinecap="round" />
                    <line x1={200} y1={600} x2={200 + 660 * tl} y2={600} stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                    {Array.from({length: 9}, (_, i) => <line key={i} x1={200 + i * 82.5} y1={630} x2={200 + i * 82.5} y2={650} stroke="rgba(243,236,224,0.45)" strokeWidth={3} />)}
                    <Scale x={530} y={760} s={1.0} t={t} />
                    {Array.from({length: 84}, (_, i) => {
                      const c = i % 14, r = Math.floor(i / 14);
                      const x = 1060 + c * 38, y = 500 + r * 40;
                      const on = cl(dots * 84 - i);
                      return <circle key={i} cx={x} cy={y} r={9} fill={i % 7 === 3 ? FAT : '#9aa6c2'} opacity={0.15 + 0.85 * on} />;
                    })}
                    {Array.from({length: 26}, (_, i) => {
                      const a = (i * 37) % 84, b = (i * 53 + 15) % 84;
                      const ax = 1060 + (a % 14) * 38, ay = 500 + Math.floor(a / 14) * 40, bx = 1060 + (b % 14) * 38, by = 500 + Math.floor(b / 14) * 40;
                      return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={C.gold} strokeWidth={1.5} opacity={0.35 * dots} />;
                    })}
                  </svg>
                  <NumBox x={530} y={300} w={640} o={P('502', 0, 0.4)} num={num(sp + 0.2, 32, 1.4)} unit="年間" size={150} />
                  <NumBox x={1310} y={300} w={720} o={P('502', 1.0, 0.4)} num={num(sp + 1.1, 12067, 1.8, 'man')} unit="人" size={120} />
                  <Tag x={1310} y={760} o={P('502', 2.6)} text="人間関係と体重" color={C.gold} size={36} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 503〜504：友人が太ると57パーセント上がる。友人の友人の友人まで、3人先まで広がる ===== */}
          <Shot t={t} w={[S('503') - 0.3, E('504') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const you: [number, number] = [380, 560];
              const d1: [number, number][] = [[720, 360], [720, 560], [720, 760]];
              const d2: [number, number][] = [[1060, 280], [1060, 450], [1060, 620], [1060, 790]];
              const d3: [number, number][] = [[1400, 300], [1400, 430], [1400, 560], [1400, 690], [1400, 820]];
              const fat1 = P('503', 0.6, 0.6), fatYou = P('503', 2.0, 0.6);
              const w2 = P('504', 1.4, 0.7), w3 = P('504', 2.8, 0.7);
              const node = (p: [number, number], f: number, key: string, lab?: string) => (
                <g key={key}>
                  <circle cx={p[0]} cy={p[1]} r={26 + 22 * f} fill={mixc('#9aa6c2', FAT, f)} style={f > 0.05 ? {filter: `drop-shadow(0 0 ${14 * f}px ${FAT})`} : undefined} />
                  {lab && <text x={p[0]} y={p[1] + 12} textAnchor="middle" fontFamily={SERIFB} fontSize={30} fill="#10131f">{lab}</text>}
                </g>
              );
              const edge = (a: [number, number], b: [number, number], on: number, key: string) => (
                <g key={key}>
                  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                  {on > 0 && <line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * on} y2={a[1] + (b[1] - a[1]) * on} stroke={FAT} strokeWidth={5} strokeDasharray="12 8" strokeDashoffset={-t * 60} />}
                </g>
              );
              const near = (y: number, arr: [number, number][]) => arr.filter((q) => Math.abs(q[1] - y) < 200);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {d1.map((q, i) => edge(d1[1], you, i === 1 ? fatYou : 0, `e1${i}`))}
                    {d1.map((q, i) => edge(you, q, 0, `ey${i}`))}
                    {d1.flatMap((q, i) => near(q[1], d2).map((r, j) => edge(q, r, i === 1 ? w2 : 0, `e2${i}${j}`)))}
                    {d2.flatMap((q, i) => near(q[1], d3).map((r, j) => edge(q, r, i === 1 || i === 2 ? w3 : 0, `e3${i}${j}`)))}
                    {d3.map((q, i) => node(q, w3 * (i === 0 || i === 4 ? 0.5 : 1), `n3${i}`))}
                    {d2.map((q, i) => node(q, w2 * (i === 1 || i === 2 ? 1 : 0.6), `n2${i}`))}
                    {d1.map((q, i) => node(q, i === 1 ? fat1 : 0, `n1${i}`))}
                    {node(you, fatYou * 0.8, 'you')}
                  </svg>
                  <div style={{position: 'absolute', left: you[0] - 60, top: you[1] + 64, width: 120, textAlign: 'center', fontFamily: SERIFB, fontSize: 34, color: C.ink, opacity: P('503', 0)}}>あなた</div>
                  <NumBox x={400} y={70} w={560} o={P('503', 1.4, 0.4)} num={num(S('503') + 1.5, 57, 1.2)} unit="パーセント上がる" label="太る確率" size={130} color={FAT} />
                  {[['友人', 720], ['友人の友人', 1060], ['友人の友人の友人', 1400]].map(([s2, x], i) => (
                    <div key={i} style={{position: 'absolute', left: (x as number) - 160, top: 880, width: 320, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: i === 0 ? C.ink : C.dim, opacity: i === 0 ? P('503', 0.4) : i === 1 ? w2 : w3, whiteSpace: 'nowrap'}}>{s2 as string}</div>
                  ))}
                  <Tag x={1220} y={110} o={w3} text="3人先まで広がる" color={FAT} size={44} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 505〜507：体重だけではない。約110万人のランナー・5年分。走る習慣が友人へうつる ===== */}
          <Shot t={t} w={[S('505') - 0.3, E('507') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const sc = P('505', 0, 0.4) * (1 - P('506', -0.2, 0.4));
              const run0 = S('506') + 2.6;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={sc}>
                      <Scale x={960} y={480} s={2.2} t={t} />
                      <line x1={760} y1={360} x2={1160} y2={600} stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={P('505', 0.6, 0.3)} />
                    </g>
                    <g opacity={P('506', 0, 0.5)}>
                      <Globe x={330} y={360} r={100} t={t} />
                      <path d="M140,860 L1780,860" stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                      <path d="M140,880 L1780,880" stroke="rgba(243,236,224,0.12)" strokeWidth={2} strokeDasharray="30 20" strokeDashoffset={t * 120} />
                      {Array.from({length: 5}, (_, i) => {
                        const st = run0 + i * 0.75;
                        const r = ramp(t, st, st + 0.4);
                        const x = 360 + i * 290 + r * Math.min(40, (t - st) * 30);
                        return (
                          <g key={i}>
                            {i > 0 && <path d={`M${360 + (i - 1) * 290 + 40},620 Q${360 + (i - 0.5) * 290},${540} ${x - 40},620`} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="8 8" opacity={ramp(t, st - 0.5, st)} />}
                            {i > 0 && <path d={`M${x - 52},606 L${x - 38},622 L${x - 58},628`} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={ramp(t, st - 0.5, st)} />}
                            <Fig t={t} x={x} y={860} s={1.3} color={mixc('#cfd8ea', WARM, r)} walk={0.12 + 1.1 * r} lean={0.25 * r} ph={i * 0.7} />
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                  <Tag x={960} y={720} o={sc} text="体重だけではない" color={C.gold} size={44} w={460} />
                  <div style={{position: 'absolute', left: 460, top: 280, opacity: P('506', 0.3, 0.4), fontFamily: SERIF, color: C.ink, whiteSpace: 'nowrap'}}>
                    <span style={{fontSize: 52}}>約</span>
                    <span style={{fontSize: 130, color: C.goldHi, textShadow: `0 0 40px ${C.gold}66`}}>{num(S('506') + 0.4, 1100000, 1.6, 'man')}</span>
                    <span style={{fontSize: 52}}>人のランナー</span>
                  </div>
                  <NumBox x={1390} y={250} w={420} o={P('506', 1.6, 0.4)} num={num(S('506') + 1.7, 5, 0.8)} unit="年分" size={130} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 508：あなたの体型も運動の習慣も、毎週会う人たちに引っぱられている（操り糸） ===== */}
          <Shot t={t} w={[S('508') - 0.3, E('508') + 0.4]} enter="drop" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const pull = P('508', 0.4, 0.8);
              const xs = [360, 600, 840, 1080, 1320, 1560];
              const cols = [ASH, WARM, PERSON, ASH, WARM2, PERSON];
              const sway = xs.reduce((s, _, i) => s + Math.sin(t * 1.3 + i) * 7, 0) * pull;
              const mx = 960 + sway, my = 850;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {xs.map((x, i) => {
                      const px = x + Math.sin(t * 1.3 + i) * 18;
                      const hy = 400 - 140 * 0.85;
                      return (
                        <g key={i}>
                          <Fig t={t} x={px} y={400} s={0.85} color={cols[i]} ph={i} reach={0.6} />
                          <path d={`M${px + 20},${hy} Q${(px + mx) / 2},${(hy + my - 300) / 2 + 40} ${mx + (i < 3 ? -28 : 28)},${my - 300}`} fill="none" stroke={C.goldHi} strokeWidth={2} opacity={0.6 * pull} />
                        </g>
                      );
                    })}
                    <Fig t={t} x={mx} y={my} s={2.0} color={MAN} ph={0.4} lean={sway / 120} />
                  </svg>
                  <Tag x={960} y={30} o={P('508', 0.2)} text="毎週会っている人たちに、引っぱられる" color={C.goldHi} size={36} w={720} />
                  <Tag x={560} y={640} o={P('508', 1.4)} text="体型" color={WARM} size={44} w={240} />
                  <Tag x={1360} y={640} o={P('508', 2.4)} text="運動の習慣" color={WARM} size={44} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 509〜511：男の写真を女性の写真と並べる。人気のある女性と並ぶと、同じ男がより魅力的 ===== */}
          <Shot t={t} w={[S('509') - 0.3, E('511') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const pop = P('511', 1.2, 0.6), up = P('511', 3.4, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={300} y={620} s={1.6} color={WOMAN} female ph={1.2} />
                    {[0, 1, 2].map((i) => {
                      const q = ((t * 0.7 + i / 3) % 1);
                      return <path key={i} d={`M${420 + q * 220},${520 - 40 - i * 10} q20,50 0,100`} fill="none" stroke={WOMAN} strokeWidth={4} opacity={(1 - q) * P('509', 0.3)} />;
                    })}
                    {pop > 0 && Array.from({length: 6}, (_, i) => {
                      const a = (i / 6) * Math.PI * 2 + t * 0.8;
                      return <Heart key={i} x={1290 + Math.cos(a) * 210} y={450 + Math.sin(a) * 250} s={0.55} o={pop * 0.85} color={C.crimsonHi} />;
                    })}
                  </svg>
                  {[880, 1290].map((x, i) => {
                    const o = P('509', 0.5 + i * 0.4, 0.4) * (1 - P('510', 0.1 + i * 0.8, 0.3));
                    return o <= 0 ? null : (
                      <div key={i} style={{position: 'absolute', left: x - 150, top: 250 + Math.sin(t * 2 + i) * 6, width: 300, height: 380, border: '3px dashed rgba(243,236,224,0.35)', borderRadius: 6, opacity: o,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIFB, fontSize: 120, color: i === 0 ? 'rgba(200,214,240,0.55)' : 'rgba(240,190,180,0.55)'}}>?</div>
                    );
                  })}
                  <Photo t={t} x={880} y={250} color={MAN} p={P('510', 0.2)} glow={up} rot={-2} />
                  <Photo t={t} x={1290} y={250} color={WOMAN} female p={P('510', 1.0)} glow={pop * 0.5} rot={2} ph={2} />
                  {up > 0 && <svg width={1920} height={1080} style={{position: 'absolute'}}><path d={`M880,${190 - Math.sin(t * 4) * 6} l-32,38 h22 v32 h20 v-32 h22 Z`} fill={C.goldHi} opacity={up} /></svg>}
                  <Tag x={300} y={250} o={P('509', 0.3)} text="女性の見方" color={WOMAN} size={40} w={320} />
                  <Tag x={1085} y={680} o={P('511', 0.2)} text="「この男性のパートナーです」" color={C.gold} size={34} w={620} />
                  <Tag x={1290} y={160} o={pop} text="人気のある女性" color={C.crimsonHi} size={36} w={400} />
                  <Tag x={880} y={790} o={up} text="より魅力的" color={C.goldHi} size={42} w={340} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 512〜513：若い女性ほど強く影響を受ける。選ばれている男を、魅力的だと感じる ===== */}
          <Shot t={t} w={[S('512') - 0.3, E('513') + 0.4]} enter="whipR" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = 1 - P('513', -0.2, 0.5), b = P('513', 0, 0.6);
              const look = P('513', 1.6, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={a}>
                      {Array.from({length: 5}, (_, i) => {
                        const k = 1 - i / 4;
                        const p = P('512', 0.2 + i * 0.15, 0.4);
                        return (
                          <g key={i} opacity={p}>
                            <Aura x={420 + i * 270} y={560} r={120} color={C.crimsonHi} t={t} o={0.3 + 0.9 * k} ph={i} />
                            <Bust t={t} x={420 + i * 270} y={640} s={1.05} color={WOMAN} female ph={i} />
                            <Heart x={420 + i * 270} y={430} s={0.5 + 0.9 * k} o={0.4 + 0.6 * k} />
                          </g>
                        );
                      })}
                      <path d="M1580,830 L360,830" stroke={C.goldHi} strokeWidth={5} opacity={P('512', 1.2)} />
                      <path d="M380,812 L350,830 L380,848" fill="none" stroke={C.goldHi} strokeWidth={5} opacity={P('512', 1.2)} />
                    </g>
                    <g opacity={b}>
                      <Aura x={960} y={600} r={240} color={C.goldHi} t={t} />
                      <Fig t={t} x={960} y={850} s={1.9} color={mixc('#cfd8ea', WARM, 0.5)} ph={0.2} />
                      <Fig t={t} x={720} y={850} s={1.5} color={WOMAN} female ph={1.1} />
                      <Fig t={t} x={1190} y={850} s={1.5} color={WOMAN} female dir={-1} ph={2.1} />
                      <Fig t={t} x={600} y={860} s={1.35} color={mixc(WOMAN, '#d8a8a0', 0.4)} female ph={3.1} />
                      <Fig t={t} x={1580} y={850} s={1.5} color={WOMAN} female dir={-1} ph={0.4} />
                      <Heart x={1580} y={500} s={0.6 + 0.6 * look} o={look} />
                      <path d="M1520,560 Q1300,480 1080,560" fill="none" stroke={WOMAN} strokeWidth={3} strokeDasharray="8 8" opacity={look * 0.8} />
                    </g>
                  </svg>
                  <Tag x={960} y={60} o={P('512', 0.2) * a} text="若い女性ほど、強く影響を受ける" color={C.crimsonHi} size={40} w={700} />
                  <Tag x={470} y={890} o={P('512', 1.2) * a} text="若い女性ほど" color={C.goldHi} size={30} w={300} />
                  <Tag x={960} y={60} o={b} text="まわりの女性から選ばれている男" color={C.goldHi} size={40} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 514〜516：落とし穴。魅力的な男友だちと並べると、評価が下がる ===== */}
          <Shot t={t} w={[S('514') - 0.3, E('516') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const hole = P('514', 0.2, 0.8), hO = 1 - P('515', -0.2, 0.4);
              const ph = P('515', 0, 0.5), drop = P('515', 2.6, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={hO}>
                      <line x1={160} y1={760} x2={1760} y2={760} stroke="rgba(243,236,224,0.3)" strokeWidth={3} />
                      <ellipse cx={1100} cy={770} rx={260 * hole} ry={60 * hole} fill="#05060c" stroke={RED} strokeWidth={3} opacity={hole} />
                      <Fig t={t} x={700 + 200 * hole} y={760} s={1.8} color={MAN} walk={0.8} ph={0.3} />
                    </g>
                    {drop > 0 && <path d={`M760,${700 + Math.sin(t * 4) * 6} l-32,-38 h22 v-32 h20 v32 h22 Z`} fill={RED} opacity={drop} />}
                  </svg>
                  <Stamp x={1295} y={330} p={P('514', 0.6, 0.4) * hO} text="落とし穴" size={62} color={RED} rot={-8} />
                  <Photo t={t} x={760} y={250} color={MAN} p={ph} gray={drop} rot={-2} />
                  <Photo t={t} x={1170} y={230} h={420} color={C.goldHi} p={P('515', 1.0)} glow={P('515', 1.6, 0.6)} rot={2} tall={1} />
                  <Tag x={1170} y={710} o={P('515', 1.2)} text="魅力的な男友だち" color={C.goldHi} size={38} w={440} />
                  <Tag x={760} y={790} o={drop} text="評価が下がる" color={RED} size={42} w={380} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 517〜518：横に立つことではなく、習慣を自分のものにする ===== */}
          <Shot t={t} w={[S('517') - 0.3, E('518') + 0.45]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const st = P('517', 1.2, 0.4);
              const take = ramp(t, S('518') - 0.2, E('518'));
              const icons = [0, 1, 2, 3];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={1180} y={600} r={220} color={C.goldHi} t={t} o={1 - 0.5 * take} />
                    <Fig t={t} x={1180} y={850} s={2.1} color={C.goldHi} ph={1.3} o={1 - 0.4 * take} />
                    <Aura x={720} y={600} r={220} color={WARM2} t={t} o={take} />
                    <Fig t={t} x={720} y={850} s={2.0} color={mixc('#cfd8ea', WARM, take)} ph={0.2} lean={-0.1 * take} />
                    {icons.map((i) => {
                      const a = (i / 4) * Math.PI * 2 + t * 1.2;
                      const ox = 1180 + Math.cos(a) * 200, oy = 560 + Math.sin(a) * 120;
                      const q = cl(take * 1.6 - i * 0.18);
                      const x = ox + (720 - ox) * out3(q), y = oy + (600 - oy) * out3(q);
                      const op = 1 - cl((q - 0.85) * 6);
                      return (
                        <g key={i} opacity={op}>
                          {i === 0 && <Shoe x={x} y={y} s={1.1} />}
                          {i === 1 && <Leaf x={x} y={y} s={1.0} />}
                          {i === 2 && <Jacket x={x} y={y} s={0.45} col="#8a6a4a" />}
                          {i === 3 && <Camera x={x} y={y} s={0.3} t={t} flash={0} />}
                        </g>
                      );
                    })}
                  </svg>
                  <Tag x={950} y={150} o={P('517', 0.3) * (1 - take)} text="モテる男の横に立つ" color={C.dim} size={40} w={520} strike={st} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 519〜520：毎週金曜、同じメンバーで、会社の愚痴・ゴルフのスコア・昔の武勇伝 ===== */}
          <Shot t={t} w={[S('519') - 0.3, E('520') + 0.3]} enter="iris" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const xs = [420, 690, 960, 1230, 1500];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={0} y={0} width={1920} height={1080} fill="#1a120c" opacity={0.45} />
                    {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 170} y1={0} x2={i * 170} y2={700} stroke="rgba(120,80,40,0.25)" strokeWidth={10} />)}
                    {[300, 960, 1500].map((x) => <Lantern key={x} x={x} y={150} s={0.8} t={t} />)}
                    {xs.map((x, i) => <Bust key={i} t={t * 0.7} x={x} y={620} s={1.1} color={i === 2 ? MAN : ASH} ph={i} />)}
                    <rect x={200} y={700} width={1520} height={34} rx={8} fill="#3a2418" stroke="rgba(255,180,90,0.4)" strokeWidth={2} />
                    <rect x={230} y={734} width={1460} height={150} fill="#1c120d" />
                    {xs.map((x, i) => (
                      <g key={i} transform={`translate(${x + 60},698)`}>
                        <rect x={-22} y={-60} width={44} height={60} rx={5} fill="#e0a040" opacity={0.85} />
                        <rect x={-22} y={-66} width={44} height={12} rx={4} fill="#f3ece0" />
                        <path d="M22,-46 q16,4 0,26" fill="none" stroke="#e0a040" strokeWidth={5} />
                      </g>
                    ))}
                  </svg>
                  <Tag x={960} y={260} o={P('519', 0.6) * (1 - P('520', 1.2, 0.3))} text="毎週金曜、同じメンバー" color={ASH} fg={C.ink} size={40} w={560} />
                  <Say x={560} y={300} p={P('520', 1.6, 0.35)} lines={['会社の愚痴']} size={40} />
                  <Say x={960} y={260} p={P('520', 2.4, 0.35)} lines={['ゴルフのスコア']} size={40} />
                  <Say x={1360} y={300} p={P('520', 3.4, 0.35)} lines={['昔の武勇伝']} size={40} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 521：10年通った男は、全員そろって同じ体型・同じ服・同じ話し方になる ===== */}
          <Shot t={t} w={[S('521') - 0.3, E('521') + 0.3]} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const cv = ramp(t, S('521') + 0.6, E('521') - 0.4);
              const cols = [WARM, '#a9b8d6', '#cfd8ea', '#d9d2c3', '#c9a0a0'];
              const sx0 = [0.85, 1.15, 1.0, 0.8, 1.1];
              const yr = Math.max(0, Math.round(10 * ramp(t, S('521') + 0.4, E('521') - 0.6)));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[0, 1, 2, 3, 4].map((i) => {
                      const x = 480 + i * 240;
                      const sx = sx0[i] + (1.35 - sx0[i]) * cv;
                      return (
                        <g key={i} transform={`translate(${x},860) scale(${sx},1) translate(${-x},-860)`}>
                          <Fig t={t * (1 - 0.5 * cv) + i * (1 - cv)} x={x} y={860} s={1.6} color={mixc(cols[i], ASH, cv)} droop={0.7 * cv} lean={0.3 * cv} ph={i * (1 - cv) + 0.5 * cv} />
                        </g>
                      );
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: 760, top: 110, width: 400, textAlign: 'center', fontFamily: SERIF, color: C.ink, opacity: P('521', 0.2)}}>
                    <span style={{fontSize: 140, color: C.goldHi}}>{yr}</span><span style={{fontSize: 56}}>年</span>
                  </div>
                  <Tag x={960} y={330} o={ramp(t, E('521') - 1.4, E('521') - 0.8)} text="同じ体型、同じ服、同じ話し方" color={ASH} fg={C.ink} size={40} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 522〜523：誰も新しいことを始めない／誰も野菜を頼まない ===== */}
          <Shot t={t} w={[S('522') - 0.3, E('523') + 0.4]} enter="whipR" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const card = P('522', 0.2, 0.5) * (1 - P('523', -0.2, 0.4));
              const fall = ramp(t, S('522') + 1.4, E('522'));
              const veg = P('523', 0, 0.5);
              const xs = [420, 690, 960, 1230, 1500];
              const plates = [520, 800, 1120, 1400];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {xs.map((x, i) => <Bust key={i} t={t * 0.7} x={x} y={620} s={1.1} color={ASH} ph={i} bow={-0.4 * fall} />)}
                    <rect x={200} y={700} width={1520} height={34} rx={8} fill="#3a2418" stroke="rgba(255,180,90,0.4)" strokeWidth={2} />
                    <rect x={230} y={734} width={1460} height={150} fill="#1c120d" />
                    <g opacity={card} transform={`translate(960,${300 + fall * 260}) rotate(${fall * 20})`}>
                      <rect x={-170} y={-70} width={340} height={140} rx={16} fill="rgba(60,40,24,0.92)" stroke={C.goldHi} strokeWidth={3} opacity={1 - 0.6 * fall} style={{filter: `drop-shadow(0 0 ${20 * (1 - fall)}px ${C.goldHi})`}} />
                      <text x={0} y={16} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={mixc(C.goldHi, ASH, fall)}>新しいこと</text>
                    </g>
                    <g opacity={veg}>
                      {plates.map((x, i) => (
                        <g key={i}>
                          <ellipse cx={x} cy={714} rx={70} ry={18} fill="#e9dcc0" />
                          {[0, 1, 2].map((k) => <circle key={k} cx={x - 24 + k * 24} cy={704} r={14} fill="#a8643a" />)}
                        </g>
                      ))}
                      <ellipse cx={960 + 0} cy={790} rx={86} ry={24} fill="#e9dcc0" />
                      <g transform="translate(960,776)">
                        {[-40, -14, 12, 38].map((dx, k) => <Leaf key={k} x={dx} y={-6 - (k % 2) * 8} s={0.6} col="#6fb07a" />)}
                      </g>
                      <circle cx={960} cy={780} r={110} fill="none" stroke="#7fd08a" strokeWidth={3} strokeDasharray="10 8" opacity={0.6 + 0.3 * Math.sin(t * 4)} />
                    </g>
                  </svg>
                  <Tag x={960} y={60} o={P('522', 0.6) * (1 - P('523', -0.2, 0.3))} text="誰も始めないから、自分も始めない" color={ASH} fg={C.ink} size={38} w={700} />
                  <Tag x={960} y={60} o={P('523', 0.2)} text="誰も野菜を頼まない" color={ASH} fg={C.ink} size={40} w={520} />
                  <Tag x={1240} y={850} o={P('523', 0.6)} text="野菜" color="#7fd08a" size={36} w={200} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 524：イケおじになる男のまわり（10年後ミラー k=0.8。左に明るい仲間、右に同じ色の仲間） ===== */}
          <Shot t={t} w={[S('524') - 0.3, E('524') + 0.3]} enter="iris" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => (
              <>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>{mirrorScene(keyed(t, [[S('524'), 0.6], [S('524') + 1.6, 0.8]]))}</svg>
                <Tag x={330} y={170} o={P('524', 2.0)} text="身なりに気をつかう" color={WARM} size={34} w={440} />
                <Tag x={330} y={260} o={P('524', 3.3)} text="体を動かす" color={WARM} size={34} w={440} />
                <Tag x={330} y={350} o={P('524', 4.3)} text="新しいことを楽しむ" color={WARM} size={34} w={440} />
              </>
            ))()}
          </Shot>

          {/* ===== 525〜527：一緒にいると、自然と服を選び、歩き、新しい店を探す。まわりがそうだから、自分もそうなる ===== */}
          <Shot t={t} w={[S('525') - 0.3, E('527') + 0.4]} enter="whipR" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const wm = ramp(t, S('525') + 1.0, E('525'));
              const sync = ramp(t, S('526'), S('527') + 1.0);
              const chips: [string, number, number][] = [['服を選ぶ', 560, S('525') + 2.7], ['歩く', 960, S('525') + 3.4], ['新しい店を探す', 1360, S('525') + 3.9]];
              const fr: [number, string, number][] = [[560, WARM, 1.2], [1180, WARM2, 2.4], [1400, WARM, 3.3]];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M200,880 L860,520 L1060,520 L1720,880 Z" fill={WARM2} opacity={0.08} />
                    {Array.from({length: 7}, (_, i) => {
                      const q = ((t * 0.5 + i / 7) % 1);
                      const y = 540 + q * 340, w = 40 + q * 300;
                      return <line key={i} x1={960 - w / 2} y1={y} x2={960 + w / 2} y2={y} stroke={WARM} strokeWidth={2 + q * 4} opacity={(0.15 + 0.5 * sync) * q} />;
                    })}
                    {fr.map(([x, c, ph], i) => <Fig key={i} t={t} x={x} y={840} s={1.55} color={c} walk={0.8} ph={ph * (1 - sync) + 0.3 * sync} />)}
                    <Aura x={860} y={620} r={200} color={WARM2} t={t} o={wm} />
                    <Fig t={t} x={860} y={850} s={1.75} color={mixc('#cfd8ea', WARM, wm)} walk={0.8} ph={2.0 * (1 - sync) + 0.3 * sync} lean={-0.08 * wm} />
                    {sync > 0.6 && [0, 1].map((i) => {
                      const q = ((t * 0.6 + i / 2) % 1);
                      return <ellipse key={i} cx={960} cy={860} rx={200 + q * 600} ry={30 + q * 60} fill="none" stroke={WARM} strokeWidth={3} opacity={(1 - q) * (sync - 0.6) * 2} />;
                    })}
                  </svg>
                  {chips.map(([s2, x, a], i) => <Tag key={i} x={x} y={150} o={ramp(t, a - 0.2, a + 0.2)} text={s2} color={WARM} size={40} w={400} />)}
                  <Tag x={960} y={290} o={P('526', 0.2)} text="努力している感覚は、ほとんどない" color={C.goldHi} size={36} w={680} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 528：毎週会う人たちの平均が、10年後のあなた（10年後ミラー k=0.8） ===== */}
          <Shot t={t} w={[S('528') - 0.3, S('529') + 0.2]} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>{mirrorScene(0.8)}</svg>
          </Shot>

          {/* ===== 529〜530：今の飲み会のメンバーを1人ずつ。その人たちの10年後が、あなたの10年後 ===== */}
          <Shot t={t} w={[S('529') - 0.2, duration + 1]} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const xs = [480, 720, 960, 1200, 1440];
              const ar = P('530', 0.5, 0.8), you = P('530', 1.2, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {xs.map((x, i) => {
                      const on = ramp(t, S('529') + 0.5 + i * 0.4, S('529') + 0.8 + i * 0.4);
                      return (
                        <g key={i}>
                          <circle cx={x} cy={360} r={92} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={on * (0.6 + 0.3 * Math.sin(t * 3 + i))} />
                          <Bust t={t} x={x} y={380} s={0.95} color={mixc('#7d8499', '#cfd8ea', on * 0.5)} ph={i} o={0.35 + 0.65 * on} />
                          <path d={`M${x},${470} Q${(x + 960) / 2},${560} ${960 + (x - 960) * 0.12},${600}`} fill="none" stroke={ASH} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-t * 40} opacity={ar} />
                        </g>
                      );
                    })}
                    <Fig t={t} x={960} y={900} s={1.6} color={MAN} ph={0.3} o={P('529', 0.8, 0.5) * (1 - you)} />
                    <text x={960} y={560} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill={C.ink} opacity={P('529', 1.0, 0.5) * (1 - you)}>今のあなた</text>
                    <Aura x={960} y={720} r={200} color={ASH} t={t} o={you} />
                    <Fig t={t * 0.5} x={960} y={900} s={1.6} color={ASH} droop={0.9} lean={0.45} o={you} />
                  </svg>
                  <Tag x={960} y={120} o={P('529', 0.2) * (1 - P('530', 0, 0.3))} text="今の飲み会のメンバー" color={C.gold} size={40} w={500} />
                  <Tag x={960} y={120} o={P('530', 0.2)} text="その人たちの10年後が、あなたの10年後" color={ASH} fg={C.ink} size={40} w={760} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 015：分かれ道マップ（右上） */}
        <ForkMap t={t} o={mapO} cur={ch5 ? 4 : 3} shown={ch5 ? 4 : 3} x={1590} y={34} s={0.76} />

        {/* 強調テロップ */}
        {TEL.map((x, i) => <TelopX key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu15C: React.FC<Body15CProps> = (p) => {
  useFonts();
  return <Body15C {...p} />;
};
