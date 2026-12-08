// 恋と欲の化学 rikutsu-008「尽くす男より、頼む男」パートA（冒頭・タイトル・通説の否定・第1章）。
// 社長 2026-12-08「台本OK、動画制作に進んで」（台本 v2.3）＋「毎回動画制作に工夫を凝らして欲しい」。
// 007 と絵の発想を変える：暗いレストランと気遣いチェックリスト・年代の札・接待・財布に変わる男・伏せ札・左右のダイヤル・
// 「親切の流れ」（2本のフラスコとパイプ。一方通行と往復）・18世紀のシルエット（フランクリンと議員）・理由の札・戻ってくるブーメラン・反応式。
// 経験則の言い切りは「叩きつける文字」（語ごとに落ちて画面が揺れる）、研究の事実は実験ラベル付きのテロップで見た目を分ける。
// 文ごとの時間は episodes/rikutsu-008-favor-asking/video/partA_timeline.json。絵はすべて SVG/HTML の自作。数字は台本にあるものだけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, cl, ramp, fadeWin, rng, useFonts, LabBackground, Telop, Subs, RecordCard, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body8AProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const MAN = '#cfd8ea', WOMAN = '#f3c9c2', COLD = '#7fd8ff', GRAY = '#6d7387', PERSON = '#d9d2c3', OTHER = '#a9b8d6';
const out3 = (x: number) => 1 - Math.pow(1 - cl(x), 3);

// ---------- 場面の入り方・出方とカメラ（007 と同じ型。字幕の安全域 SAFE で上へ寄せる） ----------
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
const SAFE = 0.88;
const Shot: React.FC<{t: number; w: readonly [number, number]; enter?: Enter; exit?: Exit; cam?: [number, number, number?, number?, number?, number?]; children: React.ReactNode}> = ({t, w, enter = 'fade', exit = 'fade', cam = [1, 1.04], children}) => {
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
const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; lean?: number; droop?: number; reach?: number}> = ({t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, lean = 0, droop = 0, reach = 0}) => {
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
const Bust: React.FC<{x: number; y: number; s?: number; color: string; female?: boolean; o?: number; t: number; ph?: number; bow?: number}> = ({x, y, s = 1, color, female, o = 1, t, ph = 0, bow = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.6 + ph) * 3}) scale(${s})`} opacity={o}>
    <path d="M-80,90 Q-80,20 -40,8 L40,8 Q80,20 80,90 Z" fill={color} />
    <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 4 + bow * 14},0,-10)`}>
      <circle cx={0} cy={-36} r={40} fill={color} />
      {female && <path d="M-42,-40 Q-40,-92 4,-86 Q46,-84 44,-34 Q44,6 30,20 L22,-20 Q0,-60 -20,-20 L-30,22 Q-46,4 -42,-40 Z" fill={color} opacity={0.85} />}
    </g>
  </g>
);
/** 18世紀の服装の影（フランクリンは肩までの髪、議員は巻き毛のかつら） */
const Fig18: React.FC<{t: number; x: number; y: number; s?: number; color: string; wig?: boolean; ph?: number; dir?: 1 | -1; arm?: number; o?: number; walk?: number; cross?: number}> = ({t, x, y, s = 1, color, wig, ph = 0, dir = 1, arm = 0, o = 1, walk = 0, cross = 0}) => {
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
const Heart: React.FC<{x: number; y: number; s?: number; color?: string; o?: number; outline?: boolean}> = ({x, y, s = 1, color = C.crimsonHi, o = 1, outline}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z"
    fill={outline ? 'none' : color} stroke={outline ? color : undefined} strokeWidth={outline ? 3 : undefined} strokeDasharray={outline ? '6 6' : undefined} style={outline ? undefined : {filter: `drop-shadow(0 0 10px ${color})`}} />
);
const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; w?: number; strike?: number; fg?: string}> = ({x, y, o, text, color = C.gold, size = 34, w = 600, strike = 0, fg = C.ink}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: fg, letterSpacing: 3, padding: '10px 26px', border: `1.5px solid ${color}`, borderRadius: 6, background: 'rgba(8,10,20,0.78)', whiteSpace: 'nowrap'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );
const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`, background: 'rgba(8,10,20,0.35)'}}>{text}</div>
  );
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 820, o = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '5px solid rgba(255,245,230,0.8)', background: 'linear-gradient(170deg, #1a2140, #080a14)',
    boxShadow: '0 0 70px rgba(140,170,255,0.3)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w / 2 - 50, top: 16, width: 100, height: 12, borderRadius: 6, background: 'rgba(255,245,230,0.4)'}} />
    {children}
  </div>
);
const Bubble: React.FC<{x: number; y: number; p: number; text: string; me?: boolean; size?: number; read?: number; w?: number; gray?: number}> = ({x, y, p, text, me, size = 30, read = 0, w = 380, gray = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: me ? x - w : x, top: y, width: w, display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 10,
      opacity: cl(p * 1.5), transform: `translateY(${(1 - p) * 26}px) scale(${0.85 + 0.15 * p})`, transformOrigin: me ? 'right bottom' : 'left bottom', filter: gray ? `grayscale(${gray})` : undefined}}>
      {me && read > 0 && <span style={{fontFamily: SANS, fontSize: 20, color: C.dim, opacity: read, whiteSpace: 'nowrap'}}>既読</span>}
      <span style={{fontFamily: SANS, fontSize: size, lineHeight: 1.35, padding: '14px 22px', borderRadius: 26, whiteSpace: 'nowrap',
        background: me ? '#e9dcc0' : '#2c3458', color: me ? '#2a2016' : C.ink, boxShadow: '0 8px 22px rgba(0,0,0,0.35)'}}>{text}</span>
    </div>
  );
/** 吹き出し（語りのセリフ。尾つき） */
const Say: React.FC<{x: number; y: number; p: number; lines: string[]; size?: number; tail?: 'l' | 'r' | 'b'; gold?: boolean; think?: boolean}> = ({x, y, p, lines, size = 40, tail = 'b', gold, think}) =>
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
const Candle: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-50} rx={90} ry={90} fill={C.goldHi} opacity={0.14 + 0.05 * Math.sin(t * 9)} style={{filter: 'blur(22px)'}} />
    <rect x={-10} y={-30} width={20} height={40} rx={3} fill="#e8dcc4" />
    <path d={`M0,-64 Q${9 + Math.sin(t * 11) * 3},-46 0,-32 Q${-9 + Math.sin(t * 13) * 2},-46 0,-64 Z`} fill={C.goldHi} style={{filter: `drop-shadow(0 0 10px ${C.key})`}} />
  </g>
);
const Glass: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-24,-90 L24,-90 Q22,-44 0,-36 Q-22,-44 -24,-90 Z" fill="rgba(196,22,46,0.35)" stroke="rgba(255,245,230,0.75)" strokeWidth={2.5} />
    <path d="M-20,-70 L20,-70 Q18,-46 0,-40 Q-18,-46 -20,-70 Z" fill={C.crimson} opacity={0.8} />
    <line x1={0} y1={-36} x2={0} y2={0} stroke="rgba(255,245,230,0.75)" strokeWidth={2.5} />
    <line x1={-16} y1={0} x2={16} y2={0} stroke="rgba(255,245,230,0.75)" strokeWidth={2.5} />
  </g>
);
/** 暗いレストランの席（テーブル中心が原点） */
const Dinner: React.FC<{t: number; x: number; y: number; s?: number; man?: number; woman?: number; chair?: number; lamp?: number; bow?: number}> = ({t, x, y, s = 1, man = 1, woman = 1, chair = 0, lamp = 1, bow = 0}) => (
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
const GiftBox: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-70} width={100} height={70} rx={4} fill={C.crimson} stroke={C.goldHi} strokeWidth={2} />
    <rect x={-56} y={-88} width={112} height={22} rx={4} fill={C.crimsonHi} stroke={C.goldHi} strokeWidth={2} />
    <rect x={-8} y={-88} width={16} height={88} fill={C.goldHi} />
    <path d="M0,-88 Q-30,-120 -36,-96 Q-30,-84 0,-88 Q30,-120 36,-96 Q30,-84 0,-88" fill="none" stroke={C.goldHi} strokeWidth={5} />
  </g>
);
const Wallet: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} style={{filter: `drop-shadow(0 0 24px ${C.gold})`}}>
    <rect x={-150} y={-100} width={300} height={200} rx={26} fill="#3a2a18" stroke={C.goldHi} strokeWidth={5} />
    <path d="M-150,-30 L60,-30 Q80,-30 80,-10 L80,40 Q80,60 60,60 L-150,60" fill="#4d3820" stroke={C.goldHi} strokeWidth={4} />
    <circle cx={50} cy={15} r={12} fill={C.goldHi} />
    <rect x={-120} y={-118} width={180} height={30} rx={6} fill={C.goldHi} opacity={0.8} />
  </g>
);
const Card: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-38} width={120} height={76} rx={8} fill={C.gold} stroke={C.goldHi} strokeWidth={2} />
    <rect x={-60} y={-22} width={120} height={14} fill="#3a2a18" />
    <rect x={-46} y={8} width={28} height={20} rx={3} fill={C.goldHi} />
  </g>
);
const Fork: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.goldHi}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke={color} strokeWidth={6} strokeLinecap="round" fill="none">
    <path d="M-22,-40 L-22,-10 Q-22,4 -12,6 L-12,44 M-30,-40 L-30,-12 M-14,-40 L-14,-12" />
    <path d="M18,-40 Q34,-20 22,8 L22,44" />
  </g>
);
const Cal: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.goldHi}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke={color} strokeWidth={5} fill="none">
    <rect x={-40} y={-34} width={80} height={72} rx={8} />
    <line x1={-40} y1={-12} x2={40} y2={-12} />
    <line x1={-20} y1={-44} x2={-20} y2={-24} /><line x1={20} y1={-44} x2={20} y2={-24} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-22 + i * 22} cy={10} r={4} fill={color} />)}
  </g>
);
/** 伏せ札（答えを見せない） */
const FaceDown: React.FC<{t: number; x: number; y: number; w?: number; h?: number; p: number; mark?: string; ph?: number}> = ({t, x, y, w = 360, h = 500, p, mark = '〇〇', ph = 0}) =>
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
const FlipCard: React.FC<{t: number; x: number; y: number; w?: number; h?: number; p: number; flip: number; back: string; front: string[]; ph?: number; size?: number}> = ({t, x, y, w = 420, h = 520, p, flip, back, front, ph = 0, size = 50}) => {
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
const ERL = 'M-26,-250 L-26,-160 L-118,-8 Q-126,8 -106,8 L106,8 Q126,8 118,-8 L26,-160 L26,-250 Z';
const FlowRig: React.FC<{t: number; x: number; y: number; s?: number; fwd: number; back: number; lM: number; lW: number; o?: number; id: string; hearts?: number; labelW?: string; labelM?: string; emptyW?: number}> = ({t, x, y, s = 1, fwd, back, lM, lW, o = 1, id, hearts = 0, labelW = '彼女', labelM = 'あなた', emptyW = 0}) => {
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
const pol = (r: number, deg: number) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)] as const;
const Dial: React.FC<{x: number; y: number; r?: number; val: number; label: string; color: string; o?: number; hi?: number; t: number}> = ({x, y, r = 170, val, label, color, o = 1, hi = 0, t}) => {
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
const Checklist: React.FC<{t: number; x: number; y: number; items: string[]; at: number[]; w?: number; cold?: number; s?: number}> = ({t, x, y, items, at, w = 640, cold = 0, s = 1}) => {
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
const ChapterTube: React.FC<{t: number; a: number; b: number; no: string; lines: string[]; size?: number}> = ({t, a, b, no, lines, size = 72}) => {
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
type SW = [string, boolean];
const SLAM_GAP = 0.2, SLAM_FALL = 0.18;
const Slam: React.FC<{t: number; a: number; b: number; rows: SW[][]; size?: number; y?: number; mode?: 'drop' | 'zoom'}> = ({t, a, b, rows, size = 110, y = 360, mode = 'drop'}) => {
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
const slamLands = (a: number, rows: SW[][]) => rows.flat().map((_, i) => a + 0.08 + i * SLAM_GAP + SLAM_FALL);
// 研究の事実：実験ラベルと細い線で挟む（accent で色を変える）
const FactTelop: React.FC<{t: number; a: number; b: number; label: string; parts: [string, boolean][]; size?: number; y?: number; accent?: string}> = ({t, a, b, label, parts, size = 92, y = 380, accent = C.key}) => {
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
const SwapTelop: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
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
export const Body8A: React.FC<Body8AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.4) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const W = (id: string, off: number, end: number) => fadeWin(t, S(id) + off, end, 0.35);

  // ---- 強調テロップ（10個） ----
  const SL1: SW[][] = [[['接待の', false], ['相手に、', false]], [['恋をする女は', false], ['いません', true]]];
  const SL2: SW[][] = [[['財布として', true], ['覚えられ、', false]], [['男としては', false], ['忘れられる', true]]];
  const SL3: SW[][] = [[['女性は、', false], ['自分が手間をかけた男を', false]], [['手放しません', true]]];
  const SL4: SW[][] = [[['女は、', false], ['自分が尽くした回数', true], ['で', false]], [['男を', false], ['好きになる', true]]];
  type TW = {a: number; b: number; text: string; kind: 'slam' | 'fact' | 'serif' | 'swap'; rows?: SW[][]; mode?: 'drop' | 'zoom'; parts?: [string, boolean][]; label?: string; accent?: string; size?: number};
  const TEL: TW[] = [
    {a: S('o14') + 2.2, b: E('o14') + 0.6, kind: 'slam', rows: SL1, mode: 'drop', text: '接待の相手に、恋をする女はいません'},
    {a: S('o18') + 1.5, b: E('o18') + 0.6, kind: 'slam', rows: SL2, mode: 'zoom', text: '財布として覚えられ、男としては忘れられる'},
    {a: S('008') + 1.3, b: E('008') + 0.5, kind: 'serif', size: 118, parts: [['どちらも、', false], ['的外れ', true]], text: 'どちらも的外れ'},
    {a: S('011'), b: E('011') + 0.3, kind: 'swap', text: '問題は量ではなく、向き'},
    {a: S('015') + 3.0, b: E('015') + 0.5, kind: 'serif', size: 110, parts: [['結果は、', false], ['変わりません', true]], text: '結果は変わりません'},
    {a: S('104') + 2.4, b: E('104') + 0.6, kind: 'fact', label: '人の心の仕組み', parts: [['頼まれて手を貸した側が、', false], ['好きになる', true]], text: '頼まれて手を貸した側が、好きになる'},
    {a: S('113') + 1.0, b: E('113') + 0.5, kind: 'fact', label: 'もう1つの結果', accent: C.crimsonHi, parts: [['自分から助けた場合は、', false], ['上がらなかった', true]], text: '自分から助けた場合は、上がらなかった'},
    {a: S('116') + 0.1, b: E('116') + 0.6, kind: 'serif', size: 100, parts: [['好意を生んだのは、', false], ['「頼まれたこと」', true]], text: '好意を生んだのは、頼まれたこと'},
    {a: S('131') + 0.4, b: E('131') + 0.5, kind: 'slam', rows: SL3, mode: 'zoom', text: '女性は、自分が手間をかけた男を手放しません'},
    {a: S('134') + 0.3, b: E('134') + 0.5, kind: 'slam', rows: SL4, mode: 'drop', text: '女は、自分が尽くした回数で男を好きになる'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // ---- 叩きつける文字の着地で揺れる＋見せ場の光 ----
  const LANDS = TEL.filter((x) => x.kind === 'slam').flatMap((x) => slamLands(x.a, x.rows!));
  const shake = LANDS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) : 0), 0);
  const shx = Math.sin(t * 90) * 9 * shake, shy = Math.cos(t * 77) * 7 * shake;
  const BEATS = [S('o13') + 2.0, S('008') + 1.3, S('103') + 0.4, S('113') + 1.0];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const endFade = 1 - ramp(t, duration - 1.0, duration - 0.1);

  const bokeh = useMemo(() => {
    const r = rng(808);
    return Array.from({length: 26}, () => ({x: r() * 1920, y: 120 + r() * 520, s: 18 + r() * 50, c: r() < 0.6 ? C.goldHi : C.crimsonHi, ph: r() * 6}));
  }, []);
  const coins = useMemo(() => {
    const r = rng(909);
    return Array.from({length: 24}, () => ({x: (r() - 0.5) * 300, v: 300 + r() * 400, d: r() * 0.6, s: 10 + r() * 10}));
  }, []);
  const pile = useMemo(() => {
    const r = rng(77);
    return Array.from({length: 16}, (_, i) => ({x: 300 + r() * 1320, y: 140 + r() * 560, rot: (r() - 0.5) * 30, d: i * 0.12, book: r() < 0.45}));
  }, []);

  const CHECK = ['店を探して予約する', '彼女の都合に合わせる', 'まず希望をうかがう', '会計をスマートに', '「大丈夫？」と気を配る', 'すぐに車を出す'];
  const CK_IDS = ['o02', 'o03', 'o04', 'o05', 'o06', 'o07'];
  const ckAt = CK_IDS.map((id) => S(id));

  const tA = S('title') - 0.2, tB = E('title');

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 800} warm={0.45 + 0.25 * Math.sin(t * 0.05)} />

          {/* ===== o01：暗いレストランの席（男と女のシルエット） ===== */}
          <Shot t={t} w={[0, S('o02') + 0.1]} enter="fade" exit="blur" cam={[1.14, 1.0, 0, 0, -40, 0]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>
              {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.4 + b.ph) * 14} cy={b.y} r={b.s} fill={b.c} opacity={0.08 + 0.05 * Math.sin(t * 1.1 + b.ph)} style={{filter: 'blur(8px)'}} />)}
              {[220, 1700].map((x, i) => <g key={i} opacity={0.35}><Bust t={t} x={x} y={720} s={1.1} color="#2a3048" ph={i} female={i === 1} /><Bust t={t} x={x + (i ? -190 : 190)} y={720} s={1.1} color="#2a3048" ph={i + 2} female={i === 0} /></g>)}
              <Dinner t={t} x={960} y={720} s={1.35} />
            </svg>
          </Shot>

          {/* ===== o02〜o07：左に場面の絵、右に気遣いチェックリスト ===== */}
          <Shot t={t} w={[S('o02') - 0.35, E('o07') + 0.35]} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            <div style={{position: 'absolute', left: 110, top: 120, width: 1000, height: 760, borderRadius: 16, border: `1.5px solid rgba(217,179,106,0.6)`, background: 'rgba(8,10,20,0.55)', overflow: 'hidden', boxShadow: '0 0 50px rgba(0,0,0,0.6)'}}>
              {/* o02 予約 */}
              {(() => {
                const o = W('o02', -0.3, S('o03') - 0.05);
                if (o <= 0) return null;
                const ok = P('o02', 0.6, 0.4);
                return (
                  <div style={{position: 'absolute', inset: 0, opacity: o}}>
                    <svg width={1000} height={760} style={{position: 'absolute'}}>
                      <Bust t={t} x={240} y={600} s={2.3} color={MAN} />
                      <g transform={`translate(600,${380 + Math.sin(t * 1.5) * 6}) rotate(${-6 + Math.sin(t) * 2})`}>
                        <rect x={-170} y={-290} width={340} height={580} rx={44} fill="#121830" stroke="rgba(255,245,230,0.8)" strokeWidth={5} />
                        <Fork x={0} y={-150} s={1.4} />
                        <text x={0} y={-20} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>ご予約を</text>
                        <text x={0} y={30} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>承りました</text>
                        <circle cx={0} cy={150} r={60} fill="none" stroke={C.key} strokeWidth={7} strokeDasharray={380} strokeDashoffset={380 * (1 - ok)} />
                        <path d="M-26,150 L-6,172 L30,128" fill="none" stroke={C.key} strokeWidth={9} strokeLinecap="round" strokeDasharray={100} strokeDashoffset={100 * (1 - ok)} />
                      </g>
                      <circle cx={600} cy={530} r={30 + 60 * P('o02', 0.3, 0.6)} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={1 - P('o02', 0.3, 0.6)} />
                    </svg>
                  </div>
                );
              })()}
              {/* o03 日程：彼女の空いている日に合わせる */}
              {(() => {
                const o = W('o03', -0.3, S('o04') - 0.05);
                if (o <= 0) return null;
                const mv = P('o03', 0.8, 0.9);
                const cell = (i: number) => [190 + (i % 7) * 96, 190 + Math.floor(i / 7) * 96] as const;
                const herDays = [3, 9, 17, 24];
                const [ax, ay] = cell(12), [bx, by] = cell(17);
                return (
                  <div style={{position: 'absolute', inset: 0, opacity: o}}>
                    <svg width={1000} height={760} style={{position: 'absolute'}}>
                      <Cal x={110} y={110} s={1.1} />
                      {Array.from({length: 28}, (_, i) => {
                        const [x, y] = cell(i);
                        return <rect key={i} x={x - 40} y={y - 40} width={80} height={80} rx={10} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.28)" strokeWidth={2} />;
                      })}
                      {herDays.map((d, i) => { const [x, y] = cell(d); return <Heart key={i} x={x} y={y - 12} s={0.7} color={WOMAN} o={P('o03', 0.1 + i * 0.12, 0.3)} />; })}
                      <circle cx={ax + (bx - ax) * mv} cy={ay + (by - ay) * mv} r={44} fill="none" stroke={C.goldHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                      <path d={`M${ax},${ay + 50} Q${(ax + bx) / 2},${ay + 130} ${bx},${by + 50}`} fill="none" stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" opacity={mv * (1 - mv * 0.6)} />
                      <Bust t={t} x={880} y={660} s={1.3} color={WOMAN} female ph={1} />
                      <Bust t={t} x={110} y={660} s={1.3} color={MAN} />
                    </svg>
                  </div>
                );
              })()}
              {/* o04 「何が食べたい？」「どこでもいいよ」 */}
              {(() => {
                const o = W('o04', -0.3, S('o05') - 0.05);
                if (o <= 0) return null;
                return (
                  <div style={{position: 'absolute', inset: 0, opacity: o}}>
                    <svg width={1000} height={760} style={{position: 'absolute'}}>
                      <Bust t={t} x={240} y={600} s={2.2} color={MAN} />
                      <Bust t={t} x={760} y={600} s={2.2} color={WOMAN} female ph={2} />
                    </svg>
                    <Say x={300} y={120} p={P('o04', 0.0, 0.35)} lines={['何が食べたい？']} size={46} tail="l" />
                    <Say x={700} y={300} p={P('o04', 1.2, 0.35)} lines={['どこでもいいよ']} size={46} tail="r" gold />
                  </div>
                );
              })()}
              {/* o05 会計：彼女が席を立った隙に */}
              {(() => {
                const o = W('o05', -0.3, S('o06') - 0.05);
                if (o <= 0) return null;
                const gone = P('o05', 0.0, 0.6), pay = P('o05', 1.0, 0.9);
                return (
                  <div style={{position: 'absolute', inset: 0, opacity: o}}>
                    <svg width={1000} height={760} style={{position: 'absolute'}}>
                      <Dinner t={t} x={480} y={500} s={1.0} woman={1 - gone} chair={gone} lamp={0.8} />
                      <rect x={1000 - 260 * P('o05', 0.6, 0.5)} y={330} width={260} height={30} rx={14} fill="#2b2f44" />
                      <ellipse cx={1000 - 230 * P('o05', 0.6, 0.5)} cy={326} rx={70} ry={12} fill="#c9b48a" opacity={0.9} />
                      <Card x={260 + (770 - 260) * pay} y={380 - 70 * pay - Math.sin(pay * Math.PI) * 80} s={0.8} rot={-20 + 20 * pay} />
                      {pay > 0.95 && [0, 1, 2, 3].map((i) => <line key={i} x1={770} y1={300} x2={770 + Math.cos(i * 1.57 + 0.6) * 60} y2={300 + Math.sin(i * 1.57 + 0.6) * 60} stroke={C.goldHi} strokeWidth={4} opacity={1 - P('o05', 2.0, 0.6)} />)}
                    </svg>
                  </div>
                );
              })()}
              {/* o06 帰り道：「大丈夫？」「疲れてない？」 */}
              {(() => {
                const o = W('o06', -0.3, S('o07') - 0.05);
                if (o <= 0) return null;
                const sh = (t * 120) % 360;
                return (
                  <div style={{position: 'absolute', inset: 0, opacity: o}}>
                    <svg width={1000} height={760} style={{position: 'absolute'}}>
                      <circle cx={820} cy={130} r={50} fill="#f6e7c4" opacity={0.85} style={{filter: 'drop-shadow(0 0 30px #f6e7c4)'}} />
                      {[0, 1, 2, 3].map((i) => {
                        const x = 1080 - ((sh + i * 360) % 1440);
                        return (
                          <g key={i}>
                            <line x1={x} y1={690} x2={x} y2={360} stroke="#3a3f58" strokeWidth={10} />
                            <circle cx={x} cy={350} r={16} fill={C.goldHi} />
                            <ellipse cx={x} cy={690} rx={90} ry={14} fill={C.goldHi} opacity={0.18} />
                          </g>
                        );
                      })}
                      <rect x={0} y={690} width={1000} height={70} fill="#151424" />
                      <Fig t={t} x={430} y={690} s={1.55} color={MAN} walk={1} />
                      <Fig t={t} x={580} y={690} s={1.5} color={WOMAN} female walk={1} ph={1.6} />
                    </svg>
                    <Say x={330} y={150} p={P('o06', 0.4, 0.35)} lines={['大丈夫？']} size={44} tail="r" />
                    <Say x={340} y={300} p={P('o06', 1.7, 0.35)} lines={['疲れてない？']} size={44} tail="r" />
                  </div>
                );
              })()}
              {/* o07 「迎えに来て」→ すぐに車を出す */}
              {(() => {
                const o = W('o07', -0.3, E('o07') + 0.6);
                if (o <= 0) return null;
                const go = P('o07', 0.9, 1.3);
                const cx = -260 + 760 * out3(go);
                return (
                  <div style={{position: 'absolute', inset: 0, opacity: o}}>
                    <svg width={1000} height={760} style={{position: 'absolute'}}>
                      <rect x={0} y={600} width={1000} height={160} fill="#151424" />
                      {Array.from({length: 6}, (_, i) => <rect key={i} x={((i * 200 - t * 600) % 1200 + 1200) % 1200 - 100} y={672} width={90} height={8} fill="rgba(255,245,230,0.35)" />)}
                      <g transform={`translate(${cx},600)`}>
                        <path d="M220,-60 L700,-10 L700,40 L220,40 Z" fill="url(#d8cone)" opacity={go > 0 ? 0.9 : 0} />
                        <path d="M-200,40 L-200,-30 Q-190,-60 -150,-64 L-90,-120 Q-70,-134 -30,-134 L90,-134 Q130,-134 150,-104 L190,-64 Q230,-60 236,-30 L236,40 Z" fill="#2a2f48" stroke={C.gold} strokeWidth={3} />
                        <path d="M-80,-110 L-40,-74 L80,-74 L80,-118 L-40,-118 Z" fill="rgba(127,216,255,0.25)" />
                        <circle cx={-120} cy={44} r={34} fill="#0b0d16" stroke={C.gold} strokeWidth={3} />
                        <circle cx={150} cy={44} r={34} fill="#0b0d16" stroke={C.gold} strokeWidth={3} />
                        <circle cx={226} cy={-30} r={10} fill={C.goldHi} />
                        {go > 0.05 && go < 0.98 && [0, 1, 2].map((i) => <line key={i} x1={-260 - i * 30} y1={-90 + i * 40} x2={-420 - i * 30} y2={-90 + i * 40} stroke={C.goldHi} strokeWidth={4} opacity={0.6} />)}
                      </g>
                    </svg>
                    <div style={{position: 'absolute', left: 260, top: 70 + (1 - P('o07', 0.1, 0.4)) * -60, width: 480, opacity: P('o07', 0.1, 0.4), borderRadius: 22, padding: '16px 24px', background: 'rgba(36,42,70,0.95)', border: `1.5px solid ${C.key}`}}>
                      <div style={{fontFamily: SANS, fontSize: 22, color: C.key, letterSpacing: 3}}>彼女</div>
                      <div style={{fontFamily: SANS, fontSize: 44, color: C.ink, marginTop: 6}}>迎えに来て</div>
                    </div>
                  </div>
                );
              })()}
            </div>
            <Checklist t={t} x={1170} y={150} items={CHECK} at={ckAt} w={660} />
          </Shot>

          {/* ===== o08〜o10：40代、50代、60代 → お金と心の余裕 → 彼女に心地よく ===== */}
          <Shot t={t} w={win('o08', 'o10', 0.35, 0.4)} enter="drop" exit="blur" cam={[1.0, 1.05]}>
            {(() => {
              const ages = [40, 50, 60];
              const up = P('o09', -0.2, 0.7);
              const cash = P('o09', 1.0, 1.6), heart = P('o09', 2.0, 1.6), her = P('o10', -0.3, 0.6);
              return (
                <>
                  {ages.map((n, i) => {
                    const p = P('o08', 0.05 + i * 0.65, 0.4);
                    const x0 = 560 + i * 400, y0 = 330, x1 = 560 + i * 180 + 50, y1 = 110;
                    const x = x0 + (x1 - x0) * up, y = y0 + (y1 - y0) * up, sc = 1 - 0.55 * up;
                    return p <= 0 ? null : (
                      <div key={i} style={{position: 'absolute', left: x - 170, top: y - (1 - out3(p)) * 300, width: 340, height: 220, opacity: cl(p * 2), transform: `scale(${sc}) rotate(${(i - 1) * 3}deg)`, borderRadius: 16,
                        border: `3px solid ${C.goldHi}`, background: 'linear-gradient(160deg, rgba(40,30,20,0.92), rgba(12,10,8,0.92))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px rgba(255,190,90,0.3)`}}>
                        <span style={{fontFamily: SERIF, fontSize: 130, color: C.goldHi}}>{n}</span>
                        <span style={{fontFamily: SERIF, fontSize: 70, color: C.ink, marginTop: 30}}>代</span>
                      </div>
                    );
                  })}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {ages.map((_, i) => <Bust key={i} t={t} x={560 + i * 400} y={680} s={1.4} color={MAN} ph={i} o={P('o08', 0.25 + i * 0.65, 0.4) * (1 - up)} />)}
                    <g opacity={up}>
                      <Bust t={t} x={460} y={700} s={2.6} color={MAN} />
                      {[['お金の余裕', cash, C.gold], ['心の余裕', heart, C.crimsonHi]].map(([lab, v, col], i) => (
                        <g key={i} transform={`translate(${860 + i * 230},320)`}>
                          <rect x={0} y={0} width={130} height={460} rx={10} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
                          <rect x={6} y={454 - 448 * (v as number) * 0.85} width={118} height={448 * (v as number) * 0.85} rx={6} fill={col as string} opacity={0.85} style={{filter: `drop-shadow(0 0 16px ${col})`}} />
                          {i === 0 ? <text x={65} y={440 - 380 * (v as number)} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill="#fff" opacity={v as number}>¥</text> : <Heart x={65} y={420 - 380 * (v as number)} s={0.9} color="#fff" o={v as number} />}
                          <text x={65} y={520} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.ink}>{lab as string}</text>
                        </g>
                      ))}
                    </g>
                    <g opacity={her}>
                      <ellipse cx={1560} cy={560} rx={260} ry={260} fill={C.goldHi} opacity={0.12 + 0.04 * Math.sin(t * 2)} style={{filter: 'blur(40px)'}} />
                      <Bust t={t} x={1560} y={680} s={2.3} color={WOMAN} female ph={2} />
                      {Array.from({length: 7}, (_, i) => <circle key={i} cx={1560 + Math.cos(i * 0.9 + t * 0.6) * 220} cy={520 + Math.sin(i * 0.9 + t * 0.6) * 150} r={5} fill={C.goldHi} opacity={0.7} />)}
                      <path d="M600,520 Q1050,330 1400,520" fill="none" stroke={C.goldHi} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 80} opacity={0.7} />
                    </g>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== o11：丁寧なお礼 → 誘い → 「また今度」。次の約束は空欄 ===== */}
          <Shot t={t} w={win('o11', 'o11', 0.35, 0.35)} enter="whipL" exit="punch" cam={[1.02, 1.08, 0, 0, 10, -10]}>
            {(() => {
              const a = S('o11');
              return (
                <>
                  <Phone x={720} y={50} w={640} h={880}>
                    <div style={{position: 'absolute', left: 34, top: 50, fontFamily: SANS, fontSize: 30, color: C.ink, letterSpacing: 2}}>彼女</div>
                    <Bubble x={26} y={120} p={ramp(t, a + 0.1, a + 0.4)} text="今日はごちそうさまでした！" size={32} w={580} />
                    <Bubble x={26} y={210} p={ramp(t, a + 0.5, a + 0.8)} text="本当に楽しかったです" size={32} w={580} />
                    <Bubble x={26} y={300} p={ramp(t, a + 0.9, a + 1.2)} text="素敵なお店をありがとうございました" size={29} w={580} />
                    <Bubble x={614} y={420} p={ramp(t, a + 2.0, a + 2.3)} text="来週、また行きませんか？" me read={ramp(t, a + 2.5, a + 2.7)} size={32} w={580} />
                    <Bubble x={26} y={530} p={ramp(t, a + 3.2, a + 3.5)} text="ありがとうございます、また今度ぜひ" size={29} w={590} gray={0.5} />
                  </Phone>
                  <Tag x={260} y={250} o={ramp(t, a + 1.0, a + 1.4)} text="お礼は丁寧" size={40} w={400} />
                  <div style={{position: 'absolute', left: 1180, top: 240, width: 560, opacity: ramp(t, a + 2.8, a + 3.3), textAlign: 'center'}}>
                    <div style={{fontFamily: SERIFB, fontSize: 46, color: C.ink, marginBottom: 20}}>次の約束</div>
                    <div style={{margin: '0 auto', width: 380, height: 300, borderRadius: 16, border: `3px dashed ${C.crimsonHi}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(8,10,20,0.7)'}}>
                      <span style={{fontFamily: SERIF, fontSize: 150, color: C.crimsonHi, opacity: 0.6 + 0.4 * Math.sin(t * 4), textShadow: `0 0 30px ${C.crimson}`}}>？</span>
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o12〜o13：厳しいことを言う → 「大人の気遣い」が、恋愛の候補から外す ===== */}
          <Shot t={t} w={win('o12', 'o13', 0.3, 0.35)} enter="punch" exit="whipL" cam={[1.06, 1.0]}>
            {(() => {
              const cold = P('o12', 0.2, 0.8);
              const lab = P('o13', 0.2, 0.5), out = P('o13', 1.8, 0.8), st = P('o13', 2.6, 0.3);
              const tiles = [0, 1, 2, 3];
              return (
                <>
                  <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 40% at 50% 50%, rgba(127,216,255,${0.12 * cold}), transparent)`}} />
                  <div style={{position: 'absolute', left: 630 - 470 * lab, top: 180 + 40 * lab, opacity: 1}}>
                    <Checklist t={t} x={0} y={60} items={CHECK} at={ckAt} w={660} cold={cold} s={1 - 0.15 * lab} />
                    <div style={{position: 'absolute', left: 0, top: -40, width: 561, textAlign: 'center', opacity: lab, fontFamily: SERIF, fontSize: 64, color: C.ink, whiteSpace: 'nowrap'}}>
                      「<span style={{color: COLD}}>大人の気遣い</span>」
                    </div>
                  </div>
                  <div style={{position: 'absolute', left: 1080, top: 210, width: 700, height: 600, opacity: lab, borderRadius: 16, border: `1.5px solid ${C.gold}`, background: 'rgba(8,10,20,0.7)'}}>
                    <div style={{fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 8, textAlign: 'center', marginTop: 26}}>恋愛の候補</div>
                    <svg width={700} height={520} style={{position: 'absolute', top: 80}}>
                      {tiles.map((i) => {
                        const me = i === 1;
                        const x = 50 + (i % 2) * 320, y = 20 + Math.floor(i / 2) * 230;
                        const dy = me ? out * 30 : 0;
                        return (
                          <g key={i} transform={`translate(${x},${y + dy}) rotate(${me ? out * 6 : 0},140,100)`} opacity={me ? 1 - 0.5 * out : 1} style={me ? {filter: `grayscale(${out})`} : undefined}>
                            <rect width={280} height={200} rx={12} fill="rgba(30,36,64,0.9)" stroke={me ? C.key : 'rgba(217,179,106,0.5)'} strokeWidth={me ? 4 : 2} />
                            <Bust t={t} x={140} y={130} s={0.9} color={me ? MAN : GRAY} ph={i} />
                            {me && <text x={140} y={188} textAnchor="middle" fontFamily={SANS} fontSize={26} fill={C.key}>あなた</text>}
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                  <Stamp x={1590} y={420} p={st} text="候補外" size={70} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o14〜o15：完璧なエスコートは「接待」→ 感謝はされる・嫌われもしない ===== */}
          <Shot t={t} w={win('o14', 'o15', 0.3, 0.4)} enter="whipL" exit="fade" cam={[1.0, 1.08, 0, -30]}>
            {(() => {
              const bowv = 1.5 + 0.2 * Math.sin(t * 2);
              const st = P('o14', 1.5, 0.3), thx = P('o15', 0.0, 0.4), noh = P('o15', 0.9, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform="translate(960,620) scale(1.3) translate(-960,-620)">
                    <ellipse cx={960} cy={620} rx={700} ry={360} fill={C.goldHi} opacity={0.06} style={{filter: 'blur(40px)'}} />
                    <rect x={700} y={700} width={720} height={26} rx={8} fill="#2a2234" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />
                    <rect x={740} y={726} width={20} height={190} fill="#1c1622" /><rect x={1360} y={726} width={20} height={190} fill="#1c1622" />
                    <Bust t={t} x={1260} y={610} s={1.7} color={WOMAN} female ph={2} bow={0.5 + 0.1 * Math.sin(t * 1.5)} />
                    <Fig t={t} x={560} y={920} s={2.0} color={MAN} lean={bowv} reach={0.9} />
                    <g transform={`translate(${880 + Math.sin(t * 1.4) * 4},${560 + Math.sin(t * 1.8) * 3})`}>
                      <ellipse cx={0} cy={40} rx={130} ry={20} fill="#e9dcc0" />
                      <path d="M-100,36 Q0,-90 100,36 Z" fill="rgba(217,179,106,0.85)" stroke={C.goldHi} strokeWidth={3} />
                      <circle cx={0} cy={-30} r={9} fill={C.goldHi} />
                    </g>
                    <Glass x={1140} y={698} s={1.2} />
                    <Candle x={1000} y={700} t={t} s={1.1} />
                    </g>
                  </svg>
                  <div style={{opacity: 1 - thx}}><Stamp x={960} y={230} p={st} text="接待" size={110} rot={-8} color={C.goldHi} /></div>
                  <div style={{position: 'absolute', left: 300, top: 120, width: 1320, display: 'flex', justifyContent: 'center', gap: 60, opacity: Math.max(thx, 0)}}>
                    {[['感謝はされる', thx], ['嫌われもしない', noh]].map(([s, p], i) => (
                      <div key={i} style={{opacity: p as number, transform: `translateY(${(1 - (p as number)) * 20}px)`, padding: '18px 34px', borderRadius: 12, border: `2px solid ${C.gold}`, background: 'rgba(8,10,20,0.85)', fontFamily: SERIFB, fontSize: 48, color: C.ink, whiteSpace: 'nowrap'}}>
                        <span style={{color: C.goldHi, marginRight: 14}}>✓</span>{s as string}
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o16〜o17：「いい人」止まり → 尽くすほど、心は静かに離れる ===== */}
          <Shot t={t} w={win('o16', 'o17', 0.3, 0.35)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const good = P('o16', 0.5, 0.4), man2 = P('o16', 1.6, 0.4);
              const away = ramp(t, S('o17') + 0.2, E('o17'));
              const gifts = Math.floor(ramp(t, S('o17') + 0.2, E('o17') - 0.3) * 5);
              const wx = 1180 + 500 * away;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={0} y={900} width={1920} height={4} fill="rgba(217,179,106,0.25)" />
                    <Fig t={t} x={480} y={900} s={2.7} color={MAN} />
                    {Array.from({length: gifts}, (_, i) => <GiftBox key={i} x={700 + (i % 2) * 20} y={900 - i * 104} s={1.0} />)}
                    <Fig t={t} x={wx} y={900} s={2.6} color={WOMAN} female dir={away > 0.02 ? 1 : -1} walk={away > 0.02 && away < 0.98 ? 0.6 : 0} ph={1} />
                    <g opacity={ramp(t, S('o17') + 0.3, S('o17') + 0.8)}>
                      <line x1={640} y1={460} x2={wx - 60} y2={460} stroke={COLD} strokeWidth={4} strokeDasharray="12 10" />
                      <path d={`M${wx - 60},444 L${wx - 36},460 L${wx - 60},476`} fill={COLD} />
                      <text x={(640 + wx - 60) / 2} y={420} textAnchor="middle" fontFamily={SANS} fontSize={50} fill={COLD}>心の距離</text>
                    </g>
                  </svg>
                  {/* 彼女の頭の中：「いい人」の箱と、空っぽの「男として」の箱 */}
                  <div style={{position: 'absolute', left: 860, top: 70, width: 900, display: 'flex', gap: 50, transform: 'scale(1.25)', transformOrigin: '50% 0%', opacity: Math.max(good, 0) * (1 - ramp(t, S('o17'), S('o17') + 0.5))}}>
                    <div style={{width: 340, height: 260, borderRadius: 18, border: `2px solid ${C.gold}`, background: 'rgba(8,10,20,0.85)', textAlign: 'center', opacity: good}}>
                      <div style={{fontFamily: SERIF, fontSize: 56, color: C.goldHi, marginTop: 24}}>いい人</div>
                      <svg width={340} height={150}><Bust t={t} x={170} y={110} s={0.75} color={MAN} /></svg>
                    </div>
                    <div style={{width: 340, height: 260, borderRadius: 18, border: `3px dashed ${C.crimsonHi}`, background: 'rgba(8,10,20,0.6)', textAlign: 'center', opacity: man2}}>
                      <div style={{fontFamily: SERIF, fontSize: 52, color: C.ink, marginTop: 26}}>男として</div>
                      <div style={{fontFamily: SERIF, fontSize: 90, color: C.crimsonHi, marginTop: 6}}>×</div>
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o18：男のシルエットが財布に変わり、消える ===== */}
          <Shot t={t} w={win('o18', 'o18', 0.3, 0.3)} enter="punch" exit="fade" cam={[1.0, 1.08]}>
            {(() => {
              const m = P('o18', 0.5, 0.9), gone = P('o18', 2.2, 1.2);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <Fig t={t} x={960} y={900} s={2.6} color={MAN} o={1 - m} />
                  <g transform={`translate(960,${560 + gone * 60})`} opacity={1 - gone}>
                    <Wallet x={0} y={0} s={0.5 + 0.9 * out3(m)} o={m} />
                  </g>
                  {gone > 0 && coins.map((c, i) => {
                    const tt = Math.max(0, t - S('o18') - 2.2 - c.d);
                    return <circle key={i} cx={960 + c.x} cy={600 + tt * c.v} r={c.s} fill={C.goldHi} opacity={cl(1 - tt * 0.8)} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />;
                  })}
                </svg>
              );
            })()}
          </Shot>

          {/* ===== o19〜o20：お金も使わず、気も利かないのに追いかけられる男 → 真逆の「たった1つの行動」（伏せ札） ===== */}
          <Shot t={t} w={win('o19', 'o20', 0.3, 0.35)} enter="whipL" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const street = 1 - P('o20', 0.0, 0.6);
              const arr = P('o20', 0.2, 0.5), rev = P('o20', 1.2, 0.6), card = P('o20', 2.0, 0.9);
              const sh = (t * 140) % 480;
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: street}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      {[0, 1, 2, 3, 4].map((i) => {
                        const x = 2100 - ((sh + i * 480) % 2400);
                        return <g key={i}><line x1={x} y1={900} x2={x} y2={420} stroke="#3a3f58" strokeWidth={12} /><circle cx={x} cy={410} r={20} fill={C.goldHi} /><ellipse cx={x} cy={900} rx={120} ry={16} fill={C.goldHi} opacity={0.15} /></g>;
                      })}
                      <rect x={0} y={900} width={1920} height={60} fill="#151424" />
                      <Fig t={t} x={1100} y={900} s={2.7} color={MAN} walk={0.8} />
                      <Fig t={t} x={640} y={900} s={2.6} color={WOMAN} female walk={1} ph={1.3} o={P('o19', 3.2, 0.6)} />
                      {Array.from({length: 4}, (_, i) => <Heart key={i} x={600 + i * 40} y={400 - ((t * 60 + i * 50) % 160)} s={0.6} o={P('o19', 3.6, 0.5) * 0.85} />)}
                      <path d="M760,560 L960,560" stroke={C.key} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-t * 90} opacity={P('o19', 3.6, 0.5)} />
                    </svg>
                    <Tag x={1420} y={110} o={P('o19', 0.9, 0.4)} text="大してお金も使わず" color={GRAY} size={50} w={760} />
                    <Tag x={1420} y={230} o={P('o19', 2.3, 0.4)} text="気が利くわけでもない" color={GRAY} size={50} w={760} />
                  </div>
                  <div style={{position: 'absolute', inset: 0, opacity: 1 - street}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <Fig t={t} x={300} y={880} s={1.6} color={MAN} />
                      <Fig t={t} x={1620} y={880} s={1.6} color={WOMAN} female dir={-1} ph={2} />
                      <g opacity={arr * (1 - rev)}>
                        <line x1={420} y1={560} x2={1440} y2={560} stroke={C.gold} strokeWidth={10} />
                        <path d="M1440,530 L1500,560 L1440,590 Z" fill={C.gold} />
                        <text x={960} y={520} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.gold}>尽くす</text>
                      </g>
                      <g opacity={rev * (1 - card * 0.7)}>
                        <line x1={480} y1={560} x2={1500} y2={560} stroke={C.key} strokeWidth={10} />
                        <path d="M480,530 L420,560 L480,590 Z" fill={C.key} />
                        <text x={960} y={520} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill={C.key}>真逆</text>
                      </g>
                    </svg>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', opacity: card, fontFamily: SERIF, fontSize: 60, color: C.ink, whiteSpace: 'nowrap'}}>
                      ある<span style={{color: C.key}}>「たった1つの行動」</span>
                    </div>
                    <FaceDown t={t} x={960} y={170} w={420} h={560} p={card} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o21〜o22：尽くす男は損をし、その行動をする男が選ばれる → 研究と「具体的な一言」 ===== */}
          <Shot t={t} w={win('o21', 'o22', 0.3, 0.4)} enter="iris" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const sp = P('o21', 0.0, 0.5), lose = P('o21', 1.0, 0.6), win2 = P('o21', 2.2, 0.6);
              const p2 = P('o22', -0.2, 0.6);
              const nb = P('o22', 0.4, 0.6), word = P('o22', 3.0, 0.6);
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: sp * (1 - p2)}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <line x1={960} y1={120} x2={960} y2={960} stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                      <g style={{filter: `grayscale(${lose})`}}>
                        <Fig t={t} x={480} y={880} s={2.0} color={MAN} droop={0.6 * lose} />
                        <GiftBox x={640} y={880} s={0.9} />
                        <GiftBox x={660} y={790} s={0.8} />
                      </g>
                      {lose > 0 && coins.slice(0, 12).map((c, i) => {
                        const tt = ((t - S('o21') - 1.0 + c.d) % 1.4 + 1.4) % 1.4;
                        return <circle key={i} cx={480 + c.x * 0.6} cy={500 + tt * 300} r={c.s * 0.7} fill={C.gold} opacity={(1 - tt / 1.4) * lose * 0.8} />;
                      })}
                      <path d={`M1240,0 L1640,0 L1560,900 L1320,900 Z`} fill={C.goldHi} opacity={0.12 * win2} style={{filter: 'blur(10px)'}} />
                      <Fig t={t} x={1440} y={880} s={2.0} color={MAN} o={0.5 + 0.5 * win2} />
                      {Array.from({length: 4}, (_, i) => <Heart key={i} x={1360 + i * 50} y={440 - ((t * 50 + i * 50) % 140)} s={0.6} o={win2 * 0.8} />)}
                    </svg>
                    <Tag x={480} y={160} o={lose} text="尽くす男は、損をする" color={GRAY} size={44} w={800} />
                    <Tag x={1440} y={160} o={win2} text="その行動をする男が、選ばれる" color={C.key} size={44} w={860} />
                    <div style={{position: 'absolute', left: 1440 - 70, top: 290, width: 140, height: 190, opacity: win2, borderRadius: 12, border: `2px solid ${C.goldHi}`, background: 'linear-gradient(160deg, #4a0a18, #1c0610)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 50, color: '#fff', transform: `rotate(${Math.sin(t * 1.3) * 4}deg)`}}>〇〇</div>
                  </div>
                  <div style={{position: 'absolute', inset: 0, opacity: p2}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <g transform={`translate(560,${560 + Math.sin(t * 1.2) * 6})`} opacity={nb}>
                        <path d="M-320,-200 Q-160,-240 0,-200 L0,220 Q-160,180 -320,220 Z" fill="#1d1a26" stroke={C.gold} strokeWidth={3} />
                        <path d="M320,-200 Q160,-240 0,-200 L0,220 Q160,180 320,220 Z" fill="#221e2c" stroke={C.gold} strokeWidth={3} />
                        {Array.from({length: 6}, (_, i) => <line key={i} x1={-280} y1={-140 + i * 50} x2={-40} y2={-150 + i * 50} stroke="rgba(243,236,224,0.25)" strokeWidth={6} />)}
                        <g transform="translate(160,40) scale(0.75)">
                          <path d={ERL} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                          <path d="M-90,-40 L90,-40 L112,-4 Q120,8 104,8 L-104,8 Q-120,8 -112,-4 Z" fill={C.crimsonHi} opacity={0.85} />
                        </g>
                      </g>
                    </svg>
                    <Tag x={560} y={110} o={nb} text="人の心の仕組み" size={44} w={700} />
                    <div style={{position: 'absolute', left: 1080, top: 140, width: 720, textAlign: 'center', opacity: word}}>
                      <div style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, marginBottom: 30}}>次回のデートから使える</div>
                      <Say x={360} y={90} p={word} lines={['「〇〇〇〇〇」']} size={84} gold />
                      <div style={{position: 'absolute', left: 0, right: 0, top: 380, fontFamily: SERIF, fontSize: 64, color: C.key, textShadow: '0 0 30px rgba(255,90,30,0.6)'}}>具体的な一言</div>
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：フラスコからガラス管を流れる金の液体が、題の下を走る ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.04, 1.0]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 1.0), p2 = ramp(t, tA + 0.8, tA + 1.6), p3 = ramp(t, tA + 1.4, tA + 2.2), flow = ramp(t, tA + 1.8, tA + 3.4);
              const tube = 'M300,760 L300,830 Q300,870 340,870 L1580,870 Q1620,870 1620,830 L1620,760';
              return (
                <AbsoluteFill>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(960,420) rotate(${t * 6})`} opacity={0.25 * p1}>
                      {Array.from({length: 12}, (_, i) => { const an = (i * Math.PI) / 6; return <circle key={i} cx={Math.cos(an) * 460} cy={Math.sin(an) * 460} r={40} fill="none" stroke={C.gold} strokeWidth={2} />; })}
                      <circle r={460} fill="none" stroke={C.gold} strokeWidth={1.5} strokeDasharray="6 14" />
                    </g>
                    <g opacity={p1}>
                      <path d={tube} fill="none" stroke="rgba(255,245,230,0.5)" strokeWidth={26} strokeLinecap="round" />
                      <path d={tube} fill="none" stroke="#0a0e1c" strokeWidth={18} strokeLinecap="round" />
                      <path d={tube} fill="none" stroke={C.goldHi} strokeWidth={11} strokeDasharray={`${flow * 1500} 2000`} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
                      <path d={tube} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 40" strokeDashoffset={-t * 160} opacity={flow * 0.7} />
                    </g>
                    <g transform="translate(300,770) scale(0.8)" opacity={p1}>
                      <path d={ERL} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                      <path d={`M${-26 - 92 * 0.7},${-8 - 152 * 0.3} L${26 + 92 * 0.7},${-8 - 152 * 0.3} L118,-8 Q126,8 106,8 L-106,8 Q-126,8 -118,-8 Z`} fill={C.gold} opacity={0.9 - 0.3 * flow} />
                    </g>
                    <g transform="translate(1620,770) scale(0.8)" opacity={p1}>
                      <path d={ERL} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                      <path d={`M${-26 - 92 * (1 - 0.5 * flow)},${-8 - 152 * 0.5 * flow} L${26 + 92 * (1 - 0.5 * flow)},${-8 - 152 * 0.5 * flow} L118,-8 Q126,8 106,8 L-106,8 Q-126,8 -118,-8 Z`} fill={C.crimsonHi} opacity={0.3 + 0.6 * flow} />
                    </g>
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center', marginTop: -160}}>
                      <div style={{fontFamily: SANS, fontSize: 32, letterSpacing: 16, color: C.gold, marginBottom: 40, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 96, color: C.ink, letterSpacing: 8, opacity: p2, transform: `translateX(${(1 - p2) * -40}px)`, whiteSpace: 'nowrap'}}>尽くす男より、</div>
                      <div style={{fontFamily: SERIF, fontSize: 170, letterSpacing: 14, marginTop: 10, opacity: p3, transform: `scale(${1.25 - 0.25 * out3(p3)})`, whiteSpace: 'nowrap',
                        background: `linear-gradient(100deg, ${C.goldHi} 0%, ${C.key} 45%, ${C.crimsonHi} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,120,60,0.55))'}}>頼む男</div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterTube t={t} a={S('c0')} b={E('c0') + 0.2} no="通説の否定" lines={['「尽くし方が足りない」も「控えめにする」も、', 'どちらも間違い']} size={64} />

          {/* ===== 001〜003：2つの選択。左のダイヤル「もっと尽くす」を回す ===== */}
          <Shot t={t} w={win('001', '003', 0.3, 0.35)} enter="zoom" exit="whipR" cam={[1.0, 1.05]}>
            {(() => {
              const ap = P('001', 0.2, 0.6), hiL = P('002', 0, 0.4);
              const v = 0.5 + 0.45 * P('002', 0.6, 1.4);
              const look = Math.sin(t * 1.4) > 0 ? 1 : -1;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Dial t={t} x={480} y={400} val={v} label="もっと尽くす" color={C.key} o={ap} hi={hiL} />
                    <Dial t={t} x={1440} y={400} val={0.5} label="引く" color={COLD} o={ap * (1 - 0.6 * hiL)} />
                    <Fig t={t} x={960} y={930} s={1.7} color={MAN} dir={hiL > 0.5 ? -1 : (look as 1 | -1)} reach={hiL * 0.6} />
                    <text x={960} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill={C.ink} opacity={ap * (1 - hiL)}>2つのどちらか</text>
                  </svg>
                  {[['もっといい店を予約する', 0.0], ['もっと高価なプレゼントを贈る', 1.4], ['もっとマメに連絡する', 2.8]].map(([s, off], i) => (
                    <Tag key={i} x={480} y={720 + i * 96} o={P('003', off as number, 0.35)} text={s as string} color={C.key} size={42} w={820} />
                  ))}
                  <svg width={1920} height={1080} style={{position: 'absolute', pointerEvents: 'none'}}>
                    <GiftBox x={1500} y={900} s={0.6 + 0.9 * P('003', 1.4, 1.2)} o={P('003', 1.4, 0.4) * (1 - 0)} />
                    <g opacity={P('003', 0.0, 0.4)}>
                      <Fork x={1220} y={860} s={0.9} />
                      {[0, 1, 2].map((i) => <text key={i} x={1180 + i * 40} y={780} fontFamily={SANS} fontSize={34} fill={C.goldHi} opacity={P('003', 0.2 + i * 0.25, 0.2)}>★</text>)}
                    </g>
                    {Array.from({length: 5}, (_, i) => <rect key={i} x={1680} y={880 - i * 46 - 40} width={150} height={34} rx={14} fill="#e9dcc0" opacity={P('003', 2.8 + i * 0.18, 0.2)} />)}
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 004〜007：右のダイヤル「引く」→ ネットと恋愛本のアドバイスの山 ===== */}
          <Shot t={t} w={win('004', '007', 0.3, 0.35)} enter="whipR" exit="punch" cam={[1.0, 1.05]}>
            {(() => {
              const v = 0.5 - 0.42 * P('005', 0.3, 1.4);
              const ph2 = P('006', -0.2, 0.6);
              const bubbles = Math.max(0, 6 - Math.floor(P('005', 0.6, 3.0) * 6));
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: 1 - ph2}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <Dial t={t} x={560} y={420} val={v} label="引く" color={COLD} hi={P('004', 0, 0.4)} />
                    </svg>
                    <Say x={560} y={760} p={P('005', 0.0, 0.4)} lines={['尽くしすぎて、重いと思われたのか']} size={44} think />
                    <Phone x={1360} y={80} w={480} h={760}>
                      <div style={{position: 'absolute', left: 30, top: 50, fontFamily: SANS, fontSize: 28, color: C.ink}}>彼女</div>
                      {Array.from({length: 6}, (_, i) => (
                        <div key={i} style={{position: 'absolute', right: 26, top: 120 + i * 90, width: 200 + (i % 3) * 50, height: 56, borderRadius: 24, background: '#e9dcc0', opacity: i < bubbles ? 1 : 0.08, transition: 'none'}} />
                      ))}
                    </Phone>
                    <Tag x={1360} y={870} o={P('005', 1.4, 0.4)} text="連絡を減らす・そっけない態度" color={COLD} size={42} w={860} />
                  </div>
                  <div style={{position: 'absolute', inset: 0, opacity: ph2}}>
                    {pile.map((c, i) => {
                      const p = P('006', c.d, 0.35);
                      const hl = P('007', 0, 0.4);
                      return p <= 0 ? null : (
                        <div key={i} style={{position: 'absolute', left: c.x - 130, top: c.y - (1 - p) * 200, width: 260, height: c.book ? 170 : 110, opacity: p * (1 - 0.7 * hl), transform: `rotate(${c.rot}deg)`, filter: `blur(${hl * 3}px)`,
                          borderRadius: c.book ? 6 : 16, background: c.book ? 'linear-gradient(160deg, #3a1a26, #1c0e16)' : 'rgba(30,36,64,0.92)', border: `1.5px solid ${c.book ? C.gold : 'rgba(127,216,255,0.6)'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 28, color: C.ink}}>
                          {c.book ? '恋愛本' : 'ネットの記事'}
                        </div>
                      );
                    })}
                    <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: SERIF, fontSize: 64, color: C.ink, opacity: P('006', 1.2, 0.5) * (1 - P('007', 0, 0.3))}}>アドバイスは、<span style={{color: C.key}}>山ほど</span></div>
                    {['「押してダメなら引け」', '「返信を遅らせろ」'].map((s, i) => {
                      const p = P('007', i * 0.8, 0.4);
                      return p <= 0 ? null : (
                        <div key={i} style={{position: 'absolute', left: 960 - 420, width: 840, top: 280 + i * 230, textAlign: 'center', opacity: p, transform: `scale(${1.3 - 0.3 * out3(p)}) rotate(${(i ? 2 : -2)}deg)`,
                          padding: '30px 0', borderRadius: 16, border: `3px solid ${C.key}`, background: 'rgba(20,14,20,0.94)', fontFamily: SERIF, fontSize: 72, color: '#fff', boxShadow: `0 0 50px rgba(255,122,46,0.35)`, whiteSpace: 'nowrap'}}>{s}</div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 008〜010：どちらも × → どちらも「尽くす量」のつまみを回しているだけ ===== */}
          <Shot t={t} w={win('008', '010', 0.3, 0.35)} enter="punch" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const x1 = P('008', 0.2, 0.3), x2 = P('008', 0.6, 0.3);
              const merge = P('009', 0.0, 0.8);
              const lvl = 0.5 + 0.38 * P('010', 0.1, 0.7) - 0.7 * P('010', 1.1, 0.7);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - merge}>
                      <Dial t={t} x={560 + 400 * merge} y={420} val={0.95} label="もっと尽くす" color={C.key} />
                      <Dial t={t} x={1360 - 400 * merge} y={420} val={0.08} label="引く" color={COLD} />
                    </g>
                    <g opacity={merge} transform="translate(960,0)">
                      <rect x={-110} y={160} width={220} height={620} rx={14} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
                      <rect x={-100} y={770 - 600 * lvl} width={200} height={600 * lvl} rx={8} fill={C.gold} opacity={0.85} style={{filter: `drop-shadow(0 0 16px ${C.gold})`}} />
                      {Array.from({length: 11}, (_, i) => <line key={i} x1={70} x2={106} y1={770 - i * 60} y2={770 - i * 60} stroke="rgba(255,245,230,0.6)" strokeWidth={2} />)}
                      <text x={0} y={850} textAnchor="middle" fontFamily={SERIFB} fontSize={54} fill={C.ink}>尽くす量</text>
                      <g opacity={P('010', 0.1, 0.3) * (1 - P('010', 1.0, 0.3))}><path d="M200,500 L240,440 L280,500 Z" fill={C.key} /><text x={300} y={490} fontFamily={SERIFB} fontSize={50} fill={C.key}>増やす</text></g>
                      <g opacity={P('010', 1.1, 0.3)}><path d="M200,560 L240,620 L280,560 Z" fill={COLD} /><text x={300} y={610} fontFamily={SERIFB} fontSize={50} fill={COLD}>減らす</text></g>
                    </g>
                  </svg>
                  <div style={{opacity: 1 - merge}}>
                    <Stamp x={560} y={420} p={x1} text="×" size={200} rot={0} />
                    <Stamp x={1360} y={420} p={x2} text="×" size={200} rot={0} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 011〜015：今回の工夫「親切の流れ」。2本のフラスコとパイプ。一方通行と往復 ===== */}
          <Shot t={t} w={win('011', '015', 0.3, 0.5)} enter="fade" exit="fade" cam={[1.06, 1.0]}>
            {(() => {
              const rig = P('012', -0.6, 0.9);
              const fwd = P('013', 0.0, 0.5), back = P('014', 0.0, 0.5);
              const lM = 0.75 - 0.35 * ramp(t, S('013') + 0.2, E('013') + 0.3) + 0.25 * ramp(t, S('014') + 0.2, E('014') + 0.4);
              const lW = 0.12 + 0.4 * ramp(t, S('013') + 0.2, E('013') + 0.3) - 0.12 * ramp(t, S('014') + 0.2, E('014') + 0.4);
              const q = P('012', 0.3, 0.5) * (1 - fwd);
              const tags = P('015', 0.4, 0.4), st1 = P('015', 1.6, 0.4), st2 = P('015', 2.4, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <FlowRig t={t} id="r1" x={960} y={800} s={1.22} fwd={fwd} back={back} lM={lM} lW={lW} o={rig} hearts={back * 0.8} />
                    <text x={960} y={640} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill="#fff" opacity={q * (0.7 + 0.3 * Math.sin(t * 4))}>？</text>
                  </svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SERIF, fontSize: 64, color: C.ink, opacity: q}}>親切は、<span style={{color: C.key}}>どちらの向き</span>に流れているか</div>
                  <Tag x={960} y={470} o={fwd * (1 - back)} text="一方通行" color={C.gold} size={60} w={600} fg={C.goldHi} />
                  <Tag x={960} y={470} o={back * (1 - tags)} text="往復" color={C.key} size={60} w={600} fg={C.key} />
                  <Tag x={960} y={420} o={tags} text="どれだけ店選びを頑張っても" color={GRAY} size={44} w={800} strike={st1} />
                  <Tag x={960} y={530} o={tags} text="どれだけ駆け引きをしても" color={GRAY} size={44} w={800} strike={st2} />
                </>
              );
            })()}
          </Shot>

          <ChapterTube t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" lines={['好意は「してもらった側」ではなく', '「してあげた側」に育つ']} size={74} />

          {/* ===== 101〜103：「人に優しくすれば、相手も自分を好きになる」→ 札がひっくり返る（真逆） ===== */}
          <Shot t={t} w={win('101', '103', 0.3, 0.35)} enter="drop" exit="flip" cam={[1.0, 1.05]}>
            {(() => {
              const cardP = P('101', 0.0, 0.5), give = P('101', 0.8, 1.0);
              const crowd = P('102', 0.0, 0.6);
              const flip = P('103', 0.3, 0.7);
              return (
                <>
                  <div style={{position: 'absolute', left: 960 - 700, top: 90, width: 1400, padding: '34px 0', textAlign: 'center', opacity: cardP, borderRadius: 18, border: `2px solid ${C.gold}`, background: 'rgba(20,16,12,0.9)',
                    transform: `perspective(1600px) rotateX(${flip * 180}deg)`, boxShadow: '0 0 40px rgba(217,179,106,0.2)'}}>
                    <div style={{fontFamily: SERIF, fontSize: 60, color: C.ink, whiteSpace: 'nowrap', opacity: flip > 0.5 ? 0.2 : 1}}>「人に優しくすれば、相手も自分を好きになる」</div>
                  </div>
                  <Stamp x={960} y={170} p={P('103', 0.9, 0.3)} text="真逆" size={90} rot={-8} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={720} y={900} s={1.9} color={MAN} reach={give} />
                    <Fig t={t} x={1200} y={900} s={1.85} color={WOMAN} female dir={-1} ph={2} />
                    <GiftBox x={820 + 220 * give} y={680} s={0.8} o={cardP} />
                    <Heart x={1200} y={430 - 30 * give} s={1.6 * give * (1 - flip)} o={give * (1 - flip)} />
                    {flip > 0 && <text x={1200} y={450} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill={COLD} opacity={flip}>？</text>}
                    {Array.from({length: 9}, (_, i) => <Bust key={i} t={t} x={260 + i * 175} y={1020} s={0.55} color="#2f3550" ph={i} bow={Math.max(0, Math.sin(t * 3 + i)) * 0.5} o={crowd * (1 - flip)} />)}
                  </svg>
                  <Tag x={960} y={330} o={crowd * (1 - flip)} text="当たり前" size={44} w={500} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 104：親切にしてもらった側（小さな好意）と、頼まれて手を貸した側（大きな好意） ===== */}
          <Shot t={t} w={win('104', '104', 0.3, 0.4)} enter="flip" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const l = P('104', 0.2, 0.5), r = P('104', 1.2, 0.5), carry = P('104', 1.4, 1.2), big = P('104', 2.0, 1.0);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={120} x2={960} y2={960} stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                    <g opacity={l}>
                      <Fig t={t} x={300} y={900} s={1.6} color={MAN} reach={0.8} />
                      <GiftBox x={470} y={700} s={0.7} />
                      <Fig t={t} x={640} y={900} s={1.55} color={WOMAN} female dir={-1} ph={2} />
                      <Heart x={640} y={460} s={0.7} />
                    </g>
                    <g opacity={r}>
                      <Fig t={t} x={1300 - 0 * carry} y={900} s={1.55} color={WOMAN} female reach={0.7} walk={carry < 1 ? 0.6 : 0} ph={1} />
                      <rect x={1330 + 150 * carry} y={640} width={110} height={90} rx={6} fill="#6a4e2a" stroke={C.goldHi} strokeWidth={2} />
                      <Fig t={t} x={1660} y={900} s={1.6} color={MAN} dir={-1} ph={3} />
                      <Heart x={1300} y={420} s={0.7 + 1.5 * big} />
                    </g>
                  </svg>
                  <Tag x={480} y={130} o={l} text="親切にしてもらった" size={42} w={760} />
                  <Tag x={1440} y={130} o={r} text="頼まれて手を貸した" color={C.key} size={42} w={760} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 105：フランクリンと、敵対していた議員（18世紀の服装の影）。贈り物も機嫌とりもやめた ===== */}
          <Shot t={t} w={win('105', '105', 0.3, 0.35)} enter="iris" exit="fade" cam={[1.0, 1.07, 0, 0, 0, -20]}>
            {(() => {
              const nm = P('105', 1.3, 0.6), foe = P('105', 4.2, 0.6), g1 = P('105', 6.3, 0.4), g2 = P('105', 7.4, 0.4), x = P('105', 8.5, 0.35);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {Array.from({length: 7}, (_, i) => <g key={i} opacity={0.22}><rect x={100 + i * 250} y={180} width={200} height={600} fill="none" stroke={C.gold} strokeWidth={2} />{Array.from({length: 5}, (_, k) => <line key={k} x1={100 + i * 250} x2={300 + i * 250} y1={300 + k * 120} y2={300 + k * 120} stroke={C.gold} strokeWidth={2} />)}{Array.from({length: 12}, (_, k) => <rect key={'b' + k} x={110 + i * 250 + (k % 6) * 30} y={240 + Math.floor(k / 6) * 120 + (k % 3) * 8} width={20} height={52 - (k % 3) * 8} fill={k % 2 ? C.crimson : C.gold} opacity={0.6} />)}</g>)}
                    <Candle x={960} y={880} t={t} s={1.3} />
                    <Fig18 t={t} x={560} y={920} s={2.3} color={MAN} />
                    <Fig18 t={t} x={1380} y={920} s={2.3} color={OTHER} wig dir={-1} ph={2} cross={1} o={foe} />
                    <path d={`M820,500 L900,460 L870,520 L960,480 L930,550 L1040,500`} fill="none" stroke={C.crimsonHi} strokeWidth={6} opacity={foe * (1 - x * 0.6) * (0.7 + 0.3 * Math.sin(t * 9))} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
                    <g opacity={g1}><GiftBox x={760} y={760} s={0.8} /></g>
                    <g opacity={g2}><Fig t={t} x={880} y={860} s={0.8} color={GRAY} lean={2} ph={4} /></g>
                    {x > 0 && <g stroke={C.crimsonHi} strokeWidth={10} strokeLinecap="round" opacity={x}><line x1={700} y1={630} x2={940} y2={870 * 1} /><line x1={940} y1={630} x2={700} y2={870} /></g>}
                  </svg>
                  <div style={{position: 'absolute', left: 140, top: 90, opacity: nm}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 6}}>アメリカ建国の父の1人</div>
                    <div style={{fontFamily: SERIF, fontSize: 64, color: C.ink, marginTop: 8, whiteSpace: 'nowrap'}}>ベンジャミン・フランクリン</div>
                  </div>
                  <Tag x={1380} y={150} o={foe} text="敵対していた議員" color={C.crimsonHi} size={40} w={600} />
                  <Tag x={820} y={330} o={g1} text="贈り物" size={34} w={300} strike={x} />
                  <Tag x={1040} y={330} o={g2} text="機嫌をとる" size={34} w={300} strike={x} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 106〜107：「本を貸してもらえませんか」→ 議員が本を手渡す → 自分から話しかける → 生涯の友人 ===== */}
          <Shot t={t} w={win('106', '107', 0.3, 0.4)} enter="fade" exit="zoomOut" cam={[1.02, 1.08]}>
            {(() => {
              const ask = P('106', 0.2, 0.4) * (1 - P('107', 0.0, 0.4));
              const hand = P('107', 0.2, 1.0), near = P('107', 3.0, 1.4), talk = P('107', 3.3, 0.4), friends = P('107', 5.2, 0.6);
              const lx = 1380 - 300 * near;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={600} rx={800} ry={360} fill={C.goldHi} opacity={0.05 + 0.08 * friends} style={{filter: 'blur(40px)'}} />
                    <Fig18 t={t} x={560} y={920} s={2.3} color={MAN} arm={0.5 * hand} />
                    <Fig18 t={t} x={lx} y={920} s={2.3} color={OTHER} wig dir={-1} ph={2} arm={hand > 0 && hand < 1 ? 0.8 : 0.2} walk={near > 0 && near < 1 ? 0.7 : 0} cross={P('106', 0, 0.2) > 0 && hand === 0 ? 1 : 0} />
                    <g transform={`translate(${lx - 100 - (lx - 100 - 680) * hand},${640 - Math.sin(hand * Math.PI) * 80}) rotate(${-10 + 20 * hand})`} opacity={P('106', 2.5, 0.5)}>
                      <rect x={-60} y={-44} width={120} height={88} rx={4} fill="#5a1c22" stroke={C.goldHi} strokeWidth={3} />
                      <rect x={-60} y={-44} width={16} height={88} fill={C.gold} />
                      <line x1={-30} y1={-20} x2={40} y2={-20} stroke={C.goldHi} strokeWidth={3} />
                    </g>
                    {friends > 0 && <path d={`M640,560 Q${(640 + lx) / 2},${480 - 30 * Math.sin(t * 2)} ${lx - 80},560`} fill="none" stroke={C.goldHi} strokeWidth={6} opacity={friends} strokeDasharray="14 10" strokeDashoffset={-t * 60} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />}
                  </svg>
                  <Say x={760} y={110} p={ask} lines={['あなたが持っている珍しい本を、', '数日だけ貸してもらえませんか']} size={44} tail="l" />
                  <Tag x={1200} y={150} o={P('107', 1.4, 0.4) * (1 - talk)} text="それまで、口もきかなかった" color={COLD} size={38} w={700} />
                  <Say x={lx - 120} y={260} p={talk * (1 - friends * 0.0)} lines={['……！']} size={60} tail="r" gold />
                  <Tag x={960} y={120} o={friends} text="生涯の友人" color={C.goldHi} size={56} w={600} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 108：昔の逸話 → 実験へ ===== */}
          <Shot t={t} w={win('108', '108', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const mv = P('108', 0.3, 1.0);
              return (
                <>
                  <div style={{position: 'absolute', left: 560 - 240 * mv, top: 200, width: 560, height: 520, borderRadius: 10, background: 'linear-gradient(170deg, #4a3a24, #2a2016)', border: `2px solid ${C.gold}`, transform: `rotate(${-4 - 4 * mv}deg)`, opacity: 1 - 0.4 * mv}}>
                    <svg width={560} height={520}><Fig18 t={t} x={200} y={440} s={1.3} color="#1c140c" /><Fig18 t={t} x={380} y={440} s={1.3} color="#1c140c" wig dir={-1} ph={2} /></svg>
                  </div>
                  <Tag x={560 - 240 * mv + 280} y={760} o={1} text="昔の逸話" size={40} w={400} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(1360,${700})`} opacity={mv}>
                      <path d={ERL} transform="scale(1.4)" fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.8)" strokeWidth={3} />
                      <path d="M-128,-64 L128,-64 L160,-10 Q170,12 148,12 L-148,12 Q-170,12 -160,-10 Z" fill={C.crimsonHi} opacity={0.85} />
                    </g>
                  </svg>
                  <Tag x={1360} y={760} o={mv} text="実験" color={C.key} size={40} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 109〜111：2016年の実験（記録カード＋シルエットの再現） ===== */}
          <Shot t={t} w={win('109', '111', 0.3, 0.4)} enter="whipL" exit="fade" cam={[1.0, 1.03]}>
            {(() => {
              const pins = P('109', 2.5, 0.6) * (1 - P('110', -0.2, 0.4));
              const sc = P('110', 0.0, 0.5), ask = P('110', 1.4, 0.4), walk = P('110', 2.8, 1.4);
              const res = P('111', 0.0, 0.5), bar = P('111', 1.0, 2.0), close = P('111', 2.4, 1.4);
              const px = 1080 + 250 * walk, ox = 1640 - 90 * close;
              return (
                <>
                  <RecordCard t={t} t0={S('109') - 0.1} no="01" title="実験記録" x={80} y={110} width={760}
                    rows={[['年', '2016年'], ['研究', '日本の大学の研究者'], ['場所', '日本とアメリカ'], ['方法', '頼まれて手を貸す']]} />
                  <div style={{position: 'absolute', left: 80, top: 600, width: 760, opacity: res, transform: `translateY(${(1 - res) * 20}px)`, padding: '20px 40px', borderRadius: 6, border: `1.5px solid ${C.key}`, background: 'rgba(30,16,12,0.88)'}}>
                    <div style={{display: 'flex', fontFamily: SERIF, fontSize: 40, lineHeight: '66px'}}>
                      <span style={{width: 130, color: C.dim, fontFamily: SANS, fontSize: 28, letterSpacing: 4}}>結果</span>
                      <span style={{color: C.ink}}>好意が<span style={{color: C.key}}>上がった</span></span>
                    </div>
                    <div style={{display: 'flex', fontFamily: SERIF, fontSize: 40, lineHeight: '66px', opacity: P('111', 3.0, 0.5)}}>
                      <span style={{width: 130}} />
                      <span style={{color: C.ink}}>関係を<span style={{color: C.key}}>近く</span>感じた</span>
                    </div>
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={pins}>
                      <path d="M1140,480 Q1400,300 1660,480" fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 40} />
                      {[[1140, '日本'], [1660, 'アメリカ']].map(([x, lab], i) => (
                        <g key={i} transform={`translate(${x},480)`}>
                          <path d="M0,0 C-30,-40 -30,-80 0,-80 C30,-80 30,-40 0,0 Z" fill={i ? C.gold : C.crimsonHi} />
                          <circle cx={0} cy={-55} r={10} fill="#0b1122" />
                          <text x={0} y={60} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.ink}>{lab}</text>
                        </g>
                      ))}
                    </g>
                    <g opacity={sc}>
                      <rect x={980} y={880} width={880} height={4} fill="rgba(217,179,106,0.3)" />
                      <Fig t={t} x={px} y={880} s={1.6} color={PERSON} walk={walk > 0 && walk < 1 ? 0.8 : 0} reach={walk >= 1 ? 0.8 : 0} />
                      <Fig t={t} x={ox} y={880} s={1.6} color={OTHER} dir={-1} ph={2} reach={0.4} />
                      <rect x={ox - 140} y={760} width={90} height={70} rx={6} fill="#6a4e2a" stroke={C.goldHi} strokeWidth={2} transform={`translate(${-20 * walk},${-30 * cl((walk - 0.9) * 10)})`} />
                      <text x={px} y={540} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim}>参加者</text>
                      <text x={ox} y={540} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim}>相手</text>
                    </g>
                    <g opacity={bar > 0 ? 1 : 0} transform="translate(1800,0)">
                      <rect x={-46} y={880 - 330 * bar} width={92} height={330 * bar} rx={8} fill={C.key} opacity={0.85} style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />
                      <path d={`M0,${830 - 330 * bar - 40} L30,${830 - 330 * bar} L10,${830 - 330 * bar} L10,${830 - 330 * bar + 30} L-10,${830 - 330 * bar + 30} L-10,${830 - 330 * bar} L-30,${830 - 330 * bar} Z`} fill="#fff" />
                      <text x={0} y={930} textAnchor="middle" fontFamily={SANS} fontSize={32} fill={C.ink}>好意</text>
                    </g>
                    {close > 0 && <line x1={px + 40} y1={720} x2={ox - 40} y2={720} stroke={C.goldHi} strokeWidth={5} opacity={close} strokeDasharray="12 8" />}
                  </svg>
                  <Say x={ox - 40} y={330} p={ask * (1 - res)} lines={['ちょっと手伝ってほしい']} size={40} tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 112〜116：もう1つの結果。頼まれて助けた／自分から助けた → 好意を生んだのは「頼まれたこと」 ===== */}
          <Shot t={t} w={win('112', '116', 0.3, 0.4)} enter="flip" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const hd = P('112', 0.0, 0.5), lp = P('112', 0.6, 0.6), rp = P('112', 1.6, 0.6);
              const upL = P('112', 0.9, 1.2), self = P('113', 0.0, 1.4);
              const eq = P('114', 0.0, 0.4), help = P('115', 0.2, 0.4), hst = P('115', 1.2, 0.4), ask = P('115', 1.8, 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', opacity: hd, fontFamily: SANS, fontSize: 36, color: C.gold, letterSpacing: 10}}>実験記録 01 ── もう1つの結果</div>
                  {[0, 1].map((k) => (
                    <div key={k} style={{position: 'absolute', left: k ? 1000 : 120, top: 140, width: 800, height: 660, borderRadius: 18, opacity: k ? rp : lp, border: `2px solid ${k ? 'rgba(127,216,255,0.6)' : C.key}`, background: 'rgba(8,10,20,0.7)'}}>
                      <div style={{textAlign: 'center', marginTop: 24, fontFamily: SERIFB, fontSize: 46, color: k ? COLD : C.key}}>{k ? '自分から進んで助けた' : '頼まれて手を貸した'}</div>
                    </div>
                  ))}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={lp}>
                      <Fig t={t} x={330} y={760} s={1.4} color={PERSON} reach={0.8} />
                      <Fig t={t} x={560} y={760} s={1.4} color={OTHER} dir={-1} ph={2} reach={0.4} />
                      <rect x={400} y={640} width={80} height={60} rx={6} fill="#6a4e2a" stroke={C.goldHi} strokeWidth={2} />
                      <rect x={700} y={780 - 300 * upL} width={70} height={300 * upL} rx={6} fill={C.key} style={{filter: `drop-shadow(0 0 12px ${C.key})`}} />
                      <path d={`M735,${740 - 300 * upL} l24,34 l-48,0 Z`} fill="#fff" opacity={upL} />
                      <text x={735} y={830} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.ink}>好意</text>
                    </g>
                    <g opacity={rp}>
                      <Fig t={t} x={1180 + 180 * self} y={760} s={1.4} color={PERSON} walk={self > 0 && self < 1 ? 0.8 : 0} reach={self >= 1 ? 0.8 : 0} />
                      <Fig t={t} x={1500} y={760} s={1.4} color={OTHER} dir={-1} ph={3} />
                      <rect x={1400} y={680 - 40 * cl((self - 0.9) * 10)} width={80} height={60} rx={6} fill="#6a4e2a" stroke={C.goldHi} strokeWidth={2} />
                      <rect x={1640} y={780 - 70} width={70} height={70} rx={6} fill={COLD} opacity={0.7} />
                      <path d="M1650,690 L1700,690" stroke="#fff" strokeWidth={6} opacity={self} />
                      <text x={1675} y={830} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.ink}>好意</text>
                    </g>
                    <g opacity={eq}><rect x={920} y={440} width={80} height={14} fill={C.goldHi} /><rect x={920} y={474} width={80} height={14} fill={C.goldHi} /></g>
                  </svg>
                  <Tag x={960} y={830} o={eq * (1 - help)} text="同じ親切" size={46} w={400} />
                  <Tag x={960} y={830} o={help} text="助けたこと" color={GRAY} size={46} w={420} strike={hst} />
                  <Say x={470} y={210} p={ask} lines={['あなたに頼みたい']} size={44} gold tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 117〜120：理由は2つ（伏せた札）。1つ目「行動に気持ちを合わせる」→ 手間をかけたから、好きなんだ ===== */}
          <Shot t={t} w={win('117', '120', 0.3, 0.4)} enter="rise" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const cp = P('117', 0.6, 0.6), f1 = P('118', 0.2, 0.7), mv = P('119', -0.2, 0.8);
              const work = Math.min(0.999, P('119', 0.2, 2.4)), clock = P('119', 0.4, 0.4);
              const th = P('120', 0.6, 0.5), heart = P('120', 3.4, 1.0);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, transform: `translate(${-560 * mv}px, ${-120 * mv}px) scale(${1 - 0.45 * mv})`, transformOrigin: '50% 10%'}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: P('117', 0, 0.4) * (1 - mv), fontFamily: SERIF, fontSize: 64, color: C.ink}}>理由は<span style={{color: C.key}}>2つ</span></div>
                    <FlipCard t={t} x={700} y={220} p={cp} flip={f1} back="1" front={['行動に', '気持ちを合わせる']} size={50} />
                    <FlipCard t={t} x={1220} y={220} p={P('117', 0.9, 0.6)} flip={0} back="2" front={[]} ph={1} />
                  </div>
                  <div style={{position: 'absolute', inset: 0, opacity: mv}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <rect x={300} y={900} width={1400} height={4} fill="rgba(217,179,106,0.3)" />
                      <Fig t={t} x={700 + 380 * work} y={900} s={1.9} color={WOMAN} female walk={work > 0 && work < 1 ? 0.8 : 0} reach={0.7} />
                      <rect x={760 + 380 * work} y={650} width={110} height={90} rx={6} fill="#6a4e2a" stroke={C.goldHi} strokeWidth={2} />
                      <Fig t={t} x={1500} y={900} s={1.9} color={MAN} dir={-1} ph={2} />
                      <g transform="translate(470,560)" opacity={clock}>
                        <circle r={90} fill="rgba(8,10,20,0.85)" stroke={C.gold} strokeWidth={4} />
                        <path d={`M0,0 L0,-90 A90,90 0 ${work > 0.5 ? 1 : 0} 1 ${90 * Math.sin(work * 2 * Math.PI)},${-90 * Math.cos(work * 2 * Math.PI)} Z`} fill={C.gold} opacity={0.5} />
                        <line x1={0} y1={0} x2={60 * Math.sin(t * 3)} y2={-60 * Math.cos(t * 3)} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
                        <text x={0} y={140} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.ink}>時間・手間</text>
                      </g>
                      <Heart x={470} y={545} s={2.2 * heart} o={heart} />
                    </svg>
                    <Say x={1120} y={140} p={th} lines={['これだけ手間をかけたんだから、', '私はこの人のことが好きなんだ']} size={42} think gold tail="l" />
                    <Tag x={960} y={40} o={P('119', 0.0, 0.4) * (1 - th)} text="好きでもない相手のために" size={40} w={700} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 121〜122：2つ目「信頼の合図」→ 頼られた側は認められたと感じ、距離が縮まる ===== */}
          <Shot t={t} w={win('121', '122', 0.3, 0.4)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const cp = P('121', -0.3, 0.4), fl = P('121', 0.3, 0.7), mv = P('121', 1.6, 0.6);
              const sig = P('121', 2.0, 0.5), up = P('122', 0.6, 0.8), near = P('122', 1.8, 2.0);
              const wx = 1440 - 300 * near;
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, transform: `translate(${560 * mv}px, ${-140 * mv}px) scale(${1 - 0.45 * mv})`, transformOrigin: '50% 10%'}}>
                    <FlipCard t={t} x={960} y={220} p={cp} flip={fl} back="2" front={['信頼の合図']} size={60} />
                  </div>
                  <div style={{position: 'absolute', inset: 0, opacity: mv}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <rect x={200} y={900} width={1500} height={4} fill="rgba(217,179,106,0.3)" />
                      <Fig t={t} x={520} y={900} s={1.9} color={MAN} reach={0.5} />
                      {[0, 1, 2].map((i) => {
                        const r = ((t * 140 + i * 110) % 330);
                        return <path key={i} d={`M${640 + r},${540 - r * 0.35} a${40 + r * 0.3},${60 + r * 0.3} 0 0 1 0,${120 + r * 0.6}`} fill="none" stroke={C.goldHi} strokeWidth={5} opacity={sig * (1 - r / 330) * (1 - near * 0.5)} />;
                      })}
                      <ellipse cx={wx} cy={700} rx={180} ry={260} fill={C.goldHi} opacity={0.15 * up} style={{filter: 'blur(30px)'}} />
                      <Fig t={t} x={wx} y={900} s={1.9 + 0.1 * up} color={WOMAN} female dir={-1} ph={2} droop={0.4 * (1 - up)} walk={near > 0 && near < 1 ? 0.6 : 0} />
                      <g opacity={ramp(t, S('122') + 1.6, S('122') + 2.0)}>
                        <line x1={620} y1={480} x2={wx - 90} y2={480} stroke={C.key} strokeWidth={5} />
                        <path d={`M620,462 L600,480 L620,498 M${wx - 90},462 L${wx - 70},480 L${wx - 90},498`} fill="none" stroke={C.key} strokeWidth={5} />
                        <text x={(620 + wx - 90) / 2} y={450} textAnchor="middle" fontFamily={SANS} fontSize={44} fill={C.key}>心の距離</text>
                      </g>
                    </svg>
                    <Say x={600} y={220} p={sig} lines={['あなたを信頼しています']} size={40} tail="l" />
                    <Tag x={wx} y={300} o={up * (1 - ramp(t, S('122') + 1.4, S('122') + 1.8))} text="認められた" color={C.key} size={46} w={460} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 123〜126：あなたの普段のデート。店・日程・会計が、全部あなたの手に戻ってくる ===== */}
          <Shot t={t} w={win('123', '126', 0.3, 0.4)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const items = [['124', '店', 0], ['125', '日程', 1], ['126', '会計', 2]] as const;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Dinner t={t} x={960} y={740} s={1.1} />
                    {items.map(([id, , k]) => {
                      const go = P(id, 0.0, 0.6), back = P(id, 0.7, 0.8);
                      // 女性の方へ放物線で出て、戻って男の横に積まれる
                      const sx = 700, wx2 = 1180, hx = 420, hy = 680 - k * 120;
                      const x = back > 0 ? wx2 + (hx - wx2) * back : sx + (wx2 - sx) * go;
                      const y = back > 0 ? 380 + (hy - 380) * back - Math.sin(back * Math.PI) * 140 : 600 - Math.sin(go * Math.PI) * 140 - 220 * go;
                      if (go <= 0) return null;
                      const ic = k === 0 ? <Fork x={0} y={0} s={0.9} /> : k === 1 ? <Cal x={0} y={0} s={0.9} /> : <Card x={0} y={0} s={0.7} />;
                      return (
                        <g key={id}>
                          <circle cx={x} cy={y} r={62} fill="rgba(8,10,20,0.85)" stroke={C.goldHi} strokeWidth={3} style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
                          <g transform={`translate(${x},${y})`}>{ic}</g>
                          {back > 0.2 && back < 0.95 && <path d={`M${wx2},380 Q${(wx2 + hx) / 2},200 ${x},${y}`} fill="none" stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />}
                        </g>
                      );
                    })}
                  </svg>
                  <Tag x={960} y={70} o={P('123', 0.0, 0.5)} text="あなたの普段のデート" size={46} w={700} />
                  {items.map(([id, lab, k]) => (
                    <Tag key={id} x={200} y={640 - k * 120} o={P(id, 1.4, 0.4)} text={`${lab}：あなた`} color={C.key} size={34} w={300} />
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 127〜129：彼女の手は止まったまま → 頼んでいない → 好意のフラスコは空っぽ ===== */}
          <Shot t={t} w={win('127', '129', 0.3, 0.4)} enter="fade" exit="fade" cam={[1.06, 1.0]}>
            {(() => {
              const p1 = 1 - P('129', -0.3, 0.6);
              const ask = P('128', 0.0, 0.4), x = P('128', 0.9, 0.3);
              const rig = P('129', -0.1, 0.7), empt = P('129', 1.4, 0.6);
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: p1}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <Bust t={t} x={1180} y={560} s={3.0} color={WOMAN} female ph={2} />
                      <rect x={560} y={780} width={1100} height={30} rx={10} fill="#2a2234" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />
                      {[0, 1].map((i) => <ellipse key={i} cx={1110 + i * 140} cy={770} rx={56} ry={22} fill={WOMAN} />)}
                      <circle cx={1180} cy={770} r={140} fill="none" stroke={COLD} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={t * 10} opacity={P('127', 0.3, 0.5)} />
                      <g transform="translate(1420,700)" opacity={P('127', 0.8, 0.5) * (0.6 + 0.4 * Math.sin(t * 3))}>
                        <rect x={-40} y={-50} width={24} height={100} rx={6} fill={COLD} /><rect x={16} y={-50} width={24} height={100} rx={6} fill={COLD} />
                      </g>
                      {[0, 1, 2].map((k) => (
                        <g key={k} transform={`translate(380,${660 - k * 130})`}>
                          <circle r={56} fill="rgba(8,10,20,0.85)" stroke={C.goldHi} strokeWidth={3} />
                          {k === 0 ? <Fork x={0} y={0} s={0.8} /> : k === 1 ? <Cal x={0} y={0} s={0.8} /> : <Card x={0} y={0} s={0.6} />}
                        </g>
                      ))}
                      <Bust t={t} x={380} y={900} s={1.1} color={MAN} />
                    </svg>
                    <Tag x={640} y={200} o={ask} text="彼女に頼む" color={GRAY} size={60} w={600} strike={x} />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <FlowRig t={t} id="r2" x={960} y={800} s={1.22} fwd={rig} back={0} lM={0.35} lW={0.04} o={rig} labelW="彼女の好意" emptyW={empt} />
                  </svg>
                  <Tag x={1390} y={170} o={empt} text="好意が育つきっかけ" color={C.crimsonHi} size={40} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 130〜131：はっきり言います → 女性は、自分が手間をかけた男を手放さない ===== */}
          <Shot t={t} w={win('130', '131', 0.3, 0.4)} enter="punch" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const sp = P('130', 0.0, 0.5), pair = P('131', 0.0, 0.6), any = P('130', 0.0, 0.5);
              return (
                <>
                  <AbsoluteFill style={{background: `radial-gradient(ellipse 30% 45% at ${50 - 30 * (1 - pair)}% 60%, rgba(255,214,150,${0.18 * sp}), transparent 70%)`}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={360} y={900} s={2.0} color={GRAY} o={any * (0.9 - 0.4 * pair)} droop={0.5 * pair} />
                    {[0, 1, 2].map((i) => <GiftBox key={i} x={500 + i * 40} y={900 - i * 70} s={0.6} o={any * 0.5} />)}
                    <Fig t={t} x={900} y={900} s={2.1} color={MAN} o={pair} />
                    <Fig t={t} x={1080} y={900} s={2.0} color={WOMAN} female dir={-1} ph={2} reach={0.9} o={pair} />
                    <path d="M940,640 Q990,600 1040,640" fill="none" stroke={C.goldHi} strokeWidth={8} opacity={pair} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                  </svg>
                  <Tag x={420} y={340} o={P('130', 0.3, 0.4)} text="何でもしてくれる男" color={GRAY} size={44} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 132〜133：反応式。尽くされる → 感謝／頼まれる ＋ 手間 → 好意。取り違えている ===== */}
          <Shot t={t} w={win('132', '133', 0.3, 0.4)} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const r1 = P('132', 0.1, 0.6), r2 = P('132', 2.0, 0.6);
              const sw = Math.sin(cl((t - S('133') - 0.4) / 1.2) * Math.PI), st = P('133', 1.6, 0.3);
              const box = (txt: string, col: string, p: number) => (
                <span style={{display: 'inline-block', opacity: p, padding: '14px 30px', margin: '0 14px', borderRadius: 12, border: `2px solid ${col}`, background: 'rgba(8,10,20,0.85)', fontFamily: SERIF, fontSize: 64, color: col, whiteSpace: 'nowrap', textShadow: `0 0 20px ${col}88`}}>{txt}</span>
              );
              const arrow = (p: number) => <span style={{display: 'inline-block', opacity: p, fontFamily: SERIF, fontSize: 64, color: C.goldHi, margin: '0 10px'}}>→</span>;
              return (
                <div style={{position: 'absolute', left: 160, top: 120, width: 1600, padding: '40px 0 50px', borderRadius: 14, border: `1.5px solid ${C.gold}`, background: 'linear-gradient(160deg, rgba(20,26,48,0.9), rgba(8,10,20,0.9))', textAlign: 'center'}}>
                  <div style={{fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 10, marginBottom: 40}}>反応式</div>
                  <div style={{opacity: r1, transform: `translateY(${(1 - r1) * 20 + sw * 150}px)`}}>
                    {box('尽くされる', C.ink, r1)}{arrow(r1)}{box('感謝', COLD, r1)}
                    <div style={{fontFamily: SANS, fontSize: 32, color: C.dim, marginTop: 18}}>相手に向かう気持ち</div>
                  </div>
                  <div style={{height: 50}} />
                  <div style={{opacity: r2, transform: `translateY(${(1 - r2) * 20 - sw * 150}px)`}}>
                    {box('頼まれる', C.ink, r2)}<span style={{fontFamily: SERIF, fontSize: 64, color: C.ink, margin: '0 6px'}}>＋</span>{box('手間', C.ink, r2)}{arrow(r2)}{box('好意', C.key, r2)}
                    <div style={{fontFamily: SANS, fontSize: 32, color: C.dim, marginTop: 18}}>自分が関わった相手に向かう気持ち</div>
                  </div>
                  <Stamp x={1450} y={330} p={st} text="取り違え" size={58} />
                </div>
              );
            })()}
          </Shot>

          {/* ===== 134：彼女から流れが返る → 尽くした側の好意が満ちる ===== */}
          <Shot t={t} w={[S('134') - 0.3, duration]} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const back = P('134', 0.0, 0.6);
              const lW = 0.2 + 0.55 * ramp(t, S('134') + 0.2, E('134') + 0.5);
              return (
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <FlowRig t={t} id="r3" x={960} y={800} s={1.22} fwd={0.4} back={back} lM={0.5} lW={lW} hearts={back} labelW="彼女" />
                </svg>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.4, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) =>
          x.kind === 'slam' ? <Slam key={i} t={t} a={x.a} b={x.b} rows={x.rows!} mode={x.mode} size={x.rows === SL3 ? 96 : 110} y={x.rows === SL3 ? 380 : 360} />
          : x.kind === 'fact' ? <FactTelop key={i} t={t} a={x.a} b={x.b} label={x.label!} parts={x.parts!} accent={x.accent} />
          : x.kind === 'swap' ? <SwapTelop key={i} t={t} a={x.a} b={x.b} />
          : <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size ?? 100} y={440} />,
        )}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu8A: React.FC<Body8AProps> = (p) => {
  useFonts();
  return <Body8A {...p} />;
};
