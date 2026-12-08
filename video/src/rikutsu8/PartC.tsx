// 恋と欲の化学 rikutsu-008「尽くす男より、頼む男」パートC（第4章〈女の要求に従い続ける男／クソテスト〉・第5章〈40〜60代が頼めない理由〉）。
// 社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3）＋「毎回動画制作に工夫を凝らして欲しい」「新しい技術ができるようになったのならそれを惜しみなく使って欲しい」。
// この章の工夫：揺れ計（地震計の針と記録紙）。揺さぶりの一言が入ると、落ちる男は針が大きく振れ、通過する男は細い線のまま。判定は判子。
// 経験則の言い切りは「叩きつける文字」（語ごとに落ちて画面が小さく揺れる）。クソテストの3つの強調テロップは警告帯・落ちる・通過の専用の見た目。
// 文ごとの時間は episodes/rikutsu-008-favor-asking/video/partC_timeline.json。絵はすべて SVG/HTML の自作。数字は台本にあるものだけ（30分・50パーセント・40代〜60代）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, cl, ramp, fadeWin, rng, useFonts, LabBackground, RecordCard, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body8CProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const MAN = '#cfd8ea', WOMAN = '#f3c9c2', COLD = '#7fd8ff', WARM = '#ff9a4a', GRAY = '#6d7387', PAPER = '#ddd0b4', INK = '#8a0f22';

// ---------- 場面の入り方・出方とカメラ（007 と同じ。字幕の安全域 SAFE で上へ寄せる） ----------
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
const SAFE = 0.88;
const Shot: React.FC<{t: number; w: readonly [number, number]; enter?: Enter; exit?: Exit; cam?: [number, number, number?, number?, number?, number?]; children: React.ReactNode}> = ({t, w, enter = 'fade', exit = 'fade', cam = [1, 1.04], children}) => {
  const [a, b] = w;
  if (t < a || t > b) return null;
  const d = 0.5;
  const pi = ramp(t, a, a + d), eo = ramp(t, b - d, b);
  const q = cl((t - a) / Math.max(0.1, b - a));
  const [z0, z1, x0 = 0, x1 = 0, y0 = 0, y1 = 0] = cam;
  const tr: string[] = [], fl: string[] = [];
  let op = 1, clip: string | undefined;
  const ni = 1 - pi;
  switch (enter) {
    case 'fade': op *= pi; break;
    case 'whipL': tr.push(`translateX(${ni * 1500}px)`); fl.push(`blur(${ni * 26}px)`); op *= cl(pi * 2.5); break;
    case 'whipR': tr.push(`translateX(${-ni * 1500}px)`); fl.push(`blur(${ni * 26}px)`); op *= cl(pi * 2.5); break;
    case 'zoom': tr.push(`scale(${0.55 + 0.45 * pi})`); op *= pi; break;
    case 'punch': tr.push(`scale(${1 + 0.6 * ni})`); fl.push(`blur(${ni * 14}px)`); op *= pi; break;
    case 'drop': tr.push(`translateY(${-ni * 900}px)`); op *= cl(pi * 2); break;
    case 'rise': tr.push(`translateY(${ni * 900}px)`); op *= cl(pi * 2); break;
    case 'iris': clip = `circle(${pi * 120}% at 50% 48%)`; break;
    case 'flip': tr.push(`perspective(1800px) rotateY(${ni * 85}deg)`); op *= pi; break;
    case 'blur': fl.push(`blur(${ni * 24}px)`); op *= pi; break;
  }
  switch (exit) {
    case 'fade': op *= 1 - eo; break;
    case 'whipL': tr.push(`translateX(${-eo * 1500}px)`); fl.push(`blur(${eo * 26}px)`); op *= cl((1 - eo) * 2.5); break;
    case 'whipR': tr.push(`translateX(${eo * 1500}px)`); fl.push(`blur(${eo * 26}px)`); op *= cl((1 - eo) * 2.5); break;
    case 'zoomOut': tr.push(`scale(${1 + eo * 0.7})`); op *= 1 - eo; break;
    case 'drop': tr.push(`translateY(${eo * 900}px)`); op *= cl((1 - eo) * 2); break;
    case 'blur': fl.push(`blur(${eo * 24}px)`); op *= 1 - eo; break;
    case 'shrink': tr.push(`scale(${1 - eo * 0.5})`); op *= 1 - eo; break;
    case 'iris': if (eo > 0) clip = `circle(${(1 - eo) * 120}% at 50% 48%)`; break;
    case 'punch': tr.push(`scale(${1 + eo * 0.9})`); fl.push(`blur(${eo * 16}px)`); op *= 1 - eo; break;
    case 'flip': tr.push(`perspective(1800px) rotateY(${-eo * 85}deg)`); op *= 1 - eo; break;
    case 'zoom': tr.push(`scale(${1 - eo * 0.45})`); op *= 1 - eo; break;
  }
  const z = z0 + (z1 - z0) * q, x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q;
  return (
    <AbsoluteFill style={{opacity: op, transform: tr.join(' ') || undefined, filter: fl.join(' ') || undefined, clipPath: clip}}>
      <AbsoluteFill style={{transform: `scale(${SAFE})`, transformOrigin: '50% 0%'}}>
        <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 人物（顔なしのシルエット。呼吸・首・まばたき・歩く） ----------
const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; lean?: number; droop?: number}> = ({t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, lean = 0, droop = 0}) => {
  const a = Math.sin(t * 4.2 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk + Math.sin(t * 1.7 + ph) * 2.2;
  const nod = Math.sin(t * 0.9 + ph * 2) * 4 + droop * 18;
  const blink = ((t + ph) % 3.4) < 0.12 ? 0.1 : 1;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 22},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} /></g>
      <g transform={`rotate(${-a * 22},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} /></g>
      <g transform={`rotate(${lean * 14},0,-60)`}>
        {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
        <g transform={`rotate(${nod + lean * 8},0,-150)`}>
          <circle cx={4} cy={-168} r={22} fill={color} />
          {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
          <ellipse cx={14} cy={-170} rx={3} ry={4 * blink} fill="#1a1426" />
        </g>
        <g transform={`rotate(${-a * 18 + Math.sin(t * 1.3 + ph) * 3},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} /></g>
      </g>
    </g>
  );
};
/** 胸から上の人影 */
const Bust: React.FC<{x: number; y: number; s?: number; color: string; female?: boolean; o?: number; t: number; ph?: number; jolt?: number}> = ({x, y, s = 1, color, female, o = 1, t, ph = 0, jolt = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 70) * 10 * jolt},${y + Math.sin(t * 1.6 + ph) * 3}) scale(${s})`} opacity={o}>
    <path d="M-80,90 Q-80,20 -40,8 L40,8 Q80,20 80,90 Z" fill={color} />
    <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 4 - jolt * 10},0,-10)`}>
      <circle cx={0} cy={-36} r={40} fill={color} />
      {female && <path d="M-42,-40 Q-40,-92 4,-86 Q46,-84 44,-34 Q44,6 30,20 L22,-20 Q0,-60 -20,-20 L-30,22 Q-46,4 -42,-40 Z" fill={color} opacity={0.85} />}
    </g>
  </g>
);
/** 振り向いて背を向ける女性（横向きの反転を時間でつなぐ） */
const TurnAway: React.FC<{t: number; x: number; y: number; s: number; p: number; walk?: number}> = ({t, x, y, s, p, walk = 0}) => {
  const k = Math.cos(p * Math.PI); // 1 → -1
  return (
    <g transform={`translate(${x + walk * 260},0) scale(${Math.abs(k) < 0.08 ? 0.08 * Math.sign(k || 1) : k},1)`}>
      <Fig t={t} x={0} y={y} s={s} color={WOMAN} female dir={-1} walk={walk > 0 && walk < 1 ? 1 : 0} ph={1.1} />
    </g>
  );
};

// ---------- 小さな部品 ----------
const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; w?: number; strike?: number; glow?: number}> = ({x, y, o, text, color = C.gold, size = 34, w = 600, strike = 0, glow = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `1.5px solid ${color}`, borderRadius: 6, background: 'rgba(8,10,20,0.75)', whiteSpace: 'nowrap',
        boxShadow: glow ? `0 0 ${30 * glow}px ${color}` : undefined}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );
/** はんこ（斜めに押される） */
const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`, background: 'rgba(8,10,20,0.82)'}}>{text}</div>
  );
/** スマホ */
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 820, o = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '5px solid rgba(255,245,230,0.8)', background: 'linear-gradient(170deg, #1a2140, #080a14)',
    boxShadow: '0 0 70px rgba(140,170,255,0.3)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w / 2 - 50, top: 16, width: 100, height: 12, borderRadius: 6, background: 'rgba(255,245,230,0.4)'}} />
    {children}
  </div>
);
/** トークの吹き出し（me=自分＝右・明るい色。\n で改行） */
const Bubble: React.FC<{x: number; y: number; p: number; text: string; me?: boolean; size?: number; read?: number; w?: number; gray?: number}> = ({x, y, p, text, me, size = 28, read = 0, w = 440, gray = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: me ? x - w : x, top: y, width: w, display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 10,
      opacity: cl(p * 1.5) * (1 - 0.5 * gray), transform: `translateY(${(1 - p) * 26}px) scale(${0.85 + 0.15 * p})`, transformOrigin: me ? 'right bottom' : 'left bottom'}}>
      {me && read > 0 && <span style={{fontFamily: SANS, fontSize: 20, color: C.dim, opacity: read, whiteSpace: 'nowrap'}}>既読</span>}
      <span style={{fontFamily: SANS, fontSize: size, lineHeight: 1.35, padding: '12px 22px', borderRadius: 24, whiteSpace: 'pre',
        background: me ? '#e9dcc0' : '#2c3458', color: me ? '#2a2016' : C.ink, boxShadow: '0 8px 22px rgba(0,0,0,0.35)'}}>{text}</span>
    </div>
  );
/** 大きな吹き出し（セリフ。tone で色を変える） */
const Say: React.FC<{x: number; y: number; p: number; text: string; w?: number; size?: number; tone?: 'her' | 'him' | 'hot' | 'calm'; tail?: 'l' | 'r' | 'b'; out?: number}> = ({x, y, p, text, w = 640, size = 44, tone = 'her', tail = 'l', out = 0}) => {
  const o = cl(p * 1.6) * (1 - out);
  if (o <= 0) return null;
  const st = {
    her: {bg: 'rgba(58,28,52,0.92)', bd: '#ff7aa8', fg: C.ink},
    him: {bg: 'rgba(233,220,192,0.95)', bd: '#e9dcc0', fg: '#2a2016'},
    hot: {bg: 'rgba(80,10,20,0.92)', bd: C.crimsonHi, fg: '#fff'},
    calm: {bg: 'rgba(20,26,48,0.92)', bd: C.goldHi, fg: C.ink},
  }[tone];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - p) * 20}px) scale(${0.9 + 0.1 * cl(p)})`, transformOrigin: tail === 'l' ? 'left bottom' : tail === 'r' ? 'right bottom' : 'center bottom'}}>
      <div style={{position: 'relative', padding: '22px 34px', borderRadius: 30, background: st.bg, border: `3px solid ${st.bd}`, color: st.fg, fontFamily: SERIFB, fontSize: size, lineHeight: 1.35, textAlign: 'center', whiteSpace: 'pre',
        boxShadow: `0 0 30px ${st.bd}55, 0 12px 30px rgba(0,0,0,0.45)`}}>
        {text}
        <div style={{position: 'absolute', bottom: -22, left: tail === 'l' ? 60 : tail === 'r' ? w - 100 : w / 2 - 20, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderTop: `24px solid ${st.bd}`}} />
      </div>
    </div>
  );
};
/** 反応式カード（章のしめ） */
const EqCard: React.FC<{t: number; a: number; terms: [string, string][]; result: [string, string]; y?: number; o?: number}> = ({t, a, terms, result, y = 300, o = 1}) => {
  const pr = (k: number) => ramp(t, a + 0.2 + k * 0.45, a + 0.6 + k * 0.45);
  const n = terms.length;
  const ar = ramp(t, a + 0.2 + n * 0.45, a + 0.8 + n * 0.45), rs = ramp(t, a + 0.7 + n * 0.45, a + 1.2 + n * 0.45);
  const gl = (s: string, c: string, p: number, size = 96) => (
    <span style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 26}px)`, color: c, fontFamily: SERIF, fontSize: size, margin: '0 18px', textShadow: `0 0 34px ${c}`, whiteSpace: 'nowrap'}}>{s}</span>
  );
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o * ramp(t, a, a + 0.4)}}>
      <div style={{fontFamily: SANS, fontSize: 30, letterSpacing: 14, color: C.gold, marginBottom: 26}}>反応式</div>
      <div style={{display: 'inline-block', padding: '40px 60px', border: `2px solid ${C.gold}`, borderRadius: 10, background: 'rgba(8,10,20,0.6)', boxShadow: `0 0 50px rgba(217,179,106,0.2)`}}>
        {terms.map(([s, c], k) => (
          <React.Fragment key={k}>
            {k > 0 && gl('＋', C.ink, pr(k), 70)}
            {gl(s, c, pr(k))}
          </React.Fragment>
        ))}
        <svg width={170} height={60} viewBox="0 0 170 60" style={{display: 'inline-block', verticalAlign: 'middle', margin: '0 10px', position: 'relative', top: -18, overflow: 'visible'}}>
          <g style={{filter: `drop-shadow(0 0 12px ${C.gold})`}}>
            <rect x={0} y={26} width={130 * ar} height={8} rx={4} fill={C.goldHi} />
            <path d="M126,12 L164,30 L126,48 Z" fill={C.goldHi} opacity={ar} />
          </g>
        </svg>
        {gl(result[0], result[1], rs, 104)}
      </div>
    </div>
  );
};

// ---------- この章の工夫：揺れ計（地震計の針と記録紙） ----------
type Ev = {t0: number; amp: number; f?: number; d?: number};
const quake = (evs: Ev[], tau: number) => {
  let v = Math.sin(tau * 37) * 1.3 + Math.sin(tau * 53 + 1) * 0.9;
  for (const e of evs) {
    const d = tau - e.t0;
    if (d > 0) v += e.amp * (1 - Math.exp(-d * 18)) * Math.exp(-d * (e.d ?? 1.3)) * Math.sin(d * (e.f ?? 24));
  }
  return v;
};
const Seismo: React.FC<{t: number; x: number; y: number; w?: number; h?: number; evs: Ev[]; o?: number; label?: string; span?: number; ink?: string}> = ({t, x, y, w = 900, h = 330, evs, o = 1, label = '揺れ計', span = 5, ink = INK}) => {
  if (o <= 0) return null;
  const px0 = 30, penX = w - 190, top = 30, bot = h - 30, mid = (top + bot) / 2, lim = (bot - top) / 2 - 8;
  const val = (tau: number) => Math.max(-lim, Math.min(lim, quake(evs, tau)));
  let d = '';
  const N = 220;
  for (let i = 0; i <= N; i++) {
    const u = i / N, tau = t - span * (1 - u);
    d += `${i ? 'L' : 'M'}${(px0 + (penX - px0) * u).toFixed(1)},${(mid + val(tau)).toFixed(1)} `;
  }
  const v = val(t);
  const alarm = Math.abs(v) > 40 ? 1 : 0;
  const pvX = w - 60, pvY = mid;
  const gap = 70, off = ((t * (penX - px0)) / span) % gap;
  return (
    <svg width={w} height={h + 70} style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}}>
      <rect x={0} y={0} width={w} height={h} rx={18} fill="rgba(16,20,36,0.96)" stroke={C.gold} strokeWidth={3} style={{filter: `drop-shadow(0 0 ${18 + 30 * alarm}px ${alarm ? 'rgba(255,59,85,0.6)' : 'rgba(217,179,106,0.3)'})`}} />
      <rect x={px0} y={top} width={penX - px0 + 20} height={bot - top} fill={PAPER} />
      {Array.from({length: Math.ceil((penX - px0) / gap) + 2}, (_, i) => {
        const gx = penX + 20 - i * gap + off - gap;
        return gx > px0 && gx < penX + 20 ? <line key={i} x1={gx} x2={gx} y1={top} y2={bot} stroke="rgba(120,90,60,0.25)" strokeWidth={1.5} /> : null;
      })}
      {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={px0} x2={penX + 20} y1={top + (bot - top) * k} y2={top + (bot - top) * k} stroke="rgba(120,90,60,0.3)" strokeWidth={k === 0.5 ? 2 : 1} />)}
      <path d={d} fill="none" stroke={ink} strokeWidth={4} strokeLinejoin="round" />
      {/* 記録紙のロール */}
      <rect x={px0 - 14} y={top - 6} width={14} height={bot - top + 12} rx={6} fill="#8d7a5a" />
      <rect x={penX + 20} y={top - 6} width={14} height={bot - top + 12} rx={6} fill="#8d7a5a" />
      {/* 針（腕と重り） */}
      <line x1={pvX} y1={pvY} x2={penX} y2={mid + v} stroke="#e8e2d4" strokeWidth={6} strokeLinecap="round" />
      <circle cx={penX} cy={mid + v} r={9} fill={ink} stroke="#fff" strokeWidth={2} />
      <rect x={pvX - 8} y={top - 10} width={16} height={bot - top + 20} rx={6} fill="#4a5070" />
      <circle cx={pvX} cy={pvY} r={20} fill={C.gold} stroke="#fff3d0" strokeWidth={3} />
      <circle cx={w - 30} cy={22} r={9} fill={alarm ? C.crimsonHi : '#3a2a30'} style={{filter: alarm ? `drop-shadow(0 0 10px ${C.crimsonHi})` : undefined}} />
      <rect x={30} y={h + 14} width={210} height={46} rx={6} fill="rgba(8,10,20,0.85)" stroke={C.gold} strokeWidth={1.5} />
      <text x={135} y={h + 47} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.goldHi} letterSpacing={6}>{label}</text>
    </svg>
  );
};

// ---------- 押されるたびにしなる男（ばね） ----------
const SpringMan: React.FC<{t: number; x: number; y: number; len?: number; bend: number; color?: string; s?: number; o?: number}> = ({t, x, y, len = 380, bend, color = MAN, s = 1, o = 1}) => {
  const P0 = [0, 0], P1 = [0, -len * 0.5], P2 = [bend, -len + Math.abs(bend) * 0.42];
  const B = (u: number) => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
  const D = (u: number) => [2 * (1 - u) * (P1[0] - P0[0]) + 2 * u * (P2[0] - P1[0]), 2 * (1 - u) * (P1[1] - P0[1]) + 2 * u * (P2[1] - P1[1])];
  const N = 30;
  let d = '';
  for (let i = 0; i <= N; i++) {
    const u = i / N, p = B(u), dv = D(u), L = Math.hypot(dv[0], dv[1]) || 1;
    const nx = -dv[1] / L, ny = dv[0] / L, k = i === 0 || i === N ? 0 : i % 2 ? 26 : -26;
    d += `${i ? 'L' : 'M'}${p[0] + nx * k},${p[1] + ny * k} `;
  }
  const tip = B(1), dt = D(1), Lt = Math.hypot(dt[0], dt[1]) || 1;
  const hx = tip[0] + (dt[0] / Lt) * 40, hy = tip[1] + (dt[1] / Lt) * 40;
  const blink = (t % 3.1) < 0.12 ? 0.1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-70} y={0} width={140} height={22} rx={6} fill="#4a5070" />
      <path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={34} fill={color} />
      <ellipse cx={hx + 14} cy={hy - 2} rx={4} ry={5 * blink} fill="#1a1426" />
    </g>
  );
};
/** 押す手（矢印） */
const Push: React.FC<{x: number; y: number; p: number; dir?: 1 | -1; label?: string; color?: string}> = ({x, y, p, dir = -1, label, color = '#ff7aa8'}) =>
  p <= 0 || p >= 1 ? null : (
    <g transform={`translate(${x - dir * 160 * (1 - Math.sin(p * Math.PI))},${y}) scale(${dir},1)`} opacity={Math.sin(p * Math.PI)}>
      <path d="M0,-24 L60,-24 L60,-50 L120,0 L60,50 L60,24 L0,24 Z" fill={color} style={{filter: `drop-shadow(0 0 14px ${color})`}} />
      {label && <text x={40} y={-66} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill={color} transform={dir < 0 ? 'scale(-1,1) translate(-80,0)' : undefined}>{label}</text>}
    </g>
  );
/** 衝撃の輪（一言が男に届く） */
const Shock: React.FC<{x: number; y: number; t: number; t0: number; color?: string}> = ({x, y, t, t0, color = C.crimsonHi}) => {
  const d = t - t0;
  if (d < 0 || d > 1.2) return null;
  return (
    <g>
      {[0, 0.18, 0.36].map((k, i) => {
        const q = cl((d - k) / 0.8);
        return q > 0 && q < 1 ? <circle key={i} cx={x} cy={y} r={30 + 200 * q} fill="none" stroke={color} strokeWidth={8 * (1 - q)} opacity={1 - q} /> : null;
      })}
    </g>
  );
};
/** 時計（30分の遅れ） */
const Clock: React.FC<{x: number; y: number; p: number; r?: number}> = ({x, y, p, r = 120}) => {
  const ang = p * Math.PI; // 30分＝半周
  const ex = x + Math.sin(ang) * r * 0.86, ey = y - Math.cos(ang) * r * 0.86;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="rgba(16,20,36,0.95)" stroke={C.gold} strokeWidth={6} />
      {p > 0 && <path d={`M${x},${y} L${x},${y - r * 0.86} A${r * 0.86},${r * 0.86} 0 ${ang > Math.PI ? 1 : 0} 1 ${ex},${ey} Z`} fill="rgba(255,59,85,0.35)" />}
      {Array.from({length: 12}, (_, i) => <line key={i} x1={x + Math.sin((i * Math.PI) / 6) * r * 0.78} y1={y - Math.cos((i * Math.PI) / 6) * r * 0.78} x2={x + Math.sin((i * Math.PI) / 6) * r * 0.92} y2={y - Math.cos((i * Math.PI) / 6) * r * 0.92} stroke="#e8e2d4" strokeWidth={i % 3 ? 3 : 6} />)}
      <line x1={x} y1={y} x2={ex} y2={ey} stroke={C.crimsonHi} strokeWidth={8} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x} y2={y - r * 0.5} stroke="#e8e2d4" strokeWidth={10} strokeLinecap="round" />
      <circle cx={x} cy={y} r={10} fill={C.goldHi} />
    </g>
  );
};
/** 天秤 */
const Balance: React.FC<{x: number; y: number; tilt: number; left: string; right: string; lw: number; rw: number}> = ({x, y, tilt, left, right, lw, rw}) => {
  const a = (tilt * Math.PI) / 180, L = 330;
  const lx = x - Math.cos(a) * L, ly = y - Math.sin(a) * L, rx = x + Math.cos(a) * L, ry = y + Math.sin(a) * L;
  const pan = (px: number, py: number, label: string, wgt: number, col: string) => (
    <g>
      <line x1={px} y1={py} x2={px - 90} y2={py + 150} stroke="#e8e2d4" strokeWidth={3} />
      <line x1={px} y1={py} x2={px + 90} y2={py + 150} stroke="#e8e2d4" strokeWidth={3} />
      <path d={`M${px - 120},${py + 150} Q${px},${py + 210} ${px + 120},${py + 150} Z`} fill="rgba(217,179,106,0.35)" stroke={C.gold} strokeWidth={3} />
      <rect x={px - 40 - 30 * wgt} y={py + 150 - 50 - 50 * wgt} width={80 + 60 * wgt} height={50 + 50 * wgt} rx={10} fill={col} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
      <text x={px} y={py + 270} textAnchor="middle" fontFamily={SERIFB} fontSize={38} fill={C.ink}>{label}</text>
    </g>
  );
  return (
    <g>
      <path d={`M${x},${y} L${x - 60},${y + 420} L${x + 60},${y + 420} Z`} fill="#4a5070" />
      <rect x={x - 140} y={y + 410} width={280} height={24} rx={8} fill="#4a5070" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
      <circle cx={x} cy={y} r={18} fill={C.goldHi} />
      {pan(lx, ly, left, lw, C.crimsonHi)}
      {pan(rx, ry, right, rw, C.goldHi)}
    </g>
  );
};
/** 鎧（板が1枚ずつ組み上がる） */
const Armor: React.FC<{x: number; y: number; p: number; s?: number; t: number}> = ({x, y, p, s = 1, t}) => {
  const plates = [
    'M-78,90 L-78,40 L-40,14 L-10,14 L-10,90 Z', 'M78,90 L78,40 L40,14 L10,14 L10,90 Z',
    'M-92,40 L-60,4 L-30,14 L-70,52 Z', 'M92,40 L60,4 L30,14 L70,52 Z',
    'M-46,-30 Q-46,-84 0,-84 Q46,-84 46,-30 L46,-10 L-46,-10 Z', 'M-46,-44 L46,-44 L46,-30 L-46,-30 Z',
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {plates.map((d, i) => {
        const q = cl(p * plates.length - i);
        return q > 0 ? (
          <path key={i} d={d} transform={`translate(${(1 - q) * (i % 2 ? 120 : -120)},${(1 - q) * -60})`} opacity={q} fill={`rgba(170,178,204,${0.55 + 0.25 * Math.sin(t * 2 + i)})`} stroke={C.goldHi} strokeWidth={3} />
        ) : null;
      })}
    </g>
  );
};

// ---------- 章の扉 ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string[]; motif: 'quake' | 'wall'}> = ({t, a, b, no, title, motif}) => {
  const o = fadeWin(t, a, b, 0.45);
  if (o <= 0) return null;
  const p1 = ramp(t, a + 0.2, a + 0.8), p2 = ramp(t, a + 0.6, a + 1.3), ln = ramp(t, a, a + 1.8);
  let d = 'M100,820';
  for (let i = 1; i <= 86; i++) {
    const x = 100 + i * 20, c = Math.exp(-(((x - 960) / 260) ** 2));
    d += ` L${x},${820 + Math.sin(i * 2.3 + t * 9) * (4 + 90 * c) * (i % 2 ? 1 : -1) * 0.6}`;
  }
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {motif === 'quake' ? (
          <path d={d} fill="none" stroke={C.crimsonHi} strokeWidth={4} strokeDasharray="4000" strokeDashoffset={4000 * (1 - ln)} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
        ) : (
          Array.from({length: 4 * 14}, (_, i) => {
            const r = Math.floor(i / 14), c = i % 14, q = ramp(t, a + 0.1 + i * 0.02, a + 0.4 + i * 0.02);
            return <rect key={i} x={260 + c * 100 + (r % 2) * 50} y={900 - r * 50 - (1 - q) * 40} width={94} height={44} rx={4} fill="rgba(170,178,204,0.12)" stroke={C.gold} strokeWidth={1.5} opacity={q * 0.8} />;
          })
        )}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}>
        <div style={{fontFamily: SANS, fontSize: 36, letterSpacing: 18, color: C.gold, opacity: p1}}>{no}</div>
        {title.map((s, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: 86, color: C.ink, letterSpacing: 4, marginTop: i ? 10 : 36, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`, textShadow: '0 0 30px rgba(255,190,120,0.3)', whiteSpace: 'nowrap'}}>{s}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 強調テロップ（6つの見た目を使い分ける。暗い帯・黒枠なし） ----------
type Tok = [string, boolean];
type TT = {a: number; b: number; kind: 'plain' | 'line' | 'warn' | 'fall' | 'pass' | 'slamA' | 'slamB' | 'num'; rows: Tok[][]; size?: number; text: string; sub?: string; num?: number};
const keyStyle: React.CSSProperties = {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.7)'};
const SLAM_STEP = 0.2;
const slamLands = (x: TT) => x.rows.flat().map((_, i) => x.a + 0.15 + i * SLAM_STEP);
const TelopX: React.FC<{t: number; x: TT}> = ({t, x}) => {
  const o = fadeWin(t, x.a, x.b, 0.3);
  if (o <= 0) return null;
  const size = x.size ?? 100;
  const base: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o, paddingBottom: 90};
  const rowsPlain = (font: string, ls = 6) =>
    x.rows.map((r, i) => (
      <div key={i} style={{fontFamily: font, fontSize: size, letterSpacing: ls, color: C.ink, lineHeight: 1.25, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
        {r.map(([s, k], j) => <span key={j} style={k ? keyStyle : undefined}>{s}</span>)}
      </div>
    ));
  if (x.kind === 'plain') return <div style={base}>{rowsPlain(SERIF)}</div>;
  if (x.kind === 'line') {
    const u = ramp(t, x.a + 0.1, x.a + 0.8);
    return (
      <div style={base}>
        {rowsPlain(SANS, 4)}
        <div style={{marginTop: 26, height: 6, width: 900 * u, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.goldHi}, transparent)`, boxShadow: `0 0 20px ${C.gold}`}} />
      </div>
    );
  }
  if (x.kind === 'warn') {
    // 警告帯：赤と黒の縞の細い帯が上下から走り込み、警告マークが点滅（暗い帯の下地は敷かない）
    const u = ramp(t, x.a, x.a + 0.5), blink = Math.sin((t - x.a) * 9) > -0.2 ? 1 : 0.25;
    const stripe = (dir: 1 | -1) => (
      <div style={{width: 1500 * u, height: 26, margin: '0 auto', transform: `translateX(${dir * (1 - u) * 300}px)`,
        backgroundImage: `repeating-linear-gradient(-45deg, ${C.crimsonHi} 0 26px, #0a0a10 26px 52px)`, backgroundPosition: `${dir * (t - x.a) * 120}px 0`, boxShadow: `0 0 24px rgba(255,59,85,0.6)`}} />
    );
    const mark = (
      <svg width={150} height={136} viewBox="-75 -70 150 136" style={{opacity: blink, filter: `drop-shadow(0 0 ${18 * blink}px ${C.crimsonHi})`}}>
        <path d="M0,-62 L70,60 L-70,60 Z" fill="none" stroke={C.key} strokeWidth={10} strokeLinejoin="round" />
        <rect x={-7} y={-22} width={14} height={50} rx={6} fill={C.key} />
        <circle cx={0} cy={44} r={8} fill={C.key} />
      </svg>
    );
    return (
      <div style={base}>
        {stripe(1)}
        <div style={{display: 'flex', alignItems: 'center', gap: 50, margin: '36px 0 10px'}}>
          {mark}
          <div style={{fontFamily: SERIF, fontSize: size, letterSpacing: 10, whiteSpace: 'nowrap', ...keyStyle}}>{x.rows[0].map(([s]) => s).join('')}</div>
          {mark}
        </div>
        {x.sub && <div style={{fontFamily: SANS, fontSize: 46, color: C.ink, letterSpacing: 8, marginBottom: 36}}>{x.sub}</div>}
        {stripe(-1)}
      </div>
    );
  }
  if (x.kind === 'fall') {
    // 落ちる：要の語が一度だけ下へ落ちて止まり、足元にひびが入る
    const dropP = ramp(t, x.a + 0.4, x.a + 0.9), crack = ramp(t, x.a + 0.85, x.a + 1.2);
    return (
      <div style={base}>
        <div style={{fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
          {x.rows[0].map(([s, k], j) =>
            k ? (
              <span key={j} style={{...keyStyle, display: 'inline-block', transform: `translateY(${dropP * 60}px) rotate(${dropP * 4}deg)`}}>{s}</span>
            ) : (
              <span key={j}>{s}</span>
            ),
          )}
        </div>
        <svg width={1000} height={90} style={{marginTop: 30}}>
          <path d="M80,40 L360,44 L420,20 L470,70 L520,30 L580,58 L640,36 L920,40" fill="none" stroke={C.crimsonHi} strokeWidth={5} strokeDasharray="1000" strokeDashoffset={1000 * (1 - crack)} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
        </svg>
      </div>
    );
  }
  if (x.kind === 'pass') {
    // 通過：揺れのない細い一本線が左から右へ引かれ、門をくぐる
    const u = ramp(t, x.a + 0.1, x.a + 1.2);
    return (
      <div style={base}>
        {rowsPlain(SERIF)}
        <svg width={1100} height={80} style={{marginTop: 26}}>
          <line x1={40} x2={40 + 1020 * u} y1={40} y2={40} stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 12px ${C.goldHi})`}} />
          <circle cx={40 + 1020 * u} cy={40} r={10} fill={C.goldHi} />
        </svg>
      </div>
    );
  }
  if (x.kind === 'num') {
    const n = Math.round(ramp(t, x.a + 0.1, x.a + 1.3) * (x.num ?? 0));
    return (
      <div style={base}>
        {x.rows.map((r, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, lineHeight: 1.25, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
            {r.map(([s, k], j) => (
              <span key={j} style={k ? keyStyle : undefined}>
                {s === '#' ? <span style={{fontSize: size * 1.5}}>{n}</span> : s}
              </span>
            ))}
          </div>
        ))}
      </div>
    );
  }
  // 叩きつける文字（経験則の言い切り）：語ごとに上（slamA）／左右（slamB）から飛んできて止まる
  let gi = 0;
  return (
    <div style={base}>
      {x.rows.map((r, i) => (
        <div key={i} style={{fontFamily: SERIF, fontSize: size, letterSpacing: 4, lineHeight: 1.3, whiteSpace: 'nowrap', color: C.ink}}>
          {r.map(([s, k], j) => {
            const land = x.a + 0.15 + gi * SLAM_STEP;
            const side = gi % 2 ? 1 : -1;
            gi++;
            const p = ramp(t, land - 0.2, land);
            const tr = x.kind === 'slamA' ? `translateY(${-(1 - p) * 110}px) scale(${1 + 1.3 * (1 - p)})` : `translateX(${side * (1 - p) * 900}px) rotate(${side * (1 - p) * 12}deg)`;
            const flash = t > land ? Math.exp(-(t - land) * 6) : 0;
            return (
              <span key={j} style={{display: 'inline-block', opacity: cl(p * 2.5), transform: tr, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, ...(k ? keyStyle : {textShadow: `0 0 ${30 + 40 * flash}px rgba(255,220,180,${0.35 + 0.5 * flash})`})}}>{s}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- 本体 ----------
export const Body8C: React.FC<Body8CProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.45) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);

  const TEL: TT[] = [
    {a: S('404') + 1.2, b: E('404') + 0.5, kind: 'line', size: 96, rows: [[['尽くす男と、', false]], [['まったく同じ場所', true], ['に落ちる', false]]], text: '尽くす男と、まったく同じ場所に落ちる'},
    {a: S('411') + 1.0, b: E('411') + 0.7, kind: 'plain', size: 150, rows: [[['必ず', false], ['折れる', true], ['男', false]]], text: '必ず折れる男'},
    {a: E('417') - 2.2, b: E('417') + 1.3, kind: 'warn', size: 170, rows: [[['クソテスト', true]]], sub: '男の芯を試す揺さぶり', text: 'クソテスト'},
    {a: S('422') - 0.1, b: E('422') + 0.5, kind: 'fall', size: 124, rows: [[['クソテストに', false], ['落ちる', true], ['男', false]]], text: 'クソテストに落ちる男'},
    {a: S('429') - 0.1, b: E('429') - 0.6, kind: 'pass', size: 124, rows: [[['クソテストを', false], ['通過する', true], ['男', false]]], text: 'クソテストを通過する男'},
    {a: S('437') + 1.6, b: E('437') + 0.5, kind: 'line', size: 92, rows: [[['自分の判断', true], ['で動く男にだけ、', false]], [['女性は身を預ける', false]]], text: '自分の判断で動く男にだけ、女性は身を預ける'},
    {a: S('442') + 1.4, b: E('442') + 0.3, kind: 'slamA', size: 104, rows: [[['女の要求に', false], ['全部応える男は、', false]], [['試されて、', false], ['落ちているだけ', true]]], text: '女の要求に全部応える男は、試されて落ちているだけ'},
    {a: S('444') + 1.2, b: E('444') + 0.6, kind: 'slamB', size: 110, rows: [[['女は、', false], ['自分が', false]], [['動かせない男', true], ['に惹かれる', false]]], text: '女は、自分が動かせない男に惹かれる'},
    {a: S('506') + 4.4, b: E('506') + 0.5, kind: 'num', size: 100, num: 50, rows: [[['最大', false], ['#', true], ['パーセントも', true]], [['低く見積もっていた', false]]], text: '最大50パーセントも低く見積もっていた'},
    {a: S('512') + 0.6, b: E('512') + 0.4, kind: 'plain', size: 100, rows: [[['頼む人のほうが', false]], [['「有能だ」', true], ['と評価された', false]]], text: '頼む人のほうが有能だと評価された'},
    {a: S('520') + 0.6, b: E('520') + 0.5, kind: 'slamA', size: 112, rows: [[['隙のない男は、', false]], [['恋の対象', true], ['にならない', false]]], text: '隙のない男は、恋の対象にならない'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // 揺れ：叩きつける文字の着地・不合格の判子・式の着地
  const BEATS = [...TEL.filter((x) => x.kind === 'slamA' || x.kind === 'slamB').flatMap(slamLands), S('427') + 1.6, S('521') + 2.4];
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const endFade = 1 - ramp(t, duration - 0.6, duration);

  // 揺れ計の入力（一言が入る時刻と揺れの大きさ）
  const evIntro: Ev[] = [
    {t0: S('421') + 0.1, amp: 95}, {t0: S('421') + 1.25, amp: 100}, {t0: S('421') + 2.35, amp: 110}, {t0: S('421') + 3.4, amp: 8, f: 16},
  ];
  const evFail: Ev[] = [
    {t0: S('423') + 0.4, amp: 110}, {t0: S('423') + 2.4, amp: 115}, {t0: S('424') + 0.6, amp: 120, f: 30}, {t0: S('424') + 2.2, amp: 105, f: 30}, {t0: S('426') + 0.3, amp: 120}, {t0: S('427') + 0.2, amp: 110},
  ];
  const evPass: Ev[] = [
    {t0: S('430') + 0.2, amp: 7, f: 14}, {t0: S('432') + 0.2, amp: 7, f: 14}, {t0: S('434') + 0.3, amp: 6, f: 14},
  ];

  const crowd = useMemo(() => {
    const r = rng(808);
    return Array.from({length: 18}, (_, i) => ({x: 210 + (i % 9) * 190 + (r() - 0.5) * 30, y: 560 + Math.floor(i / 9) * 330, s: 0.9 + r() * 0.2, ph: r() * 6, lit: i === 4 || i === 13}));
  }, []);
  const reqRain = useMemo(() => {
    const r = rng(404);
    const msgs = ['駅まで迎えに来て', '和食がいい', 'すぐ返して', '全部出してね', '今から来て', '予定変えて'];
    return msgs.map((m, i) => ({m, x: 980 + (r() - 0.2) * 700, y: 120 + i * 95, d: i * 0.28}));
  }, []);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 1600} warm={0.45 + 0.25 * Math.sin(t * 0.05)} />

          {/* ===== c4：第4章の扉（記録紙の波が走る） ===== */}
          <ChapterCard t={t} a={0} b={E('c4') + 0.3} no="第4章" title={['女の要求に従い続ける男は、', '「試験」に落ちている']} motif="quake" />

          {/* ===== 401〜403：頼む向き（男→女）が逆になる → 女の要求が男に降りそそぐ ===== */}
          <Shot t={t} w={[S('401') - 0.3, S('404') + 0.2]} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a1 = P('401', 0.3, 0.8), flip = P('402', 0.2, 0.7), rain = (k: number) => ramp(t, S('403') + reqRain[k].d, S('403') + reqRain[k].d + 0.4);
              const droop = P('403', 0.8, 1.6);
              const arrowDir = 1 - 2 * flip; // 1：男→女、-1：女→男
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={560} y={900} s={1.9} color={MAN} droop={droop * 0.8} lean={-0.15 * droop} />
                    <Fig t={t} x={1360 + 120 * flip} y={900} s={1.8} color={WOMAN} female dir={-1} ph={1.3} />
                    <g transform={`translate(960,520) scale(${arrowDir},1)`} opacity={a1 * (1 - 0.7 * ramp(t, S('403'), S('403') + 0.5))}>
                      <rect x={-200} y={-14} width={340} height={28} rx={14} fill={flip > 0.5 ? '#ff7aa8' : C.goldHi} style={{filter: `drop-shadow(0 0 16px ${flip > 0.5 ? '#ff7aa8' : C.goldHi})`}} />
                      <path d="M130,-46 L220,0 L130,46 Z" fill={flip > 0.5 ? '#ff7aa8' : C.goldHi} />
                    </g>
                  </svg>
                  <Tag x={960} y={380} o={a1 * (1 - flip) * (1 - ramp(t, S('403'), S('403') + 0.4))} text="男が、女性に頼む" color={C.gold} size={42} w={600} />
                  <Tag x={960} y={380} o={flip * (1 - ramp(t, S('403'), S('403') + 0.4))} text="女性の要求に、男が従う" color="#ff7aa8" size={42} w={700} />
                  {reqRain.map((q, i) => (
                    <div key={i} style={{position: 'absolute', left: 760 + (i % 2) * 220, top: 140 + i * 92 + (1 - rain(i)) * -80, opacity: rain(i)}}>
                      <Say x={0} y={0} p={rain(i)} text={q.m} w={360} size={34} tone="her" tail="l" />
                    </div>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 404：尽くす男と同じ穴に落ちていく ===== */}
          <Shot t={t} w={[S('404') - 0.3, E('404') + 0.5]} enter="whipL" exit="fade" cam={[1.0, 1.1, 0, 0, 0, -30]}>
            {(() => {
              const fall = ramp(t, S('404') + 0.8, S('404') + 1.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M0,560 L640,560 L760,980 L1160,980 L1280,560 L1920,560" fill="none" stroke={C.gold} strokeWidth={5} opacity={0.8} />
                    <path d="M640,560 L760,980 L1160,980 L1280,560 Z" fill="rgba(0,0,0,0.5)" />
                    <Fig t={t} x={880} y={970} s={1.2} color={GRAY} droop={0.9} ph={2} />
                    <Fig t={t} x={480 + 560 * fall} y={555 + (fall > 0.45 ? (fall - 0.45) / 0.55 * 415 : 0)} s={1.2} color={MAN} droop={fall} lean={fall * 0.6} />
                  </svg>
                  <Tag x={880} y={600} o={P('404', 0.3)} text="尽くす男" color={GRAY} size={36} w={300} />
                  <Tag x={480} y={220} o={P('404', 0.1) * (1 - fall)} text="従い続ける男" color={WARM} size={36} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 405〜408：従い続ける4つの場面（彼女のトーク＋男の動き） ===== */}
          <Shot t={t} w={[S('405') - 0.4, E('408') + 0.45]} enter="rise" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const ids = ['405', '406', '407', '408'];
              const cur = ids.reduce((k, id, i) => (t >= S(id) - 0.3 ? i : k), 0);
              const vig = (i: number) => fadeWin(t, S(ids[i]) - 0.3, i < 3 ? S(ids[i + 1]) - 0.1 : E('408') + 0.45, 0.35);
              const her = [
                {y: 110, text: '駅まで迎えに来て'},
                {y: 270, text: 'やっぱり今日は\nイタリアンじゃなくて\n和食がいい'},
                {y: 520, text: '既読がついたなら、\nすぐ返して'},
                {y: 700, text: '30分遅れる'},
              ];
              const mine = ['了解、すぐ行く！', '予約、取り直すね', 'ごめん、今返した！', '全然大丈夫だよ'];
              const myY = [190, 430, 640, 780];
              const scroll = cur >= 3 ? 0 : 0;
              return (
                <>
                  <Phone x={430} y={40} w={560} h={900}>
                    <div style={{position: 'absolute', left: 30, top: 50, fontFamily: SANS, fontSize: 28, color: C.ink, letterSpacing: 2}}>彼女</div>
                    <div style={{position: 'absolute', left: 0, top: -scroll, width: 560}}>
                      {her.map((h, i) => <Bubble key={i} x={24} y={h.y} p={P(ids[i], 0.05, 0.4)} text={h.text} size={28} w={500} gray={i < cur ? 0.5 : 0} />)}
                      {mine.map((m, i) => <Bubble key={'m' + i} x={536} y={myY[i]} p={P(ids[i], 1.6, 0.35)} text={m} me read={P(ids[i], 1.9, 0.3)} size={28} w={420} gray={i < cur ? 0.5 : 0} />)}
                    </div>
                  </Phone>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 405：仕事を切り上げて車を出す */}
                    <g opacity={vig(0)}>
                      {(() => {
                        const close = P('405', 0.6, 0.6), drive = P('405', 1.4, 1.6);
                        return (
                          <>
                            <rect x={980} y={520} width={420} height={18} fill="#4a5070" />
                            <rect x={1000} y={538} width={14} height={160} fill="#4a5070" /><rect x={1366} y={538} width={14} height={160} fill="#4a5070" />
                            <g transform={`translate(1130,520)`}>
                              <rect x={-90} y={-8} width={180} height={10} fill="#9aa2c4" />
                              <g transform={`rotate(${-100 + 100 * close},-90,-8)`}><rect x={-90} y={-130} width={180} height={122} rx={6} fill="#1b2240" stroke="#9aa2c4" strokeWidth={4} /></g>
                            </g>
                            <Fig t={t} x={1500 + 200 * drive} y={700} s={1.3} color={MAN} lean={0.2 * close} walk={drive > 0 && drive < 0.5 ? 1 : 0} o={1 - ramp(drive, 0.3, 0.5)} />
                            <g transform={`translate(${1150 + 560 * drive},860) scale(1.2)`}>
                              <path d="M-170,0 L-170,-60 Q-150,-70 -100,-74 L-60,-120 L80,-120 L130,-72 L170,-64 L170,0 Z" fill={MAN} opacity={0.9} />
                              <circle cx={-100} cy={4} r={30} fill="#222842" stroke={MAN} strokeWidth={6} />
                              <circle cx={110} cy={4} r={30} fill="#222842" stroke={MAN} strokeWidth={6} />
                              {[0, 1, 2].map((k) => <line key={k} x1={-220 - k * 30} x2={-190 - k * 50} y1={-30 - k * 22} y2={-30 - k * 22} stroke={C.goldHi} strokeWidth={4} opacity={drive > 0 && drive < 1 ? 0.8 : 0} />)}
                            </g>
                          </>
                        );
                      })()}
                    </g>
                    {/* 406：予約を取り直す */}
                    <g opacity={vig(1)}>
                      {(() => {
                        const st = P('406', 1.4, 0.4), nw = P('406', 2.0, 0.5);
                        return (
                          <>
                            <g transform="translate(1180,300)">
                              <rect x={-200} y={-60} width={400} height={120} rx={12} fill="rgba(16,20,36,0.95)" stroke={C.gold} strokeWidth={3} />
                              <text x={0} y={18} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill={C.ink}>イタリアン</text>
                              <line x1={-170} x2={-170 + 340 * st} y1={0} y2={0} stroke={C.crimsonHi} strokeWidth={8} />
                            </g>
                            <g transform={`translate(1520,${520 - 40 * (1 - nw)})`} opacity={nw}>
                              <rect x={-170} y={-60} width={340} height={120} rx={12} fill="rgba(16,20,36,0.95)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />
                              <text x={0} y={18} textAnchor="middle" fontFamily={SERIFB} fontSize={56} fill={C.goldHi}>和食</text>
                            </g>
                            <path d="M1260,370 Q1330,470 1400,500" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="8 8" opacity={nw} />
                            <Fig t={t} x={1180} y={860} s={1.1} color={MAN} lean={0.15} ph={2} />
                            <text x={1180} y={590} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.dim} opacity={nw}>予約を取り直す</text>
                          </>
                        );
                      })()}
                    </g>
                    {/* 407：会議中でも返信する */}
                    <g opacity={vig(2)}>
                      {(() => {
                        const glow = 0.5 + 0.5 * Math.sin(t * 6);
                        return (
                          <>
                            <ellipse cx={1340} cy={700} rx={460} ry={70} fill="#2a2030" />
                            {[1010, 1210, 1470, 1680].map((x, i) => <Bust key={i} t={t} x={x} y={600} s={0.9} color={i === 1 ? MAN : GRAY} ph={i} o={i === 1 ? 1 : 0.7} />)}
                            <rect x={1186} y={640} width={46} height={76} rx={8} fill="#0d1124" stroke="#9aa2c4" strokeWidth={3} />
                            <rect x={1192} y={648} width={34} height={58} rx={4} fill={COLD} opacity={0.5 + 0.5 * glow} style={{filter: `drop-shadow(0 0 ${16 * glow}px ${COLD})`}} />
                            <rect x={1050} y={250} width={580} height={150} rx={10} fill="rgba(16,20,36,0.85)" stroke="#9aa2c4" strokeWidth={3} />
                            {[0, 1, 2].map((k) => <rect key={k} x={1090} y={290 + k * 34} width={[420, 320, 380][k]} height={14} rx={7} fill="rgba(243,236,224,0.25)" />)}
                            <text x={1340} y={220} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={C.ink}>会議中</text>
                          </>
                        );
                      })()}
                    </g>
                    {/* 408：30分遅れても笑う */}
                    <g opacity={vig(3)}>
                      {(() => {
                        const sweep = P('408', 0.2, 1.8);
                        const mins = Math.round(sweep * 30);
                        return (
                          <>
                            <Clock x={1220} y={360} p={sweep} r={150} />
                            <text x={1220} y={590} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.crimsonHi}>{mins}分の遅刻</text>
                            <Fig t={t} x={1600} y={860} s={1.3} color={MAN} ph={0.4} />
                            <Fig t={t} x={1000 + 300 * P('408', 0.4, 2.2)} y={860} s={1.2} color={WOMAN} female walk={P('408', 0.4, 2.2) < 1 ? 1 : 0} ph={1} />
                          </>
                        );
                      })()}
                    </g>
                  </svg>
                  <Say x={1380} y={430} p={P('408', 2.0, 0.4)} text="全然大丈夫だよ" w={420} size={40} tone="him" tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 409〜411：本人は「包容力」のつもり → 彼女の目には、押せば必ず折れる男 ===== */}
          <Shot t={t} w={[S('409') - 0.3, E('411') + 0.6]} enter="iris" exit="zoomOut" cam={[1.0, 1.08]}>
            {(() => {
              const aura = P('409', 0.2, 0.8), lens = P('410', 0.0, 0.7), crack = P('410', 1.4, 0.6);
              const pushes = [S('410') + 2.0, S('410') + 3.0, S('411') + 0.2, S('411') + 1.0];
              const bend = pushes.reduce((s, p) => s + -62 * ramp(t, p, p + 0.3), 0) + Math.sin(t * 5) * 4;
              const zoom = P('411', 0, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - zoom}>
                      <circle cx={560} cy={640} r={230 + 10 * Math.sin(t * 2)} fill="none" stroke={C.goldHi} strokeWidth={8} opacity={aura * (1 - 0.8 * crack)} style={{filter: `drop-shadow(0 0 30px ${C.goldHi})`}} strokeDasharray={crack > 0 ? '60 30' : undefined} />
                      <Fig t={t} x={560} y={860} s={1.6} color={MAN} />
                    </g>
                    {/* 彼女の目＝レンズ */}
                    <g opacity={lens}>
                      <g transform={`translate(${1320 - 360 * zoom},${560}) scale(${1 + 0.5 * zoom})`}>
                        <circle r={300} fill="rgba(255,122,168,0.06)" stroke="#ff7aa8" strokeWidth={6} style={{filter: 'drop-shadow(0 0 20px rgba(255,122,168,0.6))'}} />
                        <SpringMan t={t} x={0} y={210} len={340} bend={bend} s={0.95} />
                        {pushes.map((p, i) => <Push key={i} x={120} y={-140 + i * 6} p={ramp(t, p - 0.35, p + 0.35)} dir={-1} />)}
                      </g>
                      <g transform={`translate(${1660},${230})`} opacity={1 - zoom}>
                        <Bust t={t} x={0} y={0} s={0.9} color={WOMAN} female ph={2} />
                      </g>
                    </g>
                  </svg>
                  <Tag x={560} y={290} o={aura * (1 - zoom)} text="包容力（のつもり）" color={C.goldHi} size={40} w={520} strike={crack} />
                  <Tag x={1320} y={150} o={lens * (1 - zoom)} text="女性の目に映る男" color="#ff7aa8" size={36} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 412〜413：どこまで折れるか、無意識に試す（無茶な要求・急な予定変更・意地悪な一言） ===== */}
          <Shot t={t} w={[S('412') - 0.3, E('413') + 0.45]} enter="whipL" exit="whipL" cam={[1.02, 1.08, 0, -20]}>
            {(() => {
              const tags = ['わざと無茶な要求', '急に予定を変える', '少し意地悪な一言'];
              const tagT = [S('413') + 0.1, S('413') + 1.4, S('413') + 2.6];
              const pushes = [S('412') + 1.0, S('412') + 2.2, ...tagT.map((x) => x + 0.3)];
              const bend = pushes.reduce((s, p) => s + -45 * ramp(t, p, p + 0.3), 0) + Math.sin(t * 5) * 4;
              const arcA = Math.atan2(-bend, 400);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <SpringMan t={t} x={1140} y={880} len={420} bend={bend} />
                    {/* 分度器：どこまで折れるか */}
                    <path d="M1140,880 m0,-460 a460,460 0 0 0 -400,-30" fill="none" stroke="rgba(217,179,106,0.35)" strokeWidth={3} strokeDasharray="10 10" transform="rotate(0)" />
                    <line x1={1140} y1={880} x2={1140 - Math.sin(arcA) * 480} y2={880 - Math.cos(arcA) * 480} stroke={C.goldHi} strokeWidth={3} strokeDasharray="12 8" opacity={0.7} />
                    <Fig t={t} x={1560} y={880} s={1.7} color={WOMAN} female dir={-1} lean={0.25} ph={0.8} />
                    {pushes.map((p, i) => <Push key={i} x={1300} y={500 + (i % 2) * 20} p={ramp(t, p - 0.35, p + 0.35)} dir={-1} />)}
                  </svg>
                  <Tag x={1140} y={150} o={P('412', 0.3) * (1 - P('413', -0.2))} text="どこまで折れる？" color="#ff7aa8" size={46} w={520} />
                  {tags.map((s, i) => <Tag key={i} x={420} y={260 + i * 150} o={ramp(t, tagT[i], tagT[i] + 0.4)} text={s} color={C.crimsonHi} size={40} w={560} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 414〜416：揺さぶりの3つの一言（吹き出しが男に届き、男が揺れる） ===== */}
          <Shot t={t} w={[S('414') - 0.3, E('416') + 0.45]} enter="punch" exit="blur" cam={[1.0, 1.06]}>
            {(() => {
              const ids = ['414', '415', '416'];
              const texts = ['私と仕事、\nどっちが大事なの？', '前の彼は、もっと\nマメに連絡くれたけどな', '年上なんだから、\n全部出してくれるよね？'];
              const hit = ids.map((id) => S(id) + 0.5);
              const jolt = hit.reduce((s, h) => s + (t > h ? Math.exp(-(t - h) * 4) : 0), 0);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={380} y={700} s={2.4} color={WOMAN} female ph={1} />
                    <Bust t={t} x={1580} y={720} s={2.2} color={MAN} ph={2} jolt={cl(jolt)} />
                    {hit.map((h, i) => <Shock key={i} x={1580} y={560} t={t} t0={h} />)}
                  </svg>
                  {ids.map((id, i) => (
                    <Say key={id} x={520} y={150 + i * 40} p={P(id, 0, 0.35)} out={i < 2 ? P(ids[i + 1], -0.1, 0.3) : 0} text={texts[i]} w={760} size={58} tone="her" tail="l" />
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 417：男の芯を確かめる揺さぶり（一言が芯のまわりを回る） ===== */}
          <Shot t={t} w={[S('417') - 0.3, E('417') + 0.6]} enter="zoom" exit="fade" cam={[1.0, 1.1]}>
            {(() => {
              const core = P('417', 0.4, 0.8);
              const words = ['どっちが大事なの？', '前の彼は…', '全部出してくれるよね？'];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={960} y={880} s={2.2} color={MAN} />
                    <line x1={960} y1={870} x2={960} y2={470} stroke={C.goldHi} strokeWidth={10 * core} strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${24 * core}px ${C.goldHi})`}} />
                    <text x={1030} y={620} fontFamily={SERIFB} fontSize={48} fill={C.goldHi} opacity={core}>芯</text>
                  </svg>
                  {words.map((w, i) => {
                    const ang = t * 0.9 + (i * Math.PI * 2) / 3;
                    return (
                      <div key={i} style={{position: 'absolute', left: 960 + Math.cos(ang) * 560 - 230, top: 520 + Math.sin(ang) * 200 - 40, width: 460, textAlign: 'center', opacity: P('417', 0.1 + i * 0.3) * (0.6 + 0.4 * Math.sin(ang)),
                        fontFamily: SERIFB, fontSize: 38, color: C.ink, padding: '12px 0', borderRadius: 24, border: '2px solid #ff7aa8', background: 'rgba(58,28,52,0.85)'}}>{w}</div>
                    );
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 418〜421：意地悪ではない。言葉ではなく反応で確かめる → 揺れ計が置かれる ===== */}
          <Shot t={t} w={[S('418') - 0.3, E('421') + 0.4]} enter="flip" exit="whipL" cam={[1.0, 1.05, 0, 0, 10, -10]}>
            {(() => {
              const dev = P('419', 0.2, 0.8);
              const chips = ['慌てる', '謝る', '言いなり', '笑って流す'];
              const chipT = evIntro.map((e) => e.t0 - 0.1);
              return (
                <>
                  <Tag x={960} y={250} o={P('418', 0.1) * (1 - P('419', 0.2))} text="ただの意地悪" color={GRAY} size={64} w={700} strike={P('418', 1.0, 0.5)} />
                  <div style={{opacity: dev, transform: `translateY(${(1 - dev) * 60}px)`}}>
                    <Seismo t={t} x={560} y={170} w={1000} h={360} evs={evIntro} />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={320} y={760} s={1.6} color={WOMAN} female ph={1.6} lean={0.1} o={dev} />
                    <path d="M380,450 Q470,380 560,350" fill="none" stroke="#ff7aa8" strokeWidth={4} strokeDasharray="10 10" opacity={dev} />
                  </svg>
                  <Tag x={330} y={810} o={P('419', 1.6)} text="反応で確かめる" color="#ff7aa8" size={36} w={420} />
                  <Tag x={1060} y={650} o={P('420', 0.1) * (1 - P('421', -0.3))} text="揺さぶられたとき、男はどう動く？" color={C.gold} size={42} w={900} />
                  <div style={{position: 'absolute', left: 560, top: 640, width: 1000, display: 'flex', justifyContent: 'space-between'}}>
                    {chips.map((c, i) => {
                      const on = ramp(t, chipT[i], chipT[i] + 0.3);
                      const calm = i === 3;
                      return (
                        <div key={c} style={{width: 230, textAlign: 'center', padding: '16px 0', borderRadius: 12, fontFamily: SERIFB, fontSize: 40, color: C.ink, opacity: on,
                          border: `3px solid ${calm ? C.goldHi : C.crimsonHi}`, background: calm ? 'rgba(217,179,106,0.18)' : 'rgba(196,22,46,0.25)', transform: `translateY(${(1 - on) * 20}px)`,
                          boxShadow: `0 0 20px ${calm ? C.gold : C.crimson}66`}}>{c}</div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 422〜424：落ちる男（すぐ従う／むきになる）。揺れ計の針が大きく振れる ===== */}
          <Shot t={t} w={[S('422') - 0.3, E('424') + 0.4]} enter="whipL" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const c1 = P('423', 0, 0.4), c2 = P('424', 0, 0.4);
              const mode = t >= S('424') - 0.1 ? 2 : 1;
              return (
                <>
                  <div style={{position: 'absolute', left: 120, top: 60, display: 'flex', gap: 30}}>
                    {[['①', 'すぐ従う', c1], ['②', 'むきになる', c2]].map(([n, s, p], i) => (
                      <div key={i} style={{width: 400, padding: '18px 0', textAlign: 'center', borderRadius: 12, border: `3px solid ${C.crimsonHi}`, background: (mode === i + 1 ? 'rgba(196,22,46,0.35)' : 'rgba(16,20,36,0.85)'),
                        fontFamily: SERIFB, fontSize: 48, color: C.ink, opacity: 0.35 + 0.65 * (p as number), boxShadow: mode === i + 1 ? `0 0 30px ${C.crimsonHi}` : undefined}}>
                        <span style={{color: C.key, marginRight: 14}}>{n as string}</span>{s as string}
                      </div>
                    ))}
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={330} y={900} s={1.8} color={mode === 2 ? '#e8a0a0' : MAN} droop={mode === 1 ? 0.9 * c1 : 0} lean={mode === 2 ? 0.55 * c2 : -0.2 * c1} ph={0.3} />
                  </svg>
                  <Say x={120} y={250} p={P('423', 0.3)} out={P('423', 2.0, 0.3)} text="ごめん、すぐ行く" w={480} size={42} tone="him" tail="l" />
                  <Say x={120} y={250} p={P('423', 2.3)} out={P('424', -0.1, 0.3)} text="わかった、全部出すよ" w={520} size={42} tone="him" tail="l" />
                  <Say x={100} y={230} p={P('424', 0.4)} text={'いや、俺だって\nちゃんと連絡してるよね'} w={560} size={42} tone="hot" tail="l" />
                  <Seismo t={t} x={760} y={230} w={1040} h={420} evs={evFail} label="揺れ計" />
                  <Tag x={1280} y={760} o={P('423', 0.6)} text="針が大きく振れる" color={C.crimsonHi} size={40} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 425〜426：従うのも、むきになるのも、根っこは同じ（揺れが丸見え） ===== */}
          <Shot t={t} w={[S('425') - 0.3, E('426') + 0.4]} enter="iris" exit="punch" cam={[1.0, 1.06]}>
            {(() => {
              const merge = P('425', 1.0, 1.2), eye = P('426', 0.5, 0.6);
              const evA: Ev[] = [{t0: S('425') - 0.6, amp: 90}, {t0: S('425') + 1.6, amp: 90}, {t0: S('426') + 0.3, amp: 110}, {t0: S('426') + 2.0, amp: 110}];
              const evB: Ev[] = [{t0: S('425') - 0.2, amp: 95, f: 30}, {t0: S('425') + 2.0, amp: 95, f: 30}, {t0: S('426') + 0.8, amp: 110, f: 30}, {t0: S('426') + 2.6, amp: 100, f: 30}];
              return (
                <>
                  <Seismo t={t} x={80} y={150} w={780} h={300} evs={evA} label="すぐ従う" />
                  <Seismo t={t} x={1060} y={150} w={780} h={300} evs={evB} label="むきになる" />
                  <div style={{position: 'absolute', left: 860, width: 200, top: 210, textAlign: 'center', fontFamily: SERIF, fontSize: 130, color: C.crimsonHi, opacity: merge, textShadow: `0 0 30px ${C.crimson}`}}>＝</div>
                  <Tag x={960} y={540} o={merge} text="根っこは同じ" color={C.crimsonHi} size={56} w={600} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={eye} transform="translate(960,760)">
                      <path d="M-170,0 Q0,-120 170,0 Q0,120 -170,0 Z" fill="rgba(255,122,168,0.12)" stroke="#ff7aa8" strokeWidth={6} />
                      <circle r={52} fill="#ff7aa8" opacity={0.85} />
                      <circle r={22} fill="#1a1426" />
                    </g>
                  </svg>
                  <Tag x={960} y={880} o={P('426', 1.2)} text="気持ちが揺れたのを、そのまま見せている" color="#ff7aa8" size={38} w={900} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 427〜428：記録紙に「不合格」の判子 → 女性は静かに背を向ける ===== */}
          <Shot t={t} w={[S('427') - 0.3, E('428') + 0.45]} enter="whipL" exit="iris" cam={[1.0, 1.06]}>
            {(() => {
              const stamp = P('427', 1.4, 0.25), turn = P('428', 0.2, 0.9), walk = P('428', 1.2, 1.4);
              return (
                <>
                  <Seismo t={t} x={180} y={140} w={980} h={380} evs={evFail} label="揺れ計" />
                  <Stamp x={620} y={330} p={stamp} text="不合格" size={110} rot={-14} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={430} y={900} s={1.4} color={MAN} droop={0.6 * stamp} ph={0.7} />
                    <TurnAway t={t} x={1500} y={900} s={1.8} p={turn} walk={walk} />
                  </svg>
                  <Say x={1180} y={180} p={P('428', 0.4)} text={'この人に、私を\n引っ張っていくことは\nできない'} w={620} size={46} tone="her" tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 429〜431：通過する男。「私と仕事」→ 笑って返す。針はほとんど動かない ===== */}
          <Shot t={t} w={[S('429') - 0.3, E('431') + 0.4]} enter="rise" exit="whipL" cam={[1.0, 1.04]}>
            {(() => (
              <>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <Bust t={t} x={260} y={420} s={1.7} color={WOMAN} female ph={1.2} />
                  <Fig t={t} x={1680} y={560} s={1.55} color={MAN} ph={0.4} />
                  <line x1={1680} y1={550} x2={1680} y2={300} stroke={C.goldHi} strokeWidth={6} opacity={0.5 + 0.2 * Math.sin(t * 2)} style={{filter: `drop-shadow(0 0 14px ${C.goldHi})`}} />
                </svg>
                <Say x={420} y={90} p={P('430', 0)} text="私と仕事、どっちが大事なの？" w={820} size={46} tone="her" tail="l" />
                <Say x={760} y={270} p={P('431', 0.1)} text={'今は仕事。終わったら、\n全力で〇〇さんの番'} w={760} size={46} tone="calm" tail="r" />
                <Seismo t={t} x={360} y={560} w={1200} h={300} evs={evPass} label="揺れ計" />
              </>
            ))()}
          </Shot>

          {/* ===== 432〜434：「前の彼は」→ 軽く流す／30分の遅刻 → 冗談まじりに線を引く。判子「合格」 ===== */}
          <Shot t={t} w={[S('432') - 0.35, E('434') + 0.4]} enter="whipL" exit="flip" cam={[1.0, 1.05]}>
            {(() => {
              const sweep = P('434', 0.2, 1.4), line = P('434', 3.2, 1.0), stamp = P('434', 4.6, 0.25);
              const phase2 = P('434', -0.2, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={260} y={420} s={1.7} color={WOMAN} female ph={1.2} />
                    <g opacity={phase2}>
                      <Clock x={560} y={290} p={sweep} r={110} />
                      <text x={560} y={460} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill={C.crimsonHi}>{Math.round(sweep * 30)}分の遅れ</text>
                    </g>
                    <Fig t={t} x={1680} y={560} s={1.55} color={MAN} ph={0.4} />
                    <line x1={1680} y1={550} x2={1680} y2={300} stroke={C.goldHi} strokeWidth={6} opacity={0.5 + 0.2 * Math.sin(t * 2)} style={{filter: `drop-shadow(0 0 14px ${C.goldHi})`}} />
                    {/* 線を引く */}
                    <line x1={1450} y1={540} x2={1450} y2={540 - 380 * line} stroke={C.goldHi} strokeWidth={7} strokeDasharray="22 12" opacity={line > 0 ? 1 : 0} style={{filter: `drop-shadow(0 0 10px ${C.goldHi})`}} />
                  </svg>
                  <Say x={420} y={90} p={P('432', 0)} out={phase2} text="前の彼は、もっとマメだったけどな" w={860} size={46} tone="her" tail="l" />
                  <Say x={760} y={270} p={P('433', 0.1)} out={phase2} text={'俺は、会ったときに\n全部出すタイプだから'} w={700} size={46} tone="calm" tail="r" />
                  <Say x={820} y={170} p={P('434', 2.6)} text={'次は、先に\n1杯始めてるからね'} w={560} size={48} tone="calm" tail="r" />
                  <Tag x={1060} y={200} o={P('434', 0.6) * (1 - P('434', 2.4))} text="責めはしない" color={C.gold} size={40} w={400} />
                  <Seismo t={t} x={360} y={560} w={1200} h={300} evs={evPass} label="揺れ計" />
                  <Stamp x={1250} y={700} p={stamp} text="合格" color={C.goldHi} size={100} rot={-10} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 435〜436：彼女の機嫌ではなく、自分の基準で動く（風見鶏と、ぶれない軸） ===== */}
          <Shot t={t} w={[S('435') - 0.3, E('436') + 0.45]} enter="flip" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const vane = Math.sin(t * 3.1) * 70 + Math.sin(t * 7.3) * 30;
              const two = P('436', 0, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - 0.6 * two}>
                      <line x1={460} y1={820} x2={460} y2={380} stroke="#9aa2c4" strokeWidth={8} />
                      <g transform={`translate(460,380) rotate(${vane})`}>
                        <path d="M-150,0 L120,0 M90,-30 L150,0 L90,30 M-150,0 L-190,-40 L-120,0 L-190,40 Z" stroke={GRAY} strokeWidth={8} fill={GRAY} />
                      </g>
                      <line x1={330} y1={250} x2={590} y2={470} stroke={C.crimsonHi} strokeWidth={10} opacity={P('435', 1.2, 0.4)} />
                      <line x1={590} y1={250} x2={330} y2={470} stroke={C.crimsonHi} strokeWidth={10} opacity={P('435', 1.2, 0.4)} />
                    </g>
                    <g>
                      <line x1={1440} y1={880} x2={1440} y2={230} stroke={C.goldHi} strokeWidth={10} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}} opacity={P('435', 1.6, 0.6)} />
                      <Fig t={t} x={1440} y={880} s={2.0} color={MAN} ph={0.9} />
                    </g>
                  </svg>
                  <Tag x={460} y={880 - 60} o={P('435', 0.2) * (1 - two)} text="彼女の機嫌" color={GRAY} size={40} w={420} />
                  <Tag x={1440} y={140} o={P('435', 1.8)} text="自分の基準" color={C.goldHi} size={46} w={420} glow={0.6} />
                  <div style={{position: 'absolute', left: 120, top: 220, width: 900, opacity: two}}>
                    {[['受け入れるとき', '自分で決めて、受け入れる', P('436', 0.1)], ['断るとき', '笑って、断る', P('436', 2.0)]].map(([k, v, p], i) => (
                      <div key={i} style={{marginBottom: 40, padding: '26px 34px', borderRadius: 14, border: `2px solid ${C.gold}`, background: 'rgba(16,20,36,0.9)', opacity: p as number, transform: `translateX(${(1 - (p as number)) * -60}px)`}}>
                        <div style={{fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 4}}>{k as string}</div>
                        <div style={{fontFamily: SERIFB, fontSize: 56, color: C.ink, marginTop: 10}}>{v as string}</div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 437：自分の判断で動く男に、女性は安心して身を預ける ===== */}
          <Shot t={t} w={[S('437') - 0.3, E('437') + 0.45]} enter="whipL" exit="fade" cam={[1.0, 1.08]}>
            {(() => {
              const walk = P('437', 0.2, 1.6), lean = P('437', 1.8, 0.8);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <line x1={1060} y1={900} x2={1060} y2={300} stroke={C.goldHi} strokeWidth={10} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}} />
                  <Fig t={t} x={1060} y={900} s={2.0} color={MAN} dir={-1} ph={0.9} />
                  <Fig t={t} x={420 + 480 * walk} y={900} s={1.9} color={WOMAN} female walk={walk > 0 && walk < 1 ? 1 : 0} lean={0.35 * lean} ph={1.4} />
                  <circle cx={980} cy={600} r={260} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.4 * lean} />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 438〜441：第2章のお伺いと、根っこは同じ（決める前に顔色を見る／決めたあとで折れる） ===== */}
          <Shot t={t} w={[S('438') - 0.3, E('441') + 0.4]} enter="iris" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const l = P('439', 0, 0.5), r = P('440', 0, 0.5), none = P('441', 0.3, 0.6);
              const lookL = 0.5 + 0.5 * Math.sin(t * 2.4);
              const pushT = S('440') + 2.0;
              const bend = -110 * ramp(t, pushT, pushT + 0.4) + Math.sin(t * 5) * 4;
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: SERIFB, fontSize: 52, color: C.ink, opacity: P('438', 0.1)}}>
                    根っこは<span style={{color: C.key}}>同じ</span>
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={180} x2={960} y2={940} stroke="rgba(217,179,106,0.45)" strokeWidth={3} />
                    {/* 左：お伺いを立てる男 */}
                    <g opacity={0.35 + 0.65 * l}>
                      <Fig t={t} x={330} y={860} s={1.6} color={MAN} lean={0.25} ph={0.2} />
                      <Fig t={t} x={680} y={860} s={1.5} color={WOMAN} female dir={-1} ph={1.0} />
                      <path d="M390,560 Q500,470 620,540" fill="none" stroke={COLD} strokeWidth={4} strokeDasharray="10 8" opacity={lookL} />
                      <line x1={330} y1={840} x2={330} y2={560} stroke="rgba(217,179,106,0.6)" strokeWidth={5} strokeDasharray="12 12" opacity={none} />
                    </g>
                    {/* 右：要求に従い続ける男 */}
                    <g opacity={0.35 + 0.65 * r}>
                      <SpringMan t={t} x={1290} y={860} len={380} bend={bend} />
                      <Fig t={t} x={1660} y={860} s={1.5} color={WOMAN} female dir={-1} ph={1.7} />
                      <Push x={1450} y={560} p={ramp(t, pushT - 0.35, pushT + 0.35)} dir={-1} />
                      <g transform={`translate(1330,${380 + 0 * bend})`} opacity={r * (1 - ramp(t, pushT, pushT + 0.4))}>
                        <rect x={-6} y={0} width={8} height={90} fill={C.goldHi} />
                        <path d="M2,0 L70,18 L2,36 Z" fill={C.goldHi} />
                      </g>
                    </g>
                    {/* 基準なし */}
                    {[480, 1440].map((x, i) => (
                      <g key={i} opacity={none} transform={`translate(${x},270)`}>
                        <circle r={46} fill="rgba(8,10,20,0.85)" stroke={C.crimsonHi} strokeWidth={5} />
                        <path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke={C.crimsonHi} strokeWidth={8} strokeLinecap="round" />
                      </g>
                    ))}
                  </svg>
                  <Tag x={480} y={150} o={l} text="お伺いを立てる男" color={COLD} size={40} w={520} />
                  <Tag x={1440} y={150} o={r} text="要求に従い続ける男" color={C.crimsonHi} size={40} w={560} />
                  <Tag x={480} y={890} o={P('439', 0.8)} text="決める前から、顔色を見る" color={COLD} size={34} w={600} />
                  <Tag x={1440} y={890} o={P('440', 0.8)} text="決めたあとでも、一言で折れる" color={C.crimsonHi} size={34} w={640} />
                  <Tag x={960} y={360} o={none} text="自分の基準がない" color={C.crimsonHi} size={44} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 442：（経験則）要求に全部応える男は、試されて落ちているだけ ===== */}
          <Shot t={t} w={[S('442') - 0.3, E('442') + 0.45]} enter="punch" exit="fade" cam={[1.0, 1.1]}>
            {(() => {
              const fall = P('442', 0.6, 2.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={560} y={520} width={800} height={14} fill={C.gold} opacity={0.6} />
                    <rect x={820} y={520} width={280} height={14} fill="#000" />
                    <Fig t={t} x={960} y={515 + fall * 400} s={1.6} color={MAN} droop={fall} lean={fall * 0.8} o={1 - 0.6 * fall} />
                    {Array.from({length: 4}, (_, i) => (
                      <g key={i} transform={`translate(${620 + i * 210},${300 + Math.sin(t * 2 + i) * 10})`}>
                        <rect x={-80} y={-34} width={160} height={68} rx={20} fill="rgba(58,28,52,0.85)" stroke="#ff7aa8" strokeWidth={2} />
                        <text y={12} textAnchor="middle" fontFamily={SERIFB} fontSize={32} fill={C.ink}>要求</text>
                      </g>
                    ))}
                  </svg>
                  <Tag x={960} y={140} o={P('442', 0.1)} text="優しさ、ではない" color={GRAY} size={44} w={520} strike={P('442', 0.8, 0.5)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 443：反応式（要求 ＋ 言いなり → 不合格）と、大事にされる／欲しがられない ===== */}
          <Shot t={t} w={[S('443') - 0.3, E('443') + 0.45]} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const g1 = P('443', 0.6, 1.0), g2 = P('443', 2.0, 1.0);
              return (
                <>
                  <EqCard t={t} a={S('443') - 0.1} terms={[['要求', '#ff7aa8'], ['言いなり', C.ink]]} result={['不合格', C.crimsonHi]} y={70} />
                  <div style={{position: 'absolute', left: 360, top: 560, width: 1200, display: 'flex', justifyContent: 'space-between'}}>
                    {[['大事にされる', g1, 0.85, C.goldHi], ['欲しがられる', g2, 0.04, C.crimsonHi]].map(([k, p, v, c], i) => (
                      <div key={i} style={{width: 540, opacity: 0.3 + 0.7 * (p as number)}}>
                        <div style={{fontFamily: SERIFB, fontSize: 48, color: C.ink, marginBottom: 18, textAlign: 'center'}}>{k as string}</div>
                        <div style={{height: 60, borderRadius: 30, border: `3px solid ${c as string}`, background: 'rgba(8,10,20,0.7)', overflow: 'hidden'}}>
                          <div style={{height: '100%', width: `${(v as number) * (p as number) * 100}%`, background: c as string, boxShadow: `0 0 20px ${c as string}`}} />
                        </div>
                        <div style={{textAlign: 'center', marginTop: 16, fontFamily: SERIF, fontSize: 60, color: c as string, opacity: p as number}}>{i ? '×' : '○'}</div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 444：（経験則）女は、自分が動かせない男に惹かれる ===== */}
          <Shot t={t} w={[S('444') - 0.3, E('444') + 0.7]} enter="whipL" exit="fade" cam={[1.0, 1.08]}>
            {(() => {
              const push = P('444', 0.4, 1.0);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <Fig t={t} x={960} y={880} s={1.9} color={WOMAN} female ph={1.1} lean={0.2 * push} />
                  <Fig t={t} x={560 - 260 * push} y={880} s={1.7} color={GRAY} dir={1} lean={-0.5 * push} o={1 - 0.5 * push} />
                  <line x1={1380} y1={880} x2={1380} y2={420} stroke={C.goldHi} strokeWidth={8} style={{filter: `drop-shadow(0 0 16px ${C.goldHi})`}} />
                  <Fig t={t} x={1380} y={880} s={1.8} color={MAN} dir={-1} ph={0.5} />
                  <circle cx={1170} cy={560} r={30 + 10 * Math.sin(t * 3)} fill="none" stroke="#ff7aa8" strokeWidth={4} opacity={push} />
                </svg>
              );
            })()}
          </Shot>

          {/* ===== c5：第5章の扉（壁が積み上がる） ===== */}
          <ChapterCard t={t} a={S('c5') - 0.1} b={E('c5') + 0.3} no="第5章" title={['なぜ、40代、50代の男ほど', '「頼むこと」ができないのか']} motif="wall" />

          {/* ===== 501〜502：理屈はわかった（チェックリスト）→ できる男は驚くほど少ない ===== */}
          <Shot t={t} w={[S('501') - 0.3, E('502') + 0.4]} enter="rise" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const two = P('502', 0, 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 410, top: 200, width: 1100, opacity: 1 - two, padding: '50px 80px', borderRadius: 14, border: `2px solid ${C.gold}`, background: 'rgba(16,20,36,0.9)'}}>
                    <div style={{fontFamily: SANS, fontSize: 40, color: C.gold, letterSpacing: 10, marginBottom: 24}}>理屈はわかった</div>
                    {['尽くすのを控える', '小さく頼む'].map((s, i) => {
                      const ck = P('501', 0.8 + i * 1.0, 0.4);
                      return (
                        <div key={s} style={{display: 'flex', alignItems: 'center', gap: 30, fontFamily: SERIFB, fontSize: 84, color: C.ink, margin: '30px 0'}}>
                          <svg width={70} height={70} style={{transform: 'scale(1.3)'}}><rect x={4} y={4} width={62} height={62} rx={8} fill="none" stroke={C.gold} strokeWidth={4} /><path d="M16,36 L30,50 L56,18" fill="none" stroke={C.goldHi} strokeWidth={8} strokeDasharray="70" strokeDashoffset={70 * (1 - ck)} /></svg>
                          {s}
                        </div>
                      );
                    })}
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: two}}>
                    {crowd.map((c, i) => (
                      <g key={i}>
                        <Fig t={t} x={c.x} y={c.y} s={c.s * 1.1} color={c.lit ? C.goldHi : GRAY} ph={c.ph} o={c.lit ? 1 : 0.55} />
                        {!c.lit && <text x={c.x + 10} y={c.y - 250} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.dim}>……</text>}
                      </g>
                    ))}
                  </svg>
                  <Tag x={960} y={150} o={P('502', 1.4)} text="できる男は、驚くほど少ない" color={C.crimsonHi} size={48} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 503〜504：40代・50代・60代 → 理由は2つ ===== */}
          <Shot t={t} w={[S('503') - 0.3, E('504') + 0.5]} enter="whipL" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const two = P('504', -0.1, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - two}}>
                    {[0, 1, 2].map((i) => (
                      <g key={i} opacity={P('503', 0.3 + i * 0.6)}>
                        <Bust t={t} x={480 + i * 480} y={620} s={1.6} color={MAN} ph={i} />
                        <path d={`M${480 + i * 480 + 90},440 Q${480 + i * 480 + 200},380 ${480 + i * 480 + 160},330`} fill="none" stroke={C.dim} strokeWidth={4} />
                        <text x={480 + i * 480 + 160} y={310} textAnchor="middle" fontFamily={SANS} fontSize={44} fill={C.dim}>……</text>
                      </g>
                    ))}
                  </svg>
                  {['40代', '50代', '60代'].map((s, i) => <Tag key={s} x={480 + i * 480} y={780} o={P('503', 0.3 + i * 0.6) * (1 - two)} text={s} color={C.gold} size={56} w={260} />)}
                  <div style={{position: 'absolute', left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', gap: 120, opacity: two}}>
                    {['理由 1', '理由 2'].map((s, i) => {
                      const p = ramp(t, S('504') + i * 0.35, S('504') + 0.4 + i * 0.35);
                      return (
                        <div key={s} style={{width: 420, height: 420, borderRadius: 20, border: `3px solid ${C.gold}`, background: 'rgba(16,20,36,0.9)', textAlign: 'center', transform: `perspective(1200px) rotateY(${(1 - p) * 90}deg)`,
                          boxShadow: `0 0 40px rgba(217,179,106,0.25)`}}>
                          <div style={{fontFamily: SANS, fontSize: 40, color: C.gold, letterSpacing: 8, marginTop: 70}}>{s}</div>
                          <div style={{fontFamily: SERIF, fontSize: 180, color: C.ink, marginTop: 20}}>？</div>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 505：「頼んだら迷惑」「どうせ断られる」の思い込み ===== */}
          <Shot t={t} w={[S('505') - 0.4, E('505') + 0.45]} enter="flip" exit="whipL" cam={[1.0, 1.08]}>
            {(() => (
              <>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <Bust t={t} x={960} y={780} s={2.6} color={MAN} ph={0.3} />
                  {[0, 1, 2].map((i) => <circle key={i} cx={1120 + i * 50} cy={500 - i * 50} r={12 + i * 6} fill="rgba(243,236,224,0.25)" opacity={P('505', 0.3 + i * 0.15)} />)}
                </svg>
                <Tag x={560} y={200} o={P('505', 0.4)} text="理由 1" color={C.gold} size={34} w={220} />
                <Say x={300} y={300} p={P('505', 0.6)} text="頼んだら迷惑をかける" w={600} size={46} tone="calm" tail="r" />
                <Say x={1080} y={180} p={P('505', 1.8)} text="どうせ断られる" w={520} size={50} tone="calm" tail="l" />
              </>
            ))()}
          </Shot>

          {/* ===== 506：実験記録（見知らぬ人に頼みごと）。予想と実際の筒、その差が最大50パーセント ===== */}
          <Shot t={t} w={[S('506') - 0.3, E('506') + 0.5]} enter="whipL" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const f1 = P('506', 1.6, 1.6), f2 = P('506', 2.4, 1.6), gap = P('506', 3.4, 0.6);
              const n = Math.round(ramp(t, S('506') + 3.4, S('506') + 4.6) * 50);
              const Hh = 520, top = 220, x1 = 1110, x2 = 1500, W = 150;
              const lv1 = 0.36 * f1, lv2 = 0.86 * f2;
              const cyl = (x: number, lv: number, col: string, col2: string, label: string) => (
                <g>
                  <rect x={x} y={top + Hh * (1 - lv)} width={W} height={Hh * lv} fill={col} style={{filter: `drop-shadow(0 0 18px ${col})`}} opacity={0.9} />
                  <ellipse cx={x + W / 2} cy={top + Hh * (1 - lv)} rx={W / 2} ry={9} fill={col2} opacity={lv > 0 ? 1 : 0} />
                  <rect x={x} y={top} width={W} height={Hh} rx={8} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.75)" strokeWidth={3} />
                  {Array.from({length: 11}, (_, i) => <line key={i} x1={x + W - (i % 5 === 0 ? 46 : 26)} x2={x + W - 4} y1={top + Hh - (Hh * i) / 10} y2={top + Hh - (Hh * i) / 10} stroke="rgba(255,245,230,0.6)" strokeWidth={2} />)}
                  <rect x={x - 20} y={top + Hh} width={W + 40} height={14} rx={4} fill="rgba(255,245,230,0.55)" />
                  <text x={x + W / 2} y={top + Hh + 64} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>{label}</text>
                </g>
              );
              const yA = top + Hh * (1 - lv1), yB = top + Hh * (1 - lv2);
              return (
                <>
                  <RecordCard t={t} t0={S('506') - 0.1} no="01" title="実験記録" x={110} y={230} width={760}
                    rows={[['方法', '見知らぬ人に頼みごと'], ['測定', '引き受けてもらえる確率'], ['結果', '頼む側は低く見積もった']]} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {cyl(x1, lv1, COLD, '#bfeaff', '頼む側の予想')}
                    {cyl(x2, lv2, C.gold, C.goldHi, '実際')}
                    <g opacity={gap}>
                      <line x1={x1 + W + 10} x2={x2 + W + 40} y1={yA} y2={yA} stroke={C.crimsonHi} strokeWidth={3} strokeDasharray="10 8" />
                      <line x1={x2 + W + 10} x2={x2 + W + 40} y1={yB} y2={yB} stroke={C.crimsonHi} strokeWidth={3} />
                      <line x1={x2 + W + 30} x2={x2 + W + 30} y1={yB} y2={yA} stroke={C.crimsonHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: x2 + W + 50, top: (yA + yB) / 2 - 70, opacity: gap, fontFamily: SERIF, color: C.crimsonHi, textShadow: `0 0 20px ${C.crimson}`, whiteSpace: 'nowrap'}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 4}}>最大</div>
                    <span style={{fontSize: 96}}>{n}</span><span style={{fontSize: 40}}>%</span>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 4}}>低く見積もり</div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 507：相手の負担ばかり気にする（天秤）→ 頼めば案外すんなり ===== */}
          <Shot t={t} w={[S('507') - 0.4, E('507') + 0.45]} enter="blur" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const real = P('507', 2.6, 1.0);
              const tilt = -16 * (1 - real) + 4 * real + Math.sin(t * 1.5) * 1.5;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Balance x={760} y={330} tilt={tilt} left="相手の負担" right="案外すんなり" lw={1 - 0.7 * real} rw={0.3 + 0.5 * real} />
                    <Fig t={t} x={1560} y={880} s={1.7} color={WOMAN} female dir={-1} ph={1.3} o={real} />
                  </svg>
                  <Say x={1380} y={300} p={P('507', 3.2)} text="いいですよ" w={380} size={46} tone="her" tail="r" />
                  <Tag x={760} y={110} o={P('507', 0.3) * (1 - P('507', 2.1, 0.3))} text="気にしているのは、こっちばかり" color={C.gold} size={40} w={800} />
                  <Tag x={760} y={110} o={P('507', 2.5, 0.4)} text="現実を見落としている" color={C.crimsonHi} size={44} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 508：「頼むと格好悪い」「弱く見られる」というプライド ===== */}
          <Shot t={t} w={[S('508') - 0.4, E('508') + 0.45]} enter="whipL" exit="whipL" cam={[1.0, 1.08]}>
            {(() => (
              <>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <Fig t={t} x={760} y={900} s={2.2} color={MAN} ph={0.2} />
                  {/* 鏡 */}
                  <rect x={1160} y={220} width={380} height={640} rx={190} fill="rgba(127,216,255,0.06)" stroke="#9aa2c4" strokeWidth={6} />
                  <Fig t={t} x={1350} y={800} s={1.6} color={GRAY} dir={-1} droop={0.8} ph={0.2} o={0.7} />
                </svg>
                <Tag x={500} y={190} o={P('508', 0.3)} text="理由 2" color={C.gold} size={34} w={220} />
                <Tag x={760} y={290} o={P('508', 0.6)} text="頼むと格好悪い" color={C.crimsonHi} size={46} w={520} />
                <Tag x={1350} y={130} o={P('508', 1.6)} text="弱く見られる" color={C.crimsonHi} size={46} w={440} />
              </>
            ))()}
          </Shot>

          {/* ===== 509：仕事でも生活でも「与える側」「正解を出す側」に立ってきた ===== */}
          <Shot t={t} w={[S('509') - 0.4, E('509') + 0.45]} enter="whipL" exit="zoom" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const g = P('509', 2.0, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M760,620 L1160,620 L1200,700 L720,700 Z" fill="#2a3152" stroke={C.gold} strokeWidth={3} />
                    <Fig t={t} x={960} y={620} s={1.7} color={MAN} ph={0.6} />
                    {[300, 520, 1400, 1620].map((x, i) => (
                      <g key={i}>
                        <Fig t={t} x={x} y={900} s={1.2} color={GRAY} ph={i} o={0.8} />
                        <path d={`M960,380 Q${(960 + x) / 2},${300} ${x},${640}`} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 60} opacity={g} />
                        <circle cx={x} cy={600} r={14} fill={C.goldHi} opacity={g * (0.5 + 0.5 * Math.sin(t * 4 + i))} />
                      </g>
                    ))}
                  </svg>
                  <Tag x={620} y={160} o={P('509', 2.4)} text="与える側" color={C.goldHi} size={52} w={400} />
                  <Tag x={1300} y={160} o={P('509', 3.4)} text="正解を出す側" color={C.goldHi} size={52} w={480} />
                  <Tag x={960} y={790} o={P('509', 0.6)} text="仕事でも、普段の生活でも" color={C.gold} size={36} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 510：女性の前でも完璧でいようとする（鎧を着る）。頼る＝立場が下がる気がする ===== */}
          <Shot t={t} w={[S('510') - 0.4, E('510') + 0.45]} enter="zoom" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const arm = P('510', 0.4, 2.6), step = P('510', 3.2, 1.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={640} y={640} s={2.6} color={MAN} ph={0.4} />
                    <Armor x={640} y={640 + Math.sin(t * 1.6 + 0.4) * 3} p={arm} s={2.6} t={t} />
                    {/* 立場の階段 */}
                    <g opacity={step}>
                      {[0, 1, 2].map((i) => <rect key={i} x={1180 + i * 160} y={420 + i * 120} width={160} height={480 - i * 120} fill="#2a3152" stroke={C.gold} strokeWidth={2} />)}
                      <Fig t={t} x={1260 + 160 * ramp(t, S('510') + 4.2, S('510') + 5.2)} y={420 + 120 * ramp(t, S('510') + 4.2, S('510') + 5.2)} s={0.9} color={MAN} droop={0.5} />
                      <path d="M1290,330 Q1400,300 1440,430" fill="none" stroke={C.crimsonHi} strokeWidth={5} markerEnd="" />
                      <path d="M1430,410 L1442,440 L1456,412" fill="none" stroke={C.crimsonHi} strokeWidth={5} />
                    </g>
                  </svg>
                  <Tag x={640} y={170} o={P('510', 0.6)} text="完璧でいようとする" color={C.goldHi} size={44} w={560} />
                  <Tag x={1420} y={170} o={step} text="頼る ＝ 立場が下がる？" color={C.crimsonHi} size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 511〜513：ハーバード大学などの研究。助言を求める人のほうが「有能」 ===== */}
          <Shot t={t} w={[S('511') - 0.3, E('513') + 0.4]} enter="flip" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const ask = P('512', 0.2, 0.5), badge = P('512', 1.6, 0.6), proud = P('513', 0.3, 0.8);
              return (
                <>
                  <RecordCard t={t} t0={S('511') + 0.2} no="02" title="実験記録" x={90} y={180} width={820}
                    rows={[['研究', 'ハーバード大学など'], ['方法', 'アドバイスや意見を求める'], ['結果', '求めない人より「有能」と評価']]} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={1150} y={640} s={1.6} color={MAN} ph={0.2} />
                    <Bust t={t} x={1650} y={640} s={1.6} color={GRAY} ph={1.4} o={0.9} />
                    <g opacity={proud}>
                      <circle cx={1650} cy={560} r={150 + 8 * Math.sin(t * 3)} fill="none" stroke={C.goldHi} strokeWidth={5} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}} />
                    </g>
                    <g opacity={badge} transform={`translate(1150,${360 - 10 * badge})`}>
                      <circle r={58} fill="rgba(217,179,106,0.2)" stroke={C.goldHi} strokeWidth={5} />
                      <text y={16} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={C.goldHi}>有能</text>
                    </g>
                  </svg>
                  <Say x={980} y={150 + 0 * ask} p={ask} out={badge} text="どう思いますか？" w={420} size={40} tone="calm" tail="r" />
                  <Tag x={1650} y={330} o={proud} text="知恵を認めてくれた" color={C.goldHi} size={36} w={420} />
                  <Tag x={960} y={830} o={P('511', 1.0) * (1 - P('512', 0))} text="その真逆" color={C.crimsonHi} size={52} w={400} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 514〜516：ただし条件がある。詳しくない分野で頼むと評価は下がる → 相手が得意なことで頼る ===== */}
          <Shot t={t} w={[S('514') - 0.3, E('516') + 0.45]} enter="whipL" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const r1 = P('515', 0.2, 0.5), r2 = P('516', 0.1, 0.5), st = P('516', 1.6, 0.25);
              const down = P('515', 1.0, 1.2);
              return (
                <>
                  <Tag x={960} y={80} o={P('514', 0.1)} text="ただし、1つだけ条件" color={C.gold} size={50} w={700} />
                  {/* 514：条件はまだ伏せる（鍵穴） */}
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: P('514', 0.2, 0.5) * (1 - r1)}}>
                    <g transform={`translate(960,520) scale(${1 + 0.03 * Math.sin(t * 3)})`}>
                      <circle r={200} fill="rgba(16,20,36,0.9)" stroke={C.goldHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 30px ${C.gold})`}} />
                      <circle cy={-40} r={50} fill={C.goldHi} />
                      <path d="M-30,-10 L30,-10 L50,110 L-50,110 Z" fill={C.goldHi} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 260, top: 240, width: 1400}}>
                    {[
                      {k: '詳しくない分野で頼む', v: '評価は下がる', c: C.crimsonHi, p: r1, mark: '×'},
                      {k: '相手が得意なことで頼る', v: '', c: C.goldHi, p: r2, mark: '○'},
                    ].map((row, i) => (
                      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 40, marginBottom: 60, opacity: row.p, transform: `translateX(${(1 - row.p) * -80}px)`, padding: '30px 40px', borderRadius: 14, border: `3px solid ${row.c}`, background: 'rgba(16,20,36,0.9)'}}>
                        <div style={{fontFamily: SERIF, fontSize: 110, color: row.c, width: 120, textAlign: 'center', textShadow: `0 0 24px ${row.c}`}}>{row.mark}</div>
                        <div style={{fontFamily: SERIFB, fontSize: 58, color: C.ink, flex: 1}}>{row.k}</div>
                        <div style={{fontFamily: SERIFB, fontSize: 48, color: row.c, display: 'flex', alignItems: 'center', gap: 14}}>
                          {i === 0 && (
                            <svg width={60} height={90}><path d={`M30,${10} L30,${10 + 60 * down} M8,${48 + 30 * down} L30,${70 + 20 * down} L52,${48 + 30 * down}`} fill="none" stroke={row.c} strokeWidth={8} strokeLinecap="round" /></svg>
                          )}
                          {row.v}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Stamp x={1420} y={800} p={st} text="絶対条件" color={C.goldHi} size={72} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 517〜519：謙虚なのではない。完璧な壁に、女性の入る隙がない ===== */}
          <Shot t={t} w={[S('517') - 0.3, E('519') + 0.4]} enter="iris" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const build = ramp(t, S('517'), S('518') + 1.6);
              const search = ramp(t, S('519'), E('519'));
              const rows = 11, cols = 5, bw = 124, bh = 60;
              const wx = 650, wy = 910;
              const scanY = wy - bh * rows * (0.2 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.4)));
              return (
                <>
                  <Tag x={960} y={90} o={P('517', 0.2) * (1 - P('518', 0))} text="謙虚" color={GRAY} size={56} w={320} strike={P('517', 1.4, 0.5)} />
                  <Tag x={960} y={90} o={P('518', 0.2) * (1 - P('519', 0))} text="入り込む隙を、与えていない" color={C.crimsonHi} size={48} w={800} />
                  <Tag x={960} y={90} o={P('519', 0.4)} text="何でも先回り、完璧な段取り" color={C.goldHi} size={44} w={800} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {Array.from({length: rows * cols}, (_, i) => {
                      const r = Math.floor(i / cols), c = i % cols;
                      const q = cl(build * rows * cols - i);
                      return q > 0 ? (
                        <rect key={i} x={wx + c * bw + (r % 2) * 0 - 0} y={wy - (r + 1) * bh - (1 - q) * 60} width={bw - 6} height={bh - 6} rx={4} opacity={q}
                          fill="rgba(170,178,204,0.35)" stroke={C.gold} strokeWidth={2} />
                      ) : null;
                    })}
                    <Fig t={t} x={1580} y={900} s={1.8} color={MAN} dir={-1} ph={0.5} />
                    <Fig t={t} x={380 + Math.sin(t * 0.8) * 120 * search} y={900} s={1.6} color={WOMAN} female walk={search > 0 ? 1 : 0} dir={Math.cos(t * 0.8) > 0 || search === 0 ? 1 : -1} ph={1.2} />
                    <g opacity={search}>
                      <circle cx={wx + 2 * bw - 3} cy={scanY} r={60} fill="none" stroke="#ff7aa8" strokeWidth={4} strokeDasharray="10 8" />
                      <text x={wx - 40} y={scanY + 16} textAnchor="end" fontFamily={SERIF} fontSize={64} fill="#ff7aa8">？</text>
                    </g>
                  </svg>
                  <Tag x={380} y={330} o={search} text="私の居場所は？" color="#ff7aa8" size={40} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 520：（経験則）隙のない男は、尊敬はされても恋の対象にならない ===== */}
          <Shot t={t} w={[S('520') - 0.3, E('520') + 0.4]} enter="punch" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const g1 = P('520', 0.2, 0.8), g2 = P('520', 1.0, 0.8);
              return (
                <div style={{position: 'absolute', left: 360, top: 300, width: 1200, display: 'flex', justifyContent: 'space-between'}}>
                  {[['尊敬', g1, 0.9, C.goldHi], ['恋', g2, 0.04, C.crimsonHi]].map(([k, p, v, c], i) => (
                    <div key={i} style={{width: 520, opacity: 0.3 + 0.7 * (p as number)}}>
                      <div style={{fontFamily: SERIF, fontSize: 80, color: C.ink, textAlign: 'center', marginBottom: 20}}>{k as string}</div>
                      <div style={{height: 70, borderRadius: 35, border: `3px solid ${c as string}`, background: 'rgba(8,10,20,0.7)', overflow: 'hidden'}}>
                        <div style={{height: '100%', width: `${(v as number) * (p as number) * 100}%`, background: c as string, boxShadow: `0 0 20px ${c as string}`}} />
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </Shot>

          {/* ===== 521：章のしめの反応式（プライド ＋ 頼まない → 忘れられる）。男の影が薄れる ===== */}
          <Shot t={t} w={[S('521') - 0.3, duration + 1]} enter="zoom" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const fade = P('521', 1.2, 2.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={960} y={950} s={1.5} color={MAN} o={0.9 * (1 - 0.85 * fade)} />
                    <Armor x={960} y={950 - 1.5 * 175} p={1} s={0.62 * 1.5 / 1.5} t={t} />
                    {Array.from({length: 26}, (_, i) => {
                      const a = (i * 2.39) % 6.28, d = 60 + ((i * 37) % 160) * fade;
                      return <circle key={i} cx={960 + Math.cos(a) * d} cy={800 + Math.sin(a) * d * 0.7 - fade * 120} r={4} fill={MAN} opacity={fade * (1 - fade * 0.6)} />;
                    })}
                  </svg>
                  <EqCard t={t} a={S('521') - 0.1} terms={[['プライド', C.goldHi], ['頼まない', C.ink]]} result={['忘れられる', C.crimsonHi]} y={110} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 強調テロップ */}
        {TEL.map((x, i) => <TelopX key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu8C: React.FC<Body8CProps> = (p) => {
  useFonts();
  return <Body8C {...p} />;
};
