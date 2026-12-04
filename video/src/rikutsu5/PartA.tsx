// 恋と欲の化学 rikutsu-005「なぜ『いい人』は恋愛対象にならないのか」前半（冒頭・タイトル・第1章〜第3章）。
// 社長 2026-12-04「最新版の台本です。これで動画制作に進んで」→ 台本 v3（社長の修正）の 3〜95行。rikutsu-003 と同じ作り：暗い実験室の世界観・数字は図とカウントアップ・調査記録カード。
// 文ごとの時間は episodes/rikutsu-005-nice-guy-chemistry/video/partA_timeline.json。絵はすべて SVG/HTML の自作。数字は 01_research.md（N01〜N17）の出典付きのものだけ。
// 部品の一部は rikutsu/Part2.tsx から写した（rikutsu-003 のファイルは触らない）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, cl, ramp, fadeWin, rng, useFonts, LabBackground, Flask, Dopamine, RecordCard, Telop, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type BodyAProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';

// ---------- 小さな部品（rikutsu/Part2.tsx から写した） ----------
const Drift: React.FC<{t: number; a: number; b: number; dx?: number; z?: number; children: React.ReactNode; dim?: number}> = ({t, a, b, dx = 30, z = 0.05, children, dim = 0}) => {
  const p = cl((t - a) / Math.max(1, b - a));
  return (
    <AbsoluteFill style={{transform: `scale(${1 + z * p}) translateX(${dx * (0.5 - p)}px)`, opacity: 1 - 0.78 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>{children}</AbsoluteFill>
  );
};

/** 数字（カウントアップ） */
const Num: React.FC<{v: string; size?: number; color?: string; unit?: string; unitSize?: number; glow?: string}> = ({v, size = 150, color = C.crimsonHi, unit, unitSize, glow}) => (
  <span style={{fontFamily: SERIF, fontSize: size, color, textShadow: `0 0 30px ${glow ?? color}`, letterSpacing: 2}}>
    {v}
    {unit && <span style={{fontSize: unitSize ?? size * 0.42, marginLeft: 6}}>{unit}</span>}
  </span>
);

/** 人の形（呼吸のように上下に揺れる） */
const Pict: React.FC<{x: number; y: number; s?: number; color: string; o?: number; t: number; ph?: number; dashed?: boolean}> = ({x, y, s = 1, color, o = 1, t, ph = 0, dashed}) => {
  const bob = Math.sin(t * 2.2 + ph) * 3;
  const st = dashed ? {fill: 'none', stroke: color, strokeWidth: 3, strokeDasharray: '8 7'} : {fill: color};
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-92} r={24} {...st} />
      <path d="M-38,0 L-38,-34 Q-38,-62 -10,-62 L10,-62 Q38,-62 38,-34 L38,0 Z" {...st} />
    </g>
  );
};

/** 歩く人（横向き・足と腕が動く） */
const Walker: React.FC<{t: number; x: number; y: number; s?: number; color: string; ph?: number; female?: boolean; pushing?: boolean; o?: number; dir?: 1 | -1}> = ({t, x, y, s = 1, color, ph = 0, female, pushing, o = 1, dir = 1}) => {
  const a = Math.sin(t * 4.2 + ph);
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} />
      </g>
      <g transform={`rotate(${-a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} />
      </g>
      {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
      <circle cx={4} cy={-168} r={22} fill={color} />
      {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
      {pushing ? (
        <rect x={0} y={-128} width={70} height={14} rx={7} fill={color} transform="rotate(18,0,-128)" />
      ) : (
        <g transform={`rotate(${-a * 18},0,-130)`}>
          <rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} />
        </g>
      )}
    </g>
  );
};

/** 試薬びん */
const Bottle: React.FC<{t: number; x: number; y: number; s?: number; fill: number; color: string; label: string; icon?: string; o?: number; glow?: number; num?: string}> = ({t, x, y, s = 1, fill, color, label, icon, o = 1, glow = 1, num}) => {
  const top = -10, bot = 230, w = 150;
  const lv = bot - (bot - top - 10) * fill;
  const wave = (ph: number) => {
    let d = `M${-w / 2},${lv}`;
    for (let xx = -w / 2; xx <= w / 2; xx += 10) d += ` L${xx},${lv + Math.sin(xx / 18 + t * 2.4 + ph) * 4}`;
    return d + ` L${w / 2},${bot + 10} L${-w / 2},${bot + 10} Z`;
  };
  const id = `bt${Math.round(x)}${Math.round(y)}`;
  return (
    <div style={{position: 'absolute', left: x - 130 * s, top: y, width: 260 * s, opacity: o}}>
      <svg width={260 * s} height={330 * s} viewBox="-130 -100 260 330" style={{overflow: 'visible'}}>
        <defs>
          <clipPath id={id}>
            <path d={`M-30,-60 L-30,-20 Q-75,-10 -75,30 L-75,215 Q-75,230 -60,230 L60,230 Q75,230 75,215 L75,30 Q75,-10 30,-20 L30,-60 Z`} />
          </clipPath>
        </defs>
        <ellipse cx={0} cy={110} rx={140} ry={150} fill={color} opacity={0.16 * fill * glow} style={{filter: 'blur(30px)'}} />
        <g clipPath={`url(#${id})`}>
          <rect x={-80} y={-70} width={160} height={310} fill="rgba(10,14,28,0.45)" />
          {fill > 0.001 && <path d={wave(0)} fill={color} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${color})`}} />}
          {fill > 0.001 && <path d={wave(1.7)} fill="#fff" opacity={0.08} />}
        </g>
        <path d={`M-30,-60 L-30,-20 Q-75,-10 -75,30 L-75,215 Q-75,230 -60,230 L60,230 Q75,230 75,215 L75,30 Q75,-10 30,-20 L30,-60 Z`} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
        <rect x={-36} y={-92} width={72} height={34} rx={6} fill={C.gold} opacity={0.85} />
        <rect x={-60} y={10} width={10} height={180} rx={5} fill="rgba(255,255,255,0.16)" />
        {(icon || num) && (
          <g transform="translate(0,95)">
            <rect x={-44} y={-40} width={88} height={80} rx={6} fill="rgba(243,236,224,0.9)" />
            {num ? (
              <text x={0} y={18} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill="#2a0a10">{num}</text>
            ) : (
              <path d={icon} stroke="#2a0a10" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        )}
      </svg>
      <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 36 * Math.max(0.8, s), lineHeight: 1.25, color: C.ink, marginTop: -4, letterSpacing: 2, whiteSpace: 'pre-line', textShadow: '0 0 14px rgba(0,0,0,0.8)'}}>{label}</div>
    </div>
  );
};
const ICON = {
  glass: 'M-22,-26 L22,-26 L0,2 Z M0,2 L0,24 M-14,26 L14,26',
  clock: 'M0,-26 A26,26 0 1 1 -0.1,-26 Z M0,-14 L0,0 L12,8',
  envelope: 'M-28,-18 L28,-18 L28,20 L-28,20 Z M-28,-18 L0,4 L28,-18',
  door: 'M-18,28 L-18,-28 L18,-28 L18,28 M-28,28 L28,28 M8,2 L10,2',
};

/** 章の扉 */
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string; sub?: string; size?: number}> = ({t, a, b, no, title, sub, size = 92}) => {
  const o = fadeWin(t, a, b, 0.5);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.7), p2 = ramp(t, a + 0.4, a + 1.2), ln = ramp(t, a + 0.2, a + 1.4);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', marginTop: -40}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        <div style={{width: 520 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
        <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 8, opacity: p2, textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>{title}</div>
        {sub && <div style={{fontFamily: SERIFB, fontSize: 44, color: C.goldHi, marginTop: 24, letterSpacing: 4, opacity: p2}}>{sub}</div>}
        <div style={{width: 520 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
      </div>
    </AbsoluteFill>
  );
};


// ---------- rikutsu-005 の部品 ----------
/** 全身の人（立つ・歩く。止まっていても体が揺れ、首が動く） */
const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; droop?: number}> = ({t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, droop = 0}) => {
  const a = Math.sin(t * 4.2 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk + Math.sin(t * 1.7 + ph) * 2.2;
  const nod = Math.sin(t * 0.9 + ph * 2) * 4 + droop * 18;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} />
      </g>
      <g transform={`rotate(${-a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} />
      </g>
      {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
      <g transform={`rotate(${nod},0,-150)`}>
        <circle cx={4} cy={-168} r={22} fill={color} />
        {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
      </g>
      <g transform={`rotate(${-a * 18 + Math.sin(t * 1.3 + ph) * 3},0,-130)`}>
        <rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} />
      </g>
    </g>
  );
};

/** ハート */
const Heart: React.FC<{x: number; y: number; s?: number; color?: string; o?: number}> = ({x, y, s = 1, color = C.crimsonHi, o = 1}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
);

/** 札（短い説明） */
const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; strike?: number; w?: number; center?: boolean}> = ({x, y, o, text, color = C.gold, size = 34, strike = 0, w, center = true}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: center ? x - (w ?? 600) / 2 : x, top: y, width: w ?? 600, textAlign: center ? 'center' : 'left', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `1.5px solid ${color}`, borderRadius: 6, background: 'rgba(8,10,20,0.72)', whiteSpace: 'nowrap'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );

/** 縦のメーター（数字なし） */
const VMeter: React.FC<{x: number; y: number; h?: number; v: number; color: string; label: string; o?: number}> = ({x, y, h = 360, v, color, label, o = 1}) => (
  <div style={{position: 'absolute', left: x - 60, top: y, width: 120, opacity: o}}>
    <svg width={120} height={h + 20} style={{overflow: 'visible'}}>
      <rect x={40} y={0} width={40} height={h} rx={20} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.6)" strokeWidth={2.5} />
      <rect x={46} y={h - (h - 12) * v - 6} width={28} height={(h - 12) * v} rx={14} fill={color} style={{filter: `drop-shadow(0 0 12px ${color})`}} />
      <Heart x={60} y={-44} s={0.8} color={color} />
    </svg>
    <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.ink, marginTop: 14, letterSpacing: 2, whiteSpace: 'nowrap', marginLeft: -80, width: 280}}>{label}</div>
  </div>
);

/** 円グラフ（半分の目印つき） */
const Pie: React.FC<{t: number; t0: number; x: number; y: number; r?: number; v: number; color: string; label: string}> = ({t, t0, x, y, r = 150, v, color, label}) => {
  const a = ramp(t, t0 - 0.3, t0 + 0.3);
  const p = ramp(t, t0, t0 + 1.6) * v;
  const ang = p * Math.PI * 2 - Math.PI / 2;
  const large = p > 0.5 ? 1 : 0;
  const d = p <= 0 ? '' : p >= 0.999 ? '' : `M0,0 L0,${-r} A${r},${r} 0 ${large} 1 ${r * Math.cos(ang)},${r * Math.sin(ang)} Z`;
  return (
    <div style={{position: 'absolute', left: x - 260, top: y - r - 20, width: 520, opacity: a}}>
      <svg width={520} height={2 * r + 40} viewBox={`${-260} ${-r - 20} 520 ${2 * r + 40}`}>
        <circle r={r} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.5)" strokeWidth={2.5} />
        {d && <path d={d} fill={color} opacity={0.88} style={{filter: `drop-shadow(0 0 16px ${color})`}} />}
        <line x1={0} y1={-r - 14} x2={0} y2={r + 14} stroke={C.goldHi} strokeWidth={3} strokeDasharray="10 8" opacity={0.9} />
        <text x={-14} y={r + 34} textAnchor="end" fontFamily={SANS} fontSize={22} fill={C.gold} opacity={0}>半分</text>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: r - 22, textAlign: 'center', fontFamily: SERIF, fontSize: 52, color: '#fff', opacity: ramp(t, t0 + 1.2, t0 + 1.7), textShadow: '0 0 18px rgba(0,0,0,0.9)'}}>半数以上</div>
      <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 34, lineHeight: 1.35, color: C.ink, marginTop: 10, whiteSpace: 'pre-line', letterSpacing: 2}}>{label}</div>
    </div>
  );
};

/** スマホ（吹き出しの列） */
const Phone: React.FC<{x: number; y: number; o: number; glow?: number; children?: React.ReactNode}> = ({x, y, o, glow = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 360, height: 640, opacity: o, borderRadius: 44, border: '4px solid rgba(255,245,230,0.75)',
    background: `linear-gradient(170deg, rgba(${30 + 40 * glow},${36 + 40 * glow},${60 + 50 * glow},0.95), rgba(8,10,20,0.95))`, boxShadow: `0 0 ${30 + 60 * glow}px rgba(140,170,255,${0.15 + 0.4 * glow})`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 140, top: 14, width: 80, height: 10, borderRadius: 5, background: 'rgba(255,245,230,0.4)'}} />
    {children}
  </div>
);
const Bub: React.FC<{y: number; w: number; mine?: boolean; o: number; text?: string}> = ({y, w, mine, o, text}) => (
  <div style={{position: 'absolute', top: y, [mine ? 'right' : 'left']: 22, width: w, height: 56, borderRadius: 22, opacity: o,
    background: mine ? 'rgba(217,179,106,0.9)' : 'rgba(243,236,224,0.85)', transform: `translateY(${(1 - o) * 16}px)`, fontFamily: SANS, fontSize: 26, color: '#1a1020', lineHeight: '56px', textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap'}}>{text}</div>
);

/** 横顔（頭の中） */
const HEAD = 'M-150,250 L-150,160 Q-230,100 -220,-20 Q-205,-200 -20,-230 Q170,-245 215,-80 Q230,-20 250,40 Q262,62 236,70 L222,74 Q232,110 214,128 Q226,150 204,170 Q186,212 120,206 L96,250 Z';

// ---------- 本体 ----------
export const BodyA: React.FC<BodyAProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const show = (w: readonly [number, number]) => fadeWin(t, w[0], w[1], 0.5);
  const cnt = (n: number, t0: number, d = 1.4) => Math.round(ramp(t, t0, t0 + d) * n);

  // ---- 強調テロップ（表示中は背景を暗くぼかす。字幕はテロップ優先で消える） ----
  type TT = {a: number; b: number; parts: [string, boolean][]; size?: number; y?: number; text: string};
  const TEL: TT[] = [
    {a: S('o01') - 0.1, b: E('o01') + 0.4, size: 76, parts: [['「', false], ['いい人', true], ['だね」と言われたことがありますか', false]], text: '「いい人だね」と言われたことがありますか'},
    {a: S('o06') - 0.1, b: E('o06') + 0.6, parts: [['いい人なのに、なぜか', false], ['選ばれない', true]], text: 'いい人なのに、なぜか選ばれない'},
    {a: S('o09') + 0.2, b: E('o09') + 0.4, size: 124, y: 380, parts: [['フーディー・コール', true]], text: 'フーディー・コール'},
    {a: S('o09') + 0.2, b: E('o09') + 0.4, size: 56, y: 560, parts: [['食事目的の呼び出し', false]], text: '食事目的の呼び出し'},
    {a: S('o16') + 2.6, b: E('o16') + 0.5, size: 92, parts: [['顔も条件も同じでも、評価が', false], ['真逆', true]], text: '顔も条件も同じでも、評価が真逆'},
    {a: S('a07') - 0.1, b: E('a07') + 0.6, size: 88, y: 360, parts: [['いい人は、選ばれはする。', false]], text: 'いい人は、選ばれはする。'},
    {a: S('a07') - 0.1, b: E('a07') + 0.6, size: 88, y: 500, parts: [['けれど、', false], ['恋には発展しない', true]], text: 'けれど、恋には発展しない'},
    {a: S('a10') - 0.1, b: E('a10') + 0.6, parts: [['優しさそのものは、', false], ['損ではなかった', true]], text: '優しさそのものは、損ではなかった'},
    {a: S('a16') + 3.0, b: E('a16') + 0.5, parts: [['思いやり ＋ ', false], ['引っ張る力', true]], text: '思いやり＋引っ張る力'},
    {a: S('a21') - 0.1, b: E('a21') + 0.6, parts: [['優しさだけで、', false], ['自己主張がない', true]], text: '優しさだけで、自己主張がない'},
    {a: S('b12') - 0.1, b: E('b12') + 0.5, parts: [['性格の印象だけで、評価が', false], ['逆転', true]], text: '性格の印象だけで、評価が逆転'},
    {a: S('b24') + 1.2, b: E('b24') + 0.6, size: 120, parts: [['「', false], ['自信', true], ['」と「', false], ['存在感', true], ['」', false]], text: '「自信」と「存在感」'},
    {a: S('b25') - 0.1, b: E('b25') + 0.5, parts: [['この魅力には、', false], ['賞味期限', true], ['がある', false]], text: 'この魅力には、賞味期限がある'},
    {a: S('b29') - 0.1, b: E('b29') + 0.6, size: 92, parts: [['モテるのは、', false], ['出会ってからの短い時間', true], ['だけ', false]], text: 'モテるのは、出会ってからの短い時間だけ'},
    {a: S('d11') - 0.1, b: E('d11') + 0.6, size: 120, parts: [['「', false], ['分からない', true], ['」男性', false]], text: '「分からない」男性'},
    {a: S('d16') + 2.6, b: E('d16') + 0.5, size: 116, parts: [['答えの出た相手', true]], text: '答えの出た相手'},
    {a: S('d18') + 1.2, b: E('d18') + 0.6, size: 116, parts: [['少しずつ', true], ['見せていく', false]], text: '少しずつ見せていく'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // ---- 場面の時間 ----
  const gQ = [0, E('o01') + 0.5] as const, gSt = win('o02', 'o06'), gF = win('o07', 'o10'), gV = win('o11', 'o15'), gS2 = win('o16', 'o17'), gL = win('o18', 'o18', 0.45, 0.4);
  const tA = S('title') - 0.2, tB = E('title');
  const oTitle = ramp(t, tA, tA + 0.8) * (1 - ramp(t, tB - 1.2, tB - 0.3));
  const gA1 = win('a01', 'a04'), gA2 = win('a05', 'a07'), gA3 = win('a08', 'a12'), gEvo = win('a13', 'a16'), gA4 = win('a17', 'a21'), gA5 = win('a22', 'a22', 0.45, 0.6);
  const gB1 = win('b01', 'b04'), gB2 = win('b05', 'b13'), gB3 = win('b14', 'b21'), gPrim = win('b22', 'b24'), gB4 = win('b25', 'b30'), gB5 = win('b31', 'b31', 0.45, 0.6);
  const gD1 = win('d01', 'd04'), gD2 = win('d05', 'd13'), gD3 = win('d14', 'd19', 0.45, 2.6);
  const endFade = 1 - ramp(t, duration - 2.2, duration - 0.3);

  // 73人の点（輪）
  const crowd = useMemo(() => {
    const r = rng(73);
    return Array.from({length: 72}, (_, i) => {
      const ring = i < 24 ? 170 : i < 48 ? 260 : 340;
      const k = i < 24 ? i / 24 : i < 48 ? (i - 24) / 24 : (i - 48) / 24;
      const a = k * Math.PI * 2 + (i < 24 ? 0 : i < 48 ? 0.13 : 0.26);
      return {x: Math.cos(a) * ring, y: Math.sin(a) * ring * 0.82, ph: r() * 6, link: r() < 0.62, d: r()};
    });
  }, []);

  const scene = (w: readonly [number, number]) => show(w);
  const NICE = '#e9d3a4', BAD = C.crimsonHi, WOMAN = '#f3c9c2';

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 900} warm={0.5 + 0.3 * ramp(t, 0, 6)} />

          {/* ===== 冒頭：問いかけ（ゆれる光の粒の上に） ===== */}
          {scene(gQ) > 0 && (
            <AbsoluteFill style={{opacity: scene(gQ)}}>
              <svg width={1920} height={1080}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Heart key={i} x={360 + i * 300} y={820 - ((t * 40 + i * 90) % 300)} s={0.6 + 0.1 * (i % 2)} color={C.gold} o={0.25} />
                ))}
              </svg>
            </AbsoluteFill>
          )}

          {/* ===== 冒頭：駅の改札 ===== */}
          {scene(gSt) > 0 && (
            <Drift t={t} a={gSt[0]} b={gSt[1]} dx={40} z={0.05}>
              <AbsoluteFill style={{opacity: scene(gSt)}}>
                <svg width={1920} height={1080}>
                  <defs>
                    <radialGradient id="stLight" cx="0.55" cy="0.3" r="0.6">
                      <stop offset="0" stopColor="rgba(255,226,170,0.20)" />
                      <stop offset="1" stopColor="rgba(0,0,0,0)" />
                    </radialGradient>
                  </defs>
                  <rect width={1920} height={1080} fill="url(#stLight)" />
                  {/* 天井の照明と案内板 */}
                  {[0, 1, 2, 3].map((i) => <rect key={i} x={200 + i * 440} y={110} width={220} height={10} rx={5} fill="rgba(255,240,210,0.55)" />)}
                  <rect x={1120} y={190} width={420} height={74} rx={6} fill="rgba(20,30,60,0.9)" stroke={C.gold} strokeWidth={2} />
                  <text x={1330} y={240} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.ink} letterSpacing={10}>改札</text>
                  {/* 床 */}
                  <line x1={0} y1={790} x2={1920} y2={790} stroke="rgba(255,245,230,0.35)" strokeWidth={3} />
                  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 180 - 200} y1={1080} x2={i * 160 + 40} y2={790} stroke="rgba(255,245,230,0.07)" strokeWidth={2} />)}
                  {/* 改札機 */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i} transform={`translate(${1060 + i * 150},0)`}>
                      <rect x={0} y={620} width={64} height={170} rx={8} fill="rgba(40,48,80,0.95)" stroke="rgba(255,245,230,0.4)" strokeWidth={2} />
                      <rect x={8} y={630} width={48} height={14} rx={3} fill={i === 2 ? '#5fe08a' : 'rgba(95,224,138,0.5)'} opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
                      <rect x={64} y={700} width={40} height={10} rx={5} fill="rgba(255,245,230,0.3)" />
                    </g>
                  ))}
                  {/* 行き交う人（遠景） */}
                  {[0, 1, 2, 3].map((i) => {
                    const xx = ((t * 70 + i * 520) % 2300) - 200;
                    return <Fig key={i} t={t} x={xx} y={730} s={0.55} color="rgba(120,130,170,0.35)" walk={1} ph={i} female={i % 2 === 1} />;
                  })}
                  {/* 2人 */}
                  {(() => {
                    const go = ramp(t, S('o05') - 0.2, E('o05') + 0.4);
                    const wx = 900 + go * 1100;
                    return (
                      <>
                        <Fig t={t} x={640} y={790} s={1.45} color={NICE} droop={ramp(t, S('o05') + 1, E('o06'))} />
                        <Fig t={t} x={wx} y={790} s={1.38} color={WOMAN} female walk={go > 0 && go < 1 ? 1 : 0} dir={go > 0.02 ? 1 : -1} ph={1.3} />
                        {/* 笑顔の吹き出し */}
                        {(() => {
                          const o = fadeWin(t, S('o03') - 0.2, E('o03') + 0.4, 0.3);
                          return o > 0 ? (
                            <g opacity={o} transform={`translate(${wx + 40},380)`}>
                              <path d="M-90,-60 Q-90,-90 -60,-90 L60,-90 Q90,-90 90,-60 L90,10 Q90,40 60,40 L-10,40 L-40,76 L-36,40 L-60,40 Q-90,40 -90,10 Z" fill="rgba(243,236,224,0.92)" />
                              <path d="M-30,-16 Q0,18 30,-16" stroke="#2a0a10" strokeWidth={7} fill="none" strokeLinecap="round" />
                              <circle cx={-28} cy={-46} r={7} fill="#2a0a10" />
                              <circle cx={28} cy={-46} r={7} fill="#2a0a10" />
                            </g>
                          ) : null;
                        })()}
                      </>
                    );
                  })()}
                </svg>
                {/* 会計の記憶 */}
                {(() => {
                  const o = fadeWin(t, S('o04') - 0.3, E('o04') + 0.2, 0.4);
                  return o > 0 ? (
                    <div style={{position: 'absolute', left: 140, top: 90, width: 640, height: 380, opacity: o, border: `1.5px solid ${C.gold}`, borderRadius: 8, background: 'rgba(28,20,12,0.85)', overflow: 'hidden'}}>
                      <div style={{position: 'absolute', left: 24, top: 14, fontFamily: SANS, fontSize: 26, color: C.gold, letterSpacing: 6}}>会計のとき</div>
                      <svg width={640} height={400}>
                        <rect x={60} y={300} width={520} height={16} rx={8} fill="rgba(217,179,106,0.6)" />
                        <g transform="translate(170,300)"><Pict x={0} y={0} s={1.2} color={NICE} t={t} /></g>
                        <g transform="translate(470,300)"><Pict x={0} y={0} s={1.2} color={WOMAN} t={t} ph={2} /></g>
                        {/* 伝票と財布 */}
                        <rect x={290} y={250 - 8 * Math.sin(t * 2)} width={60} height={48} rx={4} fill={C.ink} />
                        <line x1={300} y1={266 - 8 * Math.sin(t * 2)} x2={340} y2={266 - 8 * Math.sin(t * 2)} stroke="#2a0a10" strokeWidth={3} />
                        <line x1={300} y1={280 - 8 * Math.sin(t * 2)} x2={330} y2={280 - 8 * Math.sin(t * 2)} stroke="#2a0a10" strokeWidth={3} />
                        <rect x={210} y={180} width={70} height={46} rx={8} fill={C.gold} />
                        <circle cx={268} cy={203} r={6} fill="#2a0a10" />
                        {/* 彼女の笑顔 */}
                        <path d="M455,198 Q470,212 485,198" stroke="#2a0a10" strokeWidth={4} fill="none" />
                      </svg>
                    </div>
                  ) : null;
                })()}
                {/* 途切れていく連絡 */}
                {(() => {
                  const o = fadeWin(t, S('o05') - 0.2, E('o06') + 0.3, 0.4);
                  const p = (k: number) => ramp(t, S('o05') + k * 0.55, S('o05') + 0.3 + k * 0.55);
                  return o > 0 ? (
                    <Phone x={200} y={140} o={o}>
                      <Bub y={70} w={240} mine o={p(0)} text="今日はありがとう" />
                      <Bub y={140} w={250} o={p(1)} text="こちらこそ！" />
                      <Bub y={210} w={250} mine o={p(2)} text="また行こうね" />
                      <Bub y={280} w={120} o={p(3)} text="うん" />
                      <Bub y={350} w={230} mine o={p(4)} text="今週どう？" />
                      <div style={{position: 'absolute', left: 30, top: 430, fontFamily: SANS, fontSize: 24, color: C.dim, opacity: p(5) * (0.5 + 0.5 * Math.sin(t * 3))}}>返信なし…</div>
                    </Phone>
                  ) : null;
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== 冒頭：フーディー・コール ===== */}
          {scene(gF) > 0 && (
            <Drift t={t} a={gF[0]} b={gF[1]} dx={30} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gF)}}>
                {(() => {
                  const slide = ramp(t, S('o08') - 0.4, S('o08') + 0.6);
                  const gridO = 1 - ramp(t, S('o10') - 0.4, S('o10') + 0.2);
                  const k1 = ramp(t, S('o07') + 3.6, S('o07') + 4.4), k2 = ramp(t, S('o07') + 5.2, S('o07') + 6.0);
                  const lit = (i: number) => (i % 4 === 1 ? k1 : 0) + (i % 3 === 2 && i % 4 !== 1 ? k2 : 0);
                  return (
                    <>
                      {gridO > 0 && (
                        <div style={{position: 'absolute', left: 360 + slide * 420, top: 170, width: 1200, opacity: gridO}}>
                          <svg width={1200} height={480} viewBox="-100 -230 1200 480" style={{overflow: 'visible'}}>
                            {Array.from({length: 12}, (_, i) => {
                              const x = (i % 6) * 190, y = Math.floor(i / 6) * 230;
                              const l = cl(lit(i));
                              const col = l > 0.5 ? C.crimsonHi : 'rgba(243,201,194,0.45)';
                              return (
                                <g key={i}>
                                  <Pict x={x} y={y} s={1.15} color={col} t={t} ph={i} />
                                  {l > 0 && <g opacity={l}><circle cx={x + 52} cy={y - 140} r={26} fill="rgba(8,10,20,0.9)" stroke={C.gold} strokeWidth={2} /><path d={`M${x + 38},${y - 146} L${x + 66},${y - 146} M${x + 52},${y - 146} L${x + 52},${y - 126} M${x + 40},${y - 154} L${x + 40},${y - 136} M${x + 64},${y - 154} L${x + 64},${y - 136}`} stroke={C.goldHi} strokeWidth={3} /></g>}
                                </g>
                              );
                            })}
                          </svg>
                          <div style={{textAlign: 'center', marginTop: 40, fontFamily: SERIF, fontSize: 72, color: C.ink, width: 1100}}>
                            <span style={{opacity: k1}}>4人に<span style={{color: C.crimsonHi}}>1</span>人</span>
                            <span style={{opacity: k2}}>　〜　3人に<span style={{color: C.crimsonHi}}>1</span>人</span>
                          </div>
                        </div>
                      )}
                      <RecordCard t={t} t0={S('o08') - 0.1} out={S('o10') - 0.4} no="01" x={120} y={230} width={560}
                        rows={[['国', 'アメリカ'], ['方法', 'オンライン調査'], ['対象', `女性 ${cnt(1000, S('o08') + 0.6, 1.6).toLocaleString('en-US')}人以上`]]} />
                      {/* 便利な存在 */}
                      {(() => {
                        const o = fadeWin(t, S('o10') - 0.2, gF[1], 0.5);
                        if (o <= 0) return null;
                        const st = ramp(t, S('o10') + 3.2, S('o10') + 3.8);
                        return (
                          <div style={{position: 'absolute', inset: 0, opacity: o}}>
                            <svg width={1920} height={1080}>
                              <ellipse cx={1240} cy={640} rx={230} ry={60} fill="rgba(243,236,224,0.85)" />
                              <ellipse cx={1240} cy={632} rx={160} ry={36} fill="rgba(217,179,106,0.35)" />
                              <path d="M1500,520 L1500,690 M1484,520 L1484,580 M1516,520 L1516,580 M1484,580 Q1500,600 1516,580" stroke={C.ink} strokeWidth={6} fill="none" />
                              {Array.from({length: 6}, (_, i) => {
                                const ph = (t * 0.7 + i / 6) % 1;
                                return <circle key={i} cx={760 + ph * 470} cy={560 - Math.sin(ph * Math.PI) * 120} r={16} fill={C.goldHi} opacity={0.9 * Math.sin(ph * Math.PI)} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />;
                              })}
                              <Fig t={t} x={660} y={800} s={1.5} color={NICE} />
                              <rect x={690} y={560} width={80} height={52} rx={8} fill={C.gold} />
                            </svg>
                            <Tag x={660} y={200} o={ramp(t, S('o10') + 1.6, S('o10') + 2.2)} text="恋愛対象" strike={st} color={C.crimson} />
                            <Tag x={1240} y={300} o={ramp(t, S('o10') + 3.8, S('o10') + 4.4)} text="食事代を払ってくれる存在" color={C.gold} />
                          </div>
                        );
                      })()}
                    </>
                  );
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== 冒頭：いい人とクズ男 ===== */}
          {scene(gV) > 0 && (
            <Drift t={t} a={gV[0]} b={gV[1]} dx={-30} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gV)}}>
                <svg width={1920} height={1080}>
                  <defs>
                    <radialGradient id="spotR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(255,59,85,0.28)" /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
                    <radialGradient id="spotL" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(255,226,170,0.12)" /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
                  </defs>
                  <line x1={960} y1={360} x2={960} y2={860} stroke="rgba(255,245,230,0.18)" strokeWidth={2} strokeDasharray="8 10" />
                  <ellipse cx={480} cy={790} rx={260} ry={200} fill="url(#spotL)" />
                  <ellipse cx={1440} cy={720} rx={420} ry={300} fill="url(#spotR)" />
                  <line x1={120} y1={830} x2={1800} y2={830} stroke="rgba(255,245,230,0.25)" strokeWidth={2} />
                  <Fig t={t} x={480} y={830} s={1.35} color={NICE} droop={0.6} />
                  <Fig t={t} x={1440} y={830} s={1.45} color={BAD} ph={2} />
                  {[0, 1, 2].map((i) => {
                    const p = ramp(t, S('o11') + 0.6 + i * 0.7, S('o11') + 2.6 + i * 0.7);
                    const from = [1980, 960, 2060][i], to = [1260, 1610, 1690][i];
                    return <Fig key={i} t={t} x={from + (to - from) * p} y={830} s={1.25} color={WOMAN} female walk={p > 0 && p < 1 ? 1 : 0} dir={to < from ? -1 : 1} ph={i * 1.7} />;
                  })}
                  {[0, 1, 2].map((i) => {
                    const ph = (t * 0.45 + i / 3) % 1;
                    return <Heart key={i} x={1380 + i * 70} y={560 - ph * 200} s={0.7} o={Math.sin(ph * Math.PI) * ramp(t, S('o11') + 2.5, S('o11') + 3.2)} />;
                  })}
                </svg>
                <Tag x={480} y={430} o={ramp(t, S('o11') - 0.2, S('o11') + 0.4)} text="いい人" w={400} />
                <Tag x={1440} y={330} o={ramp(t, S('o11') + 0.2, S('o11') + 0.8)} text="自分勝手な男" color={C.crimson} w={500} />
                {/* よくある答え：顔・お金・性格（無関係ではない＝少し残る） */}
                {[['o12', 0, '顔？'], ['o13', 0, 'お金？'], ['o13', 1.4, '性格？']].map(([id, d, s], i) => {
                  const o = ramp(t, S(id as string) + (d as number) - 0.2, S(id as string) + (d as number) + 0.4) * (1 - 0.45 * ramp(t, S('o15'), S('o15') + 0.8));
                  return (
                    <div key={s as string} style={{position: 'absolute', left: 500 + i * 340, top: 130 + Math.sin(t * 1.4 + i) * 6, width: 300, textAlign: 'center', opacity: o, fontFamily: SERIF, fontSize: 64, color: C.ink, textShadow: '0 0 20px rgba(255,190,120,0.35)'}}>
                      {s as string}
                    </div>
                  );
                })}
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== 冒頭：顔も条件も同じ → 評価が真逆／同じ優しさ、2つの行き先 ===== */}
          {scene(gS2) > 0 && (
            <Drift t={t} a={gS2[0]} b={gS2[1]} dx={-24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gS2)}}>
                {(() => {
                  const p1 = fadeWin(t, S('o16') - 0.3, E('o16') + 0.3, 0.4);
                  const flip = ramp(t, S('o16') + 0.8, S('o16') + 1.8);
                  const p2 = ramp(t, S('o17') - 0.2, S('o17') + 0.5);
                  return (
                    <svg width={1920} height={1080}>
                      <g opacity={p1}>
                        <Pict x={700} y={700} s={2} color="rgba(233,211,164,0.9)" t={t} />
                        <Pict x={1220} y={700} s={2} color="rgba(233,211,164,0.9)" t={t} ph={1.5} />
                        <text x={960} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill={C.goldHi}>＝</text>
                        <g transform="translate(860,330)" opacity={flip}>
                          <path d="M-60,30 L-60,-60 M-90,-30 L-60,-62 L-30,-30" stroke={C.goldHi} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                        <g transform="translate(1380,330)" opacity={flip}>
                          <path d="M-60,-60 L-60,30 M-90,0 L-60,32 L-30,0" stroke={C.crimsonHi} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                      </g>
                      <g opacity={p2}>
                        <Heart x={960} y={330 + Math.sin(t * 2) * 6} s={1.6} color={C.goldHi} />
                        <path d={`M960,420 Q960,520 ${960 - 380 * ramp(t, S('o17') + 1.6, S('o17') + 2.6)},${520 + 120 * ramp(t, S('o17') + 1.6, S('o17') + 2.6)}`} stroke={C.key} strokeWidth={6} fill="none" />
                        <path d={`M960,420 Q960,520 ${960 + 380 * ramp(t, S('o17') + 3.0, S('o17') + 4.0)},${520 + 120 * ramp(t, S('o17') + 3.0, S('o17') + 4.0)}`} stroke="rgba(243,236,224,0.5)" strokeWidth={6} fill="none" />
                      </g>
                    </svg>
                  );
                })()}
                <Tag x={580} y={680} o={ramp(t, S('o17') + 2.4, S('o17') + 3.0)} text="恋愛対象" color={C.key} w={420} size={40} />
                <Tag x={1340} y={680} o={ramp(t, S('o17') + 3.8, S('o17') + 4.4)} text="都合のいい存在" w={460} size={40} />
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== 冒頭：実験から解き明かす ===== */}
          {scene(gL) > 0 && (
            <Drift t={t} a={gL[0]} b={gL[1]} dx={20} z={0.06}>
              <AbsoluteFill style={{opacity: scene(gL)}}>
                <div style={{position: 'absolute', left: 960 - 400, top: 120, transform: 'scale(0.9)'}}>
                  <Flask t={t} fill={0.3 + 0.3 * ramp(t, S('o18'), E('o18'))} swirl={ramp(t, S('o18'), E('o18'))} />
                </div>
                <Dopamine p={ramp(t, S('o18') + 0.8, S('o18') + 2.4)} x={1440} y={300} s={0.75} />
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== タイトル（rikutsu-003 冒頭と同じ型） ===== */}
          {oTitle > 0 && (
            <AbsoluteFill style={{opacity: oTitle, alignItems: 'center', justifyContent: 'center'}}>
              {(() => {
                const p1 = ramp(t, tA + 0.1, tA + 0.7), p2 = ramp(t, tA + 0.5, tA + 1.1), p3 = ramp(t, tA + 0.9, tA + 1.6), p4 = ramp(t, tA + 1.6, tA + 2.4);
                const glyph = (s: string, p: number, col: string, size = 124) => (
                  <span style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: col, fontFamily: SERIF, fontSize: size, margin: '0 26px', textShadow: `0 0 40px ${col}`}}>{s}</span>
                );
                return (
                  <div style={{textAlign: 'center', marginTop: -40}}>
                    <div style={{fontFamily: SANS, fontSize: 30, letterSpacing: 14, color: C.gold, opacity: p1, marginBottom: 30}}>恋と欲の化学</div>
                    <div>
                      {glyph('恋', p1, C.crimsonHi)}
                      {glyph('＋', p2, C.ink, 84)}
                      {glyph('欲', p2, C.goldHi)}
                      <svg width={240} height={60} viewBox="0 0 240 60" style={{display: 'inline-block', verticalAlign: 'middle', margin: '0 20px', position: 'relative', top: -28, overflow: 'visible'}}>
                        <defs>
                          <linearGradient id="arr5" x1="0" x2="1">
                            <stop offset="0" stopColor={C.crimsonHi} />
                            <stop offset="1" stopColor={C.goldHi} />
                          </linearGradient>
                        </defs>
                        <g style={{filter: `drop-shadow(0 0 12px ${C.gold})`}}>
                          <rect x={0} y={26} width={200 * p3} height={8} rx={4} fill="url(#arr5)" />
                          <path d="M196,12 L234,30 L196,48 Z" fill={C.goldHi} opacity={p3} />
                        </g>
                      </svg>
                      {glyph('？', p3, C.ink)}
                    </div>
                    <div style={{marginTop: 46, opacity: p4, transform: `translateY(${(1 - p4) * 24}px) scale(${0.96 + 0.04 * p4})`}}>
                      <div style={{height: 2, width: 1300 * p4, margin: '0 auto 30px', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
                      <div style={{fontFamily: SERIF, fontSize: 84, color: '#fff', letterSpacing: 4, lineHeight: 1.2, whiteSpace: 'nowrap',
                        textShadow: '0 0 28px rgba(255,214,150,0.55), 0 0 70px rgba(255,120,60,0.35)'}}>
                        なぜ『<span style={{color: C.key, textShadow: '0 0 36px rgba(255,90,30,0.85), 0 0 80px rgba(255,90,30,0.45)'}}>いい人</span>』は恋愛対象にならないのか
                      </div>
                      <div style={{height: 2, width: 1300 * p4, margin: '30px auto 0', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
                    </div>
                  </div>
                );
              })()}
            </AbsoluteFill>
          )}

          {/* ===== 第1章 ===== */}
          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" title="優しい男は大損なのか" />

          {/* 第1章：ドアを開け、車道側を歩く */}
          {scene(gA1) > 0 && (
            <Drift t={t} a={gA1[0]} b={gA1[1]} dx={30} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gA1)}}>
                <svg width={1920} height={1080}>
                  {/* 歩道と車道 */}
                  <rect x={0} y={780} width={1920} height={170} fill="rgba(40,46,70,0.55)" />
                  <line x1={0} y1={780} x2={1920} y2={780} stroke="rgba(255,245,230,0.35)" strokeWidth={3} />
                  {Array.from({length: 10}, (_, i) => {
                    const run = ramp(t, S('a02') + 1.4, E('a03'));
                    const xx = ((i * 260 - (t - S('a01')) * 120 * (run > 0 && run < 1 ? 1 : 0.15)) % 2600 + 2600) % 2600 - 300;
                    return <rect key={i} x={xx} y={880} width={140} height={10} rx={5} fill="rgba(255,245,230,0.4)" />;
                  })}
                  {/* ドア（開く） */}
                  {(() => {
                    const op = ramp(t, S('a02') + 0.3, S('a02') + 1.2) * (1 - ramp(t, S('a03'), S('a03') + 0.8));
                    return (
                      <g opacity={1 - ramp(t, S('a03'), S('a03') + 0.6)}>
                        <rect x={300} y={430} width={190} height={350} fill="rgba(255,226,170,0.25)" stroke="rgba(255,245,230,0.55)" strokeWidth={4} />
                        <rect x={300} y={430} width={190 * (1 - 0.8 * op)} height={350} fill="rgba(70,52,40,0.95)" stroke="rgba(255,245,230,0.55)" strokeWidth={2} />
                        <circle cx={300 + 190 * (1 - 0.8 * op) - 22} cy={610} r={7} fill={C.gold} />
                      </g>
                    );
                  })()}
                  {(() => {
                    const walk = ramp(t, S('a02') + 1.0, S('a02') + 3.6);
                    const wx = 395 + walk * 560;
                    const leave = ramp(t, S('a03') + 0.2, S('a03') + 2.6);
                    const badIn = ramp(t, S('a03') - 0.2, S('a03') + 1.8);
                    const womanX = wx + 20 + leave * (1340 - wx - 20);
                    return (
                      <>
                        <Fig t={t} x={womanX} y={760} s={1.35} color={WOMAN} female walk={(walk > 0 && walk < 1) || (leave > 0 && leave < 1) ? 1 : 0} ph={1} />
                        <Fig t={t} x={wx - 160 + (walk > 0 ? 0 : 0)} y={800} s={1.42} color={NICE} walk={walk > 0 && walk < 1 ? 1 : 0} droop={ramp(t, S('a03') + 1.5, E('a04'))} />
                        <Fig t={t} x={2100 - badIn * 560} y={770} s={1.45} color={BAD} walk={badIn > 0 && badIn < 1 ? 1 : 0} dir={-1} ph={3} />
                        {leave > 0.9 && <Heart x={1440} y={470 + Math.sin(t * 2) * 8} s={0.8} o={ramp(t, S('a03') + 2.4, S('a03') + 2.9)} />}
                      </>
                    );
                  })()}
                </svg>
                <Tag x={300} y={560} o={fadeWin(t, S('a02') + 1.6, E('a02') + 0.2, 0.4)} text="車道側を歩く" w={360} size={30} />
                <Tag x={800} y={420} o={ramp(t, S('a03') + 2.4, S('a03') + 3.0)} text="「いい人」止まり" w={460} />
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第1章：カナダ 165人 */}
          {scene(gA2) > 0 && (
            <Drift t={t} a={gA2[0]} b={gA2[1]} dx={24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gA2)}}>
                <RecordCard t={t} t0={S('a05') + 0.3} no="02" x={110} y={250} width={560}
                  rows={[['国', 'カナダ'], ['対象', '女子大学生'], ['人数', `${cnt(165, S('a05') + 1.4)}人`]]} />
                <Pie t={t} t0={S('a06') + 0.4} x={1000} y={420} v={0.56} color={C.crimsonHi} label={'いい人は\n恋愛や性的な相手が少ない'} />
                <Pie t={t} t0={S('a06') + 4.4} x={1540} y={420} v={0.56} color={C.goldHi} label={'デートするなら\n悪い男より、いい人'} />
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第1章：行動評価の実験（思いやり・主導性・両方） */}
          {scene(gA3) > 0 && (
            <Drift t={t} a={gA3[0]} b={gA3[1]} dx={-26} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gA3)}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 10, opacity: ramp(t, S('a08') + 1.8, S('a08') + 2.4)}}>
                  行動評価の実験　―　魅力の採点
                </div>
                {(() => {
                  const f1 = 0.12 + 0.5 * ramp(t, S('a09') + 2.6, S('a09') + 6.5);
                  const f2 = 0.12 + 0.02 * ramp(t, S('a11') + 1.5, S('a11') + 3);
                  const f3 = 0.12 + 0.78 * ramp(t, S('a12') + 2.0, S('a12') + 4.0);
                  const in1 = ramp(t, S('a09') - 0.2, S('a09') + 0.5), in2 = ramp(t, S('a11') - 0.3, S('a11') + 0.4), in3 = ramp(t, S('a12') - 0.3, S('a12') + 0.4);
                  return (
                    <>
                      <Bottle t={t} x={560} y={330} fill={f1} color={C.goldHi} label="思いやり" o={in1} />
                      <Bottle t={t} x={960} y={330} fill={f2} color="#7fb0ff" label="主導性だけ" o={in2} glow={0.4} />
                      <Bottle t={t} x={1360} y={330} fill={f3} color={C.key} label={'思いやり\n＋主導性'} o={in3} glow={1.4} />
                      <Tag x={960} y={250} o={ramp(t, S('a11') + 3, S('a11') + 3.6)} text="上がらない" w={300} size={30} color="#7fb0ff" />
                      {in3 > 0 && (
                        <svg width={200} height={120} style={{position: 'absolute', left: 1260, top: 170, opacity: ramp(t, S('a12') + 3.6, S('a12') + 4.2)}}>
                          <path d="M30,96 L20,30 L62,60 L100,14 L138,60 L180,30 L170,96 Z" fill={C.goldHi} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                        </svg>
                      )}
                    </>
                  );
                })()}
                {/* 思いやりで上がった3つの評価 */}
                {['見た目の魅力', '性的な魅力', 'デート相手の評価'].map((s, i) => (
                  <div key={s} style={{position: 'absolute', left: 120, top: 330 + i * 92, width: 300, textAlign: 'right', opacity: fadeWin(t, S('a09') + 3.4 + i * 1.3, E('a10') + 0.3, 0.35), fontFamily: SERIFB, fontSize: 32, color: C.ink, letterSpacing: 2}}>
                    {s}<span style={{color: C.goldHi, fontFamily: SERIF, marginLeft: 12}}>↑</span>
                  </div>
                ))}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第1章：祖先が生きていた環境（自作のイラスト。数字なし） */}
          {scene(gEvo) > 0 && (
            <Drift t={t} a={gEvo[0]} b={gEvo[1]} dx={30} z={0.05}>
              <AbsoluteFill style={{opacity: scene(gEvo)}}>
                {(() => {
                  const g1 = fadeWin(t, S('a14') - 0.3, E('a14') + 0.2, 0.4);
                  const g2 = fadeWin(t, S('a15') - 0.3, E('a15') + 0.2, 0.4);
                  const g3 = ramp(t, S('a16') - 0.3, S('a16') + 0.4);
                  const look = Math.sin(t * 1.6) > 0 ? 1 : -1;
                  const fl = (k: number) => 0.8 + 0.2 * Math.sin(t * 9 + k) * Math.sin(t * 5.3 + k * 2);
                  return (
                    <>
                      <svg width={1920} height={1080}>
                        <defs>
                          <radialGradient id="fire" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(255,150,60,0.45)" /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
                        </defs>
                        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 197) % 1920} cy={60 + ((i * 83) % 300)} r={1.5 + (i % 3)} fill="#fff" opacity={0.25 + 0.25 * Math.sin(t * 1.5 + i)} />)}
                        <path d="M0,700 Q300,560 620,650 Q900,520 1240,640 Q1560,540 1920,660 L1920,1080 L0,1080 Z" fill="rgba(30,26,40,0.9)" />
                        <path d="M0,800 L1920,800 L1920,1080 L0,1080 Z" fill="rgba(20,16,24,0.85)" />
                        {/* 住まい */}
                        <path d="M1320,800 L1450,560 L1580,800 Z" fill="rgba(90,70,50,0.9)" stroke="rgba(255,226,170,0.35)" strokeWidth={3} />
                        <path d="M1420,800 L1450,700 L1480,800 Z" fill="rgba(10,8,12,0.95)" />
                        {/* 焚き火 */}
                        <ellipse cx={1150} cy={790} rx={260} ry={160} fill="url(#fire)" opacity={fl(0)} />
                        <path d="M1110,800 L1190,780 M1110,780 L1190,800" stroke="rgba(120,80,50,1)" strokeWidth={10} strokeLinecap="round" />
                        <path d={`M1125,785 Q1135,${740 - 20 * fl(1)} 1150,${700 - 30 * fl(2)} Q1165,${740 - 20 * fl(3)} 1175,785 Z`} fill="#ff9a3c" />
                        <path d={`M1138,785 Q1145,${755 - 10 * fl(4)} 1150,${735 - 16 * fl(5)} Q1156,${755 - 10 * fl(6)} 1162,785 Z`} fill="#ffd98a" />
                        {/* 家族 */}
                        <g style={{filter: g3 > 0 ? `drop-shadow(0 0 ${18 * g3}px rgba(255,214,150,0.8))` : undefined}}>
                          <Fig t={t} x={1300} y={810} s={1.15} color={WOMAN} female ph={1} />
                          <Fig t={t} x={1380} y={810} s={0.7} color={WOMAN} ph={2.4} />
                        </g>
                        {/* 優しさだけの男：周りをうかがう */}
                        <g opacity={g1}>
                          <Fig t={t} x={760} y={810} s={1.35} color={NICE} dir={look as 1 | -1} droop={0.3} />
                          {[0, 1].map((i) => <text key={i} x={700 + i * 120} y={480 - ((t * 25 + i * 20) % 40)} fontFamily={SERIF} fontSize={56} fill={C.dim}>?</text>)}
                        </g>
                        {/* 支配だけの男：攻撃性が家族に向く */}
                        <g opacity={g2}>
                          <Fig t={t} x={760} y={810} s={1.45} color={BAD} ph={2} />
                          {[0, 1, 2].map((i) => {
                            const ph = (t * 0.9 + i / 3) % 1;
                            const x0 = 860 + ph * 300;
                            return <path key={i} d={`M${x0},${600 + i * 40} l24,-16 l14,22 l24,-18`} stroke={C.crimsonHi} strokeWidth={6} fill="none" opacity={Math.sin(ph * Math.PI)} style={{filter: `drop-shadow(0 0 8px ${C.crimson})`}} />;
                          })}
                        </g>
                        {/* 両方を持つ男 */}
                        <g opacity={g3}>
                          <Fig t={t} x={860 + 160 * ramp(t, S('a16') + 0.4, S('a16') + 2.4)} y={810} s={1.42} color="#ffb070" walk={ramp(t, S('a16') + 0.4, S('a16') + 2.4) < 1 && ramp(t, S('a16') + 0.4, S('a16') + 2.4) > 0 ? 1 : 0} ph={0.5} />
                        </g>
                      </svg>
                      <Tag x={760} y={250} o={g1} text="守る力に不安" w={420} size={34} />
                      <Tag x={760} y={250} o={g2} text="攻撃性のリスク" color={C.crimson} w={420} size={34} />
                    </>
                  );
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第1章：「支配的」と説明すると魅力が下がる */}
          {scene(gA4) > 0 && (
            <Drift t={t} a={gA4[0]} b={gA4[1]} dx={26} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gA4)}}>
                {(() => {
                  const c0 = S('a18');
                  const base = 0.55 * ramp(t, c0 + 4.2, c0 + 5.6);
                  const drop = 0.25 * ramp(t, c0 + 6.0, c0 + 7.4);
                  return (
                    <>
                      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                        <g opacity={ramp(t, S('a17') - 0.2, S('a17') + 0.6) * (1 - ramp(t, c0 + 0.6, c0 + 1.2))}>
                          <Fig t={t} x={760} y={700} s={1.25} color={NICE} />
                          {[0, 1, 2].map((i) => <text key={i} x={760 + (i - 1) * 46} y={360 - ((t * 30 + i * 20) % 40)} fontFamily={SERIF} fontSize={52} fill={C.dim} textAnchor="middle" opacity={0.7}>?</text>)}
                        </g>
                        <g opacity={ramp(t, c0 + 1.0, c0 + 1.8)}>
                          <Pict x={560} y={640} s={1.5} color="rgba(233,211,164,0.9)" t={t} />
                          <Pict x={1300} y={640} s={1.5} color={BAD} t={t} ph={2} />
                        </g>
                      </svg>
                      {ramp(t, c0 + 1.0, c0 + 1.8) > 0 && (
                        <>
                          <Tag x={560} y={690} o={ramp(t, c0 + 1.4, c0 + 2.0)} text="説明なし" w={360} size={32} />
                          <Tag x={1300} y={690} o={ramp(t, c0 + 1.4, c0 + 2.0)} text="「支配的」と説明" w={420} size={32} color={C.crimson} />
                          <VMeter x={760} y={300} h={330} v={base} color={C.goldHi} label="魅力" o={ramp(t, c0 + 3.8, c0 + 4.4)} />
                          <VMeter x={1500} y={300} h={330} v={Math.max(0, base - drop)} color={C.crimsonHi} label="魅力" o={ramp(t, c0 + 3.8, c0 + 4.4)} />
                          <div style={{position: 'absolute', left: 1580, top: 420, fontFamily: SERIF, fontSize: 110, color: C.crimsonHi, opacity: ramp(t, c0 + 6.6, c0 + 7.2), textShadow: `0 0 24px ${C.crimson}`, transform: `translateY(${Math.sin(t * 3) * 6}px)`}}>↓</div>
                        </>
                      )}
                    </>
                  );
                })()}
                {/* 理想に挙がったもの */}
                {(() => {
                  const o = ramp(t, S('a19') - 0.2, S('a19') + 0.4);
                  return o > 0 ? (
                    <div style={{position: 'absolute', inset: 0, background: `rgba(3,5,11,${0.93 * o})`}}>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 10, opacity: o}}>女性が理想に挙げたもの</div>
                      <Tag x={960} y={320} o={ramp(t, S('a19') + 0.3, S('a19') + 0.9)} text="支配" size={52} strike={ramp(t, S('a19') + 1.6, S('a19') + 2.2)} color={C.crimson} w={500} />
                      <Tag x={700} y={500} o={ramp(t, S('a19') + 2.2, S('a19') + 2.8)} text="自信" size={52} color={C.goldHi} w={400} />
                      <Tag x={1240} y={500} o={ramp(t, S('a19') + 3.0, S('a19') + 3.6)} text="自分の意見をはっきり言う" size={44} color={C.goldHi} w={700} />
                    </div>
                  ) : null;
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第1章の終わり：クズ男の影 */}
          {scene(gA5) > 0 && (
            <Drift t={t} a={gA5[0]} b={gA5[1]} dx={0} z={0.1}>
              <AbsoluteFill style={{opacity: scene(gA5)}}>
                <svg width={1920} height={1080}>
                  <defs>
                    <radialGradient id="shadowR" cx="0.5" cy="0.6" r="0.5"><stop offset="0" stopColor="rgba(196,22,46,0.45)" /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
                  </defs>
                  <ellipse cx={960} cy={600} rx={520} ry={420} fill="url(#shadowR)" />
                  <Fig t={t} x={960} y={880} s={2.6} color="#1a0508" />
                  <g opacity={0.9}>
                    <circle cx={946} cy={880 - 168 * 2.6} r={5} fill={C.crimsonHi} opacity={0.5 + 0.5 * Math.sin(t * 2)} />
                    <circle cx={990} cy={880 - 168 * 2.6} r={5} fill={C.crimsonHi} opacity={0.5 + 0.5 * Math.sin(t * 2)} />
                  </g>
                </svg>
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== 第2章 ===== */}
          <ChapterCard t={t} a={S('c2')} b={E('c2') + 0.2} no="第2章" title="クズ男の化学" />

          {/* 第2章：集まりの場 */}
          {scene(gB1) > 0 && (
            <Drift t={t} a={gB1[0]} b={gB1[1]} dx={-30} z={0.05}>
              <AbsoluteFill style={{opacity: scene(gB1)}}>
                <svg width={1920} height={1080}>
                  {/* 店の明かり */}
                  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={260 + i * 350} cy={160} r={14} fill={C.goldHi} opacity={0.5 + 0.3 * Math.sin(t * 1.5 + i)} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />)}
                  <rect x={560} y={680} width={800} height={22} rx={6} fill="rgba(217,179,106,0.55)" />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i} transform={`translate(${640 + i * 160},${640})`}>
                      <path d="M-14,-40 L14,-40 L8,0 L-8,0 Z" fill="rgba(255,226,170,0.35)" stroke="rgba(255,245,230,0.6)" strokeWidth={2} />
                      <rect x={-2} y={0} width={4} height={40} fill="rgba(255,245,230,0.6)" />
                    </g>
                  ))}
                  <Fig t={t} x={960} y={820} s={1.5} color={BAD} ph={2} />
                  {[0, 1, 2].map((i) => {
                    const p = ramp(t, S('b02') + 0.4 + i * 0.8, S('b02') + 2.6 + i * 0.8);
                    const from = [-100, 2020, 2100][i], to = [790, 1130, 1260][i];
                    return <Fig key={i} t={t} x={from + (to - from) * p} y={820} s={1.32} color={WOMAN} female walk={p > 0 && p < 1 ? 1 : 0} dir={to > from ? 1 : -1} ph={i * 1.3} />;
                  })}
                  <Fig t={t} x={230} y={820} s={1.3} color={NICE} droop={0.7} o={0.85} />
                  {/* 周りの男たち（やめとけ） */}
                  {(() => {
                    const o = fadeWin(t, S('b03') - 0.2, E('b03') + 0.6, 0.3);
                    return o > 0 ? (
                      <g opacity={o}>
                        <Fig t={t} x={1700} y={820} s={1.2} color="rgba(150,160,200,0.8)" ph={4} dir={-1} />
                        <path d="M1560,420 Q1560,380 1600,380 L1760,380 Q1800,380 1800,420 L1800,470 Q1800,510 1760,510 L1700,510 L1690,546 L1666,510 L1600,510 Q1560,510 1560,470 Z" fill="rgba(243,236,224,0.88)" />
                        <path d="M1650,415 L1710,475 M1710,415 L1650,475" stroke={C.crimson} strokeWidth={12} strokeLinecap="round" />
                      </g>
                    ) : null;
                  })()}
                </svg>
                <Tag x={960} y={250} o={fadeWin(t, S('b04') - 0.2, E('b04') + 0.4, 0.3)} text="顔がいいから？" strike={ramp(t, S('b04') + 2.4, S('b04') + 3.0)} w={500} />
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第2章：イギリス 128人 */}
          {scene(gB2) > 0 && (
            <Drift t={t} a={gB2[0]} b={gB2[1]} dx={24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gB2)}}>
                <RecordCard t={t} t0={S('b06') - 0.1} no="03" x={100} y={250} width={520}
                  rows={[['国', 'イギリス'], ['対象', '女性'], ['人数', `${cnt(128, S('b06') + 1.0)}人`]]} />
                {[0, 1].map((k) => {
                  const o = ramp(t, S('b06') + 1.8 + k * 0.3, S('b06') + 2.5 + k * 0.3);
                  const dark = k === 0;
                  const tagO = dark ? ramp(t, S('b08') - 0.2, S('b08') + 0.4) : ramp(t, S('b10') - 0.2, S('b10') + 0.4);
                  const hv = ramp(t, S('b11') + 1.0, S('b11') + 3.4) * (dark ? 0.86 : 0.5);
                  return (
                    <div key={k} style={{position: 'absolute', left: 760 + k * 560, top: 150, width: 480, height: 560, opacity: o, border: `1.5px solid ${dark ? C.crimson : 'rgba(255,245,230,0.5)'}`, borderRadius: 10,
                      background: 'rgba(12,16,32,0.88)', boxShadow: dark ? `0 0 ${30 * tagO}px rgba(196,22,46,0.5)` : undefined}}>
                      <div style={{position: 'absolute', left: 28, top: 20, fontFamily: SANS, fontSize: 26, color: C.dim, letterSpacing: 6}}>プロフィール {dark ? 'A' : 'B'}</div>
                      <svg width={480} height={250} style={{position: 'absolute', top: 60}}>
                        <circle cx={240} cy={110} r={62} fill="rgba(233,211,164,0.85)" />
                        <path d="M120,250 L120,220 Q120,180 170,180 L310,180 Q360,180 360,220 L360,250 Z" fill="rgba(233,211,164,0.85)" />
                        <path d={`M214,${120 + Math.sin(t * 2) * 1.5} Q240,134 266,${120 + Math.sin(t * 2) * 1.5}`} stroke="#2a1a10" strokeWidth={4} fill="none" />
                        <circle cx={218} cy={100} r={5} fill="#2a1a10" opacity={Math.sin(t * 2.3 + k) > 0.96 ? 0 : 1} />
                        <circle cx={262} cy={100} r={5} fill="#2a1a10" opacity={Math.sin(t * 2.3 + k) > 0.96 ? 0 : 1} />
                      </svg>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: tagO}}>
                        {dark ? (
                          <>
                            {['自分を大きく見せる', '人を操る', '他人に冷たい'].map((s, i) => (
                              <div key={s} style={{fontFamily: SERIFB, fontSize: 30, color: C.ink, lineHeight: '46px', opacity: ramp(t, S('b08') + 0.2 + i * 1.2, S('b08') + 0.8 + i * 1.2)}}>{s}</div>
                            ))}
                            <div style={{fontFamily: SERIF, fontSize: 32, color: C.crimsonHi, marginTop: 8, opacity: ramp(t, S('b09') + 2.4, S('b09') + 3.0)}}>ダーク・トライアド</div>
                          </>
                        ) : (
                          <div style={{fontFamily: SERIFB, fontSize: 32, color: C.ink, lineHeight: '46px', marginTop: 46}}>普通の男性</div>
                        )}
                      </div>
                      {/* 魅力の評価 */}
                      <div style={{position: 'absolute', left: 40, top: 580, width: 400, opacity: ramp(t, S('b11') + 0.6, S('b11') + 1.1)}}>
                        <div style={{height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,245,230,0.5)'}}>
                          <div style={{width: `${hv * 100}%`, height: '100%', borderRadius: 11, background: dark ? C.crimsonHi : C.gold, boxShadow: `0 0 14px ${dark ? C.crimsonHi : C.gold}`}} />
                        </div>
                        <div style={{fontFamily: SANS, fontSize: 26, color: C.dim, textAlign: 'center', marginTop: 10, letterSpacing: 4}}>魅力の評価</div>
                      </div>
                    </div>
                  );
                })}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第2章：ドイツ 新入生73人 */}
          {scene(gB3) > 0 && (
            <Drift t={t} a={gB3[0]} b={gB3[1]} dx={-24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gB3)}}>
                {(() => {
                  const netO = 1 - ramp(t, S('b18') - 0.3, S('b18') + 0.4);
                  const link = ramp(t, S('b16') + 0.6, S('b16') + 3.2);
                  const cx = 1290, cy = 470;
                  return netO > 0 ? (
                    <div style={{position: 'absolute', inset: 0, opacity: netO}}>
                      <RecordCard t={t} t0={S('b15') + 0.1} no="04" x={100} y={250} width={520}
                        rows={[['国', 'ドイツ'], ['対象', '大学の新入生'], ['人数', `${cnt(73, S('b15') + 1.4)}人`], ['内容', '自己紹介']]} />
                      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                        {crowd.map((d, i) => {
                          const ap = ramp(t, S('b15') + 1.2 + i * 0.02, S('b15') + 1.6 + i * 0.02);
                          const x = cx + d.x + Math.sin(t * 0.8 + d.ph) * 5, y = cy + d.y + Math.cos(t * 0.7 + d.ph) * 5;
                          const ll = d.link ? cl(link * 1.6 - d.d * 0.6) : 0;
                          return (
                            <g key={i} opacity={ap}>
                              {ll > 0 && <line x1={x} y1={y} x2={x + (cx - x) * ll} y2={y + (cy - y) * ll} stroke={C.crimsonHi} strokeWidth={1.6} opacity={0.55} />}
                              <circle cx={x} cy={y} r={10} fill={ll > 0.99 ? '#f3c9c2' : 'rgba(243,236,224,0.55)'} />
                            </g>
                          );
                        })}
                        <g opacity={ramp(t, S('b16') - 0.2, S('b16') + 0.5)}>
                          <circle cx={cx} cy={cy} r={60 + 6 * Math.sin(t * 3)} fill="rgba(255,59,85,0.18)" />
                          <Pict x={cx} y={cy + 50} s={0.9} color={BAD} t={t} />
                          <path d={`M${cx - 22},${cy - 112} L${cx},${cy - 140} L${cx + 22},${cy - 112}`} fill="none" stroke={C.goldHi} strokeWidth={0} />
                        </g>
                      </svg>
                      <Tag x={cx} y={cy + 110} o={ramp(t, S('b16') + 0.4, S('b16') + 1.0) * (1 - ramp(t, S('b17') - 0.2, S('b17') + 0.2))} text="ナルシシスト" color={C.crimson} w={400} size={32} />
                      <Tag x={cx} y={cy + 110} o={ramp(t, S('b17') + 3.6, S('b17') + 4.2)} text="人を利用する・特別扱いを当然とする" color={C.crimson} w={760} size={30} />
                    </div>
                  ) : null;
                })()}
                {/* 3つの行動 */}
                {[['b19', '自信のある身ぶり'], ['b20', 'ユーモアのある話し方'], ['b21', '人目を引く身なり']].map(([id, s], i) => {
                  const o = ramp(t, S(id) - 0.3, S(id) + 0.3) * (1 - ramp(t, E('b22') - 0.2, E('b22') + 0.3));
                  if (o <= 0) return null;
                  const x = 480 + i * 480;
                  return (
                    <div key={id} style={{position: 'absolute', left: x - 200, top: 230, width: 400, textAlign: 'center', opacity: o}}>
                      <svg width={260} height={260} viewBox="-130 -130 260 260">
                        <circle r={118} fill="rgba(20,26,48,0.8)" stroke={C.gold} strokeWidth={2.5} />
                        {i === 0 && (
                          <g transform={`translate(0,${Math.sin(t * 2) * 3})`} fill={C.goldHi}>
                            <circle cx={0} cy={-58} r={20} />
                            <path d="M-34,-30 L34,-30 L28,30 L-28,30 Z" />
                            <path d="M-34,-28 L-74,-62 M34,-28 L74,-62" stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" />
                            <path d="M-16,30 L-20,86 M16,30 L20,86" stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" />
                          </g>
                        )}
                        {i === 1 && (
                          <g>
                            <path d="M-70,-50 Q-70,-80 -40,-80 L60,-80 Q90,-80 90,-50 L90,10 Q90,40 60,40 L-10,40 L-40,74 L-36,40 L-40,40 Q-70,40 -70,10 Z" fill={C.goldHi} />
                            <circle cx={-12} cy={-34} r={8} fill="#2a0a10" />
                            <circle cx={36} cy={-34} r={8} fill="#2a0a10" />
                            <path d={`M-16,-6 Q12,${18 + Math.sin(t * 4) * 4} 40,-6`} stroke="#2a0a10" strokeWidth={7} fill="none" strokeLinecap="round" />
                          </g>
                        )}
                        {i === 2 && (
                          <g>
                            <path d="M-60,-70 L-20,-84 L0,-50 L20,-84 L60,-70 L72,80 L-72,80 Z" fill={C.goldHi} />
                            <path d="M0,-50 L0,80" stroke="#2a0a10" strokeWidth={4} />
                            <path d="M-8,-46 L8,-46 L4,-20 L-4,-20 Z" fill={C.crimson} />
                            {[0, 1, 2].map((k) => {
                              const ph = (t * 0.8 + k / 3) % 1;
                              return <path key={k} transform={`translate(${[-90, 86, 70][k]},${[-60, -90, 40][k]}) scale(${Math.sin(ph * Math.PI)})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#fff" />;
                            })}
                          </g>
                        )}
                      </svg>
                      <div style={{fontFamily: SERIFB, fontSize: 36, color: C.ink, marginTop: 18, letterSpacing: 2}}>{s}</div>
                    </div>
                  );
                })}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第2章：原始の環境（地位のサインを読み取る。自作のイラスト・数字なし） */}
          {scene(gPrim) > 0 && (
            <Drift t={t} a={gPrim[0]} b={gPrim[1]} dx={-30} z={0.05}>
              <AbsoluteFill style={{opacity: scene(gPrim)}}>
                {(() => {
                  const look = ramp(t, S('b23') + 0.6, S('b23') + 2.4);
                  const sign = ramp(t, S('b23') + 3.4, S('b23') + 4.2);
                  const fl = 0.8 + 0.2 * Math.sin(t * 9) * Math.sin(t * 5.3);
                  const ppl = [[420, 1], [600, 1], [1340, -1], [1520, -1]] as const;
                  return (
                    <>
                      <svg width={1920} height={1080}>
                        <defs>
                          <radialGradient id="fire2" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="rgba(255,150,60,0.4)" /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
                        </defs>
                        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={50 + ((i * 71) % 280)} r={1.5 + (i % 3)} fill="#fff" opacity={0.25 + 0.25 * Math.sin(t * 1.3 + i)} />)}
                        <path d="M0,690 Q420,580 860,660 Q1280,560 1920,680 L1920,1080 L0,1080 Z" fill="rgba(30,26,40,0.9)" />
                        <path d="M0,800 L1920,800 L1920,1080 L0,1080 Z" fill="rgba(20,16,24,0.85)" />
                        <ellipse cx={960} cy={800} rx={420} ry={200} fill="url(#fire2)" opacity={fl} />
                        <path d={`M935,795 Q945,${750 - 20 * fl} 960,${712 - 30 * fl} Q975,${750 - 20 * fl} 985,795 Z`} fill="#ff9a3c" />
                        {/* 見知らぬ相手（過去は見えない） */}
                        <g opacity={ramp(t, S('b22') + 0.6, S('b22') + 1.4) * (1 - 0.7 * look)}>
                          <Fig t={t} x={1000} y={720} s={0.9} color="rgba(150,160,200,0.6)" ph={3} />
                          <text x={1004} y={500} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.dim}>?</text>
                        </g>
                        {/* 堂々とした男 */}
                        <g opacity={look} style={{filter: `drop-shadow(0 0 ${24 * sign}px rgba(255,214,150,0.8))`}}>
                          <Fig t={t} x={960} y={820} s={1.6} color="#ffb070" ph={0.3} />
                        </g>
                        {ppl.map(([x, d], i) => (
                          <g key={i}>
                            <Fig t={t} x={x} y={820} s={1.2} color={i % 2 ? WOMAN : 'rgba(150,160,200,0.85)'} female={i % 2 === 1} dir={d} ph={i} />
                            <line x1={x + d * 20} y1={820 - 200} x2={x + (960 - x) * look} y2={620 - 40 * look} stroke={C.goldHi} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.7 * look} />
                          </g>
                        ))}
                      </svg>
                      <Tag x={960} y={150} o={ramp(t, S('b22') + 1.4, S('b22') + 2.0) * (1 - ramp(t, S('b23') + 0.4, S('b23') + 0.9))} text="過去も本性も、調べられない" w={700} size={34} />
                      <Tag x={960} y={150} o={sign} text="地位が高く、生き残る力があるサイン" color={C.goldHi} w={900} size={34} />
                    </>
                  );
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第2章：賞味期限（人気の推移） */}
          {scene(gB4) > 0 && (
            <Drift t={t} a={gB4[0]} b={gB4[1]} dx={24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gB4)}}>
                {(() => {
                  const chO = 1 - ramp(t, S('b30') - 0.3, S('b30') + 0.3);
                  const draw = ramp(t, S('b27') - 0.2, E('b27') + 0.8);
                  const pt = (u: number) => {
                    const x = 360 + u * 1200;
                    const y = 330 + 330 * (u < 0.12 ? 0 : Math.pow((u - 0.12) / 0.88, 1.2)) - 40 * Math.sin(Math.min(u, 0.12) / 0.12 * Math.PI / 2);
                    return [x, y] as const;
                  };
                  const N = 60, upto = Math.max(1, Math.round(N * (0.12 + 0.88 * draw)));
                  const path = Array.from({length: upto + 1}, (_, i) => pt(i / N)).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
                  const [hx, hy] = pt(upto / N);
                  const away = ramp(t, S('b28') + 0.6, E('b28') + 0.4);
                  return chO > 0 ? (
                    <div style={{position: 'absolute', inset: 0, opacity: chO}}>
                      <svg width={1920} height={1080}>
                        <line x1={340} y1={720} x2={1620} y2={720} stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                        <line x1={340} y1={720} x2={340} y2={240} stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                        <path d="M1620,710 L1644,720 L1620,730 Z" fill="rgba(255,245,230,0.6)" />
                        <text x={360} y={770} fontFamily={SANS} fontSize={30} fill={C.ink}>初対面</text>
                        <text x={1610} y={770} fontFamily={SANS} fontSize={30} fill={C.ink} textAnchor="end">時間が経つ</text>
                        <text x={320} y={250} fontFamily={SANS} fontSize={30} fill={C.ink} textAnchor="end">人気</text>
                        <path d={path} fill="none" stroke={C.crimsonHi} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.crimson})`}} />
                        <circle cx={hx} cy={hy} r={14} fill="#fff" />
                        {Array.from({length: 8}, (_, i) => {
                          const a = (i / 8) * Math.PI * 2;
                          const r = 50 + away * 260;
                          return <circle key={i} cx={1300 + Math.cos(a) * r} cy={520 + Math.sin(a) * r * 0.6} r={9} fill="rgba(243,201,194,0.7)" opacity={(1 - away * 0.85) * ramp(t, S('b28') - 0.2, S('b28') + 0.4)} />;
                        })}
                      </svg>
                      <Tag x={700} y={140} o={ramp(t, S('b26') - 0.1, S('b26') + 0.5)} text="一時的な関係" color={C.crimson} w={420} size={32} />
                      <Tag x={1200} y={140} o={ramp(t, S('b26') + 3.2, S('b26') + 3.8)} text="長く続く恋" strike={ramp(t, S('b26') + 4.0, S('b26') + 4.6)} w={420} size={32} />
                      <Tag x={1300} y={300} o={ramp(t, S('b28') + 2.0, S('b28') + 2.6)} text="張り合い・攻撃性" color={C.crimson} w={460} size={32} />
                    </div>
                  ) : null;
                })()}
                {(() => {
                  const o = ramp(t, S('b30') - 0.2, S('b30') + 0.5);
                  return o > 0 ? (
                    <div style={{position: 'absolute', inset: 0, opacity: o}}>
                      <Bottle t={t} x={760} y={280} fill={0.2 + 0.6 * ramp(t, S('b30') + 2.2, S('b30') + 3.6)} color={C.goldHi} label="自信" />
                      <Bottle t={t} x={1160} y={280} fill={0.2 + 0.6 * ramp(t, S('b30') + 2.8, S('b30') + 4.2)} color={C.key} label="存在感" />
                    </div>
                  ) : null;
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第2章の終わり：いい人の致命的なミス */}
          {scene(gB5) > 0 && (
            <Drift t={t} a={gB5[0]} b={gB5[1]} dx={0} z={0.08}>
              <AbsoluteFill style={{opacity: scene(gB5)}}>
                <svg width={1920} height={1080}>
                  <Fig t={t} x={960} y={860} s={2.2} color={NICE} />
                  <g opacity={ramp(t, S('b31') + 2.4, S('b31') + 3.0)} transform={`translate(1160,${300 + Math.sin(t * 3) * 6})`}>
                    <path d="M0,-70 L64,50 L-64,50 Z" fill="rgba(196,22,46,0.25)" stroke={C.crimsonHi} strokeWidth={6} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 16px ${C.crimson})`}} />
                    <rect x={-6} y={-30} width={12} height={48} rx={6} fill={C.crimsonHi} />
                    <circle cx={0} cy={34} r={7} fill={C.crimsonHi} />
                  </g>
                </svg>
              </AbsoluteFill>
            </Drift>
          )}

          {/* ===== 第3章 ===== */}
          <ChapterCard t={t} a={S('c3')} b={E('c3') + 0.2} no="第3章" title="好意を全部見せる男" />

          {/* 第3章：初めての食事とスマホ */}
          {scene(gD1) > 0 && (
            <Drift t={t} a={gD1[0]} b={gD1[1]} dx={-24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gD1)}}>
                {(() => {
                  const tbl = 1 - 0.7 * ramp(t, S('d03') - 0.3, S('d03') + 0.4);
                  return (
                    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: tbl}}>
                      <circle cx={720} cy={260} r={150} fill="rgba(255,226,170,0.08)" />
                      <path d="M720,150 L720,200 M680,200 L760,200 L740,240 L700,240 Z" stroke="rgba(255,245,230,0.5)" strokeWidth={3} fill="rgba(255,226,170,0.3)" />
                      <rect x={360} y={660} width={720} height={20} rx={8} fill="rgba(217,179,106,0.6)" />
                      <ellipse cx={600} cy={650} rx={70} ry={14} fill="rgba(243,236,224,0.8)" />
                      <ellipse cx={840} cy={650} rx={70} ry={14} fill="rgba(243,236,224,0.8)" />
                      <Pict x={430} y={660} s={1.6} color={NICE} t={t} />
                      <Pict x={1010} y={660} s={1.6} color={WOMAN} t={t} ph={2} />
                      {[0, 1, 2].map((i) => {
                        const ph = (t * 0.6 + i / 3) % 1;
                        return <Heart key={i} x={500 + i * 40} y={420 - ph * 150} s={0.55} o={Math.sin(ph * Math.PI) * fadeWin(t, S('d02') - 0.2, E('d02') + 0.4, 0.4)} />;
                      })}
                    </svg>
                  );
                })()}
                {(() => {
                  const o = ramp(t, S('d03') - 0.3, S('d03') + 0.4);
                  const pulse = Math.max(0, Math.sin((t - S('d03')) * 4.5)) * fadeWin(t, S('d03') + 1.2, E('d03') + 0.3, 0.3);
                  const r = (k: number) => ramp(t, S('d04') + 2.0 + k * 1.1, S('d04') + 2.4 + k * 1.1);
                  return o > 0 ? (
                    <Phone x={1240} y={130} o={o} glow={pulse}>
                      <Bub y={70} w={290} mine o={ramp(t, S('d03') + 0.2, S('d03') + 0.7)} text="今日ほんとに楽しかった！" />
                      <Bub y={140} w={240} mine o={ramp(t, S('d03') + 0.6, S('d03') + 1.1)} text="また絶対会いたい" />
                      <Bub y={230} w={280} o={r(0)} text="ありがとう！楽しかったね" />
                      <Bub y={320} w={160} o={r(1)} text="そうだね" />
                      <Bub y={410} w={80} o={r(2)} text="うん" />
                    </Phone>
                  ) : null;
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第3章：写真と3つの伝え方 */}
          {scene(gD2) > 0 && (
            <Drift t={t} a={gD2[0]} b={gD2[1]} dx={24} z={0.04}>
              <AbsoluteFill style={{opacity: scene(gD2)}}>
                <RecordCard t={t} t0={S('d06') - 0.2} out={S('d07') - 0.3} no="05" x={110} y={260} width={520}
                  rows={[['国', 'アメリカ'], ['対象', '女子大学生'], ['方法', '男子学生の写真']]} />
                {(() => {
                  const photoO = ramp(t, S('d06') + 1.2, S('d06') + 1.8) * (1 - ramp(t, S('d12') - 0.3, S('d12') + 0.3));
                  const slide = ramp(t, S('d07') - 0.4, S('d07') + 0.3);
                  return photoO > 0 ? (
                    <div style={{position: 'absolute', left: 700 - slide * 300, top: 150, width: 1200, opacity: photoO, display: 'flex', gap: 40}}>
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} style={{width: 220, height: 280, borderRadius: 8, background: 'rgba(243,236,224,0.92)', padding: 14, boxSizing: 'border-box', transform: `rotate(${[-3, 2, -1.5, 3][i] + Math.sin(t * 0.8 + i) * 0.8}deg)`}}>
                          <svg width={192} height={210}>
                            <rect width={192} height={210} fill={['#2b3550', '#3a2b40', '#2b4040', '#40352b'][i]} />
                            <circle cx={96} cy={86} r={38} fill="rgba(233,211,164,0.9)" />
                            <path d="M30,210 L30,190 Q30,140 80,140 L112,140 Q162,140 162,190 L162,210 Z" fill="rgba(233,211,164,0.9)" />
                          </svg>
                        </div>
                      ))}
                    </div>
                  ) : null;
                })()}
                {/* 3つの伝え方 */}
                {(() => {
                  const res = ramp(t, S('d10') + 1.2, S('d10') + 2.2);
                  const win3 = ramp(t, S('d11') - 0.2, S('d11') + 0.6);
                  const up = ramp(t, S('d12') - 0.3, S('d12') + 0.4);
                  const chips: [string, string][] = [['d07', 'とても気に入った'], ['d08', 'ふつうに気に入った'], ['d09', '分からない']];
                  return chips.map(([id, s], i) => {
                    const o = ramp(t, S(id) - 0.1, S(id) + 0.5);
                    if (o <= 0) return null;
                    const isU = i === 2;
                    const dimmed = isU ? 0 : Math.max(res * 0.6, up);
                    const x = isU ? 1440 - up * 1100 : 480 + i * 480;
                    const y = isU ? 600 - up * 330 : 600;
                    return (
                      <div key={id} style={{position: 'absolute', left: x - 210, top: y, width: 420, textAlign: 'center', opacity: o * (1 - dimmed)}}>
                        <div style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 38, color: C.ink, padding: '20px 30px', borderRadius: 10, border: `2px solid ${isU && win3 > 0 ? C.key : C.gold}`, background: 'rgba(8,10,20,0.8)',
                          boxShadow: isU ? `0 0 ${40 * win3}px rgba(255,122,46,0.7)` : undefined, whiteSpace: 'nowrap'}}>
                          {s === '分からない' ? 'とても？ ふつう？ 分からない' : s}
                        </div>
                        {isU && <div style={{fontFamily: SANS, fontSize: 30, color: C.key, marginTop: 16, letterSpacing: 6, opacity: win3 * (1 - up)}}>いちばん惹かれた</div>}
                      </div>
                    );
                  });
                })()}
                {/* 考えた時間と魅力 */}
                {(() => {
                  const o = ramp(t, S('d12') + 0.2, S('d12') + 0.8);
                  if (o <= 0) return null;
                  const g1 = ramp(t, S('d12') + 1.0, E('d13'));
                  const g2 = ramp(t, S('d13') + 0.6, E('d13') + 0.4);
                  return (
                    <div style={{position: 'absolute', left: 200, top: 470, width: 1500, opacity: o}}>
                      {[['考えた時間', g1 * 0.9, '#7fd8ff'], ['魅力', g2 * 0.85, C.key]].map(([s, v, col], i) => (
                        <div key={s as string} style={{display: 'flex', alignItems: 'center', marginTop: i ? 50 : 0}}>
                          <div style={{width: 260, fontFamily: SERIFB, fontSize: 38, color: C.ink, textAlign: 'right', marginRight: 30, letterSpacing: 2}}>{s as string}</div>
                          <div style={{width: 1000, height: 44, borderRadius: 22, background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,245,230,0.5)'}}>
                            <div style={{width: `${(v as number) * 100}%`, height: '100%', borderRadius: 22, background: col as string, boxShadow: `0 0 18px ${col as string}`}} />
                          </div>
                          <div style={{fontFamily: SERIF, fontSize: 60, color: col as string, marginLeft: 24, opacity: cl((v as number) * 4)}}>↑</div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </AbsoluteFill>
            </Drift>
          )}

          {/* 第3章：頭の中に居続ける */}
          {scene(gD3) > 0 && (
            <Drift t={t} a={gD3[0]} b={gD3[1]} dx={0} z={0.06}>
              <AbsoluteFill style={{opacity: scene(gD3)}}>
                {(() => {
                  const solved = ramp(t, S('d16') + 0.6, S('d16') + 1.4) * (1 - ramp(t, S('d17') - 0.2, S('d17') + 0.4));
                  const q = (1 - ramp(t, S('d16') + 0.4, S('d16') + 1.0)) + ramp(t, S('d17') + 0.2, S('d17') + 0.8);
                  const reveal = ramp(t, S('d18') - 0.2, E('d18') + 0.4);
                  const stay = ramp(t, S('d19') + 0.4, E('d19') + 1.2);
                  const wave = fadeWin(t, S('d14') - 0.2, E('d14') + 0.4, 0.5);
                  return (
                    <svg width={1920} height={1080}>
                      <g transform="translate(960,520) scale(1.35)">
                        <path d={HEAD} fill="rgba(20,26,48,0.75)" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                        <g transform="translate(0,-10)">
                          {wave > 0 && [0, 1, 2].map((i) => {
                            const ph = (t * 0.7 + i / 3) % 1;
                            return <circle key={i} r={40 + ph * 170} fill="none" stroke="#7fd8ff" strokeWidth={4} opacity={wave * (1 - ph) * 0.8} />;
                          })}
                          <circle r={120} fill="none" stroke="rgba(255,245,230,0.15)" strokeWidth={10} />
                          <circle r={120} fill="none" stroke={C.key} strokeWidth={10} strokeDasharray={`${2 * Math.PI * 120 * stay} 1000`} transform="rotate(-90)" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />
                          <Pict x={0} y={64} s={0.8} color={NICE} t={t} />
                          <text x={70} y={-50} fontFamily={SERIF} fontSize={70} fill={C.goldHi} opacity={cl(q) * (1 - solved)}>?</text>
                          <g opacity={solved}>
                            <circle cx={70} cy={-70} r={28} fill="none" stroke={C.dim} strokeWidth={5} />
                            <path d="M56,-70 L66,-58 L86,-84" stroke={C.dim} strokeWidth={6} fill="none" strokeLinecap="round" />
                          </g>
                          {[0, 1, 2, 3, 4].map((i) => {
                            const a = -Math.PI / 2 + i * 0.5 - 1;
                            return <Heart key={i} x={Math.cos(a) * 160} y={Math.sin(a) * 160} s={0.45} o={cl(reveal * 5 - i)} />;
                          })}
                        </g>
                      </g>
                    </svg>
                  );
                })()}
                <Tag x={330} y={330} o={fadeWin(t, S('d14') + 1.2, E('d14') + 0.3, 0.4)} text="関心・期待の回路" color="#7fd8ff" w={520} size={34} />
                <Tag x={330} y={300} o={fadeWin(t, S('d15') + 3.6, E('d15') + 0.4, 0.4)} text="余裕のなさ" color={C.crimson} w={560} size={34} />
                <Tag x={330} y={420} o={fadeWin(t, S('d15') + 4.6, E('d15') + 0.4, 0.4)} text="誰でもいいから選んでほしい" color={C.crimson} w={560} size={30} />
              </AbsoluteFill>
            </Drift>
          )}
        </AbsoluteFill>

        {/* 強調テロップ */}
        {TEL.map((x, i) => (
          <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts} size={x.size ?? 100} y={x.y ?? 440} />
        ))}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu5A: React.FC<BodyAProps> = (p) => {
  useFonts();
  return <BodyA {...p} />;
};
