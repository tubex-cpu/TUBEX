// rikutsu-033「触る場所」の土台：時刻の引き方・字幕・左上の章ラベル・強調テロップ
// 見た目の色・書体・背景は 029（../rikutsu29/theme・components）と同じ。動きはすべて useCurrentFrame から計算する
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F} from '../rikutsu29/theme';
import {lin, useSec} from '../rikutsu29/components/core';
import tl0 from '../../../episodes/rikutsu-033-where-to-touch/video/part0_timeline.json';
import tl1 from '../../../episodes/rikutsu-033-where-to-touch/video/part1_timeline.json';
import tl2 from '../../../episodes/rikutsu-033-where-to-touch/video/part2_timeline.json';
import tl3 from '../../../episodes/rikutsu-033-where-to-touch/video/part3_timeline.json';
import tl4 from '../../../episodes/rikutsu-033-where-to-touch/video/part4_timeline.json';
import tl5 from '../../../episodes/rikutsu-033-where-to-touch/video/part5_timeline.json';
import tl6 from '../../../episodes/rikutsu-033-where-to-touch/video/part6_timeline.json';
import tl7 from '../../../episodes/rikutsu-033-where-to-touch/video/part7_timeline.json';
import tl8 from '../../../episodes/rikutsu-033-where-to-touch/video/part8_timeline.json';
import tl9 from '../../../episodes/rikutsu-033-where-to-touch/video/part9_timeline.json';
import tl10 from '../../../episodes/rikutsu-033-where-to-touch/video/part10_timeline.json';
import tl11 from '../../../episodes/rikutsu-033-where-to-touch/video/part11_timeline.json';
import tl12 from '../../../episodes/rikutsu-033-where-to-touch/video/part12_timeline.json';
import tl13 from '../../../episodes/rikutsu-033-where-to-touch/video/part13_timeline.json';

export type Line = {id: string; text: string; start: number; end: number; head?: string; who?: 'n' | 'm' | 'w'; kind?: string};
export type Sub = {text: string; start: number; end: number};
export type Timeline = {duration: number; chapter: string; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
export const TLS = [tl0, tl1, tl2, tl3, tl4, tl5, tl6, tl7, tl8, tl9, tl10, tl11, tl12, tl13] as unknown as Timeline[];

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
  const line = (id: string) => { const l = tl.lines.find((x) => x.id === id); if (!l) throw new Error(`033 part${k}: no line ${id}`); return l; };
  const L = (id: string) => line(id).start;
  const E = (id: string) => line(id).end;
  const K = (id: string, w: string, nth = 0) => {
    const l = line(id);
    let j = -1; for (let n = 0; n <= nth; n++) j = l.text.indexOf(w, j + 1);
    if (j < 0) throw new Error(`033 part${k}: "${w}" not in ${id}: ${l.text}`);
    const strip = (s: string) => s.replace(/[「」。]/g, '');
    // 読み上げない（）：文末なら声のあとの間（hold）の中で、文の途中ならその場所の時刻で出す
    const said = (l as {spoken?: string}).spoken, hold = (l as {hold?: number}).hold ?? 0; let pre = l.text.slice(0, j);
    if (said !== undefined) {
      const PAREN = /（(?!笑）|そとづら）|たんりょく）)[^（）]*）/g;
      for (const m of l.text.matchAll(PAREN)) { const a = m.index!, e = a + m[0].length; if (j >= a && j < e) { if (/^[：。]?$/.test(l.text.slice(e))) return l.end + (hold * (j - a)) / m[0].length; pre = l.text.slice(0, a); } }
      pre = pre.replace(PAREN, '');
    }
    const pos = strip(pre).length;
    const rows = tl.subs.filter((s) => s.start >= l.start - 0.01 && s.start < l.end);
    let c = 0;
    for (const r of rows) { const n = strip(r.text).length; if (pos < c + n) return r.start + ((pos - c) / n) * (r.end - r.start); c += n; }
    return l.start + ((l.end - l.start) * pre.length) / Math.max(1, (said ?? l.text).length);
  };
  const amp = (t: number) => tl.amp.v[Math.max(0, Math.min(tl.amp.v.length - 1, Math.round(t * tl.amp.fps)))] ?? 0; // 声の大きさ（口の動きに使う）
  return {L, E, K, amp, tl};
};

/** 字幕：下に1行、白文字のみ（フチ・影なし）。「」の中は括弧を出さず、金色で強調する。女性の声の行は桃色、男のせりふは金色 */
export const Subtitles33: React.FC<{subs: Sub[]; lines: Line[]}> = ({subs, lines}) => {
  const t = useSec();
  const cur = subs.find((s) => t >= s.start && t < s.end);
  if (!cur) return null;
  const who = lines.find((l) => cur.start >= l.start - 0.02 && cur.start < l.end)?.who;
  const spoken = who === 'w' || who === 'm';
  // 字幕の切れ目で片方だけ残ったかっこは出さない
  const raw0 = cur.text.includes('（') === cur.text.includes('）') ? cur.text : cur.text.replace(/（/g, '　').replace(/）/g, '');
  const raw = raw0.includes('『') === raw0.includes('』') ? raw0 : raw0.replace(/[『』]/g, '');
  const parts: {s: string; q: boolean}[] = []; let q = spoken, b = '';
  for (const ch of raw.replace(/」「/g, '」　「')) {
    if (ch === '「' || ch === '」') { if (b) parts.push({s: b, q}); b = ''; q = ch === '「' || spoken; } else b += ch;
  }
  if (b) parts.push({s: b, q});
  const n = cur.text.replace(/[「」]/g, '').length;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 58, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: n > 32 ? 42 : 48, letterSpacing: 2, color: C.white, whiteSpace: 'nowrap'}}>
      {parts.map((p, i) => <span key={i} style={p.q ? {color: who === 'w' ? '#ffc2ca' : C.cyan, fontWeight: 900} : undefined}>{p.s}</span>)}
    </div>
  );
};

/** 1〜2行の置き文字（説明の短い言葉）。at で入り、until で消える */
export const Label: React.FC<{t: number; at: number; until?: number; children: React.ReactNode; color?: string; size?: number; x?: number; y?: number; w?: number; align?: 'left' | 'center' | 'right'; serif?: boolean; from?: 'up' | 'left' | 'right' | 'none'}> = ({t, at, until, children, color = C.white, size = 44, x = 0, y = 0, w = 1920, align = 'center', serif, from = 'up'}) => {
  const k = out3(lin(t, at, at + 0.6)); const o = k * (until !== undefined ? 1 - lin(t, until - 0.4, until) : 1);
  const d = (1 - k) * 26;
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: serif ? F.serif : F.sans, fontWeight: serif ? 900 : 700, fontSize: size, lineHeight: 1.35, color, opacity: o, letterSpacing: 2, transform: from === 'none' ? undefined : from === 'up' ? `translateY(${d}px)` : `translateX(${from === 'left' ? -d : d}px)`}}>{children}</div>;
};

/** 強調テロップ 12 種（028・032 とは別の動き）。1つのパートの中で同じ fx を2度使わない。点滅は使わない。
 *  rows＝行ごとの [文字, 強調するか] の並び（2行まで）。at〜until（3秒前後）。y は 150〜700 の範囲で置く。
 *  beat＝心電図の線が走って字が立つ／peel＝覆いがはがれて字が出る／deep＝奥からピントが合う／ripple＝中心から波紋で広がる／join＝左右の半分が合わさる／brush＝筆の帯が走る
 *  turn＝1字ずつ表に返る／beam＝光の帯が横切る／rise＝水面から浮かぶ／cut＝斜めに切れて開く／dial＝縦に回って止まる／seal＝四隅の枠が締まる */
export const TEL = ['beat', 'peel', 'deep', 'ripple', 'join', 'brush', 'turn', 'beam', 'rise', 'cut', 'dial', 'seal'] as const;
export type Tel = (typeof TEL)[number];
export const Telop33: React.FC<{t: number; at: number; until: number; fx: Tel; rows: [string, boolean][][]; size?: number; y?: number; x?: number; w?: number}> = ({t, at, until, fx, rows, size = 108, y = 380, x = 0, w = 1920}) => {
  if (t < at - 0.05 || t > until + 0.05) return null;
  const u = t - at, o = 1 - lin(t, until - 0.35, until), p = out3(u / 0.7);
  const n = rows.flat().reduce((s, r) => s + r[0].length, 0), step = Math.min(0.05, 0.7 / Math.max(1, n));
  let idx = 0;
  const line = (f: (i: number) => React.CSSProperties = () => ({})) => rows.map((r, ri) => <div key={ri} style={{whiteSpace: 'nowrap'}}>{r.map(([s, h], si) => [...s].map((ch, ci) => { const i = idx++; return <span key={`${si}-${ci}`} style={{display: 'inline-block', color: h ? C.key : C.white, ...f(i)}}>{ch}</span>; }))}</div>);
  const wide = Math.max(...rows.map((r) => r.reduce((s, z) => s + z[0].length, 0))) * size * 1.05, tall = rows.length * size * 1.3;
  let body: React.ReactNode;
  switch (fx) {
    case 'beat': { const q = out3(u / 0.9), W = wide + 360, H = 120; body = <><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: '50%', bottom: -96, transform: 'translateX(-50%)'}}><path d={`M0 60H${W * 0.3}l16 -14 14 14h24l12 26 20 -84 22 100 14 -42h26l18 -16 18 16H${W * 0.62}l12 20 18 -66 20 80 12 -34H${W}`} fill="none" stroke={C.rose} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} /></svg>{line((i) => ({opacity: lin(u, 0.1 + i * step, 0.3 + i * step), transform: `scaleY(${0.3 + 0.7 * back((u - 0.1 - i * step) / 0.45)})`, transformOrigin: '50% 100%'}))}</>; break; }
    case 'peel': { const q = out3((u - 0.15) / 0.9); body = <div style={{padding: '0 40px'}}>{line()}<div style={{position: 'absolute', inset: '-6px 0', background: 'linear-gradient(100deg,#e9e2d3,#cfc5b2)', clipPath: `polygon(${q * 130}% 0, 100% 0, 100% 100%, ${q * 130 - 24}% 100%)`, boxShadow: '0 10px 40px rgba(0,0,0,0.5)'}} /><div style={{position: 'absolute', top: -6, bottom: -6, left: `${q * 130 - 15}%`, width: 26, opacity: q < 0.98 ? 1 : 0, background: 'linear-gradient(90deg,#8d8371,#fffaf0)', transform: 'skewX(-12deg)'}} /></div>; break; }
    case 'deep': body = <div style={{transform: `scale(${0.45 + 0.55 * out3(u / 0.9)})`, filter: `blur(${(1 - out3(u / 0.9)) * 26}px)`, opacity: lin(u, 0, 0.4)}}>{line()}</div>; break;
    case 'ripple': body = <><svg width={1500} height={700} viewBox="-750 -350 1500 700" style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)'}}>{[0, 1, 2].map((i) => { const q = lin(u, i * 0.22, 1.5 + i * 0.22); return <ellipse key={i} rx={60 + 660 * out3(q)} ry={(60 + 660 * out3(q)) * 0.42} fill="none" stroke={C.cyan} strokeWidth={4} opacity={(1 - q) * 0.7} />; })}</svg><div style={{clipPath: `ellipse(${p * 80}% ${p * 130}% at 50% 50%)`}}>{line()}</div></>; break;
    case 'join': body = <div style={{position: 'relative'}}>{[0, 1].map((s) => <div key={s} style={{position: s ? 'absolute' : 'relative', inset: 0, clipPath: s ? 'inset(50% -20% -10% -20%)' : 'inset(-10% -20% 50% -20%)', transform: `translateX(${(s ? 1 : -1) * (1 - out3(u / 0.6)) * 520}px)`, opacity: lin(u, 0, 0.25)}}>{(idx = 0, line())}</div>)}</div>; break;
    case 'brush': body = <div style={{padding: '0 60px'}}><svg width="100%" height="100%" viewBox="0 0 1000 200" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}><path d="M10 118C120 70 260 128 420 98S760 84 990 104" fill="none" stroke="rgba(160,24,48,0.72)" strokeWidth={150} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - out3(u / 0.6)} /></svg><div style={{position: 'relative'}}>{line((i) => ({color: '#fff7e6', opacity: lin(u, 0.2 + i * step, 0.38 + i * step)}))}</div></div>; break;
    case 'turn': body = <div style={{perspective: 1200}}>{line((i) => ({transform: `rotateY(${(1 - out3((u - i * step) / 0.5)) * 92}deg)`, opacity: lin(u, i * step, i * step + 0.1)}))}</div>; break;
    case 'beam': { const b = lin(u, 0, 0.9) * 130 - 15; body = <><div style={{WebkitMaskImage: `linear-gradient(100deg,#000 ${b - 4}%,transparent ${b + 4}%)`, maskImage: `linear-gradient(100deg,#000 ${b - 4}%,transparent ${b + 4}%)`, padding: '0 40px'}}>{line()}</div><div style={{position: 'absolute', top: '-25%', bottom: '-25%', left: `${b}%`, width: 90, marginLeft: -45, transform: 'skewX(-10deg)', background: 'linear-gradient(90deg,transparent,rgba(255,226,160,0.75),transparent)', opacity: 1 - lin(u, 0.8, 1)}} /></>; break; }
    case 'rise': body = <div style={{overflow: 'hidden', padding: '0 40px'}}><div style={{transform: `translateY(${(1 - p) * 105}%)`}}>{line()}</div><svg width="100%" height={26} viewBox="0 0 1000 26" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: 0}}><path d={`M0 ${14 + 4 * Math.sin(u * 3)}Q125 ${2 + 6 * Math.sin(u * 4)} 250 14T500 14T750 14T1000 14`} fill="none" stroke={C.cyan} strokeWidth={4} vectorEffect="non-scaling-stroke" /></svg></div>; break;
    case 'cut': { const q = out3((u - 0.1) / 0.6); body = <div style={{position: 'relative', padding: '0 50px'}}>{[0, 1].map((s) => <div key={s} style={{position: s ? 'absolute' : 'relative', inset: 0, padding: s ? '0 50px' : 0, clipPath: s ? 'polygon(-10% 62%,110% 38%,110% 120%,-10% 120%)' : 'polygon(-10% -20%,110% -20%,110% 38%,-10% 62%)', transform: `translate(${(s ? -1 : 1) * (1 - q) * 90}px,${(s ? 1 : -1) * (1 - q) * 46}px)`, opacity: lin(u, 0, 0.2)}}>{(idx = 0, line())}</div>)}<div style={{position: 'absolute', left: '-8%', right: '-8%', top: '50%', height: 5, background: C.rose, transform: `rotate(${-Math.atan2(tall * 0.24, wide * 1.2)}rad) scaleX(${lin(u, 0, 0.18)})`, opacity: 1 - lin(u, 0.35, 0.8)}} /></div>; break; }
    case 'dial': body = <div style={{perspective: 1000, overflow: 'hidden', padding: '0 30px'}}>{line((i) => { const q = out3((u - i * step * 0.6) / 0.7); return {transform: `translateY(${(1 - q) * -150}%) rotateX(${(1 - q) * 80}deg)`, opacity: q}; })}</div>; break;
    case 'seal': { const q = out3(u / 0.6), L0 = 54; body = <div style={{padding: `${size * 0.2}px ${size * 0.6}px`}}>{[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) => <div key={i} style={{position: 'absolute', [a ? 'right' : 'left']: -(1 - q) * 160, [b ? 'bottom' : 'top']: -(1 - q) * 90, width: L0, height: L0, [a ? 'borderRight' : 'borderLeft']: `7px solid ${C.gold}`, [b ? 'borderBottom' : 'borderTop']: `7px solid ${C.gold}`, opacity: q}} />)}<div style={{opacity: lin(u, 0.25, 0.6), letterSpacing: size * (0.05 + 0.25 * (1 - out3((u - 0.2) / 0.7)))}}>{line()}</div></div>; break; }
  }
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: o}}><div style={{fontFamily: F.serif, fontWeight: 900, fontSize: size, lineHeight: 1.3, letterSpacing: size * 0.05, textAlign: 'center', position: 'relative', display: 'inline-block'}}>{body}</div></div>;
};
/** テロップの後ろを暗くする幕。Telop33 と同じ at・until を渡す */
export const Dim33: React.FC<{t: number; at: number; until: number; k?: number}> = ({t, at, until, k = 0.72}) => <AbsoluteFill style={{background: '#03050b', opacity: k * io(t, at - 0.25, until + 0.1, 0.4)}} />;

/** 画面全体をゆっくり寄せる・流す（止まった画面を作らない） */
export const Cam: React.FC<{t: number; a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; children: React.ReactNode}> = ({t, a, b, from = [1, 0, 0], to = [1.06, 0, 0], children}) => {
  const k = lin(t, a, b); const e = k * k * (3 - 2 * k);
  return <AbsoluteFill style={{transform: `scale(${mix(from[0], to[0], e)}) translate(${mix(from[1], to[1], e)}px,${mix(from[2], to[2], e)}px)`}}>{children}</AbsoluteFill>;
};
