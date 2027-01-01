// 恋と欲の化学 rikutsu-010「好条件でも選ばれない 40代・50代のマチアプ」共通部品。rikutsu-008 の部品（場面の出入り・人影・テロップ）を引き継ぎ、
// 010 の新しい工夫「スマホのアプリ画面そのものを主役にする演出」（プロフィールカード・スワイプ・年齢フィルター・恋愛対象外フォルダ・罠トラッカー）を足す。
// 絵はすべて SVG/HTML の自作。アプリ名は文字だけで、実在アプリのロゴ・画面は使わない。数字は台本にあるものだけ。
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SERIF, SANS, cl, ramp, fadeWin, rng} from '../rikutsu/Intro';
export {C, SERIF, SANS, cl, ramp, fadeWin, rng};
export {useFonts, LabBackground, Telop, Subs} from '../rikutsu/Intro';
export type {Line, Sub, TelopWin} from '../rikutsu/Intro';

export const SERIFB = 'RSerifB, serif';
export const GREEN = '#7dffb0';
export const MAN = '#cfd8ea', WOMAN = '#f3c9c2', COLD = '#7fd8ff', GRAY = '#6d7387', PERSON = '#d9d2c3', OTHER = '#a9b8d6';
export const out3 = (x: number) => 1 - Math.pow(1 - cl(x), 3);

// ---------- 場面の入り方・出方とカメラ（007 と同じ型。字幕の安全域 SAFE で上へ寄せる） ----------
export type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
export type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
export const SAFE = 0.88;
export const Shot: React.FC<{t: number; w: readonly [number, number]; enter?: Enter; exit?: Exit; cam?: [number, number, number?, number?, number?, number?]; children: React.ReactNode}> = ({t, w, enter = 'fade', exit = 'fade', cam = [1, 1.04], children}) => {
  const [a, b] = w;
  if (t < a || t > b) return null;
  const d = 0.55;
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

// ---------- 人のシルエット（顔なし。呼吸・首・まばたき・歩く） ----------
export const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; lean?: number; droop?: number; reach?: number}> = ({t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, lean = 0, droop = 0, reach = 0}) => {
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
        <g transform={`rotate(${-a * 18 + Math.sin(t * 1.3 + ph) * 3 - reach * 75},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} /></g>
      </g>
    </g>
  );
};
/** 胸から上の人影 */
export const Bust: React.FC<{x: number; y: number; s?: number; color: string; female?: boolean; o?: number; t: number; ph?: number; bow?: number}> = ({x, y, s = 1, color, female, o = 1, t, ph = 0, bow = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.6 + ph) * 3}) scale(${s})`} opacity={o}>
    <path d="M-80,90 Q-80,20 -40,8 L40,8 Q80,20 80,90 Z" fill={color} />
    <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 4 + bow * 14},0,-10)`}>
      <circle cx={0} cy={-36} r={40} fill={color} />
      {female && <path d="M-42,-40 Q-40,-92 4,-86 Q46,-84 44,-34 Q44,6 30,20 L22,-20 Q0,-60 -20,-20 L-30,22 Q-46,4 -42,-40 Z" fill={color} opacity={0.85} />}
    </g>
  </g>
);
/** 18世紀の服装の影（フランクリンは肩までの髪、議員は巻き毛のかつら） */
export const Fig18: React.FC<{t: number; x: number; y: number; s?: number; color: string; wig?: boolean; ph?: number; dir?: 1 | -1; arm?: number; o?: number; walk?: number; cross?: number}> = ({t, x, y, s = 1, color, wig, ph = 0, dir = 1, arm = 0, o = 1, walk = 0, cross = 0}) => {
  const a = Math.sin(t * 4 + ph) * walk;
  const bob = Math.sin(t * 1.6 + ph) * 2.5 + Math.abs(Math.cos(t * 4 + ph)) * 4 * walk;
  const nod = Math.sin(t * 0.8 + ph) * 3;
  const blink = ((t + ph) % 3.1) < 0.12 ? 0.1 : 1;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 18},0,-86)`}><rect x={-15} y={-90} width={14} height={92} rx={6} fill={color} /><ellipse cx={-4} cy={2} rx={15} ry={6} fill={color} /></g>
      <g transform={`rotate(${-a * 18},0,-86)`}><rect x={1} y={-90} width={14} height={92} rx={6} fill={color} opacity={0.8} /><ellipse cx={14} cy={2} rx={15} ry={6} fill={color} opacity={0.8} /></g>
      {/* 前が斜めに切れ、後ろに燕尾が垂れる18世紀の上着 */}
      <path d="M-24,-162 L22,-162 L27,-112 L14,-84 L-2,-90 L-12,-44 L-40,-40 L-32,-110 Z" fill={color} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={6} cy={-146 + i * 20} r={2.4} fill="#1a1426" opacity={0.5} />)}
      <path d="M-8,-164 L8,-164 L4,-146 L-4,-146 Z" fill="#f3ece0" opacity={0.55} />
      <g transform={`rotate(${nod},0,-170)`}>
        <circle cx={2} cy={-186} r={21} fill={color} />
        {wig ? (
          <g fill={color}>
            {[0, 1, 2].map((i) => <circle key={i} cx={-18} cy={-188 + i * 13} r={9} />)}
            <path d="M-22,-200 Q0,-216 22,-198 L-20,-196 Z" />
            <path d="M-26,-170 L-40,-150 L-30,-148 Z" />
          </g>
        ) : (
          <path d="M-20,-198 Q-32,-168 -22,-148 L-8,-152 Q-14,-176 -6,-200 Z" fill={color} />
        )}
        <ellipse cx={13} cy={-188} rx={2.6} ry={3.6 * blink} fill="#1a1426" />
      </g>
      {cross > 0 ? (
        <rect x={-30} y={-128} width={60} height={14} rx={7} fill={color} opacity={0.95} style={{filter: 'brightness(0.85)'}} />
      ) : (
        <g transform={`rotate(${-arm * 70 + Math.sin(t * 1.2 + ph) * 3},12,-152)`}><rect x={6} y={-154} width={14} height={72} rx={7} fill={color} opacity={0.9} /></g>
      )}
    </g>
  );
};
export const Heart: React.FC<{x: number; y: number; s?: number; color?: string; o?: number; outline?: boolean}> = ({x, y, s = 1, color = C.crimsonHi, o = 1, outline}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z"
    fill={outline ? 'none' : color} stroke={outline ? color : undefined} strokeWidth={outline ? 3 : undefined} strokeDasharray={outline ? '6 6' : undefined} style={outline ? undefined : {filter: `drop-shadow(0 0 10px ${color})`}} />
);
export const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; w?: number; strike?: number; fg?: string}> = ({x, y, o, text, color = C.gold, size = 34, w = 600, strike = 0, fg = C.ink}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: fg, letterSpacing: 3, padding: '10px 26px', border: `1.5px solid ${color}`, borderRadius: 6, background: 'rgba(8,10,20,0.78)', whiteSpace: 'nowrap'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );
export const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`, background: 'rgba(8,10,20,0.35)'}}>{text}</div>
  );
export const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 820, o = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '5px solid rgba(255,245,230,0.8)', background: 'linear-gradient(170deg, #1a2140, #080a14)',
    boxShadow: '0 0 70px rgba(140,170,255,0.3)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w / 2 - 50, top: 16, width: 100, height: 12, borderRadius: 6, background: 'rgba(255,245,230,0.4)'}} />
    {children}
  </div>
);
export const Bubble: React.FC<{x: number; y: number; p: number; text: string; me?: boolean; size?: number; read?: number; w?: number; gray?: number}> = ({x, y, p, text, me, size = 30, read = 0, w = 380, gray = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: me ? x - w : x, top: y, width: w, display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 10,
      opacity: cl(p * 1.5), transform: `translateY(${(1 - p) * 26}px) scale(${0.85 + 0.15 * p})`, transformOrigin: me ? 'right bottom' : 'left bottom', filter: gray ? `grayscale(${gray})` : undefined}}>
      {me && read > 0 && <span style={{fontFamily: SANS, fontSize: 20, color: C.dim, opacity: read, whiteSpace: 'nowrap'}}>既読</span>}
      <span style={{fontFamily: SANS, fontSize: size, lineHeight: 1.35, padding: '14px 22px', borderRadius: 26, whiteSpace: 'nowrap',
        background: me ? '#e9dcc0' : '#2c3458', color: me ? '#2a2016' : C.ink, boxShadow: '0 8px 22px rgba(0,0,0,0.35)'}}>{text}</span>
    </div>
  );
/** 吹き出し（語りのセリフ。尾つき） */
export const Say: React.FC<{x: number; y: number; p: number; lines: string[]; size?: number; tail?: 'l' | 'r' | 'b'; gold?: boolean; think?: boolean}> = ({x, y, p, lines, size = 40, tail = 'b', gold, think}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${0.8 + 0.2 * out3(p)})`, transformOrigin: tail === 'l' ? '0% 100%' : tail === 'r' ? '100% 100%' : '50% 100%', opacity: cl(p * 1.6)}}>
      <div style={{position: 'relative', padding: '22px 34px', borderRadius: think ? 60 : 28, background: gold ? 'rgba(255,214,150,0.16)' : 'rgba(26,32,58,0.92)', border: `2px ${think ? 'dashed' : 'solid'} ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`,
        boxShadow: gold ? `0 0 40px rgba(255,190,90,0.35)` : '0 10px 30px rgba(0,0,0,0.45)'}}>
        {lines.map((s, i) => <div key={i} style={{fontFamily: SERIFB, fontSize: size, color: gold ? C.goldHi : C.ink, whiteSpace: 'nowrap', lineHeight: 1.4, letterSpacing: 2}}>{s}</div>)}
        {!think && <div style={{position: 'absolute', width: 26, height: 26, background: gold ? '#3a2e1c' : 'rgba(26,32,58,0.92)', borderRight: `2px solid ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`, borderBottom: `2px solid ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`,
          bottom: -14, left: tail === 'l' ? 40 : tail === 'r' ? undefined : 'calc(50% - 13px)', right: tail === 'r' ? 40 : undefined, transform: 'rotate(45deg)'}} />}
        {think && [0, 1].map((i) => <div key={i} style={{position: 'absolute', bottom: -30 - i * 26, left: `calc(${tail === 'r' ? 80 : 20}% - ${10 - i * 3}px)`, width: 20 - i * 7, height: 20 - i * 7, borderRadius: 20, border: `2px dashed ${gold ? C.goldHi : 'rgba(255,245,230,0.7)'}`}} />)}
      </div>
    </div>
  );

// ---------- 008 の小物 ----------
export const Candle: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-50} rx={90} ry={90} fill={C.goldHi} opacity={0.14 + 0.05 * Math.sin(t * 9)} style={{filter: 'blur(22px)'}} />
    <rect x={-10} y={-30} width={20} height={40} rx={3} fill="#e8dcc4" />
    <path d={`M0,-64 Q${9 + Math.sin(t * 11) * 3},-46 0,-32 Q${-9 + Math.sin(t * 13) * 2},-46 0,-64 Z`} fill={C.goldHi} style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />
  </g>
);
export const Glass: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-24,-90 L24,-90 Q22,-44 0,-36 Q-22,-44 -24,-90 Z" fill="rgba(196,22,46,0.35)" stroke="rgba(255,245,230,0.75)" strokeWidth={2.5} />
    <path d="M-20,-70 L20,-70 Q18,-46 0,-40 Q-18,-46 -20,-70 Z" fill={C.crimson} opacity={0.8} />
    <line x1={0} y1={-36} x2={0} y2={0} stroke="rgba(255,245,230,0.75)" strokeWidth={2.5} />
    <line x1={-16} y1={0} x2={16} y2={0} stroke="rgba(255,245,230,0.75)" strokeWidth={2.5} />
  </g>
);
/** 暗いレストランの席（テーブル中心が原点） */
export const Dinner: React.FC<{t: number; x: number; y: number; s?: number; man?: number; woman?: number; chair?: number; lamp?: number; bow?: number}> = ({t, x, y, s = 1, man = 1, woman = 1, chair = 0, lamp = 1, bow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs>
      <linearGradient id="d8cone" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={C.goldHi} stopOpacity={0.32} />
        <stop offset="1" stopColor={C.goldHi} stopOpacity={0} />
      </linearGradient>
    </defs>
    <g opacity={lamp}>
      <line x1={0} y1={-900} x2={0} y2={-420} stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
      <path d="M-56,-400 L56,-400 L30,-440 L-30,-440 Z" fill="#2a2234" stroke={C.gold} strokeWidth={2} />
      <path d="M-56,-400 L-380,60 L380,60 L56,-400 Z" fill="url(#d8cone)" opacity={0.85 + 0.15 * Math.sin(t * 2.3)} />
    </g>
    {chair > 0 && <path d="M180,-130 Q230,-170 280,-130 L290,50 L170,50 Z" fill="none" stroke="rgba(243,201,194,0.45)" strokeWidth={4} strokeDasharray="10 8" opacity={chair} />}
    <Bust t={t} x={-240} y={-92} s={1.5} color={MAN} o={man} />
    <Bust t={t} x={240} y={-92} s={1.5} color={WOMAN} female o={woman} ph={2} bow={-bow} />
    <ellipse cx={0} cy={48} rx={390} ry={58} fill="#221a2a" stroke="rgba(217,179,106,0.45)" strokeWidth={2} />
    <path d="M-370,52 L-330,230 L330,230 L370,52 Z" fill="#17121d" />
    <Glass x={-120} y={36} />
    <Glass x={130} y={36} />
    <Candle x={0} y={40} t={t} />
  </g>
);
export const GiftBox: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-70} width={100} height={70} rx={4} fill={C.crimson} stroke={C.goldHi} strokeWidth={2} />
    <rect x={-56} y={-88} width={112} height={22} rx={4} fill={C.crimsonHi} stroke={C.goldHi} strokeWidth={2} />
    <rect x={-8} y={-88} width={16} height={88} fill={C.goldHi} />
    <path d="M0,-88 Q-30,-120 -36,-96 Q-30,-84 0,-88 Q30,-120 36,-96 Q30,-84 0,-88" fill="none" stroke={C.goldHi} strokeWidth={5} />
  </g>
);
export const Wallet: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} style={{filter: `drop-shadow(0 0 24px ${C.gold})`}}>
    <rect x={-150} y={-100} width={300} height={200} rx={26} fill="#3a2a18" stroke={C.goldHi} strokeWidth={5} />
    <path d="M-150,-30 L60,-30 Q80,-30 80,-10 L80,40 Q80,60 60,60 L-150,60" fill="#4d3820" stroke={C.goldHi} strokeWidth={4} />
    <circle cx={50} cy={15} r={12} fill={C.goldHi} />
    <rect x={-120} y={-118} width={180} height={30} rx={6} fill={C.goldHi} opacity={0.8} />
  </g>
);
export const Card: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-38} width={120} height={76} rx={8} fill={C.gold} stroke={C.goldHi} strokeWidth={2} />
    <rect x={-60} y={-22} width={120} height={14} fill="#3a2a18" />
    <rect x={-46} y={8} width={28} height={20} rx={3} fill={C.goldHi} />
  </g>
);
export const Fork: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.goldHi}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke={color} strokeWidth={6} strokeLinecap="round" fill="none">
    <path d="M-22,-40 L-22,-10 Q-22,4 -12,6 L-12,44 M-30,-40 L-30,-12 M-14,-40 L-14,-12" />
    <path d="M18,-40 Q34,-20 22,8 L22,44" />
  </g>
);
export const Cal: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.goldHi}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke={color} strokeWidth={5} fill="none">
    <rect x={-40} y={-34} width={80} height={72} rx={8} />
    <line x1={-40} y1={-12} x2={40} y2={-12} />
    <line x1={-20} y1={-44} x2={-20} y2={-24} /><line x1={20} y1={-44} x2={20} y2={-24} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-22 + i * 22} cy={10} r={4} fill={color} />)}
  </g>
);
/** 伏せ札（答えを見せない） */
export const FaceDown: React.FC<{t: number; x: number; y: number; w?: number; h?: number; p: number; mark?: string; ph?: number}> = ({t, x, y, w = 360, h = 500, p, mark = '〇〇', ph = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: cl(p * 1.5), transform: `perspective(1600px) rotateY(${(1 - out3(p)) * 80 + Math.sin(t * 1.2 + ph) * 5}deg) translateY(${Math.sin(t * 1.5 + ph) * 8}px)`,
      borderRadius: 22, background: 'linear-gradient(160deg, #4a0a18, #1c0610)', border: `3px solid ${C.goldHi}`, boxShadow: `0 0 50px rgba(196,22,46,0.5), inset 0 0 40px rgba(217,179,106,0.2)`, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', opacity: 0.35}}>
        {Array.from({length: 30}, (_, i) => {
          const cx = (i % 5) * (w / 4), cy = Math.floor(i / 5) * (h / 5);
          return <circle key={i} cx={cx} cy={cy} r={34} fill="none" stroke={C.gold} strokeWidth={1.4} />;
        })}
      </svg>
      <div style={{position: 'absolute', inset: 18, borderRadius: 14, border: `1.5px solid ${C.gold}`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 70, textAlign: 'center', fontFamily: SERIF, fontSize: w * 0.3, color: '#fff', letterSpacing: 4, textShadow: `0 0 30px ${C.key}`}}>{mark}</div>
    </div>
  );
/** 表に返る札（理由など） */
export const FlipCard: React.FC<{t: number; x: number; y: number; w?: number; h?: number; p: number; flip: number; back: string; front: string[]; ph?: number; size?: number}> = ({t, x, y, w = 420, h = 520, p, flip, back, front, ph = 0, size = 50}) => {
  if (p <= 0) return null;
  const ang = flip * 180;
  const showFront = ang > 90;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: cl(p * 1.5), transform: `perspective(1600px) translateY(${(1 - out3(p)) * 80 + Math.sin(t * 1.4 + ph) * 6}px) rotateY(${showFront ? ang - 180 : ang}deg)`,
      borderRadius: 22, border: `3px solid ${showFront ? C.goldHi : C.gold}`, overflow: 'hidden',
      background: showFront ? 'linear-gradient(160deg, rgba(40,30,20,0.95), rgba(12,10,8,0.95))' : 'linear-gradient(160deg, #4a0a18, #1c0610)',
      boxShadow: showFront ? `0 0 60px rgba(255,190,90,0.4)` : '0 0 40px rgba(196,22,46,0.4)'}}>
      <div style={{position: 'absolute', inset: 16, borderRadius: 14, border: `1.5px solid ${C.gold}`}} />
      {!showFront ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 90, textAlign: 'center', fontFamily: SERIF, fontSize: 140, color: C.goldHi, textShadow: `0 0 30px ${C.key}`}}>{back}</div>
      ) : (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: SANS, fontSize: 26, color: C.gold, letterSpacing: 8, marginBottom: 26}}>理由 {back}</div>
          {front.map((s, i) => <div key={i} style={{fontFamily: SERIF, fontSize: size, color: '#fff', lineHeight: 1.4, whiteSpace: 'nowrap', textShadow: '0 0 20px rgba(255,190,120,0.5)'}}>{s}</div>)}
        </div>
      )}
    </div>
  );
};

// ---------- 今回の工夫：親切の流れ（2本のフラスコとパイプ） ----------
export const ERL = 'M-26,-250 L-26,-160 L-118,-8 Q-126,8 -106,8 L106,8 Q126,8 118,-8 L26,-160 L26,-250 Z';
export const FlowRig: React.FC<{t: number; x: number; y: number; s?: number; fwd: number; back: number; lM: number; lW: number; o?: number; id: string; hearts?: number; labelW?: string; labelM?: string; emptyW?: number}> = ({t, x, y, s = 1, fwd, back, lM, lW, o = 1, id, hearts = 0, labelW = '彼女', labelM = 'あなた', emptyW = 0}) => {
  if (o <= 0) return null;
  const XM = -430, XW = 430;
  const lvl = (f: number) => 8 - f * 230;
  const wave = (f: number, ph: number) => {
    const L = lvl(f);
    let d = `M-140,${L}`;
    for (let xx = -140; xx <= 140; xx += 14) d += ` L${xx},${L + Math.sin(xx / 22 + t * 3 + ph) * 4}`;
    return d + ' L140,20 L-140,20 Z';
  };
  const up = `M${XM},-250 L${XM},-330 Q${XM},-410 ${XM + 80},-410 L${XW - 80},-410 Q${XW},-410 ${XW},-330 L${XW},-250`;
  const low = `M${XW - 96},-44 Q0,170 ${XM + 96},-44`;
  const flask = (cx: number, f: number, col: string, key: string, lab: string, em = 0) => (
    <g transform={`translate(${cx},0)`}>
      <defs><clipPath id={`${id}${key}`}><path d={ERL} /></clipPath></defs>
      <ellipse cx={0} cy={-60} rx={190} ry={150} fill={col} opacity={0.08 + 0.18 * f} style={{filter: 'blur(30px)'}} />
      <g clipPath={`url(#${id}${key})`}>
        <rect x={-140} y={-260} width={280} height={290} fill="rgba(10,14,28,0.45)" />
        <path d={wave(f, cx)} fill={col} opacity={0.92} />
        {Array.from({length: 8}, (_, i) => {
          const by = 6 - ((t * (40 + i * 9) + i * 37) % 220);
          return by > lvl(f) ? <circle key={i} cx={-70 + i * 20} cy={by} r={3 + (i % 3)} fill="none" stroke="rgba(255,240,210,0.6)" strokeWidth={1.4} /> : null;
        })}
      </g>
      <path d={ERL} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.75)" strokeWidth={3.5} />
      {em > 0 && <path d={ERL} fill="none" stroke={C.crimsonHi} strokeWidth={3} strokeDasharray="10 10" opacity={em * (0.6 + 0.4 * Math.sin(t * 4))} transform="scale(1.08)" />}
      <path d="M-80,-40 Q-96,-20 -92,0" stroke="rgba(255,255,255,0.45)" strokeWidth={6} fill="none" strokeLinecap="round" />
      <text x={0} y={80} textAnchor="middle" fontFamily={SANS} fontSize={38} fill={C.ink} letterSpacing={4}>{lab}</text>
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {/* パイプ（ガラス管） */}
      {[up, low].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(255,245,230,0.5)" strokeWidth={30} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#0a0e1c" strokeWidth={22} strokeLinecap="round" />
        </g>
      ))}
      <path d={up} fill="none" stroke={C.goldHi} strokeWidth={14} strokeDasharray="26 22" strokeDashoffset={-t * 150} opacity={fwd} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
      <path d={low} fill="none" stroke={C.goldHi} strokeWidth={14} strokeDasharray="26 22" strokeDashoffset={-t * 150} opacity={back} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
      {/* 向きの矢印 */}
      <path d="M-40,-438 L30,-410 L-40,-382" fill="none" stroke={C.goldHi} strokeWidth={8} strokeLinejoin="round" opacity={fwd} />
      <path d="M40,36 L-30,63 L40,90" fill="none" stroke={C.goldHi} strokeWidth={8} strokeLinejoin="round" opacity={back} />
      {/* しずく */}
      {fwd > 0.05 && <circle cx={XW} cy={-250 + ((t * 260) % 120)} r={9} fill={C.goldHi} opacity={fwd} />}
      {back > 0.05 && <circle cx={XM + 96 + ((t * 90) % 30)} cy={-44 - ((t * 240) % 40)} r={8} fill={C.goldHi} opacity={back * 0.8} />}
      {flask(XM, lM, C.gold, 'm', labelM)}
      {flask(XW, lW, C.crimsonHi, 'w', labelW, emptyW)}
      {hearts > 0 && Array.from({length: 5}, (_, i) => <Heart key={i} x={XW - 60 + i * 30} y={-140 - ((t * 60 + i * 40) % 160)} s={0.55} o={hearts * (1 - ((t * 60 + i * 40) % 160) / 160)} />)}
    </g>
  );
};

// ---------- ダイヤル（尽くす／引く） ----------
export const pol = (r: number, deg: number) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)] as const;
export const Dial: React.FC<{x: number; y: number; r?: number; val: number; label: string; color: string; o?: number; hi?: number; t: number}> = ({x, y, r = 170, val, label, color, o = 1, hi = 0, t}) => {
  const a0 = 150, sw = 240, a1 = a0 + sw * cl(val);
  const [sx, sy] = pol(r, a0), [ex, ey] = pol(r, a0 + sw), [vx, vy] = pol(r, a1);
  const [nx, ny] = pol(r - 34, a1 + Math.sin(t * 7) * 1.2);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r + 40} fill="rgba(8,10,20,0.7)" stroke={hi ? color : 'rgba(217,179,106,0.4)'} strokeWidth={3} style={hi ? {filter: `drop-shadow(0 0 ${24 * hi}px ${color})`} : undefined} />
      <path d={`M${sx},${sy} A${r},${r} 0 1 1 ${ex},${ey}`} fill="none" stroke="rgba(255,245,230,0.18)" strokeWidth={22} strokeLinecap="round" />
      <path d={`M${sx},${sy} A${r},${r} 0 ${sw * cl(val) > 180 ? 1 : 0} 1 ${vx},${vy}`} fill="none" stroke={color} strokeWidth={22} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${color})`}} />
      {Array.from({length: 9}, (_, i) => {
        const [ax, ay] = pol(r - 22, a0 + (sw * i) / 8), [bx, by] = pol(r - 40, a0 + (sw * i) / 8);
        return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />;
      })}
      <line x1={0} y1={0} x2={nx} y2={ny} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      <circle r={20} fill={color} />
      <text x={0} y={r + 100} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.ink} letterSpacing={3}>{label}</text>
    </g>
  );
};

// ---------- 気遣いチェックリスト ----------
export const Checklist: React.FC<{t: number; x: number; y: number; items: string[]; at: number[]; w?: number; cold?: number; s?: number}> = ({t, x, y, items, at, w = 640, cold = 0, s = 1}) => {
  const cur = at.reduce((k, a, i) => (t >= a ? i : k), -1);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${s})`, transformOrigin: '0 0', padding: '30px 36px 20px', borderRadius: 12, filter: cold ? `saturate(${1 - 0.7 * cold})` : undefined,
      background: 'linear-gradient(160deg, rgba(20,26,48,0.92), rgba(8,10,20,0.92))', border: `1.5px solid ${cold ? COLD : C.gold}`, boxShadow: `0 0 40px rgba(217,179,106,0.15)`}}>
      <div style={{fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 8}}>気遣いチェックリスト</div>
      <div style={{height: 1, background: `linear-gradient(90deg, ${C.gold}, transparent)`, margin: '16px 0 8px'}} />
      {items.map((s2, i) => {
        const ap = ramp(t, at[i] - 0.5, at[i] - 0.1), ck = ramp(t, at[i] + 0.3, at[i] + 0.7);
        const on = i === cur && t < at[i] + 2.4 && !cold;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, height: 80, opacity: 0.25 + 0.75 * ap, borderRadius: 8, padding: '0 10px', background: on ? 'rgba(255,190,120,0.12)' : 'transparent'}}>
            <svg width={46} height={46}>
              <rect x={3} y={3} width={40} height={40} rx={6} fill="none" stroke={on ? C.goldHi : 'rgba(255,245,230,0.6)'} strokeWidth={3} />
              <path d="M10,24 L20,34 L38,10" fill="none" stroke={cold ? COLD : C.key} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - ck)} />
            </svg>
            <span style={{fontFamily: SERIFB, fontSize: 38, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{s2}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 章の扉（ガラス管を金のしずくが走り、見出しが2行で出る） ----------
export const ChapterTube: React.FC<{t: number; a: number; b: number; no: string; lines: string[]; size?: number}> = ({t, a, b, no, lines, size = 72}) => {
  const o = fadeWin(t, a, b, 0.45);
  if (o <= 0) return null;
  const draw = ramp(t, a, a + 1.0), drop = ramp(t, a + 0.3, a + 1.6), p1 = ramp(t, a + 0.5, a + 1.0);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={160} y1={330} x2={160 + 1600 * draw} y2={330} stroke="rgba(255,245,230,0.5)" strokeWidth={26} strokeLinecap="round" />
        <line x1={160} y1={330} x2={160 + 1600 * draw} y2={330} stroke="#0a0e1c" strokeWidth={18} strokeLinecap="round" />
        <line x1={160} y1={330} x2={160 + 1600 * drop} y2={330} stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
        <circle cx={160 + 1600 * drop} cy={330} r={16 * (drop < 1 ? 1 : 0)} fill="#fff" style={{filter: `drop-shadow(0 0 16px ${C.goldHi})`}} />
        <g transform={`translate(960,330) scale(${p1})`}>
          <path d={Array.from({length: 6}, (_, i) => { const an = (Math.PI / 3) * i; return `${i ? 'L' : 'M'}${150 * Math.cos(an)},${70 * Math.sin(an) * 1.2}`; }).join(' ') + 'Z'} fill="#14101c" stroke={C.goldHi} strokeWidth={3} />
          <text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.goldHi} letterSpacing={8}>{no}</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center'}}>
        {lines.map((s, i) => {
          const p = ramp(t, a + 0.9 + i * 0.35, a + 1.5 + i * 0.35);
          return <div key={i} style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 4, lineHeight: 1.45, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>{s}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 強調テロップ ----------
// 経験則の言い切り：語ごとに落ちてくる（drop）／手前から叩きつける（zoom）文字。着地で画面が小さく揺れる
export type SW = [string, boolean];
export const SLAM_GAP = 0.2, SLAM_FALL = 0.18;
export const Slam: React.FC<{t: number; a: number; b: number; rows: SW[][]; size?: number; y?: number; mode?: 'drop' | 'zoom'}> = ({t, a, b, rows, size = 110, y = 360, mode = 'drop'}) => {
  if (t < a || t > b) return null;
  const o = 1 - ramp(t, b - 0.3, b);
  let k = 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
      {rows.map((row, ri) => (
        <div key={ri} style={{marginTop: ri ? size * 0.2 : 0, whiteSpace: 'nowrap'}}>
          {row.map(([s, key], wi) => {
            const t0 = a + 0.08 + k++ * SLAM_GAP;
            const p = cl((t - t0) / SLAM_FALL);
            const land = t - t0 - SLAM_FALL;
            const sq = land > 0 ? Math.exp(-land * 12) * Math.sin(land * 38) * 0.07 : 0;
            const tr = mode === 'drop' ? `translateY(${-(1 - p * p) * 460}px) scale(${1 + sq},${1 - sq})` : `scale(${(1 + (1 - p) * 2.4) * (1 + sq)})`;
            return (
              <span key={wi} style={{display: 'inline-block', opacity: cl(p * 3), transform: tr, transformOrigin: '50% 100%', fontFamily: SERIF, fontSize: size, letterSpacing: 4, margin: '0 4px',
                color: key ? C.key : '#fff', textShadow: key ? '0 0 34px rgba(255,90,30,0.8)' : '0 0 26px rgba(255,214,150,0.35)', filter: mode === 'zoom' && p < 1 ? `blur(${(1 - p) * 8}px)` : undefined}}>{s}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
export const slamLands = (a: number, rows: SW[][]) => rows.flat().map((_, i) => a + 0.08 + i * SLAM_GAP + SLAM_FALL);
// 研究の事実：実験ラベルと細い線で挟む（accent で色を変える）
export const FactTelop: React.FC<{t: number; a: number; b: number; label: string; parts: [string, boolean][]; size?: number; y?: number; accent?: string}> = ({t, a, b, label, parts, size = 92, y = 380, accent = C.key}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const ln = ramp(t, a, a + 0.6);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 10}}>
        <svg width={28} height={32} viewBox="-15 -17 30 34"><path d="M-5,-15 L5,-15 M-3,-15 L-3,-5 L-12,12 Q-13,15 -9,15 L9,15 Q13,15 12,12 L3,-5 L3,-15" stroke={C.gold} strokeWidth={2.2} fill="none" /><path d="M-9,7 L9,7 L11,12 L-11,12 Z" fill={accent} /></svg>
        {label}
      </div>
      <div style={{height: 2, width: 1200 * ln, margin: '22px auto 26px', background: `linear-gradient(90deg, transparent, ${accent}, transparent)`}} />
      <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>
        {parts.map(([s, k], i) => <span key={i} style={k ? {color: accent, textShadow: `0 0 34px ${accent}aa`} : undefined}>{s}</span>)}
      </div>
      <div style={{height: 2, width: 1200 * ln, margin: '26px auto 0', background: `linear-gradient(90deg, transparent, ${accent}, transparent)`}} />
    </div>
  );
};
// 「量」に線が引かれ、「向き」が浮かぶ
export const SwapTelop: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const st = ramp(t, a + 0.7, a + 1.1), nw = ramp(t, a + 1.2, a + 1.7);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', opacity: o, fontFamily: SERIF, fontSize: 104, color: C.ink, letterSpacing: 6, whiteSpace: 'nowrap'}}>
      問題は
      <span style={{position: 'relative', display: 'inline-block', color: `rgba(243,236,224,${1 - 0.5 * st})`, margin: '0 8px'}}>
        量
        <span style={{position: 'absolute', left: -10, top: '50%', height: 10, width: `${st * 120}%`, background: C.crimsonHi, transform: 'rotate(-12deg)', boxShadow: `0 0 14px ${C.crimsonHi}`}} />
      </span>
      ではなく、
      <span style={{display: 'inline-block', color: C.key, opacity: nw, transform: `scale(${0.6 + 0.4 * out3(nw)})`, textShadow: '0 0 40px rgba(255,90,30,0.85)'}}>向き</span>
    </div>
  );
};

// ---------- 本体 ----------
export const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; num: string; title: string[]; size?: number; color: string}> = ({t, a, b, no, num, title, size = 74, color}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.6), ln = ramp(t, a + 1.2, a + 2.2);
  const drift = (t - a) * 18;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 50% at 50% 46%, ${color}26 0%, transparent 70%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: SERIF, fontSize: 520, lineHeight: 1, color: 'transparent', WebkitTextStroke: `3px ${color}`, opacity: 0.22 * p1, transform: `translateX(${(1 - p1) * -160 + drift}px)`, letterSpacing: 30}}>{num}</div>
      {/* 4本の試薬瓶の影が並ぶ（第6章の見立ての予告） */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{textAlign: 'center', marginTop: -70}}>
          <div style={{fontFamily: SANS, fontSize: 36, letterSpacing: 18, color, opacity: p1, transform: `translateY(${(1 - p1) * -20}px)`}}>{no}</div>
          <div style={{position: 'relative', marginTop: 34, display: 'inline-block'}}>
            {title.map((ln1, i) => {
              const wipe = ramp(t, a + 0.35 + i * 0.5, a + 1.3 + i * 0.5);
              return (
                <div key={i} style={{position: 'relative'}}>
                  <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', lineHeight: 1.3, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`, textShadow: `0 0 28px ${color}55`}}>{ln1}</div>
                  {wipe > 0 && wipe < 1 && <div style={{position: 'absolute', top: -10, bottom: -10, left: `${wipe * 100}%`, width: 10, marginLeft: -5, background: color, boxShadow: `0 0 40px 12px ${color}`, opacity: 0.9}} />}
                </div>
              );
            })}
            <div style={{height: 4, marginTop: 26, width: `${ln * 100}%`, background: `linear-gradient(90deg, transparent, ${color}, transparent)`}} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type TType = 'serif' | 'stamp' | 'title' | 'chat';
export const Telop2: React.FC<{t: number; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number}> = ({t, a, b, parts, type, size = 104}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const pop = ramp(t, a, a + 0.35);
  const text = (
    <span>
      {parts.map(([s, k], i) => (
        <span key={i} style={k ? {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.65)'} : undefined}>{s}</span>
      ))}
    </span>
  );
  const base: React.CSSProperties = {fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, textShadow: '0 0 30px rgba(255,190,120,0.35)', whiteSpace: 'nowrap'};
  let inner: React.ReactNode;
  if (type === 'stamp')
    inner = <div style={{...base, display: 'inline-block', padding: '18px 56px', border: `8px solid ${C.crimsonHi}`, borderRadius: 18, transform: `rotate(-4deg) scale(${1 + 0.8 * (1 - pop)})`, boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{text}</div>;
  else if (type === 'title')
    inner = <div style={{...base, display: 'inline-block', padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)', transform: `scale(${0.9 + 0.1 * pop})`}}>{text}</div>;
  else if (type === 'chat')
    inner = (
      <div style={{position: 'relative', display: 'inline-block', padding: '30px 64px', borderRadius: 60, border: `4px solid ${GREEN}`, boxShadow: `0 0 40px ${GREEN}55`, transform: `scale(${0.8 + 0.2 * pop})`}}>
        <div style={base}>{text}</div>
        <div style={{position: 'absolute', bottom: -22, left: '18%', width: 40, height: 40, borderRight: `4px solid ${GREEN}`, borderBottom: `4px solid ${GREEN}`, transform: 'rotate(45deg)', background: 'rgb(6,10,20)'}} />
      </div>
    );
  else inner = <div style={{...base, transform: `translateY(${(1 - pop) * 24}px)`}}>{text}</div>;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
      <div style={{marginTop: -90, textAlign: 'center'}}>{inner}</div>
    </AbsoluteFill>
  );
};

// =====================================================================
// 010 の新しい部品：スマホのアプリ画面そのものを主役にする
// =====================================================================
export const APP = '#ff5a7a', APP2 = '#ffb4c2', OK = '#5fe0a8', NG = '#ff4d4d', SCREEN = '#0f1426';

/** 大きなスマホ（HTML）。中身は 390×780 の画面座標で置く。x,y は中心 */
export const BigPhone: React.FC<{x: number; y: number; s?: number; o?: number; tilt?: number; glow?: number; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, tilt = 0, glow = 0, children}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 215, top: y - 430, width: 430, height: 860, opacity: o, transform: `scale(${s}) rotate(${tilt}deg)`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 64, background: '#05070e', border: '3px solid rgba(255,245,230,0.75)', boxShadow: `0 0 ${40 + 60 * glow}px rgba(255,90,122,${0.15 + 0.4 * glow}), 0 30px 80px rgba(0,0,0,0.7)`}} />
      <div style={{position: 'absolute', left: 20, top: 40, width: 390, height: 780, borderRadius: 44, background: SCREEN, overflow: 'hidden'}}>{children}</div>
      <div style={{position: 'absolute', left: 165, top: 14, width: 100, height: 16, borderRadius: 8, background: '#1b2034'}} />
    </div>
  );

/** アプリの上の帯（アプリ名は架空の汎用表示「マッチングアプリ」か、台本にあるアプリ名を文字だけで） */
export const AppBar: React.FC<{title?: string; color?: string}> = ({title = 'マッチングアプリ', color = APP}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', fontFamily: SANS, fontSize: 26, letterSpacing: 4, color}}>
    <svg width={30} height={30} viewBox="-15 -15 30 30" style={{marginRight: 10}}><path d="M0,-4 C-5,-12 -15,-8 -13,1 C-12,7 -4,11 0,15 C4,11 12,7 13,1 C15,-8 5,-12 0,-4 Z" fill={color} /></svg>
    {title}
  </div>
);

/** 男性のプロフィール写真（顔なしの人影）。mood: 'ok' 明るい他撮り / 'selfie' 自撮り / 'blank' 無表情 / 'dark' 暗い室内 */
export const ProfilePhoto: React.FC<{t: number; w: number; h: number; mood?: 'ok' | 'selfie' | 'blank' | 'dark' | 'plain'; color?: string; ph?: number}> = ({t, w, h, mood = 'plain', color = MAN, ph = 0}) => {
  const bg = mood === 'ok' ? 'linear-gradient(160deg,#ffcf9a 0%,#f08a6a 45%,#5a6aa8 100%)' : mood === 'dark' ? 'linear-gradient(160deg,#1a1a22 0%,#0b0b10 100%)' : mood === 'selfie' ? 'linear-gradient(160deg,#4a4f63 0%,#2a2d3a 100%)' : 'linear-gradient(160deg,#39425e 0%,#1a2036 100%)';
  const col = mood === 'dark' ? '#3a3d4a' : mood === 'ok' ? '#2a2f46' : color;
  return (
    <div style={{position: 'absolute', inset: 0, width: w, height: h, background: bg, overflow: 'hidden'}}>
      {mood === 'ok' && <div style={{position: 'absolute', left: w * 0.62, top: h * 0.08, width: 120, height: 120, borderRadius: 60, background: 'rgba(255,240,200,0.8)', filter: 'blur(20px)'}} />}
      <svg width={w} height={h} style={{position: 'absolute'}}>
        {mood === 'selfie' ? (
          <g>
            <Bust t={t} x={w * 0.5} y={h * 0.78} s={2.2} color={col} ph={ph} />
            <rect x={w * 0.05} y={h * 0.55} width={w * 0.3} height={34} rx={17} fill={col} transform={`rotate(-35 ${w * 0.2} ${h * 0.6})`} />
          </g>
        ) : (
          <Bust t={t} x={w * 0.5} y={h * (mood === 'ok' ? 0.86 : 0.8)} s={mood === 'ok' ? 1.6 : 1.9} color={col} ph={ph} />
        )}
        {mood === 'blank' && <rect x={w * 0.5 - 22} y={h * 0.8 - 130} width={44} height={5} rx={2} fill="#1a1426" opacity={0.7} />}
      </svg>
      {mood === 'dark' && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 20%, rgba(255,220,140,0.15), transparent 40%)'}} />}
    </div>
  );
};

/** プロフィールカード。age は大きく出す（010 の主役の数字）。swipe：-1〜1（左へ消える＝-1）。stamp：上に押すハンコ */
export const ProfileCard: React.FC<{t: number; age?: string; name?: string; lines?: string[]; mood?: 'ok' | 'selfie' | 'blank' | 'dark' | 'plain'; swipe?: number; ageGlow?: number; stamp?: string; stampP?: number; stampColor?: string; o?: number; ph?: number; hideAge?: boolean}> =
  ({t, age = '44歳', name = 'Kさん', lines = [], mood = 'plain', swipe = 0, ageGlow = 0, stamp, stampP = 0, stampColor = NG, o = 1, ph = 0, hideAge}) => {
    if (o <= 0) return null;
    const dx = swipe * 520, rot = swipe * 22;
    return (
      <div style={{position: 'absolute', left: 24, top: 96, width: 342, height: 600, borderRadius: 26, overflow: 'hidden', background: '#161c33', boxShadow: '0 16px 40px rgba(0,0,0,0.6)', opacity: o * (1 - Math.abs(swipe) * 0.6), transform: `translateX(${dx}px) rotate(${rot}deg)`, transformOrigin: '50% 120%'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 342, height: 400}}><ProfilePhoto t={t} w={342} h={400} mood={mood} ph={ph} /></div>
        <div style={{position: 'absolute', left: 22, top: 330, fontFamily: SANS, color: '#fff', display: 'flex', alignItems: 'baseline', gap: 14, textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>
          <span style={{fontSize: 34}}>{name}</span>
          {!hideAge && <span style={{fontSize: 44 + 18 * ageGlow, color: ageGlow > 0.05 ? C.key : '#fff', textShadow: ageGlow > 0.05 ? `0 0 ${30 * ageGlow}px rgba(255,90,30,0.9)` : undefined}}>{age}</span>}
        </div>
        <div style={{position: 'absolute', left: 22, right: 22, top: 418, fontFamily: SANS, fontSize: 22, lineHeight: 1.55, color: 'rgba(255,255,255,0.82)'}}>
          {lines.map((l, i) => <div key={i} style={{whiteSpace: 'nowrap', overflow: 'hidden'}}>{l}</div>)}
        </div>
        {stamp && stampP > 0 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: cl(stampP * 2), transform: `scale(${1.8 - 0.8 * out3(stampP)}) rotate(-14deg)`}}>
            <span style={{fontFamily: SANS, fontSize: 64, color: stampColor, border: `6px solid ${stampColor}`, borderRadius: 14, padding: '4px 20px', letterSpacing: 6, background: 'rgba(10,10,20,0.35)'}}>{stamp}</span>
          </div>
        )}
      </div>
    );
  };

/** スワイプの指（画面の上を横切る）。p：0〜1 */
export const SwipeFinger: React.FC<{p: number; dir?: -1 | 1; y?: number}> = ({p, dir = -1, y = 420}) =>
  p <= 0 || p >= 1 ? null : (
    <svg width={390} height={780} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${195 + dir * (-60 + 260 * p)},${y})`} opacity={Math.sin(Math.PI * p)}>
        <circle r={34} fill="rgba(255,255,255,0.25)" stroke="#fff" strokeWidth={3} />
        <circle r={12} fill="#fff" />
      </g>
    </svg>
  );

/** 「恋愛対象外」フォルダ（SVG）。fill：中に入った枚数の見た目 0〜1。lid：ふたが閉じる 0〜1 */
export const NGFolder: React.FC<{x: number; y: number; s?: number; o?: number; fill?: number; lid?: number; label?: string}> = ({x, y, s = 1, o = 1, fill = 0, lid = 0, label = '恋愛対象外'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-170,-90 L-60,-90 L-40,-120 L170,-120 L170,110 L-170,110 Z" fill="#3a1820" stroke={NG} strokeWidth={4} />
    {Array.from({length: Math.round(fill * 6)}, (_, i) => <rect key={i} x={-130 + i * 8} y={-100 - i * 3} width={220} height={140} rx={10} fill="#1d243d" stroke="rgba(255,255,255,0.35)" strokeWidth={2} transform={`rotate(${(i % 2 ? 4 : -5)})`} />)}
    <g transform={`translate(-170,-60) rotate(${-38 * (1 - lid)})`}>
      <path d="M0,0 L340,0 L340,170 L0,170 Z" fill="#5a1f2b" stroke={NG} strokeWidth={4} />
    </g>
    <text x={0} y={60} textAnchor="middle" fontFamily={SANS} fontSize={44} fill="#fff" letterSpacing={4} opacity={0.4 + 0.6 * lid}>{label}</text>
  </g>
);

/** 年齢フィルター（女性側の検索設定）。p：つまみが動く 0〜1。max はつまみの先の表示 */
export const AgeFilter: React.FC<{p: number; max?: string; o?: number}> = ({p, max = '35歳まで', o = 1}) => (
  <div style={{position: 'absolute', left: 24, right: 24, top: 100, opacity: o, fontFamily: SANS, color: '#fff'}}>
    <div style={{fontSize: 24, letterSpacing: 3, color: APP2}}>お相手の年齢</div>
    <div style={{position: 'relative', height: 60, marginTop: 18}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.15)'}} />
      <div style={{position: 'absolute', left: 0, width: `${100 - 55 * p}%`, top: 26, height: 8, borderRadius: 4, background: APP}} />
      <div style={{position: 'absolute', left: `calc(${100 - 55 * p}% - 22px)`, top: 8, width: 44, height: 44, borderRadius: 22, background: '#fff', boxShadow: `0 0 20px ${APP}`}} />
    </div>
    <div style={{fontSize: 40, marginTop: 8, color: p > 0.5 ? C.key : '#fff'}}>18歳〜{p > 0.5 ? max : '上限なし'}</div>
  </div>
);

/** 数字のカウントアップ（「1万4,000人」など台本の表記に合わせる） */
export const fmtNum = (v: number, style: 'plain' | 'comma' | 'man' = 'plain') => {
  const n = Math.round(v);
  if (style === 'man') return n >= 10000 ? `${Math.floor(n / 10000)}万${n % 10000 ? (n % 10000).toLocaleString('en-US') : ''}` : n.toLocaleString('en-US');
  if (style === 'comma') return n.toLocaleString('en-US');
  return String(n);
};
export const CountUp: React.FC<{t: number; a: number; to: number; unit: string; label?: string; style?: 'plain' | 'comma' | 'man'; size?: number; dur?: number; color?: string}> = ({t, a, to, unit, label, style = 'plain', size = 180, dur = 1.4, color = C.goldHi}) => {
  const p = out3(cl((t - a) / dur));
  return (
    <div style={{textAlign: 'center', fontFamily: SERIF, color: C.ink}}>
      {label && <div style={{fontFamily: SANS, fontSize: 38, letterSpacing: 8, color: C.dim, marginBottom: 6}}>{label}</div>}
      <span style={{fontSize: size, color, textShadow: `0 0 40px ${color}55`}}>{fmtNum(to * p, style)}</span>
      <span style={{fontSize: size * 0.4, marginLeft: 10}}>{unit}</span>
    </div>
  );
};

/** 罠トラッカー（右上）。010 の新しい工夫：2つの罠のどちらの話かを常に見せる。cur：1 / 2 / 3（両方） */
export const TrapHUD: React.FC<{t: number; o: number; cur: 1 | 2 | 3}> = ({t, o, cur}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', right: 28, top: 20, opacity: o * 0.95, display: 'flex', gap: 12, fontFamily: SANS, fontSize: 24, letterSpacing: 2}}>
      {[['罠①', '同世代フィルター'], ['罠②', '先制パンチの封鎖']].map(([a, b], i) => {
        const on = cur === 3 || cur === i + 1;
        return (
          <div key={i} style={{padding: '8px 16px', borderRadius: 12, background: on ? 'rgba(255,77,77,0.18)' : 'rgba(8,10,20,0.55)', border: `1.5px solid ${on ? NG : 'rgba(243,236,224,0.25)'}`, color: on ? '#fff' : C.dim, boxShadow: on ? `0 0 ${10 + 6 * Math.sin(t * 4)}px rgba(255,77,77,0.5)` : undefined}}>
            <span style={{color: on ? NG : C.dim, marginRight: 8}}>{a}</span>{b}
          </div>
        );
      })}
    </div>
  );

/** 人気の推移（研究の傾向を線で示す。軸の数字は台本にある 18歳・50歳 だけ）。p：線が伸びる 0〜1、which：'w' 女性 / 'm' 男性 / 'both' */
export const PopChart: React.FC<{p: number; pm?: number; o?: number}> = ({p, pm = 0, o = 1}) => {
  const X = (age: number) => 160 + (age - 18) * 24, Y = (v: number) => 640 - v * 420;
  const wPts = Array.from({length: 41}, (_, i) => { const a = 18 + i; return [X(a), Y(Math.max(0.12, 1 - (a - 18) * 0.022))]; });
  const mPts = Array.from({length: 41}, (_, i) => { const a = 18 + i; return [X(a), Y(a <= 50 ? 0.25 + 0.75 * ((a - 18) / 32) ** 0.8 : 1 - (a - 50) * 0.03)]; });
  const path = (pts: number[][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  return (
    <svg width={1300} height={760} style={{position: 'absolute', left: 310, top: 120}} opacity={o}>
      <line x1={140} y1={660} x2={1180} y2={660} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
      <line x1={140} y1={660} x2={140} y2={180} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
      <text x={150} y={170} fontFamily={SANS} fontSize={30} fill={C.dim}>人気</text>
      <text x={1180} y={710} textAnchor="end" fontFamily={SANS} fontSize={30} fill={C.dim}>年齢</text>
      <text x={X(18)} y={705} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={WOMAN}>18歳</text>
      <text x={X(50)} y={705} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.goldHi}>50歳</text>
      <path d={path(wPts)} fill="none" stroke={WOMAN} strokeWidth={8} strokeDasharray={2000} strokeDashoffset={2000 * (1 - p)} strokeLinecap="round" />
      <path d={path(mPts)} fill="none" stroke={C.goldHi} strokeWidth={10} strokeDasharray={2200} strokeDashoffset={2200 * (1 - pm)} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
      {p > 0.05 && <text x={X(30)} y={Y(0.82)} fontFamily={SANS} fontSize={36} fill={WOMAN} opacity={p}>女性</text>}
      {pm > 0.6 && <circle cx={X(50)} cy={Y(1)} r={16 + 4 * Math.sin(pm * 20)} fill={C.goldHi} />}
      {pm > 0.05 && <text x={X(40)} y={Y(0.95) - 30} fontFamily={SANS} fontSize={36} fill={C.goldHi} opacity={pm}>男性</text>}
    </svg>
  );
};

/** エンドカード（008 と同じ作り）。endAt：チャンネル登録の案内の声の開始 */
export const EndCard: React.FC<{t: number; from: number; endAt: number; duration: number}> = ({t, from, endAt, duration}) => {
  if (t < from) return null;
  const pBtn = ramp(t, endAt + 0.8, endAt + 1.6);
  const press = fadeWin(t, endAt + 2.6, endAt + 3.4, 0.2);
  return (
    <AbsoluteFill style={{opacity: ramp(t, from, from + 0.8), alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', marginTop: -40}}>
        <div style={{fontFamily: SERIF, fontSize: 140, color: '#fff', letterSpacing: 14, marginTop: 20, textShadow: '0 0 40px rgba(255,190,120,0.45)', transform: `scale(${1 + 0.02 * ramp(t, endAt, duration)})`}}>
          恋と欲の<span style={{color: C.key}}>化学</span>
        </div>
        <div style={{marginTop: 18, fontFamily: SERIF, fontSize: 64, letterSpacing: 6}}>
          <span style={{color: C.crimsonHi}}>恋</span><span style={{color: C.ink, margin: '0 20px'}}>＋</span><span style={{color: C.goldHi}}>欲</span><span style={{color: C.goldHi, margin: '0 20px'}}>→</span><span style={{color: C.ink}}>？</span>
        </div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 22, padding: '22px 56px', borderRadius: 60, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`, boxShadow: `0 0 ${30 + 30 * press}px ${C.crimsonHi}`, opacity: pBtn, transform: `scale(${1 - 0.06 * press})`}}>
          <svg width={44} height={44} viewBox="-22 -22 44 44"><path d="M-10,-14 L14,0 L-10,14 Z" fill="#fff" /></svg>
          <span style={{fontFamily: SANS, fontSize: 52, color: '#fff', letterSpacing: 8}}>チャンネル登録</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 粒（ボケ）の背景用の点。seed を変えて使う */
export const useBokeh = (seed: number, n = 24) => useMemo(() => {
  const r = rng(seed);
  return Array.from({length: n}, () => ({x: r() * 1920, y: 120 + r() * 620, s: 16 + r() * 46, c: r() < 0.55 ? C.goldHi : APP, ph: r() * 6}));
}, [seed, n]);
