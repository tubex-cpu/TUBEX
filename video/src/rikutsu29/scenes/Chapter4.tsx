// 第4章 土台②「食事と腸内環境」で焦げと錆を止める（台本 4001〜4077）C4-00〜C4-36
// 動きのきっかけは台本の行（L/E）と、行の中の言葉の位置（K）から取る。秒は直書きしない。
// どの場面も2〜4秒ごとに何かが変わる（言葉の位置で出る要素＋全場面でゆっくり動くカメラ）。
import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import tl4 from '../../../../episodes/rikutsu-029-body-science/video/part4_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {ChapterTitle, CountUp, Silhouette} from '../components/parts';
import {FemaleSil, LineFace} from '../components/face';
import {Label} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl4 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(4000 + n)];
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
// 行の頭で前の絵から次の絵へ切り替える
const ph = (t: number, at: number) => lin(t, at - 0.3, at + 0.3);
const BROWN = '#9a5a2a';

// ゆっくり動くカメラ（寄る・引く・横に流れる を場面ごとに変える）
const Cam: React.FC<{t: number; o: number; mode?: 'in' | 'out' | 'pan' | 'rise'; origin?: string; children: React.ReactNode}> = ({t, o, mode = 'in', origin = '50% 45%', children}) => {
  const u = Math.max(0, t - o);
  const s = mode === 'in' ? 1 + Math.min(0.04, u * 0.0018) : mode === 'out' ? 1.04 - Math.min(0.04, u * 0.0018) : 1.02;
  const tx = mode === 'pan' ? 20 - Math.min(40, u * 1.4) : 0;
  const ty = mode === 'rise' ? 14 - Math.min(28, u * 1.1) : 0;
  return <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

// ── 強調テロップ（出し方を場面ごとに変える） ──
type EP = {t: number; at: number; until?: number; x?: number; y: number; w?: number; size?: number; color?: string; children: string; sans?: boolean};
const tx = (size: number, color: string, sans?: boolean): React.CSSProperties => ({fontFamily: sans ? F.sans : F.serif, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: 'nowrap', textShadow: '0 0 24px rgba(255,214,150,0.25)'});
const out = (t: number, until?: number) => (until !== undefined ? 1 - lin(t, until, until + 0.4) : 1);
const Box: React.FC<{x: number; y: number; w: number; op: number; children: React.ReactNode}> = ({x, y, w, op, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', justifyContent: 'center', opacity: op}}>{children}</div>
);
// 下からせり上がる（枠の中から）
const Rise: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.55));
  return <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}><div style={{overflow: 'hidden', padding: '6px 12px'}}><div style={{...tx(size, color, sans), transform: `translateY(${(1 - e) * 120}%)`}}>{children}</div></div></Box>;
};
// 横から滑り込む
const Slide: React.FC<EP & {from?: 'l' | 'r'}> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, from = 'l', sans}) => {
  const e = ease(lin(t, at, at + 0.6));
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.35) * out(t, until)}><div style={{...tx(size, color, sans), transform: `translateX(${(1 - e) * (from === 'l' ? -300 : 300)}px)`}}>{children}</div></Box>;
};
// 1文字ずつ打ち出す
const Typer: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, sans}) => {
  const n = Math.floor(lin(t, at, at + children.length * 0.08) * children.length + 0.001);
  return <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}><div style={{...tx(size, color, sans), position: 'relative'}}><span style={{opacity: 0}}>{children}</span><span style={{position: 'absolute', left: 0, top: 0}}>{children.slice(0, n)}</span></div></Box>;
};
// 奥から寄ってくる
const Zoom: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.6));
  return <Box x={x} y={y} w={w} op={e * out(t, until)}><div style={{...tx(size, color, sans), transform: `scale(${1.8 - 0.8 * e})`, filter: `blur(${(1 - e) * 10}px)`}}>{children}</div></Box>;
};
// はんこ
const Stamp: React.FC<EP & {rot?: number}> = ({t, at, until, x = 0, y, w = 1920, size = 72, color = C.rose, children, rot = -5, sans}) => {
  const e = ease(lin(t, at, at + 0.32));
  const b = Math.sin(Math.PI * lin(t, at + 0.32, at + 0.55)) * 0.06;
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.12) * out(t, until)}><div style={{...tx(size, color, sans), padding: '8px 32px', border: `5px solid ${color}`, borderRadius: 12, transform: `rotate(${rot}deg) scale(${2.3 - 1.3 * e - b})`, background: 'rgba(14,12,20,0.78)'}}>{children}</div></Box>;
};
// 線で四角く囲む
const Boxed: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 56, color = C.cyan, children, sans}) => {
  const d = lin(t, at + 0.2, at + 1.1);
  return (
    <Box x={x} y={y} w={w} op={lin(t, at, at + 0.4) * out(t, until)}>
      <div style={{position: 'relative', padding: '12px 38px'}}>
        <div style={tx(size, C.white, sans)}>{children}</div>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <rect x={0.5} y={1} width={99} height={98} rx={4} fill="none" stroke={color} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} vectorEffect="non-scaling-stroke" style={{filter: `drop-shadow(0 0 8px ${color})`}} />
        </svg>
      </div>
    </Box>
  );
};
// カードが裏返る
const Flip: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.7));
  return <Box x={x} y={y} w={w} op={lin(t, at, at + 0.2) * out(t, until)}><div style={{perspective: 900}}><div style={{...tx(size, color, sans), transform: `rotateY(${(1 - e) * 90}deg)`, padding: '10px 38px', borderRadius: 14, background: 'rgba(255,122,46,0.10)', border: `2px solid ${C.key}`}}>{children}</div></div></Box>;
};
// 左から拭うように出る
const Wipe: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, sans}) => {
  const e = lin(t, at, at + 0.8);
  return <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}><div style={{...tx(size, color, sans), clipPath: `inset(0 ${100 - 100 * e}% 0 0)`}}>{children}</div></Box>;
};
// 字間が詰まりながら現れる
const Spread: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 60, color = C.white, children, sans}) => {
  const e = ease(lin(t, at, at + 0.9));
  return <Box x={x} y={y} w={w} op={e * out(t, until)}><div style={{...tx(size, color, sans), letterSpacing: 4 + (1 - e) * 36}}>{children}</div></Box>;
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
// 1文字ずつ弾む（拡大して戻る）
const Pop: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 64, color = C.white, children, sans}) => (
  <Box x={x} y={y} w={w} op={out(t, until)}>
    <div style={tx(size, color, sans)}>
      {children.split('').map((c, i) => {
        const u = lin(t, at + i * 0.05, at + i * 0.05 + 0.35);
        const s = u <= 0 ? 0 : 1 + 0.35 * Math.sin(Math.PI * u);
        return <span key={i} style={{display: 'inline-block', opacity: u > 0 ? 1 : 0, transform: `scale(${s})`}}>{c}</span>;
      })}
    </div>
  </Box>
);
// 色の帯が走って、その上に文字が残る
const Slab: React.FC<EP> = ({t, at, until, x = 0, y, w = 1920, size = 56, color = C.key, children, sans}) => {
  const a = ease(lin(t, at, at + 0.4));
  const b = ease(lin(t, at + 0.35, at + 0.75));
  return (
    <Box x={x} y={y} w={w} op={(t >= at ? 1 : 0) * out(t, until)}>
      <div style={{position: 'relative', padding: '8px 30px'}}>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: `${b * 100}%`, right: `${(1 - a) * 100}%`, background: color, opacity: 0.9}} />
        <div style={{position: 'absolute', inset: 0, borderBottom: `4px solid ${color}`, clipPath: `inset(0 ${(1 - b) * 100}% 0 0)`}} />
        <div style={{...tx(size, C.white, sans), opacity: b}}>{children}</div>
      </div>
    </Box>
  );
};

// ── 小さな部品 ──
// 食べ物・飲み物の線画（120×120）
const FP: Record<string, string> = {
  rice: 'M18 60h84c0 24-18 40-42 40S18 84 18 60zM30 60c0-14 14-24 30-24s30 10 30 24M44 100h32',
  bread: 'M24 50c0-16 16-26 36-26s36 10 36 26c0 6-4 10-8 10v38H32V60c-4 0-8-4-8-10zM46 70l6 6M64 66l6 6',
  noodle: 'M18 62h84c0 22-18 38-42 38S18 84 18 62zM34 62c4-10 8-10 12 0s8 10 12 0 8-10 12 0 8 10 12 0M70 16L54 58M86 20L66 58',
  cup: 'M38 30h44l-6 74H44zM34 30h52M64 30l8-18h12M42 56h36',
  onigiri: 'M60 16C40 16 16 80 22 96c4 8 72 8 76 0 6-16-18-80-38-80zM42 72h36v26H42z',
  apple: 'M60 34c-10-8-36-8-40 18-4 24 14 52 28 52 6 0 8-4 12-4s6 4 12 4c14 0 32-28 28-52-4-26-30-26-40-18zM60 34c0-10 4-18 12-22',
  fried: 'M26 64c0-22 16-34 34-34s34 12 34 34-16 34-34 34-34-12-34-34zM44 54l5 5M66 50l5 5M54 72l5 5M74 70l5 5M40 76l4 4',
  beer: 'M28 36h46v68H28zM74 50h12c6 0 8 4 8 10v18c0 6-2 10-8 10H74M28 36c0-10 10-14 16-10 4-8 18-8 22 0 6-4 14 0 8 10M40 50v42M52 50v42M62 50v42',
  glass: 'M36 22h48l-4 84H40zM46 46h14v14H46zM60 62h14v14H60z',
  water: 'M38 26h44l-6 80H44zM40 54c8 5 32 5 40 0M60 66c-5 8-7 12-7 16a7 7 0 0 0 14 0c0-4-2-8-7-16z',
  can: 'M40 24h40v80H40zM40 34h40M40 94h40M52 18h16M48 52h24v24H48z',
  energy: 'M44 14h32v92H44zM64 36l-12 24h14l-10 26',
  pack: 'M36 38l12-18h24l12 18v68H36zM36 38h48M66 20l10-12M48 60c6-8 18-8 24 0-2 14-10 20-12 26-2-6-10-12-12-26z',
  sugar: 'M36 52l24-12 24 12v28l-24 12-24-12zM36 52l24 12 24-12M60 64v28',
  miso: 'M18 58h84c0 24-18 40-42 40S18 82 18 58zM44 46c0-8 6-8 6-16M62 46c0-8 6-8 6-16M24 58c10-6 62-6 72 0',
  fish: 'M14 60c16-20 50-26 72-8l18-14v44l-18-14c-22 18-56 12-72-8zM32 56a3 3 0 1 0 0.1 0M58 46c4 8 4 20 0 28',
  leaf: 'M60 104C30 90 22 56 40 26c14 22 42 30 40 56-2 14-10 20-20 22zM60 104c0-24-6-46-18-70',
  egg: 'M60 16c-20 0-34 34-34 54 0 22 16 34 34 34s34-12 34-34c0-20-14-54-34-54z',
  nut: 'M60 16c-18 10-30 40-26 62 4 18 18 26 26 26s22-8 26-26c4-22-8-52-26-62zM60 30v60',
  yogurt: 'M30 38h60l-8 64H38zM26 26h68v12H26z',
  tea: 'M26 44h60v30c0 18-12 30-30 30S26 92 26 74zM86 52h8c8 0 8 18 0 18h-8M44 34c0-8 6-8 6-14M60 34c0-8 6-8 6-14',
  coffee: 'M30 40h52l-6 64H36zM26 40h60M42 60c10 6 18 6 28 0',
  soda: 'M42 14h36v14l8 12v66H34V40l8-12zM52 62a3 3 0 1 0 0.1 0M66 76a3 3 0 1 0 0.1 0M54 88a3 3 0 1 0 0.1 0',
  sun: 'M60 40a20 20 0 1 0 0.1 0M60 10v14M60 96v14M10 60h14M96 60h14M25 25l10 10M85 85l10 10M95 25L85 35M25 95l10-10',
  bolt: 'M68 10L34 66h24l-8 44 36-58H62z',
  gut: 'M30 28h60c10 0 10 16 0 16H30c-10 0-10 16 0 16h60c10 0 10 16 0 16H30c-10 0-10 16 0 16h60',
  liver: 'M14 54c0-18 30-26 60-26 18 0 34 6 34 16 0 18-34 50-62 50-20 0-32-20-32-40zM56 30c-4 20-4 40 4 62',
  folder: 'M12 32h36l10 12h50v58H12z',
  basket: 'M16 50h88l-10 50H26zM30 50l16-30M90 50L74 20M40 64v24M60 64v24M80 64v24',
  tray: 'M10 40h100v50H10zM20 50h36v30H20zM64 50h36v30H64z',
  pasta: 'M18 66h84c-4 18-20 30-42 30S22 84 18 66zM36 66c0-16 8-24 24-24s24 8 24 24M76 18l-22 44',
  salad: 'M18 60h84c0 24-18 40-42 40S18 84 18 60zM36 60c-4-14 6-24 16-18 4-12 22-12 24 2 10-4 18 6 14 16',
  menu: 'M20 18h38v86H20zM62 18h38v86H62zM28 36h22M28 50h22M28 64h22M70 36h22M70 50h22M70 64h22',
  edamame: 'M22 70c10-30 40-46 70-40 8 2 8 10 2 14-22 14-42 28-62 32-8 2-12 0-10-6zM46 52a6 6 0 1 0 0.1 0M64 44a6 6 0 1 0 0.1 0',
  skewer: 'M14 106L106 14M36 74l10 10 14-14-10-10zM56 54l10 10 14-14-10-10z',
  calendar: 'M20 28h80v74H20zM20 46h80M40 18v18M80 18v18',
  pancake: 'M16 70c0-8 20-14 44-14s44 6 44 14-20 14-44 14-44-6-44-14zM16 70v10c0 8 20 14 44 14s44-6 44-14V70M16 56c0-8 20-14 44-14s44 6 44 14-20 14-44 14-44-6-44-14zM16 56v10M104 56v10',
  smoke: 'M40 100c-10-14 10-22 0-36s10-22 0-36M64 100c-10-14 10-22 0-36s10-22 0-36M88 100c-10-14 10-22 0-36s10-22 0-36',
};
const FIcon: React.FC<{name: string; size?: number; color?: string; draw?: number; sw?: number}> = ({name, size = 120, color = C.cyan, draw = 1, sw = 4}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" style={{overflow: 'visible'}}>
    <path d={FP[name] ?? FP.rice} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 6px ${color})`}} />
  </svg>
);
// アイコン＋文字の札
const Tile: React.FC<{t: number; at: number; until?: number; x: number; y: number; w?: number; h?: number; icon: string; text: string; color?: string; cross?: number; size?: number; sub?: string}> = ({t, at, until, x, y, w = 300, h = 250, icon, text, color = C.cyan, cross, size = 34, sub}) => {
  const k = lin(t, at, at + 0.5) * out(t, until);
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, border: `2px solid ${xk > 0 ? C.rose : color}`, background: 'rgba(14,12,20,0.72)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
      <FIcon name={icon} size={h > 200 ? 110 : 84} color={xk > 0 ? C.gray : color} draw={k} />
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, textAlign: 'center', lineHeight: 1.25, padding: '0 10px'}}>{text}</div>
      {sub && <div style={{fontFamily: F.sans, fontSize: 24, color: C.gray, textAlign: 'center'}}>{sub}</div>}
      {cross !== undefined && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M14 14L86 86M86 14L14 86" stroke={C.rose} strokeWidth={2.4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} vectorEffect="non-scaling-stroke" style={{filter: `drop-shadow(0 0 6px ${C.rose})`}} />
        </svg>
      )}
    </div>
  );
};
// 心の声（しっぽ付きの吹き出し）
const Thought: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string; size?: number; tail?: 'l' | 'r' | 'none'}> = ({t, at, until, x, y, text, color = C.rose, size = 36, tail = 'l'}) => {
  const k = lin(t, at, at + 0.45) * out(t, until);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: k, transform: `scale(${0.85 + 0.15 * ease(k)})`, transformOrigin: tail === 'r' ? '100% 100%' : '0% 100%'}}>
      <div style={{padding: '14px 28px', borderRadius: 28, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.88)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, whiteSpace: 'nowrap'}}>{text}</div>
      {tail !== 'none' && <div style={{position: 'absolute', [tail === 'l' ? 'left' : 'right']: 36, bottom: -14, width: 24, height: 24, background: 'rgba(14,12,20,0.95)', borderRight: `2px solid ${color}`, borderBottom: `2px solid ${color}`, transform: 'rotate(45deg)'}} />}
    </div>
  );
};
// 小さな札（文字だけ）
const Chip: React.FC<{t: number; at: number; until?: number; x: number; y: number; text: string; color?: string; size?: number}> = ({t, at, until, x, y, text, color = C.cyan, size = 32}) => {
  const k = lin(t, at, at + 0.4) * out(t, until);
  return <div style={{position: 'absolute', left: x, top: y, padding: '8px 22px', borderRadius: 40, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.8)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, whiteSpace: 'nowrap', opacity: k, transform: `translateX(${(1 - ease(k)) * 30}px)`}}>{text}</div>;
};
// 番号つきの見出し（ヘルシー風NG・酒のルール）
const NumHead: React.FC<{t: number; at: number; no: string; text: string; color?: string; size?: number}> = ({t, at, no, text, color = C.rose, size = 46}) => {
  const k = ease(lin(t, at, at + 0.6));
  return (
    <div style={{position: 'absolute', left: 100, right: 100, top: 104, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, opacity: k}}>
      <div style={{width: 92, height: 92, borderRadius: 46, border: `4px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 44, color, transform: `rotate(${(1 - k) * -180}deg)`, boxShadow: `0 0 20px ${color}`}}>{no}</div>
      <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: size, color: C.white, whiteSpace: 'nowrap', clipPath: `inset(0 ${100 - 100 * lin(t, at + 0.2, at + 1)}% 0 0)`}}>{text}</div>
    </div>
  );
};
// 角砂糖（3Dの箱）
const Cube: React.FC<{x: number; y: number; s?: number; op?: number; color?: string}> = ({x, y, s = 40, op = 1, color = C.white}) => (
  <g transform={`translate(${x},${y})`} opacity={op}>
    <path d={`M0 ${-s * 0.5}L${s * 0.9} 0L0 ${s * 0.5}L${-s * 0.9} 0Z`} fill="rgba(243,236,224,0.25)" stroke={color} strokeWidth={2.5} />
    <path d={`M${-s * 0.9} 0V${s}L0 ${s * 1.5}V${s * 0.5}ZM${s * 0.9} 0V${s}L0 ${s * 1.5}V${s * 0.5}Z`} fill="rgba(243,236,224,0.12)" stroke={color} strokeWidth={2.5} />
  </g>
);
// 菌（善玉＝金、悪玉＝赤のとげ）
const Germ: React.FC<{x: number; y: number; r?: number; bad?: boolean; op?: number; t: number}> = ({x, y, r = 14, bad, op = 1, t}) => {
  const col = bad ? C.rose : C.cyan;
  const wob = Math.sin(t * 3 + x * 0.1) * 2;
  return (
    <g transform={`translate(${x + wob},${y})`} opacity={op}>
      <circle r={r} fill={bad ? C.roseSoft : C.cyanSoft} stroke={col} strokeWidth={2.5} />
      {bad && Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + 7)} y2={Math.sin(a) * (r + 7)} stroke={col} strokeWidth={2.5} />;
      })}
    </g>
  );
};
// 重くなるまぶた（lid：0＝開いている、1＝黒目が隠れる）
const SleepyEye: React.FC<{id: string; x: number; y: number; w: number; lid: number; color?: string}> = ({id, x, y, w, lid, color = C.white}) => {
  const h = w * 0.42;
  const eye = `M0 0C${w * 0.25} ${-h} ${w * 0.75} ${-h} ${w} 0C${w * 0.75} ${h} ${w * 0.25} ${h} 0 0Z`;
  const ly = -h * 0.8 + lid * h * 0.85;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><clipPath id={id}><path d={eye} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <circle cx={w / 2} cy={0} r={h * 0.55} fill={color} opacity={0.85} />
        <path d={`M-10 ${-h - 10}H${w + 10}V${ly}Q${w / 2} ${ly + h * 0.4} -10 ${ly}Z`} fill="#1c1824" />
        <path d={`M-10 ${ly}Q${w / 2} ${ly + h * 0.4} ${w + 10} ${ly}`} fill="none" stroke={color} strokeWidth={6} />
      </g>
      <path d={eye} fill="none" stroke={color} strokeWidth={5} />
    </g>
  );
};
// 次の絵へ切り替える層
const Layer: React.FC<{op: number; children: React.ReactNode}> = ({op, children}) => (op <= 0.001 ? null : <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>);

// ───────────────────────── 場面 ─────────────────────────

// C4-00 章の見出し（焦げ・錆・腸の3つの印が順に灯る）
export const C4Title: React.FC<P> = () => {
  const t = useSec();
  const marks: [string, string, string][] = [['fire', '焦げ', C.key], ['apple', '錆', C.rose], ['gut', '腸', C.cyan]];
  return (
    <AbsoluteFill>
      <ChapterTitle no="CHAPTER 04" title={'土台②「食事と腸内環境」で焦げと錆を止める'} at={0.4} />
      <div style={{position: 'absolute', top: 680, width: '100%', display: 'flex', justifyContent: 'center', gap: 120}}>
        {marks.map(([ic, w, col], i) => {
          const k = lin(t, 2 + i * 0.9, 2.6 + i * 0.9);
          return (
            <div key={w} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
              {ic === 'fire' ? <Icon name="fire" size={70} color={col} draw={k} /> : <FIcon name={ic} size={70} color={col} draw={k} />}
              <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: col}}>{w}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// C4-01 睡眠の次は食事。老ける原因は3つだけ：糖化・酸化・腸内腐敗
export const C4Intro: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(2));
  const slots: [string, string, string, string][] = [['糖化', '（焦げ）', 'fire', C.key], ['酸化', '（錆）', 'apple', C.rose], ['腸内腐敗', '', 'gut', C.cyan]];
  return (
    <Cam t={t} o={o} mode="in">
      <Layer op={1 - b}>
        <Label t={t} at={L(1)} y={150} size={42} color={C.gray}>最初の土台が整ったら、次は</Label>
        <div style={{position: 'absolute', left: 330, top: 300, width: 420, textAlign: 'center', opacity: lin(t, L(1), L(1) + 0.6)}}>
          <Icon name="moon" size={170} color={C.gold} draw={lin(t, L(1), L(1) + 1)} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.gray, marginTop: 10}}>睡眠 <span style={{color: C.cyan}}>✓</span></div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={800} y1={400} x2={800 + 300 * lin(t, K(1, '次に'), K(1, '次に') + 0.8)} y2={400} stroke={C.cyan} strokeWidth={4} strokeDasharray="14 10" />
          <path d="M1090 380l26 20-26 20" fill="none" stroke={C.cyan} strokeWidth={4} opacity={lin(t, K(1, '次に') + 0.6, K(1, '次に') + 0.9)} />
        </svg>
        <div style={{position: 'absolute', left: 1150, top: 280, width: 480, textAlign: 'center', opacity: lin(t, K(1, '毎日'), K(1, '毎日') + 0.6)}}>
          <Icon name="plate" size={200} color={C.key} draw={lin(t, K(1, '毎日'), K(1, '毎日') + 1.2)} />
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 54, color: C.white, marginTop: 6, whiteSpace: 'nowrap'}}>食事と腸内環境</div>
        </div>
      </Layer>
      <Layer op={b}>
        <Label t={t} at={L(2)} y={120} size={40} color={C.gray}>40代・50代の体を内側から老けさせる原因</Label>
        <Chip t={t} at={K(2, 'たるみ')} until={K(2, '3つ') - 0.3} x={620} y={240} text="顔のたるみ" color={C.rose} size={40} />
        <Chip t={t} at={K(2, '臭い')} until={K(2, '3つ') - 0.3} x={1020} y={240} text="臭い" color={C.rose} size={40} />
        <Stamp t={t} at={K(2, '3つ')} y={200} size={76} color={C.key}>突き詰めると3つだけ</Stamp>
        {slots.map(([w, sub, ic, col], i) => {
          const x = 260 + i * 480;
          const slotK = lin(t, K(2, '突き詰める') + i * 0.2, K(2, '突き詰める') + 0.5 + i * 0.2);
          const at = K(3, w);
          const fill = lin(t, at, at + 0.6);
          return (
            <div key={w} style={{position: 'absolute', left: x, top: 380, width: 420, height: 400, borderRadius: 20, border: `3px ${fill > 0 ? 'solid' : 'dashed'} ${fill > 0 ? col : C.line}`, opacity: slotK, background: `rgba(14,12,20,${0.4 + 0.3 * fill})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: `0 0 ${40 * fill}px ${col}44`}}>
              <div style={{opacity: fill, transform: `scale(${0.6 + 0.4 * ease(fill)})`}}>
                {ic === 'fire' ? <Icon name="fire" size={150} color={col} draw={fill} /> : <FIcon name={ic} size={150} color={col} draw={fill} />}
              </div>
              <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 64, color: C.white, opacity: fill}}>{w}</div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: col, opacity: fill, height: 46}}>{sub}</div>
            </div>
          );
        })}
      </Layer>
    </Cam>
  );
};

// C4-02 糖化：余った糖がコラーゲンと結びつき、ホットケーキのように焦げる
export const C4Glyco: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(5));
  const foods: [string, string, string][] = [['rice', '白米', '白米'], ['bread', 'パン', 'パン'], ['noodle', '麺類', '麺類'], ['cup', '甘い飲み物', '甘い飲み物']];
  const fly = lin(t, K(4, '余った糖'), K(4, '余った糖') + 1.4);
  const bind = lin(t, K(4, '結びついて'), K(4, '結びついて') + 1);
  const burn = lin(t, K(4, '老化物質'), K(4, '老化物質') + 1.6);
  const fib = interpolateColors(burn, [0, 1], [C.white, BROWN]);
  const cake = lin(t, L(5) + 0.4, K(5, '中で') + 0.6);
  const cakeCol = interpolateColors(cake, [0, 1], [C.cyan, BROWN]);
  return (
    <Cam t={t} o={o} mode="pan">
      <Layer op={1 - b}>
        <Label t={t} at={L(4)} y={110} size={44} serif>糖化＝体の「焦げ」</Label>
        {foods.map(([ic, w, lab], i) => (
          <Tile key={ic} t={t} at={K(4, w)} x={250 + i * 370} y={190} w={300} h={190} icon={ic} text={lab} color={C.key} size={32} />
        ))}
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {/* コラーゲンの線維（3本のより糸） */}
          {[0, 1, 2].map((j) => (
            <path key={j} d={Array.from({length: 41}, (_, i) => `${i === 0 ? 'M' : 'L'}${560 + i * 20} ${590 + 26 * Math.sin(i * 0.55 + j * 2.1 + t * 0.8)}`).join('')} fill="none" stroke={fib} strokeWidth={5} opacity={lin(t, L(4) + 0.5, L(4) + 1.5)} style={{filter: `drop-shadow(0 0 8px ${fib})`}} />
          ))}
          {Array.from({length: 7}, (_, i) => {
            const sx = 400 + i * 180, sy = 400;
            const ex = 600 + i * 120, ey = 560 + (i % 2) * 30;
            const x = sx + (ex - sx) * ease(fly), y = sy + (ey - sy) * ease(fly) - Math.sin(Math.PI * fly) * 60;
            return <Cube key={i} x={x} y={y} s={22} op={lin(t, K(4, '余った糖') - 0.2, K(4, '余った糖') + 0.3)} color={bind > 0.5 ? fib : C.white} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 560, width: 800, top: 650, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, opacity: lin(t, L(4) + 0.8, L(4) + 1.4)}}>体のコラーゲン</div>
        <Under t={t} at={K(4, '強烈な')} y={720} size={56} color={C.key}>強烈な老化物質に変わる</Under>
      </Layer>
      <Layer op={b}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform="translate(250,200) scale(4)">
            <path d={FP.pancake} fill={cakeCol} fillOpacity={0.33} stroke={cakeCol} strokeWidth={1.4} style={{filter: `drop-shadow(0 0 4px ${cakeCol})`}} />
          </g>
          {[0, 1, 2].map((i) => {
            const u = ((t - L(5)) * 0.5 + i / 3) % 1;
            return <path key={i} d={`M${420 + i * 70} ${390 - u * 120}c-12-14 12-22 0-36`} fill="none" stroke={C.gray} strokeWidth={3} opacity={(1 - u) * 0.6 * cake} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 250, width: 480, top: 640, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.gray, opacity: lin(t, L(5), L(5) + 0.5)}}>ホットケーキが茶色く焦げる</div>
        <Slide t={t} at={K(5, '同じこと')} x={820} w={1000} y={260} size={52} from="r">同じことが肌と血管の中で</Slide>
        <Chip t={t} at={K(5, 'たるみ')} x={1000} y={420} text="たるみ" color={BROWN} size={44} />
        <Chip t={t} at={K(5, '黄ぐすみ')} x={1300} y={420} text="黄ぐすみ" color={BROWN} size={44} />
      </Layer>
    </Cam>
  );
};

// C4-03 オランダの約600人：血糖値が高いほど老けて見える
export const C4Dutch: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pts = Array.from({length: 26}, (_, i) => {
    const x = 60 + ((i * 37) % 26) * 30;
    const y = 400 - x * 0.38 + (((i * 53) % 9) - 4) * 18;
    return [x, y] as [number, number];
  });
  const trend = lin(t, K(6, '血糖値が高い'), K(6, '血糖値が高い') + 1.2);
  return (
    <Cam t={t} o={o} mode="out">
      <Label t={t} at={L(6)} x={100} w={640} y={150} size={40} color={C.cyan}>オランダの研究</Label>
      <div style={{position: 'absolute', left: 100, width: 640, top: 240, textAlign: 'center'}}>
        <CountUp to={600} at={L(6) - o + 0.3} dur={1.4} prefix="約" suffix="人" size={150} color={C.white} />
      </div>
      <Chip t={t} at={K(6, '糖尿病')} x={170} y={480} text="糖尿病ではない健康な人" color={C.cyan} size={36} />
      <svg width={1000} height={600} style={{position: 'absolute', left: 820, top: 170, overflow: 'visible'}}>
        <g opacity={lin(t, L(6) + 0.4, L(6) + 1)}>
          <line x1={40} y1={480} x2={900} y2={480} stroke={C.gray} strokeWidth={2} />
          <line x1={40} y1={480} x2={40} y2={20} stroke={C.gray} strokeWidth={2} />
          <text x={900} y={530} textAnchor="end" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={32}>血糖値 →</text>
          <text x={60} y={20} fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={32}>↑ 見た目の年齢</text>
        </g>
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x + 40} cy={y + 60} r={9} fill={C.white} opacity={0.7 * lin(t, L(6) + 1 + i * 0.06, L(6) + 1.3 + i * 0.06)} />
        ))}
        <line x1={80} y1={440} x2={80 + 780 * trend} y2={440 - 330 * trend} stroke={C.rose} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
      </svg>
      <Zoom t={t} at={K(6, '実年齢')} x={100} w={1720} y={720} size={64} color={C.rose}>血糖値が高いほど、実年齢より老けて見える</Zoom>
    </Cam>
  );
};

// C4-04 酸化：揚げ物・酒・ストレス・紫外線 → 切ったリンゴ → 糖化と酸化の悪循環が炎症の燃料に
export const C4Rust: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(8));
  const c = ph(t, L(10));
  const causes: [string, string, string][] = [['fried', '古い油の揚げ物', '古い油'], ['beer', '過度な飲酒', '過度な飲酒'], ['bolt', 'ストレス', 'ストレス'], ['sun', '紫外線', '紫外線']];
  const brown = lin(t, K(8, '放置'), E(9));
  const cut = interpolateColors(brown, [0, 1], [C.white, BROWN]);
  const spin = (t - L(10)) * 60;
  const fuel = lin(t, K(10, '燃料'), K(10, '燃料') + 1);
  return (
    <Cam t={t} o={o} mode="in">
      <Layer op={1 - b}>
        <Label t={t} at={L(7)} y={110} size={44} serif>酸化＝細胞の「錆」</Label>
        {causes.map(([ic, w, lab], i) => (
          <Tile key={ic} t={t} at={K(7, w)} x={230 + i * 380} y={230} w={320} h={280} icon={ic} text={lab} color={C.rose} size={34} />
        ))}
        <Wipe t={t} at={K(7, '錆びていく')} y={600} size={62} color={C.rose}>細胞が錆びていく</Wipe>
      </Layer>
      <Layer op={b * (1 - c)}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {/* 切ったリンゴ：左は皮、右は切り口 */}
          <g transform="translate(400,180) scale(3.6)">
            <path d={FP.apple} fill="none" stroke={C.rose} strokeWidth={1.3} style={{filter: `drop-shadow(0 0 4px ${C.rose})`}} />
          </g>
          <g transform={`translate(${880 + 40 * lin(t, L(8), L(8) + 0.8)},180) scale(3.6)`}>
            <path d="M60 34c-10-8-36-8-40 18-4 24 14 52 28 52 6 0 8-4 12-4z" fill={cut} fillOpacity={0.4} stroke={cut} strokeWidth={1.3} />
            <path d="M44 60c4-6 8-6 10 0s-4 10-10 0z" fill={BROWN} opacity={0.7} />
          </g>
          <g transform="translate(1500,330)" opacity={lin(t, K(8, '放置'), K(8, '放置') + 0.5)}>
            <circle r={80} fill="none" stroke={C.gray} strokeWidth={3} />
            <line x1={0} y1={0} x2={60 * Math.sin((t - L(8)) * 2)} y2={-60 * Math.cos((t - L(8)) * 2)} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 1380, width: 240, top: 440, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, opacity: lin(t, K(8, '放置'), K(8, '放置') + 0.5)}}>放置</div>
        <Label t={t} at={L(8) + 0.3} x={700} w={760} y={640} size={38} color={C.gray}>切り口が茶色く変色する</Label>
        <Drop t={t} at={L(9)} y={730} size={58} color={C.white}>あれが体の中で起きている</Drop>
      </Layer>
      <Layer op={c}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <circle cx={760} cy={360} r={120} fill="rgba(14,12,20,0.7)" stroke={C.key} strokeWidth={4} />
          <circle cx={1160} cy={360} r={120} fill="rgba(14,12,20,0.7)" stroke={C.rose} strokeWidth={4} />
          <text x={760} y={378} textAnchor="middle" fill={C.white} fontFamily={F.serif} fontWeight={900} fontSize={54}>糖化</text>
          <text x={1160} y={378} textAnchor="middle" fill={C.white} fontFamily={F.serif} fontWeight={900} fontSize={54}>酸化</text>
          <g transform={`rotate(${spin} 960 360)`} opacity={lin(t, K(10, 'お互い'), K(10, 'お互い') + 0.5)}>
            <path d="M880 230q80-60 160 0" fill="none" stroke={C.cyan} strokeWidth={4} />
            <path d="M1030 216l12 16-20 4" fill="none" stroke={C.cyan} strokeWidth={4} />
            <path d="M1040 490q-80 60-160 0" fill="none" stroke={C.cyan} strokeWidth={4} />
            <path d="M890 504l-12-16 20-4" fill="none" stroke={C.cyan} strokeWidth={4} />
          </g>
          <line x1={960} y1={500} x2={960} y2={500 + 60 * fuel} stroke={C.rose} strokeWidth={4} strokeDasharray="8 6" />
        </svg>
        <div style={{position: 'absolute', left: 860, width: 200, top: 560, textAlign: 'center', opacity: fuel, transform: `scale(${0.6 + 0.5 * fuel})`}}>
          <Icon name="fire" size={130} color={C.rose} draw={fuel} />
        </div>
        <Flip t={t} at={K(10, '体内炎症')} y={740} size={52}>どちらも体内炎症の直接の燃料</Flip>
      </Layer>
    </Cam>
  );
};

// C4-05 腸内腐敗：悪玉菌が増えて腐敗ガス → 血液に乗って口臭・体臭に
export const C4Gut: React.FC<P> = ({o}) => {
  const t = useT(o);
  const grow = lin(t, K(11, '悪玉菌'), K(11, '悪玉菌') + 2);
  const gas = lin(t, K(11, '腐敗ガス'), K(11, '腐敗ガス') + 0.6);
  const blood = lin(t, K(12, '血液'), K(12, '血液') + 1.6);
  const tube = 'M300 300h420c50 0 50 90 0 90H360c-50 0-50 90 0 90h360c50 0 50 90 0 90H300';
  const germs = Array.from({length: 18}, (_, i) => {
    const row = i % 3, col = Math.floor(i / 3);
    return {x: 360 + col * 64 + (row % 2) * 20, y: 300 + row * 90 + 45 - 45, bad: i % 3 !== 0, at: i * 0.12};
  });
  return (
    <Cam t={t} o={o} mode="pan">
      <Label t={t} at={L(11)} y={104} size={44} serif>腸内腐敗＝体の中から「臭わせる」</Label>
      <Chip t={t} at={K(11, '脂っこい')} x={220} y={190} text="脂っこい食事" color={C.rose} />
      <Chip t={t} at={K(11, '加工食品')} x={480} y={190} text="加工食品" color={C.rose} />
      <Chip t={t} at={K(11, '糖質過多')} x={680} y={190} text="糖質過多" color={C.rose} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={tube} fill="none" stroke="rgba(255,217,138,0.18)" strokeWidth={70} strokeLinecap="round" strokeLinejoin="round" opacity={lin(t, L(11), L(11) + 0.6)} />
        <path d={tube} fill="none" stroke={C.cyan} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, L(11), L(11) + 1.4)} />
        {germs.map((g, i) => {
          const show = g.bad ? lin(t, K(11, '悪玉菌') + g.at, K(11, '悪玉菌') + g.at + 0.4) : lin(t, L(11) + 1, L(11) + 1.5);
          const yy = [300, 390, 480][i % 3] + (i % 2 ? 8 : -8);
          return <Germ key={i} t={t} x={g.x + (i % 3) * 30} y={yy} r={12} bad={g.bad} op={show * (g.bad ? 1 : 1 - grow * 0.5)} />;
        })}
        {Array.from({length: 10}, (_, i) => {
          const u = ((t - K(11, '腐敗ガス')) * 0.4 + i / 10) % 1;
          return <circle key={i} cx={360 + (i * 47) % 340} cy={560 - u * 260} r={8 + (i % 3) * 3} fill="none" stroke={C.gray} strokeWidth={2.5} opacity={gas * (1 - u) * 0.8} />;
        })}
        {/* 腸 → 血管 → 全身 */}
        <path d="M780 440C900 440 980 300 1120 300S1340 330 1420 330" fill="none" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - blood} opacity={0.8} />
        {Array.from({length: 5}, (_, i) => {
          const u = ((t - K(12, '血液')) * 0.35 + i / 5) % 1;
          const x = 780 + u * 640;
          const y = 440 - Math.sin(Math.min(1, u * 1.4) * Math.PI / 2) * 110;
          return <circle key={i} cx={x} cy={y} r={9} fill={C.gray} opacity={blood > 0.9 && t > K(12, '血液') ? 0.9 : 0} />;
        })}
        <Silhouette x={1560} y={210} h={520} color={C.white} glow={0.3} draw={lin(t, L(12), L(12) + 1.2)} />
        {[0, 1, 2].map((i) => {
          const u = ((t - K(12, '口臭')) * 0.6 + i / 3) % 1;
          return <circle key={`m${i}`} cx={1600} cy={330} r={30 + u * 80} fill="none" stroke={C.rose} strokeWidth={3} opacity={t > K(12, '口臭') ? (1 - u) * 0.7 : 0} />;
        })}
        {[0, 1, 2].map((i) => {
          const u = ((t - K(12, '体臭')) * 0.6 + i / 3) % 1;
          return <circle key={`b${i}`} cx={1560} cy={560} r={60 + u * 110} fill="none" stroke={C.rose} strokeWidth={3} opacity={t > K(12, '体臭') ? (1 - u) * 0.6 : 0} />;
        })}
      </svg>
      <Chip t={t} at={K(12, '口臭')} x={1150} y={180} text="口臭" color={C.rose} size={40} />
      <Chip t={t} at={K(12, '体臭')} x={1150} y={600} text="体臭" color={C.rose} size={40} />
      <Rise t={t} at={K(11, '腐敗ガス')} x={220} w={760} y={720} size={52} color={C.white}>腸の中で腐敗ガスが発生</Rise>
    </Cam>
  );
};

// C4-06 2026年の最新研究：腸内環境の悪化が慢性炎症と老化のスイッチを押す
export const C4Switch: React.FC<P> = ({o}) => {
  const t = useT(o);
  const on = lin(t, K(13, 'スイッチ'), K(13, 'スイッチ') + 0.5);
  const wire = lin(t, K(13, '悪化'), K(13, '悪化') + 1.2);
  const sw = (y: number, label: string, delay: number) => {
    const k = lin(t, K(13, 'スイッチ') + delay, K(13, 'スイッチ') + delay + 0.4);
    return (
      <g key={label}>
        <rect x={1180} y={y} width={180} height={84} rx={42} fill={k > 0.5 ? C.roseSoft : 'rgba(14,12,20,0.7)'} stroke={k > 0.5 ? C.rose : C.gray} strokeWidth={4} />
        <circle cx={1222 + 96 * ease(k)} cy={y + 42} r={30} fill={k > 0.5 ? C.rose : C.gray} style={{filter: k > 0.5 ? `drop-shadow(0 0 16px ${C.rose})` : 'none'}} />
        <text x={1400} y={y + 58} fill={C.white} fontFamily={F.serif} fontWeight={900} fontSize={56}>{label}</text>
      </g>
    );
  };
  return (
    <Cam t={t} o={o} mode="rise">
      <Slab t={t} at={L(13)} y={120} size={44} color={C.key}>2026年の最新研究</Slab>
      <div style={{position: 'absolute', left: 260, top: 300, width: 360, textAlign: 'center', opacity: lin(t, L(13) + 0.3, L(13) + 0.9)}}>
        <FIcon name="gut" size={240} color={C.rose} draw={lin(t, L(13) + 0.3, L(13) + 1.5)} />
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, marginTop: 10}}>腸内環境の悪化</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M640 420C800 420 900 330 1170 330" fill="none" stroke={C.rose} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - wire} />
        <path d="M640 440C800 440 900 530 1170 530" fill="none" stroke={C.rose} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - wire} />
        <g opacity={lin(t, L(13) + 0.6, L(13) + 1.2)}>
          {sw(288, '慢性炎症', 0)}
          {sw(488, '老化', 0.35)}
        </g>
      </svg>
      <Spread t={t} at={K(13, '直接押して')} y={700} size={58} color={on > 0.5 ? C.rose : C.white}>スイッチを直接押している</Spread>
    </Cam>
  );
};

// C4-07 40代・50代は1日おにぎり2個分（約350キロカロリー）も基礎代謝が落ちる
export const C4Onigiri: React.FC<P> = ({o}) => {
  const t = useT(o);
  const d = lin(t, L(14) + 0.3, K(14, '40代') + 0.8);
  const pts = [[0, 120], [260, 110], [520, 260], [760, 380]];
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  const onK = (i: number) => lin(t, K(14, 'おにぎり') + i * 0.35, K(14, 'おにぎり') + i * 0.35 + 0.5);
  return (
    <Cam t={t} o={o} mode="in" origin="70% 50%">
      <Label t={t} at={L(14)} x={120} w={900} y={130} size={40} color={C.gray}>代謝は30代を過ぎると下り坂</Label>
      <svg width={900} height={560} style={{position: 'absolute', left: 140, top: 230, overflow: 'visible'}}>
        <line x1={0} y1={460} x2={820} y2={460} stroke={C.gray} strokeWidth={2} />
        <path d={path} transform="translate(30,0)" fill="none" stroke={C.cyan} strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
        <text x={290} y={510} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={lin(t, K(14, '30代'), K(14, '30代') + 0.4)}>30代</text>
        <text x={700} y={510} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={lin(t, K(14, '40代'), K(14, '40代') + 0.4)}>40代・50代</text>
        <circle cx={790} cy={380} r={14} fill={C.rose} opacity={lin(t, K(14, '40代'), K(14, '40代') + 0.4)} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
      </svg>
      <Chip t={t} at={K(14, '70キロ')} x={1140} y={200} text="体重70キロの男性" color={C.cyan} size={36} />
      <div style={{position: 'absolute', left: 1120, top: 300, width: 640, display: 'flex', justifyContent: 'center', gap: 30}}>
        {[0, 1].map((i) => (
          <div key={i} style={{opacity: onK(i), transform: `translateY(${(1 - ease(onK(i))) * -60}px)`}}>
            <FIcon name="onigiri" size={170} color={C.white} draw={onK(i)} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 1120, width: 640, top: 500, textAlign: 'center', opacity: lin(t, K(14, '350'), K(14, '350') + 0.4)}}>
        <CountUp to={350} at={K(14, '350') - o} dur={1.2} prefix="約" suffix="キロカロリー" size={100} color={C.key} />
      </div>
      <Label t={t} at={K(14, '基礎代謝')} x={1120} w={640} y={650} size={40} color={C.rose}>1日あたり基礎代謝が落ちる</Label>
    </Cam>
  );
};

// C4-08 量だけ減らす食事制限 → 断言します。これが一番老けます
export const C4Restrict: React.FC<P> = ({o}) => {
  const t = useT(o);
  const shrink = lin(t, K(15, '極端に'), K(15, '極端に') + 1.2);
  const away = lin(t, L(16) - 0.2, L(16) + 0.5);
  return (
    <Cam t={t} o={o} mode="out">
      <Label t={t} at={L(15)} y={120} size={42} color={C.gray}>焦った男性がやりがちなこと</Label>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - away, transform: `scale(${1 - away * 0.1})`}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <circle cx={960} cy={460} r={210} fill="rgba(14,12,20,0.6)" stroke={C.white} strokeWidth={4} opacity={lin(t, L(15), L(15) + 0.5)} />
          <circle cx={960} cy={460} r={160} fill="none" stroke={C.line} strokeWidth={2} />
          <g transform={`translate(960,460) scale(${1 - 0.75 * ease(shrink)})`}>
            <circle r={120} fill="rgba(255,122,46,0.3)" stroke={C.key} strokeWidth={4} />
            <path d="M-60 -10c20-30 100-30 120 0M-70 30c30 20 110 20 140 0" fill="none" stroke={C.key} strokeWidth={4} />
          </g>
          <path d="M760 270L700 210M1160 270L1220 210" stroke={C.rose} strokeWidth={4} opacity={shrink} />
        </svg>
        <Wipe t={t} at={K(15, '食べる量')} y={720} size={52} color={C.white}>「食べる量だけを極端に減らす」</Wipe>
      </div>
      <Typer t={t} at={L(16)} y={330} size={60} color={C.gray}>断言します。</Typer>
      <Stamp t={t} at={L(17)} y={450} size={110} color={C.rose}>これが一番老けます</Stamp>
    </Cam>
  );
};

// C4-09 量だけ減らすと、落とした体重の4分の1以上が筋肉として消える
export const C4Muscle: React.FC<P> = ({o}) => {
  const t = useT(o);
  const r = 220, cx = 620, cy = 460;
  const d = lin(t, L(18), L(18) + 1.2);
  const seg = lin(t, K(18, '4分の1'), K(18, '4分の1') + 0.6);
  const arc = (a0: number, a1: number, rr: number) => {
    const p = (a: number) => `${cx + rr * Math.sin(a * Math.PI * 2)} ${cy - rr * Math.cos(a * Math.PI * 2)}`;
    return `M${p(a0)}A${rr} ${rr} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${p(a1)}`;
  };
  return (
    <Cam t={t} o={o} mode="in" origin="35% 50%">
      <Label t={t} at={L(18)} y={110} size={40} color={C.gray}>食べる量だけを減らして痩せると</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={arc(0.28, 0.28 + 0.72 * d, r)} fill="none" stroke={C.white} strokeWidth={70} opacity={0.35} />
        <g transform={`translate(${seg * 30},${-seg * 18})`}>
          <path d={arc(0, Math.min(0.27, 0.27 * d * 1.5), r)} fill="none" stroke={seg > 0 ? C.rose : 'rgba(243,236,224,0.35)'} opacity={seg > 0 ? 0.4 + 0.6 * seg : 1} strokeWidth={70 + seg * 10} style={{filter: seg > 0 ? `drop-shadow(0 0 18px ${C.rose})` : 'none'}} />
        </g>
        <text x={cx} y={cy + 16} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={38} opacity={d}>落とした体重</text>
      </svg>
      <div style={{position: 'absolute', left: 1020, top: 280, width: 760, opacity: seg}}>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 110, color: C.rose, whiteSpace: 'nowrap'}}>4分の1<span style={{fontSize: 56}}>以上</span></div>
      </div>
      <Pop t={t} at={K(18, '筋肉')} x={1020} w={760} y={480} size={72} color={C.white}>が「筋肉」で消える</Pop>
    </Cam>
  );
};

// C4-10 アメリカの飢餓実験：食事半分 → 代謝4割減 → 肌カサカサ・顔むくみ → 全員リバウンド
export const C4Starve: React.FC<P> = ({o}) => {
  const t = useT(o);
  const half = lin(t, K(19, '食事を半分'), K(19, '食事を半分') + 0.8);
  const met = lin(t, K(19, '代謝が4割'), K(19, '代謝が4割') + 1.2);
  const rb = lin(t, K(19, '普通に'), K(19, 'リバウンド') + 0.6);
  return (
    <Cam t={t} o={o} mode="pan">
      <Label t={t} at={L(19)} y={110} size={42} color={C.cyan}>アメリカの有名な飢餓実験</Label>
      {/* 皿：半分が消える */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, L(19), L(19) + 0.5)}>
          <circle cx={360} cy={420} r={150} fill="rgba(14,12,20,0.6)" stroke={C.white} strokeWidth={4} />
          <path d="M360 300A120 120 0 0 0 360 540Z" fill="rgba(255,122,46,0.35)" stroke={C.key} strokeWidth={3} />
          <path d="M360 300A120 120 0 0 1 360 540Z" fill="rgba(255,122,46,0.35)" stroke={C.key} strokeWidth={3} opacity={1 - half} />
          <line x1={360} y1={260} x2={360} y2={580} stroke={C.rose} strokeWidth={3} strokeDasharray="10 8" opacity={half} />
        </g>
        {/* 代謝の棒：100 → 60 */}
        <g opacity={lin(t, K(19, '代謝'), K(19, '代謝') + 0.4)}>
          <rect x={790} y={560 - 360 * (1 - 0.4 * met)} width={140} height={360 * (1 - 0.4 * met)} rx={8} fill={C.cyan} opacity={0.85} />
          <rect x={790} y={200} width={140} height={360} rx={8} fill="none" stroke={C.gray} strokeWidth={2} strokeDasharray="8 6" />
          <line x1={760} y1={560} x2={960} y2={560} stroke={C.gray} strokeWidth={2} />
        </g>
        {/* 体重：下がって、食べ始めた瞬間に戻る */}
        <g opacity={lin(t, K(19, '普通に'), K(19, '普通に') + 0.4)}>
          <line x1={1240} y1={560} x2={1780} y2={560} stroke={C.gray} strokeWidth={2} />
          <path d="M1250 260L1420 440L1560 460L1620 300L1770 220" fill="none" stroke={C.rose} strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rb} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
          <text x={1510} y={610} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>体重</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 210, width: 300, top: 600, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, opacity: half}}>食事を半分</div>
      <div style={{position: 'absolute', left: 700, width: 320, top: 600, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.cyan, opacity: met}}>代謝が4割落ちる</div>
      <Chip t={t} at={K(19, '肌は')} x={700} y={680} text="肌はカサカサ" color={C.rose} />
      <Chip t={t} at={K(19, '顔は')} x={700} y={750} text="顔はむくむ" color={C.rose} />
      <Stamp t={t} at={K(19, '全員')} x={1180} w={660} y={660} size={58} color={C.rose} rot={4}>全員リバウンド</Stamp>
    </Cam>
  );
};

// C4-11 女性の本音①：頬がこけた男は「ストイック」ではなく「不健康で貧相」
export const C4Gaunt: React.FC<P> = ({o}) => {
  const t = useT(o);
  const hollow = lin(t, L(21), L(21) + 1.2);
  return (
    <Cam t={t} o={o} mode="in" origin="40% 50%">
      <Label t={t} at={L(20)} y={108} size={44} serif>食事の場面の、女性側の本音</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <LineFace t={t} x={230} y={190} scale={1.05} color={C.white} droop={0.3 * hollow} draw={lin(t, L(20), L(20) + 1.4)} />
        {/* こけた頬の影 */}
        <g transform="translate(230,190) scale(1.05)" opacity={hollow}>
          <path d="M92 270c10 50 30 90 52 110M308 270c-10 50-30 90-52 110" fill="none" stroke={C.gray} strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={110} cy={320} rx={30} ry={56} fill="rgba(0,0,0,0.35)" />
          <ellipse cx={290} cy={320} rx={30} ry={56} fill="rgba(0,0,0,0.35)" />
        </g>
        <FemaleSil x={1520} y={300} h={500} color={C.rose} glow={0.4} draw={lin(t, L(20) + 0.4, L(20) + 1.6)} />
      </svg>
      <div style={{position: 'absolute', left: 250, width: 420, top: 780, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray, opacity: hollow}}>筋肉を削って頬がこけた男</div>
      <div style={{position: 'absolute', left: 760, top: 240, opacity: lin(t, K(21, 'ストイック'), K(21, 'ストイック') + 0.4)}}>
        <div style={{position: 'relative', padding: '16px 30px', border: `2px solid ${C.line}`, borderRadius: 26, fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gray, whiteSpace: 'nowrap'}}>
          「ストイックでかっこいい」
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
            <path d="M4 50H96" stroke={C.rose} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(21, 'とは思いません'), K(21, 'とは思いません') + 0.5)} vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
      <Thought t={t} at={K(22, 'なんか')} x={780} y={400} text="なんか不健康で貧相" tail="r" />
      <Thought t={t} at={K(22, '一緒に')} x={700} y={530} text="一緒にご飯を食べても楽しくなさそう" size={34} tail="r" />
      <Drop t={t} at={K(22, 'ドン引き')} x={700} w={760} y={680} size={66} color={C.rose}>内心でドン引き</Drop>
    </Cam>
  );
};

// C4-12 ドカ食い → 血糖値スパイク → 目がトロン、会話のキレが落ちる
export const C4Spike: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(24));
  const sp = lin(t, K(24, '急上昇'), K(24, '急降下') + 0.8);
  const lid = lin(t, K(24, 'トロン'), K(24, 'トロン') + 1);
  const talk = lin(t, K(24, '会話のキレ'), K(24, '会話のキレ') + 1.2);
  const foods: [string, string, string][] = [['noodle', 'ラーメン', 'ラーメン'], ['rice', '丼もの', '丼もの'], ['fried', '揚げ物', '揚げ物']];
  return (
    <Cam t={t} o={o} mode="out">
      <Layer op={1 - b}>
        <Label t={t} at={L(23)} y={120} size={42} color={C.gray}>逆に、ランチや居酒屋で</Label>
        {foods.map(([ic, w, lab], i) => {
          const k = lin(t, K(23, w), K(23, w) + 0.3);
          return (
            <div key={ic} style={{position: 'absolute', left: 360 + i * 440, top: 250, width: 320, textAlign: 'center', opacity: k, transform: `translateY(${(1 - ease(k)) * -120}px) rotate(${(1 - k) * (i - 1) * 20}deg)`}}>
              <FIcon name={ic} size={200} color={C.key} draw={1} />
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{lab}</div>
            </div>
          );
        })}
        <Zoom t={t} at={K(23, 'ドカ食い')} y={620} size={72} color={C.rose}>一気にドカ食いする男も最悪</Zoom>
      </Layer>
      <Layer op={b}>
        <svg width={1100} height={600} style={{position: 'absolute', left: 120, top: 180, overflow: 'visible'}}>
          <line x1={40} y1={500} x2={1000} y2={500} stroke={C.gray} strokeWidth={2} />
          <line x1={40} y1={40} x2={40} y2={500} stroke={C.gray} strokeWidth={2} />
          <text x={60} y={36} fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>血糖値</text>
          <text x={1000} y={546} textAnchor="end" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>食後 →</text>
          <path d="M60 400L220 400L360 80L520 470L700 420L980 420" fill="none" stroke={C.rose} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sp} style={{filter: `drop-shadow(0 0 12px ${C.rose})`}} />
          <text x={360} y={60} textAnchor="middle" fill={C.white} fontFamily={F.serif} fontWeight={900} fontSize={44} opacity={lin(t, K(24, '血糖値スパイク'), K(24, '血糖値スパイク') + 0.4)}>血糖値スパイク</text>
        </svg>
        {/* 重くなるまぶた */}
        <svg width={600} height={300} style={{position: 'absolute', left: 1220, top: 200, opacity: lin(t, K(24, 'トロン') - 0.3, K(24, 'トロン') + 0.2)}}>
          <SleepyEye id="c4eye1" x={60} y={150} w={360} lid={lid} />
        </svg>
        <div style={{position: 'absolute', left: 1220, width: 480, top: 470, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, opacity: lid}}>目がトロンと重くなる</div>
        <div style={{position: 'absolute', left: 1260, top: 580, width: 400, opacity: lin(t, K(24, '会話のキレ'), K(24, '会話のキレ') + 0.4)}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, marginBottom: 10}}>会話のキレ</div>
          <div style={{height: 34, borderRadius: 17, border: `2px solid ${C.gray}`, overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${90 - 70 * ease(talk)}%`, background: interpolateColors(talk, [0, 1], [C.cyan, C.rose])}} />
          </div>
        </div>
      </Layer>
    </Cam>
  );
};

// C4-13 女性から見た「食後に急に老け込んだ生気のないおじさん」→ 恋愛対象外フォルダ行き
export const C4Folder: React.FC<P> = ({o}) => {
  const t = useT(o);
  const slump = lin(t, L(25), K(25, '生気') + 0.5);
  const into = lin(t, K(26, '恋愛対象外'), K(26, '恋愛対象外') + 0.9);
  const mx = 1080 + (1470 - 1080) * ease(into), my = 380 - 120 * ease(into);
  const ms = 1 - 0.7 * ease(into);
  return (
    <Cam t={t} o={o} mode="in" origin="60% 50%">
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <FemaleSil x={330} y={300} h={480} color={C.rose} glow={0.4} draw={lin(t, L(25), L(25) + 1)} />
        <g transform={`translate(${mx},${my + slump * 30}) scale(${ms}) rotate(${slump * 6 - into * 20})`} opacity={1 - into * 0.6}>
          <Silhouette x={0} y={0} h={420} color={C.white} glow={0.3} dim={slump * 0.6} />
        </g>
        {[0, 1, 2].map((i) => {
          const u = ((t - K(26, 'ゲップ')) * 0.7 + i / 3) % 1;
          return <path key={i} d={`M${1100 + i * 30} ${330 - u * 100}c-14-12 14-20 0-34`} fill="none" stroke={C.gray} strokeWidth={3} opacity={t > K(26, 'ゲップ') && into < 0.2 ? (1 - u) * 0.8 : 0} />;
        })}
        <g transform="translate(1360,220) scale(2.6)" opacity={lin(t, K(26, 'その時点'), K(26, 'その時点') + 0.5)}>
          <path d={FP.folder} fill="rgba(255,59,85,0.14)" stroke={C.rose} strokeWidth={1.6} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1390, width: 260, top: 420, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white, opacity: lin(t, K(26, 'その時点'), K(26, 'その時点') + 0.5)}}>恋愛対象外</div>
      <Label t={t} at={L(25)} x={160} w={800} y={104} size={36} color={C.gray}>目の前の女性から見れば</Label>
      <Thought t={t} at={K(25, '食べ終わったら')} until={L(26) + 1.5} x={470} y={170} text="食べ終わったら急に老け込んでダラっとし始めた" size={34} tail="l" />
      <Slab t={t} at={K(25, '生気')} until={L(26) + 1.5} x={420} w={1100} y={262} size={58} color={C.rose}>生気のないおじさん</Slab>
      <Chip t={t} at={K(26, 'ゲップ')} x={620} y={430} text="食後のゲップ" color={C.gray} />
      <Chip t={t} at={K(26, '重い息')} x={620} y={510} text="胃腸からの重い息" color={C.gray} />
      <Stamp t={t} at={K(26, '確定')} x={1080} w={760} y={640} size={52} color={C.rose} rot={-8}>フォルダ行き確定</Stamp>
    </Cam>
  );
};

// C4-14 10秒セルフチェック：昼食の1時間後、まぶたが落ちる眠気がほぼ毎回くる
export const C4Check: React.FC<P> = ({o}) => {
  const t = useT(o);
  const tick = lin(t, K(28, 'ほぼ毎回'), K(28, 'ほぼ毎回') + 0.5);
  const hand = lin(t, K(28, '1時間後'), K(28, '1時間後') + 1.2);
  const lid = lin(t, K(28, 'まぶた'), K(28, 'まぶた') + 1);
  const k0 = lin(t, L(27), L(27) + 0.6);
  return (
    <Cam t={t} o={o} mode="rise">
      <div style={{position: 'absolute', left: 180, top: 130, width: 1560, height: 690, borderRadius: 24, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.8)', opacity: k0, transform: `rotateX(${(1 - ease(k0)) * 40}deg)`, transformOrigin: '50% 0%'}}>
        <div style={{position: 'absolute', left: 50, top: 34, fontFamily: F.sans, fontSize: 28, color: C.rose, letterSpacing: 4}}>SELF CHECK 04</div>
        <div style={{position: 'absolute', right: 40, top: -22, padding: '6px 22px', background: C.rose, borderRadius: 30, fontFamily: F.sans, fontWeight: 900, fontSize: 26, color: C.white}}>10秒チェック</div>
        <div style={{position: 'absolute', left: 50, top: 76, fontFamily: F.serif, fontWeight: 900, fontSize: 52, color: C.white, whiteSpace: 'nowrap', opacity: lin(t, K(27, '血糖値'), K(27, '血糖値') + 0.5)}}>血糖値が暴れて、体を焦がしていないか</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(27) + 0.8, L(27) + 1.2) * (1 - lin(t, L(28) - 0.3, L(28) + 0.2))}}>
        <circle cx={960} cy={480} r={150} fill="none" stroke={C.line} strokeWidth={14} />
        <circle cx={960} cy={480} r={150} fill="none" stroke={C.rose} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={lin(t, L(27) + 0.8, L(28))} transform="rotate(-90 960 480)" />
        <text x={960} y={515} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={100}>10<tspan fontSize={44}>秒</tspan></text>
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, L(28), L(28) + 0.5)}>
          <g transform="translate(270,300) scale(1.6)"><path d={FP.rice} fill="none" stroke={C.key} strokeWidth={2.6} /></g>
          <text x={366} y={530} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>昼食</text>
        </g>
        <g opacity={lin(t, K(28, '1時間後'), K(28, '1時間後') + 0.4)}>
          <line x1={520} y1={400} x2={700} y2={400} stroke={C.gray} strokeWidth={3} strokeDasharray="10 8" />
          <circle cx={830} cy={400} r={90} fill="none" stroke={C.cyan} strokeWidth={4} />
          <line x1={830} y1={400} x2={830} y2={330} stroke={C.white} strokeWidth={5} strokeLinecap="round" />
          <line x1={830} y1={400} x2={830 + 70 * Math.sin(hand * Math.PI * 2)} y2={400 - 70 * Math.cos(hand * Math.PI * 2)} stroke={C.cyan} strokeWidth={4} strokeLinecap="round" />
          <text x={830} y={540} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>1時間後</text>
          <line x1={960} y1={400} x2={1140} y2={400} stroke={C.gray} strokeWidth={3} strokeDasharray="10 8" />
        </g>
        <g opacity={lin(t, K(28, 'まぶた') - 0.3, K(28, 'まぶた') + 0.2)}>
          <SleepyEye id="c4eye2" x={1180} y={400} w={300} lid={lid} />
          <text x={1330} y={540} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>強い眠気・だるさ</text>
        </g>
        <g opacity={lin(t, K(28, 'ほぼ毎回') - 0.2, K(28, 'ほぼ毎回') + 0.2)}>
          <rect x={640} y={600} width={56} height={56} rx={10} fill="none" stroke={tick > 0.5 ? C.rose : C.gray} strokeWidth={4} />
          <path d="M650 628l14 14 26-30" fill="none" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tick} />
          <text x={720} y={644} fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={46}>ほぼ毎回くる</text>
        </g>
      </svg>
      <Under t={t} at={K(28, '心当たり')} y={700} size={48} color={C.rose}>血管と肌は、毎日のランチで焦げている</Under>
    </Cam>
  );
};

// C4-15 答えは「量」ではなく「食べる順番」と「食べない時間」
export const C4Answer: React.FC<P> = ({o}) => {
  const t = useT(o);
  const x = lin(t, K(29, 'ではなく'), K(29, 'ではなく') + 0.5);
  const card = (w: string, at: number, left: number, col: string) => {
    const e = ease(lin(t, at, at + 0.7));
    return (
      <div key={w} style={{position: 'absolute', left, top: 420, width: 560, height: 260, perspective: 1000, opacity: lin(t, at, at + 0.15)}}>
        <div style={{width: '100%', height: '100%', borderRadius: 22, border: `3px solid ${col}`, background: 'rgba(14,12,20,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotateY(${(1 - e) * 180}deg)`, boxShadow: `0 0 40px ${col}44`}}>
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 76, color: C.white, opacity: e > 0.5 ? 1 : 0}}>{w}</div>
        </div>
      </div>
    );
  };
  return (
    <Cam t={t} o={o} mode="in">
      <Label t={t} at={L(29)} y={110} size={40} color={C.gray}>筋肉と代謝を落とさず、焦げ・錆・腸内腐敗を止める答え</Label>
      <div style={{position: 'absolute', left: 660, top: 210, width: 600, height: 150, borderRadius: 18, border: `2px solid ${x > 0 ? C.rose : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, L(29) + 0.8, L(29) + 1.3) * (1 - 0.4 * x)}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 50, color: x > 0 ? C.gray : C.white}}>量を我慢する</div>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M10 10L90 90M90 10L10 90" stroke={C.rose} strokeWidth={2.4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      {card('食べる順番', K(29, '食べる順番'), 330, C.key)}
      {card('食べない時間', K(29, '食べない時間'), 1030, C.cyan)}
    </Cam>
  );
};

// C4-16 ① 食べる順番：ご飯から → 急上昇。野菜・海藻・味噌汁 → 肉や魚 → 最後にご飯
export const C4Order: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(32));
  const up = lin(t, K(31, '急上昇'), K(31, '急上昇') + 0.8);
  const steps: [string, string, string, string][] = [['miso', '野菜・海藻・味噌汁', '野菜', C.cyan], ['fish', '肉や魚', '肉や魚', C.key], ['rice', '最後にご飯', '最後に', C.white]];
  return (
    <Cam t={t} o={o} mode="pan">
      <Slide t={t} at={L(30)} x={100} w={1720} y={110} size={56} color={C.key}>① 食べる順番を変えるだけ</Slide>
      <Layer op={1 - b}>
        <div style={{position: 'absolute', left: 420, top: 280, textAlign: 'center', opacity: lin(t, L(31), L(31) + 0.5)}}>
          <FIcon name="rice" size={200} color={C.rose} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white}}>ご飯やパンから</div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d={`M880 620L${880 + 120 * up} ${620 - 330 * up}`} stroke={C.rose} strokeWidth={10} strokeLinecap="round" opacity={up > 0 ? 1 : 0} style={{filter: `drop-shadow(0 0 12px ${C.rose})`}} />
          <path d={`M${970 + 30 * up} ${330 - 40 * up}l30 -10 -4 34`} fill="none" stroke={C.rose} strokeWidth={8} opacity={up} />
        </svg>
        <Label t={t} at={K(31, '急上昇')} x={1050} w={700} y={330} size={46} color={C.rose}>血糖値が急上昇</Label>
        <Label t={t} at={K(31, '糖化')} x={1050} w={700} y={420} size={46} color={C.white}>糖化が一気に進む</Label>
      </Layer>
      <Layer op={b}>
        {steps.map(([ic, lab, w, col], i) => {
          const at = K(32, w);
          const k = lin(t, at, at + 0.5);
          return (
            <React.Fragment key={ic}>
              <div style={{position: 'absolute', left: 170 + i * 560, top: 280, width: 460, height: 400, borderRadius: 22, border: `2px solid ${col}`, background: 'rgba(14,12,20,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: k, transform: `translateY(${(1 - ease(k)) * 40}px)`}}>
                <div style={{position: 'absolute', top: -30, left: 30, width: 60, height: 60, borderRadius: 30, background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: C.bg0}}>{i + 1}</div>
                <FIcon name={ic} size={170} color={col} draw={k} />
                <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white, whiteSpace: 'nowrap'}}>{lab}</div>
                {i === 1 && <div style={{fontFamily: F.sans, fontSize: 28, color: C.gray}}>（タンパク質）</div>}
              </div>
              {i < 2 && <div style={{position: 'absolute', left: 650 + i * 560, top: 450, fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.gray, opacity: lin(t, K(32, steps[i + 1][2]) - 0.3, K(32, steps[i + 1][2]))}}>→</div>}
            </React.Fragment>
          );
        })}
        <Label t={t} at={K(32, '変えるだけ')} y={730} size={44} color={C.cyan}>この順番に変えるだけ</Label>
      </Layer>
    </Cam>
  );
};

// C4-17 アメリカの医科大学の実験：同じメニューで順番だけ変えると、食後1時間の血糖値が約37％低い
export const C4Cornell: React.FC<P> = ({o}) => {
  const t = useT(o);
  const a = lin(t, L(33) + 0.4, L(33) + 2.2);
  const b2 = lin(t, K(33, '順番だけ'), K(33, '順番だけ') + 1.8);
  const mk = lin(t, K(33, '食後1時間'), K(33, '食後1時間') + 0.5);
  const curve = (peak: number) => `M60 460C180 460 230 ${460 - peak} 330 ${460 - peak}S520 430 900 440`;
  return (
    <Cam t={t} o={o} mode="in" origin="40% 50%">
      <Label t={t} at={L(33)} x={100} w={1100} y={110} size={40} color={C.cyan}>アメリカの医科大学の実験</Label>
      <Chip t={t} at={K(33, 'まったく同じ')} x={1250} y={110} text="同じメニュー・順番だけ入れ替え" color={C.cyan} size={32} />
      <svg width={1000} height={600} style={{position: 'absolute', left: 120, top: 200, overflow: 'visible'}}>
        <line x1={40} y1={500} x2={940} y2={500} stroke={C.gray} strokeWidth={2} />
        <line x1={40} y1={60} x2={40} y2={500} stroke={C.gray} strokeWidth={2} />
        <text x={60} y={56} fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>血糖値</text>
        <path d={curve(360)} fill="none" stroke={C.rose} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - a} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
        <path d={curve(225)} fill="none" stroke={C.cyan} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - b2} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
        <g opacity={mk}>
          <line x1={330} y1={70} x2={330} y2={500} stroke={C.white} strokeWidth={2} strokeDasharray="8 8" />
          <text x={330} y={546} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>食後1時間</text>
        </g>
        <g opacity={lin(t, K(33, '37'), K(33, '37') + 0.4)}>
          <path d="M370 100V235" stroke={C.key} strokeWidth={4} />
          <path d="M360 110l10-12 10 12M360 225l10 12 10-12" fill="none" stroke={C.key} strokeWidth={4} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1170, top: 260, width: 600}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18, opacity: a}}><div style={{width: 50, height: 6, background: C.rose}} /><span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white}}>ご飯から食べる</span></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: b2}}><div style={{width: 50, height: 6, background: C.cyan}} /><span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white}}>野菜・おかずから食べる</span></div>
      </div>
      <div style={{position: 'absolute', left: 1170, width: 600, top: 440, textAlign: 'center', opacity: lin(t, K(33, '37'), K(33, '37') + 0.3)}}>
        <CountUp to={37} at={K(33, '37') - o} dur={1.2} prefix="約" suffix="％低い" size={140} color={C.key} />
      </div>
    </Cam>
  );
};

// C4-18 定食なら味噌汁とおかずから、パスタ・丼ものでも先にサラダ → 顔の焦げ方も食後の冴え方も変わる
export const C4Teishoku: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(35));
  const m1 = lin(t, L(35) + 0.3, L(35) + 2);
  return (
    <Cam t={t} o={o} mode="out">
      <Layer op={1 - b}>
        <Tile t={t} at={K(34, '定食')} x={200} y={170} w={720} h={300} icon="tray" text="定食なら" color={C.cyan} size={40} />
        <Chip t={t} at={K(34, '味噌汁')} x={260} y={510} text="① 味噌汁とおかずから" color={C.cyan} size={38} />
        <Tile t={t} at={K(34, 'パスタ')} x={1000} y={170} w={720} h={300} icon="pasta" text="パスタや丼ものの店でも" color={C.key} size={40} />
        <Chip t={t} at={K(34, 'サラダ')} x={1060} y={510} text="① 先に小さなサラダを1品" color={C.key} size={38} />
        <Label t={t} at={K(34, '頼んでから')} y={650} size={44} color={C.white}>頼んでから食べる</Label>
      </Layer>
      <Layer op={b}>
        <Boxed t={t} at={L(35)} y={150} size={60} color={C.key}>たったこれだけで</Boxed>
        {[['顔の焦げ方', 0.85, 0.25, C.rose], ['食後の冴え方', 0.3, 0.9, C.cyan]].map(([w, a0, a1, col], i) => {
          const v = (a0 as number) + ((a1 as number) - (a0 as number)) * ease(m1);
          return (
            <div key={w as string} style={{position: 'absolute', left: 360, top: 360 + i * 170, width: 1200, display: 'flex', alignItems: 'center', gap: 40, opacity: lin(t, K(35, w as string), K(35, w as string) + 0.4)}}>
              <div style={{width: 330, fontFamily: F.sans, fontWeight: 900, fontSize: 46, color: C.white, whiteSpace: 'nowrap'}}>{w as string}</div>
              <div style={{flex: 1, height: 44, borderRadius: 22, border: `2px solid ${C.gray}`, overflow: 'hidden'}}>
                <div style={{height: '100%', width: `${v * 100}%`, background: col as string, boxShadow: `0 0 16px ${col}`}} />
              </div>
            </div>
          );
        })}
        <Label t={t} at={K(35, '劇的に')} y={700} size={50} color={C.cyan}>劇的に変わる</Label>
      </Layer>
    </Cam>
  );
};

// C4-19 ② 食べない時間を作る：毎日量を減らすより、時間を区切る方が基礎代謝が落ちない
export const C4Fast: React.FC<P> = ({o}) => {
  const t = useT(o);
  const g1 = lin(t, K(37, '毎日'), K(37, '区切る') + 0.5);
  const g2 = lin(t, K(37, '区切る'), K(37, 'ほとんど') + 0.5);
  const gauge = (cx: number, v: number, col: string) => (
    <g>
      <path d={`M${cx - 150} 600A150 150 0 0 1 ${cx + 150} 600`} fill="none" stroke={C.line} strokeWidth={20} />
      <path d={`M${cx - 150} 600A150 150 0 0 1 ${cx + 150} 600`} fill="none" stroke={col} strokeWidth={20} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
      <line x1={cx} y1={600} x2={cx - 120 * Math.cos(v * Math.PI)} y2={600 - 120 * Math.sin(v * Math.PI)} stroke={C.white} strokeWidth={6} strokeLinecap="round" />
      <text x={cx} y={660} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>基礎代謝</text>
    </g>
  );
  return (
    <Cam t={t} o={o} mode="rise">
      <Rise t={t} at={L(36)} y={104} size={56} color={C.cyan}>② 食べない時間を作る（プチ断食）</Rise>
      <div style={{position: 'absolute', left: 200, top: 240, width: 680, textAlign: 'center', opacity: lin(t, K(37, '毎日'), K(37, '毎日') + 0.4)}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gray}}>毎日ダラダラ量を減らす</div>
      </div>
      <div style={{position: 'absolute', left: 1040, top: 240, width: 680, textAlign: 'center', opacity: lin(t, K(37, '区切る'), K(37, '区切る') + 0.4)}}>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white}}>食べない時間を区切る</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, K(37, '毎日'), K(37, '毎日') + 0.4)}>{gauge(540, 0.8 - 0.5 * g1, C.rose)}</g>
        <g opacity={lin(t, K(37, '区切る'), K(37, '区切る') + 0.4)}>{gauge(1380, 0.8 - 0.04 * g2, C.cyan)}</g>
        <line x1={960} y1={320} x2={960} y2={700} stroke={C.line} strokeWidth={2} />
      </svg>
      <Label t={t} at={K(37, 'ほとんど')} x={1040} w={680} y={710} size={42} color={C.cyan}>ほとんど落ちない</Label>
    </Cam>
  );
};

// C4-20 最後に食べてから12〜16時間 → 胃腸と肝臓が休まり、オートファジーが動く → 疲労臭・口臭が消える
export const C4Autophagy: React.FC<P> = ({o}) => {
  const t = useT(o);
  const a12 = lin(t, K(38, '12'), K(38, '12') + 1.4);
  const a16 = lin(t, K(38, '16時間'), K(38, '16時間') + 1);
  const frac = (12 / 24) * a12 + (4 / 24) * a16;
  const cx = 480, cy = 470, r = 230;
  const p = (f: number) => `${cx + r * Math.sin(f * Math.PI * 2)} ${cy - r * Math.cos(f * Math.PI * 2)}`;
  const sweep = lin(t, K(38, 'オートファジー'), K(38, 'オートファジー') + 2);
  const fade = lin(t, K(39, '消えて'), K(39, '消えて') + 1);
  return (
    <Cam t={t} o={o} mode="in" origin="30% 50%">
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={cx} cy={cy} r={r} fill="rgba(14,12,20,0.6)" stroke={C.line} strokeWidth={26} />
        {frac > 0.001 && <path d={`M${p(0)}A${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${p(Math.min(frac, 0.9999))}`} fill="none" stroke={a16 > 0 ? C.key : C.cyan} strokeWidth={26} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.cyan})`}} />}
        {Array.from({length: 24}, (_, i) => <line key={i} x1={cx + (r - 30) * Math.sin(i / 24 * Math.PI * 2)} y1={cy - (r - 30) * Math.cos(i / 24 * Math.PI * 2)} x2={cx + (r - 44) * Math.sin(i / 24 * Math.PI * 2)} y2={cy - (r - 44) * Math.cos(i / 24 * Math.PI * 2)} stroke={C.gray} strokeWidth={i % 6 ? 2 : 4} />)}
      </svg>
      <div style={{position: 'absolute', left: cx - 200, width: 400, top: cy - 70, textAlign: 'center'}}>
        <div style={{fontFamily: F.sans, fontSize: 30, color: C.gray, opacity: lin(t, L(38), L(38) + 0.4)}}>最後に食べてから</div>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.white, opacity: a12}}>{a16 > 0.5 ? '16時間' : '12時間'}</div>
      </div>
      <div style={{position: 'absolute', left: 860, top: 180, width: 900, display: 'flex', gap: 40, opacity: lin(t, K(38, '胃腸'), K(38, '胃腸') + 0.5)}}>
        {[['gut', '胃腸'], ['liver', '肝臓']].map(([ic, w]) => (
          <div key={w} style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <FIcon name={ic} size={110} color={C.cyan} />
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white}}>{w}<span style={{fontSize: 30, color: C.cyan, marginLeft: 10, opacity: 0.6 + 0.4 * Math.sin(t * 2)}}>休</span></div>
          </div>
        ))}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(38, '細胞内'), K(38, '細胞内') + 0.5)}}>
        <circle cx={1140} cy={500} r={120} fill="rgba(255,217,138,0.06)" stroke={C.cyan} strokeWidth={4} />
        {Array.from({length: 8}, (_, i) => {
          const a = i * 0.8;
          const d = 70 * (1 - (i % 3) * 0.2);
          const go = lin(t, K(38, 'オートファジー') + i * 0.2, K(38, 'オートファジー') + i * 0.2 + 1);
          const x = 1140 + Math.cos(a) * d + go * (380 - Math.cos(a) * d);
          const y = 500 + Math.sin(a) * d * (1 - go);
          return <rect key={i} x={x - 9} y={y - 9} width={18} height={18} fill={C.gray} opacity={1 - go} transform={`rotate(${i * 20} ${x} ${y})`} />;
        })}
        <path d="M1270 500h200" stroke={C.cyan} strokeWidth={3} strokeDasharray="8 8" opacity={sweep} />
      </svg>
      <Slab t={t} at={K(38, 'オートファジー')} x={880} w={560} y={650} size={46} color={C.cyan}>オートファジー</Slab>
      <Chip t={t} at={K(39, '疲労臭')} x={1440} y={430} text="疲労臭" color={C.rose} size={36} />
      <Chip t={t} at={K(39, '口臭')} x={1440} y={520} text="胃腸からの口臭" color={C.rose} size={32} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: fade}}>
        <path d="M1430 456h300M1430 546h300" stroke={C.cyan} strokeWidth={4} />
      </svg>
      <Label t={t} at={K(39, 'スッと')} x={1300} w={560} y={630} size={42} color={C.cyan}>スッと消える</Label>
    </Cam>
  );
};

// C4-21 800人以上を調べた2025年の分析：毎日食べない時間を作るだけで炎症数値が下がる
export const C4FastStudy: React.FC<P> = ({o}) => {
  const t = useT(o);
  const drop = lin(t, K(40, 'ガクッと'), K(40, 'ガクッと') + 0.8);
  const lvl = 0.85 - 0.5 * ease(drop);
  return (
    <Cam t={t} o={o} mode="pan">
      <Label t={t} at={L(40)} x={120} w={800} y={150} size={40} color={C.cyan}>2025年の最新分析</Label>
      <div style={{position: 'absolute', left: 120, width: 800, top: 250, textAlign: 'center'}}>
        <CountUp to={800} at={L(40) - o + 0.2} dur={1.3} suffix="人以上" size={150} color={C.white} />
      </div>
      <Chip t={t} at={K(40, '毎日')} x={250} y={500} text="毎日、食べない時間を作るだけ" color={C.cyan} size={36} />
      {/* 炎症の温度計 */}
      <svg width={600} height={700} style={{position: 'absolute', left: 1180, top: 100, overflow: 'visible', opacity: lin(t, L(40) + 0.6, L(40) + 1.2)}}>
        <rect x={210} y={20} width={100} height={520} rx={50} fill="rgba(14,12,20,0.7)" stroke={C.white} strokeWidth={4} />
        <circle cx={260} cy={590} r={80} fill={C.rose} opacity={0.9} />
        <rect x={232} y={40 + 480 * (1 - lvl)} width={56} height={480 * lvl + 40} rx={28} fill={interpolateColors(drop, [0, 1], [C.rose, C.key])} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={320} y1={100 + i * 120} x2={350} y2={100 + i * 120} stroke={C.gray} strokeWidth={3} />)}
        <text x={380} y={100 + 480 * (1 - lvl) + 30} fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={38}>{drop > 0 ? '↓' : ''}</text>
        <text x={260} y={710} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>体内の炎症数値</text>
      </svg>
      <Pop t={t} at={K(40, 'ガクッと')} x={120} w={1000} y={650} size={70} color={C.key}>ガクッと下がる</Pop>
    </Cam>
  );
};

// C4-22 まずは12時間から：夜8時に食べ終えて翌朝8時まで
export const C4Twelve: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(42));
  const x16 = lin(t, K(41, 'ハードル'), K(41, 'ハードル') + 0.5);
  const bar = lin(t, K(42, '夜8時'), K(42, '翌朝8時') + 0.8);
  return (
    <Cam t={t} o={o} mode="in">
      <Layer op={1 - b}>
        <div style={{position: 'absolute', left: 360, top: 260, width: 460, height: 260, borderRadius: 22, border: `2px solid ${x16 > 0 ? C.rose : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: lin(t, L(41), L(41) + 0.4) * (1 - 0.4 * x16)}}>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 90, color: x16 > 0 ? C.gray : C.white}}>16時間</div>
          <div style={{fontFamily: F.sans, fontSize: 32, color: C.gray}}>いきなりはハードルが高い</div>
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
            <path d="M8 92L92 8" stroke={C.rose} strokeWidth={2.4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x16} vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <Stamp t={t} at={K(41, '12時間')} x={960} w={760} y={330} size={86} color={C.cyan} rot={-4}>まずは12時間</Stamp>
      </Layer>
      <Layer op={b}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <rect x={300} y={430} width={1320} height={60} rx={30} fill="rgba(14,12,20,0.7)" stroke={C.gray} strokeWidth={2} />
          <rect x={300} y={430} width={1320 * ease(bar)} height={60} rx={30} fill={C.cyan} opacity={0.85} style={{filter: `drop-shadow(0 0 14px ${C.cyan})`}} />
          {Array.from({length: 13}, (_, i) => <line key={i} x1={300 + i * 110} y1={510} x2={300 + i * 110} y2={i % 6 ? 524 : 540} stroke={C.gray} strokeWidth={3} />)}
        </svg>
        <div style={{position: 'absolute', left: 200, width: 200, top: 250, textAlign: 'center', opacity: lin(t, K(42, '夜8時'), K(42, '夜8時') + 0.4)}}>
          <Icon name="moon" size={110} color={C.gold} draw={lin(t, K(42, '夜8時'), K(42, '夜8時') + 0.8)} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white}}>夜8時</div>
        </div>
        <div style={{position: 'absolute', left: 1520, width: 220, top: 250, textAlign: 'center', opacity: lin(t, K(42, '翌朝8時'), K(42, '翌朝8時') + 0.4)}}>
          <FIcon name="sun" size={110} color={C.key} draw={lin(t, K(42, '翌朝8時'), K(42, '翌朝8時') + 0.8)} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white}}>翌朝8時</div>
        </div>
        <div style={{position: 'absolute', left: 300, width: 1320, top: 560, textAlign: 'center', fontFamily: F.sans, fontSize: 34, color: C.gray, opacity: lin(t, K(42, '食べなければ'), K(42, '食べなければ') + 0.4)}}>食べない</div>
        <Spread t={t} at={K(42, '12時間達成')} y={660} size={72} color={C.cyan}>それだけで12時間達成</Spread>
      </Layer>
    </Cam>
  );
};

// C4-23 健康に気を使っているつもりの人が引っかかる「ヘルシー風NG食品」3つを切り捨てる
export const C4NgIntro: React.FC<P> = ({o}) => {
  const t = useT(o);
  const slash = lin(t, K(43, '切り捨て'), K(43, '切り捨て') + 0.5);
  return (
    <Cam t={t} o={o} mode="out">
      <Label t={t} at={L(43)} y={120} size={40} color={C.gray}>健康に気を使っているつもりの40代・50代が真っ先に引っかかる</Label>
      {[0, 1, 2].map((i) => {
        const k = lin(t, L(43) + 0.6 + i * 0.4, L(43) + 1.1 + i * 0.4);
        const split = slash * (i - 1) * 14;
        return (
          <div key={i} style={{position: 'absolute', left: 390 + i * 400, top: 230, width: 340, height: 420, borderRadius: 22, border: `3px solid ${slash > 0 ? C.rose : C.cyan}`, background: 'repeating-linear-gradient(45deg, rgba(255,217,138,0.06) 0 14px, rgba(14,12,20,0.8) 14px 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - ease(k)) * 50 + slash * 10}px) rotate(${split * 0.3}deg)`}}>
            <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 150, color: slash > 0 ? C.rose : C.cyan}}>?</div>
          </div>
        );
      })}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={320} y1={640} x2={320 + 1300 * ease(slash)} y2={640 - 400 * ease(slash)} stroke={C.white} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 16px ${C.rose})`}} opacity={slash > 0 ? 1 - lin(t, K(43, '切り捨て') + 0.6, K(43, '切り捨て') + 1.2) : 0} />
      </svg>
      <Wipe t={t} at={K(43, 'ヘルシー風')} y={700} size={68} color={C.rose}>「ヘルシー風NG食品」</Wipe>
    </Cam>
  );
};

// C4-24 22. 野菜ジュース：果糖たっぷり、食物繊維はほぼ除去 ＝ 液体の砂糖水 → 血糖値がロケットのように上がる
export const C4Juice: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sug = lin(t, K(46, '果糖'), K(46, '果糖') + 2);
  const fib = lin(t, K(46, '食物繊維'), K(46, '食物繊維') + 1.6);
  const rocket = lin(t, K(48, '血糖値'), K(48, '急上昇') + 0.6);
  return (
    <Cam t={t} o={o} mode="pan">
      <NumHead t={t} at={L(44)} no="22" text="コンビニの「濃縮還元・野菜ジュース」やスムージー" size={42} />
      <Thought t={t} at={L(45)} until={L(46) + 0.4} x={560} y={260} text="野菜不足だから朝は野菜ジュース" size={36} tail="l" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {/* パックの断面 */}
        <g opacity={lin(t, L(44) + 0.4, L(44) + 1)}>
          <path d="M240 360l50-70h160l50 70v400H240z" fill="rgba(14,12,20,0.7)" stroke={C.cyan} strokeWidth={4} />
          <line x1={240} y1={360} x2={500} y2={360} stroke={C.cyan} strokeWidth={4} />
          <text x={370} y={330} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={900} fontSize={34}>野菜</text>
        </g>
        {Array.from({length: 9}, (_, i) => {
          const k = lin(t, K(46, '果糖') + i * 0.18, K(46, '果糖') + i * 0.18 + 0.4);
          return <Cube key={i} x={290 + (i % 3) * 80} y={700 - Math.floor(i / 3) * 80 - (1 - k) * 200} s={24} op={k} />;
        })}
        {Array.from({length: 5}, (_, i) => {
          const x = 280 + i * 46 + fib * (300 + i * 40);
          return <path key={i} d={`M${x} 420c10 20-10 40 0 60s-10 40 0 60`} fill="none" stroke="#9fd48a" strokeWidth={4} opacity={lin(t, L(44) + 1, L(44) + 1.5) * (1 - fib)} />;
        })}
      </svg>
      <Chip t={t} at={K(46, '果糖')} x={600} y={470} text="果糖が大量" color={C.rose} size={40} />
      <Chip t={t} at={K(46, '食物繊維')} x={600} y={560} text="食物繊維はほとんど取り除かれる" color={C.gray} size={36} />
      <Under t={t} at={K(47, '液体化')} x={560} w={700} y={680} size={56} color={C.rose}>＝ 液体化した砂糖水</Under>
      {/* ロケットのように上がる血糖値 */}
      <svg width={500} height={600} style={{position: 'absolute', left: 1320, top: 230, overflow: 'visible', opacity: lin(t, L(48), L(48) + 0.4)}}>
        <line x1={20} y1={540} x2={460} y2={540} stroke={C.gray} strokeWidth={2} />
        <path d={`M40 520Q200 520 ${40 + 360 * rocket} ${520 - 460 * Math.pow(rocket, 1.6)}`} fill="none" stroke={C.rose} strokeWidth={7} style={{filter: `drop-shadow(0 0 12px ${C.rose})`}} />
        <g transform={`translate(${40 + 360 * rocket},${520 - 460 * Math.pow(rocket, 1.6)}) rotate(-30)`}>
          <path d="M0 -30L14 0V24H-14V0Z" fill={C.rose} />
          <path d="M-8 26l8 18 8-18" fill={C.key} opacity={0.6 + 0.4 * Math.sin(t * 20)} />
        </g>
        <text x={240} y={590} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={32}>朝の血糖値</text>
      </svg>
    </Cam>
  );
};

// C4-25 23. 微糖の缶コーヒーとエナジードリンク：角砂糖数個分、乱高下、元気の「前借り」
export const C4Coffee: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(51));
  const z = lin(t, K(51, '乱高下'), K(51, '乱高下') + 1.4);
  const batt = t < K(52, 'どっと') ? 0.35 + 0.55 * ease(lin(t, K(52, '一瞬'), K(52, '一瞬') + 0.8)) : 0.9 - 0.8 * ease(lin(t, K(52, 'どっと'), K(52, 'どっと') + 0.8));
  return (
    <Cam t={t} o={o} mode="in">
      <NumHead t={t} at={L(49)} no="23" text="「微糖」の缶コーヒーとエナジードリンク" />
      <Layer op={1 - b}>
        <div style={{position: 'absolute', left: 300, top: 270, display: 'flex', gap: 60, opacity: lin(t, L(49) + 0.4, L(49) + 1)}}>
          <FIcon name="can" size={220} color={C.key} />
          <FIcon name="energy" size={220} color={C.rose} />
        </div>
        <Thought t={t} at={K(50, '無糖')} x={900} y={270} text="無糖は苦いから微糖で" tail="l" />
        <Thought t={t} at={K(50, '疲れた')} x={900} y={400} text="疲れたからエナジードリンクで気合いを" size={34} tail="l" />
        <Slide t={t} at={K(50, '最悪')} x={880} w={900} y={560} size={70} color={C.rose} from="r">これも最悪</Slide>
      </Layer>
      <Layer op={b}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 5}, (_, i) => {
            const k = lin(t, K(51, '角砂糖') + i * 0.15, K(51, '角砂糖') + i * 0.15 + 0.35);
            return <Cube key={i} x={260 + (i % 3) * 90 + (i > 2 ? 45 : 0)} y={420 - (i > 2 ? 80 : 0) - (1 - k) * 120} s={34} op={k} />;
          })}
          <text x={350} y={600} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34} opacity={lin(t, K(51, '角砂糖'), K(51, '角砂糖') + 0.4)}>微糖でも角砂糖数個分</text>
          <g opacity={lin(t, K(51, '乱高下') - 0.3, K(51, '乱高下'))}>
            <path d={Array.from({length: 30}, (_, i) => `${i ? 'L' : 'M'}${700 + i * 20} ${360 + (i % 2 ? -1 : 1) * 70 * Math.sin(i * 0.7 + 1)}`).join('')} fill="none" stroke={C.rose} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - z} />
            <path d={Array.from({length: 30}, (_, i) => `${i ? 'L' : 'M'}${700 + i * 20} ${560 + (i % 2 ? 1 : -1) * 55 * Math.cos(i * 0.6)}`).join('')} fill="none" stroke={C.cyan} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - z} />
            <text x={700} y={260} fill={C.rose} fontFamily={F.sans} fontWeight={700} fontSize={32}>血糖値</text>
            <text x={700} y={660} fill={C.cyan} fontFamily={F.sans} fontWeight={700} fontSize={32}>自律神経</text>
          </g>
        </svg>
        {/* 元気の電池：上がって、どっと落ちる */}
        <div style={{position: 'absolute', left: 1440, top: 250, width: 200, opacity: lin(t, L(52), L(52) + 0.4)}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray, textAlign: 'center', marginBottom: 10}}>飲んだ30分後</div>
          <div style={{position: 'relative', margin: '0 auto', width: 130, height: 330, borderRadius: 16, border: `4px solid ${C.white}`}}>
            <div style={{position: 'absolute', left: 8, right: 8, bottom: 8, height: `${batt * 300}px`, borderRadius: 8, background: batt > 0.5 ? C.cyan : C.rose}} />
          </div>
        </div>
        <Flip t={t} at={K(52, '前借り')} x={760} w={1100} y={680} size={56} color={C.white}>「前借り」しているだけ</Flip>
      </Layer>
    </Cam>
  );
};

// C4-26 24. ゼロカロリー・糖質ゼロ：人工甘味料で腸内細菌のバランスが崩れ、悪玉菌が増えやすくなる
export const C4Zero: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(55));
  const tilt = lin(t, K(55, '崩れて'), K(55, '崩れて') + 1);
  const more = lin(t, K(55, '悪玉菌'), K(55, '悪玉菌') + 1.4);
  const ang = 12 * ease(tilt);
  return (
    <Cam t={t} o={o} mode="out">
      <NumHead t={t} at={L(53)} no="24" text="「ゼロカロリー・糖質ゼロ」の甘い飲料や菓子" />
      <Layer op={1 - b}>
        <div style={{position: 'absolute', left: 360, top: 270, textAlign: 'center', opacity: lin(t, L(53) + 0.4, L(53) + 1)}}>
          <FIcon name="soda" size={260} color={C.cyan} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 52, color: C.cyan, marginTop: -10}}>ZERO</div>
        </div>
        <Thought t={t} at={K(54, 'ゼロなら')} x={820} y={300} text="ゼロなら太らないし、糖化しないから大丈夫" size={34} tail="l" />
        <Label t={t} at={K(54, '毎日')} x={820} w={900} y={420} size={38} color={C.gray}>毎日ガブガブ飲んでいる人も</Label>
        <Boxed t={t} at={K(54, '要注意')} x={820} w={900} y={530} size={64} color={C.rose}>要注意</Boxed>
      </Layer>
      <Layer op={b}>
        <Label t={t} at={L(55)} y={230} size={40} color={C.gray}>人工甘味料を日常的に摂り続けると</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d="M960 620l-50 90h100z" fill="rgba(14,12,20,0.7)" stroke={C.gray} strokeWidth={3} />
          <g transform={`rotate(${ang} 960 620)`}>
            <line x1={560} y1={620} x2={1360} y2={620} stroke={C.white} strokeWidth={6} />
            {Array.from({length: 5}, (_, i) => <Germ key={`g${i}`} t={t} x={600 + i * 50} y={590 - (i % 2) * 34} r={16} op={1 - 0.6 * more * (i % 2)} />)}
            {Array.from({length: 9}, (_, i) => <Germ key={`b${i}`} t={t} x={1110 + (i % 5) * 50} y={590 - Math.floor(i / 5) * 40} r={16} bad op={i < 3 ? 1 : lin(t, K(55, '悪玉菌') + i * 0.15, K(55, '悪玉菌') + i * 0.15 + 0.4)} />)}
          </g>
        </svg>
        <div style={{position: 'absolute', left: 520, width: 360, top: 380, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.cyan}}>善玉菌</div>
        <div style={{position: 'absolute', left: 1040, width: 360, top: 380, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.rose}}>悪玉菌</div>
        <Chip t={t} at={K(55, '腸内腐敗')} x={600} y={740} text="腸内腐敗" color={C.rose} size={38} />
        <Chip t={t} at={K(55, '慢性炎症')} x={1000} y={740} text="慢性炎症の引き金" color={C.rose} size={38} />
      </Layer>
    </Cam>
  );
};

// C4-27 日常の飲み物は「水・炭酸水・緑茶・ブラックコーヒー」の4択に固定
export const C4Four: React.FC<P> = ({o}) => {
  const t = useT(o);
  const drinks: [string, string, string][] = [['water', '水', '水・'], ['soda', '炭酸水', '炭酸水'], ['tea', '緑茶', '緑茶'], ['coffee', 'ブラックコーヒー', 'ブラック']];
  const lock = lin(t, K(56, '4択'), K(56, '4択') + 0.6);
  return (
    <Cam t={t} o={o} mode="rise">
      <Label t={t} at={L(56)} y={110} size={40} color={C.gray}>甘いものを完全に断つ必要はない</Label>
      <Label t={t} at={K(56, '日常の飲み物')} y={180} size={46} color={C.white}>日常の飲み物は</Label>
      {drinks.map((_, i) => (
        <div key={`ph${i}`} style={{position: 'absolute', left: 230 + i * 380, top: 280, width: 320, height: 330, borderRadius: 20, border: `2px dashed ${C.line}`, opacity: lin(t, L(56) + 0.6 + i * 0.25, L(56) + 1 + i * 0.25)}} />
      ))}
      {drinks.map(([ic, lab, w], i) => {
        const k = lin(t, K(56, w), K(56, w) + 0.4);
        return (
          <div key={ic} style={{position: 'absolute', left: 230 + i * 380, top: 280, width: 320, height: 330, borderRadius: 20, border: `${2 + lock * 2}px solid ${C.cyan}`, background: 'rgba(14,12,20,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: k, transform: `scale(${0.8 + 0.2 * ease(k)})`, boxShadow: `0 0 ${30 * lock}px rgba(255,217,138,0.35)`}}>
            <FIcon name={ic} size={150} color={C.cyan} draw={k} />
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: lab.length > 4 ? 34 : 44, color: C.white, whiteSpace: 'nowrap'}}>{lab}</div>
          </div>
        );
      })}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lock}}>
        <rect x={200} y={250} width={1520} height={390} rx={28} fill="none" stroke={C.key} strokeWidth={4} strokeDasharray="16 10" />
      </svg>
      <Rise t={t} at={K(56, '4択')} y={670} size={60} color={C.key}>4択に固定</Rise>
      <Label t={t} at={K(56, '一番ラク')} y={770} size={40} color={C.white}>一番ラクで確実</Label>
    </Cam>
  );
};

// C4-28 自炊なんてできない人へ：コンビニでは麺類・菓子パン・揚げ物弁当の棚を素通り
export const C4Konbini: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(58));
  const walk = lin(t, K(59, '素通り') - 0.6, L(60) + 0.6);
  const shelves: [string, string][] = [['noodle', '麺類'], ['bread', '菓子パン'], ['fried', '揚げ物弁当']];
  return (
    <Cam t={t} o={o} mode="pan">
      <Layer op={1 - b}>
        <Thought t={t} at={L(57)} x={420} y={230} text="理屈はわかったけど、毎日自炊なんてできないよ" size={40} tail="l" />
        <Typer t={t} at={K(57, '明日から')} y={460} size={58} color={C.cyan}>明日からそのまま使える正解メニュー</Typer>
        <Label t={t} at={K(57, 'コンビニと居酒屋')} y={580} size={44} color={C.white}>コンビニ　と　居酒屋</Label>
      </Layer>
      <Layer op={b}>
        <Label t={t} at={L(58)} y={110} size={44} serif>平日のコンビニランチ、最強の組み合わせ</Label>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(58) + 0.2, L(58) + 0.7) * (1 - lin(t, L(59) - 0.3, L(59) + 0.2))}}>
          <rect x={560} y={260} width={800} height={460} rx={8} fill="rgba(14,12,20,0.7)" stroke={C.white} strokeWidth={4} />
          {Array.from({length: 8}, (_, i) => <rect key={i} x={560 + i * 100} y={260} width={100} height={70} fill={i % 2 ? 'rgba(255,217,138,0.5)' : 'rgba(255,122,46,0.6)'} opacity={lin(t, L(58) + 0.4 + i * 0.08, L(58) + 0.6 + i * 0.08)} />)}
          <rect x={620} y={380} width={300} height={340} fill="none" stroke={C.cyan} strokeWidth={4} />
          <line x1={770} y1={380} x2={770} y2={720} stroke={C.cyan} strokeWidth={3} />
          <rect x={980} y={380} width={320} height={200} fill="rgba(255,217,138,0.1)" stroke={C.cyan} strokeWidth={3} />
          <text x={1140} y={500} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={54} opacity={lin(t, L(58) + 1, L(58) + 1.5)}>LUNCH</text>
        </svg>
        {shelves.map(([ic, w], i) => {
          const k = lin(t, K(59, w), K(59, w) + 0.4);
          const dim = lin(t, K(59, '素通り'), K(59, '素通り') + 0.5);
          return (
            <div key={ic} style={{position: 'absolute', left: 260 + i * 480, top: 230, width: 420, height: 360, opacity: k * (1 - 0.55 * dim)}}>
              <svg width={420} height={360} style={{position: 'absolute'}}>
                <rect x={4} y={4} width={412} height={352} rx={10} fill="rgba(14,12,20,0.6)" stroke={C.gray} strokeWidth={3} />
                {[120, 240].map((y) => <line key={y} x1={4} y1={y} x2={416} y2={y} stroke={C.gray} strokeWidth={3} />)}
              </svg>
              <div style={{position: 'absolute', left: 0, right: 0, top: 30, display: 'flex', justifyContent: 'center', gap: 6}}>{[0, 1, 2].map((j) => <FIcon key={j} name={ic} size={80} color={C.gray} />)}</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 42, color: C.white}}>{w}の棚</div>
            </div>
          );
        })}
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={200} y1={660} x2={200 + 1500 * walk} y2={660} stroke={C.cyan} strokeWidth={6} strokeDasharray="20 14" />
          <path d={`M${200 + 1500 * walk - 10} 640l30 20-30 20`} fill="none" stroke={C.cyan} strokeWidth={6} opacity={walk > 0.02 ? 1 : 0} />
        </svg>
        <Slab t={t} at={K(59, '素通り')} y={700} size={52} color={C.cyan}>素通りする</Slab>
        <div style={{position: 'absolute', left: 1620, top: 520, opacity: lin(t, L(60), L(60) + 0.4)}}>
          <FIcon name="basket" size={120} color={C.key} draw={lin(t, L(60), L(60) + 0.8)} />
        </div>
      </Layer>
    </Cam>
  );
};

// C4-29 手に取るのは：汁物・海藻枠／タンパク質・抗酸化枠／おやつ・小腹対策
export const C4Tray: React.FC<P> = ({o}) => {
  const t = useT(o);
  const cols: {n: number; head: string; icon: string; col: string; items: [string, string][]}[] = [
    {n: 61, head: '汁物・海藻枠', icon: 'miso', col: C.cyan, items: [['カップの味噌汁', 'カップ'], ['しじみ・わかめ・あおさ', 'しじみ'], ['もずく酢', 'もずく'], ['めかぶパック', 'めかぶ']]},
    {n: 62, head: 'タンパク質・抗酸化枠', icon: 'fish', col: C.key, items: [['サバの塩焼きパック', 'サバ'], ['焼き鮭', '焼き鮭'], ['ゆで卵', 'ゆで卵'], ['サラダチキン', 'サラダチキン'], ['納豆巻き', '納豆巻き']]},
    {n: 63, head: 'おやつ・小腹対策', icon: 'nut', col: C.gold, items: [['食塩不使用の素焼きアーモンド', 'アーモンド'], ['クルミ', 'クルミ'], ['無糖ヨーグルト', '無糖']]},
  ];
  return (
    <Cam t={t} o={o} mode="in" origin="50% 40%">
      <Label t={t} at={L(61)} y={104} size={40} color={C.gray}>手に取るのは、この組み合わせ</Label>
      {cols.map((c, i) => {
        const k = lin(t, L(c.n), L(c.n) + 0.5);
        return (
          <div key={c.head} style={{position: 'absolute', left: 130 + i * 570, top: 180, width: 520, height: 630, borderRadius: 22, border: `2px solid ${c.col}`, background: 'rgba(14,12,20,0.78)', opacity: k, transform: `translateY(${(1 - ease(k)) * -40}px)`, padding: '24px 28px', boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <FIcon name={c.icon} size={80} color={c.col} draw={k} />
              <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 38, color: C.white, whiteSpace: 'nowrap'}}>{c.head}</div>
            </div>
            <div style={{height: 2, background: c.col, opacity: 0.5, margin: '14px 0 18px', width: `${100 * lin(t, L(c.n) + 0.3, L(c.n) + 1)}%`}} />
            {c.items.map(([lab, w]) => {
              const ik = lin(t, K(c.n, w), K(c.n, w) + 0.4);
              return <div key={lab} style={{fontFamily: F.sans, fontWeight: 700, fontSize: lab.length > 12 ? 28 : 34, color: C.white, margin: '14px 0', opacity: ik, transform: `translateX(${(1 - ease(ik)) * 24}px)`, whiteSpace: 'nowrap'}}><span style={{color: c.col, marginRight: 12}}>●</span>{lab}</div>;
            })}
          </div>
        );
      })}
    </Cam>
  );
};

// C4-30 抗酸化食材（錆を止める）と発酵・腸活食材（臭いを止める）を毎日1〜2品足す
export const C4Foods: React.FC<P> = ({o}) => {
  const t = useT(o);
  const anti = ['サバや鮭などの魚', 'ブロッコリー', 'パプリカ', 'アボカド'];
  const ferm = ['納豆', '味噌汁', 'キムチ', 'ヨーグルト', '海藻・きのこ'];
  const plus = lin(t, K(66, '1〜2品'), K(66, '1〜2品') + 0.5);
  const lift = 0;
  return (
    <Cam t={t} o={o} mode="out">
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-lift * 50}px) scale(${1 - lift * 0.08})`, transformOrigin: '50% 0%'}}>
        <div style={{position: 'absolute', left: 140, top: 130, width: 780, opacity: lin(t, L(64), L(64) + 0.5)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}><FIcon name="fish" size={90} color={C.key} draw={lin(t, L(64), L(64) + 1)} /><span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 54, color: C.key}}>抗酸化食材</span></div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, opacity: lin(t, K(64, '錆'), K(64, '錆') + 0.4)}}>細胞の錆を止める</div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 24}}>
            {anti.map((w) => {
              const k = lin(t, K(64, w.slice(0, 3)), K(64, w.slice(0, 3)) + 0.4);
              return <div key={w} style={{padding: '10px 24px', borderRadius: 40, border: `2px solid ${C.key}`, fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, opacity: k, transform: `scale(${0.7 + 0.3 * ease(k)})`, whiteSpace: 'nowrap'}}>{w}</div>;
            })}
          </div>
        </div>
        <div style={{position: 'absolute', left: 1000, top: 130, width: 780, opacity: lin(t, L(65), L(65) + 0.5)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}><FIcon name="yogurt" size={90} color={C.cyan} draw={lin(t, L(65), L(65) + 1)} /><span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 54, color: C.cyan}}>発酵・腸活食材</span></div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, opacity: lin(t, K(65, '臭い'), K(65, '臭い') + 0.4)}}>臭いを内側から止める</div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 24}}>
            {ferm.map((w) => {
              const k = lin(t, K(65, w.slice(0, 2)), K(65, w.slice(0, 2)) + 0.4);
              return <div key={w} style={{padding: '10px 24px', borderRadius: 40, border: `2px solid ${C.cyan}`, fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, opacity: k, transform: `scale(${0.7 + 0.3 * ease(k)})`, whiteSpace: 'nowrap'}}>{w}</div>;
            })}
          </div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}><line x1={960} y1={140} x2={960} y2={500} stroke={C.line} strokeWidth={2} /></svg>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, opacity: lin(t, L(66), L(66) + 0.5)}}>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.gray}}>コンビニで毎日</div>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 90, color: C.key, transform: `scale(${1 + 0.25 * Math.sin(Math.PI * plus)})`}}>＋1〜2品</div>
      </div>
      <Wipe t={t} at={K(66, '自炊ゼロ')} y={700} size={54} color={C.white}>自炊ゼロでも、体の中身は劇的に変わる</Wipe>
    </Cam>
  );
};

// C4-31 女性と行く居酒屋：いきなり唐揚げ・ポテト・チャーハンは、おじさんの典型
export const C4Menu: React.FC<P> = ({o}) => {
  const t = useT(o);
  const open = ease(lin(t, L(67) + 0.2, L(67) + 1.2));
  const items: [string, string][] = [['fried', '唐揚げ'], ['fried', 'ポテト'], ['rice', 'チャーハン']];
  return (
    <Cam t={t} o={o} mode="in">
      <Label t={t} at={L(67)} y={110} size={44} serif>女性と行く居酒屋・レストランでの注文順</Label>
      {/* メニューが開く */}
      <div style={{position: 'absolute', left: 660, top: 200, width: 600, height: 300, perspective: 1200, opacity: lin(t, L(67), L(67) + 0.4) * (1 - lin(t, L(68) - 0.3, L(68) + 0.3))}}>
        <div style={{position: 'absolute', left: 300, width: 300, height: 300, border: `3px solid ${C.cyan}`, borderRadius: '0 16px 16px 0', background: 'rgba(14,12,20,0.8)'}} />
        <div style={{position: 'absolute', left: 0, width: 300, height: 300, border: `3px solid ${C.cyan}`, borderRadius: '16px 0 0 16px', background: 'rgba(14,12,20,0.9)', transformOrigin: '100% 50%', transform: `rotateY(${(1 - open) * 170}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: C.cyan}}>MENU</div>
      </div>
      {items.map(([ic, w], i) => (
        <Tile key={w} t={t} at={K(68, w)} x={330 + i * 440} y={260} w={380} h={300} icon={ic} text={w} color={C.key} cross={K(68, '典型') + i * 0.15} size={40} />
      ))}
      <Under t={t} at={K(67, 'スマート')} until={L(68) - 0.2} y={560} size={52} color={C.cyan}>スマートな注文順</Under>
      <Label t={t} at={K(68, 'いきなり')} y={600} size={40} color={C.gray}>メニューを開いて、いきなり頼む</Label>
      <Slide t={t} at={K(68, 'おじさん')} y={680} size={66} color={C.rose} from="r">おじさんの典型</Slide>
    </Cam>
  );
};

// C4-32 最初は枝豆・冷奴・サラダ・刺身 → メインは塩の焼き鳥・魚・赤身肉 → 〆は最後に2人でシェア
export const C4Course: React.FC<P> = ({o}) => {
  const t = useT(o);
  const cols: {n: number; head: string; icon: string; col: string; items: [string, string][]}[] = [
    {n: 69, head: '最初', icon: 'edamame', col: C.cyan, items: [['枝豆', '枝豆'], ['冷奴', '冷奴'], ['海藻やアボカドのサラダ', '海藻'], ['お刺身', 'お刺身'], ['（特にサーモンや青魚）', 'サーモン']]},
    {n: 70, head: 'メイン', icon: 'skewer', col: C.key, items: [['焼き鳥の塩', '焼き鳥'], ['魚の塩焼き', '魚の'], ['赤身肉', '赤身肉']]},
    {n: 71, head: '〆', icon: 'rice', col: C.gold, items: [['ご飯もの・麺類は', 'ご飯もの'], ['最後に2人で', '最後に'], ['少しだけシェア', 'シェア']]},
  ];
  return (
    <Cam t={t} o={o} mode="pan">
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1].map((i) => {
          const k = lin(t, L(70 + i) - 0.4, L(70 + i) + 0.2);
          const x0 = 662 + i * 560;
          return <path key={i} d={`M${x0} 470l${22 * k} 30-${22 * k} 30`} fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" opacity={k} style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}} />;
        })}
      </svg>
      {cols.map((c, i) => {
        const k = lin(t, L(c.n), L(c.n) + 0.5);
        return (
          <div key={c.head} style={{position: 'absolute', left: 150 + i * 560, top: 140, width: 500, opacity: k}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 80, height: 80, borderRadius: 40, background: C.bg0, border: `4px solid ${c.col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: c.col, boxShadow: `0 0 16px ${c.col}`}}>{i + 1}</div>
              <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 56, color: C.white}}>{c.head}</div>
            </div>
            <div style={{marginTop: 20, height: 520, borderRadius: 20, border: `2px solid ${c.col}`, background: 'rgba(14,12,20,0.75)', padding: '18px 26px', boxSizing: 'border-box'}}>
              <div style={{textAlign: 'center'}}><FIcon name={c.icon} size={110} color={c.col} draw={k} /></div>
              {c.items.map(([lab, w]) => {
                const ik = lin(t, K(c.n, w), K(c.n, w) + 0.4);
                return <div key={lab} style={{fontFamily: F.sans, fontWeight: 700, fontSize: lab.length > 9 ? 30 : 36, color: lab.startsWith('（') ? C.gray : C.white, margin: '10px 0', opacity: ik, whiteSpace: 'nowrap', transform: `translateY(${(1 - ease(ik)) * 16}px)`}}>{lab}</div>;
              })}
            </div>
          </div>
        );
      })}
    </Cam>
  );
};

// C4-33 この順番は焦げと錆を防ぎ、女性からも「スマートな大人の男」と評価される一石二鳥
export const C4Smart: React.FC<P> = ({o}) => {
  const t = useT(o);
  const sh = lin(t, K(72, '防ぐ'), K(72, '防ぐ') + 0.6);
  return (
    <Cam t={t} o={o} mode="in" origin="50% 40%">
      <Label t={t} at={L(72)} y={110} size={42} color={C.gray}>実はこの順番</Label>
      <div style={{position: 'absolute', left: 170, top: 230, width: 620, height: 420, opacity: lin(t, K(72, '焦げ'), K(72, '焦げ') + 0.4)}}>
        <div style={{position: 'absolute', left: 40, top: 110, opacity: 1 - sh * 0.6}}><Icon name="fire" size={130} color={C.key} /></div>
        <div style={{position: 'absolute', left: 190, top: 120, opacity: 1 - sh * 0.6}}><FIcon name="apple" size={120} color={C.rose} /></div>
        <div style={{position: 'absolute', left: 360, top: 60, opacity: sh, transform: `scale(${0.6 + 0.4 * ease(sh)})`}}><Icon name="shield" size={230} color={C.cyan} draw={sh} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white, opacity: sh}}>焦げと錆を防ぐ</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <FemaleSil x={1580} y={330} h={440} color={C.rose} glow={0.5} draw={lin(t, K(72, '女性'), K(72, '女性') + 1)} />
      </svg>
      <Thought t={t} at={K(72, '変に')} x={830} y={250} text="変にガツガツしていなくて" size={36} tail="r" />
      <Thought t={t} at={K(72, '選ぶセンス')} x={830} y={370} text="選ぶセンスがスマートな大人の男" size={36} tail="r" />
      <Spread t={t} at={K(72, '一石二鳥')} y={700} size={76} color={C.key}>一石二鳥のオーダー</Spread>
    </Cam>
  );
};

// C4-34 酒をゼロにできない人のルール3つ → 25. 飲む日を決める（週2〜3日の休肝日）
export const C4Kyukan: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(74));
  const days = ['月', '火', '水', '木', '金', '土', '日'];
  const off = [1, 3];
  const off3 = 5;
  const liver = lin(t, K(74, '肝臓'), K(74, '肝臓') + 1);
  return (
    <Cam t={t} o={o} mode="rise">
      <Layer op={1 - b}>
        <Label t={t} at={L(73)} y={200} size={44} color={C.gray}>どうしてもお酒をゼロにはできない人へ</Label>
        <Zoom t={t} at={K(73, 'ダメージ')} y={320} size={76} color={C.white}>ダメージ最小化ルール</Zoom>
        <div style={{position: 'absolute', top: 480, width: '100%', display: 'flex', justifyContent: 'center', gap: 50}}>
          {['25', '26', '27'].map((n, i) => {
            const k = lin(t, K(73, '3つ') + i * 0.25, K(73, '3つ') + i * 0.25 + 0.4);
            return <div key={n} style={{width: 140, height: 140, borderRadius: 70, border: `4px solid ${C.key}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.white, opacity: k, transform: `scale(${0.5 + 0.5 * ease(k)})`}}>{n}</div>;
          })}
        </div>
      </Layer>
      <Layer op={b}>
        <NumHead t={t} at={L(74)} no="25" text="平日のダラダラ晩酌をやめ、飲む日を決める" color={C.key} size={44} />
        {days.map((d, i) => {
          const isOff = off.includes(i);
          const half = i === off3;
          const k = lin(t, L(74) + 0.6 + i * 0.1, L(74) + 1 + i * 0.1);
          const mark = isOff ? lin(t, K(74, '休肝日'), K(74, '休肝日') + 0.5) : half ? lin(t, K(74, '休肝日') + 0.7, K(74, '休肝日') + 1.2) : 0;
          return (
            <div key={d} style={{position: 'absolute', left: 200 + i * 160, top: 260, width: 140, height: 200, borderRadius: 14, border: `${mark > 0.5 ? 4 : 2}px ${half ? 'dashed' : 'solid'} ${mark > 0.5 ? C.cyan : C.line}`, background: mark > 0.5 ? 'rgba(255,217,138,0.1)' : 'rgba(14,12,20,0.7)', opacity: k, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
              <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white}}>{d}</div>
              <div style={{opacity: 1 - mark * 0.85}}><FIcon name="beer" size={70} color={C.gray} /></div>
              <div style={{position: 'absolute', bottom: 12, fontFamily: F.sans, fontWeight: 900, fontSize: 26, color: C.cyan, opacity: mark}}>休肝日</div>
            </div>
          );
        })}
        <Chip t={t} at={K(74, '週2')} x={540} y={500} text="週2〜3日の休肝日を作るだけ" color={C.cyan} size={40} />
        <div style={{position: 'absolute', left: 1370, top: 250, width: 360, textAlign: 'center', opacity: lin(t, K(74, '肝臓'), K(74, '肝臓') + 0.4)}}>
          <FIcon name="liver" size={170} color={interpolateColors(liver, [0, 1], [C.gray, C.cyan])} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.white}}>肝臓が回復</div>
        </div>
        <Under t={t} at={K(74, '疲労臭')} y={640} size={54} color={C.cyan}>疲労臭が劇的に減る</Under>
      </Layer>
    </Cam>
  );
};

// C4-35 26. ビールや甘いサワーの連打をやめ、2杯目以降は蒸留酒に
export const C4Distill: React.FC<P> = ({o}) => {
  const t = useT(o);
  const x = lin(t, K(75, 'やめ'), K(75, 'やめ') + 0.5);
  const arrow = lin(t, K(75, '2杯目'), K(75, '2杯目') + 0.8);
  const right: [string, string, string][] = [['glass', 'ハイボール', 'ハイボール'], ['tea', '焼酎のお茶割り・炭酸割り', '焼酎'], ['glass', 'ウイスキー', 'ウイスキー']];
  return (
    <Cam t={t} o={o} mode="out">
      <NumHead t={t} at={L(75)} no="26" text="2杯目以降は蒸留酒にする" color={C.key} />
      <div style={{position: 'absolute', left: 150, top: 240, width: 560, height: 420, borderRadius: 22, border: `2px solid ${x > 0 ? C.rose : C.line}`, background: 'rgba(14,12,20,0.7)', opacity: lin(t, K(75, 'ビール'), K(75, 'ビール') + 0.4)}}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 10, marginTop: 40}}>
          {[0, 1, 2].map((i) => <div key={i} style={{transform: `translateY(${Math.sin(t * 6 + i) * 6}px)`}}><FIcon name={i === 1 ? 'cup' : 'beer'} size={130} color={x > 0 ? C.gray : C.key} /></div>)}
        </div>
        <div style={{textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: x > 0 ? C.gray : C.white, marginTop: 24}}>ビール・甘いサワーの連打</div>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M10 10L90 90M90 10L10 90" stroke={C.rose} strokeWidth={2.4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={740} y1={450} x2={740 + 120 * arrow} y2={450} stroke={C.cyan} strokeWidth={6} />
        <path d="M850 430l26 20-26 20" fill="none" stroke={C.cyan} strokeWidth={6} opacity={arrow} />
      </svg>
      <div style={{position: 'absolute', left: 700, width: 220, top: 480, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.cyan, opacity: arrow}}>2杯目以降</div>
      {right.map(([ic, lab, w], i) => (
        <Tile key={lab} t={t} at={K(75, w)} x={930 + i * 300} y={240} w={270} h={420} icon={ic} text={lab} color={C.cyan} size={lab.length > 6 ? 28 : 34} />
      ))}
      <Slab t={t} at={K(75, '糖化を最小限')} y={700} size={52} color={C.key}>糖化を最小限に抑える</Slab>
    </Cam>
  );
};

// C4-36 27. 酒1杯に水1杯のチェイサー → むくみ・口臭・深い眠りの破壊を半分以下に → 次は第5章
export const C4Chaser: React.FC<P> = ({o}) => {
  const t = useT(o);
  const b = ph(t, L(77));
  const next = lin(t, E(77) + 0.2, E(77) + 0.9);
  const bars: [string, string][] = [['顔のむくみ', 'むくみ'], ['口臭', '口臭'], ['深い眠りの破壊', '深い眠り']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - next}}>
        <Cam t={t} o={o} mode="in">
          <NumHead t={t} at={L(76)} no="27" text="「酒1杯に対して水1杯」のチェイサー" color={C.key} />
          <Layer op={1 - b}>
            {[0, 1, 2, 3].map((i) => {
              const at = i === 0 ? K(76, '酒1杯') : i === 1 ? K(76, '水1杯') : K(76, 'チェイサー') + (i - 2) * 0.4;
              const k = lin(t, at, at + 0.4);
              const sake = i % 2 === 0;
              return (
                <div key={i} style={{position: 'absolute', left: 300 + i * 340, top: 260, width: 280, textAlign: 'center', opacity: k, transform: `translateY(${(1 - ease(k)) * 50}px)`}}>
                  <FIcon name={sake ? 'glass' : 'water'} size={200} color={sake ? C.key : C.cyan} draw={k} />
                  <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white}}>{sake ? '酒1杯' : '水1杯'}</div>
                </div>
              );
            })}
            <Label t={t} at={K(76, '分解')} y={640} size={44} color={C.white}>アルコールの分解には、大量の水が必要</Label>
          </Layer>
          <Layer op={b}>
            <Label t={t} at={L(77)} y={230} size={40} color={C.gray}>水を交互に飲むだけで、翌朝の</Label>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>
              <line x1={1090} y1={320} x2={1090} y2={680} stroke={C.white} strokeWidth={3} strokeDasharray="10 8" opacity={lin(t, K(77, '半分'), K(77, '半分') + 0.4)} />
              <text x={1090} y={720} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={28} opacity={lin(t, K(77, '半分'), K(77, '半分') + 0.4)}>半分</text>
            </svg>
            {bars.map(([lab, w], i) => {
              const k = lin(t, K(77, w), K(77, w) + 0.4);
              const s = lin(t, K(77, '半分以下') + i * 0.15, K(77, '半分以下') + i * 0.15 + 0.9);
              return (
                <div key={lab} style={{position: 'absolute', left: 260, top: 330 + i * 120, width: 1400, display: 'flex', alignItems: 'center', gap: 30, opacity: k}}>
                  <div style={{width: 300, textAlign: 'right', fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.white, whiteSpace: 'nowrap'}}>{lab}</div>
                  <div style={{width: 1000, height: 50}}>
                    <div style={{height: '100%', width: `${(1 - 0.58 * ease(s)) * 100}%`, borderRadius: 10, background: interpolateColors(s, [0, 1], [C.rose, C.cyan]), boxShadow: `0 0 14px ${s > 0.5 ? C.cyan : C.rose}`}} />
                  </div>
                </div>
              );
            })}
            <Stamp t={t} at={K(77, '半分以下')} x={1180} w={680} y={700} size={50} color={C.cyan} rot={-3}>半分以下に食い止める</Stamp>
          </Layer>
        </Cam>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: next}}>
        <ChapterTitle no="NEXT ─ CHAPTER 05" title={'土台③「運動」で代謝とホルモンを巻き戻す'} at={E(77) + 0.2 - o} />
      </div>
    </AbsoluteFill>
  );
};

export const CH4_SCENES: Record<string, React.FC<P>> = {
  C4Title, C4Intro, C4Glyco, C4Dutch, C4Rust, C4Gut, C4Switch, C4Onigiri, C4Restrict, C4Muscle, C4Starve, C4Gaunt, C4Spike, C4Folder, C4Check,
  C4Answer, C4Order, C4Cornell, C4Teishoku, C4Fast, C4Autophagy, C4FastStudy, C4Twelve, C4NgIntro, C4Juice, C4Coffee, C4Zero, C4Four,
  C4Konbini, C4Tray, C4Foods, C4Menu, C4Course, C4Smart, C4Kyukan, C4Distill, C4Chaser,
};
