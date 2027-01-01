// rikutsu-028「2人きりの食事」の土台：時刻の引き方・字幕・左上の章ラベル・強調テロップ
// 見た目の色・書体・背景は 029（../rikutsu29/theme・components）と同じ。動きはすべて useCurrentFrame から計算する
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F} from '../rikutsu29/theme';
import {lin, useSec} from '../rikutsu29/components/core';
import tl0 from '../../../episodes/rikutsu-028-dinner-for-two/video/part0_timeline.json';
import tl1 from '../../../episodes/rikutsu-028-dinner-for-two/video/part1_timeline.json';
import tl2 from '../../../episodes/rikutsu-028-dinner-for-two/video/part2_timeline.json';
import tl3 from '../../../episodes/rikutsu-028-dinner-for-two/video/part3_timeline.json';
import tl4 from '../../../episodes/rikutsu-028-dinner-for-two/video/part4_timeline.json';
import tl5 from '../../../episodes/rikutsu-028-dinner-for-two/video/part5_timeline.json';
import tl6 from '../../../episodes/rikutsu-028-dinner-for-two/video/part6_timeline.json';

export type Line = {id: string; text: string; start: number; end: number; head?: string};
export type Sub = {text: string; start: number; end: number};
export type Timeline = {duration: number; chapter: string; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
export const TLS = [tl0, tl1, tl2, tl3, tl4, tl5, tl6] as unknown as Timeline[];

export type P = {o: number}; // o＝その場面の開始秒（章の頭から）
export const useT = (o: number) => useSec() + o; // 章の頭からの絶対秒
export {C, F, lin};
export const out3 = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
export const back = (x: number) => { const p = Math.min(1, Math.max(0, x)) - 1; return 1 + 2.6 * p * p * p + 1.6 * p * p; };
export const io = (t: number, a: number, b: number, d = 0.5) => Math.min(lin(t, a, a + d), 1 - lin(t, b - d, b)); // a で入り b で消える
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** 章ごとの時刻の引き方。
 *  L('2003')＝行の始まり、E('2003')＝行の終わり、K('2003','致命傷')＝その行の中で「致命傷」と読み始める時刻（字幕の区切りから計算。誤差 0.3 秒ほど）。
 *  語が行になければビルド時に例外になる（書き間違いに気づけるように）。 */
export const clock = (k: number) => {
  const tl = TLS[k];
  const line = (id: string) => { const l = tl.lines.find((x) => x.id === id); if (!l) throw new Error(`028 part${k}: no line ${id}`); return l; };
  const L = (id: string) => line(id).start;
  const E = (id: string) => line(id).end;
  const K = (id: string, w: string, nth = 0) => {
    const l = line(id);
    let j = -1; for (let n = 0; n <= nth; n++) j = l.text.indexOf(w, j + 1);
    if (j < 0) throw new Error(`028 part${k}: "${w}" not in ${id}: ${l.text}`);
    const strip = (s: string) => s.replace(/[「」。]/g, '');
    const pos = strip(l.text.slice(0, j)).length;
    const rows = tl.subs.filter((s) => s.start >= l.start - 0.01 && s.start < l.end);
    let c = 0;
    for (const r of rows) { const n = strip(r.text).length; if (pos < c + n) return r.start + ((pos - c) / n) * (r.end - r.start); c += n; }
    return l.start + ((l.end - l.start) * j) / l.text.length;
  };
  const amp = (t: number) => tl.amp.v[Math.max(0, Math.min(tl.amp.v.length - 1, Math.round(t * tl.amp.fps)))] ?? 0; // 声の大きさ（口の動きに使う）
  return {L, E, K, amp, tl};
};

/** 字幕：下に1行、白文字のみ（フチ・影なし）。「」の中は括弧を出さず、金色で強調する */
export const Subtitles28: React.FC<{subs: Sub[]}> = ({subs}) => {
  const t = useSec();
  const cur = subs.find((s) => t >= s.start && t < s.end);
  if (!cur) return null;
  // 字幕の切れ目で片方だけ残ったかっこは出さない
  const raw = cur.text.includes('（') === cur.text.includes('）') ? cur.text : cur.text.replace(/（/g, '　').replace(/）/g, '');
  const parts: {s: string; q: boolean}[] = []; let q = false, b = '';
  for (const ch of raw.replace(/」「/g, '」　「')) {
    if (ch === '「' || ch === '」') { if (b) parts.push({s: b, q}); b = ''; q = ch === '「'; if (ch === '」' ) b = ''; } else b += ch;
  }
  if (b) parts.push({s: b, q});
  const n = cur.text.replace(/[「」]/g, '').length;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 58, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: n > 32 ? 42 : 48, letterSpacing: 2, color: C.white, whiteSpace: 'nowrap'}}>
      {parts.map((p, i) => <span key={i} style={p.q ? {color: C.cyan, fontWeight: 900} : undefined}>{p.s}</span>)}
    </div>
  );
};

/** 1〜2行の置き文字（説明の短い言葉）。at で入り、until で消える */
export const Label: React.FC<{t: number; at: number; until?: number; children: React.ReactNode; color?: string; size?: number; x?: number; y?: number; w?: number; align?: 'left' | 'center' | 'right'; serif?: boolean; from?: 'up' | 'left' | 'right' | 'none'}> = ({t, at, until, children, color = C.white, size = 44, x = 0, y = 0, w = 1920, align = 'center', serif, from = 'up'}) => {
  const k = out3(lin(t, at, at + 0.6)); const o = k * (until !== undefined ? 1 - lin(t, until - 0.4, until) : 1);
  const d = (1 - k) * 26;
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: serif ? F.serif : F.sans, fontWeight: serif ? 900 : 700, fontSize: size, lineHeight: 1.35, color, opacity: o, letterSpacing: 2, transform: from === 'none' ? undefined : from === 'up' ? `translateY(${d}px)` : `translateX(${from === 'left' ? -d : d}px)`}}>{children}</div>;
};

/** 強調テロップ 12 種。1つの章の中で同じ fx を続けない・動画全体でも偏らせない。点滅は使わない。
 *  rows＝行ごとの [文字, 強調するか] の並び（2行まで）。at〜until（3秒前後）。y は 150〜700 の範囲で置く */
export const TEL = ['plate', 'cutlery', 'pour', 'napkin', 'receipt', 'steam', 'spot', 'glass', 'menu', 'slideKey', 'thread', 'stampInk'] as const;
export type Tel = (typeof TEL)[number];
export const Telop28: React.FC<{t: number; at: number; until: number; fx: Tel; rows: [string, boolean][][]; size?: number; y?: number; x?: number; w?: number}> = ({t, at, until, fx, rows, size = 104, y = 380, x = 0, w = 1920}) => {
  if (t < at - 0.05 || t > until + 0.05) return null;
  const u = t - at, o = 1 - lin(t, until - 0.35, until);
  const hot: React.CSSProperties = {color: C.key};
  const n = rows.flat().reduce((s, r) => s + r[0].length, 0);
  let idx = 0;
  const chars = (f: (i: number, h: boolean) => React.CSSProperties) => rows.map((r, ri) => (
    <div key={ri} style={{whiteSpace: 'nowrap'}}>{r.map(([s, h], si) => [...s].map((ch, ci) => { const i = idx++; return <span key={`${si}-${ci}`} style={{display: 'inline-block', ...(h ? hot : {}), ...f(i, h)}}>{ch}</span>; }))}</div>));
  const step = Math.min(0.055, 0.75 / Math.max(1, n));
  const base: React.CSSProperties = {fontFamily: F.serif, fontWeight: 900, fontSize: size, lineHeight: 1.3, letterSpacing: size * 0.05, color: C.white, textAlign: 'center', position: 'relative', display: 'inline-block'};
  const p = out3(u / 0.7);
  let body: React.ReactNode;
  switch (fx) {
    case 'plate': body = <><svg width={size * 6} height={size * 4} viewBox="-300 -200 600 400" style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p})`, opacity: 0.55 * p}}><ellipse rx={290} ry={170} fill="rgba(243,236,224,0.06)" stroke={C.gold} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /><ellipse rx={215} ry={122} fill="none" stroke={C.gold} strokeWidth={1.5} opacity={0.6} /></svg><div style={{position: 'relative', opacity: lin(u, 0.25, 0.7), transform: `scale(${1.12 - 0.12 * p})`}}>{chars(() => ({}))}</div></>; break;
    case 'cutlery': body = <div style={{padding: `0 ${size}px`}}>{[0, 1].map((s) => <svg key={s} width={size * 0.5} height={size * 1.9} viewBox="0 0 50 190" style={{position: 'absolute', top: '50%', [s ? 'right' : 'left']: 0, transform: `translate(${(s ? 1 : -1) * (1 - p) * 500}px,-50%)`, opacity: p}}><path d={s ? 'M20 5c22 10 22 70 6 92V185H18V5z' : 'M10 5v45c0 14 8 18 12 20V185h8V70c4-2 12-6 12-20V5M22 5v45M31 5v45'} fill={s ? C.gold : 'none'} stroke={C.gold} strokeWidth={4} strokeLinejoin="round" /></svg>)}{chars((i) => ({opacity: lin(u, 0.25 + i * step, 0.45 + i * step)}))}</div>; break;
    case 'pour': body = <div style={{position: 'relative'}}><div style={{opacity: 0.22 * lin(u, 0, 0.3)}}>{chars(() => ({}))}</div><div style={{position: 'absolute', inset: 0, clipPath: `inset(${100 - 100 * out3(u / 1.1)}% -10% -5% -10%)`}}>{(idx = 0, chars(() => ({})))}</div></div>; break;
    case 'napkin': body = <div style={{padding: `${size * 0.25}px ${size * 0.6}px`, background: C.white, color: '#1b1420', transformOrigin: 'top', transform: `perspective(900px) rotateX(${(1 - back(u / 0.7)) * -88}deg)`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>{rows.map((r, i) => <div key={i} style={{whiteSpace: 'nowrap'}}>{r.map(([s, h], j) => <span key={j} style={{color: h ? '#c81e36' : '#1b1420'}}>{s}</span>)}</div>)}</div>; break;
    case 'receipt': body = <div style={{overflow: 'hidden', borderTop: `4px solid ${C.gold}`}}><div style={{transform: `translateY(${(1 - out3(u / 0.9)) * -105}%)`, padding: `${size * 0.2}px ${size * 0.5}px`, background: 'rgba(243,236,224,0.09)', borderBottom: `3px dashed ${C.gold}`}}>{chars(() => ({}))}</div></div>; break;
    case 'steam': body = chars((i) => { const q = out3((u - i * step) / 0.8); return {opacity: q, filter: `blur(${(1 - q) * 14}px)`, transform: `translate(${Math.sin(i * 1.7 + u * 3) * 14 * (1 - q)}px,${(1 - q) * 50}px)`}; }); break;
    case 'spot': { const m = -10 + 120 * out3(u / 1.0); body = <div style={{WebkitMaskImage: `radial-gradient(ellipse ${20 + 90 * out3((u - 0.5) / 0.8)}% 160% at ${u < 0.9 ? m * 0.5 : 50}% 50%, #000 55%, transparent 100%)`, maskImage: `radial-gradient(ellipse ${20 + 90 * out3((u - 0.5) / 0.8)}% 160% at ${u < 0.9 ? m * 0.5 : 50}% 50%, #000 55%, transparent 100%)`, padding: '20px 60px'}}>{chars(() => ({textShadow: '0 0 34px rgba(255,217,138,0.55)'}))}</div>; break; }
    case 'glass': body = <>{chars((i, h) => { const q = back((u - i * step) / 0.5); return {opacity: lin(u, i * step, i * step + 0.15), transform: `translateY(${(i % 2 ? 1 : -1) * (1 - q) * 70}px) rotate(${(1 - q) * (i % 2 ? 14 : -14)}deg)`, ...(h ? {textShadow: `0 0 28px rgba(255,122,46,0.6)`} : {})}; })}</>; break;
    case 'menu': body = <div style={{display: 'flex', perspective: 1200}}><div style={{background: '#2a1218', border: `3px solid ${C.gold}`, padding: `${size * 0.35}px ${size * 0.7}px`, transform: `rotateY(${(1 - out3(u / 0.8)) * 95}deg)`, transformOrigin: 'left', boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>{chars(() => ({}))}</div></div>; break;
    case 'slideKey': body = rows.map((r, ri) => <div key={ri} style={{whiteSpace: 'nowrap', overflow: 'hidden'}}>{r.map(([s, h], si) => { const q = out3((u - 0.12 * (ri * 2 + si)) / 0.6); return <span key={si} style={{display: 'inline-block', ...(h ? {...hot, fontSize: size * 1.2} : {}), transform: h ? `translateY(${(1 - q) * 120}%)` : `translateX(${(1 - q) * (si % 2 ? 160 : -160)}px)`, opacity: q}}>{s}</span>; })}</div>); break;
    case 'thread': body = <>{chars((i) => ({opacity: lin(u, 0.1 + i * step, 0.3 + i * step)}))}<svg width="100%" height={size * 0.4} viewBox="0 0 1000 40" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -size * 0.3}}><path d="M0 20C80 -8 160 44 250 20S420 -6 500 20 680 44 760 20 920 0 1000 18" fill="none" stroke={C.rose} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - out3((u - 0.2) / 1.1)} /></svg></>; break;
    case 'stampInk': { const q = out3(u / 0.22); body = <div style={{border: `7px solid ${C.rose}`, borderRadius: 16, padding: `${size * 0.12}px ${size * 0.45}px`, transform: `rotate(-5deg) scale(${2.2 - 1.2 * q})`, opacity: q}}>{rows.map((r, i) => <div key={i} style={{whiteSpace: 'nowrap', color: C.rose}}>{r.map((x) => x[0]).join('')}</div>)}</div>; break; }
  }
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: o}}><div style={base}>{body}</div></div>;
};

/** 画面全体をゆっくり寄せる・流す（止まった画面を作らない） */
export const Cam: React.FC<{t: number; a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; children: React.ReactNode}> = ({t, a, b, from = [1, 0, 0], to = [1.06, 0, 0], children}) => {
  const k = lin(t, a, b); const e = k * k * (3 - 2 * k);
  return <AbsoluteFill style={{transform: `scale(${mix(from[0], to[0], e)}) translate(${mix(from[1], to[1], e)}px,${mix(from[2], to[2], e)}px)`}}>{children}</AbsoluteFill>;
};
