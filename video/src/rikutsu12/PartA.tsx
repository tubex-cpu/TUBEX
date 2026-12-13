// 恋と欲の化学 rikutsu-012「女が本気で惚れる男の会話」パートA（冒頭 o01〜o10・タイトル・通説の否定 c0〜016・第1章 c1〜126）。
// 台本 v5（episodes/rikutsu-012-conversation/03_script_narration.txt）。文ごとの時間は episodes/rikutsu-012-conversation/video/partA_timeline.json。
// 冒頭は「痛みの場面」を強く見せる：会話に困る（バー）→ 沈黙で焦る（時計・心電図）→ 女性の相づちが短くなる（吹き出しが縮む）→ 良かれと思った一言で空気が凍る
// →「また今度」の返信 → 二度と来ない（めくれ続けるカレンダー）。答え（4つの地雷の名前・連想ゲーム・3段返し）は冒頭と通説の否定では出さない。
// o09 の「4つの地雷」で地雷トラッカーを画面の真ん中に大きく出す（名前は全部「？」）。
// 012 の工夫：女性の気持ちメーター（冒頭の痛み・面接・パンの例・結び）、連想の糸（パンの例：悪い例は糸が切れて散る／良い例は金の糸でつながる）。
// このパートで初めて入れた工夫：心電図が沈黙で速くなる（o02）／相づちの吹き出しが縮んでいく（o03）／一言が届いた瞬間に店ごと凍る（o04）／
// 女性の胸の「男」の札が冷えて裏返る（o07）／噛み合わない歯車（007）／話題の島を跳び移る男（103〜105）／
// 女性の言葉の1語から金の根が深く伸びる（109）／パン作りの話を金の枠で囲う（116）。
// 絵はすべて SVG/HTML の自作。人影は顔なし。研究の場面は概念図。数字は台本にある 2人・4つ・1つ・2回目 だけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Telop, Subs, Line, Sub, TelopWin,
  Shot as KShot, Fig, Bust, Heart, Tag, Stamp, Say, Slam, SW, slamLands, ChapterCard, Telop2, FactTelop, Phone, Bubble, Candle, Glass, useBokeh, MAN, WOMAN, out3,
} from '../rikutsu10/Kit10';
import {HeartMeter, MineHUD, ChatChain, ChatItem, keyv, win as fw, mix12, HOT, HOT2, ICE, ICE2, NG12} from './Kit12';

export type Body12AProps = {duration: number; lines: Line[]; subs: Sub[]};

const SEPIA = '#d9b98a', GRAYM = '#6d7387';

// ---------- 小物 ----------
const Bleed: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -300, top: -200, width: 2520, height: 1600, background: bg}} />;
const Glow: React.FC<{cx: number; cy: number; rx: number; ry: number; col: string; o?: number}> = ({cx, cy, rx, ry, col, o = 1}) => {
  const id = `g12a${col.replace(/[^0-9a-zA-Z]/g, '')}`;
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={col} stopOpacity={1} />
          <stop offset="0.45" stopColor={col} stopOpacity={0.55} />
          <stop offset="1" stopColor={col} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
    </g>
  );
};
const Spark: React.FC<{x: number; y: number; s?: number; o?: number; col?: string}> = ({x, y, s = 1, o = 1, col = '#fff'}) =>
  o <= 0 ? null : <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-18 Q2,-2 18,0 Q2,2 0,18 Q-2,2 -18,0 Q-2,-2 0,-18 Z" fill={col} style={{filter: `drop-shadow(0 0 6px ${col})`}} />;
const Sweat: React.FC<{x: number; y: number; t: number; o?: number; ph?: number}> = ({x, y, t, o = 1, ph = 0}) => {
  if (o <= 0) return null;
  const q = ((t * 0.9 + ph) % 1);
  return <path transform={`translate(${x},${y + q * 60})`} opacity={o * (1 - q)} d="M0,-14 Q10,2 0,10 Q-10,2 0,-14 Z" fill="#bfe9ff" />;
};

/** つり下げ照明（光の円錐つき） */
const Pendant: React.FC<{x: number; y: number; t: number; col?: string; o?: number; len?: number}> = ({x, y, t, col = '#ffd29a', o = 1, len = 700}) => (
  <g opacity={o}>
    <line x1={x} y1={-100} x2={x} y2={y - 30} stroke="#2a2430" strokeWidth={3} />
    <path d={`M${x - 26},${y} L${x + 26},${y} L${x + 300},${y + len} L${x - 300},${y + len} Z`} fill={col} opacity={0.07 + 0.01 * Math.sin(t * 3)} />
    <path d={`M${x - 40},${y} Q${x},${y - 46} ${x + 40},${y} Z`} fill="#3a2a1c" stroke={C.gold} strokeWidth={2} />
    <ellipse cx={x} cy={y + 2} rx={18} ry={6} fill={col} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
  </g>
);

/** バーのカウンター（奥にボトル棚。cold で青く冷える） */
const BarBack: React.FC<{t: number; cold?: number}> = ({t, cold = 0}) => {
  const bottles = useMemo(() => {
    const r = rng(1201);
    return Array.from({length: 44}, (_, i) => ({shelf: i % 2, x: 220 + Math.floor(i / 2) * 70 + r() * 16, h: 70 + r() * 50, c: ['#d98a3a', '#7aa05a', '#b84a3a', '#c9b070', '#5a7aa0'][Math.floor(r() * 5)], ph: r() * 6}));
  }, []);
  return (
    <g>
      <rect x={-400} y={-300} width={2720} height={1100} fill={mix12('#1c1218', '#0c1424', cold)} />
      {[330, 520].map((y) => <rect key={y} x={180} y={y} width={1560} height={10} fill="#4a3220" />)}
      {bottles.map((b, i) => {
        const base = b.shelf ? 520 : 330;
        return (
          <g key={i} opacity={0.75 - 0.35 * cold}>
            <rect x={b.x} y={base - b.h} width={26} height={b.h} rx={6} fill={b.c} opacity={0.55} />
            <rect x={b.x + 8} y={base - b.h - 22} width={10} height={24} rx={3} fill={b.c} opacity={0.55} />
            <rect x={b.x + 4} y={base - b.h + 10} width={5} height={b.h - 20} fill="#fff" opacity={0.12 + 0.08 * Math.sin(t * 1.3 + b.ph)} />
          </g>
        );
      })}
      <Pendant x={600} y={120} t={t} col={mix12('#ffd29a', ICE, cold)} />
      <Pendant x={1320} y={120} t={t + 1} col={mix12('#ffd29a', ICE, cold)} />
    </g>
  );
};
const BarCounter: React.FC<{cold?: number}> = ({cold = 0}) => (
  <g>
    <defs>
      <linearGradient id="bar12top" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={mix12('#7a4a26', '#3a4a5a', cold)} />
        <stop offset="1" stopColor={mix12('#3a2212', '#1a2230', cold)} />
      </linearGradient>
    </defs>
    <rect x={-400} y={800} width={2720} height={44} fill="url(#bar12top)" />
    <rect x={-400} y={800} width={2720} height={4} fill={mix12('#ffd29a', ICE, cold)} opacity={0.5} />
    <rect x={-400} y={844} width={2720} height={500} fill={mix12('#140c10', '#0a0e18', cold)} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-100 + i * 320} y={860} width={6} height={300} fill="#000" opacity={0.25} />)}
  </g>
);

/** カフェ（窓・観葉植物・暖色の照明）。day：昼の窓の明るさ */
const Cafe: React.FC<{t: number; day?: number; cold?: number; seed?: number; plantX?: number}> = ({t, day = 0.6, cold = 0, seed = 7, plantX = 1780}) => {
  const bk = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: 16}, () => ({x: r() * 1920, y: 80 + r() * 500, s: 20 + r() * 50, ph: r() * 6}));
  }, [seed]);
  return (
    <g>
      <rect x={-400} y={-300} width={2720} height={1100} fill={mix12('#22181a', '#101626', cold)} />
      {/* 窓 */}
      {[260, 760, 1260].map((x, i) => (
        <g key={i}>
          <rect x={x} y={90} width={400} height={480} fill={mix12(mix12('#2a2a40', '#f0d4a8', day), '#3a5470', cold)} opacity={0.35 + 0.25 * day} />
          <rect x={x} y={90} width={400} height={480} fill="none" stroke="#3a2a1c" strokeWidth={14} />
          <line x1={x + 200} y1={90} x2={x + 200} y2={570} stroke="#3a2a1c" strokeWidth={8} />
        </g>
      ))}
      {bk.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.3 + b.ph) * 10} cy={b.y} r={b.s} fill={mix12('#ffd29a', ICE, cold)} opacity={0.05 + 0.03 * Math.sin(t + b.ph)} />)}
      {/* 植物 */}
      <g transform={`translate(${plantX},720) rotate(${Math.sin(t * 0.8) * 2})`}>
        {[-40, -15, 10, 35].map((a, i) => <path key={i} d={`M0,0 Q${a},-120 ${a * 2.2},-${200 + i * 20}`} stroke="#3e6a46" strokeWidth={14} fill="none" strokeLinecap="round" />)}
        <rect x={-40} y={-10} width={80} height={70} rx={8} fill="#5a3a24" />
      </g>
      <rect x={-400} y={720} width={2720} height={600} fill={mix12('#1a1012', '#0a0e18', cold)} />
    </g>
  );
};
/** 人影の胸から下を隠す前景の帯（上端をぼかす） */
const Front: React.FC<{y: number; col?: string}> = ({y, col = '#140c10'}) => (
  <g>
    <defs>
      <linearGradient id={`fr12${col.slice(1)}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={col} stopOpacity={0} />
        <stop offset="0.12" stopColor={col} stopOpacity={1} />
        <stop offset="1" stopColor={col} stopOpacity={1} />
      </linearGradient>
    </defs>
    <rect x={-400} y={y - 30} width={2720} height={800} fill={`url(#fr12${col.slice(1)})`} />
  </g>
);
/** 丸テーブル（人影の前に描く） */
const Table: React.FC<{x: number; y: number; w?: number; cold?: number}> = ({x, y, w = 520, cold = 0}) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2} ry={40} fill={mix12('#6a4024', '#34404e', cold)} stroke={mix12('#ffd29a', ICE, cold)} strokeWidth={2} strokeOpacity={0.5} />
    <rect x={x - 16} y={y + 30} width={32} height={260} fill="#1a1012" />
  </g>
);
const Cup: React.FC<{x: number; y: number; t: number; s?: number; steam?: number}> = ({x, y, t, s = 1, steam = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-22,-34 L22,-34 L18,0 L-18,0 Z" fill="#efe4d0" />
    <path d="M22,-26 Q38,-22 20,-8" fill="none" stroke="#efe4d0" strokeWidth={5} />
    {[0, 1].map((i) => <path key={i} d={`M${-6 + i * 12},-42 q${8 * Math.sin(t * 2 + i)},-16 0,-32 q${-8 * Math.sin(t * 2 + i)},-16 0,-32`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.25 * steam} />)}
  </g>
);

/** 心電図（rate：速さ、amp：振れ幅） */
const ECG_PTS: [number, number][] = [[0, 0], [0.36, 0], [0.4, -0.12], [0.43, 0], [0.46, -1], [0.5, 0.45], [0.53, 0], [0.68, -0.14], [0.74, 0], [1, 0]];
const ecgV = (ph: number) => {
  for (let i = 1; i < ECG_PTS.length; i++) {
    const [a, va] = ECG_PTS[i - 1], [b, vb] = ECG_PTS[i];
    if (ph <= b) return va + ((vb - va) * (ph - a)) / (b - a);
  }
  return 0;
};
const ECG: React.FC<{t: number; x0: number; x1: number; y: number; per: number; amp: number; col: string; o?: number; shift: number}> = ({x0, x1, y, per, amp, col, o = 1, shift}) => {
  let d = '';
  for (let x = x0; x <= x1; x += 3) {
    const ph = ((((x - shift) % per) + per) % per) / per;
    d += `${x === x0 ? 'M' : 'L'}${x},${(y + ecgV(ph) * amp).toFixed(1)} `;
  }
  return <path d={d} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" opacity={o} style={{filter: `drop-shadow(0 0 10px ${col})`}} />;
};

/** 壁の時計 */
const Clock: React.FC<{x: number; y: number; r?: number; t: number; o?: number}> = ({x, y, r = 120, t, o = 1}) => {
  const sec = Math.floor(t * 1.0) * 6;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r} fill="#10131f" stroke={C.gold} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r * 0.82} y1={Math.sin(a) * r * 0.82} x2={Math.cos(a) * r * 0.94} y2={Math.sin(a) * r * 0.94} stroke={C.ink} strokeWidth={i % 3 ? 3 : 6} />;
      })}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform="rotate(300)" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.72} stroke={C.ink} strokeWidth={5} strokeLinecap="round" transform="rotate(60)" />
      <line x1={0} y1={14} x2={0} y2={-r * 0.85} stroke={C.crimsonHi} strokeWidth={3} strokeLinecap="round" transform={`rotate(${sec})`} />
      <circle r={8} fill={C.crimsonHi} />
    </g>
  );
};

/** 歯車 */
const gearPath = (r: number, n: number, h: number) => {
  let d = '';
  const m = n * 4;
  for (let i = 0; i <= m; i++) {
    const a = (i / m) * Math.PI * 2;
    const rr = i % 4 === 1 || i % 4 === 2 ? r + h : r;
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + 'Z';
};
const Gear: React.FC<{x: number; y: number; r: number; n: number; h: number; rot: number; col: string; label?: string}> = ({x, y, r, n, h, rot, col, label}) => (
  <g transform={`translate(${x},${y})`}>
    <g transform={`rotate(${rot})`}>
      <path d={gearPath(r, n, h)} fill={`${col}33`} stroke={col} strokeWidth={6} strokeLinejoin="round" />
      <circle r={r * 0.32} fill="#0b0e1a" stroke={col} strokeWidth={5} />
    </g>
    {label && <text y={r + h + 70} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={col}>{label}</text>}
  </g>
);

/** 浮かぶ島（話題の島） */
const Island: React.FC<{x: number; y: number; w?: number; label: string; t: number; ph?: number; o?: number; lit?: number; crumble?: number}> = ({x, y, w = 300, label, t, ph = 0, o = 1, lit = 0, crumble = 0}) => {
  const fy = Math.sin(t * 1.2 + ph) * 10 + crumble * crumble * 600;
  return (
    <g transform={`translate(${x},${y + fy}) rotate(${crumble * 18})`} opacity={o * (1 - crumble)}>
      <path d={`M${-w / 2},0 L${w / 2},0 L${w * 0.3},60 L${w * 0.08},120 L${-w * 0.12},90 L${-w * 0.34},50 Z`} fill="#2a2234" stroke="#4a4058" strokeWidth={3} />
      <rect x={-w / 2} y={-10} width={w} height={14} rx={7} fill={mix12('#4a5a48', C.goldHi, lit)} />
      {/* 表面だけ光る：なでた跡 */}
      <ellipse cx={0} cy={-6} rx={w * 0.4} ry={5} fill={C.goldHi} opacity={0.5 * lit} />
      <text y={92 + 0} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink} opacity={0.95}>{label}</text>
    </g>
  );
};

/** 動画のカード（ロゴなし。再生の三角だけ） */
const VidCard: React.FC<{x: number; y: number; p: number; text: string; t: number; ph?: number}> = ({x, y, p, text, t, ph = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 230, top: y + Math.sin(t * 1.4 + ph) * 5, width: 460, opacity: cl(p * 1.5), transform: `scale(${0.7 + 0.3 * out3(p)})`}}>
      <div style={{position: 'relative', height: 250, borderRadius: 16, background: 'linear-gradient(160deg, #2a2440, #12101c)', border: '2px solid rgba(243,236,224,0.35)', overflow: 'hidden'}}>
        <svg width={460} height={250} style={{position: 'absolute'}}>
          <circle cx={230} cy={110} r={42} fill="rgba(217,179,106,0.9)" />
          <path d="M216,88 L250,110 L216,132 Z" fill="#12101c" />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: SANS, fontSize: 32, color: '#fff', whiteSpace: 'nowrap'}}>{text}</div>
      </div>
      <div style={{marginTop: 12, height: 14, width: 360, borderRadius: 7, background: 'rgba(243,236,224,0.25)'}} />
      <div style={{marginTop: 10, height: 14, width: 220, borderRadius: 7, background: 'rgba(243,236,224,0.15)'}} />
    </div>
  );

/** 話題リストのノート */
const Notebook: React.FC<{x: number; y: number; p: number; title: string; items: [string, number][]; erase?: number; t: number}> = ({x, y, p, title, items, erase = 0, t}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: 660, height: 640, opacity: cl(p * 1.4), transform: `perspective(1600px) rotateY(${(1 - out3(p)) * -40}deg) rotate(${2 + Math.sin(t * 0.7) * 0.6}deg)`,
      borderRadius: 14, background: 'linear-gradient(170deg, #f3ece0, #d8cdb8)', boxShadow: '0 20px 60px rgba(0,0,0,0.55), 0 0 50px rgba(255,210,150,0.2)'}}>
      {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 150 + i * 56, height: 2, background: 'rgba(60,80,140,0.25)'}} />)}
      <div style={{position: 'absolute', left: 70, top: 0, bottom: 0, width: 2, background: 'rgba(196,22,46,0.35)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: SERIF, fontSize: 46, color: '#1a1426', letterSpacing: 2, whiteSpace: 'nowrap'}}>{title}</div>
      {items.map(([s, q], i) => (
        <div key={i} style={{position: 'absolute', left: 100, top: 168 + i * 112, fontFamily: SERIFB, fontSize: 50, color: '#1a1426', whiteSpace: 'nowrap', clipPath: `inset(0 ${100 - cl(q) * 100}% 0 0)`, opacity: 1 - erase}}>
          <span style={{color: C.crimson, marginRight: 18}}>・</span>{s}
        </div>
      ))}
    </div>
  );

/** 「男」の札（彼女の胸の中。cold で冷えて灰色になり裏返る） */
const ManCard: React.FC<{x: number; y: number; cold: number; t: number}> = ({x, y, cold, t}) => {
  const flip = cl((cold - 0.55) / 0.45);
  const col = mix12(HOT, '#8a90a2', cold);
  return (
    <div style={{position: 'absolute', left: x - 120, top: y - 140, width: 240, height: 280, transform: `perspective(1200px) rotateY(${flip * 180}deg) translateY(${Math.sin(t * 1.5) * 6}px)`,
      borderRadius: 20, border: `5px solid ${col}`, background: flip > 0.5 ? 'rgba(40,44,58,0.9)' : `radial-gradient(circle at 50% 40%, ${col}55, rgba(20,10,20,0.9))`,
      boxShadow: `0 0 ${50 * (1 - cold)}px ${HOT}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {flip > 0.5 && <span style={{fontFamily: SERIF, fontSize: 84, color: '#a0a6b6', transform: 'scaleX(-1)', whiteSpace: 'nowrap'}}>いい人</span>}
      {flip <= 0.5 && <span style={{fontFamily: SERIF, fontSize: 160, color: mix12('#fff0f3', '#a0a6b6', cold), textShadow: `0 0 ${40 * (1 - cold)}px ${HOT}`}}>男</span>}
    </div>
  );
};

/** 雲（不安・嫌がられる） */
const Cloud: React.FC<{x: number; y: number; s: number; col?: string; o?: number}> = ({x, y, s, col = '#3a4054', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[[-90, 10, 70], [-30, -30, 90], [50, -20, 80], [110, 20, 60], [10, 30, 80]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={col} />)}
  </g>
);

/** 鍵のかかったカード（最後に明かす返し方） */
const LockCard: React.FC<{x: number; y: number; p: number; t: number; label: string}> = ({x, y, p, t, label}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 230, top: y, width: 460, height: 300, opacity: cl(p * 1.4), transform: `translateY(${(1 - out3(p)) * 40}px)`, borderRadius: 22,
      background: 'linear-gradient(160deg, rgba(60,40,18,0.92), rgba(16,12,8,0.95))', border: `3px solid ${C.goldHi}`, boxShadow: `0 0 ${30 + 14 * Math.sin(t * 3)}px rgba(255,200,120,0.45)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 8}}>{label}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: SERIF, fontSize: 120, color: C.goldHi, letterSpacing: 20, textShadow: `0 0 30px ${C.key}`}}>？？？</div>
      <svg width={80} height={90} style={{position: 'absolute', right: -30, top: -40}}>
        <path d="M22,40 L22,26 Q22,8 40,8 Q58,8 58,26 L58,40" fill="none" stroke={C.goldHi} strokeWidth={8} />
        <rect x={10} y={38} width={60} height={46} rx={8} fill={C.gold} />
        <circle cx={40} cy={58} r={7} fill="#2a1e10" />
      </svg>
    </div>
  );

/** 公園のベンチ（夜・街灯） */
const Park: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1100} fill="#0b1020" />
    {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={40 + ((i * 97) % 360)} r={1.5 + (i % 3)} fill="#fff" opacity={0.25 + 0.25 * Math.sin(t * 1.5 + i)} />)}
    <path d="M-400,700 Q300,640 900,690 T2320,670 L2320,1300 L-400,1300 Z" fill="#0f1a1a" />
    {[200, 1700].map((x, i) => (
      <g key={i} transform={`translate(${x},700)`}>
        <rect x={-10} y={-260} width={20} height={260} fill="#1a1612" />
        {[[-80, -300, 110], [40, -340, 120], [100, -280, 90], [-20, -380, 100]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill="#14241e" />)}
      </g>
    ))}
    <g transform="translate(1460,760)">
      <rect x={-8} y={-420} width={16} height={420} fill="#2a2430" />
      <path d="M-30,-420 L30,-420 L22,-450 L-22,-450 Z" fill="#3a3040" />
      <Glow cx={0} cy={-420} rx={(140) * 1.35} ry={(140) * 1.35} col="#ffd29a" o={0.35 + 0.05 * Math.sin(t * 4)} />
      <path d="M-24,-418 L24,-418 L220,40 L-260,40 Z" fill="#ffd29a" opacity={0.06} />
    </g>
  </g>
);
const Bench: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-330} y={-10} width={660} height={22} rx={6} fill="#4a3220" />
    <rect x={-330} y={24} width={660} height={22} rx={6} fill="#3a2618" />
    <rect x={-300} y={46} width={16} height={110} fill="#1a1612" />
    <rect x={284} y={46} width={16} height={110} fill="#1a1612" />
  </g>
);

/** 面接の部屋（白い蛍光灯・机・名札） */
const Interview: React.FC<{t: number; plate: number}> = ({t, plate}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1100} fill="#1a1e28" />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={i * 300 - 100} y={-300} width={6} height={1100} fill="#232836" />)}
    <rect x={560} y={30} width={800} height={18} rx={9} fill="#e8f4ff" opacity={0.85 + 0.15 * (Math.sin(t * 37) > 0.97 ? -1 : 0)} style={{filter: 'drop-shadow(0 0 20px #cfe8ff)'}} />
    <path d="M560,48 L1360,48 L1700,900 L220,900 Z" fill="#cfe8ff" opacity={0.05} />
    <rect x={-400} y={760} width={2720} height={600} fill="#121520" />
    {/* 机 */}
    <rect x={430} y={700} width={1060} height={30} fill="#3a3e4a" />
    <rect x={460} y={730} width={1000} height={250} fill="#2a2e38" />
    {/* 名札「面接」 */}
    <g opacity={plate} transform={`translate(960,${700 - 50 * out3(plate)})`}>
      <path d="M-120,0 L120,0 L100,-70 L-100,-70 Z" fill="#f3ece0" />
      <text y={-20} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill="#1a1426">面接</text>
    </g>
  </g>
);

// 場面のつなぎ：前の場面が消えきる前に次の場面を重ねて、切り替わりで画面が空にならないようにする（全編の確認で 0.5〜1.75 秒の空白が出たため）
const Shot: React.FC<React.ComponentProps<typeof KShot>> = (p) => <KShot {...p} w={[p.w[0] - 0.15, p.w[1] + 0.45] as const} />;

// ---------- 本体 ----------
export const Body12A: React.FC<Body12AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.3, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const kw = (id: string, k: string, endOf = true) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };
  const K = (id: string, k: string, pre = 0.35, d = 0.4) => ramp(t, kw(id, k, false) - pre, kw(id, k, false) - pre + d);

  // ---- 強調テロップ（9個。落ちる文字・叩きつける文字・2段・額縁・研究） ----
  const SL_O6: SW[][] = [[['その「今度」は、', false]], [['二度と来ません', true]]];
  const SL_O8: SW[][] = [[['なぜか', false], ['「いい人止まり」', true]]];
  const SL_014: SW[][] = [[['これは会話ではなく、', false]], [['面接', true], ['です', false]]];
  type TW = {a: number; b: number; text: string; kind: 'slam' | 'serif' | 'two' | 'title' | 'fact'; rows?: SW[][]; mode?: 'drop' | 'zoom'; parts?: [string, boolean][]; r1?: string; size?: number; label?: string};
  const TEL: TW[] = [
    {a: S('o06') - 0.05, b: E('o06') + 0.75, kind: 'slam', rows: SL_O6, mode: 'drop', text: 'その今度は二度と来ません'},
    {a: kw('o08', 'なぜか', false) - 0.1, b: E('o08') + 0.4, kind: 'slam', rows: SL_O8, mode: 'zoom', text: 'なぜかいい人止まり'},
    {a: S('014') + 0.02, b: E('014') + 0.4, kind: 'slam', rows: SL_014, mode: 'drop', text: 'これは会話ではなく面接です'},
    {a: kw('016', '1つの話', false) - 0.25, b: E('016') + 0.4, kind: 'two', r1: '1つの話をどこまでも', parts: [['一緒に', false], ['深掘りしてくれる男', true]], size: 112, text: '1つの話をどこまでも一緒に深掘りしてくれる男'},
    {a: S('108') - 0.05, b: E('108') + 0.55, kind: 'title', parts: [['「', false], ['連想ゲーム', true], ['」の感覚', false]], size: 112, text: '連想ゲームの感覚'},
    {a: S('119') + 0.02, b: E('119') + 0.35, kind: 'two', r1: '女性の答えが、そのまま', parts: [['次の質問の', false], ['材料', true], ['になる', false]], size: 108, text: '女性の答えがそのまま次の質問の材料になる'},
    {a: kw('123', '深い話', false) - 0.5, b: E('123') + 0.35, kind: 'two', r1: 'あなたが思っている以上に', parts: [['深い話を', false], ['聞いてほしい', true]], size: 108, text: 'あなたが思っている以上に深い話を聞いてほしい'},
    {a: kw('125', 'あなたが', false) - 0.2, b: E('125') + 0.35, kind: 'serif', parts: [['あなたが思うより', false], ['ずっと少ない', true]], size: 108, text: 'あなたが思うよりずっと少ない'},
    {a: kw('126', '一番', false) - 0.2, b: E('126') + 0.4, kind: 'two', r1: '深入りは申し訳ない', parts: [['その考えが', false], ['一番の原因', true]], size: 108, text: '深入りは申し訳ないその考えが一番の原因'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const mineAt0 = kw('o09', '4つの地雷', false);
  const bgDim = Math.max(dim, 0.85 * fw(t, mineAt0 - 0.35, S('o10') + 1.1, 0.4));

  // ---- 揺れ・閃光 ----
  const LANDS = TEL.filter((x) => x.kind === 'slam').flatMap((x) => slamLands(x.a, x.rows!));
  const chillAt = kw('o04', '一言', true) + 0.1; // 良かれと思った一言が女性に届く瞬間（静かに凍るので揺らさない）
  const HITS = [S('o10') + 1.0];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.6 : 0), 0) + HITS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 7) * 0.9 : 0), 0);
  const shx = Math.sin(t * 90) * 9 * shake, shy = Math.cos(t * 77) * 7 * shake;
  const mineAt = kw('o09', '4つの地雷', false);
  const BEATS = [S('title') + 0.1, chillAt, mineAt + 0.1, S('108') + 0.1];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const endFade = 1 - ramp(t, duration - 0.9, duration - 0.05);
  const bokeh = useBokeh(1212, 26);

  // ---- 女性の気持ちメーター（冒頭の痛み・o10 の約束・面接・パンの例・結び） ----
  const meterO = Math.max(fw(t, S('o02') - 0.2, S('o07') - 0.1), fw(t, S('o10') + 0.3, S('title') - 0.2), fw(t, S('010') - 0.25, E('014') + 0.3), fw(t, S('110') - 0.2, E('116') + 0.3), fw(t, S('126') - 0.1, duration - 0.3)) * (1 - 0.9 * dim);
  const meterV = keyv(t, [
    [0, 0.55], [S('o02'), 0.42], [kw('o03', 'どんどん', false), 0.28], [chillAt, 0.13], [kw('o05', 'また今度', false), 0.06], [S('o06'), 0.02],
    [S('o10') + 0.4, 0.18], [kw('o10', '抜け出して', false), 0.5], [kw('o10', '感情を動かし', false), 0.86],
    [S('010') - 1, 0.5], [S('010') + 0.4, 0.42], [S('011') + 0.3, 0.32], [S('012') + 0.3, 0.22], [S('013') + 0.5, 0.14], [S('014') + 0.3, 0.06],
    [S('110') - 1, 0.48], [kw('110', 'パン作り', false), 0.58], [kw('111', 'ところで', false), 0.26], [kw('111', '次のテーマ', false), 0.14],
    [S('112'), 0.44], [S('113') + 0.6, 0.62], [S('114') + 0.6, 0.72], [S('115') + 0.6, 0.84], [kw('115', 'うまく', false), 0.95],
    [S('126') - 0.6, 0.6], [kw('126', '申し訳ない'), 0.42], [kw('126', '男として'), 0.2], [S('127') - 0.1, 0.3], [S('127') + 1.2, 0.85],
  ], 0.7);

  // ---- 地雷トラッカー：o09「4つの地雷」で真ん中に大きく（全部「？」）→ すぐ消す ----
  const mineO = fw(t, mineAt - 0.35, S('o10') + 1.1, 0.4) * (1 - 0.9 * dim);

  const tA = S('title') - 0.2, tB = E('title') + 0.1;

  // パンの例（連想の糸）
  const BAD: ChatItem[] = [
    {who: 'her', text: '最近、パン作りにはまってるんです', at: S('110') + 0.5, hook: 'パン作り'},
    {who: 'me', text: 'へえ。ところで、休みの日は他に何してるの？', at: S('111') + 0.5, bad: true},
  ];
  const GOOD: ChatItem[] = [
    {who: 'her', text: '最近、パン作りにはまってるんです', at: S('112') - 0.2, hook: 'パン作り'},
    {who: 'me', text: 'パン？ 家で焼くの、すごいね', at: S('113'), hook: 'パン'},
    {who: 'me', text: '最初に焼いたのって、どんなパンだったの？', at: kw('113', '最初に', false) - 0.1},
    {who: 'her', text: '最初は食パンを焼いたんですけど、全然ふくらまなくて', at: S('114'), hook: 'ふくらまなくて'},
    {who: 'me', text: 'え、ペシャンコになったの？ それはちょっと見てみたかったな', at: S('115'), hook: 'ペシャンコ'},
    {who: 'me', text: 'うまく焼けた瞬間ってどんな気分なの？', at: kw('115', 'うまく', false) - 0.1},
  ];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * bgDim, filter: bgDim > 0.01 ? `blur(${bgDim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 1200} warm={0.35} />

          {/* ===== o01：女性との会話に困る男性へ（夜のバーのカウンター。言葉が出てこない） ===== */}
          <Shot t={t} w={[0, E('o01') + 0.35]} enter="fade" exit="whipL" cam={[1.12, 1.0, 0, 0, -10, 10]}>
            {(() => {
              const stuck = P('o01', 0.2, 0.8);
              const two = P('o01', -0.1, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <BarBack t={t} cold={0.25 * stuck} />
                    <Bust t={t} x={760} y={680} s={1.6} color={WOMAN} female ph={1.2} bow={0.15 * stuck} />
                    <Bust t={t} x={1180} y={680} s={1.7} color={mix12(MAN, '#9aa3b8', stuck)} ph={0.2} bow={0.5 * stuck} />
                    <BarCounter cold={0.25 * stuck} />
                    <Glass x={700} y={800} s={1.1} />
                    <Glass x={1250} y={800} s={1.1} tilt={4} />
                    <Candle x={960} y={792} t={t} s={1.0} />
                    {stuck > 0 && <Sweat x={1240} y={510} t={t} o={stuck} />}
                    {/* 出てこない言葉のかけらが消えていく */}
                    {stuck > 0 && ['あ', 'の', '…', 'え', 'っ'].map((ch, i) => {
                      const q = ((t - S('o01') + i * 0.45) % 2.2) / 2.2;
                      return <text key={i} x={1180 + (i - 2) * 60 + Math.sin(t + i) * 20} y={380 - q * 160} textAnchor="middle" fontFamily={SERIFB} fontSize={54} fill={C.ink} opacity={stuck * (1 - q) * 0.7 * (q > 0 ? 1 : 0)} style={{filter: `blur(${q * 6}px)`}}>{ch}</text>;
                    })}
                  </svg>
                  <Say x={1200} y={210} p={stuck} lines={['……']} size={64} tail="b" think />
                  <Tag x={960} y={70} o={two} text="女性との会話" color={C.gold} size={50} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o02：話題を必死に探す。沈黙のたびに焦って、心拍数が上がる（時計・心電図） ===== */}
          <Shot t={t} w={win('o02', 'o02', 0.35, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.1, 30, -10]}>
            {(() => {
              const hunt = P('o02', 0, 0.5), sil = K('o02', '沈黙', 0.3, 0.5), beat = K('o02', '心拍数', 0.4, 0.8);
              const rate = 1 + 2.2 * beat + 0.6 * sil;
              const topics = ['天気？', '仕事？', '趣味？', 'ニュース？', '最近どう？'];
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 50% 60% at 60% 45%, rgba(255,59,85,${0.08 + 0.18 * beat * (0.6 + 0.4 * Math.sin(t * 8 * rate))}) 0%, transparent 70%)`} />
                  <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: SERIF, fontSize: 380, color: 'transparent', WebkitTextStroke: '2px rgba(127,216,255,0.35)', letterSpacing: 60, opacity: sil}}>沈黙</div>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Clock x={520} y={300} r={130} t={t * (1 + beat)} o={hunt} />
                    <Bust t={t * (1 + beat)} x={1180} y={560} s={2.6} color={MAN} ph={0.4} bow={0.25 * sil} />
                    <Front y={780} col="#0a0710" />
                    <Sweat x={1270} y={360} t={t} o={sil} />
                    <Sweat x={1100} y={380} t={t} o={beat} ph={0.5} />
                    {/* 頭のまわりを回る話題の候補 */}
                    {topics.map((s, i) => {
                      const a = t * (0.9 + 0.8 * beat) + (i / topics.length) * Math.PI * 2;
                      const x = 1180 + Math.cos(a) * 380, y = 330 + Math.sin(a) * 120;
                      const front = Math.sin(a) > 0;
                      return (
                        <g key={i} opacity={hunt * (front ? 0.95 : 0.45)}>
                          <rect x={x - 100} y={y - 34} width={200} height={68} rx={14} fill="rgba(26,32,58,0.92)" stroke="rgba(243,236,224,0.6)" strokeWidth={2} />
                          <text x={x} y={y + 14} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill={C.ink}>{s}</text>
                        </g>
                      );
                    })}
                    {/* 心電図 */}
                    <ECG t={t} x0={300} x1={1700} y={820} per={420 / rate} amp={70 + 50 * beat} col={mix12(ICE, NG12, beat)} o={0.4 + 0.6 * beat} shift={t * 300 * rate} />
                    <g transform={`translate(260,820) scale(${1 + 0.25 * Math.pow(Math.max(0, Math.sin(t * Math.PI * rate * 1.6)), 8)})`}>
                      <Heart x={0} y={-10} s={1.1} color={mix12(ICE, NG12, beat)} />
                    </g>
                  </svg>
                  <Tag x={1180} y={60} o={hunt} text="話題を必死に探す" color={C.gold} size={46} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o03：やっと話が続いたと思ったら、女性の相づちがどんどん短くなる（「へえ〜！」→「へえ」→「うん」→「…」と吹き出しが縮む） ===== */}
          <Shot t={t} w={win('o03', 'o03', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.08, 0, -30]}>
            {(() => {
              const go = P('o03', 0, 0.6);
              const st = S('o03') + 0.5, step = (E('o03') - S('o03') - 0.7) / 4;
              const REP: [string, number][] = [['へえ〜！', 70], ['へえ', 54], ['うん', 42], ['…', 34]];
              const n = Math.min(4, Math.max(0, Math.floor((t - st) / step) + 1));
              const away = cl((t - st - step * 1.5) / (step * 2.5));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Cafe t={t} day={0.2} cold={0.35 * away} seed={31} />
                    <Bust t={t} x={600} y={620} s={1.7} color={mix12(WOMAN, '#a8a2b0', away)} female ph={2} bow={0.55 * away} />
                    <Bust t={t} x={1340} y={620} s={1.75} color={MAN} ph={0.3} bow={-0.2 * go} />
                    <Front y={780} col="#1a1012" />
                    <Table x={960} y={760} w={760} cold={0.35 * away} />
                    <Cup x={820} y={750} t={t} steam={1 - away} />
                    <Cup x={1110} y={750} t={t} />
                  </svg>
                  {/* 男の吹き出し：話は続いている（中身は出さない。線がどんどん伸びる） */}
                  <div style={{position: 'absolute', left: 1020, top: 120, width: 660, height: 230, opacity: cl(go * 1.4), transform: `scale(${0.85 + 0.15 * go})`, transformOrigin: '60% 100%',
                    borderRadius: 40, background: 'rgba(233,220,192,0.95)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
                    {[0, 1, 2].map((i) => {
                      const len = cl((t - S('o03') - 0.2 - i * 0.6) / 1.2);
                      return <div key={i} style={{position: 'absolute', left: 50, top: 50 + i * 54, height: 22, width: (520 - i * 80) * len, borderRadius: 11, background: 'rgba(90,70,40,0.55)'}} />;
                    })}
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute'}} opacity={cl(go * 1.4)}>
                    <path d="M1300,348 L1360,348 L1330,410 Z" fill="rgba(233,220,192,0.95)" />
                  </svg>
                  {/* 女性の相づち：1つ出るたびに短く、小さく、色が冷える */}
                  {REP.map(([s, size], i) => {
                    if (i >= n) return null;
                    const a0 = st + i * step, p = ramp(t, a0, a0 + 0.25);
                    const old = i < n - 1 ? 0.55 : 1;
                    const col = mix12('#ffd6e0', '#9aa3b8', i / 3);
                    return (
                      <div key={i} style={{position: 'absolute', left: 250 + i * 40, top: [96, 222, 324, 404][i], opacity: p * old, transform: `translateY(${(1 - p) * 20}px) scale(${0.8 + 0.2 * p})`, transformOrigin: 'left center'}}>
                        <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: '#1a1426', padding: `${size * 0.22}px ${size * 0.5}px`, borderRadius: size * 0.5, background: col, whiteSpace: 'nowrap', boxShadow: '0 8px 22px rgba(0,0,0,0.4)'}}>{s}</span>
                      </div>
                    );
                  })}
                  <Tag x={1350} y={430} o={K('o03', '相づち', 0.4, 0.5)} text="相づちがどんどん短く" color={ICE} size={40} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o04：良かれと思って返した一言で、その場の空気がすっと冷える（一言が届いた瞬間、店ごと青く凍る） ===== */}
          <Shot t={t} w={[S('o04') - 0.3, E('o04') + 0.25]} enter="whipL" exit="blur" cam={[1.06, 1.0]}>
            {(() => {
              const g = P('o04', 0, 0.4);
              const fly = ramp(t, chillAt - 0.9, chillAt);
              const cold = ramp(t, chillAt, kw('o04', '冷える'));
              const after = cl((t - chillAt) / 0.6);
              const snow = Array.from({length: 26}, (_, i) => ({x: (i * 151) % 1920, ph: (i * 0.37) % 1, s: 3 + (i % 4)}));
              const bx = 1250 - 560 * fly, by = 300 - Math.sin(fly * Math.PI) * 60;
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 60% 60% at 50% 50%, rgba(127,216,255,${0.2 * cold}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <BarBack t={t} cold={0.15 + 0.8 * cold} />
                    <Bust t={t} x={620} y={680} s={1.7} color={mix12(WOMAN, '#9aa3b8', cold)} female ph={1} bow={0.45 * cold} />
                    <Bust t={t} x={1320} y={680} s={1.75} color={MAN} ph={0.5} bow={-0.2 * g * (1 - cold)} />
                    <BarCounter cold={0.15 + 0.8 * cold} />
                    {/* カウンターに霜が広がる */}
                    {Array.from({length: 14}, (_, i) => {
                      const d = Math.abs(i - 6.5) / 6.5, q = cl(cold * 1.6 - d);
                      const x = 960 + (i - 6.5) * 150;
                      return <path key={i} d={`M${x - 50},804 L${x - 20},${804 - 30 * q} L${x},804 L${x + 26},${804 - 44 * q} L${x + 50},804 Z`} fill="#dff4ff" opacity={0.75 * q} />;
                    })}
                    {/* 雪の粒が静かに降りる */}
                    {cold > 0 && snow.map((sn, i) => {
                      const q = ((t * 0.25 + sn.ph) % 1);
                      return <circle key={i} cx={sn.x + Math.sin(t + i) * 20} cy={q * 760} r={sn.s} fill="#eaf8ff" opacity={cold * 0.7 * (1 - q * 0.6)} />;
                    })}
                    {/* 温度計（数字は出さない） */}
                    <g transform="translate(1710,250)" opacity={g}>
                      <rect x={-22} y={0} width={44} height={330} rx={22} fill="rgba(8,10,20,0.75)" stroke={C.ink} strokeWidth={3} />
                      <circle cx={0} cy={350} r={40} fill={mix12(HOT, ICE, cold)} stroke={C.ink} strokeWidth={3} />
                      <rect x={-11} y={30 + 260 * cold} width={22} height={300 - 260 * cold} rx={11} fill={mix12(HOT, ICE, cold)} />
                    </g>
                  </svg>
                  {/* 良かれと思った一言（中身は出さない）が女性へ飛んでいき、届いた瞬間に凍る */}
                  {fly > 0 && (
                    <div style={{position: 'absolute', left: bx - 130, top: by - 45, width: 260, height: 90, borderRadius: 45, opacity: 1 - 0.5 * after,
                      background: mix12('#e9dcc0', '#cfeaff', after), border: after > 0 ? `3px solid rgba(223,244,255,${after})` : 'none', boxShadow: `0 0 ${30 * after}px ${ICE}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
                      {[0, 1, 2].map((k) => <div key={k} style={{width: 18, height: 18, borderRadius: 9, background: mix12('#6a5a40', '#7aa0c0', after)}} />)}
                    </div>
                  )}
                  <Tag x={1320} y={120} o={g * (1 - fly)} text="良かれと思って" color={C.gold} size={44} w={400} />
                  <Tag x={960} y={120} o={K('o04', '空気', 0.3, 0.5)} text="空気がすっと冷える" color={ICE} size={50} w={520} fg="#dff4ff" />
                </>
              );
            })()}
          </Shot>

          {/* ===== o05：初めてのデートが終わり、次の誘いには「また今度」 ===== */}
          <Shot t={t} w={[S('o05') - 0.3, E('o05') + 0.3]} enter="blur" exit="zoom" cam={[1.0, 1.1, 0, 0, 0, -20]}>
            {(() => {
              const send = P('o05', 0.05, 0.4), typing = fw(t, S('o05') + 0.5, kw('o05', 'また今度', false) - 0.1, 0.15), rep = K('o05', 'また今度', 0.3, 0.35);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 40% 60% at 50% 45%, rgba(127,216,255,${0.1 + 0.15 * rep}) 0%, transparent 70%)`} />
                  <Phone x={1000} y={60} w={560} h={860}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 50, height: 90, borderBottom: '1px solid rgba(243,236,224,0.2)', display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 30}}>
                      <div style={{width: 52, height: 52, borderRadius: 26, background: WOMAN, opacity: 0.8}} />
                      <div style={{fontFamily: SANS, fontSize: 30, color: C.ink}}>女性</div>
                    </div>
                    <Bubble x={530} y={250} p={send} text="次、いつなら空いてる？" me size={32} w={500} read={send} />
                    {typing > 0 && (
                      <div style={{position: 'absolute', left: 30, top: 380, padding: '16px 26px', borderRadius: 26, background: '#2c3458', opacity: typing, display: 'flex', gap: 10}}>
                        {[0, 1, 2].map((i) => <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: C.ink, opacity: 0.4 + 0.6 * Math.max(0, Math.sin(t * 8 - i))}} />)}
                      </div>
                    )}
                    <Bubble x={30} y={380} p={rep} text="また今度" size={50} w={400} />
                  </Phone>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Fig t={t} x={520} y={900} s={2.4} color={mix12(MAN, '#8a90a2', rep)} droop={0.7 * rep} lean={0.2 * rep} ph={0.3} />
                    <Glow cx={600} cy={560} rx={(100) * 1.35} ry={(100) * 1.35} col="#cfe8ff" o={0.25} />
                  </svg>
                  <Tag x={420} y={150} o={K('o05', '初めてのデート', 0.3, 0.5)} text="初めてのデートのあと" color={C.gold} size={40} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o06：その「今度」は二度と来ない（カレンダーがめくれ続け、吹き出しが凍って割れる） ===== */}
          <Shot t={t} w={[S('o06') - 0.3, E('o06') + 0.7]} enter="zoom" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const q = P('o06', 0, 1.4);
              return (
                <>
                  <Bleed bg="radial-gradient(ellipse 60% 60% at 50% 50%, rgba(127,216,255,0.14) 0%, transparent 70%)" />
                  {Array.from({length: 10}, (_, i) => {
                    const ph = ((t * 2.2 + i * 0.1) % 1);
                    return (
                      <div key={i} style={{position: 'absolute', left: 760, top: 200, width: 400, height: 460, opacity: 1 - ph, transform: `translate(${ph * (i % 2 ? 700 : -700)}px, ${ph * ph * 500}px) rotate(${ph * (i % 2 ? 40 : -40)}deg)`,
                        background: '#e8e4dc', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
                        <div style={{height: 80, background: '#5a6a88', borderRadius: '12px 12px 0 0'}} />
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, padding: 20}}>
                          {Array.from({length: 28}, (_, k) => <div key={k} style={{height: 36, borderRadius: 4, background: 'rgba(90,106,136,0.18)'}} />)}
                        </div>
                      </div>
                    );
                  })}
                  <div style={{position: 'absolute', left: 760, top: 200, width: 400, height: 460, background: '#e8e4dc', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', filter: `grayscale(${q})`}}>
                    <div style={{height: 80, background: '#5a6a88', borderRadius: '12px 12px 0 0'}} />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: SERIF, fontSize: 90, color: '#5a6a88', letterSpacing: 8}}>今度</div>
                    <svg width={400} height={460} style={{position: 'absolute', left: 0, top: 0}}>
                      <path d="M80,140 L320,380 M320,140 L80,380" stroke={ICE2} strokeWidth={10} strokeDasharray={340} strokeDashoffset={340 * (1 - q)} strokeLinecap="round" />
                    </svg>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o07：良かれと思って話すほど、女性の中の「男」の札が冷えて裏返る ===== */}
          <Shot t={t} w={win('o07', 'o07', 0.2, 0.3)} enter="fade" exit="blur" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const g = P('o07', 0.2, 0.5), cold = ramp(t, kw('o07', '良かれ', false), kw('o07', '見られなく'));
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 40% 60% at 36% 50%, ${mix12('#ff7a9a', '#3a6d8f', cold)}33 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Glow cx={700} cy={500} rx={(260) * 1.35} ry={(300) * 1.35} col={mix12(HOT, ICE2, cold)} o={0.25} />
                    <Bust t={t} x={700} y={560} s={3.2} color={mix12(WOMAN, '#8a90a2', cold * 0.7)} female ph={1} />
                    <Fig t={t} x={1560} y={900} s={2.3} color={MAN} dir={-1} ph={0.5} reach={0.4} />
                    {/* 良かれと思った言葉が飛んでいき、当たるたびに冷える */}
                    {Array.from({length: 6}, (_, i) => {
                      const q = ((t - S('o07') - i * 0.7) % 4.2) / 1.6;
                      if (q < 0 || q > 1 || t < S('o07') + i * 0.7) return null;
                      const x = 1480 - q * 700, y = 500 - Math.sin(q * Math.PI) * 140 + (i % 3) * 40;
                      return (
                        <g key={i} opacity={(1 - q * q) * g}>
                          <rect x={x - 70} y={y - 30} width={140} height={60} rx={26} fill="#e9dcc0" />
                          <path d={`M${x + 30},${y + 28} L${x + 48},${y + 46} L${x + 50},${y + 24} Z`} fill="#e9dcc0" />
                          {[0, 1, 2].map((k) => <circle key={k} cx={x - 30 + k * 30} cy={y} r={6} fill="#6a5a40" />)}
                        </g>
                      );
                    })}
                  </svg>
                  <ManCard x={700} y={720} cold={cold} t={t} />
                  <Tag x={1450} y={170} o={g} text="良かれと思って" color={C.gold} size={48} w={440} />
                  <Tag x={700} y={60} o={ramp(t, kw('o07', '「男」', false) - 0.3, kw('o07', '「男」', false) + 0.1)} text="女性の中の「男」" color={mix12(HOT, ICE, cold)} size={46} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o08：話題を用意するほど、優しくするほど、いい人止まり ===== */}
          <Shot t={t} w={[S('o08') - 0.3, E('o08') + 0.35]} enter="blur" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const a = K('o08', '話題を', 0.2, 1.2), b = K('o08', '優しく', 0.2, 1.2), gray = K('o08', 'いい人', 0.4, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ellipse cx={960} cy={900} rx={220} ry={26} fill="rgba(0,0,0,0.45)" />
                    <Fig t={t} x={960} y={900} s={2.8} color={mix12(MAN, '#8a90a2', gray)} ph={0.2} />
                    {/* 左：話題のカードが積み上がる */}
                    {Array.from({length: 8}, (_, i) => {
                      const q = cl(a * 8 - i);
                      return <rect key={i} x={460 + Math.sin(i * 2.1) * 14} y={860 - i * 70 - (1 - q) * 200} width={260} height={56} rx={8} fill="#e9dcc0" stroke="#8a6a3a" strokeWidth={2} opacity={q} transform={`rotate(${Math.sin(i * 1.7) * 4},590,${880 - i * 70})`} />;
                    })}
                    {/* 右：やわらかいクッション（優しさ）が積み上がる */}
                    {Array.from({length: 6}, (_, i) => {
                      const q = cl(b * 6 - i);
                      return <ellipse key={i} cx={1360 + Math.sin(i * 1.9) * 16} cy={860 - i * 74 - (1 - q) * 200} rx={130} ry={40} fill={HOT2} opacity={0.75 * q} />;
                    })}
                  </svg>
                  <Tag x={590} y={140} o={a} text="話題をたくさん" color={C.gold} size={46} w={420} />
                  <Tag x={1360} y={140} o={b} text="優しく" color={HOT2} size={46} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o09：話題を1つも用意せずに、沈黙で焦らなくなる（空のノート・落ち着いた心電図） ===== */}
          <Shot t={t} w={[S('o09') - 0.3, mineAt + 0.6]} enter="iris" exit="zoomOut" cam={[1.0, 1.06]}>
            {(() => {
              const p = P('o09', 0, 0.5), er = K('o09', '1つも', 0.2, 0.9), calm = K('o09', '沈黙', 0.2, 0.8);
              return (
                <>
                  <Notebook x={260} y={190} p={p} title="話題リスト" items={[['仕事の話', 1], ['趣味の話', 1], ['最近のニュース', 1]]} erase={er} t={t} />
                  {er > 0.5 && <Stamp x={590} y={520} p={ramp(t, kw('o09', '1つも', false) + 0.4, kw('o09', '1つも', false) + 0.75)} text="用意しない" color={C.goldHi} size={64} rot={-8} />}
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ECG t={t} x0={1080} x1={1700} y={380} per={360 - 160 * (1 - calm)} amp={90 - 50 * calm} col={mix12(NG12, '#9fe0c0', calm)} shift={t * 260 * (1.8 - calm)} />
                    <Fig t={t} x={1390} y={900} s={2.0} color={MAN} ph={0.4} />
                  </svg>
                  <Tag x={1390} y={190} o={calm} text="沈黙で焦らない" color="#9fe0c0" size={46} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o10：いい人止まりを抜け出して、女性の感情を動かす（灰色の枠を破って出る・鍵のかかった返し方） ===== */}
          <Shot t={t} w={[S('o10') - 0.4, tA + 0.3]} enter="fade" exit="fade" cam={[1.04, 1.0]}>
            {(() => {
              const fr = P('o10', -0.3, 0.5), brk = ramp(t, kw('o10', '抜け出して', false) - 0.1, kw('o10', '抜け出して', false) + 0.3), out = ramp(t, kw('o10', '抜け出して', false) + 0.1, kw('o10', '抜け出して', false) + 1.3), moved = K('o10', '感情を動かし', 0.3, 0.8), lock = K('o10', '具体的な', 0.3, 0.5);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 45% 55% at 46% 55%, rgba(255,122,154,${0.06 + 0.2 * moved}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {/* いい人止まりの枠 */}
                    {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dx, dy], i) => (
                      <rect key={i} x={dx === 0 ? 470 : dx < 0 ? 470 : 790} y={dy === 0 ? 300 : dy < 0 ? 300 : 900} width={dx === 0 ? 330 : 10} height={dy === 0 ? 610 : 10}
                        fill="#a0a6b6" opacity={fr * (1 - brk * 0.85)} transform={`translate(${dx * brk * 160},${dy * brk * 120 + (dy === 0 ? brk * brk * 200 : 0)}) rotate(${brk * (i % 2 ? 20 : -16)},635,600)`} />
                    ))}
                    <text x={635} y={276} textAnchor="middle" fontFamily={SERIFB} fontSize={50} fill="#c0c6d6" opacity={fr * (1 - brk)}>いい人止まり</text>
                    <Fig t={t} x={635 + 240 * out} y={900} s={2.4} color={mix12('#8a90a2', MAN, out)} walk={out > 0.02 && out < 0.98 ? 1 : 0} ph={0.3} />
                    <Fig t={t} x={1180} y={905} s={2.25} color={WOMAN} female dir={-1} ph={1.5} lean={-0.15 * moved} />
                    {moved > 0 && Array.from({length: 6}, (_, i) => {
                      const q = ((t - kw('o10', '感情', false) + i * 0.33) % 2) / 2;
                      return <Heart key={i} x={1120 + (i % 3) * 50 + Math.sin(t * 2 + i) * 16} y={560 - q * 260} s={0.65} color={HOT} o={moved * (1 - q) * (q > 0 ? 1 : 0)} />;
                    })}
                  </svg>
                  <LockCard x={1520} y={260} p={lock} t={t} label="具体的な会話の方法" />
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：女が本気で惚れる／男の会話 ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.05, 1.0]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 0.9), p2 = ramp(t, tA + 0.7, tA + 1.6), p3 = ramp(t, tA + 1.5, tA + 2.4), p4 = ramp(t, tA + 2.2, tA + 3.2);
              return (
                <AbsoluteFill>
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 50% at 50% 46%, rgba(255,122,154,0.16) 0%, transparent 70%)'}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.4 + b.ph) * 14} cy={b.y} r={b.s} fill={i % 3 ? HOT : C.goldHi} opacity={(0.05 + 0.04 * Math.sin(t * 1.1 + b.ph)) * p1} />)}
                    <g opacity={p4}>
                      <ellipse cx={260} cy={930} rx={150} ry={20} fill={HOT} opacity={0.25} />
                      <Fig t={t} x={260} y={930} s={2.4} color={MAN} ph={0.3} lean={-0.1} />
                      <ellipse cx={1660} cy={930} rx={150} ry={20} fill={HOT} opacity={0.25} />
                      <Fig t={t} x={1660} y={930} s={2.3} color={WOMAN} female dir={-1} ph={1.2} lean={-0.12} />
                      {Array.from({length: 5}, (_, i) => {
                        const q = ((t * 0.35 + i * 0.2) % 1);
                        return <Heart key={i} x={1660 + Math.sin(t * 2 + i) * 30} y={640 - q * 220} s={0.5} color={HOT} o={(1 - q) * 0.8} />;
                      })}
                    </g>
                    <g transform={`translate(960,470) rotate(${t * 4})`} opacity={0.25 * p1}>
                      <circle r={520} fill="none" stroke={C.gold} strokeWidth={1.5} strokeDasharray="6 14" />
                    </g>
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center', marginTop: -110}}>
                      <div style={{fontFamily: SANS, fontSize: 32, letterSpacing: 16, color: C.gold, marginBottom: 30, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 132, color: C.ink, letterSpacing: 10, opacity: p2, transform: `translateX(${(1 - p2) * -50}px)`, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,122,154,0.45)'}}>
                        女が<span style={{color: HOT}}>本気で惚れる</span>
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 170, letterSpacing: 16, marginTop: 18, opacity: p3, transform: `scale(${1.3 - 0.3 * out3(p3)})`, whiteSpace: 'nowrap',
                        background: `linear-gradient(100deg, ${C.goldHi} 0%, ${C.key} 60%, ${C.crimsonHi} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,120,50,0.55))'}}>男の会話</div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c0')} b={E('c0') + 0.2} no="通説の否定" num="00" title={['「話題をたくさん用意すればいい」', 'は大間違い']} size={70} color={HOT} />

          {/* ===== 001：会話が苦手な男が、最初にやること（夜の部屋でスマホを握る） ===== */}
          <Shot t={t} w={win('001', '001', 0.2, 0.3)} enter="zoom" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const p = P('001', 0.1, 0.5), dec = K('001', '決まって', 0.3, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <rect x={-400} y={-300} width={2720} height={1100} fill="#0e1220" />
                    <rect x={1250} y={140} width={420} height={500} fill="#1a2440" stroke="#3a3040" strokeWidth={14} />
                    <circle cx={1540} cy={260} r={50} fill="#e8e4d0" opacity={0.7} />
                    <rect x={-400} y={800} width={2720} height={400} fill="#0a0c16" />
                    <Clock x={460} y={260} r={100} t={t} o={p} />
                    <Fig t={t} x={760 + Math.sin(t * 0.9) * 120} y={880} s={2.6} color={MAN} walk={0.8} dir={Math.cos(t * 0.9) > 0 ? 1 : -1} ph={0.2} reach={0.6} />
                  </svg>
                  <Tag x={960} y={80} o={p} text="会話が苦手な男" color={C.gold} size={48} w={460} />
                  <Stamp x={1450} y={760} p={dec} text="最初にやること" color={C.goldHi} size={52} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 002〜003：デート前に「盛り上がる話題リスト」を調べて頭に入れる（検索欄とノート） ===== */}
          <Shot t={t} w={win('002', '003', 0.3, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.05, 10, -10]}>
            {(() => {
              const q = 'デート 盛り上がる 話題';
              const typed = Math.floor(cl((t - S('002') - 0.1) / 1.4) * q.length);
              const nb = K('002', '話題リスト', 0.3, 0.6);
              const it = [K('003', '仕事', 0.3, 0.6), K('003', '趣味', 0.3, 0.6), K('003', 'ニュース', 0.5, 0.6)];
              const head = K('002', '頭に入れて', 0.3, 0.6);
              return (
                <>
                  <div style={{position: 'absolute', left: 230, top: 120, width: 760, height: 90, borderRadius: 45, background: 'rgba(243,236,224,0.95)', display: 'flex', alignItems: 'center', paddingLeft: 40, gap: 20,
                    opacity: P('002', 0, 0.3), boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
                    <svg width={40} height={40}><circle cx={16} cy={16} r={12} fill="none" stroke="#5a6070" strokeWidth={4} /><line x1={25} y1={25} x2={36} y2={36} stroke="#5a6070" strokeWidth={5} strokeLinecap="round" /></svg>
                    <span style={{fontFamily: SANS, fontSize: 40, color: '#1a1426', whiteSpace: 'nowrap'}}>{q.slice(0, typed)}<span style={{opacity: Math.sin(t * 8) > 0 ? 1 : 0}}>|</span></span>
                  </div>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} style={{position: 'absolute', left: 260, top: 250 + i * 90, width: 700, opacity: ramp(t, S('002') + 1.5 + i * 0.15, S('002') + 1.8 + i * 0.15) * (1 - 0.5 * nb)}}>
                      <div style={{height: 22, width: 520 - i * 60, borderRadius: 11, background: 'rgba(160,190,255,0.5)'}} />
                      <div style={{height: 14, marginTop: 12, width: 640 - i * 40, borderRadius: 7, background: 'rgba(243,236,224,0.2)'}} />
                    </div>
                  ))}
                  <Notebook x={1060} y={150} p={nb} title="盛り上がる話題リスト" items={[['仕事の話', it[0]], ['趣味の話', it[1]], ['最近のニュース', it[2]]]} t={t} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Bust t={t} x={600} y={780} s={1.6} color={MAN} ph={0.4} o={head} />
                    <g opacity={head}>
                      <rect x={200} y={880} width={820} height={30} fill="#3a2a1c" />
                      <rect x={220} y={910} width={780} height={200} fill="#1a1210" />
                      <Glow cx={380} cy={860} rx={(160) * 1.35} ry={(90) * 1.35} col="#ffd29a" o={0.35} />
                      <path d="M330,880 L350,800 L420,780" fill="none" stroke="#5a4a3a" strokeWidth={8} />
                      <path d="M400,770 L460,760 L450,800 Z" fill="#5a4a3a" />
                    </g>
                    {head > 0 && [0, 1, 2].map((i) => {
                      const qq = ((t * 0.8 + i / 3) % 1);
                      return <rect key={i} x={960 - qq * 330} y={420 + i * 70 - qq * 160} width={90} height={26} rx={5} fill="#e9dcc0" opacity={head * (1 - qq) * 0.8} />;
                    })}
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 004：他のチャンネルの動画や恋愛コンサルタントの多くは「まずは話題を用意しろ」 ===== */}
          <Shot t={t} w={win('004', '004', 0.25, 0.3)} enter="blur" exit="whipL" cam={[1.08, 1.0]}>
            <>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <VidCard key={i} x={420 + (i % 3) * 540} y={180 + Math.floor(i / 3) * 360} p={ramp(t, S('004') + i * 0.25, S('004') + i * 0.25 + 0.4)} text={i % 2 ? '話題を用意しろ' : 'まずは話題を用意しろ'} t={t} ph={i} />
              ))}
              <Tag x={960} y={70} o={P('004', 0, 0.4)} text="他のチャンネル・恋愛コンサルタント" color={C.gold} size={44} w={760} />
            </>
          </Shot>

          {/* ===== 005：無言にならないための最低限のネタは、知っておいて悪くない（盾が沈黙の「……」をはじく） ===== */}
          <Shot t={t} w={win('005', '005', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const sh = K('005', '無言', 0.3, 0.6), ok = K('005', '悪くありません', 0.4, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g transform={`translate(960,520) scale(${0.7 + 0.3 * out3(sh)})`} opacity={sh}>
                      <path d="M0,-220 L180,-160 Q190,60 0,220 Q-190,60 -180,-160 Z" fill="rgba(217,179,106,0.18)" stroke={C.goldHi} strokeWidth={8} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />
                      <text y={30} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill={C.goldHi}>最低限</text>
                    </g>
                    {Array.from({length: 6}, (_, i) => {
                      const q = ((t * 0.9 + i / 6) % 1);
                      const side = i % 2 ? 1 : -1;
                      const x = 960 + side * (900 - q * 700), y = 300 + (i % 3) * 160;
                      const bounce = q > 0.75 ? (q - 0.75) * 4 : 0;
                      return <text key={i} x={x + side * bounce * 300} y={y - bounce * 200} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={ICE} opacity={sh * (1 - bounce)}>……</text>;
                    })}
                  </svg>
                  <Tag x={960} y={90} o={sh} text="無言にならない" color={C.gold} size={48} w={440} />
                  <Tag x={960} y={800} o={ok} text="悪くはない" color="#9fe0c0" size={50} w={360} fg="#c8f5dc" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 006：用意した通りに進むことなど、一度もない（まっすぐの線路と、それていく本物の会話） ===== */}
          <Shot t={t} w={win('006', '006', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const plan = P('006', 0.1, 1.0), real = K('006', '用意した通り', -0.4, 2.0), never = K('006', '一度も', 0.3, 0.4);
              const rp = 'M260,560 C520,560 640,420 820,480 S1080,760 1260,640 S1500,300 1700,420';
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <line x1={260} y1={560} x2={260 + 1440 * plan} y2={560} stroke="rgba(243,236,224,0.55)" strokeWidth={8} strokeDasharray="22 16" />
                    <circle cx={1700} cy={560} r={20} fill="none" stroke="rgba(243,236,224,0.6)" strokeWidth={5} opacity={plan} />
                    <path d={rp} fill="none" stroke={HOT} strokeWidth={10} strokeLinecap="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - real)} style={{filter: `drop-shadow(0 0 12px ${HOT})`}} />
                    <circle cx={260} cy={560} r={22} fill={C.goldHi} />
                  </svg>
                  <Tag x={560} y={600} o={plan} text="用意した通り" color="rgba(243,236,224,0.8)" size={42} w={380} />
                  <Tag x={1300} y={800} o={real} text="実際の会話" color={HOT} size={42} w={340} fg={HOT2} />
                  <Stamp x={960} y={220} p={never} text="一度もない" color={C.crimsonHi} size={70} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 007：人によってツボが違うのに、リスト通りに進めるから噛み合わない（歯車） ===== */}
          <Shot t={t} w={win('007', '007', 0.3, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.08]}>
            {(() => {
              const p = P('007', 0, 0.6), grind = K('007', '噛み合わない', 0.6, 0.5);
              const jit = grind * Math.sin(t * 40) * 3;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} opacity={p}>
                    <Gear x={720 + jit} y={500} r={190} n={12} h={36} rot={t * 30 * (1 - grind * 0.85)} col={C.gold} label="頭の中のリスト" />
                    <Gear x={1180 - jit} y={520} r={150} n={7} h={50} rot={-t * 26 * (1 - grind * 0.85) + 10} col={HOT} label="女性のツボ" />
                    {grind > 0 && Array.from({length: 6}, (_, i) => {
                      const q = ((t * 3 + i / 6) % 1);
                      return <Spark key={i} x={950 + Math.cos(i * 1.3) * q * 120} y={480 + Math.sin(i * 1.3) * q * 120} s={0.8} o={grind * (1 - q)} col={C.goldHi} />;
                    })}
                  </svg>
                  <Tag x={960} y={100} o={grind} text="どこか微妙に噛み合わない" color={C.crimsonHi} size={48} w={660} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 008：「次は何を話そう」と自分の頭の中ばかり見て、目の前の女性をまるで見ていない ===== */}
          <Shot t={t} w={win('008', '008', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const th = K('008', '次は何を', 0.3, 0.6), fade = K('008', '目の前の女性', 0.3, 1.0);
              const rows = ['仕事の話', '趣味の話', '最近のニュース', '出身地の話', '休日の話'];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Cafe t={t} day={0.4} seed={81} />
                    <g opacity={1 - 0.65 * fade}>
                      <Bust t={t} x={600} y={620} s={1.7} color={WOMAN} female ph={1.4} />
                    </g>
                    {fade > 0 && <ellipse cx={600} cy={560} rx={170} ry={230} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="14 12" opacity={fade} />}
                    <Bust t={t} x={1340} y={620} s={1.75} color={MAN} ph={0.3} bow={-0.4 * th} />
                    <Front y={780} col="#1a1012" />
                    <Table x={960} y={760} w={760} />
                    <Cup x={840} y={750} t={t} />
                    <Cup x={1090} y={750} t={t} />
                    {/* 視線：上の頭の中へ */}
                    <path d="M1340,520 Q1340,420 1300,360" fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-t * 40} opacity={th} />
                  </svg>
                  <div style={{position: 'absolute', left: 960, top: 40, width: 760, height: 300, opacity: th, transform: `scale(${0.85 + 0.15 * th})`, transformOrigin: '50% 100%', borderRadius: 80,
                    border: '3px dashed rgba(243,236,224,0.7)', background: 'rgba(26,32,58,0.92)', overflow: 'hidden'}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 24, textAlign: 'center', fontFamily: SERIFB, fontSize: 46, color: C.goldHi}}>「次は何を話そう」</div>
                    {rows.map((s, i) => {
                      const y = 110 + ((i * 60 - t * 70) % 300 + 300) % 300;
                      return <div key={i} style={{position: 'absolute', left: 120, top: y, fontFamily: SANS, fontSize: 36, color: C.ink, opacity: y > 100 && y < 260 ? 0.85 : 0, whiteSpace: 'nowrap'}}>・{s}</div>;
                    })}
                  </div>
                  <Tag x={600} y={180} o={fade} text="目の前の女性" color={C.goldHi} size={44} w={380} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 009：ネタを詰め込んだ男ほど、会話はぶつ切り（鎖が1つずつ切れる） ===== */}
          <Shot t={t} w={win('009', '009', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.06, 1.0]}>
            {(() => {
              const p = P('009', 0, 0.5), cut0 = kw('009', 'ぶつ切り', false) - 0.6;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {Array.from({length: 8}, (_, i) => {
                      const c = cl((t - cut0 - i * 0.12) / 0.5);
                      const x = 400 + i * 160, y = 520;
                      return (
                        <g key={i} opacity={p} transform={`translate(${(i % 2 ? 1 : -1) * c * 40},${c * c * 260 * (0.5 + (i % 3) * 0.3)}) rotate(${c * (i % 2 ? 30 : -30)},${x},${y})`}>
                          <ellipse cx={x} cy={y} rx={100} ry={44} fill="none" stroke={mix12(C.goldHi, '#6d7387', c)} strokeWidth={16} transform={i % 2 ? `rotate(0)` : undefined} />
                        </g>
                      );
                    })}
                    {Array.from({length: 7}, (_, i) => {
                      const c = t - cut0 - i * 0.12;
                      return c > 0 && c < 0.4 ? <Spark key={i} x={480 + i * 160} y={520} s={1.6} o={1 - c / 0.4} col="#fff" /> : null;
                    })}
                  </svg>
                  <Tag x={960} y={150} o={p} text="ネタを詰め込んだ男ほど" color={C.gold} size={48} w={620} />
                  <Tag x={960} y={760} o={K('009', 'ぶつ切り', 0.3, 0.4)} text="会話はぶつ切り" color={C.crimsonHi} size={56} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 010〜014：「お仕事は？」「休みの日は？」「出身は？」→ これは会話ではなく、面接 ===== */}
          <Shot t={t} w={[S('010') - 0.35, E('014') + 0.35]} enter="fade" exit="blur" cam={[1.0, 1.07, 30, 0]}>
            {(() => {
              const Q: [string, string][] = [['010', 'お仕事は何を？'], ['011', '休みの日は何を？'], ['012', '出身はどこ？']];
              const plate = P('014', 0.1, 0.5);
              const next = P('013', 0.2, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Interview t={t} plate={plate} />
                    <Bust t={t} x={700} y={600} s={1.6} color={mix12(WOMAN, '#9aa3b8', P('012', 0, 2))} female ph={1} bow={0.2} />
                    <Bust t={t} x={1260} y={600} s={1.7} color={MAN} ph={0.4} />
                    <rect x={430} y={700} width={1060} height={30} fill="#3a3e4a" />
                    <rect x={460} y={730} width={1000} height={250} fill="#2a2e38" />
                    <g opacity={plate} transform={`translate(960,${700 - 50 * out3(plate)})`}>
                      <path d="M-120,0 L120,0 L100,-70 L-100,-70 Z" fill="#f3ece0" />
                      <text y={-20} textAnchor="middle" fontFamily={SERIF} fontSize={48} fill="#1a1426">面接</text>
                    </g>
                    {/* クリップボード */}
                    <g transform={`translate(1330,640) rotate(${-8 + Math.sin(t * 2) * 2})`}>
                      <rect x={-60} y={-80} width={120} height={160} rx={8} fill="#c8b890" />
                      <rect x={-24} y={-92} width={48} height={20} rx={5} fill="#6a6e7a" />
                      {[0, 1, 2, 3].map((i) => <rect key={i} x={-40} y={-50 + i * 30} width={80} height={6} fill="#5a4a30" opacity={0.6} />)}
                    </g>
                    {/* 次へ次への矢印 */}
                    {next > 0 && [0, 1, 2].map((i) => {
                      const q = ((t * 1.4 + i / 3) % 1);
                      return <path key={i} d={`M${1650 + q * 170},${300 + i * 90} l30,20 l-30,20`} fill="none" stroke={C.crimsonHi} strokeWidth={8} strokeLinecap="round" opacity={next * (1 - q)} />;
                    })}
                  </svg>
                  {Q.map(([id, s], i) => {
                    const p = P(id, -0.1, 0.35), gone = i < 2 ? P(Q[i + 1][0], -0.1, 0.4) : 0;
                    return (
                      <div key={id} style={{position: 'absolute', left: 1030, top: 110 + i * 120, width: 560, textAlign: 'right', opacity: cl(p * 1.5) * (1 - 0.6 * gone), transform: `translateY(${(1 - p) * 20}px) scale(${1 - 0.15 * gone})`, transformOrigin: 'right center'}}>
                        <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 52, color: '#2a2016', padding: '14px 34px', borderRadius: 26, background: '#e9dcc0', whiteSpace: 'nowrap', boxShadow: '0 10px 26px rgba(0,0,0,0.4)'}}>{s}</span>
                      </div>
                    );
                  })}
                  {Q.map(([id], i) => {
                    const p = ramp(t, E(id) + 0.05, E(id) + 0.35), gone = i < 2 ? P(Q[i + 1][0], -0.1, 0.4) : 0;
                    return (
                      <div key={`a${id}`} style={{position: 'absolute', left: 440, top: 170 + i * 120, opacity: p * (1 - 0.6 * gone)}}>
                        <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 40, color: C.ink, padding: '10px 26px', borderRadius: 22, background: '#2c3458', whiteSpace: 'nowrap'}}>……です</span>
                      </div>
                    );
                  })}
                  <Tag x={1690} y={580} o={next} text="すぐ次の質問へ" color={C.crimsonHi} size={42} w={380} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 015：女性は、話題の多い男を求めていない（飛んでくる話題のカードが彼女の前で落ちる） ===== */}
          <Shot t={t} w={win('015', '015', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('015', 0, 0.5), x = K('015', '求めていません', 0.3, 0.5);
              const cards = ['仕事の話', '趣味の話', 'ニュース', '出身地の話', '休日の話'];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Glow cx={700} cy={560} rx={(240) * 1.35} ry={(300) * 1.35} col={HOT} o={0.15} />
                    <Fig t={t} x={700} y={900} s={2.8} color={WOMAN} female ph={1.2} lean={0.1 * x} />
                    {cards.map((s, i) => {
                      const q = cl((t - S('015') - i * 0.3) / 1.0);
                      const fall = cl((q - 0.6) / 0.4);
                      const cx = 1700 - q * 800, cy = 300 + i * 90 + fall * fall * 500;
                      return (
                        <g key={i} opacity={p * (1 - fall * 0.9)} transform={`rotate(${fall * (i % 2 ? 50 : -40)},${cx},${cy})`}>
                          <rect x={cx - 120} y={cy - 32} width={240} height={64} rx={10} fill="#e9dcc0" />
                          <text x={cx} y={cy + 12} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill="#2a2016">{s}</text>
                        </g>
                      );
                    })}
                  </svg>
                  <Tag x={1300} y={110} o={p} text="話題の多い男" color={C.gold} size={50} w={420} strike={x} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 016：目の前の自分に興味を持ち、1つの話をどこまでも一緒に深掘りしてくれる男（2人の足もとから金の光が地層の奥へ掘り進む） ===== */}
          <Shot t={t} w={[S('016') - 0.3, S('c1') + 0.3]} enter="whipL" exit="fade" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const q = cl((t - S('016') - 0.4) / 4.2);
              const tipY = 560 + 270 * out3(q);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <rect x={-400} y={-300} width={2720} height={860} fill="#0b1020" />
                    {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={40 + ((i * 97) % 420)} r={1.5 + (i % 3)} fill="#fff" opacity={0.2 + 0.2 * Math.sin(t * 1.5 + i)} />)}
                    {/* 地層（掘った深さまで金色に色づく） */}
                    {[0, 1, 2, 3].map((i) => {
                      const y0 = 560 + i * 70, lit = cl((tipY - y0) / 70);
                      return (
                        <g key={i}>
                          <rect x={-400} y={y0} width={2720} height={70} fill={mix12(['#1a1622', '#1e1824', '#221a26', '#281c28'][i], '#3a2a14', 0.5 * lit)} />
                          <line x1={-400} y1={y0} x2={2320} y2={y0} stroke="rgba(243,236,224,0.12)" strokeWidth={2} />
                        </g>
                      );
                    })}
                    <rect x={-400} y={556} width={2720} height={6} fill="#3e6a46" />
                    <Fig t={t} x={800} y={560} s={1.8} color={MAN} ph={0.2} lean={0.1} reach={0.3} />
                    <Fig t={t} x={1120} y={562} s={1.7} color={WOMAN} female dir={-1} ph={0.9} lean={0.1} />
                    {/* 金の光の柱が下へ伸びる */}
                    <rect x={948} y={560} width={24} height={tipY - 560} rx={12} fill={C.goldHi} opacity={0.9} style={{filter: `drop-shadow(0 0 16px ${C.gold})`}} />
                    {[0, 1, 2].map((i) => {
                      const yy = 600 + i * 80;
                      return yy < tipY - 10 ? <path key={i} d={`M960,${yy} q${(i % 2 ? 1 : -1) * 70},14 ${(i % 2 ? 1 : -1) * 130},56`} fill="none" stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" opacity={0.7} /> : null;
                    })}
                    <Glow cx={960} cy={tipY} rx={90} ry={90} col={C.goldHi} o={0.55 * (q > 0 ? 1 : 0)} />
                    {q > 0 && <circle cx={960} cy={tipY} r={18 + 4 * Math.sin(t * 6)} fill={C.goldHi} />}
                    {q > 0 && [0, 1, 2, 3].map((i) => {
                      const qq = ((t * 1.5 + i / 4) % 1);
                      return <Spark key={i} x={960 + Math.cos(i * 1.7) * qq * 90} y={tipY + Math.sin(i * 1.7) * qq * 40 - qq * 30} s={0.6} o={1 - qq} col={C.goldHi} />;
                    })}
                  </svg>
                  <Tag x={960} y={110} o={P('016', 0, 0.5)} text="目の前の自分に興味を持つ男" color={HOT} size={48} w={700} fg={HOT2} />
                </>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" num="01" title={['言葉に詰まる男は', '「連想ゲーム」を知らない']} size={78} color={C.goldHi} />

          {/* ===== 101〜102：言葉に詰まる男の共通点。話のテーマが次々に変わる（頭上の看板が次々に入れ替わる） ===== */}
          <Shot t={t} w={win('101', '102', 0.3, 0.3)} enter="fade" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const p = P('101', 0.2, 0.5), ch = P('102', 0, 0.4);
              const T = ['仕事', '趣味', '出身地', '天気', '休日'];
              const k = Math.floor(Math.max(0, t - S('102')) * 2.5) % T.length;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ellipse cx={960} cy={940} rx={190} ry={22} fill="rgba(0,0,0,0.45)" />
                    <Fig t={t} x={960} y={940} s={2.3} color={MAN} ph={0.4} droop={0.3} />
                  </svg>
                  <Tag x={960} y={110} o={p * (1 - ch)} text="言葉に詰まる男の共通点" color={C.gold} size={50} w={640} />
                  {ch > 0 && (
                    <div style={{position: 'absolute', left: 660, top: 50, width: 600, height: 220, perspective: 1200}}>
                      <div style={{width: 600, height: 220, borderRadius: 24, background: 'rgba(26,32,58,0.95)', border: `3px solid ${C.goldHi}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transform: `rotateX(${((t - S('102')) * 2.5 % 1) * 180 > 150 ? 0 : 0}deg)`, opacity: ch}}>
                        <span style={{fontFamily: SERIF, fontSize: 110, color: C.goldHi, letterSpacing: 10, opacity: 0.4 + 0.6 * (1 - ((t - S('102')) * 2.5 % 1))}}>{T[k]}</span>
                      </div>
                      <div style={{marginTop: 18, textAlign: 'center', fontFamily: SERIFB, fontSize: 44, color: C.ink, whiteSpace: 'nowrap'}}>テーマが次々に変わる</div>
                    </div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 103〜105：仕事 → 趣味 → 出身地。島を跳び移るだけで、浅いまま終わる ===== */}
          <Shot t={t} w={win('103', '105', 0.3, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.04, 40, -40]}>
            {(() => {
              const isl: [number, number, string][] = [[420, 640, '仕事'], [960, 560, '趣味'], [1500, 640, '出身地']];
              const j1 = ramp(t, kw('103', '趣味', false) - 0.5, kw('103', '趣味', false) + 0.1), j2 = ramp(t, kw('104', '出身地', false) - 0.5, kw('104', '出身地', false) + 0.1);
              const seg = j1 < 1 ? 0 : 1, jp = seg === 0 ? j1 : j2;
              const [ax, ay] = isl[seg], [bx, by] = isl[seg + 1];
              const fx = ax + (bx - ax) * jp, fy = ay + (by - ay) * jp - Math.sin(jp * Math.PI) * 220;
              const skim = K('105', '浅いまま', 0.3, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i * 113) % 1920} cy={160 + ((i * 71) % 300)} r={2 + (i % 3)} fill="#fff" opacity={0.2 + 0.2 * Math.sin(t + i)} />)}
                    {isl.map(([x, y, s], i) => <Island key={s} x={x} y={y} label={s} t={t} ph={i * 1.3} o={ramp(t, S('103') - 0.3 + i * 0.25, S('103') + i * 0.25)} lit={skim} />)}
                    <Fig t={t} x={fx} y={fy - 12} s={1.5} color={MAN} ph={0.2} walk={jp > 0.02 && jp < 0.98 ? 0.6 : 0} />
                    {skim > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${isl[i][0] - 120},${isl[i][1] - 30} q120,-24 240,0`} fill="none" stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" opacity={skim * 0.8} />)}
                  </svg>
                  <Tag x={960} y={90} o={skim} text="浅いまま終わる" color={C.goldHi} size={50} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 106：すぐ話すことがなくなる。次の話題を探し続けて、余計に疲れる（足場が崩れ、体力のゲージが減る） ===== */}
          <Shot t={t} w={win('106', '106', 0.3, 0.3)} enter="blur" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const cr = P('106', 0.2, 1.6), tired = K('106', '疲れる', 2.4, 1.2), search = K('106', '次の話題', 0.3, 0.5);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 50% 60% at 50% 50%, rgba(58,109,143,${0.08 + 0.15 * tired}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Island x={500} y={640} label="仕事" t={t} crumble={cl(cr * 1.6)} />
                    <Island x={1420} y={640} label="趣味" t={t} ph={1} crumble={cl(cr * 1.6 - 0.3)} />
                    <rect x={760} y={640} width={400} height={18} rx={9} fill="#2a2234" stroke="#4a4058" strokeWidth={3} />
                    <Fig t={t} x={960} y={636} s={1.9} color={mix12(MAN, '#8a90a2', tired)} droop={tired} lean={0.5 * tired} ph={0.3} />
                    <Sweat x={1000} y={300} t={t} o={tired} />
                    <Sweat x={920} y={310} t={t} o={tired} ph={0.4} />
                    {/* 探し続けるレーダー */}
                    <g transform="translate(1520,300)" opacity={search}>
                      <circle r={110} fill="rgba(8,10,20,0.7)" stroke="#9fc8e8" strokeWidth={3} />
                      <circle r={70} fill="none" stroke="#9fc8e8" strokeWidth={1.5} opacity={0.5} />
                      <path d={`M0,0 L${Math.cos(t * 4) * 110},${Math.sin(t * 4) * 110}`} stroke="#9fc8e8" strokeWidth={4} />
                      <text y={170} textAnchor="middle" fontFamily={SERIFB} fontSize={38} fill="#9fc8e8">次の話題……</text>
                    </g>
                    {/* 体力のゲージ（目盛りの値は出さない） */}
                    <g transform="translate(300,200)" opacity={search}>
                      <rect x={0} y={0} width={300} height={56} rx={10} fill="rgba(8,10,20,0.7)" stroke={C.ink} strokeWidth={3} />
                      <rect x={6} y={6} width={288 * (1 - 0.85 * tired)} height={44} rx={6} fill={mix12('#9fe0c0', NG12, tired)} />
                      <rect x={300} y={16} width={12} height={24} rx={3} fill={C.ink} />
                    </g>
                  </svg>
                  <Tag x={450} y={300} o={tired} text="余計に疲れる" color={NG12} size={46} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 107〜108：会話に必要なのは、話題の数ではない →「連想ゲーム」の感覚 ===== */}
          <Shot t={t} w={win('107', '108', 0.3, 0.5)} enter="fade" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('107', 0, 0.6), x = K('107', 'ありません', 0.5, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {Array.from({length: 14}, (_, i) => {
                      const q = cl(p * 14 - i);
                      return <rect key={i} x={560 + (i % 7) * 120 + Math.sin(i) * 10} y={360 + Math.floor(i / 7) * 120 - (1 - q) * 120} width={100} height={80} rx={8} fill="#e9dcc0" opacity={q * (1 - 0.5 * x)} transform={`rotate(${Math.sin(i * 1.7) * 8},${610 + (i % 7) * 120},${400 + Math.floor(i / 7) * 120})`} />;
                    })}
                    <path d="M520,300 L1400,640 M1400,300 L520,640" stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - x)} style={{filter: `drop-shadow(0 0 12px ${C.crimsonHi})`}} />
                  </svg>
                  <Tag x={960} y={150} o={p} text="話題の数" color={C.gold} size={54} w={340} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 109：女性の言葉の中から1つ拾い、そこから連想して、同じ話を深く掘る（金の根が地層へ伸びる） ===== */}
          <Shot t={t} w={win('109', '109', 0.3, 0.3)} enter="iris" exit="blur" cam={[1.0, 1.08, 0, 0, 0, -40]}>
            {(() => {
              const p = P('109', 0, 0.4), pick = K('109', '1つ拾って', 0.4, 0.6), dig = K('109', '深く掘って', 1.2, 1.4);
              const words = [140, 200, 120, 170, 220, 110];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {/* 地層 */}
                    {[0, 1, 2, 3].map((i) => <rect key={i} x={-400} y={480 + i * 130} width={2720} height={130} fill={['#1a1622', '#1e1824', '#221a26', '#281c28'][i]} opacity={p} />)}
                    {[0, 1, 2, 3].map((i) => <line key={i} x1={-400} y1={480 + i * 130} x2={2320} y2={480 + i * 130} stroke="rgba(243,236,224,0.12)" strokeWidth={2} />)}
                    {/* 金の根 */}
                    <path d="M1010,330 C1010,520 900,600 960,740 S1080,880 1000,1000" fill="none" stroke={C.goldHi} strokeWidth={14} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - dig)} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                    {[[960, 620, -1], [960, 760, 1], [1010, 900, -1]].map(([x, y, s], i) => (
                      <path key={i} d={`M${x},${y} q${s * 80},20 ${s * 150},70`} fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeDasharray={200} strokeDashoffset={200 * (1 - cl(dig * 3 - i - 0.3))} opacity={0.8} />
                    ))}
                    {dig > 0.95 && <circle cx={1000} cy={1000} r={20 + 6 * Math.sin(t * 5)} fill={C.goldHi} style={{filter: `drop-shadow(0 0 20px ${C.goldHi})`}} />}
                  </svg>
                  {/* 女性の言葉（ぼかした語のつらなり。1つだけが金色に浮く） */}
                  <div style={{position: 'absolute', left: 420, top: 150, padding: '26px 40px', borderRadius: 34, background: '#2c3458', opacity: p, display: 'flex', gap: 18, alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.45)'}}>
                    <span style={{fontFamily: SANS, fontSize: 26, color: C.ink, opacity: 0.7, marginRight: 6}}>女性</span>
                    {words.map((w, i) => (
                      <div key={i} style={{width: w, height: 34, borderRadius: 17, background: i === 3 ? C.goldHi : 'rgba(243,236,224,0.45)',
                        transform: i === 3 ? `translateY(${-pick * 70}px) scale(${1 + 0.25 * pick})` : undefined, boxShadow: i === 3 ? `0 0 ${30 * pick}px ${C.goldHi}` : undefined}} />
                    ))}
                  </div>
                  <Tag x={1440} y={320} o={pick} text="1つ拾う" color={C.goldHi} size={46} w={300} fg={C.goldHi} />
                  <Tag x={1440} y={720} o={dig} text="同じ話を深く掘る" color={C.goldHi} size={46} w={460} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 110〜111：「パン作りにはまってるんです」→ 話題を探す男は次のテーマへ飛ぶ（糸が切れて散る） ===== */}
          <Shot t={t} w={[S('110') - 0.3, E('111') + 0.3]} enter="blur" exit="whipL" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const br = K('111', '次のテーマ', 0.2, 0.8);
              const who = P('111', 0, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Cafe t={t} day={0.85} cold={0.4 * br} seed={110} />
                    <Bust t={t} x={560} y={720} s={1.4} color={WOMAN} female ph={1} bow={0.4 * br} />
                    <Bust t={t} x={1500} y={720} s={1.45} color={MAN} ph={0.2} />
                    <Front y={840} col="#1a1012" />
                    <Table x={1030} y={830} w={900} cold={0.4 * br} />
                    <Cup x={880} y={820} t={t} />
                    <Cup x={1190} y={820} t={t} />
                  </svg>
                  <ChatChain t={t} items={BAD} x={1040} y={150} w={1160} size={42} gap={40} broken={br} />
                  <Tag x={1560} y={470} o={who * (1 - br)} text="話題を探す男" color={NG12} size={40} w={340} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 112〜116：連想ゲームの男の続け方（金の糸でつながる）→ パン作りから一歩も外に出ていない ===== */}
          <Shot t={t} w={[S('112') - 0.3, E('116') + 0.35]} enter="whipL" exit="blur" cam={[1.0, 1.03]}>
            {(() => {
              const ring = P('116', 0.0, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Cafe t={t} day={0.25} seed={112} />
                    <rect x={-400} y={-300} width={2720} height={1600} fill="rgba(6,8,16,0.45)" />
                    <Glow cx={1010} cy={420} rx={(700) * 1.35} ry={(380) * 1.35} col={HOT} o={0.06 + 0.06 * P('115', 0, 1)} />
                  </svg>
                  <Tag x={1010} y={18} o={P('112', 0, 0.4) * (1 - ring)} text="連想ゲームの男" color={C.goldHi} size={36} w={380} fg={C.goldHi} />
                  <ChatChain t={t} items={GOOD} x={1010} y={86} w={1280} size={34} gap={10} />
                  {ring > 0 && (
                    <>
                      <div style={{position: 'absolute', left: 330, top: 60, width: 1360, height: 640, borderRadius: 60, border: `5px solid ${C.goldHi}`, opacity: ring,
                        boxShadow: `0 0 ${30 + 10 * Math.sin(t * 4)}px rgba(255,217,138,0.6), inset 0 0 40px rgba(255,217,138,0.18)`, transform: `scale(${1.08 - 0.08 * out3(ring)})`}} />
                      <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', opacity: ring}}>
                        <span style={{fontFamily: SERIF, fontSize: 60, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap', textShadow: '0 0 20px rgba(255,190,120,0.4)'}}>
                          <span style={{color: C.goldHi}}>パン作り</span>から、一歩も外に出ていない
                        </span>
                      </div>
                    </>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 117：質問マシンにならない。一言リアクションを返してから、次の質問を重ねる ===== */}
          <Shot t={t} w={win('117', '117', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const m = P('117', 0, 0.5), x = K('117', 'ならないこと', 0.4, 0.5), tiles = K('117', '一言リアクション', 0.4, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {/* 質問マシン */}
                    <g opacity={m * (1 - 0.5 * tiles)} transform="translate(520,520)">
                      <rect x={-170} y={-200} width={340} height={360} rx={24} fill="#3a3e4a" stroke="#8a8ea0" strokeWidth={5} />
                      <rect x={-120} y={-150} width={240} height={110} rx={12} fill="#1a1e28" />
                      {[0, 1].map((i) => <circle key={i} cx={-50 + i * 100} cy={-95} r={22} fill={NG12} opacity={0.5 + 0.5 * Math.sin(t * 10 + i)} />)}
                      <rect x={-110} y={60} width={220} height={30} rx={6} fill="#10131f" />
                      {Array.from({length: 4}, (_, i) => {
                        const q = ((t * 1.8 + i / 4) % 1);
                        return <text key={i} x={140 + q * 360} y={60 - q * 120 + i * 10} fontFamily={SERIF} fontSize={70} fill={C.ink} opacity={1 - q}>？</text>;
                      })}
                    </g>
                    <path d="M330,300 L710,740 M710,300 L330,740" stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - x)} style={{filter: `drop-shadow(0 0 12px ${C.crimsonHi})`}} />
                  </svg>
                  <Tag x={520} y={130} o={m} text="質問マシン" color={C.crimsonHi} size={46} w={340} strike={x} />
                  {/* 一言リアクション → 次の質問 */}
                  {[0, 1].map((i) => (
                    <div key={i} style={{position: 'absolute', left: 1000, top: 250 + i * 250, display: 'flex', alignItems: 'center', gap: 26, opacity: cl(tiles * 2 - i), transform: `translateX(${(1 - cl(tiles * 2 - i)) * 60}px)`}}>
                      <span style={{fontFamily: SERIFB, fontSize: 46, color: '#2a2016', padding: '16px 30px', borderRadius: 26, background: HOT2, whiteSpace: 'nowrap'}}>一言リアクション</span>
                      <svg width={70} height={40}><path d="M5,20 L55,20 M40,6 L60,20 L40,34" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" /></svg>
                      <span style={{fontFamily: SERIFB, fontSize: 46, color: '#2a2016', padding: '16px 30px', borderRadius: 26, background: '#e9dcc0', whiteSpace: 'nowrap'}}>次の質問</span>
                    </div>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== 118〜119：新しい話題を探す必要はない。女性の答えが、そのまま次の質問の材料になる（回り続ける輪） ===== */}
          <Shot t={t} w={win('118', '119', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('118', 0, 0.6), no = K('118', '必要は', 0.3, 0.5);
              const nodes: [string, string][] = [['女性の答え', '#2c3458'], ['拾った言葉', '#5a4420'], ['次の質問', '#e9dcc0']];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} opacity={p}>
                    <circle cx={1180} cy={500} r={280} fill="none" stroke={C.goldHi} strokeWidth={6} strokeDasharray="18 14" strokeDashoffset={-t * 80} opacity={0.7} />
                    {[0, 1, 2].map((i) => {
                      const a = -Math.PI / 2 + (i / 3) * Math.PI * 2 + 0.6;
                      return <path key={i} d={`M${1180 + Math.cos(a) * 280},${500 + Math.sin(a) * 280} l-16,-18 l26,0 z`} fill={C.goldHi} transform={`rotate(${(a * 180) / Math.PI + 90},${1180 + Math.cos(a) * 280},${500 + Math.sin(a) * 280})`} />;
                    })}
                    {/* 探す虫めがねに × */}
                    <g transform="translate(470,480)" opacity={no}>
                      <circle r={90} fill="none" stroke="#9fc8e8" strokeWidth={14} />
                      <line x1={64} y1={64} x2={150} y2={150} stroke="#9fc8e8" strokeWidth={20} strokeLinecap="round" />
                      <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke={C.crimsonHi} strokeWidth={14} strokeLinecap="round" />
                    </g>
                  </svg>
                  {nodes.map(([s, bg], i) => {
                    const a = -Math.PI / 2 + (i / 3) * Math.PI * 2 + t * 0.35;
                    return (
                      <div key={s} style={{position: 'absolute', left: 1180 + Math.cos(a) * 280 - 150, top: 500 + Math.sin(a) * 280 - 42, width: 300, textAlign: 'center', opacity: p}}>
                        <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 40, padding: '14px 26px', borderRadius: 24, background: bg, color: i === 2 ? '#2a2016' : i === 1 ? C.goldHi : C.ink,
                          border: i === 1 ? `3px solid ${C.goldHi}` : 'none', whiteSpace: 'nowrap', boxShadow: '0 8px 22px rgba(0,0,0,0.4)'}}>{s}</span>
                      </div>
                    );
                  })}
                  <Tag x={470} y={720} o={no} text="新しい話題を探す必要なし" color="#9fc8e8" size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 120〜121：「深く聞いたら、うっとうしがられるんじゃないか」→ 知ってほしい実験がある ===== */}
          <Shot t={t} w={win('120', '121', 0.3, 0.35)} enter="fade" exit="iris" cam={[1.0, 1.06, -20, 0]}>
            {(() => {
              const w = P('120', 0, 0.5), file = P('121', 0.2, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Bust t={t} x={640} y={640} s={2.6} color={MAN} ph={0.3} bow={0.3 * w * (1 - file)} />
                    <Front y={860} col="#07090f" />
                    <Cloud x={1180} y={380} s={1.3 * w * (1 - 0.6 * file)} col="#2e3448" o={0.9 * (1 - file)} />
                    {/* 実験のファイル */}
                    <g transform={`translate(1300,${560 - 40 * out3(file)})`} opacity={file}>
                      <rect x={-200} y={-140} width={400} height={280} rx={12} fill="#c8a868" />
                      <rect x={-200} y={-170} width={160} height={40} rx={8} fill="#c8a868" />
                      <path d={`M-200,-120 L200,-120 L${200 - 40 * file},140 L-200,140 Z`} fill="#e0c488" />
                      <Glow cx={0} cy={-140} rx={(260) * 1.35} ry={(140) * 1.35} col={C.goldHi} o={0.35 * file} />
                      <text y={40} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#4a3418">実験</text>
                    </g>
                  </svg>
                  <Say x={1180} y={220} p={w * (1 - file)} lines={['うっとうしがられる', 'んじゃないか']} size={50} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== 122：シカゴ大学の実験。初対面でも、浅い雑談より深い話のほうが、ずっと強いつながり（細い糸と太い光の綱） ===== */}
          <Shot t={t} w={win('122', '122', 0.3, 0.3)} enter="iris" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const h = P('122', 0, 0.5), a = P('122', 0.15, 0.6), b = P('122', 0.45, 0.6), s = K('122', '強いつながり', 0.4, 1.0);
              const pair = (cx: number, o: number, col: string, thick: number, glow: number) => (
                <g opacity={o}>
                  <Fig t={t} x={cx - 170} y={760} s={1.7} color={MAN} ph={cx * 0.01} />
                  <Fig t={t} x={cx + 170} y={762} s={1.6} color={WOMAN} female dir={-1} ph={cx * 0.02} />
                  <path d={`M${cx - 130},520 Q${cx},${560 + Math.sin(t * 2 + cx) * 12} ${cx + 130},520`} fill="none" stroke={col} strokeWidth={thick} strokeLinecap="round" style={glow ? {filter: `drop-shadow(0 0 ${16 * glow}px ${col})`} : undefined} />
                </g>
              );
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {pair(560, a, '#8a90a2', 4, 0)}
                    {pair(1360, b, HOT, 6 + 20 * s, s)}
                    {s > 0 && Array.from({length: 4}, (_, i) => {
                      const q = ((t * 0.5 + i / 4) % 1);
                      return <Heart key={i} x={1360 + Math.sin(t * 2 + i) * 40} y={480 - q * 200} s={0.55} color={HOT} o={s * (1 - q)} />;
                    })}
                  </svg>
                  <FactLabel o={h} text="シカゴ大学の実験" y={70} />
                  <Tag x={960} y={170} o={K('122', '初対面', 0.3, 0.4)} text="初対面" color={C.gold} size={40} w={240} />
                  <Tag x={560} y={830} o={a} text="浅い雑談" color="#8a90a2" size={46} w={300} />
                  <Tag x={1360} y={830} o={b} text="深い話" color={HOT} size={46} w={260} fg={HOT2} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 123：相手は、あなたが思っている以上に、深い話を聞いてほしいと思っている（予想と実際の2本の棒。値は出さない） ===== */}
          <Shot t={t} w={win('123', '123', 0.3, 0.3)} enter="whipL" exit="blur" cam={[1.0, 1.05]}>
            {(() => {
              const e = P('123', 0.2, 0.8), r = P('123', 0.9, 1.0);
              const bar = (x: number, v: number, col: string, label: string, o: number) => (
                <div style={{position: 'absolute', left: x - 140, top: 220, width: 280, height: 560, opacity: o}}>
                  <div style={{position: 'absolute', left: 70, right: 70, bottom: 70, height: 470 * v, borderRadius: '16px 16px 0 0', background: `linear-gradient(0deg, ${col}88, ${col})`, boxShadow: `0 0 30px ${col}66`}} />
                  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, textAlign: 'center', fontFamily: SERIFB, fontSize: 42, color: col, whiteSpace: 'nowrap'}}>{label}</div>
                </div>
              );
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: SERIFB, fontSize: 50, color: C.ink, opacity: e, whiteSpace: 'nowrap'}}>相手が深い話を聞いてほしい気持ち</div>
                  {bar(760, 0.3 * e, '#8a90a2', 'あなたの予想', e)}
                  {bar(1160, 0.85 * r, HOT, '実際', r)}
                  <svg width={1920} height={1080} style={{position: 'absolute'}} opacity={r}>
                    <line x1={600} y1={710 - 470 * 0.3} x2={1320} y2={710 - 470 * 0.3} stroke="#8a90a2" strokeWidth={3} strokeDasharray="10 10" />
                    <path d={`M1360,${710 - 470 * 0.3} L1360,${710 - 470 * 0.85 * r}`} stroke={C.goldHi} strokeWidth={6} />
                    <path d={`M1344,${730 - 470 * 0.85 * r} L1360,${704 - 470 * 0.85 * r} L1376,${730 - 470 * 0.85 * r}`} fill="none" stroke={C.goldHi} strokeWidth={6} />
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 124：ハーバード大学のスピードデート調査。答えに質問を重ねた人ほど、2回目のデートのOK ===== */}
          <Shot t={t} w={win('124', '124', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const h = P('124', 0, 0.5), qs = K('124', '質問を重ねた', 0.4, 1.2), ok = K('124', '2回目', 0.3, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {[0, 1, 2].map((i) => {
                      const cx = 420 + i * 420, hi = i === 1;
                      return (
                        <g key={i} opacity={h * (hi ? 1 : 1 - 0.5 * qs)}>
                          <Bust t={t} x={cx - 110} y={640} s={0.95} color={MAN} ph={i} />
                          <Bust t={t} x={cx + 110} y={640} s={0.92} color={WOMAN} female ph={i + 2} />
                          <ellipse cx={cx} cy={720} rx={190} ry={26} fill="#4a3220" />
                          <rect x={cx - 10} y={740} width={20} height={150} fill="#1a1012" />
                          {hi && Array.from({length: 3}, (_, k) => {
                            const p = cl(qs * 3 - k);
                            return (
                              <g key={k} opacity={p} transform={`translate(${cx - 110 + (k % 2) * 40},${470 - k * 90 - (1 - p) * 20})`}>
                                <rect x={-50} y={-34} width={100} height={68} rx={20} fill="#e9dcc0" />
                                <text y={22} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill="#b5741a">？</text>
                              </g>
                            );
                          })}
                          {hi && qs > 0 && [0, 1, 2].map((k) => <path key={k} d={`M${cx - 70 + k * 40},${440 - k * 90} q40,10 60,40`} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={cl(qs * 3 - k - 0.5)} />)}
                        </g>
                      );
                    })}
                  </svg>
                  <FactLabel o={h} text="ハーバード大学のスピードデート調査" y={60} />
                  {/* 2回目のデート：カレンダーのカード */}
                  <div style={{position: 'absolute', left: 1370, top: 200, width: 400, height: 370, opacity: cl(ok * 1.5), transform: `perspective(1400px) rotateX(${(1 - out3(ok)) * 70}deg)`, transformOrigin: '50% 0%',
                    background: '#f3ece0', borderRadius: 18, boxShadow: '0 0 50px rgba(255,122,154,0.45)', overflow: 'hidden'}}>
                    <div style={{height: 70, background: `linear-gradient(90deg, ${C.crimson}, ${HOT})`}} />
                    <div style={{textAlign: 'center', marginTop: 6, lineHeight: 1.1, fontFamily: SERIF, color: '#1a1426', whiteSpace: 'nowrap'}}>
                      <span style={{fontSize: 140}}>{Math.max(1, Math.round(2 * out3(cl((t - kw('124', '2回目', false)) / 0.6))))}</span>
                      <span style={{fontSize: 60}}>回目</span>
                    </div>
                    <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: '#1a1426'}}>のデート</div>
                  </div>
                  <Stamp x={1720} y={650} p={K('124', 'OK', 0.3, 0.35)} text="OK" color={HOT} size={80} rot={-10} />
                  <Tag x={540} y={850} o={qs} text="答えに質問を重ねた人" color={C.goldHi} size={40} w={480} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 125：深く聞かれて嫌な気持ちになる人は、あなたが思うよりずっと少ない（大きな雲が縮む） ===== */}
          <Shot t={t} w={win('125', '125', 0.3, 0.3)} enter="whipL" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const p = P('125', 0, 0.5), sh = K('125', 'ずっと少ない', 1.4, 1.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Cloud x={960} y={430} s={2.6 * (1 - 0.75 * sh) * (0.8 + 0.2 * p)} col="#2e3448" o={p} />
                    <Fig t={t} x={760} y={900} s={2.2} color={MAN} ph={0.3} />
                    <Fig t={t} x={1160} y={902} s={2.1} color={WOMAN} female dir={-1} ph={1} lean={-0.1 * sh} />
                  </svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: SERIFB, fontSize: 64 * (1 - 0.5 * sh), color: '#c0c6d6', opacity: p, whiteSpace: 'nowrap'}}>嫌な気持ちになる人</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 126：深入りするのは申し訳ない。その考えが、一番男として見られない原因（遠慮して浅い質問で引き下がる男 → 女性が冷める） ===== */}
          <Shot t={t} w={win('126', '126', 0.3, 0.3)} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const sorry = P('126', -0.1, 0.5);
              const back = K('126', '申し訳ない', 0, 0.5);
              const cold = ramp(t, kw('126', '申し訳ない', false) + 0.2, kw('126', '一番', false));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Cafe t={t} day={0.3} cold={0.45 * cold} seed={126} />
                    <Bust t={t} x={600} y={620} s={1.7} color={mix12(WOMAN, '#9aa3b8', cold)} female ph={1.3} bow={0.45 * cold} />
                    <g transform={`translate(${60 * back},0)`}>
                      <Bust t={t} x={1340} y={620} s={1.75} color={mix12(MAN, '#9aa3b8', 0.4 * back)} ph={0.3} bow={0.5 * sorry} />
                    </g>
                    <Front y={780} col="#1a1012" />
                    <Table x={960} y={760} w={760} cold={0.45 * cold} />
                    <Cup x={820} y={750} t={t} steam={1 - cold} />
                    <Cup x={1110} y={750} t={t} />
                    {back > 0 && <Sweat x={1420} y={470} t={t} o={back} />}
                  </svg>
                  {/* 女性はもっと話したそう（吹き出しの続き「…」が言われないまま消える） */}
                  <div style={{position: 'absolute', left: 300, top: 250, opacity: P('126', 0, 0.4) * (1 - cold)}}>
                    <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 46, color: '#1a1426', padding: '14px 32px', borderRadius: 26, background: '#ffd6e0', whiteSpace: 'nowrap'}}>実はそのとき……</span>
                  </div>
                  <Say x={1340} y={200} p={sorry * (1 - 0.6 * back)} lines={['深入りしたら', '申し訳ない…']} size={46} think />
                  {/* 引き下がる浅い一言 */}
                  <div style={{position: 'absolute', left: 880, top: 420, opacity: back, transform: `translateX(${(1 - back) * 40}px)`}}>
                    <span style={{display: 'inline-block', fontFamily: SERIFB, fontSize: 40, color: '#2a2016', padding: '12px 28px', borderRadius: 24, background: '#e9dcc0', whiteSpace: 'nowrap'}}>あ、そうなんだ</span>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 127：まずは1つの話を、連想ゲームで深く掘ってみて（夜の公園のベンチ。光の玉が2人の間を行き来する） ===== */}
          <Shot t={t} w={[S('127') - 0.3, duration + 1]} enter="fade" exit="fade" cam={[1.06, 1.0, 0, 0, 0, -10]}>
            {(() => {
              const p = P('127', 0.2, 0.6);
              const bx = 960 + Math.sin(t * 1.4) * 150, by = 560 - Math.abs(Math.cos(t * 1.4)) * 60;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Park t={t} />
                    <Bust t={t} x={780} y={640} s={1.4} color={MAN} ph={0.4} bow={-0.1} />
                    <Bust t={t} x={1140} y={644} s={1.35} color={WOMAN} female ph={1.6} bow={-0.1} />
                    <Bench x={960} y={720} />
                    <g opacity={p}>
                      <Glow cx={bx} cy={by} rx={(70) * 1.35} ry={(70) * 1.35} col={C.goldHi} o={0.45} />
                      <circle cx={bx} cy={by} r={22} fill={C.goldHi} />
                      {Array.from({length: 8}, (_, i) => {
                        const tt = t - i * 0.06;
                        return <circle key={i} cx={960 + Math.sin(tt * 1.4) * 150} cy={560 - Math.abs(Math.cos(tt * 1.4)) * 60} r={14 - i * 1.4} fill={C.goldHi} opacity={0.4 - i * 0.045} />;
                      })}
                    </g>
                  </svg>
                  <Tag x={960} y={110} o={K('127', '1つの話', 0.3, 0.5)} text="まずは1つの話を" color={C.goldHi} size={50} w={480} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* o09：4つの地雷（地雷トラッカーを真ん中に大きく。名前は全部「？」） */}
        {mineO > 0 && (
          <AbsoluteFill style={{opacity: mineO}}>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(255,77,77,0.16) 0%, transparent 70%)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontFamily: SERIFB, fontSize: 50, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>多くの男が無意識に踏んでいる</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 280, textAlign: 'center', fontFamily: SERIF, fontSize: 130, letterSpacing: 10, whiteSpace: 'nowrap', color: '#fff', textShadow: '0 0 40px rgba(255,77,77,0.6)'}}>
              <span style={{color: NG12}}>{Math.max(1, Math.round(4 * out3(cl((t - mineAt) / 0.6))))}</span>つの地雷
            </div>
          </AbsoluteFill>
        )}
        <MineHUD t={t} o={mineO} cur={0} shown={0} x={1555} y={500} s={2.2} />

        {/* 女性の気持ちメーター（左端） */}
        <HeartMeter t={t} o={meterO} v={meterV} />

        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.3, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) =>
          x.kind === 'slam' ? <Slam key={i} t={t} a={x.a} b={x.b} rows={x.rows!} mode={x.mode} size={112} y={330} />
          : x.kind === 'two' ? (
            <React.Fragment key={i}>
              <Telop t={t} a={x.a} b={x.b} parts={[[x.r1!, false]]} size={84} y={330} />
              <Telop t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size} y={460} />
            </React.Fragment>
          ) : x.kind === 'title' ? <Telop2 key={i} t={t} a={x.a} b={x.b} parts={x.parts!} type="title" size={x.size} />
          : x.kind === 'fact' ? <FactTelop key={i} t={t} a={x.a} b={x.b} label={x.label!} parts={x.parts!} size={x.size} y={360} />
          : <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size ?? 104} y={420} />,
        )}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} quoteColor={C.goldHi} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 研究名のラベル（フラスコの印つき） */
const FactLabel: React.FC<{o: number; text: string; y: number}> = ({o, text, y}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontFamily: SERIFB, fontSize: 44, color: C.goldHi, letterSpacing: 4, padding: '10px 30px', borderBottom: `2px solid ${C.gold}`, whiteSpace: 'nowrap'}}>
        <svg width={30} height={34} viewBox="-15 -17 30 34"><path d="M-5,-15 L5,-15 M-3,-15 L-3,-5 L-12,12 Q-13,15 -9,15 L9,15 Q13,15 12,12 L3,-5 L3,-15" stroke={C.gold} strokeWidth={2.2} fill="none" /><path d="M-9,7 L9,7 L11,12 L-11,12 Z" fill={HOT} /></svg>
        {text}
      </div>
    </div>
  );

export const Rikutsu12A: React.FC<Body12AProps> = (p) => {
  useFonts();
  return <Body12A {...p} />;
};
