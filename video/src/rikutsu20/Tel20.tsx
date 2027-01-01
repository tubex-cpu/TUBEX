// rikutsu-020 の強調テロップ（2026-12-19 社長「強調テロップも026と被らせず、動画内の重複も避けて」）。
// 026 の3D演出（Telop3D の9種）は使わず、平面の文字組みだけで作る。演出14種（縦書きは字幕と重なるので使わない） × 置き方2種（中央／左寄せ＋縦の線）＝28通りを、
// 動画全体の出る順に1つずつ割り当てるので、1本の中で同じ組み合わせは2回出ない（Flat20 の FX20_ORDER）。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cl, out3} from '../rikutsu10/Kit10';
import {KEY19, KEY19B} from '../rikutsu19/Kit19';

export const FX20 = ['type', 'track', 'wipe', 'split', 'maskUp', 'marker', 'frame', 'stretch', 'unblur', 'slot', 'ink', 'underline', 'pop', 'curtain'] as const;
export type Fx20 = (typeof FX20)[number];
export type Tel20Row = {parts: [string, boolean][]; at: number; size: number};

const FONT = '"Noto Sans CJK JP", sans-serif';
const ramp = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const backOut = (x: number) => { const s = 1.6; const p = cl(x) - 1; return 1 + (s + 1) * p * p * p + s * p * p; };
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const HOT = (hot: boolean): React.CSSProperties => hot ? {color: KEY19B, backgroundImage: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent'} : {color: '#fff'};

/** 1行。演出ごとに1文字ずつの出方を変える */
const Row: React.FC<{t: number; r: Tel20Row; fx: Fx20; idx: number; left: boolean}> = ({t, r, fx, idx, left}) => {
  const chars: {ch: string; hot: boolean}[] = [];
  r.parts.forEach(([s, hot]) => [...s].forEach((ch) => chars.push({ch, hot})));
  const n = chars.length;
  const a = r.at;
  const per = Math.min(0.06, 0.7 / Math.max(1, n));
  const base: React.CSSProperties = {fontFamily: FONT, fontWeight: 900, fontSize: r.size, lineHeight: 1.18, letterSpacing: r.size * 0.04, whiteSpace: 'nowrap', filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.75))'};
  const span = (i: number, st: React.CSSProperties) => <span key={i} style={{display: 'inline-block', ...HOT(chars[i].hot), ...st}}>{chars[i].ch}</span>;
  let body: React.ReactNode;
  let wrap: React.CSSProperties = {};
  switch (fx) {
    case 'type': { // 1文字ずつ打たれて、最後にカーソルが消える（点滅はさせない：社長 2026-12-19「点滅するテロップが使いまわされていて飽きる」）
      const k = Math.floor(ramp(t, a, a + per * 1.4 * n) * n + 0.0001);
      body = <>{chars.map((_, i) => span(i, {opacity: i < k ? 1 : 0}))}<span style={{display: 'inline-block', width: r.size * 0.08, height: r.size * 0.9, marginLeft: 6, background: KEY19B, verticalAlign: 'middle', opacity: 1 - ramp(t, a + per * 1.4 * n + 0.2, a + per * 1.4 * n + 0.6)}} /></>;
      break; }
    case 'track': { // 大きく開いた字間が詰まって1語になる
      const p = out3(ramp(t, a, a + 0.9));
      wrap = {letterSpacing: r.size * (0.04 + 0.9 * (1 - p)), opacity: p};
      body = chars.map((_, i) => span(i, {}));
      break; }
    case 'wipe': { // 細い光の線が左から走り、その後ろに文字が残る
      const p = out3(ramp(t, a, a + 0.8));
      body = <span style={{position: 'relative', display: 'inline-block'}}>
        <span style={{clipPath: `inset(-20% ${100 - p * 100}% -20% 0)`, display: 'inline-block'}}>{chars.map((_, i) => span(i, {}))}</span>
        {p < 1 && <span style={{position: 'absolute', left: `${p * 100}%`, top: '-10%', width: 4, height: '120%', background: '#fff', boxShadow: `0 0 18px ${KEY19B}`, opacity: 1 - p * 0.6}} />}
      </span>;
      break; }
    case 'split': { // 前半は左から、後半は右から寄ってきて真ん中で合う
      const p = out3(ramp(t, a, a + 0.7));
      body = chars.map((_, i) => span(i, {transform: `translateX(${(i < n / 2 ? -1 : 1) * (1 - p) * 260}px)`, opacity: p}));
      break; }
    case 'maskUp': { // 行の下の見えない線から、文字がせり上がる
      body = <span style={{display: 'inline-block', overflow: 'hidden', paddingTop: 8, paddingBottom: 8}}>{chars.map((_, i) => { const p = out3(ramp(t, a + i * per * 0.6, a + i * per * 0.6 + 0.45)); return span(i, {transform: `translateY(${(1 - p) * 110}%)`}); })}</span>;
      break; }
    case 'marker': { // 文字が出て、強調の語の後ろを蛍光ペンの帯がなぞる
      const p = ramp(t, a, a + 0.3);
      const m = out3(ramp(t, a + 0.35, a + 0.95));
      body = chars.map((c, i) => <span key={i} style={{display: 'inline-block', position: 'relative', opacity: p}}>
        {c.hot && <span style={{position: 'absolute', left: -2, right: -2, bottom: '8%', height: '38%', background: 'rgba(255,170,60,0.38)', transformOrigin: 'left', transform: `scaleX(${cl(m * n - i + (n - chars.filter((x) => x.hot).length))})`}} />}
        <span style={{position: 'relative', color: '#fff'}}>{c.ch}</span></span>);
      break; }
    case 'frame': { // 四角い枠が一筆で描かれ、中に言葉が灯る
      const p = ramp(t, a, a + 0.8);
      const q = out3(ramp(t, a + 0.5, a + 1.0));
      body = <span style={{position: 'relative', display: 'inline-block', padding: `${r.size * 0.18}px ${r.size * 0.4}px`}}>
        <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" fill="none" stroke={KEY19B} strokeWidth="1.2" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} style={{strokeWidth: 3}} /></svg>
        <span style={{opacity: q}}>{chars.map((_, i) => span(i, {}))}</span></span>;
      break; }
    case 'stretch': { // 横に大きく引き伸ばされた文字が、ゴムのように縮んで落ち着く
      const p = backOut(ramp(t, a, a + 0.7));
      wrap = {transform: `scaleX(${1 + (1 - p) * 2.2})`, transformOrigin: left ? 'left center' : 'center', opacity: cl(ramp(t, a, a + 0.25))};
      body = chars.map((_, i) => span(i, {}));
      break; }
    case 'unblur': { // ぼやけた文字が1文字ずつピントが合う
      body = chars.map((_, i) => { const p = out3(ramp(t, a + i * per, a + i * per + 0.5)); return span(i, {filter: `blur(${(1 - p) * 18}px)`, opacity: 0.15 + 0.85 * p}); });
      break; }
    case 'slot': { // スロットの絵柄のように下から回ってきて止まる
      body = <span style={{display: 'inline-block', overflow: 'hidden'}}>{chars.map((_, i) => { const p = backOut(ramp(t, a + i * per * 0.8, a + i * per * 0.8 + 0.5)); return span(i, {transform: `translateY(${(1 - p) * 140}%)`}); })}</span>;
      break; }
    case 'ink': { // 墨が紙ににじむように、1文字ずつ丸く広がって現れる
      body = chars.map((_, i) => { const p = out3(ramp(t, a + i * per, a + i * per + 0.55)); return span(i, {clipPath: `circle(${p * 75}% at 50% 55%)`}); });
      break; }
    case 'underline': { // 下線が引かれ、その線から言葉が立ち上がる
      const l = out3(ramp(t, a, a + 0.5));
      const p = out3(ramp(t, a + 0.35, a + 0.9));
      body = <span style={{position: 'relative', display: 'inline-block', paddingBottom: r.size * 0.12}}>
        <span style={{display: 'inline-block', transformOrigin: '50% 100%', transform: `scaleY(${0.2 + 0.8 * p})`, opacity: p}}>{chars.map((_, i) => span(i, {}))}</span>
        <span style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: `${l * 100}%`, background: `linear-gradient(90deg, ${KEY19}, ${KEY19B})`, borderRadius: 3}} />
      </span>;
      break; }
    case 'pop': { // 小さな丸い粒からふくらんで文字になる（順番はばらばら）
      body = chars.map((_, i) => { const d = rnd(i + idx * 13) * 0.45; const p = backOut(ramp(t, a + d, a + d + 0.4)); return span(i, {transform: `scale(${p})`, opacity: cl(p * 3)}); });
      break; }
    case 'curtain': { // 上下の黒い幕が開いて言葉が出る
      const p = out3(ramp(t, a, a + 0.75));
      body = <span style={{position: 'relative', display: 'inline-block'}}>
        {chars.map((_, i) => span(i, {}))}
        <span style={{position: 'absolute', left: -20, right: -20, top: '-10%', height: `${60 * (1 - p)}%`, background: '#030409'}} />
        <span style={{position: 'absolute', left: -20, right: -20, bottom: '-10%', height: `${60 * (1 - p)}%`, background: '#030409'}} />
        <span style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 2, background: KEY19B, opacity: (1 - p) * 0.9}} />
      </span>;
      break; }
  }
  return <div style={{...base, ...wrap, textAlign: left ? 'left' : 'center', opacity: t < a - 0.05 ? 0 : 1}}>{body}</div>;
};

/** 強調テロップ1枚。no＝動画全体での通し番号（演出と置き方を決める） */
export const Tel20: React.FC<{t: number; rows: Tel20Row[]; no: number; b: number; panel?: boolean}> = ({t, rows, no, b, panel}) => {
  const fx = FX20[no % FX20.length];
  const left = Math.floor(no / FX20.length) % 2 === 1;
  const a0 = Math.min(...rows.map((r) => r.at));
  if (t < a0 - 0.1 || t > b + 0.4) return null;
  const o = 1 - ramp(t, b, b + 0.35);
  const lift = ramp(t, b, b + 0.35) * -24;
  return (
    <AbsoluteFill style={{opacity: o, transform: `translateY(${lift}px)`, pointerEvents: 'none'}}>
      {panel && <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 48%, rgba(3,4,9,0.55), rgba(3,4,9,0))'}} />}
      <div style={{position: 'absolute', top: 0, bottom: 200, left: left ? 230 : 0, right: left ? 120 : 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: left ? 'flex-start' : 'center', gap: 10}}>
        {left && <div style={{position: 'absolute', left: -50, top: '50%', width: 8, height: 60 + rows.length * 90, transform: `translateY(-50%) scaleY(${out3(ramp(t, a0 - 0.1, a0 + 0.4))})`, background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, borderRadius: 4}} />}
        {rows.map((r, i) => <Row key={i} t={t} r={r} fx={fx} idx={no * 5 + i} left={left} />)}
      </div>
    </AbsoluteFill>
  );
};
