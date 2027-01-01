// 恋と欲の化学 rikutsu-003 全編・中盤（第3章〜第5章）。社長 2026-12-02「以上、動画を全て完成させてください」。
// 前半（Part1.tsx、社長確認済み）と同じ作り：実験室の世界観・数字は液体と図で・調査記録カード・試薬びん（5つの欲求）。
// part2_timeline.json の文ごとの時間で動かす。絵はすべて SVG/HTML の自作。数字は台本と 01_research.md の出典付きのものだけ。
// 部品は Part1.tsx から写した（Part1.tsx は別作業のため触らない）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Flask, Dopamine, RecordCard, Cylinder, Telop, Subs, Line, Sub} from './Intro';

export type Body2Props = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';

// ---------- 小さな部品 ----------
/** ゆっくり寄る・流れるカメラ（画面を止めない） */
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

/** 横棒（割合） */
const HBar: React.FC<{t: number; t0: number; label: string; pct: number; max?: number; color: string; y: number; x?: number; w?: number; dec?: number; rank?: string}> = ({t, t0, label, pct, max = 100, color, y, x = 260, w = 900, dec = 0, rank}) => {
  const p = ramp(t, t0, t0 + 1.4);
  const a = ramp(t, t0 - 0.4, t0);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: a, width: w + 520}}>
      <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink, marginBottom: 12, letterSpacing: 2}}>
        {rank && <span style={{fontFamily: SANS, fontSize: 30, color: C.gold, marginRight: 18, letterSpacing: 4}}>{rank}</span>}
        {label}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <div style={{width: w, height: 46, borderRadius: 23, background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,245,230,0.35)', overflow: 'hidden'}}>
          <div style={{width: `${(p * pct * 100) / max}%`, height: '100%', borderRadius: 23, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 24px ${color}`}} />
        </div>
        <Num v={(p * pct).toFixed(dec)} unit="%" size={78} color={color} />
      </div>
    </div>
  );
};

/** 夜の街（ビルの影と窓の明かり、看板の光。文字なし） */
const Skyline: React.FC<{t: number; o: number}> = ({t, o}) => {
  const b = useMemo(() => {
    const r = rng(77);
    let x = -60;
    const out: {x: number; w: number; h: number; win: {x: number; y: number; ph: number; c: string}[]; neon?: {x: number; y: number; h: number; c: string}}[] = [];
    while (x < W + 200) {
      const w = 110 + r() * 170, h = 260 + r() * 420;
      const win = [] as {x: number; y: number; ph: number; c: string}[];
      for (let yy = 30; yy < h - 40; yy += 42) for (let xx = 18; xx < w - 26; xx += 34) if (r() < 0.42) win.push({x: xx, y: yy, ph: r() * 9, c: r() < 0.7 ? '#ffcf8a' : '#ff6a7a'});
      out.push({x, w, h, win, neon: r() < 0.45 ? {x: x + w * (0.2 + r() * 0.5), y: 900 - h + 40 + r() * 80, h: 90 + r() * 120, c: r() < 0.5 ? C.crimsonHi : C.goldHi} : undefined});
      x += w + 8 + r() * 30;
    }
    return out;
  }, []);
  return (
    <svg width={W} height={H} style={{position: 'absolute', opacity: o, transform: `translateX(${-t * 6}px)`}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05070f" stopOpacity={0} />
          <stop offset="1" stopColor="#3a0a18" stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <rect x={0} y={300} width={W + 300} height={700} fill="url(#sky)" />
      {b.map((bd, i) => (
        <g key={i}>
          <rect x={bd.x} y={900 - bd.h} width={bd.w} height={bd.h + 200} fill="#070a14" stroke="rgba(217,179,106,0.18)" strokeWidth={1.2} />
          {bd.win.map((w, k) => (
            <rect key={k} x={bd.x + w.x} y={900 - bd.h + w.y} width={16} height={20} fill={w.c} opacity={0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.8 + w.ph))} />
          ))}
          {bd.neon && <rect x={bd.neon.x} y={bd.neon.y} width={16} height={bd.neon.h} rx={8} fill={bd.neon.c} opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} style={{filter: `drop-shadow(0 0 16px ${bd.neon.c})`}} />}
        </g>
      ))}
      <rect x={0} y={900} width={W + 400} height={200} fill="#04060c" />
      <rect x={0} y={898} width={W + 400} height={3} fill={C.crimsonHi} opacity={0.35} style={{filter: 'blur(3px)'}} />
    </svg>
  );
};

/** 吹き出し */
const Bubble: React.FC<{x: number; y: number; w: number; left: boolean; o: number; color?: string}> = ({x, y, w, left, o, color}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={0} y={0} width={w} height={56} rx={26} fill={color ?? (left ? 'rgba(243,236,224,0.92)' : 'rgba(196,22,46,0.9)')} />
    <path d={left ? 'M14,44 L-6,64 L34,52 Z' : `M${w - 14},44 L${w + 6},64 L${w - 34},52 Z`} fill={color ?? (left ? 'rgba(243,236,224,0.92)' : 'rgba(196,22,46,0.9)')} />
    {[0, 1, 2].map((k) => (
      <rect key={k} x={22 + k * ((w - 50) / 3)} y={24} width={(w - 70) / 3} height={8} rx={4} fill={left ? 'rgba(40,10,20,0.35)' : 'rgba(255,255,255,0.5)'} />
    ))}
  </g>
);

/** 顔のない人物アイコン（丸の中）。bot で線だけの網目になる */
const Avatar: React.FC<{x: number; y: number; r: number; bot: number; t: number; female?: boolean}> = ({x, y, r, bot, t, female}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="rgba(196,22,46,0.25)" stroke={C.gold} strokeWidth={2} opacity={1 - bot * 0.6} />
    <g opacity={1 - bot}>
      <circle cy={-r * 0.22} r={r * 0.32} fill={C.goldHi} />
      <path d={`M${-r * 0.55},${r * 0.62} Q0,${r * 0.05} ${r * 0.55},${r * 0.62}`} fill={C.goldHi} />
      {female && <path d={`M${-r * 0.38},${-r * 0.2} Q0,${-r * 0.85} ${r * 0.38},${-r * 0.2} L${r * 0.42},${r * 0.25} L${-r * 0.42},${r * 0.25} Z`} fill={C.goldHi} opacity={0.8} />}
    </g>
    <g opacity={bot} stroke="#7fd8ff" strokeWidth={1.6} fill="none">
      <circle r={r} strokeDasharray="6 5" transform={`rotate(${t * 30})`} />
      <circle cy={-r * 0.22} r={r * 0.32} />
      <path d={`M${-r * 0.55},${r * 0.62} Q0,${r * 0.05} ${r * 0.55},${r * 0.62}`} />
      {[-0.5, -0.25, 0, 0.25, 0.5].map((k) => (
        <line key={k} x1={-r * 0.8} x2={r * 0.8} y1={k * r * 1.6} y2={k * r * 1.6} opacity={0.35} />
      ))}
    </g>
  </g>
);

// ---------- Part2 だけの部品 ----------
/** 折れ線のグラフ（ドーパミンの増減・興奮の下がり方）。pts は [x(0-1), y(0-1)]、p で左から描く */
const LineGraph: React.FC<{x: number; y: number; w: number; h: number; pts: [number, number][]; p: number; color: string; base?: number; yLabel?: string}> = ({x, y, w, h, pts, p, color, base, yLabel}) => {
  const d = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px * w},${h - py * h}`).join(' ');
  const len = 4000;
  return (
    <svg width={w + 80} height={h + 80} style={{position: 'absolute', left: x - 40, top: y - 20, overflow: 'visible'}}>
      <g transform="translate(40,20)">
        <line x1={0} x2={w} y1={h} y2={h} stroke="rgba(255,245,230,0.5)" strokeWidth={2} />
        <line x1={0} x2={0} y1={0} y2={h} stroke="rgba(255,245,230,0.5)" strokeWidth={2} />
        {base !== undefined && <line x1={0} x2={w} y1={h - base * h} y2={h - base * h} stroke="rgba(255,245,230,0.25)" strokeWidth={2} strokeDasharray="10 8" />}
        <path d={d} fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} style={{filter: `drop-shadow(0 0 12px ${color})`}} />
        {yLabel && <text x={-14} y={-4} fontFamily={SANS} fontSize={26} fill={C.dim} letterSpacing={2}>{yLabel}</text>}
      </g>
    </svg>
  );
};

/** ラットの影（横向き・しっぽと鼻が動く） */
const Rat: React.FC<{t: number; x: number; y: number; s?: number; color: string; o?: number; dir?: 1 | -1}> = ({t, x, y, s = 1, color, o = 1, dir = 1}) => {
  const tail = Math.sin(t * 3) * 10, nose = Math.sin(t * 9) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={o}>
      <path d={`M-60,0 Q-110,${-10 + tail} -150,${10 + tail}`} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-22} rx={64} ry={30} fill={color} />
      <ellipse cx={58 + nose} cy={-30} rx={30} ry={20} fill={color} />
      <circle cx={46} cy={-50} r={12} fill={color} />
      <circle cx={70 + nose} cy={-34} r={3.5} fill="#05070e" />
      <rect x={-34} y={0} width={10} height={14} rx={4} fill={color} />
      <rect x={24} y={0} width={10} height={14} rx={4} fill={color} />
    </g>
  );
};

/** スマホ（画面に知らない相手のカードが次々に流れる） */
const Phone: React.FC<{t: number; x: number; y: number; s?: number; speed: number; o?: number}> = ({t, x, y, s = 1, speed, o = 1}) => {
  const k = t * speed;
  const idx = Math.floor(k), fr = k - idx;
  const cols = ['#ff7aa8', C.goldHi, '#ff9a6a', '#d7a0ff', C.crimsonHi];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <svg width={360} height={700} viewBox="0 0 360 700" style={{overflow: 'visible'}}>
        <rect x={0} y={0} width={360} height={700} rx={46} fill="#0b0f1e" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
        <rect x={22} y={60} width={316} height={580} rx={14} fill="#121831" />
        <rect x={140} y={26} width={80} height={12} rx={6} fill="rgba(255,245,230,0.4)" />
        <defs>
          <clipPath id="phscr">
            <rect x={22} y={60} width={316} height={580} rx={14} />
          </clipPath>
        </defs>
        <g clipPath="url(#phscr)">
          {[0, 1].map((j) => {
            const n = idx + j;
            const off = j === 0 ? -fr * 420 : (1 - fr) * 420;
            const rot = j === 0 ? -fr * 14 : 0;
            const c = cols[((n % cols.length) + cols.length) % cols.length];
            return (
              <g key={j} transform={`translate(${180 + off},330) rotate(${rot})`} opacity={j === 0 ? 1 - fr * 0.6 : 0.4 + 0.6 * (1 - fr)}>
                <rect x={-130} y={-220} width={260} height={440} rx={18} fill="rgba(20,26,48,0.95)" stroke={c} strokeWidth={3} />
                <circle cx={0} cy={-70} r={62} fill={c} opacity={0.85} />
                <path d="M-90,70 Q0,-10 90,70 L90,90 L-90,90 Z" fill={c} opacity={0.85} />
                <rect x={-90} y={120} width={180} height={14} rx={7} fill="rgba(255,245,230,0.5)" />
                <rect x={-60} y={150} width={120} height={12} rx={6} fill="rgba(255,245,230,0.3)" />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

/** 脳の輪郭（横から見た形）と、光る領域 */
const Brain: React.FC<{x: number; y: number; s?: number; spots: {cx: number; cy: number; r: number; c: string; a: number}[]; o?: number; t: number}> = ({x, y, s = 1, spots, o = 1, t}) => (
  <svg width={620 * s} height={480 * s} viewBox="-310 -240 620 480" style={{position: 'absolute', left: x - 310 * s, top: y - 240 * s, opacity: o, overflow: 'visible'}}>
    <path d="M-230,40 C-270,-60 -200,-190 -60,-200 C40,-230 170,-190 220,-100 C270,-20 250,70 180,100 C150,150 80,150 40,130 C20,170 -20,190 -40,170 C-80,150 -60,120 -100,110 C-170,110 -215,90 -230,40 Z"
      fill="rgba(20,26,48,0.7)" stroke={C.gold} strokeWidth={3} opacity={0.9} />
    <path d="M-150,-60 C-90,-110 -20,-70 40,-120 M-60,-150 C-20,-110 60,-150 120,-110 M-170,20 C-110,0 -40,40 30,0 M80,-30 C130,-60 170,-20 200,-60 M-40,60 C0,30 60,70 110,40"
      stroke="rgba(217,179,106,0.35)" strokeWidth={2.5} fill="none" />
    {spots.map((p, i) => (
      <g key={i} opacity={p.a}>
        <circle cx={p.cx} cy={p.cy} r={p.r * (1.6 + 0.15 * Math.sin(t * 3 + i))} fill={p.c} opacity={0.25} style={{filter: 'blur(14px)'}} />
        <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.c} style={{filter: `drop-shadow(0 0 16px ${p.c})`}} />
      </g>
    ))}
  </svg>
);

/** 座っている人（ソファ・首と手が動く） */
const Sitter: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; ph?: number; dir?: 1 | -1; o?: number}> = ({t, x, y, s = 1, color, female, ph = 0, dir = 1, o = 1}) => {
  const nod = Math.sin(t * 1.8 + ph) * 4, arm = Math.sin(t * 2.6 + ph) * 10;
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`} opacity={o}>
      <rect x={-26} y={-150} width={52} height={96} rx={18} fill={color} />
      <rect x={-26} y={-66} width={86} height={26} rx={12} fill={color} opacity={0.9} />
      <rect x={44} y={-58} width={20} height={60} rx={9} fill={color} opacity={0.85} />
      <g transform={`rotate(${nod},0,-150)`}>
        <circle cx={6} cy={-178} r={26} fill={color} />
        {female && <path d="M-22,-186 Q-4,-214 28,-192 Q30,-150 -8,-140 Q-28,-152 -22,-186 Z" fill={color} />}
      </g>
      <g transform={`rotate(${-20 + arm},10,-130)`}>
        <rect x={4} y={-134} width={14} height={66} rx={7} fill={color} opacity={0.8} />
      </g>
    </g>
  );
};

/** ○／✕のルール表 */
const Rule: React.FC<{t: number; t0: number; ok: boolean; text: string; y: number; x: number}> = ({t, t0, ok, text, y, x}) => {
  const a = ramp(t, t0, t0 + 0.4);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: a, display: 'flex', alignItems: 'center', gap: 26}}>
      <div style={{width: 64, height: 64, borderRadius: 32, border: `4px solid ${ok ? C.goldHi : C.crimsonHi}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 40, color: ok ? C.goldHi : C.crimsonHi, boxShadow: `0 0 18px ${ok ? C.gold : C.crimson}`}}>
        {ok ? '○' : '✕'}
      </div>
      <div style={{fontFamily: SERIF, fontSize: 50, color: C.ink, letterSpacing: 3, textDecoration: ok ? undefined : 'none'}}>{text}</div>
    </div>
  );
};

/** 5つの欲求の棚（章の終わり）。filled は満ちたびんの数、grow は最後のびんの満ち具合 */
const Shelf: React.FC<{t: number; filled: number; grow: number; labels: string[]; y?: number; hiLast?: boolean}> = ({t, filled, grow, labels, y = 330, hiLast = true}) => {
  const cols = [C.crimson, '#ff7aa8', C.goldHi, '#ff9a6a', C.crimsonHi];
  return (
    <>
      <div style={{position: 'absolute', left: 140, right: 140, top: y + 370, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
      {[0, 1, 2, 3, 4].map((i) => {
        const isNew = i === filled - 1;
        const fill = i < filled - 1 ? 0.88 : isNew ? 0.08 + 0.8 * grow : 0;
        return (
          <Bottle key={i} t={t} x={360 + i * 300} y={y} s={0.95} fill={fill} color={cols[i]} label={labels[i] ?? `${i + 1}つ目`} num={labels[i] ? undefined : '？'}
            icon={labels[i] ? SHELF_ICON[i] : undefined} glow={isNew && hiLast ? 1.6 : 1} o={i < filled ? 1 : 0.55} />
        );
      })}
    </>
  );
};
const SHELF_ICON = [
  'M-18,-24 L18,-24 L18,24 L-18,24 Z M-8,-12 L8,-12',
  'M-24,0 L0,-24 L24,0 L0,24 Z M0,-10 L0,10 M-10,0 L10,0',
  'M0,-26 L7,-8 L26,-8 L11,4 L17,24 L0,12 L-17,24 L-11,4 L-26,-8 L-7,-8 Z',
  'M0,-26 A26,26 0 1 1 -0.1,-26 Z M0,-14 L0,0 L12,8',
  'M-26,20 L26,20 M-20,20 L-20,-6 M0,20 L0,-20 M20,20 L20,-12',
];

// ---------- 本編・中盤 ----------
export const Body2: React.FC<Body2Props> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const show = (w: readonly [number, number]) => fadeWin(t, w[0], w[1], 0.5);
  const tel = (a: number, b: number) => fadeWin(t, a, b, 0.3);

  // 516人の客（2つの型に分かれる）
  const crowd = useMemo(() => {
    const r = rng(53);
    return Array.from({length: 48}, (_, i) => ({x0: 120 + r() * 760, y0: 120 + r() * 420, side: i % 2, ring: i % 2 === 1 ? r() < 0.75 : r() < 0.25, ph: r() * 6}));
  }, []);
  // 52か国の点
  const dots = useMemo(() => {
    const r = rng(61);
    return Array.from({length: 52}, () => ({x: r(), y: r(), ph: r() * 6}));
  }, []);

  // 場面の時間
  const gN1 = win('n01', 'n06'), gR = win('r1', 'r5'), gV = win('v1', 'v7'), gF = win('f1', 'f8', 0.45, 0.8), gG = win('g1', 'g4'), gP = win('p1', 'p5', 0.45, 0.8);
  const gO = win('o1', 'o3'), gO2 = win('o4', 'oa'), gY = win('y1', 'yc'), gZ = win('z1', 'z7'), gZ2 = win('z8', 'zb'), gZ3 = win('zc', 'zf', 0.45, 0.8);
  const gL = win('l1', 'l7'), gQ = win('l8', 'q5'), gQ2 = win('q6', 'q8'), gS = win('s1', 's5'), gH = win('h1', 'h9'), gB = win('b1', 'b6', 0.45, 2.6);

  // 強調テロップ（表示中は背景を暗くぼかす）
  const T1: [number, number] = [S('n06') - 0.1, E('n06') + 0.6];
  const T2: [number, number] = [S('v6') - 0.1, E('v7') + 0.5];
  const T3: [number, number] = [S('f5') - 0.1, E('f6') + 0.6];
  const T4: [number, number] = [S('p4') + 0.2, E('p4') + 0.3];
  const T5: [number, number] = [S('o3') - 0.1, E('o3') + 0.6];
  const T6: [number, number] = [S('y6') - 0.1, E('y6') + 0.5];
  const T7: [number, number] = [S('z5') - 0.1, E('z5') + 0.6];
  const T8: [number, number] = [S('ze') - 0.1, E('ze') + 0.3];
  const T9: [number, number] = [S('q5') - 0.1, E('q5') + 0.6];
  const T10: [number, number] = [S('h8') - 0.1, E('h8') + 0.3];
  const T11: [number, number] = [S('b6') - 0.1, E('b6') + 1.8];

  const LABELS2 = ['体', '新しさ'];
  const LABELS3 = ['体', '新しさ', '「男」として\n見られること'];
  const LABELS4 = ['体', '新しさ', '「男」として\n見られること', '恋人の時間'];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t + 400} warm={0.6} />

      {/* ===== 第3章 ===== */}
      <ChapterCard t={t} a={S('c3') - 0.3} b={E('c3') + 0.2} no="第3章" title="2つ目の欲求「新しさ」" sub="同じ相手には慣れる" />

      {/* n01〜n06：516人の客の記録。2つの型に分かれる */}
      {show(gN1) > 0 && (
        <AbsoluteFill style={{opacity: show(gN1)}}>
          <Drift t={t} a={gN1[0]} b={gN1[1]} dim={tel(...T1)}>
            <RecordCard t={t} t0={S('n02') - 0.2} no="06" x={130} y={240} rows={[['年', '2023'], ['種類', '客の記録の分析'], ['協力', '働く女性 6人'], ['人数', '客の男性 516人']]} />
            {(() => {
              const a = ramp(t, S('n02') + 1.2, S('n02') + 2.0);
              const sp = ramp(t, S('n03') - 0.2, S('n04') + 0.8);
              const rg = ramp(t, S('n05') + 0.6, S('n05') + 1.6);
              const n = Math.round(ramp(t, S('n02') + 1.4, S('n02') + 3.4) * 516);
              return (
                <div style={{position: 'absolute', left: 820, top: 170, width: 1000, height: 720, opacity: a}}>
                  <svg width={1000} height={620} style={{position: 'absolute', overflow: 'visible'}}>
                    {sp > 0.02 && <line x1={500} x2={500} y1={60} y2={560} stroke="rgba(217,179,106,0.4)" strokeWidth={2} strokeDasharray="8 8" opacity={sp} />}
                    {crowd.map((c, i) => {
                      const tx = c.side === 0 ? 70 + (i % 6) * 70 : 560 + (i % 6) * 70;
                      const ty = 140 + Math.floor(i / 12) * 110 + (c.side ? 20 : 0);
                      const x = c.x0 + (tx - c.x0) * sp, y = c.y0 + (ty - c.y0) * sp;
                      const col = sp < 0.5 ? 'rgba(243,236,224,0.55)' : c.side === 0 ? '#ff7aa8' : C.goldHi;
                      return (
                        <g key={i}>
                          <Pict t={t} ph={c.ph} x={x} y={y + 40} s={0.42} color={col} />
                          {c.ring && rg > 0 && <circle cx={x + 18} cy={y + 2} r={9} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={rg} style={{filter: `drop-shadow(0 0 6px ${C.gold})`}} />}
                        </g>
                      );
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: 0, width: 1000, top: -20, textAlign: 'center', opacity: 1 - sp}}>
                    <Num v={String(n)} unit="人" size={96} color={C.goldHi} />
                  </div>
                  <div style={{position: 'absolute', left: 0, width: 480, top: 600, textAlign: 'center', fontFamily: SERIF, fontSize: 40, color: '#ff7aa8', opacity: ramp(t, S('n04'), S('n04') + 0.5)}}>恋人のような時間</div>
                  <div style={{position: 'absolute', left: 520, width: 480, top: 600, textAlign: 'center', fontFamily: SERIF, fontSize: 40, color: C.goldHi, opacity: ramp(t, S('n04') + 1.6, S('n04') + 2.1)}}>いろいろな相手</div>
                  <div style={{position: 'absolute', left: 520, width: 480, top: 660, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.ink, letterSpacing: 2, opacity: rg}}>
                    <span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 11, border: `3px solid ${C.goldHi}`, marginRight: 10, verticalAlign: 'middle'}} />
                    決まった相手がいる男性が多い
                  </div>
                </div>
              );
            })()}
          </Drift>
          <Telop t={t} a={T1[0]} b={T1[1]} size={92} y={420} parts={[['女性がいる男性ほど、', false], ['新しさ', true], ['を求める', false]]} />
        </AbsoluteFill>
      )}

      {/* r1〜r5：クーリッジ効果（雄のラットのドーパミン） */}
      {show(gR) > 0 && (
        <AbsoluteFill style={{opacity: show(gR)}}>
          <Drift t={t} a={gR[0]} b={gR[1]}>
            {(() => {
              const title = ramp(t, S('r1') + 0.3, S('r1') + 1.0) * (1 - ramp(t, E('r1') + 0.05, E('r1') + 0.4));
              const card = ramp(t, S('r3') - 0.3, S('r3') + 0.3);
              // グラフ：基準 → 雌がいる +44% → 戻る → 新しい雌 +34%
              const pts: [number, number][] = [[0, 0.3], [0.12, 0.3], [0.24, 0.3 + 0.44 * 0.9], [0.38, 0.3 + 0.44 * 0.9], [0.52, 0.3], [0.64, 0.3], [0.76, 0.3 + 0.34 * 0.9], [1, 0.3 + 0.34 * 0.9]];
              const p1 = ramp(t, S('r4'), S('r4') + 2.6) * 0.55;
              const p2 = ramp(t, S('r5') + 0.6, S('r5') + 3.0) * 0.45;
              const gp = p1 + p2;
              const n44 = Math.round(ramp(t, S('r4') + 0.6, S('r4') + 1.8) * 44);
              const n34 = Math.round(ramp(t, S('r5') + 1.8, S('r5') + 3.0) * 34);
              const fem1 = ramp(t, S('r2'), S('r2') + 0.6) * (1 - ramp(t, S('r5') + 0.4, S('r5') + 1.0));
              const fem2 = ramp(t, S('r5') + 0.4, S('r5') + 1.0);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: title * (1 - card), fontFamily: SERIF, fontSize: 110, color: C.goldHi, letterSpacing: 12, textShadow: `0 0 40px ${C.gold}`}}>クーリッジ効果</div>
                  <svg width={W} height={H} style={{position: 'absolute', opacity: 1 - card}}>
                    <Rat t={t} x={760 - card * 420} y={640 - card * 60} s={1.3 - card * 0.4} color="rgba(243,236,224,0.8)" />
                    <Rat t={t + 1} x={1180 - card * 420} y={640 - card * 60} s={1.15 - card * 0.4} color="#ff7aa8" dir={-1} o={fem1} />
                    <Rat t={t + 2} x={1180 - card * 420} y={640 - card * 60} s={1.15 - card * 0.4} color={C.goldHi} dir={-1} o={fem2} />
                  </svg>
                  {card > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: card}}>
                      <RecordCard t={t} t0={S('r3') - 0.2} title="実験記録" no="" x={110} y={110} width={560} rows={[['年', '1997'], ['国', 'カナダ'], ['対象', '雄のラット 5匹'], ['測定', 'ドーパミン']]} />
                      <LineGraph x={820} y={200} w={940} h={480} pts={pts} p={gp} color={C.crimsonHi} base={0.3} yLabel="ドーパミン" />
                      {/* ドーパミンの構造式（平面の図。社長 2026-12-02） */}
                      <Dopamine p={ramp(t, S('r3') + 0.8, S('r3') + 2.6)} x={390} y={680} s={0.72} />
                      <div style={{position: 'absolute', left: 120, top: 860, width: 540, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.goldHi, letterSpacing: 4, opacity: ramp(t, S('r3') + 2.2, S('r3') + 2.8)}}>ドーパミン（快感と意欲を生む物質）</div>
                      <div style={{position: 'absolute', left: 990, top: 120, opacity: ramp(t, S('r4') + 0.6, S('r4') + 1.0)}}><Num v={`+${n44}`} unit="%" size={84} color="#ff7aa8" /></div>
                      <div style={{position: 'absolute', left: 1500, top: 175, opacity: ramp(t, S('r5') + 1.8, S('r5') + 2.2)}}><Num v={`+${n34}`} unit="%" size={84} color={C.goldHi} /></div>
                      <div style={{position: 'absolute', left: 820, top: 720, width: 960, display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 28, color: C.ink, letterSpacing: 2}}>
                        <span style={{opacity: ramp(t, S('r4'), S('r4') + 0.5)}}>雌がいる</span>
                        <span style={{opacity: ramp(t, S('r4') + 2.0, S('r4') + 2.5)}}>満ち足りる</span>
                        <span style={{opacity: fem2, color: C.goldHi}}>新しい雌</span>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* v1〜v7：人間の男性でも（同じ場面の繰り返し） */}
      {show(gV) > 0 && (
        <AbsoluteFill style={{opacity: show(gV)}}>
          <Drift t={t} a={gV[0]} b={gV[1]} dim={tel(...T2)}>
            <RecordCard t={t} t0={S('v2') - 0.2} title="実験記録" no="" x={110} y={240} width={560} rows={[['年', '1993'], ['分野', '心理学'], ['対象', '男性'], ['人数', '16人']]} />
            {(() => {
              const reps = 10;
              const shown = Math.min(reps, Math.floor(ramp(t, S('v3') - 0.2, E('v3')) * reps + 0.001));
              const fresh = ramp(t, S('v4') + 0.6, S('v4') + 1.4);
              const cnt18 = Math.round(ramp(t, S('v5') + 0.2, S('v5') + 2.6) * 18);
              const a = ramp(t, S('v2') + 0.8, S('v2') + 1.5);
              return (
                <div style={{position: 'absolute', left: 760, top: 200, width: 1060, height: 640, opacity: a}}>
                  <div style={{position: 'absolute', left: 0, top: 0, fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 4}}>興奮の強さ</div>
                  <svg width={1060} height={560} style={{position: 'absolute', top: 50, overflow: 'visible'}}>
                    <line x1={0} x2={1040} y1={470} y2={470} stroke="rgba(255,245,230,0.5)" strokeWidth={2} />
                    {Array.from({length: reps}, (_, i) => {
                      const h = 400 * Math.pow(0.8, i);
                      const g = ramp(t, S('v3') + (i / reps) * (E('v3') - S('v3')) - 0.2, S('v3') + (i / reps) * (E('v3') - S('v3')) + 0.3);
                      return (
                        <g key={i} opacity={i < shown + 1 ? 1 : 0}>
                          <rect x={20 + i * 84} y={470 - h * g} width={56} height={h * g} rx={6} fill={C.crimson} opacity={0.55 + 0.45 * (1 - i / reps)} />
                        </g>
                      );
                    })}
                    <g opacity={fresh}>
                      <rect x={20 + reps * 84 + 30} y={470 - 380 * fresh} width={70} height={380 * fresh} rx={6} fill={C.goldHi} style={{filter: `drop-shadow(0 0 18px ${C.gold})`}} />
                      <text x={20 + reps * 84 + 65} y={510} textAnchor="middle" fontFamily={SANS} fontSize={24} fill={C.goldHi}>新</text>
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 0, top: 590, fontFamily: SERIF, fontSize: 38, color: C.ink, opacity: ramp(t, S('v3'), S('v3') + 0.5)}}>同じ場面を、くり返し見る</div>
                  <div style={{position: 'absolute', right: 0, top: 590, fontFamily: SERIF, fontSize: 38, color: C.goldHi, opacity: fresh}}>新しい場面</div>
                  {cnt18 > 0 && (
                    <div style={{position: 'absolute', right: 20, top: -20, opacity: ramp(t, S('v5'), S('v5') + 0.4), textAlign: 'right'}}>
                      <div style={{fontFamily: SANS, fontSize: 26, color: C.dim, letterSpacing: 3}}>別の実験</div>
                      <Num v={String(cnt18)} unit="回" size={90} color={C.crimsonHi} />
                    </div>
                  )}
                </div>
              );
            })()}
          </Drift>
          {(() => {
            const o = tel(...T2);
            if (o <= 0) return null;
            const p2 = ramp(t, S('v7') - 0.1, S('v7') + 0.4);
            return (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: SERIF, fontSize: 88, color: C.ink, letterSpacing: 4, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
                  <div>同じものには、<span style={{color: C.key}}>慣れる</span></div>
                  <div style={{opacity: p2, marginTop: 30}}>新しいものが来ると、<span style={{color: C.key}}>戻る</span></div>
                </div>
              </AbsoluteFill>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* f1〜f8：家族のように思える＝何百回も繰り返された同じ場面 */}
      {show(gF) > 0 && (
        <AbsoluteFill style={{opacity: show(gF)}}>
          <Drift t={t} a={gF[0]} b={gF[1]} dim={tel(...T3)}>
            {(() => {
              const quote = ramp(t, S('f2') - 0.2, S('f2') + 0.4) * (1 - ramp(t, S('f3') - 0.3, S('f3') + 0.2));
              const scene = ramp(t, S('f3') - 0.2, S('f3') + 0.5) * (1 - ramp(t, S('f8') - 0.6, S('f8')));
              const loop = ramp(t, S('f4') - 0.2, E('f4'));
              const shelf = ramp(t, S('f8') - 0.4, S('f8') + 0.4);
              const grow = ramp(t, S('f8') + 0.6, E('f8') + 0.6);
              const fresh = ramp(t, S('f7') - 0.2, S('f7') + 0.6);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: quote, fontFamily: SERIF, fontSize: 96, color: C.ink, letterSpacing: 8}}>「家族のように思える」</div>
                  {scene > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: scene}}>
                      {/* 同じ場面のコマが重なる（フィルムのように） */}
                      {Array.from({length: 7}, (_, i) => {
                        const k = 6 - i;
                        const o = cl(loop * 7 - k) * (1 - 0.12 * k);
                        return (
                          <div key={i} style={{position: 'absolute', left: 360 + k * 26, top: 170 + k * 18, width: 1000, height: 560, borderRadius: 10, border: `2px solid rgba(217,179,106,${0.15 + 0.5 * (1 - k / 7)})`, background: 'rgba(10,14,28,0.85)', opacity: k === 0 ? 1 : o * 0.9}}>
                            {k === 0 && (
                              <svg width={1000} height={560}>
                                <rect x={0} y={420} width={1000} height={140} fill="#0a0e1c" />
                                <rect x={80} y={160} width={300} height={200} rx={6} fill="none" stroke="rgba(217,179,106,0.35)" strokeWidth={3} />
                                <rect x={620} y={120} width={260} height={300} rx={6} fill="none" stroke="rgba(217,179,106,0.25)" strokeWidth={3} />
                                <Pict t={t} x={420} y={430} s={1.6} color="rgba(243,236,224,0.75)" />
                                <Pict t={t} ph={1.4} x={600} y={430} s={1.5} color="rgba(255,190,160,0.75)" />
                              </svg>
                            )}
                          </div>
                        );
                      })}
                      <div style={{position: 'absolute', left: 1560, top: 150, opacity: ramp(t, S('f4') + 0.4, S('f4') + 1.0) * (1 - fresh)}}>
                        <div style={{fontFamily: SANS, fontSize: 28, color: C.dim, letterSpacing: 4}}>同じ場面</div>
                        <span style={{fontFamily: SERIF, fontSize: 70, color: C.crimsonHi, textShadow: `0 0 24px ${C.crimson}`}}>何百回</span>
                      </div>
                      <div style={{position: 'absolute', left: 1560, top: 150, opacity: fresh, fontFamily: SERIF, fontSize: 56, color: C.goldHi, textShadow: `0 0 24px ${C.gold}`}}>反応が戻る</div>
                      {/* 反応のメーター（慣れて下がり、新しい相手で戻る） */}
                      <div style={{position: 'absolute', left: 1640, top: 300, width: 40, height: 420, borderRadius: 20, border: '2px solid rgba(255,245,230,0.5)', overflow: 'hidden', opacity: ramp(t, S('f4'), S('f4') + 0.5)}}>
                        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${(0.85 - 0.7 * loop + 0.75 * fresh) * 100}%`, background: `linear-gradient(0deg, ${C.crimson}, ${fresh > 0.5 ? C.goldHi : C.crimsonHi})`, boxShadow: `0 0 20px ${C.crimsonHi}`}} />
                      </div>
                    </div>
                  )}
                  {shelf > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: shelf}}>
                      <Shelf t={t} filled={2} grow={grow} labels={LABELS2} />
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T3[0]} b={T3[1]} size={96} y={420} parts={[['嫌いになったのではない。', false], ['慣れた', true], ['のです', false]]} />
        </AbsoluteFill>
      )}

      {/* g1〜g4：アメリカの実験と、52か国 */}
      {show(gG) > 0 && (
        <AbsoluteFill style={{opacity: show(gG)}}>
          <Drift t={t} a={gG[0]} b={gG[1]}>
            {(() => {
              const exp = ramp(t, S('g2') - 0.3, S('g2') + 0.3) * (1 - ramp(t, S('g3') - 0.4, S('g3')));
              const world = ramp(t, S('g3') - 0.2, S('g3') + 0.5);
              const dist = ramp(t, S('g2') + 2.5, E('g2') - 0.5);
              const n52 = Math.round(ramp(t, S('g3') + 0.3, S('g3') + 1.8) * 52);
              const nP = Math.round(ramp(t, S('g3') + 1.0, S('g3') + 2.8) * 16288);
              const tokens = (side: 0 | 1) => Array.from({length: 6}, (_, i) => {
                const targets = side === 0 ? [0, 1, 2, 3, 4, 5] : [0, 0, 0, 1, 1, 0];
                const tx = 120 + targets[i] * 130, ty = 40;
                const sx = 400, sy = 420;
                return {x: sx + (tx - sx) * dist, y: sy + (ty - sy) * dist};
              });
              return (
                <>
                  {exp > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: exp}}>
                      <RecordCard t={t} t0={S('g2') - 0.2} title="実験記録" no="" x={110} y={150} width={560} rows={[['年', '2021'], ['国', 'アメリカ'], ['男性', '281人'], ['女性', '353人']]} />
                      {([0, 1] as const).map((side) => (
                        <svg key={side} width={860} height={300} style={{position: 'absolute', left: 900, top: 140 + side * 340, overflow: 'visible'}}>
                          <text x={0} y={-10} fontFamily={SERIF} fontSize={40} fill={side === 0 ? C.crimsonHi : '#ff7aa8'}>{side === 0 ? '男性' : '女性'}</text>
                          {Array.from({length: 6}, (_, i) => <Pict key={i} t={t} ph={i + side} x={120 + i * 130} y={110} s={0.7} color="rgba(243,236,224,0.4)" />)}
                          {tokens(side).map((p, i) => <circle key={i} cx={p.x + (i % 3) * 10} cy={p.y - 70 + Math.floor(i / 3) * 0} r={14} fill={C.goldHi} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />)}
                          <circle cx={400} cy={420 - 300} r={0} />
                        </svg>
                      ))}
                      <div style={{position: 'absolute', left: 900, top: 820, fontFamily: SANS, fontSize: 28, color: C.dim, letterSpacing: 2, opacity: dist}}>チャンスをどう配るか</div>
                    </div>
                  )}
                  {world > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: world}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        <ellipse cx={960} cy={420} rx={560} ry={290} fill="none" stroke="rgba(217,179,106,0.3)" strokeWidth={2} />
                        <ellipse cx={960} cy={420} rx={280} ry={290} fill="none" stroke="rgba(217,179,106,0.18)" strokeWidth={2} />
                        <line x1={400} x2={1520} y1={420} y2={420} stroke="rgba(217,179,106,0.18)" strokeWidth={2} />
                        {dots.map((d, i) => {
                          const a = ramp(t, S('g3') + 0.3 + i * 0.03, S('g3') + 0.6 + i * 0.03);
                          const ang = d.x * Math.PI * 2, rr = Math.sqrt(d.y);
                          return <circle key={i} cx={960 + Math.cos(ang) * 520 * rr} cy={420 + Math.sin(ang) * 260 * rr} r={8 + 2 * Math.sin(t * 2 + d.ph)} fill={C.goldHi} opacity={a} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />;
                        })}
                      </svg>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 90, alignItems: 'baseline'}}>
                        <Num v={String(n52)} unit="か国" size={88} color={C.goldHi} />
                        <Num v={nP >= 10000 ? `${Math.floor(nP / 10000)}万${String(nP % 10000)}` : String(nP)} unit="人" size={88} color={C.goldHi} />
                      </div>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: SERIF, fontSize: 58, color: C.ink, letterSpacing: 4, opacity: ramp(t, S('g4') - 0.2, S('g4') + 0.4), textShadow: '0 0 20px #000'}}>
                        既婚でも、独身でも
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* p1〜p5：ポケットの中の新しさ（2025年の民間調査） */}
      {show(gP) > 0 && (
        <AbsoluteFill style={{opacity: show(gP)}}>
          <Drift t={t} a={gP[0]} b={gP[1]} dim={tel(...T4)}>
            <RecordCard t={t} t0={S('p2') - 0.2} no="07" x={110} y={170} rows={[['年', '2025'], ['種類', '民間調査'], ['対象', '既婚者と離婚経験者'], ['人数', '576人']]} />
            <Cylinder t={t} t0={S('p2') + 1.4} pct={38} color="r" label="" x={820} y={240} />
            <Cylinder t={t} t0={S('p3') + 0.8} pct={49} color="g" label="" x={1260} y={240} />
            <div style={{position: 'absolute', left: 895 - 210, width: 420, top: 830, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 1, opacity: ramp(t, S('p2') + 1.0, S('p2') + 1.4)}}>結婚中にアプリを使った男性</div>
            <div style={{position: 'absolute', left: 1335 - 230, width: 460, top: 830, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 1, opacity: ramp(t, S('p3') + 0.4, S('p3') + 0.8)}}>不倫相手とアプリで出会った</div>
            {(() => {
              const ph = ramp(t, S('p4') - 0.4, S('p4') + 0.3);
              return ph > 0 ? (
                <div style={{position: 'absolute', inset: 0, background: `rgba(3,5,11,${0.75 * ph})`}}>
                  <Phone t={t} x={1565} y={150} s={0.95} speed={1.4} o={ph} />
                </div>
              ) : null;
            })()}
          </Drift>
          <Telop t={t} a={T4[0]} b={T4[1]} size={92} y={420} parts={[['指一つで、', false], ['次々に現れる', true]]} />
        </AbsoluteFill>
      )}

      {/* ===== 第4章 ===== */}
      <ChapterCard t={t} a={S('c4') - 0.3} b={E('c4') + 0.2} no="第4章" title="3つ目の欲求「『男』として見られること」" sub="キャバクラとラウンジ" size={72} />

      {/* o1〜o3：体と新しさ → 体に触れすらしない世界 */}
      {show(gO) > 0 && (
        <AbsoluteFill style={{opacity: show(gO)}}>
          <Drift t={t} a={gO[0]} b={gO[1]} dim={tel(...T5)}>
            <Shelf t={t} filled={2} grow={1} labels={LABELS2} hiLast={false} />
            {/* 3つ目のびんに光を当てる */}
            <div style={{position: 'absolute', left: 960 - 170, top: 250, width: 340, height: 480, borderRadius: 30, opacity: ramp(t, S('o2') + 0.2, S('o2') + 0.8),
              background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,217,138,0.28), transparent 70%)', boxShadow: `0 0 0 3px rgba(255,217,138,${0.4 + 0.2 * Math.sin(t * 3)})`}} />
          </Drift>
          <Telop t={t} a={T5[0]} b={T5[1]} size={88} y={420} parts={[['ここからは、体に', false], ['触れすらしない', true], ['世界', false]]} />
        </AbsoluteFill>
      )}

      {/* o4〜oa：平日の夜の繁華街 → ラウンジの席 */}
      {show(gO2) > 0 && (
        <AbsoluteFill style={{opacity: show(gO2)}}>
          <Drift t={t} a={gO2[0]} b={gO2[1]} dx={40}>
            {(() => {
              const street = 1 - ramp(t, S('o6') - 0.5, S('o6') + 0.1);
              const room = ramp(t, S('o6') - 0.3, S('o6') + 0.5);
              const proud = ramp(t, S('o5'), S('o5') + 0.8);
              const ban = ramp(t, S('o7') + 0.6, S('o7') + 1.0);
              const q = ramp(t, S('oa') - 0.2, S('oa') + 0.4);
              return (
                <>
                  {street > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: street}}>
                      <Skyline t={t} o={1} />
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        <ellipse cx={900 + (t - S('o4')) * 30} cy={900} rx={260} ry={26} fill={C.goldHi} opacity={0.1 + 0.15 * proud} />
                        <Walker t={t} x={840 + (t - S('o4')) * 30} y={900} s={1.9} color="rgba(243,236,224,0.92)" />
                        <Walker t={t} ph={0.6} x={960 + (t - S('o4')) * 30} y={900} s={1.75} color="rgba(255,122,168,0.9)" female />
                        <circle cx={848 + (t - S('o4')) * 30} cy={900 - 168 * 1.9} r={70} fill={C.goldHi} opacity={0.18 * proud} style={{filter: 'blur(20px)'}} />
                      </svg>
                    </div>
                  )}
                  {room > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: room}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {/* 店の中：低い照明、ソファ、テーブル、グラス */}
                        <ellipse cx={760} cy={260} rx={420} ry={140} fill={C.goldHi} opacity={0.08} style={{filter: 'blur(30px)'}} />
                        {[0, 1, 2].map((i) => <ellipse key={i} cx={420 + i * 340} cy={150} rx={18} ry={10} fill={C.goldHi} opacity={0.6 + 0.3 * Math.sin(t * 1.5 + i)} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}} />)}
                        <rect x={330} y={560} width={860} height={150} rx={40} fill="#3a0a18" stroke="rgba(217,179,106,0.4)" strokeWidth={2} />
                        <rect x={330} y={470} width={860} height={110} rx={40} fill="#4a0f20" />
                        <Sitter t={t} x={600} y={640} s={1.6} color="rgba(243,236,224,0.92)" />
                        <Sitter t={t} x={860} y={640} s={1.5} color="rgba(255,122,168,0.92)" female ph={1.2} dir={-1} />
                        <rect x={520} y={760} width={480} height={20} rx={10} fill="rgba(217,179,106,0.6)" />
                        <path d="M700,700 L740,700 L728,758 L712,758 Z" fill="rgba(255,217,138,0.5)" stroke={C.goldHi} strokeWidth={2} />
                      </svg>
                      {([['隣に座る', S('o6') + 0.6], ['お酒を作る', S('o6') + 1.4], ['話を聞く', S('o6') + 2.2]] as const).map(([s, a0], i) => (
                        <div key={s} style={{position: 'absolute', left: 1300, top: 250 + i * 120, fontFamily: SERIF, fontSize: 52, color: C.ink, letterSpacing: 4, opacity: ramp(t, a0, a0 + 0.4)}}>
                          <span style={{color: C.goldHi, marginRight: 18}}>◆</span>{s}
                        </div>
                      ))}
                      <div style={{position: 'absolute', left: 1300, top: 640, opacity: ban, display: 'flex', alignItems: 'center', gap: 20}}>
                        <div style={{width: 64, height: 64, borderRadius: 32, border: `4px solid ${C.crimsonHi}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 40, color: C.crimsonHi}}>✕</div>
                        <div style={{fontFamily: SERIF, fontSize: 46, color: C.crimsonHi}}>性的な行為</div>
                      </div>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: SERIF, fontSize: 60, color: C.goldHi, opacity: q, textShadow: `0 0 20px ${C.gold}`}}>では、何を買っているのか</div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* y1〜yc：人類学者アン・アリソン（六本木のクラブ） */}
      {show(gY) > 0 && (
        <AbsoluteFill style={{opacity: show(gY)}}>
          <Drift t={t} a={gY[0]} b={gY[1]} dim={tel(...T6)}>
            {(() => {
              const card = ramp(t, S('y2') - 0.2, S('y2') + 0.4);
              const roles = ramp(t, S('y4') - 0.2, S('y4') + 0.4) * (1 - ramp(t, S('y9') - 0.4, S('y9')));
              const corp = ramp(t, S('y9') - 0.2, S('y9') + 0.5);
              const cal = ramp(t, S('yc') - 0.3, S('yc') + 0.4);
              const sun = ramp(t, S('yc') + 1.0, S('yc') + 1.6);
              const nMonths = Math.round(ramp(t, S('y3') + 1.0, S('y3') + 2.4) * 4);
              return (
                <>
                  <RecordCard t={t} t0={S('y2') - 0.2} title="研究記録" no="" x={110} y={200} width={620} rows={[['研究者', 'アン・アリソン'], ['分野', '人類学'], ['時期', '1980年代'], ['場所', '東京・六本木のクラブ']]} />
                  <div style={{position: 'absolute', left: 140, top: 680, opacity: ramp(t, S('y3') + 1.0, S('y3') + 1.4) * card}}>
                    <span style={{fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 4, marginRight: 20}}>ホステスとして働く</span>
                    <Num v={String(nMonths)} unit="か月" size={80} color={C.goldHi} />
                  </div>
                  {roles > 0 && (
                    <svg width={1000} height={700} style={{position: 'absolute', left: 840, top: 170, opacity: roles, overflow: 'visible'}}>
                      {([['客', 'rgba(243,236,224,0.85)', 160], ['店の人', C.goldHi, 480], ['客の妻', '#ff7aa8', 800]] as const).map(([lb, col, x], i) => (
                        <g key={lb} opacity={ramp(t, S('y4') + i * 0.5, S('y4') + 0.4 + i * 0.5)}>
                          <Pict t={t} ph={i} x={x} y={400} s={1.7} color={col} />
                          <text x={x} y={480} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.ink}>{lb}</text>
                          <path d={`M${x - 50},200 q50,-60 100,0`} stroke={C.gold} strokeWidth={3} fill="none" opacity={0.7} />
                        </g>
                      ))}
                      <text x={480} y={80} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim} letterSpacing={6}>聞き取り</text>
                    </svg>
                  )}
                  {corp > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: corp}}>
                      <div style={{position: 'absolute', left: 860, top: 200, width: 440, padding: '30px 36px', background: 'rgba(243,236,224,0.92)', borderRadius: 8, transform: 'rotate(-3deg)', opacity: 1 - cal * 0.7}}>
                        <div style={{fontFamily: SANS, fontSize: 30, color: '#2a0a10', letterSpacing: 8}}>領収書</div>
                        <div style={{height: 2, background: '#2a0a10', margin: '14px 0'}} />
                        <div style={{fontFamily: SERIF, fontSize: 40, color: '#2a0a10'}}>接待費</div>
                        <div style={{fontFamily: SERIF, fontSize: 34, color: '#7a1020', marginTop: 10, opacity: ramp(t, S('ya'), S('ya') + 0.5)}}>経費として認められる</div>
                      </div>
                      {cal > 0 && (
                        <div style={{position: 'absolute', left: 860, top: 560, opacity: cal}}>
                          <div style={{fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 6, marginBottom: 14}}>父親に会える日</div>
                          <div style={{display: 'flex', gap: 14}}>
                            {['月', '火', '水', '木', '金', '土', '日'].map((d, i) => (
                              <div key={d} style={{width: 74, height: 96, borderRadius: 8, border: `2px solid ${i === 6 ? C.goldHi : 'rgba(255,245,230,0.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 40,
                                color: i === 6 ? C.goldHi : 'rgba(243,236,224,0.35)', background: i === 6 ? `rgba(217,179,106,${0.25 * sun})` : 'transparent', boxShadow: i === 6 ? `0 0 ${30 * sun}px ${C.gold}` : undefined}}>{d}</div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          {(() => {
            const o = tel(...T6);
            if (o <= 0) return null;
            return (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: SERIF, fontSize: 86, color: C.ink, letterSpacing: 4, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
                  <div style={{fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 10, marginBottom: 24}}>この店の仕事</div>
                  <div><span style={{color: C.key}}>「男」として</span>自分に満足させること</div>
                </div>
              </AbsoluteFill>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* z1〜z7：ほめられる＝お金と同じ報酬（19人の脳） */}
      {show(gZ) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ)}}>
          <Drift t={t} a={gZ[0]} b={gZ[1]} dim={tel(...T7)}>
            {(() => {
              const money = ramp(t, S('z3') + 0.2, S('z3') + 0.8);
              const praise = ramp(t, S('z3') + 1.6, S('z3') + 2.2);
              const merge = ramp(t, S('z4') + 1.0, E('z4'));
              const liked = ramp(t, S('z6') - 0.3, S('z6') + 0.4);
              const opp = ramp(t, S('z6') + 3.5, E('z6'));
              const first = 1 - liked;
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: first}}>
                    <RecordCard t={t} t0={S('z2') - 0.2} title="実験記録" no="" x={110} y={220} width={560} rows={[['年', '2008'], ['国', '日本'], ['方法', '脳の画像（fMRI）'], ['人数', '19人']]} />
                    <Brain t={t} x={1260} y={470} s={1.25} spots={[{cx: -10 - 40 * (1 - merge), cy: -10, r: 30, c: C.goldHi, a: money}, {cx: -10 + 40 * (1 - merge), cy: -10, r: 30, c: '#ff7aa8', a: praise}]} />
                    <div style={{position: 'absolute', left: 820, top: 800, display: 'flex', gap: 60, fontFamily: SERIF, fontSize: 44}}>
                      <span style={{color: C.goldHi, opacity: money}}>● お金をもらう</span>
                      <span style={{color: '#ff7aa8', opacity: praise}}>● 良い評判をもらう</span>
                    </div>
                    <div style={{position: 'absolute', left: 1050, top: 160, fontFamily: SANS, fontSize: 32, color: C.ink, letterSpacing: 4, opacity: merge}}>報酬系：同じ領域が重なる</div>
                  </div>
                  {liked > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: liked}}>
                      <Brain t={t} x={700} y={480} s={1.15} spots={[{cx: -10, cy: -10, r: 30, c: '#ff7aa8', a: 1}, {cx: -110, cy: 30, r: 24, c: C.crimsonHi, a: opp}]} />
                      <div style={{position: 'absolute', left: 1180, top: 300, fontFamily: SERIF, fontSize: 50, color: C.ink, lineHeight: 1.7}}>
                        <div style={{opacity: ramp(t, S('z6') + 0.6, S('z6') + 1.1)}}>「好かれた」と知る</div>
                        <div style={{opacity: ramp(t, S('z6') + 1.8, S('z6') + 2.3)}}>同性から <span style={{color: C.dim}}>→ 報酬の回路</span></div>
                        <div style={{opacity: opp}}>異性から <span style={{color: C.crimsonHi}}>→ さらに特別な反応</span></div>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T7[0]} b={T7[1]} size={88} y={420} parts={[['ほめられることは、お金と', false], ['同じ通貨', true]]} />
        </AbsoluteFill>
      )}

      {/* z8〜zb：会話で男性ホルモンが上がる（男子学生の実験） */}
      {show(gZ2) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ2)}}>
          <Drift t={t} a={gZ2[0]} b={gZ2[1]}>
            {(() => {
              const fem = ramp(t, S('z9') + 0.4, S('z9') + 2.4);
              const male = ramp(t, S('za') + 0.2, S('za') + 0.6);
              const note = ramp(t, S('zb') - 0.2, S('zb') + 0.4);
              const bub = (k: number) => cl(Math.sin(t * 2 + k) * 0.5 + 0.5);
              return (
                <>
                  <svg width={W} height={H} style={{position: 'absolute'}}>
                    <Sitter t={t} x={420} y={640} s={1.4} color="rgba(243,236,224,0.9)" />
                    {/* 会話の相手が女性 → 男性に入れ替わる */}
                    <Sitter t={t} x={660} y={640} s={1.35} color="rgba(255,122,168,0.9)" female ph={1} dir={-1} o={1 - male} />
                    <Sitter t={t} x={660} y={640} s={1.35} color="rgba(150,170,210,0.9)" ph={2} dir={-1} o={male} />
                    <Bubble x={300} y={250} w={170} left o={0.4 + 0.6 * bub(0)} />
                    <Bubble x={560} y={300} w={150} left={false} o={0.4 + 0.6 * bub(2)} color={male > 0.5 ? 'rgba(150,170,210,0.9)' : undefined} />
                  </svg>
                  <div style={{position: 'absolute', left: 980, top: 200, display: 'flex', gap: 120}}>
                    {[0, 1].map((k) => {
                      const lv = k === 0 ? 0.35 + 0.4 * fem : 0.35;
                      const col = k === 0 ? C.crimsonHi : 'rgba(243,236,224,0.6)';
                      return (
                        <div key={k} style={{textAlign: 'center', opacity: k === 0 ? 1 : male}}>
                          <div style={{width: 120, height: 460, margin: '0 auto', borderRadius: '10px 10px 60px 60px', border: '3px solid rgba(255,245,230,0.7)', position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.04)'}}>
                            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${lv * 100}%`, background: `linear-gradient(0deg, ${col}, ${col}aa)`, boxShadow: `0 0 20px ${col}`}} />
                          </div>
                          <div style={{fontFamily: SERIF, fontSize: 38, color: C.ink, marginTop: 20}}>{k === 0 ? '相手が女性' : '相手が男性'}</div>
                          <div style={{fontFamily: SERIF, fontSize: 44, color: k === 0 ? C.crimsonHi : C.dim, marginTop: 6, opacity: k === 0 ? fem : male}}>{k === 0 ? '上がる ↑' : '変わらない'}</div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{position: 'absolute', left: 980, top: 130, fontFamily: SANS, fontSize: 32, color: C.goldHi, letterSpacing: 4}}>テストステロン（男性ホルモン）</div>
                  <div style={{position: 'absolute', left: 980, top: 880, fontFamily: SANS, fontSize: 28, color: C.dim, letterSpacing: 2, opacity: note}}>※ 若い男子学生の実験。既婚男性では検証途中</div>
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* zc〜zf：家庭で「男」として見られることが減る → 3つ目のびん */}
      {show(gZ3) > 0 && (
        <AbsoluteFill style={{opacity: show(gZ3)}}>
          <Drift t={t} a={gZ3[0]} b={gZ3[1]} dim={tel(...T8)}>
            {(() => {
              const home = 1 - ramp(t, S('ze') - 0.5, S('ze'));
              const shelf = ramp(t, S('ze') - 0.3, S('ze') + 0.3);
              const grow = ramp(t, S('zf') - 0.2, E('zf') + 0.6);
              const fade = ramp(t, S('zc') + 0.5, E('zc'));
              return (
                <>
                  {home > 0 && (
                    <svg width={W} height={H} style={{position: 'absolute', opacity: home}}>
                      <rect x={0} y={780} width={W} height={300} fill="#05070e" />
                      <Pict t={t} x={760} y={780} s={2.4} color="rgba(243,236,224,0.85)" />
                      <Pict t={t} ph={1.5} x={1160} y={780} s={2.3} color="rgba(255,190,160,0.75)" />
                      {/* 「男」として見る視線が細くなっていく */}
                      <path d="M1100,520 L820,520" stroke={C.goldHi} strokeWidth={14 * (1 - fade) + 1} strokeLinecap="round" opacity={0.85 - 0.6 * fade} style={{filter: `drop-shadow(0 0 ${14 * (1 - fade)}px ${C.gold})`}} />
                      <text x={960} y={470} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.goldHi} opacity={1 - 0.6 * fade}>「男」として見る</text>
                    </svg>
                  )}
                  {shelf > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: shelf}}>
                      <Shelf t={t} filled={3} grow={grow} labels={LABELS3} />
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          {(() => {
            const o = tel(...T8);
            if (o <= 0) return null;
            return (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 340, textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: C.ink, letterSpacing: 4, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
                  <div>買っているのは</div>
                  <div style={{marginTop: 26}}><span style={{color: C.key}}>「男」として見られ、ほめられる</span>時間</div>
                </div>
              </AbsoluteFill>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ===== 第5章 ===== */}
      <ChapterCard t={t} a={S('c5') - 0.3} b={E('c5') + 0.2} no="第5章" title="4つ目の欲求「恋人の時間」" sub="レンタル彼女" />

      {/* l1〜l7：レンタル彼女（時間単位の恋人・ルール） */}
      {show(gL) > 0 && (
        <AbsoluteFill style={{opacity: show(gL)}}>
          <Drift t={t} a={gL[0]} b={gL[1]} dx={40}>
            {(() => {
              const walk = ramp(t, S('l3') - 0.3, S('l3') + 0.4);
              const rules = ramp(t, S('l5') - 0.3, S('l5') + 0.3);
              const clock = ramp(t, S('l7') + 0.4, S('l7') + 1.0);
              const hand = (Math.sin(t * 4.2) + 1) / 2;
              const ox = Math.min(220, (t - S('l3')) * 26);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: SERIF, fontSize: 110, color: '#ff7aa8', letterSpacing: 14, opacity: ramp(t, S('l2') - 0.2, S('l2') + 0.3) * (1 - ramp(t, E('l2'), E('l2') + 0.3)), textShadow: '0 0 40px rgba(255,122,168,0.6)'}}>レンタル彼女</div>
                  {walk > 0 && (
                    <svg width={W} height={H} style={{position: 'absolute', opacity: walk * (1 - 0.35 * rules)}}>
                      <rect x={0} y={860} width={W} height={220} fill="#05070e" />
                      {Array.from({length: 8}, (_, i) => <circle key={i} cx={((i * 260 - ox * 1.5) % 2200 + 2200) % 2200 - 100} cy={300 + (i % 3) * 40} r={6} fill={C.goldHi} opacity={0.5} style={{filter: `drop-shadow(0 0 12px ${C.goldHi})`}} />)}
                      <g transform={`translate(${ox},0)`}>
                        <Walker t={t} x={520} y={860} s={1.8} color="rgba(243,236,224,0.92)" />
                        <Walker t={t} ph={0.4} x={640} y={860} s={1.7} color="rgba(255,122,168,0.92)" female />
                        <circle cx={582} cy={860 - 120 * 1.75 + hand * 4} r={12} fill={C.goldHi} opacity={0.8} style={{filter: `drop-shadow(0 0 12px ${C.goldHi})`}} />
                      </g>
                    </svg>
                  )}
                  {rules > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: rules}}>
                      <div style={{position: 'absolute', left: 1080, top: 170, fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 8}}>ルール</div>
                      <Rule t={t} t0={S('l5') + 0.3} ok text="手をつなぐ（女性による）" x={1080} y={240} />
                      <Rule t={t} t0={S('l5') + 1.6} ok={false} text="それ以上の触れ合い" x={1080} y={350} />
                      <Rule t={t} t0={S('l5') + 2.4} ok={false} text="性的なサービス" x={1080} y={460} />
                      <Rule t={t} t0={S('l5') + 3.2} ok={false} text="泊まり" x={1080} y={570} />
                    </div>
                  )}
                  {clock > 0 && (
                    <svg width={260} height={260} style={{position: 'absolute', left: 1180, top: 680, opacity: clock, overflow: 'visible'}}>
                      <circle cx={130} cy={130} r={100} fill="rgba(20,26,48,0.9)" stroke={C.goldHi} strokeWidth={4} />
                      <line x1={130} y1={130} x2={130 + Math.sin(t * 2) * 70} y2={130 - Math.cos(t * 2) * 70} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" />
                      <line x1={130} y1={130} x2={130 + Math.sin(t * 0.3) * 45} y2={130 - Math.cos(t * 0.3) * 45} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
                      <text x={290} y={145} fontFamily={SERIF} fontSize={46} fill={C.ink}>時間単位</text>
                    </svg>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* l8〜q5：516人の客の記録をもう一度 */}
      {show(gQ) > 0 && (
        <AbsoluteFill style={{opacity: show(gQ)}}>
          <Drift t={t} a={gQ[0]} b={gQ[1]} dim={tel(...T9)}>
            <RecordCard t={t} t0={S('l8') + 0.4} no="06" x={110} y={200} width={560} rows={[['年', '2023'], ['種類', '客の記録の分析'], ['人数', '客の男性 516人']]} />
            <HBar t={t} t0={S('q2') + 0.4} label="恋人のような時間" pct={56} color="#ff7aa8" y={260} x={780} w={620} />
            <HBar t={t} t0={S('q3') + 0.3} label="会話" pct={64} color={C.goldHi} y={450} x={780} w={620} />
            <HBar t={t} t0={S('q4') + 0.4} label="同じ女性のもとに何度も通う" pct={59} color={C.crimsonHi} y={640} x={780} w={620} />
          </Drift>
          {(() => {
            const o = tel(...T9);
            if (o <= 0) return null;
            return (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: C.ink, letterSpacing: 4, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
                  <div>体を買う店でも、半分以上が</div>
                  <div style={{marginTop: 26}}><span style={{color: C.key}}>恋人のような時間</span>を求めた</div>
                </div>
              </AbsoluteFill>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* q6〜q8：アメリカ（60〜84歳）とイギリスの研究 */}
      {show(gQ2) > 0 && (
        <AbsoluteFill style={{opacity: show(gQ2)}}>
          <Drift t={t} a={gQ2[0]} b={gQ2[1]}>
            {(() => {
              const us = ramp(t, S('q6') - 0.2, S('q6') + 0.4);
              const uk = ramp(t, S('q8') - 0.2, S('q8') + 0.4);
              const n208 = Math.round(ramp(t, S('q6') + 1.6, S('q6') + 3.2) * 208);
              const kw = (s: string, a0: number, col: string) => (
                <span style={{display: 'inline-block', margin: '0 18px', padding: '10px 26px', borderRadius: 40, border: `2px solid ${col}`, color: col, fontFamily: SERIF, fontSize: 44, opacity: ramp(t, a0, a0 + 0.4), boxShadow: `0 0 16px ${col}55`}}>{s}</span>
              );
              return (
                <>
                  <div style={{position: 'absolute', left: 140, top: 170, width: 780, opacity: us}}>
                    <RecordCard t={t} t0={S('q6') - 0.2} no="" title="研究記録" x={0} y={0} width={720} rows={[['国', 'アメリカ'], ['対象', '60〜84歳の客']]} />
                    <div style={{position: 'absolute', left: 40, top: 330}}><Num v={String(n208)} unit="人" size={110} color={C.goldHi} /></div>
                    <div style={{position: 'absolute', left: 40, top: 500, fontFamily: SERIF, fontSize: 44, color: C.ink, lineHeight: 1.5, opacity: ramp(t, S('q7'), S('q7') + 0.5)}}>
                      求めたのは<br /><span style={{color: '#ff7aa8'}}>恋人どうしに似た時間</span>
                    </div>
                  </div>
                  <div style={{position: 'absolute', left: 1000, top: 170, width: 800, opacity: uk}}>
                    <RecordCard t={t} t0={S('q8') - 0.2} no="" title="研究記録" x={0} y={0} width={720} rows={[['国', 'イギリス'], ['方法', '客への聞き取り']]} />
                    <div style={{position: 'absolute', left: 0, top: 330, width: 800, lineHeight: 2.6}}>
                      {kw('いろいろな相手', S('q8') + 1.2, C.goldHi)}
                      {kw('親しさ', S('q8') + 2.4, '#ff7aa8')}
                      {kw('女性の友だち', S('q8') + 3.0, '#ff7aa8')}
                      {kw('会話', S('q8') + 3.8, '#ff7aa8')}
                    </div>
                  </div>
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* s1〜s5：ライブ配信の有料会員 544人 */}
      {show(gS) > 0 && (
        <AbsoluteFill style={{opacity: show(gS)}}>
          <Drift t={t} a={gS[0]} b={gS[1]}>
            {(() => {
              const scr = ramp(t, S('s1') - 0.2, S('s1') + 0.5);
              const n544 = Math.round(ramp(t, S('s2') + 1.6, S('s2') + 3.2) * 544);
              const age = ramp(t, S('s3') + 0.6, S('s3') + 1.0);
              const quarter = ramp(t, S('s4') + 0.6, S('s4') + 1.4);
              const bond = ramp(t, S('s5') + 0.6, E('s5'));
              return (
                <>
                  <svg width={760} height={620} style={{position: 'absolute', left: 140, top: 180, opacity: scr, overflow: 'visible'}}>
                    <rect x={0} y={0} width={720} height={440} rx={18} fill="#0b0f1e" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
                    <rect x={20} y={20} width={680} height={400} rx={8} fill="#1a1030" />
                    <circle cx={360} cy={190} r={70} fill="#ff7aa8" opacity={0.85} />
                    <path d="M230,420 Q360,250 490,420 Z" fill="#ff7aa8" opacity={0.85} />
                    <circle cx={640} cy={60} r={12} fill={C.crimsonHi} opacity={0.6 + 0.4 * Math.sin(t * 5)} />
                    <text x={606} y={68} textAnchor="end" fontFamily={SANS} fontSize={22} fill={C.ink}>配信中</text>
                    {Array.from({length: 6}, (_, i) => {
                      const ph = ((t * 0.6 + i / 6) % 1);
                      return (
                        <g key={i} transform={`translate(${80 + i * 100},${560 - ph * 420})`} opacity={(1 - ph) * scr}>
                          <circle r={20} fill={C.gold} stroke={C.goldHi} strokeWidth={3} />
                          <circle r={9} fill="none" stroke="#7a4a10" strokeWidth={3} />
                        </g>
                      );
                    })}
                    <rect x={260} y={460} width={200} height={20} rx={10} fill="rgba(255,245,230,0.4)" />
                  </svg>
                  <div style={{position: 'absolute', left: 1000, top: 150, width: 820, height: 700}}>
                    <RecordCard t={t} t0={S('s2') - 0.2} no="08" x={0} y={0} width={640} rows={[['年', '2026'], ['対象', 'ライブ配信の有料会員'], ['人数', '544人']]} />
                    <div style={{position: 'absolute', left: 40, top: 360, width: 780, display: 'flex', gap: 60, alignItems: 'baseline', whiteSpace: 'nowrap'}}>
                      <Num v={String(n544)} unit="人" size={90} color={C.goldHi} />
                      <span style={{opacity: age}}><span style={{fontFamily: SANS, fontSize: 28, color: C.dim, marginRight: 12}}>平均</span><Num v="44.5" unit="歳" size={70} color={C.ink} glow="rgba(255,255,255,0.3)" /></span>
                    </div>
                    <svg width={780} height={170} style={{position: 'absolute', left: 30, top: 500, opacity: quarter, overflow: 'visible'}}>
                      {[0, 1, 2, 3].map((i) => <Pict key={i} t={t} ph={i} x={60 + i * 120} y={150} s={0.9} color={i === 3 ? C.crimsonHi : 'rgba(243,236,224,0.35)'} />)}
                      {quarter > 0.5 && <circle cx={60 + 3 * 120 + 30} cy={40} r={14} fill="none" stroke={C.goldHi} strokeWidth={4} />}
                      <text x={540} y={120} fontFamily={SERIF} fontSize={50} fill={C.ink}>4人に<tspan fill={C.crimsonHi}>1</tspan>人</text>
                    </svg>
                  </div>
                  <div style={{position: 'absolute', left: 140, top: 860, fontFamily: SERIF, fontSize: 48, color: '#ff7aa8', opacity: bond, textShadow: '0 0 20px rgba(255,122,168,0.5)'}}>お金のやり取りを超えた、心のつながり</div>
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* h1〜h9：フィッシャーの3つの回路 */}
      {show(gH) > 0 && (
        <AbsoluteFill style={{opacity: show(gH)}}>
          <Drift t={t} a={gH[0]} b={gH[1]} dim={tel(...T10)}>
            {(() => {
              const three = ramp(t, S('h3') - 0.2, S('h3') + 0.3) * (1 - ramp(t, S('h6') - 0.4, S('h6')));
              const fmri = ramp(t, S('h6') - 0.3, S('h6') + 0.4) * (1 - ramp(t, S('h8') - 0.5, S('h8')));
              const apart = ramp(t, S('h8') - 0.3, S('h8') + 0.5);
              const ppl = ramp(t, S('h9') + 0.2, E('h9'));
              const circuits = [
                {n: '性欲', sub: '男性ホルモン', c: C.crimsonHi, at: S('h3')},
                {n: '恋に落ちる気持ち', sub: 'ドーパミン', c: '#ff7aa8', at: S('h4')},
                {n: '愛着', sub: 'オキシトシン・バソプレシン', c: C.goldHi, at: S('h5')},
              ];
              const rat = ramp(t, S('h7') - 0.2, S('h7') + 0.4);
              return (
                <>
                  {three > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: three}}>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 10, opacity: ramp(t, S('h2') + 0.6, S('h2') + 1.2)}}>恋愛に関わる脳の仕組み</div>
                      {circuits.map((c, i) => {
                        const a = ramp(t, c.at - 0.2, c.at + 0.4);
                        const cx = 420 + i * 540;
                        return (
                          <div key={i} style={{position: 'absolute', left: cx - 240, top: 330, width: 480, textAlign: 'center', opacity: a}}>
                            <svg width={220} height={220} style={{overflow: 'visible'}}>
                              <circle cx={110} cy={110} r={90 + 6 * Math.sin(t * 2 + i)} fill="none" stroke={c.c} strokeWidth={4} style={{filter: `drop-shadow(0 0 16px ${c.c})`}} />
                              {Array.from({length: 6}, (_, k) => {
                                const ang = t * 0.8 * (i % 2 ? -1 : 1) + (k * Math.PI) / 3;
                                return <circle key={k} cx={110 + Math.cos(ang) * 60} cy={110 + Math.sin(ang) * 60} r={10} fill={c.c} opacity={0.8} />;
                              })}
                            </svg>
                            <div style={{fontFamily: SERIF, fontSize: 52, color: c.c, marginTop: 20}}>{c.n}</div>
                            <div style={{fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 10, letterSpacing: 2}}>{c.sub}</div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {fmri > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: fmri}}>
                      <RecordCard t={t} t0={S('h6') - 0.2} title="実験記録" no="" x={110} y={220} width={560} rows={[['対象', '恋をしている人'], ['人数', '17人'], ['提示', '恋人の写真']]} />
                      <Brain t={t} x={1250} y={460} s={1.2} spots={[{cx: 30, cy: 70, r: 26, c: '#ff7aa8', a: ramp(t, S('h6') + 2.0, S('h6') + 2.8)}]} />
                      <div style={{position: 'absolute', left: 1080, top: 800, fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 2, opacity: ramp(t, S('h6') + 2.4, S('h6') + 3.0)}}>ドーパミンを分泌する領域（腹側被蓋野）</div>
                      <svg width={420} height={200} style={{position: 'absolute', left: 1440, top: 170, opacity: rat, overflow: 'visible'}}>
                        <Rat t={t} x={200} y={150} s={0.9} color={C.goldHi} />
                        <text x={200} y={40} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.goldHi}>あの回路</text>
                      </svg>
                    </div>
                  )}
                  {apart > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: apart}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        <Pict t={t} x={960} y={720} s={2.2} color="rgba(243,236,224,0.9)" />
                        {circuits.map((c, i) => {
                          const tx = 360 + i * 600, ty = 300;
                          const sx = 960 + (i - 1) * 60, sy = 500;
                          const pp = ppl;
                          return (
                            <g key={i}>
                              <line x1={sx} y1={sy} x2={sx + (tx - sx) * pp} y2={sy + (ty - sy) * pp} stroke={c.c} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-t * 40} style={{filter: `drop-shadow(0 0 8px ${c.c})`}} />
                              <circle cx={sx} cy={sy} r={18} fill={c.c} />
                              <g opacity={pp}>
                                <Pict t={t} ph={i * 1.3} x={tx} y={ty + 40} s={1.1} color={i === 0 ? C.crimsonHi : i === 1 ? '#ff7aa8' : C.goldHi} />
                                <text x={tx} y={ty + 100} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={c.c}>{c.n}</text>
                              </g>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T10[0]} b={T10[1]} size={86} y={420} parts={[['3つの回路は、', false], ['いつも一緒には動かない', true]]} />
        </AbsoluteFill>
      )}

      {/* b1〜b6：冒頭の事件に戻る（ボット）→ 4つ目のびん */}
      {show(gB) > 0 && (
        <AbsoluteFill style={{opacity: show(gB)}}>
          <Drift t={t} a={gB[0]} b={gB[1]} dim={tel(...T11)}>
            {(() => {
              const chat = ramp(t, S('b2') - 0.3, S('b2') + 0.4) * (1 - ramp(t, S('b5') + 0.6, S('b5') + 1.2));
              const bot = ramp(t, S('b3') - 0.2, S('b3') + 0.8);
              const n7 = Math.round(ramp(t, S('b2') + 2.2, S('b2') + 3.8) * 7);
              const shelf = ramp(t, S('b5') + 0.6, S('b5') + 1.2);
              const grow = ramp(t, S('b6') - 0.2, E('b6') + 1.0);
              return (
                <>
                  {chat > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: chat}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {Array.from({length: 12}, (_, i) => {
                          const x = 260 + (i % 6) * 280, y = 300 + Math.floor(i / 6) * 300;
                          return <Avatar key={i} t={t + i} x={x} y={y} r={70} bot={cl(bot * 1.4 - (i % 5) * 0.08)} female />;
                        })}
                        {Array.from({length: 4}, (_, i) => {
                          const ph = ((t * 0.5 + i / 4) % 1);
                          return <Bubble key={i} x={300 + i * 380} y={180 + 520 * ph} w={200} left={i % 2 === 0} o={0.7 * (1 - ph)} />;
                        })}
                      </svg>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: ramp(t, S('b2') + 2.2, S('b2') + 2.6)}}>
                        <span style={{fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 4, marginRight: 22}}>女性のボット</span>
                        <Num v={`${n7}万`} unit="体以上" size={84} color="#7fd8ff" glow="#3aa8ff" />
                      </div>
                    </div>
                  )}
                  {shelf > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: shelf}}>
                      <Shelf t={t} filled={4} grow={grow} labels={LABELS4} />
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T11[0]} b={T11[1]} size={96} y={420} parts={[['恋の回路は、', false], ['単独で売れる', true]]} />
        </AbsoluteFill>
      )}

      <Subs t={t} subs={subs} telops={[
        {a: S('r1') + 0.3, b: E('r1') + 0.4, text: 'クーリッジ効果'}, {a: S('g4') - 0.2, b: E('g4') + 0.5, text: '既婚でも、独身でも'},
        {a: S('oa') - 0.2, b: E('oa') + 0.5, text: 'では、何を買っているのか'}, {a: S('l2') - 0.2, b: E('l2') + 0.3, text: 'レンタル彼女'},
        {a: S('s5') + 0.6, b: E('s5') + 0.5, text: 'お金のやり取りを超えた、心のつながり'},
        {a: T1[0], b: T1[1], text: '女性がいる男性ほど、新しさを求める'}, {a: T2[0], b: T2[1], text: '同じものには、慣れる新しいものが来ると、戻る'},
        {a: T3[0], b: T3[1], text: '嫌いになったのではない。慣れたのです'}, {a: T4[0], b: T4[1], text: '指一つで、次々に現れる'},
        {a: T5[0], b: T5[1], text: 'ここからは、体に触れすらしない世界'}, {a: T6[0], b: T6[1], text: '「男」として自分に満足させること'},
        {a: T7[0], b: T7[1], text: 'ほめられることは、お金と同じ通貨'}, {a: T8[0], b: T8[1], text: '買っているのは「男」として見られ、ほめられる時間'},
        {a: T9[0], b: T9[1], text: '体を買う店でも、半分以上が恋人のような時間を求めた'}, {a: T10[0], b: T10[1], text: '3つの回路は、いつも一緒には動かない'},
        {a: T11[0], b: T11[1], text: '恋の回路は、単独で売れる'}, {a: S('f2') - 0.2, b: S('f3') - 0.1, text: '家族のように思える'},
      ]} />
    </AbsoluteFill>
  );
};

export const RikutsuPart2: React.FC<Body2Props> = (props) => {
  useFonts();
  return <Body2 {...props} />;
};
