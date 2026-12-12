// 恋と欲の化学 rikutsu-008「尽くす男より、頼む男」パートD（第6章「頼み方」の4ルールと具体フレーズ・結び・エンドカード）。
// 社長 2026-12-08「毎回動画制作に工夫を凝らして欲しい」「新しい技術ができるようになったのならそれを惜しみなく使って欲しい」。
// 文ごとの時間は episodes/rikutsu-008-favor-asking/video/partD_timeline.json。台本は 03_script_narration.txt（第6章・結び）。
// 007 と違う発想で作る：4つのルールを実験室の試薬瓶（1〜4の札）に見立て、ルールごとに1本ずつ光って前に出る。画面の隅に進み具合（1/4〜4/4）。
// 008 の工夫：①親切の「流れ」を液体で見せる（男と女のフラスコ2本とパイプ。ルール4で一方通行が往復に変わる）
//             ②経験則の言い切りは「叩きつける文字」（語ごとに上から落ち、画面が小さく揺れる）
//             ③結びの「4人の男の判定」（4つのシルエットに1人ずつ判定が下り、頼む男にだけ金の光と女性が寄り添う）
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。画面の数字は台本にあるものだけ（1〜4、5分・10分、1つ・1品・1杯・2つ）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body8DProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const PINK = '#ff7aa8';
const GREEN = '#7dffb0';
const BLUE = '#7fd8ff';
const MAN = '#cfd8ea';
const WOMAN = '#f3c9c2';
const GRAY = 'rgba(150,160,185,0.85)';
const AMBER = '#ffb347';

// ---------- 場面の入り方・出方とカメラ（007 と同じ作り） ----------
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
      {/* 字幕の安全域：絵と図を全体に少し縮めて上へ寄せ、下の字幕と重ならないようにする */}
      <AbsoluteFill style={{transform: `scale(${SAFE})`, transformOrigin: '50% 0%'}}>
        <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 小さな部品 ----------
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {children}
  </svg>
);

/** 全身の人（呼吸・首・まばたき。walk で歩く、talk で口元が動く、wave で腕を上げる） */
const Fig: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; walk?: number; ph?: number; o?: number; dir?: 1 | -1; lean?: number; droop?: number; talk?: number; wave?: number}> = ({
  t, x, y, s = 1, color, female, walk = 0, ph = 0, o = 1, dir = 1, lean = 0, droop = 0, talk = 0, wave = 0,
}) => {
  const a = Math.sin(t * 4.2 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4 * walk + Math.sin(t * 1.7 + ph) * 2.2;
  const nod = Math.sin(t * 0.9 + ph * 2) * 4 + droop * 18 + talk * Math.sin(t * 7 + ph) * 4;
  const blink = (t + ph) % 3.4 < 0.12 ? 0.1 : 1;
  const arm = wave > 0 ? -130 * wave + 20 * Math.sin(t * 7 + ph) * wave : -a * 18 + Math.sin(t * 1.3 + ph) * 3 + talk * Math.sin(t * 3 + ph) * 14;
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
          {talk > 0 && <ellipse cx={18} cy={-156} rx={4} ry={1 + 3 * Math.abs(Math.sin(t * 11 + ph)) * talk} fill="#1a1426" />}
        </g>
        <g transform={`rotate(${arm},0,-130)`}><rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} /></g>
      </g>
    </g>
  );
};

const heartD = (s: number) =>
  `M0,${s * 0.42} C${-s * 0.66},${s * 0.02} ${-s * 0.58},${-s * 0.56} 0,${-s * 0.2} C${s * 0.58},${-s * 0.56} ${s * 0.66},${s * 0.02} 0,${s * 0.42} Z`;

/** 枠付きの札（x は中心） */
const Tag: React.FC<{x: number; y: number; o: number; text: React.ReactNode; color?: string; size?: number; strike?: number; mark?: '✓' | '✕' | ''; font?: string}> = ({x, y, o, text, color = C.gold, size = 34, strike = 0, mark = '', font = SERIFB}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap'}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: font, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `2px solid ${color}`, borderRadius: 8, background: 'rgba(8,10,20,0.78)'}}>
        {mark && <span style={{color: mark === '✓' ? GREEN : C.crimsonHi, marginRight: 14}}>{mark}</span>}
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );

const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );

/** 吹き出し（x は中心） */
const Bubble: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; tail?: 'l' | 'r' | 'c' | 'none'; dim?: number; glow?: number}> = ({o, x, y, text, size = 44, color = C.gold, tail = 'c', dim = 0, glow = 0}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 16}px) scale(${0.85 + 0.15 * o})`, opacity: o * (1 - 0.6 * dim), whiteSpace: 'nowrap', textAlign: 'center', padding: '16px 32px',
      borderRadius: 22, background: 'rgba(10,14,28,0.92)', border: `2.5px solid ${color}`, fontFamily: SERIFB, fontSize: size, color: C.ink, lineHeight: 1.4, boxShadow: `0 0 ${26 + 40 * glow}px ${color}${glow > 0 ? '88' : '44'}`}}>
      {text}
      {tail !== 'none' && (
        <div style={{position: 'absolute', bottom: -14, left: tail === 'l' ? '22%' : tail === 'r' ? '78%' : '50%', width: 24, height: 24, marginLeft: -12, background: 'rgb(10,14,28)', borderRight: `2.5px solid ${color}`, borderBottom: `2.5px solid ${color}`, transform: 'rotate(45deg)'}} />
      )}
    </div>
  );
};

/** スマホ（x は中心、y は上端） */
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; title?: string; children?: React.ReactNode}> = ({x, y, w = 460, h = 800, o = 1, title, children}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '4px solid rgba(243,236,224,0.6)', background: 'linear-gradient(170deg, #141c34, #070a14)',
      boxShadow: '0 0 60px rgba(127,216,255,0.18)', overflow: 'hidden'}}>
      <div style={{width: 120, height: 22, borderRadius: 11, background: '#000', margin: '14px auto 0'}} />
      {title && <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 10, letterSpacing: 2, borderBottom: '1px solid rgba(243,236,224,0.15)', paddingBottom: 12}}>{title}</div>}
      <div style={{position: 'relative', padding: '22px 26px'}}>{children}</div>
    </div>
  );

/** LINE の吹き出し（l＝相手、r＝自分） */
const Msg: React.FC<{o: number; side: 'l' | 'r'; text: React.ReactNode; size?: number; read?: number; strike?: number; glow?: string; gray?: number}> = ({o, side, text, size = 32, read = 0, strike = 0, glow, gray = 0}) =>
  o <= 0 ? null : (
    <div style={{display: 'flex', justifyContent: side === 'l' ? 'flex-start' : 'flex-end', alignItems: 'flex-end', gap: 10, marginBottom: 18, opacity: o * (1 - 0.5 * gray), transform: `translateY(${(1 - o) * 14}px)`}}>
      {side === 'r' && read > 0 && <span style={{fontFamily: SANS, fontSize: 22, color: C.dim, opacity: read}}>既読</span>}
      <div style={{position: 'relative', maxWidth: '86%', padding: '16px 22px', borderRadius: 26, borderTopLeftRadius: side === 'l' ? 6 : 26, borderTopRightRadius: side === 'r' ? 6 : 26,
        background: side === 'l' ? 'rgba(243,236,224,0.93)' : 'rgba(125,255,176,0.9)', color: '#10131c', fontFamily: SANS, fontSize: size, lineHeight: 1.5, boxShadow: glow ? `0 0 30px ${glow}` : undefined}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 12, top: '50%', height: 5, width: `calc(${strike * 100}% - 24px)`, background: C.crimsonHi}} />}
      </div>
    </div>
  );

/** はんこ（斜めに押される） */
const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`}}>{text}</div>
  );

// ---------- 自作アイコン（中心 0,0・約 120px 角） ----------
type IcoK = 'wine' | 'pin' | 'film' | 'book' | 'dish' | 'bag' | 'chair' | 'cup' | 'hanger' | 'receipt' | 'cal' | 'lamp' | 'coin' | 'clock' | 'phone' | 'box' | 'talk';
const Ico: React.FC<{k: IcoK; c: string; t?: number; s?: number}> = ({k, c, t = 0, s = 1}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  let g: React.ReactNode = null;
  switch (k) {
    case 'wine':
      g = (<g {...st}><path d="M-30,-56 L30,-56 Q34,-6 0,8 Q-34,-6 -30,-56 Z" /><path d="M-26,-30 L26,-30 Q24,-2 0,6 Q-24,-2 -26,-30 Z" fill={C.crimson} stroke="none" /><path d="M0,8 L0,48 M-24,52 L24,52" /></g>);
      break;
    case 'pin':
      g = (<g {...st}><path d="M0,56 C-10,30 -40,6 -40,-20 A40,40 0 0 1 40,-20 C40,6 10,30 0,56 Z" /><circle cy={-20} r={14} fill={c} stroke="none" /></g>);
      break;
    case 'film':
      g = (<g {...st}><rect x={-52} y={-40} width={104} height={80} rx={8} /><path d="M-52,-20 L52,-20 M-52,20 L52,20" />{[-34, -12, 10, 32].map((x) => <rect key={x} x={x} y={-34} width={8} height={8} fill={c} stroke="none" />)}<path d="M-8,-8 L12,0 L-8,8 Z" fill={c} stroke="none" /></g>);
      break;
    case 'book':
      g = (<g {...st}><path d="M0,-34 Q-30,-50 -56,-40 L-56,40 Q-30,30 0,46 Q30,30 56,40 L56,-40 Q30,-50 0,-34 Z" /><path d="M0,-34 L0,46" /></g>);
      break;
    case 'dish':
      g = (<g {...st}><ellipse cx={0} cy={20} rx={60} ry={18} /><path d="M-44,14 Q0,-50 44,14" /><path d="M0,-28 L0,-38" /></g>);
      break;
    case 'bag':
      g = (<g {...st}><rect x={-46} y={-20} width={92} height={70} rx={10} /><path d="M-22,-20 Q-22,-56 0,-56 Q22,-56 22,-20" /></g>);
      break;
    case 'chair':
      g = (<g {...st}><path d="M-30,-56 L-30,10 L34,10 M-30,10 L-30,54 M34,10 L34,54 M-30,-6 L20,-6" /></g>);
      break;
    case 'cup':
      g = (<g {...st}><path d="M-44,-20 L36,-20 L28,40 L-36,40 Z" /><path d="M36,-6 Q60,-4 54,16 Q48,30 32,26" /><path d="M-20,-34 Q-12,-46 -20,-56 M4,-34 Q12,-46 4,-56" strokeWidth={5} /></g>);
      break;
    case 'hanger':
      g = (<g {...st}><path d="M0,-30 Q0,-52 16,-52 Q30,-50 26,-36 Q22,-28 0,-22 L-56,20 L56,20 Z" /><path d="M-40,20 L-40,52 L40,52 L40,20" strokeWidth={5} opacity={0.7} /></g>);
      break;
    case 'receipt':
      g = (<g {...st}><path d="M-36,-54 L36,-54 L36,54 L24,44 L12,54 L0,44 L-12,54 L-24,44 L-36,54 Z" /><path d="M-20,-30 L20,-30 M-20,-10 L20,-10 M-20,10 L8,10" strokeWidth={5} /></g>);
      break;
    case 'cal':
      g = (<g {...st}><rect x={-50} y={-40} width={100} height={92} rx={10} /><path d="M-50,-14 L50,-14 M-26,-54 L-26,-28 M26,-54 L26,-28" /><rect x={-30} y={4} width={22} height={18} fill={c} stroke="none" /><rect x={10} y={4} width={22} height={18} fill={c} stroke="none" opacity={0.5} /></g>);
      break;
    case 'lamp':
      g = (<g {...st}><path d="M-6,60 L-6,-30 Q-6,-50 14,-50 L30,-50" /><path d="M18,-50 L42,-50 L50,-34 L10,-34 Z" fill={c} /><circle cx={30} cy={-18} r={10} fill={C.goldHi} stroke="none" opacity={0.8} /></g>);
      break;
    case 'coin':
      g = (<g {...st}>{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={30 - i * 24} rx={46} ry={14} fill="rgba(8,10,20,0.9)" />)}<ellipse cx={0} cy={-18} rx={46} ry={14} fill={c} fillOpacity={0.35} /></g>);
      break;
    case 'clock':
      g = (<g {...st}><circle r={52} fill="rgba(8,10,20,0.6)" /><path d="M0,0 L0,-36" transform={`rotate(${t * 40})`} /><path d="M0,0 L24,0" transform={`rotate(${t * 6})`} /></g>);
      break;
    case 'phone':
      g = (<g {...st}><rect x={-32} y={-56} width={64} height={112} rx={12} /><path d="M-10,42 L10,42" /></g>);
      break;
    case 'box':
      g = (<g {...st}><path d="M-50,-20 L0,-44 L50,-20 L50,36 L0,58 L-50,36 Z" /><path d="M-50,-20 L0,4 L50,-20 M0,4 L0,58" /></g>);
      break;
    case 'talk':
      g = (<g {...st}><path d="M-52,-36 Q-52,-50 -38,-50 L38,-50 Q52,-50 52,-36 L52,10 Q52,24 38,24 L-6,24 L-30,46 L-26,24 L-38,24 Q-52,24 -52,10 Z" />{[-22, 0, 22].map((x) => <circle key={x} cx={x} cy={-14} r={5} fill={c} stroke="none" />)}</g>);
      break;
  }
  return <g transform={`scale(${s})`}>{g}</g>;
};

/** 札つきのカード（アイコン＋ことば。x は中心、y は上端） */
const Card: React.FC<{t: number; x: number; y: number; o: number; icon: IcoK; label: string; sub?: string; color?: string; ok?: number; glow?: number; w?: number; dim?: number; ph?: number}> = ({t, x, y, o, icon, label, sub, color = C.gold, ok = 0, glow = 0, w = 300, dim = 0, ph = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: sub ? 350 : 310, opacity: o * (1 - 0.6 * dim), transform: `translateY(${(1 - o) * 50 + Math.sin(t * 1.3 + ph) * 4}px) scale(${0.9 + 0.1 * o + 0.05 * glow})`,
      borderRadius: 18, background: 'linear-gradient(170deg, rgba(30,38,70,0.92), rgba(10,13,28,0.92))', border: `2px solid ${glow > 0 ? color : 'rgba(217,179,106,0.45)'}`, boxShadow: glow > 0 ? `0 0 ${50 * glow}px ${color}88` : '0 10px 30px rgba(0,0,0,0.5)'}}>
      <svg width={w} height={180} style={{position: 'absolute', top: 18, left: 0}}>
        <circle cx={w / 2} cy={90} r={78} fill={color} opacity={0.08 + 0.12 * glow} />
        <g transform={`translate(${w / 2},90)`}><Ico k={icon} c={color} t={t} /></g>
      </svg>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', fontFamily: SERIFB, fontSize: label.length > 7 ? 32 : 38, color: C.ink, whiteSpace: 'nowrap'}}>{label}</div>
      {sub && <div style={{position: 'absolute', top: 260, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontSize: 24, color: C.dim, whiteSpace: 'nowrap'}}>{sub}</div>}
      {ok > 0 && (
        <svg width={110} height={110} style={{position: 'absolute', right: -30, top: -30, opacity: cl(ok * 1.5), transform: `scale(${1 + 0.8 * (1 - ok)})`}}>
          <circle cx={55} cy={55} r={40} fill="rgba(8,10,20,0.85)" stroke={GREEN} strokeWidth={9} style={{filter: `drop-shadow(0 0 10px ${GREEN})`}} />
        </svg>
      )}
    </div>
  );

// ---------- 試薬瓶（ルール1〜4の見立て。x・y は瓶の底の中心） ----------
const BOTTLE_COL = [C.goldHi, C.crimsonHi, AMBER, PINK];
const Bottle: React.FC<{t: number; x: number; y: number; s?: number; no: number; glow?: number; o?: number; dim?: number}> = ({t, x, y, s = 1, no, glow = 0, o = 1, dim = 0}) => {
  const c = BOTTLE_COL[no - 1];
  const id = `bt${no}`;
  const body = 'M-70,-190 Q-70,-210 -50,-214 L-26,-226 L-26,-262 L26,-262 L26,-226 L50,-214 Q70,-210 70,-190 L70,-14 Q70,0 56,0 L-56,0 Q-70,0 -70,-14 Z';
  const level = -120 + Math.sin(t * 2 + no) * 3;
  return (
    <g transform={`translate(${x},${y + Math.sin(t * 1.4 + no) * 3}) scale(${s})`} opacity={o * (1 - 0.65 * dim)}>
      <defs>
        <clipPath id={id}><path d={body} /></clipPath>
        <linearGradient id={id + 'g'} x1="0" x2="1">
          <stop offset="0" stopColor={c} stopOpacity={0.45} />
          <stop offset="0.5" stopColor={c} />
          <stop offset="1" stopColor={c} stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={-100} rx={150} ry={170} fill={c} opacity={0.22 * glow} style={{filter: 'blur(30px)'}} />
      <ellipse cx={0} cy={6} rx={90 + 30 * glow} ry={12} fill={c} opacity={0.15 + 0.4 * glow} style={{filter: 'blur(10px)'}} />
      <g clipPath={`url(#${id})`}>
        <rect x={-80} y={-280} width={160} height={290} fill="rgba(10,14,28,0.45)" />
        <path d={`M-80,${level} Q-40,${level - 8 * Math.sin(t * 2.6 + no)} 0,${level} T80,${level} L80,10 L-80,10 Z`} fill={`url(#${id}g)`} opacity={0.55 + 0.45 * glow} style={{filter: glow > 0 ? `drop-shadow(0 0 ${14 * glow}px ${c})` : undefined}} />
        {[0, 1, 2, 3].map((k) => {
          const yy = -10 - ((t * (30 + k * 9) + k * 40) % 100);
          return <circle key={k} cx={-36 + k * 24} cy={yy} r={3 + (k % 2) * 2} fill="none" stroke="rgba(255,240,210,0.7)" strokeWidth={1.4} opacity={yy > level ? 1 : 0} />;
        })}
      </g>
      <path d={body} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
      <path d="M-54,-180 L-54,-40" stroke="rgba(255,255,255,0.35)" strokeWidth={8} strokeLinecap="round" />
      <rect x={-30} y={-290} width={60} height={34} rx={6} fill="#6b4a2a" stroke="#3a2614" strokeWidth={2} />
      {/* 番号の札 */}
      <rect x={-46} y={-176} width={92} height={70} rx={6} fill="#efe4cc" stroke={c} strokeWidth={3} />
      <text x={0} y={-124} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill="#2a1d10">{no}</text>
    </g>
  );
};

// ---------- 親切の流れ（男と女のフラスコ2本とパイプ。go＝男→女、back＝女→男） ----------
const FlowFlasks: React.FC<{t: number; lx: number; rx: number; y: number; go: number; back: number; fillL: number; fillR: number; id: string; heavyR?: number; labels?: number; glow?: number}> = ({t, lx, rx, y, go, back, fillL, fillR, id, heavyR = 0, labels = 1, glow = 0}) => {
  const fl = (cx: number) => `M${cx - 34},${y - 330} L${cx - 34},${y - 210} L${cx - 160},${y - 18} Q${cx - 168},${y} ${cx - 146},${y} L${cx + 146},${y} Q${cx + 168},${y} ${cx + 160},${y - 18} L${cx + 34},${y - 210} L${cx + 34},${y - 330} Z`;
  const lvl = (f: number) => y - 8 - f * 250;
  const goP = `M${lx - 12},${y - 330} L${lx - 12},${y - 420} Q${lx - 12},${y - 490} ${lx + 60},${y - 490} L${rx - 60},${y - 490} Q${rx + 12},${y - 490} ${rx + 12},${y - 420} L${rx + 12},${y - 340}`;
  const backP = `M${rx - 12},${y - 330} L${rx - 12},${y - 390} Q${rx - 12},${y - 430} ${rx - 60},${y - 430} L${lx + 60},${y - 430} Q${lx + 12},${y - 430} ${lx + 12},${y - 390} L${lx + 12},${y - 340}`;
  const side = (cx: number, f: number, k: string, col: string, wob: number) => (
    <g>
      <defs>
        <clipPath id={id + k}><path d={fl(cx)} /></clipPath>
        <linearGradient id={id + k + 'g'} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={C.goldHi} />
          <stop offset="1" stopColor="#7a4a10" />
        </linearGradient>
      </defs>
      <ellipse cx={cx} cy={y - 120} rx={240} ry={200} fill={col} opacity={0.06 + 0.18 * glow} style={{filter: 'blur(30px)'}} />
      <g clipPath={`url(#${id + k})`}>
        <rect x={cx - 180} y={y - 340} width={360} height={350} fill="rgba(10,14,28,0.4)" />
        <path d={`M${cx - 180},${lvl(f)} Q${cx - 90},${lvl(f) - 10 * Math.sin(t * 2.4 + wob)} ${cx},${lvl(f)} T${cx + 180},${lvl(f)} L${cx + 180},${y + 10} L${cx - 180},${y + 10} Z`} fill={`url(#${id + k}g)`} opacity={f > 0.01 ? 0.92 : 0} style={{filter: `drop-shadow(0 0 16px ${C.gold})`}} />
      </g>
      <path d={fl(cx)} fill="none" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
      <path d={`M${cx - 120},${y - 40} L${cx - 40},${y - 190}`} stroke="rgba(255,255,255,0.3)" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
  return (
    <Svg>
      {/* ガラスの管 */}
      <path d={goP} fill="none" stroke="rgba(255,245,230,0.22)" strokeWidth={26} strokeLinecap="round" />
      <path d={backP} fill="none" stroke="rgba(255,245,230,0.16)" strokeWidth={26} strokeLinecap="round" />
      {/* 流れる金の液体（向きで動く） */}
      <path d={goP} fill="none" stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-t * 160} opacity={go} style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
      <path d={backP} fill="none" stroke={PINK} strokeWidth={14} strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-t * 160} opacity={back} style={{filter: `drop-shadow(0 0 12px ${PINK})`}} />
      {/* 落ちるしずく */}
      {go > 0.05 && [0, 1, 2].map((k) => { const p = (t * 1.6 + k / 3) % 1; return <circle key={'g' + k} cx={rx + 12} cy={y - 340 + p * (340 - (y - lvl(fillR)) + 10)} r={7} fill={C.goldHi} opacity={go * (1 - p * 0.5)} />; })}
      {back > 0.05 && [0, 1, 2].map((k) => { const p = (t * 1.6 + k / 3 + 0.15) % 1; return <circle key={'b' + k} cx={lx + 12} cy={y - 340 + p * (340 - (y - lvl(fillL)) + 10)} r={7} fill={PINK} opacity={back * (1 - p * 0.5)} />; })}
      {side(lx, fillL, 'L', C.goldHi, 0)}
      <g transform={`translate(0,${heavyR * 14}) `}>{side(rx, fillR, 'R', heavyR > 0 ? C.crimsonHi : PINK, 2)}</g>
      {labels > 0 && (
        <g opacity={labels} fontFamily={SANS} fontSize={34} textAnchor="middle" letterSpacing={4}>
          <text x={lx} y={y + 60} fill={MAN}>あなた</text>
          <text x={rx} y={y + 60} fill={WOMAN}>彼女</text>
        </g>
      )}
    </Svg>
  );
};

// ---------- 章の扉（大きな章番号と、光の帯で題が開く。2行まで） ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; num: string; title: string[]; size?: number; color: string}> = ({t, a, b, no, num, title, size = 74, color}) => {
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

// ---------- 強調テロップ（型を変える。暗い帯・黒枠なし、要の語は赤〜オレンジ） ----------
type TType = 'serif' | 'stamp' | 'title' | 'chat';
const Telop2: React.FC<{t: number; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number}> = ({t, a, b, parts, type, size = 104}) => {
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

// ---------- 叩きつける文字（経験則の言い切り。語ごとに上から落ち、着地で画面が小さく揺れる） ----------
type SlamT = {id: string; a: number; b: number; rows: [string, boolean][][]; size?: number};
const SLAM_GAP = 0.3, SLAM_FALL = 0.2;
const slamLands = (x: SlamT) => {
  const out: number[] = [];
  let k = 0;
  x.rows.forEach((row) => row.forEach(() => out.push(x.a + 0.15 + SLAM_GAP * k++)));
  return out;
};
const Slam: React.FC<{t: number; x: SlamT}> = ({t, x}) => {
  const {a, b, rows, size = 110} = x;
  if (t < a || t > b) return null;
  const out = 1 - ramp(t, b - 0.3, b);
  const lands = slamLands(x);
  let k = 0;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out}}>
      <div style={{marginTop: -90, textAlign: 'center'}}>
        {rows.map((row, ri) => (
          <div key={ri} style={{whiteSpace: 'nowrap', lineHeight: 1.3}}>
            {row.map(([s, key], i) => {
              const land = lands[k++];
              const p = cl((t - (land - SLAM_FALL)) / SLAM_FALL);
              const sq = t > land ? Math.exp(-(t - land) * 9) : 0;
              return (
                <span key={i} style={{display: 'inline-block', fontFamily: SERIF, fontSize: key ? size * 1.12 : size, letterSpacing: 6, color: key ? C.key : C.ink, opacity: p > 0 ? 1 : 0,
                  transform: `translateY(${-(1 - p) * (1 - p) * 560}px) scale(${1 + 0.12 * sq},${1 - 0.16 * sq})`, transformOrigin: '50% 100%',
                  textShadow: key ? `0 0 ${34 + 40 * sq}px rgba(255,90,30,0.75)` : `0 0 ${26 + 30 * sq}px rgba(255,190,120,0.45)`}}>{s}</span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
export const Body8D: React.FC<Body8DProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  // エンドカードはチャンネル登録の案内（918）の声と同時に出す。918 がなければ end から
  const END_ID = lines.some((l) => l.id === '918') ? '918' : 'end';
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k; // 文の途中（割合）

  // ---- 強調テロップ（1分に2〜3回、型を続けて同じにしない） ----
  type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
  const TT: TTx[] = [
    {id: '603', a: S('603') + 0.2, b: E('603') + 0.7, parts: [['「', false], ['5分で終わる', true], ['小さな頼み」', false]], type: 'title', size: 100},
    {id: '610', a: S('610') + 0.1, b: E('610') + 0.8, parts: [['「', false], ['彼女の得意なこと', true], ['」で頼る', false]], type: 'serif', size: 104},
    {id: '622', a: S('622') + 0.1, b: E('622') + 0.7, parts: [['必ず「', false], ['結果と感想', true], ['」を返す', false]], type: 'stamp', size: 96},
    {id: '627', a: at('627', 0.35), b: E('627') + 0.6, parts: [['お礼は、', false], ['短く、まっすぐ', true]], type: 'chat', size: 96},
    {id: '632', a: S('632') - 0.1, b: E('632') + 1.2, parts: [['与えたら、', false], ['小さく頼む', true]], type: 'title', size: 116},
    {id: '912', a: at('912', 0.25), b: E('912') + 0.6, parts: [['好意を育てるのは、', false], ['小さな記憶の数', true]], type: 'serif', size: 92},
  ];
  const SL: SlamT[] = [
    {id: '617', a: S('617') + 0.15, b: S('617') + 3.3, rows: [[['候補を', false], ['絞るのは、', false], ['あなた', true]]], size: 120},
    {id: '639', a: at('639', 0.25), b: E('639') + 0.6, rows: [[['頼る男の前で、', false]], [['女性は', false], ['心の扉を', true], ['開く', true]]], size: 104},
  ];
  const winAll = [...TT.map((x) => ({a: x.a, b: x.b})), ...SL.map((x) => ({a: x.a, b: x.b}))];
  const dim = Math.max(0, ...winAll.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // 画面に語りと同じ言葉を大きく出している間は字幕を出さない
  const BIG: TelopWin[] = [
    {a: at('906', 0.05), b: E('906') + 0.3, text: '今日はありがとう。次は、〇〇さんが行ってみたいお店、1つ選んでもらえる？'},
    {a: S('917') - 0.1, b: E('917') + 0.4, text: '恋にも欲にも、理屈があります'},
  ];
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
    ...BIG,
  ];

  // ---- 揺れ：叩きつける文字の着地（小さく）と、山場（判定・扉が開く） ----
  const LANDS = SL.flatMap(slamLands);
  const BEATS = [S('605') + 0.9, at('639', 0.02), S('913') + 0.5, S('914') + 0.5, S('915') + 0.5, S('916') + 0.6];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.55 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.8 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const flash = Math.max(0, ...[...LANDS.filter((_, i) => i % 2 === 0), ...BEATS].map((b) => (t >= b ? Math.exp(-(t - b) * 9) : 0)));

  const tint = t < S('c9') - 0.5 ? AMBER : C.goldHi;

  const beads = useMemo(() => {
    const q = rng(812);
    return Array.from({length: 26}, (_, i) => ({x: (q() - 0.5) * 200, y: -20 - Math.floor(i / 6) * 40 - q() * 14, c: q() < 0.5 ? PINK : C.goldHi, d: i * 0.17 + q() * 0.1}));
  }, []);
  const pins = useMemo(() => {
    const q = rng(909);
    return Array.from({length: 6}, () => ({x: 40 + q() * 360, y: 60 + q() * 220, d: q() * 1.6}));
  }, []);

  // ---- 場面の時間 ----
  const g = {
    S1: win('601', '602', 0.4, 0.4),
    S2: win('603', '605', 0.3, 0.4),
    S3: win('606', '606', 0.35, 0.3),
    S4: win('607', '609', 0.35, 0.35),
    S5: win('610', '612', 0.35, 0.35),
    S6: win('613', '614', 0.35, 0.35),
    S7: win('615', '616', 0.35, 0.3),
    S8: win('617', '617', 0.3, 0.35),
    S9: win('618', '619', 0.3, 0.35),
    S10: win('620', '621', 0.3, 0.35),
    S11: win('622', '623', 0.35, 0.35),
    S12: win('624', '625', 0.35, 0.35),
    S13: win('626', '627', 0.35, 0.35),
    S14: win('628', '629', 0.3, 0.35),
    S15: win('630', '633', 0.3, 0.35),
    S16: win('634', '637', 0.3, 0.35),
    S17: win('638', '639', 0.3, 0.6),
    Z1: win('901', '903', 0.5, 0.35),
    Z2: win('904', '905', 0.3, 0.2),
    Z3: win('906', '907', 0.3, 0.4),
    Z4: win('908', '909', 0.3, 0.35),
    Z5: win('910', '910', 0.3, 0.35),
    Z6: win('911', '912', 0.3, 0.35),
    Z7: win('913', '916', 0.3, 0.3),
    Z8: win('917', '917', 0.3, 0.3),
  };
  const gEnd = [S(END_ID) - 0.3, duration] as const;

  // ルールの進み具合（画面右上）
  const ruleNo = t < S('610') - 0.3 ? 1 : t < S('622') - 0.3 ? 2 : t < S('628') - 0.3 ? 3 : 4;
  const progO = fadeWin(t, S('603') - 0.4, E('639') + 0.4, 0.4);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 900} warm={0.45 + 0.25 * Math.sin(t * 0.07)} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${50 + 20 * Math.sin(t * 0.05)}% 40%, ${tint}14 0%, transparent 70%)`}} />

          <ChapterCard t={t} a={0} b={E('c6') + 0.25} no="第6章" num="06" title={['明日から関係が変わる', '「頼み方」の4ルールと具体フレーズ']} size={70} color={AMBER} />
          <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title={['次の店は、彼女に選んでもらう']} size={84} color={C.goldHi} />

          {/* ===== 601〜602：実験室の棚に4本の試薬瓶（1〜4の札）。どれも次のデートや LINE でそのまま使える ===== */}
          <Shot t={t} w={g.S1} enter="rise" exit="zoom" cam={[1.0, 1.08, 0, 0, 10, -10]}>
            {(() => {
              const a = S('601'), b = S('602');
              const wave = (i: number) => fadeWin(t, at('602', 0.55) + i * 0.35, at('602', 0.55) + i * 0.35 + 0.9, 0.3);
              return (
                <>
                  <Svg>
                    <rect x={330} y={700} width={1260} height={22} rx={6} fill="#3a2a1c" stroke={C.gold} strokeOpacity={0.4} strokeWidth={2} />
                    <rect x={360} y={722} width={18} height={140} fill="#2a1e14" /><rect x={1542} y={722} width={18} height={140} fill="#2a1e14" />
                    {[0, 1, 2, 3].map((i) => {
                      const p = r(a + 0.2 + i * 0.3, 0.5);
                      return <Bottle key={i} t={t} x={540 + i * 280} y={700 - (1 - p) * 60} s={1.0} no={i + 1} o={p} glow={wave(i) + (i === 0 ? r(E('602') - 0.3, 0.4) : 0)} />;
                    })}
                  </Svg>
                  <Label o={r(a + 0.1, 0.4)} x={960} y={110} text="何を、どう頼めばいいのか" size={56} color={C.ink} />
                  <Tag x={620} y={800} o={r(b + 0.6, 0.4)} text={<><svg width={46} height={46} viewBox="-60 -60 120 120" style={{verticalAlign: 'middle', marginRight: 12}}><Ico k="wine" c={C.goldHi} /></svg>次のデート</>} color={C.goldHi} size={36} />
                  <Tag x={1300} y={800} o={r(b + 1.1, 0.4)} text={<><svg width={46} height={46} viewBox="-60 -60 120 120" style={{verticalAlign: 'middle', marginRight: 12}}><Ico k="phone" c={GREEN} /></svg>LINE</>} color={GREEN} size={36} />
                  <Label o={r(b + 1.8, 0.4)} x={960} y={200} text={<>そのまま使える、<span style={{color: C.goldHi}}>実践のルール4つ</span></>} size={44} color={C.ink} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 603〜605：ルール1の瓶が前へ。重い頼み（引っ越し・長時間の相談）は NG ===== */}
          <Shot t={t} w={g.S2} enter="zoom" exit="whipL" cam={[1.02, 1.08, 0, -20]}>
            {(() => {
              const b = S('604'), c = S('605');
              const fall = ramp(t, b + 0.6, b + 1.3);
              const land = t > b + 1.3 ? Math.exp(-(t - b - 1.3) * 6) : 0;
              return (
                <>
                  <Svg>
                    <Bottle t={t} x={360} y={840} s={1.45} no={1} glow={0.6 + 0.4 * Math.sin(t * 3)} />
                    <g opacity={r(b, 0.5)}>
                      <Fig t={t} x={940} y={900} s={1.5} color={MAN} lean={0.2 * fall} />
                      <Fig t={t} x={1480} y={900 + 10 * fall} s={1.5} color={WOMAN} female dir={-1} droop={0.9 * fall} wave={0.55 * fall} ph={1} />
                      {/* 重い頼みの箱が落ちてくる */}
                      <g transform={`translate(${1440},${120 + 400 * fall + land * 10})`}>
                        <rect x={-150} y={-120} width={300} height={200} rx={10} fill="#3b2a20" stroke="#8a6a4a" strokeWidth={5} />
                        <path d="M-150,-40 L150,-40 M-40,-120 L-40,80" stroke="#8a6a4a" strokeWidth={4} />
                        <text x={0} y={30} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink}>重い頼み</text>
                      </g>
                      {Array.from({length: 8}, (_, i) => <circle key={i} cx={1440 + Math.cos(i) * (80 + 120 * (1 - land))} cy={560 + Math.sin(i * 1.7) * 30} r={6} fill="#8a6a4a" opacity={land} />)}
                    </g>
                  </Svg>
                  <Label o={r(S('603') - 0.2, 0.4)} x={360} y={160} text="ルール1" size={40} color={C.goldHi} font={SANS} />
                  <Label o={r(b + 1.4, 0.4)} x={940} y={470} text={<span style={{color: C.crimsonHi}}>ただの図々しい男</span>} size={40} font={SERIFB} />
                  <Tag x={1180} y={130} o={r(c, 0.4)} text="引っ越しの手伝い" color={GRAY} size={36} strike={r(c + 0.9, 0.4)} />
                  <Tag x={1180} y={240} o={r(c + 0.5, 0.4)} text="長時間の相談" color={GRAY} size={36} strike={r(c + 1.2, 0.4)} />
                  <Stamp x={1560} y={330} p={r(c + 1.6, 0.3)} text="NG" size={84} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 606：時計の針が 5分、10分と進む（彼女がやり遂げられる大きさ） ===== */}
          <Shot t={t} w={g.S3} enter="iris" exit="blur" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('606');
              const p5 = ramp(t, a + 0.4, at('606', 0.45)), p10 = ramp(t, at('606', 0.55), at('606', 0.9));
              const ang = 30 * p5 + 30 * p10;
              const R = 230, cx = 720, cy = 470;
              const rad = ((ang - 90) * Math.PI) / 180;
              const arc = ang > 0.1 ? `M${cx},${cy} L${cx},${cy - R} A${R},${R} 0 0 1 ${cx + R * Math.cos(rad)},${cy + R * Math.sin(rad)} Z` : '';
              const n5 = Math.round(5 * p5);
              return (
                <>
                  <Svg>
                    <circle cx={cx} cy={cy} r={R + 30} fill={C.gold} opacity={0.08} style={{filter: 'blur(20px)'}} />
                    <circle cx={cx} cy={cy} r={R} fill="rgba(8,10,20,0.8)" stroke="rgba(255,245,230,0.7)" strokeWidth={6} />
                    {arc && <path d={arc} fill={p10 > 0 ? AMBER : C.goldHi} opacity={0.55} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />}
                    {Array.from({length: 12}, (_, i) => {
                      const q = ((i * 30 - 90) * Math.PI) / 180;
                      return <line key={i} x1={cx + Math.cos(q) * (R - 30)} y1={cy + Math.sin(q) * (R - 30)} x2={cx + Math.cos(q) * (R - 8)} y2={cy + Math.sin(q) * (R - 8)} stroke="rgba(255,245,230,0.75)" strokeWidth={i % 3 ? 4 : 8} />;
                    })}
                    <line x1={cx} y1={cy} x2={cx + Math.cos(rad) * (R - 40)} y2={cy + Math.sin(rad) * (R - 40)} stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" />
                    <line x1={cx} y1={cy} x2={cx} y2={cy - 120} stroke="rgba(255,245,230,0.8)" strokeWidth={12} strokeLinecap="round" />
                    <circle cx={cx} cy={cy} r={16} fill={C.goldHi} />
                    <Fig t={t} x={1420} y={880} s={1.6} color={WOMAN} female wave={0.5 * r(a + 0.8, 0.6)} ph={2} />
                    <g transform={`translate(1540,${520 + Math.sin(t * 2) * 8})`} opacity={r(a + 0.8, 0.5)}><Ico k="bag" c={C.goldHi} s={0.8} /></g>
                  </Svg>
                  <div style={{position: 'absolute', left: cx - 300, width: 600, top: cy + R + 30, textAlign: 'center', fontFamily: SERIF, fontSize: 80, color: C.goldHi, textShadow: `0 0 24px ${C.gold}`}}>
                    {n5}<span style={{fontSize: 44}}>分</span>
                    <span style={{opacity: p10 > 0 ? 1 : 0, color: AMBER}}>
                      <span style={{fontSize: 44, color: C.ink}}> か </span>
                      {Math.round(5 + 5 * p10)}<span style={{fontSize: 44}}>分</span>
                    </span>
                  </div>
                  <Label o={r(a + 1.0, 0.4)} x={1420} y={220} text={<>彼女が<span style={{color: C.goldHi}}>やり遂げられる</span>大きさ</>} size={44} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 607〜609：軽い頼み5つに ○。軽いほうが、気負わず応えてくれる ===== */}
          <Shot t={t} w={g.S4} enter="whipL" exit="zoomOut" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const items: {icon: IcoK; label: string; t0: number}[] = [
                {icon: 'pin', label: '店を1つ選ぶ', t0: at('607', 0.02)},
                {icon: 'film', label: '映画や本を1つ', t0: at('607', 0.36)},
                {icon: 'dish', label: '料理を1品', t0: at('607', 0.7)},
                {icon: 'bag', label: '荷物を1つ', t0: at('608', 0.02)},
                {icon: 'chair', label: '「ここ座って」', t0: at('608', 0.3)},
              ];
              const c = S('609');
              const light = r(c, 0.6);
              return (
                <>
                  {items.map((it, i) => (
                    <Card key={i} t={t} x={260 + i * 350} y={180} o={r(it.t0, 0.45)} icon={it.icon} label={it.label} color={C.goldHi} ok={r(it.t0 + 0.5, 0.35)} glow={light * 0.6} ph={i} />
                  ))}
                  <Svg>
                    <g opacity={r(c - 0.2, 0.5)}>
                      <Fig t={t} x={760} y={930} s={1.35} color={MAN} ph={1} />
                      <Fig t={t} x={1160} y={930} s={1.35} color={WOMAN} female dir={-1} wave={0.5} ph={2} />
                      {Array.from({length: 4}, (_, i) => {
                        const ph = (t * 0.45 + i / 4) % 1;
                        return <path key={i} d={heartD(36)} transform={`translate(${1170 + (i - 1.5) * 30},${640 - ph * 160})`} fill={PINK} opacity={Math.sin(ph * Math.PI) * light} />;
                      })}
                    </g>
                  </Svg>
                  <Label o={r(c + 0.5, 0.4)} x={1500} y={640} text={<>気負わず<br /><span style={{color: C.goldHi}}>応えてくれる</span></>} size={44} font={SERIFB} />
                  <Label o={r(at('608', 0.75), 0.4)} x={420} y={640} text={<>それだけで<br /><span style={{color: GREEN}}>十分</span></>} size={44} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 610〜612：ルール2の瓶。ワイン・お店・服選び → 「私を認めてくれた」 ===== */}
          <Shot t={t} w={g.S5} enter="punch" exit="whipL" cam={[1.0, 1.06, 10, -10]}>
            {(() => {
              const b = S('611'), c = S('612');
              const items: {icon: IcoK; label: string; sub: string; t0: number}[] = [
                {icon: 'wine', label: 'ワイン', sub: 'ワインに詳しい', t0: at('611', 0.02)},
                {icon: 'cup', label: 'お店', sub: 'カフェ巡りが好き', t0: at('611', 0.36)},
                {icon: 'hanger', label: '服選び', sub: 'ファッションに詳しい', t0: at('611', 0.68)},
              ];
              const proud = r(at('612', 0.55), 0.6);
              return (
                <>
                  <Svg>
                    <Bottle t={t} x={300} y={820} s={1.3} no={2} glow={0.6 + 0.4 * Math.sin(t * 3)} />
                    <g opacity={r(c - 0.2, 0.5)}>
                      <Fig t={t} x={1220} y={940} s={1.35} color={WOMAN} female ph={1} lean={-0.15 * proud} />
                      {Array.from({length: 8}, (_, i) => {
                        const q = (i / 8) * Math.PI * 2 + t * 0.6;
                        return <path key={i} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" transform={`translate(${1220 + Math.cos(q) * 120},${700 + Math.sin(q) * 50})`} fill={C.goldHi} opacity={proud * (0.5 + 0.5 * Math.sin(t * 5 + i))} />;
                      })}
                    </g>
                  </Svg>
                  <Label o={r(S('610') - 0.2, 0.4)} x={300} y={160} text="ルール2" size={40} color={C.crimsonHi} font={SANS} />
                  {items.map((it, i) => (
                    <Card key={i} t={t} x={860 + i * 360} y={150} o={r(it.t0, 0.45)} icon={it.icon} label={it.label} sub={it.sub} color={[C.crimsonHi, AMBER, PINK][i]} glow={r(it.t0 + 0.2, 0.4) * (1 - 0.6 * r(c, 0.4))} ph={i} />
                  ))}
                  <Bubble o={proud} x={1220} y={560} text="私を、認めてくれた" size={40} color={PINK} glow={proud} />
                  <Label o={r(c + 0.2, 0.4)} x={330} y={250} text={<>相手が<span style={{color: C.goldHi}}>自信を持っている</span><br />分野で</>} size={38} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 613〜614：食事の席。「今日の料理に合う1杯、選んでもらえませんか」→ 彼女が選んだグラスに金がそそがれる ===== */}
          <Shot t={t} w={g.S6} enter="whipL" exit="iris" cam={[1.0, 1.07, 0, 0, 10, -10]}>
            {(() => {
              const b = S('614');
              const pick = r(at('614', 0.7), 0.8);
              return (
                <>
                  <Svg>
                    <ellipse cx={960} cy={760} rx={620} ry={90} fill="#2a2030" />
                    <rect x={340} y={760} width={1240} height={18} fill="#1c1622" />
                    <ellipse cx={960} cy={400} rx={500} ry={300} fill={C.gold} opacity={0.05} style={{filter: 'blur(40px)'}} />
                    {/* ワインリスト（彼女の前） */}
                    <g transform={`translate(1150,${640 - 20 * pick}) rotate(${-8 + 8 * pick})`} opacity={r(b + 1.0, 0.5)}>
                      <rect x={-70} y={-90} width={140} height={110} rx={6} fill="#efe4cc" />
                      {[0, 1, 2, 3].map((i) => <rect key={i} x={-50} y={-72 + i * 24} width={i === 2 ? 70 : 100} height={8} rx={4} fill={i === 2 && pick > 0.3 ? C.crimson : '#9a8a70'} />)}
                    </g>
                    {/* グラス */}
                    <g transform="translate(860,630)">
                      <path d="M-40,-110 L40,-110 Q36,-20 0,0 Q-36,-20 -40,-110 Z" fill="rgba(255,200,140,0.12)" stroke="rgba(255,245,230,0.8)" strokeWidth={3} />
                      <path d={`M-34,${-10 - 80 * pick} L34,${-10 - 80 * pick} Q30,-14 0,-2 Q-30,-14 -34,${-10 - 80 * pick} Z`} fill={C.crimson} opacity={pick > 0.02 ? 0.9 : 0} style={{filter: `drop-shadow(0 0 ${14 * pick}px ${C.crimsonHi})`}} />
                      <line x1={0} y1={0} x2={0} y2={100} stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                      <line x1={-28} y1={102} x2={28} y2={102} stroke="rgba(255,245,230,0.8)" strokeWidth={4} />
                    </g>
                    <Fig t={t} x={480} y={900} s={1.7} color={MAN} talk={fadeWin(t, b, E('614'), 0.2)} />
                    <Fig t={t} x={1440} y={900} s={1.6} color={WOMAN} female dir={-1} ph={1.2} lean={0.25 * r(b + 0.8, 0.6)} wave={0.45 * pick} />
                  </Svg>
                  <Tag x={960} y={60} o={r(S('613'), 0.4)} text="食事の席で" color={C.goldHi} size={38} />
                  <Bubble o={r(b, 0.35)} x={820} y={180} size={40} color={C.goldHi} tail="l" text={<>「〇〇さん、お酒詳しいですよね。<br />今日の料理に合う1杯、選んでもらえませんか」</>} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 615〜616：LINE で次の約束。候補を2つ送り、彼女に選んでもらう ===== */}
          <Shot t={t} w={g.S7} enter="rise" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('615'), b = S('616');
              const msg = '和食とイタリアン、2つ候補があるんだけど、〇〇さんはどっちの気分？選んでくれたほう予約するよ';
              const chars = Array.from(msg);
              const n = Math.floor(chars.length * cl((t - b - 0.1) / Math.max(1, E('616') - b - 0.8)));
              const caret = Math.floor(t * 2) % 2 === 0;
              const chip = (i: number) => r(at('616', 0.05 + i * 0.12), 0.4);
              return (
                <>
                  <Phone x={960} y={60} w={720} h={800} title="彼女">
                    <div style={{fontFamily: SANS, fontSize: 24, color: C.dim, textAlign: 'center', marginBottom: 20, opacity: r(a, 0.3)}}>次の約束</div>
                    <Msg o={r(a + 0.3, 0.3)} side="l" text="今日はごちそうさまでした！" size={30} />
                    {t > b - 0.2 && <Msg o={r(b - 0.2, 0.3)} side="r" size={32} read={r(E('616') - 0.2, 0.3)} glow={n >= chars.length ? 'rgba(125,255,176,0.6)' : undefined}
                      text={<>{chars.slice(0, n).join('')}<span style={{opacity: caret && n < chars.length ? 1 : 0}}>｜</span></>} />}
                  </Phone>
                  <Svg>
                    {[0, 1].map((i) => (
                      <g key={i} transform={`translate(${i ? 1560 : 360},${380 + Math.sin(t * 1.6 + i) * 10})`} opacity={chip(i)}>
                        <circle r={110} fill={i ? C.crimson : C.gold} opacity={0.14} />
                        <Ico k={i ? 'wine' : 'dish'} c={i ? C.crimsonHi : C.goldHi} s={1.3} />
                      </g>
                    ))}
                  </Svg>
                  <Label o={chip(0)} x={360} y={540} text="和食" size={52} color={C.goldHi} />
                  <Label o={chip(1)} x={1560} y={540} text="イタリアン" size={52} color={C.crimsonHi} />
                  <Label o={r(a, 0.4) * (1 - r(b + 0.4, 0.3))} x={960} y={900} text="LINEで次の約束をするとき" size={40} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 617：候補を2つに絞るのは、あなた。最後の一手だけ、彼女が選ぶ（2枚のカード） ===== */}
          <Shot t={t} w={g.S8} enter="zoom" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const fan = r(S('617') + 0.3, 0.8);
              const pick = r(at('617', 0.72), 0.7);
              const card = (i: number) => {
                const chosen = i === 1;
                const x0 = 720 + i * 220, y0 = 430;
                const x = chosen ? x0 + (1260 - x0) * pick : x0;
                const y = chosen ? y0 - 60 * Math.sin(pick * Math.PI) : y0;
                const rot = (i ? 8 : -8) * fan * (chosen ? 1 - pick : 1);
                const col = i ? C.crimsonHi : C.goldHi;
                return (
                  <div key={i} style={{position: 'absolute', left: x - 100, top: y - 130, width: 200, height: 260, borderRadius: 16, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * fan + (chosen ? 0.12 * pick : 0)})`, opacity: fan * (chosen ? 1 : 1 - 0.55 * pick),
                    background: 'linear-gradient(170deg, rgba(30,38,70,0.95), rgba(10,13,28,0.95))', border: `3px solid ${col}`, boxShadow: chosen ? `0 0 ${50 * pick}px ${col}` : '0 10px 30px rgba(0,0,0,0.5)'}}>
                    <svg width={200} height={150} style={{position: 'absolute', top: 14}}><g transform="translate(100,75)"><Ico k={i ? 'wine' : 'dish'} c={col} /></g></svg>
                    <div style={{position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center', fontFamily: SERIFB, fontSize: i ? 32 : 40, color: C.ink}}>{i ? 'イタリアン' : '和食'}</div>
                  </div>
                );
              };
              return (
                <>
                  <Svg>
                    <Fig t={t} x={480} y={900} s={1.6} color={MAN} wave={0.5 * fan} />
                    <Fig t={t} x={1560} y={900} s={1.55} color={WOMAN} female dir={-1} ph={1} wave={0.6 * r(at('617', 0.65), 0.4)} />
                  </Svg>
                  {[0, 1].map(card)}
                  <Tag x={960} y={70} o={r(S('617') + 3.1, 0.35) * (1 - r(at('617', 0.68), 0.3))} text="「どこでもいいよ」と丸投げ" color={GRAY} size={36} mark="✕" strike={r(S('617') + 3.5, 0.4)} />
                  <Label o={r(S('617') + 3.2, 0.4)} x={220} y={640} text={<>2つに絞る<br /><span style={{color: C.goldHi}}>＝ あなた</span></>} size={36} font={SERIFB} />
                  <Label o={r(at('617', 0.78), 0.4)} x={1790} y={640} text={<>最後の一手<br /><span style={{color: PINK}}>＝ 彼女</span></>} size={36} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 618〜619：デートの帰り際。街灯と店の灯り。「次はぜひ、〇〇さんのおすすめに」 ===== */}
          <Shot t={t} w={g.S9} enter="whipL" exit="blur" cam={[1.0, 1.08, 20, -20]}>
            {(() => {
              const b = S('619');
              const warm = r(at('619', 0.7), 0.8);
              return (
                <>
                  <Svg>
                    <circle cx={1650} cy={150} r={60} fill="#efe4cc" opacity={0.25} style={{filter: 'blur(4px)'}} />
                    {/* 店の扉 */}
                    <g transform="translate(1640,900)">
                      <rect x={-130} y={-420} width={260} height={420} fill="#20182a" stroke={C.gold} strokeWidth={4} />
                      <rect x={-100} y={-390} width={200} height={360} fill={AMBER} opacity={0.35 + 0.1 * Math.sin(t * 2)} style={{filter: 'blur(4px)'}} />
                      <ellipse cx={0} cy={0} rx={260} ry={30} fill={AMBER} opacity={0.25} style={{filter: 'blur(14px)'}} />
                    </g>
                    {/* 街灯 */}
                    <g transform="translate(250,900)">
                      <rect x={-8} y={-560} width={16} height={560} fill="#3a3550" />
                      <path d="M-8,-560 Q-8,-600 40,-600 L80,-600" stroke="#3a3550" strokeWidth={14} fill="none" />
                      <ellipse cx={80} cy={-580} rx={30} ry={14} fill={C.goldHi} />
                      <path d={`M80,-570 L-40,0 L200,0 Z`} fill={C.goldHi} opacity={0.08 + 0.03 * Math.sin(t * 3)} />
                    </g>
                    <rect x={0} y={900} width={1920} height={6} fill="rgba(255,245,230,0.25)" />
                    <Fig t={t} x={760} y={900} s={1.6} color={MAN} talk={fadeWin(t, b, E('619'), 0.2)} />
                    <Fig t={t} x={1140} y={900} s={1.55} color={WOMAN} female dir={-1} ph={1} lean={0.2 * warm} />
                    <path d={heartD(70)} transform={`translate(1150,${560 - 20 * warm}) scale(${1 + 0.08 * Math.sin(t * 5)})`} fill={PINK} opacity={warm} style={{filter: `drop-shadow(0 0 16px ${PINK})`}} />
                  </Svg>
                  <Tag x={960} y={60} o={r(S('618'), 0.4)} text="デートの帰り際" color={AMBER} size={38} />
                  <Bubble o={r(b, 0.35)} x={900} y={170} size={38} color={AMBER} tail="l" text={<>「〇〇さんの行きつけのお店、すごく気になります。<br />次はぜひ、〇〇さんのおすすめに連れて行ってもらえませんか」</>} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 620〜621：お金も時間もかからない → 彼女の頭の中で歯車が回り始める ===== */}
          <Shot t={t} w={g.S10} enter="drop" exit="zoomOut" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('620'), b = S('621');
              const p1 = 1 - r(b - 0.2, 0.4);
              const go = r(b + 0.2, 0.8);
              const gear = (cx: number, cy: number, R: number, sp: number, col: string) => (
                <g transform={`translate(${cx},${cy}) rotate(${t * sp})`}>
                  {Array.from({length: 8}, (_, i) => <rect key={i} x={-R * 0.16} y={-R - 16} width={R * 0.32} height={32} rx={4} fill={col} transform={`rotate(${i * 45})`} />)}
                  <circle r={R} fill={col} />
                  <circle r={R * 0.4} fill="#0b1122" />
                </g>
              );
              return (
                <>
                  <Svg>
                    <g opacity={p1}>
                      {[{k: 'coin' as IcoK, x: 680, l: 'お金'}, {k: 'clock' as IcoK, x: 1240, l: '時間'}].map((it, i) => (
                        <g key={i} transform={`translate(${it.x},420)`} opacity={r(a + i * 0.5, 0.4)}>
                          <circle r={150} fill="rgba(8,10,20,0.6)" stroke={GRAY} strokeWidth={3} />
                          <Ico k={it.k} c={C.goldHi} t={t} s={1.6} />
                          <path d="M-110,-110 L110,110" stroke={C.crimsonHi} strokeWidth={14} strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - r(a + 0.8 + i * 0.4, 0.4))} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
                          <text y={220} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={C.ink}>{it.l}</text>
                        </g>
                      ))}
                    </g>
                    <g opacity={go}>
                      <Fig t={t} x={960} y={940} s={1.7} color={WOMAN} female ph={1} lean={0.1 * Math.sin(t * 1.2)} />
                      {gear(900, 380, 70, 70 * go, C.gold)}
                      {gear(1010, 300, 48, -100 * go, C.goldHi)}
                      {gear(1060, 420, 40, 120 * go, AMBER)}
                      {(['wine', 'pin', 'film', 'dish'] as IcoK[]).map((k, i) => {
                        const q = t * 0.8 + (i * Math.PI) / 2;
                        return <g key={k} transform={`translate(${970 + Math.cos(q) * 330},${380 + Math.sin(q) * 130}) scale(0.7)`} opacity={go * 0.9}><Ico k={k} c={[C.crimsonHi, PINK, C.goldHi, AMBER][i]} /></g>;
                      })}
                    </g>
                  </Svg>
                  <Label o={r(a + 1.4, 0.4) * p1} x={960} y={760} text={<>どれも、<span style={{color: GREEN}}>かからない</span></>} size={48} font={SERIFB} />
                  <Label o={r(b + 0.8, 0.4)} x={960} y={90} text={<>彼女は、<span style={{color: C.goldHi}}>あなたのために</span>頭を使い始める</>} size={48} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 622〜623：ルール3の瓶。組み立て家具は「完成」して初めて価値になる ===== */}
          <Shot t={t} w={g.S11} enter="flip" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const b = S('623');
              const asm = r(b + 0.6, 2.2);
              const done = r(at('623', 0.7), 0.4);
              const plank = (i: number, x1: number, y1: number, w: number, h: number) => {
                const q = rng(30 + i)();
                const x0 = 1000 + q * 700, y0 = 820 - i * 18, rot0 = (q - 0.5) * 60;
                const k = cl(asm * 1.4 - i * 0.12);
                return <rect key={i} x={x0 + (x1 - x0) * k} y={y0 + (y1 - y0) * k} width={w} height={h} rx={4} fill={done > 0 ? '#c99a52' : '#8a6a4a'} stroke="#3a2614" strokeWidth={2} transform={`rotate(${rot0 * (1 - k)},${x0 + (x1 - x0) * k + w / 2},${y0 + (y1 - y0) * k + h / 2})`} style={{filter: done > 0 ? `drop-shadow(0 0 ${20 * done}px ${C.gold})` : undefined}} />;
              };
              return (
                <>
                  <Svg>
                    <Bottle t={t} x={330} y={820} s={1.3} no={3} glow={0.6 + 0.4 * Math.sin(t * 3)} />
                    <g opacity={r(b, 0.4)}>
                      {plank(0, 1160, 340, 30, 420)}
                      {plank(1, 1530, 340, 30, 420)}
                      {plank(2, 1160, 340, 400, 28)}
                      {plank(3, 1160, 540, 400, 28)}
                      {plank(4, 1160, 735, 400, 28)}
                      <rect x={1160} y={820} width={400} height={18} rx={9} fill="rgba(255,245,230,0.15)" />
                      <rect x={1160} y={820} width={400 * asm} height={18} rx={9} fill={C.goldHi} />
                    </g>
                  </Svg>
                  <Label o={r(S('622') - 0.2, 0.4)} x={330} y={160} text="ルール3" size={40} color={AMBER} font={SANS} />
                  <Tag x={1300} y={190} o={r(b + 0.1, 0.4)} text="組み立て家具の実験" color={C.gold} size={34} />
                  <Stamp x={1360} y={460} p={done} text="完成" color={C.goldHi} size={76} rot={-8} />
                  <Label o={r(at('623', 0.8), 0.4)} x={1360} y={880} text={<>手間が<span style={{color: C.goldHi}}>価値</span>になる</>} size={40} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 624〜625：ワイン「さすがだね」／映画「昨日観たよ」（左右に分けて） ===== */}
          <Shot t={t} w={g.S12} enter="whipL" exit="zoom" cam={[1.0, 1.05, 0, 0, 10, -10]}>
            {(() => {
              const a = S('624'), b = S('625');
              const sip = r(a + 0.4, 0.8);
              return (
                <>
                  <Svg>
                    <rect x={958} y={110} width={4} height={780} fill="rgba(243,236,224,0.25)" />
                    <g transform={`translate(480,${640 + Math.sin(t * 1.5) * 6})`} opacity={r(a - 0.2, 0.4)}>
                      <ellipse cx={0} cy={-60} rx={200} ry={200} fill={C.crimson} opacity={0.12} style={{filter: 'blur(30px)'}} />
                      <path d="M-90,-230 L90,-230 Q84,-30 0,0 Q-84,-30 -90,-230 Z" fill="rgba(255,200,140,0.1)" stroke="rgba(255,245,230,0.85)" strokeWidth={4} />
                      <path d={`M-80,${-130 + 20 * sip} L80,${-130 + 20 * sip} Q72,-30 0,-6 Q-72,-30 -80,${-130 + 20 * sip} Z`} fill={C.crimson} style={{filter: `drop-shadow(0 0 18px ${C.crimsonHi})`}} />
                      <line x1={0} y1={0} x2={0} y2={170} stroke="rgba(255,245,230,0.85)" strokeWidth={6} />
                      <line x1={-60} y1={172} x2={60} y2={172} stroke="rgba(255,245,230,0.85)" strokeWidth={6} />
                      {Array.from({length: 6}, (_, i) => <path key={i} d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" transform={`translate(${Math.cos(i + t) * 140},${-160 + Math.sin(i * 2 + t) * 80})`} fill={C.goldHi} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />)}
                    </g>
                  </Svg>
                  <Bubble o={r(a + 0.6, 0.35)} x={480} y={140} size={40} color={C.crimsonHi} text="「これ本当においしい。さすがだね」" />
                  <Label o={r(a - 0.1, 0.4)} x={480} y={880} text="選んでもらったワイン" size={34} color={C.dim} font={SANS} />
                  <Phone x={1440} y={170} w={600} h={620} o={r(b - 0.3, 0.4)} title="彼女">
                    <svg width={548} height={130}><g transform="translate(274,62)"><Ico k="film" c={C.goldHi} s={1.1} /></g></svg>
                    <div style={{fontFamily: SANS, fontSize: 24, color: C.dim, textAlign: 'center', marginBottom: 20}}>教えてもらった映画</div>
                    <Msg o={r(b + 0.4, 0.3)} side="r" size={34} read={r(E('625') - 0.4, 0.3)} text="昨日観たよ。あのシーンがすごくよかった" />
                  </Phone>
                </>
              );
            })()}
          </Shot>

          {/* ===== 626〜627：彼女の「手間」が感想で「喜び」に変わる → お礼は長くせず、短く ===== */}
          <Shot t={t} w={g.S13} enter="rise" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('626'), b = S('627');
              const go = r(a + 0.4, 1.4), back = r(a + 1.8, 1.0), joy = r(a + 2.6, 0.6);
              const out = 1 - r(b - 0.3, 0.4);
              return (
                <>
                  <Svg>
                    <g opacity={out}>
                      <Fig t={t} x={520} y={900} s={1.6} color={MAN} />
                      <Fig t={t} x={1400} y={900} s={1.6} color={WOMAN} female dir={-1} ph={1} lean={0.15 * joy} />
                      {/* 手間（金のしずく）が男へ */}
                      <g transform={`translate(${1340 - 760 * go},${540 - Math.sin(go * Math.PI) * 120})`} opacity={go > 0 && go < 1 ? 1 : 0}>
                        <path d="M0,-30 C14,-8 22,6 22,16 A22,22 0 0 1 -22,16 C-22,6 -14,-8 0,-30 Z" fill={C.goldHi} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                      </g>
                      {/* 感想が彼女へ戻る */}
                      {back > 0 && back < 1 && <path d={`M600,560 Q960,${420} ${600 + 740 * back},${560 - Math.sin(back * Math.PI) * 60}`} fill="none" stroke={PINK} strokeWidth={8} strokeDasharray="20 14" strokeDashoffset={-t * 80} />}
                      <path d={heartD(110)} transform={`translate(1400,${600}) scale(${0.6 + 0.5 * joy + 0.05 * Math.sin(t * 5)})`} fill={PINK} opacity={joy} style={{filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(t * 4)}px ${PINK})`}} />
                    </g>
                  </Svg>
                  <Label o={r(a + 0.4, 0.4) * out} x={1400} y={300} text="彼女の手間" size={40} color={C.goldHi} font={SERIFB} />
                  <Label o={r(a + 1.9, 0.4) * out} x={960} y={330} text="結果と感想" size={40} color={PINK} font={SERIFB} />
                  <Label o={joy * out} x={1400} y={760} text={<span style={{color: PINK}}>喜びに変わる</span>} size={44} font={SERIFB} />
                  <Label o={r(a, 0.4) * out} x={960} y={90} text={<>頼みっぱなしに<span style={{color: C.crimsonHi}}>しない</span></>} size={50} font={SERIFB} />
                  {/* お礼の長さ */}
                  <div style={{position: 'absolute', left: 180, top: 160, width: 760, opacity: r(b - 0.1, 0.4)}}>
                    <Msg o={1} side="r" size={26} strike={r(b + 0.6, 0.4)} gray={r(b + 0.6, 0.4)} text="昨日は本当にありがとう！あのお店、雰囲気も料理も最高で、帰ってからもずっと思い出していて、改めてお礼を伝えたくて、それから…" />
                  </div>
                  <div style={{position: 'absolute', left: 1040, top: 220, width: 700, opacity: r(b + 0.3, 0.4)}}>
                    <Msg o={1} side="r" size={36} glow="rgba(125,255,176,0.6)" text="本当においしかった。ありがとう" />
                  </div>
                  <Label o={r(b + 0.6, 0.4)} x={560} y={520} text={<span style={{color: C.crimsonHi}}>✕ 長すぎるお礼</span>} size={38} font={SERIFB} />
                  <Label o={r(b + 0.9, 0.4)} x={1390} y={420} text={<span style={{color: GREEN}}>○ 短く、まっすぐ</span>} size={38} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 628〜629：ルール4の瓶。親切の流れ（フラスコ2本）：与えるのはやめない、一方通行を終わらせる ===== */}
          <Shot t={t} w={g.S14} enter="punch" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('628'), b = S('629');
              const show = r(a + 0.3, 0.6);
              const go = r(a + 0.6, 0.5);
              const fillR = 0.2 + 0.45 * ramp(t, a + 0.8, E('629') + 0.4);
              const fillL = 0.7 - 0.4 * ramp(t, a + 0.8, E('629') + 0.4);
              return (
                <>
                  <AbsoluteFill style={{opacity: show}}>
                    <FlowFlasks t={t} lx={780} rx={1460} y={860} go={go} back={0} fillL={fillL} fillR={fillR} id="ffA" />
                  </AbsoluteFill>
                  <Svg>
                    <Bottle t={t} x={300 + 0 * show} y={820 - 0 * show} s={1.35 - 0.25 * show} no={4} glow={0.6 + 0.4 * Math.sin(t * 3)} />
                  </Svg>
                  <Label o={r(a - 0.2, 0.4)} x={300} y={300 + 60 * show} text="ルール4" size={40} color={PINK} font={SANS} />
                  <Tag x={1050} y={130} o={r(a + 0.5, 0.4) * (1 - r(b - 0.3, 0.4))} text="尽くすのを、やめなくていい" color={GREEN} size={44} mark="✓" />
                  <Label o={r(b - 0.3, 0.5)} x={1050} y={110} text={<>大事なのは、<span style={{color: C.crimsonHi}}>一方通行</span>を終わらせること</>} size={46} font={SERIFB} />
                  <Tag x={1050} y={230} o={r(at('629', 0.5), 0.4)} text="一方通行" color={C.crimsonHi} size={34} strike={r(E('629') - 0.4, 0.4)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 630〜633：会計 → 2軒目の店選び、予約 → 次の店選び。流れが往復に変わる。反応式 ===== */}
          <Shot t={t} w={g.S15} enter="fade" exit="zoomOut" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('630'), b = S('631'), d = S('633');
              const pulse = (t0: number, d0 = 1.4) => fadeWin(t, t0, t0 + d0, 0.3);
              const go = Math.max(pulse(a + 0.2), pulse(b + 0.2), r(d, 0.6));
              const back = Math.max(pulse(at('630', 0.55)), pulse(at('631', 0.55)), r(d + 0.3, 0.6));
              const level = 0.45 + 0.05 * Math.sin(t * 1.5);
              const both = r(d + 0.3, 0.8);
              const eq = r(at('633', 0.6), 0.5);
              const pair = (i: number) => {
                const t0 = i ? b : a;
                const lo = fadeWin(t, t0 - 0.1, i ? b + 3.0 : b - 0.1, 0.3);
                const ro = fadeWin(t, at(i ? '631' : '630', 0.5), i ? E('631') + 0.4 : b - 0.1, 0.3);
                return (
                  <React.Fragment key={i}>
                    <Card t={t} x={300} y={330} o={lo} icon={i ? 'cal' : 'receipt'} label={i ? '今回の予約' : '会計'} sub="あなた" color={C.goldHi} glow={lo} />
                    <Card t={t} x={1620} y={330} o={ro} icon="pin" label={i ? '次の店' : '2軒目の店選び'} sub="彼女に任せる" color={PINK} glow={ro} />
                  </React.Fragment>
                );
              };
              return (
                <>
                  <AbsoluteFill style={{transform: `translateY(${-40 * eq}px) scale(${1 - 0.12 * eq})`, transformOrigin: '50% 60%'}}>
                    <FlowFlasks t={t} lx={700} rx={1220} y={880} go={go} back={back} fillL={level} fillR={level} id="ffB" glow={both} />
                    {t < d && [0, 1].map(pair)}
                    <Label o={both * (1 - eq)} x={960} y={230} text={<span style={{color: C.goldHi}}>往復</span>} size={56} />
                  </AbsoluteFill>
                  <Tag x={560} y={120} o={r(d, 0.4) * (1 - eq)} text="尽くす男と受け取る女" color={GRAY} size={34} strike={r(d + 0.6, 0.4)} />
                  <Tag x={1300} y={120} o={r(d + 1.0, 0.4) * (1 - eq)} text="一緒に時間を作る2人" color={C.goldHi} size={38} />
                  {/* 反応式 */}
                  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: eq, transform: `translateY(${(1 - eq) * -20}px)`}}>
                    <span style={{display: 'inline-block', padding: '18px 48px', borderRadius: 10, border: `2px solid ${C.gold}`, background: 'rgba(8,10,20,0.85)', fontFamily: SERIF, fontSize: 60, color: C.ink, letterSpacing: 4, boxShadow: '0 0 40px rgba(217,179,106,0.25)'}}>
                      与える <span style={{color: C.gold}}>＋</span> <span style={{color: PINK}}>小さく頼む</span> <span style={{color: C.goldHi}}>→</span> <span style={{color: C.key}}>往復</span>
                    </span>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 634〜637：もう1つの変化。彼女が自分の話をし始める（吹き出しが次々に） ===== */}
          <Shot t={t} w={g.S16} enter="iris" exit="whipL" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const a = S('634'), b = S('635'), c = S('636'), d = S('637');
              const talk = r(b, 0.4);
              return (
                <>
                  <Svg>
                    <ellipse cx={960} cy={780} rx={560} ry={80} fill="#2a2030" />
                    <g transform={`translate(960,${700 + Math.sin(t * 1.2) * 3})`}><Ico k="wine" c={C.crimsonHi} s={0.9} t={t} /></g>
                    <Fig t={t} x={560} y={920} s={1.6} color={MAN} lean={0.2 * talk} />
                    <Fig t={t} x={1380} y={920} s={1.6} color={WOMAN} female dir={-1} ph={1} talk={talk} />
                    {talk > 0 && Array.from({length: 5}, (_, i) => {
                      const ph = (t * 0.5 + i / 5) % 1;
                      return <g key={i} transform={`translate(${1300 - ph * 300 + (i % 2) * 40},${600 - ph * 200})`} opacity={Math.sin(ph * Math.PI) * talk * 0.6}><Ico k="talk" c={[PINK, C.goldHi, AMBER][i % 3]} s={0.45} /></g>;
                    })}
                  </Svg>
                  <Tag x={960} y={60} o={r(a + 0.2, 0.4) * (1 - r(b - 0.2, 0.3))} text="もう1つ、大きな変化" color={C.goldHi} size={40} />
                  <Label o={r(b, 0.4) * (1 - r(c - 0.3, 0.3))} x={960} y={110} text={<>彼女が、<span style={{color: PINK}}>自分の話</span>をし始める</>} size={52} font={SERIFB} />
                  <Bubble o={r(c, 0.35)} x={900} y={170 - 70 * r(d, 0.4)} size={40} color={PINK} tail="r" dim={0.3 * r(d, 0.4)} text="「このワイン、実は昔旅行先で飲んで好きになって」" />
                  <Bubble o={r(d, 0.35)} x={1050} y={260} size={42} color={AMBER} tail="r" text="「このお店、友達とよく行っててね」" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 638〜639：尽くす男の前では「ありがとう」だけ。頼る男の前では、心の扉が開く ===== */}
          <Shot t={t} w={g.S17} enter="flip" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('638'), b = S('639');
              const open = r(b + 0.1, 1.0);
              const door = (cx: number, o: number, col: string) => (
                <g transform={`translate(${cx},860)`}>
                  <rect x={-120} y={-440} width={240} height={440} fill="#05070e" stroke={GRAY} strokeWidth={4} />
                  {o > 0 && <path d="M-110,-430 L110,-430 L330,40 L-330,40 Z" fill={col} opacity={0.18 * o} style={{filter: 'blur(10px)'}} />}
                  <rect x={-110} y={-430} width={220} height={430} fill={col} opacity={0.6 * o} />
                  <g transform={`translate(-110,0) scale(${1 - 0.85 * o},1)`}>
                    <rect x={0} y={-430} width={220} height={430} fill="#2a2440" stroke={C.gold} strokeWidth={3} />
                    <circle cx={190} cy={-210} r={10} fill={C.gold} />
                  </g>
                </g>
              );
              return (
                <>
                  <Svg>
                    <rect x={958} y={100} width={4} height={800} fill="rgba(243,236,224,0.25)" />
                    {door(560, 0, GRAY)}
                    <Fig t={t} x={260} y={900} s={1.4} color={MAN} o={0.85} />
                    <Fig t={t} x={760} y={900} s={1.35} color={WOMAN} female dir={-1} ph={1} o={0.85} />
                    {door(1400, open, AMBER)}
                    <Fig t={t} x={1110} y={900} s={1.4} color={MAN} ph={2} />
                    <Fig t={t} x={1640} y={900} s={1.35} color={WOMAN} female dir={-1} ph={3} talk={open} />
                    {open > 0 && Array.from({length: 7}, (_, i) => {
                      const ph = (t * 0.45 + i / 7) % 1;
                      return <g key={i} transform={`translate(${1400 + (i - 3) * 60 + Math.sin(t + i) * 20},${520 - ph * 380})`} opacity={Math.sin(ph * Math.PI) * open}><Ico k="talk" c={[PINK, C.goldHi, AMBER, GREEN][i % 4]} s={0.5} /></g>;
                    })}
                  </Svg>
                  <Label o={r(a - 0.2, 0.4)} x={520} y={120} text="尽くす男の前" size={48} color={GRAY} />
                  <Label o={r(a + 1.0, 0.4)} x={1400} y={120} text="頼る男の前" size={48} color={AMBER} />
                  {[0, 1, 2].map((i) => (
                    <Bubble key={i} o={r(a + 0.4 + i * 0.5, 0.3)} x={560 + (i - 1) * 140} y={190 + i * 70} size={30} color={GRAY} tail="none" text="ありがとう" />
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 901〜903：冒頭の場面に戻る。予約・日程・会計・帰り道 → あと1つ ===== */}
          <Shot t={t} w={g.Z1} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('901'), c = S('903');
              const items: {icon: IcoK; label: string; t0: number}[] = [
                {icon: 'phone', label: '店を予約', t0: at('902', 0.02)},
                {icon: 'cal', label: '日程を合わせる', t0: at('902', 0.22)},
                {icon: 'receipt', label: 'スマートに会計', t0: at('902', 0.42)},
                {icon: 'lamp', label: '帰り道の気配り', t0: at('902', 0.68)},
              ];
              const plus = r(at('903', 0.45), 0.5);
              return (
                <>
                  {items.map((it, i) => (
                    <Card key={i} t={t} x={300 + i * 330} y={160} o={r(it.t0, 0.45)} icon={it.icon} label={it.label} color={C.goldHi} glow={r(it.t0 + 0.2, 0.4) * 0.8} ph={i} w={290} />
                  ))}
                  <div style={{position: 'absolute', left: 1620 - 145, top: 160, width: 290, height: 310, borderRadius: 18, border: `3px dashed ${C.key}`, opacity: plus, transform: `scale(${0.8 + 0.2 * plus + 0.03 * Math.sin(t * 4)})`,
                    boxShadow: `0 0 ${40 * plus}px rgba(255,122,46,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'rgba(8,10,20,0.6)'}}>
                    <div style={{fontFamily: SERIF, fontSize: 120, color: C.key, lineHeight: 1}}>？</div>
                    <div style={{fontFamily: SERIFB, fontSize: 38, color: C.ink, marginTop: 14}}>あと1つ</div>
                  </div>
                  <Svg>
                    <Fig t={t} x={760} y={930} s={1.4} color={MAN} walk={fadeWin(t, S('902'), E('902'), 0.3)} />
                    <g transform={`translate(${760 + 80 * Math.sin(t * 0.8)},0)`} />
                  </Svg>
                  <Tag x={960} y={50} o={r(a, 0.4) * (1 - r(S('902') - 0.2, 0.3))} text="冒頭の場面" color={C.goldHi} size={40} />
                  <Label o={r(c + 0.2, 0.4)} x={1300} y={640} text={<>大人の気遣いができる<br />あなたなら</>} size={40} font={SERIFB} />
                  <Label o={r(at('903', 0.75), 0.4)} x={1300} y={780} text={<>結果は<span style={{color: C.key}}>劇的に</span>変わる</>} size={44} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 904〜905：尽くすのはやめなくていい。次のデートの帰り際 ===== */}
          <Shot t={t} w={g.Z2} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = S('904'), b = S('905');
              return (
                <>
                  <Svg>
                    <g transform="translate(250,900)">
                      <rect x={-8} y={-560} width={16} height={560} fill="#3a3550" />
                      <path d="M-8,-560 Q-8,-600 40,-600 L80,-600" stroke="#3a3550" strokeWidth={14} fill="none" />
                      <ellipse cx={80} cy={-580} rx={30} ry={14} fill={C.goldHi} />
                      <path d="M80,-570 L-40,0 L200,0 Z" fill={C.goldHi} opacity={0.09 + 0.03 * Math.sin(t * 3)} />
                    </g>
                    <rect x={0} y={900} width={1920} height={6} fill="rgba(255,245,230,0.25)" />
                    <Fig t={t} x={700 + 120 * r(b - 0.5, 2.5)} y={900} s={1.6} color={MAN} walk={fadeWin(t, b - 0.5, b + 2.0, 0.3)} />
                    <Fig t={t} x={1320 - 80 * r(b - 0.5, 2.5)} y={900} s={1.55} color={WOMAN} female dir={-1} ph={1} walk={fadeWin(t, b - 0.5, b + 2.0, 0.3)} />
                  </Svg>
                  <Tag x={960} y={120} o={r(a, 0.4)} text="尽くすのを、やめる必要はない" color={GREEN} size={46} mark="✓" />
                  <Label o={r(b + 0.4, 0.4)} x={960} y={280} text={<>次のデートの<span style={{color: AMBER}}>帰り際</span>に、一言だけ</>} size={46} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 906〜907：帰り際の一言を大きく（字幕は出さない）。これだけ ===== */}
          <Shot t={t} w={g.Z3} enter="zoom" exit="blur" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('906'), c = S('907');
              const glow = r(c, 0.4);
              return (
                <>
                  <Svg>
                    <Fig t={t} x={520} y={920} s={1.5} color={MAN} talk={fadeWin(t, a, E('906'), 0.2)} />
                    <Fig t={t} x={1400} y={920} s={1.45} color={WOMAN} female dir={-1} ph={1} lean={0.2 * glow} />
                    <path d={heartD(80)} transform={`translate(1410,${620 - 20 * glow}) scale(${1 + 0.08 * Math.sin(t * 5)})`} fill={PINK} opacity={glow} style={{filter: `drop-shadow(0 0 18px ${PINK})`}} />
                  </Svg>
                  <Bubble o={r(a - 0.1, 0.4)} x={960} y={150} size={54} color={C.goldHi} glow={glow} tail="l"
                    text={<>「今日はありがとう。<br />次は、<span style={{color: C.key}}>〇〇さんが行ってみたいお店</span>、1つ選んでもらえる？」</>} />
                  <Label o={glow} x={960} y={520} text={<span style={{color: C.goldHi}}>これだけ</span>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 908〜909：彼女がスマホで店を探し始める（指・地図のピン・店のカード） ===== */}
          <Shot t={t} w={g.Z4} enter="rise" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('908'), b = S('909');
              const scroll = ramp(t, a + 0.5, E('909')) * 360;
              const finger = Math.sin(t * 3) * 60;
              return (
                <>
                  <Svg>
                    <Fig t={t} x={520} y={930} s={1.7} color={WOMAN} female ph={1} wave={0.45} lean={0.1} />
                    <g transform={`translate(${680},${540 + Math.sin(t * 2) * 6})`} opacity={r(b, 0.4)}>
                      <path d={heartD(60)} fill={PINK} style={{filter: `drop-shadow(0 0 12px ${PINK})`}} />
                    </g>
                  </Svg>
                  <Phone x={1260} y={40} w={540} h={860} title="お店を探す">
                    {/* 地図 */}
                    <div style={{position: 'relative', height: 330, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(160deg,#1d2a3c,#101827)'}}>
                      <svg width={488} height={330}>
                        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0,${40 + i * 70} Q240,${10 + i * 70 + 30 * Math.sin(i)} 488,${60 + i * 60}`} stroke="rgba(255,245,230,0.15)" strokeWidth={8} fill="none" />)}
                        {[0, 1, 2].map((i) => <path key={'v' + i} d={`M${100 + i * 150},0 L${80 + i * 160},330`} stroke="rgba(255,245,230,0.1)" strokeWidth={6} />)}
                        {pins.map((p, i) => {
                          const pp = r(a + 0.4 + p.d, 0.35);
                          return <g key={i} transform={`translate(${p.x},${p.y - (1 - pp) * 80})`} opacity={pp}><g transform="scale(0.5)"><Ico k="pin" c={i % 2 ? PINK : C.goldHi} /></g></g>;
                        })}
                      </svg>
                    </div>
                    {/* 店のカード（流れる） */}
                    <div style={{position: 'relative', height: 400, overflow: 'hidden', marginTop: 16}}>
                      <div style={{transform: `translateY(${-scroll}px)`}}>
                        {['ワインバー', '隠れ家イタリアン', '和食のカウンター', 'ビストロ', '老舗の小料理屋', 'カフェレストラン', '炉端焼き'].map((n, i) => (
                          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 100, marginBottom: 14, borderRadius: 14, background: 'rgba(243,236,224,0.08)', border: i === 3 ? `2px solid ${PINK}` : '1px solid rgba(243,236,224,0.15)'}}>
                            <div style={{width: 72, height: 72, marginLeft: 14, borderRadius: 10, background: [C.crimson, AMBER, C.gold, PINK][i % 4], opacity: 0.6}} />
                            <div style={{fontFamily: SANS, fontSize: 28, color: C.ink}}>{n}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{position: 'absolute', left: 230 + finger * 0.2, top: 520 + finger, width: 54, height: 54, borderRadius: 27, background: 'rgba(255,245,230,0.35)', border: '3px solid rgba(255,245,230,0.8)'}} />
                  </Phone>
                  <Label o={r(a + 0.2, 0.4)} x={520} y={120} text={<>彼女が、<span style={{color: PINK}}>次の店を探し始める</span></>} size={46} font={SERIFB} />
                  <Label o={r(b + 0.3, 0.4)} x={520} y={220} text={<>あなたが<span style={{color: C.goldHi}}>喜びそうな店</span></>} size={40} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 910：彼女が一緒に組み立てた夜（テーブルに両側から品が集まる） ===== */}
          <Shot t={t} w={g.Z5} enter="whipL" exit="zoom" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('910');
              const strike = r(at('910', 0.35), 0.4);
              const join = r(at('910', 0.45), 1.2);
              const items: {k: IcoK; x: number; side: 0 | 1}[] = [
                {k: 'wine', x: 700, side: 0}, {k: 'dish', x: 860, side: 0}, {k: 'pin', x: 1060, side: 1}, {k: 'book', x: 1220, side: 1},
              ];
              return (
                <>
                  <Svg>
                    <ellipse cx={960} cy={720} rx={560} ry={90} fill="#2a2030" />
                    <ellipse cx={960} cy={560} rx={420} ry={240} fill={C.gold} opacity={0.06 + 0.08 * join} style={{filter: 'blur(40px)'}} />
                    {items.map((it, i) => {
                      const p = it.side === 0 ? r(a - 0.2 + i * 0.3, 0.6) : join;
                      const x0 = it.side === 0 ? 400 : 1520;
                      return <g key={i} transform={`translate(${x0 + (it.x - x0) * p},${640 - Math.sin(p * Math.PI) * 80})`} opacity={p}><Ico k={it.k} c={it.side ? PINK : C.goldHi} s={0.9} /></g>;
                    })}
                    <Fig t={t} x={380} y={900} s={1.6} color={MAN} />
                    <Fig t={t} x={1540} y={900} s={1.55} color={WOMAN} female dir={-1} ph={1} wave={0.4 * join} />
                  </Svg>
                  <Tag x={960} y={90} o={r(a, 0.4)} text="あなたが完璧に用意した夜" color={GRAY} size={38} strike={strike} />
                  <Label o={join} x={960} y={210} text={<><span style={{color: PINK}}>彼女が一緒に</span>組み立てた夜</>} size={58} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 911〜912：尽くした量ではなく、小さな記憶の数（粒がたまっていく瓶） ===== */}
          <Shot t={t} w={g.Z6} enter="fade" exit="punch" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('911'), b = S('912');
              const no = r(at('911', 0.6), 0.4);
              return (
                <>
                  <Svg>
                    {/* 尽くした量（大きなビーカー） */}
                    <g transform="translate(560,820)" opacity={1 - 0.55 * no}>
                      <path d="M-170,-460 L-170,-10 Q-170,0 -160,0 L160,0 Q170,0 170,-10 L170,-460" fill="rgba(255,255,255,0.03)" stroke="rgba(255,245,230,0.6)" strokeWidth={4} />
                      <rect x={-164} y={-380} width={328} height={378} fill={C.gold} opacity={0.4} />
                      {Array.from({length: 8}, (_, i) => <line key={i} x1={110} x2={164} y1={-50 * i - 20} y2={-50 * i - 20} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />)}
                    </g>
                    <path d="M440,360 L680,620 M680,360 L440,620" stroke={C.crimsonHi} strokeWidth={16} strokeLinecap="round" strokeDasharray="360" strokeDashoffset={360 * (1 - no)} opacity={0.9} />
                    {/* 小さな記憶（粒がたまる瓶） */}
                    <g transform="translate(1360,820)">
                      <path d="M-150,-420 Q-150,-450 -110,-460 L-110,-500 L110,-500 L110,-460 Q150,-450 150,-420 L150,-20 Q150,0 130,0 L-130,0 Q-150,0 -150,-20 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
                      {beads.map((bd, i) => {
                        const t0 = b - 0.2 + bd.d * 0.6;
                        const p = cl((t - t0) / 0.5);
                        const yy = -560 + (bd.y + 560) * (p * p);
                        return p > 0 ? <circle key={i} cx={bd.x * 0.6} cy={yy - 8} r={16} fill={bd.c} opacity={0.9} style={{filter: `drop-shadow(0 0 ${8 + 8 * Math.sin(t * 3 + i)}px ${bd.c})`}} /> : null;
                      })}
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={560} y={870} text="あなたが尽くした量" size={40} color={C.dim} font={SERIFB} />
                  <Label o={r(b - 0.2, 0.4)} x={1360} y={870} text={<span style={{color: PINK}}>彼女がかけた手間の記憶</span>} size={40} font={SERIFB} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 913〜916：4人の男の判定（1人ずつ判定が下り、頼む男にだけ金の光と女性が寄り添う） ===== */}
          <Shot t={t} w={g.Z7} enter="iris" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const ids = ['913', '914', '915', '916'];
              const xs = [300, 730, 1160, 1560];
              const names = [['尽くす男'], ['お伺いを', '立てる男'], ['女の要求に', '従い続ける男'], ['頼む男']];
              const verdict = [['感謝されて、', '忘れられる'], ['優しいと言われて、', '選ばれない'], ['試されて、', '落とされる'], ['手間をかけさせて、', '手放されなくなる']];
              const spot = (i: number) => fadeWin(t, S(ids[i]) - 0.2, i < 3 ? E(ids[i]) + 0.3 : duration, 0.3);
              const fallen = (i: number) => r(at(ids[i], 0.55), 0.9);
              const lastOn = r(at('916', 0.45), 0.9);
              const her = r(at('916', 0.5), 1.4);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={1920} height={4} fill="rgba(255,245,230,0.2)" />
                    {xs.map((x, i) => {
                      const sp = spot(i);
                      const fl = i < 3 ? fallen(i) : 0;
                      const col = i === 3 ? C.goldHi : MAN;
                      return (
                        <g key={i}>
                          <path d={`M${x - 70},0 L${x + 70},0 L${x + 220},880 L${x - 220},880 Z`} fill={i === 3 ? C.goldHi : '#e8eefc'} opacity={(i === 3 ? 0.18 : 0.1) * sp * (1 - 0.8 * fl)} style={{filter: 'blur(8px)'}} />
                          {i === 3 && <ellipse cx={x + 60} cy={880} rx={300 * lastOn} ry={40} fill={C.goldHi} opacity={0.35 * lastOn} style={{filter: 'blur(14px)'}} />}
                          <g opacity={(0.55 + 0.45 * Math.max(sp, i === 3 ? lastOn : 0)) * (1 - 0.75 * fl)} transform={`translate(0,${fl * 70})`}>
                            <Fig t={t} x={i === 3 ? x - 30 * her : x} y={860} s={1.45} color={i < 3 && fl > 0.4 ? GRAY : i === 3 && lastOn > 0 ? col : MAN} ph={i} droop={i < 3 ? fl : 0} />
                          </g>
                          {i < 3 && fl > 0 && Array.from({length: 14}, (_, k) => {
                            const q = ((k * 37) % 14) / 14;
                            return <circle key={k} cx={x + (q - 0.5) * 80 + fl * (q - 0.5) * 160} cy={720 + (k % 5) * 30 - fl * 220 * q} r={5} fill={MAN} opacity={fl * (1 - fl) * 1.6} />;
                          })}
                        </g>
                      );
                    })}
                    {/* 寄り添う女性 */}
                    <Fig t={t} x={1880 - 200 * her} y={860} s={1.4} color={WOMAN} female dir={-1} walk={her > 0 && her < 0.98 ? 1 : 0} ph={4} o={her} lean={0.15 * her} />
                    {her > 0.6 && <path d={heartD(56)} transform={`translate(1620,${560 - 10 * Math.sin(t * 2)}) scale(${1 + 0.08 * Math.sin(t * 5)})`} fill={PINK} opacity={r(at('916', 0.5) + 1.0, 0.5)} style={{filter: `drop-shadow(0 0 14px ${PINK})`}} />}
                  </Svg>
                  {xs.map((x, i) => (
                    <React.Fragment key={i}>
                      <Label o={r(S(ids[i]) - 0.3, 0.4) * (i < 3 ? 1 - 0.5 * fallen(i) : 1)} x={x} y={150} size={38} color={i === 3 ? C.goldHi : C.ink} font={SERIFB}
                        text={<>{names[i][0]}{names[i][1] && <><br />{names[i][1]}</>}</>} />
                      <Label o={r(at(ids[i], 0.35), 0.4)} x={x} y={890} size={i === 3 ? 36 : 34} font={SERIFB}
                        text={<><span style={{color: C.ink}}>{verdict[i][0]}</span><br /><span style={{color: i === 3 ? C.goldHi : C.crimsonHi}}>{verdict[i][1]}</span></>} />
                    </React.Fragment>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 917：恋にも欲にも、理屈があります（チャンネルの決めの一言） ===== */}
          <Shot t={t} w={g.Z8} enter="blur" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('917');
              const ch = Array.from('恋にも欲にも、理屈があります。');
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{marginTop: -60, fontFamily: SERIF, fontSize: 112, letterSpacing: 8, whiteSpace: 'nowrap'}}>
                    {ch.map((s, i) => {
                      const p = r(a + i * 0.07, 0.35);
                      const key = s === '理' || s === '屈';
                      return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: key ? C.key : s === '恋' ? C.crimsonHi : s === '欲' ? C.goldHi : '#fff', textShadow: key ? '0 0 30px rgba(255,90,30,0.6)' : '0 0 24px rgba(255,214,150,0.35)'}}>{s}</span>;
                    })}
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* エンドカード（チャンネル名・チャンネル登録。007 と同じ作り） */}
          {t >= gEnd[0] && (
            <AbsoluteFill style={{opacity: ramp(t, gEnd[0], gEnd[0] + 0.8), alignItems: 'center', justifyContent: 'center'}}>
              {(() => {
                const pBtn = ramp(t, S(END_ID) + 0.8, S(END_ID) + 1.6);
                const press = fadeWin(t, S(END_ID) + 2.6, S(END_ID) + 3.4, 0.2);
                return (
                  <div style={{textAlign: 'center', marginTop: -40}}>
                    <div style={{fontFamily: SERIF, fontSize: 140, color: '#fff', letterSpacing: 14, marginTop: 20, textShadow: '0 0 40px rgba(255,190,120,0.45)', transform: `scale(${1 + 0.02 * ramp(t, S(END_ID), duration)})`}}>
                      恋と欲の<span style={{color: C.key}}>化学</span>
                    </div>
                    <div style={{marginTop: 18, fontFamily: SERIF, fontSize: 64, letterSpacing: 6}}>
                      <span style={{color: C.crimsonHi}}>恋</span>
                      <span style={{color: C.ink, margin: '0 20px'}}>＋</span>
                      <span style={{color: C.goldHi}}>欲</span>
                      <span style={{color: C.goldHi, margin: '0 20px'}}>→</span>
                      <span style={{color: C.ink}}>？</span>
                    </div>
                    <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 22, padding: '22px 56px', borderRadius: 60, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`, boxShadow: `0 0 ${30 + 30 * press}px ${C.crimsonHi}`, opacity: pBtn, transform: `scale(${1 - 0.06 * press})`}}>
                      <svg width={44} height={44} viewBox="-22 -22 44 44">
                        <path d="M-10,-14 L14,0 L-10,14 Z" fill="#fff" />
                      </svg>
                      <span style={{fontFamily: SANS, fontSize: 52, color: '#fff', letterSpacing: 8}}>チャンネル登録</span>
                    </div>
                  </div>
                );
              })()}
            </AbsoluteFill>
          )}

          {/* ルールの進み具合（右上）：4本の小瓶のうち今のルールが光る */}
          {progO > 0 && (
            <div style={{position: 'absolute', right: 28, top: 18, opacity: progO * 0.95, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 16px', borderRadius: 12, background: 'rgba(8,10,20,0.6)', border: '1.5px solid rgba(217,179,106,0.45)'}}>
              <svg width={112} height={42} viewBox="0 0 170 64">
                {[0, 1, 2, 3].map((i) => {
                  const on = i + 1 <= ruleNo, cur = i + 1 === ruleNo;
                  const col = BOTTLE_COL[i];
                  return (
                    <g key={i} transform={`translate(${22 + i * 42},58)`}>
                      <path d="M-14,-40 L-6,-44 L-6,-54 L6,-54 L6,-44 L14,-40 L14,-4 Q14,0 10,0 L-10,0 Q-14,0 -14,-4 Z" fill={on ? col : 'none'} fillOpacity={cur ? 0.9 : 0.35} stroke={on ? col : 'rgba(243,236,224,0.4)'} strokeWidth={2} style={{filter: cur ? `drop-shadow(0 0 ${6 + 4 * Math.sin(t * 4)}px ${col})` : undefined}} />
                    </g>
                  );
                })}
              </svg>
              <span style={{fontFamily: SANS, fontSize: 22, color: C.ink, letterSpacing: 2}}>
                ルール <span style={{color: BOTTLE_COL[ruleNo - 1], fontSize: 28}}>{ruleNo}</span>
                <span style={{color: C.dim}}> / 4</span>
              </span>
            </div>
          )}
        </AbsoluteFill>

        {/* 山場の光 */}
        <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.16 * flash, pointerEvents: 'none'}} />

        {/* 強調テロップ */}
        {TT.map((x) => (
          <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />
        ))}
        {SL.map((x) => (
          <Slam key={x.id} t={t} x={x} />
        ))}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} />
      {/* パートの最後は無音までフェードアウト（頭は黒から） */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu8D: React.FC<Body8DProps> = (p) => {
  useFonts();
  return <Body8D {...p} />;
};
