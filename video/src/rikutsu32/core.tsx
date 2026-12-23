// rikutsu-032「クリスマスの夜」の土台：時刻の引き方・字幕・左上の章ラベル・強調テロップ
// 色は 032 だけのクリスマスカラー（./theme）。動きはすべて useCurrentFrame から計算する
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F} from './theme';
import {lin, useSec} from '../rikutsu29/components/core';
import tl0 from '../../../episodes/rikutsu-032-christmas-night/video/part0_timeline.json';
import tl1 from '../../../episodes/rikutsu-032-christmas-night/video/part1_timeline.json';
import tl2 from '../../../episodes/rikutsu-032-christmas-night/video/part2_timeline.json';
import tl3 from '../../../episodes/rikutsu-032-christmas-night/video/part3_timeline.json';
import tl4 from '../../../episodes/rikutsu-032-christmas-night/video/part4_timeline.json';
import tl5 from '../../../episodes/rikutsu-032-christmas-night/video/part5_timeline.json';

export type Line = {id: string; text: string; start: number; end: number; head?: string};
export type Sub = {text: string; start: number; end: number};
export type Timeline = {duration: number; chapter: string; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
export const TLS = [tl0, tl1, tl2, tl3, tl4, tl5] as unknown as Timeline[];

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
  const line = (id: string) => { const l = tl.lines.find((x) => x.id === id); if (!l) throw new Error(`032 part${k}: no line ${id}`); return l; };
  const L = (id: string) => line(id).start;
  const E = (id: string) => line(id).end;
  const K = (id: string, w: string, nth = 0) => {
    const l = line(id);
    let j = -1; for (let n = 0; n <= nth; n++) j = l.text.indexOf(w, j + 1);
    if (j < 0) throw new Error(`032 part${k}: "${w}" not in ${id}: ${l.text}`);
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
export const Subtitles32: React.FC<{subs: Sub[]}> = ({subs}) => {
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

/** 画面全体をゆっくり寄せる・流す（止まった画面を作らない） */
export const Cam: React.FC<{t: number; a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; children: React.ReactNode}> = ({t, a, b, from = [1, 0, 0], to = [1.06, 0, 0], children}) => {
  const k = lin(t, a, b); const e = k * k * (3 - 2 * k);
  return <AbsoluteFill style={{transform: `scale(${mix(from[0], to[0], e)}) translate(${mix(from[1], to[1], e)}px,${mix(from[2], to[2], e)}px)`}}>{children}</AbsoluteFill>;
};

/** 強調テロップ 10 種（028 とは別の動き）。同じ章で同じ fx を2度使わない。点滅なし。rows＝行ごとの [文字, 強調するか]（2行まで）。
 *  snow 雪のように降りて並ぶ／bulbs 電球が1つずつ点く／ribbon リボンが横に伸びて文字が乗る／frost 曇りガラスを拭く／card カードが開く
 *  bell 吊り札が揺れて止まる／write 手書きのように左から現れる／drift 2行が左右から寄る／star 星が通った跡に文字が出る／sink 大きな文字が奥へ落ち着く */
export const TEL32 = ['snow', 'bulbs', 'ribbon', 'frost', 'card', 'bell', 'write', 'drift', 'star', 'sink'] as const;
export const Telop32: React.FC<{t: number; at: number; until: number; fx: (typeof TEL32)[number]; rows: [string, boolean][][]; size?: number; y?: number; x?: number; w?: number}> = ({t, at, until, fx, rows, size = 104, y = 380, x = 0, w = 1920}) => {
  if (t < at - 0.05 || t > until + 0.05) return null;
  const u = t - at, o = 1 - lin(t, until - 0.35, until), n = rows.flat().reduce((s, r) => s + r[0].length, 0), step = Math.min(0.06, 0.8 / Math.max(1, n)); let idx = 0;
  const chars = (f: (i: number, h: boolean) => React.CSSProperties, hot: string = C.key) => rows.map((r, ri) => <div key={ri} style={{whiteSpace: 'nowrap'}}>{r.map(([s, h], si) => [...s].map((ch, ci) => { const i = idx++; return <span key={`${si}-${ci}`} style={{display: 'inline-block', ...(h ? {color: hot} : {}), ...f(i, h)}}>{ch}</span>; }))}</div>);
  const p = out3(u / 0.8), sw = Math.sin(u * 5) * Math.exp(-u * 1.8) * 9; let b: React.ReactNode;
  switch (fx) {
    case 'snow': b = chars((i) => { const q = out3((u - ((i * 7) % n) * step) / 0.9); return {opacity: q, transform: `translate(${Math.sin(i * 2.1 + u * 2) * 40 * (1 - q)}px,${(1 - q) * -190}px)`}; }); break;
    case 'bulbs': b = <>{chars((i) => { const q = lin(u, i * step * 1.4, i * step * 1.4 + 0.25); return {opacity: 0.16 + 0.84 * q, textShadow: `0 0 ${34 * q}px rgba(255,205,110,0.75)`}; })}<svg width="100%" height={60} viewBox="0 0 1000 60" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: -66}}><path d="M0 8Q125 58 250 8T500 8 750 8 1000 8" fill="none" stroke={C.gold} strokeWidth={3} vectorEffect="non-scaling-stroke" /></svg><div style={{position: 'absolute', left: 0, right: 0, top: -48, display: 'flex', justifyContent: 'space-around'}}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <div key={i} style={{width: 22, height: 22, borderRadius: 11, background: i % 2 ? C.rose : C.cyan, opacity: 0.2 + 0.8 * lin(u, i * 0.12, i * 0.12 + 0.2), boxShadow: `0 0 22px ${i % 2 ? C.rose : C.cyan}`}} />)}</div></>; break;
    case 'ribbon': b = <div style={{position: 'relative', padding: `${size * 0.16}px ${size * 0.9}px`}}><div style={{position: 'absolute', inset: 0, background: C.red, transform: `scaleX(${p})`, clipPath: 'polygon(0 0,100% 0,97% 50%,100% 100%,0 100%,3% 50%)'}} /><div style={{position: 'relative'}}>{chars((i) => ({opacity: lin(u, 0.35 + i * step, 0.6 + i * step)}), C.cyan)}</div></div>; break;
    case 'frost': b = <div style={{filter: `blur(${(1 - out3(u / 1.1)) * 26}px)`, opacity: 0.3 + 0.7 * p, WebkitMaskImage: `linear-gradient(100deg,#000 ${u * 120}%,rgba(0,0,0,.25) ${u * 120 + 18}%)`, maskImage: `linear-gradient(100deg,#000 ${u * 120}%,rgba(0,0,0,.25) ${u * 120 + 18}%)`}}>{chars(() => ({}))}</div>; break;
    case 'card': b = <div style={{perspective: 1400}}><div style={{padding: `${size * 0.35}px ${size * 0.8}px`, background: C.white, color: C.ink, transformOrigin: 'left', transform: `rotateY(${(1 - out3(u / 0.8)) * -92}deg)`, boxShadow: '0 24px 60px rgba(0,0,0,.55)', borderLeft: '14px solid #c81f33'}}>{chars(() => ({}), C.red)}</div></div>; break;
    case 'bell': b = <div style={{transformOrigin: '50% -160px', transform: `translateY(${(1 - p) * -260}px) rotate(${sw}deg)`}}><div style={{position: 'absolute', left: '50%', top: -400, width: 4, height: 400, background: C.gold}} /><div style={{padding: `${size * 0.22}px ${size * 0.7}px`, borderRadius: 22, border: `5px solid ${C.gold}`, background: C.greenDk}}>{chars(() => ({}))}</div></div>; break;
    case 'write': b = rows.map((r, ri) => <div key={ri} style={{whiteSpace: 'nowrap', clipPath: `inset(-20% ${100 - 100 * lin(u, ri * 0.55, ri * 0.55 + 0.8)}% -20% 0)`}}>{r.map(([s, h], i) => <span key={i} style={h ? {color: C.key} : undefined}>{s}</span>)}</div>); break;
    case 'drift': b = rows.map((r, ri) => { const q = out3((u - ri * 0.2) / 0.9); return <div key={ri} style={{whiteSpace: 'nowrap', opacity: q, letterSpacing: size * (0.05 + 0.3 * (1 - q)), transform: `translateX(${(ri % 2 ? 1 : -1) * (1 - q) * 280}px)`}}>{r.map(([s, h], i) => <span key={i} style={h ? {color: C.key} : undefined}>{s}</span>)}</div>; }); break;
    case 'star': b = <>{chars((i) => ({opacity: lin(u, (i / n) * 0.8, (i / n) * 0.8 + 0.3)}))}<svg width={120} height={120} viewBox="-60 -60 120 120" style={{position: 'absolute', left: `${lin(u, 0, 1) * 100}%`, top: '10%', opacity: 1 - lin(u, 0.95, 1.3), transform: `rotate(${u * 200}deg)`}}><path d="M0 -50Q6 -6 50 0Q6 6 0 50Q-6 6 -50 0Q-6 -6 0 -50z" fill={C.cyan} /></svg></>; break;
    case 'sink': b = <div style={{opacity: lin(u, 0, 0.35), transform: `scale(${1 + 0.9 * (1 - out3(u / 0.9))})`}}>{chars(() => ({}))}</div>; break;
  }
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: o}}><div style={{fontFamily: F.serif, fontWeight: 900, fontSize: size, lineHeight: 1.32, letterSpacing: size * 0.05, color: C.white, position: 'relative', display: 'inline-block'}}>{b}</div></div>;
};
/** 強調テロップの後ろを暗くする幕（a〜b） */
export const Dim32: React.FC<{t: number; a: number; b: number; k?: number}> = ({t, a, b, k = 0.82}) => <AbsoluteFill style={{background: '#020d08', opacity: k * io(t, a - 0.3, b + 0.1, 0.35)}} />;

/** 全体の背景：深い緑に赤い光のにじみ、ゆっくり降る雪 */
export const Bg32: React.FC = () => { const t = useSec(); return <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at ${22 + Math.sin(t * 0.12) * 5}% 20%, rgba(200,31,51,0.26), transparent), radial-gradient(ellipse 80% 80% at 60% 45%, ${C.bg1}, ${C.bg0})`}}><svg width={1920} height={1080}>{Array.from({length: 46}, (_, i) => <circle key={i} cx={((i * 271) % 1920) + Math.sin(t * 0.7 + i) * 16} cy={((i * 173) % 1100 + t * (26 + (i * 37) % 40)) % 1100} r={2 + (i % 4)} fill="#fff" opacity={0.12 + (i % 4) * 0.06} />)}</svg></AbsoluteFill>; };
/** 左上の章ラベル（小さなひいらぎつき） */
export const Chap32: React.FC<{label: string; hide?: [number, number]}> = ({label, hide}) => { const t = useSec(); if (hide && t >= hide[0] && t < hide[1]) return null; return <div style={{position: 'absolute', left: 48, top: 36, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.sans, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: C.white}}><svg width={46} height={34} viewBox="-23 -17 46 34"><path d="M0 4Q-8 -12 -21 -8Q-18 4 0 4zM0 4Q8 -12 21 -8Q18 4 0 4z" fill={C.green} /><circle cx={-4} cy={7} r={5} fill={C.rose} /><circle cx={5} cy={7} r={5} fill={C.rose} /></svg>{label}</div>; };
