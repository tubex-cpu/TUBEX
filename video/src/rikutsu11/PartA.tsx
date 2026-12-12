// 恋と欲の化学 rikutsu-011「色気が出る男と、ただのおじさん」パートA（冒頭・タイトル・通説の否定・第1章）。
// 台本 v1.3（episodes/rikutsu-011-sex-appeal/03_script_narration.txt）。文ごとの時間は episodes/rikutsu-011-sex-appeal/video/partA_timeline.json。
// 冒頭は答えを伏せる：「ある一点」「2つのポイント」「4つのこと」は ？ の札のまま。体の開き方・脱力などの答えは絵でも文字でも出さない。
// 011 の新しい工夫「力みメーター」：画面の左端の小さなゲージ。必死なおじさん・オラオラの場面で赤く上がり、162「力みが消えます」で下がって金色に落ち着く。
// 第1章：女性が男を「強さ」と「優しさ」で採点する天秤／2つのメーター。英語の語（グッドジーン・グッドダッド）は 102〜106 の紹介だけで見せる。
// 絵はすべて SVG/HTML の自作。人影は顔なし。研究の場面は概念図（数字は台本にある 584人・13年・40年・50年 だけ）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Telop, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Stamp, Say, Bubble, Slam, SW, slamLands, FactTelop, ChapterCard, CountUp, Glass, Candle, useBokeh,
  MAN, WOMAN, GRAY, out3,
} from '../rikutsu10/Kit10';

export type Body11AProps = {duration: number; lines: Line[]; subs: Sub[]};

// ---------- 色（夜のバーの琥珀色を差す） ----------
const AMBER = '#ffb45a', AMBER2 = '#ff8f3a', STR = '#ff6b5a', KIND = '#f7c873', NG = '#ff4d4d', DULL = '#7d8499';
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(',')})`;
};

// ---------- このパートの小物 ----------
/** 夜のバーの背景（棚のボトル・吊りランプ・カウンター）。counter：カウンターの天板の高さ */
const BarBack: React.FC<{t: number; id: string; o?: number; counter?: number; lamps?: number[]}> = ({t, id, o = 1, counter = 780, lamps = [480, 960, 1440]}) => {
  const bottles = useMemo(() => {
    const r = rng(id.length * 31 + 7);
    return [250, 400].flatMap((sy) => Array.from({length: 38}, (_, i) => ({x: -260 + i * 64 + r() * 20, y: sy, h: 60 + r() * 60, w: 18 + r() * 14, g: r() < 0.3})));
  }, [id]);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} opacity={o}>
      <defs>
        <linearGradient id={`${id}cone`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={AMBER} stopOpacity={0.32} />
          <stop offset="1" stopColor={AMBER} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}top`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5a3820" />
          <stop offset="1" stopColor="#24160d" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-100} width={2720} height={1600} fill="rgba(60,30,10,0.25)" />
      {[250, 400].map((sy) => <rect key={sy} x={-300} y={sy} width={2520} height={8} fill="rgba(255,180,90,0.22)" />)}
      {bottles.map((b, i) => (
        <g key={i} opacity={0.5}>
          <rect x={b.x} y={b.y - b.h} width={b.w} height={b.h} rx={5} fill={b.g ? 'rgba(255,190,110,0.35)' : 'rgba(120,70,40,0.45)'} />
          <rect x={b.x + b.w / 2 - 4} y={b.y - b.h - 22} width={8} height={24} rx={3} fill={b.g ? 'rgba(255,190,110,0.35)' : 'rgba(120,70,40,0.45)'} />
          {b.g && <rect x={b.x + 3} y={b.y - b.h + 8} width={3} height={b.h * 0.6} fill="rgba(255,230,180,0.5)" opacity={0.5 + 0.5 * Math.sin(t * 1.5 + i)} />}
        </g>
      ))}
      {lamps.map((lx, i) => (
        <g key={i}>
          <path d={`M${lx - 40},150 L${lx + 40},150 L${lx + 330},${counter} L${lx - 330},${counter} Z`} fill={`url(#${id}cone)`} opacity={0.75 + 0.08 * Math.sin(t * 2.3 + i * 2)} />
          <line x1={lx} y1={0} x2={lx} y2={110} stroke="rgba(255,220,170,0.5)" strokeWidth={3} />
          <path d={`M${lx - 46},152 L${lx - 22},108 L${lx + 22},108 L${lx + 46},152 Z`} fill="#3a2414" stroke={AMBER} strokeWidth={2} />
          <ellipse cx={lx} cy={154} rx={40} ry={8} fill="#ffe0a8" style={{filter: `drop-shadow(0 0 18px ${AMBER})`}} />
        </g>
      ))}
      <rect x={-400} y={counter} width={2720} height={30} fill={`url(#${id}top)`} />
      <rect x={-400} y={counter} width={2720} height={3} fill={AMBER} opacity={0.6} />
      <rect x={-400} y={counter + 30} width={2720} height={700} fill="#140c08" />
    </svg>
  );
};

/** 力みメーター（011 の新しい工夫）。左端の小さなゲージ。v：0（脱力・金）〜1（力み・赤） */
const RikimiMeter: React.FC<{t: number; o: number; v: number}> = ({t, o, v}) => {
  if (o <= 0) return null;
  const col = mix(KIND, NG, v);
  const shake = v > 0.6 ? Math.sin(t * 46) * 3 * (v - 0.6) * 2.5 : 0;
  return (
    <div style={{position: 'absolute', left: 40, top: 210, width: 120, height: 560, opacity: o, transform: `translate(${shake}px, ${(1 - o) * 30}px)`}}>
      <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 34, color: v > 0.5 ? '#ffd0d0' : C.goldHi, letterSpacing: 4, whiteSpace: 'nowrap'}}>力み</div>
      <div style={{position: 'absolute', left: 36, top: 60, width: 48, height: 420, borderRadius: 24, background: 'rgba(8,10,20,0.75)', border: `2px solid ${v > 0.5 ? NG : C.gold}`, overflow: 'hidden',
        boxShadow: `0 0 ${14 + 26 * v * (0.7 + 0.3 * Math.sin(t * 8))}px ${v > 0.5 ? 'rgba(255,77,77,0.6)' : 'rgba(255,200,120,0.45)'}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${8 + 92 * cl(v)}%`, background: `linear-gradient(0deg, ${KIND}, ${col})`}} />
        {[1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 26, top: `${i * 20}%`, height: 2, background: 'rgba(255,245,230,0.3)'}} />)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 492, textAlign: 'center', fontFamily: SANS, fontSize: 24, color: C.dim, letterSpacing: 2}}>脱力</div>
    </div>
  );
};

/** 縦のメーター（強さ・優しさ）。v：0〜1、blink：空の警告 */
const Gauge: React.FC<{t: number; x: number; y: number; v: number; label: string; color: string; o?: number; h?: number; w?: number; blink?: number; sub?: string; size?: number}> = ({t, x, y, v, label, color, o = 1, h = 420, w = 110, blink = 0, sub, size = 50}) => {
  if (o <= 0) return null;
  const warn = blink > 0 ? 0.5 + 0.5 * Math.sin(t * 9) : 0;
  return (
    <div style={{position: 'absolute', left: x - 150, top: y, width: 300, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>
      <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: size, color, letterSpacing: 6, whiteSpace: 'nowrap', textShadow: `0 0 20px ${color}66`}}>{label}</div>
      {sub && <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.dim, letterSpacing: 2, whiteSpace: 'nowrap', marginTop: 4}}>{sub}</div>}
      <div style={{position: 'relative', margin: '14px auto 0', width: w, height: h, borderRadius: 24, background: 'rgba(8,10,20,0.78)', overflow: 'hidden',
        border: `3px solid ${blink > 0 ? mix(color, NG, warn * blink) : color}`, boxShadow: `0 0 ${18 + 30 * cl(v)}px ${color}55${blink > 0 ? `, 0 0 ${30 * warn * blink}px rgba(255,77,77,0.7)` : ''}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${cl(v) * 100}%`, background: `linear-gradient(0deg, ${color}aa, ${color})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 10, background: 'rgba(255,255,255,0.5)', opacity: 0.4 + 0.3 * Math.sin(t * 4)}} />
        </div>
        {[1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 0, width: '40%', top: `${i * 20}%`, height: 2, background: 'rgba(255,245,230,0.3)'}} />)}
      </div>
    </div>
  );
};

/** ？ の伏せ札 */
const QCard: React.FC<{t: number; x: number; y: number; p: number; w?: number; h?: number; ph?: number; color?: string; size?: number}> = ({t, x, y, p, w = 200, h = 270, ph = 0, color = AMBER, size = 130}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, borderRadius: 18, opacity: cl(p * 1.6),
      transform: `perspective(1400px) rotateY(${(1 - out3(p)) * 80}deg) translateY(${Math.sin(t * 1.4 + ph) * 6}px)`,
      background: 'linear-gradient(165deg, #3a2414 0%, #140c08 100%)', border: `3px solid ${color}`, boxShadow: `0 0 ${30 + 14 * Math.sin(t * 3 + ph)}px ${color}66`}}>
      <div style={{position: 'absolute', inset: 12, borderRadius: 12, border: `1.5px solid ${color}66`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - size * 0.62, textAlign: 'center', fontFamily: SERIF, fontSize: size, color: C.goldHi, textShadow: `0 0 26px ${AMBER2}`}}>？</div>
    </div>
  );

/** 文字の札（表に返る）。flip 0→1 */
const WordCard: React.FC<{t: number; x: number; y: number; p: number; flip: number; back: string; front: string[]; w?: number; h?: number; size?: number; ph?: number}> = ({t, x, y, p, flip, back, front, w = 520, h = 420, size = 58, ph = 0}) => {
  if (p <= 0) return null;
  const ang = flip * 180, showFront = ang > 90;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: cl(p * 1.5), borderRadius: 22,
      transform: `perspective(1600px) translateY(${(1 - out3(p)) * 70 + Math.sin(t * 1.3 + ph) * 6}px) rotateY(${showFront ? ang - 180 : ang}deg)`,
      border: `3px solid ${showFront ? C.goldHi : AMBER}`, background: showFront ? 'linear-gradient(160deg, rgba(48,32,18,0.96), rgba(14,10,8,0.96))' : 'linear-gradient(160deg, #4a2a12, #1a0e06)',
      boxShadow: `0 0 50px rgba(255,170,80,${showFront ? 0.45 : 0.25})`}}>
      <div style={{position: 'absolute', inset: 14, borderRadius: 14, border: `1.5px solid ${C.gold}88`}} />
      {!showFront ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 90, textAlign: 'center', fontFamily: SERIF, fontSize: 140, color: C.goldHi, textShadow: `0 0 30px ${AMBER2}`}}>{back}</div>
      ) : (
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: SANS, fontSize: 26, color: C.gold, letterSpacing: 8, marginBottom: 20}}>通説 {back}</div>
          {front.map((s, i) => <div key={i} style={{fontFamily: SERIF, fontSize: size, color: '#fff', lineHeight: 1.4, whiteSpace: 'nowrap', textShadow: '0 0 20px rgba(255,190,120,0.5)'}}>{s}</div>)}
        </div>
      )}
    </div>
  );
};

/** 腕時計・香水・スーツ（持ち物の札の絵） */
const Watch: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-22} y={-90} width={44} height={180} rx={14} fill="#3a2a1a" stroke={C.gold} strokeWidth={2} />
    <circle r={52} fill="#141826" stroke={C.goldHi} strokeWidth={7} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 38} y1={Math.sin(a) * 38} x2={Math.cos(a) * 44} y2={Math.sin(a) * 44} stroke={C.gold} strokeWidth={3} />; })}
    <line x1={0} y1={0} x2={Math.cos(t * 1.2) * 32} y2={Math.sin(t * 1.2) * 32} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.cos(t * 0.1 - 1) * 22} y2={Math.sin(t * 0.1 - 1) * 22} stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" />
    <path d="M-30,-30 L-14,-40" stroke="rgba(255,255,255,0.6)" strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 3)} />
  </g>
);
const Perfume: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => { const q = (t * 0.6 + i / 3) % 1; return <circle key={i} cx={40 + q * 60} cy={-90 - q * 40} r={10 + q * 22} fill="rgba(255,214,150,0.25)" opacity={1 - q} />; })}
    <rect x={-46} y={-60} width={92} height={110} rx={18} fill="rgba(255,180,90,0.35)" stroke={C.goldHi} strokeWidth={4} />
    <rect x={-34} y={-20} width={68} height={58} rx={10} fill="rgba(255,200,120,0.4)" />
    <rect x={-14} y={-84} width={28} height={26} rx={4} fill={C.gold} />
    <rect x={-24} y={-104} width={48} height={22} rx={8} fill="#3a2a1a" stroke={C.gold} strokeWidth={2} />
  </g>
);
const Suit: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70,-80 L-24,-96 L0,-40 L24,-96 L70,-80 L86,90 L-86,90 Z" fill="#222a44" stroke={C.gold} strokeWidth={3} />
    <path d="M-24,-96 L-6,-10 L-34,-50 Z M24,-96 L6,-10 L34,-50 Z" fill="#2e3758" stroke={C.gold} strokeWidth={2} />
    <path d="M-10,-90 L10,-90 L6,-40 L0,-30 L-6,-40 Z" fill={C.crimsonHi} />
    {[0, 1].map((i) => <circle key={i} cx={0} cy={10 + i * 30} r={4} fill={C.gold} />)}
    <line x1={-50} y1={-20} x2={-20} y2={-20} stroke={C.gold} strokeWidth={3} />
  </g>
);

/** 天秤（tilt：左が下がると正） */
const Scale: React.FC<{t: number; x: number; y: number; tilt: number; lL: string; lR: string; cL: string; cR: string; o?: number; s?: number; hiL?: number; hiR?: number}> = ({t, x, y, tilt, lL, lR, cL, cR, o = 1, s = 1, hiL = 0, hiR = 0}) => {
  const L = 380, th = (-tilt * Math.PI) / 180;
  const ends = [[-L * Math.cos(th), -L * Math.sin(th)], [L * Math.cos(th), L * Math.sin(th)]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d="M-14,0 L14,0 L40,560 L-40,560 Z" fill="#3a2a1a" stroke={C.gold} strokeWidth={3} />
      <ellipse cx={0} cy={566} rx={170} ry={22} fill="#2a1e12" stroke={C.gold} strokeWidth={3} />
      <g transform={`rotate(${-tilt})`}>
        <rect x={-L - 10} y={-10} width={2 * L + 20} height={20} rx={10} fill={C.gold} />
      </g>
      <circle r={24} fill={C.goldHi} />
      {ends.map(([ex, ey], i) => {
        const col = i ? cR : cL, hi = i ? hiR : hiL;
        return (
          <g key={i} transform={`translate(${ex},${ey})`}>
            <line x1={0} y1={0} x2={-120} y2={200} stroke="rgba(255,235,200,0.6)" strokeWidth={3} />
            <line x1={0} y1={0} x2={120} y2={200} stroke="rgba(255,235,200,0.6)" strokeWidth={3} />
            <path d="M-150,200 L150,200 Q120,260 0,262 Q-120,260 -150,200 Z" fill={`${col}33`} stroke={col} strokeWidth={4} style={hi > 0 ? {filter: `drop-shadow(0 0 ${30 * hi}px ${col})`} : undefined} />
            <text x={0} y={172 + Math.sin(t * 2 + i) * 3} textAnchor="middle" fontFamily={SERIFB} fontSize={66} fill={col} letterSpacing={6}>{i ? lR : lL}</text>
          </g>
        );
      })}
    </g>
  );
};

/** オオカミの影（右向き。walk で脚が動く、snarl で頭を下げ背を立てる） */
const Wolf: React.FC<{t: number; x: number; y: number; s?: number; color?: string; dir?: 1 | -1; walk?: number; ph?: number; snarl?: number; o?: number}> = ({t, x, y, s = 1, color = '#9aa3b8', dir = 1, walk = 0, ph = 0, snarl = 0, o = 1}) => {
  const a = Math.sin(t * 5 + ph) * walk;
  const bob = Math.abs(Math.cos(t * 5 + ph)) * 4 * walk + Math.sin(t * 1.6 + ph) * 1.5;
  const tail = Math.sin(t * 2.2 + ph) * 6;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      {[[-52, 1], [-34, -1], [40, -1], [58, 1]].map(([lx, k], i) => (
        <g key={i} transform={`rotate(${a * 24 * k},${lx},-58)`}><rect x={lx - 7} y={-62} width={14} height={62} rx={6} fill={color} opacity={i % 2 ? 0.75 : 1} /></g>
      ))}
      <g transform={`rotate(${tail - snarl * 20},-70,-86)`}><path d="M-70,-92 Q-120,-84 -138,-40 Q-112,-62 -70,-74 Z" fill={color} /></g>
      <ellipse cx={0} cy={-84 - snarl * 8} rx={82} ry={34 + snarl * 6} fill={color} />
      <g transform={`rotate(${snarl * 18 + Math.sin(t * 0.9 + ph) * 3},60,-100)`}>
        <path d="M48,-110 L80,-138 L126,-126 L146,-104 L104,-94 L70,-70 Z" fill={color} />
        <path d="M80,-136 L88,-164 L100,-132 Z" fill={color} />
        <path d="M94,-132 L104,-158 L112,-128 Z" fill={color} opacity={0.8} />
        <circle cx={110} cy={-118} r={3.5} fill="#1a1426" />
      </g>
    </g>
  );
};

/** 顔なしの頭部（正面）。masc：男らしく加工した輪郭 */
const HeadSil: React.FC<{x: number; y: number; s?: number; masc?: boolean; color?: string; glow?: number; t: number; ph?: number}> = ({x, y, s = 1, masc, color = MAN, glow = 0, t, ph = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.4 + ph) * 3}) rotate(${Math.sin(t * 0.8 + ph) * 2}) scale(${s})`} style={glow > 0 ? {filter: `drop-shadow(0 0 ${26 * glow}px ${AMBER})`} : undefined}>
    <path d="M-150,120 Q-140,40 -60,20 L60,20 Q140,40 150,120 Z" fill={color} opacity={0.9} />
    <rect x={-30} y={-40} width={60} height={70} fill={color} />
    {masc ? <path d="M-72,-150 Q-74,-236 0,-238 Q74,-236 72,-150 L70,-80 L40,-34 L-40,-34 L-70,-80 Z" fill={color} />
      : <ellipse cx={0} cy={-136} rx={64} ry={98} fill={color} />}
  </g>
);

/** 緊張の線（肩の上の短い線） */
const Tense: React.FC<{t: number; x: number; y: number; o: number; s?: number; color?: string}> = ({t, x, y, o, s = 1, color = NG}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[-1, 1].map((k) => [0, 1, 2].map((i) => {
        const j = Math.sin(t * 30 + i * 2 + k) * 3;
        return <line key={`${k}${i}`} x1={k * (40 + i * 16)} y1={-10 - i * 14 + j} x2={k * (58 + i * 16)} y2={-26 - i * 14 + j} stroke={color} strokeWidth={4} strokeLinecap="round" />;
      }))}
    </g>
  );
const Sweat: React.FC<{t: number; x: number; y: number; o: number}> = ({t, x, y, o}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {[0, 1].map((i) => { const q = (t * 0.9 + i * 0.5) % 1; return <path key={i} transform={`translate(${x + i * 34},${y + q * 60})`} d="M0,-14 Q10,2 0,8 Q-10,2 0,-14 Z" fill="#9fd8ff" opacity={1 - q} />; })}
    </g>
  );

/** 視線（点線） */
const Gaze: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; color?: string; t: number}> = ({x1, y1, x2, y2, p, color = AMBER, t}) =>
  p <= 0 ? null : (
    <g opacity={cl(p * 2)}>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-t * 40} />
      {p > 0.95 && <circle cx={x2} cy={y2} r={14 + 4 * Math.sin(t * 6)} fill="none" stroke={color} strokeWidth={3} />}
    </g>
  );

/** 日差し（13年の夏の印） */
const Sun: React.FC<{x: number; y: number; s?: number; o?: number; t: number}> = ({x, y, s = 1, o = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${t * 20})`} opacity={o}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-3} y={-34} width={6} height={12} rx={3} fill={C.goldHi} transform={`rotate(${i * 45})`} />)}
    <circle r={18} fill={C.goldHi} />
  </g>
);

// ---------- 本体 ----------
export const Body11A: React.FC<Body11AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const W = (id: string, off: number, end: number) => fadeWin(t, S(id) + off, end, 0.35);
  const kw = (id: string, k: string, endOf = true) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };

  // ---- 強調テロップ（14個。冒頭は o03・o05・o07 の3つ） ----
  const SL0: SW[][] = [[['全部、', false], ['ムダです', true]]];
  const SL1: SW[][] = [[['色気を出そうとする男ほど、', false]], [['色気は', false], ['消えていく', true]]];
  const SL2: SW[][] = [[['どちらも、', false], ['的外れ', true]]];
  const SL3: SW[][] = [[['初対面で心を動かすのは、', false]], [['強さ', true]]];
  const SL4: SW[][] = [[['強い男は、', false]], [['優しさまで', false], ['おまけ', true], ['で信じてもらえる', false]]];
  const SL5: SW[][] = [[['いい人だけど、', false]], [['男としてはナシ', true]]];
  const SL6: SW[][] = [[['それは優しさではなく、', false]], [['「決められない男」', true]]];
  const SL7: SW[][] = [[['本物のアルファは、', false]], [['怒鳴るボス', true], ['ではない', false]]];
  type TW = {a: number; b: number; text: string; kind: 'slam' | 'fact' | 'serif' | 'two'; rows?: SW[][]; mode?: 'drop' | 'zoom'; parts?: [string, boolean][]; label?: string; accent?: string; size?: number};
  const hiAt = kw('008', '高級品', false);
  const TEL: TW[] = [
    {a: kw('o03', '全部', false) - 0.1, b: E('o03') + 0.35, kind: 'slam', rows: SL0, mode: 'zoom', text: '全部、ムダです'},
    {a: S('o05') + 0.1, b: E('o05') + 0.35, kind: 'slam', rows: SL1, mode: 'drop', text: '色気を出そうとする男ほど、色気は消えていく'},
    {a: S('o07') + 0.05, b: E('o07') + 0.35, kind: 'serif', size: 110, parts: [['答えは、', false], ['容姿ではない', true]], text: '答えは容姿の問題ではない'},
    {a: S('008') + 0.1, b: hiAt + 0.2, kind: 'slam', rows: SL2, mode: 'zoom', text: 'どちらも的外れです'},
    {a: kw('014', 'なぜか', false) - 0.05, b: E('014') + 0.4, kind: 'serif', size: 112, parts: [['なぜか', false], ['目が離せない', true], ['、あの男', false]], text: 'なぜか目が離せないあの男'},
    {a: S('113') + 0.1, b: E('113') + 0.35, kind: 'slam', rows: SL3, mode: 'drop', text: '初対面で女性の心を動かすのは強さのほう'},
    {a: S('119') + 0.1, b: E('119') + 0.35, kind: 'slam', rows: SL4, mode: 'zoom', text: '強い男は優しさまでおまけで信じてもらえる'},
    {a: S('125') + 0.1, b: E('125') + 0.35, kind: 'slam', rows: SL5, mode: 'drop', text: 'いい人だけど男としてはナシ'},
    {a: S('134') + 0.1, b: E('135') + 0.4, kind: 'slam', rows: SL6, mode: 'zoom', text: 'それは優しさではなく決められない男'},
    {a: kw('142', 'この人に', false) - 0.1, b: E('142') + 0.35, kind: 'serif', size: 104, parts: [['「この人になら', false], ['身を預けられる', true], ['」', false]], text: 'この人になら身を預けられる'},
    {a: S('150') + 0.6, b: E('150') + 0.35, kind: 'fact', label: 'アメリカの研究', parts: [['いちばん高い評価は、', false], ['優しさと強さの両方', true]], text: 'いちばん高く評価されたのは優しさと強さを両方見せた男', size: 88},
    {a: S('154') + 0.05, b: E('154') + 0.6, kind: 'serif', size: 120, parts: [['群れは、', false], ['家族', true], ['でした', false]], text: '群れは家族でした'},
    {a: S('157') + 0.1, b: E('157') + 0.35, kind: 'slam', rows: SL7, mode: 'drop', text: '本物のアルファは怒鳴るボスではありません'},
    {a: kw('162', 'その両方', false) - 0.1, b: E('162') + 0.35, kind: 'two', size: 120, parts: [['力みが', false], ['消える', true]], text: '両方を持った男の体からは力みが消えます'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  const LANDS = TEL.filter((x) => x.kind === 'slam').flatMap((x) => slamLands(x.a, x.rows!));
  const HITS = [kw('o09', '今夜から'), kw('147', '違います'), kw('009', '剥がされます')];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0) + HITS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 8) * 0.6 : 0), 0);
  const shx = Math.sin(t * 90) * 9 * shake, shy = Math.cos(t * 77) * 7 * shake;
  const BEATS = [S('o08') + 0.3, S('title'), S('113'), S('154'), S('150') + 0.5];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const endFade = 1 - ramp(t, duration - 0.9, duration - 0.05);

  const bokeh = useBokeh(1101, 26);
  const dots584 = useMemo(() => {
    const r = rng(584);
    return Array.from({length: 584}, (_, i) => ({c: i % 24, r: Math.floor(i / 24), d: r() * 0.25, ph: r() * 6}));
  }, []);

  // ---- 力みメーター（o04〜o05 で赤く上がる／146〜147 オラオラで上がる／162 で下がって金色に） ----
  const rkO = Math.max(W('o04', 0.4, E('o05') + 0.3), W('146', 0.2, E('147') + 0.3), fadeWin(t, S('162') - 0.2, E('163') + 0.2, 0.4));
  const rkV = t < 60 ? 0.15 + 0.85 * ramp(t, S('o04') + 0.6, kw('o04', '必死なおじさん')) * (1 - 0.1 * Math.sin(t * 9))
    : t < 300 ? 0.2 + 0.75 * ramp(t, S('146') + 0.3, S('146') + 1.6)
    : 0.62 - 0.55 * ramp(t, kw('162', '力みが', false) - 0.2, E('162') + 0.4);

  const tA = S('title') - 0.2, tB = E('title');

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 1100} warm={0.55 + 0.25 * Math.sin(t * 0.05)} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 45% at 50% 20%, rgba(255,160,70,0.10) 0%, transparent 70%)'}} />

          {/* ===== o01〜o02：夜のバー。カウンターでうつむく男「自分には色気がない」 ===== */}
          <Shot t={t} w={[0, E('o02') + 0.35]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -30]}>
            {(() => {
              const yo = P('o02', 0, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.4 + b.ph) * 14} cy={b.y} r={b.s} fill={i % 3 ? AMBER : C.goldHi} opacity={0.06 + 0.04 * Math.sin(t * 1.1 + b.ph)} style={{filter: 'blur(8px)'}} />)}
                  </svg>
                  <BarBack t={t} id="a1" />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Bust t={t} x={960} y={640} s={2.1} color={MAN} bow={0.9 - 0.5 * yo} />
                    <rect x={-400} y={780} width={2720} height={30} fill="#3a2414" />
                    <rect x={-400} y={780} width={2720} height={3} fill={AMBER} opacity={0.6} />
                    <rect x={-400} y={810} width={2720} height={700} fill="#140c08" />
                    <g transform="translate(1180,780)"><path d="M-30,-110 L30,-110 L24,0 L-24,0 Z" fill="rgba(255,190,110,0.25)" stroke="rgba(255,235,200,0.7)" strokeWidth={3} /><rect x={-24} y={-60} width={48} height={58} fill={AMBER2} opacity={0.6} /></g>
                    <Candle x={700} y={776} t={t} s={1.1} />
                  </svg>
                  {['40代', '50代'].map((s, i) => <Tag key={s} x={560 + i * 800} y={560} o={P('o01', 0.7 + i * 0.5, 0.35) * (1 - P('o02', 0, 0.4))} text={s} color={AMBER} size={50} w={240} />)}
                  <Say x={960} y={215} p={P('o01', 0.1, 0.4) * (1 - P('o02', 0, 0.35))} lines={['自分には色気がない']} size={56} think />
                  {/* o02：容姿のせいではない（鏡の札に線が引かれる） */}
                  <Tag x={960} y={230} o={P('o02', 0.2, 0.4)} text="容姿のせい" color={DULL} size={60} w={600} strike={ramp(t, kw('o02', 'せいでは') - 0.1, kw('o02', 'せいでは') + 0.4)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o03：高い時計・香水・ブランドのスーツ → 全部ムダ ===== */}
          <Shot t={t} w={win('o03', 'o03', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.06, 1.0]}>
            {(() => {
              const items = [kw('o03', '高い時計'), kw('o03', '香水'), kw('o03', 'スーツ')];
              return (
                <>
                  {['高い時計', '香水', 'ブランドのスーツ'].map((s, i) => {
                    const p = ramp(t, items[i] - 0.6, items[i] - 0.1);
                    const x = 480 + i * 480;
                    return (
                      <div key={s} style={{position: 'absolute', left: x - 200, top: 200, width: 400, height: 520, borderRadius: 24, opacity: p, transform: `translateY(${(1 - out3(p)) * 80 + Math.sin(t * 1.3 + i) * 6}px)`,
                        background: 'linear-gradient(170deg, rgba(58,36,20,0.9), rgba(16,10,6,0.95))', border: `2px solid ${C.gold}`, boxShadow: `0 0 40px rgba(255,170,80,0.3)`}}>
                        <svg width={400} height={380} style={{position: 'absolute', left: 0, top: 20}}>
                          {i === 0 ? <Watch x={200} y={190} s={1.5} t={t} /> : i === 1 ? <Perfume x={200} y={230} s={1.5} t={t} /> : <Suit x={200} y={200} s={1.4} />}
                        </svg>
                        <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: SERIFB, fontSize: 44, color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap'}}>{s}</div>
                      </div>
                    );
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== o04〜o05：色気を出そうと頑張る男＝「必死なおじさん」。力みメーターが赤く上がる ===== */}
          <Shot t={t} w={win('o04', 'o05', 0.3, 0.4)} enter="blur" exit="whipL" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const tense = ramp(t, S('o04') + 0.6, kw('o04', '必死なおじさん'));
              const away = P('o04', 2.0, 0.8);
              const jit = Math.sin(t * 38) * 3 * tense;
              return (
                <>
                  <BarBack t={t} id="a3" counter={860} lamps={[620, 1300]} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(${jit},0)`}>
                      <Fig t={t} x={760} y={860} s={2.6} color={MAN} lean={-0.35 * tense} />
                      <Tense t={t} x={760} y={480} o={tense} s={1.6} />
                      <Sweat t={t} x={810} y={380} o={tense} />
                      <Watch x={735} y={600} s={0.3} t={t} />
                      <g transform="translate(870,450)" opacity={tense}>{[0, 1, 2].map((i) => { const q = (t * 0.7 + i / 3) % 1; return <circle key={i} cx={q * 80} cy={-q * 60} r={10 + q * 26} fill="rgba(255,214,150,0.22)" opacity={1 - q} />; })}</g>
                    </g>
                    <Fig t={t} x={1320} y={860} s={2.4} color={WOMAN} female dir={away > 0.5 ? 1 : -1} lean={0.2 * away} ph={2} />
                    <Glass x={1080} y={856} s={1.2} />
                  </svg>
                  <Tag x={760} y={170} o={ramp(t, kw('o04', '必死なおじさん', false) - 0.2, kw('o04', '必死なおじさん') + 0.1)} text="必死なおじさん" color={NG} size={56} w={560} />
                  <Say x={1360} y={190} p={P('o04', 2.4, 0.4)} lines={['……']} size={50} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== o06〜o07：女性が思わず目で追ってしまう男（まだ伏せる） ===== */}
          <Shot t={t} w={win('o06', 'o07', 0.3, 0.4)} enter="whipL" exit="blur" cam={[1.04, 1.0]}>
            {(() => {
              const sc = P('o06', 0.3, 2.2);
              const targets = [[760, 520], [1140, 520], [1540, 520]] as const;
              const k = Math.min(2, Math.floor(sc * 3));
              const lock = P('o06', 2.4, 0.5);
              return (
                <>
                  <BarBack t={t} id="a4" counter={860} lamps={[760, 1540]} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={330} y={860} s={2.4} color={WOMAN} female />
                    {targets.map(([x], i) => (
                      <Fig key={i} t={t} x={x} y={860} s={2.2} color={i === 2 ? mix(MAN, AMBER, 0.45 * lock) : DULL} dir={-1} ph={i * 1.3} o={i === 2 ? 1 : 0.8 - 0.3 * lock} />
                    ))}
                    {lock > 0 && <ellipse cx={1540} cy={640} rx={170} ry={280} fill={AMBER} opacity={0.12 * lock} style={{filter: 'blur(30px)'}} />}
                    <Gaze t={t} x1={360} y1={478} x2={lock > 0.1 ? 1540 : targets[k][0]} y2={480} p={lock > 0.1 ? lock : ramp((sc * 3) % 1, 0, 0.6)} />
                  </svg>
                  <div style={{position: 'absolute', left: 1490, top: 250, width: 100, textAlign: 'center', fontFamily: SERIF, fontSize: 110, color: C.goldHi, opacity: lock, textShadow: `0 0 30px ${AMBER2}`, transform: `scale(${1 + 0.06 * Math.sin(t * 5)})`}}>？</div>
                  <Tag x={960} y={150} o={P('o06', 0.2, 0.4) * (1 - P('o07', 0, 0.3))} text="思わず目で追ってしまう男" color={AMBER} size={50} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o08〜o09：顔も服も同じ2人。たった「ある一点」（？）で、選ばれる回数が激変 ===== */}
          <Shot t={t} w={win('o08', 'o09', 0.3, 0.4)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const same = P('o08', 0.2, 0.5);
              const one = ramp(t, kw('o08', 'ある一点', false) - 0.2, kw('o08', 'ある一点') + 0.2);
              const boom = ramp(t, kw('o08', '激変', false) - 0.3, kw('o08', '激変') + 0.8);
              const tonight = P('o09', 0, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={700} ry={40} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={520} y={880} s={2.6} color={MAN} o={same} />
                    <Fig t={t} x={1400} y={880} s={2.6} color={MAN} o={same} />
                    {/* 選ばれる回数（ハートの山。数字は出さない） */}
                    {Array.from({length: 2}, (_, i) => <Heart key={`l${i}`} x={440 + i * 70} y={300} s={0.9} color={WOMAN} o={ramp(t, kw('o08', '女性に') - 0.2 + i * 0.2, kw('o08', '女性に') + i * 0.2) * 0.8} />)}
                    {Array.from({length: 12}, (_, i) => {
                      const p = ramp(t, kw('o08', '激変', false) - 0.3 + i * 0.06, kw('o08', '激変', false) + i * 0.06);
                      return <Heart key={`r${i}`} x={1250 + (i % 4) * 100} y={330 - Math.floor(i / 4) * 80 - (1 - p) * 60} s={0.95} color={C.crimsonHi} o={p} />;
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: 860, top: 420, width: 200, textAlign: 'center', fontFamily: SERIF, fontSize: 130, color: C.ink, opacity: same * (1 - one)}}>＝</div>
                  <Tag x={960} y={250} o={same * (1 - one)} text="顔も服も同じ" color={C.gold} size={44} w={500} />
                  <QCard t={t} x={960} y={330} p={one} w={240} h={320} />
                  <Tag x={960} y={680} o={one} text="ある一点" color={AMBER} size={48} w={400} />
                  <Tag x={1400} y={120} o={boom * (1 - tonight)} text="選ばれる回数が激変" color={C.crimsonHi} size={44} w={600} />
                  {/* o09：今夜から変えられる（夜の窓と月） */}
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: tonight}}>
                    <g transform="translate(960,150)">
                      <circle r={60} fill="#ffe6b0" style={{filter: `drop-shadow(0 0 30px ${AMBER})`}} />
                      <circle cx={26} cy={-14} r={52} fill="#141a30" />
                    </g>
                  </svg>
                  <Tag x={1400} y={120} o={tonight} text="今夜から変えられる" color={C.goldHi} size={48} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o10：ある一点 → 2つのポイント → 4つのこと（すべて ？ で伏せる） ===== */}
          <Shot t={t} w={win('o10', 'o10', 0.3, 0.4)} enter="whipL" exit="iris" cam={[1.0, 1.04]}>
            {(() => {
              const c1 = P('o10', 0, 0.5), c2 = ramp(t, kw('o10', '2つのポイント', false) - 0.3, kw('o10', '2つのポイント', false) + 0.3), c3 = ramp(t, kw('o10', '4つのこと', false) - 0.3, kw('o10', '4つのこと', false) + 0.3);
              const col = (x: number, p: number, title: string, n: number, cw: number, ch: number) => (
                <div style={{position: 'absolute', left: x - 260, top: 170, width: 520, opacity: p, transform: `translateY(${(1 - out3(p)) * 50}px)`}}>
                  <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 52, color: C.goldHi, letterSpacing: 4, whiteSpace: 'nowrap'}}>{title}</div>
                  <div style={{position: 'relative', height: 600}}>
                    {Array.from({length: n}, (_, i) => {
                      const cols = n === 4 ? 2 : n;
                      const cx = 260 + ((i % cols) - (cols - 1) / 2) * (cw + 24), cy = 40 + Math.floor(i / cols) * (ch + 24) + (n === 1 ? 60 : n === 2 ? 60 : 0);
                      return <QCard key={i} t={t} x={cx} y={cy} p={ramp(t, (n === 1 ? S('o10') : n === 2 ? kw('o10', '2つのポイント', false) : kw('o10', '4つのこと', false)) - 0.2 + i * 0.15, (n === 1 ? S('o10') : n === 2 ? kw('o10', '2つのポイント', false) : kw('o10', '4つのこと', false)) + 0.3 + i * 0.15)} w={cw} h={ch} ph={i} size={cw * 0.6} />;
                    })}
                  </div>
                </div>
              );
              return (
                <>
                  {col(380, c1, 'ある一点', 1, 220, 300)}
                  {col(960, c2, '2つのポイント', 2, 190, 260)}
                  {col(1540, c3, '4つのこと', 4, 170, 230)}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[[c2, 600], [c3, 1180]].map(([p, x], i) => (
                      <g key={i} opacity={p} transform={`translate(${x + Math.sin(t * 3) * 6},520)`}>
                        <path d="M0,-30 L80,0 L0,30 Z" fill={AMBER} />
                        <rect x={-60} y={-8} width={70} height={16} fill={AMBER} />
                      </g>
                    ))}
                  </svg>
                  <Tag x={960} y={830} o={ramp(t, kw('o10', '隠れて', false) - 0.2, kw('o10', '隠れて', false) + 0.2)} text="色気のある男だけがやっている" color={AMBER} size={40} w={760} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o11〜o12：「色気の正体」（？）／色気が出る40代・50代 と ただのおじさん ===== */}
          <Shot t={t} w={[S('o11') - 0.3, E('o12') + 0.3]} enter="iris" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const sp = P('o12', 0.2, 0.7);
              const div = ramp(t, kw('o12', '決定的な違い', false) - 0.3, kw('o12', '決定的な違い') + 0.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d={`M${960 - 520 * sp},40 L${860 - 520 * sp},880 L${1060 - 520 * sp},880 Z`} fill={AMBER} opacity={0.1 + 0.03 * Math.sin(t * 3)} />
                    <ellipse cx={960 - 520 * sp} cy={880} rx={220} ry={30} fill={AMBER} opacity={0.18} />
                    <Fig t={t} x={960 - 520 * sp} y={880} s={2.7} color={mix(MAN, AMBER, 0.4)} />
                    <Fig t={t} x={960 + 520 * sp} y={880} s={2.7} color={DULL} droop={0.6} o={sp} ph={1.5} />
                    <line x1={960} y1={160} x2={960} y2={900} stroke={AMBER} strokeWidth={4} opacity={div} strokeDasharray={`${740 * div} 2000`} style={{filter: `drop-shadow(0 0 12px ${AMBER})`}} />
                  </svg>
                  <div style={{position: 'absolute', left: 1140 - 520 * sp - 60, top: 300, width: 120, textAlign: 'center', fontFamily: SERIF, fontSize: 110, color: C.goldHi, opacity: P('o11', 0.6, 0.5) * (1 - sp), textShadow: `0 0 30px ${AMBER2}`}}>？</div>
                  <Tag x={960} y={130} o={P('o11', 0.4, 0.4) * (1 - sp)} text="色気の正体" color={AMBER} size={58} w={500} />
                  <Tag x={440} y={150} o={sp} text="色気が出る40代・50代" color={AMBER} size={42} w={560} />
                  <Tag x={1480} y={150} o={sp} text="ただのおじさん" color={DULL} size={42} w={460} />
                  <Tag x={960} y={60} o={div} text="決定的な違い" color={C.goldHi} size={40} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：夜のバーの琥珀色。「色気が出る男と」「ただのおじさん」 ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.05, 1.0]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 1.0), p2 = ramp(t, tA + 0.8, tA + 1.6), p3 = ramp(t, tA + 1.6, tA + 2.4), p4 = ramp(t, tA + 2.2, tA + 3.2);
              return (
                <AbsoluteFill>
                  <BarBack t={t} id="ti" counter={900} lamps={[300, 1620]} o={0.85} />
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 55% 45% at 50% 42%, rgba(255,150,60,0.18) 0%, transparent 70%)'}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={p4}>
                      <ellipse cx={240} cy={900} rx={150} ry={22} fill={AMBER} opacity={0.25} />
                      <Fig t={t} x={240} y={900} s={2.4} color={mix(MAN, AMBER, 0.45)} />
                      <Fig t={t} x={1680} y={900} s={2.4} color={DULL} droop={0.7} dir={-1} ph={1.2} />
                    </g>
                    <g transform={`translate(960,470) rotate(${t * 4})`} opacity={0.25 * p1}>
                      <circle r={500} fill="none" stroke={AMBER} strokeWidth={1.5} strokeDasharray="6 14" />
                    </g>
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center', marginTop: -140}}>
                      <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, marginBottom: 36, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 108, color: C.ink, letterSpacing: 6, opacity: p2, transform: `translateX(${(1 - p2) * -40}px)`, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,170,80,0.35)'}}>
                        <span style={{color: C.goldHi}}>色気</span>が出る男と
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 132, letterSpacing: 6, marginTop: 18, opacity: p3, transform: `scale(${1.25 - 0.25 * out3(p3)})`, whiteSpace: 'nowrap',
                        background: `linear-gradient(100deg, ${C.goldHi} 0%, ${AMBER} 45%, ${AMBER2} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,150,60,0.55))'}}>ただのおじさん</div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c0')} b={E('c0') + 0.2} no="通説の否定" num="00" title={['「色気は顔で決まる」', '「経験と持ち物でにじみ出る」', 'どちらも的外れ']} size={64} color={AMBER} />

          {/* ===== 001〜004：通説1「色気は顔で決まる」→ あきらめる ===== */}
          <Shot t={t} w={win('001', '004', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const give = P('004', 0, 0.8);
              return (
                <>
                  <WordCard t={t} x={540} y={200} p={P('001', 0, 0.5)} flip={P('002', 0, 0.6)} back="1" front={['色気は', '顔で決まる']} size={66} />
                  <WordCard t={t} x={540 + 640 * (1 - P('002', 0, 0.6))} y={200} p={P('001', 0.5, 0.5) * (1 - P('002', 0, 0.4))} flip={0} back="2" front={['']} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={1340} cy={880} rx={200} ry={26} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={1340 + 160 * give} y={880} s={2.4} color={MAN} o={P('002', 0.2, 0.5) * (1 - 0.4 * give)} droop={0.3 + 0.7 * give} dir={give > 0.1 ? 1 : -1} walk={give > 0 && give < 1 ? 1 : 0} />
                  </svg>
                  <Say x={1320} y={170} p={P('003', 0, 0.4) * (1 - P('004', 0, 0.3))} lines={['どうせイケメンにしか', '色気は出ない']} size={46} think />
                  <Tag x={1340} y={200} o={P('004', 0.2, 0.4)} text="最初からあきらめる" color={DULL} size={46} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 005〜007：通説2「人生経験や持ち物でにじみ出る」→ 年月と高級品 ===== */}
          <Shot t={t} w={win('005', '007', 0.3, 0.35)} enter="whipL" exit="punch" cam={[1.0, 1.05, 0, 20]}>
            {(() => {
              const yrs = P('006', 0, 2.2);
              const dress = [kw('007', '高いスーツ'), kw('007', 'いい時計'), kw('007', '香水')];
              const shine = ramp(t, kw('007', '大人の色気', false) - 0.2, kw('007', '大人の色気') + 0.2);
              return (
                <>
                  <WordCard t={t} x={520} y={200} p={P('005', 0, 0.5)} flip={P('005', 0.3, 0.6)} back="2" front={['色気は', '人生経験や持ち物で', 'にじみ出る']} size={50} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={1320} cy={880} rx={220} ry={26} fill="rgba(0,0,0,0.4)" />
                    {shine > 0 && <ellipse cx={1320} cy={640} rx={200} ry={300} fill={C.goldHi} opacity={0.12 * shine} style={{filter: 'blur(30px)'}} />}
                    <Fig t={t} x={1320} y={880} s={2.6} color={mix(MAN, C.goldHi, 0.3 * shine)} o={P('006', 0, 0.5)} />
                    {/* 年月（ページがめくれる） */}
                    <g transform="translate(1660,300)" opacity={W('006', 0, E('006') + 0.3)}>
                      {[0, 1, 2, 3].map((i) => {
                        const q = cl(yrs * 4 - i);
                        return (
                          <g key={i} transform={`rotate(${-q * 70},-70,-80)`} opacity={1 - q * 0.9}>
                            <rect x={-70} y={-80} width={140} height={150} rx={10} fill="#f3ece0" stroke={C.gold} strokeWidth={3} />
                            <rect x={-70} y={-80} width={140} height={34} rx={8} fill={C.crimson} />
                          </g>
                        );
                      })}
                    </g>
                    {[0, 1, 2].map((i) => {
                      const p = ramp(t, dress[i] - 0.5, dress[i]);
                      if (p <= 0) return null;
                      const tx = [1180, 1460, 1480][i], ty = [260, 300, 520][i];
                      return (
                        <g key={i} opacity={p} transform={`translate(${(1 - p) * 200},0)`}>
                          {i === 0 ? <Suit x={tx} y={ty} s={0.7} /> : i === 1 ? <Watch x={tx} y={ty} s={0.55} t={t} /> : <Perfume x={tx} y={ty} s={0.6} t={t} />}
                        </g>
                      );
                    })}
                  </svg>
                  <Tag x={1660} y={430} o={W('006', 0.2, E('006') + 0.3)} text="苦労を重ねれば" color={C.gold} size={36} w={340} />
                  <Tag x={1320} y={150} o={shine} text="大人の色気？" color={C.goldHi} size={50} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 008〜009：女性は虚構を見抜く。メッキが剥がれる ===== */}
          <Shot t={t} w={win('008', '009', 0.3, 0.35)} enter="punch" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const see = ramp(t, hiAt, hiAt + 1.2);
              const crack = ramp(t, kw('009', '一瞬で', false) - 0.1, kw('009', '剥がされます') + 0.2);
              const shards = Array.from({length: 18}, (_, i) => ({a: (i / 18) * Math.PI * 2, d: 60 + (i * 37) % 90, r: 14 + (i * 13) % 18}));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={760} cy={880} rx={220} ry={26} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={760} y={880} s={2.7} color={DULL} droop={0.4 * crack} />
                    <g opacity={1 - crack}><Fig t={t} x={760} y={880} s={2.7} color={C.goldHi} /></g>
                    {crack > 0 && crack < 1 && shards.map((sd, i) => (
                      <path key={i} transform={`translate(${760 + Math.cos(sd.a) * sd.d * (1 + crack * 3)},${640 + Math.sin(sd.a) * sd.d * 1.6 + crack * crack * 300}) rotate(${crack * 400 + i * 30})`}
                        d={`M0,${-sd.r} L${sd.r},${sd.r * 0.6} L${-sd.r},${sd.r * 0.7} Z`} fill={C.goldHi} opacity={1 - crack} />
                    ))}
                    <Fig t={t} x={1460} y={880} s={2.4} color={WOMAN} female dir={-1} o={see} ph={2} />
                    {/* 見抜く視線（体を上から下へなめる光の線） */}
                    {see > 0 && crack < 0.5 && <rect x={560} y={330 + ((t - hiAt) * 260) % 560} width={400} height={6} fill={AMBER} opacity={0.7 * (1 - crack * 2)} style={{filter: `drop-shadow(0 0 12px ${AMBER})`}} />}
                  </svg>
                  <Tag x={760} y={150} o={see * (1 - crack)} text="高級品で着飾っても" color={C.goldHi} size={44} w={520} />
                  <Tag x={1460} y={330} o={see} text="すぐに見抜く" color={AMBER} size={44} w={400} />
                  <Tag x={760} y={150} o={crack} text="メッキは一瞬で剥がされる" color={NG} size={46} w={680} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 010：容姿で決まるなら、同じ顔の男が選ばれたり選ばれなかったりしない ===== */}
          <Shot t={t} w={win('010', '010', 0.3, 0.35)} enter="whipL" exit="zoom" cam={[1.04, 1.0]}>
            {(() => {
              const a1 = kw('010', '選ばれたり'), a2 = kw('010', '選ばれなかったり');
              const yes = ramp(t, a1 - 0.4, a1), no = ramp(t, a2 - 0.5, a2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={640} ry={34} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={600} y={880} s={2.6} color={MAN} />
                    <Fig t={t} x={1320} y={880} s={2.6} color={MAN} ph={0.8} />
                    <Heart x={600} y={200} s={2.0} color={C.crimsonHi} o={yes} />
                    <g transform="translate(1320,200)" opacity={no}><circle r={60} fill="none" stroke={NG} strokeWidth={8} /><path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke={NG} strokeWidth={10} strokeLinecap="round" /></g>
                  </svg>
                  <Tag x={960} y={130} o={P('010', 0, 0.4)} text="同じ顔なのに" color={C.gold} size={50} w={500} />
                  <Tag x={600} y={290} o={yes} text="選ばれる" color={C.crimsonHi} size={36} w={300} />
                  <Tag x={1320} y={290} o={no} text="選ばれない" color={DULL} size={36} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 011〜012：40年、50年生きてきた → 色気はあふれているはず → 現実は？ ===== */}
          <Shot t={t} w={win('011', '012', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const y40 = kw('011', '40年', false), y50 = kw('011', '50年', false);
              const ghost = ramp(t, kw('011', 'あふれて', false) - 0.3, kw('011', 'あふれて') + 0.2);
              const real = P('012', 0, 0.8);
              const n = t < y50 ? 40 : 50;
              const lvl = 0.92 * ghost * (1 - real) + 0.08;
              return (
                <>
                  <div style={{position: 'absolute', left: 160, top: 260, width: 700}}>
                    <CountUp t={t} a={t < y50 ? y40 - 0.3 : y50 - 0.5} to={n} unit="年" label="生きてきた年月" size={200} dur={t < y50 ? 0.9 : 0.6} />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <defs>
                      <clipPath id="a11jar"><path d="M1180,260 L1180,840 Q1180,880 1220,880 L1500,880 Q1540,880 1540,840 L1540,260 Z" /></clipPath>
                    </defs>
                    <g clipPath="url(#a11jar)">
                      <rect x={1180} y={880 - 620 * lvl} width={360} height={620} fill={real > 0.5 ? DULL : C.goldHi} opacity={0.55} />
                      <path d={`M1180,${880 - 620 * lvl} q45,${-10 * Math.sin(t * 3)} 90,0 t90,0 t90,0 t90,0`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
                    </g>
                    <path d="M1180,230 L1180,840 Q1180,880 1220,880 L1500,880 Q1540,880 1540,840 L1540,230" fill="none" stroke="rgba(255,245,230,0.85)" strokeWidth={6} />
                    {ghost > 0 && real < 1 && [0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={1200 + i * 150} cy={240 + q * 120} r={14} fill={C.goldHi} opacity={(1 - q) * ghost * (1 - real)} />; })}
                  </svg>
                  <Tag x={1360} y={120} o={1} text="色気" color={C.goldHi} size={54} w={300} />
                  <Tag x={1360} y={520} o={ghost * (1 - real)} text="あふれているはず" color={C.goldHi} size={40} w={440} />
                  <Tag x={1360} y={520} o={real} text="現実は？" color={NG} size={48} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 013〜015：飲み会。視線はイケメンでも高い時計の男でもなく「あの男」へ ===== */}
          <Shot t={t} w={win('013', '015', 0.3, 0.4)} enter="whipL" exit="iris" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const g1 = ramp(t, kw('013', 'イケメンの男', false) - 0.3, kw('013', 'イケメンの男') + 0.1);
              const g2 = ramp(t, kw('013', '時計をした男', false) - 0.3, kw('013', '時計をした男') + 0.1);
              const lock = P('014', 0, 0.6);
              const zoomM = P('015', 0, 1.0);
              const tgt = lock > 0.05 ? 1560 : g2 > 0.05 ? 1180 : 800;
              const pp = lock > 0.05 ? lock : g2 > 0.05 ? g2 : g1;
              return (
                <>
                  <BarBack t={t} id="a6" counter={760} lamps={[800, 1560]} o={0.7} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[[800, 'イケメン'], [1180, '時計'], [1560, 'あの男']].map(([x, k], i) => (
                      <Bust key={i} t={t} x={x as number} y={640} s={1.6} color={i === 2 ? mix(MAN, AMBER, 0.5 * lock) : i === 0 ? '#e3e8f5' : '#b9c2d8'} ph={i} o={i === 2 ? 1 : 1 - 0.35 * lock} />
                    ))}
                    {lock > 0 && <ellipse cx={1560} cy={580} rx={160} ry={190} fill={AMBER} opacity={0.18 * lock} style={{filter: 'blur(26px)'}} />}
                    <Watch x={1280} y={700} s={0.4} t={t} />
                    <g opacity={g1}>{[0, 1, 2].map((i) => <path key={i} transform={`translate(${740 + i * 60},${500 - i * 20}) scale(${0.6 + 0.3 * Math.sin(t * 4 + i)})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#fff" />)}</g>
                    <rect x={-400} y={760} width={2720} height={24} fill="#3a2414" />
                    <Bust t={t} x={260} y={640} s={1.6} color={WOMAN} female ph={2} />
                    <Bust t={t} x={460} y={660} s={1.5} color={WOMAN} female ph={3} />
                    <Gaze t={t} x1={290} y1={570} x2={tgt} y2={570} p={pp} />
                    <Gaze t={t} x1={490} y1={590} x2={tgt} y2={590} p={pp * 0.95} color={C.goldHi} />
                  </svg>
                  <Tag x={800} y={170} o={g1 * (1 - zoomM)} text="いちばんイケメン" color={DULL} size={38} w={420} strike={lock} />
                  <Tag x={1180} y={250} o={g2 * (1 - zoomM)} text="いちばん高い時計" color={DULL} size={38} w={420} strike={lock} />
                  <Tag x={1560} y={170} o={lock} text="あの男" color={AMBER} size={50} w={320} />
                  {/* 015：顔でも経験でもない。もっと目に見えるところ（中身は伏せる） */}
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: zoomM}}>
                    <g transform={`translate(${1560 + Math.sin(t * 1.6) * 60},${560 + Math.cos(t * 1.2) * 80})`}>
                      <circle r={90} fill="rgba(255,214,150,0.08)" stroke={C.goldHi} strokeWidth={6} />
                      <line x1={64} y1={64} x2={140} y2={140} stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" />
                      <text y={34} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill={C.goldHi}>？</text>
                    </g>
                  </svg>
                  <Tag x={800} y={330} o={zoomM} text="顔でも経験でもない" color={C.gold} size={42} w={520} />
                  <Tag x={800} y={430} o={ramp(t, kw('015', 'もっと', false) - 0.2, kw('015', 'もっと', false) + 0.3)} text="もっと目に見えるところ" color={AMBER} size={44} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 016：最後まで見る案内。鍵のかかった箱「色気を持つ男の本質」（中身は伏せる） ===== */}
          <Shot t={t} w={win('016', '016', 0.3, 0.35)} enter="zoom" exit="iris" cam={[1.0, 1.08, 0, -20]}>
            {(() => {
              const a1 = ramp(t, kw('016', '最後には', false) - 0.2, kw('016', '最後には', false) + 0.4);
              const a2 = ramp(t, kw('016', '他のチャンネル', false) - 0.2, kw('016', '他のチャンネル', false) + 0.4);
              const a3 = ramp(t, kw('016', '色気を持つ', false) - 0.3, kw('016', '色気を持つ', false) + 0.5);
              const a4 = ramp(t, kw('016', 'ぜひ', false) - 0.2, kw('016', 'ぜひ', false) + 0.4);
              const glow = 0.5 + 0.5 * Math.sin(t * 2.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={650} rx={420 + 30 * glow} ry={260 + 20 * glow} fill={AMBER} opacity={0.10 + 0.12 * a3} style={{filter: 'blur(40px)'}} />
                    <g transform={`translate(960,${650 + Math.sin(t * 1.3) * 8}) scale(0.72)`}>
                      <rect x={-260} y={-150} width={520} height={300} rx={18} fill="#1d1410" stroke={C.goldHi} strokeWidth={6} />
                      <rect x={-260} y={-150} width={520} height={70} rx={18} fill="#2a1d14" stroke={C.goldHi} strokeWidth={6} />
                      <g transform="translate(0,40)">
                        <rect x={-46} y={-20} width={92} height={80} rx={12} fill={C.goldHi} opacity={0.95} />
                        <path d="M-30,-20 L-30,-50 A30,30 0 0 1 30,-50 L30,-20" fill="none" stroke={C.goldHi} strokeWidth={12} />
                        <circle cx={0} cy={14} r={10} fill="#1d1410" />
                        <rect x={-4} y={14} width={8} height={26} fill="#1d1410" />
                      </g>
                      {[0, 1, 2, 3, 4, 5].map((i) => { const q = (t * 0.5 + i / 6) % 1; return <circle key={i} cx={-200 + i * 80} cy={-170 - q * 160} r={6} fill={C.goldHi} opacity={(1 - q) * a3} />; })}
                    </g>
                  </svg>
                  <Tag x={960} y={170} o={a1} text="この動画の最後に" color={C.gold} size={44} w={520} />
                  <Tag x={960} y={265} o={a2} text="他のチャンネルでは話していない" color={DULL} size={38} w={640} />
                  <Tag x={960} y={360} o={a3} text="色気を持つ男の本質" color={AMBER} size={60} w={640} />
                  <Tag x={960} y={850} o={a4} text="最後まで見てください" color={C.goldHi} size={40} w={520} />
                </>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" num="01" title={['女性は男を', '2つのポイントで採点する']} size={74} color={AMBER} />

          {/* ===== 101〜102：天秤「強さ」と「優しさ」。進化心理学の呼び名（1回だけ紹介） ===== */}
          <Shot t={t} w={win('101', '102', 0.3, 0.35)} enter="zoom" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const pL = ramp(t, kw('101', '「強さ」', false) - 0.2, kw('101', '「強さ」') + 0.1), pR = ramp(t, kw('101', '「優しさ」', false) - 0.2, kw('101', '「優しさ」') + 0.1);
              const en = P('102', 0.4, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Scale t={t} x={960} y={300} s={1.0} tilt={Math.sin(t * 1.1) * 4} lL={pL > 0 ? '強さ' : ''} lR={pR > 0 ? '優しさ' : ''} cL={STR} cR={KIND} hiL={pL} hiR={pR} o={P('101', 0, 0.5)} />
                  </svg>
                  <Tag x={960} y={150} o={P('101', 0.2, 0.4) * (1 - en)} text="女性の採点" color={AMBER} size={44} w={400} />
                  <Tag x={960} y={150} o={en} text="進化心理学の呼び名" color={C.gold} size={40} w={500} />
                  <Tag x={580} y={600} o={ramp(t, kw('102', 'グッドジーン', false) - 0.2, kw('102', 'グッドジーン', false) + 0.2)} text="グッドジーン" color={STR} size={44} w={380} />
                  <Tag x={1340} y={600} o={ramp(t, kw('102', 'グッドダッド', false) - 0.2, kw('102', 'グッドダッド', false) + 0.2)} text="グッドダッド" color={KIND} size={44} w={380} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 103〜106：2つのメーター。強さ＝堂々・決める・引っぱる／優しさ＝誠実・家族を大事に ===== */}
          <Shot t={t} w={win('103', '106', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const vS = ramp(t, S('103') + 0.3, E('104')), vK = ramp(t, S('105') + 0.3, E('106'));
              const lead = P('104', 0, 3.0);
              const chipsS = ['堂々としている', '自分で決める', '周りを引っぱる'], atS = [kw('104', '堂々'), kw('104', '自分で決めて'), kw('104', '引っぱる')];
              const chipsK = ['優しい', '誠実', '家族を大事に'], atK = [kw('106', '優しくて'), kw('106', '誠実'), kw('106', '家族')];
              return (
                <>
                  <Gauge t={t} x={200} y={160} v={vS} label="強さ" sub="グッドジーン" color={STR} o={P('103', 0, 0.5)} />
                  <Gauge t={t} x={1720} y={160} v={vK} label="優しさ" sub="グッドダッド" color={KIND} o={P('105', 0, 0.5)} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={620} ry={30} fill="rgba(0,0,0,0.4)" />
                    {/* 強さ：先頭に立って周りを引っぱる */}
                    <g opacity={P('103', 0.2, 0.5) * (1 - P('105', 0, 0.5))}>
                      <Fig t={t} x={760 + 220 * lead} y={880} s={2.6} color={mix(MAN, STR, 0.25)} walk={lead > 0 && lead < 1 ? 1 : 0} />
                      {[0, 1, 2].map((i) => <Fig key={i} t={t} x={520 - i * 120 + 220 * lead} y={880} s={1.6} color={DULL} walk={lead > 0 && lead < 1 ? 1 : 0} ph={i + 1} o={P('104', 2.0 + i * 0.2, 0.5)} />)}
                    </g>
                    {/* 優しさ：子どもと手をつなぎ、家族を大事にする */}
                    <g opacity={P('105', 0.1, 0.5)}>
                      <Fig t={t} x={860} y={880} s={2.6} color={mix(MAN, KIND, 0.25)} reach={0.15} />
                      <Fig t={t} x={1000} y={880} s={1.3} color={WOMAN} ph={2} dir={-1} />
                      <Fig t={t} x={1150} y={880} s={2.3} color={WOMAN} female ph={1} dir={-1} o={P('106', 2.0, 0.5)} />
                      <Heart x={1000} y={500} s={1.2} color={C.crimsonHi} o={P('106', 0.3, 0.4)} />
                    </g>
                  </svg>
                  {chipsS.map((s, i) => <Tag key={s} x={[640, 960, 1280][i]} y={140 + (i % 2) * 70} o={ramp(t, atS[i] - 0.5, atS[i] - 0.1) * (1 - P('105', 0, 0.4))} text={s} color={STR} size={40} w={360} />)}
                  {chipsK.map((s, i) => <Tag key={s} x={[640, 960, 1280][i]} y={140 + (i % 2) * 70} o={ramp(t, atK[i] - 0.4, atK[i])} text={s} color={KIND} size={40} w={360} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 107〜108：この2つは1人の男になかなかそろわない（片方が上がると片方が下がる） ===== */}
          <Shot t={t} w={win('107', '108', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.04, 1.0]}>
            {(() => {
              const sw = 0.5 + 0.42 * Math.sin((t - S('107')) * 2.2);
              const settle = P('108', 0.2, 1.0);
              const vS = sw * (1 - settle) + 0.95 * settle, vK = (1 - sw) * (1 - settle) + 0.2 * settle;
              return (
                <>
                  <Gauge t={t} x={560} y={180} v={vS} label="強さ" color={STR} h={460} />
                  <Gauge t={t} x={1360} y={180} v={vK} label="優しさ" color={KIND} h={460} blink={settle} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={180} ry={24} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={960} y={880} s={2.6} color={MAN} lean={(vS - vK) * 0.2} />
                  </svg>
                  <Tag x={960} y={110} o={P('107', 0.4, 0.4) * (1 - settle)} text="1人の男になかなかそろわない" color={AMBER} size={46} w={800} />
                  <Tag x={960} y={110} o={settle} text="アメリカの心理学者・進化の理論" color={C.gold} size={38} w={760} />
                  <Tag x={1360} y={760} o={ramp(t, kw('108', '手をかける', false) - 0.3, kw('108', '手をかける') + 0.2)} text="子育てに手をかけるとは限らない" color={DULL} size={34} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 109〜111：ネットでよく聞く「アルファ」と「ベータ」（群れの図） ===== */}
          <Shot t={t} w={win('109', '111', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.05, -20, 20]}>
            {(() => {
              const al = P('110', 0, 0.5), be = P('111', 0, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={760} cy={880} rx={560} ry={30} fill="rgba(0,0,0,0.4)" />
                    {/* 群れ：後ろに並ぶ男たち */}
                    {[0, 1, 2, 3].map((i) => <Fig key={i} t={t} x={300 + i * 130} y={860 - (i % 2) * 20} s={1.7} color={i === 3 ? mix(DULL, KIND, 0.6 * be) : DULL} ph={i * 1.1} o={P('109', 0.3 + i * 0.15, 0.5)} />)}
                    {al > 0 && <ellipse cx={1020} cy={600} rx={200} ry={320} fill={STR} opacity={0.12 * al} style={{filter: 'blur(30px)'}} />}
                    <Fig t={t} x={1020} y={880} s={3.0} color={mix(MAN, STR, 0.3 * al)} o={P('109', 0.2, 0.5)} />
                    <Fig t={t} x={1620} y={880} s={2.4} color={WOMAN} female dir={-1} ph={2} o={P('109', 0.5, 0.5)} />
                    {al > 0 && be < 0.5 && [0, 1].map((i) => { const q = ((t - S('110') + i * 0.7) % 1.4) / 1.4; return <Heart key={i} x={1580 - 480 * q} y={480 - Math.sin(q * Math.PI) * 120} s={1.0} color={C.crimsonHi} o={Math.sin(q * Math.PI) * al * (1 - be)} />; })}
                    {be > 0 && [0, 1].map((i) => { const q = ((t - S('111') + i * 0.7) % 1.4) / 1.4; return <Heart key={i} x={690 + 860 * q} y={520 - Math.sin(q * Math.PI) * 160} s={0.9} color={KIND} o={Math.sin(q * Math.PI) * be} />; })}
                  </svg>
                  <Tag x={960} y={110} o={P('109', 0, 0.4)} text="ネットでよく聞く話" color={C.gold} size={38} w={480} />
                  <Tag x={1020} y={210} o={al} text="アルファ：群れのボス" color={STR} size={44} w={560} />
                  <Tag x={690} y={330} o={be} text="ベータ：2番手" color={KIND} size={42} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 112〜113：残酷な話。天秤が強さへ傾く ===== */}
          <Shot t={t} w={win('112', '113', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const tip = ramp(t, S('113'), S('113') + 1.0);
              return (
                <>
                  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(120,0,20,${0.35 * P('112', 0, 1)}) 100%)`}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Scale t={t} x={960} y={300} tilt={Math.sin(t * 1.1) * 3 * (1 - tip) + 16 * out3(tip)} lL="強さ" lR="優しさ" cL={STR} cR={KIND} hiL={tip} />
                  </svg>
                  <Tag x={960} y={140} o={P('112', 0.2, 0.4)} text="初対面" color={NG} size={46} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 114〜116：イギリスの調査（584人）。男らしく加工した顔。短い付き合いほど強く ===== */}
          <Shot t={t} w={win('114', '116', 0.3, 0.35)} enter="whipL" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const a0 = kw('114', '584人', false) - 0.4;
              const grid = 1 - P('115', 0, 0.6);
              const faces = P('115', 0.2, 0.6);
              const pref = ramp(t, kw('115', '好みました', false) - 0.3, kw('115', '好みました'));
              const sh = P('116', 0.2, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: grid}}>
                    {dots584.map((d, i) => {
                      const p = ramp(t, a0 + (i / 584) * 1.4 + d.d * 0.3, a0 + (i / 584) * 1.4 + d.d * 0.3 + 0.2);
                      return <circle key={i} cx={1000 + d.c * 30} cy={230 + d.r * 26 + Math.sin(t * 1.5 + d.ph) * 1.5} r={8} fill={WOMAN} opacity={0.85 * p} />;
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: 140, top: 300, width: 760, opacity: grid}}>
                    <CountUp t={t} a={a0} to={584} unit="人" label="イギリスの研究チームが追った女性" size={220} dur={1.4} />
                  </div>
                  {/* 115：そのままの顔 と 男らしく加工した顔（顔なし） */}
                  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: faces}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <HeadSil t={t} x={620} y={560} s={1.5} color={DULL} />
                      <HeadSil t={t} x={1300} y={560} s={1.5} masc color={mix(MAN, STR, 0.25)} glow={pref} ph={1} />
                      {pref > 0 && [0, 1, 2].map((i) => { const q = ((t - S('115') + i * 0.5) % 1.5) / 1.5; return <Heart key={i} x={960 + 220 * q} y={300 - Math.sin(q * Math.PI) * 60} s={1.0} color={C.crimsonHi} o={Math.sin(q * Math.PI) * pref} />; })}
                    </svg>
                    <Tag x={620} y={130} o={1} text="そのまま" color={DULL} size={42} w={320} />
                    <Tag x={1300} y={130} o={1} text="男らしく加工" color={STR} size={42} w={380} />
                  </div>
                  {/* 116：短い付き合いの相手を選ぶときほど、好みが強く出る */}
                  <div style={{position: 'absolute', left: 1500, top: 300, width: 400, opacity: sh}}>
                    {[['短い付き合い', 1], ['長い付き合い', 0]].map(([s, k], i) => (
                      <div key={i} style={{marginTop: i ? 40 : 0, padding: '18px 10px', borderRadius: 14, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, letterSpacing: 2, whiteSpace: 'nowrap',
                        color: k ? '#fff' : C.dim, border: `2px solid ${k ? STR : 'rgba(243,236,224,0.3)'}`, background: k ? 'rgba(255,107,90,0.16)' : 'rgba(8,10,20,0.6)', boxShadow: k ? `0 0 ${24 + 10 * Math.sin(t * 5)}px rgba(255,107,90,0.5)` : undefined}}>
                        {s}
                        <div style={{margin: '12px auto 0', height: 10, borderRadius: 5, width: k ? 300 * out3(sh) : 120 * out3(sh), background: k ? STR : DULL}} />
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 117〜120：排卵が近い時期（概念図・数字なし）。カリスマの男に「いい父親になりそう」 → おまけ ===== */}
          <Shot t={t} w={win('117', '120', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.05, 10, -10]}>
            {(() => {
              const cyc = P('118', 0, 0.8);
              const hi = ramp(t, kw('118', '排卵が近い', false) - 0.2, kw('118', '時期の女性') + 0.2);
              const dad = ramp(t, kw('118', 'いい父親', false) - 0.3, kw('118', 'なりそうだ') + 0.2);
              const bonus = P('119', 0.2, 0.6), none = P('120', 0.2, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 周期の輪（目盛り・数字なし）。一部の弧が光る */}
                    <g transform="translate(420,420)" opacity={cyc}>
                      <circle r={200} fill="none" stroke="rgba(255,245,230,0.25)" strokeWidth={22} />
                      <circle r={200} fill="none" stroke={WOMAN} strokeWidth={22} strokeDasharray={`${2 * Math.PI * 200 * 0.18 * hi} 2000`} transform={`rotate(${-120})`} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${WOMAN})`}} />
                      <g transform={`rotate(${t * 20})`}><circle cx={0} cy={-200} r={14} fill="#fff" /></g>
                    </g>
                    <Fig t={t} x={420} y={560} s={1.4} color={WOMAN} female o={cyc} />
                    <ellipse cx={1520} cy={880} rx={360} ry={26} fill="rgba(0,0,0,0.4)" />
                    {dad > 0 && <ellipse cx={1320} cy={600} rx={170} ry={300} fill={AMBER} opacity={0.14 * dad} style={{filter: 'blur(28px)'}} />}
                    <Fig t={t} x={1320} y={880} s={2.5} color={mix(MAN, STR, 0.3)} o={P('117', 0.3, 0.5)} />
                    <Fig t={t} x={1720} y={880} s={2.3} color={mix(MAN, KIND, 0.3)} droop={0.2 + 0.4 * none} o={P('117', 0.5, 0.5)} ph={2} />
                  </svg>
                  <Tag x={420} y={130} o={hi} text="排卵が近い時期" color={WOMAN} size={42} w={440} />
                  <Tag x={1320} y={170} o={P('117', 0.3, 0.4)} text="カリスマのある男" color={STR} size={38} w={420} />
                  <Tag x={1720} y={250} o={P('117', 0.5, 0.4)} text="誠実で優しい男" color={KIND} size={38} w={400} />
                  {/* 「いい父親になりそう」の札がカリスマの男へ */}
                  <div style={{position: 'absolute', left: 820 + 500 * out3(dad) - 230, top: 430 - 130 * out3(dad), width: 460, opacity: dad * (1 - bonus), textAlign: 'center'}}>
                    <span style={{display: 'inline-block', padding: '14px 26px', borderRadius: 30, background: 'rgba(255,214,150,0.18)', border: `2px solid ${C.goldHi}`, fontFamily: SERIFB, fontSize: 38, color: C.goldHi, whiteSpace: 'nowrap'}}>「いい父親になりそう」</span>
                  </div>
                  <Tag x={1320} y={300} o={bonus} text="＋優しさ（おまけ）" color={C.goldHi} size={40} w={460} />
                  <Tag x={1720} y={360} o={none} text="おまけなし" color={DULL} size={38} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 121：ここから先はデータではなく、このチャンネルが見てきた現実 ===== */}
          <Shot t={t} w={win('121', '121', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const sw = P('121', 0.8, 0.9);
              return (
                <>
                  <div style={{position: 'absolute', left: 560, top: 200, width: 800, height: 520, borderRadius: 20, background: 'linear-gradient(170deg, #1d2440, #0d1122)', border: `2px solid ${C.gold}`,
                    opacity: 1 - sw, transform: `translateX(${-sw * 900}px) rotate(${-sw * 12}deg)`}}>
                    <svg width={800} height={520}>
                      <line x1={80} y1={440} x2={740} y2={440} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                      <line x1={80} y1={440} x2={80} y2={80} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={130 + i * 120} y={440 - (100 + ((i * 53) % 220))} width={70} height={100 + ((i * 53) % 220)} fill={i % 2 ? C.gold : STR} opacity={0.6} />)}
                    </svg>
                    <div style={{position: 'absolute', left: 0, right: 0, top: -70, textAlign: 'center', fontFamily: SERIFB, fontSize: 48, color: C.gold, letterSpacing: 6}}>データ</div>
                  </div>
                  <div style={{opacity: sw}}>
                    <BarBack t={t} id="a8" counter={860} lamps={[700, 1220]} />
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <Fig t={t} x={760} y={860} s={2.2} color={MAN} />
                      <Fig t={t} x={1160} y={860} s={2.1} color={WOMAN} female dir={-1} ph={2} />
                      <Glass x={960} y={856} s={1.1} />
                    </svg>
                  </div>
                  <Tag x={960} y={120} o={sw} text="このチャンネルが見てきた現実" color={AMBER} size={50} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 122〜126：「いい人」で終わる男＝優しさだけ満タン・強さが空 ===== */}
          <Shot t={t} w={win('122', '126', 0.3, 0.35)} enter="whipL" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const chips = ['優しい', '誠実', '気がきく', '約束を守る'];
              const at = [kw('123', '優しい'), kw('123', '誠実'), kw('123', '気がきく'), kw('123', '約束を守る')];
              const empty = P('124', 0.3, 0.5);
              const dec = P('126', 0.2, 0.5);
              return (
                <>
                  <Gauge t={t} x={260} y={170} v={0.04} label="強さ" color={STR} h={480} blink={empty} o={P('122', 0, 0.5)} />
                  <Gauge t={t} x={1660} y={170} v={ramp(t, S('122') + 0.2, S('122') + 1.6)} label="優しさ" color={KIND} h={480} o={P('122', 0, 0.5)} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={200} ry={24} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={960} y={880} s={2.6} color={mix(MAN, KIND, 0.25)} droop={0.3 * dec} />
                  </svg>
                  <Tag x={960} y={130} o={P('122', 0.2, 0.4) * (1 - P('123', 0, 0.3))} text="「いい人」で終わる男" color={KIND} size={50} w={620} />
                  {chips.map((s, i) => <Tag key={s} x={[640, 1280, 640, 1280][i]} y={[220, 220, 360, 360][i]} o={ramp(t, at[i] - 0.4, at[i]) * (1 - dec)} text={`✓ ${s}`} color={KIND} size={40} w={360} />)}
                  <Tag x={260} y={760} o={empty * (1 - dec)} text="まったく見えない" color={NG} size={36} w={380} />
                  <Tag x={960} y={150} o={dec} text="原因：決められない" color={NG} size={52} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 127〜130：意思表示。決められない男と決める男の会話（吹き出し） ===== */}
          <Shot t={t} w={win('127', '130', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.03]}>
            {(() => {
              const q1 = P('128', 0, 0.4), a1 = ramp(t, kw('128', '「どっちでも', false) - 0.2, kw('128', '「どっちでも', false) + 0.2), x1 = ramp(t, kw('128', '言わない', false) - 0.2, kw('128', '言わない') + 0.1);
              const a2 = P('129', 0, 0.4);
              const q3 = P('130', 0, 0.4), x3 = ramp(t, kw('130', '聞く前に', false) - 0.2, kw('130', '聞く前に')), a3 = ramp(t, kw('130', '「来週', false) - 0.2, kw('130', '「来週', false) + 0.2);
              const panel = (x: number, title: string, col: string, o: number) => (
                <div style={{position: 'absolute', left: x, top: 110, width: 820, height: 760, borderRadius: 26, opacity: o, background: 'rgba(10,12,24,0.6)', border: `2px solid ${col}`}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontFamily: SERIFB, fontSize: 46, color: col, letterSpacing: 4}}>{title}</div>
                </div>
              );
              return (
                <>
                  {panel(70, '決められない男', DULL, P('127', 0, 0.5))}
                  {panel(1030, '決める男', AMBER, P('127', 0.3, 0.5))}
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={260} y={860} s={1.6} color={WOMAN} female o={P('127', 0, 0.5)} />
                    <Fig t={t} x={710} y={860} s={1.7} color={DULL} dir={-1} droop={0.4} o={P('127', 0, 0.5)} ph={1} />
                    <Fig t={t} x={1220} y={860} s={1.6} color={WOMAN} female o={P('127', 0.3, 0.5)} ph={2} />
                    <Fig t={t} x={1670} y={860} s={1.7} color={mix(MAN, AMBER, 0.35)} dir={-1} o={P('127', 0.3, 0.5)} ph={3} />
                  </svg>
                  {/* 左：決められない */}
                  <Bubble x={110} y={200} p={q1 * (1 - q3)} text="何食べたい？" size={40} w={500} />
                  <Bubble x={850} y={310} p={a1 * (1 - q3)} text="どっちでもいいよ" me size={40} w={500} gray={x1} />
                  <Bubble x={850} y={250} p={q3} text="次、いつ空いてる？" me size={40} w={560} gray={x3} />
                  {[[440, 330, x1 * (1 - q3)], [380, 270, x3]].map(([x, y, p], i) => (p as number) > 0 && (
                    <svg key={i} width={120} height={120} style={{position: 'absolute', left: (x as number) - 60, top: (y as number) - 20, opacity: p as number}}><path d="M20,20 L100,100 M100,20 L20,100" stroke={NG} strokeWidth={12} strokeLinecap="round" /></svg>
                  ))}
                  {/* 右：決める */}
                  <Bubble x={1070} y={200} p={P('128', 0, 0.4) * (1 - q3)} text="何食べたい？" size={40} w={500} />
                  <Bubble x={1810} y={310} p={a2 * (1 - q3)} text="この店にしよう" me size={40} w={560} />
                  <Bubble x={1810} y={410} p={ramp(t, kw('129', 'ここの魚', false) - 0.2, kw('129', 'ここの魚', false) + 0.2) * (1 - q3)} text="ここの魚がうまいんだ" me size={40} w={600} />
                  <Bubble x={1810} y={250} p={a3} text="来週の金曜、空けておいて" me size={40} w={740} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 131〜135：「決めない＝優しさ」は勘違い。全部を女性にゆだねる ===== */}
          <Shot t={t} w={win('131', '135', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const eq = P('131', 0, 0.5);
              const think = P('132', 0, 0.4);
              const give = P('133', 0, 1.6);
              const cards = ['店', '時間', '次の約束'];
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: SERIF, fontSize: 72, color: C.ink, letterSpacing: 6, opacity: eq, whiteSpace: 'nowrap'}}>
                    決めない <span style={{color: AMBER}}>＝</span> 優しさ
                    <span style={{fontFamily: SANS, fontSize: 40, color: C.dim, marginLeft: 20}}>という勘違い</span>
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={700} ry={30} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={480} y={880} s={2.5} color={mix(MAN, KIND, 0.2)} droop={0.2} />
                    <Fig t={t} x={1460} y={880} s={2.4} color={WOMAN} female dir={-1} ph={2} />
                  </svg>
                  <Say x={640} y={180} p={think * (1 - give)} lines={['彼女に合わせてあげたい', '押しつけたら嫌われる']} size={40} think />
                  {cards.map((s, i) => {
                    const p = cl(give * 1.6 - i * 0.3);
                    const x = 560 + 560 * out3(p), y = 470 - i * 80 - Math.sin(p * Math.PI) * 120;
                    return p > 0 ? <div key={s} style={{position: 'absolute', left: x - 110, top: y, width: 220, padding: '12px 0', textAlign: 'center', borderRadius: 12, background: 'rgba(30,24,40,0.9)', border: `2px solid ${WOMAN}`, fontFamily: SERIFB, fontSize: 36, color: C.ink, whiteSpace: 'nowrap', transform: `rotate(${(1 - p) * 20 - 6 + i * 6}deg)`}}>{s}</div> : null;
                  })}
                  <Tag x={1460} y={180} o={give > 0.9 ? 1 : 0} text="全部を女性にゆだねる" color={NG} size={40} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 136〜139：決められない男の横で、女性は考え続ける（問いの札が積み上がる） ===== */}
          <Shot t={t} w={win('136', '139', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.05]}>
            {(() => {
              const qs = ['どの店にする？', '何時にする？', '次に会う？'];
              const at = [kw('137', 'どの店'), kw('137', '何時'), kw('137', '次に会う')];
              const tired = P('138', 0, 1.2);
              const stiff = P('139', 0.2, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={1060} cy={880} rx={520} ry={28} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={1160} y={880} s={2.6} color={WOMAN} female droop={0.6 * tired} />
                    <Tense t={t} x={1170} y={500} o={stiff} s={1.4} color={NG} />
                    <Fig t={t} x={700} y={880} s={2.5} color={DULL} dir={1} ph={1} o={P('136', 0, 0.5)} />
                    <g opacity={P('136', 0.5, 0.5)}>{[0, 1, 2].map((i) => { const q = ((t + i * 0.6) % 1.8) / 1.8; return <text key={i} x={1190 + i * 40} y={370 - q * 60} fontFamily={SERIF} fontSize={48} fill={C.dim} opacity={1 - q}>？</text>; })}</g>
                  </svg>
                  {qs.map((s, i) => {
                    const p = ramp(t, at[i] - 0.4, at[i]);
                    return p > 0 ? (
                      <div key={s} style={{position: 'absolute', left: 1160 - 190, top: 190 - i * 76 - (1 - out3(p)) * 160 + tired * 30, width: 380, padding: '14px 0', textAlign: 'center', borderRadius: 14, opacity: p,
                        background: 'rgba(30,24,40,0.92)', border: `2px solid ${WOMAN}`, fontFamily: SERIFB, fontSize: 36, color: C.ink, whiteSpace: 'nowrap', transform: `rotate(${[-3, 4, -2][i] + Math.sin(t * 2 + i) * 1.5}deg)`}}>{s}</div>
                    ) : null;
                  })}
                  <Tag x={700} y={240} o={tired * (1 - stiff)} text="一緒にいて疲れる男" color={NG} size={42} w={480} />
                  <Tag x={1160} y={720} o={stiff} text="力を抜けない" color={NG} size={42} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 140〜142：決められる男の横では、女性は何も考えなくていい（身を預ける） ===== */}
          <Shot t={t} w={win('140', '142', 0.3, 0.35)} enter="blur" exit="iris" cam={[1.02, 1.07, 0, 0, 0, -20]}>
            {(() => {
              const take = P('140', 0.3, 1.2);
              const lean = P('141', 0, 1.0);
              return (
                <>
                  <BarBack t={t} id="a13" counter={880} lamps={[960]} o={0.8} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={600} rx={360} ry={300} fill={AMBER} opacity={0.1 + 0.05 * lean} style={{filter: 'blur(40px)'}} />
                    <Fig t={t} x={840} y={880} s={2.6} color={mix(MAN, AMBER, 0.35)} />
                    <Fig t={t} x={1100 - 50 * lean} y={880} s={2.4} color={WOMAN} female dir={-1} lean={0.35 * lean} ph={2} />
                    {lean > 0.3 && [0, 1].map((i) => { const q = ((t + i * 0.9) % 1.8) / 1.8; return <Heart key={i} x={980 + i * 40} y={360 - q * 140} s={0.9} color={C.crimsonHi} o={Math.sin(q * Math.PI) * lean} />; })}
                  </svg>
                  {['店', '時間', '次の約束'].map((s, i) => {
                    const x = 1240 - 460 * out3(take), y = 170 + i * 58;
                    return <div key={s} style={{position: 'absolute', left: x - 100, top: y, width: 200, padding: '8px 0', textAlign: 'center', borderRadius: 12, opacity: cl(1 - lean * 2.5), background: 'rgba(40,28,14,0.9)', border: `2px solid ${AMBER}`, fontFamily: SERIFB, fontSize: 32, color: C.ink, whiteSpace: 'nowrap'}}>{s}</div>;
                  })}
                  <Tag x={1400} y={180} o={P('140', 0.4, 0.4) * (1 - lean)} text="何も考えなくていい" color={AMBER} size={42} w={460} />
                  <Tag x={960} y={120} o={lean} text="身を預けていればいい" color={C.goldHi} size={48} w={600} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 143〜145：決めること ≠ 押しつけること。嫌と言われたら引っ込める ===== */}
          <Shot t={t} w={win('143', '145', 0.3, 0.35)} enter="iris" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const prop = P('143', 0.2, 0.6);
              const nope = P('144', 0, 0.4), back = ramp(t, kw('144', 'すぐに', false) - 0.1, kw('144', '引っ込めれば') + 0.1);
              const first = P('145', 0, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={880} rx={560} ry={28} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={620} y={880} s={2.5} color={mix(MAN, AMBER, 0.3)} reach={0.5 * prop * (1 - back)} />
                    <Fig t={t} x={1320} y={880} s={2.4} color={WOMAN} female dir={-1} ph={2} />
                    {/* 提案の矢印（伸びる→引っ込む） */}
                    <g opacity={prop}>
                      <rect x={720} y={470} width={420 * prop * (1 - 0.8 * back) * (1 - first) + 120 * first} height={18} rx={9} fill={AMBER} />
                      <path transform={`translate(${720 + 420 * prop * (1 - 0.8 * back) * (1 - first) + 120 * first},479)`} d="M0,-30 L46,0 L0,30 Z" fill={AMBER} />
                    </g>
                    <g transform={`translate(1320,${360 + Math.sin(t * 8) * 4}) rotate(${Math.sin(t * 9) * 12 * nope * (1 - first)})`} opacity={nope * (1 - first)}>
                      <circle r={34} fill="none" stroke={NG} strokeWidth={6} /><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke={NG} strokeWidth={7} strokeLinecap="round" />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: SERIF, fontSize: 72, color: C.ink, letterSpacing: 6, opacity: P('143', 0, 0.4) * (1 - first), whiteSpace: 'nowrap'}}>
                    決める <span style={{color: NG}}>≠</span> 押しつける
                  </div>
                  <Say x={620} y={240} p={prop * (1 - back * 0.6)} lines={['こうしよう']} size={44} gold />
                  <Tag x={1320} y={250} o={nope * (1 - first)} text="嫌だと言ったら" color={NG} size={38} w={380} />
                  <Tag x={960} y={120} o={first} text="最初の「こうしよう」を自分から" color={AMBER} size={50} w={860} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 146〜150：オラオラ？ 違う。強さだけ／優しさだけ／両方（両方がいちばん光る） ===== */}
          <Shot t={t} w={win('146', '150', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const ora = W('146', 0, E('147') + 0.2);
              const no = ramp(t, kw('147', '違います', false) - 0.1, kw('147', '違います') + 0.1);
              const three = P('148', 0, 0.5);
              const sOnly = P('148', 1.2, 0.6), kOnly = P('149', 0, 0.6), both = P('150', 0, 0.8);
              const xs = [460, 960, 1460];
              const glows = [0.12, 0.12 + 0.35 * kOnly, 0.12 + 0.88 * both];
              const lbl = ['強さだけ', '優しさだけ', '両方'];
              const cols = [STR, KIND, AMBER];
              return (
                <>
                  <div style={{opacity: ora * (1 - three)}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <ellipse cx={960} cy={880} rx={220} ry={28} fill="rgba(0,0,0,0.4)" />
                      <Fig t={t} x={960 + Math.sin(t * 30) * 3} y={880} s={2.8} color={mix(MAN, STR, 0.45)} lean={-0.4} />
                      <Tense t={t} x={960} y={460} o={1} s={1.7} />
                    </svg>
                    <Tag x={960} y={150} o={P('146', 0.3, 0.4)} text="優しさを捨ててオラオラ？" color={STR} size={46} w={680} />
                    <Stamp x={960} y={560} p={no} text="違う" color={NG} size={110} />
                  </div>
                  <div style={{opacity: three}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <ellipse cx={960} cy={880} rx={760} ry={30} fill="rgba(0,0,0,0.4)" />
                      {xs.map((x, i) => (
                        <g key={i}>
                          <ellipse cx={x} cy={620} rx={150} ry={280} fill={cols[i]} opacity={0.6 * glows[i] * (0.85 + 0.15 * Math.sin(t * 3 + i))} style={{filter: 'blur(30px)'}} />
                          <Fig t={t} x={x} y={880} s={2.4} color={mix(MAN, cols[i], 0.2 + 0.4 * glows[i])} ph={i * 1.4} droop={i === 0 ? 0.2 * sOnly : 0} />
                        </g>
                      ))}
                      {/* 評価の動き（矢印のみ。数値は出さない） */}
                      <g transform="translate(460,330)" opacity={sOnly}><rect x={-60} y={-8} width={120} height={16} rx={8} fill={DULL} /><path d="M60,-24 L92,0 L60,24 Z" fill={DULL} /></g>
                      <g transform={`translate(960,${330 - 20 * kOnly})`} opacity={kOnly}><rect x={-8} y={-30} width={16} height={80} rx={8} fill={KIND} /><path d="M-26,-30 L0,-66 L26,-30 Z" fill={KIND} /></g>
                      <g transform={`translate(1460,${310 - 40 * both})`} opacity={both}><rect x={-10} y={-40} width={20} height={110} rx={10} fill={AMBER} /><path d="M-32,-40 L0,-86 L32,-40 Z" fill={AMBER} style={{filter: `drop-shadow(0 0 16px ${AMBER})`}} /></g>
                    </svg>
                    {lbl.map((s, i) => <Tag key={s} x={xs[i]} y={150} o={three} text={s} color={cols[i]} size={46} w={380} />)}
                    <Tag x={460} y={420} o={sOnly} text="評価は上がらない" color={DULL} size={34} w={360} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 151〜152：「アルファ」の裏話。飼育施設の、もともと他人どうしのオオカミ ===== */}
          <Shot t={t} w={win('151', '152', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.05, -20, 20]}>
            {(() => {
              const pen = P('152', 0, 0.6);
              const strangers = ramp(t, kw('152', '他人どうし', false) - 0.3, kw('152', '他人どうし') + 0.2);
              const wolfC = ['#9aa3b8', '#b8a58a', '#7f8a9c', '#c3c7cf'];
              return (
                <>
                  <div style={{opacity: 1 - pen}}>
                    <QCard t={t} x={960} y={260} p={P('151', 0, 0.5)} w={280} h={360} size={170} />
                    <Tag x={960} y={150} o={P('151', 0.2, 0.4)} text="「アルファ」の裏話" color={AMBER} size={50} w={560} />
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: pen}}>
                    <rect x={180} y={880} width={1560} height={10} fill="rgba(255,245,230,0.3)" />
                    {Array.from({length: 14}, (_, i) => <rect key={i} x={200 + i * 116} y={460} width={12} height={430} fill="rgba(255,245,230,0.35)" />)}
                    {[520, 640, 760].map((y) => <rect key={y} x={180} y={y} width={1560} height={5} fill="rgba(255,245,230,0.25)" />)}
                    {[[520, 1, 0], [860, -1, 1], [1200, 1, 2], [1520, -1, 3]].map(([x, d, i]) => (
                      <Wolf key={i} t={t} x={x} y={870} s={1.5} color={wolfC[i]} dir={d as 1 | -1} snarl={0.6 + 0.4 * Math.sin(t * 2 + i)} ph={i} />
                    ))}
                    {strangers > 0 && [0, 1, 2].map((i) => <line key={i} x1={[640, 980, 1320][i]} y1={680} x2={[740, 1080, 1420][i]} y2={680} stroke={NG} strokeWidth={4} strokeDasharray="8 10" opacity={strangers * (0.6 + 0.4 * Math.sin(t * 6 + i))} />)}
                  </svg>
                  <Tag x={960} y={150} o={pen} text="飼育施設のオオカミの観察" color={C.gold} size={44} w={640} />
                  <Tag x={960} y={260} o={strangers} text="もともと他人どうし" color={NG} size={46} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 153〜156：野生の群れを13年の夏にわたり観察 → 群れは家族 → 先頭は親 ===== */}
          <Shot t={t} w={win('153', '156', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.05, 0, -30]}>
            {(() => {
              const a13 = kw('153', '13年', false) - 0.3;
              const yrs = cl((t - a13) / 1.6);
              const fam = P('154', 0, 0.6);
              const walk = P('155', 0, 3.6);
              const noAlpha = P('156', 0.3, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <path d="M-400,640 L0,700 L260,520 L480,640 L760,440 L1060,620 L1340,470 L1640,600 L1920,500 L2320,620 L2320,1500 L-400,1500 Z" fill="#141a2c" />
                    <path d="M-400,760 L0,780 L360,690 L760,760 L1200,700 L1600,760 L1920,720 L2320,760 L2320,1500 L-400,1500 Z" fill="#0d1220" />
                    {/* 13年の夏（日差しの印が並ぶ） */}
                    <g opacity={1 - fam}>
                      {Array.from({length: 13}, (_, i) => <Sun key={i} t={t} x={300 + i * 110} y={420} s={1} o={yrs * 13 > i ? 1 : 0.12} />)}
                    </g>
                    {/* 家族の群れ */}
                    <g opacity={fam}>
                      {[[0, 1.35, '#b8a58a'], [1, 1.35, '#9aa3b8'], [2, 0.85, '#c3c7cf'], [3, 0.8, '#c3c7cf'], [4, 0.85, '#c3c7cf']].map(([i, s, c]) => {
                        const ii = i as number;
                        const x0 = [700, 1250, 920, 1040, 1420][ii], x1 = [1460, 1680, 820, 980, 1140][ii];
                        return <Wolf key={ii} t={t} x={x0 + (x1 - x0) * walk} y={ii < 2 ? 860 : 870} s={s as number} color={c as string} walk={walk > 0 && walk < 1 ? 1 : 0} ph={ii} />;
                      })}
                      {walk <= 0 && <path d="M780,700 Q860,640 950,760 M1300,700 Q1180,640 1070,770 M1300,700 Q1380,660 1440,770" fill="none" stroke={C.goldHi} strokeWidth={3} strokeDasharray="6 8" opacity={0.6} />}
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 120, opacity: 1 - fam}}>
                    <CountUp t={t} a={a13} to={13} unit="年の夏" label="野生のオオカミの群れを観察" size={170} dur={1.6} />
                  </div>
                  <Tag x={960} y={150} o={fam * (1 - walk)} text="家族" color={C.goldHi} size={56} w={260} />
                  <Tag x={1400} y={220} o={walk > 0.05 ? 1 : 0} text="先頭は親" color={AMBER} size={50} w={360} />
                  <Tag x={600} y={220} o={P('155', 0.8, 0.4)} text="威張るボス" color={DULL} size={44} w={360} strike={P('155', 1.6, 0.6)} />
                  <Tag x={960} y={360} o={noAlpha} text="「アルファ」という呼び方" color={DULL} size={44} w={600} strike={P('156', 1.4, 0.6)} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 157〜161：本物のアルファ＝行き先を決め、群れを守り、責任を引き受ける親 → 両方を持つ男 ===== */}
          <Shot t={t} w={win('157', '161', 0.3, 0.35)} enter="blur" exit="iris" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const roles = ['行き先を決める', '群れを守る', '責任を引き受ける'];
              const atR = [kw('158', '行き先を決めて'), kw('158', '群れを守り'), kw('158', '引き受ける')];
              const man = P('159', 0, 0.6);
              const chips = ['優しさを持ったまま', '自分で決める', 'リスクを取る', '責任を取る'];
              const atC = [kw('160', '持ったまま'), kw('160', '自分で決めて'), kw('160', 'リスクを取り'), kw('160', '責任を取れる')];
              const both = P('161', 0, 1.0);
              return (
                <>
                  <div style={{opacity: 1 - man}}>
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      <path d="M-400,820 L2320,820 L2320,1500 L-400,1500 Z" fill="#0d1220" />
                      <Wolf t={t} x={1100} y={860} s={1.8} color="#b8a58a" walk={1} ph={0} />
                      {[0, 1, 2].map((i) => <Wolf key={i} t={t} x={760 - i * 170} y={866} s={0.95} color="#c3c7cf" walk={1} ph={i + 1} />)}
                      <path d="M1300,700 L1480,700" stroke={AMBER} strokeWidth={8} strokeDasharray="20 14" strokeDashoffset={-t * 60} />
                      <path d="M1480,676 L1520,700 L1480,724 Z" fill={AMBER} />
                    </svg>
                    {roles.map((s, i) => <Tag key={s} x={[480, 960, 1440][i]} y={200} o={ramp(t, atR[i] - 0.4, atR[i])} text={s} color={AMBER} size={40} w={440} />)}
                    <Tag x={1100} y={420} o={P('158', 0, 0.4)} text="親" color={C.goldHi} size={54} w={160} />
                  </div>
                  <div style={{opacity: man}}>
                    <Gauge t={t} x={300} y={190} v={0.25 + 0.72 * both} label="強さ" color={STR} h={440} />
                    <Gauge t={t} x={1620} y={190} v={0.25 + 0.72 * both} label="優しさ" color={KIND} h={440} />
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <ellipse cx={960} cy={600} rx={200 + 40 * both} ry={320} fill={AMBER} opacity={0.12 + 0.12 * both} style={{filter: 'blur(36px)'}} />
                      <ellipse cx={960} cy={880} rx={220} ry={26} fill="rgba(0,0,0,0.4)" />
                      <Fig t={t} x={960} y={880} s={2.7} color={mix(MAN, AMBER, 0.2 + 0.3 * both)} />
                      <Fig t={t} x={1300} y={880} s={2.2} color={WOMAN} female dir={-1} ph={2} o={P('159', 0.3, 0.5)} />
                    </svg>
                    <Tag x={960} y={120} o={P('159', 0.2, 0.4) * (1 - P('160', 0, 0.3))} text="女が惹かれるアルファ" color={AMBER} size={50} w={600} />
                    {chips.map((s, i) => <Tag key={s} x={[720, 1200, 720, 1200][i]} y={[180, 180, 290, 290][i]} o={ramp(t, atC[i] - 0.4, atC[i]) * (1 - both)} text={s} color={AMBER} size={38} w={420} />)}
                    <Tag x={960} y={150} o={both} text="1人で両方を持っている男" color={C.goldHi} size={50} w={700} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 162〜164：両方を持った男からは力みが消える → 体のどこで見抜かれるのか（伏せる） ===== */}
          <Shot t={t} w={[S('162') - 0.3, duration]} enter="iris" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const calm = ramp(t, kw('162', '力みが', false) - 0.2, E('162') + 0.4);
              const where = P('163', 0, 0.6);
              const data = P('164', 0, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={600} rx={260} ry={340} fill={AMBER} opacity={0.08 + 0.1 * calm} style={{filter: 'blur(40px)'}} />
                    <ellipse cx={960} cy={880} rx={220} ry={26} fill="rgba(0,0,0,0.4)" />
                    <g transform={`translate(${Math.sin(t * 34) * 3 * (1 - calm) * (1 - where)},0)`}>
                      <Fig t={t} x={960} y={880} s={2.9} color={mix(MAN, AMBER, 0.3 * calm)} />
                    </g>
                    <Tense t={t} x={960} y={450} o={(1 - calm) * 0.9} s={1.8} />
                    {/* 163：体を上から下へ走査する光（どこかは伏せる） */}
                    {where > 0 && <rect x={720} y={300 + ((t - S('163')) * 300) % 600} width={480} height={6} fill={C.goldHi} opacity={0.8 * where} style={{filter: `drop-shadow(0 0 14px ${AMBER})`}} />}
                  </svg>
                  <div style={{position: 'absolute', left: 1260, top: 340, width: 140, textAlign: 'center', fontFamily: SERIF, fontSize: 150, color: C.goldHi, opacity: where, textShadow: `0 0 30px ${AMBER2}`, transform: `scale(${1 + 0.06 * Math.sin(t * 5)})`}}>？</div>
                  <Tag x={960} y={140} o={where * (1 - data)} text="体のどこで見抜かれるのか" color={AMBER} size={50} w={760} />
                  <Tag x={960} y={140} o={data} text="ここから、データで見ていく" color={C.goldHi} size={50} w={760} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 力みメーター（011 の新しい工夫） */}
        <RikimiMeter t={t} o={rkO} v={rkV} />

        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.3, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) =>
          x.kind === 'slam' ? <Slam key={i} t={t} a={x.a} b={x.b} rows={x.rows!} mode={x.mode} size={x.rows === SL4 ? 96 : 110} y={330} />
          : x.kind === 'fact' ? <FactTelop key={i} t={t} a={x.a} b={x.b} label={x.label!} parts={x.parts!} accent={x.accent} size={x.size} />
          : x.kind === 'two' ? (
            <React.Fragment key={i}>
              <Telop t={t} a={x.a} b={x.b} parts={[['両方を持った男の体からは、', false]]} size={84} y={330} />
              <Telop t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size} y={460} />
            </React.Fragment>
          ) : <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size ?? 100} y={420} />,
        )}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu11A: React.FC<Body11AProps> = (p) => {
  useFonts();
  return <Body11A {...p} />;
};
