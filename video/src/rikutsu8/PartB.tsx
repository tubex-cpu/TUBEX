// 恋と欲の化学 rikutsu-008「尽くす男より、頼む男」パートB（第2章・第3章）。
// 社長 2026-12-08「毎回動画制作に工夫を凝らして欲しい」「新しい技術ができるようになったのならそれを惜しみなく使って欲しい」。
// 文ごとの時間は episodes/rikutsu-008-favor-asking/video/partB_timeline.json。
// 008 の工夫：①親切の「流れ」を液体で見せる（男女のフラスコとパイプ。一方通行・返せずにたまる・返す弁が閉じる・逆向きの小さな流れ）
//             ②経験則の言い切りは「叩きつける文字」（語ごとに上から落ち、画面が小さく揺れる）
//             ③パートBの工夫「吹き出しの翻訳」（お伺いの吹き出しが裏返り、女性の耳に聞こえている言葉に変わる）
// 絵の発想：お金を出し合う卓と壺、投票の札、天秤、トーク画面の透かし、借用書、実験室の棚と瓶、氷山の水槽、方位磁針、
// 組み立て式の収納箱と値札の高さ、舞台と客席、横に流れる3つの日常の場面、左右分割。数字は台本にあるものだけ（研究の数値は出さない）。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, RecordCard, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body8BProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const MAN = '#cfd8ea', WOMAN = '#f3c9c2', GRAY = '#6d7387', COLD = '#7fd8ff', PINK = '#ff7aa8', GREEN = '#7dffb0';
const DARK = 'rgba(120,130,155,0.55)';

// ---------- 場面の入り方・出方とカメラ ----------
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
    case 'iris': clip = `circle(${pi * 120}% at 50% 45%)`; break;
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
    case 'iris': if (eo > 0) clip = `circle(${(1 - eo) * 120}% at 50% 45%)`; break;
    case 'punch': tr.push(`scale(${1 + eo * 0.9})`); fl.push(`blur(${eo * 16}px)`); op *= 1 - eo; break;
    case 'flip': tr.push(`perspective(1800px) rotateY(${-eo * 85}deg)`); op *= 1 - eo; break;
    case 'zoom': tr.push(`scale(${1 - eo * 0.45})`); op *= 1 - eo; break;
  }
  const z = z0 + (z1 - z0) * q, x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q;
  return (
    <AbsoluteFill style={{opacity: op, transform: tr.join(' ') || undefined, filter: fl.join(' ') || undefined, clipPath: clip}}>
      {/* 字幕の安全域：絵と図を全体に少し縮めて上へ寄せ、下の字幕と重ならないようにする */}
      <AbsoluteFill style={{transform: `scale(${SAFE})`, transformOrigin: '50% 0%'}}>
        <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 人と小物 ----------
/** 全身の人（呼吸・首・まばたき。walk で歩く、reach で腕を前へ、beckon で手招き） */
const Person: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; ph?: number; dir?: 1 | -1; o?: number; walk?: number; lean?: number; reach?: number; beckon?: number; droop?: number; sit?: number}> = ({
  t, x, y, s = 1, color, female, ph = 0, dir = 1, o = 1, walk = 0, lean = 0, reach = 0, beckon = 0, droop = 0, sit = 0,
}) => {
  const sw = walk ? Math.sin(t * 4.2 + ph) * walk : Math.sin(t * 1.3 + ph) * 0.12;
  const bob = walk ? Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk : Math.sin(t * 1.9 + ph) * 2.4;
  const head = Math.sin(t * 0.9 + ph) * 4 + droop * 16;
  const blink = ((t + ph) % 3.6) < 0.12 ? 0.15 : 1;
  const arm = beckon > 0 ? -110 + Math.sin(t * 7 + ph) * 28 * beckon : reach > 0 ? -85 * reach + Math.sin(t * 2.6 + ph) * 5 : -sw * 22 + Math.sin(t * 1.7 + ph) * 5;
  const legL = sit > 0 ? -80 * sit : sw * 24, legR = sit > 0 ? -80 * sit : -sw * 24;
  return (
    <g transform={`translate(${x},${y - bob + sit * 50}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${legL},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} /></g>
      <g transform={`rotate(${legR},0,-60)`}><rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} /></g>
      <g transform={`rotate(${lean * 14},0,-60)`}>
        {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
        <g transform={`rotate(${head},0,-150)`}>
          <circle cx={4} cy={-168} r={22} fill={color} />
          {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
          <ellipse cx={14} cy={-170} rx={3} ry={4 * blink} fill="#1a1426" />
        </g>
        <g transform={`rotate(${arm},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} /></g>
      </g>
    </g>
  );
};
/** 胸から上の人影 */
const Bust: React.FC<{x: number; y: number; s?: number; color: string; female?: boolean; o?: number; t: number; ph?: number; tilt?: number}> = ({x, y, s = 1, color, female, o = 1, t, ph = 0, tilt = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.6 + ph) * 3}) scale(${s})`} opacity={o}>
    <path d="M-80,90 Q-80,20 -40,8 L40,8 Q80,20 80,90 Z" fill={color} />
    <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 4 + tilt},0,-10)`}>
      <circle cx={0} cy={-36} r={40} fill={color} />
      {female && <path d="M-42,-40 Q-40,-92 4,-86 Q46,-84 44,-34 Q44,6 30,20 L22,-20 Q0,-60 -20,-20 L-30,22 Q-46,4 -42,-40 Z" fill={color} opacity={0.85} />}
    </g>
  </g>
);
const Heart: React.FC<{x: number; y: number; s?: number; color?: string; o?: number}> = ({x, y, s = 1, color = C.crimsonHi, o = 1}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
);
const Coin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse rx={16} ry={16} fill={C.gold} stroke={C.goldHi} strokeWidth={3} style={{filter: `drop-shadow(0 0 6px ${C.gold})`}} />
    <ellipse rx={8} ry={8} fill="none" stroke="#7a4a10" strokeWidth={2} />
  </g>
);
const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
    {children}
  </svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIFB}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textShadow: '0 0 18px rgba(0,0,0,0.85)'}}>{text}</div>
  );
const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; strike?: number; glow?: number}> = ({x, y, o, text, color = C.gold, size = 36, strike = 0, glow = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `2px solid ${color}`, borderRadius: 8, background: 'rgba(8,10,20,0.8)', whiteSpace: 'nowrap',
        boxShadow: glow ? `0 0 ${30 * glow}px ${color}` : undefined}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '50%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );
/** はんこ（斜めに押される） */
const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`}}>{text}</div>
  );
/** 心の声の吹き出し（雲形の角丸） */
const Thought: React.FC<{x: number; y: number; p: number; text: string; size?: number; tail?: 'l' | 'r' | 'b'; dark?: boolean}> = ({x, y, p, text, size = 40, tail = 'b', dark}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p})`, opacity: cl(p * 1.5)}}>
      <div style={{position: 'relative', padding: '18px 34px', borderRadius: 44, background: dark ? 'rgba(40,46,74,0.95)' : 'rgba(243,236,224,0.94)', color: dark ? C.ink : '#2a2016', fontFamily: SERIFB, fontSize: size, whiteSpace: 'nowrap',
        boxShadow: '0 10px 30px rgba(0,0,0,0.45)'}}>
        {text}
        <div style={{position: 'absolute', width: 22, height: 22, borderRadius: 11, background: dark ? 'rgba(40,46,74,0.95)' : 'rgba(243,236,224,0.94)',
          left: tail === 'l' ? -8 : tail === 'r' ? undefined : '46%', right: tail === 'r' ? -8 : undefined, bottom: tail === 'b' ? -26 : -6}} />
      </div>
    </div>
  );
/** スマホ（x は中心、y は上端。子は絶対配置） */
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; title?: string; children?: React.ReactNode; glow?: string}> = ({x, y, w = 560, h = 860, o = 1, title, children, glow = 'rgba(140,170,255,0.3)'}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 56, border: '5px solid rgba(255,245,230,0.8)', background: 'linear-gradient(170deg, #1a2140, #080a14)',
      boxShadow: `0 0 70px ${glow}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: w / 2 - 55, top: 16, width: 110, height: 14, borderRadius: 7, background: 'rgba(255,245,230,0.4)'}} />
      {title && <div style={{position: 'absolute', left: 0, right: 0, top: 48, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim, letterSpacing: 3, borderBottom: '1px solid rgba(243,236,224,0.15)', paddingBottom: 14}}>{title}</div>}
      {children}
    </div>
  );
/** トークの吹き出し（me=自分＝右・明るい色）。flip は裏返りの角度（0〜1＝0〜90度） */
const Bubble: React.FC<{x: number; y: number; p: number; text: string; me?: boolean; size?: number; w?: number; flip?: number; tone?: 'me' | 'her' | 'truth'}> = ({x, y, p, text, me, size = 32, w = 480, flip = 0, tone}) => {
  if (p <= 0 || flip >= 1) return null;
  const tn = tone ?? (me ? 'me' : 'her');
  const bg = tn === 'me' ? '#e9dcc0' : tn === 'truth' ? 'linear-gradient(160deg, #7a0d1f, #3a0610)' : '#2c3458';
  const col = tn === 'me' ? '#2a2016' : C.ink;
  return (
    <div style={{position: 'absolute', left: me ? x - w : x, top: y, width: w, display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start',
      opacity: cl(p * 1.5), transform: `translateY(${(1 - p) * 26}px) perspective(900px) rotateY(${flip * 90}deg)`, transformOrigin: me ? 'right center' : 'left center'}}>
      <span style={{fontFamily: SANS, fontSize: size, lineHeight: 1.35, padding: '14px 24px', borderRadius: 26, whiteSpace: 'nowrap', background: bg, color: col,
        border: tn === 'truth' ? `2px solid ${C.crimsonHi}` : undefined, boxShadow: tn === 'truth' ? `0 0 30px rgba(255,59,85,0.55)` : '0 8px 22px rgba(0,0,0,0.35)'}}>{text}</span>
    </div>
  );
};

// ---------- 008 の工夫①：親切の「流れ」（男女のフラスコとパイプ） ----------
const bez = (p: number[][], u: number) => {
  const v = 1 - u;
  return [0, 1].map((k) => v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]);
};
const ERL = 'M-30,-170 L-30,-80 L-135,78 Q-146,100 -118,100 L118,100 Q146,100 135,78 L30,-80 L30,-170 Z';
/** 三角フラスコ（level 0〜1、tilt は度、warn で赤く光る、over はあふれ） */
const Erlen: React.FC<{id: string; t: number; x: number; y: number; s?: number; level: number; tilt?: number; warn?: number; over?: number; label?: string; labelColor?: string; dim?: number; ph?: number}> = ({id, t, x, y, s = 1, level, tilt = 0, warn = 0, over = 0, label, labelColor = C.ink, dim = 0, ph = 0}) => {
  const ly = 100 - cl(level) * 270;
  let wave = `M-160,${ly}`;
  for (let xx = -160; xx <= 160; xx += 16) wave += ` L${xx},${ly + Math.sin(xx / 30 + t * 3 + ph) * (4 + 6 * warn)}`;
  wave += ' L160,120 L-160,120 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt},0,100)`} opacity={1 - 0.6 * dim}>
      <defs>
        <clipPath id={`erl${id}`}><path d={ERL} /></clipPath>
        <linearGradient id={`liq${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.goldHi} />
          <stop offset="0.5" stopColor={C.gold} />
          <stop offset="1" stopColor="#6d4210" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={40} rx={210} ry={170} fill={warn > 0 ? C.crimsonHi : C.gold} opacity={0.08 + 0.18 * Math.max(warn, level * 0.6)} style={{filter: 'blur(30px)'}} />
      <g clipPath={`url(#erl${id})`}>
        <rect x={-160} y={-180} width={320} height={300} fill="rgba(10,14,28,0.45)" />
        {level > 0.005 && <path d={wave} fill={`url(#liq${id})`} />}
        {level > 0.005 && Array.from({length: 7}, (_, i) => {
          const yy = 100 - ((t * (30 + i * 9) + i * 37) % Math.max(10, 100 - ly));
          return <circle key={i} cx={-70 + i * 22} cy={yy} r={3 + (i % 3)} fill="none" stroke="rgba(255,240,200,0.6)" strokeWidth={1.4} />;
        })}
      </g>
      <path d={ERL} fill="rgba(255,255,255,0.05)" stroke={warn > 0.3 ? C.crimsonHi : 'rgba(255,245,230,0.75)'} strokeWidth={4} style={{filter: warn > 0.3 ? `drop-shadow(0 0 ${14 * warn}px ${C.crimsonHi})` : undefined}} />
      <path d="M-100,60 L-30,-50" stroke="rgba(255,255,255,0.35)" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={0} cy={-170} rx={36} ry={7} fill="none" stroke="rgba(255,245,230,0.8)" strokeWidth={3} />
      {over > 0 &&
        [0, 1, 2].map((i) => {
          const u = ((t * 0.9 + i * 0.33) % 1);
          return <ellipse key={i} cx={34 + u * 20} cy={-160 + u * 240} rx={6} ry={9} fill={C.goldHi} opacity={over * (1 - u)} />;
        })}
      {label && <text x={0} y={160} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={labelColor}>{label}</text>}
    </g>
  );
};
/** 2本のフラスコをつなぐパイプ。上＝男→女（親切）、下＝女→男（返す）。valve=1 で返す側の弁が閉じる */
const FlowPair: React.FC<{id: string; t: number; x1: number; x2: number; y: number; s?: number; fwd: number; back: number; lvM: number; lvW: number; tilt?: number; warn?: number; over?: number; valve?: number;
  labM?: string; labW?: string; fwdLabel?: string; backLabel?: string; o?: number}> = ({id, t, x1, x2, y, s = 1, fwd, back, lvM, lvW, tilt = 0, warn = 0, over = 0, valve = 0, labM = '男', labW = '彼女', fwdLabel, backLabel, o = 1}) => {
  const top = [[x1, y - 175 * s], [x1, y - 380 * s], [x2, y - 380 * s], [x2, y - 175 * s]];
  const bot = [[x2 - 120 * s, y + 70 * s], [x2 - 150 * s, y + 230 * s], [x1 + 150 * s, y + 230 * s], [x1 + 120 * s, y + 70 * s]];
  const dTop = `M${top[0][0]},${top[0][1]} C${top[1][0]},${top[1][1]} ${top[2][0]},${top[2][1]} ${top[3][0]},${top[3][1]}`;
  const dBot = `M${bot[0][0]},${bot[0][1]} C${bot[1][0]},${bot[1][1]} ${bot[2][0]},${bot[2][1]} ${bot[3][0]},${bot[3][1]}`;
  const N = 14;
  const mid = bez(bot, 0.5);
  return (
    <g opacity={o}>
      <path d={dTop} stroke="rgba(255,245,230,0.35)" strokeWidth={22 * s} fill="none" strokeLinecap="round" />
      <path d={dTop} stroke="rgba(10,14,28,0.9)" strokeWidth={14 * s} fill="none" strokeLinecap="round" />
      <path d={dTop} stroke={C.goldHi} strokeWidth={9 * s} fill="none" strokeLinecap="round" opacity={0.85 * cl(fwd * 1.4)} strokeDasharray={`${18 * s} ${16 * s}`} strokeDashoffset={-t * 160 * s} style={{filter: `drop-shadow(0 0 ${10 * fwd}px ${C.gold})`}} />
      {fwd > 0 && Array.from({length: N}, (_, i) => {
        const u = (t * 0.45 + i / N) % 1;
        const [px, py] = bez(top, u);
        return <circle key={i} cx={px} cy={py} r={(6 + 4 * fwd) * s} fill={C.goldHi} opacity={fwd} />;
      })}
      <path d={dBot} stroke="rgba(255,245,230,0.3)" strokeWidth={18 * s} fill="none" strokeLinecap="round" />
      <path d={dBot} stroke="rgba(10,14,28,0.9)" strokeWidth={11 * s} fill="none" strokeLinecap="round" />
      {back > 0 && <path d={dBot} stroke={C.goldHi} strokeWidth={7 * s} fill="none" opacity={0.8 * back} strokeDasharray={`${14 * s} ${14 * s}`} strokeDashoffset={-t * 120 * s} />}
      {back > 0 && Array.from({length: 8}, (_, i) => {
        const u = (t * 0.4 + i / 8) % 1;
        const [px, py] = bez(bot, u);
        return <circle key={i} cx={px} cy={py} r={5 * s} fill={C.goldHi} opacity={back} />;
      })}
      {valve > 0 && (
        <g transform={`translate(${mid[0]},${mid[1]}) rotate(${valve * 90})`}>
          <circle r={30 * s} fill="rgba(8,10,20,0.95)" stroke={C.crimsonHi} strokeWidth={5} style={{filter: `drop-shadow(0 0 ${12 * valve}px ${C.crimsonHi})`}} />
          <rect x={-22 * s} y={-5 * s} width={44 * s} height={10 * s} rx={4} fill={C.crimsonHi} />
        </g>
      )}
      <Erlen id={`${id}m`} t={t} x={x1} y={y} s={s} level={lvM} label={labM} />
      <Erlen id={`${id}w`} t={t} x={x2} y={y} s={s} level={lvW} tilt={tilt} warn={warn} over={over} label={labW} labelColor={WOMAN} ph={1.3} />
      {fwdLabel && <text x={(x1 + x2) / 2} y={y - 340 * s} textAnchor="middle" fontFamily={SERIFB} fontSize={38} fill={C.goldHi} opacity={cl(fwd * 2)}>{fwdLabel}</text>}
      {backLabel && <text x={mid[0]} y={mid[1] + 78 * s} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill={valve > 0.5 ? C.crimsonHi : C.ink}>{backLabel}</text>}
    </g>
  );
};

// ---------- 実験室の瓶（中に男のシルエット） ----------
const Jar: React.FC<{t: number; x: number; y: number; s?: number; label?: string; man?: number; glow?: string; ph?: number; o?: number; heart?: number}> = ({t, x, y, s = 1, label, man = 1, glow, ph = 0, o = 1, heart = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {glow && <ellipse cx={0} cy={-90} rx={110} ry={120} fill={glow} opacity={0.22} style={{filter: 'blur(24px)'}} />}
    <rect x={-70} y={-200} width={140} height={200} rx={26} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
    <rect x={-58} y={-222} width={116} height={24} rx={6} fill={C.gold} opacity={0.85} />
    {man > 0 && <Person t={t} x={0} y={-12} s={0.82} color={MAN} o={man} ph={ph} />}
    {heart > 0 && <Heart x={36} y={-170} s={0.5} o={heart} />}
    <rect x={-56} y={-150} width={18} height={110} rx={9} fill="rgba(255,255,255,0.18)" />
    {label && (
      <g>
        <rect x={-66} y={-62} width={132} height={44} rx={6} fill="rgba(243,236,224,0.92)" />
        <text x={0} y={-30} textAnchor="middle" fontFamily={SANS} fontSize={label.length > 5 ? 17 : 22} fill="#2a2016">{label}</text>
      </g>
    )}
  </g>
);

// ---------- 組み立て式の収納箱（等角図。prog で板が1枚ずつはまる、gaps は空けておく板、broken で崩れる） ----------
const ISO = (x: number, y: number, z: number): [number, number] => [(x - z) * 0.866, (x + z) * 0.5 - y];
const BOXW = 220, BOXH = 200, BOXD = 140;
const PANELS: {pts: [number, number, number][]; shade: number}[] = [
  {pts: [[0, 0, 0], [BOXW, 0, 0], [BOXW, BOXH, 0], [0, BOXH, 0]], shade: 0.18},
  {pts: [[0, 0, 0], [0, BOXH, 0], [0, BOXH, BOXD], [0, 0, BOXD]], shade: 0.28},
  {pts: [[0, 0, 0], [BOXW, 0, 0], [BOXW, 0, BOXD], [0, 0, BOXD]], shade: 0.4},
  {pts: [[0, BOXH / 2, 0], [BOXW, BOXH / 2, 0], [BOXW, BOXH / 2, BOXD], [0, BOXH / 2, BOXD]], shade: 0.55},
  {pts: [[BOXW, 0, 0], [BOXW, BOXH, 0], [BOXW, BOXH, BOXD], [BOXW, 0, BOXD]], shade: 0.32},
  {pts: [[0, BOXH, 0], [BOXW, BOXH, 0], [BOXW, BOXH, BOXD], [0, BOXH, BOXD]], shade: 0.6},
];
const IsoBox: React.FC<{t: number; x: number; y: number; s?: number; prog: number; gaps?: number[]; fillGap?: number[]; broken?: number; glow?: number; o?: number; tone?: string}> = ({t, x, y, s = 1, prog, gaps = [], fillGap = [], broken = 0, glow = 0, o = 1, tone = '217,179,106'}) => {
  const n = PANELS.length;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {glow > 0 && <ellipse cx={0} cy={0} rx={260} ry={200} fill={C.goldHi} opacity={0.25 * glow} style={{filter: 'blur(30px)'}} />}
      {PANELS.map((pn, i) => {
        const gi = gaps.indexOf(i);
        const isGap = gi >= 0;
        const k = isGap ? fillGap[gi] ?? 0 : cl(prog * n - i);
        const fly = 1 - k;
        const bx = broken * ((i % 2 ? 1 : -1) * (60 + i * 30)), by = broken * (80 + i * 40), br = broken * (i % 2 ? 24 : -30);
        const pts = pn.pts.map(([a, b, c]) => ISO(a - BOXW / 2, b - BOXH / 2, c - BOXD / 2));
        const cx = pts.reduce((s0, p) => s0 + p[0], 0) / 4, cy = pts.reduce((s0, p) => s0 + p[1], 0) / 4;
        const d = 'M' + pts.map((p) => `${p[0]},${p[1]}`).join(' L') + ' Z';
        return (
          <g key={i}>
            {isGap && k < 1 && <path d={d} fill="rgba(255,122,46,0.08)" stroke={C.key} strokeWidth={4} strokeDasharray="12 9" strokeDashoffset={-t * 40} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />}
            {k > 0 && (
              <g transform={`translate(${bx + fly * (i % 2 ? 220 : -220)},${by - fly * 160}) rotate(${br + fly * (i % 2 ? 30 : -30)},${cx},${cy})`} opacity={cl(k * 2)}>
                <path d={d} fill={isGap ? `rgba(255,122,46,${0.35 + pn.shade * 0.5})` : `rgba(${tone},${0.18 + pn.shade * 0.55})`} stroke={isGap ? C.key : C.goldHi} strokeWidth={3} strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
/** 値札（棒の高さで値段の高さを示す。数値は出さない） */
const PriceRod: React.FC<{x: number; base: number; h: number; o?: number; color?: string; t: number}> = ({x, base, h, o = 1, color = C.goldHi, t}) => (
  <g opacity={o}>
    <rect x={x - 6} y={base - h} width={12} height={h} rx={6} fill={color} opacity={0.6} />
    <g transform={`translate(${x},${base - h}) rotate(${Math.sin(t * 2) * 4})`}>
      <path d="M0,0 L70,-30 L150,-30 L150,30 L70,30 Z" fill="rgba(243,236,224,0.95)" stroke={color} strokeWidth={3} />
      <circle cx={52} cy={0} r={8} fill="#1a1426" />
      <text x={108} y={16} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill="#2a2016">¥</text>
    </g>
  </g>
);

// ---------- 008 の章の扉：丸底フラスコの輪郭が描かれ、中の液面に章番号が浮かぶ ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; num: string; no: string; title: string[]; size?: number; color?: string}> = ({t, a, b, num, no, title, size = 80, color = C.goldHi}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const draw = ramp(t, a, a + 1.0), fill = ramp(t, a + 0.5, a + 1.8);
  const all = title.join('');
  const shown = Math.floor(all.length * cl((t - a - 0.6) / 1.3));
  let k = 0;
  const R = 230, cx = 470, cy = 560;
  const ly = cy + R - fill * R * 1.3;
  let wave = `M${cx - R},${ly}`;
  for (let xx = cx - R; xx <= cx + R; xx += 16) wave += ` L${xx},${ly + Math.sin(xx / 34 + t * 3) * 7}`;
  wave += ` L${cx + R},${cy + R + 10} L${cx - R},${cy + R + 10} Z`;
  const body = `M${cx - 50},${cy - 400} L${cx - 50},${cy - R * 0.95} A${R},${R} 0 1 0 ${cx + 50},${cy - R * 0.95} L${cx + 50},${cy - 400}`;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <clipPath id={`cc${num}`}><path d={body + ' Z'} /></clipPath>
          <linearGradient id={`ccl${num}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.goldHi} />
            <stop offset="1" stopColor={C.crimson} />
          </linearGradient>
        </defs>
        <ellipse cx={cx} cy={cy + 40} rx={R * 1.5} ry={R * 1.3} fill={C.gold} opacity={0.12 * fill} style={{filter: 'blur(40px)'}} />
        <g clipPath={`url(#cc${num})`}><path d={wave} fill={`url(#ccl${num})`} opacity={0.85} /></g>
        <path d={body} fill="none" stroke="rgba(255,245,230,0.85)" strokeWidth={5} strokeDasharray={2400} strokeDashoffset={2400 * (1 - draw)} />
        <text x={cx} y={cy + 110} textAnchor="middle" fontFamily={SERIF} fontSize={300} fill="#fff" opacity={fill} style={{filter: `drop-shadow(0 0 24px ${color})`}} transform={`translate(0,${Math.sin(t * 1.5) * 6})`}>{num}</text>
        <line x1={820} y1={640} x2={820 + 980 * draw} y2={640} stroke={color} strokeWidth={3} opacity={0.8} />
      </svg>
      <div style={{position: 'absolute', left: 830, top: 280, fontFamily: SANS, fontSize: 36, letterSpacing: 16, color: C.gold, opacity: ramp(t, a + 0.2, a + 0.7)}}>{no}</div>
      <div style={{position: 'absolute', left: 830, top: 350}}>
        {title.map((s, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 4, lineHeight: 1.4, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>
            {s.split('').map((ch, j) => {
              const idx = k++;
              return <span key={j} style={{opacity: idx < shown ? 1 : 0, color: ch === '「' || ch === '」' ? C.gold : undefined}}>{ch}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 反応式カード（章のしめ） ----------
type Term = {s: string; k?: 'in' | 'out' | 'op'};
const Reaction: React.FC<{t: number; a: number; rows: Term[][]; title?: string}> = ({t, a, rows, title = '反応式'}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center'}}>
    <div style={{fontFamily: SANS, fontSize: 32, letterSpacing: 14, color: C.gold, opacity: ramp(t, a, a + 0.5), marginBottom: 46}}>{title}</div>
    {rows.map((row, ri) => {
      const r0 = a + 0.4 + ri * 1.3;
      return (
        <div key={ri} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, marginBottom: 56}}>
          {row.map((tm, i) => {
            const p = ramp(t, r0 + i * 0.25, r0 + i * 0.25 + 0.45);
            if (tm.k === 'op' && tm.s === '→')
              return (
                <svg key={i} width={170} height={60} style={{opacity: p, overflow: 'visible'}}>
                  <rect x={0} y={26} width={130 * p} height={8} rx={4} fill={C.goldHi} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                  <path d="M126,10 L166,30 L126,50 Z" fill={C.goldHi} opacity={p} />
                </svg>
              );
            if (tm.k === 'op') return <span key={i} style={{opacity: p, fontFamily: SERIF, fontSize: 70, color: C.ink}}>{tm.s}</span>;
            const out = tm.k === 'out';
            return (
              <span key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 20}px) scale(${out ? 0.9 + 0.1 * p : 1})`, display: 'inline-block', fontFamily: SERIF, fontSize: out ? 76 : 66, letterSpacing: 4, whiteSpace: 'nowrap',
                padding: '14px 34px', borderRadius: 14, border: `3px solid ${out ? C.key : 'rgba(217,179,106,0.7)'}`, color: out ? '#fff' : C.ink,
                background: out ? 'rgba(255,90,30,0.18)' : 'rgba(8,10,20,0.75)', boxShadow: out ? `0 0 ${40 + 10 * Math.sin(t * 3)}px rgba(255,90,30,0.55)` : undefined}}>{tm.s}</span>
            );
          })}
        </div>
      );
    })}
  </div>
);

// ---------- 強調テロップ（型を変える。暗い帯・黒枠なし、要の語は赤〜オレンジ） ----------
// slam／slam2＝008 の工夫②「叩きつける文字」：経験則の言い切りだけに使う。語ごとに上から落ち、着地で画面が小さく揺れる。
type TType = 'serif' | 'stamp' | 'warn' | 'title' | 'slam' | 'slam2';
type TT = {a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
const slamLand = (x: TT) => x.parts.filter((p) => p[0] !== '\n').map((_, i) => x.a + 0.14 + i * 0.24);
const Telop8: React.FC<{t: number; x: TT}> = ({t, x}) => {
  const {a, b, parts, type, size = 100} = x;
  const o = fadeWin(t, a, b, 0.25);
  if (o <= 0) return null;
  const base: React.CSSProperties = {fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, textShadow: '0 0 30px rgba(255,190,120,0.35)', whiteSpace: 'nowrap', lineHeight: 1.35};
  const keyStyle: React.CSSProperties = {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.65)'};
  const lines: [string, boolean][][] = [[]];
  parts.forEach((p) => (p[0] === '\n' ? lines.push([]) : lines[lines.length - 1].push(p)));
  if (type === 'slam' || type === 'slam2') {
    const lands = slamLand(x);
    let k = 0;
    const two = type === 'slam2';
    return (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: fadeWin(t, a - 0.3, b, 0.25)}}>
        <div style={{marginTop: -80, textAlign: two ? 'left' : 'center'}}>
          {lines.map((ln, li) => (
            <div key={li} style={{...base, fontSize: size * (two && li === lines.length - 1 ? 1.12 : 1), marginLeft: two ? li * 120 : 0}}>
              {ln.map(([s, kk], i) => {
                const land = lands[k++];
                const p = cl((t - (land - 0.16)) / 0.16);
                const e = p * p;
                return (
                  <span key={i} style={{display: 'inline-block', opacity: cl(p * 3), transform: `translateY(${(1 - e) * -340}px) scale(${1 + 0.35 * (1 - e)}) rotate(${two ? (1 - e) * (i % 2 ? 9 : -9) : 0}deg)`, ...(kk ? keyStyle : {})}}>{s}</span>
                );
              })}
            </div>
          ))}
          {two && <div style={{height: 10, width: 900 * ramp(t, lands[lands.length - 1], lands[lands.length - 1] + 0.3), background: `linear-gradient(90deg, ${C.crimsonHi}, transparent)`, marginTop: 20, marginLeft: 120, boxShadow: `0 0 20px ${C.crimsonHi}`}} />}
        </div>
      </AbsoluteFill>
    );
  }
  const text = (
    <div>
      {lines.map((ln, li) => (
        <div key={li}>
          {ln.map(([s, kk], i) => (
            <span key={i} style={kk ? keyStyle : undefined}>{s}</span>
          ))}
        </div>
      ))}
    </div>
  );
  let inner: React.ReactNode;
  if (type === 'stamp')
    inner = <div style={{...base, display: 'inline-block', padding: '18px 56px', border: `8px solid ${C.crimsonHi}`, borderRadius: 18, transform: 'rotate(-4deg)', boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{text}</div>;
  else if (type === 'title')
    inner = <div style={{...base, display: 'inline-block', padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)'}}>{text}</div>;
  else if (type === 'warn') {
    const stripes = <div style={{width: 980, height: 18, margin: '0 auto', background: `repeating-linear-gradient(45deg, ${C.crimsonHi} 0 22px, transparent 22px 44px)`, opacity: 0.85}} />;
    inner = (
      <div style={{display: 'inline-block'}}>
        {stripes}
        <div style={{...base, margin: '30px 0'}}>{text}</div>
        {stripes}
      </div>
    );
  } else inner = <div style={base}>{text}</div>;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
      <div style={{marginTop: -90, textAlign: 'center'}}>{inner}</div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
export const Body8B: React.FC<Body8BProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.42) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  /** 文の中の位置（0〜1）の時刻 */
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;
  const Q = (id: string, k: number, d = 0.4) => ramp(t, at(id, k), at(id, k) + d);

  // ---- 強調テロップ（1分に2〜3回。経験則の言い切りは slam／slam2） ----
  const TEL: TT[] = [
    {a: S('203') - 0.05, b: E('203') + 1.3, type: 'stamp', size: 130, parts: [['マイナス', true], ['になります', false]]},
    {a: S('209') + 2.2, b: E('209') + 0.55, type: 'warn', size: 92, parts: [['とことん尽くす人も、', false], ['追い出された', true]]},
    {a: S('224') - 0.05, b: E('224') + 0.5, type: 'slam', size: 96, parts: [['「また今度ぜひ」は、', false], ['\n', false], ['いちばん', false], ['丁寧な', false], ['「さようなら」', true]]},
    {a: S('225') + 2.6, b: E('225') + 0.45, type: 'slam2', size: 92, parts: [['借金を', true], ['思い出させる', false], ['相手に、', false], ['\n', false], ['会いたい女は', false], ['いない', true]]},
    {a: S('232') - 0.05, b: S('232') + 2.7, type: 'slam', size: 100, parts: [['便利な男は、', false], ['\n', false], ['いなくなっても', false], ['困らない', true]]},
    {a: S('243') + 1.6, b: E('243') + 0.35, type: 'stamp', size: 100, parts: [['仕事を', false], ['押しつけられている', true]]},
    {a: S('246') + 0.05, b: E('246') + 0.35, type: 'slam2', size: 96, parts: [['お伺いを立てる男は、', false], ['\n', false], ['決められない', true], ['男', false]]},
    {a: S('304') + 3.2, b: E('304') + 0.4, type: 'title', size: 80, parts: [['自分で組み立てた人のほうが、', false], ['\n', false], ['高い値段', true], ['をつけた', false]]},
    {a: S('307') + 2.4, b: E('307') + 0.4, type: 'warn', size: 92, parts: [['完成させられなかったら、', false], ['\n', false], ['愛着は', false], ['消えた', true]]},
    {a: S('314') + 2.0, b: E('314') + 0.4, type: 'serif', size: 96, parts: [['「', false], ['彼女が組み立てる部分', true], ['」を残す', false]]},
    {a: S('322') + 2.5, b: E('322') + 0.42, type: 'slam', size: 96, parts: [['尽くさせる男だけが、', false], ['\n', false], ['登場人物', true], ['になれる', false]]},
    {a: S('332') + 0.3, b: E('332') + 0.45, type: 'slam2', size: 92, parts: [['荷物を1つだけ', true], ['持たせる男が、', false], ['\n', false], ['記憶に', false], ['残る', true]]},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.25)));
  const lands = TEL.filter((x) => x.type === 'slam' || x.type === 'slam2').flatMap(slamLand);
  const shake = lands.reduce((s0, l) => s0 + (t >= l ? Math.exp(-(t - l) * 11) : 0), 0);
  const shx = Math.sin(t * 93) * 11 * shake, shy = Math.cos(t * 71) * 8 * shake;

  // 画面の文字が語りと同じ間は字幕を出さない（反応式）
  const telops: TelopWin[] = [
    ...TEL.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
  ];

  // 山場の光
  const kicks = [S('203') + 0.1, S('209') + 1.2, at('307', 0.2), S('243') + 0.3];
  const flash = Math.max(0, ...kicks.map((k) => (t >= k ? Math.exp(-(t - k) * 9) : 0)));

  const coins = useMemo(() => {
    const r = rng(808);
    return Array.from({length: 24}, () => ({a: r() * Math.PI * 2, d: r() * 0.6, s: 0.6 + r() * 0.5}));
  }, []);
  const votes = useMemo(() => {
    const r = rng(912);
    return Array.from({length: 14}, (_, i) => ({who: i % 2, dx: (r() - 0.5) * 60, rot: (r() - 0.5) * 18, d: r() * 0.2}));
  }, []);
  const cityLights = useMemo(() => {
    const r = rng(77);
    return Array.from({length: 70}, () => ({x: r() * 760, y: 200 + r() * 280, s: 2 + r() * 4, ph: r() * 6, c: r() < 0.5 ? C.goldHi : '#ffb27a'}));
  }, []);

  const endFade = 1 - ramp(t, duration - 1.0, duration);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 900} warm={0.45 + 0.2 * Math.sin(t * 0.05)} />

          <ChapterCard t={t} a={S('c2') - 0.4} b={E('c2') + 0.3} num="2" no="第2章" title={['尽くす男は、効かないどころか', '「静かに外される」']} size={64} />
          <ChapterCard t={t} a={S('c3') - 0.3} b={E('c3') + 0.3} num="3" no="第3章" title={['なぜ、手間をかけさせた男ほど', '手放されなくなるのか']} size={64} color={PINK} />

          {/* ===== 201〜203：「マイナスにはならないだろう」→ 針が0から下へ落ちる ===== */}
          <Shot t={t} w={[S('201') - 0.3, E('203') + 0.5]} enter="iris" exit="punch" cam={[1.0, 1.07, 0, 0, 10, -10]}>
            {(() => {
              const drop = ramp(t, S('203') - 0.05, S('203') + 0.5);
              const needle = 0 + Math.sin(t * 2.2) * 6 * (1 - drop) - 230 * drop;
              return (
                <>
                  <Svg>
                    <Person t={t} x={400} y={960} s={2.4} color={MAN} droop={-0.2} lean={0.1 * Math.sin(t * 0.8)} />
                    {[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 40} cy={520 - i * 50} r={10 + i * 6} fill="rgba(243,236,224,0.9)" opacity={P('201', 0.3 + i * 0.2, 0.3)} />)}
                    {/* 縦のゲージ */}
                    <g transform="translate(1500,520)">
                      <rect x={-70} y={-330} width={140} height={660} rx={20} fill="rgba(8,10,20,0.8)" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                      <rect x={-60} y={-320} width={120} height={320} rx={14} fill={C.gold} opacity={0.15} />
                      <rect x={-60} y={0} width={120} height={320} rx={14} fill={C.crimsonHi} opacity={0.12 + 0.35 * drop} />
                      <line x1={-110} x2={110} y1={0} y2={0} stroke={C.ink} strokeWidth={4} />
                      <text x={-130} y={14} textAnchor="end" fontFamily={SERIF} fontSize={52} fill={C.ink}>0</text>
                      <text x={0} y={-250} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={C.goldHi}>＋</text>
                      <text x={0} y={290} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={C.crimsonHi} opacity={0.5 + 0.5 * drop}>－</text>
                      <g transform={`translate(0,${-needle})`}>
                        <path d="M-130,0 L-80,-22 L-80,22 Z" fill={drop > 0.5 ? C.crimsonHi : C.goldHi} style={{filter: `drop-shadow(0 0 12px ${drop > 0.5 ? C.crimsonHi : C.gold})`}} />
                        <circle cx={0} cy={0} r={22} fill={drop > 0.5 ? C.crimsonHi : C.goldHi} />
                      </g>
                    </g>
                  </Svg>
                  <div style={{position: 'absolute', left: 560, top: 230, width: 760, padding: '30px 40px', borderRadius: 50, background: 'rgba(243,236,224,0.94)', opacity: P('201', 0.8, 0.4), color: '#2a2016', fontFamily: SERIFB}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontSize: 90, letterSpacing: 20, opacity: 1 - P('202', 0, 0.3)}}>…</div>
                    <div style={{fontSize: 40, opacity: P('202', 0.1, 0.4)}}>「なるほど、尽くしても</div>
                    <div style={{fontSize: 40, opacity: P('202', 0.1, 0.4)}}>好意は増えないのか」</div>
                    <div style={{fontSize: 46, marginTop: 14, color: '#7a2010', opacity: Q('202', 0.45)}}>「でも、マイナスには</div>
                    <div style={{fontSize: 46, color: '#7a2010', opacity: Q('202', 0.45)}}>ならないだろう」</div>
                  </div>
                  <Stamp x={1180} y={240} p={ramp(t, at('201', 0.75), at('201', 0.75) + 0.25)} text="甘い" size={60} rot={10} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 204：受け取る側の心理（光が彼女に移る） ===== */}
          <Shot t={t} w={win('204', '204', 0.3, 0.4)} enter="whipL" exit="whipL" cam={[1.0, 1.1, 0, -60]}>
            {(() => {
              const sp = P('204', 0.6, 1.4);
              return (
                <>
                  <Svg>
                    <path d={`M1200,0 L${1060},1000 L${1700},1000 Z`} fill="rgba(255,217,138,0.12)" opacity={sp} />
                    <Person t={t} x={420} y={900} s={1.6} color={MAN} reach={0.7} o={1 - 0.4 * sp} />
                    {[0, 1, 2].map((i) => {
                      const u = ((t * 0.5 + i / 3) % 1);
                      return (
                        <g key={i} transform={`translate(${560 + u * 700},${620 - Math.sin(u * Math.PI) * 120})`} opacity={1 - u}>
                          <rect x={-26} y={-26} width={52} height={52} rx={6} fill={C.gold} />
                          <rect x={-4} y={-26} width={8} height={52} fill={C.crimsonHi} />
                        </g>
                      );
                    })}
                    <Bust t={t} x={1380} y={660} s={2.3} color={WOMAN} female />
                    <circle cx={1380} cy={760} r={90 + 6 * Math.sin(t * 3)} fill="none" stroke={C.key} strokeWidth={5} opacity={sp} strokeDasharray="20 12" strokeDashoffset={-t * 40} />
                  </Svg>
                  <Label o={sp} x={1380} y={200} text="受け取る側の心理" size={58} color={C.goldHi} />
                  <Label o={P('204', 0.2)} x={420} y={360} text="尽くす男が見落としている" size={36} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 205〜206：実験記録カード＋お金を出し合う壺（増えて分けられる） ===== */}
          <Shot t={t} w={win('205', '206', 0.35, 0.4)} enter="flip" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const pot = [1340, 600] as const;
              const seats = [[1000, 470], [1680, 470], [1080, 820], [1600, 820]];
              const pin = ramp(t, S('206') - 0.2, S('206') + 1.6), grow = ramp(t, at('206', 0.4), at('206', 0.65)), out = ramp(t, at('206', 0.65), E('206') + 0.3);
              return (
                <>
                  <RecordCard t={t} t0={S('205') - 0.1} no="03" title="実験記録" x={70} y={200} width={780}
                    rows={[['研究', 'アメリカの心理学者たち'], ['方法', 'グループでお金を出し合い、'], ['', '増やして全員で分けるゲーム']]} />
                  <Svg>
                    {seats.map(([x, y], i) => <Bust key={i} t={t} x={x} y={y} s={0.9} color={i % 2 ? WOMAN : MAN} female={i % 2 === 1} ph={i} />)}
                    <ellipse cx={pot[0]} cy={pot[1] + 70} rx={150} ry={30} fill="rgba(0,0,0,0.5)" />
                    <path d={`M${pot[0] - 120},${pot[1] - 60} Q${pot[0] - 150},${pot[1] + 80} ${pot[0]},${pot[1] + 80} Q${pot[0] + 150},${pot[1] + 80} ${pot[0] + 120},${pot[1] - 60} Z`} fill="rgba(217,179,106,0.25)" stroke={C.goldHi} strokeWidth={4}
                      style={{filter: `drop-shadow(0 0 ${10 + 30 * grow}px ${C.gold})`}} />
                    <ellipse cx={pot[0]} cy={pot[1] - 60} rx={120} ry={22} fill="rgba(10,14,28,0.9)" stroke={C.goldHi} strokeWidth={3} />
                    {Array.from({length: 4 + Math.round(8 * grow)}, (_, i) => <Coin key={'c' + i} x={pot[0] - 70 + (i % 6) * 28} y={pot[1] - 64 - Math.floor(i / 6) * 20} s={0.8} o={pin > 0.3 ? 1 : 0} />)}
                    {seats.map(([x, y], i) => {
                      const u = cl(pin * 1.2 - i * 0.08);
                      return u > 0 && u < 1 ? <Coin key={'in' + i} x={x + (pot[0] - x) * u} y={y + (pot[1] - 70 - y) * u - Math.sin(u * Math.PI) * 90} /> : null;
                    })}
                    {out > 0 && seats.map(([x, y], i) =>
                      [0, 1].map((j) => {
                        const u = cl(out * 1.3 - j * 0.15);
                        return <Coin key={`o${i}${j}`} x={pot[0] + (x - pot[0]) * u + j * 18} y={pot[1] - 70 + (y + 60 - pot[1] + 70) * u - Math.sin(u * Math.PI) * 110} o={u > 0 ? 1 : 0} />;
                      }),
                    )}
                  </Svg>
                  <Label o={fadeWin(t, at('206', 0.4), at('206', 0.75))} x={1340} y={300} text="増える" size={56} color={C.goldHi} />
                  <Label o={ramp(t, at('206', 0.7), at('206', 0.7) + 0.4)} x={1340} y={300} text="全員で分ける" size={52} color={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 207〜208：卓を囲む人の中に「ずるい人」と「とことん尽くす人」→ 追い出すなら誰？ ===== */}
          <Shot t={t} w={win('207', '208', 0.35, 0.4)} enter="whipL" exit="zoom" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const zu = Q('207', 0.22, 0.6), tk = Q('207', 0.62, 0.6), ask = P('208', 0.1, 0.6);
              const people = [[420, 560, 'z'], [760, 430, 'n'], [1160, 430, 'n'], [1500, 560, 'k']] as const;
              return (
                <>
                  <Svg>
                    <ellipse cx={960} cy={700} rx={560} ry={160} fill="rgba(30,36,60,0.85)" stroke={C.gold} strokeWidth={3} opacity={0.9} />
                    {people.map(([x, y, k], i) => (
                      <Bust key={i} t={t} x={x} y={y} s={1.0} color={k === 'z' ? (zu > 0 ? '#b9a27a' : MAN) : k === 'k' ? (tk > 0 ? '#ffe2a8' : MAN) : DARK} ph={i * 1.3} o={1 - 0.3 * ask * (k === 'n' ? 1 : 0)} />
                    ))}
                    <path d="M880,660 Q960,700 1040,660 L1020,740 Q960,760 900,740 Z" fill="rgba(217,179,106,0.3)" stroke={C.goldHi} strokeWidth={3} />
                    {/* ずるい人：小さく1枚入れて、たくさん取る */}
                    {zu > 0 && [0, 1, 2, 3].map((j) => {
                      const u = ((t * 0.7 + j * 0.25) % 1);
                      return <Coin key={'z' + j} x={960 + (440 - 960) * u} y={690 + (600 - 690) * u - Math.sin(u * Math.PI) * 60} s={0.8} o={zu * (1 - u * 0.4)} />;
                    })}
                    {/* とことん尽くす人：たくさん入れて、少ししか取らない */}
                    {tk > 0 && [0, 1, 2, 3, 4].map((j) => {
                      const u = ((t * 0.8 + j * 0.2) % 1);
                      return <Coin key={'k' + j} x={1480 + (960 - 1480) * u} y={600 + (690 - 600) * u - Math.sin(u * Math.PI) * 70} s={0.9} o={tk * (1 - u * 0.3)} />;
                    })}
                  </Svg>
                  <Tag x={420} y={700} o={zu} text="ずるい人" color={GRAY} size={40} />
                  <Label o={zu} x={420} y={770} text="ほとんど出さず、分け前だけ" size={28} color={C.dim} font={SANS} />
                  <Tag x={1500} y={700} o={tk} text="とことん尽くす人" color={C.goldHi} size={40} glow={0.5} />
                  <Label o={tk} x={1500} y={770} text="たくさん出して、少しだけ" size={28} color={C.dim} font={SANS} />
                  {ask > 0 && (
                    <div style={{position: 'absolute', left: 960 - 470, top: 70, width: 940, padding: '24px 30px', textAlign: 'center', borderRadius: 10, background: 'rgba(243,236,224,0.95)', color: '#2a2016', fontFamily: SERIFB, fontSize: 44,
                      opacity: ask, transform: `translateY(${(1 - ask) * -80}px) rotate(${-1.5 + (1 - ask) * 6}deg)`, boxShadow: '0 12px 40px rgba(0,0,0,0.5)'}}>
                      <div style={{fontFamily: SANS, fontSize: 22, letterSpacing: 6, color: C.crimson, marginBottom: 8}}>投票用紙</div>
                      グループから誰か1人を追い出すなら？
                    </div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 209：「追い出したい」の札が、ずるい人と尽くす人の両方に積もる ===== */}
          <Shot t={t} w={win('209', '209', 0.3, 0.4)} enter="punch" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const v0 = S('209') + 0.3;
              const cols = [[1020, 'ずるい人', GRAY], [1560, 'とことん尽くす人', C.goldHi]] as const;
              return (
                <>
                  <RecordCard t={t} t0={S('209') - 0.2} no="03" title="実験記録" x={40} y={170} width={700}
                    rows={[['結果', 'とことん尽くす人も、'], ['', 'ずるい人と同じように'], ['', '「追い出したい相手」に'], ['', '選ばれた']]} />
                  <Svg>
                    {cols.map(([x, , c], i) => (
                      <g key={i}>
                        <Bust t={t} x={x} y={820} s={1.1} color={i ? '#ffe2a8' : '#b9a27a'} ph={i} />
                        <rect x={x - 120} y={890} width={240} height={10} rx={5} fill={c} opacity={0.6} />
                      </g>
                    ))}
                    <Bust t={t} x={1290} y={860} s={0.7} color={DARK} ph={3} />
                  </Svg>
                  {votes.map((v, i) => {
                    const p = ramp(t, v0 + Math.floor(i / 2) * 0.32 + v.d, v0 + Math.floor(i / 2) * 0.32 + v.d + 0.3);
                    if (p <= 0) return null;
                    const x = cols[v.who][0] + v.dx, y = 650 - Math.floor(i / 2) * 64;
                    return (
                      <div key={i} style={{position: 'absolute', left: x - 140, top: y - (1 - p) * 500, width: 280, textAlign: 'center', transform: `rotate(${v.rot}deg)`, opacity: cl(p * 2), padding: '8px 0', borderRadius: 6,
                        background: 'rgba(243,236,224,0.95)', color: C.crimson, fontFamily: SERIFB, fontSize: 30, boxShadow: '0 6px 16px rgba(0,0,0,0.45)'}}>追い出したい</div>
                    );
                  })}
                  {cols.map(([x, name, c], i) => <Tag key={i} x={x} y={920} o={1} text={name} color={c} size={34} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 210〜211：いちばん貢献した人が光るほど、周りが暗く見える →「自分が悪く見える」「気まずい」 ===== */}
          <Shot t={t} w={win('210', '211', 0.3, 0.42)} enter="blur" exit="whipL" cam={[1.06, 1.0]}>
            {(() => {
              const b1 = Q('211', 0.25), b2 = Q('211', 0.68);
              const lit = P('210', 0.2, 1.2);
              return (
                <>
                  <Svg>
                    <path d="M960,0 L760,900 L1160,900 Z" fill="rgba(255,217,138,0.14)" opacity={lit} />
                    <ellipse cx={960} cy={900} rx={240} ry={40} fill="rgba(255,217,138,0.2)" opacity={lit} />
                    <Person t={t} x={960} y={900} s={1.9} color="#ffe2a8" o={1} />
                    <circle cx={960} cy={560} r={240} fill="none" stroke={C.goldHi} strokeWidth={2} opacity={0.3 * lit} />
                    {[[400, 0], [620, 1], [1300, 2], [1520, 3]].map(([x, i]) => (
                      <Person key={i} t={t} x={x} y={900} s={1.5} color="rgba(60,66,90,0.9)" ph={i} dir={x < 960 ? 1 : -1} lean={-0.15 * lit} />
                    ))}
                  </Svg>
                  <Label o={P('210', 0.1)} x={960} y={110} text="いちばん貢献している人" size={50} color={C.goldHi} />
                  <Label o={P('210', 1.0)} x={960} y={190} text="なぜ追い出される？" size={40} color={C.key} />
                  <Thought x={480} y={420} p={b1} text="自分が悪く見える" size={40} dark tail="b" />
                  <Thought x={1440} y={420} p={b2} text="気まずい" size={46} dark tail="b" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 212〜214：至れり尽くせりのデート（予約・料理・会計）→ 最初の1回はうれしい ===== */}
          <Shot t={t} w={win('212', '214', 0.3, 0.42)} enter="whipL" exit="blur" cam={[1.0, 1.08, 0, 0, 0, -10]}>
            {(() => {
              const r1 = Q('213', 0.0), r2 = Q('213', 0.32), r3 = Q('213', 0.62);
              const happy = P('214', 0.3, 0.6);
              return (
                <>
                  <Svg>
                    <rect x={300} y={700} width={1320} height={30} rx={12} fill="rgba(217,179,106,0.35)" />
                    <rect x={340} y={730} width={20} height={200} fill="rgba(217,179,106,0.25)" />
                    <rect x={1560} y={730} width={20} height={200} fill="rgba(217,179,106,0.25)" />
                    <Bust t={t} x={560} y={600} s={1.4} color={MAN} tilt={6 * Math.sin(t * 2) * r3} />
                    <Bust t={t} x={1360} y={600} s={1.4} color={WOMAN} female ph={1} />
                    {/* キャンドル */}
                    <rect x={952} y={600} width={16} height={100} fill="#f3ece0" />
                    <ellipse cx={960} cy={588 + Math.sin(t * 9) * 2} rx={9} ry={18} fill={C.goldHi} style={{filter: `drop-shadow(0 0 16px ${C.goldHi})`}} />
                    {/* 料理が次々に */}
                    {[0, 1, 2].map((i) => {
                      const p = ramp(t, at('213', 0.32) + i * 0.4, at('213', 0.32) + i * 0.4 + 0.4);
                      return (
                        <g key={i} opacity={p} transform={`translate(${1060 + i * 110},${690 - (1 - p) * 40})`}>
                          <ellipse rx={50} ry={14} fill="rgba(243,236,224,0.9)" />
                          <ellipse cy={-8} rx={28} ry={10} fill={i === 1 ? C.crimson : C.gold} />
                        </g>
                      );
                    })}
                    {/* 会計の伝票を男が引き取る */}
                    <g opacity={r3} transform={`translate(${760 - 80 * r3},${660})`}>
                      <rect x={-40} y={-30} width={80} height={60} rx={6} fill="#1a1426" stroke={C.goldHi} strokeWidth={3} />
                      <text x={0} y={12} textAnchor="middle" fontFamily={SANS} fontSize={24} fill={C.goldHi}>会計</text>
                    </g>
                    {happy > 0 && <Heart x={1360} y={360 - 10 * Math.sin(t * 3)} s={1.3} o={happy} />}
                  </Svg>
                  <Tag x={960} y={760} o={r1} text="予約席" size={34} color={C.goldHi} />
                  <Label o={r2} x={1170} y={770} text="全部ごちそう" size={36} color={C.goldHi} />
                  <Label o={r3} x={600} y={300} text="至れり尽くせり" size={44} color={C.goldHi} />
                  <Label o={happy} x={1360} y={180} text="最初の1回は、純粋にうれしい" size={40} color={WOMAN} />
                  <Label o={P('212', 0.1)} x={960} y={90} text="あなたのデートに当てはめると" size={34} color={C.dim} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 215〜218：親切の流れ（一方通行）。ごちそうのたびに彼女のフラスコに金がたまり、重く傾く。心の声3つ ===== */}
          <Shot t={t} w={win('215', '218', 0.35, 0.4)} enter="rise" exit="whipL" cam={[0.98, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const steps = [at('215', 0.05), at('215', 0.28), at('215', 0.45)];
              const lvW = 0.15 + steps.reduce((s0, st) => s0 + 0.16 * ramp(t, st, st + 1.4), 0) + 0.22 * ramp(t, S('216'), E('218'));
              const tilt = 9 * ramp(t, S('216'), E('218')) + Math.sin(t * 3) * 1.5 * ramp(t, S('217'), E('218'));
              const warn = ramp(t, S('217'), E('218'));
              const minus = (k: number) => ramp(t, at('215', 0.6) + k * 0.6, at('215', 0.6) + k * 0.6 + 0.3);
              return (
                <>
                  <Svg>
                    <FlowPair id="f1" t={t} x1={560} x2={1320} y={560} s={1.0} fwd={0.5 + 0.5 * ramp(t, S('215'), S('215') + 1)} back={0} lvM={0.45} lvW={lvW} tilt={tilt} warn={warn} over={ramp(t, S('218'), E('218'))}
                      labM="あなた" labW="彼女" fwdLabel="親切" backLabel="返す流れ（なし）" />
                  </Svg>
                  {['1回目', '2回目', '3回目'].map((s0, i) => <Tag key={i} x={760 + i * 200} y={80} o={ramp(t, steps[i], steps[i] + 0.3)} text={s0} size={30} color={i ? C.key : C.goldHi} />)}
                  {[0, 1, 2].map((k) => <Label key={k} o={minus(k) * (1 - P('216', 0, 0.4))} x={1580} y={250 + k * 70} text="減点" size={34} color={C.crimsonHi} />)}
                  <Thought x={1580} y={230} p={P('216', 0)} text="またごちそうになってしまった" size={34} tail="l" />
                  <Thought x={1600} y={380} p={P('217', 0)} text="私は何も返せていない" size={34} tail="l" />
                  <Thought x={1500} y={530} p={P('218', 0)} text="これ以上親切にされたら、期待に応えなきゃ" size={32} tail="l" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 219〜220：天秤（うれしさ＜返せていない負担）→ 対等でいられない ===== */}
          <Shot t={t} w={win('219', '220', 0.35, 0.42)} enter="drop" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const tip = ramp(t, at('219', 0.3), at('219', 0.75));
              const eq = P('220', 0.2, 0.6), crack = Q('220', 0.4, 0.6);
              const ang = 16 * tip + Math.sin(t * 2) * 1.2;
              const rad = (ang * Math.PI) / 180;
              const lx = 960 - 380 * Math.cos(rad), ly = 480 - 380 * Math.sin(rad), rx = 960 + 380 * Math.cos(rad), ry = 480 + 380 * Math.sin(rad);
              return (
                <>
                  <Svg>
                    <g>
                      <path d="M960,480 L960,900 M860,900 L1060,900" stroke={C.gold} strokeWidth={10} />
                      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" />
                      <circle cx={960} cy={480} r={16} fill={C.goldHi} />
                      {[[lx, ly], [rx, ry]].map(([x, y], i) => (
                        <g key={i}>
                          <path d={`M${x},${y} L${x - 110},${y + 170} M${x},${y} L${x + 110},${y + 170}`} stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
                          <path d={`M${x - 140},${y + 170} Q${x},${y + 230} ${x + 140},${y + 170} Z`} fill="rgba(217,179,106,0.35)" stroke={C.goldHi} strokeWidth={3} />
                        </g>
                      ))}
                      <Heart x={lx} y={ly + 120} s={0.9} />
                      <Erlen id="bal" t={t} x={rx} y={ry + 120} s={0.42} level={0.9} warn={0.6} />
                    </g>
                    {/* 対等の等号にひびが入る */}
                    <g opacity={eq} transform="translate(960,110) scale(0.5)">
                      <rect x={-200} y={-60} width={400} height={34} rx={10} fill={C.ink} />
                      <rect x={-200} y={26} width={400} height={34} rx={10} fill={C.ink} />
                      <path d="M-20,-90 L20,-30 L-15,10 L25,60 L-10,100" stroke={C.crimsonHi} strokeWidth={8} fill="none" strokeDasharray="260" strokeDashoffset={260 * (1 - crack)} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
                    </g>
                  </Svg>
                  <Label o={P('219', 0.3)} x={lx} y={ly + 230} text="うれしさ" size={40} color={WOMAN} />
                  <Label o={P('219', 0.3)} x={rx} y={Math.min(ry + 230, 860)} text="「返せていない」重さ" size={40} color={C.crimsonHi} />
                  <Label o={eq} x={960} y={170} text="対等にいられない" size={56} color={C.ink} />
                  <Label o={crack} x={960} y={930} text="尽くすほど、彼女は居心地が悪くなる" size={40} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 221：彼女がそっと距離を置く（離れていく足あと） ===== */}
          <Shot t={t} w={win('221', '221', 0.3, 0.42)} enter="whipL" exit="iris" cam={[1.06, 1.0, 0, 0, -10, 0]}>
            {(() => {
              const go = ramp(t, at('221', 0.35), E('221') + 0.4);
              const wx = 1060 + 560 * go;
              return (
                <>
                  <Svg>
                    <Person t={t} x={620} y={960} s={2.3} color={MAN} reach={0.4 * go} />
                    <Person t={t} x={wx} y={960} s={2.3} color={WOMAN} female walk={go > 0 && go < 1 ? 1 : 0} ph={1} />
                    <line x1={720} y1={960} x2={wx - 80} y2={960} stroke={C.key} strokeWidth={4} strokeDasharray="14 10" opacity={go} />
                    {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={1100 + i * 90} cy={930 + (i % 2) * 16} rx={20} ry={8} fill={WOMAN} opacity={go * 0.4 * (i / 6 < go ? 1 : 0)} />)}
                  </Svg>
                  <Label o={P('221', 0.2)} x={960} y={160} text="彼女が選ぶ、いちばんラクな解決策" size={44} color={C.dim} />
                  <Label o={ramp(t, at('221', 0.55), at('221', 0.55) + 0.4)} x={1260} y={260} text="そっと距離を置く" size={60} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 222〜224：トーク画面。丁寧なお礼の吹き出しが透け、裏の本音が見える ===== */}
          <Shot t={t} w={win('222', '224', 0.3, 0.4)} enter="rise" exit="punch" cam={[1.0, 1.1, 0, 0, 0, -20]}>
            {(() => {
              const scan = ramp(t, at('223', 0.25), at('223', 0.8));
              return (
                <>
                  <Phone x={960} y={120} w={800} h={600} title="彼女">
                    <div style={{position: 'absolute', left: 40, top: 230}}>
                      <div style={{opacity: P('222', 0.1, 0.4), transform: `translateY(${(1 - P('222', 0.1, 0.4)) * 26}px)`, position: 'relative', width: 700, height: 190}}>
                        <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', fontFamily: SANS, fontSize: 40, lineHeight: 1.5, padding: '26px 34px', borderRadius: 34, background: '#2c3458', color: C.ink}}>
                          本当にありがとうございました。<br />また今度ぜひ。
                        </div>
                        {/* 透けて見える本音 */}
                        <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', fontFamily: SANS, fontSize: 40, lineHeight: 1.5, padding: '26px 34px', borderRadius: 34, background: 'linear-gradient(160deg, #7a0d1f, #3a0610)', color: '#fff',
                          border: `2px solid ${C.crimsonHi}`, boxShadow: `0 0 40px rgba(255,59,85,0.6)`, clipPath: `inset(0 ${(1 - scan) * 100}% 0 0 round 34px)`}}>
                          もうこれ以上、<br />借りを作りたくない
                        </div>
                        {scan > 0 && scan < 1 && <div style={{position: 'absolute', left: 700 * scan - 4, top: -20, width: 8, height: 230, background: '#fff', boxShadow: `0 0 30px ${C.crimsonHi}`}} />}
                      </div>
                    </div>
                  </Phone>
                  <Label o={P('223', 0.1)} x={330} y={330} text="丁寧なお礼の裏" size={40} color={C.dim} />
                  <Label o={ramp(t, at('223', 0.8), at('223', 0.8) + 0.4)} x={1610} y={430} text="本音" size={64} color={C.crimsonHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 225：借用書が長く伸びていく（ごちそう・予約・送り迎え） ===== */}
          <Shot t={t} w={win('225', '225', 0.3, 0.45)} enter="whipL" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const items = ['ごちそう', 'いい店の予約', 'ごちそう', '気づかい', 'ごちそう', 'いい店の予約'];
              const len = ramp(t, S('225') + 0.2, S('225') + 2.6);
              return (
                <>
                  <Svg>
                    <Person t={t} x={420} y={900} s={1.8} color={WOMAN} female droop={0.7 * len} lean={0.2 * len} />
                  </Svg>
                  <div style={{position: 'absolute', left: 720, top: 80, width: 640, height: 120 + 620 * len, overflow: 'hidden', borderRadius: 6, background: 'linear-gradient(180deg, #f3ece0, #d8ccb2)', boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
                    transform: `rotate(${-2 + Math.sin(t * 0.8)}deg)`}}>
                    <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 52, color: '#2a2016', letterSpacing: 16, paddingTop: 26}}>借用書</div>
                    <div style={{height: 2, background: '#7a4a10', margin: '14px 40px'}} />
                    {items.map((it, i) => (
                      <div key={i} style={{display: 'flex', justifyContent: 'space-between', margin: '0 50px', fontFamily: SERIFB, fontSize: 36, lineHeight: '86px', color: '#2a2016', borderBottom: '1px dashed rgba(42,32,22,0.35)', opacity: ramp(t, S('225') + 0.3 + i * 0.32, S('225') + 0.6 + i * 0.32)}}>
                        <span>{it}</span>
                        <span style={{color: C.crimson}}>未返済</span>
                      </div>
                    ))}
                  </div>
                  <Label o={P('225', 0.3)} x={1640} y={300} text="尽くされるほど" size={40} color={C.dim} />
                  <Label o={P('225', 1.0)} x={1640} y={370} text="借金を背負った気分" size={44} color={C.crimsonHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 226〜228：暗い実験室の棚に灯りがつく。「いい人」の棚ではなく「便利な人」の棚へ ===== */}
          <Shot t={t} w={win('226', '228', 0.3, 0.42)} enter="blur" exit="fade" cam={[1.08, 1.0, 0, 0, 0, 0]}>
            {(() => {
              const lightL = P('227', 0.3, 0.5), lightR = Q('227', 0.55, 0.5);
              const move = ramp(t, at('227', 0.6), at('227', 0.6) + 1.4);
              const jx = 960 + (1400 - 960) * move, jy = 760 - Math.sin(move * Math.PI) * 220 + (520 - 760) * move;
              const cand = P('228', 0.3, 0.6);
              return (
                <>
                  <Svg>
                    <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.5 * (1 - P('226', 0.2, 1.0))} />
                    {[[520, lightL, 'いい人'], [1400, lightR, '便利な人']].map(([x, l, nm], i) => (
                      <g key={i} opacity={0.35 + 0.65 * (l as number)}>
                        <path d={`M${(x as number) - 60},0 L${(x as number) - 330},900 L${(x as number) + 330},900 L${(x as number) + 60},0 Z`} fill={i ? 'rgba(127,216,255,0.06)' : 'rgba(255,217,138,0.08)'} opacity={l as number} />
                        {[540, 860].map((yy) => <rect key={yy} x={(x as number) - 320} y={yy} width={640} height={18} rx={4} fill="rgba(217,179,106,0.5)" />)}
                        <rect x={(x as number) - 150} y={180} width={300} height={70} rx={6} fill="rgba(243,236,224,0.92)" />
                        <text x={x as number} y={232} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill="#2a2016">{nm as string}</text>
                      </g>
                    ))}
                    {[0, 1].map((k) => <Jar key={'g' + k} t={t} x={400 + k * 240} y={540} s={0.85} ph={k} heart={cand} glow={cand > 0 ? C.crimsonHi : undefined} />)}
                    {[0, 1].map((k) => <Jar key={'b' + k} t={t} x={1280 + k * 240} y={860} s={0.85} ph={k + 2} o={0.85} />)}
                    <Jar t={t} x={jx} y={jy} s={0.95} label="あなた" glow={C.key} ph={4} />
                  </Svg>
                  <Label o={P('226', 0.0)} x={960} y={80} text="さらに残酷なこと" size={40} color={C.crimsonHi} />
                  <Label o={cand} x={520} y={290} text="まだ恋愛の候補に残る" size={34} color={PINK} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 229〜231：便利な人の瓶のラベル。「必要なとき」だけ光り、「会いたいとき」は暗いまま ===== */}
          <Shot t={t} w={win('229', '231', 0.3, 0.42)} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const labs = ['店を選ぶ', 'ごちそう', '話を聞く'];
              const need = Q('231', 0.15, 0.5), want = Q('231', 0.55, 0.5);
              return (
                <>
                  <Svg>
                    <rect x={260} y={640} width={1400} height={18} rx={4} fill="rgba(217,179,106,0.5)" />
                    {labs.map((lb, i) => (
                      <Jar key={i} t={t} x={560 + i * 400} y={640} s={1.55} label={lb} ph={i} o={ramp(t, at('230', 0.05 + i * 0.32), at('230', 0.05 + i * 0.32) + 0.4) * 0.7 + 0.3}
                        glow={need > 0 ? C.goldHi : undefined} />
                    ))}
                    {/* 二つのスイッチ */}
                    <g opacity={need}>
                      <rect x={420} y={760} width={420} height={110} rx={20} fill="rgba(8,10,20,0.85)" stroke={C.goldHi} strokeWidth={3} />
                      <circle cx={480} cy={815} r={22} fill={C.goldHi} style={{filter: `drop-shadow(0 0 14px ${C.goldHi})`}} />
                    </g>
                    <g opacity={want}>
                      <rect x={1080} y={760} width={420} height={110} rx={20} fill="rgba(8,10,20,0.85)" stroke={GRAY} strokeWidth={3} />
                      <circle cx={1140} cy={815} r={22} fill="#2a2f40" stroke={GRAY} strokeWidth={2} />
                    </g>
                  </Svg>
                  <Label o={P('229', 0.2)} x={960} y={110} text="便利な人は違う" size={50} color={COLD} />
                  {labs.map((lb, i) => <Label key={i} o={ramp(t, at('230', 0.05 + i * 0.32), at('230', 0.05 + i * 0.32) + 0.4) * (1 - need)} x={560 + i * 400} y={200} text={`${lb}人`} size={38} color={C.dim} font={SANS} />)}
                  <Label o={need} x={680} y={790} text="必要なとき" size={42} color={C.goldHi} />
                  <Label o={want} x={1340} y={790} text="会いたいとき" size={42} color={GRAY} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 232：瓶が1つ抜かれても、同じ瓶がすぐ流れてくる（代わりはいくらでも） ===== */}
          <Shot t={t} w={win('232', '232', 0.3, 0.42)} enter="zoom" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const pull = ramp(t, S('232') + 0.3, S('232') + 1.4);
              const belt = (t - S('232')) * 160;
              return (
                <Svg>
                  <rect x={0} y={780} width={1920} height={30} fill="rgba(217,179,106,0.45)" />
                  {Array.from({length: 24}, (_, i) => <circle key={i} cx={((i * 90 + belt) % 2160) - 120} cy={795} r={10} fill="rgba(10,14,28,0.9)" stroke={C.gold} strokeWidth={2} />)}
                  {Array.from({length: 7}, (_, i) => {
                    const x = ((i * 300 + belt) % 2100) - 90;
                    const isMe = i === 3;
                    return <Jar key={i} t={t} x={x} y={isMe ? 780 - pull * 700 : 780} s={0.9} label={isMe ? 'あなた' : '便利な人'} ph={i} o={isMe ? 1 - pull : 0.9} glow={isMe ? C.key : undefined} />;
                  })}
                  <text x={960} y={300} textAnchor="middle" fontFamily={SERIFB} fontSize={56} fill={C.ink} opacity={ramp(t, at('232', 0.6), at('232', 0.6) + 0.4)}>代わりは、いくらでもいる</text>
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 233〜236：お伺い。男のトーク画面に6つの吹き出し ===== */}
          <Shot t={t} w={win('233', '236', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const qs = ['何が食べたい？', 'どこでもいいよ', '〇〇さんが決めていいよ', 'この店で大丈夫だった？', 'つまらなくなかった？', '次も誘っていいかな？'];
              const tm = [at('235', 0.02), at('235', 0.36), at('235', 0.64), at('236', 0.02), at('236', 0.38), at('236', 0.68)];
              return (
                <>
                  <Svg>
                    <Person t={t} x={430} y={900} s={1.8} color={MAN} droop={0.3} lean={0.15} />
                    {[0, 1].map((i) => <path key={i} d={`M${500 + i * 30},${520 - i * 30} q40,-30 80,0`} stroke={C.dim} strokeWidth={4} fill="none" opacity={P('234', 0.2) * (0.5 + 0.5 * Math.sin(t * 4 + i))} />)}
                  </Svg>
                  <Label o={P('233', 0.2) * (1 - P('234', 0, 0.3))} x={430} y={240} text="尽くす男が、必ずやっていること" size={34} color={C.dim} font={SANS} />
                  <Tag x={430} y={250} o={P('234', 0)} text="お伺いを立てる" size={48} color={C.key} glow={0.4} />
                  <Phone x={1240} y={30} w={720} h={900} title="彼女とのトーク" o={ramp(t, S('234'), S('234') + 0.6)}>
                    {qs.map((q, i) => <Bubble key={i} x={690} y={120 + i * 120} p={ramp(t, tm[i], tm[i] + 0.35)} text={q} me size={40} w={660} />)}
                  </Phone>
                </>
              );
            })()}
          </Shot>

          {/* ===== 237〜239：優しさのつもり → 女性の耳に届くと…（工夫③ 吹き出しの翻訳：裏返って別の言葉に） ===== */}
          <Shot t={t} w={[S('237') - 0.3, E('239') + 0.42]} enter="fade" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const qs = ['何が食べたい？', 'どこでもいいよ', '〇〇さんが決めていいよ', 'この店で大丈夫だった？', 'つまらなくなかった？', '次も誘っていいかな？'];
              const slide = ramp(t, S('238') - 0.2, S('238') + 0.8);
              const px = 1240 - 520 * slide;
              const fl = (i: number) => ramp(t, S('239') - 0.1 + i * 0.12, S('239') + 0.25 + i * 0.12);
              const backA = ramp(t, S('239') + 0.4, S('239') + 0.9), backB = ramp(t, at('239', 0.5), at('239', 0.5) + 0.5);
              const halo = P('237', 0.2, 0.6) * (1 - slide);
              return (
                <>
                  <Svg>
                    <g opacity={1 - slide}>
                      <Person t={t} x={430} y={900} s={1.8} color={MAN} />
                      <Heart x={430} y={520} s={1.2 + 0.06 * Math.sin(t * 4)} color={PINK} o={halo} />
                    </g>
                    <g opacity={slide}>
                      <Bust t={t} x={1530} y={640} s={2.4} color={WOMAN} female />
                      {[0, 1, 2].map((i) => {
                        const u = ((t * 0.8 + i / 3) % 1);
                        return <path key={i} d={`M${1080 + u * 260},${420 - u * 40} q30,${80 + u * 30} 0,${160 + u * 60}`} stroke={C.key} strokeWidth={5} fill="none" opacity={(1 - u) * slide} />;
                      })}
                    </g>
                  </Svg>
                  <Label o={halo} x={430} y={250} text="優しさのつもり" size={46} color={PINK} />
                  <Label o={Q('237', 0.55) * (1 - slide)} x={430} y={320} text="彼女の気持ちを大事にしているつもり" size={30} color={C.dim} font={SANS} />
                  <Label o={slide} x={1530} y={170} text="女性の耳には" size={46} color={C.key} />
                  <Phone x={px} y={30} w={720} h={900} title="彼女とのトーク" glow={backA > 0 ? 'rgba(255,59,85,0.35)' : undefined}>
                    {qs.map((q, i) => <Bubble key={i} x={690} y={120 + i * 120} p={1} text={q} me size={40} w={660} flip={fl(i)} />)}
                    <Bubble x={690} y={200} p={backA} text="僕は何も決められません" me size={44} w={660} tone="truth" flip={1 - backA} />
                    <Bubble x={690} y={480} p={backB} text="あなたの機嫌が怖いです" me size={44} w={660} tone="truth" flip={1 - backB} />
                  </Phone>
                  <Label o={backA} x={px} y={950} text="吹き出しの翻訳" size={30} color={C.gold} font={SANS} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 240〜243：決める責任が書類の束になって彼女の側へ積み上がる ===== */}
          <Shot t={t} w={win('240', '243', 0.35, 0.42)} enter="whipL" exit="punch" cam={[1.0, 1.07, 0, 0, 0, -10]}>
            {(() => {
              const docs = [
                {s: '段取り', t0: at('240', 0.55)},
                {s: '店を決める', t0: at('241', 0.0)},
                {s: '次に会うか決める', t0: at('241', 0.45)},
                {s: 'デートの判断', t0: at('242', 0.05)},
                {s: '男の顔色', t0: at('242', 0.55)},
              ];
              const load = docs.reduce((s0, d) => s0 + ramp(t, d.t0 + 0.5, d.t0 + 0.9), 0);
              const strike = P('243', 0.2, 0.7);
              return (
                <>
                  <Svg>
                    <Person t={t} x={400} y={900} s={1.7} color={MAN} reach={0.6} />
                    <Person t={t} x={1500} y={900} s={1.7} color={WOMAN} female dir={-1} droop={0.18 * load} lean={0.1 * load} ph={1} />
                  </Svg>
                  {docs.map((d, i) => {
                    const p = ramp(t, d.t0, d.t0 + 0.9);
                    if (p <= 0) return null;
                    const x = 520 + (1180 - 520) * p, y = 520 - Math.sin(p * Math.PI) * 260 + (880 - 70 * i - 520) * p;
                    return (
                      <div key={i} style={{position: 'absolute', left: x - 150, top: y - 30, width: 300, padding: '12px 0', textAlign: 'center', borderRadius: 4, background: 'rgba(243,236,224,0.95)', color: '#2a2016', fontFamily: SERIFB, fontSize: 30,
                        transform: `rotate(${(1 - p) * 40 + (i % 2 ? 3 : -3)}deg)`, boxShadow: '0 6px 16px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>{d.s}</div>
                    );
                  })}
                  <Label o={P('240', 0.1)} x={960} y={110} text="決める責任を、全部彼女に渡す" size={48} color={C.key} />
                  <Tag x={960} y={210} o={P('243', 0)} text="尽くされている" size={44} color={GRAY} strike={strike} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 244〜245：水槽の氷山。上に見えるのは「尽くしすぎ」、沈んでいるのは「リーダーシップのなさ」 ===== */}
          <Shot t={t} w={win('244', '245', 0.3, 0.42)} enter="iris" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const dive = ramp(t, at('245', 0.45), at('245', 0.7));
              const reveal = ramp(t, at('245', 0.55), at('245', 0.85));
              const notThis = Q('245', 0.2, 0.5);
              const wl = 360 + Math.sin(t * 1.4) * 6;
              return (
                <AbsoluteFill style={{transform: `translateY(${-260 * dive}px)`}}>
                  <Svg>
                    <rect x={360} y={160} width={1200} height={1100} rx={16} fill="rgba(127,216,255,0.04)" stroke="rgba(255,245,230,0.6)" strokeWidth={4} />
                    <path d={`M362,${wl} Q760,${wl - 14} 960,${wl} T1558,${wl} L1558,1258 L362,1258 Z`} fill="rgba(40,70,120,0.35)" />
                    <path d={`M840,${wl} L900,${wl - 130} L980,${wl - 170} L1060,${wl - 110} L1100,${wl} Z`} fill="rgba(230,240,255,0.9)" />
                    <path d={`M840,${wl} L1100,${wl} L1280,${wl + 300} L1220,${wl + 640} L960,${wl + 760} L700,${wl + 620} L620,${wl + 300} Z`} fill={`rgba(200,220,255,${0.25 + 0.35 * reveal})`} stroke={reveal > 0 ? C.key : 'none'} strokeWidth={4}
                      style={{filter: reveal > 0 ? `drop-shadow(0 0 ${30 * reveal}px rgba(255,122,46,0.6))` : undefined}} />
                    {Array.from({length: 8}, (_, i) => <circle key={i} cx={500 + i * 140} cy={1200 - ((t * 50 + i * 90) % 800)} r={5 + (i % 3) * 2} fill="none" stroke="rgba(200,230,255,0.5)" strokeWidth={2} />)}
                  </Svg>
                  <Tag x={970} y={wl - 120} o={P('244', 0.1)} text="尽くしすぎ" size={42} color={C.goldHi} strike={notThis} />
                  <Label o={P('244', 0.2) * (1 - dive)} x={960} y={50} text="女性が離れていく本当の理由" size={42} color={C.ink} />
                  <div style={{position: 'absolute', left: 0, right: 0, top: wl + 330, textAlign: 'center', opacity: reveal, fontFamily: SERIF, fontSize: 104, color: C.key, letterSpacing: 6,
                    textShadow: '0 0 40px rgba(255,90,30,0.7)', transform: `scale(${0.9 + 0.1 * reveal})`}}>リーダーシップのなさ</div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* ===== 246〜247：針が定まらない方位磁針。顔色をうかがう男に、彼女は身を預けない ===== */}
          <Shot t={t} w={win('246', '247', 0.3, 0.42)} enter="flip" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const spin = t * 420 + Math.sin(t * 3) * 120;
              const away = P('247', 0.2, 1.0);
              return (
                <>
                  <Svg>
                    <Person t={t} x={620} y={900} s={1.8} color={MAN} reach={0.8} droop={0.3} />
                    <g transform="translate(860,520)">
                      <circle r={110} fill="rgba(8,10,20,0.9)" stroke={C.goldHi} strokeWidth={6} />
                      {['北', '東', '南', '西'].map((d, i) => <text key={d} x={Math.sin((i * Math.PI) / 2) * 80} y={-Math.cos((i * Math.PI) / 2) * 80 + 12} textAnchor="middle" fontFamily={SANS} fontSize={28} fill={C.dim}>{d}</text>)}
                      <g transform={`rotate(${spin})`}>
                        <path d="M0,-80 L14,0 L-14,0 Z" fill={C.crimsonHi} />
                        <path d="M0,80 L14,0 L-14,0 Z" fill={C.ink} />
                      </g>
                      <circle r={10} fill={C.goldHi} />
                    </g>
                    <Person t={t} x={1380 + 160 * away} y={900} s={1.8} color={WOMAN} female dir={away > 0.3 ? 1 : -1} lean={-0.2 * away} ph={2} walk={away > 0 && away < 1 ? 0.8 : 0} />
                  </Svg>
                  <Label o={P('246', 0)} x={860} y={190} text="決められない" size={52} color={C.key} />
                  <Label o={away} x={1460} y={300} text="身を預けない" size={50} color={WOMAN} />
                  <Label o={P('247', 0)} x={620} y={300} text="顔色をうかがう" size={38} color={C.dim} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 248〜249：親切の流れ。尽くすこと自体は悪くない → 返す弁が閉じたまま（返す余地を1つも残さない） ===== */}
          <Shot t={t} w={[S('248') - 0.3, E('249') - 0.1]} enter="rise" exit="blur" cam={[1.0, 1.06]}>
            {(() => {
              const valve = ramp(t, at('249', 0.2), at('249', 0.55));
              return (
                <>
                  <Svg>
                    <FlowPair id="f2" t={t} x1={600} x2={1320} y={520} s={0.95} fwd={1} back={0} lvM={0.4} lvW={0.92} warn={0.4 * valve} over={valve} tilt={4 * valve} valve={Math.max(0.05, valve)}
                      labM="あなた" labW="彼女" fwdLabel="尽くす" backLabel="返す余地" />
                  </Svg>
                  <Label o={P('248', 0.1) * (1 - valve)} x={960} y={900} text="尽くすこと自体が悪いのではない" size={42} color={C.ink} />
                  <Label o={valve} x={960} y={900} text="返す余地を、1つも残さない" size={46} color={C.crimsonHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 249終わり〜250：第2章のしめの反応式 ===== */}
          <Shot t={t} w={[E('249') - 0.4, S('c3') - 0.2]} enter="zoom" exit="iris" cam={[1.0, 1.04]}>
            <Reaction t={t} a={E('249') - 0.2} rows={[
              [{s: '尽くす'}, {s: '＋', k: 'op'}, {s: '一方通行'}, {s: '→', k: 'op'}, {s: '便利な人', k: 'out'}],
              [{s: 'お伺い'}, {s: '→', k: 'op'}, {s: '決められない男', k: 'out'}],
            ]} />
            <Label o={P('250', 0.6)} x={960} y={800} text="恋愛の候補から、外れていく" size={44} color={C.crimsonHi} />
          </Shot>

          {/* ===== 301〜302：手放せなくなる男は何が違う？ → 組み立て式の家具の板が飛んでくる ===== */}
          <Shot t={t} w={win('301', '302', 0.3, 0.42)} enter="iris" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const pieces = P('302', 0.3, 1.4);
              return (
                <>
                  <Svg>
                    <g opacity={1 - 0.6 * pieces}>
                      <Person t={t} x={620} y={900} s={1.8} color={WOMAN} female reach={0.9} ph={1} />
                      <Person t={t} x={900} y={900} s={1.8} color="#ffe2a8" dir={-1} />
                      <ellipse cx={900} cy={560} rx={120} ry={260} fill={C.goldHi} opacity={0.12} style={{filter: 'blur(20px)'}} />
                    </g>
                    {pieces > 0 && [0, 1, 2, 3, 4].map((i) => {
                      const p = cl(pieces * 1.6 - i * 0.15);
                      return (
                        <g key={i} transform={`translate(${1100 + i * 120 + (1 - p) * 400},${360 + i * 90 - (1 - p) * 300}) rotate(${-20 + i * 9 + (1 - p) * 90})`} opacity={cl(p * 2)}>
                          <rect x={-130} y={-22} width={260} height={44} rx={4} fill="rgba(217,179,106,0.45)" stroke={C.goldHi} strokeWidth={3} />
                          {[-90, 90].map((hx) => <circle key={hx} cx={hx} cy={0} r={6} fill="#1a1426" />)}
                        </g>
                      );
                    })}
                    {pieces > 0 && [0, 1, 2].map((i) => <circle key={'s' + i} cx={1250 + i * 60} cy={860} r={10} fill={C.ink} opacity={pieces} />)}
                  </Svg>
                  <Label o={P('301', 0.2)} x={760} y={180} text="女性が手放せなくなる男" size={48} color={C.goldHi} />
                  <Label o={P('301', 1.2)} x={760} y={250} text="何が違う？" size={40} color={C.key} />
                  <Label o={pieces} x={1420} y={180} text="組み立て式の家具" size={50} color={C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 303：実験記録カード＋箱を組み立てるシルエット ===== */}
          <Shot t={t} w={win('303', '303', 0.3, 0.42)} enter="flip" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const prog = ramp(t, S('303') + 0.8, E('303') - 0.6);
              return (
                <>
                  <RecordCard t={t} t0={S('303') - 0.1} no="04" title="実験記録" x={60} y={200} width={760}
                    rows={[['研究', 'ハーバード大学などの研究'], ['材料', '組み立て式の収納箱'], ['質問', '「いくらなら買いたいか」']]} />
                  <Svg>
                    <IsoBox t={t} x={1340} y={560} s={1.2} prog={prog} />
                    <Person t={t} x={1700} y={900} s={1.6} color={MAN} dir={-1} reach={0.6 + 0.3 * Math.sin(t * 5)} />
                  </Svg>
                  <Label o={P('303', 0.8)} x={1340} y={130} text="自分で組み立てる" size={44} color={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 304〜305：完成品を渡された人／自分で組み立てた人。値札の高さが違う。違うのは手間だけ ===== */}
          <Shot t={t} w={win('304', '305', 0.3, 0.42)} enter="whipL" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const rise = ramp(t, at('304', 0.45), at('304', 0.8));
              const same = P('305', 0.1), diff = Q('305', 0.55);
              return (
                <>
                  <Svg>
                    <line x1={960} y1={140} x2={960} y2={940} stroke="rgba(243,236,224,0.25)" strokeWidth={3} strokeDasharray="12 10" />
                    <IsoBox t={t} x={480} y={560} s={1.0} prog={1} tone="170,175,195" />
                    <Person t={t} x={240} y={900} s={1.5} color={MAN} />
                    <PriceRod t={t} x={720} base={880} h={180 + 40 * rise} />
                    <IsoBox t={t} x={1340} y={560} s={1.0} prog={1} glow={rise} />
                    <Person t={t} x={1100} y={900} s={1.5} color={MAN} reach={0.5} />
                    <PriceRod t={t} x={1580} base={880} h={180 + 330 * rise} />
                    {diff > 0 && [0, 1, 2].map((i) => <ellipse key={i} cx={1110 + i * 26} cy={640 - ((t * 60 + i * 30) % 80)} rx={6} ry={9} fill={COLD} opacity={diff * 0.8} />)}
                  </Svg>
                  <Label o={P('304', 0.2)} x={480} y={140} text="完成品を渡された人" size={40} color={C.dim} />
                  <Label o={P('304', 0.8)} x={1340} y={140} text="自分で組み立てた人" size={40} color={C.goldHi} />
                  <Label o={same} x={960} y={220} text="見た目は同じ　品質も同じ" size={38} color={C.ink} font={SANS} />
                  <Tag x={1340} y={250} o={diff} text="自分の手間" size={40} color={C.key} glow={0.6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 306〜308：1つだけ条件。途中で壊れる・完成しない → 愛着が消える。完成させたものだけ高く評価 ===== */}
          <Shot t={t} w={win('306', '308', 0.3, 0.42)} enter="drop" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const brk = ramp(t, at('307', 0.2), at('307', 0.45));
              const rebuild = ramp(t, S('308') + 0.2, S('308') + 1.4);
              const broken = brk * (1 - rebuild);
              return (
                <>
                  <RecordCard t={t} t0={S('306') + 0.4} no="04" title="実験記録" x={50} y={200} width={720}
                    rows={[['結果', '自分で組み立てた人ほど'], ['', '高い値段をつけた'], ['条件', '途中で壊れた・'], ['', '完成しなかった'], ['', '→ 愛着が消えた']]} />
                  <Svg>
                    <IsoBox t={t} x={1320} y={560} s={1.15} prog={1 - 0.35 * broken} broken={broken} glow={rebuild} />
                    <Heart x={1320} y={230} s={1.4} color={broken > 0.5 ? GRAY : C.crimsonHi} o={1 - 0.6 * broken} />
                    <PriceRod t={t} x={1660} base={880} h={420 - 300 * broken} o={1} />
                  </Svg>
                  <Tag x={1320} y={120} o={P('306', 0.1) * (1 - brk)} text="条件が1つだけ" size={40} color={C.key} />
                  <Label o={brk * (1 - rebuild)} x={1320} y={120} text="途中で壊れる・完成しない" size={40} color={C.crimsonHi} />
                  <Label o={rebuild} x={1320} y={120} text="手間をかけて、ちゃんと完成させたもの" size={36} color={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 309〜311：恋愛も同じ。男が全部仕上げた「完成品のデート」を差し出す（店・段取り・会話） ===== */}
          <Shot t={t} w={win('309', '311', 0.3, 0.42)} enter="whipL" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const give = P('310', 0.3, 1.0);
              const items = ['店', '段取り', '会話の盛り上げ'];
              return (
                <>
                  <Svg>
                    <Person t={t} x={460} y={900} s={1.8} color={MAN} reach={0.8 * give} />
                    <Person t={t} x={1460} y={900} s={1.8} color={WOMAN} female dir={-1} ph={1} />
                    <g transform={`translate(${700 + 180 * give},${560})`}>
                      <rect x={-150} y={-120} width={300} height={240} rx={10} fill="rgba(217,179,106,0.35)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />
                      <rect x={-18} y={-120} width={36} height={240} fill={C.crimson} />
                      <rect x={-150} y={-18} width={300} height={36} fill={C.crimson} />
                      <path d="M0,-120 q-60,-70 -80,-20 q40,20 80,20 q40,0 80,-20 q-20,-50 -80,20" fill={C.crimsonHi} />
                    </g>
                  </Svg>
                  <Label o={P('309', 0.1)} x={960} y={110} text="恋愛も、まったく同じ" size={44} color={C.dim} />
                  <Tag x={880} y={190} o={give} text="完成品のデート" size={50} color={C.goldHi} glow={0.5} />
                  {items.map((it, i) => {
                    const p = ramp(t, at('311', 0.05 + i * 0.25), at('311', 0.05 + i * 0.25) + 0.4);
                    return (
                      <div key={i} style={{position: 'absolute', left: 1080, top: 640 + i * 80, opacity: p, transform: `translateX(${(1 - p) * 30}px)`, fontFamily: SERIFB, fontSize: 38, color: C.ink, whiteSpace: 'nowrap'}}>
                        <span style={{color: GREEN, marginRight: 14}}>✓</span>{it}
                      </div>
                    );
                  })}
                  <Label o={Q('311', 0.8)} x={1200} y={300} text="すべて自分で完璧に" size={36} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 312〜313：彼女は座って受け取るだけ。お金をかけても価値の目盛りは動かない ===== */}
          <Shot t={t} w={win('312', '313', 0.3, 0.42)} enter="rise" exit="iris" cam={[1.04, 1.0]}>
            {(() => {
              const money = P('313', 0.1, 2.5);
              const pile = ramp(t, S('313'), E('313') + 0.3);
              return (
                <>
                  <Svg>
                    {/* 左：男がお金を注ぎ続ける（山が育つ） */}
                    <Person t={t} x={330} y={900} s={1.7} color={MAN} reach={0.9 * money} />
                    {money > 0 && Array.from({length: 10}, (_, i) => {
                      const u = (t * 0.9 + i / 10) % 1;
                      return <Coin key={i} x={430 + u * 80} y={650 + u * u * 230} s={0.85} o={money} />;
                    })}
                    {Array.from({length: Math.round(22 * pile)}, (_, i) => {
                      const row = Math.floor(Math.sqrt(i * 1.6)), k = i - Math.round((row * row) / 1.6);
                      return <ellipse key={'p' + i} cx={520 + ((i * 37) % 160) - 80} cy={895 - row * 16} rx={24} ry={9} fill={C.gold} stroke={C.goldHi} strokeWidth={2} opacity={money} data-k={k} />;
                    })}
                    {/* 中：彼女にとっての価値（上がらない） */}
                    <g transform="translate(870,300)" opacity={money}>
                      <rect x={0} y={0} width={110} height={560} rx={20} fill="rgba(8,10,20,0.85)" stroke="rgba(255,245,230,0.6)" strokeWidth={3} />
                      {Array.from({length: 9}, (_, i) => <line key={i} x1={70} x2={104} y1={56 * (i + 1)} y2={56 * (i + 1)} stroke="rgba(255,245,230,0.4)" strokeWidth={2} />)}
                      <rect x={10} y={500 + Math.sin(t * 6) * 3} width={90} height={50} rx={12} fill={GRAY} />
                    </g>
                    {/* 右：座って受け取るだけの彼女と、空っぽの「彼女の手間」 */}
                    <rect x={1220} y={720} width={560} height={26} rx={10} fill="rgba(217,179,106,0.35)" />
                    <Bust t={t} x={1500} y={620} s={1.4} color={WOMAN} female ph={1} />
                    <rect x={1300} y={760} width={400} height={150} rx={12} fill="rgba(255,122,46,0.05)" stroke={C.key} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 30} opacity={P('312', 0.6)} />
                  </Svg>
                  <Label o={P('312', 0.2)} x={1500} y={250} text="座って受け取るだけ" size={40} color={WOMAN} />
                  <Label o={P('312', 0.6)} x={1500} y={790} text="彼女の手間" size={40} color={C.key} />
                  <Label o={P('312', 1.2)} x={1500} y={850} text="（1つも入っていない）" size={30} color={C.dim} font={SANS} />
                  <Label o={money} x={430} y={200} text="どれだけお金をかけても" size={40} color={C.goldHi} />
                  <Label o={money} x={925} y={210} text="彼女にとっての価値" size={36} color={C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 314〜317：「彼女が組み立てる部分」を残した箱。3つのセリフで空いた板がはまる ===== */}
          <Shot t={t} w={win('314', '317', 0.3, 0.42)} enter="whipL" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const g = [ramp(t, at('315', 0.6), at('315', 0.6) + 0.6), ramp(t, at('316', 0.6), at('316', 0.6) + 0.6), ramp(t, at('317', 0.6), at('317', 0.6) + 0.6)];
              const lines3 = ['この2つの店、どっちの雰囲気が好き？', '〇〇さんが詳しいワイン、1本選んでもらえる？', 'この前話してくれた本、今度貸してくれない？'];
              return (
                <>
                  <Svg>
                    <IsoBox t={t} x={960} y={700} s={1.0} prog={1} gaps={[1, 3, 5]} fillGap={g} glow={g[2]} />
                    <Person t={t} x={340} y={920} s={1.6} color={MAN} />
                    <Person t={t} x={1600} y={920} s={1.6} color={WOMAN} female dir={-1} reach={0.6 + 0.3 * Math.max(...g.map((x) => (x > 0 && x < 1 ? 1 : 0)))} ph={1} />
                  </Svg>
                  <Label o={P('314', 0.3)} x={960} y={60} text="女性が夢中になる男" size={44} color={C.goldHi} />
                  {lines3.map((s0, i) => {
                    const id = ['315', '316', '317'][i];
                    return <Thought key={i} x={960} y={190 + i * 105} p={P(id, 0)} text={s0} size={36} tail="l" />;
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 318〜319：知恵・時間・手。彼女が出したものが胸の中に集まり「手放せない存在」になる ===== */}
          <Shot t={t} w={win('318', '319', 0.3, 0.42)} enter="zoom" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const icons = ['知恵', '時間', '手'];
              const into = ramp(t, at('319', 0.15), at('319', 0.5));
              const heart = ramp(t, at('319', 0.45), at('319', 0.75));
              return (
                <>
                  <Svg>
                    <Person t={t} x={960} y={920} s={2.2} color={WOMAN} female ph={1} />
                    <Heart x={960} y={690} s={1.6 + 0.6 * heart + 0.05 * Math.sin(t * 4)} o={0.5 + 0.5 * heart} />
                    {heart > 0 && <Bust t={t} x={960} y={710} s={0.22} color="#fff" o={heart} />}
                    {icons.map((ic, i) => {
                      const p = Q('318', 0.1 + i * 0.25, 0.4);
                      const x0 = 420 + i * 540, y0 = 300;
                      const x = x0 + (960 - x0) * into, y = y0 + (700 - y0) * into;
                      return (
                        <g key={i} opacity={p * (1 - into * 0.9)} transform={`translate(${x},${y}) scale(${1 - 0.6 * into})`}>
                          <circle r={80} fill="rgba(8,10,20,0.85)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 16px ${C.gold})`}} />
                          {i === 0 && <path d="M0,-44 a30,30 0 0 1 20,52 l0,14 l-40,0 l0,-14 a30,30 0 0 1 20,-52 M-14,30 l28,0" fill="none" stroke={C.goldHi} strokeWidth={5} />}
                          {i === 1 && <g><circle r={40} fill="none" stroke={C.goldHi} strokeWidth={5} /><line x1={0} y1={0} x2={0} y2={-28} stroke={C.goldHi} strokeWidth={5} transform={`rotate(${t * 90})`} /><line x1={0} y1={0} x2={20} y2={0} stroke={C.goldHi} strokeWidth={5} /></g>}
                          {i === 2 && <path d="M-26,34 L-26,-6 L-16,-6 L-16,-36 L-6,-36 L-6,-8 L-6,-44 L4,-44 L4,-8 L4,-38 L14,-38 L14,-4 L24,-20 L32,-12 L18,34 Z" fill={C.goldHi} />}
                          <text y={130} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink}>{ic}</text>
                        </g>
                      );
                    })}
                  </Svg>
                  <Label o={heart} x={960} y={160} text="「手放せない存在」" size={56} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 320〜321：親切の流れを2つ並べる。尽くしてくる男（男→女だけ）／小さく尽くさせてくれる男（女→男の細い流れ） ===== */}
          <Shot t={t} w={win('320', '321', 0.3, 0.42)} enter="whipL" exit="punch" cam={[1.0, 1.04]}>
            {(() => {
              const right = P('321', 0.0, 0.6);
              return (
                <>
                  <Svg>
                    <g opacity={1 - 0.55 * right}>
                      <FlowPair id="f3" t={t} x1={190} x2={770} y={600} s={0.74} fwd={1} back={0} lvM={0.35} lvW={0.9} warn={0.4} labM="男" labW="彼女" />
                      <path d="M180,250 L780,860 M780,250 L180,860" stroke={C.crimsonHi} strokeWidth={10} opacity={0.7 * P('320', 1.2, 0.4)} strokeLinecap="round" />
                    </g>
                    <g opacity={0.2 + 0.8 * right}>
                      <FlowPair id="f4" t={t} x1={1150} x2={1730} y={600} s={0.74} fwd={0.35} back={right} lvM={0.55 + 0.1 * right} lvW={0.5} labM="男" labW="彼女" />
                    </g>
                  </Svg>
                  <Label o={P('320', 0.2)} x={470} y={100} text="尽くしてくる男" size={44} color={GRAY} />
                  <Label o={right} x={1450} y={100} text="小さく尽くさせてくれる男" size={44} color={C.key} />
                  <Label o={right} x={1450} y={820} text="女性が沼にはまる" size={36} color={PINK} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 322：舞台と客席。尽くす男は観客、尽くさせる男は登場人物 ===== */}
          <Shot t={t} w={win('322', '322', 0.3, 0.42)} enter="iris" exit="fade" cam={[1.06, 1.0, 0, 0, -20, 0]}>
            {(() => {
              const onStage = ramp(t, at('322', 0.45), at('322', 0.65));
              return (
                <>
                  <Svg>
                    <path d="M0,0 L260,0 Q200,300 240,620 L0,620 Z" fill={C.crimson} opacity={0.8} />
                    <path d="M1920,0 L1660,0 Q1720,300 1680,620 L1920,620 Z" fill={C.crimson} opacity={0.8} />
                    <rect x={200} y={600} width={1520} height={40} fill="rgba(217,179,106,0.55)" />
                    <path d={`M960,0 L700,620 L1220,620 Z`} fill="rgba(255,217,138,0.16)" />
                    <Person t={t} x={1060} y={600} s={1.5} color={WOMAN} female dir={-1} ph={1} />
                    <Person t={t} x={860} y={600} s={1.5} color="#ffe2a8" o={onStage} />
                    {/* 客席 */}
                    {Array.from({length: 9}, (_, i) => <Bust key={i} t={t} x={300 + i * 165} y={890 + (i % 2) * 20} s={0.55} color="rgba(30,34,52,0.95)" ph={i} />)}
                    <Bust t={t} x={630} y={880} s={0.62} color={MAN} o={1 - 0.6 * onStage} />
                  </Svg>
                  <Label o={P('322', 0.2)} x={630} y={700} text="観客" size={46} color={C.dim} />
                  <Label o={onStage} x={860} y={130} text="登場人物" size={50} color={C.key} />
                  <Label o={P('322', 0.2)} x={1260} y={130} text="彼女の人生" size={40} color={WOMAN} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 323〜324：改まった大きなお願い → もっと小さく、日常的なものでいい ===== */}
          <Shot t={t} w={win('323', '324', 0.3, 0.42)} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const shrink = P('324', 0.0, 0.9);
              const cards = ['袋を1つ', '隣の席', 'こっち来て'];
              return (
                <>
                  <Svg>
                    <Person t={t} x={420} y={900} s={1.8} color={MAN} lean={0.5 * P('323', 0.4) * (1 - shrink)} />
                  </Svg>
                  <div style={{position: 'absolute', left: 1060 - 320 * (1 - 0.5 * shrink), top: 260, width: 640 * (1 - 0.5 * shrink), height: 440 * (1 - 0.5 * shrink), opacity: 1 - shrink, borderRadius: 8,
                    background: 'linear-gradient(180deg, #f3ece0, #d8ccb2)', border: `4px double ${C.crimson}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: SERIF, fontSize: 80 * (1 - 0.5 * shrink), color: '#2a2016', letterSpacing: 10}}>お願い</div>
                  <Label o={P('323', 0.3) * (1 - shrink)} x={1060} y={160} text="改まったお願いだけではない" size={40} color={C.dim} />
                  {cards.map((c, i) => {
                    const p = ramp(t, S('324') + 0.4 + i * 0.3, S('324') + 0.8 + i * 0.3);
                    return <Tag key={i} x={820 + i * 320} y={480 + Math.sin(t * 2 + i) * 8} o={p} text={c} size={40} color={C.goldHi} />;
                  })}
                  <Label o={P('324', 0.6)} x={1140} y={260} text="もっと小さく、もっと日常的に" size={46} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 325〜327：横に流れる3つの日常の場面（袋を1つ／ここ座って／こっち来て） ===== */}
          <Shot t={t} w={[S('325') - 0.35, E('327') + 0.4]} enter="whipL" exit="whipL" cam={[1.0, 1.0]}>
            {(() => {
              const pan = 1920 * (ramp(t, S('326') - 0.35, S('326') + 0.15) + ramp(t, S('327') - 0.35, S('327') + 0.15));
              const hand = P('325', 0.6, 0.6), sit = P('326', 0.8, 0.6), come = P('327', 0.7, 1.3);
              return (
                <AbsoluteFill style={{transform: `translateX(${-pan}px)`}}>
                  <svg width={5760} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
                    {/* 1：買い物袋 */}
                    <g>
                      <line x1={0} y1={900} x2={1920} y2={900} stroke="rgba(217,179,106,0.35)" strokeWidth={4} />
                      <Person t={t} x={760 + (t - S('325')) * 30} y={900} s={1.8} color={MAN} walk={0.7} reach={0.3} />
                      {[0, 1].map((i) => <rect key={i} x={790 + (t - S('325')) * 30 + i * 30} y={720} width={60} height={80} rx={8} fill="rgba(217,179,106,0.55)" stroke={C.goldHi} strokeWidth={3} />)}
                      <Person t={t} x={1100 + (t - S('325')) * 30} y={900} s={1.8} color={WOMAN} female walk={0.7} reach={0.3 * hand} ph={1} />
                      <rect x={980 + (t - S('325')) * 30 + 140 * hand} y={720} width={60} height={80} rx={8} fill="rgba(255,122,46,0.6)" stroke={C.key} strokeWidth={3} style={{filter: `drop-shadow(0 0 ${14 * hand}px ${C.key})`}} />
                    </g>
                    {/* 2：隣の席 */}
                    <g transform="translate(1920,0)">
                      <rect x={640} y={760} width={640} height={30} rx={8} fill="rgba(217,179,106,0.5)" />
                      <rect x={660} y={790} width={20} height={110} fill="rgba(217,179,106,0.35)" />
                      <rect x={1240} y={790} width={20} height={110} fill="rgba(217,179,106,0.35)" />
                      <Person t={t} x={780} y={820} s={1.6} color={MAN} sit={1} reach={0.6} />
                      <ellipse cx={1050} cy={760} rx={110} ry={16} fill={C.key} opacity={0.45 * (1 - sit) * (0.6 + 0.4 * Math.sin(t * 5))} />
                      <Person t={t} x={1500 - 450 * sit} y={900 - 80 * sit} s={1.6} color={WOMAN} female dir={-1} walk={sit > 0 && sit < 1 ? 1 : 0} sit={sit} ph={1} />
                    </g>
                    {/* 3：見せたい景色 */}
                    <g transform="translate(3840,0)">
                      <rect x={900} y={140} width={800} height={560} rx={10} fill="rgba(10,16,40,0.9)" stroke="rgba(243,236,224,0.6)" strokeWidth={5} />
                      <rect x={904} y={460} width={792} height={236} fill="rgba(255,122,46,0.12)" />
                      {cityLights.map((c, i) => <circle key={i} cx={920 + c.x} cy={c.y + 200} r={c.s} fill={c.c} opacity={0.5 + 0.5 * Math.sin(t * 2 + c.ph)} />)}
                      <line x1={1300} y1={140} x2={1300} y2={700} stroke="rgba(243,236,224,0.6)" strokeWidth={4} />
                      <Person t={t} x={1150} y={900} s={1.6} color={MAN} dir={-1} beckon={1 - come * 0.8} />
                      <Person t={t} x={300 + 700 * come} y={900} s={1.6} color={WOMAN} female walk={come > 0 && come < 1 ? 1 : 0} ph={1} />
                    </g>
                  </svg>
                  <Label o={P('325', 0.2)} x={960} y={170} text="買い物袋を1つだけ、持ってもらう" size={44} color={C.goldHi} />
                  <Thought x={1920 + 760} y={480} p={P('326', 0.2)} text="ここ座って" size={44} tail="b" />
                  <Label o={P('326', 0.2)} x={1920 + 960} y={150} text="隣の席を示す" size={44} color={C.goldHi} />
                  <Thought x={3840 + 1150} y={500} p={P('327', 0.1)} text="ちょっとこっち来て" size={40} tail="b" />
                  <Label o={P('327', 0.2)} x={3840 + 1300} y={60} text="見せたい景色の前に呼ぶ" size={42} color={C.goldHi} />
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* ===== 328〜330：数秒の小さな指示。応えるたび、彼女は自分の体を動かして合わせている ===== */}
          <Shot t={t} w={win('328', '330', 0.3, 0.42)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const swp = ramp(t, S('328') + 0.3, E('328'));
              const steps = P('329', 0.2, E('329') - S('329') - 0.4), mv = P('329', -0.2, 0.8);
              const small = P('330', 0.1, 0.6);
              return (
                <>
                  <Svg>
                    {/* 小さなストップウォッチ */}
                    <g transform={`translate(${960 - 560 * mv},${470 - 50 * mv}) scale(${1.5 - 0.5 * mv})`} opacity={1 - 0.4 * mv}>
                      <circle r={150} fill="rgba(8,10,20,0.85)" stroke={C.goldHi} strokeWidth={6} />
                      <rect x={-20} y={-196} width={40} height={36} rx={6} fill={C.goldHi} />
                      <path d={`M0,0 L0,-130 A130,130 0 0 1 ${130 * Math.sin(swp * 0.5)},${-130 * Math.cos(swp * 0.5)} Z`} fill={C.key} opacity={0.5} />
                      <line x1={0} y1={0} x2={130 * Math.sin(swp * 0.5)} y2={-130 * Math.cos(swp * 0.5)} stroke={C.key} strokeWidth={6} />
                      <circle r={10} fill={C.goldHi} />
                    </g>
                    {/* 足あと：彼女の歩みが男の歩みに寄り添っていく */}
                    {Array.from({length: 8}, (_, i) => {
                      const p = cl(steps * 8 - i);
                      const x = 820 + i * 120;
                      return (
                        <g key={i} opacity={p}>
                          <ellipse cx={x} cy={540} rx={22} ry={11} fill={MAN} opacity={0.7} />
                          <ellipse cx={x + 20} cy={720 - (i / 7) * 160} rx={20} ry={10} fill={WOMAN} opacity={0.8} />
                        </g>
                      );
                    })}
                    {small > 0 && [0, 1, 2].map((i) => <rect key={i} x={1300 + i * 70} y={860 - i * 0} width={50} height={50} rx={6} fill={C.goldHi} opacity={small} />)}
                  </Svg>
                  <Label o={P('328', 0.2)} x={960 - 560 * mv} y={100} text="数秒で終わる、小さな指示" size={40} color={C.goldHi} />
                  <Label o={steps} x={1240} y={400} text="彼女の体が、あなたに合わせて動く" size={40} color={WOMAN} />
                  <Label o={small} x={1380} y={760} text="小さいから、断る理由がない" size={40} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 331〜332：小さな積み重ねが心地よさに。荷物を全部持つ男／1つだけ持たせる男 ===== */}
          <Shot t={t} w={win('331', '332', 0.3, 0.42)} enter="rise" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const cmp = P('332', 0.0, 0.6);
              return (
                <>
                  <Svg>
                    <g opacity={1 - cmp}>
                      {Array.from({length: 12}, (_, i) => {
                        const p = ramp(t, S('331') + 0.2 + i * 0.22, S('331') + 0.5 + i * 0.22);
                        const row = Math.floor(i / 4), col = i % 4;
                        return <rect key={i} x={760 + col * 104 + row * 52} y={800 - row * 90 - (1 - p) * 300} width={96} height={80} rx={10} fill={C.goldHi} opacity={p * 0.85} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />;
                      })}
                      <Person t={t} x={1500} y={900} s={1.7} color={WOMAN} female dir={-1} ph={1} />
                    </g>
                    <g opacity={cmp}>
                      <line x1={960} y1={140} x2={960} y2={940} stroke="rgba(243,236,224,0.25)" strokeWidth={3} strokeDasharray="12 10" />
                      <Person t={t} x={360} y={900} s={1.6} color={DARK} />
                      {[0, 1, 2, 3].map((i) => <rect key={i} x={380 + (i % 2) * 40} y={700 + Math.floor(i / 2) * 50} width={50} height={60} rx={6} fill="rgba(120,130,155,0.6)" />)}
                      <Person t={t} x={620} y={900} s={1.6} color={DARK} female dir={-1} ph={1} />
                      <rect x={1180} y={100} width={600} height={840} rx={10} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={0.7} />
                      <Person t={t} x={1340} y={900} s={1.6} color={MAN} />
                      <rect x={1370} y={710} width={50} height={60} rx={6} fill="rgba(217,179,106,0.7)" />
                      <Person t={t} x={1600} y={900} s={1.6} color={WOMAN} female dir={-1} ph={1} />
                      <rect x={1520} y={710} width={50} height={60} rx={6} fill={C.key} style={{filter: `drop-shadow(0 0 12px ${C.key})`}} />
                    </g>
                  </Svg>
                  <Thought x={1260} y={280} p={Q('331', 0.35) * (1 - cmp)} text="この人のペースにいるのが心地いい" size={36} tail="r" />
                  <Label o={cmp} x={490} y={200} text="荷物を全部持つ男" size={38} color={GRAY} />
                  <Label o={cmp} x={1480} y={200} text="1つだけ持たせる男" size={38} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 333〜336：左右分割。「どこに座りたい？」と聞く男／「ここ座って」と言う男 ===== */}
          <Shot t={t} w={win('333', '336', 0.3, 0.42)} enter="flip" exit="zoom" cam={[1.0, 1.04]}>
            {(() => {
              const both = P('335', 0.1, 0.6), res = P('336', 0.3, 0.6), res2 = Q('336', 0.55, 0.6);
              return (
                <>
                  <Svg>
                    <line x1={960} y1={80} x2={960} y2={960} stroke={C.gold} strokeWidth={3} opacity={0.6} />
                    {/* 左：判断を丸投げ */}
                    <Person t={t} x={330} y={900} s={1.6} color={MAN} droop={0.3} />
                    <Person t={t} x={690} y={900} s={1.6} color={WOMAN} female dir={-1} ph={1} droop={0.3 * res} />
                    {res > 0 && [0, 1, 2].map((i) => (
                      <g key={i} transform={`translate(${430 + 200 * res + i * 10},${560 - i * 16}) rotate(${-8 + i * 6})`} opacity={res}>
                        <rect x={-60} y={-40} width={120} height={80} rx={4} fill="rgba(243,236,224,0.9)" />
                      </g>
                    ))}
                    {/* 右：自分で決めて、小さな役割を渡す */}
                    <Person t={t} x={1260} y={900} s={1.6} color="#ffe2a8" reach={0.7} />
                    <Person t={t} x={1620} y={900} s={1.6} color={WOMAN} female dir={-1} ph={2} sit={0.3 * both} />
                    {res2 > 0 && <g transform={`translate(${1340 + 140 * res2},620)`} opacity={res2}><circle r={36} fill={C.key} style={{filter: `drop-shadow(0 0 16px ${C.key})`}} /><path d="M-14,0 L-4,12 L16,-12" stroke="#fff" strokeWidth={6} fill="none" /></g>}
                  </Svg>
                  <Thought x={450} y={330} p={P('334', 0.1)} text="どこに座りたい？" size={42} tail="b" />
                  <Thought x={1360} y={330} p={Q('334', 0.55)} text="ここ座って" size={46} tail="b" />
                  <Label o={P('333', 0.1) * (1 - both)} x={960} y={110} text="第2章のお伺いと比べると" size={42} color={C.goldHi} />
                  <Label o={both} x={960} y={110} text="どちらも、彼女に何かをしてもらっている" size={38} color={C.dim} />
                  <Label o={res} x={480} y={190} text="判断を丸投げ" size={46} color={GRAY} />
                  <Label o={res2} x={1440} y={190} text="自分で決めて、小さな役割を渡す" size={40} color={C.key} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 337〜終わり：第3章のしめの反応式 ===== */}
          <Shot t={t} w={[S('337') - 0.3, duration]} enter="zoom" exit="fade" cam={[1.0, 1.05]}>
            <Reaction t={t} a={S('337') - 0.1} rows={[
              [{s: '頼む男', k: 'out'}, {s: '≠', k: 'op'}, {s: 'わがままな男'}],
              [{s: '自分で決める'}, {s: '＋', k: 'op'}, {s: '彼女を巻き込む'}, {s: '→', k: 'op'}, {s: '頼む男', k: 'out'}],
            ]} />
            {/* 親切の流れが往復する（行って、返ってくる） */}
            <Svg style={{opacity: ramp(t, S('337') + 2.6, S('337') + 3.4)}}>
              <FlowPair id="f5" t={t} x1={720} x2={1200} y={860} s={0.55} fwd={0.7} back={0.7} lvM={0.6} lvW={0.6} labM="男" labW="彼女" />
            </Svg>
          </Shot>
        </AbsoluteFill>

        {/* 山場の光 */}
        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.4, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        <AbsoluteFill style={{transform: `translate(${shx * 0.5}px,${shy * 0.5}px)`}}>
          {TEL.map((x, i) => (
            <Telop8 key={i} t={t} x={x} />
          ))}
        </AbsoluteFill>

        <Subs t={t} subs={subs} telops={telops} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu8B: React.FC<Body8BProps> = (p) => {
  useFonts();
  return <Body8B {...p} />;
};
