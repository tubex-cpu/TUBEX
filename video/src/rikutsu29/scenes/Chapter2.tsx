// 第2章 C2-00〜（出口の科学「臭い」の正体と完全消臭）
// 動きのきっかけは台本の行（L/E）と、行の中の言葉の位置（K）から取る（秒は書かない。音声を作り直しても行と文は変わらない）。
// どの場面も2〜4秒ごとに何かが変わる。強調テロップの出し方は場面ごとに変える（Emph の mode）。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import tl2 from '../../../../episodes/rikutsu-029-body-science/video/part2_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {BodyScanMap, BrainMap, ChapterTitle, CountUp, Silhouette} from '../components/parts';
import {FemaleSil, LineFace} from '../components/face';
import {Label, Waves} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl2 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(2000 + n)];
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

// ---------- ローカル部品 ----------

// 場面の中の切り替え（a で入り、b で抜ける）
const Ph: React.FC<{t: number; a?: number; b?: number; children: React.ReactNode}> = ({t, a, b, children}) => {
  const k = (a === undefined ? 1 : lin(t, a - 0.3, a + 0.3)) * (b === undefined ? 1 : 1 - lin(t, b - 0.3, b + 0.3));
  if (k <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: k}}>{children}</div>;
};

// 強調テロップ：出し方を場面ごとに変える
type EM = 'pop' | 'slide' | 'stamp' | 'box' | 'flip' | 'under' | 'wipe' | 'type' | 'spread' | 'drop' | 'zoom';
const Emph: React.FC<{t: number; at: number; until?: number; text: string; mode: EM; y: number; x?: number; w?: number; size?: number; color?: string; sans?: boolean}> = ({t, at, until, text, mode, y, x = 0, w = 1920, size = 72, color = C.white, sans}) => {
  const out = until !== undefined ? 1 - lin(t, until, until + 0.5) : 1;
  if (t < at - 0.05 || out <= 0) return null;
  const e = ease(lin(t, at, at + 0.7));
  const font: React.CSSProperties = {fontFamily: sans ? F.sans : F.serif, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: 'nowrap', textShadow: '0 0 24px rgba(255,214,150,0.25)'};
  const wrap: React.CSSProperties = {position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: out};
  const chars = Array.from(text);
  let inner: React.ReactNode = text;
  let st: React.CSSProperties = {};
  if (mode === 'pop' || mode === 'drop') {
    inner = chars.map((c, i) => {
      const k = lin(t, at + i * 0.05, at + i * 0.05 + 0.35);
      const tr = mode === 'pop' ? `scale(${k < 1 ? 0.3 + 0.7 * k + 0.25 * Math.sin(Math.PI * k) : 1})` : `translateY(${(1 - ease(k)) * -60}px)`;
      return <span key={i} style={{display: 'inline-block', opacity: k, transform: tr}}>{c}</span>;
    });
  } else if (mode === 'slide') {
    st = {transform: `translateX(${(1 - e) * -140}px)`, clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`};
  } else if (mode === 'stamp') {
    st = {transform: `scale(${1.9 - 0.9 * e}) rotate(-5deg)`, opacity: e, border: `5px solid ${color}`, borderRadius: 14, padding: '6px 28px', display: 'inline-block'};
  } else if (mode === 'flip') {
    st = {transform: `perspective(900px) rotateX(${(1 - e) * 90}deg)`, opacity: lin(t, at, at + 0.3), display: 'inline-block'};
  } else if (mode === 'wipe') {
    st = {clipPath: `inset(${(1 - e) * 100}% 0 0 0)`, transform: `translateY(${(1 - e) * 30}px)`, display: 'inline-block'};
  } else if (mode === 'type') {
    const n = Math.round(chars.length * lin(t, at, at + chars.length * 0.06));
    inner = (
      <>
        {chars.slice(0, n).join('')}
        <span style={{opacity: 0}}>{chars.slice(n).join('')}</span>
      </>
    );
  } else if (mode === 'spread') {
    st = {letterSpacing: 4 + 40 * (1 - e), opacity: e, filter: `blur(${(1 - e) * 6}px)`};
  } else if (mode === 'zoom') {
    st = {transform: `scale(${0.3 + 0.7 * e})`, opacity: e, filter: `blur(${(1 - e) * 8}px)`, display: 'inline-block'};
  } else {
    st = {opacity: e};
  }
  const ul = lin(t, at + 0.3, at + 1.1);
  return (
    <div style={wrap}>
      <div style={{position: 'relative', display: 'inline-block'}}>
        <div style={{...font, ...st}}>{inner}</div>
        {mode === 'under' && <div style={{position: 'absolute', left: 0, bottom: -10, height: 6, width: `${ul * 100}%`, background: color, borderRadius: 3, boxShadow: `0 0 14px ${color}`}} />}
        {mode === 'box' && (
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: -24, top: -12, width: 'calc(100% + 48px)', height: 'calc(100% + 24px)', overflow: 'visible'}}>
            <rect x={0} y={0} width={100} height={100} rx={4} fill="none" stroke={color} strokeWidth={3} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ul} />
          </svg>
        )}
      </div>
    </div>
  );
};

// 線のアイコン（この章で使う形）
const ICO: Record<string, string> = {
  ear: 'M70 18c-22 0-38 16-38 38 0 14 6 22 12 30s6 20 16 22c10 2 16-6 16-14M70 18c18 0 32 14 32 32 0 12-6 20-14 26M58 54c0-8 6-14 13-14s12 6 12 12',
  tshirt: 'M42 18l-28 16 12 24 14-8v56h40V50l14 8 12-24-28-16c-4 10-10 14-18 14s-14-4-18-14z',
  shirt: 'M38 20l-26 18 10 22 14-8v54h48V52l14 8 10-22-26-18M38 20l22 24 22-24M60 44v62M38 20l8 18M82 20l-8 18',
  heart: 'M60 102C20 74 10 50 20 32c10-16 30-16 40 2 10-18 30-18 40-2 10 18 0 42-40 70z',
  pillow: 'M18 42c0-10 8-14 20-12 14 2 30 2 44 0 12-2 20 2 20 12v36c0 10-8 14-20 12-14-2-30-2-44 0-12 2-20-2-20-12z',
  bag: 'M24 36h72l6 72H18zM42 36c0-12 8-20 18-20s18 8 18 20M52 14l-6-8M68 14l6-8',
  tissue: 'M28 46h64v46H28zM44 46c2-16 30-16 32 0',
  tooth: 'M40 16c-16 0-24 14-22 32 2 18 8 26 10 44 1 12 12 12 14 0l6-22h24l6 22c2 12 13 12 14 0 2-18 8-26 10-44 2-18-6-32-22-32-8 0-14 4-20 4s-12-4-20-4z',
  tongue: 'M28 30h64v30c0 26-14 46-32 46S28 86 28 60zM60 38v44',
  drop: 'M60 12C46 40 30 56 30 76a30 30 0 0 0 60 0c0-20-16-36-30-64z',
  cup: 'M24 44h58v32c0 16-12 26-29 26S24 92 24 76zM82 52h10c10 0 10 18 0 18H82M40 34c0-6 6-8 6-16M58 34c0-6 6-8 6-16',
  teacup: 'M28 42h64l-7 54c-1 6-6 10-12 10H47c-6 0-11-4-12-10zM48 32c0-6 6-8 6-16M68 32c0-6 6-8 6-16',
  shoe: 'M12 72c0-16 4-28 10-32l18 8c6 4 14 4 22 2l12 8c18 4 32 10 36 22v10H12zM12 82h98',
  hanger: 'M52 30a8 8 0 1 1 8 8c-2 0-2 4-2 6M58 44L12 74h96z',
  liver: 'M12 52c10-26 52-32 94-24 8 2 8 12 2 18-18 18-40 34-64 40-20 4-40-8-32-34z',
  gut: 'M28 26h64M28 26c-12 0-12 18 0 18h64c12 0 12 18 0 18H28c-12 0-12 18 0 18h64c12 0 12 18 0 18H44',
  lungs: 'M60 12v38M60 50c-6-6-12-6-16 0M60 50c6-6 12-6 16 0M44 38c-18 0-26 24-26 46 0 14 10 20 22 16 8-2 10-10 10-20V44M76 38c18 0 26 24 26 46 0 14-10 20-22 16-8-2-10-10-10-20V44',
  mouth: 'M14 60c16-18 30-22 46-12 16-10 30-6 46 12-16 20-30 28-46 28S30 80 14 60zM14 60h92',
  door: 'M32 12h56v96H32zM76 62a4 4 0 1 0 0.1 0M52 40a6 6 0 1 0 0.1 0M52 48v20M44 56h16M52 68l-6 14M52 68l6 14',
  globe: 'M60 12a48 48 0 1 0 0.1 0M12 60h96M60 12c-22 22-22 74 0 96M60 12c22 22 22 74 0 96M20 34h80M20 86h80',
  basket: 'M14 50h92l-12 56H26zM30 50l14-28M90 50L76 22M42 64v30M60 64v30M78 64v30',
  closet: 'M22 12h76v96H22zM60 12v96M52 60h-6M68 60h6',
  window: 'M22 16h76v88H22zM60 16v88M22 60h76',
  basin: 'M10 50h100l-12 50c-2 6-6 8-12 8H34c-6 0-10-2-12-8z',
  bottleS: 'M50 16h20v14l10 12v62H40V42l10-12z',
  gear: 'M60 36a24 24 0 1 0 0.1 0M60 8v14M60 98v14M8 60h14M98 60h14M23 23l10 10M87 87l10 10M97 23L87 33M33 87L23 97',
  towel: 'M24 24h72v72H24zM24 40h72M24 80h72',
  foam: 'M40 72a16 16 0 1 0 0.1 0M72 54a20 20 0 1 0 0.1 0M66 92a12 12 0 1 0 0.1 0M92 82a10 10 0 1 0 0.1 0M22 98c10-6 30-8 50-4s34 6 44 0',
};
const Ico: React.FC<{name: string; size?: number; color?: string; draw?: number; x?: number; y?: number; opacity?: number; style?: React.CSSProperties}> = ({name, size = 120, color = C.cyan, draw = 1, x, y, opacity = 1, style}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" style={{position: x !== undefined ? 'absolute' : 'relative', left: x, top: y, overflow: 'visible', opacity, ...style}}>
    <path d={ICO[name] ?? ICO.drop} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 6px ${color})`}} />
  </svg>
);

const XMark: React.FC<{k: number; color?: string}> = ({k, color = C.rose}) => {
  if (k <= 0) return null;
  const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1);
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, pointerEvents: 'none', filter: `drop-shadow(0 0 6px ${color})`}}>
      <line x1={12} y1={12} x2={12 + 76 * a} y2={12 + 76 * a} stroke={color} strokeWidth={2.4} vectorEffect="non-scaling-stroke" />
      {b > 0 && <line x1={88} y1={12} x2={88 - 76 * b} y2={12 + 76 * b} stroke={color} strokeWidth={2.4} vectorEffect="non-scaling-stroke" />}
    </svg>
  );
};

const Card: React.FC<{t: number; at: number; until?: number; x: number; y: number; w: number; h?: number; icon?: string; ico?: string; text: string; color?: string; cross?: number; size?: number; sub?: string}> = ({t, at, until, x, y, w, h = 220, icon, ico, text, color = C.cyan, cross, size = 38, sub}) => {
  const k = lin(t, at, at + 0.6) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  if (k <= 0) return null;
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `2px solid ${xk > 0 ? C.rose : color}`, borderRadius: 16, background: 'rgba(14,12,20,0.72)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
      {icon && <Icon name={icon} size={90} color={xk > 0 ? C.gray : color} draw={k} />}
      {ico && <Ico name={ico} size={90} color={xk > 0 ? C.gray : color} draw={k} />}
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, textAlign: 'center', padding: '0 14px', lineHeight: 1.3, whiteSpace: 'pre-line'}}>{text}</div>
      {sub && <div style={{fontFamily: F.sans, fontSize: size * 0.7, color: C.gray, textAlign: 'center', whiteSpace: 'pre-line'}}>{sub}</div>}
      {cross !== undefined && <XMark k={xk} />}
    </div>
  );
};

const Bubble: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string; size?: number; tail?: 'l' | 'r'; cross?: number}> = ({t, at, until, x, y, text, color = C.rose, size = 36, tail = 'l', cross}) => {
  const k = lin(t, at, at + 0.45) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  if (k <= 0) return null;
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, padding: '14px 28px', borderRadius: 28, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.86)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, opacity: k, transform: `scale(${0.88 + 0.12 * k})`, transformOrigin: tail === 'l' ? 'left bottom' : 'right bottom', whiteSpace: 'nowrap'}}>
      {text}
      <div style={{position: 'absolute', bottom: -12, [tail === 'l' ? 'left' : 'right']: 34, width: 20, height: 20, background: 'rgba(14,12,20,0.95)', borderRight: `2px solid ${color}`, borderBottom: `2px solid ${color}`, transform: 'rotate(45deg)'}} />
      {cross !== undefined && <XMark k={xk} />}
    </div>
  );
};

const Chip: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string; size?: number; cross?: number; w?: number}> = ({t, at, until, x, y, text, color = C.cyan, size = 34, cross, w}) => {
  const k = lin(t, at, at + 0.5) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  if (k <= 0) return null;
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: '10px 24px', borderRadius: 40, border: `2px solid ${xk > 0 ? C.rose : color}`, background: 'rgba(14,12,20,0.75)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, textAlign: 'center', whiteSpace: 'nowrap', opacity: k, transform: `translateX(${(1 - k) * 18}px)`}}>
      {text}
      {cross !== undefined && <XMark k={xk} />}
    </div>
  );
};

// 臭いの線（ゆらゆら立ち上る）
const Odor: React.FC<{t: number; at: number; x: number; y: number; n?: number; h?: number; color?: string; k?: number; spread?: number}> = ({t, at, x, y, n = 3, h = 140, color = C.rose, k = 1, spread = 36}) => {
  if (t < at) return null;
  return (
    <g opacity={lin(t, at, at + 0.6) * k}>
      {Array.from({length: n}, (_, i) => {
        const u = ((t - at) * 0.5 + i / n) % 1;
        const x0 = x + (i - (n - 1) / 2) * spread;
        const y0 = y - u * h * 0.5;
        const sw = 10 + 6 * Math.sin(t * 2 + i);
        return <path key={i} d={`M${x0} ${y0}c${sw} -${h * 0.17} -${sw} -${h * 0.33} 0 -${h * 0.5}`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" opacity={(1 - u) * 0.9} style={{filter: `drop-shadow(0 0 6px ${color})`}} />;
      })}
    </g>
  );
};

// 横顔（左向き）。400×420 の座標
const HEAD_PT: Record<string, [number, number]> = {後頭部: [342, 140], 耳の後ろ: [286, 206], うなじ: [322, 292], 首の後ろ: [306, 344]};
const Profile: React.FC<{t: number; x: number; y: number; scale?: number; color?: string; draw?: number; marks?: {part: string; at: number; label?: string; color?: string}[]}> = ({t, x, y, scale = 1, color = C.cyan, draw = 1, marks = []}) => {
  const st = {fill: 'none', stroke: color, strokeWidth: 4 / scale, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d="M250 50C160 40 92 96 88 176L60 228c-4 8 0 14 8 15l22 4v34c0 18 12 28 30 28h26l4 70M250 50c64 6 104 62 100 134-2 44-22 76-50 96l2 96" {...st} style={{filter: `drop-shadow(0 0 8px ${color})`}} />
      <path d="M232 168c12-14 36-10 38 8 2 16-8 26-20 30-6 2-10 8-10 14" {...st} opacity={0.8} />
      {marks.map((m, i) => {
        const p = HEAD_PT[m.part];
        const k = lin(t, m.at, m.at + 0.6);
        const col = m.color ?? C.rose;
        const pulse = 1 + 0.15 * Math.sin(t * 3 + i);
        return (
          <g key={m.part} opacity={k}>
            <circle cx={p[0]} cy={p[1]} r={20 * pulse} fill={C.roseSoft} stroke={col} strokeWidth={3 / scale} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
            {m.label && (
              <>
                <line x1={p[0] + 20} y1={p[1]} x2={p[0] + 20 + 90 * k} y2={p[1]} stroke={col} strokeWidth={2 / scale} />
                <text x={p[0] + 120} y={p[1] + 11} fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32 / scale}>{m.label}</text>
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

// 丸いタイマー（量は輪の長さで見せる）
const Ring: React.FC<{t: number; at: number; dur: number; cx: number; cy: number; r?: number; color?: string; children?: React.ReactNode; reverse?: boolean}> = ({t, at, dur, cx, cy, r = 90, color = C.cyan, children, reverse}) => {
  const k = lin(t, at - 0.4, at + 0.2);
  const u = lin(t, at, at + dur);
  const v = reverse ? 1 - u : u;
  return (
    <div style={{position: 'absolute', left: cx - r - 10, top: cy - r - 10, width: 2 * r + 20, height: 2 * r + 20, opacity: k}}>
      <svg width={2 * r + 20} height={2 * r + 20} style={{position: 'absolute'}}>
        <circle cx={r + 10} cy={r + 10} r={r} fill="none" stroke={C.line} strokeWidth={8} />
        <circle cx={r + 10} cy={r + 10} r={r} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} transform={`rotate(-90 ${r + 10} ${r + 10})`} style={{filter: `drop-shadow(0 0 8px ${color})`}} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
    </div>
  );
};

// 割合のドーナツ
const Donut: React.FC<{cx: number; cy: number; r: number; segs: {v: number; color: string; k: number}[]; w?: number}> = ({cx, cy, r, segs, w = 34}) => {
  let acc = 0;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.line} strokeWidth={w} />
      {segs.map((s, i) => {
        const a0 = acc;
        acc += s.v;
        return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth={w} pathLength={1} strokeDasharray={`${s.v * s.k} ${1 - s.v * s.k}`} strokeDashoffset={-a0} transform={`rotate(-90 ${cx} ${cy})`} style={{filter: `drop-shadow(0 0 10px ${s.color})`}} />;
      })}
    </g>
  );
};

// 温度計
const Thermo: React.FC<{x: number; y: number; h?: number; v: number; color?: string}> = ({x, y, h = 360, v, color = C.rose}) => (
  <svg width={120} height={h + 100} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    <rect x={40} y={0} width={40} height={h} rx={20} fill="none" stroke={C.white} strokeWidth={3} opacity={0.8} />
    <rect x={50} y={h - 20 - (h - 40) * v} width={20} height={20 + (h - 40) * v} rx={10} fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
    <circle cx={60} cy={h + 30} r={38} fill={color} stroke={C.white} strokeWidth={3} style={{filter: `drop-shadow(0 0 12px ${color})`}} />
  </svg>
);

// 細菌（カプセル形）
const Germ: React.FC<{x: number; y: number; s?: number; k: number; t: number; i: number}> = ({x, y, s = 1, k, t, i}) => {
  const wob = Math.sin(t * 3 + i) * 6;
  return <rect x={x - 14 * s + wob} y={y - 7 * s} width={28 * s} height={14 * s} rx={7 * s} fill="none" stroke={C.rose} strokeWidth={3} opacity={k} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} style={{filter: `drop-shadow(0 0 6px ${C.rose})`}} />;
};

// 章の後半で使う進み具合（番号はナレーションどおり）
const Steps: React.FC<{t: number; items: [string, string][]; active: number; y?: number; at: number}> = ({t, items, active, y = 176, at}) => {
  const k = lin(t, at, at + 0.5);
  return (
    <div style={{position: 'absolute', top: y, left: 0, width: 1920, display: 'flex', justifyContent: 'center', gap: 22, opacity: k}}>
      {items.map(([no, lb], i) => {
        const on = i === active;
        const done = i < active;
        return (
          <div key={no} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 22px', borderRadius: 30, border: `2px solid ${on ? C.key : done ? C.cyan : C.line}`, background: on ? 'rgba(255,122,46,0.14)' : 'rgba(14,12,20,0.6)', fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: on ? C.white : C.gray}}>
            <span style={{color: on ? C.key : done ? C.cyan : C.gray, fontWeight: 900}}>{no}</span>
            {lb}
          </div>
        );
      })}
    </div>
  );
};
const RULES: [string, string][] = [['6', '枕'], ['7', 'シャツの襟元'], ['8', 'ジャケット・コート'], ['9', '靴']];
const RESETS: [string, string][] = [['10', '口をゆすぐ'], ['11', '緑茶'], ['12', '汗拭きシート'], ['13', '鼻呼吸']];

// ---------- 場面 ----------

// C2-00 章の見出し
export const C2Title: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill>
      <ChapterTitle no="CHAPTER 02" title={'出口の科学「臭い」の正体と完全消臭'} at={0.4} />
      <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center'}}>
        <Icon name="nose" size={150} color={C.rose} draw={lin(t, 1.8, 3.6)} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}><Odor t={t} at={3.2} x={1060} y={330} n={3} h={120} /></svg>
    </AbsoluteFill>
  );
};

// C2-01 視覚・聴覚は「理性のフィルター」を通る。嗅覚だけが飛び越える
export const C2Filter: React.FC<P> = ({o}) => {
  const t = useT(o);
  const flow = (at: number, y0: number, i: number) => {
    if (t < at) return null;
    const u = ((t - at) * 0.35 + i * 0.33) % 1;
    // フィルターの手前で遅くなる
    const x = u < 0.4 ? 380 + (u / 0.4) * 460 : u < 0.7 ? 840 + ((u - 0.4) / 0.3) * 120 : 960 + ((u - 0.7) / 0.3) * 420;
    const y = y0 + (390 - y0) * lin(u, 0.7, 1);
    return <circle key={i + y0} cx={x} cy={y} r={9} fill={C.cyan} opacity={0.85} style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />;
  };
  const jump = lin(t, K(3, '飛び越える'), K(3, '飛び越える') + 1.4);
  const fadeBubbles = L(3) - 0.2;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 200, top: 200, opacity: lin(t, L(1), L(1) + 0.5)}}>
        <Icon name="eye" size={150} color={C.cyan} draw={lin(t, L(1), L(1) + 1)} />
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, textAlign: 'center'}}>視覚</div>
      </div>
      <div style={{position: 'absolute', left: 200, top: 420, opacity: lin(t, K(1, '聴覚'), K(1, '聴覚') + 0.5)}}>
        <Ico name="ear" size={150} color={C.cyan} draw={lin(t, K(1, '聴覚'), K(1, '聴覚') + 1)} />
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, textAlign: 'center'}}>聴覚</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, K(1, '理性'), K(1, '理性') + 0.6)}>
          {Array.from({length: 9}, (_, i) => <line key={i} x1={860 + (i % 3) * 30} y1={190} x2={860 + (i % 3) * 30} y2={650} stroke={C.gray} strokeWidth={2} opacity={0.5} />)}
          {Array.from({length: 12}, (_, i) => <line key={'h' + i} x1={850} y1={190 + i * 40} x2={940} y2={190 + i * 40} stroke={C.gray} strokeWidth={2} opacity={0.5} />)}
          <rect x={846} y={186} width={98} height={468} rx={10} fill="none" stroke={C.cyan} strokeWidth={3} />
        </g>
        {[0, 1, 2].map((i) => flow(L(1) + 0.8, 270, i))}
        {[0, 1, 2].map((i) => flow(K(1, '聴覚') + 0.6, 490, i))}
        {/* 嗅覚のルート：フィルターの上を飛び越える */}
        <path d="M380 700C600 700 700 80 900 80S1300 300 1400 380" fill="none" stroke={C.rose} strokeWidth={5} strokeDasharray="14 10" pathLength={1} strokeDashoffset={0} opacity={jump > 0 ? 1 : 0} style={{clipPath: `inset(0 ${(1 - jump) * 100}% 0 0)`, filter: `drop-shadow(0 0 8px ${C.rose})`}} />
      </svg>
      <Label t={t} at={K(1, '理性')} x={700} w={340} y={668} size={30} color={C.cyan}>理性のフィルター</Label>
      <BrainMap lit={[]} x={1330} y={240} scale={0.42} />
      <Label t={t} at={L(1) + 1} x={1330} w={378} y={520} size={30} color={C.gray}>脳</Label>
      <Bubble t={t} at={K(2, '清潔感')} until={fadeBubbles} x={1060} y={580} text="あ、清潔感があるな" color={C.cyan} size={32} />
      <Bubble t={t} at={K(2, '落ち着いて')} until={fadeBubbles} x={1060} y={680} text="落ち着いていて良さそうだな" color={C.cyan} size={32} />
      <Label t={t} at={K(2, '理性で評価')} until={fadeBubbles} x={80} w={700} y={680} size={40} color={C.cyan}>理性で評価</Label>
      <div style={{position: 'absolute', left: 240, top: 640, opacity: lin(t, L(3), L(3) + 0.5)}}>
        <Icon name="nose" size={120} color={C.rose} draw={lin(t, L(3), L(3) + 1)} />
      </div>
      <Label t={t} at={K(3, 'たった一つ')} until={L(4) - 0.2} x={1060} w={760} y={640} size={40} color={C.gray}>五感の中で、たった一つだけ</Label>
      <Emph t={t} at={L(4)} text="嗅覚" mode="pop" x={1060} w={760} y={600} size={130} color={C.rose} />
    </AbsoluteFill>
  );
};

// C2-02 臭いは扁桃体と海馬に直撃。本能に届くまで0.2秒
export const C2Route: React.FC<P> = ({o}) => {
  const t = useT(o);
  const path = lin(t, K(5, 'ダイレクト'), K(5, 'ダイレクト') + 1.2);
  const pulseOn = t > L(6);
  const pu = pulseOn ? ((t - L(6)) * 1.4) % 1 : 0;
  // 鼻(260,560) → 扁桃体（BrainMap の 470,400 を 0.85 倍して x=640,y=140 に置く）
  const ax = 640 + 470 * 0.85, ay = 140 + 400 * 0.85;
  const d = `M300 560C500 560 ${ax - 220} ${ay + 80} ${ax} ${ay}`;
  return (
    <AbsoluteFill>
      <BrainMap lit={[]} x={640} y={140} scale={0.85} />
      <div style={{position: 'absolute', left: 150, top: 470}}>
        <Icon name="nose" size={150} color={C.rose} draw={lin(t, L(5), L(5) + 1)} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={d} fill="none" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - path} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
        {([['扁桃体', ax, ay, 22, 300], ['海馬', 640 + 520 * 0.85, 140 + 410 * 0.85, 28, 520]] as [string, number, number, number, number][]).map(([w, x, y, r, ly], i) => {
          const at = K(5, w);
          const k = lin(t, at, at + 0.6);
          const pulse = 1 + 0.15 * Math.sin(t * 3 + i);
          return (
            <g key={w} opacity={k}>
              <circle cx={x} cy={y} r={r * pulse} fill={C.roseSoft} stroke={C.rose} strokeWidth={3} style={{filter: `drop-shadow(0 0 12px ${C.rose})`}} />
              <path d={`M${x + r} ${y}L${x + r + (1390 - x - r) * k} ${y + (ly - y) * k}`} stroke={C.rose} strokeWidth={2} fill="none" />
            </g>
          );
        })}
        {pulseOn && <circle r={16} fill={C.white} style={{offsetPath: `path('${d}')`, offsetDistance: `${pu * 100}%`, filter: `drop-shadow(0 0 14px ${C.rose})`} as React.CSSProperties} />}
      </svg>
      <Label t={t} at={L(5)} y={100} size={40} color={C.gray}>鼻から入った臭いは、脳の奥深くへダイレクトに</Label>
      <div style={{position: 'absolute', left: 1400, top: 250, width: 440, opacity: lin(t, K(5, '快・不快'), K(5, '快・不快') + 0.5)}}>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.rose}}>扁桃体</div>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: C.white, lineHeight: 1.4, whiteSpace: 'pre-line'}}>{'快・不快や危険を一瞬で判断する\n本能の中枢'}</div>
      </div>
      <div style={{position: 'absolute', left: 1400, top: 470, width: 440, opacity: lin(t, K(5, '記憶を'), K(5, '記憶を') + 0.5)}}>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.rose}}>海馬</div>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: C.white, lineHeight: 1.4}}>記憶を司る場所</div>
      </div>
      <div style={{position: 'absolute', left: 80, top: 690, width: 700, textAlign: 'center', opacity: lin(t, K(6, '0.2秒') - 0.4, K(6, '0.2秒'))}}>
        <span style={{fontFamily: F.sans, fontSize: 38, color: C.gray}}>本能に届くまで わずか </span>
        <CountUp to={0.2} decimals={1} at={K(6, '0.2秒') - o} dur={0.9} suffix="秒" size={120} color={C.rose} />
      </div>
    </AbsoluteFill>
  );
};

// C2-03 顔を見て「素敵な人かも」と思うより先に、本能は判定を終えている
export const C2Race: React.FC<P> = ({o}) => {
  const t = useT(o);
  const a0 = L(7) + 0.6;
  const fast = ease(lin(t, a0, K(7, '本能は') + 1.2));
  const slow = 0.62 * lin(t, a0, E(7));
  const done = K(7, '判定を終えて');
  const lane = (y: number, u: number, col: string) => (
    <g>
      <line x1={420} y1={y} x2={1560} y2={y} stroke={C.line} strokeWidth={4} />
      <line x1={420} y1={y} x2={420 + 1140 * u} y2={y} stroke={col} strokeWidth={6} style={{filter: `drop-shadow(0 0 8px ${col})`}} />
      <circle cx={420 + 1140 * u} cy={y} r={18} fill={col} style={{filter: `drop-shadow(0 0 12px ${col})`}} />
      <line x1={1560} y1={y - 40} x2={1560} y2={y + 40} stroke={C.white} strokeWidth={3} opacity={0.6} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Label t={t} at={L(7)} y={110} size={40} color={C.gray}>あなたが待ち合わせ場所に現れた瞬間</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(7), L(7) + 0.5)}}>
        {lane(300, fast, C.rose)}
        {lane(500, slow, C.cyan)}
      </svg>
      <div style={{position: 'absolute', left: 150, top: 240, display: 'flex', alignItems: 'center', gap: 14, opacity: lin(t, L(7), L(7) + 0.5)}}>
        <Icon name="nose" size={100} color={C.rose} />
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white}}>臭い</span>
      </div>
      <div style={{position: 'absolute', left: 150, top: 440, display: 'flex', alignItems: 'center', gap: 14, opacity: lin(t, L(7), L(7) + 0.5)}}>
        <Icon name="eye" size={100} color={C.cyan} />
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white}}>顔</span>
      </div>
      <Label t={t} at={K(7, '判定を終えて')} x={1420} w={300} y={200} size={34} color={C.rose}>判定完了</Label>
      <Bubble t={t} at={K(7, '素敵な人かも')} x={420 + 1140 * slow - 60} y={390} text="素敵な人かも" color={C.cyan} size={30} />
      <Card t={t} at={K(7, '近づきたい')} x={520} y={620} w={400} h={140} text="近づきたい" color={C.cyan} size={44} cross={done} />
      <Card t={t} at={K(7, '距離を取りたい')} x={1000} y={620} w={400} h={140} text="距離を取りたい" color={done < t ? C.rose : C.gray} size={44} />
    </AbsoluteFill>
  );
};

// C2-04 不快な匂いは顔とセットで記憶に焼き付く。後から上書きできない
export const C2Memory: React.FC<P> = ({o}) => {
  const t = useT(o);
  const join = lin(t, K(8, '顔とセット'), K(8, '顔とセット') + 1);
  const p2 = L(9);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <LineFace t={t} x={140} y={160} scale={0.95} draw={lin(t, o, o + 1.2)} />
        <Odor t={t} at={L(8) + 0.4} x={560} y={520} n={4} h={200} />
      </svg>
      <Label t={t} at={K(8, '海馬に直結')} until={L(9) - 0.3} x={700} w={1060} y={110} size={38} color={C.gray}>海馬に直結しているから</Label>
      <Ph t={t} b={p2}>
        <div style={{position: 'absolute', left: 820 + 200 * join, top: 200, opacity: lin(t, K(8, '顔'), K(8, '顔') + 0.4)}}>
          <Chip t={t} at={K(8, 'あなたの顔')} x={0} y={0} text="あなたの顔" color={C.cyan} />
        </div>
        <div style={{position: 'absolute', left: 1460 - 200 * join, top: 200}}>
          <Chip t={t} at={K(8, '不快な匂い') + 0.2} x={0} y={0} text="不快な匂い" color={C.rose} />
        </div>
      </Ph>
      <div style={{position: 'absolute', left: 800, top: 320, width: 900, height: 280, borderRadius: 20, border: `2px solid ${C.rose}`, background: 'rgba(255,59,85,0.08)', opacity: lin(t, K(8, '嫌悪'), K(8, '嫌悪') + 0.5)}} />
      <Emph t={t} at={K(8, '焼き付き')} text="嫌悪の記憶" mode="stamp" x={800} w={900} y={400} size={76} color={C.rose} />
      <Ph t={t} a={p2}>
        <Card t={t} at={K(9, '面白い話')} x={820} y={170} w={400} h={120} text="面白い話" size={38} cross={K(9, '上書き')} />
        <Card t={t} at={K(9, '高級な店')} x={1280} y={170} w={400} h={120} text="高級な店" size={38} cross={K(9, '上書き') + 0.3} />
        <Emph t={t} at={K(9, '上書き')} text="上書きできない" mode="under" x={800} w={900} y={660} size={56} color={C.white} />
      </Ph>
    </AbsoluteFill>
  );
};

// C2-05 ベルン大学の「Tシャツ実験」：臭いはマナーではなく、健康を見抜くセンサー
export const C2Tshirt: React.FC<P> = ({o}) => {
  const t = useT(o);
  const scan = lin(t, K(10, 'Tシャツ実験') + 0.5, K(10, 'Tシャツ実験') + 3.5);
  const p2 = L(11) - 0.1;
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(10) + 0.3} text="スイス・ベルン大学「Tシャツ実験」" mode="slide" y={100} size={48} color={C.cyan} sans />
      {[0, 1, 2, 3].map((i) => (
        <Ico key={i} name="tshirt" size={190} x={330 + i * 330} y={200} color={Math.abs(scan * 4 - i - 0.5) < 0.6 ? C.rose : C.cyan} draw={lin(t, L(10) + 0.4 + i * 0.3, L(10) + 1.4 + i * 0.3)} />
      ))}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={330 + scan * 1320} y1={190} x2={330 + scan * 1320} y2={410} stroke={C.rose} strokeWidth={3} opacity={scan > 0 && scan < 1 ? 0.9 : 0} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
      </svg>
      <Ph t={t} b={p2}>
        <Card t={t} at={K(10, '単なるマナー')} x={660} y={480} w={600} h={150} text="臭い＝単なるマナー" size={42} color={C.gray} cross={K(10, 'ではありません')} />
      </Ph>
      <Ph t={t} a={p2}>
        <div style={{position: 'absolute', left: 520, top: 450, width: 880}}>
          {['この男は今、健康か', '体の中で炎症や酸化が進んでいないか'].map((s, i) => {
            const at = i === 0 ? K(11, '健康か') - 0.6 : K(11, '炎症');
            const k = lin(t, at, at + 0.5);
            const ok = lin(t, at + 0.8, at + 1.2);
            return (
              <div key={s} style={{display: 'flex', alignItems: 'center', gap: 22, margin: '16px 0', opacity: k}}>
                <svg width={52} height={52}>
                  <circle cx={26} cy={26} r={22} fill="none" stroke={C.cyan} strokeWidth={3} />
                  <circle cx={26} cy={26} r={22 * ok} fill={C.cyanSoft} />
                </svg>
                <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{s}</div>
              </div>
            );
          })}
        </div>
        <Emph t={t} at={K(11, '高性能')} text="見抜く高性能なセンサー" mode="box" y={690} size={54} color={C.cyan} />
      </Ph>
    </AbsoluteFill>
  );
};

// C2-06 2026年の実験：微量の体臭で、魅力を感じる匂いほど心拍数が上がる
export const C2Heart: React.FC<P> = ({o}) => {
  const t = useT(o);
  const a = K(12, '心拍数'), b = a + 2.5;
  // 心拍の位相（速さが上がっても線が飛ばないよう積分する）
  const tt = t - o;
  const extra = t < a ? 0 : t < b ? (t - a) * (t - a) / (2 * (b - a)) : (b - a) / 2 + (t - b);
  const phase = tt * 1.0 + extra * 0.9;
  const beat = phase % 1;
  const sc = 1 + 0.16 * Math.exp(-beat * 9);
  const pts: string[] = [];
  for (let x = 0; x <= 900; x += 6) {
    const p = ((x / 220 - phase) % 1 + 1) % 1;
    const yv = p < 0.06 ? -p * 300 : p < 0.1 ? -18 + (p - 0.06) * 3600 : p < 0.14 ? 126 - (p - 0.1) * 3600 : 0;
    pts.push(`${860 + x},${430 + Math.max(-130, Math.min(120, yv))}`);
  }
  const drift = lin(t, K(12, '微量'), K(12, '微量') + 0.6);
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(12)} text="2026年の最新実験" mode="type" y={100} size={46} color={C.cyan} sans />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 10}, (_, i) => {
          const u = ((t - o) * 0.25 + i / 10) % 1;
          return <circle key={i} cx={160 + u * 380} cy={420 + Math.sin(u * 8 + i) * 60} r={4} fill={C.gold} opacity={drift * (1 - u) * 0.8} />;
        })}
        <polyline points={pts.join(' ')} fill="none" stroke={C.rose} strokeWidth={4} opacity={lin(t, L(12) + 0.5, L(12) + 1.2)} style={{filter: `drop-shadow(0 0 8px ${C.rose})`}} />
      </svg>
      <div style={{position: 'absolute', left: 500, top: 330, opacity: lin(t, L(12) + 0.5, L(12) + 1)}}>
        <Icon name="nose" size={180} color={C.gold} />
      </div>
      <Label t={t} at={K(12, '意識できない')} x={80} w={640} y={560} size={34} color={C.gray}>意識できないほど微量の自然な体臭</Label>
      <div style={{position: 'absolute', left: 1590, top: 160, width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, K(12, '魅力'), K(12, '魅力') + 0.5)}}>
        <Ico name="heart" size={150} color={C.rose} style={{transform: `scale(${sc})`}} />
      </div>
      <Label t={t} at={K(12, '魅力')} x={860} w={700} y={200} size={38} color={C.white}>魅力を感じる匂いほど</Label>
      <Label t={t} at={a} x={860} w={700} y={590} size={50} color={C.rose}>心拍数が上がる ↑</Label>
      <Emph t={t} at={K(13, '心臓の鼓動')} text="気づかないレベルで、心臓の鼓動まで動かす" mode="drop" y={720} size={50} color={C.white} />
    </AbsoluteFill>
  );
};

// C2-07 女性のシャッターが下りる「魔の3大接近シーン」
export const C2Shutter: React.FC<P> = ({o}) => {
  const t = useT(o);
  const down = ease(lin(t, K(14, 'シャッター'), K(14, 'シャッター') + 1.6));
  const slat = 14;
  return (
    <AbsoluteFill>
      <Label t={t} at={L(14)} y={100} size={42} color={C.gray}>実際にどんな場面で、女性のシャッターが下りるのか</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(14), L(14) + 0.5)}}>
        <rect x={560} y={180} width={800} height={440} fill="none" stroke={C.gray} strokeWidth={3} />
        <rect x={540} y={166} width={840} height={24} fill={C.dim} stroke={C.gray} strokeWidth={2} />
        {Array.from({length: slat}, (_, i) => {
          const yy = 190 + (430 / slat) * i;
          const vis = 190 + 430 * down;
          return yy < vis ? <rect key={i} x={566} y={yy} width={788} height={430 / slat - 4} fill="rgba(40,36,48,0.92)" stroke={C.gray} strokeWidth={1.5} /> : null;
        })}
      </svg>
      <Emph t={t} at={K(15, '魔の3大')} text="魔の3大接近シーン" mode="zoom" y={355} size={78} color={C.rose} />
      {[['1', 'カウンター・エレベーター'], ['2', '暖かい店内・車内'], ['3', '待ち合わせ直後の第一声']].map(([n, s], i) => {
        const at = K(15, '一発アウト') + i * 0.5;
        const k = lin(t, at, at + 0.5);
        return (
          <div key={n} style={{position: 'absolute', left: 170 + i * 560, top: 680, width: 520, display: 'flex', alignItems: 'center', gap: 16, opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
            <div style={{width: 64, height: 64, borderRadius: 32, border: `3px solid ${C.rose}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: C.white}}>{n}</div>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.white, whiteSpace: 'nowrap'}}>{s}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 上から見た頭（鼻の向きで向きを示す）
const TopHead: React.FC<{x: number; y: number; dir: number; color: string; female?: boolean}> = ({x, y, dir, color, female}) => (
  <g transform={`translate(${x},${y}) rotate(${dir})`}>
    <ellipse cx={0} cy={18} rx={120} ry={44} fill="rgba(14,12,20,0.8)" stroke={color} strokeWidth={3} opacity={0.7} />
    <circle cx={0} cy={0} r={62} fill="rgba(14,12,20,0.9)" stroke={color} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
    {female && <path d="M-60 10c-10 30 0 50 10 60M60 10c10 30 0 50-10 60" fill="none" stroke={color} strokeWidth={3} />}
    <path d="M-14 -58L0 -84L14 -58" fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// C2-08 シーン1：カウンター席やエレベーターの横並び
export const C2Counter: React.FC<P> = ({o}) => {
  const t = useT(o);
  const side = ease(lin(t, K(17, '横並び') - 0.4, K(17, '横並び') + 1.2));
  const back = lin(t, K(18, '体を引いた'), K(18, '体を引いた') + 1);
  const wx = 840 + (190 + 60 * back) * side;
  const wy = 250 + (540 - 250) * side;
  const wdir = 180 * (1 - side);
  const breath = 1 - 0.7 * lin(t, K(18, '息を浅く'), K(18, '息を浅く') + 0.8);
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(16)} text="SCENE 1　カウンター席やエレベーターの横並び" mode="slide" y={100} size={44} color={C.rose} sans />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={1 - side}>
          <rect x={700} y={370} width={280} height={70} rx={10} fill="none" stroke={C.gray} strokeWidth={3} />
          <line x1={1010} y1={260} x2={1010} y2={550} stroke={C.cyan} strokeWidth={2} strokeDasharray="8 8" />
          <text x={1030} y={415} fill={C.cyan} fontFamily={F.sans} fontWeight={700} fontSize={32}>正面：距離がある</text>
        </g>
        <g opacity={side}>
          <rect x={560} y={330} width={760} height={56} rx={12} fill="none" stroke={C.gray} strokeWidth={3} />
          <text x={940} y={368} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontSize={28}>カウンター</text>
        </g>
        <TopHead x={840} y={560} dir={0} color={C.cyan} />
        <TopHead x={wx} y={wy} dir={wdir} color={C.rose} female />
        {side > 0.9 && <Waves t={t} at={K(17, '後頭部')} cx={890} cy={590} r={150} />}
        {[['後頭部', 840, 622, K(17, '後頭部')], ['耳の後ろ', 900, 576, K(17, '耳の後ろ')], ['首の後ろ', 840, 660, K(17, '首の後ろ')]].map(([lb, x, y, at], i) => {
          const k = lin(t, at as number, (at as number) + 0.5);
          return (
            <g key={lb as string} opacity={k}>
              <circle cx={x as number} cy={y as number} r={12} fill={C.rose} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
              <line x1={x as number} y1={y as number} x2={600} y2={560 + i * 70} stroke={C.rose} strokeWidth={2} />
              <text x={584} y={572 + i * 70} textAnchor="end" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>{lb as string}</text>
            </g>
          );
        })}
        <g opacity={back}>
          <line x1={1030} y1={700} x2={wx} y2={700} stroke={C.key} strokeWidth={3} />
          <text x={(1030 + wx) / 2} y={750} textAnchor="middle" fill={C.key} fontFamily={F.sans} fontWeight={700} fontSize={30}>数センチ</text>
        </g>
        {t > K(18, '息を浅く') && [0, 1, 2].map((i) => {
          const u = ((t * 1.2) + i / 3) % 1;
          return <path key={i} d={`M${wx + 20} ${wy - 90 - u * 40 * breath}q10 -10 0 -20`} fill="none" stroke={C.white} strokeWidth={3} opacity={(1 - u) * breath} />;
        })}
      </svg>
      <Label t={t} at={K(17, '鼻の真横')} x={1260} w={600} y={460} size={36} color={C.white}>女性の鼻の真横</Label>
      <Emph t={t} at={K(18, 'すでにアウト')} text="すでにアウト" mode="stamp" x={1260} w={600} y={600} size={60} color={C.rose} />
    </AbsoluteFill>
  );
};

// C2-09 シーン2：暖かい店内や車内に入った瞬間
export const C2Heat: React.FC<P> = ({o}) => {
  const t = useT(o);
  const heat = lin(t, K(20, '体温が上がった') - 0.5, K(20, '体温が上がった') + 1.5);
  const p2 = L(21) - 0.2;
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(19)} text="SCENE 2　暖かい店内や車内に入った瞬間" mode="wipe" y={100} size={44} color={C.rose} sans />
      <Ph t={t} b={p2}>
        <Ico name="shirt" size={380} x={240} y={240} color={heat > 0.4 ? C.key : C.cyan} draw={lin(t, L(19) + 0.3, L(19) + 1.5)} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Odor t={t} at={K(20, '古い油') - 0.6} x={430} y={290} n={5} h={160} color={C.key} k={heat} spread={34} />
        </svg>
        <Label t={t} at={K(20, '襟元')} x={160} w={540} y={650} size={34} color={C.white}>シャツの襟元・ジャケット</Label>
        <Thermo x={880} y={250} h={340} v={0.15 + 0.75 * heat} color={heat > 0.4 ? C.rose : C.gray} />
        <div style={{position: 'absolute', left: 1040, top: 520, opacity: lin(t, L(20), L(20) + 0.5) * (1 - heat)}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.gray}}>外を歩いているとき</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.cyan}}>無臭</div>
        </div>
        <div style={{position: 'absolute', left: 1040, top: 250, opacity: lin(t, K(20, '暖房'), K(20, '暖房') + 0.5)}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white}}>暖房の効いた飲食店・車内</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.rose, opacity: heat}}>体温が上がった瞬間</div>
        </div>
        <Emph t={t} at={K(20, '一気に')} text="古い油の匂いが一気に立ち上る" mode="spread" x={880} w={1000} y={700} size={46} color={C.key} />
      </Ph>
      <Ph t={t} a={p2}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <FemaleSil x={420} y={250} h={480} color={C.rose} glow={0.6} draw={lin(t, L(21), L(21) + 1)} />
        </svg>
        <Bubble t={t} at={K(21, 'さっきまで')} x={720} y={220} text="さっきまで普通だったのに" color={C.gray} size={36} />
        <Bubble t={t} at={K(21, '店に入った')} x={720} y={330} text="店に入った途端に急に息苦しくなった" color={C.rose} size={36} />
        <Card t={t} at={K(21, '2軒目')} x={760} y={470} w={420} h={120} text="2軒目の誘い" size={38} color={C.cyan} cross={K(21, '綺麗に断り')} />
        <Bubble t={t} at={K(21, '明日朝早い')} x={1240} y={500} text="明日朝早いので" color={C.cyan} size={40} tail="r" />
        <Emph t={t} at={K(21, '綺麗に断り')} text="綺麗に断られる" mode="under" x={720} w={1000} y={680} size={50} color={C.white} />
      </Ph>
    </AbsoluteFill>
  );
};

// C2-10 シーン3：空腹＋コーヒーの第一声
export const C2Coffee: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = L(25) - 0.2;
  const dry = lin(t, K(25, '唾液が減った'), K(25, '唾液が減った') + 1.5);
  const sour = lin(t, K(25, '酸化'), K(25, '酸化') + 0.8);
  const nodes: [string, string, number, boolean][] = [['clock', '仕事終わり', K(23, '仕事終わり'), false], ['plate', '何も食べず', K(23, '何も食べず'), true], ['cup', 'カフェでコーヒーだけ', K(23, 'コーヒー'), false], ['run', '待ち合わせへ', K(23, '待ち合わせ'), false]];
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(22)} text="SCENE 3　待ち合わせ直後の「空腹＋コーヒー」の第一声" mode="flip" y={100} size={42} color={C.rose} sans />
      <Ph t={t} b={p2}>
        <Emph t={t} at={L(22) + 0.6} until={L(23) - 0.3} text="空腹 ＋ コーヒー" mode="spread" y={380} size={90} color={C.key} />
        {nodes.map(([ic, lb, at, cross], i) => {
          const k = lin(t, at, at + 0.5);
          return (
            <div key={lb} style={{position: 'absolute', left: 190 + i * 410, top: 250, width: 330, textAlign: 'center', opacity: k}}>
              <div style={{position: 'relative', display: 'inline-block'}}>
                {ic === 'cup' ? <Ico name="cup" size={150} color={C.key} draw={k} /> : <Icon name={ic} size={150} color={cross ? C.gray : C.cyan} draw={k} />}
                {cross && <XMark k={lin(t, at + 0.4, at + 0.9)} />}
              </div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, marginTop: 12, whiteSpace: 'nowrap'}}>{lb}</div>
              {i < 3 && <div style={{position: 'absolute', right: -70, top: 60, fontFamily: F.sans, fontSize: 48, color: C.gray}}>→</div>}
            </div>
          );
        })}
        <Emph t={t} at={K(24, '最悪コンボ')} text="口臭の最悪コンボ" mode="pop" y={560} size={96} color={C.rose} />
      </Ph>
      <Ph t={t} a={p2}>
        <Ico name="mouth" size={380} x={180} y={260} color={sour > 0.5 ? C.key : C.cyan} draw={lin(t, L(25), L(25) + 1)} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 14}, (_, i) => {
            const at = K(25, '微粒子') + i * 0.08;
            return <circle key={i} cx={250 + ((i * 53) % 240)} cy={440 + ((i * 37) % 40)} r={7} fill={sour > 0.5 ? C.key : C.gold} opacity={lin(t, at, at + 0.4)} />;
          })}
          {/* 唾液の目盛り */}
          <rect x={620} y={270} width={36} height={300} rx={10} fill="none" stroke={C.cyan} strokeWidth={3} opacity={lin(t, L(25), L(25) + 0.5)} />
          <rect x={626} y={276 + 288 * (0.2 + 0.6 * dry)} width={24} height={288 * (0.8 - 0.6 * dry)} rx={6} fill={C.cyan} opacity={lin(t, L(25), L(25) + 0.5)} />
          <text x={638} y={612} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={30} opacity={lin(t, L(25), L(25) + 0.5)}>唾液</text>
          {t > K(25, 'お待たせ') && [0, 1, 2, 3].map((i) => {
            const u = ((t - K(25, 'お待たせ')) * 0.6 + i / 4) % 1;
            return <path key={i} d={`M${980 + u * 420} ${470 + i * 18 - 30}q20 -16 40 0t40 0`} fill="none" stroke={C.key} strokeWidth={4} opacity={(1 - u) * 0.9} />;
          })}
        </svg>
        <Bubble t={t} at={K(25, 'お待たせ')} x={760} y={290} text="お待たせ！" color={C.key} size={48} />
        <div style={{position: 'absolute', left: 1450, top: 300, opacity: lin(t, K(25, '顔面'), K(25, '顔面') + 0.5)}}>
          <Icon name="face" size={300} color={C.rose} />
        </div>
        <Label t={t} at={K(25, '酸化')} x={180} w={900} y={680} size={42} color={C.key}>酸化した酸っぱい匂い</Label>
      </Ph>
    </AbsoluteFill>
  );
};

// C2-11 男性は素直に受け取り、女性は「恋愛対象外フォルダ」へ仕分け
export const C2Folder: React.FC<P> = ({o}) => {
  const t = useT(o);
  const file = ease(lin(t, K(26, '仕分け'), K(26, '仕分け') + 1.2));
  const lid = lin(t, K(26, '仕分け') + 1.1, K(26, '仕分け') + 1.6);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={960} y1={130} x2={960} y2={820 * lin(t, L(26), L(26) + 0.8) + 130 * (1 - lin(t, L(26), L(26) + 0.8))} stroke={C.line} strokeWidth={2} />
      </svg>
      <Label t={t} at={L(26)} x={0} w={960} y={110} size={38} color={C.cyan}>男性側</Label>
      <Label t={t} at={K(26, '女性の頭の中')} x={960} w={960} y={110} size={38} color={C.rose}>女性の頭の中</Label>
      <div style={{position: 'absolute', left: 380, top: 470, opacity: lin(t, L(26), L(26) + 0.5)}}>
        <Icon name="face" size={200} color={C.cyan} />
      </div>
      <Bubble t={t} at={K(26, '仕事が')} x={150} y={210} text="仕事が忙しいんだな" color={C.cyan} size={36} />
      <Bubble t={t} at={K(26, '今日は')} x={300} y={320} text="今日は盛り上がったな" color={C.cyan} size={36} />
      <Label t={t} at={K(26, '素直に')} x={0} w={960} y={720} size={36} color={C.gray}>素直に受け取る</Label>
      <Bubble t={t} at={K(26, 'いい人')} x={1040} y={200} text="いい人なんだけど、" color={C.gray} size={34} />
      <Bubble t={t} at={K(26, '隣にいると')} x={1100} y={290} text="隣にいると息が詰まる" color={C.rose} size={34} />
      <Bubble t={t} at={K(26, 'キスなんて')} x={1160} y={380} text="キスなんて絶対無理" color={C.rose} size={34} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(26, '恋愛対象外'), K(26, '恋愛対象外') + 0.5)}}>
        <path d="M1230 560h120l24 26h196v200h-340z" fill="rgba(14,12,20,0.85)" stroke={C.rose} strokeWidth={4} />
        <g opacity={1 - lin(file, 0.7, 1)}>
          <rect x={1300} y={470 + 170 * file} width={200} height={120} rx={8} fill="rgba(30,26,36,0.95)" stroke={C.white} strokeWidth={3} />
          <text x={1400} y={542 + 170 * file} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>あなた</text>
        </g>
        <rect x={1230} y={630} width={340} height={156} rx={6} fill="rgba(14,12,20,0.96)" stroke={C.rose} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${10 + 10 * lid}px ${C.rose})`}} />
        <text x={1400} y={720} textAnchor="middle" fill={C.rose} fontFamily={F.sans} fontWeight={900} fontSize={34}>恋愛対象外フォルダ</text>
      </svg>
    </AbsoluteFill>
  );
};

// C2-12 嗅覚順応：自分の臭いには、本人だけは絶対に気づけない
export const C2Adapt: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = L(29) - 0.2;
  const open = K(29, '玄関を開けた');
  const fade5 = K(29, '5分後');
  const meter = lin(t, open, open + 0.8) * (1 - lin(t, fade5, fade5 + 2.4));
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <Emph t={t} at={L(27) + 0.4} text="自分の臭いには、本人だけは絶対に気づけない" mode="drop" y={330} size={62} color={C.white} />
        <Emph t={t} at={K(28, '嗅覚順応')} text="嗅覚順応" mode="box" y={500} size={110} color={C.rose} />
      </Ph>
      <Ph t={t} a={p2}>
        <Label t={t} at={L(29)} y={100} size={40} color={C.gray}>旅行から帰って、玄関を開けた瞬間</Label>
        <div style={{position: 'absolute', left: 260, top: 200}}>
          <Icon name="house" size={320} color={C.cyan} draw={lin(t, L(29), L(29) + 1)} />
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Odor t={t} at={open} x={420} y={400} n={3} h={160} color={C.gold} k={meter} />
          <rect x={800} y={300} width={860} height={56} rx={28} fill="none" stroke={C.white} strokeWidth={3} opacity={lin(t, L(29), L(29) + 0.5)} />
          <rect x={808} y={308} width={844 * meter} height={40} rx={20} fill={C.gold} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
        </svg>
        <Label t={t} at={L(29) + 0.4} x={800} w={860} y={230} size={32} color={C.white}>家の匂いの感じ方</Label>
        <div style={{position: 'absolute', left: 800, top: 390, width: 860, textAlign: 'center', opacity: lin(t, fade5, fade5 + 0.4)}}>
          <CountUp to={5} at={fade5 - o} dur={2.2} suffix="分後" size={100} color={C.white} />
          <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gray, marginLeft: 24}}>わからなくなる</span>
        </div>
        {['体臭', '口臭', '襟の匂い'].map((w, i) => {
          const at = K(30, w);
          const stamp = lin(t, K(30, '無臭') + i * 0.3, K(30, '無臭') + i * 0.3 + 0.4);
          return (
            <div key={w} style={{position: 'absolute', left: 380 + i * 420, top: 600, width: 340, height: 140, borderRadius: 16, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, at, at + 0.4)}}>
              <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: stamp > 0.5 ? C.gray : C.white}}>{w}</span>
              <div style={{position: 'absolute', right: -20, top: -24, padding: '4px 16px', border: `3px solid ${C.cyan}`, borderRadius: 10, fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: C.cyan, background: 'rgba(14,12,20,0.9)', opacity: stamp, transform: `scale(${1.8 - 0.8 * stamp}) rotate(-8deg)`}}>無臭</div>
            </div>
          );
        })}
      </Ph>
    </AbsoluteFill>
  );
};

// 回転する警告灯
const Beacon: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const k = lin(t, at, at + 0.5);
  const a = (t - at) * 4;
  const w = Math.cos(a);
  return (
    <svg width={400} height={300} style={{position: 'absolute', left: x - 200, top: y - 200, opacity: k, overflow: 'visible'}}>
      <path d={`M200 150L${200 + 190 * w} 60L${200 + 190 * w} 240Z`} fill={`rgba(255,59,85,${0.35 * Math.abs(w)})`} />
      <path d="M150 200v-50a50 50 0 0 1 100 0v50z" fill={C.roseSoft} stroke={C.rose} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${12 + 10 * Math.abs(w)}px ${C.rose})`}} />
      <rect x={130} y={200} width={140} height={24} rx={6} fill="none" stroke={C.gray} strokeWidth={3} />
    </svg>
  );
};

// C2-13 男性の嗅覚は鈍り、女性はアラート。誰も教えてくれない
export const C2Gap: React.FC<P> = ({o}) => {
  const t = useT(o);
  const m = 0.7 - 0.45 * lin(t, K(31, '鈍る'), K(31, '鈍る') + 1.4);
  const f = 0.35 + 0.6 * lin(t, K(31, '鋭敏') - 0.6, K(31, '鋭敏') + 1);
  const p2 = L(33) - 0.2;
  const gauge = (x: number, v: number, col: string) => (
    <g>
      <rect x={x} y={220} width={90} height={400} rx={18} fill="none" stroke={C.white} strokeWidth={3} opacity={0.7} />
      <rect x={x + 8} y={228 + 384 * (1 - v)} width={74} height={384 * v} rx={12} fill={col} opacity={0.85} style={{filter: `drop-shadow(0 0 12px ${col})`}} />
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(31), L(31) + 0.5)}}>
        {gauge(250, m, C.cyan)}
        {gauge(560, f, C.rose)}
      </svg>
      <Label t={t} at={L(31)} x={150} w={290} y={640} size={30} color={C.white}>男性の嗅覚</Label>
      <Label t={t} at={L(31)} x={150} w={290} y={686} size={26} color={C.gray}>（40代・50代）</Label>
      <Label t={t} at={K(31, '女性の嗅覚')} x={460} w={290} y={640} size={30} color={C.white}>女性の嗅覚</Label>
      <Label t={t} at={K(31, '鈍る')} x={150} w={290} y={150} size={32} color={C.cyan}>どんどん鈍る</Label>
      <Label t={t} at={K(31, '鋭敏')} x={460} w={290} y={150} size={32} color={C.rose}>はるかに鋭敏</Label>
      <Ph t={t} b={p2}>
        <Bubble t={t} at={K(32, '毎日風呂')} x={900} y={230} text="毎日風呂に入ってるから大丈夫" color={C.cyan} size={36} />
        <Beacon t={t} at={K(32, '0.2秒')} x={1360} y={560} />
        <Label t={t} at={K(32, '0.2秒')} x={900} w={920} y={680} size={46} color={C.rose}>0.2秒でアラート</Label>
      </Ph>
      <Ph t={t} a={p2}>
        <Bubble t={t} at={L(33) + 0.2} x={1060} y={280} text="あなた匂いますよ" color={C.gray} size={44} cross={K(33, '教えてくれない')} />
        <Label t={t} at={K(33, '教えてくれない')} x={860} w={1000} y={420} size={44} color={C.white}>誰も教えてくれない</Label>
        <Emph t={t} at={L(34)} text="これが現実です" mode="spread" x={860} w={1000} y={560} size={76} color={C.rose} />
      </Ph>
    </AbsoluteFill>
  );
};

// C2-14 セルフチェック1：枕ポリ袋テスト
export const C2Pillow: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = L(36) - 0.2;
  const panels: {at: number; title: string; body: (k: number) => React.ReactNode}[] = [
    {at: K(36, '枕を'), title: '使っていた枕を\nポリ袋に入れて口を縛る', body: (k) => (<div style={{position: 'relative', width: 200, height: 200, margin: '0 auto'}}><Ico name="pillow" size={150} x={25} y={50} color={C.gold} draw={k} /><Ico name="bag" size={200} x={0} y={0} color={C.cyan} draw={lin(t, K(36, 'ポリ袋'), K(36, 'ポリ袋') + 0.8)} /></div>)},
    {at: K(36, '10分'), title: '10分放置', body: () => (<div style={{position: 'relative', width: 200, height: 200, margin: '0 auto'}}><Ring t={t} at={K(36, '10分')} dur={2.6} cx={100} cy={100} r={80}><CountUp to={10} at={K(36, '10分') - o} dur={2.6} suffix="分" size={60} color={C.white} /></Ring></div>)},
    {at: K(37, 'ベランダ'), title: 'ベランダで\n新鮮な外気を深呼吸', body: (k) => (<div style={{position: 'relative', width: 200, height: 200, margin: '0 auto'}}><Ico name="window" size={180} x={10} y={10} color={C.cyan} draw={k} /><svg width={200} height={200} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{[0, 1, 2].map((i) => { const u = ((t * 0.7) + i / 3) % 1; return <path key={i} d={`M${-20 + u * 220} ${60 + i * 40}h40`} stroke={C.white} strokeWidth={3} opacity={k * (1 - Math.abs(u - 0.5) * 2)} />; })}</svg></div>)},
    {at: K(37, '袋を開けて'), title: '袋を開けて\n顔を突っ込んで嗅ぐ', body: (k) => (<div style={{position: 'relative', width: 200, height: 200, margin: '0 auto'}}><Icon name="nose" size={160} color={C.rose} draw={k} /><svg width={200} height={200} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><Odor t={t} at={K(37, '嗅いで')} x={100} y={210} n={3} h={120} /></svg></div>)},
  ];
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <Label t={t} at={L(35)} y={300} size={44} color={C.gray}>嗅覚順応を強制突破する</Label>
        <Emph t={t} at={K(35, '2つのセルフチェック')} text="2つのセルフチェック" mode="wipe" y={390} size={96} color={C.rose} />
      </Ph>
      <Ph t={t} a={p2}>
        <Emph t={t} at={L(36)} text="CHECK 1　枕ポリ袋テスト" mode="slide" y={100} size={50} color={C.rose} sans />
        {panels.map((p, i) => {
          const k = lin(t, p.at, p.at + 0.5);
          return (
            <div key={p.title} style={{position: 'absolute', left: 180 + i * 400, top: 220, width: 360, height: 420, borderRadius: 18, border: `2px solid ${C.line}`, background: 'rgba(14,12,20,0.7)', opacity: k, transform: `translateY(${(1 - k) * 20}px)`, padding: '24px 20px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.rose}}>{i + 1}</div>
              {p.body(k)}
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: C.white, textAlign: 'center', marginTop: 20, lineHeight: 1.4, whiteSpace: 'pre-line'}}>{p.title}</div>
            </div>
          );
        })}
        <Emph t={t} at={L(38)} text="それが、隣に座った女性が嗅いでいるあなたの匂い" mode="under" y={710} size={48} color={C.white} />
      </Ph>
    </AbsoluteFill>
  );
};

// C2-15 セルフチェック2：風呂上がり後頭部ティッシュテスト
export const C2Tissue: React.FC<P> = ({o}) => {
  const t = useT(o);
  const rub = t > K(39, 'こすり') ? Math.sin((t - K(39, 'こすり')) * 9) * 18 * (1 - lin(t, K(39, '10秒後'), K(39, '10秒後') + 0.3)) : 0;
  const tk = lin(t, K(39, 'ティッシュで'), K(39, 'ティッシュで') + 0.5);
  const steps: [string, number][] = [['お風呂から出て頭を乾かす', K(39, 'お風呂')], ['ティッシュで後頭部と耳の後ろを軽くこする', K(39, 'ティッシュで')], ['10秒後に嗅ぐ', K(39, '10秒後')]];
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(39)} text="CHECK 2　風呂上がり後頭部ティッシュテスト" mode="type" y={100} size={48} color={C.rose} sans />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Profile t={t} x={120} y={200} scale={1.15} draw={lin(t, L(39), L(39) + 1.2)} marks={[{part: '後頭部', at: K(39, '後頭部と')}, {part: '耳の後ろ', at: K(39, '耳の後ろ')}]} />
        <g transform={`translate(${120 + 360 * 1.15 + rub},${200 + 170 * 1.15}) rotate(${-12 + rub * 0.3})`} opacity={tk}>
          <rect x={-10} y={-60} width={90} height={110} rx={6} fill="rgba(243,236,224,0.18)" stroke={C.white} strokeWidth={3} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 800, top: 230, width: 780}}>
        {steps.map(([s, at], i) => {
          const k = lin(t, at, at + 0.5);
          return (
            <div key={s} style={{display: 'flex', gap: 18, alignItems: 'baseline', margin: '0 0 26px', opacity: k, transform: `translateX(${(1 - k) * 20}px)`}}>
              <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: C.rose}}>{i + 1}</span>
              <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, lineHeight: 1.35, whiteSpace: 'nowrap'}}>{s}</span>
            </div>
          );
        })}
      </div>
      <Ring t={t} at={K(39, '10秒後')} dur={2.5} cx={1720} cy={330} r={80} color={C.rose} reverse>
        <CountUp to={10} at={K(39, '10秒後') - o} dur={0.8} suffix="秒" size={64} color={C.white} />
      </Ring>
      <div style={{position: 'absolute', left: 800, top: 580, width: 1000, perspective: 900}}>
        <div style={{transform: `rotateX(${(1 - ease(lin(t, L(40), L(40) + 0.8))) * 90}deg)`, opacity: lin(t, L(40), L(40) + 0.3), border: `3px solid ${C.rose}`, borderRadius: 18, padding: '22px 30px', background: 'rgba(255,59,85,0.08)'}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white}}>古い油のような匂いが残っていたら</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.rose, marginTop: 8, opacity: lin(t, K(40, '洗い方'), K(40, '洗い方') + 0.4)}}>洗い方が完全に間違っている</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C2-16 「加齢臭」ひとくくり → 発生源が異なる4つ
export const C2Four: React.FC<P> = ({o}) => {
  const t = useT(o);
  const split = ease(lin(t, K(41, '潰すべき') - 0.4, K(41, '潰すべき') + 0.6));
  const rope = lin(t, K(41, 'ひとくくり'), K(41, 'ひとくくり') + 0.8);
  const items = ['ミドル脂臭\nと加齢臭', 'ストレス臭\nと疲労臭', '口内と胃腸\nからくる口臭', '衣類と寝具の\n酸化皮脂臭'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 260 - 120 * split, width: '100%', textAlign: 'center', transform: `scale(${1 - 0.4 * split})`, opacity: lin(t, L(41), L(41) + 0.5)}}>
        <div style={{position: 'relative', display: 'inline-block', padding: '10px 50px'}}>
          <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 120, color: split > 0.5 ? C.gray : C.white}}>「加齢臭」</span>
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <rect x={0} y={0} width={100} height={100} rx={10} fill="none" stroke={C.gray} strokeWidth={3} strokeDasharray="10 8" vectorEffect="non-scaling-stroke" opacity={rope * (1 - split)} />
          </svg>
        </div>
      </div>
      <Label t={t} at={K(41, 'ひとくくり')} until={K(41, '潰すべき') - 0.5} y={480} size={40} color={C.gray}>とひとくくりにされるけれど</Label>
      <Label t={t} at={K(41, '潰すべき')} y={300} size={42} color={C.cyan}>40代・50代が潰すべきは、発生源が異なる4つ</Label>
      {items.map((s, i) => {
        const at = K(41, '発生源') + i * 0.35;
        const k = lin(t, at, at + 0.5);
        return (
          <div key={s} style={{position: 'absolute', left: 960 - 190 + (i * 410 - 615) * split, top: 420, width: 380, height: 280, borderRadius: 18, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: k}}>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.rose}}>{'①②③④'[i]}</div>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.35}}>{s}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// C2-17 ① ミドル脂臭と加齢臭
export const C2Middle: React.FC<P> = ({o}) => {
  const t = useT(o);
  const kAge = lin(t, K(43, '加齢臭'), K(43, '加齢臭') + 1.2);
  const kMid = lin(t, K(44, '30代後半'), K(44, 'ピーク') + 1.2);
  const X = (age: number) => 1000 + (age - 30) * 22; // 30代=1000, 60代=1660
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(42)} text="① ミドル脂臭と加齢臭" mode="zoom" y={100} size={52} color={C.rose} />
      <BodyScanMap points={[{x: 400, y: 480, label: '加齢臭（胸・背中）', at: K(43, '胸'), color: C.gold}, {x: 400, y: 380, label: 'ミドル脂臭（後頭部〜首）', at: K(45, '後頭部'), color: C.rose}]}>
        <Silhouette x={400} y={230} h={520} color={C.cyan} glow={0.3} draw={lin(t, L(42), L(42) + 1.2)} />
        {t > K(46, '空気中') && <Waves t={t} at={K(46, '空気中')} cx={400} cy={380} r={240} />}
      </BodyScanMap>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(43), L(43) + 0.6)}}>
        <line x1={980} y1={620} x2={1760} y2={620} stroke={C.gray} strokeWidth={2} />
        {[30, 40, 50, 60].map((a) => (
          <text key={a} x={X(a) + 110} y={664} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>{a}代</text>
        ))}
        <path d={`M${X(50)} 620C${X(55)} 600 ${X(58)} 500 ${X(64)} 470L1760 450`} fill="none" stroke={C.gold} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kAge} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />
        <path d={`M${X(37)} 620C${X(40)} 580 ${X(42)} 370 ${X(45)} 370S${X(50)} 420 ${X(55)} 430L1760 440`} fill="none" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kMid} style={{filter: `drop-shadow(0 0 8px ${C.rose})`}} />
        <g opacity={lin(t, K(44, 'ピーク'), K(44, 'ピーク') + 0.4)}>
          <circle cx={X(45)} cy={370} r={10} fill={C.rose} />
          <text x={X(45)} y={346} textAnchor="middle" fill={C.rose} fontFamily={F.sans} fontWeight={900} fontSize={30}>ピーク</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 980, top: 180, width: 820, fontFamily: F.sans, fontWeight: 700, fontSize: 30, lineHeight: 1.7}}>
        <div style={{opacity: lin(t, K(43, '枯れ草'), K(43, '枯れ草') + 0.4), color: C.gold}}>加齢臭｜枯れ草のような匂い</div>
        <div style={{opacity: lin(t, K(45, '使い古した'), K(45, '使い古した') + 0.4), color: C.rose}}>ミドル脂臭｜使い古した油のような重たい匂い</div>
      </div>
      <Label t={t} at={K(46, '空気中')} x={700} w={1140} y={700} size={38} color={C.white}>空気中に広がりやすく、女性の方が圧倒的に敏感</Label>
      <Emph t={t} at={K(46, '最大の原因')} text="隣に座った瞬間に一発アウトになる最大の原因" mode="slide" x={700} w={1140} y={770} size={44} color={C.rose} />
    </AbsoluteFill>
  );
};

// C2-18 ② ストレス臭と疲労臭（皮膚ガス）
export const C2Gas: React.FC<P> = ({o}) => {
  const t = useT(o);
  const gasOn = L(48) + 0.6;
  const sulfur = lin(t, K(49, '硫黄系'), K(49, '硫黄系') + 1);
  const amm = lin(t, K(50, 'アンモニア'), K(50, 'アンモニア') + 0.6);
  const vessel = 'M480 400C640 400 700 640 900 650S1150 600 1200 580';
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(47)} text="② ストレス臭と疲労臭" mode="flip" y={100} size={52} color={C.rose} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, L(48), L(48) + 0.6)}>
          <rect x={720} y={560} width={1040} height={20} fill={C.roseSoft} stroke={C.rose} strokeWidth={2} />
          <rect x={720} y={580} width={1040} height={100} fill="rgba(255,59,85,0.06)" stroke={C.line} strokeWidth={2} />
          <text x={1740} y={640} textAnchor="end" fill={C.gray} fontFamily={F.sans} fontSize={28}>皮膚</text>
        </g>
        {t > L(48) && t < K(48, '皮膚から') + 1.5 && Array.from({length: 16}, (_, i) => {
          const u = ((t - L(48)) * 1.4 + i / 16) % 1;
          return <line key={'w' + i} x1={760 + (i * 67) % 980} y1={220 + u * 320} x2={760 + (i * 67) % 980} y2={244 + u * 320} stroke={C.cyan} strokeWidth={3} opacity={0.6 * (1 - lin(t, K(48, '皮膚から'), K(48, '皮膚から') + 1.5))} />;
        })}
        {t > gasOn && Array.from({length: 14}, (_, i) => {
          const u = ((t - gasOn) * 0.3 + i / 14) % 1;
          const yellow = i % 2 === 0 ? sulfur : 0;
          return <circle key={i} cx={780 + ((i * 89) % 940) + Math.sin(u * 6 + i) * 14} cy={640 - u * 420} r={8 + 6 * u} fill="none" stroke={yellow > 0.5 ? C.gold : C.rose} strokeWidth={3} opacity={(1 - u) * lin(t, gasOn, gasOn + 0.6)} />;
        })}
        <path d={vessel} fill="none" stroke={C.rose} strokeWidth={4} opacity={lin(t, L(50), L(50) + 0.6) * 0.7} />
        {amm > 0 && Array.from({length: 6}, (_, i) => {
          const u = ((t - K(50, 'アンモニア')) * 0.35 + i / 6) % 1;
          return <circle key={'a' + i} r={10} fill={C.gold} opacity={amm} style={{offsetPath: `path('${vessel}')`, offsetDistance: `${u * 100}%`, filter: `drop-shadow(0 0 8px ${C.gold})`} as React.CSSProperties} />;
        })}
      </svg>
      <Label t={t} at={K(48, '皮膚ガス')} x={1220} w={540} y={460} size={40} color={C.rose}>皮膚ガス</Label>
      <Label t={t} at={K(48, '落ちない')} until={L(49)} x={720} w={1040} y={190} size={36} color={C.gray}>お風呂でどれだけ洗っても落ちない</Label>
      <div style={{position: 'absolute', left: 720, top: 180, width: 1040, opacity: lin(t, K(49, 'ストレス'), K(49, 'ストレス') + 0.5)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.gold}}>ストレス臭</span>
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white, marginLeft: 20}}>ネギが腐ったような、ツンとする硫黄系</span>
      </div>
      <Ico name="liver" size={300} x={170} y={270} color={C.gold} draw={lin(t, K(50, '肝臓'), K(50, '肝臓') + 1)} />
      <Chip t={t} at={K(50, '睡眠不足')} x={120} y={200} text="睡眠不足" color={C.gray} size={30} />
      <Chip t={t} at={K(50, '飲酒')} x={330} y={200} text="毎晩の飲酒" color={C.gray} size={30} />
      <Label t={t} at={K(50, '肝臓')} x={120} w={420} y={520} size={32} color={C.white}>肝臓が疲弊</Label>
      <Label t={t} at={K(50, 'アンモニア')} x={460} w={360} y={420} size={30} color={C.gold}>アンモニア</Label>
      <Label t={t} at={K(50, '疲労臭')} x={1220} w={540} y={380} size={40} color={C.key}>疲労臭</Label>
      <Emph t={t} at={K(51, '弱っている')} text="女性が本能で最も嫌う「弱っているオス」のサイン" mode="wipe" y={730} size={48} color={C.rose} />
    </AbsoluteFill>
  );
};

// C2-19 ③ 口臭の盲点1：歯周病と舌苔、歯ブラシだけでは約6割
export const C2Teeth: React.FC<P> = ({o}) => {
  const t = useT(o);
  const six = lin(t, K(55, '約6割'), K(55, '約6割') + 1.2);
  const rest = lin(t, K(55, '細菌'), K(55, '細菌') + 0.6);
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(52)} text="③ 口内と胃腸からくる口臭" mode="pop" y={100} size={52} color={C.rose} />
      <Label t={t} at={L(53)} y={190} size={38} color={C.gray}>歯を磨いているのに口が臭う男性の、3つの盲点</Label>
      {[1, 2, 3].map((n, i) => {
        const at = K(53, '3つ') + i * 0.3;
        const on = n === 1 && t > L(54);
        return <div key={n} style={{position: 'absolute', left: 780 + i * 130, top: 260, width: 90, height: 90, borderRadius: 45, border: `3px solid ${on ? C.rose : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: on ? C.white : C.gray, opacity: lin(t, at, at + 0.4), boxShadow: on ? `0 0 24px ${C.rose}` : undefined}}>{n}</div>;
      })}
      <Ico name="tooth" size={240} x={200} y={400} color={C.cyan} draw={lin(t, K(54, '歯周病'), K(54, '歯周病') + 1)} />
      <Ico name="tongue" size={200} x={490} y={420} color={C.rose} draw={lin(t, K(54, '舌'), K(54, '舌') + 1)} />
      <Label t={t} at={K(54, '歯周病')} x={170} w={300} y={660} size={34} color={C.white}>歯周病</Label>
      <Label t={t} at={K(54, '舌苔')} x={440} w={300} y={660} size={34} color={C.white}>舌の汚れ（舌苔）</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(55), L(55) + 0.5)}}>
        <Donut cx={1280} cy={540} r={150} segs={[{v: 0.6, color: C.cyan, k: six}, {v: 0.4, color: C.rose, k: rest}]} />
        {rest > 0 && Array.from({length: 6}, (_, i) => {
          const a = -Math.PI / 2 + 2 * Math.PI * (0.62 + i * 0.06);
          return <Germ key={i} x={1280 + 150 * Math.cos(a)} y={540 + 150 * Math.sin(a)} k={rest} t={t} i={i} />;
        })}
        {rest > 0 && <Odor t={t} at={K(55, '悪臭ガス')} x={1120} y={470} n={3} h={110} />}
      </svg>
      <div style={{position: 'absolute', left: 1130, top: 480, width: 300, textAlign: 'center', opacity: lin(t, K(55, '約6割'), K(55, '約6割') + 0.4)}}>
        <span style={{fontFamily: F.sans, fontSize: 30, color: C.gray}}>約</span>
        <CountUp to={6} at={K(55, '約6割') - o} dur={1.2} suffix="割" size={90} color={C.cyan} />
      </div>
      <Label t={t} at={K(55, '歯ブラシ')} x={1460} w={420} y={420} size={30} color={C.cyan}>歯ブラシだけで落ちる汚れ</Label>
      <Label t={t} at={K(55, '細菌')} x={1460} w={420} y={600} size={30} color={C.rose}>歯の隙間の細菌が悪臭ガスを出し続ける</Label>
    </AbsoluteFill>
  );
};

// C2-20 ③ 盲点2：唾液の減少（電子タバコで約1.6倍）／盲点3：腸内環境の悪化
export const C2Mouth: React.FC<P> = ({o}) => {
  const t = useT(o);
  const shrink = lin(t, K(57, '口の乾燥'), K(57, '口の乾燥') + 1.2);
  const grow = lin(t, K(57, '増殖'), K(57, '増殖') + 1.2);
  const flow = K(60, '血液');
  const path = 'M1080 470C1180 470 1220 380 1330 380S1480 470 1560 470S1700 380 1760 380';
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={960} y1={130} x2={960} y2={820} stroke={C.line} strokeWidth={2} opacity={lin(t, L(59), L(59) + 0.5)} />
      </svg>
      <Label t={t} at={L(56)} x={80} w={860} y={110} size={42} color={C.rose}>2　唾液の減少</Label>
      <div style={{position: 'absolute', left: 170, top: 220, width: 260, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, L(56), L(56) + 0.5)}}>
        <Ico name="drop" size={240} color={C.cyan} style={{transform: `scale(${1 - 0.5 * shrink})`}} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 12}, (_, i) => {
          const show = i < 3 ? lin(t, L(57), L(57) + 0.4) : grow * lin(t, K(57, '増殖') + (i - 3) * 0.12, K(57, '増殖') + (i - 3) * 0.12 + 0.3);
          return <Germ key={i} x={170 + ((i * 97) % 260)} y={240 + ((i * 61) % 240)} s={0.9} k={show} t={t} i={i} />;
        })}
      </svg>
      <Chip t={t} at={K(57, '緊張')} x={500} y={230} text="緊張" color={C.gray} size={30} />
      <Chip t={t} at={K(57, 'コーヒー')} x={500} y={310} text="コーヒーの飲みすぎ" color={C.gray} size={30} />
      <Chip t={t} at={K(57, '喫煙')} x={500} y={390} text="喫煙による口の乾燥" color={C.gray} size={30} />
      <div style={{position: 'absolute', left: 140, top: 540, display: 'flex', alignItems: 'center', gap: 20, opacity: lin(t, L(58), L(58) + 0.5)}}>
        <Icon name="vape" size={150} color={C.rose} draw={lin(t, L(58), L(58) + 1)} />
        <div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white}}>電子タバコでも 口臭リスク</div>
          <span style={{fontFamily: F.sans, fontSize: 36, color: C.gray}}>約</span>
          <CountUp to={1.6} decimals={1} at={K(58, '1.6倍') - o} dur={1.2} suffix="倍" size={110} color={C.rose} />
        </div>
      </div>
      <Label t={t} at={L(59)} x={980} w={860} y={110} size={42} color={C.rose}>3　腸内環境の悪化</Label>
      <Chip t={t} at={K(60, '揚げ物')} x={1010} y={210} text="揚げ物" color={C.gray} size={30} />
      <Chip t={t} at={K(60, 'お酒')} x={1190} y={210} text="お酒" color={C.gray} size={30} />
      <Chip t={t} at={K(60, '糖質過多')} x={1340} y={210} text="糖質過多" color={C.gray} size={30} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={path} fill="none" stroke={C.rose} strokeWidth={3} strokeDasharray="10 8" opacity={lin(t, flow, flow + 0.6)} />
        {t > flow && Array.from({length: 5}, (_, i) => {
          const u = ((t - flow) * 0.3 + i / 5) % 1;
          return <circle key={i} r={9} fill={C.key} style={{offsetPath: `path('${path}')`, offsetDistance: `${u * 100}%`, filter: `drop-shadow(0 0 8px ${C.key})`} as React.CSSProperties} />;
        })}
      </svg>
      {([['gut', '腸', 1000, K(60, '腸の中')], ['', '血液', 1250, K(60, '血液')], ['lungs', '肺', 1480, K(60, '肺')], ['mouth', '息', 1680, K(60, '息')]] as [string, string, number, number][]).map(([ic, lb, x, at]) => (
        <div key={lb} style={{position: 'absolute', left: x, top: 500, width: 160, textAlign: 'center', opacity: lin(t, at, at + 0.4)}}>
          {ic ? <Ico name={ic} size={130} color={lb === '息' ? C.key : C.rose} /> : <svg width={130} height={130}><path d="M20 65h90" stroke={C.rose} strokeWidth={8} strokeLinecap="round" /><circle cx={45} cy={65} r={10} fill={C.rose} /><circle cx={85} cy={65} r={10} fill={C.rose} /></svg>}
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white}}>{lb}</div>
        </div>
      ))}
      <Label t={t} at={K(60, '腐敗')} x={980} w={860} y={320} size={34} color={C.key}>腸の中が腐敗 → 悪臭ガスが血液に吸収</Label>
    </AbsoluteFill>
  );
};

// C2-21 ④ 衣類と寝具の酸化皮脂臭
export const C2Fabric: React.FC<P> = ({o}) => {
  const t = useT(o);
  const wash = lin(t, K(63, '普通の洗濯'), K(63, '普通の洗濯') + 1.6);
  const ox = lin(t, K(63, '酸化'), K(63, '酸化') + 0.8);
  const warm = lin(t, K(64, '体温'), K(64, '体温') + 1.2);
  const p3 = L(65) - 0.2;
  const dots = Array.from({length: 14}, (_, i) => [220 + (i * 131) % 820, 320 + ((i * 53) % 4) * 60 + 30] as [number, number]);
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(61)} text="④ 衣類と寝具の酸化皮脂臭" mode="spread" y={100} size={52} color={C.rose} />
      <Label t={t} at={L(62)} until={L(65) - 0.4} y={180} size={36} color={C.gray}>清潔好きな男性ほど引っかかる、身につけているものの臭い</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(63) - 0.6, L(63))}}>
        {Array.from({length: 5}, (_, i) => {
          const y = 300 + i * 60;
          let d = `M160 ${y}`;
          for (let x = 160; x <= 1100; x += 20) d += `L${x} ${y + Math.sin(x / 50 + i) * 12}`;
          return <path key={i} d={d} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.6} />;
        })}
        {wash > 0 && wash < 1 && <rect x={160 + wash * 940 - 40} y={270} width={80} height={300} fill="rgba(255,217,138,0.12)" />}
        {dots.map(([x, y], i) => {
          const gone = i % 2 === 0 ? lin(t, K(63, '普通の洗濯') + (x - 160) / 940 * 1.6, K(63, '普通の洗濯') + (x - 160) / 940 * 1.6 + 0.3) : 0;
          return <circle key={i} cx={x} cy={y} r={11} fill={ox > 0.5 && i % 2 === 1 ? C.key : C.gold} opacity={(1 - gone) * 0.9} style={{filter: `drop-shadow(0 0 6px ${C.gold})`}} />;
        })}
        {warm > 0 && t < p3 + 0.3 && dots.filter((_, i) => i % 2 === 1).slice(0, 5).map(([x, y], i) => <Odor key={i} t={t} at={K(64, '復活臭') - 0.4 + i * 0.15} x={x} y={y - 20} n={1} h={140} color={C.key} />)}
      </svg>
      <Label t={t} at={K(63, '残り')} x={160} w={940} y={600} size={34} color={C.white}>普通の洗濯では、繊維の奥の皮脂が少しずつ残る</Label>
      <Label t={t} at={K(63, '酸化')} x={160} w={940} y={650} size={40} color={C.key}>→ 酸化</Label>
      <Ph t={t} b={p3}>
        <Thermo x={1240} y={240} h={300} v={0.2 + 0.7 * warm} color={C.rose} />
        <Emph t={t} at={K(64, '復活臭')} text="復活臭" mode="pop" x={1360} w={420} y={360} size={84} color={C.key} />
        <Label t={t} at={K(64, '体温で')} x={1360} w={420} y={480} size={30} color={C.gray}>体温で温まった瞬間</Label>
      </Ph>
      <Ph t={t} a={p3}>
        <Ico name="pillow" size={300} x={1300} y={230} color={C.gold} draw={lin(t, L(65), L(65) + 1)} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 7}, (_, i) => {
            const at = K(65, '毎晩') + i * 0.35;
            return <path key={i} d={`M${1230 + i * 70} 600a20 20 0 1 0 22 28 16 16 0 1 1-22-28z`} fill={C.cyanSoft} stroke={C.cyan} strokeWidth={2} opacity={lin(t, at, at + 0.3)} />;
          })}
        </svg>
        <Label t={t} at={K(65, '枕カバー')} x={1180} w={640} y={170} size={34} color={C.white}>枕カバーを洗わずに寝ると</Label>
      </Ph>
      <Label t={t} at={K(65, '塗り直して')} y={740} size={44} color={C.rose}>毎晩、自分の頭に酸化した脂を塗り直している</Label>
    </AbsoluteFill>
  );
};

// C2-22 3つのNG対策 → NG1：香水や強い柔軟剤で上塗り
export const C2NgPerfume: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = L(67) - 0.2;
  const cards = ['香水や強い柔軟剤で上塗り', 'ナイロンタオルでゴシゴシ', 'ミントタブレットでごまかす'];
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <Label t={t} at={L(66)} y={130} size={42} color={C.gray}>良かれと思ってやっている「3つのNG対策」</Label>
        {cards.map((c, i) => {
          const at = L(66) + 1 + i * 0.6;
          const r = ease(lin(t, at, at + 0.7)) * 180;
          const front = r > 90;
          return (
            <div key={c} style={{position: 'absolute', left: 230 + i * 520, top: 250, width: 440, height: 300, perspective: 1000, opacity: lin(t, L(66) + 0.4 + i * 0.2, L(66) + 0.8 + i * 0.2)}}>
              <div style={{width: '100%', height: '100%', borderRadius: 18, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.8)', transform: `rotateY(${front ? r - 180 : r}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
                {front ? (
                  <>
                    <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.rose}}>NG{i + 1}</div>
                    <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white, textAlign: 'center', padding: '0 20px', lineHeight: 1.35}}>{c}</div>
                  </>
                ) : (
                  <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 110, color: C.roseSoft.replace('0.16', '0.5')}}>NG</div>
                )}
              </div>
            </div>
          );
        })}
        <Emph t={t} at={K(66, '正解ケア')} text="今日から使える正解ケアへ書き換える" mode="under" y={640} size={50} color={C.cyan} />
      </Ph>
      <Ph t={t} a={p2}>
        <Emph t={t} at={L(67)} text="NG1　香水や強い柔軟剤で上塗りする" mode="slide" y={100} size={48} color={C.rose} sans />
        <div style={{position: 'absolute', left: 0, width: 1920, top: 240, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>
          <div style={{opacity: lin(t, K(68, '劣化臭'), K(68, '劣化臭') + 0.4), fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.white, padding: '18px 34px', border: `2px solid ${C.gray}`, borderRadius: 16}}>劣化臭が残った状態</div>
          <div style={{opacity: lin(t, K(68, '香料'), K(68, '香料') + 0.4), fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.gray}}>＋</div>
          <div style={{opacity: lin(t, K(68, '香料'), K(68, '香料') + 0.4), display: 'flex', alignItems: 'center', gap: 10}}>
            <Icon name="perfume" size={110} color={C.gold} draw={lin(t, K(68, '香料'), K(68, '香料') + 0.8)} />
            <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.white}}>香料</span>
          </div>
          <div style={{opacity: lin(t, K(68, '最悪'), K(68, '最悪') + 0.4), fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.gray}}>＝</div>
          <div style={{opacity: lin(t, K(68, '最悪'), K(68, '最悪') + 0.4), transform: `scale(${1.5 - 0.5 * lin(t, K(68, '最悪'), K(68, '最悪') + 0.4)})`, fontFamily: F.serif, fontWeight: 900, fontSize: 70, color: C.rose}}>最悪</div>
        </div>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 470, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 36}}>
          <Odor2 t={t} at={K(69, '酸化した脂')} />
          <div style={{opacity: lin(t, K(69, '酸化した脂'), K(69, '酸化した脂') + 0.4), fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.key}}>酸化した脂</div>
          <div style={{opacity: lin(t, K(69, '香水'), K(69, '香水') + 0.4), fontFamily: F.sans, fontWeight: 900, fontSize: 50, color: C.gray}}>×</div>
          <div style={{opacity: lin(t, K(69, '香水'), K(69, '香水') + 0.4), fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gold}}>香水</div>
        </div>
        <Emph t={t} at={K(69, '何かを隠して')} text="何かを隠している不快な人工臭" mode="box" y={640} size={58} color={C.rose} />
      </Ph>
    </AbsoluteFill>
  );
};
// 小さな臭いの印（式の頭に置く）
const Odor2: React.FC<{t: number; at: number}> = ({t, at}) => (
  <svg width={60} height={80} style={{overflow: 'visible', opacity: lin(t, at, at + 0.4)}}>
    <Odor t={t} at={at} x={30} y={80} n={2} h={110} color={C.key} spread={22} />
  </svg>
);

// C2-23 自然な体臭への好感度を重視 → 目指すのは「無臭〜ほのかな清潔感」
export const C2Natural: React.FC<P> = ({o}) => {
  const t = useT(o);
  const tilt = ease(lin(t, K(70, '重視'), K(70, '重視') + 1.2));
  const p2 = L(71) - 0.2;
  const ang = -10 + 22 * tilt; // 右（自然な体臭）が下がる
  const rad = (ang * Math.PI) / 180;
  const cx = 1180, cy = 470, half = 440;
  const lx = cx - half * Math.cos(rad), ly = cy - half * Math.sin(rad);
  const rx = cx + half * Math.cos(rad), ry = cy + half * Math.sin(rad);
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <Ico name="globe" size={240} x={150} y={250} color={C.cyan} draw={lin(t, L(70), L(70) + 1.2)} />
        <Label t={t} at={K(70, '複数文化圏')} x={60} w={420} y={510} size={34} color={C.white}>最新の複数文化圏の調査</Label>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(70, '人工的'), K(70, '人工的') + 0.5)}}>
          <path d={`M${cx - 40} 620L${cx} ${cy + 10}L${cx + 40} 620Z`} fill="none" stroke={C.gray} strokeWidth={3} />
          <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.white} strokeWidth={5} />
          <rect x={lx - 150} y={ly - 90} width={300} height={80} rx={14} fill="rgba(14,12,20,0.85)" stroke={C.gold} strokeWidth={2} />
          <text x={lx} y={ly - 38} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>人工的な香料</text>
          <rect x={rx - 190} y={ry - 90} width={380} height={80} rx={14} fill="rgba(14,12,20,0.85)" stroke={C.rose} strokeWidth={3} style={{filter: `drop-shadow(0 0 ${12 * tilt}px ${C.rose})`}} />
          <text x={rx} y={ry - 38} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>自然な体臭への好感度</text>
        </svg>
        <Label t={t} at={K(70, '重視')} x={600} w={1160} y={680} size={44} color={C.rose}>女性が重視しているのは、自然な体臭</Label>
      </Ph>
      <Ph t={t} a={p2}>
        <Label t={t} at={L(71)} y={130} size={42} color={C.gray}>目指すのは</Label>
        <Card t={t} at={L(71) + 0.3} x={250} y={260} w={500} h={200} text="いい匂い" size={56} color={C.gold} cross={K(71, 'ではなく')} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={790} y1={360} x2={790 + 240 * lin(t, K(71, 'ではなく'), K(71, 'ではなく') + 0.6)} y2={360} stroke={C.cyan} strokeWidth={5} />
        </svg>
        <Card t={t} at={K(71, '無臭')} x={1060} y={240} w={640} h={240} text={'無臭〜\nほのかな清潔感'} size={58} color={C.cyan} />
        {[0, 1, 2, 3].map((i) => {
          const at = K(71, '引き算') + i * 0.35;
          const k = lin(t, at, at + 0.4);
          return <div key={i} style={{position: 'absolute', left: 620 + i * 190, top: 570, width: 120, height: 120, borderRadius: 60, border: `3px solid ${C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.cyan, opacity: k, transform: `scale(${0.6 + 0.4 * k})`}}>−</div>;
        })}
        <Label t={t} at={K(71, '引き算')} x={1400} w={420} y={600} size={40} color={C.white}>徹底した引き算</Label>
      </Ph>
    </AbsoluteFill>
  );
};

// C2-24 NG2：ナイロンタオルでゴシゴシ → 正解の洗い方
export const C2Towel: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = L(74) - 0.2;
  const p3 = L(76) - 0.2;
  const scrub = t > L(73) ? Math.sin((t - L(73)) * 10) * 160 * (1 - lin(t, K(73, 'バリア'), K(73, 'バリア') + 0.6)) : 0;
  const broke = lin(t, K(73, 'バリアが壊れて'), K(73, 'バリアが壊れて') + 0.8);
  const oil = lin(t, K(73, '過剰分泌'), K(73, '過剰分泌') + 1);
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <Emph t={t} at={L(72)} text="NG2　ナイロンタオルでゴシゴシ洗いすぎる" mode="drop" y={100} size={46} color={C.rose} sans />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 20}, (_, i) => {
            const row = Math.floor(i / 10), col = i % 10;
            const x = 400 + col * 116 + (row ? 58 : 0), y = 450 + row * 50;
            const drop = i % 3 === 1 ? broke : 0;
            return <rect key={i} x={x} y={y + drop * 60} width={108} height={42} rx={6} fill="rgba(255,217,138,0.08)" stroke={C.cyan} strokeWidth={2.5} opacity={lin(t, L(73) - 0.4, L(73)) * (1 - drop * 0.8)} transform={`rotate(${drop * (i % 2 ? 14 : -14)} ${x + 54} ${y + 21})`} />;
          })}
          {oil > 0 && Array.from({length: 10}, (_, i) => {
            const u = ((t - K(73, '過剰分泌')) * 0.6 + i / 10) % 1;
            return <circle key={i} cx={470 + i * 116} cy={470 - u * 180} r={10} fill={C.gold} opacity={(1 - u) * oil} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />;
          })}
          <g transform={`translate(${960 + scrub},380)`} opacity={lin(t, L(73), L(73) + 0.3) * (1 - broke)}>
            <rect x={-110} y={-40} width={220} height={70} rx={10} fill="rgba(243,236,224,0.12)" stroke={C.white} strokeWidth={3} />
            {Array.from({length: 8}, (_, i) => <line key={i} x1={-96 + i * 26} y1={-34} x2={-110 + i * 26} y2={24} stroke={C.white} strokeWidth={2} opacity={0.5} />)}
          </g>
        </svg>
        <Label t={t} at={L(73)} x={80} w={300} y={455} size={34} color={C.cyan}>肌のバリア</Label>
        <Label t={t} at={K(73, '硬いタオル')} x={1200} w={600} y={300} size={34} color={C.white}>硬いタオルで擦る</Label>
        <Label t={t} at={K(73, '過剰分泌')} y={640} size={50} color={C.gold}>かえって皮脂が過剰分泌</Label>
      </Ph>
      <Ph t={t} a={p2} b={p3}>
        <Emph t={t} at={L(74)} text="正解はこうです" mode="slide" y={100} size={60} color={C.cyan} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Profile t={t} x={140} y={240} scale={1.05} color={C.cyan} marks={[{part: '後頭部', at: K(75, '後頭部'), label: '後頭部', color: C.cyan}, {part: '耳の後ろ', at: K(75, '耳の後ろ'), label: '耳の後ろ', color: C.cyan}, {part: '首の後ろ', at: K(75, '首の後ろ'), label: '首の後ろ', color: C.cyan}]} />
        </svg>
        <Ring t={t} at={K(75, '1分半')} dur={2.4} cx={1250} cy={380} r={110} color={C.cyan}>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.white}}>1分半</div>
        </Ring>
        <Label t={t} at={K(75, 'ぬるま湯')} x={1080} w={340} y={520} size={32} color={C.white}>ぬるま湯で予洗い</Label>
        <Chip t={t} at={K(75, '爪を立てず')} x={1460} y={300} text="爪を立てる" color={C.gray} size={32} cross={K(75, '爪を立てず') + 0.4} />
        <Chip t={t} at={K(75, '指の腹')} x={1460} y={400} text="指の腹で優しく" color={C.cyan} size={32} />
        <Label t={t} at={K(75, 'シャンプー前')} x={1000} w={820} y={620} size={34} color={C.gray}>シャンプー前の予洗い</Label>
      </Ph>
      <Ph t={t} a={p3}>
        <Label t={t} at={L(76)} y={110} size={42} color={C.cyan}>体の洗い方と、風呂上がり</Label>
        <Card t={t} at={K(76, 'ナイロンタオル')} x={200} y={240} w={460} h={300} ico="towel" text="ナイロンタオルは捨てる" size={34} cross={K(76, '捨てて')} />
        <Card t={t} at={K(76, '泡と手のひら')} x={730} y={240} w={460} h={300} ico="foam" text="泡と手のひらで洗う" size={34} />
        <Card t={t} at={K(76, '保湿')} x={1260} y={240} w={460} h={300} icon="bottle" text={'首の後ろ・胸元を\n軽く保湿'} size={34} />
        <Emph t={t} at={K(76, '暴走')} text="皮脂の暴走を防ぐ" mode="wipe" y={640} size={58} color={C.cyan} />
      </Ph>
    </AbsoluteFill>
  );
};

// C2-25 NG3：ミントタブレットでごまかす
export const C2Mint: React.FC<P> = ({o}) => {
  const t = useT(o);
  const melt = lin(t, K(78, '消えません') - 0.8, K(78, '消えません') + 0.8);
  const feed = lin(t, K(79, '糖分'), K(79, 'エサ') + 0.8);
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(77)} text="NG3　ミントタブレットでごまかす" mode="pop" y={100} size={50} color={C.rose} sans />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={480} cy={450} r={110 * (1 - 0.6 * melt)} fill="rgba(255,217,138,0.08)" stroke={C.cyan} strokeWidth={4} opacity={lin(t, L(77) + 0.3, L(77) + 0.9) * (1 - 0.6 * melt)} style={{filter: `drop-shadow(0 0 12px ${C.cyan})`}} />
        <text x={480} y={464} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={38} opacity={lin(t, L(77) + 0.3, L(77) + 0.9) * (1 - melt)}>ミント</text>
        {Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const r = 190 + (i % 3) * 30;
          const show = i < 8 ? lin(t, L(78), L(78) + 0.5) : lin(t, K(79, 'エサ') + (i - 8) * 0.12, K(79, 'エサ') + (i - 8) * 0.12 + 0.3);
          return <Germ key={i} x={480 + r * Math.cos(a)} y={450 + r * Math.sin(a) * 0.8} s={1 + 0.5 * feed} k={show} t={t} i={i} />;
        })}
        {feed > 0 && Array.from({length: 10}, (_, i) => {
          const u = lin(t, K(79, '糖分') + i * 0.1, K(79, '糖分') + i * 0.1 + 1.2);
          const a = (i / 10) * Math.PI * 2;
          return <rect key={'s' + i} x={480 + 200 * u * Math.cos(a) - 6} y={450 + 160 * u * Math.sin(a) - 6} width={12} height={12} fill={C.white} opacity={(1 - u) * 0.9} />;
        })}
      </svg>
      <Label t={t} at={K(78, '細菌')} x={80} w={800} y={720} size={38} color={C.white}>直前のミントでは、細菌も乾燥も消えない</Label>
      <Label t={t} at={K(79, '糖分')} x={1000} w={820} y={230} size={36} color={C.gray}>糖分入りのタブレット ＝ 細菌のエサ</Label>
      <div style={{position: 'absolute', left: 1000, top: 340, width: 820, textAlign: 'center', opacity: lin(t, K(79, 'ミントの奥'), K(79, 'ミントの奥') + 0.5)}}>
        <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 56, color: C.cyan}}>ミントの奥から</span>
        <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 56, color: C.rose, opacity: lin(t, K(79, 'うっすら'), K(79, 'うっすら') + 0.8), filter: `blur(${(1 - lin(t, K(79, 'うっすら'), K(79, 'うっすら') + 0.8)) * 6}px)`}}>うっすら臭う</span>
      </div>
      <Emph t={t} at={K(79, '最悪の記憶')} text="女性の海馬に刻まれる最悪の記憶" mode="stamp" x={1000} w={820} y={500} size={44} color={C.rose} />
    </AbsoluteFill>
  );
};

// C2-26 口臭の正解は3つ：舌ブラシ・フロス・水か緑茶
export const C2Oral: React.FC<P> = ({o}) => {
  const t = useT(o);
  const strokes = t > K(81, '奥から') ? ((t - K(81, '奥から')) * 1.5) : 0;
  const four = lin(t, K(81, '残り4割'), K(81, '残り4割') + 1);
  return (
    <AbsoluteFill>
      <Emph t={t} at={L(80)} text="口臭の正解は3つだけ" mode="zoom" y={100} size={60} color={C.cyan} />
      {[0, 1, 2].map((i) => {
        const at = [K(81, '舌ブラシ'), K(81, 'デンタルフロス'), K(81, '水か緑茶')][i];
        const k = lin(t, at, at + 0.5);
        return <div key={i} style={{position: 'absolute', left: 150 + i * 560, top: 210, width: 500, height: 440, borderRadius: 20, border: `2px solid ${C.cyan}`, background: 'rgba(14,12,20,0.7)', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}} />;
      })}
      {/* 1 舌ブラシ */}
      <div style={{position: 'absolute', left: 150, top: 230, width: 500, textAlign: 'center', opacity: lin(t, K(81, '舌ブラシ'), K(81, '舌ブラシ') + 0.5)}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray}}>朝起きてすぐ</div>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 42, color: C.white}}>舌ブラシ</div>
        <div style={{position: 'relative', width: 220, height: 220, margin: '10px auto'}}>
          <Ico name="tongue" size={200} x={10} y={0} color={C.rose} />
          <svg width={220} height={220} style={{position: 'absolute', left: 0, top: 0}}>
            {strokes > 0 && strokes < 4 && <path d={`M110 ${60 + (strokes % 1) * 100}v-30`} stroke={C.cyan} strokeWidth={8} strokeLinecap="round" opacity={1 - (strokes % 1) * 0.6} />}
          </svg>
        </div>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.white, opacity: lin(t, K(81, '奥から'), K(81, '奥から') + 0.4)}}>奥から手前へ優しく3〜4回</div>
      </div>
      {/* 2 フロス */}
      <div style={{position: 'absolute', left: 710, top: 230, width: 500, textAlign: 'center', opacity: lin(t, K(81, 'デンタルフロス'), K(81, 'デンタルフロス') + 0.5)}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray}}>毎晩1分</div>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 42, color: C.white}}>デンタルフロス</div>
        <svg width={240} height={240} style={{margin: '0 auto', display: 'block'}}>
          <Donut cx={120} cy={120} r={86} w={30} segs={[{v: 0.6, color: C.gray, k: 1}, {v: 0.4, color: C.cyan, k: four}]} />
          <text x={120} y={134} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={900} fontSize={42} opacity={four}>4割</text>
        </svg>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.white, opacity: four}}>歯ブラシで落ちない残り4割</div>
      </div>
      {/* 3 水か緑茶 */}
      <div style={{position: 'absolute', left: 1270, top: 230, width: 500, textAlign: 'center', opacity: lin(t, K(81, '水か緑茶'), K(81, '水か緑茶') + 0.5)}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray}}>日中はミントの代わりに</div>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 42, color: C.white}}>水か緑茶</div>
        <div style={{position: 'relative', width: 220, height: 230, margin: '10px auto'}}>
          <Ico name="teacup" size={200} x={10} y={10} color={C.cyan} />
        </div>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.white, opacity: lin(t, K(81, 'こまめに'), K(81, 'こまめに') + 0.4)}}>こまめに飲む</div>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: lin(t, L(82), L(82) + 0.5)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.cyan}}>緑茶のカテキン</span>
        <span style={{fontFamily: F.sans, fontSize: 40, color: C.gray}}>→</span>
        {['加齢臭', 'アンモニア'].map((w) => (
          <span key={w} style={{position: 'relative', fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, padding: '6px 22px', border: `2px solid ${C.rose}`, borderRadius: 30, opacity: lin(t, K(82, w), K(82, w) + 0.4)}}>
            {w}
          </span>
        ))}
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, opacity: lin(t, K(82, '抑える'), K(82, '抑える') + 0.4)}}>などの皮膚ガスを内側から抑える</span>
      </div>
    </AbsoluteFill>
  );
};

// C2-27 身につけるものは仕組み化 → 6. 枕は「フェイスタオル巻き」
export const C2Rule6: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = L(85) - 0.2;
  const wrap = lin(t, K(85, 'タオルを巻いて'), K(85, 'タオルを巻いて') + 1);
  const toss = ease(lin(t, K(85, '洗濯カゴ'), K(85, '洗濯カゴ') + 1.2));
  const gearA = (t - o) * 60;
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={960} y={230} h={440} color={C.cyan} glow={0.6} draw={lin(t, L(83), L(83) + 1)} />
          <Odor t={t} at={K(83, '臭って')} x={560} y={330} n={3} h={130} />
          <Odor t={t} at={K(83, '臭って') + 0.3} x={1360} y={330} n={3} h={130} />
          <Odor t={t} at={K(83, '臭って') + 0.6} x={1300} y={700} n={3} h={130} />
        </svg>
        <Ico name="shirt" size={180} x={470} y={340} color={C.rose} draw={lin(t, K(83, '身につける'), K(83, '身につける') + 0.8)} />
        <Ico name="hanger" size={180} x={1270} y={340} color={C.rose} draw={lin(t, K(83, '身につける') + 0.2, K(83, '身につける') + 1)} />
        <Ico name="shoe" size={160} x={1220} y={690 - 40} color={C.rose} draw={lin(t, K(83, '身につける') + 0.4, K(83, '身につける') + 1.2)} />
        <Label t={t} at={L(83)} y={110} size={40} color={C.gray}>自分の体を完璧に洗っても</Label>
        <Emph t={t} at={K(83, '台無し')} until={L(84) - 0.2} text="身につけるものが臭えば台無し" mode="drop" x={0} w={1920} y={720} size={50} color={C.rose} />
        <div style={{position: 'absolute', left: 280, top: 620, opacity: lin(t, L(84), L(84) + 0.5)}}>
          <Ico name="gear" size={130} color={C.cyan} style={{transform: `rotate(${gearA}deg)`}} />
        </div>
        <Emph t={t} at={K(84, '仕組み化')} text="仕組み化して、頭を使わずに潰す" mode="type" x={0} w={1920} y={730} size={50} color={C.cyan} />
      </Ph>
      <Ph t={t} a={p2}>
        <Label t={t} at={L(85)} y={100} size={40} color={C.white}>衣類・アウター・靴の「復活臭」を断つ4つのルール</Label>
        <Steps t={t} items={RULES} active={0} at={L(85)} />
        <Emph t={t} at={L(85) + 0.3} text="6.　枕は「フェイスタオル巻き」で毎日交換" mode="slide" y={270} size={46} color={C.key} sans />
        <Ico name="pillow" size={300} x={300} y={360} color={C.gold} draw={lin(t, L(85), L(85) + 1)} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform={`translate(${449 + 601 * toss},${515 + 45 * toss}) scale(${1 - 0.45 * toss}) translate(-449,-515)`} opacity={wrap}>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={340 + i * 58} y={420} width={44 * wrap} height={190} rx={8} fill="rgba(255,217,138,0.12)" stroke={C.cyan} strokeWidth={3} />)}
          </g>
        </svg>
        <Ico name="basket" size={260} x={920} y={420} color={C.cyan} draw={lin(t, K(85, '洗濯カゴ') - 0.5, K(85, '洗濯カゴ') + 0.5)} />
        <Chip t={t} at={K(85, '枕カバー')} x={1300} y={380} text="枕カバーを毎日洗う" color={C.gray} size={32} cross={K(85, '無理')} />
        <div style={{position: 'absolute', left: 1300, top: 500, width: 460, textAlign: 'center', opacity: lin(t, K(85, '3秒'), K(85, '3秒') + 0.4)}}>
          <CountUp to={3} at={K(85, '3秒') - o} dur={0.8} suffix="秒" size={130} color={C.key} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white}}>で続く</div>
        </div>
      </Ph>
    </AbsoluteFill>
  );
};

// C2-28 7. シャツの襟元は月1回、40〜50℃のお湯＋酸素系漂白剤
export const C2Rule7: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pour = lin(t, K(87, '粉末'), K(87, '粉末') + 1.4);
  const soak = ease(lin(t, K(87, 'つけ置き') - 0.8, K(87, 'つけ置き') + 0.6));
  const clean = lin(t, K(87, 'リセット'), K(87, 'リセット') + 1);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(86)} y={100} size={40} color={C.white}>衣類・アウター・靴の「復活臭」を断つ4つのルール</Label>
      <Steps t={t} items={RULES} active={1} at={L(86)} />
      <Emph t={t} at={L(86) + 0.2} text="7.　シャツの襟元は月1回、40〜50℃のお湯＋酸素系漂白剤" mode="wipe" y={270} size={42} color={C.key} sans />
      <Card t={t} at={K(86, '冷たい水')} x={140} y={390} w={460} h={300} icon="radio" text={'冷たい水の\n通常洗濯'} sub="固まった皮脂は落ちない" size={38} color={C.gray} cross={K(86, '落ちません')} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(87), L(87) + 0.5)}}>
        <path d="M720 470h520l-50 230c-4 14-14 20-28 20H798c-14 0-24-6-28-20z" fill="none" stroke={C.cyan} strokeWidth={4} />
        <path d={`M736 ${540}q65 -14 130 0t130 0t130 0t130 0`} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.7} transform={`translate(${Math.sin(t * 2) * 10},0)`} />
        <path d="M736 540h490l-42 156c-3 10-10 14-20 14H800c-10 0-17-4-20-14z" fill="rgba(255,217,138,0.08)" />
        {pour > 0 && Array.from({length: 16}, (_, i) => {
          const u = ((t - K(87, '粉末')) * 1.2 + i / 16) % 1;
          return <circle key={i} cx={940 + ((i * 23) % 80)} cy={380 + u * 160} r={4} fill={C.white} opacity={(1 - u) * (1 - lin(t, K(87, 'つけ置き'), K(87, 'つけ置き') + 0.6))} />;
        })}
        <g transform={`translate(0,${soak * 120})`} opacity={lin(t, K(87, '溶かして'), K(87, '溶かして') + 0.5)}>
          <path d="M880 430l50 40 50-40M880 430l-30 30M980 430l30 30" fill="none" stroke={C.white} strokeWidth={5} strokeLinecap="round" />
          <path d="M870 446c40 26 80 26 120 0" fill="none" stroke={C.key} strokeWidth={6} opacity={1 - clean} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1290, top: 400, opacity: lin(t, K(87, '40〜50℃'), K(87, '40〜50℃') + 0.4)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.rose}}>40〜50℃</span>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.white}}>のお湯に粉末の酸素系漂白剤</div>
      </div>
      <Ring t={t} at={K(87, '30分')} dur={2} cx={1480} cy={610} r={80} color={C.cyan}>
        <CountUp to={30} at={K(87, '30分') - o} dur={2} suffix="分" size={52} color={C.white} />
      </Ring>
      <Label t={t} at={K(87, 'リセット')} x={600} w={1240} y={760} size={42} color={C.cyan}>酸化した脂が丸ごとリセット</Label>
    </AbsoluteFill>
  );
};

// C2-29 8. 洗えないジャケット・コートは「帰ったら即ブラッシング＋風通し」
export const C2Rule8: React.FC<P> = ({o}) => {
  const t = useT(o);
  const bad = lin(t, K(88, '皮脂と湿気'), K(88, '皮脂と湿気') + 0.6);
  const air = lin(t, K(89, '風通し'), K(89, '風通し') + 0.6);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(88)} y={100} size={40} color={C.white}>衣類・アウター・靴の「復活臭」を断つ4つのルール</Label>
      <Steps t={t} items={RULES} active={2} at={L(88)} />
      <Emph t={t} at={L(88) + 0.2} text="8.　洗えないジャケット・コートは「帰ったら即ブラッシング＋風通し」" mode="flip" y={270} size={38} color={C.key} sans />
      <div style={{position: 'absolute', left: 200, top: 360, width: 360, height: 360}}>
        <Ico name="closet" size={300} x={30} y={10} color={C.gray} draw={lin(t, L(88) + 0.6, L(88) + 1.6)} />
        <svg width={360} height={360} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {bad > 0 && Array.from({length: 6}, (_, i) => <circle key={i} cx={80 + (i * 47) % 200} cy={80 + ((i * 71) % 180) + Math.sin(t * 2 + i) * 6} r={6} fill={C.cyan} opacity={bad * 0.7} />)}
          <Odor t={t} at={K(88, '温床')} x={180} y={120} n={3} h={140} />
        </svg>
        <XMark k={lin(t, K(88, '温床') + 0.6, K(88, '温床') + 1.1)} />
      </div>
      <Label t={t} at={K(88, '脱いだまま')} x={140} w={480} y={740} size={30} color={C.gray}>脱いだまま押し込む</Label>
      <div style={{position: 'absolute', left: 740, top: 380, opacity: lin(t, L(89), L(89) + 0.5)}}>
        <Ico name="hanger" size={260} color={C.cyan} draw={lin(t, L(89), L(89) + 0.8)} />
        <svg width={420} height={300} style={{position: 'absolute', left: -60, top: 0, overflow: 'visible'}}>
          {air > 0 && [0, 1, 2, 3].map((i) => {
            const u = ((t * 0.6) + i / 4) % 1;
            return <path key={i} d={`M${u * 420} ${60 + i * 50}q30 -12 60 0`} fill="none" stroke={C.white} strokeWidth={3} opacity={air * (1 - Math.abs(u - 0.5) * 2)} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 230, top: -20, transform: `rotate(${Math.sin(t * 5) * 14}deg)`, opacity: lin(t, L(88) + 1, L(88) + 1.5)}}>
          <Icon name="brush" size={110} color={C.gold} />
        </div>
      </div>
      <Label t={t} at={K(89, '一晩')} x={660} w={440} y={680} size={32} color={C.white}>一晩は風通しの良い場所に</Label>
      <Label t={t} at={K(89, 'シーズン')} x={1180} w={620} y={400} size={32} color={C.gray}>シーズンに数回</Label>
      <Chip t={t} at={K(89, 'ドライ')} x={1220} y={470} w={540} text="ドライクリーニングだけ" color={C.gray} size={32} />
      <Chip t={t} at={K(89, '汗抜き')} x={1220} y={570} w={540} text="汗抜き（ウェットクリーニング）" color={C.cyan} size={32} />
    </AbsoluteFill>
  );
};

// C2-30 9. 靴は絶対に2日連続で履かない
export const C2Rule9: React.FC<P> = ({o}) => {
  const t = useT(o);
  const fill = lin(t, K(90, 'コップ1杯'), K(90, 'コップ1杯') + 1.6);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(90)} y={100} size={40} color={C.white}>衣類・アウター・靴の「復活臭」を断つ4つのルール</Label>
      <Steps t={t} items={RULES} active={3} at={L(90)} />
      <Emph t={t} at={L(90) + 0.2} text="9.　靴は絶対に2日連続で履かない" mode="pop" y={270} size={50} color={C.key} sans />
      <Ico name="shoe" size={260} x={160} y={390} color={C.cyan} draw={lin(t, K(90, '1日履いた'), K(90, '1日履いた') + 0.8)} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(90, 'コップ'), K(90, 'コップ') + 0.5)}}>
        <path d="M480 420h160l-18 230H498z" fill="none" stroke={C.white} strokeWidth={4} />
        <path d={`M${480 + 18 * (1 - 0.95 * fill)} ${650 - 220 * fill}h${160 - 36 * (1 - 0.95 * fill)}l${-18 * 0.95 * fill} ${220 * fill}H498z`} fill="rgba(255,217,138,0.3)" />
      </svg>
      <Label t={t} at={K(90, 'コップ1杯')} x={380} w={360} y={660} size={34} color={C.gold}>コップ1杯分の汗</Label>
      {[0, 1, 2, 3].map((i) => {
        const at = K(91, 'ローテーション') + i * 0.35;
        const k = lin(t, at, at + 0.4);
        const shoe = i % 2 === 0 ? 'A' : 'B';
        return (
          <div key={i} style={{position: 'absolute', left: 860 + i * 240, top: 380, width: 210, height: 230, borderRadius: 16, border: `2px solid ${C.line}`, background: 'rgba(14,12,20,0.7)', opacity: k, textAlign: 'center', paddingTop: 14, boxSizing: 'border-box'}}>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: C.gray}}>{i + 1}日目</div>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 70, color: shoe === 'A' ? C.cyan : C.gold}}>{shoe}</div>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: C.white}}>{shoe === 'A' ? 'Bは丸1日乾かす' : 'Aは丸1日乾かす'}</div>
          </div>
        );
      })}
      <Label t={t} at={K(91, '2足以上')} x={860} w={940} y={640} size={34} color={C.white}>2足以上をローテーション</Label>
      <Emph t={t} at={K(91, 'お座敷')} text="お座敷の店で「靴を脱ぐ恐怖」が消える" mode="under" y={740} size={46} color={C.cyan} />
    </AbsoluteFill>
  );
};

// C2-31 会う直前の「緊急リセット」4ステップ。待ち合わせ30分前のトイレで
export const C2ResetIntro: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sweep = lin(t, K(93, '30分前'), K(93, '30分前') + 1.4);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(92)} y={110} size={40} color={C.gray}>女性と会う直前に、今すぐできる</Label>
      <Emph t={t} at={K(92, '緊急リセット')} text="緊急リセット" mode="flip" y={180} size={96} color={C.key} />
      {[0, 1, 2, 3].map((i) => {
        const at = K(92, '4ステップ') + i * 0.25;
        const k = lin(t, at, at + 0.4);
        return <div key={i} style={{position: 'absolute', left: 760 + i * 110, top: 330, width: 70, height: 70, borderRadius: 35, border: `3px solid ${C.key}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 32, color: C.white, opacity: k, transform: `scale(${0.5 + 0.5 * k})`}}>{i + 1}</div>;
      })}
      <div style={{position: 'absolute', left: 260, top: 470, width: 300, textAlign: 'center', opacity: lin(t, L(93), L(93) + 0.4)}}>
        <svg width={200} height={200} style={{display: 'block', margin: '0 auto'}}>
          <circle cx={100} cy={100} r={70} fill="rgba(255,217,138,0.08)" stroke={C.gray} strokeWidth={4} />
          <text x={100} y={112} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>ミント</text>
          <path d="M30 30L170 170M170 30L30 170" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(93, '代わりに'), K(93, '代わりに') + 0.5)} />
        </svg>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray}}>ミントを噛む代わりに</div>
      </div>
      <div style={{position: 'absolute', left: 810, top: 450, width: 300, textAlign: 'center', opacity: lin(t, K(93, '待ち合わせ'), K(93, '待ち合わせ') + 0.4)}}>
        <svg width={220} height={220} style={{display: 'block', margin: '0 auto'}}>
          <circle cx={110} cy={110} r={90} fill="none" stroke={C.cyan} strokeWidth={4} />
          <path d={`M110 110L110 20A90 90 0 ${sweep > 0.5 ? 1 : 0} 1 ${110 + 90 * Math.sin(sweep * Math.PI)} ${110 - 90 * Math.cos(sweep * Math.PI)}Z`} fill={C.cyanSoft} />
          <line x1={110} y1={110} x2={110 + 70 * Math.sin(sweep * Math.PI)} y2={110 - 70 * Math.cos(sweep * Math.PI)} stroke={C.key} strokeWidth={6} strokeLinecap="round" />
        </svg>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: C.white}}>待ち合わせ30分前</div>
      </div>
      <div style={{position: 'absolute', left: 1360, top: 450, width: 300, textAlign: 'center', opacity: lin(t, K(93, 'トイレ'), K(93, 'トイレ') + 0.4)}}>
        <Ico name="door" size={220} color={C.cyan} draw={lin(t, K(93, 'トイレ'), K(93, 'トイレ') + 0.8)} />
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: C.white}}>トイレで</div>
      </div>
    </AbsoluteFill>
  );
};

// C2-32 10. 水で強めに口をゆすぐ／11. 緑茶をゆっくり一口〜二口
export const C2ResetA: React.FC<P> = ({o}) => {
  const t = useT(o);
  const swirl = t > L(94) ? (t - L(94)) * 5 : 0;
  const away = lin(t, K(94, '一気に'), K(94, '一気に') + 1.2);
  const sip = (n: number) => lin(t, K(95, '一口') + n * 0.9, K(95, '一口') + n * 0.9 + 0.8);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(94)} y={100} size={38} color={C.white}>デート・商談「直前30分」の緊急リセット</Label>
      <Steps t={t} items={RESETS} active={t < L(95) ? 0 : 1} at={L(94)} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={960} y1={270} x2={960} y2={820} stroke={C.line} strokeWidth={2} opacity={lin(t, L(95), L(95) + 0.5)} />
      </svg>
      <Label t={t} at={L(94)} x={80} w={860} y={270} size={40} color={C.key}>10.　水で強めに口をゆすぐ</Label>
      <div style={{position: 'absolute', left: 200, top: 380, opacity: lin(t, L(94), L(94) + 0.5)}}>
        <Ico name="mouth" size={260} color={C.cyan} />
        <svg width={260} height={260} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={130} cy={130} rx={50 + i * 22} ry={16 + i * 6} fill="none" stroke={C.cyan} strokeWidth={2} strokeDasharray="20 14" strokeDashoffset={swirl * (20 + i * 8)} opacity={0.7 * (1 - away * 0.5)} />)}
        </svg>
      </div>
      {['コーヒー', '食べかす', '口内の乾燥'].map((w, i) => (
        <Chip key={w} t={t} at={K(94, w === '口内の乾燥' ? '乾燥' : w)} x={540 + away * 140} y={380 + i * 90} text={w} color={C.gray} size={30} until={K(94, '一気に') + 0.8} />
      ))}
      <Label t={t} at={K(94, '一気に')} x={80} w={860} y={690} size={36} color={C.cyan}>一気に洗い流す</Label>
      <Label t={t} at={L(95)} x={980} w={860} y={270} size={40} color={C.key}>11.　緑茶をゆっくり一口〜二口</Label>
      <div style={{position: 'absolute', left: 1100, top: 380, opacity: lin(t, L(95), L(95) + 0.5)}}>
        <Ico name="teacup" size={260} color={C.cyan} draw={lin(t, L(95), L(95) + 0.8)} />
        <svg width={260} height={260} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[0, 1].map((n) => <circle key={n} cx={130 + 300 * sip(n)} cy={100 - 60 * Math.sin(Math.PI * sip(n))} r={12} fill={C.cyan} opacity={sip(n) > 0 && sip(n) < 1 ? 1 : 0} />)}
        </svg>
      </div>
      <div style={{position: 'absolute', left: 1440, top: 420, opacity: lin(t, K(95, '一口'), K(95, '一口') + 0.4)}}>
        {['一口', '二口'].map((w, n) => <div key={w} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: sip(n) >= 1 ? C.cyan : C.gray, margin: '6px 0'}}>{w}</div>)}
      </div>
      <Chip t={t} at={K(95, 'カテキン')} x={1020} y={680} text="カテキンの消臭作用" color={C.cyan} size={30} />
      <Chip t={t} at={K(95, '潤します')} x={1420} y={680} text="口内を潤す" color={C.cyan} size={30} />
    </AbsoluteFill>
  );
};

// C2-33 12. 無香料の汗拭きシートで押さえる／13. 鼻呼吸、舌を上あごに
export const C2ResetB: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pts = ['耳の後ろ', '首の後ろ', 'うなじ'];
  const press = (i: number) => {
    const at = K(96, pts[i]);
    return t > at ? Math.max(0, Math.sin(Math.min(Math.PI, (t - at) * 4))) : 0;
  };
  const touch = ease(lin(t, K(99, 'ピタッと') - 0.4, K(99, 'ピタッと') + 0.6));
  const p2 = L(98) - 0.2;
  return (
    <AbsoluteFill>
      <Label t={t} at={L(96)} y={100} size={38} color={C.white}>デート・商談「直前30分」の緊急リセット</Label>
      <Steps t={t} items={RESETS} active={t < L(98) ? 2 : 3} at={L(96)} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={960} y1={270} x2={960} y2={820} stroke={C.line} strokeWidth={2} opacity={lin(t, L(98), L(98) + 0.5)} />
      </svg>
      <div style={{position: 'absolute', left: 80, top: 265, width: 860, textAlign: 'center', fontFamily: F.serif, fontWeight: 700, fontSize: 34, color: C.key, lineHeight: 1.4, opacity: lin(t, L(96), L(96) + 0.5)}}>12.　無香料の汗拭きシートで<br />「耳の後ろ・首の後ろ・うなじ」だけ軽く押さえる</div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(96), L(96) + 0.5)}}>
        <Profile t={t} x={90} y={380} scale={0.9} color={C.cyan} marks={pts.map((p) => ({part: p, at: K(96, p), color: C.cyan}))} />
        {pts.map((p, i) => {
          const [hx, hy] = HEAD_PT[p];
          const k = press(i);
          return <rect key={p} x={90 + hx * 0.9 + 14 + (1 - k) * 30} y={380 + hy * 0.9 - 26} width={50} height={52} rx={6} fill="rgba(243,236,224,0.2)" stroke={C.white} strokeWidth={2} opacity={k} />;
        })}
      </svg>
      <Chip t={t} at={K(96, '無香料')} x={560} y={430} text="無香料" color={C.cyan} size={30} />
      <Chip t={t} at={K(96, '香料入り')} x={560} y={520} text="香料入り" color={C.gray} size={30} cross={K(96, 'NG')} />
      <Chip t={t} at={K(96, 'メンソール')} x={560} y={610} text="メンソール強め" color={C.gray} size={30} cross={K(96, 'NG') + 0.2} />
      <Label t={t} at={L(97)} x={80} w={860} y={760} size={32} color={C.white}>皮脂が溜まるピンポイントだけを静かに</Label>
      <Ph t={t} a={p2}>
        <div style={{position: 'absolute', left: 980, top: 265, width: 860, textAlign: 'center', fontFamily: F.serif, fontWeight: 700, fontSize: 34, color: C.key, lineHeight: 1.4}}>13.　鼻呼吸を確認し、<br />舌を上あごに軽くつける</div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {/* 口の中の断面：上あご（固定）と舌（上がる） */}
          <path d="M1060 520C1160 420 1360 420 1460 520" fill="none" stroke={C.cyan} strokeWidth={5} />
          <text x={1260} y={430} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontSize={28}>上あご</text>
          <path d={`M1080 650C1180 ${590 - 90 * touch} 1340 ${590 - 90 * touch} 1440 650`} fill={C.roseSoft} stroke={C.rose} strokeWidth={5} />
          <text x={1260} y={700} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={30}>舌</text>
          {t > K(99, '鼻で息') && [0, 1, 2].map((i) => {
            const u = ((t - K(99, '鼻で息')) * 0.8 + i / 3) % 1;
            return <path key={i} d={`M${1520 + u * 200} ${470 - u * 40}l20 -6`} stroke={C.cyan} strokeWidth={4} opacity={1 - u} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 1560, top: 370, opacity: lin(t, L(98), L(98) + 0.5)}}>
          <Icon name="nose" size={120} color={C.cyan} />
        </div>
        <Chip t={t} at={K(98, '口呼吸')} x={1520} y={540} text="口呼吸" color={C.gray} size={30} cross={K(98, '乾き')} />
        <Label t={t} at={K(98, '数分で')} x={1460} w={400} y={620} size={28} color={C.rose}>数分で乾き、口臭が復活</Label>
        <Label t={t} at={K(99, '唾液')} x={980} w={860} y={760} size={38} color={C.cyan}>唾液の分泌が保たれる</Label>
      </Ph>
    </AbsoluteFill>
  );
};

// C2-34 すべては「体の中身のコンディション」で繋がる → 最初の土台は睡眠 → 次の章
export const C2Next: React.FC<P> = ({o}) => {
  const t = useT(o);
  const nodes: [string, number, number][] = [['ミドル脂臭', 520, 250], ['疲労臭', 1400, 250], ['口臭', 520, 600], ['顔の炎症', 1400, 600]];
  const p2 = L(102) - 0.2;
  const p3 = L(104) - 0.2;
  const next = E(104) + 0.1;
  return (
    <AbsoluteFill>
      <Ph t={t} b={p2}>
        <Label t={t} at={L(100)} y={110} size={40} color={C.gray}>ここまでで、一つの真実に気づいたはず</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {nodes.map(([w, x, y]) => {
            const g = lin(t, K(101, w) + 0.3, K(101, w) + 1);
            return <line key={w} x1={x} y1={y} x2={x + (960 - x) * g} y2={y + (430 - y) * g} stroke={C.cyan} strokeWidth={4} style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />;
          })}
          <circle cx={960} cy={430} r={170} fill="rgba(255,217,138,0.08)" stroke={C.cyan} strokeWidth={4} opacity={lin(t, K(101, '体の中身'), K(101, '体の中身') + 0.5)} style={{filter: `drop-shadow(0 0 ${20 * lin(t, K(101, '繋がって'), K(101, '繋がって') + 0.8)}px ${C.cyan})`}} />
        </svg>
        {nodes.map(([w, x, y]) => (
          <div key={w} style={{position: 'absolute', left: x - 170, top: y - 50, width: 340, height: 100, borderRadius: 50, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, opacity: lin(t, K(101, w), K(101, w) + 0.4)}}>{w}</div>
        ))}
        <div style={{position: 'absolute', left: 790, top: 370, width: 340, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 40, color: C.white, lineHeight: 1.4, opacity: lin(t, K(101, '体の中身'), K(101, '体の中身') + 0.5)}}>体の中身の<br />コンディション</div>
      </Ph>
      <Ph t={t} a={p2} b={p3}>
        <Emph t={t} at={L(102)} text="慢性炎症を止める「最初の土台」は？" mode="type" y={180} size={60} color={C.white} />
        <div style={{position: 'absolute', left: 560, top: 650, width: 800, height: 70, borderRadius: 10, border: `3px solid ${C.cyan}`, background: 'rgba(255,217,138,0.08)', opacity: lin(t, K(102, '最初の土台'), K(102, '最初の土台') + 0.5), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.cyan}}>最初の土台</div>
        <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 180, color: C.cyan, opacity: lin(t, K(102, '最初の土台') + 0.6, K(102, '最初の土台') + 1.2) * (1 - lin(t, L(103) - 0.3, L(103))), transform: `scale(${1 + 0.06 * Math.sin(t * 4)})`}}>？</div>
        <Card t={t} at={K(103, '筋トレ')} x={480} y={360} w={420} h={260} icon="dumbbell" text="筋トレ" size={48} cross={K(103, 'ありません')} />
        <Card t={t} at={K(103, '食事')} x={1020} y={360} w={420} h={260} icon="plate" text="食事" size={48} cross={K(103, 'ありません') + 0.3} />
      </Ph>
      <Ph t={t} a={p3} b={next}>
        <Label t={t} at={L(104)} y={200} size={44} color={C.gray}>すべてを支配している大元は</Label>
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
          <Icon name="moon" size={200} color={C.cyan} draw={lin(t, L(104), L(104) + 0.8)} />
        </div>
        <Emph t={t} at={K(104, '睡眠')} text="睡眠" mode="zoom" y={540} size={140} color={C.cyan} />
      </Ph>
      <Ph t={t} a={next}>
        <ChapterTitle no="NEXT ─ CHAPTER 03" title={'「睡眠」の崩壊と炎症ループ'} at={next - o} />
      </Ph>
    </AbsoluteFill>
  );
};

export const CH2_SCENES: Record<string, React.FC<P>> = {
  C2Title, C2Filter, C2Route, C2Race, C2Memory, C2Tshirt, C2Heart, C2Shutter, C2Counter, C2Heat, C2Coffee, C2Folder, C2Adapt, C2Gap,
  C2Pillow, C2Tissue, C2Four, C2Middle, C2Gas, C2Teeth, C2Mouth, C2Fabric, C2NgPerfume, C2Natural, C2Towel, C2Mint, C2Oral,
  C2Rule6, C2Rule7, C2Rule8, C2Rule9, C2ResetIntro, C2ResetA, C2ResetB, C2Next,
};
