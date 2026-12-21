// 第3章 土台①「睡眠」の崩壊と炎症ループ（台本 3001〜3078）
// 動きのきっかけは台本の行（L/E）と、行の中の言葉の位置（K）から取る。秒は直書きしない。
// どの場面も2〜4秒ごとに何かが変わる（言葉の位置で出る要素＋全場面でゆっくり寄るカメラ）。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import tl3 from '../../../../episodes/rikutsu-029-body-science/video/part3_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {BrainMap, ChapterTitle, CountUp, HormoneBadge, ProtocolList, SelfCheckCard, Silhouette} from '../components/parts';
import {FemaleSil, LineFace} from '../components/face';
import {Label} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl3 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(3000 + n)];
const L = (n: number) => ln(n).start;
const E = (n: number) => ln(n).end;
// 行 n の中で言葉 w が読まれるおおよその時刻
const K = (n: number, w: string) => {
  const l = ln(n);
  const i = l.text.indexOf(w);
  return l.start + (i < 0 ? 0 : i / l.text.length) * (l.end - l.start);
};
const useT = (o: number) => useSec() + o;
const ease = (u: number) => 1 - Math.pow(1 - u, 3);
// 場面の切り替え（行 n の頭で前の絵から次の絵へ）
const ph = (t: number, at: number) => lin(t, at - 0.3, at + 0.3);

// ゆっくり寄るカメラ（どの場面も止まって見えないように）
const Cam: React.FC<{t: number; o: number; children: React.ReactNode}> = ({t, o, children}) => {
  const s = 1 + Math.min(0.035, Math.max(0, t - o) * 0.0016);
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>;
};

// ── 強調テロップ（出し方を毎回変える） ──
type EP = {t: number; at: number; until?: number; x?: number; y: number; w?: number; size?: number; color?: string; children: string; sans?: boolean};
const tx = (size: number, color: string, sans?: boolean): React.CSSProperties => ({fontFamily: sans ? F.sans : F.serif, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: 'nowrap', textShadow: '0 0 24px rgba(255,214,150,0.25)'});
const Box: React.FC<{x: number; y: number; w: number; op: number; children: React.ReactNode}> = ({x, y, w, op, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', justifyContent: 'center', opacity: op}}>{children}</div>
);
const out = (t: number, until?: number) => (until ? 1 - lin(t, until, until + 0.4) : 1);
// 1文字ずつ打ち出す
const Typer: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => {
  const n = Math.floor(lin(t, at, at + children.length * 0.07) * children.length + 0.001);
  return <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}><div style={{...tx(size, color, sans), position: 'relative'}}><span style={{opacity: 0}}>{children}</span><span style={{position: 'absolute', left: 0, top: 0}}>{children.slice(0, n)}</span></div></Box>;
};
// はんこ（大きく押される）
const Stamp: React.FC<EP & {rot?: number}> = ({t, at, until, x = 0, y, w = 1920, size = 72, color = C.rose, children, rot = -6, sans}) => {
  const e = ease(lin(t, at, at + 0.35));
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.15) * out(t, until)}><div style={{...tx(size, color, sans), padding: '10px 34px', border: `5px solid ${color}`, borderRadius: 12, transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * e})`, background: 'rgba(14,12,20,0.75)'}}>{children}</div></Box>;
};
// 横から滑り込む
const SideIn: React.FC<EP & {from?: 'l' | 'r'}> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, from = 'l', sans}) => {
  const e = ease(lin(t, at, at + 0.7));
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.4) * out(t, until)}><div style={{...tx(size, color, sans), transform: `translateX(${(1 - e) * (from === 'l' ? -320 : 320)}px)`}}>{children}</div></Box>;
};
// 線で囲む（上→右→下→左の順に線が伸びる）
const Ring: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.cyan, children, sans}) => {
  const d = lin(t, at + 0.2, at + 1.1) * 4;
  const seg = (i: number) => Math.max(0, Math.min(1, d - i));
  const ln: React.CSSProperties = {position: 'absolute', background: color, boxShadow: `0 0 8px ${color}`};
  return (
    <Box x={x} y={y} w={w} op={lin(t, at, at + 0.4) * out(t, until)}>
      <div style={{position: 'relative', padding: '14px 40px'}}>
        <div style={tx(size, C.white, sans)}>{children}</div>
        <div style={{...ln, left: 0, top: 0, height: 3, width: `${100 * seg(0)}%`}} />
        <div style={{...ln, right: 0, top: 0, width: 3, height: `${100 * seg(1)}%`}} />
        <div style={{...ln, right: 0, bottom: 0, height: 3, width: `${100 * seg(2)}%`}} />
        <div style={{...ln, left: 0, bottom: 0, width: 3, height: `${100 * seg(3)}%`}} />
      </div>
    </Box>
  );
};
// カードが裏返る
const Flip: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.7));
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.2) * out(t, until)}><div style={{perspective: 900}}><div style={{...tx(size, color, sans), transform: `rotateX(${(1 - e) * 90}deg)`, padding: '12px 40px', borderRadius: 14, background: 'rgba(255,217,138,0.08)', border: `2px solid ${C.cyan}`}}>{children}</div></div></Box>;
};
// 奥から寄ってくる
const Zoom: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.6));
  return <Box x={x} y={y} w={w} op={e * out(t, until)}><div style={{...tx(size, color, sans), transform: `scale(${0.4 + 0.6 * e})`, filter: `blur(${(1 - e) * 8}px)`}}>{children}</div></Box>;
};
// 左から拭うように出る
const Wipe: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, sans}) => {
  const e = lin(t, at, at + 0.8);
  return <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}><div style={{...tx(size, color, sans), clipPath: `inset(0 ${100 - 100 * e}% 0 0)`}}>{children}</div></Box>;
};
// 字間が詰まりながら現れる
const Spread: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.9));
  return <Box x={x} y={y} w={w} op={e * out(t, until)}><div style={{...tx(size, color, sans), letterSpacing: 4 + (1 - e) * 40}}>{children}</div></Box>;
};
// 下線が伸びる
const Under: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 56, color = C.key, children, sans}) => {
  const e = ease(lin(t, at + 0.3, at + 1));
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.4) * out(t, until)}><div><div style={tx(size, C.white, sans)}>{children}</div><div style={{height: 5, width: `${100 * e}%`, background: color, marginTop: 6, boxShadow: `0 0 12px ${color}`}} /></div></Box>;
};
// 1文字ずつ上から落ちる
const Drop: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => (
  <Box x={x} y={y} w={w} op={out(t, until)}>
    <div style={tx(size, color, sans)}>
      {children.split('').map((c, i) => {
        const e = ease(lin(t, at + i * 0.06, at + i * 0.06 + 0.4));
        return <span key={i} style={{display: 'inline-block', opacity: e, transform: `translateY(${(1 - e) * -50}px)`}}>{c}</span>;
      })}
    </div>
  </Box>
);

// ── 小さな部品 ──
const Card: React.FC<{t: number; at: number; until?: number; x: number; y: number; w: number; h?: number; icon?: string; text: string; color?: string; cross?: number; size?: number; check?: number}> = ({t, at, until, x, y, w, h = 200, icon, text, color = C.cyan, cross, size = 38, check}) => {
  const k = lin(t, at, at + 0.6) * out(t, until);
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  const ck = check !== undefined ? lin(t, check, check + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `2px solid ${xk > 0 ? C.rose : color}`, borderRadius: 16, background: 'rgba(14,12,20,0.72)', display: 'flex', flexDirection: icon ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: k, transform: `scale(${0.92 + 0.08 * k})`}}>
      {icon && <Icon name={icon} size={86} color={xk > 0 ? C.gray : color} draw={k} />}
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, textAlign: 'center', padding: '0 16px', lineHeight: 1.3}}>{text}</div>
      {check !== undefined && (
        <svg width={56} height={56} style={{position: 'absolute', right: 14, top: 14}}>
          <path d="M8 30l14 14 26-30" fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} />
        </svg>
      )}
      {cross !== undefined && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M10 10L90 90M90 10L10 90" stroke={C.rose} strokeWidth={2.4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
};

const Bubble: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string; size?: number; cross?: number}> = ({t, at, until, x, y, text, color = C.gray, size = 38, cross}) => {
  const k = lin(t, at, at + 0.5) * out(t, until);
  const xk = cross !== undefined ? lin(t, cross, cross + 0.4) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, padding: '16px 30px', borderRadius: 30, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, opacity: k, transform: `scale(${0.9 + 0.1 * k})`, whiteSpace: 'nowrap'}}>
      {text}
      {cross !== undefined && <div style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 4, background: C.rose, transform: `scaleX(${xk})`, transformOrigin: 'left'}} />}
    </div>
  );
};

const Ember: React.FC<{t: number; at: number; x: number; y: number; r?: number; color?: string}> = ({t, at, x, y, r = 14, color = C.rose}) => {
  const k = lin(t, at, at + 0.5);
  const f = 0.75 + 0.25 * Math.sin(t * 7 + x * 0.05);
  return <circle cx={x} cy={y} r={r * f} fill={color} opacity={0.85 * k} style={{filter: `drop-shadow(0 0 ${r}px ${color})`}} />;
};

const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; k: number; color?: string; w?: number}> = ({x1, y1, x2, y2, k, color = C.cyan, w = 4}) => {
  const ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k;
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g opacity={k > 0 ? 1 : 0}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" style={{filter: `drop-shadow(0 0 6px ${color})`}} />
      {k > 0.6 && <path d={`M${ex} ${ey}L${ex - 18 * Math.cos(a - 0.45)} ${ey - 18 * Math.sin(a - 0.45)}M${ex} ${ey}L${ex - 18 * Math.cos(a + 0.45)} ${ey - 18 * Math.sin(a + 0.45)}`} stroke={color} strokeWidth={w} strokeLinecap="round" />}
    </g>
  );
};

// 線の絵（その場で一瞬で分かる形だけ）
const st = (col: string, d = 1, w = 4) => ({fill: 'none', stroke: col, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - d, style: {filter: `drop-shadow(0 0 6px ${col})`}});
const Pic: React.FC<{name: string; x: number; y: number; s?: number; col?: string; d?: number}> = ({name, x, y, s = 1, col = C.cyan, d = 1}) => {
  const P: Record<string, string> = {
    onigiri: 'M60 14C70 14 108 82 104 94 100 104 20 104 16 94 12 82 50 14 60 14zM40 70h40v32H40z',
    candy: 'M40 60a20 20 0 1 0 40 0a20 20 0 1 0-40 0M40 60L18 44v32zM80 60l22-16v32zM50 50l20 20',
    bread: 'M20 62c0-22 18-34 40-34s40 12 40 34v30H20zM40 50v8M60 46v10M80 50v8',
    chips: 'M34 18h52l-6 12 6 12-6 12 6 12-6 12 6 12-6 12H34l6-12-6-12 6-12-6-12 6-12-6-12 6-12zM48 60a12 12 0 1 0 24 0a12 12 0 1 0-24 0',
    ramen: 'M14 56h92c0 26-20 44-46 44S14 82 14 56zM36 56c0-10 6-14 6-24M56 56c0-10 6-14 6-24M76 56c0-10 6-14 6-24M84 20l-30 30M96 26L60 50',
    cup: 'M26 44h60v34c0 16-12 26-30 26S26 94 26 78zM86 54h8c10 0 10 20 0 20h-8M44 34c0-8 6-10 6-18M60 34c0-8 6-10 6-18',
    beer: 'M30 30h48v72H30zM78 44h10c10 0 10 30 0 30H78M30 30c0-10 10-14 16-8 4-8 18-8 22 0 6-6 14-2 10 8M42 50v38M56 50v38',
    therm: 'M52 20a8 8 0 0 1 16 0v60a18 18 0 1 1-16 0zM60 50v42',
    bed: 'M10 96V40M10 72h100v24M110 72V58H46V72M20 58a12 12 0 1 0 24 0a12 12 0 1 0-24 0',
    ear: 'M44 92c0 10 10 16 20 12 6-3 8-12 14-20 10-14 16-24 16-38 0-20-16-34-34-34S26 26 26 46M48 46c0-8 6-14 14-14s14 6 14 14c0 10-10 14-12 24',
    trash: 'M24 34h72M48 34V24h24v10M32 34l6 70h44l6-70M52 50v40M68 50v40',
    pedal: 'M30 30h60l-8 52H38zM40 82l-8 26M80 82l8 26M44 46h32M44 60h32',
    plane: 'M10 64l40-6 26-34h10l-12 32 30-4 8-12h8l-4 20 4 20h-8l-8-12-30-4 12 32h-10L50 72l-40-6z',
    snore: 'M20 70a24 24 0 1 0 48 0a24 24 0 1 0-48 0M66 30h18L66 50h18M90 14h12L90 28h12',
    book: 'M60 30c-14-10-32-10-46-4v66c14-6 32-6 46 4 14-10 32-10 46-4V26c-14-6-32-6-46 4zM60 30v66',
    sofa: 'M18 60h84v30H18zM18 60V44h84v16M24 90v12M96 90v12M40 30a10 10 0 1 0 20 0a10 10 0 1 0-20 0M50 40v20',
    toilet: 'M30 20h30v40H30zM24 60h60c0 20-12 32-30 32h-6l4 14H40l4-16c-12-6-20-14-20-30z',
    lungs: 'M60 14v40M60 40c-8 0-14 6-24 6-14 0-20 26-20 44 0 10 8 14 18 10 14-6 20-20 26-40M60 40c8 0 14 6 24 6 14 0 20 26 20 44 0 10-8 14-18 10-14-6-20-20-26-40',
    bolt: 'M66 10L30 66h26l-8 44 40-60H62z',
    brain: 'M60 20c-16-10-40 0-40 20-12 6-10 26 2 30-2 16 16 26 30 18 4 6 12 6 16 0 14 8 32-2 30-18 12-4 14-24 2-30 0-20-24-30-40-20zM60 20v68',
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={P[name] ?? P.cup} {...st(col, d, 4 / s)} />
    </g>
  );
};

// 時計の盤面（hour は 0〜24 の時刻）
const ClockFace: React.FC<{cx: number; cy: number; r: number; hour: number; col?: string; label?: string; k?: number}> = ({cx, cy, r, hour, col = C.cyan, label, k = 1}) => {
  const a = ((hour % 12) / 12) * Math.PI * 2;
  const m = (hour % 1) * Math.PI * 2;
  return (
    <g opacity={k}>
      <circle cx={cx} cy={cy} r={r} fill="rgba(14,12,20,0.7)" stroke={col} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
      {Array.from({length: 12}, (_, i) => {
        const b = (i / 12) * Math.PI * 2;
        return <line key={i} x1={cx + (r - 14) * Math.sin(b)} y1={cy - (r - 14) * Math.cos(b)} x2={cx + (r - 4) * Math.sin(b)} y2={cy - (r - 4) * Math.cos(b)} stroke={C.gray} strokeWidth={3} />;
      })}
      <line x1={cx} y1={cy} x2={cx + r * 0.5 * Math.sin(a)} y2={cy - r * 0.5 * Math.cos(a)} stroke={C.white} strokeWidth={7} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + r * 0.78 * Math.sin(m)} y2={cy - r * 0.78 * Math.cos(m)} stroke={col} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={7} fill={col} />
      {label && <text x={cx} y={cy + r + 52} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={40}>{label}</text>}
    </g>
  );
};

// 6つの習慣の進み具合（16〜21）を右上に出す
const HabitIndex: React.FC<{t: number; cur: number; at: number}> = ({t, cur, at}) => {
  const k = lin(t, at, at + 0.5);
  return (
    <div style={{position: 'absolute', right: 70, top: 100, display: 'flex', gap: 12, opacity: k}}>
      {[16, 17, 18, 19, 20, 21].map((n) => {
        const on = n === cur;
        const done = n < cur;
        return <div key={n} style={{width: 58, height: 58, borderRadius: 29, border: `3px solid ${on ? C.rose : done ? C.cyan : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 26, color: on ? C.white : done ? C.cyan : C.gray, background: on ? C.roseSoft : 'transparent', transform: `scale(${on ? 1.12 : 1})`}}>{n}</div>;
      })}
    </div>
  );
};

// NG・習慣の番号見出し
const NoHead: React.FC<{t: number; at: number; no: string; text: string; color?: string; y?: number; size?: number}> = ({t, at, no, text, color = C.rose, y = 120, size = 46}) => {
  const e = ease(lin(t, at, at + 0.6));
  return (
    <div style={{position: 'absolute', left: 120, top: y, display: 'flex', alignItems: 'center', gap: 26, opacity: e, transform: `translateX(${(1 - e) * -60}px)`}}>
      <div style={{padding: '6px 20px', borderRadius: 10, background: color, fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: C.white}}>{no}</div>
      <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: size, color: C.white, whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

const Big: React.FC<{t: number; at: number; x: number; y: number; w: number; children: React.ReactNode}> = ({t, at, x, y, w, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: lin(t, at, at + 0.4)}}>{children}</div>
);
const small = (size: number, color: string = C.gray): React.CSSProperties => ({fontFamily: F.sans, fontWeight: 700, fontSize: size, color});

// ══════════════ 場面 ══════════════

// C3-00 章の見出し
export const C3Title: React.FC<P> = ({o}) => {
  const t = useT(o);
  const k = lin(t, o + 0.2, o + 1.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', opacity: k, transform: `translateY(${Math.sin(t * 0.8) * 6}px)`}}>
        <Icon name="moon" size={150} color={C.cyan} draw={k} />
      </div>
      <ChapterTitle no="CHAPTER 03" title={'土台①「睡眠」の崩壊と炎症ループ'} at={0.4} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2, 3, 4].map((i) => <Ember key={i} t={t} at={o + 2 + i * 0.4} x={760 + i * 100} y={720 + (i % 2) * 16} r={8} />)}
      </svg>
    </AbsoluteFill>
  );
};

// C3-01 食事も運動もしているのに、くすみ・お腹・疲労臭。睡眠を後回しにしている
export const C3Order: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(2));
  const drop = ease(lin(t, K(2, '後回し'), K(2, '後回し') + 0.9));
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Card t={t} at={K(1, '食事')} x={180} y={170} w={620} h={150} text="食事に気をつけている" check={K(1, '食事') + 0.5} />
          <Card t={t} at={K(1, '運動')} x={180} y={350} w={620} h={150} text="運動もしている" check={K(1, '運動') + 0.5} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Arrow x1={830} y1={340} x2={1010} y2={340} k={lin(t, K(1, 'のに'), K(1, 'のに') + 0.5)} color={C.gray} />
          </svg>
          <Card t={t} at={K(1, 'くすみ')} x={1050} y={130} w={680} h={140} icon={undefined} text="顔がくすむ" color={C.rose} />
          <Card t={t} at={K(1, 'お腹')} x={1050} y={290} w={680} h={140} text="お腹が引っ込まない" color={C.rose} />
          <Card t={t} at={K(1, '疲労臭')} x={1050} y={450} w={680} h={140} text="疲労臭が抜けない" color={C.rose} />
          <Label t={t} at={E(1) - 0.4} y={680} size={40} color={C.gray}>努力しているのに、変わらない</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Label t={t} at={L(2)} y={120} size={40} color={C.gray}>40代・50代男性に共通している優先順位</Label>
          {[['睡眠', 0], ['食事', 1], ['運動', 2]].map(([w, i]) => {
            const n = i as number;
            const isS = w === '睡眠';
            const yy = isS ? 240 + drop * 260 : 240 + n * 130 - drop * 130;
            const k = lin(t, L(2) + 0.2 + n * 0.3, L(2) + 0.6 + n * 0.3);
            return (
              <div key={w as string} style={{position: 'absolute', left: 660, top: yy, width: 600, height: 110, borderRadius: 14, border: `2px solid ${isS ? (drop > 0.5 ? C.rose : C.cyan) : C.cyan}`, background: 'rgba(14,12,20,0.75)', display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px', opacity: k * (isS ? 1 - drop * 0.35 : 1)}}>
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.cyan}}>{isS ? (drop > 0.5 ? 3 : 1) : n + (drop > 0.5 ? 0 : 1)}</div>
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.white}}>{w as string}</div>
              </div>
            );
          })}
          <SideIn t={t} at={K(2, '後回し') + 0.6} x={1290} w={500} y={640} size={60} color={C.rose} from="r">後回し</SideIn>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-02 順番が完全に逆。どれだけ食事を減らしても筋トレしても、寝ていない体には効かない
export const C3Reverse: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sw = ease(lin(t, K(4, '逆'), K(4, '逆') + 1.2));
  const p2 = ph(t, L(5));
  const blocks: [string, number, number][] = [['睡眠', 0, 360], ['食事', 1, 560], ['筋トレ', 2, 760]];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(3)} y={110} size={42} color={C.gray}>はっきり言います</Label>
          {blocks.map(([w, i, bw]) => {
            // 今：睡眠が一番上で細い → 逆にして睡眠を一番下の土台に
            const yNow = 220 + i * 140;
            const yNew = 220 + (2 - i) * 140;
            const wNow = bw;
            const wNew = 960 - bw + 360;
            const yy = yNow + (yNew - yNow) * sw;
            const ww = wNow + (wNew - wNow) * sw;
            const isS = w === '睡眠';
            return (
              <div key={w} style={{position: 'absolute', left: 960 - ww / 2, top: yy, width: ww, height: 120, borderRadius: 10, border: `3px solid ${isS ? C.cyan : C.gray}`, background: isS ? `rgba(255,217,138,${0.06 + 0.16 * sw})` : 'rgba(14,12,20,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.white, opacity: lin(t, L(3) + i * 0.3, L(3) + i * 0.3 + 0.5)}}>{w}</div>
            );
          })}
          <Flip t={t} at={L(4)} y={690} size={68} color={C.white}>順番が完全に逆です</Flip>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Card t={t} at={K(5, '食事を減らして')} x={200} y={180} w={460} h={230} icon="plate" text="食事を減らす" />
          <Card t={t} at={K(5, '筋トレ')} x={200} y={450} w={460} h={230} icon="dumbbell" text="筋トレを頑張る" />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Arrow x1={690} y1={300} x2={1060} y2={430} k={lin(t, K(5, '寝ていない'), K(5, '寝ていない') + 0.6)} color={C.gray} />
            <Arrow x1={690} y1={560} x2={1060} y2={460} k={lin(t, K(5, '寝ていない') + 0.2, K(5, '寝ていない') + 0.8)} color={C.gray} />
            <Silhouette x={1330} y={190} h={540} color={C.gray} glow={0.2} draw={lin(t, L(5), L(5) + 1.2)} />
            <g opacity={lin(t, K(5, '寝ていない'), K(5, '寝ていない') + 0.5)} transform="translate(1440,180)"><path d="M48 8a40 40 0 1 0 20 56 32 32 0 1 1-20-56z" {...st(C.rose)} /></g>
          </svg>
          <Stamp t={t} at={K(5, '効きません')} x={1050} w={560} y={760} size={58}>効かない</Stamp>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-03 寝不足が奪う3つ：食欲の暴走・慢性炎症・余裕と色気
export const C3Three: React.FC<P> = ({o}) => {
  const t = useT(o);
  const items: [string, string, number, string][] = [['食欲を暴走させる', '食欲', 380, C.key], ['慢性炎症を一気に加速', '慢性炎症', 960, C.rose], ['余裕と色気を根こそぎ奪う', '余裕', 1540, C.rose]];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', left: 760, top: 130, width: 400, height: 120, borderRadius: 60, border: `3px solid ${C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 60, color: C.white, opacity: lin(t, L(6), L(6) + 0.5), boxShadow: `0 0 30px rgba(255,217,138,0.25)`}}>寝不足</div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {items.map(([, w, x, col]) => <Arrow key={w} x1={960} y1={260} x2={x} y2={420} k={lin(t, K(6, w) - 0.3, K(6, w) + 0.3)} color={col} />)}
          {items.map(([, w, x, col], i) => <Ember key={w} t={t} at={K(6, w) + 0.4} x={x} y={470 + 0 * i} r={22} color={col} />)}
        </svg>
        {items.map(([lb, w, x, col]) => (
          <div key={w} style={{position: 'absolute', left: x - 260, top: 530, width: 520, textAlign: 'center', opacity: lin(t, K(6, w), K(6, w) + 0.5), transform: `translateY(${(1 - lin(t, K(6, w), K(6, w) + 0.5)) * 30}px)`}}>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: col, whiteSpace: 'nowrap'}}>{lb}</div>
          </div>
        ))}
      </Cam>
    </AbsoluteFill>
  );
};

// C3-04 シカゴ大学：4時間睡眠を2晩で、満腹ホルモン−18％・食欲ホルモン＋28％。甘い物などへの欲求が3〜4割アップ
export const C3Chicago: React.FC<P> = ({o}) => {
  const t = useT(o);
  const dn = ease(lin(t, K(7, '18％'), K(7, '18％') + 1.4));
  const up = ease(lin(t, K(7, '28％'), K(7, '28％') + 1.4));
  const p2 = ph(t, L(8));
  const tube = (x: number, lvl: number, col: string, name: string, at: number) => (
    <g opacity={lin(t, at, at + 0.5)}>
      <rect x={x} y={250} width={130} height={420} rx={65} fill="rgba(14,12,20,0.7)" stroke={C.line} strokeWidth={3} />
      <rect x={x + 12} y={250 + 12 + (396 * (1 - lvl))} width={106} height={396 * lvl} rx={53} fill={col} opacity={0.8} style={{filter: `drop-shadow(0 0 12px ${col})`}} />
      <text x={x + 65} y={720} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>{name}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <Typer t={t} at={L(7)} x={120} w={1680} y={110} size={40} color={C.cyan} sans>シカゴ大学｜健康な男性に「4時間睡眠を2晩」</Typer>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${-p2 * 300}px) scale(${1 - p2 * 0.15})`, transformOrigin: '30% 50%'}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {tube(520, 0.62 - 0.62 * 0.18 * dn, C.cyan, '満腹を知らせるホルモン', K(7, '満腹'))}
            {tube(1080, 0.5 + 0.5 * 0.28 * up * 0.9, C.rose, '食欲を強めるホルモン', K(7, '食欲を強める'))}
          </svg>
          <Big t={t} at={K(7, '18％')} x={680} y={380} w={360}><CountUp to={18} at={K(7, '18％') - o} prefix="−" suffix="％" size={110} color={C.cyan} /></Big>
          <Big t={t} at={K(7, '28％')} x={1230} y={320} w={360}><CountUp to={28} at={K(7, '28％') - o} prefix="＋" suffix="％" size={110} color={C.rose} /></Big>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          {([['candy', '甘いお菓子', K(8, '甘い')], ['bread', 'パン', K(8, 'パン')], ['chips', 'スナック', K(8, 'スナック')]] as [string, string, number][]).map(([ic, lb, at], i) => {
            const k = lin(t, at, at + 0.5);
            const jump = Math.max(0, Math.sin((t - at) * 6)) * 14 * lin(t, K(8, '跳ね上がり'), K(8, '跳ね上がり') + 0.3);
            return (
              <div key={lb} style={{position: 'absolute', left: 1180 + i * 220, top: 240 - jump, width: 200, textAlign: 'center', opacity: k}}>
                <svg width={140} height={140} viewBox="0 0 120 120"><Pic name={ic} x={0} y={0} col={C.key} d={k} /></svg>
                <div style={small(32, C.white)}>{lb}</div>
              </div>
            );
          })}
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Arrow x1={1250} y1={700} x2={1250} y2={520} k={lin(t, K(8, '3〜4割'), K(8, '3〜4割') + 0.6)} color={C.key} w={8} />
          </svg>
          <Zoom t={t} at={K(8, '3〜4割')} x={1160} w={680} y={560} size={84} color={C.key} sans>3〜4割</Zoom>
          <Label t={t} at={K(8, '跳ね上がり')} x={1160} w={680} y={680} size={36} color={C.white}>欲求が跳ね上がる</Label>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-05 別の実験：4時間睡眠で夜10時以降におにぎり3個分（約550kcal）、5日間で体重が平均1キロ増
export const C3Midnight: React.FC<P> = ({o}) => {
  const t = useT(o);
  const hr = 22 + 3 * lin(t, K(9, '夜10時'), K(9, 'おにぎり'));
  const days = lin(t, K(9, '5日間'), K(9, '5日間') + 1.6);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <Label t={t} at={L(9)} y={110} size={40} color={C.gray}>別の実験｜4時間睡眠のグループ</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <ClockFace cx={360} cy={400} r={150} hour={hr} col={C.cyan} label="夜10時以降" k={lin(t, L(9) + 0.2, L(9) + 0.7)} />
          {[0, 1, 2].map((i) => {
            const at = K(9, 'おにぎり') + i * 0.35;
            const e = ease(lin(t, at, at + 0.5));
            return <g key={i} opacity={e} transform={`translate(0,${(1 - e) * -120})`}><Pic name="onigiri" x={640 + i * 150} y={300} s={1.1} col={C.white} /></g>;
          })}
          {Array.from({length: 5}, (_, i) => {
            const k = lin(days, i / 5, (i + 1) / 5);
            return (
              <g key={i} opacity={lin(t, K(9, '5日間') - 0.3, K(9, '5日間'))}>
                <rect x={1180 + i * 110} y={250} width={92} height={92} rx={10} fill={k > 0.5 ? C.roseSoft : 'none'} stroke={k > 0.5 ? C.rose : C.line} strokeWidth={3} />
                <text x={1226 + i * 110} y={308} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={30}>{i + 1}日</text>
              </g>
            );
          })}
          <g opacity={lin(t, K(9, '体重'), K(9, '体重') + 0.5)}>
            <rect x={1290} y={420} width={300} height={220} rx={24} fill="rgba(14,12,20,0.7)" stroke={C.cyan} strokeWidth={3} />
            <path d={`M1360 500a80 80 0 0 1 160 0`} fill="none" stroke={C.gray} strokeWidth={3} />
            <line x1={1440} y1={500} x2={1440 + 70 * Math.sin(-0.9 + 1.4 * lin(t, K(9, '1キロ'), K(9, '1キロ') + 1))} y2={500 - 70 * Math.cos(-0.9 + 1.4 * lin(t, K(9, '1キロ'), K(9, '1キロ') + 1))} stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
          </g>
        </svg>
        <Big t={t} at={K(9, '約550')} x={560} y={500} w={560}>
          <div style={small(34)}>おにぎり3個分 ＝ 約</div>
          <CountUp to={550} at={K(9, '約550') - o} dur={1.4} suffix="キロカロリー" size={100} color={C.key} />
        </Big>
        <Big t={t} at={K(9, '1キロ')} x={1240} y={560} w={400}><CountUp to={1} at={K(9, '1キロ') - o} dur={0.8} prefix="+" suffix="キロ" size={70} color={C.rose} /></Big>
        <Label t={t} at={K(9, 'たった5日間')} x={1140} w={620} y={680} size={36} color={C.white}>たった5日間で</Label>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-06 夜中のラーメン・ポテチは意志のせいではなく、脳のブレーキが壊れているから
export const C3Brake: React.FC<P> = ({o}) => {
  const t = useT(o);
  const crack = lin(t, K(10, '壊れて'), K(10, '壊れて') + 0.6);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g opacity={lin(t, K(10, 'ラーメン'), K(10, 'ラーメン') + 0.4)}><Pic name="ramen" x={220} y={160} s={1.6} col={C.key} d={lin(t, K(10, 'ラーメン'), K(10, 'ラーメン') + 0.8)} /></g>
          <g opacity={lin(t, K(10, 'ポテチ'), K(10, 'ポテチ') + 0.4)}><Pic name="chips" x={480} y={160} s={1.6} col={C.key} d={lin(t, K(10, 'ポテチ'), K(10, 'ポテチ') + 0.8)} /></g>
          <g opacity={lin(t, K(10, '脳'), K(10, '脳') + 0.5)} transform={`translate(${Math.sin(t * 30) * 4 * crack},0)`}>
            <Pic name="pedal" x={1180} y={140} s={3.6} col={crack > 0.3 ? C.rose : C.cyan} />
            <path d="M1400 230l-30 60 40 30-40 70 30 40" fill="none" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} style={{filter: `drop-shadow(0 0 8px ${C.rose})`}} />
          </g>
        </svg>
        <Card t={t} at={K(10, '意志')} x={200} y={440} w={620} h={160} text="意志が弱いから" color={C.gray} cross={K(10, 'ではなく')} size={44} />
        <Label t={t} at={K(10, '脳')} x={1060} w={700} y={610} size={40} color={C.gray}>脳のブレーキ</Label>
        <Stamp t={t} at={K(10, '壊れて')} x={1060} w={700} y={690} size={56} rot={4}>壊れている</Stamp>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-07 太ると首回りに脂肪 → 睡眠時無呼吸。体重10％増（70キロなら7キロ）で無呼吸リスク約6倍
export const C3Airway: React.FC<P> = ({o}) => {
  const t = useT(o);
  const fat = ease(lin(t, K(11, '脂肪'), K(11, '脂肪') + 2));
  const p2 = lin(t, L(12) - 0.2, L(12) + 0.4);
  const nL = 180 + 34 * fat, nR = 250 - 34 * fat;
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${-p2 * 330}px)`}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g transform="translate(620,150) scale(1.15)">
              <path d="M150 50C230 20 320 50 335 130L360 215L335 235L345 275L325 300L330 330C310 350 280 352 260 350L262 520M110 520L105 360C60 300 60 120 150 50" {...st(C.cyan, lin(t, L(11), L(11) + 1.2), 4)} />
              <path d={`M180 250Q${nL} 400 185 520M250 250Q${nR} 400 245 520`} fill="none" stroke={fat > 0.5 ? C.rose : C.white} strokeWidth={4} opacity={lin(t, L(11) + 0.6, L(11) + 1.2)} />
              <ellipse cx={150} cy={400} rx={14 + 28 * fat} ry={26 + 36 * fat} fill={C.roseSoft} stroke={C.rose} strokeWidth={3} opacity={fat} />
              <ellipse cx={282} cy={395} rx={14 + 26 * fat} ry={24 + 34 * fat} fill={C.roseSoft} stroke={C.rose} strokeWidth={3} opacity={fat} />
            </g>
          </svg>
          <Label t={t} at={K(11, '首回り')} until={L(12) - 0.4} x={120} w={520} y={210} size={36} color={C.gray}>首回り・喉の内側</Label>
          <Wipe t={t} at={K(11, '睡眠時')} x={420} w={1080} y={770} size={54} color={C.rose}>睡眠時無呼吸症候群</Wipe>
        </div>
        <div style={{position: 'absolute', left: 1020, top: 150, width: 800, opacity: p2}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, justifyContent: 'center', opacity: lin(t, K(12, '10％') - 0.2, K(12, '10％') + 0.2)}}>
            <span style={small(36)}>体重が</span>
            <CountUp to={10} at={K(12, '10％') - o} dur={0.9} suffix="％" size={110} color={C.white} />
            <span style={small(36)}>増える</span>
          </div>
          <div style={{textAlign: 'center', ...small(34), opacity: lin(t, K(12, '70キロ'), K(12, '70キロ') + 0.4)}}>70キロ → 77キロ（＋7キロ）</div>
          <div style={{display: 'flex', gap: 14, justifyContent: 'center', marginTop: 50}}>
            {Array.from({length: 6}, (_, i) => {
              const k = lin(t, K(12, '約6倍') + i * 0.15, K(12, '約6倍') + i * 0.15 + 0.3);
              return <div key={i} style={{width: 92, height: 92, borderRadius: 12, border: `3px solid ${i === 0 ? C.cyan : C.rose}`, background: i === 0 ? C.cyanSoft : `rgba(255,59,85,${0.25 * k})`, opacity: i === 0 ? lin(t, K(12, '中程度'), K(12, '中程度') + 0.4) : k}} />;
            })}
          </div>
          <div style={{textAlign: 'center', marginTop: 20, opacity: lin(t, K(12, '約6倍'), K(12, '約6倍') + 0.4)}}>
            <span style={small(36)}>中程度以上の無呼吸リスク 約</span>
            <CountUp to={6} at={K(12, '約6倍') - o} dur={1} suffix="倍" size={100} color={C.rose} />
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-08 日本の働く男性（平均44歳）：治療レベルの無呼吸が5人に1人以上、軽いものを含めると約6割
export const C3Japan: React.FC<P> = ({o}) => {
  const t = useT(o);
  const a1 = K(13, '5人に1人');
  const a2 = K(13, '約6割');
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <Label t={t} at={L(13)} y={110} size={42} color={C.white}>日本の働く男性（平均44歳）</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 50}, (_, i) => {
            const c = i % 10, r = Math.floor(i / 10);
            const cx = 200 + c * 96, cy = 250 + r * 112;
            const k = lin(t, L(13) + 0.2 + i * 0.02, L(13) + 0.5 + i * 0.02);
            const heavy = (i * 7) % 50 < 10; // 50人中10人＝5人に1人
            const light = (i * 7) % 50 < 30; // 50人中30人＝約6割
            const h = heavy ? lin(t, a1 + ((i * 7) % 10) * 0.08, a1 + ((i * 7) % 10) * 0.08 + 0.3) : 0;
            const l2 = light && !heavy ? lin(t, a2 + ((i * 3) % 20) * 0.05, a2 + ((i * 3) % 20) * 0.05 + 0.3) : 0;
            const col = h > 0.5 ? C.rose : l2 > 0.5 ? C.cyan : C.dim;
            return (
              <g key={i} opacity={k}>
                <circle cx={cx} cy={cy - 18} r={14} fill={col} />
                <path d={`M${cx - 26} ${cy + 34}c0-26 10-36 26-36s26 10 26 36z`} fill={col} />
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', left: 1220, top: 260, width: 560}}>
          <div style={{opacity: lin(t, a1, a1 + 0.4)}}>
            <div style={small(34, C.rose)}>治療レベルの無呼吸</div>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 84, color: C.white, whiteSpace: 'nowrap'}}>5人に1人<span style={{fontSize: 40}}>以上</span></div>
          </div>
          <div style={{marginTop: 50, opacity: lin(t, a2, a2 + 0.4)}}>
            <div style={small(34, C.cyan)}>軽いものを含めると</div>
            <div style={{whiteSpace: 'nowrap'}}><span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.white}}>約</span><CountUp to={6} at={a2 - o} dur={0.8} suffix="割" size={110} color={C.cyan} /></div>
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-09 呼吸が止まる→脳が目を覚ます→疲れが取れない→翌日の寝不足→夜の暴食…の蟻地獄
export const C3Loop: React.FC<P> = ({o}) => {
  const t = useT(o);
  const nodes: [string, string][] = [['呼吸が止まる', '呼吸'], ['脳が一瞬目を覚ます', '脳が'], ['何時間寝ても疲れが取れない', '何時間'], ['翌日の寝不足', '翌日'], ['夜の暴食', '暴食']];
  const cx = 960, cy = 470, R = 290;
  const pos = (i: number) => {
    const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
    return [cx + R * 1.45 * Math.cos(a), cy + R * Math.sin(a)];
  };
  const run = lin(t, K(14, '暴食') + 0.4, K(14, '暴食') + 0.8);
  const u = ((t - L(14)) * 0.25) % 1;
  const a = -Math.PI / 2 + u * Math.PI * 2;
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <ellipse cx={cx} cy={cy} rx={R * 1.45} ry={R} fill="none" stroke={C.line} strokeWidth={3} strokeDasharray="10 12" opacity={lin(t, L(14), L(14) + 0.6)} />
          {nodes.map(([, w], i) => {
            const k = lin(t, K(14, w), K(14, w) + 0.5);
            const [x1, y1] = pos(i);
            const [x2, y2] = pos((i + 1) % nodes.length);
            const kk = i === nodes.length - 1 ? lin(t, K(14, '暴食') + 0.3, K(14, '暴食') + 0.9) : lin(t, K(14, nodes[i + 1][1]) - 0.4, K(14, nodes[i + 1][1]));
            return <g key={w} opacity={k}><Arrow x1={x1 + (x2 - x1) * 0.28} y1={y1 + (y2 - y1) * 0.28} x2={x1 + (x2 - x1) * 0.72} y2={y1 + (y2 - y1) * 0.72} k={kk} color={C.rose} /></g>;
          })}
          {run > 0 && <circle cx={cx + R * 1.45 * Math.cos(a)} cy={cy + R * Math.sin(a)} r={14} fill={C.key} opacity={run} style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />}
        </svg>
        {nodes.map(([lb, w], i) => {
          const [x, y] = pos(i);
          const k = lin(t, K(14, w), K(14, w) + 0.5);
          return <div key={w} style={{position: 'absolute', left: x - 230, top: y - 36, width: 460, display: 'flex', justifyContent: 'center', opacity: k, transform: `scale(${0.85 + 0.15 * k})`}}><div style={{padding: '10px 26px', borderRadius: 12, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, whiteSpace: 'nowrap'}}>{lb}</div></div>;
        })}
        <Spread t={t} at={K(14, '蟻地獄')} y={430} size={76} color={C.rose}>蟻地獄</Spread>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-10 太っていなくても関係ない。5万人以上の分析で、睡眠が短い・乱れている人ほど炎症数値が高い
export const C3Thin: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(16));
  const tr = lin(t, K(16, '炎症数値'), K(16, '炎症数値') + 1.2);
  const dots = Array.from({length: 40}, (_, i) => {
    const u = ((i * 37) % 40) / 40;
    const j = (((i * 53) % 17) / 17 - 0.5) * 150;
    return [700 + u * 900, 680 - u * 360 + j * 0.8];
  });
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Bubble t={t} at={L(15)} x={560} y={300} text="俺は太っていないから大丈夫" size={52} cross={K(15, '関係')} />
          <Stamp t={t} at={K(15, '関係')} y={520} size={70}>関係ありません</Stamp>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <div style={{position: 'absolute', left: 140, top: 150, width: 460}}>
            <div style={small(34)}>分析したデータ</div>
            <div style={{whiteSpace: 'nowrap'}}><CountUp to={5} at={K(16, '5万人') - o} dur={0.8} suffix="万人以上" size={96} color={C.white} /></div>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <line x1={660} y1={760} x2={1680} y2={760} stroke={C.gray} strokeWidth={3} opacity={lin(t, L(16), L(16) + 0.5)} />
            <line x1={660} y1={760} x2={660} y2={180} stroke={C.gray} strokeWidth={3} opacity={lin(t, L(16), L(16) + 0.5)} />
            {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={C.cyan} opacity={0.7 * lin(t, K(16, '睡眠が短い') + i * 0.04, K(16, '睡眠が短い') + i * 0.04 + 0.3)} />)}
            <line x1={700} y1={680} x2={700 + 900 * tr} y2={680 - 360 * tr} stroke={C.rose} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
            <text x={1680} y={810} textAnchor="end" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={lin(t, K(16, '睡眠が短い'), K(16, '睡眠が短い') + 0.4)}>睡眠が短い・乱れている →</text>
            <text x={690} y={200} fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={lin(t, K(16, '炎症数値'), K(16, '炎症数値') + 0.4)}>↑ 体内の炎症数値</text>
          </svg>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-11 2025年末・約2万7,500人の脳MRI：睡眠の質が悪いほど慢性炎症を介して脳の老化が加速 → 顔に「不健康なおじさんオーラ」
export const C3BrainAge: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(18));
  const scan = ((t - L(17)) * 0.5) % 1;
  const nv = Math.round(27500 * ease(lin(t, L(17) + 0.6, L(17) + 2)));
  const nTxt = nv >= 10000 ? `${Math.floor(nv / 10000)}万${(nv % 10000).toLocaleString('en-US')}` : nv.toLocaleString('en-US');
  const chain: [string, string, string][] = [['睡眠の質が悪い', '睡眠の質', C.gray], ['慢性炎症', '慢性炎症', C.rose], ['脳の老化が加速', '脳の老化', C.rose]];
  const aura = lin(t, K(18, 'オーラ'), K(18, 'オーラ') + 1);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <div style={{position: 'absolute', left: 140, top: 130, opacity: lin(t, L(17), L(17) + 0.5)}}>
            <div style={small(34)}>2025年末の最新研究｜脳MRI</div>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 90, color: C.white, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', opacity: lin(t, L(17) + 0.4, L(17) + 0.7)}}>約{nTxt}<span style={{fontSize: 44}}>人</span></div>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {[0, 1, 2].map((i) => (
              <g key={i} opacity={lin(t, L(17) + 0.4 + i * 0.3, L(17) + 0.8 + i * 0.3)}>
                <ellipse cx={1150 + i * 230} cy={250} rx={95} ry={115} fill="rgba(14,12,20,0.7)" stroke={C.cyan} strokeWidth={3} />
                <path d={`M${1150 + i * 230} 140v220M${1100 + i * 230} 190c20 20 20 40 0 60M${1200 + i * 230} 190c-20 20-20 40 0 60`} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.6} />
              </g>
            ))}
            <rect x={1040 + scan * 680} y={120} width={6} height={260} fill={C.cyan} opacity={0.7 * lin(t, L(17) + 1, L(17) + 1.4)} />
          </svg>
          {chain.map(([lb, w, col], i) => {
            const k = lin(t, K(17, w), K(17, w) + 0.5);
            return <div key={w} style={{position: 'absolute', left: 160 + i * 560, top: 500, width: 480, height: 130, borderRadius: 16, border: `3px solid ${col}`, background: 'rgba(14,12,20,0.78)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>{lb}</div>;
          })}
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Arrow x1={650} y1={565} x2={710} y2={565} k={lin(t, K(17, '慢性炎症') - 0.3, K(17, '慢性炎症'))} color={C.rose} />
            <Arrow x1={1210} y1={565} x2={1270} y2={565} k={lin(t, K(17, '脳の老化') - 0.3, K(17, '脳の老化'))} color={C.rose} />
          </svg>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {[0, 1, 2].map((i) => {
              const u = ((t - L(18)) * 0.4 + i / 3) % 1;
              return <ellipse key={i} cx={1180} cy={430} rx={210 + 140 * u} ry={260 + 140 * u} fill="none" stroke={C.gray} strokeWidth={3} opacity={(1 - u) * 0.6 * aura} />;
            })}
            <LineFace t={t} x={980} y={170} scale={0.95} droop={0.3 + 0.6 * lin(t, L(18), K(18, 'オーラ'))} draw={lin(t, L(18), L(18) + 1)} />
            {[[420, 600], [480, 520], [380, 470], [520, 640]].map(([x, y], i) => <Ember key={i} t={t} at={K(18, 'ボヤ') + i * 0.25} x={x} y={y} r={18} />)}
          </svg>
          <Label t={t} at={K(18, 'ボヤ')} x={200} w={520} y={310} size={50} color={C.rose} serif>体の中でボヤ騒ぎ</Label>
          <Rise t={t} at={K(18, 'オーラ') - 0.4} x={760} w={840} y={730} size={46} color={C.white}>顔に滲む「不健康なおじさんオーラ」</Rise>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};
// 下からせり上がる（マスク付き）
const Rise: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 56, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.7));
  return <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}><div style={{overflow: 'hidden', padding: '0 6px'}}><div style={{...tx(size, color, sans), transform: `translateY(${(1 - e) * 110}%)`}}>{children}</div></div></Box>;
};

// C3-12 スウェーデンの研究チーム：2晩・4時間睡眠の顔写真は魅力が下がり、「関わりたくない」と距離を置かれる
export const C3Sweden: React.FC<P> = ({o}) => {
  const t = useT(o);
  const drop = lin(t, K(19, '魅力'), K(19, '魅力') + 1.2);
  const away = ease(lin(t, K(19, '関わりたくない'), K(19, '関わりたくない') + 1.6));
  const frame = (x: number, droop: number, lb: string, col: string, at: number) => (
    <g opacity={lin(t, at, at + 0.5)}>
      <rect x={x} y={160} width={380} height={400} rx={10} fill="rgba(243,236,224,0.06)" stroke={col} strokeWidth={4} />
      <LineFace t={t} x={x + 80} y={175} scale={0.55} droop={droop} color={col} />
      <text x={x + 190} y={535} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={30}>{lb}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <Label t={t} at={L(19)} y={100} size={36} color={C.cyan}>第1章のスウェーデンの研究チーム｜別の実験</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {frame(360, 0, '普段', C.cyan, L(19) + 0.3)}
          <g transform={`translate(${away * 380},0)`}>{frame(860, 0.8, '4時間睡眠×2晩', C.rose, K(19, '2晩'))}</g>
          {/* 魅力のメーター（数字は出さない） */}
          <g opacity={lin(t, K(19, '魅力') - 0.3, K(19, '魅力'))}>
            <text x={360} y={622} fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>魅力</text>
            <rect x={450} y={600} width={290} height={24} rx={12} fill={C.cyan} opacity={0.85} />
            <rect x={950 + away * 380} y={600} width={290 - 170 * drop} height={24} rx={12} fill={C.rose} opacity={0.85} />
          </g>
        </svg>
        <Label t={t} at={K(19, '関わりたくない')} y={660} size={42} color={C.rose}>「この人とは関わりたくない」</Label>
        <Under t={t} at={K(19, '露骨に')} x={200} w={1520} y={740} size={46} color={C.rose}>露骨に距離を置かれる</Under>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-13 ホルモンと脳のブレーキの崩壊：1週間5時間睡眠でテストステロン10〜15％低下、セロトニンの効きも鈍り前頭葉がシャットダウン
export const C3Hormone: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(22));
  const week = lin(t, K(21, '1週間'), K(21, '1週間') + 2);
  const drain = ease(lin(t, K(21, '10〜15％'), K(21, '10〜15％') + 1.2));
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Typer t={t} at={L(20)} y={110} size={54} color={C.white}>ホルモンと脳のブレーキの崩壊</Typer>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {Array.from({length: 7}, (_, i) => {
              const k = lin(week, i / 7, (i + 1) / 7);
              return (
                <g key={i} opacity={lin(t, L(21), L(21) + 0.4)}>
                  <rect x={240 + i * 110} y={250} width={94} height={110} rx={10} fill={k > 0.5 ? C.cyanSoft : 'none'} stroke={k > 0.5 ? C.cyan : C.line} strokeWidth={3} />
                  <text x={287 + i * 110} y={300} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={26}>{i + 1}日目</text>
                  <text x={287 + i * 110} y={340} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={900} fontSize={26} opacity={k}>5時間</text>
                </g>
              );
            })}
            {/* 電池：テストステロン */}
            <g opacity={lin(t, K(21, 'テストステロン'), K(21, 'テストステロン') + 0.5)}>
              <rect x={1180} y={240} width={460} height={200} rx={20} fill="rgba(14,12,20,0.7)" stroke={C.rose} strokeWidth={4} />
              <rect x={1640} y={300} width={24} height={80} rx={6} fill={C.rose} />
              <rect x={1196} y={256} width={428 * (1 - 0.15 * drain)} height={168} rx={12} fill={C.rose} opacity={0.75} />
            </g>
          </svg>
          <HormoneBadge name="テストステロン" at={K(21, 'テストステロン') - o} x={1180} y={470} />
          <Big t={t} at={K(21, '10〜15％')} x={240} y={460} w={760}>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 110, color: C.rose, whiteSpace: 'nowrap'}}>10〜15<span style={{fontSize: 50}}>％ 低下</span></div>
          </Big>
          <Label t={t} at={K(21, '男の色気')} x={240} w={760} y={640} size={36} color={C.gray}>男の色気と活力の源</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <div style={{opacity: 1 - 0.55 * lin(t, K(22, '鈍く'), K(22, '鈍く') + 1)}}>
            <HormoneBadge name="セロトニン" at={K(22, 'セロトニン') - o} x={160} y={250} />
          </div>
          <Label t={t} at={K(22, '鈍く')} x={120} w={640} y={370} size={40} color={C.gray}>効きが鈍くなる</Label>
          <div style={{opacity: 1 - 0.6 * lin(t, K(22, 'シャットダウン'), K(22, 'シャットダウン') + 1.2)}}>
            <BrainMap lit={[{name: '前頭葉', at: K(22, '前頭葉') - o}]} x={860} y={150} scale={0.85} />
          </div>
          <Label t={t} at={K(22, '理性')} x={960} w={700} y={140} size={36} color={C.white}>理性と空気を読む力</Label>
          <SideIn t={t} at={K(22, 'シャットダウン')} x={80} w={1760} y={700} size={58} color={C.rose} from="r">前頭葉が真っ先にシャットダウン</SideIn>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-14 デートの場面：イライラが顔に出る。料理が遅いと店員に雑、LINEの返信が遅いと追いメッセージ
export const C3Date: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(25));
  const angry = lin(t, K(24, 'イライラ'), K(24, 'イライラ') + 0.5);
  const sends = [K(25, '焦って'), K(25, '追いメッセージ'), K(25, '追いメッセージ') + 0.6, K(25, '送ったり')];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(23)} y={110} size={42} color={C.white}>寝不足の男は、デートで女性からどう見えている？</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Silhouette x={700} y={260} h={480} color={C.gray} glow={0.3} draw={lin(t, L(23), L(23) + 1.2)} />
            <FemaleSil x={1240} y={270} h={470} color={C.rose} glow={0.5} draw={lin(t, L(23) + 0.3, L(23) + 1.5)} />
            <rect x={760} y={640} width={420} height={14} rx={7} fill={C.gray} opacity={lin(t, L(23) + 0.8, L(23) + 1.4)} />
            <g opacity={angry} transform={`translate(780,250) scale(${1 + 0.1 * Math.sin(t * 8)})`}>
              <path d="M0 10l14 14M14 0l0 0M30 0l-10 20M40 14l-18 6M8 34l14-10" fill="none" stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
            </g>
          </svg>
          <Zoom t={t} at={K(24, 'イライラ')} x={80} w={480} y={430} size={48} color={C.rose}>イライラが顔に出る</Zoom>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          {/* 左：料理が遅い → 店員に雑 */}
          <div style={{position: 'absolute', left: 150, top: 150, width: 720, height: 600, borderRadius: 20, border: `2px solid ${C.line}`, background: 'rgba(14,12,20,0.6)'}} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, K(25, '料理'), K(25, '料理') + 0.5)}><Pic name="ramen" x={260} y={230} s={1.6} col={C.white} /></g>
            <ClockFace cx={640} cy={330} r={90} hour={7 + 0.8 * lin(t, K(25, '料理'), K(25, '店員'))} col={C.cyan} k={lin(t, K(25, '遅い'), K(25, '遅い') + 0.4)} />
          </svg>
          <Label t={t} at={K(25, '遅い')} x={150} w={720} y={470} size={38} color={C.gray}>料理が少し遅いだけで</Label>
          <Label t={t} at={K(25, '店員')} x={150} w={720} y={560} size={46} color={C.rose}>店員への態度が雑に</Label>
          {/* 右：スマホ（既読・時計・追いメッセージ） */}
          <div style={{position: 'absolute', left: 1100, top: 130, width: 380, height: 680, borderRadius: 44, border: `4px solid ${C.white}`, background: 'rgba(8,8,14,0.92)', opacity: lin(t, K(25, 'LINE'), K(25, 'LINE') + 0.5), overflow: 'hidden'}}>
            <div style={{height: 70, borderBottom: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
              <svg width={40} height={40} viewBox="0 0 120 120"><path d="M60 14a46 46 0 1 0 0.1 0M60 34V62L80 74" fill="none" stroke={C.cyan} strokeWidth={8} transform={`rotate(${(t - L(25)) * 40} 60 60)`} /></svg>
              <span style={small(26, C.gray)}>返信を待っている</span>
            </div>
            <div style={{position: 'absolute', right: 20, top: 100, width: 240, height: 70, borderRadius: 20, background: 'rgba(255,217,138,0.25)'}} />
            <div style={{position: 'absolute', right: 270, top: 140, ...small(22, C.gray), opacity: lin(t, K(25, '返信'), K(25, '返信') + 0.3)}}>既読</div>
            {sends.map((at, i) => {
              const k = ease(lin(t, at, at + 0.35));
              return <div key={i} style={{position: 'absolute', right: 20, top: 200 + i * 100, width: 200 - (i % 2) * 50, height: 70, borderRadius: 20, background: 'rgba(255,59,85,0.35)', border: `2px solid ${C.rose}`, opacity: k, transform: `translateY(${(1 - k) * 40}px)`}} />;
            })}
          </div>
          <Label t={t} at={K(25, '返信が遅い')} x={1490} w={330} y={300} size={34} color={C.gray}>返信が遅いだけで</Label>
          <Label t={t} at={K(25, '追いメッセージ')} x={1490} w={330} y={400} size={42} color={C.rose}>追いメッセージ</Label>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-15 前頭葉のブレーキが外れると話を聞けない → 自慢話・説教・マウント → 女性の目には「器の小さいおじさん」
export const C3Talk: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(28));
  const words: [string, number, number][] = [['自慢話', 760, 220], ['説教', 820, 360], ['マウント', 760, 500]];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(26)} y={130} size={40} color={C.gray}>それだけではありません</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, K(27, '相手の話'), K(27, '相手の話') + 0.5)}><Pic name="ear" x={820} y={260} s={2.3} col={C.cyan} d={lin(t, K(27, '相手の話'), K(27, '相手の話') + 1)} /></g>
          </svg>
          <Card t={t} at={K(27, '相手の話')} x={560} y={560} w={800} h={130} text="相手の話をじっくり聞く" cross={K(27, 'できなく')} size={44} />
          <Label t={t} at={K(27, '前頭葉')} y={210} size={34} color={C.rose}>前頭葉のブレーキが外れると</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Silhouette x={430} y={260} h={480} color={C.gray} glow={0.3} />
            <FemaleSil x={1520} y={270} h={470} color={C.rose} glow={0.5} />
            {/* 女性の頭の上の考えごと */}
            <g opacity={lin(t, K(29, '女性の目'), K(29, '女性の目') + 0.5)}>
              <circle cx={1470} cy={250} r={10} fill={C.rose} />
              <circle cx={1440} cy={215} r={14} fill={C.rose} />
            </g>
          </svg>
          {words.map(([w, x, y], i) => {
            const at = K(28, w);
            const e = ease(lin(t, at, at + 0.4));
            return <div key={w} style={{position: 'absolute', left: x, top: y, padding: '14px 36px', borderRadius: 40, border: `3px solid ${C.key}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 900, fontSize: 46 + i * 8, color: C.white, opacity: e, transform: `scale(${0.5 + 0.5 * e})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>{w}</div>;
          })}
          <Bubble t={t} at={K(29, '盛り上げ')} until={K(29, '女性の目')} x={300} y={140} text="盛り上げているつもり" color={C.gray} />
          <div style={{position: 'absolute', left: 1060, top: 90, width: 760, padding: '22px 20px', borderRadius: 40, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.88)', textAlign: 'center', opacity: lin(t, K(29, '女性の目'), K(29, '女性の目') + 0.5)}}>
            <div style={small(30)}>疲れてくすんだ顔で、自分の話ばかり</div>
          </div>
          <Drop t={t} at={K(29, '器の小さい')} y={700} size={60} color={C.rose}>器の小さいおじさん</Drop>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-16 顔はくすみ、疲労臭、会話まで劣化 → 選ばれるはずがない
export const C3Verdict: React.FC<P> = ({o}) => {
  const t = useT(o);
  const rows: [string, string, string][] = [['face', '顔', '顔はくすみ'], ['nose', '疲労臭', '皮膚からは疲労臭'], ['radio', '会話', '会話まで劣化']];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        {rows.map(([ic, w, lb], i) => {
          const at = K(30, w);
          const k = lin(t, at, at + 0.4);
          const dr = ease(lin(t, at + 0.3, at + 1.3));
          return (
            <div key={w} style={{position: 'absolute', left: 300, top: 150 + i * 150, width: 1320, height: 120, display: 'flex', alignItems: 'center', gap: 30, opacity: k}}>
              <Icon name={ic} size={96} color={dr > 0.5 ? C.rose : C.cyan} draw={k} />
              <div style={{width: 420, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, whiteSpace: 'nowrap'}}>{lb}</div>
              <div style={{flex: 1, height: 40, borderRadius: 20, border: `2px solid ${C.line}`, position: 'relative', overflow: 'hidden'}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${100 - 82 * dr}%`, background: dr > 0.5 ? C.rose : C.cyan, opacity: 0.8}} />
              </div>
            </div>
          );
        })}
        <Stamp t={t} at={K(31, '選ばれる')} y={640} size={76} rot={-4}>選ばれるはずがない</Stamp>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-17 セルフチェック③：隠れ寝不足
export const C3Check: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <SelfCheckCard no={3} title="隠れ寝不足チェック" at={L(32) - o}
          items={['昼食後に、抗えないレベルの気絶しそうな眠気が来る', '夜22時以降に、ラーメンや甘いものの画像・動画を見ている', '休日に平日より2時間以上長く寝てしまう']}
          itemAt={[L(33) - o, L(34) - o, L(35) - o]}
          verdict="1つでも当てはまる → 睡眠の質が崩壊している確実なサイン" verdictAt={K(36, '睡眠の質') - o} />
        <Bubble t={t} at={K(36, '6時間')} x={300} y={96} text="「俺は6時間寝ているから大丈夫」" color={C.gray} size={30} cross={K(36, '睡眠の質')} />
      </Cam>
    </AbsoluteFill>
  );
};

// C3-18 大きないびき・日中の強い眠気 → 気合いではなく、睡眠外来で無呼吸の検査
export const C3Clinic: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g opacity={lin(t, K(37, 'いびき'), K(37, 'いびき') + 0.4)}><Pic name="snore" x={230} y={170} s={1.8} col={C.gray} d={lin(t, K(37, 'いびき'), K(37, 'いびき') + 1)} /></g>
          <g opacity={lin(t, K(37, '日中'), K(37, '日中') + 0.4)}><Pic name="bed" x={230} y={460} s={1.8} col={C.gray} d={lin(t, K(37, '日中'), K(37, '日中') + 1)} /></g>
          <Arrow x1={1070} y1={320} x2={1230} y2={430} k={lin(t, K(37, '睡眠外来') - 0.6, K(37, '睡眠外来'))} color={C.cyan} />
          <Arrow x1={1070} y1={600} x2={1230} y2={490} k={lin(t, K(37, '睡眠外来') - 0.4, K(37, '睡眠外来') + 0.2)} color={C.cyan} />
        </svg>
        <Label t={t} at={K(37, 'いびき')} x={460} w={600} y={250} size={36} color={C.white}>大きないびきを指摘された</Label>
        <Label t={t} at={K(37, '日中')} x={460} w={600} y={540} size={36} color={C.white}>日中に気絶しそうな眠気が続く</Label>
        <Bubble t={t} at={K(37, '気合い')} x={600} y={390} text="気合いでどうにか" size={32} cross={K(37, 'せず')} />
        <div style={{position: 'absolute', left: 1260, top: 280, width: 480, textAlign: 'center', opacity: lin(t, K(37, '睡眠外来'), K(37, '睡眠外来') + 0.5)}}>
          <Icon name="clinic" size={200} color={C.cyan} draw={lin(t, K(37, '睡眠外来'), K(37, '睡眠外来') + 1)} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, whiteSpace: 'nowrap'}}>睡眠外来で無呼吸の検査</div>
        </div>
        <Ring t={t} at={K(37, '一番の近道')} x={1160} w={680} y={620} size={46}>一番の近道</Ring>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-19 「若い頃は4時間でも平気」「土日に昼まで寝ればいい」をゴミ箱へ
export const C3Trash: React.FC<P> = ({o}) => {
  const t = useT(o);
  const toss = (i: number) => ease(lin(t, K(38, 'ゴミ箱') + i * 0.4, K(38, 'ゴミ箱') + i * 0.4 + 0.9));
  const q: [string, number][] = [['「若い頃は4時間睡眠でも平気だった」', L(38)], ['「平日は削って、土日に昼まで寝ればいい」', K(38, '平日は')]];
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g opacity={lin(t, K(38, 'この2つ'), K(38, 'この2つ') + 0.5)}><Pic name="trash" x={1440} y={420} s={2.6} col={C.rose} /></g>
        </svg>
        {q.map(([s, at], i) => {
          const e = toss(i);
          const x0 = 200, y0 = 200 + i * 200;
          const x = x0 + (1430 - x0) * e, y = y0 + (520 - y0) * e - Math.sin(e * Math.PI) * 180;
          return <div key={s} style={{position: 'absolute', left: x, top: y, padding: '22px 36px', borderRadius: 14, border: `2px solid ${C.gray}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 700, fontSize: 42, color: C.white, whiteSpace: 'nowrap', opacity: lin(t, at, at + 0.5) * (1 - lin(e, 0.85, 1)), transform: `scale(${1 - 0.8 * e}) rotate(${e * 40}deg)`, transformOrigin: 'left top'}}>{s}</div>;
        })}
        <Wipe t={t} at={K(38, 'ゴミ箱')} x={160} w={1100} y={680} size={60} color={C.rose}>今すぐゴミ箱に捨てる</Wipe>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-20 深い睡眠：20代前半 約19％ → 30代後半〜50代 約3％（6分の1）。成長ホルモンも約75％減。若い頃の貯金はゼロ
export const C3Deep: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(40));
  const pie = (cx: number, pct: number, k: number, col: string) => {
    const a = (pct / 100) * k * Math.PI * 2;
    const big = a > Math.PI ? 1 : 0;
    const x = cx + 150 * Math.sin(a), y = 430 - 150 * Math.cos(a);
    return (
      <g>
        <circle cx={cx} cy={430} r={150} fill="rgba(14,12,20,0.7)" stroke={C.line} strokeWidth={3} />
        {k > 0 && <path d={`M${cx} 430L${cx} 280A150 150 0 ${big} 1 ${x} ${y}Z`} fill={col} opacity={0.85} style={{filter: `drop-shadow(0 0 12px ${col})`}} />}
      </g>
    );
  };
  const k1 = ease(lin(t, K(39, '約19％'), K(39, '約19％') + 1.2));
  const k2 = ease(lin(t, K(39, 'わずか'), K(39, 'わずか') + 1));
  const gh = ease(lin(t, K(40, '約75％'), K(40, '約75％') + 1.4));
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(39)} y={110} size={40} color={C.white}>体と脳を修復する「深い睡眠」の割合</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, L(39) + 0.4, L(39) + 0.9)}>{pie(620, 19, k1, C.cyan)}</g>
            <g opacity={lin(t, L(39) + 0.7, L(39) + 1.2)}>{pie(1300, 3, k2, C.rose)}</g>
          </svg>
          <Big t={t} at={K(39, '約19％') - 0.1} x={420} y={610} w={400}><div style={small(34, C.white)}>20代前半</div><CountUp to={19} at={K(39, '約19％') - o} prefix="約" suffix="％" size={80} color={C.cyan} /></Big>
          <Big t={t} at={K(39, 'わずか')} x={1060} y={610} w={480}><div style={small(34, C.white)}>30代後半〜50代</div><span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.rose}}>約3<span style={{fontSize: 34, marginLeft: 8, fontWeight: 700}}>％</span></span></Big>
          <Ring t={t} at={K(39, 'わずか') + 1.4} x={760} w={400} y={380} size={50} color={C.rose}>6分の1</Ring>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <HormoneBadge name="成長ホルモン" at={L(40) - o} x={300} y={170} />
          <div style={{position: 'absolute', left: 300, top: 300, width: 1320, height: 90, borderRadius: 45, border: `3px solid ${C.cyan}`, overflow: 'hidden', opacity: lin(t, L(40), L(40) + 0.4)}}>
            <div style={{width: `${100 - 75 * gh}%`, height: '100%', background: C.cyan, opacity: 0.8}} />
          </div>
          <Big t={t} at={K(40, '約75％')} x={980} y={410} w={640}><div style={{whiteSpace: 'nowrap'}}><CountUp to={75} at={K(40, '約75％') - o} prefix="約" suffix="％ 落ちる" size={90} color={C.rose} /></div></Big>
          <div style={{position: 'absolute', left: 300, top: 560, width: 1320, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, opacity: lin(t, L(41), L(41) + 0.4)}}>
            <span style={small(44, C.white)}>若い頃の貯金は、もう</span>
          </div>
          <Zoom t={t} at={K(41, 'ゼロ')} x={300} w={1320} y={640} size={120} color={C.rose} sans>ゼロ</Zoom>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-21 休日の寝だめは最悪の罠：平日6時→土日12時で体内時計が6時間ズレる＝毎週東京とヨーロッパを往復
export const C3JetLag: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(43));
  const p3 = ph(t, L(44));
  const sw = ease(lin(t, K(43, '6時間後ろ'), K(43, '6時間後ろ') + 1.6));
  const fly = 0.5 - 0.5 * Math.cos((t - L(44)) * 1.4);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(42)} y={200} size={44} color={C.gray}>平日の寝不足を「休日の寝だめ」で取り戻す</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, K(42, '習慣'), K(42, '習慣') + 0.5)}><Pic name="bed" x={830} y={300} s={2.1} col={C.gray} /></g>
          </svg>
          <Spread t={t} at={K(42, '最悪の罠')} y={620} size={80} color={C.rose}>最悪の罠</Spread>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <ClockFace cx={560} cy={420} r={170} hour={6} col={C.cyan} label="平日 朝6時に起きる" k={lin(t, K(43, '平日'), K(43, '平日') + 0.4)} />
            <ClockFace cx={1360} cy={420} r={170} hour={6 + 6 * lin(t, K(43, '土日'), K(43, '12時'))} col={C.rose} label="土日 昼12時まで寝る" k={lin(t, K(43, '土日'), K(43, '土日') + 0.4)} />
            <path d="M760 300Q960 180 1160 300" fill="none" stroke={C.key} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sw} style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />
          </svg>
          <Zoom t={t} at={K(43, '6時間後ろ')} x={660} w={600} y={160} size={56} color={C.key} sans>6時間ズレる</Zoom>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <path d="M360 460Q960 220 1560 460" fill="none" stroke={C.line} strokeWidth={4} strokeDasharray="14 12" />
            <circle cx={360} cy={460} r={16} fill={C.cyan} />
            <circle cx={1560} cy={460} r={16} fill={C.rose} />
            {(() => {
              const u = fly;
              const x = (1 - u) * (1 - u) * 360 + 2 * (1 - u) * u * 960 + u * u * 1560;
              const y = (1 - u) * (1 - u) * 460 + 2 * (1 - u) * u * 220 + u * u * 460;
              const dir = Math.sin((t - L(44)) * 1.4) >= 0 ? 1 : -1;
              return <g transform={`translate(${x - 60 * dir},${y - 60}) scale(${dir},1)`} opacity={lin(t, L(44), L(44) + 0.4)}><Pic name="plane" x={0} y={0} s={1} col={C.white} /></g>;
            })()}
          </svg>
          <Label t={t} at={K(44, '東京')} x={160} w={400} y={510} size={44} color={C.cyan}>東京</Label>
          <Label t={t} at={K(44, 'ヨーロッパ')} x={1360} w={400} y={510} size={44} color={C.rose}>ヨーロッパ</Label>
          <Under t={t} at={K(44, '時差ボケ')} x={300} w={1320} y={660} size={50} color={C.key}>毎週末、自分の体で時差ボケを起こす</Under>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-22 社会的時差ボケ：自律神経とホルモンがぐちゃぐちゃ、月曜の朝から顔がむくみ炎症数値が跳ね上がる。寝だめで借金は返せない
export const C3Monday: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(46));
  const mess = lin(t, K(45, 'ぐちゃぐちゃ'), K(45, 'ぐちゃぐちゃ') + 1.2);
  const days = ['月', '火', '水', '木', '金', '土', '日'];
  const refill = lin(t, K(46, '休日の寝だめ'), K(46, '休日の寝だめ') + 1.4);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Flip t={t} at={L(45)} y={110} size={56}>社会的時差ボケ</Flip>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <path d={Array.from({length: 40}, (_, i) => `${i === 0 ? 'M' : 'L'}${220 + i * 16} ${400 + Math.sin(i * 1.7) * 60 * mess + Math.cos(i * 0.9) * 30 * mess}`).join('')} fill="none" stroke={C.rose} strokeWidth={4} opacity={lin(t, K(45, '自律神経'), K(45, '自律神経') + 0.4)} />
          </svg>
          <Label t={t} at={K(45, '自律神経')} x={180} w={720} y={260} size={38} color={C.white}>自律神経とホルモンバランス</Label>
          <Label t={t} at={K(45, 'ぐちゃぐちゃ')} x={180} w={720} y={520} size={44} color={C.rose}>ぐちゃぐちゃ</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <LineFace t={t} x={1150} y={230} scale={0.75} droop={lin(t, K(45, 'むくみ'), K(45, 'むくみ') + 1)} draw={lin(t, K(45, '月曜'), K(45, '月曜') + 0.8)} />
            <Arrow x1={1640} y1={640} x2={1640} y2={330} k={lin(t, K(45, '炎症数値'), K(45, '炎症数値') + 0.6)} color={C.rose} w={8} />
          </svg>
          <Label t={t} at={K(45, '月曜')} x={1100} w={520} y={200} size={40} color={C.key}>月曜の朝から顔がむくむ</Label>
          <Label t={t} at={K(45, '炎症数値')} x={1450} w={400} y={680} size={34} color={C.rose}>炎症数値が跳ね上がる</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Label t={t} at={L(46)} y={130} size={46} color={C.white}>睡眠の借金</Label>
          {days.map((d, i) => {
            const wk = i < 5;
            const k = lin(t, L(46) + 0.2 + i * 0.2, L(46) + 0.5 + i * 0.2);
            const fill = wk ? 1 : refill;
            return (
              <div key={d} style={{position: 'absolute', left: 300 + i * 190, top: 260, width: 160, textAlign: 'center', opacity: k}}>
                <div style={{height: 300, borderRadius: 12, border: `2px solid ${C.line}`, position: 'relative', overflow: 'hidden'}}>
                  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${wk ? 70 : 30 * fill}%`, background: wk ? C.rose : C.cyan, opacity: 0.75}} />
                </div>
                <div style={{...small(36, C.white), marginTop: 10}}>{d}</div>
              </div>
            );
          })}
          <Label t={t} at={K(46, '休日の寝だめ')} x={1250} w={420} y={200} size={34} color={C.cyan}>寝だめ</Label>
          <Stamp t={t} at={K(46, '返せない')} y={680} size={64} rot={-3}>寝だめでは返せない</Stamp>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-23 正解：休日も起きる時間のズレは平日＋1時間以内、代わりに昼寝。昼寝にもルールがある
export const C3Rule: React.FC<P> = ({o}) => {
  const t = useT(o);
  const x = (h: number) => 300 + (h - 5) * 165;
  const win = lin(t, K(48, 'プラス1時間'), K(48, 'プラス1時間') + 0.8);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <Bubble t={t} at={L(47)} until={L(48)} x={560} y={240} text="疲れが溜まった休日や午後は？" size={46} />
        <Label t={t} at={L(48)} y={110} size={40} color={C.cyan}>正解</Label>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(48), L(48) + 0.5)}}>
          <line x1={x(5)} y1={420} x2={x(13)} y2={420} stroke={C.gray} strokeWidth={3} />
          {[6, 7, 12].map((h) => (
            <g key={h}>
              <line x1={x(h)} y1={404} x2={x(h)} y2={436} stroke={C.gray} strokeWidth={3} />
              <text x={x(h)} y={480} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>{h}時</text>
            </g>
          ))}
          <rect x={x(6)} y={380} width={(x(7) - x(6)) * win} height={80} rx={10} fill={C.cyanSoft} stroke={C.cyan} strokeWidth={3} />
          <circle cx={x(6)} cy={420} r={14} fill={C.cyan} />
          <g opacity={lin(t, K(48, '以内'), K(48, '以内') + 0.5)}>
            <circle cx={x(12)} cy={420} r={14} fill={C.rose} />
            <path d={`M${x(12) - 30} 390l60 60M${x(12) + 30} 390l-60 60`} stroke={C.rose} strokeWidth={6} />
          </g>
        </svg>
        <Label t={t} at={K(48, '起きる時間')} x={x(6) - 200} w={400} y={290} size={34} color={C.white}>平日の起床</Label>
        <Label t={t} at={K(48, 'プラス1時間')} x={x(6.5) - 200} w={400} y={510} size={40} color={C.cyan}>＋1時間以内</Label>
        <Rise t={t} at={K(48, '昼寝')} x={1100} w={700} y={560} size={56} color={C.key}>代わりに昼寝</Rise>
        <Label t={t} at={L(49)} y={720} size={42} color={C.white}>ただし、昼寝にも守るべきルールがある</Label>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-24 昼寝のルール：午後3時より前に15〜20分。寝る直前にコーヒーか緑茶（コーヒーナップ）、カフェインは約20分で効く
export const C3Nap: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(51));
  const ring = lin(t, K(50, '15〜20分'), K(50, '15〜20分') + 1.4);
  const cafe = lin(t, K(51, '約20分'), K(52, '目が覚めた'));
  const pop = lin(t, K(52, 'シャキッ'), K(52, 'シャキッ') + 0.5);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <ClockFace cx={460} cy={400} r={170} hour={14 + 0.6 * lin(t, L(50), K(50, '15〜20分'))} col={C.cyan} label="午後3時より前に" k={lin(t, L(50), L(50) + 0.4)} />
            <g opacity={lin(t, K(50, '15〜20分'), K(50, '15〜20分') + 0.3)}>
              <circle cx={1000} cy={400} r={140} fill="none" stroke={C.line} strokeWidth={18} />
              <circle cx={1000} cy={400} r={140} fill="none" stroke={C.cyan} strokeWidth={18} pathLength={1} strokeDasharray={`${0.33 * ring} 1`} transform="rotate(-90 1000 400)" style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
              <text x={1000} y={420} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={54}>15〜20分</text>
            </g>
          </svg>
          <Card t={t} at={K(50, '30分以上')} x={1240} y={220} w={560} h={130} text="30分以上 → 深い眠り" color={C.rose} size={38} />
          <Card t={t} at={K(50, 'ボーッ')} x={1240} y={380} w={560} h={110} text="起きたあと頭がボーッ" color={C.rose} size={34} />
          <Card t={t} at={K(50, '夜の睡眠')} x={1240} y={520} w={560} h={110} text="夜の睡眠を壊す" color={C.rose} size={34} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Ring t={t} at={K(51, 'コーヒーナップ')} x={160} w={700} y={120} size={52}>コーヒーナップ</Ring>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, K(51, 'コーヒー'), K(51, 'コーヒー') + 0.4)}><Pic name="cup" x={260} y={300} s={2.4} col={C.key} /></g>
            <g opacity={lin(t, K(51, 'カフェイン'), K(51, 'カフェイン') + 0.4)}><Pic name="brain" x={1380} y={240} s={2.6} col={pop > 0.5 ? C.cyan : C.gray} /></g>
            <path d="M560 430C800 300 1100 300 1370 380" fill="none" stroke={C.line} strokeWidth={3} strokeDasharray="10 10" opacity={lin(t, K(51, 'カフェイン'), K(51, 'カフェイン') + 0.4)} />
            {cafe > 0 && cafe < 1 && (() => {
              const u = cafe;
              const x = Math.pow(1 - u, 3) * 560 + 3 * Math.pow(1 - u, 2) * u * 800 + 3 * (1 - u) * u * u * 1100 + u * u * u * 1370;
              const y = Math.pow(1 - u, 3) * 430 + 3 * Math.pow(1 - u, 2) * u * 300 + 3 * (1 - u) * u * u * 300 + u * u * u * 380;
              return <circle cx={x} cy={y} r={16} fill={C.key} style={{filter: `drop-shadow(0 0 12px ${C.key})`}} />;
            })()}
            {pop > 0 && Array.from({length: 8}, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <line key={i} x1={1540 + 190 * Math.cos(a)} y1={400 + 190 * Math.sin(a)} x2={1540 + (190 + 50 * pop) * Math.cos(a)} y2={400 + (190 + 50 * pop) * Math.sin(a)} stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />;
            })}
          </svg>
          <Label t={t} at={K(51, '約20分')} x={660} w={600} y={250} size={44} color={C.key}>脳に効くまで 約20分</Label>
          <Label t={t} at={L(52)} x={160} w={700} y={640} size={36} color={C.white}>飲んでから15〜20分、目を閉じる</Label>
          <Zoom t={t} at={K(52, 'シャキッ')} x={1160} w={760} y={680} size={64} color={C.cyan}>シャキッと蘇る</Zoom>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-25 夜中の3時に目が覚めて眠れない。やってはいけないNG行動が2つ
export const C3Night: React.FC<P> = ({o}) => {
  const t = useT(o);
  const blink = Math.floor((t - L(53)) * 1.2) % 2 === 0;
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform="translate(1440,130)" opacity={lin(t, L(53), L(53) + 0.6)}><path d="M48 8a40 40 0 1 0 20 56 32 32 0 1 1-20-56z" {...st(C.cyan, lin(t, L(53), L(53) + 1))} /></g>
          <g opacity={lin(t, L(53) + 0.3, L(53) + 0.9)}><Pic name="bed" x={300} y={260} s={3.4} col={C.gray} d={lin(t, L(53) + 0.3, L(53) + 1.4)} /></g>
        </svg>
        <div style={{position: 'absolute', left: 900, top: 230, padding: '10px 36px', borderRadius: 18, border: `3px solid ${C.rose}`, background: 'rgba(8,8,14,0.9)', fontFamily: F.sans, fontWeight: 900, fontSize: 120, color: C.rose, opacity: lin(t, K(53, '3時'), K(53, '3時') + 0.4), fontVariantNumeric: 'tabular-nums'}}>3{blink ? ':' : ' '}00</div>
        <Bubble t={t} at={K(53, '目が覚めて')} until={L(54)} x={860} y={440} text="夜中の3時に目が覚めて、そのまま眠れない" size={40} />
        <div style={{position: 'absolute', left: 760, top: 560, width: 1100, display: 'flex', justifyContent: 'center', gap: 40, opacity: lin(t, K(54, 'NG行動'), K(54, 'NG行動') + 0.3)}}>
          {[0, 1].map((i) => {
            const e = ease(lin(t, K(54, 'NG行動') + i * 0.3, K(54, 'NG行動') + i * 0.3 + 0.5));
            return <div key={i} style={{width: 220, height: 220, borderRadius: 110, border: `6px solid ${C.rose}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.rose, transform: `scale(${e})`, background: 'rgba(14,12,20,0.85)'}}>NG</div>;
          })}
        </div>
        <Label t={t} at={K(54, '一番')} x={760} w={1100} y={460} size={44} color={C.white}>ここで一番やってはいけない行動</Label>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-26 NG14：目が覚めた瞬間にスマホで時間を確認 → 脳は「朝が来た！」。残り時間を計算するとストレスホルモン
export const C3NgPhone: React.FC<P> = ({o}) => {
  const t = useT(o);
  const glow = lin(t, K(56, '強い光'), K(56, '強い光') + 0.5);
  const p2 = ph(t, L(57));
  const wide = lin(t, K(57, '目が冴え'), K(57, '目が冴え') + 0.6);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <NoHead t={t} at={L(55)} no="NG 14" text="目が覚めた瞬間に、スマホで時間を確認" />
        <div style={{position: 'absolute', left: 300, top: 230, width: 320, height: 560, borderRadius: 40, border: `4px solid ${C.white}`, background: `rgba(255,240,210,${0.08 + 0.5 * glow})`, boxShadow: `0 0 ${120 * glow}px rgba(255,240,210,${0.6 * glow})`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, L(55) + 0.4, L(55) + 0.9)}}>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 96, color: C.bg0, opacity: lin(t, K(55, 'スマホ'), K(55, 'スマホ') + 0.4), fontVariantNumeric: 'tabular-nums'}}>3:30</div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {glow > 0 && Array.from({length: 5}, (_, i) => <line key={i} x1={640} y1={420 + i * 40} x2={640 + 300 * glow} y2={440 + i * 10} stroke="rgba(255,240,210,0.7)" strokeWidth={4} />)}
          <g opacity={lin(t, K(56, '網膜'), K(56, '網膜') + 0.4)} transform="translate(960,330) scale(1.6)">
            <path d={`M14 60c14-${22 + 10 * wide} 30-${32 + 10 * wide} 46-${32 + 10 * wide}s32 ${10 + 10 * wide} 46 ${32 + 10 * wide}c-14 ${22 + 10 * wide}-30 ${32 + 10 * wide}-46 ${32 + 10 * wide}S28 82 14 60z`} {...st(wide > 0.5 ? C.rose : C.cyan)} />
            <circle cx={60} cy={60} r={14 + 4 * wide} fill={wide > 0.5 ? C.rose : C.cyan} />
          </g>
        </svg>
        <Bubble t={t} at={K(56, '朝が来た')} until={L(57)} x={1260} y={300} text="脳「朝が来た！」" color={C.key} size={46} />
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Bubble t={t} at={K(57, 'あと2時間半')} x={1200} y={250} text="あと2時間半しか寝られない…" size={40} />
          <Label t={t} at={K(57, 'ストレスホルモン')} x={1150} w={700} y={420} size={46} color={C.rose}>ストレスホルモンが出る</Label>
          <Typer t={t} at={K(57, '目が冴え')} x={900} w={1000} y={640} size={62} color={C.rose}>完全に目が冴える</Typer>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-27 NG15：眠れないのに布団で目を閉じ続ける → 脳が「布団＝苦しい場所」と学習し、不眠が慢性化
export const C3NgFuton: React.FC<P> = ({o}) => {
  const t = useT(o);
  const link = lin(t, K(59, '布団＝'), K(59, '布団＝') + 1);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <NoHead t={t} at={L(58)} no="NG 15" text="眠れないのに、布団の中で悶々と目を閉じ続ける" size={42} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform={`translate(${Math.sin(t * 2) * 6},0)`} opacity={lin(t, L(58) + 0.3, L(58) + 0.8)}><Pic name="bed" x={200} y={300} s={3} col={C.gray} /></g>
          <line x1={760} y1={560} x2={760 + 300 * link} y2={560} stroke={C.rose} strokeWidth={6} strokeDasharray="4 10" />
        </svg>
        {[0, 1, 2].map((i) => <Bubble key={i} t={t} at={K(59, '寝なきゃ') + i * 0.5} until={K(59, '布団＝')} x={300 + i * 160} y={220 + (i % 2) * 70} text="寝なきゃ" size={34} color={C.rose} />)}
        <Card t={t} at={K(59, '布団＝')} x={1080} y={430} w={720} h={250} text="布団＝苦しい場所・考え事をする場所" color={C.rose} size={36} />
        <Label t={t} at={K(59, '学習')} x={1080} w={720} y={350} size={36} color={C.gray}>脳が学習してしまう</Label>
        <Under t={t} at={K(59, '慢性化')} x={1080} w={720} y={730} size={48} color={C.rose}>不眠が慢性化</Under>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-28 正解の対処法：時計もスマホも見ない → 15〜20分で眠気が戻らなければ布団を出る → 寝酒をやめるとトイレの中途覚醒が減る
export const C3Fix: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(62));
  const p3 = ph(t, L(63));
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Drop t={t} at={L(60)} y={140} size={58} color={C.cyan}>正解の対処法はシンプル</Drop>
          <Card t={t} at={K(61, '時計')} x={460} y={300} w={440} h={300} icon="clock" text="時計" cross={K(61, '絶対')} size={44} />
          <Card t={t} at={K(61, 'スマホ')} x={1020} y={300} w={440} h={300} icon="phone" text="スマホ" cross={K(61, '見ない')} size={44} />
          <Label t={t} at={K(61, '見ない')} y={650} size={50} color={C.white}>絶対に見ない</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
          <ProtocolList mode="timeline" y={200} steps={[
            {label: '15〜20分たっても', sub: '眠気が戻らない', at: K(62, '15〜20分') - o, accent: true},
            {label: '一度布団を出る', at: K(62, '布団を出て') - o},
            {label: '薄暗い部屋で座る', at: K(62, '薄暗い') - o},
            {label: '退屈な本を数ページ', at: K(62, '退屈な本') - o},
            {label: 'まぶたが重くなる', sub: '布団へ戻る', at: K(62, 'まぶた') - o, accent: true},
          ]} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, K(63, 'トイレ'), K(63, 'トイレ') + 0.4)}><Pic name="toilet" x={300} y={250} s={2.4} col={C.gray} /></g>
            <Arrow x1={640} y1={400} x2={820} y2={400} k={lin(t, K(63, '寝酒'), K(63, '寝酒') + 0.5)} color={C.gray} />
          </svg>
          <Card t={t} at={K(63, '寝酒')} x={860} y={250} w={460} h={300} icon="bottle" text="寝酒" cross={K(63, 'やめる')} size={44} />
          <Label t={t} at={K(63, '利尿')} x={860} w={460} y={580} size={32} color={C.gray}>強い利尿作用がある</Label>
          <SideIn t={t} at={K(63, '中途覚醒')} x={1340} w={540} y={360} size={44} color={C.cyan} from="r">中途覚醒が劇的に減る</SideIn>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-29 深い眠りを壊す6つの習慣。16：15時以降のカフェインは深夜1時でも4分の1が脳に残る
export const C3Six: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(65));
  const cur = lin(t, L(65) + 0.6, K(65, '深夜1時') + 0.6);
  const hx = (h: number) => 360 + ((h - 15) / 10) * 1200; // 15時〜翌1時
  const lv = (h: number) => Math.pow(0.5, (h - 15) / 5); // 半分ずつ減る線（1時で4分の1）
  const pts = Array.from({length: 41}, (_, i) => {
    const h = 15 + i * 0.25;
    return [hx(h), 720 - 400 * lv(h)];
  });
  const n = Math.max(1, Math.round(cur * 40));
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(64)} y={200} size={44} color={C.gray}>残りわずか3％の深い眠りを根底から破壊する</Label>
          <div style={{position: 'absolute', top: 320, width: '100%', display: 'flex', justifyContent: 'center', gap: 26}}>
            {[16, 17, 18, 19, 20, 21].map((no, i) => {
              const e = ease(lin(t, L(64) + 0.8 + i * 0.25, L(64) + 1.2 + i * 0.25));
              return <div key={no} style={{width: 180, height: 220, borderRadius: 16, border: `3px solid ${C.rose}`, background: 'rgba(14,12,20,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.white, opacity: e, transform: `rotateY(${(1 - e) * 90}deg)`}}>{no}</div>;
            })}
          </div>
          <Label t={t} at={K(64, '6つ')} y={600} size={60} color={C.rose} serif>6つの習慣</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <HabitIndex t={t} cur={16} at={L(65)} />
          <NoHead t={t} at={L(65)} no="16" text="15時以降のカフェイン" y={110} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <line x1={360} y1={720} x2={1580} y2={720} stroke={C.gray} strokeWidth={3} />
            <path d={pts.slice(0, n + 1).map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join('')} fill="none" stroke={C.key} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />
            {[[15, '午後3時'], [1 + 24, '深夜1時']].map(([h, lb]) => (
              <text key={lb as string} x={hx(h as number)} y={770} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>{lb as string}</text>
            ))}
            <g opacity={lin(t, L(65) + 0.3, L(65) + 0.7)}><Pic name="cup" x={hx(15) - 60} y={180} s={1} col={C.key} /></g>
            <g opacity={lin(t, K(65, '4分の1'), K(65, '4分の1') + 0.4)}>
              <circle cx={hx(25)} cy={720 - 400 * 0.25} r={14} fill={C.rose} />
              <line x1={hx(25)} y1={720 - 100} x2={hx(25)} y2={720} stroke={C.rose} strokeWidth={3} strokeDasharray="6 6" />
            </g>
          </svg>
          <Label t={t} at={K(65, '4分の1')} x={1100} w={760} y={470} size={52} color={C.rose}>4分の1が脳に残る</Label>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};
// ※カーブは「4分の1」を見せるための模式図（目盛りの数字は出さない）

// C3-30 17：寝酒は1杯で寝始め3時間の回復力が約1割、3杯で4分の1が消える。2杯程度からレム睡眠が削られる。「1〜2杯なら大丈夫」が翌日のイライラと疲労臭に
export const C3Alcohol: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(67));
  const p3 = ph(t, L(68));
  const c1 = ease(lin(t, K(66, '約1割'), K(66, '約1割') + 0.8));
  const c3 = ease(lin(t, K(66, '4分の1'), K(66, '4分の1') + 0.8));
  const rem = lin(t, K(67, 'レム睡眠'), K(67, 'レム睡眠') + 1.4);
  const bar = (y: number, lost: number, glasses: number, at: number, lb: string) => (
    <div style={{position: 'absolute', left: 200, top: y, width: 1520, display: 'flex', alignItems: 'center', gap: 30, opacity: lin(t, at, at + 0.4)}}>
      <svg width={300} height={130} viewBox="0 0 300 130">{Array.from({length: glasses}, (_, i) => <Pic key={i} name="beer" x={i * 96} y={6} s={0.95} col={C.key} />)}</svg>
      <div style={{flex: 1, height: 70, borderRadius: 12, border: `2px solid ${C.cyan}`, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${100 - 100 * lost}%`, background: C.cyan, opacity: 0.75}} />
        <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${100 * lost}%`, background: 'repeating-linear-gradient(45deg, rgba(255,59,85,0.5) 0 10px, transparent 10px 20px)'}} />
      </div>
      <div style={{width: 230, fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.rose, whiteSpace: 'nowrap', opacity: lost > 0 ? 1 : 0}}>{lb}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <HabitIndex t={t} cur={17} at={L(66)} />
        <NoHead t={t} at={L(66)} no="17" text="寝る前の飲酒（寝酒）" y={110} />
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Label t={t} at={L(66) + 0.4} y={220} size={36} color={C.gray}>寝始め3時間の回復力</Label>
          {bar(300, 0.1 * c1, 1, L(66) + 0.6, '約1割')}
          {bar(480, 0.25 * c3, 3, L(66) + 1, '4分の1')}
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
          <Label t={t} at={L(67)} y={220} size={38} color={C.cyan}>2025年の大規模分析</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, K(67, '2杯'), K(67, '2杯') + 0.4)}><Pic name="beer" x={240} y={360} s={1.4} col={C.key} /><Pic name="beer" x={400} y={360} s={1.4} col={C.key} /></g>
            {Array.from({length: 5}, (_, i) => {
              const w = 150 * (1 - 0.6 * rem);
              return <rect key={i} x={700 + i * 220} y={420} width={w} height={90} rx={10} fill={C.rose} opacity={0.75 * lin(t, L(67) + 0.3 + i * 0.15, L(67) + 0.6 + i * 0.15)} />;
            })}
          </svg>
          <Label t={t} at={K(67, '感情')} x={680} w={1100} y={540} size={40} color={C.white}>感情を整理するレム睡眠が削られる</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          <Bubble t={t} at={L(68)} x={600} y={280} text="「ビール1〜2杯なら大丈夫」" size={50} cross={K(68, '油断')} />
          <Wipe t={t} at={K(68, '翌日')} y={520} size={60} color={C.rose}>翌日のイライラと疲労臭に直結</Wipe>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-31 18：寝る3時間以内の油っこい夜食。19：布団の中のスマホで眠気ホルモンが1時間半遅れる
export const C3Late: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(70));
  const sh = ease(lin(t, K(70, '1時間半'), K(70, '1時間半') + 1.4));
  const curve = (dx: number) => Array.from({length: 61}, (_, i) => {
    const x = 300 + i * 22;
    const g = Math.exp(-Math.pow((x - 900 - dx) / 230, 2));
    return `${i === 0 ? 'M' : 'L'}${x} ${720 - 360 * g}`;
  }).join('');
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <HabitIndex t={t} cur={18} at={L(69)} />
          <NoHead t={t} at={L(69)} no="18" text="寝る3時間以内の油っこい夜食" y={110} />
          <Card t={t} at={L(69) + 0.5} x={260} y={260} w={620} h={300} icon="plate" text="脂っこい食事" color={C.key} size={44} />
          <Card t={t} at={L(69) + 0.9} x={1040} y={260} w={620} h={300} icon={undefined} text="甘いもの" color={C.key} size={44} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g opacity={lin(t, L(69) + 0.9, L(69) + 1.4)}><Pic name="candy" x={1290} y={290} s={1} col={C.key} /></g>
          </svg>
          <Label t={t} at={K(69, '深い睡眠を減らし')} x={260} w={620} y={600} size={40} color={C.rose}>深い睡眠が減る</Label>
          <Label t={t} at={K(69, '夜中に目が覚める')} x={1040} w={620} y={600} size={40} color={C.rose}>夜中に目が覚める</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <HabitIndex t={t} cur={19} at={L(70)} />
          <NoHead t={t} at={L(70)} no="19" text="布団の中でのスマホ" y={110} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <line x1={300} y1={720} x2={1620} y2={720} stroke={C.gray} strokeWidth={3} />
            <path d={curve(0)} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" opacity={0.5 * lin(t, L(70), L(70) + 0.5)} />
            <path d={curve(330 * sh)} fill="none" stroke={C.cyan} strokeWidth={6} opacity={lin(t, L(70), L(70) + 0.5)} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
            <Arrow x1={900} y1={330} x2={900 + 330 * sh} y2={330} k={sh > 0 ? 1 : 0} color={C.rose} w={6} />
          </svg>
          <div style={{position: 'absolute', left: 300, top: 230, opacity: lin(t, K(70, '光る画面'), K(70, '光る画面') + 0.4)}}><Icon name="phone" size={130} color={C.white} /></div>
          <Label t={t} at={K(70, '眠気ホルモン')} x={1250} w={600} y={400} size={36} color={C.cyan}>眠気ホルモンの分泌</Label>
          <Big t={t} at={K(70, '1時間半')} x={860} y={200} w={700}><span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 64, color: C.rose, whiteSpace: 'nowrap'}}>1時間半 遅れる</span></Big>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-32 20：42℃以上の長風呂はNG。深部体温が下がるときに眠る。正解は寝る1〜2時間前に40℃前後で10分
export const C3Bath: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(72));
  const rise = ease(lin(t, K(71, '42℃'), K(71, '42℃') + 1));
  const fall = lin(t, K(71, '深部体温'), K(71, '眠ります'));
  const th = (x: number, lvl: number, col: string, k: number) => (
    <g opacity={k}>
      <rect x={x} y={200} width={60} height={420} rx={30} fill="rgba(14,12,20,0.7)" stroke={col} strokeWidth={4} />
      <circle cx={x + 30} cy={640} r={50} fill={col} opacity={0.85} />
      <rect x={x + 14} y={200 + 400 * (1 - lvl)} width={32} height={420 - 400 * (1 - lvl)} rx={16} fill={col} opacity={0.85} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <HabitIndex t={t} cur={20} at={L(71)} />
        <NoHead t={t} at={L(71)} no="20" text="熱すぎる長風呂（42℃以上）" y={110} />
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {th(380, 0.4 + 0.5 * rise, C.rose, lin(t, L(71), L(71) + 0.5))}
            <path d={`M800 300C1000 300 1100 ${300 + 300 * fall} 1500 ${300 + 320 * fall}`} fill="none" stroke={C.cyan} strokeWidth={6} opacity={lin(t, K(71, '深部体温'), K(71, '深部体温') + 0.4)} style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />
            <g transform="translate(1500,560)" opacity={lin(t, K(71, '眠ります'), K(71, '眠ります') + 0.5)}><path d="M48 8a40 40 0 1 0 20 56 32 32 0 1 1-20-56z" {...st(C.cyan)} /></g>
          </svg>
          <Big t={t} at={K(71, '42℃')} x={240} y={720} w={340}><span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 70, color: C.rose}}>42℃</span></Big>
          <Label t={t} at={K(71, '深部体温')} x={800} w={760} y={220} size={40} color={C.white}>深部体温が下がるときに眠る</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {th(380, 0.55, C.cyan, lin(t, K(72, '40℃'), K(72, '40℃') + 0.4))}
          </svg>
          <Big t={t} at={K(72, '40℃')} x={240} y={720} w={340}><span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 70, color: C.cyan}}>40℃前後</span></Big>
          <Card t={t} at={K(72, '寝る1〜2時間前')} x={760} y={240} w={900} h={150} text="寝る1〜2時間前" size={50} />
          <Card t={t} at={K(72, '10分')} x={760} y={430} w={900} h={150} text="ぬるめの湯船に10分" size={50} />
          <Ring t={t} at={K(72, '正解')} x={760} w={900} y={630} size={48}>これが正解</Ring>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-33 21：寝る前の喫煙。紙も電子も、ニコチンが覚醒物質になり睡眠の質が落ちるリスクが約4割アップ
export const C3Smoke: React.FC<P> = ({o}) => {
  const t = useT(o);
  const nd = ease(lin(t, K(73, '約4割'), K(73, '約4割') + 1.4));
  const ang = -Math.PI / 2 + Math.PI * (0.35 + 0.4 * nd);
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <HabitIndex t={t} cur={21} at={L(73)} />
        <NoHead t={t} at={L(73)} no="21" text="寝る前の喫煙" y={110} />
        <div style={{position: 'absolute', left: 200, top: 240, width: 520, display: 'flex', gap: 40, justifyContent: 'center'}}>
          {[['cig', '紙タバコ', K(73, '紙タバコ')], ['vape', '電子タバコ', K(73, '電子タバコ')]].map(([ic, lb, at]) => (
            <div key={lb as string} style={{textAlign: 'center', opacity: lin(t, at as number, (at as number) + 0.4)}}>
              <Icon name={ic as string} size={150} color={C.gray} draw={lin(t, at as number, (at as number) + 1)} />
              <div style={small(34, C.white)}>{lb as string}</div>
            </div>
          ))}
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g opacity={lin(t, K(73, 'ニコチン'), K(73, 'ニコチン') + 0.4)} transform={`translate(400,${470 + Math.sin(t * 6) * 4})`}><Pic name="bolt" x={0} y={0} s={1.5} col={C.key} /></g>
          <g opacity={lin(t, K(73, '睡眠の質'), K(73, '睡眠の質') + 0.5)}>
            <path d="M1000 640A340 340 0 0 1 1680 640" fill="none" stroke={C.line} strokeWidth={26} />
            <path d="M1000 640A340 340 0 0 1 1680 640" fill="none" stroke={C.rose} strokeWidth={26} pathLength={1} strokeDasharray={`${0.35 + 0.4 * nd} 1`} opacity={0.8} />
            <line x1={1340} y1={640} x2={1340 + 280 * Math.sin(ang)} y2={640 - 280 * Math.cos(ang)} stroke={C.white} strokeWidth={8} strokeLinecap="round" />
            <circle cx={1340} cy={640} r={16} fill={C.white} />
          </g>
        </svg>
        <Label t={t} at={K(73, 'ニコチン')} x={160} w={600} y={640} size={40} color={C.key}>ニコチン＝強力な覚醒物質</Label>
        <Label t={t} at={K(73, '睡眠の質')} x={1000} w={680} y={200} size={36} color={C.gray}>睡眠の質が落ちるリスク</Label>
        <Big t={t} at={K(73, '約4割')} x={1040} y={670} w={600}><span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white}}>約</span><CountUp to={4} at={K(73, '約4割') - o} dur={1.2} suffix="割 UP" size={110} color={C.rose} /></Big>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-34 朗報：長さより「毎日同じ時間に寝起きする規則正しさ」。今夜から30分早くベッドへ、起きる時間を固定
export const C3Regular: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = ph(t, L(75));
  const p3 = ph(t, L(76));
  const tilt = ease(lin(t, K(75, '規則正しさ'), K(75, '規則正しさ') + 1.4));
  const a = tilt * 0.22;
  return (
    <AbsoluteFill>
      <Cam t={t} o={o}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
          <Bubble t={t} at={K(74, '忙しくて')} x={480} y={300} text="「忙しくて毎日7〜8時間寝るのは無理だ」" size={46} />
          <Stamp t={t} at={K(74, '朗報')} y={520} size={80} color={C.cyan} rot={3}>朗報</Stamp>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
          <Label t={t} at={L(75)} y={110} size={38} color={C.cyan}>大規模研究</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <line x1={960} y1={300} x2={960} y2={700} stroke={C.gray} strokeWidth={6} />
            <path d="M880 700h160" stroke={C.gray} strokeWidth={6} />
            <g transform={`rotate(${(a * 180) / Math.PI} 960 300)`}>
              <line x1={560} y1={300} x2={1360} y2={300} stroke={C.white} strokeWidth={6} />
              <line x1={560} y1={300} x2={560} y2={420} stroke={C.gray} strokeWidth={2} />
              <line x1={1360} y1={300} x2={1360} y2={420} stroke={C.gray} strokeWidth={2} />
            </g>
          </svg>
          {[['長さ', 560, -1, K(75, '長さ'), C.gray], ['規則正しさ', 1360, 1, K(75, '規則正しさ'), C.cyan]].map(([lb, x, s, at, col]) => {
            const dy = (s as number) * Math.sin(a) * 400;
            return <div key={lb as string} style={{position: 'absolute', left: (x as number) - 210, top: 420 + dy, width: 420, height: 130, borderRadius: 16, border: `3px solid ${col as string}`, background: 'rgba(14,12,20,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.white, opacity: lin(t, at as number, (at as number) + 0.4)}}>{lb as string}</div>;
          })}
          <Label t={t} at={K(75, '老化')} y={720} size={40} color={C.white}>毎日同じ時間に寝起き → 老化や病気のリスクを下げる鍵</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          <Typer t={t} at={L(76)} y={130} size={54} color={C.cyan}>まずは今夜から</Typer>
          <Card t={t} at={K(76, '30分早く')} x={260} y={280} w={660} h={300} icon="moon" text="いつもより30分早くベッドに入る" size={40} check={K(76, '起きる') } />
          <Card t={t} at={K(76, '起きる')} x={1000} y={280} w={660} h={300} icon="clock" text="起きる時間を平日も休日も固定" size={40} check={E(76) - 0.6} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C3-35 睡眠は予定の最初に組み込む＝すべてのスタートライン → 第4章へ
export const C3Start: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sl = ease(lin(t, K(78, 'スタートライン'), K(78, 'スタートライン') + 1));
  const next = lin(t, E(78) + 0.2, E(78) + 0.9);
  const slots = ['睡眠', '予定', '予定', '予定'];
  const first = ease(lin(t, K(77, '最初に'), K(77, '最初に') + 1));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - next}}>
        <Cam t={t} o={o}>
          <Label t={t} at={L(77)} y={110} size={40} color={C.gray}>睡眠は、余った時間で取るものではない</Label>
          {slots.map((s, i) => {
            const isS = i === 0;
            const k = lin(t, L(77) + 0.2 + i * 0.2, L(77) + 0.5 + i * 0.2);
            const yy = isS ? 220 + (1 - first) * 330 : 220 + (i - 1) * 110 + first * 110;
            return <div key={i} style={{position: 'absolute', left: 660, top: yy, width: 600, height: 90, borderRadius: 12, border: `3px solid ${isS ? C.cyan : C.line}`, background: isS ? C.cyanSoft : 'rgba(14,12,20,0.7)', display: 'flex', alignItems: 'center', padding: '0 36px', fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: isS ? C.white : C.gray, opacity: isS ? lin(t, L(77), L(77) + 0.4) : k * 0.8}}>{isS ? '睡眠' : ''}</div>;
          })}
          <Label t={t} at={K(77, '最初に')} x={1300} w={520} y={240} size={40} color={C.cyan}>予定の最初に組み込む</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <line x1={960 - 760 * sl} y1={770} x2={960 + 760 * sl} y2={770} stroke={C.cyan} strokeWidth={8} style={{filter: `drop-shadow(0 0 14px ${C.cyan})`}} />
          </svg>
          <Spread t={t} at={K(78, 'すべて')} y={670} size={58} color={C.white}>ここがすべてのスタートライン</Spread>
        </Cam>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: next}}>
        <ChapterTitle no="NEXT ─ CHAPTER 04" title={'土台②「食事と腸内環境」で焦げと錆を止める'} at={E(78) + 0.2 - o} />
      </div>
    </AbsoluteFill>
  );
};

export const CH3_SCENES: Record<string, React.FC<P>> = {
  C3Title, C3Order, C3Reverse, C3Three, C3Chicago, C3Midnight, C3Brake, C3Airway, C3Japan, C3Loop, C3Thin, C3BrainAge, C3Sweden, C3Hormone,
  C3Date, C3Talk, C3Verdict, C3Check, C3Clinic, C3Trash, C3Deep, C3JetLag, C3Monday, C3Rule, C3Nap, C3Night, C3NgPhone, C3NgFuton, C3Fix,
  C3Six, C3Alcohol, C3Late, C3Bath, C3Smoke, C3Regular, C3Start,
};
