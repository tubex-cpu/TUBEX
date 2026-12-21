// 第5章 土台③「運動」で代謝とホルモンを巻き戻す（C5-00〜C5-28）
// 動きのきっかけは台本の行（L＝行の頭／E＝行の終わり）と、行の中の言葉の位置（K）から取る。秒は直接書かない。
// どの場面も2〜4秒ごとに何かが変わる。強調テロップ（Hit）は場面ごとに出し方を変える。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import tl5 from '../../../../episodes/rikutsu-029-body-science/video/part5_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {ChapterTitle, DataChart, HormoneBadge, Silhouette} from '../components/parts';
import {FemaleSil, LineFace} from '../components/face';
import {Label} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl5 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(5000 + n)];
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
// 場面の中の切り替え（at の前後0.3秒で 0→1）
const ph = (t: number, at: number) => lin(t, at - 0.3, at + 0.3);

// ───────── ローカル部品 ─────────

// 数字のカウントアップ（絶対秒。桁区切りのカンマ付き）
const Num: React.FC<{t: number; to: number; at: number; dur?: number; dec?: number; pre?: string; suf?: string; size?: number; color?: string}> = ({t, to, at, dur = 1.4, dec = 0, pre = '', suf = '', size = 120, color = C.white}) => {
  const v = to * ease(lin(t, at, at + dur));
  const s = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
  return (
    <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: size, color, fontVariantNumeric: 'tabular-nums', letterSpacing: -1, whiteSpace: 'nowrap'}}>
      {pre && <span style={{fontSize: size * 0.4, fontWeight: 700, marginRight: 8}}>{pre}</span>}
      {s}
      {suf && <span style={{fontSize: size * 0.42, fontWeight: 700, marginLeft: 8}}>{suf}</span>}
    </span>
  );
};

// 強調テロップ。mode で出し方を変える（章の中で同じ出し方を繰り返さない）
type HitMode = 'chars' | 'type' | 'wipe' | 'box' | 'zoom' | 'side' | 'stamp' | 'split' | 'flip' | 'focus' | 'track' | 'rise' | 'glow' | 'spread' | 'bar' | 'drop' | 'pop' | 'slash';
const Hit: React.FC<{t: number; at: number; until?: number; text: string; mode: HitMode; x?: number; y: number; w?: number; size?: number; color?: string; serif?: boolean}> = ({t, at, until, text, mode, x = 0, y, w = 1920, size = 80, color = C.white, serif}) => {
  const out = until !== undefined ? 1 - lin(t, until, until + 0.4) : 1;
  const u = lin(t, at, at + 0.7);
  const e = ease(u);
  const base: React.CSSProperties = {fontFamily: serif ? F.serif : F.sans, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: 'nowrap', lineHeight: 1.25, textShadow: '0 0 24px rgba(255,214,150,0.25)'};
  const chars = Array.from(text);
  let inner: React.ReactNode;
  if (mode === 'chars') {
    inner = <div style={base}>{chars.map((c, i) => { const k = ease(lin(t, at + i * 0.07, at + i * 0.07 + 0.35)); return <span key={i} style={{display: 'inline-block', opacity: k, transform: `translateY(${(1 - k) * -50}px)`}}>{c}</span>; })}</div>;
  } else if (mode === 'spread') {
    const n = chars.length;
    inner = <div style={base}>{chars.map((c, i) => { const k = ease(lin(t, at, at + 0.8)); return <span key={i} style={{display: 'inline-block', opacity: k, transform: `translateX(${(i - (n - 1) / 2) * 46 * (1 - k)}px)`}}>{c}</span>; })}</div>;
  } else if (mode === 'bar') {
    const b = ease(lin(t, at, at + 0.45));
    inner = (
      <div style={{position: 'relative', padding: '8px 36px'}}>
        <div style={{position: 'absolute', inset: 0, background: color, borderRadius: 8, transform: `scaleX(${b})`, transformOrigin: 'left center', opacity: 0.9}} />
        <div style={{...base, position: 'relative', color: C.white, opacity: lin(t, at + 0.25, at + 0.6)}}>{text}</div>
      </div>
    );
  } else if (mode === 'drop') {
    const s = lin(t, at, at + 0.7);
    inner = <div style={{...base, opacity: lin(t, at, at + 0.2), transform: `translateY(${-240 * Math.pow(1 - s, 2) + 26 * Math.sin(s * Math.PI) * (1 - s)}px)`}}>{text}</div>;
  } else if (mode === 'pop') {
    inner = <div style={base}>{chars.map((c, i) => { const k = lin(t, at + i * 0.06, at + i * 0.06 + 0.4); return <span key={i} style={{display: 'inline-block', opacity: k > 0 ? 1 : 0, transform: `scale(${ease(k) * (1 + 0.3 * Math.sin(k * Math.PI))})`}}>{c}</span>; })}</div>;
  } else if (mode === 'slash') {
    const X = e * 130;
    inner = <div style={{...base, clipPath: `polygon(0 0, ${X}% 0, ${X - 25}% 100%, 0 100%)`}}>{text}</div>;
  } else if (mode === 'type') {
    const n = chars.length;
    const shown = Math.min(n, Math.floor(lin(t, at, at + n * 0.06) * n + 0.001));
    const cur = shown < n ? 1 : 1 - lin(t, at + n * 0.06 + 0.3, at + n * 0.06 + 0.6);
    inner = <div style={{...base, opacity: lin(t, at, at + 0.1)}}>{chars.slice(0, shown).join('')}<span style={{display: 'inline-block', width: 6, height: size, marginLeft: 6, background: color, opacity: cur, verticalAlign: 'middle'}} /></div>;
  } else if (mode === 'wipe') {
    inner = <div style={{...base, position: 'relative', clipPath: `inset(0 ${(1 - e) * 100}% -20px 0)`}}>{text}<div style={{position: 'absolute', left: 0, bottom: -10, height: 6, width: '100%', background: color, boxShadow: `0 0 12px ${color}`}} /></div>;
  } else if (mode === 'box') {
    inner = (
      <div style={{...base, position: 'relative', padding: '14px 44px', opacity: lin(t, at, at + 0.4)}}>
        {text}
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <path d="M1 1H99V99H1Z" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, at + 0.2, at + 1.1)} stroke={color} strokeWidth={4} fill="none" vectorEffect="non-scaling-stroke" style={{filter: `drop-shadow(0 0 8px ${color})`}} />
        </svg>
      </div>
    );
  } else if (mode === 'zoom') {
    inner = <div style={{...base, opacity: u, transform: `scale(${2.4 - 1.4 * e})`}}>{text}</div>;
  } else if (mode === 'side') {
    inner = <div style={{...base, opacity: lin(t, at, at + 0.3), transform: `translateX(${(1 - e) * 700}px) skewX(${(1 - e) * -20}deg)`}}>{text}</div>;
  } else if (mode === 'stamp') {
    const s = lin(t, at, at + 0.35);
    inner = <div style={{...base, padding: '8px 40px', border: `6px solid ${color}`, borderRadius: 12, opacity: lin(t, at, at + 0.15), transform: `rotate(-6deg) scale(${1 + 1.1 * Math.pow(1 - s, 2)})`}}>{text}</div>;
  } else if (mode === 'split') {
    inner = (
      <div style={{position: 'relative'}}>
        <div style={{...base, clipPath: 'inset(0 0 50% 0)', transform: `translateY(${-(1 - e) * 90}px)`, opacity: u}}>{text}</div>
        <div style={{...base, position: 'absolute', inset: 0, clipPath: 'inset(50% 0 0 0)', transform: `translateY(${(1 - e) * 90}px)`, opacity: u}}>{text}</div>
      </div>
    );
  } else if (mode === 'flip') {
    inner = <div style={{...base, padding: '10px 44px', border: `2px solid ${color}`, borderRadius: 14, background: 'rgba(14,12,20,0.8)', opacity: lin(t, at, at + 0.2), transform: `perspective(900px) rotateX(${(1 - e) * 90}deg)`}}>{text}</div>;
  } else if (mode === 'focus') {
    inner = <div style={{...base, opacity: u, filter: `blur(${(1 - e) * 24}px)`, transform: `scale(${1.15 - 0.15 * e})`}}>{text}</div>;
  } else if (mode === 'track') {
    inner = <div style={{...base, opacity: u, letterSpacing: 4 + (1 - e) * 60}}>{text}</div>;
  } else if (mode === 'rise') {
    inner = <div style={{overflow: 'hidden', padding: '0 10px'}}><div style={{...base, transform: `translateY(${(1 - e) * 110}%)`}}>{text}</div></div>;
  } else {
    inner = <div style={{...base, opacity: u, color, textShadow: `0 0 ${50 * e}px ${color}`, filter: `brightness(${0.4 + 0.6 * e})`}}>{text}</div>;
  }
  return <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', justifyContent: 'center', opacity: out}}>{inner}</div>;
};

const Card: React.FC<{t: number; at: number; until?: number; x: number; y: number; w: number; h?: number; icon?: string; text: string; color?: string; cross?: number; size?: number}> = ({t, at, until, x, y, w, h = 220, icon, text, color = C.cyan, cross, size = 40}) => {
  const k = lin(t, at, at + 0.6) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `2px solid ${xk > 0 ? C.rose : color}`, borderRadius: 16, background: 'rgba(14,12,20,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
      {icon && <Icon name={icon} size={96} color={xk > 0 ? C.gray : color} draw={k} />}
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, textAlign: 'center', padding: '0 16px', lineHeight: 1.3}}>{text}</div>
      {cross !== undefined && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M12 12L88 88M88 12L12 88" stroke={C.rose} strokeWidth={2.2} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
};

// 吹き出し（x〜x+w の中央に置く）
const Bubble: React.FC<{t: number; at: number; until?: number; x?: number; w?: number; y: number; text: string; color?: string; size?: number}> = ({t, at, until, x = 0, w = 1920, y, text, color = C.rose, size = 38}) => {
  const k = lin(t, at, at + 0.5) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  return (
    <div style={{position: 'absolute', left: x, width: w, top: y, display: 'flex', justifyContent: 'center', opacity: k}}>
      <div style={{padding: '16px 34px', borderRadius: 34, border: `2px solid ${color}`, background: 'rgba(14,12,20,0.85)', fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, transform: `scale(${0.9 + 0.1 * k})`, whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

// 棒人間（線と光）。関節の位置を持つポーズを補間して動かす。足元が (x, y)
type Pt = [number, number];
type Pose = Record<'head' | 'neck' | 'mid' | 'hip' | 'shL' | 'shR' | 'elL' | 'elR' | 'haL' | 'haR' | 'hiL' | 'hiR' | 'knL' | 'knR' | 'ftL' | 'ftR', Pt>;
const mixP = (a: Pose, b: Pose, u: number): Pose => Object.fromEntries(Object.keys(a).map((k) => [k, [a[k as keyof Pose][0] + (b[k as keyof Pose][0] - a[k as keyof Pose][0]) * u, a[k as keyof Pose][1] + (b[k as keyof Pose][1] - a[k as keyof Pose][1]) * u]])) as Pose;
// 横向き（右向き）のポーズ：左右の肩・腰は同じ点
const side = (q: {head: Pt; neck: Pt; mid: Pt; hip: Pt; el: Pt; ha: Pt; kn: Pt; ft: Pt; el2?: Pt; ha2?: Pt; kn2?: Pt; ft2?: Pt}): Pose => ({
  head: q.head, neck: q.neck, mid: q.mid, hip: q.hip, shL: q.neck, shR: q.neck, elL: q.el, haL: q.ha, elR: q.el2 ?? q.el, haR: q.ha2 ?? q.ha,
  hiL: q.hip, hiR: q.hip, knL: q.kn, ftL: q.ft, knR: q.kn2 ?? q.kn, ftR: q.ft2 ?? q.ft,
});
const STAND = side({head: [0, -372], neck: [0, -330], mid: [0, -260], hip: [0, -190], el: [8, -255], ha: [14, -182], el2: [-6, -255], ha2: [-10, -182], kn: [4, -95], ft: [2, 0], kn2: [-3, -95], ft2: [-6, 0]});
const SQUAT = side({head: [40, -282], neck: [22, -246], mid: [-26, -186], hip: [-72, -120], el: [92, -236], ha: [162, -238], el2: [88, -232], ha2: [158, -234], kn: [52, -122], ft: [10, 0], kn2: [46, -118], ft2: [4, 0]});
const HUNCH = side({head: [64, -318], neck: [32, -298], mid: [-16, -250], hip: [0, -188], el: [42, -232], ha: [50, -165], el2: [30, -232], ha2: [36, -165], kn: [8, -95], ft: [2, 0], kn2: [0, -95], ft2: [-6, 0]});
const PUSH_UP = side({head: [176, -98], neck: [130, -88], mid: [60, -72], hip: [-10, -58], el: [132, -46], ha: [132, 0], el2: [126, -44], ha2: [126, 0], kn: [-112, -32], ft: [-222, -6]});
const PUSH_DN = side({head: [180, -50], neck: [134, -42], mid: [62, -34], hip: [-10, -26], el: [96, -40], ha: [132, 0], el2: [90, -38], ha2: [126, 0], kn: [-112, -16], ft: [-222, -6]});
const SIT = side({head: [12, -282], neck: [6, -242], mid: [-2, -172], hip: [-8, -104], el: [26, -174], ha: [72, -118], el2: [20, -172], ha2: [66, -116], kn: [84, -104], ft: [84, 0], kn2: [78, -102], ft2: [76, 0]});
// 壁を背にした立ち姿（頭が前に出た状態と、正しい状態）
const WALL_HEAD_FWD = side({head: [40, -360], neck: [16, -326], mid: [-4, -258], hip: [0, -190], el: [10, -255], ha: [16, -182], kn: [4, -95], ft: [2, 0]});
// 正面向き（腕の上げ下げ。背中側から見たタオルの種目にも使う）
const FRONT = (arm: {elL: Pt; haL: Pt}): Pose => ({
  head: [0, -372], neck: [0, -330], mid: [0, -260], hip: [0, -190], shL: [-62, -320], shR: [62, -320],
  elL: arm.elL, haL: arm.haL, elR: [-arm.elL[0], arm.elL[1]], haR: [-arm.haL[0], arm.haL[1]],
  hiL: [-28, -190], hiR: [28, -190], knL: [-34, -95], knR: [34, -95], ftL: [-40, 0], ftR: [40, 0],
});
const FRONT_DOWN = FRONT({elL: [-74, -250], haL: [-80, -180]});
const ARMS_UP = FRONT({elL: [-112, -404], haL: [-100, -486]});
const ARMS_BACK = FRONT({elL: [-136, -300], haL: [-94, -350]});

const legAt = (hip: Pt, a: number, bend: number): [Pt, Pt] => {
  const kn: Pt = [hip[0] + 95 * Math.sin(a), hip[1] + 95 * Math.cos(a)];
  const b = a - bend;
  return [kn, [kn[0] + 95 * Math.sin(b), kn[1] + 95 * Math.cos(b)]];
};
// 走る・歩く（amp：振りの大きさ、lean：前傾）
const gait = (phase: number, amp: number, lean: number): Pose => {
  const hip: Pt = [0, -190 + 5 * Math.abs(Math.sin(phase))];
  const [k1, f1] = legAt(hip, amp * Math.sin(phase), 0.15 + amp * 1.2 * Math.max(0, Math.sin(phase + 1.6)));
  const [k2, f2] = legAt(hip, amp * Math.sin(phase + Math.PI), 0.15 + amp * 1.2 * Math.max(0, Math.sin(phase + Math.PI + 1.6)));
  const sh: Pt = [lean, -330 + hip[1] + 190];
  const arm = (c: number): [Pt, Pt] => {
    const el: Pt = [sh[0] + 70 * Math.sin(c), sh[1] + 70 * Math.cos(c)];
    const fa = c + (amp > 0.4 ? 1.3 : 0.3);
    return [el, [el[0] + 65 * Math.sin(fa), el[1] + 65 * Math.cos(fa)]];
  };
  const [e1, h1] = arm(-amp * Math.sin(phase));
  const [e2, h2] = arm(amp * Math.sin(phase));
  return side({head: [lean + 6, sh[1] - 42], neck: sh, mid: [lean / 2, sh[1] + 70], hip, el: e1, ha: h1, el2: e2, ha2: h2, kn: k1, ft: f1, kn2: k2, ft2: f2});
};
// もも上げ
const kneeUp = (phase: number): Pose => {
  const hip: Pt = [0, -190];
  const a1 = 1.45 * Math.max(0, Math.sin(phase));
  const a2 = 1.45 * Math.max(0, -Math.sin(phase));
  const [k1, f1] = legAt(hip, a1, a1);
  const [k2, f2] = legAt(hip, a2, a2);
  return side({head: [4, -372], neck: [0, -330], mid: [0, -260], hip, el: [-30, -270], ha: [10, -230], el2: [30, -268], ha2: [50, -300], kn: k1, ft: f1, kn2: k2, ft2: f2});
};

const pt = (p: Pt) => `${p[0]} ${p[1]}`;
const Fig: React.FC<{pose: Pose; x: number; y: number; s?: number; color?: string; glow?: number; hl?: ('back' | 'thigh' | 'arm' | 'neck')[]; hlColor?: string; opacity?: number; flip?: boolean; draw?: number}> = ({pose: p, x, y, s = 1, color = C.cyan, glow = 0.5, hl = [], hlColor = C.rose, opacity = 1, flip, draw = 1}) => {
  const ctrl: Pt = [2 * p.mid[0] - (p.neck[0] + p.hip[0]) / 2, 2 * p.mid[1] - (p.neck[1] + p.hip[1]) / 2];
  const st = (c: string, w = 7) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw, style: {filter: `drop-shadow(0 0 ${10 * glow}px ${c})`}});
  const has = (k: string) => hl.includes(k as never);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={opacity}>
      <path d={`M${pt(p.hiL)}L${pt(p.knL)}L${pt(p.ftL)}M${pt(p.hiR)}L${pt(p.knR)}L${pt(p.ftR)}`} {...st(color)} />
      {has('thigh') && <path d={`M${pt(p.hiL)}L${pt(p.knL)}M${pt(p.hiR)}L${pt(p.knR)}`} {...st(hlColor, 14)} />}
      <path d={`M${pt(p.neck)}Q${pt(ctrl)} ${pt(p.hip)}M${pt(p.hiL)}L${pt(p.hiR)}M${pt(p.shL)}L${pt(p.shR)}`} {...st(has('back') ? hlColor : color, has('back') ? 11 : 7)} />
      <path d={`M${pt(p.shL)}L${pt(p.elL)}L${pt(p.haL)}M${pt(p.shR)}L${pt(p.elR)}L${pt(p.haR)}`} {...st(has('arm') ? hlColor : color)} />
      <path d={`M${pt(p.neck)}L${pt([(p.neck[0] * 2 + p.head[0]) / 3, (p.neck[1] * 2 + p.head[1]) / 3 + 8])}`} {...st(has('neck') ? hlColor : color)} />
      <circle cx={p.head[0]} cy={p.head[1]} r={30} fill={C.bg0} stroke={color} strokeWidth={7} opacity={draw} style={{filter: `drop-shadow(0 0 ${10 * glow}px ${color})`}} />
    </g>
  );
};

// 4つの理由の進み具合（上の中央）
const ReasonTrack: React.FC<{t: number; at: number; active: number}> = ({t, at, active}) => (
  <div style={{position: 'absolute', left: 0, width: 1920, top: 96, display: 'flex', justifyContent: 'center', gap: 18, opacity: lin(t, at, at + 0.5)}}>
    {[1, 2, 3, 4].map((n) => (
      <div key={n} style={{width: 120, height: 44, borderRadius: 22, border: `2px solid ${n === active ? C.key : n < active ? C.cyan : C.line}`, background: n === active ? 'rgba(255,122,46,0.18)' : 'rgba(14,12,20,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 24, color: n === active ? C.white : C.gray, letterSpacing: 2}}>
        理由 {n}
      </div>
    ))}
  </div>
);

// ───────── 場面 ─────────

// C5-00 章の見出し
export const C5Title: React.FC<P> = ({o}) => {
  const t = useT(o);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 0.04 * lin(t, 0, 5.6)})`}}>
      <ChapterTitle no="CHAPTER 05" title={'土台③「運動」で代謝とホルモンを巻き戻す'} at={0.4} />
    </AbsoluteFill>
  );
};

// C5-01 睡眠・食事の次の、3つ目の土台＝運動。「健康なおじさん」か「現役の男」かの分かれ道
export const C5Third: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(2));
  const sy = 560 + 100 * ease(pB);
  const drop = ease(lin(t, K(2, '運動'), K(2, '運動') + 0.5));
  const calm = lin(t, K(1, '鎮まります'), K(1, '鎮まります') + 1.2);
  const stones: [string, number][] = [['睡眠', K(1, '睡眠')], ['食事', K(1, '食事')]];
  return (
    <AbsoluteFill>
      <Label t={t} at={L(1)} until={L(2) - 0.3} y={150} size={44} color={C.gray}>睡眠と食事を整えれば</Label>
      <Label t={t} at={K(1, '炎症')} until={L(2) - 0.3} y={220} size={62} serif>体内の炎症は確実に鎮まる</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - pB}}>
        {[600, 760, 920, 1080, 1240, 1320].map((x, i) => {
          const f = 0.75 + 0.25 * Math.sin(t * 7 + i);
          return <circle key={i} cx={x} cy={470 + (i % 2) * 20} r={(16 + (i % 3) * 5) * f * (1 - calm)} fill={C.rose} opacity={0.8 * lin(t, L(1) + i * 0.15, L(1) + i * 0.15 + 0.4)} style={{filter: `drop-shadow(0 0 16px ${C.rose})`}} />;
        })}
      </svg>
      {stones.map(([w, at], i) => {
        const k = lin(t, at, at + 0.5);
        const ck = lin(t, at + 0.4, at + 0.9);
        return (
          <div key={w} style={{position: 'absolute', left: 330 + i * 440, top: sy, width: 380, height: 140, borderRadius: 14, border: `3px solid ${C.cyan}`, background: 'rgba(255,217,138,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
            <svg width={56} height={56}><path d="M8 30l14 14 26-30" fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>
            <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 60, color: C.white}}>{w}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 1210, top: sy, width: 380, height: 140, borderRadius: 14, border: `3px dashed ${C.gray}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pB * (1 - drop), fontFamily: F.serif, fontWeight: 900, fontSize: 60, color: C.gray}}>？</div>
      <div style={{position: 'absolute', left: 1210, top: sy - 320 * (1 - drop), width: 380, height: 140, borderRadius: 14, border: `4px solid ${C.key}`, background: 'rgba(255,122,46,0.16)', boxShadow: `0 0 ${50 * drop}px rgba(255,122,46,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: drop, fontFamily: F.serif, fontWeight: 900, fontSize: 64, color: C.white}}>運動</div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d={`M960 ${sy}L${960 - 410 * lin(t, K(2, 'ただ健康'), K(2, 'ただ健康') + 0.8)} ${sy - 260 * lin(t, K(2, 'ただ健康'), K(2, 'ただ健康') + 0.8)}`} stroke={C.gray} strokeWidth={4} fill="none" />
          <path d={`M960 ${sy}L${960 + 410 * lin(t, K(2, '女性が本能'), K(2, '女性が本能') + 0.8)} ${sy - 260 * lin(t, K(2, '女性が本能'), K(2, '女性が本能') + 0.8)}`} stroke={C.rose} strokeWidth={5} fill="none" style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
          <circle cx={960} cy={sy} r={10} fill={C.white} />
        </svg>
        <Card t={t} at={K(2, 'ただ健康') + 0.4} x={200} y={250} w={700} h={150} text="ただ健康なおじさん" color={C.gray} size={46} />
        <Card t={t} at={K(2, '女性が本能') + 0.4} x={1020} y={250} w={700} h={150} text="女性が本能で惹かれる現役の男" color={C.rose} size={42} />
        <Label t={t} at={K(2, '3つ目')} x={1210} w={380} y={sy - 66} size={36} color={C.key}>3つ目の土台</Label>
      </div>
    </AbsoluteFill>
  );
};

// C5-02 「毎日ジムなんて無理」→ 毎日1時間走る必要はない。間違ったハードな運動は男を老けさせる
export const C5NoRun: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(4));
  const arc = lin(t, L(4) + 0.2, K(4, '必要は'));
  const a = arc * Math.PI * 2;
  const xk = lin(t, K(4, '必要は'), K(4, '必要は') + 0.5);
  const pC = lin(t, L(5) - 0.2, L(5) + 0.4);
  const droop = lin(t, K(5, 'ハードな'), E(5));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Bubble t={t} at={L(3)} y={170} text="忙しくて毎日ジムなんて行けない" color={C.gray} size={44} />
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', transform: `rotate(${Math.sin(t * 2) * 4}deg)`}}><Icon name="dumbbell" size={330} color={C.gray} draw={lin(t, L(3) + 0.3, L(3) + 1.5)} /></div>
        <Label t={t} at={K(3, '知ってほしい')} y={640} size={50} color={C.cyan}>そんな人にこそ知ってほしい事実</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <circle cx={560} cy={400} r={170} fill="none" stroke={C.line} strokeWidth={14} />
          <path d={`M560 230A170 170 0 ${a > Math.PI ? 1 : 0} 1 ${560 + 170 * Math.sin(Math.min(a, 6.28))} ${400 - 170 * Math.cos(Math.min(a, 6.28))}`} fill="none" stroke={C.cyan} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
          <path d="M420 260L700 540M700 260L420 540" stroke={C.rose} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
        </svg>
        <div style={{position: 'absolute', left: 470, top: 310, width: 180, transform: `translateY(${Math.abs(Math.sin(t * 6)) * -8}px)`}}><Icon name="run" size={180} color={C.white} draw={1} /></div>
        <Label t={t} at={L(4)} x={160} w={800} y={600} size={44} color={C.white}>毎日1時間走る</Label>
        <Label t={t} at={K(4, '必要は')} x={160} w={800} y={670} size={50} color={C.rose}>必要はない</Label>
        <div style={{position: 'absolute', inset: 0, opacity: pC}}>
          <Label t={t} at={L(5)} x={1000} w={760} y={130} size={36} color={C.gray}>やり方を間違えたハードな運動</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <LineFace t={t} x={1190} y={200} scale={0.92} droop={droop} color={droop > 0.6 ? C.rose : C.cyan} draw={lin(t, L(5), L(5) + 1.2)} />
          </svg>
          <Hit t={t} at={K(5, '一気に')} mode="chars" text="一気に老けさせる" x={1000} w={760} y={720} size={66} color={C.rose} serif />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C5-03 握力が弱い人ほど、体の中身の老化スピードが早い（アメリカの大学・中高年1,200人以上）
export const C5Grip: React.FC<P> = ({o}) => {
  const t = useT(o);
  const weak = ease(lin(t, K(6, '握力が弱い'), K(6, '握力が弱い') + 1.4));
  const ang = (55 - 110 * weak) * (Math.PI / 180);
  const fast = K(6, '老化スピード');
  const real = 0.42 * lin(t, K(6, '体の中身') , E(6));
  const inner = 0.42 * lin(t, K(6, '体の中身'), E(6)) + 0.5 * ease(lin(t, fast, fast + 2));
  return (
    <AbsoluteFill>
      <Label t={t} at={L(6)} y={105} size={38} color={C.gray}>アメリカの大学｜中高年の「握力」と「体の中身の年齢」</Label>
      <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', opacity: lin(t, K(6, '1,200'), K(6, '1,200') + 0.3)}}>
        <Num t={t} to={1200} at={K(6, '1,200')} dur={1.3} suf="人以上" size={96} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(6, '握力'), K(6, '握力') + 0.5)}}>
        <path d="M260 620A220 220 0 0 1 700 620" fill="none" stroke={C.line} strokeWidth={22} />
        <path d="M260 620A220 220 0 0 1 345 446" fill="none" stroke={C.rose} strokeWidth={22} opacity={0.7} />
        <path d="M615 446A220 220 0 0 1 700 620" fill="none" stroke={C.cyan} strokeWidth={22} opacity={0.7} />
        {Array.from({length: 11}, (_, i) => {
          const q = (-90 + i * 18) * (Math.PI / 180);
          return <line key={i} x1={480 + 186 * Math.sin(q)} y1={620 - 186 * Math.cos(q)} x2={480 + 166 * Math.sin(q)} y2={620 - 166 * Math.cos(q)} stroke={C.gray} strokeWidth={3} />;
        })}
        <line x1={480} y1={620} x2={480 + 170 * Math.sin(ang)} y2={620 - 170 * Math.cos(ang)} stroke={weak > 0.5 ? C.rose : C.white} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${weak > 0.5 ? C.rose : C.white})`}} />
        <circle cx={480} cy={620} r={16} fill={C.white} />
        <text x={250} y={680} textAnchor="middle" fill={C.rose} fontFamily={F.sans} fontWeight={700} fontSize={32}>弱</text>
        <text x={710} y={680} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={700} fontSize={32}>強</text>
        <text x={480} y={700} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={44}>握力</text>
      </svg>
      {[['実年齢', real, C.gray, 380], ['体の中身の年齢', inner, C.rose, 520]].map(([lb, v, col, y]) => (
        <div key={lb as string} style={{position: 'absolute', left: 900, top: y as number, width: 860, opacity: lin(t, K(6, '体の中身'), K(6, '体の中身') + 0.5)}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, marginBottom: 10}}>{lb as string}</div>
          <div style={{height: 34, borderRadius: 17, background: 'rgba(243,236,224,0.08)', border: `1px solid ${C.line}`}}>
            <div style={{width: `${(v as number) * 100}%`, height: '100%', borderRadius: 17, background: col as string, boxShadow: `0 0 16px ${col as string}`}} />
          </div>
        </div>
      ))}
      <Hit t={t} at={K(6, 'はるかに') - 0.3} mode="wipe" text="老化スピードがはるかに早い" x={900} w={860} y={680} size={52} color={C.rose} />
    </AbsoluteFill>
  );
};

// C5-04 筋肉の量が同じなら基礎代謝は20〜60歳でほとんど落ちない（約6,400人）→ 太るのは筋肉が減ったから
export const C5Metab: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(8));
  const u = ease(lin(t, K(7, '20歳'), K(7, '60歳') + 0.8));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(7) + 0.3, L(7) + 0.9)}}>
          <line x1={240} y1={660} x2={1280} y2={660} stroke={C.gray} strokeWidth={2} />
          <line x1={240} y1={240} x2={240} y2={660} stroke={C.gray} strokeWidth={2} />
          {[20, 30, 40, 50, 60].map((a, i) => (
            <g key={a} opacity={lin(t, K(7, '20歳') + i * 0.3, K(7, '20歳') + i * 0.3 + 0.3)}>
              <line x1={290 + 240 * i} y1={655} x2={290 + 240 * i} y2={670} stroke={C.gray} strokeWidth={2} />
              <text x={290 + 240 * i} y={712} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>{a}歳</text>
            </g>
          ))}
          <text x={256} y={232} fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>基礎代謝</text>
          <line x1={290} y1={390} x2={290 + 960 * u} y2={390} stroke={C.cyan} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.cyan})`}} />
          <circle cx={290 + 960 * u} cy={390} r={14} fill={C.cyan} />
        </svg>
        <Label t={t} at={K(7, '筋肉の量')} x={240} w={1040} y={290} size={40} color={C.cyan}>筋肉の量が同じなら</Label>
        <Label t={t} at={K(7, 'ほとんど')} x={240} w={1040} y={440} size={54} color={C.white} serif>ほとんど落ちない</Label>
        <div style={{position: 'absolute', left: 1340, top: 300, width: 480, textAlign: 'center', opacity: lin(t, K(7, '約6,400'), K(7, '約6,400') + 0.3)}}>
          <Num t={t} to={6400} at={K(7, '約6,400')} dur={1.5} pre="約" suf="人" size={110} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.gray, marginTop: 10}}>を調べた研究</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(8)} y={180} size={46} color={C.gray}>40代・50代で太りやすくなるのは</Label>
        <Card t={t} at={K(8, '年のせい')} x={280} y={320} w={560} h={220} text="年のせい" size={66} cross={K(8, 'ではなく') + 0.2} />
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(8, 'ではなく'), K(8, 'ではなく') + 0.4)}}>
          <path d="M880 430H990M960 400L990 430L960 460" fill="none" stroke={C.gray} strokeWidth={5} strokeLinecap="round" />
        </svg>
        <Hit t={t} at={K(8, 'ただ筋肉')} mode="box" text="筋肉が減ったから" x={1010} w={760} y={372} size={66} color={C.rose} />
      </div>
    </AbsoluteFill>
  );
};

// C5-05 真面目な男性がハマる罠：毎朝のジョギングや1万歩だけで痩せようとする（歩くこと自体は気分転換に最高）
export const C5Trap: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(10));
  const walk = lin(t, L(11) - 0.3, L(11) + 0.6);
  const run = gait(t * 9, 0.62, 14);
  const wk = gait(t * 4.5, 0.32, 4);
  const pose = mixP(run, wk, walk);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(9)} y={250} size={46} color={C.gray}>多くの真面目な男性がハマる</Label>
        <Hit t={t} at={K(9, '罠')} mode="zoom" text="罠" y={330} size={240} color={C.rose} serif />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <div style={{position: 'absolute', left: 260, top: 190, width: 320, height: 600, borderRadius: 44, border: `3px solid ${C.cyan}`, background: 'rgba(14,12,20,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 70, opacity: lin(t, K(10, '1万歩') - 0.6, K(10, '1万歩'))}}>
          <div style={{width: 70, height: 8, borderRadius: 4, background: C.line, position: 'absolute', top: 24}} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray}}>今日の歩数</div>
          <div style={{marginTop: 60}}><Num t={t} to={10000} at={K(10, '1万歩')} dur={2.2} size={76} color={C.white} /></div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.cyan, marginTop: 6}}>歩</div>
          <svg width={200} height={200} style={{marginTop: 40}}>
            <circle cx={100} cy={100} r={80} fill="none" stroke={C.line} strokeWidth={12} />
            <circle cx={100} cy={100} r={80} fill="none" stroke={C.cyan} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(lin(t, K(10, '1万歩'), K(10, '1万歩') + 2.2))} transform="rotate(-90 100 100)" />
          </svg>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 8}, (_, i) => {
            const x = 760 + ((i * 140 - t * (walk > 0.5 ? 120 : 320)) % 1120 + 1120) % 1120;
            return <line key={i} x1={x} y1={660} x2={x + 70} y2={660} stroke={C.gray} strokeWidth={3} opacity={0.6} />;
          })}
          <Fig pose={pose} x={1290} y={650} s={1.05} color={walk > 0.5 ? C.cyan : C.white} draw={lin(t, L(10), L(10) + 0.8)} />
        </svg>
        <Label t={t} at={K(10, '毎朝のジョギング')} x={760} w={1060} y={150} size={44} color={C.white}>毎朝のジョギング・1万歩ウォーキング</Label>
        <Hit t={t} at={K(10, 'だけで')} until={L(11) - 0.3} mode="rise" text="だけで痩せようとする" x={760} w={1060} y={700} size={56} color={C.rose} />
        <div style={{position: 'absolute', left: 760, width: 1060, top: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: lin(t, K(11, '軽く歩く'), K(11, '軽く歩く') + 0.5)}}>
          <svg width={60} height={60}><path d="M8 32l16 16 30-36" fill="none" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(11, '最高'), K(11, '最高') + 0.5)} /></svg>
          <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.white, whiteSpace: 'nowrap'}}>軽く歩くこと自体は<span style={{color: C.cyan}}>気分転換に最高</span></span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C5-06 「お腹を凹ませて若返る」目的で長時間の有酸素運動ばかり → 逆効果。体は重たい筋肉を分解し始める
export const C5Backfire: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(13));
  const ut = lin(t, K(12, '逆効果') - 0.6, K(12, '逆効果') + 0.6);
  const s = 540 / 560;
  const muscles: [number, number, number, number][] = [[-56, 250, 40, 30], [56, 250, 40, 30], [-158, 360, 26, 52], [158, 360, 26, 52], [-182, 470, 22, 44], [182, 470, 22, 44]];
  const m0 = K(13, '重たい筋肉');
  const fill = lin(t, m0 + 0.4, E(13));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Card t={t} at={L(12) + 0.3} x={180} y={330} w={500} h={240} icon="scale" text="お腹を凹ませて若返る" size={36} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d="M690 450H760M740 430L760 450L740 470" fill="none" stroke={C.gray} strokeWidth={4} opacity={lin(t, K(12, '長時間'), K(12, '長時間') + 0.4)} />
          <path d="M1020 330C1020 220 430 220 430 320" fill="none" stroke={C.rose} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ut} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
          <path d="M410 300L430 326L452 302" fill="none" stroke={C.rose} strokeWidth={6} strokeLinecap="round" opacity={ut > 0.95 ? 1 : 0} />
        </svg>
        <Card t={t} at={K(12, '長時間')} x={770} y={330} w={500} h={240} icon="clock" text="長時間の有酸素運動ばかり" size={34} color={C.rose} />
        <Hit t={t} at={K(12, '逆効果')} mode="side" text="逆効果" x={1290} w={540} y={380} size={120} color={C.rose} serif />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(13)} y={120} size={40} color={C.gray}>長い時間走り続けると、体はエネルギーを節約しようとして</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Silhouette x={700} y={220} h={540} color={C.cyan} glow={0.4} draw={lin(t, L(13), L(13) + 1)} />
          {muscles.map(([mx, my, rx, ry], i) => {
            const at = m0 + i * 0.35;
            const gone = lin(t, at, at + 0.6);
            const cx = 700 + mx * s, cy = 220 + my * s;
            return (
              <g key={i}>
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.roseSoft} stroke={C.rose} strokeWidth={3} opacity={lin(t, L(13) + 0.6, L(13) + 1.2) * (1 - gone)} />
                {[0, 1, 2].map((j) => {
                  const u = lin(t, at + j * 0.12, at + j * 0.12 + 1.1);
                  return <circle key={j} cx={cx + (1420 - cx) * ease(u)} cy={cy + (470 - cy) * ease(u) - Math.sin(u * Math.PI) * 80} r={7} fill={C.rose} opacity={u > 0 && u < 1 ? 0.9 : 0} />;
                })}
              </g>
            );
          })}
          <g opacity={lin(t, K(13, '節約'), K(13, '節約') + 0.5)}>
            <rect x={1340} y={400} width={180} height={140} rx={14} fill="none" stroke={C.cyan} strokeWidth={5} />
            <rect x={1520} y={445} width={18} height={50} rx={4} fill={C.cyan} />
            <rect x={1352} y={412} width={156 * fill} height={116} rx={8} fill={C.cyan} opacity={0.5} />
          </g>
        </svg>
        <Label t={t} at={K(13, '節約')} x={1180} w={520} y={570} size={36} color={C.cyan}>エネルギーの節約</Label>
        <Label t={t} at={K(13, '分解')} y={790} size={48} color={C.rose}>重たい筋肉を分解し始める</Label>
      </div>
    </AbsoluteFill>
  );
};

// C5-07 長時間の運動はコルチゾールと活性酸素を大量に出し、顔のコラーゲンを壊す → マラソンランナーの老け顔
export const C5Cortisol: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(15));
  const br = K(14, 'コラーゲン');
  const rows = 6, cols = 8;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(14)} y={110} size={40} color={C.gray}>しかも長時間の運動は</Label>
        <HormoneBadge name="コルチゾール" at={K(14, 'ストレスホルモン') - o} x={160} y={250} />
        <div style={{position: 'absolute', left: 160, top: 400, display: 'flex', alignItems: 'center', gap: 18, opacity: lin(t, K(14, '活性酸素'), K(14, '活性酸素') + 0.5)}}>
          <svg width={80} height={80} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}}><path d="M40 4L48 30L76 32L54 48L62 76L40 60L18 76L26 48L4 32L32 30Z" fill="none" stroke={C.rose} strokeWidth={4} transform={`rotate(${t * 40} 40 40)`} /></svg>
          <div>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.rose}}>活性酸素</div>
            <div style={{fontFamily: F.sans, fontSize: 26, color: C.gray}}>大量に発生</div>
          </div>
        </div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 10}, (_, i) => {
            const u = ((t - K(14, '活性酸素')) * 0.6 + i / 10) % 1;
            const on = t > K(14, '活性酸素') ? 1 : 0;
            return <circle key={i} cx={560 + 380 * u} cy={300 + (i % 5) * 70 + Math.sin(u * 6 + i) * 20} r={7} fill={C.rose} opacity={on * (1 - u) * 0.9} />;
          })}
          {Array.from({length: rows}, (_, r) => Array.from({length: cols - 1}, (_, c) => {
            const x1 = 960 + c * 110, y1 = 230 + r * 76 + (c % 2) * 14;
            const x2 = x1 + 110, y2 = 230 + r * 76 + ((c + 1) % 2) * 14;
            const at = br + ((r * 5 + c * 3) % 11) * 0.18;
            const b = lin(t, at, at + 0.4);
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            return (
              <g key={`${r}-${c}`} opacity={lin(t, L(14) + 0.2 + r * 0.1, L(14) + 0.6 + r * 0.1)}>
                <line x1={x1} y1={y1} x2={mx - 8 * b} y2={my + 10 * b} stroke={b > 0 ? C.rose : C.cyan} strokeWidth={4} opacity={1 - 0.5 * b} />
                <line x1={mx + 8 * b} y1={my - 10 * b} x2={x2} y2={y2} stroke={b > 0 ? C.rose : C.cyan} strokeWidth={4} opacity={1 - 0.5 * b} />
              </g>
            );
          }))}
        </svg>
        <Label t={t} at={L(14) + 0.6} x={960} w={770} y={180} size={30} color={C.gray}>顔のコラーゲン</Label>
        <Label t={t} at={br} x={900} w={900} y={700} size={50} color={C.rose}>顔のコラーゲンを壊す</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <div style={{position: 'absolute', left: 260, top: 280, width: 300, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 6)) * -10}px)`}}><Icon name="run" size={260} color={C.cyan} draw={lin(t, L(15), L(15) + 1)} /></div>
        <Label t={t} at={L(15)} x={160} w={500} y={580} size={42} color={C.white}>マラソンランナー</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <LineFace t={t} x={860} y={170} scale={0.92} droop={0.25 + 0.75 * lin(t, L(15), E(15))} color={C.cyan} />
          <path d="M935 470l14-16 10 18 12-18 10 18 12-16M1143 470l14-16 10 18 12-18 10 18 12-16M972 280l12 10 12-10 12 10" fill="none" stroke={C.rose} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(15, 'ゴツゴツ'), K(15, 'ゴツゴツ') + 0.8)} style={{filter: `drop-shadow(0 0 6px ${C.rose})`}} />
        </svg>
        <Label t={t} at={K(15, '実年齢')} x={1300} w={540} y={330} size={42} color={C.gray}>実年齢より顔がゴツゴツと</Label>
        <Label t={t} at={K(15, '老けて')} x={1300} w={540} y={410} size={64} color={C.rose} serif>老けて見える</Label>
      </div>
    </AbsoluteFill>
  );
};

// C5-08 減量番組の出演者を6年追跡：14人中13人がリバウンド、基礎代謝はおにぎり3個分落ちたまま → 一番コスパが悪い
export const C5Loser: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(17));
  const s1 = ease(lin(t, K(16, '極端な'), K(16, '一気に痩せた') + 0.8));
  const s2 = ease(lin(t, K(16, 'リバウンド') - 0.8, K(16, 'リバウンド') + 1));
  const ax = 220, ay = 250;
  const p0: Pt = [ax, ay + 20], p1: Pt = [ax + 200, ay + 250], p2: Pt = [ax + 640, ay + 50];
  const e1: Pt = [p0[0] + (p1[0] - p0[0]) * s1, p0[1] + (p1[1] - p0[1]) * s1];
  const e2: Pt = [p1[0] + (p2[0] - p1[0]) * s2, p1[1] + (p2[1] - p1[1]) * s2];
  const r13 = K(16, '13人');
  const oni = K(16, 'おにぎり');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.9 * pB}}>
        <Label t={t} at={L(16)} y={100} size={38} color={C.gray}>アメリカの減量番組の出演者を<span style={{color: C.white}}>6年</span>追跡</Label>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(16) + 0.4, L(16) + 1)}}>
          <line x1={ax - 20} y1={ay + 300} x2={ax + 680} y2={ay + 300} stroke={C.gray} strokeWidth={2} />
          <line x1={ax - 20} y1={ay - 20} x2={ax - 20} y2={ay + 300} stroke={C.gray} strokeWidth={2} />
          <text x={ax - 4} y={ay - 30} fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={28}>体重</text>
          <text x={ax + 640} y={ay + 344} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={30} opacity={s2}>6年後</text>
          <path d={`M${pt(p0)}L${pt(e1)}`} fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />
          {s2 > 0 && <path d={`M${pt(p1)}L${pt(e2)}`} fill="none" stroke={C.rose} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${C.rose})`}} />}
          <circle cx={(s2 > 0 ? e2 : e1)[0]} cy={(s2 > 0 ? e2 : e1)[1]} r={10} fill={s2 > 0 ? C.rose : C.cyan} />
          <text x={p1[0]} y={p1[1] + 40} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={700} fontSize={28} opacity={s1}>一気に痩せた</text>
          <text x={p2[0] - 40} y={p2[1] - 22} textAnchor="middle" fill={C.rose} fontFamily={F.sans} fontWeight={900} fontSize={32} opacity={s2}>リバウンド</text>
          {Array.from({length: 14}, (_, i) => {
            const cx = 1010 + (i % 7) * 112, cy = 250 + Math.floor(i / 7) * 150;
            const hit = i !== 6 ? lin(t, r13 + i * 0.1, r13 + i * 0.1 + 0.3) : 0;
            const col = hit > 0.5 ? C.rose : C.cyan;
            return (
              <g key={i} opacity={lin(t, K(16, '14人') - 0.6 + i * 0.04, K(16, '14人') - 0.3 + i * 0.04)}>
                <circle cx={cx} cy={cy} r={18} fill="none" stroke={col} strokeWidth={4} />
                <path d={`M${cx - 30} ${cy + 80}Q${cx - 30} ${cy + 28} ${cx} ${cy + 28}Q${cx + 30} ${cy + 28} ${cx + 30} ${cy + 80}`} fill="none" stroke={col} strokeWidth={4} style={{filter: hit > 0.5 ? `drop-shadow(0 0 8px ${C.rose})` : undefined}} />
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', left: 980, width: 800, top: 500, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white, opacity: lin(t, K(16, '14人'), K(16, '14人') + 0.4)}}>
          14人中 <Num t={t} to={13} at={r13} dur={1.2} suf="人" size={72} color={C.rose} /> がリバウンド
        </div>
        <div style={{position: 'absolute', left: 160, top: 650, opacity: lin(t, K(16, '基礎代謝'), K(16, '基礎代謝') + 0.4), fontFamily: F.sans, fontWeight: 900, fontSize: 46, color: C.white, whiteSpace: 'nowrap'}}>基礎代謝 <span style={{color: C.rose}}>−</span></div>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {[0, 1, 2].map((i) => {
            const k = ease(lin(t, oni + i * 0.3, oni + i * 0.3 + 0.5));
            return (
              <g key={i} transform={`translate(${560 + i * 150},${690 - (1 - k) * 40}) scale(${0.9 * k + 0.0001})`} opacity={k}>
                <path d="M0 -52Q10 -60 20 -46L56 22Q62 40 44 42L-44 42Q-62 40 -56 22L-20 -46Q-10 -60 0 -52Z" fill="rgba(243,236,224,0.12)" stroke={C.white} strokeWidth={4} />
                <rect x={-22} y={6} width={44} height={36} fill={C.dim} stroke={C.white} strokeWidth={2} />
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', left: 1000, top: 650, opacity: lin(t, K(16, '落ちたまま'), K(16, '落ちたまま') + 0.5), fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.rose, whiteSpace: 'nowrap'}}>落ちたまま元に戻らない</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(17)} y={240} size={46} color={C.white}>ダラダラ長く動いて消耗するやり方は</Label>
        <Hit t={t} at={K(17, '一番')} mode="stamp" text="一番コスパが悪い" y={360} size={110} color={C.rose} serif />
      </div>
    </AbsoluteFill>
  );
};

// C5-09 老ける運動と若返る運動の違い＝短く強い刺激＋残りは回復 → 最強のメソッド「田畑式HIIT」
export const C5Rule: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(19));
  const d1 = lin(t, L(18) + 0.6, L(18) + 2.4);
  const d2 = lin(t, K(18, '短く強い'), K(18, '残りの時間') + 0.6);
  const rec = lin(t, K(18, '残りの時間'), K(18, '残りの時間') + 0.8);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(18)} y={110} size={42} color={C.gray}>老ける運動と若返る運動の決定的な違い</Label>
        <Label t={t} at={L(18) + 0.4} x={100} w={320} y={290} size={40} color={C.rose}>老ける運動</Label>
        <Label t={t} at={K(18, '短く強い') - 0.2} x={100} w={320} y={560} size={40} color={C.cyan}>若返る運動</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={440} y1={380} x2={1760} y2={380} stroke={C.line} strokeWidth={2} />
          <path d="M440 380L500 280L1700 280L1760 380" fill="rgba(255,59,85,0.12)" stroke={C.rose} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d1} />
          <text x={1100} y={260} textAnchor="middle" fill={C.rose} fontFamily={F.sans} fontWeight={700} fontSize={32} opacity={d1}>ダラダラ長く消耗</text>
          <line x1={440} y1={680} x2={1760} y2={680} stroke={C.line} strokeWidth={2} />
          <rect x={590} y={620} width={1170 * rec} height={60} fill="rgba(255,217,138,0.14)" />
          <path d="M440 680L470 470L560 470L590 680L1760 680" fill="none" stroke={C.cyan} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d2} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />
          <text x={515} y={450} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={900} fontSize={34} opacity={lin(t, K(18, '短く強い'), K(18, '短く強い') + 0.4)}>短く強い刺激</text>
          <text x={1180} y={610} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={36} opacity={rec}>残りの時間はすべて回復</text>
        </svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(19)} y={240} size={44} color={C.gray}>忙しい40代・50代が最短で体の中身を巻き戻す</Label>
        <Label t={t} at={K(19, '最強')} y={320} size={44} color={C.cyan}>最強のメソッド</Label>
        <Hit t={t} at={K(19, '田畑式')} mode="split" text="田畑式HIIT" y={430} size={170} color={C.white} serif />
        <div style={{position: 'absolute', left: 560, width: 800, top: 680, height: 4, background: `linear-gradient(90deg, transparent, ${C.key}, transparent)`, transform: `scaleX(${lin(t, K(19, '田畑式') + 0.5, K(19, '田畑式') + 1.3)})`}} />
      </div>
    </AbsoluteFill>
  );
};

// C5-10 20秒全力＋10秒休みを8セット＝4分。週2回で週8分
export const C5Tabata: React.FC<P> = ({o}) => {
  const t = useT(o);
  const a0 = L(20) + 0.6, a1 = K(20, '8セット') + 0.3;
  return (
    <AbsoluteFill>
      <Label t={t} at={L(20)} y={105} size={36} color={C.gray}>息が上がって会話できないくらい全力で動き、休む</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 8}, (_, i) => {
          const at = a0 + (a1 - a0) * (i / 8);
          const k = lin(t, at, at + 0.35);
          const x = 160 + i * 200;
          return (
            <g key={i} opacity={k} transform={`translate(0,${(1 - k) * -20})`}>
              <rect x={x} y={210} width={130} height={90} rx={8} fill="rgba(255,59,85,0.3)" stroke={C.rose} strokeWidth={3} />
              <rect x={x + 136} y={210} width={58} height={90} rx={8} fill="rgba(243,236,224,0.08)" stroke={C.gray} strokeWidth={2} />
              <text x={x + 65} y={267} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={32}>20秒</text>
              <text x={x + 165} y={264} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={22}>10秒</text>
              <text x={x + 97} y={346} textAnchor="middle" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={26}>{i + 1}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 372, display: 'flex', justifyContent: 'center', gap: 40, fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white}}>
        <span style={{opacity: lin(t, K(20, '20秒'), K(20, '20秒') + 0.4)}}><span style={{color: C.rose}}>■</span> 20秒 全力</span>
        <span style={{opacity: lin(t, K(20, '10秒'), K(20, '10秒') + 0.4)}}><span style={{color: C.gray}}>■</span> 10秒 休む</span>
        <span style={{opacity: lin(t, K(20, '8セット'), K(20, '8セット') + 0.4), color: C.key, fontWeight: 900}}>× 8セット</span>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 440, textAlign: 'center', opacity: lin(t, L(21), L(21) + 0.3)}}>
        <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.gray, marginRight: 20}}>合計わずか</span>
        <Num t={t} to={4} at={L(21) + 0.2} dur={0.8} suf="分" size={140} color={C.white} />
      </div>
      <div style={{position: 'absolute', left: 380, top: 640, display: 'flex', gap: 20}}>
        {['月', '火', '水', '木', '金', '土', '日'].map((d, i) => {
          const on = (i === 1 || i === 4) ? lin(t, K(22, '週2回') + (i === 4 ? 0.4 : 0), K(22, '週2回') + (i === 4 ? 0.8 : 0.4)) : 0;
          return (
            <div key={d} style={{width: 130, height: 130, borderRadius: 14, border: `2px solid ${on > 0.5 ? C.key : C.line}`, background: on > 0.5 ? 'rgba(255,122,46,0.18)' : 'rgba(14,12,20,0.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: lin(t, L(22) + i * 0.08, L(22) + i * 0.08 + 0.3)}}>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: C.gray}}>{d}</div>
              <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white, opacity: on}}>4分</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1440, top: 640, width: 400, textAlign: 'center', opacity: lin(t, K(22, '8分') - 0.3, K(22, '8分'))}}>
        <Num t={t} to={8} at={K(22, '8分') - 0.3} dur={0.9} pre="週" suf="分" size={120} color={C.key} />
      </div>
    </AbsoluteFill>
  );
};

// C5-11 なぜ週8分で変わるのか（理由は4つ）→ 理由1：ミトコンドリアが爆増、65歳以上でも69％向上、強制再起動
export const C5Mito: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(25));
  const pC = ph(t, L(26));
  const boom = K(25, '爆増');
  const on = lin(t, K(26, '強制再起動'), K(26, '強制再起動') + 0.4);
  const pos: Pt[] = [[480, 480], [290, 340], [670, 340], [260, 600], [700, 610], [480, 700], [480, 300]];
  const lever = (-35 + 70 * ease(on)) * (Math.PI / 180);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(23)} y={270} size={64} serif>なぜ週8分で劇的に変わるのか</Label>
        {[1, 2, 3, 4].map((n, i) => {
          const k = ease(lin(t, K(24, '4つ') + i * 0.12, K(24, '4つ') + i * 0.12 + 0.5));
          return (
            <div key={n} style={{position: 'absolute', left: 380 + i * 300, top: 430, width: 260, height: 300, borderRadius: 18, border: `2px solid ${C.cyan}`, background: 'rgba(14,12,20,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 60}px) rotate(${(1 - k) * (i - 1.5) * 8}deg)`}}>
              <div style={{fontFamily: F.sans, fontSize: 28, letterSpacing: 6, color: C.cyan}}>理由</div>
              <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 140, color: C.white}}>{n}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <ReasonTrack t={t} at={L(25)} active={1} />
        <Label t={t} at={L(25)} y={160} size={44} color={C.white}>細胞の発電所<span style={{color: C.cyan}}>（ミトコンドリア）</span>が爆増する</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {pos.map(([x, y], i) => {
            const k = i === 0 ? lin(t, L(25) + 0.4, L(25) + 1) : ease(lin(t, boom + i * 0.12, boom + i * 0.12 + 0.6));
            const cx = 480 + (x - 480) * k, cy = 480 + (y - 480) * k;
            const glow = on > 0 ? 1 : 0.5 - 0.3 * pC;
            const col = on > 0 ? C.key : C.cyan;
            return (
              <g key={i} transform={`translate(${cx},${cy}) scale(${i === 0 ? 1 : 0.62}) rotate(${(i * 37) % 60 - 30})`} opacity={k * (on > 0 ? 1 : 1 - 0.5 * pC)}>
                <ellipse cx={0} cy={0} rx={90} ry={46} fill="rgba(255,217,138,0.08)" stroke={col} strokeWidth={5} style={{filter: `drop-shadow(0 0 ${14 * glow}px ${col})`}} />
                <path d="M-68 0L-54 -26L-40 26L-26 -26L-12 26L2 -26L16 26L30 -26L44 26L60 0" fill="none" stroke={col} strokeWidth={3} opacity={0.8} />
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - pC}}>
          <Label t={t} at={K(25, '12週間')} x={1000} w={760} y={250} size={32} color={C.gray}>12週間のHIIT｜65歳以上でも</Label>
          <DataChart max={180} x={1040} y={300} w={680} h={360}
            bars={[{label: '始める前', value: 100, display: '基準', color: C.gray, at: K(25, '12週間') - o}, {label: '12週間後', value: 169, display: '+69％', color: C.key, at: K(25, '69％') - 1 - o}]} />
          <Label t={t} at={K(25, '69％') - 0.4} x={1000} w={760} y={770} size={34} color={C.white}>細胞のエネルギー生産力</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: pC}}>
          <Label t={t} at={L(26)} x={1000} w={760} y={250} size={34} color={C.gray}>2026年の最新分析</Label>
          <Label t={t} at={K(26, '年齢で')} x={1000} w={760} y={300} size={36} color={C.white}>年齢でサボり始めたエネルギー工場</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <rect x={1300} y={370} width={160} height={210} rx={20} fill="rgba(14,12,20,0.8)" stroke={on > 0.5 ? C.key : C.gray} strokeWidth={4} />
            <line x1={1380} y1={520} x2={1380 + 120 * Math.sin(lever)} y2={520 - 120 * Math.cos(lever)} stroke={on > 0.5 ? C.key : C.white} strokeWidth={14} strokeLinecap="round" style={{filter: on > 0.5 ? `drop-shadow(0 0 12px ${C.key})` : undefined}} />
            <circle cx={1380} cy={520} r={18} fill={C.white} />
            <text x={1270} y={400} textAnchor="end" fill={C.gray} fontFamily={F.sans} fontWeight={700} fontSize={30}>OFF</text>
            <text x={1490} y={400} fill={on > 0.5 ? C.key : C.gray} fontFamily={F.sans} fontWeight={900} fontSize={30}>ON</text>
          </svg>
          <Hit t={t} at={K(26, '強制再起動')} mode="flip" text="数分の追い込みで強制再起動" x={960} w={840} y={640} size={52} color={C.key} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C5-12 理由2：14時間燃え続ける／理由3：成長ホルモンとテストステロン／理由4：細胞の修復スイッチ
export const C5Reasons: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p3 = ph(t, L(28));
  const p4 = ph(t, L(29));
  const active = t < L(28) ? 2 : t < L(29) ? 3 : 4;
  const arc = ease(lin(t, K(27, '14時間'), K(27, '14時間') + 2)) * (14 / 24);
  const A = arc * Math.PI * 2;
  const press = lin(t, K(29, '強い負荷') - 0.4, K(29, '強い負荷') + 0.2) * (1 - lin(t, K(29, '強い負荷') + 1, K(29, '強い負荷') + 1.6));
  const sw = ease(lin(t, K(29, '起動') - 0.6, K(29, '起動')));
  return (
    <AbsoluteFill>
      <ReasonTrack t={t} at={o} active={active} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p3}}>
        <Label t={t} at={L(27)} y={170} size={46}>終わったあとも<span style={{color: C.key}}>14時間</span>燃え続ける</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <circle cx={560} cy={500} r={200} fill="none" stroke={C.line} strokeWidth={22} />
          {Array.from({length: 24}, (_, i) => {
            const q = (i / 24) * Math.PI * 2;
            return <line key={i} x1={560 + 226 * Math.sin(q)} y1={500 - 226 * Math.cos(q)} x2={560 + (i % 6 === 0 ? 246 : 238) * Math.sin(q)} y2={500 - (i % 6 === 0 ? 246 : 238) * Math.cos(q)} stroke={C.gray} strokeWidth={3} />;
          })}
          {arc > 0.001 && <path d={`M560 300A200 200 0 ${A > Math.PI ? 1 : 0} 1 ${560 + 200 * Math.sin(A)} ${500 - 200 * Math.cos(A)}`} fill="none" stroke={C.key} strokeWidth={22} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />}
        </svg>
        <div style={{position: 'absolute', left: 480, top: 420, width: 160, transform: `scale(${1 + 0.06 * Math.sin(t * 8)})`}}><Icon name="fire" size={160} color={C.key} draw={lin(t, L(27), L(27) + 1)} /></div>
        <div style={{position: 'absolute', left: 1000, top: 300, width: 700, textAlign: 'center', opacity: lin(t, K(27, '14時間'), K(27, '14時間') + 0.3)}}>
          <Num t={t} to={14} at={K(27, '14時間')} dur={2} suf="時間" size={160} color={C.white} />
        </div>
        <div style={{position: 'absolute', left: 1050, top: 520, width: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: lin(t, K(27, '寝ている間'), K(27, '寝ている間') + 0.5)}}>
          <Icon name="moon" size={110} color={C.cyan} draw={lin(t, K(27, '寝ている間'), K(27, '寝ている間') + 1)} />
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, whiteSpace: 'nowrap'}}>寝ている間まで消費</span>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3 * (1 - p4)}}>
        <Label t={t} at={L(28)} y={170} size={46}>成長ホルモンとテストステロンが出る</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {[[300, C.cyan, L(28) + 0.3], [540, C.rose, L(28) + 0.8]].map(([x, col, at], i) => {
            const f = ease(lin(t, at as number, K(28, '一気に') + 0.6));
            return (
              <g key={i}>
                <rect x={x as number} y={270} width={110} height={400} rx={55} fill="rgba(14,12,20,0.6)" stroke={col as string} strokeWidth={4} />
                <rect x={(x as number) + 10} y={280 + 380 * (1 - f)} width={90} height={380 * f} rx={45} fill={col as string} opacity={0.6} style={{filter: `drop-shadow(0 0 14px ${col as string})`}} />
                {f > 0.2 && [0, 1, 2].map((j) => { const u = ((t * 0.8 + j / 3 + i * 0.2) % 1); return <circle key={j} cx={(x as number) + 35 + j * 20} cy={660 - 380 * f * u} r={6} fill={C.white} opacity={0.6 * (1 - u)} />; })}
              </g>
            );
          })}
          {[['肌のハリ', 290], ['脂肪燃焼', 430], ['男のバイタリティ', 570]].map(([w, y]) => {
            const g = lin(t, K(28, w as string), K(28, w as string) + 0.6);
            return <path key={w as string} d={`M670 470C780 470 800 ${(y as number) + 45} ${670 + 290 * g} ${(y as number) + 45}`} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.7 * g} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 250, width: 520, top: 690, display: 'flex', justifyContent: 'space-between', fontFamily: F.sans, fontWeight: 700, fontSize: 28}}>
          <span style={{color: C.cyan, opacity: lin(t, L(28) + 0.3, L(28) + 0.8)}}>成長ホルモン</span>
          <span style={{color: C.rose, opacity: lin(t, L(28) + 0.8, L(28) + 1.3)}}>テストステロン</span>
        </div>
        <Card t={t} at={K(28, '肌のハリ')} x={970} y={290} w={600} h={96} text="肌のハリ" size={42} />
        <Card t={t} at={K(28, '脂肪燃焼')} x={970} y={430} w={600} h={96} text="脂肪燃焼" size={42} />
        <Card t={t} at={K(28, '男のバイタリティ')} x={970} y={570} w={600} h={96} text="男のバイタリティ" size={42} color={C.rose} />
        <Label t={t} at={K(28, '一気に')} x={970} w={600} y={700} size={44} color={C.key}>一気に分泌</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p4}}>
        <Label t={t} at={L(29)} y={170} size={46}>細胞の修復スイッチが入る</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <circle cx={600} cy={520} r={170} fill="rgba(255,217,138,0.06)" stroke={sw > 0.5 ? C.key : C.cyan} strokeWidth={5} style={{filter: `drop-shadow(0 0 ${8 + 30 * sw}px ${sw > 0.5 ? C.key : C.cyan})`}} />
          <circle cx={600} cy={520} r={56} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.7} />
          <path d="M490 440l30 20-14 26 30 14M690 600l-26-18 10-24-30-16M560 640l16-30 24 10" fill="none" stroke={C.rose} strokeWidth={4} opacity={1 - sw} />
          {sw > 0 && <circle cx={600} cy={520} r={190 + 30 * ((t * 0.8) % 1)} fill="none" stroke={C.key} strokeWidth={3} opacity={sw * (1 - ((t * 0.8) % 1))} />}
          <g transform={`translate(0,${-140 + 150 * press})`} opacity={lin(t, K(29, '一時的') , K(29, '一時的') + 0.4) * (1 - sw)}>
            <rect x={500} y={190} width={200} height={90} rx={10} fill="rgba(255,59,85,0.25)" stroke={C.rose} strokeWidth={4} />
            <text x={600} y={248} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={34}>強い負荷</text>
          </g>
          <g opacity={lin(t, K(29, '細胞を守り') - 0.6, K(29, '細胞を守り') - 0.2)}>
            <rect x={1120} y={420} width={300} height={130} rx={65} fill={sw > 0.5 ? 'rgba(255,122,46,0.3)' : 'rgba(243,236,224,0.08)'} stroke={sw > 0.5 ? C.key : C.gray} strokeWidth={4} />
            <circle cx={1185 + 170 * sw} cy={485} r={50} fill={sw > 0.5 ? C.key : C.gray} style={{filter: sw > 0.5 ? `drop-shadow(0 0 16px ${C.key})` : undefined}} />
            <text x={1270} y={395} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={36}>修復スイッチ</text>
            <text x={1460} y={498} fill={sw > 0.5 ? C.key : C.gray} fontFamily={F.sans} fontWeight={900} fontSize={40}>ON</text>
          </g>
        </svg>
        <Label t={t} at={K(29, '細胞を守り')} x={960} w={820} y={640} size={42} color={C.cyan}>細胞を守り、若返らせる仕組みが起動</Label>
      </div>
    </AbsoluteFill>
  );
};

// C5-13 種目はスクワットと腕立て伏せを交互に。最初の2週間は4セット・7割。膝や腰が不安なら関節に優しい種目
export const C5Moves: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(31));
  const pC = ph(t, L(32));
  const sq = 0.5 - 0.5 * Math.cos(t * Math.PI * 1.3);
  const pu = 0.5 - 0.5 * Math.cos(t * Math.PI * 1.3 + 1.5);
  const turn = Math.floor((t - L(30)) / 2) % 2 === 0;
  const g = ease(lin(t, K(31, '7割'), K(31, '7割') + 1));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(30)} y={120} size={44}>自宅でできる種目を<span style={{color: C.key}}>交互に</span></Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={360} y1={690} x2={1600} y2={690} stroke={C.line} strokeWidth={2} />
          <Fig pose={mixP(STAND, SQUAT, sq)} x={620} y={686} s={1.05} color={turn ? C.key : C.gray} glow={turn ? 0.8 : 0.2} draw={lin(t, L(30), L(30) + 0.8)} />
          <Fig pose={mixP(PUSH_UP, PUSH_DN, pu)} x={1300} y={686} s={1.25} color={!turn ? C.key : C.gray} glow={!turn ? 0.8 : 0.2} draw={lin(t, L(30) + 0.3, L(30) + 1.1)} />
          <path d="M880 470H1040M1010 450L1040 470L1010 490M1040 530H880M910 510L880 530L910 550" fill="none" stroke={C.gray} strokeWidth={4} strokeLinecap="round" opacity={lin(t, K(30, '交互'), K(30, '交互') + 0.4)} />
        </svg>
        <Label t={t} at={K(30, 'スクワット')} x={360} w={520} y={720} size={42} color={turn ? C.white : C.gray}>スクワット</Label>
        <Label t={t} at={K(30, '腕立て')} x={1040} w={520} y={720} size={42} color={!turn ? C.white : C.gray}>腕立て伏せ</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB * (1 - pC)}}>
        <Label t={t} at={L(31)} y={120} size={40} color={C.gray}>運動習慣がない人は</Label>
        <Card t={t} at={K(31, 'いきなり')} x={180} y={250} w={640} h={200} text="いきなり全力で8セット" size={44} color={C.gray} cross={K(31, '吐き気') + 0.3} />
        <Label t={t} at={K(31, '吐き気')} x={180} w={640} y={480} size={36} color={C.rose}>吐き気がするくらいきつい</Label>
        <div style={{position: 'absolute', left: 960, top: 230, width: 800, height: 440, borderRadius: 20, border: `3px solid ${C.cyan}`, background: 'rgba(255,217,138,0.06)', padding: '36px 50px', boxSizing: 'border-box', opacity: lin(t, K(31, '最初の2週間'), K(31, '最初の2週間') + 0.5)}}>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.cyan, letterSpacing: 4}}>最初の2週間</div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 72, color: C.white, marginTop: 20, opacity: lin(t, K(31, '4セット'), K(31, '4セット') + 0.4), whiteSpace: 'nowrap'}}>4セット<span style={{fontSize: 44, color: C.gray}}>（2分）</span></div>
          <div style={{marginTop: 40, height: 44, borderRadius: 22, background: 'rgba(243,236,224,0.08)', border: `1px solid ${C.line}`, position: 'relative', opacity: lin(t, K(31, '7割') - 0.4, K(31, '7割'))}}>
            <div style={{width: `${70 * g}%`, height: '100%', borderRadius: 22, background: C.key, boxShadow: `0 0 16px ${C.key}`}} />
            <div style={{position: 'absolute', left: '70%', top: -12, width: 3, height: 68, background: C.white, opacity: g}} />
          </div>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.key, marginTop: 18, opacity: g}}>7割の力</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pC}}>
        <Label t={t} at={L(32)} y={120} size={42} color={C.gray}>膝や腰が不安なら</Label>
        {[['全力のもも上げ', K(32, 'もも上げ')], ['早歩きの足踏み', K(32, '早歩き')], ['エアロバイク', K(32, 'エアロバイク')]].map(([lb, at], i) => (
          <div key={lb as string} style={{position: 'absolute', left: 220 + i * 520, top: 210, width: 440, height: 420, borderRadius: 18, border: `2px solid ${C.cyan}`, background: 'rgba(14,12,20,0.65)', opacity: lin(t, at as number, (at as number) + 0.5), transform: `translateY(${(1 - lin(t, at as number, (at as number) + 0.5)) * 20}px)`}}>
            <div style={{position: 'absolute', bottom: 26, width: '100%', textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{lb as string}</div>
          </div>
        ))}
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Fig pose={kneeUp(t * 7)} x={440} y={540} s={0.78} color={C.cyan} opacity={lin(t, K(32, 'もも上げ'), K(32, 'もも上げ') + 0.5)} />
          <Fig pose={gait(t * 6, 0.22, 2)} x={960} y={540} s={0.78} color={C.cyan} opacity={lin(t, K(32, '早歩き'), K(32, '早歩き') + 0.5)} />
          <g opacity={lin(t, K(32, 'エアロバイク'), K(32, 'エアロバイク') + 0.5)} stroke={C.cyan} strokeWidth={6} fill="none" strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${C.cyan})`}}>
            <path d="M1380 520L1420 340L1560 330M1420 340L1400 300H1440M1560 330L1600 280M1420 450L1520 450L1560 330M1360 520H1640" />
            <circle cx={1480} cy={450} r={26} />
            <line x1={1480} y1={450} x2={1480 + 50 * Math.cos(t * 6)} y2={450 + 50 * Math.sin(t * 6)} />
            <line x1={1480} y1={450} x2={1480 - 50 * Math.cos(t * 6)} y2={450 - 50 * Math.sin(t * 6)} />
          </g>
        </svg>
        <Hit t={t} at={K(32, '負担も') - 0.3} mode="glow" text="関節への負担もゼロ" y={680} size={64} color={C.cyan} />
      </div>
    </AbsoluteFill>
  );
};

// C5-14 HIIT＋筋トレで心肺機能と筋力の両方を最も効率よく維持（2026年の最新レビュー）→ 多くの男性の勘違い
export const C5Combo: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(34));
  const f = ease(lin(t, K(33, '両方'), K(33, '両方') + 1.4));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB, transform: `translateX(${-260 * ease(pB)}px)`}}>
        <Label t={t} at={L(33)} y={120} size={40} color={C.gray}>2026年の最新レビュー</Label>
        <Card t={t} at={K(33, 'HIIT')} x={200} y={280} w={340} h={180} text="HIIT" size={64} color={C.key} />
        <div style={{position: 'absolute', left: 560, top: 320, width: 80, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.white, opacity: lin(t, K(33, '筋トレ'), K(33, '筋トレ') + 0.4)}}>＋</div>
        <Card t={t} at={K(33, '筋トレ')} x={660} y={280} w={340} h={180} icon="dumbbell" text="筋トレ" size={44} />
        <div style={{position: 'absolute', left: 1020, top: 320, width: 80, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 80, color: C.white, opacity: lin(t, K(33, '心肺'), K(33, '心肺') + 0.4)}}>＝</div>
        {[['心肺機能', 290], ['筋力', 410]].map(([lb, y]) => (
          <div key={lb as string} style={{position: 'absolute', left: 1120, top: y as number, width: 640, opacity: lin(t, K(33, '心肺'), K(33, '心肺') + 0.5)}}>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, marginBottom: 8}}>{lb as string}</div>
            <div style={{height: 30, borderRadius: 15, background: 'rgba(243,236,224,0.08)', border: `1px solid ${C.line}`}}>
              <div style={{width: `${100 * f}%`, height: '100%', borderRadius: 15, background: C.cyan, boxShadow: `0 0 14px ${C.cyan}`}} />
            </div>
          </div>
        ))}
        <Label t={t} at={K(33, '最も効率よく')} y={590} size={54} color={C.cyan} serif>両方を最も効率よく維持できる</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Hit t={t} at={K(34, '多くの')} mode="type" text="多くの男性が勘違いしている事実" y={420} size={76} color={C.white} serif />
      </div>
    </AbsoluteFill>
  );
};

// ゴリマッチョ（正面・誇張した筋肉）
const Macho: React.FC<{cx: number; t: number; draw: number; col: string}> = ({cx, t, draw, col}) => {
  const st = {fill: 'none', stroke: col, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  return (
    <g>
      <circle cx={cx} cy={262} r={40} {...st} />
      <path d={`M${cx - 40} 310Q${cx - 120} 312 ${cx - 210} 360Q${cx - 190} 470 ${cx - 100} 470Q${cx - 90} 560 ${cx - 80} 610L${cx + 80} 610Q${cx + 90} 560 ${cx + 100} 470Q${cx + 190} 470 ${cx + 210} 360Q${cx + 120} 312 ${cx + 40} 310`} {...st} />
      <ellipse cx={cx - 250} cy={440} rx={52} ry={92} {...st} />
      <ellipse cx={cx + 250} cy={440} rx={52} ry={92} {...st} />
      <ellipse cx={cx - 272} cy={590} rx={36} ry={64} {...st} />
      <ellipse cx={cx + 272} cy={590} rx={36} ry={64} {...st} />
      <path d={`M${cx - 110} 400Q${cx - 55} 440 ${cx} 400Q${cx + 55} 440 ${cx + 110} 400M${cx} 470V600M${cx - 60} 510H${cx + 60}M${cx - 56} 560H${cx + 56}`} {...st} strokeWidth={3} />
      <path d={`M${cx - 80} 610L${cx - 110} 720M${cx + 80} 610L${cx + 110} 720M${cx} 630L${cx - 20} 720M${cx} 630L${cx + 20} 720`} {...st} />
      <path d={`M${cx - 262} 380l10 18-12 16 12 18-10 16M${cx + 238} 380l10 18-12 16 12 18-10 16M${cx - 280} 560l8 14-10 14 8 14`} fill="none" stroke={C.rose} strokeWidth={3} opacity={draw * (0.6 + 0.4 * Math.sin(t * 4))} />
    </g>
  );
};

// C5-15 ムキムキでなくていい。女性が惹かれる体型は「広い背中・引き締まった腹・軽やかな身のこなし」の黄金ライン
export const C5NoMacho: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(37));
  const xk = lin(t, K(36, 'ゴリマッチョ'), K(36, 'ゴリマッチョ') + 0.6);
  const cx = 760;
  const gold = lin(t, K(37, '黄金ライン'), K(37, '黄金ライン') + 0.8);
  const calls: [string, number, Pt][] = [['スッと伸びた広い背中', K(37, '広い背中'), [cx + 150, 350]], ['ベルトの上に乗らない引き締まった腹', K(37, 'ベルト'), [cx + 100, 540]], ['スッと軽やかな身のこなし', K(37, '軽やか'), [cx + 120, 680]]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Bubble t={t} at={L(35)} y={110} text="ボディビルダーみたいにムキムキにならないといけないのか？" color={C.gray} size={36} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Macho cx={960} t={t} draw={lin(t, L(35) + 0.6, L(35) + 2.2)} col={xk > 0 ? C.gray : C.white} />
          <path d="M700 260L1220 720M1220 260L700 720" stroke={C.rose} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} style={{filter: `drop-shadow(0 0 10px ${C.rose})`}} />
        </svg>
        <Hit t={t} at={K(35, '答えはノー')} mode="focus" text="答えはノー" x={1260} w={600} y={400} size={84} color={C.rose} serif />
        <Label t={t} at={L(36)} x={80} w={560} y={330} size={38} color={C.gray}>女性が本能レベルで惹かれる40代・50代の体型は</Label>
        <Label t={t} at={K(36, 'ゴリマッチョ')} x={80} w={560} y={520} size={50} color={C.rose}>ゴリマッチョではない</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(37)} x={60} w={620} y={150} size={32} color={C.gray}>服を着た状態でパッと見たとき</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 ${8 + 24 * gold}px ${C.cyan})`}}>
            <circle cx={cx} cy={270} r={42} />
            <path d={`M${cx - 18} 312V336M${cx + 18} 312V336M${cx - 150} 350L${cx + 150} 350L${cx + 110} 540L${cx - 110} 540Z`} />
            <path d={`M${cx - 150} 350L${cx - 186} 560M${cx + 150} 350L${cx + 186} 560M${cx - 30} 350L${cx} 400L${cx + 30} 350`} />
            <path d={`M${cx - 110} 540L${cx - 100} 770M${cx + 110} 540L${cx + 100} 770M${cx} 560L${cx - 12} 770M${cx} 560L${cx + 12} 770`} />
          </g>
          <line x1={cx - 116} y1={540} x2={cx + 116} y2={540} stroke={C.key} strokeWidth={9} opacity={lin(t, K(37, 'ベルト'), K(37, 'ベルト') + 0.4)} />
          <path d={`M${cx - 160} 350H${cx + 160}`} stroke={C.key} strokeWidth={6} opacity={lin(t, K(37, '広い背中'), K(37, '広い背中') + 0.4)} />
          {[0, 1, 2].map((i) => <line key={i} x1={cx - 230 - i * 20 - ((t * 60) % 30)} y1={620 + i * 40} x2={cx - 160 - i * 20 - ((t * 60) % 30)} y2={620 + i * 40} stroke={C.cyan} strokeWidth={4} strokeLinecap="round" opacity={lin(t, K(37, '軽やか'), K(37, '軽やか') + 0.4) * 0.8} />)}
          {calls.map(([w, at, p], i) => {
            const g = lin(t, at, at + 0.6);
            const ty = 300 + i * 170;
            return <path key={w} d={`M${pt(p)}L${p[0] + (1090 - p[0]) * g} ${p[1] + (ty - p[1]) * g}`} stroke={C.key} strokeWidth={3} fill="none" opacity={g} />;
          })}
          <path d={`M1100 760H${1100 + 660 * gold}`} stroke={C.key} strokeWidth={5} style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />
        </svg>
        {calls.map(([w, at], i) => (
          <div key={w} style={{position: 'absolute', left: 1100, top: 300 + i * 170 - 26, fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.white, whiteSpace: 'nowrap', opacity: lin(t, at + 0.3, at + 0.8), transform: `translateX(${(1 - lin(t, at + 0.3, at + 0.8)) * 30}px)`}}>「{w}」</div>
        ))}
        <Label t={t} at={K(37, '3つが揃った')} x={1100} w={660} y={680} size={56} color={C.key} serif>3つ揃って黄金ライン</Label>
      </div>
    </AbsoluteFill>
  );
};

// C5-16 おじさん認定の最大要素＝猫背と重たい動き。駅の階段で肩で息／立ち上がるとき「よっこいしょ」
export const C5Ojisan: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(39));
  const pC = ph(t, L(40));
  const climb = lin(t, L(40) + 0.2, K(40, '肩で息'));
  const step = Math.min(4, Math.floor(climb * 5));
  const sx = 200 + climb * 560, sy = 780 - climb * 280;
  const rise = lin(t, K(41, '立ち上がる'), K(41, '重く') + 1.4);
  const sway = Math.sin(t * 1.4) * 0.15;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(38)} y={120} size={40} color={C.gray}>女性が一目でおじさん認定する最大の視覚要素</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Fig pose={mixP(HUNCH, STAND, Math.max(0, sway))} x={820} y={760} s={1.2} color={C.gray} glow={0.3} hl={t > K(38, '猫背') ? ['back'] : []} draw={lin(t, L(38), L(38) + 1)} />
          {t > K(38, '重たい') && [0, 1, 2].map((i) => { const u = ((t - K(38, '重たい')) * 0.7 + i / 3) % 1; return <line key={i} x1={720} y1={300 + u * 400} x2={720} y2={330 + u * 400} stroke={C.rose} strokeWidth={4} opacity={(1 - u) * 0.7} />; })}
        </svg>
        <Hit t={t} at={K(38, '猫背')} mode="spread" text="猫背で丸まった背中" x={1100} w={760} y={350} size={58} color={C.rose} />
        <Label t={t} at={K(38, '重たい')} x={1100} w={760} y={470} size={54} color={C.rose}>重たい体の動き</Label>
      </div>
      <Label t={t} at={L(39)} until={L(40) - 0.3} y={420} size={64} serif>想像してみてください</Label>
      <div style={{position: 'absolute', inset: 0, opacity: pC}}>
        <Label t={t} at={L(40)} x={80} w={900} y={140} size={36} color={C.white}>駅の階段を少し上っただけで肩で息</Label>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - 0.55 * lin(t, L(41), L(41) + 0.5)}}>
          <path d="M160 780H260V724H372V668H484V612H596V556H708V500H900" fill="none" stroke={C.gray} strokeWidth={4} />
          <Fig pose={climb < 1 ? gait(t * 5, 0.35, 16) : mixP(HUNCH, STAND, 0.2 + 0.2 * Math.sin(t * 6))} x={climb < 1 ? sx + 60 : 800} y={climb < 1 ? 780 - (step + 1) * 56 + 56 : 500} s={0.72} color={C.cyan} glow={0.4} />
          {climb >= 1 && [0, 1, 2].map((i) => { const u = ((t * 1.5) + i / 3) % 1; return <circle key={i} cx={868 + u * 70} cy={262 - u * 30} r={10 + u * 16} fill="none" stroke={C.white} strokeWidth={3} opacity={(1 - u) * 0.8} />; })}
        </svg>
        <div style={{position: 'absolute', inset: 0, opacity: lin(t, L(41), L(41) + 0.5)}}>
          <Label t={t} at={L(41)} x={1000} w={860} y={140} size={36} color={C.white}>お店のイスや座敷から立ち上がるとき</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <path d="M1290 640H1420M1290 640V780M1410 640V780M1290 640V420" fill="none" stroke={C.gray} strokeWidth={6} strokeLinecap="round" />
            <Fig pose={mixP(SIT, HUNCH, ease(rise))} x={1360 + 40 * rise} y={780} s={0.95} color={C.cyan} glow={0.4} hl={rise > 0.1 ? ['back'] : []} />
          </svg>
          <Bubble t={t} at={K(41, 'よっこいしょ')} x={1300} w={560} y={250} text="よっこいしょ" color={C.rose} size={46} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// C5-17 一瞬の動きで女性の脳は「お父さん枠」へ仕分ける。立派なスーツでも丸まった背中と重い所作は隠せない
export const C5Sort: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(43));
  const mv = ease(lin(t, K(42, 'お父さん枠') - 0.4, K(42, 'お父さん枠') + 0.6));
  const cx = 900 + (1510 - 900) * mv, cy = 440 + (660 - 440) * mv;
  const lit = lin(t, K(42, '仕分け'), K(42, '仕分け') + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Bubble t={t} at={K(42, 'あ、この人')} y={110} text="あ、この人は恋愛対象じゃなくて、お父さん枠だな" color={C.rose} size={36} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <FemaleSil x={400} y={260} h={460} color={C.rose} glow={0.6} draw={lin(t, L(42), L(42) + 1)} />
          {[0, 1, 2].map((i) => { const u = ((t - L(42)) * 0.8 + i / 3) % 1; return <path key={i} d={`M${470 + u * 180} ${330 - 30 * Math.sin(u * 3)}l14 0`} stroke={C.rose} strokeWidth={4} opacity={(1 - u) * lin(t, K(42, 'ほんの一瞬'), K(42, 'ほんの一瞬') + 0.4)} />; })}
          <g transform={`translate(${cx},${cy}) scale(${1 - 0.25 * mv})`}>
            <rect x={-90} y={-150} width={180} height={190} rx={14} fill="rgba(14,12,20,0.85)" stroke={C.gray} strokeWidth={3} />
            <Fig pose={HUNCH} x={-8} y={26} s={0.42} color={C.gray} glow={0.2} />
          </g>
        </svg>
        <Card t={t} at={L(42) + 0.6} x={1260} y={200} w={500} h={170} text="恋愛対象" size={48} color={C.cyan} />
        <div style={{position: 'absolute', left: 1260, top: 470, width: 500, height: 260, borderRadius: 16, border: `${3 + 3 * lit}px solid ${lit > 0.5 ? C.rose : C.gray}`, background: lit > 0.5 ? 'rgba(255,59,85,0.12)' : 'rgba(14,12,20,0.6)', opacity: lin(t, L(42) + 0.9, L(42) + 1.5), display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 18, boxSizing: 'border-box', boxShadow: `0 0 ${40 * lit}px rgba(255,59,85,0.4)`}}>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white}}>お父さん枠</span>
        </div>
        <Label t={t} at={K(42, '理屈抜き')} x={600} w={600} y={700} size={40} color={C.gray}>理屈抜きに仕分け</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(43)} y={130} size={46} color={C.white}>どれだけスーツが立派でも</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Fig pose={HUNCH} x={900} y={680} s={1.15} color={C.gray} glow={0.2} hl={['back']} />
          <g transform="translate(900,680) scale(1.15)" opacity={lin(t, K(43, 'スーツ'), K(43, 'スーツ') + 0.5)}>
            <path d="M22 -302Q-44 -252 -26 -168L54 -168Q66 -240 48 -298Z" fill="rgba(255,217,138,0.12)" stroke={C.cyan} strokeWidth={4} strokeLinejoin="round" />
            <path d="M40 -294L50 -236L60 -244Z" fill={C.rose} stroke={C.rose} strokeWidth={3} />
          </g>
        </svg>
        <Hit t={t} at={K(43, '丸まった')} mode="bar" text="丸まった背中と重い所作は隠せない" y={710} size={52} color={C.rose} />
      </div>
    </AbsoluteFill>
  );
};

// C5-18 セルフチェック05：壁にかかと・お尻・肩甲骨をつけて立ち、後頭部がスッと壁につくか
export const C5WallCheck: React.FC<P> = ({o}) => {
  const t = useT(o);
  const k = lin(t, L(44), L(44) + 0.6);
  const items: [string, number, number][] = [['かかと', K(45, 'かかと'), 0], ['お尻', K(45, 'お尻'), 190], ['肩甲骨', K(45, '肩甲骨'), 300]];
  const q = K(45, '後頭部');
  const tilt = ease(lin(t, K(45, '首を無理に'), K(45, '首を無理に') + 1));
  const verdict = lin(t, K(45, 'すでに'), K(45, 'すでに') + 0.6);
  const wx = 1300, fy = 780, s = 1.25;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 150, width: 980, padding: '44px 56px', boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.8)', opacity: k, transform: `translateX(${(1 - k) * -40}px)`, boxShadow: '0 0 50px rgba(255,59,85,0.15)'}}>
        <div style={{position: 'absolute', right: 40, top: -22, padding: '6px 22px', background: C.rose, borderRadius: 30, fontFamily: F.sans, fontWeight: 900, fontSize: 26, color: C.white}}>10秒チェック</div>
        <div style={{fontFamily: F.sans, fontSize: 28, color: C.rose, letterSpacing: 4}}>SELF CHECK 05</div>
        <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 50, color: C.white, margin: '8px 0 26px'}}>姿勢がおじさん枠に入っていないか</div>
        <div style={{fontFamily: F.sans, fontSize: 32, color: C.gray, marginBottom: 14, opacity: lin(t, L(45), L(45) + 0.4)}}>壁につけて自然に立つ</div>
        <div style={{display: 'flex', gap: 40}}>
          {items.map(([w, at]) => {
            const on = lin(t, at, at + 0.5);
            return (
              <div key={w} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.35 + 0.65 * on}}>
                <svg width={44} height={44}><rect x={3} y={3} width={38} height={38} rx={8} fill="none" stroke={on > 0.5 ? C.cyan : C.gray} strokeWidth={3} /><path d="M11 23l8 8 15-17" fill="none" stroke={C.cyan} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on} /></svg>
                <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{w}</span>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 34, fontFamily: F.sans, fontWeight: 900, fontSize: 46, color: C.cyan, opacity: lin(t, q, q + 0.5)}}>後頭部がスッと壁につくか？</div>
        <div style={{marginTop: 24, fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.white, lineHeight: 1.5, opacity: lin(t, K(45, 'もし首を'), K(45, 'もし首を') + 0.5)}}>首を無理に後ろへ倒さないと頭がつかない<br /><span style={{color: C.rose, fontWeight: 900, opacity: verdict}}>→ 猫背のおじさんシルエットが定着</span></div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, L(44) + 0.4, L(44) + 1)}}>
        <line x1={wx} y1={170} x2={wx} y2={fy} stroke={C.gray} strokeWidth={6} />
        <line x1={wx} y1={fy} x2={1780} y2={fy} stroke={C.gray} strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={wx} y1={200 + i * 66} x2={wx - 24} y2={224 + i * 66} stroke={C.gray} strokeWidth={2} opacity={0.6} />)}
        <Fig pose={tilt > 0 ? mixP(WALL_HEAD_FWD, STAND, tilt) : WALL_HEAD_FWD} x={wx + 38} y={fy} s={s} color={C.cyan} glow={0.4} hl={tilt > 0.3 ? ['neck'] : []} />
        {items.map(([w, at, h]) => <circle key={w} cx={wx} cy={fy - h * s - (h === 0 ? 10 : 0)} r={12} fill={C.cyan} opacity={lin(t, at, at + 0.4)} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />)}
        <g opacity={lin(t, q, q + 0.4) * (1 - tilt)}>
          <path d={`M${wx + 6} ${fy - 360 * s}H${wx + 38 + 10 * s}`} stroke={C.rose} strokeWidth={4} />
          <text x={wx + 70} y={fy - 360 * s - 70} fill={C.rose} fontFamily={F.sans} fontWeight={900} fontSize={60}>？</text>
        </g>
        <text x={wx + 130} y={fy - 372 * s - 20} fill={C.rose} fontFamily={F.sans} fontWeight={900} fontSize={34} opacity={tilt}>首を無理に倒す</text>
      </svg>
    </AbsoluteFill>
  );
};

// C5-19 最優先で鍛えるのは胸や腕ではなく背中と下半身 → 胸が開き、テストステロンが上がり、歩幅が広がる
export const C5BackLegs: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(47));
  const hl = lin(t, K(46, '背中と下半身'), K(46, '背中と下半身') + 0.8);
  const nodes: [string, number, number][] = [['胸が自然と開く', K(47, '胸が自然'), 330], ['テストステロンが上がる', K(47, 'テストステロン'), 420], ['歩幅が広くなる', K(47, '歩幅'), 310], ['頼れそうな現役の大人の男', K(47, '頼れそう'), 470]];
  let nx = 105;
  const xs = nodes.map(([, , w]) => { const x = nx; nx += w + 60; return x; });
  const wide = lin(t, K(47, '歩幅'), K(47, '歩幅') + 1.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(46)} y={120} size={40} color={C.gray}>だから40代・50代が最優先で鍛えるべきは</Label>
        <Card t={t} at={K(46, '胸や腕')} x={160} y={250} w={260} h={180} text="胸" size={64} color={C.gray} cross={K(46, 'ではなく')} />
        <Card t={t} at={K(46, '胸や腕') + 0.2} x={470} y={250} w={260} h={180} text="腕" size={64} color={C.gray} cross={K(46, 'ではなく') + 0.2} />
        <Hit t={t} at={K(46, '背中と下半身')} mode="pop" text="背中と下半身" x={100} w={720} y={520} size={86} color={C.key} serif />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={lin(t, L(46), L(46) + 0.8)}>
            <circle cx={1300} cy={250} r={44} />
            <path d="M1270 296V320M1330 296V320M1140 340L1460 340L1420 560L1180 560Z" />
            <path d="M1140 340L1100 580M1460 340L1500 580M1180 560L1190 790M1420 560L1410 790M1300 580L1288 790M1300 580L1312 790" />
          </g>
          <path d="M1150 350L1450 350L1300 540Z" fill={`rgba(255,122,46,${0.3 * hl})`} stroke={C.key} strokeWidth={5} opacity={hl} style={{filter: `drop-shadow(0 0 ${20 * hl}px ${C.key})`}} />
          <path d="M1190 580L1196 780M1410 580L1404 780M1288 600L1282 780M1312 600L1318 780" stroke={C.key} strokeWidth={14} strokeLinecap="round" opacity={hl * 0.8} style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />
          <path d="M1300 360V540" stroke={C.cyan} strokeWidth={3} opacity={0.6} />
        </svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(47)} y={130} size={40} color={C.gray}>背中を鍛えて胸が自然と開くと</Label>
        {nodes.map(([w, at, wd], i) => {
          const k = lin(t, at, at + 0.5);
          const last = i === nodes.length - 1;
          return (
            <React.Fragment key={w}>
              <div style={{position: 'absolute', left: xs[i], top: 260, width: wd, height: 140, borderRadius: 16, border: `${last ? 3 : 2}px solid ${last ? C.key : C.cyan}`, background: last ? 'rgba(255,122,46,0.14)' : 'rgba(14,12,20,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 16px', boxSizing: 'border-box', fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.white, lineHeight: 1.3, whiteSpace: 'nowrap', opacity: k, transform: `scale(${0.85 + 0.15 * k})`}}>{w}</div>
              {i > 0 && <div style={{position: 'absolute', left: xs[i] - 50, top: 300, fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.gray, opacity: k}}>›</div>}
            </React.Fragment>
          );
        })}
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(47, '歩幅') - 0.4, K(47, '歩幅'))}}>
          {Array.from({length: 7}, (_, i) => {
            const gap = 150 + 110 * wide;
            const x = 260 + i * gap;
            if (x > 1700) return null;
            const up = i % 2 === 0;
            return <ellipse key={i} cx={x} cy={up ? 540 : 600} rx={38} ry={18} fill="none" stroke={wide > 0.5 ? C.key : C.gray} strokeWidth={4} opacity={lin(t, K(47, '歩幅') + i * 0.12, K(47, '歩幅') + i * 0.12 + 0.3)} />;
          })}
        </svg>
        <Hit t={t} at={K(47, '佇まい')} mode="track" text="現役の大人の男の佇まい" y={690} size={58} color={C.key} serif />
      </div>
    </AbsoluteFill>
  );
};

// C5-20 自宅の3畳とフェイスタオル1本で完結する3種目。HIITをやらない日の夜、風呂前に5分
export const C5Menu: React.FC<P> = ({o}) => {
  const t = useT(o);
  const mats: [number, number, number, number, number][] = [[300, 220, 175, 350, 0], [475, 220, 175, 350, 0.3], [300, 570, 350, 175, 0.6]];
  const towel = ease(lin(t, K(48, 'フェイスタオル'), K(48, 'フェイスタオル') + 0.7));
  const menu = ['タオル・ラットプルダウン', '壁ピタ姿勢リセット', 'スロースクワット'];
  const r = lin(t, K(49, '5分') - 0.4, K(49, '5分') + 1.6);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {mats.map(([x, y, w, h, d], i) => (
          <g key={i} opacity={lin(t, K(48, '3畳') + d, K(48, '3畳') + d + 0.4)}>
            <rect x={x} y={y} width={w} height={h} fill="rgba(217,179,106,0.08)" stroke={C.gold} strokeWidth={4} />
            <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} fill="none" stroke={C.gold} strokeWidth={1.5} opacity={0.5} />
          </g>
        ))}
        <g transform={`translate(475,${420 - 200 * (1 - towel)}) rotate(${-18 + 18 * towel})`} opacity={towel}>
          <rect x={-120} y={-34} width={240} height={68} rx={8} fill="rgba(243,236,224,0.15)" stroke={C.white} strokeWidth={4} />
          {Array.from({length: 8}, (_, i) => <line key={i} x1={-120 - 14} y1={-28 + i * 8} x2={-120} y2={-28 + i * 8} stroke={C.white} strokeWidth={2} />)}
          {Array.from({length: 8}, (_, i) => <line key={`r${i}`} x1={120} y1={-28 + i * 8} x2={134} y2={-28 + i * 8} stroke={C.white} strokeWidth={2} />)}
        </g>
      </svg>
      <Label t={t} at={K(48, 'ジムに行かなくても')} x={680} w={440} y={240} size={34} color={C.gray}>ジムに行かなくても</Label>
      <Label t={t} at={K(48, '3畳')} x={680} w={440} y={300} size={50} color={C.white}>自宅の3畳</Label>
      <Label t={t} at={K(48, 'フェイスタオル')} x={680} w={440} y={380} size={36} color={C.white}>＋ フェイスタオル1本</Label>
      <div style={{position: 'absolute', left: 1150, top: 210, width: 680}}>
        <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: C.key, opacity: lin(t, K(48, '最強'), K(48, '最強') + 0.4)}}>最強の3種目</div>
        {menu.map((m, i) => {
          const at = K(48, 'お渡し') + i * 0.35;
          const k = lin(t, at, at + 0.4);
          return (
            <div key={m} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 22, opacity: k, transform: `translateX(${(1 - k) * 24}px)`}}>
              <div style={{width: 56, height: 56, borderRadius: 28, border: `3px solid ${C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 28, color: C.white}}>{i + 1}</div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white, whiteSpace: 'nowrap'}}>{m}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1000, top: 560, width: 840, opacity: lin(t, L(49), L(49) + 0.5)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center'}}>
          <Icon name="moon" size={70} color={C.cyan} draw={lin(t, L(49), L(49) + 1)} />
          <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, whiteSpace: 'nowrap'}}>HIITをやらない日の夜・風呂前</span>
        </div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(49, '5分') - 0.4, K(49, '5分'))}}>
        <circle cx={1300} cy={730} r={64} fill="none" stroke={C.line} strokeWidth={12} />
        <circle cx={1300} cy={730} r={64} fill="none" stroke={C.key} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r} transform="rotate(-90 1300 730)" />
      </svg>
      <div style={{position: 'absolute', left: 1400, top: 660, opacity: lin(t, K(49, '5分') - 0.4, K(49, '5分'))}}>
        <Num t={t} to={5} at={K(49, '5分') - 0.4} dur={1.4} pre="たった" suf="分" size={100} color={C.key} />
      </div>
    </AbsoluteFill>
  );
};

// C5-21 ① タオル・ラットプルダウン：頭上へ → 肩甲骨を寄せて頭の後ろへ下ろす。15回×2セット。巻き肩が開く
export const C5Towel: React.FC<P> = ({o}) => {
  const t = useT(o);
  const up = ease(lin(t, K(50, '頭上') - 0.6, K(50, '頭上') + 0.4));
  const c0 = K(51, 'タオルを頭の後ろ') - 0.4;
  const cyc = t < c0 ? 0 : 0.5 - 0.5 * Math.cos((t - c0) * Math.PI * (2 / 3));
  const pose = t < c0 ? mixP(FRONT_DOWN, ARMS_UP, up) : mixP(ARMS_UP, ARMS_BACK, cyc);
  const x0 = 620, y0 = 780, s = 1;
  const hL: Pt = [x0 + pose.haL[0] * s, y0 + pose.haL[1] * s];
  const hR: Pt = [x0 + pose.haR[0] * s, y0 + pose.haR[1] * s];
  const pin = lin(t, K(50, 'ピン'), K(50, 'ピン') + 0.4);
  const blade = t < c0 ? 0 : cyc;
  const steps: [string, number][] = [['両端を肩幅より広めに持つ', K(50, '両端')], ['左右にピンと強く引っ張る', K(50, 'ピン')], ['両手を頭上へ上げる', K(50, '頭上')], ['胸を張り、肩甲骨を寄せる', K(51, '胸を張り')], ['頭の後ろへゆっくり下ろす', K(51, 'ゆっくり')]];
  const open = lin(t, K(53, '巻き肩'), K(53, '巻き肩') + 1);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(50)} y={100} size={38} color={C.key}>① タオル・ラットプルダウン<span style={{color: C.gray, fontSize: 30}}>（背中の丸まりを伸ばす）</span></Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={hL[0]} y1={hL[1]} x2={hR[0]} y2={hR[1]} stroke={C.white} strokeWidth={14} strokeLinecap="round" opacity={lin(t, K(50, '両端'), K(50, '両端') + 0.4)} />
        <Fig pose={pose} x={x0} y={y0} s={s} color={C.cyan} glow={0.5} draw={lin(t, L(50), L(50) + 0.8)} />
        {[-1, 1].map((d) => <path key={d} d={`M${(d < 0 ? hL : hR)[0] + d * 20} ${(d < 0 ? hL : hR)[1]}h${d * 50}m${-d * 14} -12l${d * 14} 12l${-d * 14} 12`} stroke={C.key} strokeWidth={4} fill="none" opacity={pin * (1 - lin(t, K(51, '胸を張り'), K(51, '胸を張り') + 0.4))} />)}
        {[-1, 1].map((d) => <circle key={`b${d}`} cx={x0 + d * (40 - 24 * blade)} cy={y0 - 286} r={11} fill={C.key} opacity={lin(t, K(51, '肩甲骨'), K(51, '肩甲骨') + 0.4)} style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />)}
        {[-1, 1].map((d) => <path key={`o${d}`} d={`M${x0 + d * 80} ${y0 - 320}l${d * 70 * open} ${-10 * open}`} stroke={C.key} strokeWidth={5} strokeLinecap="round" opacity={open} />)}
      </svg>
      <Label t={t} at={K(51, '肩甲骨')} x={120} w={320} y={y0 - 330} size={30} color={C.key}>肩甲骨を<br />背中の真ん中へ</Label>
      <div style={{position: 'absolute', left: 1020, top: 200, width: 800}}>
        {steps.map(([w, at], i) => {
          const k = lin(t, at, at + 0.4);
          const cur = t >= at && (i === steps.length - 1 || t < steps[i + 1][1]);
          return <div key={w} style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: cur ? C.white : C.gray, margin: '0 0 22px', opacity: k, whiteSpace: 'nowrap', transform: `translateX(${(1 - k) * 20}px)`}}><span style={{color: C.cyan, marginRight: 14}}>●</span>{w}</div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 1020, top: 590, opacity: lin(t, L(52), L(52) + 0.3)}}>
        <Num t={t} to={15} at={L(52)} dur={1} suf="回" size={90} color={C.white} />
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.gray, margin: '0 14px'}}>×</span>
        <Num t={t} to={2} at={L(52) + 0.5} dur={0.5} suf="セット" size={90} color={C.white} />
      </div>
      <Label t={t} at={K(53, '巻き肩')} x={1020} w={800} y={730} size={44} color={C.key}>固まった巻き肩が一気に開く</Label>
    </AbsoluteFill>
  );
};

// C5-22 ② 壁ピタ姿勢リセット：かかと・お尻・肩甲骨・後頭部を壁につけて60秒。1日1回で歩き方まで若返る
export const C5Wall: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pts: [string, number][] = [['かかと', 0], ['お尻', 190], ['肩甲骨', 300], ['後頭部', 372]];
  const ring = lin(t, K(54, '60秒'), E(54) + 4);
  const away = lin(t, K(55, '歩き方') - 1, E(55) + 0.2);
  const wx = 1180, fy = 780, s = 1.1;
  const pose = away > 0 ? gait(t * 5, 0.3, 2) : STAND;
  return (
    <AbsoluteFill>
      <Label t={t} at={L(54)} y={96} size={34} color={C.key}>② 壁ピタ姿勢リセット<span style={{color: C.gray, fontSize: 28}}>（おじさんシルエットを矯正する）</span></Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={520} cy={470} r={200} fill="none" stroke={C.line} strokeWidth={20} />
        <circle cx={520} cy={470} r={200} fill="none" stroke={C.cyan} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 520 470)" style={{filter: `drop-shadow(0 0 12px ${C.cyan})`}} />
        <line x1={wx} y1={200} x2={wx} y2={fy} stroke={C.gray} strokeWidth={6} />
        <line x1={wx} y1={fy} x2={1820} y2={fy} stroke={C.gray} strokeWidth={4} />
        <Fig pose={pose} x={wx + 38 + 380 * ease(away)} y={fy} s={s} color={away > 0 ? C.key : C.cyan} glow={0.5} draw={lin(t, L(54), L(54) + 0.8)} />
        {pts.map(([w, h]) => <circle key={w} cx={wx} cy={fy - h * s - (h === 0 ? 10 : 0)} r={12} fill={C.cyan} opacity={lin(t, K(54, w), K(54, w) + 0.4) * (1 - away)} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />)}
        <path d={`M${wx + 160} ${fy - 230 * s}h-60m14 -12l-14 12l14 12`} stroke={C.key} strokeWidth={4} fill="none" opacity={lin(t, K(54, 'お腹'), K(54, 'お腹') + 0.4) * (1 - away)} />
      </svg>
      <div style={{position: 'absolute', left: 320, top: 380, width: 400, textAlign: 'center', opacity: lin(t, K(54, '60秒') - 0.3, K(54, '60秒'))}}>
        <Num t={t} to={60} at={K(54, '60秒')} dur={E(54) + 4 - K(54, '60秒')} suf="秒" size={110} color={C.white} />
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: C.gray}}>キープ</div>
      </div>
      <div style={{position: 'absolute', left: wx + 120, top: 480, opacity: lin(t, K(54, 'お腹'), K(54, 'お腹') + 0.4) * (1 - away), fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.key, whiteSpace: 'nowrap'}}>お腹を軽く引っ込める</div>
      <Label t={t} at={L(55)} x={wx} w={660} y={160} size={38} color={C.white}>1日1回</Label>
      <Label t={t} at={K(55, '脳が')} x={160} w={720} y={720} size={36} color={C.cyan}>脳が「正しい立ち姿」を思い出す</Label>
      <Label t={t} at={K(55, '歩き方')} x={wx} w={660} y={220} size={44} color={C.key}>普段の歩き方まで若返る</Label>
    </AbsoluteFill>
  );
};

// C5-23 ③ スロースクワット：4秒でしゃがみ2秒で立つ。膝は伸ばしきらない。10回×2セット。一番大きな筋肉を刺激
export const C5Squat: React.FC<P> = ({o}) => {
  const t = useT(o);
  const c0 = K(56, '4秒');
  const ct = ((t - c0) % 6 + 6) % 6;
  const u = t < c0 ? 0 : ct < 4 ? ease(ct / 4) * 0.98 + 0 : 1 - ease((ct - 4) / 2);
  const hlOn = t > K(59, '太もも');
  const x0 = 620, y0 = 720, s = 1.15;
  const pose = mixP(STAND, SQUAT, u);
  const rows: [string, number, string?][] = [['足を肩幅に開く', K(56, '足を肩幅')], ['イスに座るようにお尻を後ろへ', K(56, 'イスに座る')], ['4秒でしゃがみ、2秒で立つ', c0], ['膝は伸ばしきらない', L(57), C.rose]];
  return (
    <AbsoluteFill>
      <Label t={t} at={L(56)} y={96} size={34} color={C.key}>③ スロースクワット<span style={{color: C.gray, fontSize: 28}}>（軽い所作と代謝を作る）</span></Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={300} y1={y0 + 4} x2={940} y2={y0 + 4} stroke={C.line} strokeWidth={2} />
        <Fig pose={pose} x={x0} y={y0} s={s} color={C.cyan} glow={0.5} hl={hlOn ? ['thigh'] : []} hlColor={C.key} draw={lin(t, L(56), L(56) + 0.8)} />
        <path d={`M${x0 - 60} ${y0 - 200}h-70m14 -12l-14 12l14 12`} stroke={C.key} strokeWidth={4} fill="none" opacity={lin(t, K(56, 'お尻を後ろ'), K(56, 'お尻を後ろ') + 0.4) * (1 - lin(t, c0 + 1, c0 + 1.5))} />
        <circle cx={x0 + pose.knL[0] * s} cy={y0 + pose.knL[1] * s} r={20} fill="none" stroke={C.rose} strokeWidth={4} opacity={lin(t, L(57), L(57) + 0.4) * (1 - lin(t, L(59), L(59) + 0.5))} />
        <g opacity={lin(t, c0, c0 + 0.4)}>
          <rect x={300} y={760} width={420} height={44} rx={8} fill="rgba(255,217,138,0.12)" stroke={C.cyan} strokeWidth={2} />
          <rect x={720} y={760} width={210} height={44} rx={8} fill="rgba(255,122,46,0.15)" stroke={C.key} strokeWidth={2} />
          <text x={510} y={792} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={26}>4秒 しゃがむ</text>
          <text x={825} y={792} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={26}>2秒 立つ</text>
          <rect x={300 + (ct < 4 ? (ct / 4) * 420 : 420 + ((ct - 4) / 2) * 210) - 3} y={752} width={6} height={60} fill={C.white} />
        </g>
        {hlOn && <text x={x0 - 120} y={y0 - 40} textAnchor="end" fill={C.key} fontFamily={F.sans} fontWeight={900} fontSize={34} opacity={lin(t, K(59, '太もも'), K(59, '太もも') + 0.4)}>太もも・お尻</text>}
      </svg>
      <div style={{position: 'absolute', left: 1080, top: 190, width: 760}}>
        {rows.map(([w, at, col]) => {
          const k = lin(t, at, at + 0.4);
          return <div key={w} style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: col ?? C.white, margin: '0 0 20px', opacity: k, whiteSpace: 'nowrap', transform: `translateX(${(1 - k) * 20}px)`}}><span style={{color: col ?? C.cyan, marginRight: 14}}>●</span>{w}</div>;
        })}
        <div style={{marginTop: 10, opacity: lin(t, L(58), L(58) + 0.3)}}>
          <Num t={t} to={10} at={L(58)} dur={0.8} suf="回" size={80} color={C.white} />
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.gray, margin: '0 14px'}}>×</span>
          <Num t={t} to={2} at={L(58) + 0.4} dur={0.4} suf="セット" size={80} color={C.white} />
        </div>
      </div>
      <Label t={t} at={K(59, '一番大きな')} x={1080} w={760} y={600} size={38} color={C.key}>体で一番大きな筋肉を刺激</Label>
      <Label t={t} at={K(59, '立ち上がる')} x={1080} w={760} y={660} size={36} color={C.white}>立ち上がる動きが嘘のように軽くなる</Label>
      <Label t={t} at={K(59, 'テストステロン')} x={1080} w={760} y={720} size={36} color={C.rose}>テストステロンも底上げ</Label>
    </AbsoluteFill>
  );
};

// C5-24 女性と会う直前の軽い筋トレ：家を出る前に20回 → 表情が明るく、声に張り、堂々としたオーラ
export const C5PreDate: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(62));
  const pu = 0.5 - 0.5 * Math.cos(t * Math.PI * 1.6);
  const bright = ease(lin(t, L(62), K(62, '表情') + 0.8));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <Label t={t} at={L(60)} y={120} size={54} serif>女性と会う直前の<span style={{color: C.key}}>軽い筋トレ</span></Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" opacity={lin(t, L(60) + 0.4, L(60) + 1)}>
            <path d="M220 400L400 270L580 400" />
            <rect x={300} y={400} width={200} height={330} />
            <circle cx={470} cy={570} r={8} fill={C.gold} />
          </g>
          <Fig pose={mixP(PUSH_UP, PUSH_DN, pu)} x={940} y={700} s={1.2} color={C.cyan} glow={0.5} opacity={lin(t, L(61), L(61) + 0.5)} />
          <line x1={640} y1={704} x2={1220} y2={704} stroke={C.line} strokeWidth={2} opacity={lin(t, L(61), L(61) + 0.5)} />
        </svg>
        <Label t={t} at={L(61)} x={1260} w={580} y={280} size={40} color={C.gray}>家を出る前に</Label>
        <div style={{position: 'absolute', left: 1260, width: 580, top: 340, textAlign: 'center', opacity: lin(t, K(61, '20回') - 0.3, K(61, '20回'))}}>
          <Num t={t} to={20} at={K(61, '20回') - 0.3} dur={1.6} suf="回" size={150} color={C.key} />
        </div>
        <Label t={t} at={K(61, '息が軽く')} x={1260} w={580} y={560} size={36} color={C.white}>息が軽く上がる程度</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {bright > 0.3 && [0, 1, 2].map((i) => { const u = ((t * 0.5) + i / 3) % 1; return <ellipse key={i} cx={940} cy={450} rx={230 + 120 * u} ry={290 + 90 * u} fill="none" stroke={C.cyan} strokeWidth={3} opacity={(1 - u) * 0.5 * bright} />; })}
          <LineFace t={t} x={750} y={170} scale={0.95} droop={0.7 * (1 - bright)} color={bright > 0.5 ? C.cyan : C.gray} />
        </svg>
        <div style={{position: 'absolute', left: 120, top: 300, width: 500, display: 'flex', flexDirection: 'column', gap: 26}}>
          {['テストステロン', 'ドーパミン'].map((h) => (
            <div key={h} style={{alignSelf: 'flex-start', padding: '12px 28px', borderRadius: 40, border: `2px solid ${C.rose}`, fontFamily: F.sans, fontWeight: 900, fontSize: 38, color: C.rose, opacity: lin(t, K(62, h), K(62, h) + 0.4), whiteSpace: 'nowrap'}}>{h} ↑</div>
          ))}
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, opacity: lin(t, K(62, '高まり'), K(62, '高まり') + 0.4)}}>直後に高まる</div>
        </div>
        {[['表情が明るく', K(62, '表情'), 260], ['声に張りが出る', K(62, '声に張り'), 380], ['堂々としたオーラ', K(62, '堂々'), 500]].map(([w, at, y]) => (
          <div key={w as string} style={{position: 'absolute', left: 1280, top: y as number, fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: w === '堂々としたオーラ' ? C.key : C.white, whiteSpace: 'nowrap', opacity: lin(t, at as number, (at as number) + 0.4), transform: `translateX(${(1 - lin(t, at as number, (at as number) + 0.4)) * 40}px)`}}>{w as string}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// C5-25 週末のご褒美にサウナ：フィンランドの20年追跡研究で心臓の突然死リスクが大きく下がる
export const C5Sauna: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(64));
  const bar = ease(lin(t, K(64, '20年'), K(64, '20年') + 1.6));
  const down = lin(t, K(64, '大きく下がり') - 0.3, K(64, '大きく下がり') + 0.6);
  const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 7));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" opacity={lin(t, L(63), L(63) + 0.6)}>
            <path d="M330 420L610 270L890 420" />
            <rect x={380} y={420} width={460} height={300} />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={380} y1={480 + i * 60} x2={840} y2={480 + i * 60} opacity={0.5} />)}
            <rect x={560} y={560} width={100} height={160} />
          </g>
          {[0, 1, 2].map((i) => {
            const u = ((t * 0.4) + i / 3) % 1;
            return <path key={i} d={`M${540 + i * 70} ${250 - u * 80}q-16 -20 0 -40t0 -40`} fill="none" stroke={C.white} strokeWidth={4} strokeLinecap="round" opacity={(1 - u) * 0.7 * lin(t, L(63) + 0.6, L(63) + 1.2)} />;
          })}
        </svg>
        <Label t={t} at={L(63)} x={980} w={820} y={260} size={44} color={C.gold}>時間に余裕がある週末のご褒美</Label>
        <Label t={t} at={K(63, 'プラスアルファ')} x={980} w={820} y={340} size={38} color={C.gray}>プラスアルファでおすすめ</Label>
        <Hit t={t} at={K(63, 'サウナ')} mode="drop" text="サウナ" x={980} w={820} y={440} size={120} color={C.white} serif />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pB}}>
        <Label t={t} at={L(64)} x={160} w={1300} y={110} size={40} color={C.gray}>フィンランドの20年追跡研究</Label>
        <div style={{position: 'absolute', left: 260, top: 200, width: 1100, height: 22, borderRadius: 11, background: 'rgba(243,236,224,0.08)', border: `1px solid ${C.line}`, opacity: lin(t, K(64, '20年') - 0.3, K(64, '20年'))}}>
          <div style={{width: `${100 * bar}%`, height: '100%', borderRadius: 11, background: C.cyan, boxShadow: `0 0 12px ${C.cyan}`}} />
        </div>
        <div style={{position: 'absolute', left: 1400, top: 150, opacity: lin(t, K(64, '20年') - 0.3, K(64, '20年'))}}><Num t={t} to={20} at={K(64, '20年')} dur={1.6} suf="年" size={90} color={C.white} /></div>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(64, '心臓') - 0.4, K(64, '心臓'))}}>
          <g transform={`translate(520,470) scale(${2.6 * beat})`}>
            <path d="M0 30C0 -6 -56 -14 -56 22C-56 50 -20 76 0 94C20 76 56 50 56 22C56 -14 0 -6 0 30Z" fill="rgba(255,59,85,0.12)" stroke={C.rose} strokeWidth={2} style={{filter: `drop-shadow(0 0 6px ${C.rose})`}} />
          </g>
          <path d={`M860 340V${340 + 260 * down}`} stroke={C.cyan} strokeWidth={14} strokeLinecap="round" />
          <path d={`M820 ${560 * down + 300 * (1 - down) - 40}L860 ${560 * down + 300 * (1 - down)}L900 ${560 * down + 300 * (1 - down) - 40}`} fill="none" stroke={C.cyan} strokeWidth={14} strokeLinecap="round" opacity={down} />
        </svg>
        <Label t={t} at={K(64, '心臓')} x={220} w={600} y={760} size={38} color={C.white}>心臓の突然死リスク</Label>
        <Label t={t} at={K(64, '大きく下がり')} x={920} w={360} y={420} size={52} color={C.cyan}>大きく下がる</Label>
        {[['moon', '深い睡眠', K(64, '深い睡眠'), 300], ['face', '肌の血色改善', K(64, '肌の血色'), 520]].map(([ic, lb, at, y]) => (
          <div key={lb as string} style={{position: 'absolute', left: 1330, top: y as number, display: 'flex', alignItems: 'center', gap: 20, opacity: lin(t, at as number, (at as number) + 0.5)}}>
            <Icon name={ic as string} size={110} color={C.cyan} draw={lin(t, at as number, (at as number) + 1)} />
            <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 42, color: C.white, whiteSpace: 'nowrap'}}>{lb as string}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// C5-26 順番を間違えない：睡眠と食事の土台の上に、週8分のHIITと自宅5分の背中トレ → 最後のパーツ「毛髪」へ
export const C5Order: React.FC<P> = ({o}) => {
  const t = useT(o);
  const pB = ph(t, L(66));
  const pC = ph(t, L(67));
  const next = lin(t, L(68) - 0.2, L(68) + 0.6);
  const fade = 1 - lin(t, E(68) + 0.6, E(68) + 2);
  const blocks: [string, number, number, number, number, string][] = [
    ['睡眠', K(66, '睡眠'), 960 - 450, 640, 900, C.cyan],
    ['食事', K(66, '食事'), 960 - 350, 520, 700, C.cyan],
    ['週8分のHIIT', K(66, '週8分'), 960 - 390, 400, 380, C.key],
    ['自宅5分の背中トレ', K(66, '自宅5分'), 970, 400, 380, C.key],
  ];
  const sp = lin(t, K(66, '最大限'), K(66, '最大限') + 0.6);
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - next}}>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - pB}}>
          <Label t={t} at={L(65)} y={300} size={40} color={C.gray}>ただし</Label>
          <Hit t={t} at={K(65, '順番')} mode="slash" text="順番は絶対に間違えない" y={390} size={84} color={C.rose} serif />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: pB, transform: `translate(${-470 * ease(pC)}px, ${60 * ease(pC)}px) scale(${1 - 0.4 * ease(pC)})`, transformOrigin: '960px 560px'}}>
          <Label t={t} at={L(66)} y={150} size={40} color={C.gray}>睡眠と食事という土台があって初めて</Label>
          {blocks.map(([w, at, x, y, wd, col]) => {
            const k = ease(lin(t, at, at + 0.5));
            return <div key={w} style={{position: 'absolute', left: x, top: y - (1 - k) * 120, width: wd, height: 110, borderRadius: 12, border: `3px solid ${col}`, background: col === C.key ? 'rgba(255,122,46,0.15)' : 'rgba(255,217,138,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white, whiteSpace: 'nowrap', opacity: k, boxShadow: `0 0 ${30 * sp}px ${col === C.key ? 'rgba(255,122,46,0.5)' : 'rgba(255,217,138,0.3)'}`}}>{w}</div>;
          })}
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {Array.from({length: 10}, (_, i) => {
              const a = -Math.PI + (i / 9) * Math.PI;
              return <line key={i} x1={960 + 300 * Math.cos(a)} y1={390 + 130 * Math.sin(a)} x2={960 + (300 + 70 * sp) * Math.cos(a)} y2={390 + (130 + 50 * sp) * Math.sin(a)} stroke={C.key} strokeWidth={4} strokeLinecap="round" opacity={sp * (1 - pC)} />;
            })}
          </svg>
          <Label t={t} at={K(66, '最大限')} y={255} size={50} color={C.key}>最大限に効く</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: pC}}>
          <Label t={t} at={L(67)} x={860} w={980} y={150} size={36} color={C.gray}>体の中身の土台が整ったところで、最後にもう一つ</Label>
          <Label t={t} at={K(67, '女性の視覚')} x={860} w={980} y={210} size={40} color={C.white}>女性の視覚的な関心を大きく左右するパーツ</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <g fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round">
              <path d="M1350 360c-90 0-140 70-140 170 0 110 64 200 140 200s140-90 140-200c0-100-50-170-140-170z" />
              <path d="M1280 520h30M1390 520h30M1320 640c20 12 40 12 60 0" opacity={0.8} />
            </g>
            <path d="M1206 500c-10-120 60-180 144-180s154 60 144 180c-20-60-70-110-144-110s-124 50-144 110z" fill={`rgba(255,122,46,${0.15 + 0.15 * Math.sin(t * 4)})`} stroke={C.key} strokeWidth={5} opacity={lin(t, K(67, 'パーツ'), K(67, 'パーツ') + 0.5)} style={{filter: `drop-shadow(0 0 16px ${C.key})`}} />
            <g transform={`translate(${1000 + 30 * Math.sin(t * 2)},420)`} opacity={lin(t, K(67, '視覚'), K(67, '視覚') + 0.5)}><path d="M-60 0c20-30 40-44 60-44s40 14 60 44c-20 30-40 44-60 44s-40-14-60-44zM0 -18a18 18 0 1 0 0.1 0" fill="none" stroke={C.rose} strokeWidth={4} /></g>
          </svg>
          <div style={{position: 'absolute', left: 1300, top: 250, width: 100, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 80, color: C.key, opacity: lin(t, K(67, 'パーツ') + 0.3, K(67, 'パーツ') + 0.8)}}>？</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: next}}>
        <ChapterTitle no="NEXT ─ CHAPTER 06" title={'視覚の最終関門「毛髪と育毛」の最新科学'} at={L(68) - 0.2 - o} />
      </div>
    </AbsoluteFill>
  );
};

export const CH5_SCENES: Record<string, React.FC<P>> = {C5Title, C5Third, C5NoRun, C5Grip, C5Metab, C5Trap, C5Backfire, C5Cortisol, C5Loser, C5Rule, C5Tabata, C5Mito, C5Reasons, C5Moves, C5Combo, C5NoMacho, C5Ojisan, C5Sort, C5WallCheck, C5BackLegs, C5Menu, C5Towel, C5Wall, C5Squat, C5PreDate, C5Sauna, C5Order};
