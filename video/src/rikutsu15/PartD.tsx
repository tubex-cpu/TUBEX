// 恋と欲の化学 rikutsu-015「人生後半イケおじになる男」パートD（第6章 分かれ道⑤「昔の自慢をやめられる男」・結び・エンドカード）。
// 文ごとの時間は episodes/rikutsu-015-ikeoji/video/partD_timeline.json。台本は 03_script_narration.txt（第6章・結び、v3.7）。
// 015 の共通の工夫：分かれ道マップ（ForkMap。第6章は cur=5・shown=5、結びで all=1 の5本とも金色）、10年後ミラー（MirrorPair。第6章 k=0.9 → 結び k=1.0）、
//   章カードで分岐のチャイム（頭から 0.35 秒）と同時に1本の光が分かれる。
// このパートの新しい工夫（011 になかったもの）：
//   ①「昔カード」と「今カード」：昔の自慢はセピアの古い写真のようなカード、今ハマっていることは暖色に光るカード。色だけで「昔／今」が分かる
//   ②女性の頭の中の「仕分け棚」：「すごいですね」と笑いながら、あなたのカードが「過去の人」の引き出しに入って閉まる
//   ③鏡の中の残像：ため息をつく男の鏡に若い頃の残像が重なって消え、男の色が抜けていく
//   ④結びの「光る踏み石」：明日からの3つにチェックが入るたびに、暖色の道に踏み石が1つ灯り、男が1歩ずつ進む。最後に朝日の中に10年後の自分が立つ
//   ⑤結びの章カードは、1本の光が5本に分かれて5本とも金色になる
// 絵はすべて SVG/HTML の自作（外部の画像・実在のロゴなし。顔なしの人影）。画面の数字は台本にあるものだけ（5つ・1ミリ・2つ・40代・50代・10年後・1つ・1人・3つ）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Say, Dinner, ChapterCard, Slam, slamLands, SW, Telop2, TType, EndCard, useBokeh,
  MAN, WOMAN,
} from '../rikutsu10/Kit10';
import {ForkMap, MirrorPair, WARM, WARM2, ASH, ASH2, mixc} from './Kit15';

export type Body15DProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
void H;
const SEPIA = '#b59a72', SEPIA_BG = '#3b3127';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
const Ground: React.FC<{y?: number}> = ({y = 862}) => <path d={`M0,${y} L1920,${y}`} stroke="rgba(255,245,230,0.22)" strokeWidth={3} />;
/** 時刻のキーフレームを曲線でつなぐ */
const kf = (t: number, pts: [number, number][]) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [a, va] = pts[i - 1], [b, vb] = pts[i];
    if (t <= b) return va + (vb - va) * out3((t - a) / Math.max(0.01, b - a));
  }
  return pts[pts.length - 1][1];
};

// ---------- 小さな絵（昔の話・今の話・明日からの3つ） ----------
type IconK = 'contract' | 'party' | 'night' | 'pan' | 'barbell' | 'bowl' | 'note' | 'friends' | 'up' | 'door' | 'group' | 'talk';
const Icon: React.FC<{kind: IconK; x: number; y: number; s?: number; t: number; col?: string}> = ({kind, x, y, s = 1, t, col = C.goldHi}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'contract' && (
      <g>
        <rect x={-30} y={-44} width={60} height={80} rx={4} opacity={0.5} transform="rotate(-8)" />
        <rect x={-30} y={-40} width={60} height={80} rx={4} fill="rgba(0,0,0,0.25)" />
        {[0, 1, 2].map((i) => <line key={i} x1={-20} y1={-24 + i * 14} x2={20} y2={-24 + i * 14} />)}
        <circle cx={14} cy={22} r={10} fill={col} opacity={0.6} />
      </g>
    )}
    {kind === 'party' && (
      <g>
        <path d="M-34,-36 L6,-36 L-14,-6 Z" />
        <line x1={-14} y1={-6} x2={-14} y2={28} /><line x1={-26} y1={28} x2={-2} y2={28} />
        <path d={`M20,${-30 + Math.sin(t * 4) * 3} L20,6 M20,-30 L36,-36 L36,0`} />
        <circle cx={14} cy={8} r={6} fill={col} /><circle cx={30} cy={2} r={6} fill={col} />
      </g>
    )}
    {kind === 'night' && (
      <g>
        <path d="M-10,-40 A30,30 0 1 0 22,-6 A24,24 0 1 1 -10,-40 Z" fill={col} opacity={0.5} />
        <circle cx={14} cy={18} r={22} />
        <line x1={14} y1={18} x2={14} y2={4} /><line x1={14} y1={18} x2={24} y2={22} />
      </g>
    )}
    {kind === 'pan' && (
      <g>
        <ellipse cx={-6} cy={14} rx={34} ry={14} fill="rgba(0,0,0,0.3)" />
        <line x1={28} y1={12} x2={58} y2={4} strokeWidth={7} />
        {[0, 1, 2].map((i) => {
          const q = (t * 0.7 + i / 3) % 1;
          return <path key={i} d={`M${-22 + i * 16},${-4 - q * 30} q6,-8 0,-16`} opacity={Math.sin(Math.PI * q)} />;
        })}
      </g>
    )}
    {kind === 'barbell' && (
      <g transform={`translate(0,${-8 * Math.abs(Math.sin(t * 1.6))})`}>
        <line x1={-50} y1={0} x2={50} y2={0} strokeWidth={6} />
        <rect x={-46} y={-20} width={12} height={40} rx={3} fill={col} />
        <rect x={34} y={-20} width={12} height={40} rx={3} fill={col} />
        <rect x={-32} y={-14} width={8} height={28} rx={2} fill={col} opacity={0.7} />
        <rect x={24} y={-14} width={8} height={28} rx={2} fill={col} opacity={0.7} />
      </g>
    )}
    {kind === 'bowl' && (
      <g>
        <rect x={-52} y={8} width={104} height={14} rx={4} />
        <path d="M-44,-14 Q-44,8 -22,8 Q0,8 0,-14 Z" />
        <path d="M10,-6 Q10,8 26,8 Q42,8 42,-6 Z" fill={col} opacity={0.55} />
        <path d="M20,-26 L32,-26 M26,-32 L26,-20" strokeWidth={4} />
      </g>
    )}
    {kind === 'note' && (
      <g>
        <path d="M-44,-26 Q-22,-34 0,-24 Q22,-34 44,-26 L44,28 Q22,20 0,30 Q-22,20 -44,28 Z" />
        <line x1={0} y1={-24} x2={0} y2={30} />
        <line x1={14} y1={-8} x2={34} y2={-12} opacity={0.6} /><line x1={14} y1={4} x2={30} y2={0} opacity={0.6} />
        <line x1={-36} y1={-34} x2={-6} y2={-4} strokeWidth={5} transform={`rotate(${Math.sin(t * 3) * 6},-6,-4)`} />
      </g>
    )}
    {kind === 'friends' && (
      <g>
        <path d="M-48,-20 L-28,-20 L-31,14 L-45,14 Z" /><path d="M-16,-20 L4,-20 L1,14 L-13,14 Z" />
        <circle cx={34} cy={-18} r={11} fill={col} />
        <path d="M18,18 Q18,-2 34,-4 Q50,-2 50,18 Z" fill={col} />
        <path d="M44,-40 L56,-40 M50,-46 L50,-34" strokeWidth={4} />
      </g>
    )}
    {kind === 'up' && <path d="M-30,24 L-10,4 L6,14 L30,-16 M14,-16 L30,-16 L30,0" strokeWidth={5} />}
    {kind === 'door' && (
      <g>
        <rect x={-24} y={-36} width={48} height={70} rx={3} />
        <path d="M-24,-36 L8,-26 L8,42 L-24,34" fill={col} opacity={0.4} />
      </g>
    )}
    {kind === 'group' && [[-26, 0], [0, -8], [26, 0]].map(([gx, gy], i) => (
      <g key={i}><circle cx={gx} cy={gy - 16} r={9} fill={col} /><path d={`M${gx - 13},${gy + 22} Q${gx - 13},${gy - 4} ${gx},${gy - 4} Q${gx + 13},${gy - 4} ${gx + 13},${gy + 22} Z`} fill={col} /></g>
    ))}
    {kind === 'talk' && (
      <g>
        <path d="M-36,-26 L36,-26 Q44,-26 44,-18 L44,10 Q44,18 36,18 L-6,18 L-22,32 L-20,18 L-36,18 Q-44,18 -44,10 L-44,-18 Q-44,-26 -36,-26 Z" />
        {[0, 1, 2].map((i) => <circle key={i} cx={-16 + i * 16} cy={-4} r={4} fill={col} />)}
      </g>
    )}
  </g>
);

/** 話のカード。now=false：セピアの「昔」、now=true：暖色に光る「今」 */
const TalkCard: React.FC<{t: number; x: number; y: number; p: number; text: string; icon: IconK; now?: boolean; rot?: number; w?: number; gray?: number; size?: number; ph?: number}> =
  ({t, x, y, p, text, icon, now, rot = 0, w = 560, gray = 0, size = 36, ph = 0}) =>
    p <= 0 ? null : (
      <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: 112, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', borderRadius: now ? 18 : 6, boxSizing: 'border-box',
        opacity: cl(p * 1.6) * (1 - 0.6 * gray), transform: `rotate(${rot}deg) translateY(${(1 - out3(p)) * 50 + Math.sin(t * 1.3 + ph) * 4}px) scale(${0.85 + 0.15 * out3(p)})`,
        background: now ? 'linear-gradient(150deg, rgba(255,207,154,0.24), rgba(60,30,20,0.85))' : `linear-gradient(150deg, #5a4a36, ${SEPIA_BG})`,
        border: now ? `2.5px solid ${WARM}` : `3px solid ${SEPIA}`, boxShadow: now ? `0 0 ${26 + 8 * Math.sin(t * 2.4 + ph)}px rgba(255,176,112,0.45)` : '0 14px 30px rgba(0,0,0,0.55)',
        filter: gray > 0 ? `grayscale(${gray})` : now ? undefined : 'sepia(0.35)'}}>
        <svg width={84} height={84} viewBox="-50 -50 100 100" style={{flex: 'none', overflow: 'visible'}}><Icon kind={icon} x={0} y={0} t={t + ph} col={now ? WARM : '#e2cfa8'} /></svg>
        <span style={{fontFamily: SERIFB, fontSize: size, color: now ? '#fff3e2' : '#eadcc0', letterSpacing: 2, whiteSpace: 'nowrap'}}>{text}</span>
      </div>
    );

/** 女性の頭の中の仕分け棚（引き出し2段）。drop：あなたのカードが落ちる 0〜1、shut：引き出しが閉まる 0〜1 */
const Cabinet: React.FC<{t: number; x: number; y: number; o: number; drop: number; shut: number}> = ({t, x, y, o, drop, shut}) => {
  if (o <= 0) return null;
  const open = drop > 0 ? 1 - shut : 0;
  const pull = 70 * open;
  const cardY = -330 + 360 * out3(drop);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {/* 頭の中を示す、点線の雲 */}
      <path d="M-330,-360 Q-360,-470 -230,-480 Q-170,-560 -40,-520 Q60,-580 170,-510 Q320,-520 330,-400 Q400,-300 330,-200 L330,230 Q330,270 290,270 L-290,270 Q-330,270 -330,230 Z"
        fill="rgba(14,16,30,0.78)" stroke="rgba(243,201,194,0.55)" strokeWidth={3} strokeDasharray="10 10" />
      <text x={0} y={-430} textAnchor="middle" fontFamily={SANS} fontSize={32} fill={WOMAN} letterSpacing={8}>心の中</text>
      {/* 棚 */}
      <rect x={-250} y={-220} width={500} height={460} rx={10} fill="#1d1a24" stroke="rgba(217,179,106,0.55)" strokeWidth={3} />
      {/* 上段：今の人 */}
      <rect x={-224} y={-196} width={448} height={190} rx={8} fill="#2a2430" stroke={WARM} strokeWidth={2.5} opacity={0.7} />
      <text x={0} y={-90} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={WARM} opacity={0.75} letterSpacing={4}>今の人</text>
      {/* 下段：過去の人（開いてカードを受け取り、閉まる） */}
      <g transform={`translate(0,${pull * 0.25}) scale(${1 + 0.06 * open})`}>
        <rect x={-224} y={22} width={448} height={196} rx={8} fill="#25262e" stroke={ASH} strokeWidth={3} />
        <text x={0} y={136} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill={shut > 0.5 ? '#e7e9ef' : ASH} letterSpacing={4}>過去の人</text>
        <rect x={-40} y={176} width={80} height={14} rx={7} fill={ASH} />
      </g>
      {/* あなたのカード */}
      {drop > 0 && drop < 1 || (drop >= 1 && shut < 0.4) ? (
        <g transform={`translate(0,${cardY}) rotate(${(1 - drop) * -14 + Math.sin(t * 3) * 2})`} opacity={drop >= 1 ? 1 - shut * 2.5 : 1}>
          <rect x={-110} y={-70} width={220} height={140} rx={8} fill="#e9dfcd" stroke={SEPIA} strokeWidth={3} />
          <rect x={-96} y={-56} width={192} height={112} rx={4} fill="#9b8a70" />
          <circle cx={0} cy={-18} r={20} fill="#5d5346" /><path d="M-36,56 Q-36,8 0,6 Q36,8 36,56 Z" fill="#5d5346" />
          <text x={0} y={104} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.ink}>あなた</text>
        </g>
      ) : null}
    </g>
  );
};

/** 道（分かれ道）。原点が分岐点。左は暖色の朝日へ、右は灰色の霧へ。stones：左の道に灯る踏み石 0〜1 */
const LP: [number, number][] = [[-40, 0], [-100, -260], [-520, -450]];
const RP: [number, number][] = [[40, 0], [100, -260], [520, -450]];
const qb = (P: [number, number][], u: number): [number, number] => {
  const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
  return [a * P[0][0] + b * P[1][0] + c * P[2][0], a * P[0][1] + b * P[1][1] + c * P[2][1]];
};
const Road: React.FC<{t: number; x: number; y: number; s?: number; o?: number; warm?: number; stones?: number[]; sun?: number}> = ({t, x, y, s = 1, o = 1, warm = 1, stones = [], sun = 0.5}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs>
      <radialGradient id="r15dsun"><stop offset="0" stopColor="#fff0d0" stopOpacity={1} /><stop offset="0.3" stopColor={WARM} stopOpacity={0.7} /><stop offset="1" stopColor={WARM2} stopOpacity={0} /></radialGradient>
      <radialGradient id="r15dfog"><stop offset="0" stopColor="#9aa0b4" stopOpacity={0.5} /><stop offset="1" stopColor={ASH2} stopOpacity={0} /></radialGradient>
    </defs>
    <circle cx={-520} cy={-470} r={260 + 160 * sun + 10 * Math.sin(t * 1.3)} fill="url(#r15dsun)" opacity={0.35 + 0.55 * sun * warm} />
    <circle cx={520} cy={-470} r={300} fill="url(#r15dfog)" opacity={0.7} />
    <path d="M-200,220 L200,220 L110,0 L-110,0 Z" fill={mixc('#2a2633', '#4a3a34', warm * 0.6)} />
    <path d="M-80,0 Q-150,-250 -540,-440 L-500,-456 Q-80,-270 20,0 Z" fill={mixc('#3a3442', '#6a4a36', warm)} />
    <path d="M80,0 Q150,-250 540,-440 L500,-456 Q80,-270 -20,0 Z" fill="#2c2f3a" />
    <path d="M-40,0 Q-100,-260 -520,-450" fill="none" stroke={mixc('#8a7a5a', WARM, warm)} strokeWidth={4} strokeDasharray="14 14" opacity={0.6} />
    <path d="M40,0 Q100,-260 520,-450" fill="none" stroke={ASH} strokeWidth={4} strokeDasharray="14 14" opacity={0.4} />
    {stones.map((v, i) => {
      const u = 0.2 + i * 0.22;
      const [sx, sy] = qb(LP, u);
      const rx = 46 * (1 - 0.6 * u);
      return (
        <g key={i}>
          <ellipse cx={sx} cy={sy} rx={rx} ry={rx * 0.38} fill={v > 0 ? mixc('#4a4048', '#ffe2a8', v) : '#4a4048'} stroke={WARM} strokeWidth={2} opacity={0.5 + 0.5 * cl(v * 2)}
            style={v > 0 ? {filter: `drop-shadow(0 0 ${16 * v}px rgba(255,200,130,0.9))`} : undefined} />
          {v > 0 && v < 1 && <ellipse cx={sx} cy={sy} rx={rx * (1 + 1.4 * v)} ry={rx * 0.38 * (1 + 1.4 * v)} fill="none" stroke="#ffe2a8" strokeWidth={3} opacity={1 - v} />}
        </g>
      );
    })}
  </g>
);

/** 鏡（中に映る男と、若い頃の残像） */
const Mirror: React.FC<{t: number; x: number; y: number; ghost: number; drain: number; o?: number}> = ({t, x, y, ghost, drain, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <defs>
      <clipPath id="r15dmir"><rect x={-200} y={-300} width={400} height={580} rx={190} /></clipPath>
      <linearGradient id="r15dglass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#2a3350" /><stop offset="1" stopColor="#0d1120" /></linearGradient>
    </defs>
    <rect x={-216} y={-316} width={432} height={612} rx={206} fill="none" stroke={C.gold} strokeWidth={10} />
    <rect x={-200} y={-300} width={400} height={580} rx={190} fill="url(#r15dglass)" />
    <g clipPath="url(#r15dmir)">
      {/* 若い頃の残像（明るく、背すじが伸びた同じ男） */}
      <g opacity={ghost * 0.75} style={{filter: `drop-shadow(0 0 18px rgba(255,217,138,0.8))`}}>
        <Fig t={t} x={-30} y={300} s={1.75} color="#fff1d6" dir={-1} ph={1} lean={-0.1} />
      </g>
      {/* 今の映り（色が抜けていく） */}
      <Fig t={t} x={20} y={300} s={1.7} color={mixc('#aeb6c8', ASH2, drain)} dir={-1} droop={0.4 + 0.8 * drain} lean={0.2 + 0.4 * drain} o={0.85} />
      <path d="M-160,-240 L-60,-300 M-170,-170 L-30,-260" stroke="rgba(255,255,255,0.18)" strokeWidth={10} strokeLinecap="round" />
    </g>
  </g>
);

/** 章カードの光：1本の光が a+0.35 で n 本に分かれる（分岐のチャイムと同じ瞬間） */
const SplitLight: React.FC<{t: number; a: number; b: number; n: number; gold?: number}> = ({t, a, b, n, gold = 0}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const T = a + 0.35;
  const stem = ramp(t, a, T);
  const sp = ramp(t, T + 0.1, T + 0.75);
  const flash = t >= T ? Math.exp(-(t - T) * 5) : 0;
  const X = 960, Y0 = 1010, YS = 830;
  const ends = Array.from({length: n}, (_, i) => (n === 1 ? 0 : -1 + (2 * i) / (n - 1)));
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <line x1={X} y1={Y0} x2={X} y2={Y0 - (Y0 - YS) * stem} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.goldHi})`}} />
      {ends.map((e, i) => {
        const ex = X + e * 520, ey = 700 - (1 - Math.abs(e)) * 30;
        const col = gold > 0 ? mixc(n === 2 ? (i === 0 ? WARM : ASH) : C.goldHi, C.goldHi, gold) : n === 2 ? (i === 0 ? WARM : ASH) : C.goldHi;
        const d = `M${X},${YS} Q${X + e * 60},${YS - 90} ${ex},${ey}`;
        return <path key={i} d={d} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sp} style={{filter: `drop-shadow(0 0 10px ${col})`}} />;
      })}
      <circle cx={X} cy={YS} r={10 + 50 * flash} fill="#fff6e0" opacity={0.25 + 0.75 * flash} style={{filter: 'blur(6px)'}} />
    </svg>
  );
};

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number; dimK?: number};

// ---------- 本体 ----------
export const Body15D: React.FC<Body15DProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const END_ID = lines.some((l) => l.id === '917') ? '917' : 'end';
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const subAt = (id: string, n: number) => {
    const ss = subs.filter((s) => s.start >= S(id) - 0.01 && s.start < E(id) - 0.05);
    return ss[n] ? ss[n].start : S(id);
  };

  // ---- 強調テロップ（約2分40秒で5個＋結びの言葉。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '608', a: S('608') - 0.1, b: E('608') + 0.4, parts: [['「この人、', false], ['今は何もないんだな', true], ['」', false]], type: 'serif', size: 100},
    {id: '615', a: S('615') - 0.1, b: E('615') + 0.3, parts: [['自慢話を自分からすることは', false], ['厳禁', true]], type: 'stamp', size: 84},
  ];
  const SL: SlamT[] = [
    {id: '611', a: S('611') - 0.05, b: E('611') + 0.35, rows: [[['女性は、男の自慢話に', false]], [['1ミリも', true], ['興味がありません', false]]], size: 104},
    {id: '630', a: S('630') - 0.05, b: E('630') + 0.4, rows: [[['昔の自慢をやめた男だけが、', false]], [['人生後半も', false], ['女性に選ばれ続けます', true]]], size: 96, mode: 'zoom', dimK: 0.75},
    {id: '915', a: S('915') - 0.05, b: E('915') + 0.35, rows: [[['その小さな分かれ道が、', false]], [['今後イケおじになれるか', true], ['を決めます', false]]], size: 100, y: 600, dimK: 0.25},
  ];
  const dim = Math.max(0, ...TT.map((x) => fadeWin(t, x.a, x.b, 0.3)), ...SL.map((x) => fadeWin(t, x.a, x.b, 0.3) * (x.dimK ?? 1)));
  const hideHud = Math.max(0, ...TT.map((x) => fadeWin(t, x.a, x.b, 0.3)), ...SL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  const BIG: TelopWin[] = [{a: S('916') - 0.1, b: E('916') + 0.3, text: '恋にも欲にも、理屈があります'}];
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
    ...BIG,
  ];

  // ---- 山場の揺れと光：「過去の人」の引き出しが閉まる瞬間・5本が金色にそろう瞬間・10年後の自分が朝日に立つ瞬間 ----
  const SHUT = subAt('610', 2) + 0.9;
  const ALLGOLD = S('910') + 1.1;
  const FUTURE = subAt('915', 1) + 0.2;
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [SHUT, ALLGOLD, FUTURE];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.45 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.6 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const flash = Math.max(0, ...[ALLGOLD, FUTURE].map((b) => (t >= b ? Math.exp(-(t - b) * 6) : 0)));

  const bokeh = useBokeh(1510, 22);
  // 第6章は前半（昔の自慢）を冷たく、イケおじの話（622〜）から暖色が差し、結びでいちばん明るくなる
  const warmth = kf(t, [[0, 0.2], [S('622'), 0.2], [S('623'), 0.6], [S('c9'), 0.55], [S('911'), 0.8], [S('915'), 1]]);
  const tint = mixc(ASH, WARM, warmth);

  const g = {
    D1: win('601', '601', 0.35, 0.35),
    D2: win('602', '605'),
    D3: win('606', '608', 0.35, 0.35),
    D4: win('609', '609', 0.3, 0.3),
    D5: win('610', '610'),
    D6: win('611', '611', 0.35, 0.3),
    D7: win('612', '613'),
    D8: win('614', '614'),
    D9: win('615', '616'),
    D10: win('617', '618', 0.3, 0.3),
    D11: win('619', '621'),
    D12: win('622', '622'),
    D13: win('623', '625'),
    D14: win('626', '626'),
    D15: win('627', '627'),
    D16: win('628', '628', 0.3, 0.3),
    D17: win('629', '630', 0.3, 0.5),
    Z1: win('901', '902', 0.35, 0.35),
    Z2: [S('903') - 0.3, E('910') + 0.45] as const,
    Z3: win('911', '911', 0.35, 0.3),
    Z4: win('912', '914'),
    Z5: win('915', '915', 0.3, 0.35),
    Z6: win('916', '916', 0.3, 0.3),
  };
  const gEnd = [S(END_ID) - 0.3, duration] as const;

  // ---- 分かれ道マップ（右上）。第6章の間だけ。章カード・強調テロップの間は隠す ----
  const hudO = fadeWin(t, E('601') - 0.1, E('630') + 0.3, 0.4) * (1 - hideHud);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 2100} warm={0.35 + 0.5 * warmth + 0.15 * Math.sin(t * 0.07)} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 48% at ${50 + 18 * Math.sin(t * 0.05)}% 38%, ${tint}${warmth > 0.5 ? '22' : '14'} 0%, transparent 72%)`}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={i % 2 ? tint : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          {/* ===== 章カード（分岐のチャイムと同時に光が分かれる） ===== */}
          <ChapterCard t={t} a={0} b={E('c6') + 0.25} no="第6章　分かれ道⑤" num="06" title={['昔の自慢をやめられる男']} size={84} color={WARM2} />
          <SplitLight t={t} a={S('c6')} b={E('c6') + 0.25} n={2} />
          <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title={['10年後の顔は、', '今日の5つの分かれ道で決まる']} size={76} color={C.goldHi} />
          <SplitLight t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} n={5} gold={r(S('c9') + 1.4, 0.8)} />

          {/* ===== 601：5つ目の分かれ道は、口から出る言葉（大きな分かれ道マップの⑤が光る） ===== */}
          <Shot t={t} w={g.D1} enter="zoom" exit="zoom" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('601');
              return (
                <>
                  <ForkMap t={t} o={r(a - 0.3)} cur={5} shown={5} x={170} y={210} s={1.9} />
                  <Svg>
                    <Bust t={t} x={1400} y={640} s={2.1} color={MAN} />
                    {Array.from({length: 7}, (_, i) => {
                      const q = ((t * 0.5 + i / 7) % 1);
                      return <circle key={i} cx={1470 + q * 260} cy={560 - q * 120 + Math.sin(q * 9 + i) * 20} r={7 * (1 - q) + 3} fill={C.goldHi} opacity={r(a + 0.5) * Math.sin(Math.PI * q)} style={{filter: `drop-shadow(0 0 8px ${C.goldHi})`}} />;
                    })}
                  </Svg>
                  <Label o={r(a + 0.6)} x={1400} y={200} text={<>口から出る<span style={{color: C.goldHi}}>言葉</span></>} size={72} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 602〜605：年を取るほど増える「話せる昔」。男の口からセピアの昔カードが3枚飛び出す ===== */}
          <Shot t={t} w={g.D2} enter="whipL" exit="whipL" cam={[1.0, 1.06, 20, -30, 0, -10]}>
            {(() => {
              const a = S('602');
              const from = (ta: number) => r(ta - 0.1, 0.55);
              return (
                <>
                  <Svg><ellipse cx={1180} cy={760} rx={380} ry={150} fill={SEPIA} opacity={0.1} style={{filter: 'blur(40px)'}} /><Dinner t={t} x={1180} y={830} s={0.8} lamp={0} /></Svg>
                  <Label o={r(a + 0.1)} x={760} y={70} text={<>年を取るほど増える「<span style={{color: SEPIA}}>話せる昔</span>」</>} size={56} />
                  <TalkCard t={t} x={520} y={230} p={from(S('603'))} text="契約を取りまくった話" icon="contract" rot={-3} />
                  <TalkCard t={t} x={600} y={400} p={from(S('604'))} text="昔はけっこう遊んでいた話" icon="party" rot={2} ph={1} />
                  <TalkCard t={t} x={540} y={570} p={from(S('605'))} text="徹夜しても平気だった話" icon="night" rot={-2} ph={2} />
                  <Svg>
                    {[S('603'), S('604'), S('605')].map((ta, i) => {
                      const q = ramp(t, ta - 0.1, ta + 0.5);
                      return q > 0 && q < 1 ? <circle key={i} cx={980 - q * 340} cy={680 - q * (390 - i * 170)} r={12} fill={SEPIA} opacity={1 - q} /> : null;
                    })}
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 606〜608：本人は盛り上げているつもり／聞いている女性の頭の中（画面が2つに割れる） ===== */}
          <Shot t={t} w={g.D3} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('606'), b = S('607');
              const split = r(b, 0.7);
              const think = r(subAt('607', 1), 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: -400, right: -400, top: -200, bottom: -400, background: `linear-gradient(90deg, rgba(255,176,112,${0.1 * (1 - split * 0.5)}) 0%, transparent 50%, rgba(125,132,153,${0.14 * split}) 100%)`}} />
                  <Svg>
                    <g transform={`translate(0,${Math.abs(Math.sin(t * 7)) * -6 * (1 - split)})`}>
                      <Bust t={t * 1.6} x={560} y={700} s={2.2} color={MAN} />
                    </g>
                    {(1 - split) > 0 && Array.from({length: 6}, (_, i) => {
                      const q = ((t * 0.8 + i / 6) % 1);
                      return <path key={i} d={`M${420 + i * 50},${420 - q * 140} l8,-16 l8,16 l-8,16 Z`} fill={WARM} opacity={r(a + 0.3) * (1 - split) * Math.sin(Math.PI * q)} />;
                    })}
                    <Bust t={t} x={1400} y={700} s={2.2} color={WOMAN} female ph={2} />
                    <line x1={960} y1={160} x2={960} y2={160 + 700 * split} stroke="rgba(255,245,230,0.35)" strokeWidth={3} strokeDasharray="10 12" />
                  </Svg>
                  <Say x={560} y={250} p={r(a + 0.1, 0.4)} lines={['……']} size={40} tail="b" />
                  <Label o={r(a + 0.4) * (1 - split)} x={960} y={110} text={<>本人は、<span style={{color: WARM}}>場を盛り上げているつもり</span></>} size={54} />
                  <Label o={split} x={1300} y={120} text="聞いている女性の頭の中" size={40} color={WOMAN} font={SANS} />
                  <Say x={1400} y={250} p={think} lines={['……']} size={44} think tail="b" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 609：昔の自慢は「今の自分に話せることがない男のサイン」として届く ===== */}
          <Shot t={t} w={g.D4} enter="fade" exit="whipL" cam={[1.0, 1.06, -20, 10]}>
            {(() => {
              const a = S('609'), b = subAt('609', 1);
              const fly = ramp(t, a + 0.4, b + 0.2);
              const [px, py] = [560 + 820 * fly, 430 - Math.sin(Math.PI * fly) * 140];
              return (
                <>
                  <Svg>
                    <Bust t={t} x={520} y={720} s={1.9} color={MAN} />
                    <Bust t={t} x={1420} y={720} s={1.9} color={WOMAN} female ph={2} />
                    <path d={`M560,430 Q980,${290} 1380,430`} fill="none" stroke={SEPIA} strokeWidth={3} strokeDasharray="6 12" opacity={0.6} />
                    {fly > 0 && fly < 1 && <circle cx={px} cy={py} r={22} fill={SEPIA} style={{filter: `drop-shadow(0 0 16px ${SEPIA})`}} />}
                    {fly >= 1 && <circle cx={1420} cy={500} r={60 + 140 * r(b + 0.2, 0.6)} fill="none" stroke={C.crimsonHi} strokeWidth={4} opacity={1 - r(b + 0.2, 0.6)} />}
                  </Svg>
                  <TalkCard t={t} x={520} y={230} p={r(a - 0.1)} text="……" icon="talk" w={340} />
                  <Label o={r(a + 0.1)} x={960} y={90} text="昔の自慢は" size={52} color={C.dim} />
                  <Tag x={1060} y={250} o={r(b + 0.25)} text="今の自分に話せることがない男のサイン" color={C.crimsonHi} size={40} w={900} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 610：「すごいですね」と笑顔で返しながら、心の中であなたを「過去の人」に分類する ===== */}
          <Shot t={t} w={g.D5} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const b = subAt('610', 1), c = subAt('610', 2);
              const drop = ramp(t, c + 0.1, SHUT - 0.15);
              const shut = ramp(t, SHUT - 0.15, SHUT + 0.15);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={500} y={760} s={2.2} color={WOMAN} female ph={2} />
                    <Cabinet t={t} x={1180} y={640} o={r(c - 0.4, 0.5)} drop={drop} shut={shut} />
                  </Svg>
                  <Say x={520} y={330} p={r(b, 0.4)} lines={['すごいですね']} size={52} tail="b" />
                  <Label o={r(b + 0.2)} x={500} y={190} text="笑顔で返しながら" size={40} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 611：（強調テロップ）1ミリも興味がありません。背景は興味のない女性と、色の抜けていく昔カード ===== */}
          <Shot t={t} w={g.D6} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            <Svg>
              <Bust t={t} x={560} y={740} s={2.0} color={MAN} />
              <Bust t={t} x={1360} y={740} s={2.0} color={WOMAN} female ph={2} bow={-0.6} />
            </Svg>
            <TalkCard t={t} x={620} y={260} p={1} text="契約を取りまくった話" icon="contract" gray={0.8} />
          </Shot>

          {/* ===== 612〜613：男の価値は、自分の口で説明するものではない → 言わずとも感じ取ってくれる ===== */}
          <Shot t={t} w={g.D7} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('612'), a2 = subAt('612', 1), b = S('613');
              const calm = r(b, 0.8);
              return (
                <>
                  <Svg>
                    <Ground />
                    <Fig t={t} x={480} y={860} s={2.1} color={mixc(MAN, ASH, calm)} reach={0.8 * (1 - calm)} o={1 - 0.5 * calm} />
                    <ellipse cx={1180} cy={680} rx={170} ry={230} fill={WARM} opacity={0.18 * calm} style={{filter: 'blur(28px)'}} />
                    <Fig t={t} x={1180} y={860} s={2.1} color={mixc(MAN, WARM, 0.5)} o={calm} ph={1} />
                    <Fig t={t} x={1620} y={860} s={2.0} color={WOMAN} female dir={-1} ph={2} o={calm} />
                    {calm > 0 && [0, 1, 2].map((i) => {
                      const q = ((t * 0.6 + i / 3) % 1);
                      return <path key={i} d={`M${1250 + q * 240},${430} q${26 + 20 * q},70 0,140`} fill="none" stroke={WARM} strokeWidth={4} strokeLinecap="round" opacity={calm * Math.sin(Math.PI * q) * 0.8} />;
                    })}
                    {calm > 0.5 && <Heart x={1620} y={430 - 20 * Math.sin(t * 2)} s={0.8} color={WOMAN} o={r(b + 1.0)} />}
                  </Svg>
                  <Tag x={480} y={260} o={r(a + 0.1)} text="自分の口で説明する価値" color={C.crimsonHi} size={42} w={720} strike={r(a2 + 0.6, 0.5)} />
                  <Label o={r(a - 0.1)} x={960} y={110} text={<>男の<span style={{color: C.goldHi}}>価値</span>は</>} size={60} />
                  <Say x={900} y={390} p={r(a + 0.2, 0.4) * (1 - r(b - 0.3, 0.4))} lines={['……']} size={44} tail="l" />
                  <TalkCard t={t} x={1260} y={560} p={r(a + 0.5, 0.5) * (1 - r(b - 0.3, 0.4))} text="契約を取りまくった話" icon="contract" rot={3} />
                  <Label o={calm} x={1150} y={230} text={<>女性は、言わずとも<span style={{color: WARM}}>感じ取る</span></>} size={46} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 614：自慢でマウントを取る男（昔カードを積んだ台の上から見下ろす）を、女性は何より嫌う ===== */}
          <Shot t={t} w={g.D8} enter="whipL" exit="fade" cam={[1.02, 1.07, 0, -20]}>
            {(() => {
              const a = S('614'), b = subAt('614', 1);
              const leave = ramp(t, b + 0.1, E('614') + 0.4);
              const ics: IconK[] = ['contract', 'party', 'night', 'contract'];
              return (
                <>
                  <Svg>
                    <Ground />
                    {ics.map((ic, i) => {
                      const p = r(a - 0.2 + i * 0.18, 0.35);
                      const w2 = 420 - i * 60, yy = 860 - (i + 1) * 70;
                      return (
                        <g key={i} opacity={p} transform={`translate(0,${(1 - p) * -60})`}>
                          <rect x={640 - w2 / 2} y={yy} width={w2} height={66} rx={4} fill={SEPIA_BG} stroke={SEPIA} strokeWidth={3} />
                          <Icon kind={ic} x={640} y={yy + 33} s={0.55} t={t} col="#e2cfa8" />
                        </g>
                      );
                    })}
                    <Fig t={t} x={640} y={860 - 4 * 70} s={1.9} color={MAN} lean={-0.2} reach={0.4} o={r(a + 0.4)} />
                    <Fig t={t} x={1180 + 520 * leave} y={860} s={2.0} color={WOMAN} female dir={leave > 0.02 ? 1 : -1} walk={leave > 0.02 && leave < 0.98 ? 1 : 0} ph={2} />
                  </Svg>
                  <Label o={r(a + 0.2)} x={960} y={110} text={<>自慢で<span style={{color: C.crimsonHi}}>マウント</span>を取る男</>} size={60} />
                  <Tag x={1260} y={260} o={r(b)} text="女性は、何より嫌う" color={C.crimsonHi} size={44} w={620} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 615（強調テロップ「厳禁」）〜616：女性から聞かれた時だけ、サラッと ===== */}
          <Shot t={t} w={g.D9} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('616'), b = subAt('616', 1);
              const reply = r(b - 0.3, 0.3) * (1 - r(b + 0.9, 0.3));
              const warm2 = r(b + 0.9, 0.6);
              return (
                <>
                  <Svg>
                    <Ground />
                    <ellipse cx={960} cy={700} rx={520} ry={240} fill={WARM} opacity={0.12 * warm2} style={{filter: 'blur(30px)'}} />
                    <Fig t={t} x={720} y={860} s={2.1} color={mixc(MAN, WARM, 0.35 * warm2)} />
                    <Fig t={t} x={1220} y={860} s={2.0} color={WOMAN} female dir={-1} ph={2} />
                    {warm2 > 0 && <Heart x={1240} y={440 - 20 * Math.sin(t * 2)} s={0.7} color={WOMAN} o={warm2} />}
                  </Svg>
                  <Say x={1260} y={300} p={r(a + 0.1, 0.4)} lines={['？']} size={56} tail="b" />
                  <Say x={720} y={300} p={reply} lines={['……']} size={40} tail="b" gold />
                  <Tag x={960} y={110} o={r(a + 0.2)} text="女性から聞かれた時だけ" color={C.goldHi} size={46} w={760} />
                  <Label o={r(b + 0.2)} x={960} y={210} text={<><span style={{color: C.goldHi}}>サラッと</span>話す</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 617〜618：もう1つ、やめるべきもの → 若い頃の自分と、今の自分を比べること ===== */}
          <Shot t={t} w={g.D10} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('617'), b = S('618');
              const flip = ramp(t, b - 0.1, b + 0.4);
              const sc = Math.abs(Math.cos(Math.PI * flip));
              const cmp = r(subAt('618', 1) - 0.2, 0.6);
              return (
                <>
                  <div style={{position: 'absolute', left: 360, top: 120, width: 1200, display: 'flex', gap: 40, justifyContent: 'center'}}>
                    <div style={{width: 480, height: 130, borderRadius: 14, border: `2px solid ${SEPIA}`, background: 'rgba(14,16,30,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: r(a - 0.2),
                      position: 'relative', fontFamily: SERIFB, fontSize: 42, color: C.dim, whiteSpace: 'nowrap'}}>
                      <span style={{color: SEPIA}}>①</span>昔の自慢
                      <div style={{position: 'absolute', left: 50, right: 50, top: '50%', height: 5, background: C.crimsonHi, boxShadow: `0 0 10px ${C.crimsonHi}`}} />
                    </div>
                    <div style={{width: 600, height: 130, borderRadius: 14, border: `2px ${flip > 0.5 ? 'solid' : 'dashed'} ${flip > 0.5 ? C.goldHi : 'rgba(255,245,230,0.5)'}`, background: 'rgba(14,16,30,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
                      opacity: r(a + 0.5), transform: `scaleX(${Math.max(0.02, sc)})`, fontFamily: SERIFB, fontSize: 42, color: C.ink, whiteSpace: 'nowrap'}}>
                      <span style={{color: C.goldHi}}>②</span>{flip > 0.5 ? '若い頃の自分と比べる' : '？'}
                    </div>
                  </div>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.2))} x={960} y={30} text="もう1つ、やめるべきもの" size={52} color={C.dim} />
                  <Svg>
                    <Ground />
                    <g opacity={cmp * 0.8} style={{filter: 'drop-shadow(0 0 18px rgba(255,217,138,0.7))'}}>
                      <Fig t={t} x={620} y={860} s={2.1} color="#fff1d6" ph={1} lean={-0.1} />
                    </g>
                    <Fig t={t} x={1300} y={860} s={2.1} color={mixc(MAN, ASH, 0.4)} dir={-1} droop={0.3} o={cmp} />
                    <g opacity={cmp} stroke={C.goldHi} strokeWidth={5} fill="none" strokeLinecap="round">
                      <path d="M800,560 L1120,560 M1090,535 L1120,560 L1090,585" />
                      <path d="M1120,620 L800,620 M830,595 L800,620 L830,645" />
                    </g>
                  </Svg>
                  <Label o={cmp} x={620} y={360} text="若い頃の自分" size={40} color={C.goldHi} font={SANS} />
                  <Label o={cmp} x={1300} y={360} text="今の自分" size={40} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 619〜621：鏡を見てため息。鏡の中に若い頃の残像が重なって消え、表情から生気が抜けていく ===== */}
          <Shot t={t} w={g.D11} enter="fade" exit="whipL" cam={[1.0, 1.07, 20, -30, 0, -10]}>
            {(() => {
              const a = S('619'), b = S('620'), b2 = subAt('620', 1), c = S('621');
              const ghost = r(b - 0.2, 0.6) * (1 - r(E('620') - 0.2, 0.8));
              const drain = kf(t, [[a, 0], [E('620'), 0.25], [subAt('621', 1), 0.55], [E('621'), 1]]);
              const sigh = ((t - a) % 2.2) / 2.2;
              return (
                <>
                  <Svg>
                    <Ground y={900} />
                    <Mirror t={t} x={1260} y={580} ghost={ghost} drain={drain} />
                    <Fig t={t} x={760} y={900} s={2.3} color={mixc(MAN, ASH2, drain)} droop={0.5 + 0.7 * drain} lean={0.25 + 0.4 * drain} />
                    {t > a && <path d={`M${840 + sigh * 90},${470 - sigh * 60} q20,-20 40,0 q20,20 40,0`} fill="none" stroke="rgba(220,225,235,0.7)" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(Math.PI * sigh) * (1 - r(c, 0.5))} />}
                    {drain > 0.3 && Array.from({length: 9}, (_, i) => {
                      const q = ((t * 0.4 + i / 9) % 1);
                      return <circle key={i} cx={760 + Math.sin(i * 2.3 + t) * (40 + 80 * q)} cy={640 - q * 380} r={5 + 4 * (1 - q)} fill="#c8ccd8" opacity={(drain - 0.3) * Math.sin(Math.PI * q) * 0.9} />;
                    })}
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.2))} x={760} y={130} text="鏡を見て、ため息" size={56} />
                  <Say x={600} y={190} p={r(b, 0.4) * (1 - r(c - 0.2))} lines={['昔はもっと髪があった']} size={38} tail="r" />
                  <Say x={720} y={330} p={r(b2, 0.4) * (1 - r(c - 0.2))} lines={['昔はもっと体力があった']} size={38} tail="r" />
                  <Label o={r(c + 0.1)} x={760} y={130} text={<>この<span style={{color: C.crimsonHi}}>比べ癖</span>がある男は</>} size={56} />
                  <Label o={r(subAt('621', 1))} x={760} y={220} text="表情から生気が抜けていく" size={46} color={C.dim} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 622：イケおじになる男は、この2つをやめている（2枚のカードに金のチェック、暖色の男が歩き出す） ===== */}
          <Shot t={t} w={g.D12} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('622');
              const rows: [string, number][] = [['昔の自慢', a + 0.5], ['若い頃の自分と比べる', a + 1.0]];
              return (
                <>
                  <div style={{position: 'absolute', left: 170, top: 270}}>
                    {rows.map(([s, ta]) => (
                      <div key={s} style={{display: 'flex', alignItems: 'center', gap: 24, height: 120, opacity: r(ta - 0.6)}}>
                        <svg width={64} height={64} viewBox="0 0 46 46" style={{flex: 'none'}}>
                          <rect x={3} y={3} width={40} height={40} rx={6} fill="none" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                          <path d="M10,24 L20,34 L38,10" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - r(ta, 0.4))} />
                        </svg>
                        <span style={{fontFamily: SERIFB, fontSize: 50, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2, position: 'relative'}}>
                          {s}
                          <span style={{position: 'absolute', left: 0, top: '52%', height: 5, width: `${r(ta, 0.4) * 100}%`, background: C.goldHi, boxShadow: `0 0 10px ${C.goldHi}`}} />
                        </span>
                        <span style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, opacity: r(ta + 0.2), letterSpacing: 4}}>やめる</span>
                      </div>
                    ))}
                  </div>
                  <Svg>
                    <Ground />
                    <ellipse cx={1450} cy={680} rx={160} ry={220} fill={WARM} opacity={0.2 * r(a + 0.8)} style={{filter: 'blur(26px)'}} />
                    <Fig t={t} x={1350 + 120 * ramp(t, a, E('622') + 0.3)} y={860} s={2.1} color={mixc(MAN, WARM, 0.6)} walk={1} />
                  </Svg>
                  <Label o={r(a + 0.1)} x={960} y={110} text={<><span style={{color: WARM}}>イケおじ</span>になる男は、この2つをやめている</>} size={54} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 623〜625：話すのは、昔ではなく、今ハマっていること（暖色の今カード2枚） ===== */}
          <Shot t={t} w={g.D13} enter="fade" exit="whipL" cam={[1.0, 1.06, -20, 20]}>
            {(() => {
              const a = S('623'), b = S('624'), c = S('625');
              const lean = r(b + 0.4, 0.8);
              return (
                <>
                  <Svg>
                    <Dinner t={t} x={960} y={860} s={0.85} lamp={0} bow={0.3 * lean} />
                    <ellipse cx={960} cy={760} rx={420} ry={160} fill={WARM} opacity={0.1 + 0.1 * lean} style={{filter: 'blur(40px)'}} />
                    {lean > 0 && [0, 1, 2].map((i) => {
                      const q = ((t * 0.5 + i / 3) % 1);
                      return <Heart key={i} x={1160 + i * 40} y={560 - q * 120} s={0.5} color={WOMAN} o={lean * Math.sin(Math.PI * q)} />;
                    })}
                  </Svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: r(a - 0.1), fontFamily: SERIF, fontSize: 56, paddingRight: 120, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>
                    話すのは、
                    <span style={{position: 'relative', color: SEPIA, margin: '0 6px'}}>
                      昔
                      <span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 6, background: C.crimsonHi, transform: `scaleX(${r(subAt('623', 0) + 0.9, 0.4)})`, transformOrigin: 'left'}} />
                    </span>
                    ではなく、<span style={{color: WARM, textShadow: '0 0 26px rgba(255,176,112,0.7)'}}>今ハマっていること</span>
                  </div>
                  <TalkCard t={t} x={560} y={300} p={r(b - 0.1, 0.5)} text="今月初めて作った料理" icon="pan" now w={600} />
                  <TalkCard t={t} x={1280} y={300} p={r(c - 0.1, 0.5)} text="先週、やっと上がれたジムの重さ" icon="barbell" now w={700} size={34} ph={1} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 626：自分の話より、相手が今ハマっていることを聞く（会話の矢印が相手へ向く） ===== */}
          <Shot t={t} w={g.D14} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('626'), b = subAt('626', 1);
              const grow = r(b + 0.2, 0.8);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={520} y={740} s={2.0} color={mixc(MAN, WARM, 0.4)} bow={0.4 * grow} />
                    <Bust t={t} x={1400} y={740} s={2.0} color={WOMAN} female ph={2} />
                    <path d={`M700,520 Q960,${420 + 8 * Math.sin(t * 2)} 1220,520`} fill="none" stroke={WARM} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - r(b - 0.1, 0.6)} />
                    <path d="M1190,500 L1222,522 L1186,538" fill="none" stroke={WARM} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={r(b + 0.4)} />
                    {grow > 0 && [0, 1, 2, 3, 4].map((i) => {
                      const q = ((t * 0.45 + i / 5) % 1);
                      return <path key={i} d={`M${1300 + i * 50},${400 - q * 160} l7,-14 l7,14 l-7,14 Z`} fill={WARM} opacity={grow * Math.sin(Math.PI * q)} />;
                    })}
                  </Svg>
                  <TalkCard t={t} x={520} y={260} p={r(a) * (1 - 0.7 * r(b, 0.5))} text="自分の話" icon="talk" now w={340} gray={r(b, 0.5)} />
                  <Say x={1400} y={250} p={grow} lines={['……']} size={44} tail="b" gold />
                  <Label o={r(b + 0.1)} x={960} y={100} text={<>相手が<span style={{color: WARM}}>今ハマっていること</span>を聞く</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 627：若い頃と比べる代わりに、去年の自分より良くなったところを見る（階段） ===== */}
          <Shot t={t} w={g.D15} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('627'), b = subAt('627', 1);
              const swing = r(b - 0.1, 0.8);
              const steps: [number, number, string, string][] = [[1040, 760, '去年', mixc(MAN, WARM, 0.2)], [1440, 640, '今', mixc(MAN, WARM, 0.7)]];
              return (
                <>
                  <Svg>
                    <Ground />
                    {/* 若い頃（霧の中の遠い台） */}
                    <g opacity={0.6 - 0.35 * swing}>
                      <rect x={220} y={700} width={320} height={160} fill="rgba(125,132,153,0.18)" stroke="rgba(200,204,216,0.4)" strokeWidth={2} strokeDasharray="8 8" />
                      <Fig t={t} x={380} y={700} s={1.5} color="#e7e1d2" ph={1} o={0.6} />
                      {swing > 0.5 && <path d="M320,560 L440,680 M440,560 L320,680" stroke={C.crimsonHi} strokeWidth={8} strokeLinecap="round" opacity={(swing - 0.5) * 2} />}
                    </g>
                    {steps.map(([x, y], i) => <rect key={i} x={x - 180} y={y} width={360} height={862 - y} fill={i ? '#3a2c24' : '#2a2630'} stroke={i ? WARM : 'rgba(217,179,106,0.5)'} strokeWidth={3} />)}
                    <Fig t={t} x={1040} y={760} s={1.6} color={steps[0][3]} ph={0.5} o={0.75} />
                    <ellipse cx={1440} cy={500} rx={140} ry={200} fill={WARM} opacity={0.22 * swing} style={{filter: 'blur(24px)'}} />
                    <Fig t={t} x={1440} y={640} s={1.75} color={steps[1][3]} dir={-1} />
                    {/* 視線：若い頃（灰の点線）から、去年（金の矢印）へ */}
                    <path d="M1410,345 Q900,220 470,560" fill="none" stroke="rgba(200,204,216,0.6)" strokeWidth={4} strokeDasharray="6 12" opacity={r(a + 0.2) * (1 - swing)} />
                    <path d="M1410,355 Q1220,330 1085,470" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - swing} style={{filter: `drop-shadow(0 0 8px ${C.goldHi})`}} />
                    <path d="M1180,640 L1300,560" stroke={WARM} strokeWidth={7} strokeLinecap="round" opacity={r(b + 0.6)} />
                    <path d="M1272,552 L1304,556 L1294,586" fill="none" stroke={WARM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={r(b + 0.6)} />
                  </Svg>
                  <Label o={r(a - 0.1)} x={380} y={890 - 120} text="若い頃" size={40} color={C.dim} font={SANS} />
                  <Label o={r(a + 0.1)} x={1040} y={800} text="去年" size={42} color={C.ink} font={SANS} />
                  <Label o={r(a + 0.1)} x={1440} y={680} text="今" size={46} color={WARM} font={SANS} />
                  <Label o={r(a) * (1 - r(b - 0.2, 0.3))} x={900} y={100} text={<><span style={{color: C.dim}}>若い頃の自分</span>と比べる代わりに</>} size={54} />
                  <Label o={r(b + 0.1)} x={900} y={100} text={<><span style={{color: WARM}}>去年の自分</span>より良くなったところを見る</>} size={54} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 628：居心地のいい場所から出て、新しいことを始めた男には、話せる「今」がある ===== */}
          <Shot t={t} w={g.D16} enter="whipL" exit="fade" cam={[1.0, 1.06, 30, -30]}>
            {(() => {
              const a = S('628'), b = subAt('628', 1), c = subAt('628', 2);
              const walk = ramp(t, a + 0.2, b + 0.6);
              const out = r(c - 0.2, 0.6);
              const ics: IconK[] = ['pan', 'barbell', 'note'];
              const mx = 560 + 640 * walk;
              return (
                <>
                  <Svg>
                    <Ground />
                    <ellipse cx={560} cy={850} rx={300} ry={70} fill="rgba(125,132,153,0.16)" stroke="rgba(200,204,216,0.5)" strokeWidth={3} strokeDasharray="10 10" />
                    <ellipse cx={1480} cy={600} rx={300} ry={300} fill={WARM} opacity={0.08 + 0.12 * out} style={{filter: 'blur(40px)'}} />
                    <Fig t={t} x={mx} y={860} s={2.1} color={mixc(MAN, WARM, 0.2 + 0.5 * walk)} walk={walk > 0.02 && walk < 0.98 ? 1 : 0} />
                    {ics.map((ic, i) => {
                      const p = r(c - 0.2 + i * 0.25, 0.5);
                      const [ix, iy] = [mx - 170 + i * 170, 420 - (i === 1 ? 50 : 0) + Math.sin(t * 1.5 + i) * 8];
                      return (
                        <g key={i} opacity={p} transform={`translate(${ix},${iy}) scale(${0.6 + 0.4 * out3(p)}) translate(${-ix},${-iy})`}>
                          <circle cx={ix} cy={iy} r={62} fill="rgba(60,30,20,0.85)" stroke={WARM} strokeWidth={3} style={{filter: 'drop-shadow(0 0 14px rgba(255,176,112,0.6))'}} />
                          <Icon kind={ic} x={ix} y={iy} s={0.9} t={t} col={WARM} />
                        </g>
                      );
                    })}
                  </Svg>
                  <Label o={r(a)} x={560} y={790} text="居心地のいい場所" size={36} color={C.dim} font={SANS} />
                  <Label o={r(b)} x={960} y={110} text="新しいことを始めた男には" size={50} color={C.dim} />
                  <Label o={out} x={960} y={190} text={<>話せる「<span style={{color: WARM}}>今</span>」がある</>} size={64} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 629〜630：10年後ミラー k=0.9。今を話す男（暖色）と、昔の自慢を抱えた男（灰色）。630 は強調テロップ ===== */}
          <Shot t={t} w={g.D17} enter="fade" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('629');
              const k = kf(t, [[a - 0.3, 0.7], [E('629'), 0.9]]);
              const gap = 120 + 260 * k;
              const lx = 960 - gap * 0.62, rx = 960 + gap * 0.62;
              const drop = r(a + 0.6, 1.2);
              return (
                <>
                  <Svg>
                    <MirrorPair t={t} k={k} x={960} y={840} s={1.6} />
                    {(['pan', 'barbell'] as IconK[]).map((ic, i) => (
                      <g key={i} transform={`translate(${lx - 70 + i * 140},${330 + Math.sin(t * 1.6 + i) * 8})`}>
                        <circle r={50} fill="rgba(60,30,20,0.85)" stroke={WARM} strokeWidth={3} />
                        <Icon kind={ic} x={0} y={0} s={0.7} t={t} col={WARM} />
                      </g>
                    ))}
                    {(['contract', 'night'] as IconK[]).map((ic, i) => (
                      <g key={i} transform={`translate(${rx - 70 + i * 140},${330 + Math.sin(t * 1.2 + i) * 5})`} opacity={0.85}>
                        <rect x={-50} y={-40} width={100} height={80} rx={4} fill={SEPIA_BG} stroke={SEPIA} strokeWidth={3} />
                        <Icon kind={ic} x={0} y={0} s={0.6} t={t} col="#e2cfa8" />
                      </g>
                    ))}
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(E('629')))} x={960} y={100} text={<>だから、<span style={{color: SEPIA}}>昔の自慢</span>がいらなくなる</>} size={56} />
                  {drop > 0 && drop < 1 && <div style={{position: 'absolute', left: lx - 90, top: 260 + 400 * drop, opacity: 1 - drop, transform: `rotate(${drop * 40}deg)`, width: 180, height: 60, borderRadius: 4, background: SEPIA_BG, border: `3px solid ${SEPIA}`}} />}
                </>
              );
            })()}
          </Shot>

          {/* ===== 901〜902：10年後ミラー k=1.0。その差は、生まれつきの顔ではない ===== */}
          <Shot t={t} w={g.Z1} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('901'), b = S('902');
              const k = kf(t, [[a - 0.3, 0.6], [subAt('901', 1), 1.0]]);
              return (
                <>
                  <Svg><MirrorPair t={t} k={k} x={960} y={840} s={1.6} /></Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.2))} x={960} y={100} text={<>人生後半で<span style={{color: WARM}}>イケおじになる男</span>と、<span style={{color: ASH}}>老けて見えるだけの男</span></>} size={50} />
                  <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: r(b), fontFamily: SERIF, fontSize: 62, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>
                    その差は、
                    <span style={{position: 'relative', color: C.dim}}>
                      生まれつきの顔
                      <span style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 7, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`, transform: `scaleX(${r(b + 1.0, 0.4)})`, transformOrigin: 'left'}} />
                    </span>
                    ではない
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 903〜910：5つの分かれ道の振り返り（大きな分かれ道マップが1本ずつ金色に → 5本そろう） ===== */}
          <Shot t={t} w={g.Z2} enter="zoom" exit="fade" cam={[1.0, 1.03]}>
            {(() => {
              const ids = ['903', '905', '907', '909', '910'];
              const subs2: (string | null)[] = ['904', '906', '908', null, null];
              const names = ['経験をどう受け取ってきたか', '毎日何を食べているか', '居心地のいい場所から出られるか', '毎週誰と会っているか', '昔の自慢をやめられるか'];
              const sublines = ['昔モテなかった男ほど、ズルいくらいイケおじになる', '50代で急にモテる男は、40代で食べるものを変えています', '素直な男性ほど、女を虜にするイケおじになれます'];
              const icons: IconK[] = ['up', 'bowl', 'door', 'group', 'talk'];
              const cur = ids.reduce((k, id, i) => (t >= S(id) - 0.15 ? i + 1 : k), 0);
              const all = r(ALLGOLD - 0.2, 0.6);
              return (
                <>
                  <ForkMap t={t} o={r(g.Z2[0] + 0.1, 0.6)} cur={all > 0.5 ? 0 : cur} shown={5} all={all} x={90} y={250} s={1.85} />
                  {all > 0 && <Svg><ellipse cx={440} cy={480} rx={420 + 60 * all} ry={330 + 40 * all} fill={C.goldHi} opacity={0.14 * all * (0.85 + 0.15 * Math.sin(t * 3))} style={{filter: 'blur(40px)'}} /></Svg>}
                  <div style={{position: 'absolute', left: 900, top: 150, width: 960}}>
                    {names.map((nm, i) => {
                      const on = i + 1 === cur && all < 0.5;
                      const p = r(S(ids[i]) - 0.2, 0.45);
                      const sid = subs2[i];
                      const sp = sid ? r(S(sid) - 0.1, 0.45) * (1 - (i + 1 < cur ? 1 : 0)) : 0;
                      const gold = i + 1 < cur || all > 0;
                      return (
                        <div key={i} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 22, minHeight: 96, marginBottom: sp > 0 ? 62 * sp : 6, padding: '6px 18px', borderRadius: 14, opacity: 0.18 + 0.82 * p,
                          background: on ? 'rgba(255,190,120,0.14)' : 'transparent', border: `2px solid ${on ? C.goldHi : 'transparent'}`, transform: `translateX(${(1 - out3(p)) * 40}px)`,
                          boxShadow: on ? '0 0 30px rgba(255,217,138,0.25)' : undefined}}>
                          <svg width={78} height={78} viewBox="-50 -50 100 100" style={{flex: 'none', overflow: 'visible'}}>
                            <circle r={44} fill={gold || on ? 'rgba(255,217,138,0.18)' : 'rgba(14,16,30,0.8)'} stroke={gold || on ? C.goldHi : 'rgba(255,245,230,0.4)'} strokeWidth={3} />
                            <Icon kind={icons[i]} x={0} y={0} s={0.62} t={t} col={gold || on ? C.goldHi : 'rgba(255,245,230,0.6)'} />
                          </svg>
                          <div style={{fontFamily: SERIFB, fontSize: 44, color: on ? C.goldHi : gold ? C.ink : C.dim, whiteSpace: 'nowrap', letterSpacing: 2}}>
                            <span style={{fontFamily: SANS, fontSize: 30, color: C.gold, marginRight: 14}}>{i + 1}つ目</span>{nm}
                          </div>
                          {sid && sp > 0 && (
                            <div style={{position: 'absolute', left: 120, top: 92, opacity: sp, fontFamily: SERIFB, fontSize: 32, color: WARM, whiteSpace: 'nowrap', letterSpacing: 1, textShadow: '0 0 18px rgba(255,176,112,0.6)'}}>{sublines[i]}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <Label o={all} x={440} y={130} text={<>5本とも、<span style={{color: C.goldHi}}>今日から選べる</span></>} size={50} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 911：40代・50代のあなたは、まだどちらにも転べます（分かれ道の真ん中に立つ男） ===== */}
          <Shot t={t} w={g.Z3} enter="fade" exit="whipL" cam={[1.02, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const a = S('911'), b = subAt('911', 1);
              const sway = Math.sin(t * 1.4) * 0.35;
              return (
                <>
                  <Svg>
                    <Road t={t} x={960} y={860} s={1.35} warm={0.8} sun={0.4 + 0.2 * r(b)} />
                    <Fig t={t} x={960} y={900} s={2.0} color={MAN} lean={sway} />
                  </Svg>
                  <Label o={r(a + 0.1)} x={960} y={90} text="40代・50代のあなたは" size={52} color={C.dim} />
                  <Label o={r(b)} x={960} y={170} text={<>まだ<span style={{color: C.goldHi}}>どちらにも転べます</span></>} size={70} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 912〜914：3つの小さな分かれ道（チェックのたびに暖色の道に踏み石が灯り、男が1歩進む） ===== */}
          <Shot t={t} w={g.Z4} enter="whipL" exit="fade" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const at = [S('912'), S('913'), S('914')];
              const ck = [E('912') - 0.6, E('913') - 0.6, E('914') - 0.6];
              const items: [string, IconK][] = [['明日の昼、定食に小鉢を1つ足す', 'bowl'], ['今月、何か1つ、初心者として習い始める', 'note'], ['来週の飲み会に、いつもと違う誰かを1人呼ぶ', 'friends']];
              const cur = at.reduce((k, a2, i) => (t >= a2 - 0.2 ? i : k), 0);
              const stones = ck.map((c) => ramp(t, c, c + 0.6));
              const m = kf(t, [[ck[0], 0], [ck[0] + 0.7, 0.2], [ck[1], 0.2], [ck[1] + 0.7, 0.42], [ck[2], 0.42], [ck[2] + 0.7, 0.64]]);
              const [mx, my] = qb(LP, m);
              const RX = 1560, RY = 880, RS = 0.95;
              return (
                <>
                  <Svg>
                    <Road t={t} x={RX} y={RY} s={RS} warm={0.6 + 0.4 * stones[2]} stones={stones} sun={0.3 + 0.6 * stones[2]} />
                    <Fig t={t} x={RX + mx * RS} y={RY + my * RS + 30 * (1 - m)} s={1.5 * (1 - 0.55 * m)} color={mixc(MAN, WARM, 0.3 + 0.6 * m)} walk={stones.some((v) => v > 0.02 && v < 0.98) ? 1 : 0} dir={-1} />
                  </Svg>
                  <div style={{position: 'absolute', left: 60, top: 190, width: 1060, padding: '26px 30px 18px', borderRadius: 14, background: 'linear-gradient(160deg, rgba(20,26,48,0.92), rgba(8,10,20,0.92))', border: `1.5px solid ${C.gold}`, boxShadow: '0 0 40px rgba(217,179,106,0.15)'}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 8}}>3つの小さな分かれ道</div>
                    <div style={{height: 1, background: `linear-gradient(90deg, ${C.gold}, transparent)`, margin: '12px 0 6px'}} />
                    {items.map(([s, ic], i) => {
                      const p = r(at[i] - 0.3), c2 = r(ck[i], 0.4), on = i === cur;
                      return (
                        <div key={s} style={{display: 'flex', alignItems: 'center', gap: 18, height: 104, opacity: 0.2 + 0.8 * p, transform: `translateX(${(1 - p) * -30}px)`, borderRadius: 10, padding: '0 12px', background: on ? 'rgba(255,190,120,0.12)' : 'transparent'}}>
                          <svg width={50} height={50} viewBox="0 0 46 46" style={{flex: 'none'}}>
                            <rect x={3} y={3} width={40} height={40} rx={6} fill="none" stroke={on ? C.goldHi : 'rgba(255,245,230,0.6)'} strokeWidth={3} />
                            <path d="M10,24 L20,34 L38,10" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - c2)} />
                          </svg>
                          <svg width={84} height={84} viewBox="-55 -55 110 110" style={{flex: 'none', overflow: 'visible'}}><Icon kind={ic} x={0} y={0} t={t} col={on || c2 > 0.5 ? WARM : 'rgba(255,245,230,0.6)'} /></svg>
                          <span style={{fontFamily: SERIFB, fontSize: 38, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 1}}>{s}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 915：（強調テロップ）その小さな分かれ道が、今後イケおじになれるかどうかを決めます。朝日の道の先に10年後の自分が立つ ===== */}
          <Shot t={t} w={g.Z5} enter="fade" exit="fade" cam={[1.0, 1.06, 0, 0, 0, 10]}>
            {(() => {
              const a = S('915');
              const fut = r(FUTURE - 0.3, 1.0);
              const [fx, fy] = qb(LP, 0.86), [gx, gy] = qb(RP, 0.86);
              const RS = 1.5, RX = 960, RY = 930;
              return (
                <>
                  <Svg>
                    <Road t={t} x={RX} y={RY} s={RS} warm={1} stones={[1, 1, 1]} sun={0.6 + 0.4 * fut} />
                    <g opacity={0.35 + 0.65 * fut} style={{filter: `drop-shadow(0 0 ${10 + 26 * fut}px rgba(255,214,150,0.95))`}}>
                      <Fig t={t} x={RX + fx * RS} y={RY + fy * RS} s={0.95} color="#ffe9c8" ph={1} />
                    </g>
                    <Fig t={t * 0.7} x={RX + gx * RS} y={RY + gy * RS} s={0.85} color={ASH} droop={1.1} lean={0.55} o={0.45 * (1 - 0.5 * fut)} />
                    <Fig t={t} x={RX + qb(LP, 0.5)[0] * RS} y={RY + qb(LP, 0.5)[1] * RS + 20} s={1.35} color={mixc(MAN, WARM, 0.8)} dir={-1} ph={a} />
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 916：恋にも欲にも、理屈があります ===== */}
          <Shot t={t} w={g.Z6} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('916');
              const ch = Array.from('恋にも欲にも、理屈があります。');
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{marginTop: -60, fontFamily: SERIF, fontSize: 112, letterSpacing: 8, whiteSpace: 'nowrap'}}>
                    {ch.map((s, i) => {
                      const p = r(a + i * 0.07, 0.35);
                      const key = s === '理' || s === '屈';
                      return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: key ? C.key : s === '恋' ? C.crimsonHi : s === '欲' ? C.goldHi : '#fff', textShadow: key ? '0 0 30px rgba(255,90,30,0.6)' : '0 0 24px rgba(255,214,150,0.35)'}}>{s}</span>;
                    })}
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* エンドカード（チャンネル登録の案内の声と同時に出す） */}
          <EndCard t={t} from={gEnd[0]} endAt={S(END_ID)} duration={duration} />

          {/* 015 の工夫：分かれ道マップ（右上）。第6章は⑤が光り、5本とも名前が出る */}
          <ForkMap t={t} o={hudO} cur={5} shown={5} x={1580} y={36} s={0.8} />
        </AbsoluteFill>

        {/* 山場の光（朝日の色） */}
        <AbsoluteFill style={{background: 'rgba(255,232,200,1)', opacity: 0.16 * flash, pointerEvents: 'none'}} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} />
      {/* パートの頭は黒から、最後は 'end' 枠の終わりで暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu15D: React.FC<Body15DProps> = (p) => {
  useFonts();
  return <Body15D {...p} />;
};
