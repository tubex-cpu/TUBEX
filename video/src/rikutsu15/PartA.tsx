// 恋と欲の化学 rikutsu-015「人生後半イケおじになる男」パートA（冒頭 o01〜o06・タイトル・通説の否定 c0・第1章 c1・第2章 c2＝分かれ道①）。
// 台本 v3.7（episodes/rikutsu-015-ikeoji/03_script_narration.txt）。文ごとの時間は episodes/rikutsu-015-ikeoji/video/partA_timeline.json。
// 冒頭は社長の文章そのまま。希少種＝「灰色の群衆の中で1人だけ光る男」をガラスの標本ケースで見せる。5つの分かれ道の中身（経験・皿・挑戦・仲間・言葉）は
// 冒頭・通説・第1章では絵でも文字でも出さない（123・124 の分かれ道マップは全部「？」）。
// 015 の新しい工夫：分かれ道マップ（ForkMap）を 123 で画面の真ん中に大きく出し、124 で右上へ小さく移して第2章の間ずっと残す／10年後ミラー（MirrorPair）
// 第1章 k=0.2 → 第2章 k=0.35／章カード c2 で、分岐のチャイムと同じ瞬間（頭から0.35秒）に1本の光の線が2本に分かれる。
// このパートで初めて入れた工夫：石板の「思い込み」が粉々に割れる（103）／「角」が取れる・増える図形のモーフィング（205・206・217）／
// 「老害」のひび割れテロップ（003）。
// 絵はすべて SVG/HTML の自作。人影は顔なし。研究の場面は概念図で、数字は台本にある 20歳・40歳・16週間・50年・50歳前後・5つ・20年 だけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, useFonts, LabBackground, Telop, Subs, Line, Sub, TelopWin,
  Shot, Fig, Heart, Tag, Stamp, Say, Slam, SW, slamLands, ChapterCard, CountUp, Wallet, useBokeh, MAN, WOMAN, PERSON, out3,
} from '../rikutsu10/Kit10';
import {ForkMap, MirrorPair, WARM, WARM2, ASH, ASH2, mixc} from './Kit15';

export type Body15AProps = {duration: number; lines: Line[]; subs: Sub[]};

/** 色を混ぜて #rrggbb で返す（混ぜた色をさらに混ぜられるように） */
const mixh = (a: string, b: string, k: number) => {
  const m = mixc(a, b, k).match(/\d+/g)!.map(Number);
  return '#' + m.map((v) => v.toString(16).padStart(2, '0')).join('');
};
const NG = '#ff4d4d', SEPIA = '#e8d2b0', IKE = '#e9d3be';

// ---------- このパートの小物 ----------
/** 場面の中の全面の背景（Shot は字幕の安全域のため縮むので、外側まで広げて縁を見せない） */
const Bleed: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -300, top: -200, width: 2520, height: 1600, background: bg}} />;
/** ぼかした光（SVG のぼかしフィルターは四角く切れるので、放射グラデーションで描く） */
const Glow: React.FC<{cx: number; cy: number; rx: number; ry: number; col: string; o?: number}> = ({cx, cy, rx, ry, col, o = 1}) => {
  const id = `gl${col.replace(/[^0-9a-zA-Z]/g, '')}`;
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

/** 空と地平線（夕方〜朝の暖色。cold で灰色に冷える） */
const Sky: React.FC<{t: number; id: string; o?: number; sun?: number; hz?: number; cold?: number; sx?: number}> = ({t, id, o = 1, sun = 1, hz = 780, cold = 0, sx = 960}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} opacity={o}>
    <defs>
      <linearGradient id={`${id}sk`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#0b1122" />
        <stop offset="0.5" stopColor={mixh('#3e2a4a', '#22263a', cold)} />
        <stop offset="0.85" stopColor={mixh('#d9804a', '#4a4e60', cold)} />
        <stop offset="1" stopColor={mixh('#ffd4a0', '#6d7387', cold)} />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={hz + 300} fill={`url(#${id}sk)`} />
    <Glow cx={sx} cy={hz - 30} rx={(420) * 1.35} ry={(420) * 1.35} col={mixh(WARM2, '#7d8499', cold)} o={0.22 * sun} />
    <circle cx={sx} cy={hz - 50 + (1 - sun) * 140} r={96} fill={mixh('#ffe6b8', '#a0a6b6', cold)} opacity={sun * (0.9 + 0.1 * Math.sin(t * 1.5))} />
    <rect x={-400} y={hz} width={2720} height={900} fill="#0c0e18" />
    <rect x={-400} y={hz} width={2720} height={3} fill={WARM} opacity={0.55 * (1 - cold)} />
  </svg>
);

/** 街のシルエット（窓の明かりがまたたく） */
const Skyline: React.FC<{t: number; seed: number; base: number; o?: number; col?: string}> = ({t, seed, base, o = 1, col = '#121628'}) => {
  const b = useMemo(() => {
    const r = rng(seed);
    let x = -300;
    const out: {x: number; w: number; h: number; win: {x: number; y: number; ph: number}[]}[] = [];
    while (x < 2300) {
      const w = 90 + r() * 140, h = 160 + r() * 340;
      const win = Array.from({length: 10}, () => ({x: 12 + r() * (w - 30), y: 20 + r() * (h - 40), ph: r() * 9}));
      out.push({x, w, h, win});
      x += w + 8;
    }
    return out;
  }, [seed]);
  return (
    <g opacity={o}>
      {b.map((q, i) => (
        <g key={i}>
          <rect x={q.x} y={base - q.h} width={q.w} height={q.h} fill={col} />
          {q.win.map((w, k) => <rect key={k} x={q.x + w.x} y={base - q.h + w.y} width={10} height={14} fill={WARM} opacity={0.18 + 0.25 * (Math.sin(t * 0.7 + w.ph) > 0.2 ? 1 : 0.2)} />)}
        </g>
      ))}
    </g>
  );
};

/** 4方向のきらめき */
const Spark: React.FC<{x: number; y: number; s?: number; o?: number; col?: string}> = ({x, y, s = 1, o = 1, col = '#fff'}) =>
  o <= 0 ? null : <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-18 Q2,-2 18,0 Q2,2 0,18 Q-2,2 -18,0 Q-2,-2 0,-18 Z" fill={col} style={{filter: `drop-shadow(0 0 6px ${col})`}} />;

/** 角のある図形。amp：とげの大きさ、n：頂点の数 */
const kakuPath = (r: number, n: number, amp: number, seed: number, t: number) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + t * 0.05;
    const j = (i % 2 ? -1 : 1) * amp * (0.75 + 0.25 * Math.sin(i * seed));
    const rr = r * (1 + j);
    d += `${i ? 'L' : 'M'}${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)} `;
  }
  return d + 'Z';
};
const Kaku: React.FC<{t: number; x: number; y: number; r: number; n: number; amp: number; col: string; seed?: number; glow?: number; children?: React.ReactNode}> = ({t, x, y, r, n, amp, col, seed = 3, glow = 0, children}) => (
  <g transform={`translate(${x},${y})`}>
    <Glow cx={0} cy={0} rx={r * 1.6} ry={r * 1.6} col={col} o={0.08 + 0.2 * glow} />
    <path d={kakuPath(r, n, amp, seed, t)} fill={`${col}22`} stroke={col} strokeWidth={6} strokeLinejoin={amp > 0.05 ? 'miter' : 'round'} style={glow ? {filter: `drop-shadow(0 0 ${14 * glow}px ${col})`} : undefined} />
    {children}
  </g>
);

/** 数字のカウントアップ（文中に入れる） */
const Num: React.FC<{t: number; a: number; to: number; dur?: number; from?: number}> = ({t, a, to, dur = 1.0, from = 0}) => <>{Math.round(from + (to - from) * out3(cl((t - a) / dur)))}</>;

/** 横向きのバー（概念図。目盛りの数字は出さない） */
const HBar: React.FC<{x: number; y: number; w: number; v: number; col: string; label?: string; o?: number; t: number}> = ({x, y, w, v, col, label, o = 1, t}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
      {label && <div style={{fontFamily: SERIFB, fontSize: 34, color: col, letterSpacing: 2, whiteSpace: 'nowrap', marginBottom: 10, textAlign: 'center'}}>{label}</div>}
      <div style={{position: 'relative', height: 40, borderRadius: 20, background: 'rgba(8,10,20,0.7)', border: `2px solid ${col}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${cl(v) * 100}%`, background: `linear-gradient(90deg, ${col}88, ${col})`, boxShadow: `0 0 20px ${col}`}}>
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 14, background: 'rgba(255,255,255,0.55)', opacity: 0.4 + 0.4 * Math.sin(t * 5)}} />
        </div>
      </div>
    </div>
  );

/** 縦のバー（性格の4つの変化。概念図） */
const VBar: React.FC<{t: number; x: number; y: number; v: number; label: string; col: string; o?: number; h?: number}> = ({t, x, y, v, label, col, o = 1, h = 330}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 190, top: y, width: 380, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>
      <div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 38, color: col, letterSpacing: 2, whiteSpace: 'nowrap', textShadow: `0 0 18px ${col}66`}}>{label}</div>
      <div style={{position: 'relative', margin: '16px auto 0', width: 110, height: h, borderRadius: 22, background: 'rgba(8,10,20,0.75)', border: `3px solid ${col}`, overflow: 'hidden', boxShadow: `0 0 ${16 + 26 * v}px ${col}55`}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${cl(v) * 100}%`, background: `linear-gradient(0deg, ${col}88, ${col})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 10, background: 'rgba(255,255,255,0.55)', opacity: 0.4 + 0.3 * Math.sin(t * 4)}} />
        </div>
      </div>
      <svg width={380} height={60} style={{position: 'absolute', left: 0, top: 60 + h * (1 - cl(v)) - 20}} opacity={v > 0.3 ? 1 : 0}>
        <path d="M290,40 L310,10 L330,40" fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );

/** 腕時計 */
const Watch: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-22} y={-70} width={44} height={140} rx={10} fill="#3a2a18" stroke={C.gold} strokeWidth={2} />
    <circle r={44} fill="#1a1426" stroke={C.goldHi} strokeWidth={6} />
    <line x1={0} y1={0} x2={0} y2={-30} stroke={C.goldHi} strokeWidth={4} strokeLinecap="round" />
    <line x1={0} y1={0} x2={22 * Math.cos(t * 2)} y2={22 * Math.sin(t * 2)} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <path d="M-30,-14 L-14,-30" stroke="#fff" strokeWidth={4} opacity={0.5} />
  </g>
);
/** 紙袋（ロゴなし） */
const Bag: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = '#2a2016'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-26,-70 Q-26,-100 0,-100 Q26,-100 26,-70" fill="none" stroke={C.goldHi} strokeWidth={5} />
    <path d="M-50,-74 L50,-74 L58,0 L-58,0 Z" fill={col} stroke={C.goldHi} strokeWidth={3} />
    <rect x={-30} y={-48} width={60} height={4} fill={C.goldHi} opacity={0.7} />
  </g>
);
/** 芽（中身が育つ） */
const Sprout: React.FC<{x: number; y: number; p: number; t: number; s?: number}> = ({x, y, p, t, s = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${s * out3(p)}) rotate(${Math.sin(t * 1.6) * 4})`}>
      <path d="M0,0 Q4,-40 0,-80" stroke="#9fe08a" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M0,-50 Q-46,-70 -52,-30 Q-20,-28 0,-50 Z" fill="#9fe08a" />
      <path d="M0,-70 Q44,-100 54,-58 Q20,-52 0,-70 Z" fill="#c8f0a0" />
      <Glow cx={0} cy={-80} rx={(40) * 1.35} ry={(40) * 1.35} col="#c8f0a0" o={0.15} />
    </g>
  );
/** 宝石（磨いた気づかい） */
const Gem: React.FC<{t: number; x: number; y: number; r: number; p: number; shine: number}> = ({t, x, y, r, p, shine}) => {
  const rot = Math.sin(t * 0.8) * 8;
  const sw = ((t * 0.45) % 1.4) - 0.2;
  return (
    <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * out3(p)}) rotate(${rot})`} opacity={cl(p * 1.5)}>
      <defs>
        <linearGradient id="gemg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff2d0" />
          <stop offset="0.5" stopColor={WARM2} />
          <stop offset="1" stopColor="#8a4a1a" />
        </linearGradient>
        <clipPath id="gemc"><path d={`M${-r},${-r * 0.25} L${-r * 0.55},${-r * 0.75} L${r * 0.55},${-r * 0.75} L${r},${-r * 0.25} L0,${r} Z`} /></clipPath>
      </defs>
      <Glow cx={0} cy={0} rx={r * 2.3} ry={r * 2.3} col={WARM} o={0.12 + 0.25 * shine} />
      <path d={`M${-r},${-r * 0.25} L${-r * 0.55},${-r * 0.75} L${r * 0.55},${-r * 0.75} L${r},${-r * 0.25} L0,${r} Z`} fill="url(#gemg)" stroke="#fff6e0" strokeWidth={4} />
      <path d={`M${-r},${-r * 0.25} L${r},${-r * 0.25} M${-r * 0.55},${-r * 0.75} L${-r * 0.25},${-r * 0.25} L0,${r} L${r * 0.25},${-r * 0.25} L${r * 0.55},${-r * 0.75} M${-r * 0.25},${-r * 0.25} L0,${-r * 0.75} L${r * 0.25},${-r * 0.25}`} fill="none" stroke="rgba(255,250,235,0.7)" strokeWidth={3} />
      <g clipPath="url(#gemc)"><rect x={-r * 2 + sw * r * 3} y={-r} width={r * 0.35} height={r * 2.2} fill="#fff" opacity={0.55 * shine} transform="rotate(20)" /></g>
      {[0, 1, 2, 3].map((i) => <Spark key={i} x={Math.cos(t * 0.9 + i * 1.6) * r * 1.4} y={Math.sin(t * 0.9 + i * 1.6) * r * 1.1} s={0.6 + 0.4 * Math.sin(t * 3 + i)} o={shine} col={C.goldHi} />)}
    </g>
  );
};
/** 割れたバッジ（顔・勢い）。fall：0〜1 */
const Badge: React.FC<{x: number; y: number; text: string; fall: number; t: number; ph?: number}> = ({x, y, text, fall, t, ph = 0}) => {
  const cr = cl(fall * 4);
  const dy = fall > 0.25 ? Math.pow((fall - 0.25) / 0.75, 2) * 700 : 0;
  return (
    <div style={{position: 'absolute', left: x - 110, top: y + dy + Math.sin(t * 2 + ph) * 6, width: 220, height: 120, opacity: 1 - cl((fall - 0.6) * 2.5),
      transform: `rotate(${(fall > 0.25 ? 40 * (fall - 0.25) : 0) * (ph ? -1 : 1)}deg)`, borderRadius: 60, border: `4px solid ${mixh('#ffd98a', '#7d8499', cr)}`,
      background: `rgba(${fall > 0 ? '40,40,52' : '60,40,18'},0.85)`, boxShadow: `0 0 ${30 * (1 - cr)}px ${C.goldHi}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{fontFamily: SERIF, fontSize: 60, color: mixh('#ffd98a', '#9aa0b0', cr), letterSpacing: 4}}>{text}</span>
      {cr > 0 && <svg width={220} height={120} style={{position: 'absolute', left: 0, top: 0}}><path d="M110,0 L96,40 L124,62 L104,120" fill="none" stroke="#0b0d16" strokeWidth={6} strokeDasharray={160} strokeDashoffset={160 * (1 - cr)} /></svg>}
    </div>
  );
};

/** 石板（思い込み） */
const TabletFace: React.FC<{glow: number}> = ({glow}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(160deg, #4a4a56 0%, #2a2a34 60%, #1c1c24 100%)', border: '4px solid #8a8aa0',
    boxShadow: `inset 0 0 60px rgba(0,0,0,0.6), 0 0 ${20 + 40 * glow}px rgba(255,200,120,${0.15 + 0.3 * glow})`}}>
    <div style={{position: 'absolute', inset: 18, borderRadius: 10, border: '2px solid rgba(200,200,220,0.35)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SERIF, fontSize: 64, letterSpacing: 4, lineHeight: 1.5, color: mixh('#c8c8d4', '#ffe6b8', glow), whiteSpace: 'nowrap',
      textShadow: `0 3px 0 rgba(0,0,0,0.6), 0 0 ${24 * glow}px rgba(255,200,120,0.6)`}}>
      <div>「性格は、</div>
      <div>大人になったらもう変わらない」</div>
    </div>
  </div>
);

/** 章カードの「分岐」：1本の光の線が、頭から 0.35 秒（分岐のチャイム）で2本に分かれる */
const SplitLine: React.FC<{t: number; a: number; b: number; y?: number}> = ({t, a, b, y = 800}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const s0 = a + 0.35;
  const p1 = ramp(t, a - 0.05, s0), p2 = ramp(t, s0, s0 + 1.1);
  const burst = t >= s0 ? Math.exp(-(t - s0) * 4) : 0;
  const jx = 860, ex = 1760;
  const up = `M${jx},${y} C${jx + 260},${y} ${jx + 380},${y - 110} ${ex},${y - 120}`;
  const dn = `M${jx},${y} C${jx + 260},${y} ${jx + 380},${y + 70} ${ex},${y + 80}`;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}} opacity={o}>
      <line x1={160} y1={y} x2={160 + (jx - 160) * p1} y2={y} stroke={C.goldHi} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
      {p1 < 1 && <circle cx={160 + (jx - 160) * p1} cy={y} r={12} fill="#fff" style={{filter: `drop-shadow(0 0 14px ${C.goldHi})`}} />}
      <path d={up} fill="none" stroke={WARM} strokeWidth={8} strokeLinecap="round" strokeDasharray={1100} strokeDashoffset={1100 * (1 - p2)} style={{filter: `drop-shadow(0 0 14px ${WARM2})`}} />
      <path d={dn} fill="none" stroke={ASH} strokeWidth={8} strokeLinecap="round" strokeDasharray={1100} strokeDashoffset={1100 * (1 - p2)} />
      <circle cx={jx} cy={y} r={16 + 70 * (1 - burst)} fill="none" stroke="#fff" strokeWidth={4} opacity={burst} />
      <circle cx={jx} cy={y} r={14} fill="#fff" opacity={0.4 + 0.6 * burst} style={{filter: `drop-shadow(0 0 ${10 + 30 * burst}px ${C.goldHi})`}} />
    </svg>
  );
};

/** 「老害」のひび割れテロップ（003 の山場） */
const RogaiTelop: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.35), land = a + 0.55, p2 = cl((t - (land - 0.2)) / 0.2), cr = ramp(t, land, land + 0.5), p3 = ramp(t, land + 0.4, land + 0.8);
  const rays = Array.from({length: 12}, (_, i) => {
    const an = (i / 12) * Math.PI * 2 + 0.3;
    const len = 360 + (i % 3) * 120;
    return `M${960 + Math.cos(an) * 160},${520 + Math.sin(an) * 110} L${960 + Math.cos(an + 0.08) * len * 0.6},${520 + Math.sin(an + 0.08) * len * 0.45} L${960 + Math.cos(an) * len},${520 + Math.sin(an) * len * 0.7}`;
  });
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 50% at 50% 48%, rgba(196,22,46,${0.28 * cr}) 0%, transparent 70%)`}} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {rays.map((d, i) => <path key={i} d={d} fill="none" stroke={C.crimsonHi} strokeWidth={4} strokeDasharray={900} strokeDashoffset={900 * (1 - cr)} opacity={0.7} style={{filter: `drop-shadow(0 0 8px ${C.crimsonHi})`}} />)}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', fontFamily: SERIFB, fontSize: 64, color: '#fff', letterSpacing: 6, opacity: p1, transform: `translateY(${(1 - p1) * 20}px)`, whiteSpace: 'nowrap'}}>
        イケてないおじさんどころか
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: cl(p2 * 3), transform: `scale(${1 + (1 - p2) * 2.2})`, filter: p2 < 1 ? `blur(${(1 - p2) * 10}px)` : undefined}}>
        <span style={{fontFamily: SERIF, fontSize: 270, letterSpacing: 20, whiteSpace: 'nowrap', background: `linear-gradient(180deg, ${C.key} 0%, ${C.crimsonHi} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
          filter: 'drop-shadow(0 0 40px rgba(255,59,85,0.75))'}}>「老害」</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: SERIFB, fontSize: 64, color: '#fff', letterSpacing: 6, opacity: p3, whiteSpace: 'nowrap'}}>と見られること</div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
export const Body15A: React.FC<Body15AProps> = ({lines, subs, duration}) => {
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

  // ---- 強調テロップ（9個＋123 の「5つの共通点」。型を変える：落ちる文字・叩きつける文字・ひび割れ・2段・明朝の1行） ----
  const SL_O5: SW[][] = [[['心も老け込んだ', false]], [['ただのおじさん', true]]];
  const SL_002: SW[][] = [[['どちらも、', false], ['外れ', true]]];
  const SL_112: SW[][] = [[['長年染み付いた性格や思考は', false]], [['変えられる', true]]];
  const SL_121: SW[][] = [[['求められ続けるのは', false]], [['内面が育った男', true], ['だけ', false]]];
  const SL_221: SW[][] = [[['昔モテなかった男ほど、', false]], [['ズルいくらい', true], ['イケおじになる', false]]];
  type TW = {a: number; b: number; text: string; kind: 'slam' | 'serif' | 'two' | 'rogai'; rows?: SW[][]; mode?: 'drop' | 'zoom'; parts?: [string, boolean][]; r1?: string; size?: number};
  const rogaiA = kw('003', '「老害」', false) - 0.5;
  const TEL: TW[] = [
    {a: kw('o05', '見た目だけ', false) - 0.1, b: kw('o05', '決定づける', false) - 0.3, kind: 'slam', rows: SL_O5, mode: 'drop', text: '心も老け込んだただのおじさん'},
    {a: S('002') + 0.02, b: E('002') + 0.75, kind: 'slam', rows: SL_002, mode: 'zoom', text: 'どちらも外れです'},
    {a: rogaiA, b: E('003') + 0.45, kind: 'rogai', text: 'イケてないおじさんどころか老害と見られること'},
    {a: S('112') + 0.05, b: E('112') + 0.45, kind: 'slam', rows: SL_112, mode: 'drop', text: '長年染み付いた性格や思考は変えられる'},
    {a: S('121') + 0.05, b: E('121') + 0.4, kind: 'slam', rows: SL_121, mode: 'zoom', text: '求められ続けるのは内面が育った男だけ'},
    {a: kw('211', '手元に', false) - 0.1, b: E('211') + 0.4, kind: 'serif', size: 112, parts: [['手元に、', false], ['何も残っていない', true]], text: '手元に何も残っていない'},
    {a: kw('218', '若い男', false) - 0.1, b: E('218') + 0.4, kind: 'two', r1: '若い男には絶対に', parts: [['真似できない', true], ['武器', false]], size: 124, text: '若い男には絶対に真似できない武器'},
    {a: kw('221', 'ズルいくらい', false) - 1.0, b: E('221') + 0.35, kind: 'slam', rows: SL_221, mode: 'drop', text: '昔モテなかった男ほどズルいくらいイケおじになる'},
    {a: S('224') + 0.05, b: E('224') + 0.4, kind: 'two', r1: '経験の数ではなく、', parts: [['経験から', false], ['どう変わったか', true]], size: 112, text: '経験の数ではなく経験からどう変わったか'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  const k5 = kw('123', '5つ', false);
  const LANDS = TEL.filter((x) => x.kind === 'slam').flatMap((x) => slamLands(x.a, x.rows!));
  const shatter = S('103') + 0.45, fallAt = kw('211', '衰えた', false);
  const HITS = [shatter, rogaiA + 0.55, fallAt, k5 + 0.1];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.6 : 0), 0) + HITS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 7) * 0.9 : 0), 0);
  const shx = Math.sin(t * 90) * 9 * shake, shy = Math.cos(t * 77) * 7 * shake;
  const BEATS = [S('title') + 0.1, shatter, rogaiA + 0.55, k5 + 0.1];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const endFade = 1 - ramp(t, duration - 0.9, duration - 0.05);

  const bokeh = useBokeh(1501, 26);
  const pieces = useMemo(() => {
    const r = rng(103);
    return Array.from({length: 15}, (_, i) => ({c: i % 5, r: Math.floor(i / 5), dx: (r() - 0.5) * 1400, dy: -200 - r() * 400, rot: (r() - 0.5) * 120}));
  }, []);
  const crowd = useMemo(() => {
    const r = rng(1515);
    return Array.from({length: 28}, (_, i) => ({row: i % 2, x0: r() * 2400 - 240, ph: r() * 6, s: 0.9 + r() * 0.25}));
  }, []);

  // ---- 分かれ道マップ：123 で真ん中に大きく（全部「？」）→ 124 で右上へ → 第2章の間ずっと（cur=1） ----
  const mapIn = ramp(t, k5 - 0.3, k5 + 0.4);
  const mv = ramp(t, S('124') + 0.3, S('124') + 1.6);
  let mapO = 0, mapCur = 0, mapShown = 0;
  if (t >= S('123') - 0.5 && t < S('c2') + 0.1) mapO = mapIn * (1 - ramp(t, S('c2') - 0.45, S('c2')));
  else if (t >= S('c2')) {
    mapO = ramp(t, E('c2') - 0.1, E('c2') + 0.6) * 0.95;
    mapCur = 1; mapShown = 1;
  }
  mapO *= 1 - 0.9 * dim;
  const mapS = 1.8 + (1 - 1.8) * mv, mapX = 618 + (1500 - 618) * mv, mapY = 380 + (60 - 380) * mv;

  const tA = S('title') - 0.2, tB = E('title') + 0.1;
  const warmBg = 0.45 + 0.2 * Math.sin(t * 0.06);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 1500} warm={warmBg} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 45% at 50% 18%, rgba(255,190,120,0.10) 0%, transparent 70%)'}} />

          {/* ===== o01：イケメンは多くても、イケおじは少ない（左は次々に光る人影、右は灰色の群れの中に1人だけ） ===== */}
          <Shot t={t} w={[0, E('o01') + 0.35]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const pL = ramp(t, 0.3, kw('o01', '多くても')), pR = ramp(t, kw('o01', 'イケおじ', false) - 0.2, kw('o01', '少なく'));
              const one = ramp(t, kw('o01', '少なく', false), kw('o01', '少なく', false) + 0.5);
              const panel = (x0: number, title: string, key: string, col: string, o: number, children: React.ReactNode) => (
                <div style={{position: 'absolute', left: x0, top: 150, width: 760, height: 700, borderRadius: 26, opacity: o, transform: `translateY(${(1 - o) * 40}px)`,
                  background: 'linear-gradient(170deg, rgba(20,24,44,0.85), rgba(6,8,16,0.9))', border: `2px solid ${col}`, boxShadow: `0 0 40px ${col}33`}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: SERIF, fontSize: 62, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>
                    <span style={{color: col}}>{key}</span>{title}
                  </div>
                  <svg width={760} height={700} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
                </div>
              );
              return (
                <>
                  {panel(140, 'は多くても', 'イケメン', '#cfe0ff', ramp(t, 0.1, 0.6), (
                    <g>
                      {Array.from({length: 24}, (_, i) => {
                        const c = i % 6, r = Math.floor(i / 6);
                        const on = pL * 24 > i ? 1 : 0;
                        return (
                          <g key={i} opacity={0.2 + 0.8 * on}>
                            <Fig t={t} x={95 + c * 114} y={250 + r * 128} s={0.5} color={on ? '#dfe8ff' : '#4a5068'} ph={i * 0.7} />
                            <Spark x={95 + c * 114 + 26} y={250 + r * 128 - 100} s={0.6} o={on * (0.5 + 0.5 * Math.sin(t * 4 + i))} col="#fff" />
                          </g>
                        );
                      })}
                    </g>
                  ))}
                  {panel(1020, 'は少ない', 'イケおじ', WARM, ramp(t, kw('o01', 'イケおじ', false) - 0.5, kw('o01', 'イケおじ', false)), (
                    <g>
                      {Array.from({length: 24}, (_, i) => {
                        const c = i % 6, r = Math.floor(i / 6), me = i === 14;
                        const x = 95 + c * 114, y = 250 + r * 128;
                        return (
                          <g key={i} opacity={pR}>
                            {me && <Glow cx={x} cy={y - 50} rx={(60) * 1.35} ry={(80) * 1.35} col={WARM} o={0.4 * one} />}
                            <Fig t={t} x={x} y={y} s={0.5} color={me ? mixh(ASH, IKE, one) : ASH} droop={me ? 0.6 * (1 - one) : 0.6} lean={me ? 0 : 0.3} ph={i * 0.7} />
                          </g>
                        );
                      })}
                    </g>
                  ))}
                </>
              );
            })()}
          </Shot>

          {/* ===== o02：イケおじは希少種（灰色の群衆の中で1人だけ光り、ガラスの標本ケースに収まる） ===== */}
          <Shot t={t} w={win('o02', 'o02', 0.35, 0.35)} enter="whipL" exit="blur" cam={[1.12, 1.0]}>
            {(() => {
              const spot = P('o02', 0.0, 0.6), cs = P('o02', 0.6, 0.6), pl = ramp(t, kw('o02', '希少種', false) - 0.2, kw('o02', '希少種', false) + 0.25);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Skyline t={t} seed={22} base={760} o={0.7} />
                    <rect x={-400} y={760} width={2720} height={600} fill="#0a0c16" />
                    {crowd.map((c, i) => {
                      const x = ((c.x0 + t * (c.row ? 70 : 50)) % 2400) - 240;
                      if (Math.abs(x - 960) < 130 && c.row === 1) return null;
                      return <Fig key={i} t={t} x={x} y={c.row ? 960 : 830} s={(c.row ? 1.6 : 1.15) * c.s} color={c.row ? ASH : ASH2} walk={1} ph={c.ph} droop={0.5} lean={0.3} o={c.row ? 0.85 : 0.55} />;
                    })}
                    {/* 上からのスポットライト */}
                    <path d="M900,-50 L1020,-50 L1260,960 L660,960 Z" fill={WARM} opacity={0.16 * spot} style={{filter: 'blur(10px)'}} />
                    <ellipse cx={960} cy={940} rx={220} ry={30} fill={WARM} opacity={0.35 * spot} />
                    <Glow cx={960} cy={760} rx={(150) * 1.35} ry={(260) * 1.35} col={WARM} o={0.25 * spot} />
                    <Fig t={t} x={960} y={940} s={2.3} color={mixh(ASH, IKE, spot)} ph={0.4} />
                    {/* 標本ケース */}
                    <g opacity={cs}>
                      <rect x={770} y={350 + (1 - cs) * -60} width={380} height={610} rx={6} fill="rgba(200,220,255,0.06)" stroke="rgba(230,240,255,0.75)" strokeWidth={4} />
                      <path d="M800,380 L860,380 L800,520 Z" fill="rgba(255,255,255,0.18)" />
                      <rect x={750} y={960} width={420} height={30} fill="#2a2016" stroke={C.gold} strokeWidth={2} />
                      <rect x={750} y={330} width={420} height={24} fill="#2a2016" stroke={C.gold} strokeWidth={2} />
                    </g>
                  </svg>
                  {/* 名札 */}
                  <div style={{position: 'absolute', left: 960 - 260, top: 110, width: 520, textAlign: 'center', opacity: pl, transform: `translateY(${(1 - pl) * -30}px)`}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.gold, letterSpacing: 10}}>イケおじ</div>
                    <div style={{marginTop: 8, display: 'inline-block', padding: '8px 46px', border: `3px solid ${C.goldHi}`, outline: `1.5px solid ${C.gold}`, outlineOffset: 8, borderRadius: 6,
                      fontFamily: SERIF, fontSize: 104, color: C.goldHi, letterSpacing: 14, textShadow: `0 0 30px ${WARM2}`}}>希少種</div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== o03：大人の余裕・品格・バイタリティ → 他の男と明らかに違う → とにかくモテる ===== */}
          <Shot t={t} w={win('o03', 'o03', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const tags: [string, string, number, number][] = [['大人の余裕', '大人の余裕', 500, 340], ['品格', '品格', 960, 150], ['バイタリティ', 'バイタリティ', 1420, 340]];
              const others = K('o03', '他の男', 0.2, 0.5), mote = K('o03', 'モテます', 0.5, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.4 + b.ph) * 14} cy={b.y} r={b.s} fill={i % 3 ? WARM : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t * 1.1 + b.ph)} style={{filter: 'blur(8px)'}} />)}
                    <Glow cx={960} cy={620} rx={(260) * 1.35} ry={(360) * 1.35} col={WARM} o={0.18 + 0.06 * Math.sin(t * 2)} />
                    <ellipse cx={960} cy={900} rx={240} ry={28} fill={WARM} opacity={0.3} />
                    <Fig t={t} x={960} y={900} s={2.8} color={IKE} ph={0.3} />
                    {[200, 1720].map((x, i) => <Fig key={x} t={t} x={x} y={920} s={2.1} color={ASH} droop={0.8} lean={0.4} ph={i + 1} dir={i ? -1 : 1} o={others * 0.85} />)}
                    {[600, 1320].map((x, i) => <Fig key={x} t={t} x={x} y={910} s={2.2} color={WOMAN} female dir={i ? -1 : 1} ph={i * 2 + 1} lean={-0.15 * mote} o={mote} />)}
                    {mote > 0 && Array.from({length: 6}, (_, i) => {
                      const q = ((t - kw('o03', 'モテます', false) + i * 0.35) % 2.1) / 2.1;
                      return <Heart key={i} x={(i % 2 ? 1320 : 600) + Math.sin(t * 2 + i) * 30} y={520 - q * 260} s={0.7} o={mote * (1 - q) * (q > 0 ? 1 : 0)} />;
                    })}
                  </svg>
                  {tags.map(([s, k, x, y], i) => <Tag key={s} x={x} y={y} o={K('o03', k, 0.25, 0.35)} text={s} color={C.goldHi} size={50} w={460} fg={i === 1 ? C.goldHi : C.ink} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== o04：その人たちの人生は楽しそう（夕日の丘を女性と並んで軽やかに歩く） ===== */}
          <Shot t={t} w={win('o04', 'o04', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.05, -20, 20]}>
            {(() => {
              const q = cl((t - S('o04') + 0.3) / 3.2);
              return (
                <>
                  <Sky t={t} id="o4" hz={790} sx={1300} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <path d="M-300,820 Q600,720 1400,790 T2300,780 L2300,1200 L-300,1200 Z" fill="#0f1220" />
                    {[0, 1, 2].map((i) => {
                      const bx = ((t * 70 + i * 260) % 2200) - 140, by = 250 + i * 40 + Math.sin(t * 2 + i) * 10;
                      const w = Math.sin(t * 9 + i) * 8;
                      return <path key={i} d={`M${bx - 18},${by - w} Q${bx - 8},${by - 6} ${bx},${by} Q${bx + 8},${by - 6} ${bx + 18},${by - w}`} fill="none" stroke="#1a1426" strokeWidth={4} strokeLinecap="round" />;
                    })}
                    <Fig t={t} x={640 + q * 220} y={790} s={2.4} color="#2a2236" walk={1} ph={0} />
                    <Fig t={t} x={820 + q * 220} y={792} s={2.2} color="#3a2a3e" female walk={1} ph={0.6} />
                    {Array.from({length: 10}, (_, i) => {
                      const qq = ((t * 0.3 + i * 0.1) % 1);
                      return <circle key={i} cx={600 + i * 90 + q * 200} cy={600 - qq * 300} r={4 + (i % 3) * 2} fill={C.goldHi} opacity={(1 - qq) * 0.6} />;
                    })}
                  </svg>
                  <Tag x={960} y={150} o={P('o04', 0.4, 0.4)} text="人生は、楽しそう" color={WARM} size={54} w={600} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o05：分かれ道。人生後半を謳歌するのか／心も老け込んだただのおじさんになるのか ===== */}
          <Shot t={t} w={win('o05', 'o05', 0.3, 0.35)} enter="blur" exit="iris" cam={[1.08, 1.0, 0, 0, -30, 0]}>
            {(() => {
              const lp = K('o05', '女にモテまくって', 0.2, 0.6), lt = K('o05', '謳歌', 0.4, 0.4);
              const rp = K('o05', 'その他大勢', 0.2, 0.6), rd = K('o05', '心も', 0.2, 1.0), rt = K('o05', 'ただのおじさん', 0.3, 0.4);
              const jn = K('o05', '決定づける', 0.1, 0.4), look = K('o05', '最後まで', 0.3, 0.5);
              const ring = t > kw('o05', '決定づける', false) ? ((t - kw('o05', '決定づける', false)) % 1.4) / 1.4 : 0;
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 45% 50% at 22% 28%, rgba(255,190,120,${0.15 + 0.3 * lp}) 0%, transparent 70%), radial-gradient(ellipse 45% 50% at 80% 30%, rgba(125,132,153,${0.1 + 0.25 * rp}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <path d="M700,1100 L900,600 L1020,600 L1220,1100 Z" fill="#1a1c2a" />
                    <path d="M900,610 Q800,460 420,330" fill="none" stroke={mixh('#3a3c4c', WARM2, lp)} strokeWidth={70} strokeLinecap="round" opacity={0.85} />
                    <path d="M1020,610 Q1120,460 1500,330" fill="none" stroke={mixh('#3a3c4c', ASH2, rp)} strokeWidth={70} strokeLinecap="round" opacity={0.85} />
                    <path d="M900,610 Q800,460 420,330" fill="none" stroke={WARM} strokeWidth={6} strokeDasharray="20 18" strokeDashoffset={-t * 60} opacity={lp} />
                    {/* 左の行き先：光る男と女性たち */}
                    <g opacity={lp}>
                      <Glow cx={420} cy={250} rx={(170) * 1.35} ry={(150) * 1.35} col={WARM} o={0.3} />
                      <Fig t={t} x={420} y={330} s={0.9} color={IKE} ph={1} />
                      <Fig t={t} x={330} y={334} s={0.82} color={WOMAN} female ph={2} />
                      <Fig t={t} x={510} y={334} s={0.82} color={WOMAN} female dir={-1} ph={3} />
                      {[0, 1, 2].map((i) => { const q = ((t * 0.6 + i / 3) % 1); return <Heart key={i} x={370 + i * 50} y={200 - q * 90} s={0.45} o={(1 - q) * lp} />; })}
                    </g>
                    {/* 右の行き先：灰色の群れ */}
                    <g opacity={rp}>
                      {Array.from({length: 7}, (_, i) => <Fig key={i} t={t} x={1390 + i * 38} y={340 + (i % 2) * 14} s={0.72} color={ASH} droop={0.5 + 0.8 * rd} lean={0.2 + 0.5 * rd} ph={i} o={0.8} />)}
                      <Glow cx={1500} cy={290} rx={(220) * 1.35} ry={(110) * 1.35} col="#9aa0b0" o={0.12 + 0.12 * rd} />
                    </g>
                    {/* 分かれ目に立つ男 */}
                    <circle cx={960} cy={640} r={40 + 160 * ring} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={jn * (1 - ring)} />
                    <ellipse cx={960} cy={640} rx={90} ry={22} fill={C.goldHi} opacity={0.35 * jn} />
                    <Fig t={t} x={960} y={960} s={2.5} color={MAN} ph={0.2} lean={-0.2 * look} />
                  </svg>
                  <Tag x={420} y={70} o={lt} text="人生後半を謳歌" color={WARM} size={46} w={460} fg={C.goldHi} />
                  <Tag x={1480} y={70} o={rt} text="ただのおじさん" color={ASH} size={46} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== o06：安心してください。どれも今日からできる簡単な話 ===== */}
          <Shot t={t} w={[S('o06') - 0.3, tA + 0.3]} enter="iris" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const cal = K('o06', '今日', 0.3, 0.5), easy = K('o06', '簡単', 0.3, 0.4);
              const step = ramp(t, kw('o06', '今日', false), kw('o06', '簡単'));
              return (
                <>
                  <Sky t={t} id="o6" hz={800} sx={1350} sun={0.4 + 0.6 * P('o06', 0, 1.6)} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {[0, 1, 2, 3].map((i) => (
                      <g key={i} opacity={ramp(t, S('o06') + 0.2 + i * 0.25, S('o06') + 0.6 + i * 0.25)}>
                        <rect x={980 + i * 150} y={800 - i * 40} width={150} height={40 + i * 40} fill={i <= 1 ? `rgba(255,207,154,${(0.25 + 0.5 * step) * (i ? cl(step * 2 - 1) : 1)})` : '#1a1c2a'} stroke={WARM} strokeWidth={2} />
                      </g>
                    ))}
                    <Fig t={t} x={820 + 385 * step} y={800 - 40 * cl(step * 1.6 - 0.6)} s={2.3} color={mixh(MAN, IKE, step)} walk={step > 0 && step < 1 ? 1 : 0.2} ph={0.5} />
                  </svg>
                  <div style={{position: 'absolute', left: 260, top: 200, width: 360, height: 400, borderRadius: 20, overflow: 'hidden', opacity: cl(cal * 1.4), transform: `perspective(1400px) rotateX(${(1 - out3(cal)) * 70}deg)`, transformOrigin: '50% 0%',
                    background: '#f3ece0', boxShadow: `0 0 50px rgba(255,190,120,0.45)`}}>
                    <div style={{height: 90, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`}} />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: SERIF, fontSize: 150, color: '#1a1426', letterSpacing: 10}}>今日</div>
                  </div>
                  <Tag x={440} y={660} o={easy} text="簡単な話ばかり" color={WARM} size={46} w={420} fg={C.goldHi} />
                  <Tag x={960} y={120} o={P('o06', 0.1, 0.5)} text="安心してください" color={C.gold} size={48} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：人生後半イケおじになる男と老けて見える男の決定的な差 ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.05, 1.0]}>
            {(() => {
              const p1 = ramp(t, tA + 0.2, tA + 0.9), p2 = ramp(t, tA + 0.6, tA + 1.4), p3 = ramp(t, tA + 1.2, tA + 2.0), p4 = ramp(t, tA + 1.9, tA + 2.8), p5 = ramp(t, tA + 2.0, tA + 3.0);
              return (
                <AbsoluteFill>
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 30% 60% at 12% 70%, rgba(255,190,120,0.22) 0%, transparent 70%), radial-gradient(ellipse 30% 60% at 88% 70%, rgba(125,132,153,0.2) 0%, transparent 70%)'}} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={p5}>
                      <ellipse cx={230} cy={930} rx={160} ry={22} fill={WARM} opacity={0.3} />
                      <Glow cx={230} cy={700} rx={(120) * 1.35} ry={(260) * 1.35} col={WARM} o={0.2} />
                      <Fig t={t} x={230} y={930} s={2.5} color={IKE} walk={0.5} ph={0.3} />
                      <Fig t={t * 0.7} x={1690} y={930} s={2.35} color={ASH} droop={1} lean={0.55} dir={-1} ph={1.2} walk={0.25} />
                    </g>
                    <g transform={`translate(960,470) rotate(${t * 4})`} opacity={0.25 * p1}>
                      <circle r={520} fill="none" stroke={C.gold} strokeWidth={1.5} strokeDasharray="6 14" />
                    </g>
                  </svg>
                  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{textAlign: 'center', marginTop: -120}}>
                      <div style={{fontFamily: SANS, fontSize: 32, letterSpacing: 16, color: C.gold, marginBottom: 22, opacity: p1}}>恋と欲の化学</div>
                      <div style={{fontFamily: SERIF, fontSize: 84, color: C.goldHi, letterSpacing: 16, opacity: p1, whiteSpace: 'nowrap'}}>人生後半</div>
                      <div style={{fontFamily: SERIF, fontSize: 112, color: C.ink, letterSpacing: 6, opacity: p2, transform: `translateX(${(1 - p2) * -50}px)`, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.4)'}}>
                        <span style={{color: WARM}}>イケおじ</span>になる男と
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 112, color: C.ink, letterSpacing: 6, opacity: p3, transform: `translateX(${(1 - p3) * 50}px)`, whiteSpace: 'nowrap'}}>
                        <span style={{color: '#b8bdcc'}}>老けて見える</span>男の
                      </div>
                      <div style={{fontFamily: SERIF, fontSize: 150, letterSpacing: 10, marginTop: 14, opacity: p4, transform: `scale(${1.3 - 0.3 * out3(p4)})`, whiteSpace: 'nowrap',
                        background: `linear-gradient(100deg, ${C.goldHi} 0%, ${C.key} 60%, ${C.crimsonHi} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,120,50,0.55))'}}>決定的な差</div>
                    </div>
                  </AbsoluteFill>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c0')} b={E('c0') + 0.2} no="通説の否定" num="00" title={['イケおじは', '「元イケメン」でも「金持ち」でもない']} size={66} color={WARM} />

          {/* ===== 001〜002：勘違い（若い頃からのイケメン／お金をかけた男）→ どちらも外れ ===== */}
          <Shot t={t} w={[S('001') - 0.3, E('002') + 0.7]} enter="zoom" exit="blur" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const c1 = K('001', '若い頃', 1.0, 0.5), c2 = K('001', 'お金', 0.3, 0.5), x = ramp(t, S('002') + 0.25, S('002') + 0.7);
              const card = (cx: number, p: number, title: string, kind: 0 | 1) => (
                <div style={{position: 'absolute', left: cx - 280, top: 230, width: 560, height: 560, borderRadius: 24, opacity: cl(p * 1.5), filter: x > 0 ? `grayscale(${x * 0.8})` : undefined,
                  transform: `perspective(1600px) rotateY(${(1 - out3(p)) * 70}deg) translateY(${Math.sin(t * 1.3 + kind) * 6}px)`,
                  background: 'linear-gradient(170deg, rgba(48,34,20,0.92), rgba(12,10,8,0.95))', border: `3px solid ${C.gold}`, boxShadow: '0 0 40px rgba(255,170,80,0.3)'}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.gold, letterSpacing: 10}}>勘違い {kind ? '②' : '①'}</div>
                  <svg width={560} height={360} style={{position: 'absolute', left: 0, top: 70}}>
                    {kind === 0 ? (
                      <g>
                        <Glow cx={280} cy={200} rx={(110) * 1.35} ry={(150) * 1.35} col="#cfe0ff" o={0.15} />
                        <Fig t={t} x={280} y={330} s={1.5} color="#e3ecff" ph={0.5} />
                        <Spark x={350} y={90} s={1.2} o={0.6 + 0.4 * Math.sin(t * 4)} />
                        <Spark x={200} y={130} s={0.8} o={0.6 + 0.4 * Math.sin(t * 4 + 2)} />
                      </g>
                    ) : (
                      <g>
                        <Wallet x={280} y={190} s={0.75} />
                        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={170 + i * 55} cy={320 - (i % 2) * 8} rx={26} ry={10} fill={C.goldHi} stroke="#8a6a2a" strokeWidth={2} />)}
                      </g>
                    )}
                  </svg>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', fontFamily: SERIF, fontSize: 50, color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap'}}>{title}</div>
                  {x > 0 && (
                    <svg width={560} height={560} style={{position: 'absolute', left: 0, top: 0}}>
                      <path d="M70,70 L490,490" stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - x)} style={{filter: `drop-shadow(0 0 12px ${C.crimsonHi})`}} />
                      <path d="M490,70 L70,490" stroke={C.crimsonHi} strokeWidth={18} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - cl(x * 1.6 - 0.6))} style={{filter: `drop-shadow(0 0 12px ${C.crimsonHi})`}} />
                    </svg>
                  )}
                </div>
              );
              return (
                <>
                  <Tag x={960} y={90} o={K('001', '必須要素', 0.4, 0.4)} text="イケおじの必須要素？" color={C.gold} size={50} w={640} />
                  {card(590, c1, '若い頃からのイケメン', 0)}
                  {card(1330, c2, 'お金をかけた男', 1)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 003：ブランド品で着飾ってもイキっているだけ →「イケてないおじさん」→ さらに怖いのは「老害」 ===== */}
          <Shot t={t} w={[S('003') - 0.3, E('003') + 0.5]} enter="blur" exit="fade" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const it = [K('003', 'ブランド品', 0.2, 0.4), K('003', '高い服', 0.2, 0.4), K('003', '時計', 0.2, 0.4)];
              const wom = K('003', '女性から', 0.2, 0.6), ikit = K('003', 'イキっている', 0.2, 0.4);
              const st = ramp(t, kw('003', 'としか', false) - 0.3, kw('003', 'としか', false) + 0.15);
              const fear = K('003', 'さらに', 0.1, 1.2);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 50% 60% at 50% 40%, rgba(255,214,150,${0.16 * (1 - fear)}) 0%, transparent 70%), radial-gradient(ellipse 70% 70% at 50% 50%, rgba(196,22,46,${0.22 * fear * (0.7 + 0.3 * Math.sin(t * 5))}) 0%, transparent 75%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {[620, 1300].map((lx, i) => <path key={i} d={`M${lx - 30},0 L${lx + 30},0 L${lx + 230},900 L${lx - 230},900 Z`} fill={WARM} opacity={0.1 * (1 - fear)} />)}
                    <ellipse cx={800} cy={920} rx={260} ry={30} fill="rgba(0,0,0,0.45)" />
                    <g transform={`translate(${Math.sin(t * 30) * 2 * fear},0)`}>
                      <Fig t={t} x={800} y={920} s={2.8} color={mixh(MAN, ASH, fear)} lean={-0.35 * (1 - fear) + 0.4 * fear} droop={0.6 * fear} ph={0.2} />
                    </g>
                    <g opacity={it[2]}><Watch x={850} y={580} s={0.55} t={t} /></g>
                    <g opacity={it[0]}><Bag x={620} y={920} s={1.1} /><Bag x={980} y={920} s={0.95} col="#3a1820" /></g>
                    {it[1] > 0 && [0, 1, 2].map((i) => <Spark key={i} x={760 + i * 60} y={500 + (i % 2) * 70} s={0.8} o={it[1] * (0.5 + 0.5 * Math.sin(t * 5 + i)) * (1 - fear)} col={C.goldHi} />)}
                    {[1380, 1600].map((x, i) => <Fig key={x} t={t} x={x} y={920} s={2.3} color={WOMAN} female dir={1} ph={i + 2} o={wom} lean={0.15} />)}
                  </svg>
                  {['ブランド品', '高い服', '時計'].map((s, i) => <Tag key={s} x={[420, 420, 1150][i]} y={[260, 400, 330][i]} o={it[i] * (1 - fear)} text={s} color={C.goldHi} size={44} w={340} />)}
                  <Say x={1490} y={250} p={ikit * (1 - fear * 0.6)} lines={['イキっているだけ']} size={44} think />
                  <Stamp x={800} y={190} p={st} text="イケてないおじさん" size={64} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 004：それでは本題に入りましょう（扉が開いて光があふれる） ===== */}
          <Shot t={t} w={[S('004') - 0.25, S('c1') + 0.3]} enter="fade" exit="fade" cam={[1.0, 1.12]}>
            {(() => {
              const op = ramp(t, S('004') + 0.2, E('004') + 0.6);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse ${20 + 60 * op}% ${30 + 50 * op}% at 50% 48%, rgba(255,214,150,${0.2 + 0.5 * op}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {Array.from({length: 9}, (_, i) => <path key={i} d={`M960,500 L${960 + Math.cos(i * 0.7 - 2.8) * 1400},${500 + Math.sin(i * 0.7 - 2.8) * 1400}`} stroke={C.goldHi} strokeWidth={30} opacity={0.08 * op} />)}
                    <rect x={560 - 380 * op} y={160} width={400} height={760} fill="#1a1420" stroke={C.gold} strokeWidth={4} />
                    <rect x={960 + 380 * op} y={160} width={400} height={760} fill="#1a1420" stroke={C.gold} strokeWidth={4} />
                    <circle cx={930 - 380 * op} cy={540} r={12} fill={C.goldHi} />
                    <circle cx={990 + 380 * op} cy={540} r={12} fill={C.goldHi} />
                  </svg>
                </>
              );
            })()}
          </Shot>

          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" num="01" title={['性格は、', '40代を過ぎても変わる']} size={78} color={WARM} />

          {/* ===== 101〜103：思い込みの石板「性格は、大人になったらもう変わらない」が割れる ===== */}
          <Shot t={t} w={[S('101') - 0.3, E('103') + 0.7]} enter="fade" exit="blur" cam={[1.0, 1.05]}>
            {(() => {
              const drop = P('101', 0.6, 0.6), glow = P('102', 0, 0.5), crack = ramp(t, S('103') + 0.02, shatter);
              const q = ramp(t, shatter, shatter + 1.1);
              const TX = 410, TY = 320, TW = 1100, TH = 380;
              return (
                <>
                  <Tag x={960} y={120} o={P('101', 0.3, 0.4) * (1 - q)} text="多くの男が思い込んでいること" color={C.gold} size={48} w={760} />
                  {t < shatter ? (
                    <div style={{position: 'absolute', left: TX, top: TY - (1 - out3(drop)) * 500, width: TW, height: TH, opacity: drop}}>
                      <TabletFace glow={glow} />
                      {crack > 0 && (
                        <svg width={TW} height={TH} style={{position: 'absolute', left: 0, top: 0}}>
                          <path d="M550,0 L520,90 L600,150 L540,240 L590,380 M520,90 L380,120 L300,60 M600,150 L760,180 L880,120 M540,240 L400,300 M590,300 L720,330" fill="none" stroke="#0b0d16" strokeWidth={7} strokeDasharray={1600} strokeDashoffset={1600 * (1 - crack)} />
                          <path d="M550,0 L520,90 L600,150 L540,240 L590,380" fill="none" stroke={C.goldHi} strokeWidth={2} strokeDasharray={600} strokeDashoffset={600 * (1 - crack)} opacity={0.8} />
                        </svg>
                      )}
                    </div>
                  ) : (
                    pieces.map((pc, i) => {
                      const l = (pc.c / 5) * 100, r = 100 - ((pc.c + 1) / 5) * 100, tp = (pc.r / 3) * 100, bt = 100 - ((pc.r + 1) / 3) * 100;
                      return (
                        <div key={i} style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, clipPath: `inset(${tp}% ${r}% ${bt}% ${l}%)`, opacity: 1 - q,
                          transform: `translate(${pc.dx * q}px, ${pc.dy * q + 1400 * q * q}px) rotate(${pc.rot * q}deg)`}}>
                          <TabletFace glow={glow} />
                        </div>
                      );
                    })
                  )}
                  {t >= shatter && (
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      {Array.from({length: 26}, (_, i) => {
                        const an = i * 0.9, sp = 300 + (i % 5) * 120;
                        return <circle key={i} cx={960 + Math.cos(an) * sp * q} cy={510 + Math.sin(an) * sp * q * 0.7 + 500 * q * q} r={4 + (i % 4)} fill={i % 2 ? '#8a8aa0' : C.goldHi} opacity={1 - q} />;
                      })}
                    </svg>
                  )}
                  <Stamp x={960} y={520} p={ramp(t, shatter, shatter + 0.3)} text="間違い" size={150} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 104〜105：何十年も追いかけた研究のまとめ → 自信・温かさ・自分をコントロール・気持ちの安定が上がる ===== */}
          <Shot t={t} w={win('104', '105', 0.3, 0.35)} enter="blur" exit="whipL" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const tl = P('104', 0.1, 1.4), q = cl((t - S('104')) / (E('105') - S('104')));
              const bars: [string, string, string][] = [['自信', '自信', C.goldHi], ['温かさ', '温かく', WARM], ['自分をコントロール', 'コントロール', '#9fd0ff'], ['気持ちの安定', '安定', '#b7f0c0']];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <line x1={200} y1={320} x2={200 + 1520 * tl} y2={320} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
                    <path d={`M${200 + 1520 * tl - 6},300 L${200 + 1520 * tl + 22},320 L${200 + 1520 * tl - 6},340`} fill={C.gold} opacity={tl} />
                    {Array.from({length: 13}, (_, i) => <line key={i} x1={200 + i * 120} y1={308} x2={200 + i * 120} y2={332} stroke={C.gold} strokeWidth={3} opacity={ramp(tl, i / 13, i / 13 + 0.05)} />)}
                    <Fig t={t} x={260 + 1300 * q} y={316} s={1.0} color={mixh(MAN, IKE, q)} walk={1} ph={0.3} />
                  </svg>
                  <Tag x={960} y={30} o={K('104', '何十年', 0.2, 0.4)} text="何十年も追いかけた研究" color={C.gold} size={46} w={620} />
                  {bars.map(([lab, k, col], i) => {
                    const a = kw('105', k, false);
                    return <VBar key={lab} t={t} x={330 + i * 420} y={420} v={0.15 + 0.7 * ramp(t, a - 0.1, a + 1.0)} label={lab} col={col} o={ramp(t, a - 0.5, a - 0.1)} h={340} />;
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 106〜108：変化がいちばん大きいのは20歳から40歳 → そこで止まらない → 40代・50代でも変わる ===== */}
          <Shot t={t} w={win('106', '108', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const X = (v: number) => 300 + (v - 20) * 30;  // 20歳→300、40歳→900、60→1500
              const s1 = P('106', 0.3, 1.6), s2 = P('107', 0.2, 1.6), tg = [K('108', '40代', 0.3, 0.4), K('108', '50代', 0.3, 0.4)];
              const seg1 = `M${X(20)},770 C${X(27)},700 ${X(33)},520 ${X(40)},470`;
              const seg2 = `M${X(40)},470 C${X(46)},440 ${X(54)},400 ${X(60)},380`;
              const head = cl((t - S('106')) / 1.2);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SERIF, fontSize: 92, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap', opacity: head}}>
                    <span style={{color: C.goldHi}}><Num t={t} a={S('106')} to={20} />歳</span>から<span style={{color: C.goldHi}}><Num t={t} a={S('106') + 0.4} to={40} from={20} />歳</span>の間
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <rect x={X(20)} y={330} width={X(40) - X(20)} height={470} fill={WARM} opacity={0.12 * s1} />
                    <line x1={260} y1={800} x2={1620} y2={800} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <line x1={260} y1={800} x2={260} y2={320} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <text x={276} y={340} fontFamily={SANS} fontSize={30} fill={C.dim}>性格の変化</text>
                    <text x={1620} y={850} textAnchor="end" fontFamily={SANS} fontSize={30} fill={C.dim}>年齢</text>
                    <text x={X(20)} y={850} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.goldHi} opacity={s1}>20歳</text>
                    <text x={X(40)} y={850} textAnchor="middle" fontFamily={SANS} fontSize={36} fill={C.goldHi} opacity={s1}>40歳</text>
                    <path d={seg1} fill="none" stroke={C.goldHi} strokeWidth={12} strokeLinecap="round" strokeDasharray={800} strokeDashoffset={800 * (1 - s1)} style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
                    <path d={seg2} fill="none" stroke={WARM} strokeWidth={10} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - s2)} />
                    {s2 > 0.95 && <path d={`M${X(60) - 10},360 L${X(60) + 26},376 L${X(60) - 4},400`} fill={WARM} />}
                    {s2 > 0 && <circle cx={X(40)} cy={470} r={14 + 10 * Math.sin(t * 6)} fill="none" stroke={WARM} strokeWidth={3} opacity={1 - s2 * 0.5} />}
                  </svg>
                  <Tag x={(X(20) + X(40)) / 2 + 30} y={560} o={P('106', 1.2, 0.4)} text="変化がいちばん大きい" color={C.goldHi} size={40} w={460} />
                  <Tag x={X(50) + 200} y={210} o={P('107', 0.2, 0.4)} text="そこで止まらない" color={WARM} size={40} w={400} />
                  {['40代', '50代'].map((s, i) => <Tag key={s} x={[X(45), X(55)][i]} y={[350, 300][i]} o={tg[i]} text={s} color={WARM} size={48} w={180} fg={C.goldHi} />)}
                  <Tag x={1250} y={600} o={K('108', 'まだ変わります', 0.3, 0.4)} text="まだ変わる" color={WARM} size={48} w={320} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 109〜112：鍛えて変えられる。16週間の推理トレーニング・クロスワード・数独 → 「新しいことを試したい」が強くなる ===== */}
          <Shot t={t} w={[S('109') - 0.3, E('112') + 0.5]} enter="blur" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const pa = P('109', 0.1, 0.4) * (1 - P('110', 0, 0.3));
              const pb = P('110', 0, 0.4) * (1 - P('111', 0, 0.4));
              const pc = P('111', 0.1, 0.5);
              const ic = [K('110', '推理', 0.3, 0.4), K('110', 'クロスワード', 0.3, 0.4), K('110', '数独', 0.3, 0.4)];
              const grow = ramp(t, kw('111', '「新しいこと', false), kw('111', '強くなって') + 0.4);
              return (
                <>
                  {/* 109 */}
                  <div style={{opacity: pa}}>
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      <Glow cx={960} cy={600} rx={(240) * 1.35} ry={(320) * 1.35} col={WARM} o={0.15} />
                      <Fig t={t} x={960} y={900} s={2.7} color={mixh(MAN, IKE, 0.4)} lean={-0.1} ph={0.4} />
                    </svg>
                    <Tag x={960} y={170} o={pa} text="鍛えて変えることまでできる" color={WARM} size={54} w={800} fg={C.goldHi} />
                  </div>
                  {/* 110 */}
                  <div style={{opacity: pb}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 40}}><CountUp t={t} a={kw('110', '16週間', false) - 0.2} to={16} unit="週間" size={170} dur={1.0} /></div>
                    {['推理のトレーニング', 'クロスワード', '数独'].map((s, i) => (
                      <div key={s} style={{position: 'absolute', left: 360 + i * 600 - 230, top: 330, width: 460, height: 430, borderRadius: 22, opacity: ic[i], transform: `translateY(${(1 - out3(ic[i])) * 50}px)`,
                        background: 'linear-gradient(170deg, rgba(20,26,48,0.92), rgba(8,10,20,0.92))', border: `2px solid ${C.gold}`}}>
                        <svg width={460} height={330} style={{position: 'absolute', left: 0, top: 10}}>
                          {i === 0 && (
                            <g>
                              {['c', 't', 'c', 't', 'q'].map((k2, j) => {
                                const x = 70 + j * 80, y = 170;
                                return k2 === 'c' ? <circle key={j} cx={x} cy={y} r={28} fill="none" stroke={C.goldHi} strokeWidth={6} /> : k2 === 't' ? <path key={j} d={`M${x},${y - 30} L${x + 30},${y + 24} L${x - 30},${y + 24} Z`} fill="none" stroke={WARM} strokeWidth={6} /> :
                                  <text key={j} x={x} y={y + 24} textAnchor="middle" fontFamily={SERIF} fontSize={72} fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 4)}>？</text>;
                              })}
                            </g>
                          )}
                          {i === 1 && Array.from({length: 25}, (_, j) => {
                            const cx = j % 5, cy = Math.floor(j / 5), blk = [1, 3, 7, 11, 13, 17, 21, 23].includes(j);
                            return <rect key={j} x={130 + cx * 40} y={70 + cy * 40} width={38} height={38} fill={blk ? '#0b0d16' : '#f3ece0'} stroke="#8a7a5a" strokeWidth={2} />;
                          })}
                          {i === 2 && (
                            <g>
                              {Array.from({length: 10}, (_, j) => <line key={`h${j}`} x1={130} y1={70 + j * 22} x2={328} y2={70 + j * 22} stroke="#f3ece0" strokeWidth={j % 3 === 0 ? 4 : 1.5} />)}
                              {Array.from({length: 10}, (_, j) => <line key={`v${j}`} x1={130 + j * 22} y1={70} x2={130 + j * 22} y2={268} stroke="#f3ece0" strokeWidth={j % 3 === 0 ? 4 : 1.5} />)}
                              {[5, 13, 22, 30, 41, 50, 58, 67, 75].map((j) => <circle key={j} cx={141 + (j % 9) * 22} cy={81 + Math.floor(j / 9) * 22} r={5} fill={C.goldHi} />)}
                            </g>
                          )}
                        </svg>
                        <div style={{position: 'absolute', left: 0, right: 0, top: 345, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: C.ink, whiteSpace: 'nowrap'}}>{s}</div>
                      </div>
                    ))}
                  </div>
                  {/* 111〜112 */}
                  <div style={{opacity: pc}}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontFamily: SERIF, fontSize: 62, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap'}}>
                      「<span style={{color: C.goldHi}}>新しいことを試したい</span>」という性格
                    </div>
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      <Glow cx={530} cy={700} rx={(300) * 1.35} ry={(220) * 1.35} col={WARM} o={0.12 * grow} />
                      {[0, 1, 2, 3].map((i) => <Fig key={i} t={t} x={350 + i * 120} y={880} s={1.35} color={mixh(ASH, IKE, grow)} droop={0.5 * (1 - grow)} lean={0.2 * (1 - grow) - 0.1 * grow} ph={i * 1.3} />)}
                      {[0, 1, 2, 3].map((i) => <Fig key={i} t={t} x={1210 + i * 120} y={880} s={1.35} color={ASH} droop={0.5} lean={0.2} ph={i * 1.1 + 0.5} />)}
                    </svg>
                    <HBar t={t} x={290} y={290} w={480} v={0.25 + 0.6 * grow} col={C.goldHi} label="続けた人たち" />
                    <HBar t={t} x={1150} y={290} w={480} v={0.25} col={ASH} label="何もしなかった人たち" />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 113〜114：ここまではいい話 → 怖いのはこの先 ===== */}
          <Shot t={t} w={win('113', '114', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const cold = P('114', 0, 0.8);
              return (
                <>
                  <Sky t={t} id="s13" hz={790} sx={760} cold={cold} sun={1 - 0.7 * cold} />
                  <Bleed bg={`radial-gradient(ellipse 40% 50% at 85% 55%, rgba(196,22,46,${0.3 * cold * (0.7 + 0.3 * Math.sin(t * 4))}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <path d="M-200,830 L1300,800 L2200,780" stroke="#2a2c3c" strokeWidth={60} fill="none" />
                    <path d="M1300,800 L2200,780" stroke="#05060c" strokeWidth={70} fill="none" opacity={cold} />
                    <Fig t={t} x={760 + 120 * P('113', 0, 2.0) * (1 - cold)} y={800} s={2.4} color={mixh(IKE, MAN, cold)} walk={1 - cold} ph={0.3} />
                  </svg>
                  <Tag x={960} y={140} o={P('113', 0.3, 0.4) * (1 - cold)} text="ここまでは、いい話" color={WARM} size={52} w={600} fg={C.goldHi} />
                  <Tag x={1240} y={300} o={P('114', 0.3, 0.4)} text="怖いのは、この先" color={C.crimsonHi} size={56} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 115〜118：変わり方は人によってまったく違う → 10年後ミラー（k=0.2）。同じ50年で2人に分かれる ===== */}
          <Shot t={t} w={win('115', '118', 0.3, 0.4)} enter="blur" exit="iris" cam={[1.0, 1.05]}>
            {(() => {
              const fan = P('115', 0, 0.4) * (1 - P('117', 0, 0.5)), go = 0.5 + 0.5 * ramp(t, S('115'), E('116'));
              const mir = P('117', 0.1, 0.5), k = 0.2 * ramp(t, S('118'), S('118') + 3.0);
              const ends = [300, 520, 740, 960, 1180, 1400, 1620];
              return (
                <>
                  <div style={{opacity: fan}}>
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      {ends.map((ex, i) => {
                        const col = mixh(WARM, ASH, i / 6);
                        const cx = 960 + (ex - 960) * 0.3;
                        const d = `M960,900 Q${cx},620 ${ex},280`;
                        const p = go * (0.75 + 0.05 * (i % 3));
                        const bx = (1 - p) * (1 - p) * 960 + 2 * (1 - p) * p * cx + p * p * ex, by = (1 - p) * (1 - p) * 900 + 2 * (1 - p) * p * 620 + p * p * 280;
                        const orbs = P('116', 0, 1.5);
                        return (
                          <g key={i}>
                            <path d={d} fill="none" stroke={col} strokeWidth={14} opacity={0.5} strokeLinecap="round" />
                            {Array.from({length: 1 + ((i * 3) % 4)}, (_, j) => {
                              const fq = cl(orbs * 1.6 - j * 0.2);
                              return fq > 0 ? <circle key={j} cx={ex + (j - 1) * 26} cy={180 + 100 * out3(fq)} r={9} fill={C.goldHi} opacity={0.9 * (1 - fq * 0.4)} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} /> : null;
                            })}
                            <Fig t={t} x={bx} y={by} s={0.75 + 0.35 * (1 - p)} color={mixh(MAN, col, p)} walk={1} ph={i} />
                          </g>
                        );
                      })}
                    </svg>
                    <Tag x={960} y={70} o={P('115', 0.2, 0.4) * (1 - P('116', 0, 0.3))} text="人によってまったく違う" color={C.gold} size={48} w={620} />
                    <Tag x={960} y={70} o={P('116', 0.2, 0.4)} text="何を経験してきたか" color={C.goldHi} size={48} w={560} />
                  </div>
                  <div style={{opacity: mir}}>
                    <Tag x={960} y={70} o={mir * (1 - P('118', 0, 0.3))} text="全員が洗練されていくわけではない" color={C.gold} size={46} w={820} />
                    <div style={{position: 'absolute', left: 0, right: 0, top: 40, opacity: P('118', 0.1, 0.4)}}>
                      <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 110, color: C.ink, letterSpacing: 6, whiteSpace: 'nowrap'}}>
                        同じ<span style={{color: C.goldHi}}><Num t={t} a={S('118')} to={50} dur={1.2} /></span>年
                      </div>
                    </div>
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      <MirrorPair t={t} k={k} x={960} y={860} s={1.8} label={0} walk={0.7} />
                    </svg>
                    <Tag x={560} y={360} o={K('118', '落ち着いて', 0.2, 0.4)} text="落ち着いて温かくなる男" color={WARM} size={42} w={520} fg={C.goldHi} />
                    <Tag x={1360} y={360} o={K('118', '変わらないまま', 0.2, 0.4)} text="変わらないまま固まっていく男" color={ASH} size={42} w={640} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 119〜121：男が女性から求められる度合いは50歳前後まで上がる（出会い系の記録）→ 全員ではない → 求められ続けるのは内面が育った男だけ ===== */}
          <Shot t={t} w={win('119', '121', 0.3, 0.4)} enter="iris" exit="blur" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const X = (v: number) => 260 + (v - 20) * 32;  // 20→260、50→1220、60→1540
              const pts = Array.from({length: 41}, (_, i) => { const a = 20 + i * 0.75; const v = a <= 50 ? 0.12 + 0.88 * Math.pow((a - 20) / 30, 0.75) : 1 - (a - 50) * 0.01; return [X(a), 780 - v * 420] as const; });
              const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
              const pl = P('119', 0.3, 2.0), pk = K('119', '50歳', 0.2, 0.4);
              const drop = P('120', 0.3, 1.4);
              const riders = [0.18, 0.32, 0.46, 0.6, 0.74, 0.86];
              const falls = [false, true, false, true, true, false];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <line x1={240} y1={800} x2={1640} y2={800} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <line x1={240} y1={800} x2={240} y2={280} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <text x={256} y={300} fontFamily={SANS} fontSize={30} fill={C.dim}>女性から求められる度合い</text>
                    <text x={1640} y={850} textAnchor="end" fontFamily={SANS} fontSize={30} fill={C.dim}>年齢</text>
                    <path d={path} fill="none" stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - pl)} style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
                    {pk > 0 && <circle cx={X(50)} cy={360} r={18 + 5 * Math.sin(t * 6)} fill={C.goldHi} opacity={pk} />}
                    <line x1={X(50)} y1={380} x2={X(50)} y2={800} stroke={C.goldHi} strokeWidth={2} strokeDasharray="8 8" opacity={pk} />
                    {riders.map((r, i) => {
                      const [x, y] = pts[Math.round(r * 40 * 0.85)];
                      const o = ramp(t, S('120') - 0.2, S('120') + 0.2);
                      const fall = falls[i] ? drop : 0;
                      return <Fig key={i} t={t} x={x} y={y + fall * 240 - 4} s={0.8} color={falls[i] ? mixh(MAN, ASH, drop) : mixh(MAN, IKE, drop)} droop={fall} ph={i} o={o * (1 - 0.7 * fall)} />;
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: X(50) - 200, top: 200, width: 400, textAlign: 'center', opacity: pk, fontFamily: SERIF, fontSize: 80, color: C.ink, whiteSpace: 'nowrap'}}>
                    <span style={{color: C.goldHi}}><Num t={t} a={kw('119', '50歳', false) - 0.2} to={50} /></span>歳前後
                  </div>
                  <Tag x={560} y={110} o={K('119', '出会い系', 0.3, 0.4)} text="出会い系の記録" color={C.gold} size={44} w={420} />
                  <Tag x={1440} y={620} o={P('120', 0.6, 0.4)} text="全員ではない" color={ASH} size={46} w={380} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 122〜124：何が中身を育て、何が固めるのか → 女が狂ったようにハマるイケおじの5つの共通点（分かれ道マップは外のレイヤー） ===== */}
          <Shot t={t} w={[S('122') - 0.3, S('c2') + 0.1]} enter="blur" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a2 = P('122', 0, 0.4) * (1 - P('123', 0, 0.4));
              const sp = K('122', '育てて', 0.3, 0.8), stn = K('122', '固めて', 0.3, 0.8);
              const b2 = P('123', 0, 0.5);
              return (
                <>
                  <div style={{opacity: a2}}>
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      <Glow cx={600} cy={640} rx={(200) * 1.35} ry={(300) * 1.35} col={WARM} o={0.12 + 0.15 * sp} />
                      <Fig t={t} x={600} y={880} s={2.5} color={mixh(MAN, IKE, sp)} ph={0.3} />
                      <path d="M730,880 L790,880 L780,830 L740,830 Z" fill="#5a3a22" stroke={C.gold} strokeWidth={2} opacity={sp} />
                      <Sprout x={760} y={832} p={sp} t={t} s={1.9} />
                      <Fig t={t * (1 - 0.5 * stn)} x={1320} y={880} s={2.5} color={mixh(MAN, ASH2, stn)} droop={0.6 * stn} ph={1.3} />
                      <g opacity={stn}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={kakuPath(26 + (i % 3) * 8, 6, 0.25, i + 2, 0)} transform={`translate(${1290 + (i % 3) * 34},${560 + i * 50})`} fill="#4a4e5e" stroke="#9aa0b0" strokeWidth={2} />)}</g>
                      <text x={960} y={640} textAnchor="middle" fontFamily={SERIF} fontSize={200} fill={C.goldHi} opacity={0.5 + 0.3 * Math.sin(t * 4)}>？</text>
                    </svg>
                    <Tag x={600} y={180} o={sp} text="内面を育てる" color={WARM} size={48} w={420} fg={C.goldHi} />
                    <Tag x={1320} y={180} o={stn} text="固めてしまう" color={ASH} size={48} w={420} />
                  </div>
                  <div style={{opacity: b2}}>
                    <Bleed bg={`radial-gradient(ellipse 55% 55% at 50% 60%, rgba(255,150,90,${0.22 + 0.06 * Math.sin(t * 3)}) 0%, transparent 70%)`} />
                    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                      {[150, 340, 1580, 1770].map((x, i) => <Fig key={x} t={t} x={x} y={980} s={2.1} color={WOMAN} female dir={i < 2 ? 1 : -1} lean={-0.3} ph={i * 1.7} />)}
                      {Array.from({length: 10}, (_, i) => {
                        const q = ((t * 0.35 + i * 0.1) % 1);
                        return <Heart key={i} x={(i % 2 ? 1680 : 240) + Math.sin(t * 2 + i) * 50} y={620 - q * 420} s={0.5 + (i % 3) * 0.15} o={(1 - q) * 0.85} />;
                      })}
                    </svg>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 第2章 分かれ道① ===== */}
          <ChapterCard t={t} a={S('c2')} b={E('c2') + 0.2} no="第2章　分かれ道①" num="02" title={['昔モテなかった男ほど、', 'ズルいくらいイケおじになる']} size={72} color={WARM} />

          {/* ===== 201〜204：経験の受け取り方。同じ失敗で2つに分かれる（自分のせい→優しく／あいつが悪い・時代が悪い→頑固に） ===== */}
          <Shot t={t} w={win('201', '204', 0.3, 0.4)} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const fail = K('202', '失敗', 0.2, 0.3), split = K('202', '2つ', 0.3, 0.7);
              const l1 = P('203', 0.1, 0.4), kind = K('203', '優しく', 0.4, 0.6);
              const r1 = P('204', 0.1, 0.4), hard = K('204', '頑固', 0.8, 1.0);
              const xl = 960 - 360 * split, xr = 960 + 300 * split;
              const bolt = fail * (1 - split);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 30% 50% at 30% 60%, rgba(255,190,120,${0.18 * kind}) 0%, transparent 70%), radial-gradient(ellipse 30% 50% at 68% 60%, rgba(125,132,153,${0.18 * hard}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <g opacity={bolt}>
                      <path d="M980,250 L930,360 L990,370 L920,500" fill="none" stroke={C.crimsonHi} strokeWidth={10} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${C.crimsonHi})`}} />
                    </g>
                    <ellipse cx={xl} cy={900} rx={150} ry={22} fill="rgba(0,0,0,0.4)" />
                    {split > 0.02 && <ellipse cx={xr} cy={900} rx={150} ry={22} fill="rgba(0,0,0,0.4)" />}
                    <Fig t={t} x={xl} y={900} s={2.5} color={mixh(MAN, IKE, kind)} dir={kind > 0.3 ? -1 : 1} reach={0.6 * kind} lean={0.15 * kind} ph={0.3} />
                    {split > 0.02 && (
                      <g transform={`translate(${Math.sin(t * 40) * 2 * hard},0)`}>
                        <Fig t={t} x={xr} y={900} s={2.5} color={mixh(MAN, ASH2, hard)} lean={-0.2 * hard} ph={1.1} o={split} />
                        {hard > 0 && [0, 1, 2, 3, 4, 5].map((i) => {
                          const an = -2.6 + i * 0.42;
                          return <line key={i} x1={xr + Math.cos(an) * 150} y1={560 + Math.sin(an) * 120} x2={xr + Math.cos(an) * (190 + 10 * Math.sin(t * 9 + i))} y2={560 + Math.sin(an) * (160 + 10 * Math.sin(t * 9 + i))} stroke={NG} strokeWidth={6} strokeLinecap="round" opacity={hard} />;
                        })}
                      </g>
                    )}
                    <Fig t={t} x={300} y={910} s={1.9} color={PERSON} ph={2.2} o={kind} />
                    {kind > 0 && <Heart x={420} y={520} s={0.8} color={WARM2} o={kind * (0.6 + 0.4 * Math.sin(t * 3))} />}
                  </svg>
                  <Tag x={960} y={110} o={P('201', 0.2, 0.4) * (1 - split)} text="経験の受け取り方" color={C.goldHi} size={60} w={620} fg={C.goldHi} />
                  <Tag x={960} y={230} o={bolt} text="失敗" color={C.crimsonHi} size={56} w={220} />
                  <Say x={600} y={240} p={l1} lines={['「自分のせい」']} size={44} think gold />
                  <Tag x={560} y={110} o={kind} text="人に優しくなれる" color={WARM} size={44} w={460} fg={C.goldHi} />
                  <Say x={1260} y={210} p={r1} lines={['「あいつが悪い」', '「時代が悪い」']} size={40} />
                  <Tag x={1260} y={90} o={hard} text="どんどん頑固に" color={ASH} size={44} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 205〜206：角が取れていく／角が増えていく（図形のモーフィング） ===== */}
          <Shot t={t} w={win('205', '206', 0.3, 0.4)} enter="whipL" exit="blur" cam={[1.0, 1.05]}>
            {(() => {
              const lp = ramp(t, S('205'), E('205') + 0.4), rp = ramp(t, S('206'), E('206') + 0.4);
              const lo = P('205', -0.2, 0.4), ro = P('206', -0.2, 0.4) * 0.6 + 0.4 * lo;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {Array.from({length: 10}, (_, i) => {
                      const q = ((t * 0.7 + i * 0.1) % 1), side = i % 2;
                      return <circle key={i} cx={(side ? 1280 : 600) + ((i * 37) % 120) - 60} cy={60 + q * 300} r={7} fill={C.goldHi} opacity={(1 - q) * 0.8} />;
                    })}
                    <g opacity={lo}>
                      <Kaku t={t} x={600} y={480} r={200} n={lp < 1 ? 18 : 48} amp={0.3 * (1 - lp)} col={mixh('#cfd8ea', WARM, lp)} seed={2} glow={lp}>
                        <Fig t={t} x={0} y={130} s={1.15} color={mixh(MAN, IKE, lp)} ph={0.3} />
                      </Kaku>
                    </g>
                    <g opacity={ro}>
                      <Kaku t={t} x={1280} y={480} r={180} n={30} amp={0.12 + 0.34 * rp} col={mixh('#cfd8ea', ASH, 0.3 + 0.7 * rp)} seed={5}>
                        <Fig t={t} x={0} y={120} s={1.05} color={mixh(MAN, ASH2, rp)} droop={0.6 * rp} ph={1.3} />
                      </Kaku>
                    </g>
                  </svg>
                  <Tag x={960} y={90} o={lo} text="経験を重ねるほど" color={C.gold} size={48} w={480} />
                  <Tag x={600} y={760} o={P('205', 0.5, 0.4)} text="角が取れていく" color={WARM} size={52} w={440} fg={C.goldHi} />
                  <Tag x={1280} y={760} o={P('206', 0.5, 0.4)} text="角が増えていく" color={ASH} size={52} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 207：この分かれ道では、若い頃にモテなかった男のほうが有利 ===== */}
          <Shot t={t} w={win('207', '207', 0.3, 0.35)} enter="blur" exit="whipR" cam={[1.0, 1.05]}>
            {(() => {
              const yu = K('207', '有利', 0.3, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Glow cx={1240} cy={640} rx={(200) * 1.35} ry={(300) * 1.35} col={WARM} o={0.25 * yu} />
                    <Fig t={t} x={620} y={900} s={2.5} color="#dfe8ff" ph={0.3} />
                    <Fig t={t} x={1240} y={900} s={2.5} color={mixh(MAN, IKE, yu)} ph={1.3} lean={-0.1 * yu} />
                    {[0, 1, 2].map((i) => <Spark key={i} x={560 + i * 60} y={360 + (i % 2) * 40} s={0.8} o={0.5 + 0.5 * Math.sin(t * 4 + i)} />)}
                  </svg>
                  <Tag x={620} y={250} o={P('207', 0.3, 0.4)} text="若い頃にモテた男" color="#cfe0ff" size={44} w={440} />
                  <Tag x={1240} y={250} o={P('207', 0.6, 0.4)} text="モテなかった男" color={WARM} size={44} w={400} fg={C.goldHi} />
                  <Stamp x={1240} y={170} p={yu} text="有利" color={C.key} size={70} rot={-6} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 208〜210：昔モテた男（若い頃の回想・セピア）→ 顔と勢いで何とかなった → 人に合わせる練習をしないまま40代へ ===== */}
          <Shot t={t} w={win('208', '210', 0.35, 0.35)} enter="whipR" exit="blur" cam={[1.06, 1.0, -20, 20]}>
            {(() => {
              const sep = 1 - P('210', 0, 0.8);
              const come = P('208', 0.4, 1.6);
              const tg = [K('209', '話を聞かなくても', 0.2, 0.4), K('209', '気をつかわなくても', 0.2, 0.4)];
              const badge = K('209', '顔と勢い', 0.2, 0.4);
              const box = P('210', 0.3, 0.4), age = K('210', '40代', 0.4, 0.4);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 70% 70% at 50% 45%, rgba(200,150,90,${0.25 * sep}) 0%, rgba(40,28,16,${0.35 * sep}) 80%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ellipse cx={800} cy={900} rx={180} ry={24} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={800} y={900} s={2.5} color={mixh(SEPIA, MAN, 1 - sep)} lean={-0.2 * sep} ph={0.2} />
                    {[0, 1, 2].map((i) => <Fig key={i} t={t} x={1600 - (560 - i * 150) * come} y={905} s={2.15} color={mixh('#f0d0c0', WOMAN, 1 - sep)} female dir={-1} walk={come < 1 ? 1 : 0} ph={i * 1.3} o={sep} />)}
                    {sep > 0 && come > 0.6 && Array.from({length: 5}, (_, i) => { const q = ((t * 0.5 + i * 0.2) % 1); return <Heart key={i} x={1000 + i * 90} y={560 - q * 200} s={0.55} o={(1 - q) * sep} />; })}
                  </svg>
                  <Tag x={330} y={90} o={P('208', 0, 0.4) * sep} text="若い頃" color={SEPIA} size={44} w={260} />
                  {['話を聞かなくても', '気をつかわなくても'].map((s, i) => <Tag key={s} x={380} y={260 + i * 120} o={tg[i] * sep} text={s} color={SEPIA} size={40} w={460} />)}
                  <div style={{position: 'absolute', left: 800 - 170, top: 200, width: 340, textAlign: 'center', opacity: badge * sep, transform: `scale(${0.8 + 0.2 * out3(badge)})`}}>
                    <span style={{display: 'inline-block', padding: '12px 34px', borderRadius: 50, border: `4px solid ${C.goldHi}`, fontFamily: SERIF, fontSize: 56, color: C.goldHi, letterSpacing: 4, boxShadow: `0 0 30px ${C.gold}`}}>顔と勢い</span>
                  </div>
                  <div style={{position: 'absolute', left: 980, top: 240, opacity: box, display: 'flex', alignItems: 'center', gap: 22, padding: '22px 34px', borderRadius: 14, border: `2px solid ${ASH}`, background: 'rgba(8,10,20,0.7)'}}>
                    <svg width={56} height={56}><rect x={4} y={4} width={48} height={48} rx={8} fill="none" stroke="#fff" strokeWidth={4} /></svg>
                    <span style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, whiteSpace: 'nowrap'}}>人に合わせる練習</span>
                  </div>
                  <div style={{position: 'absolute', left: 980, top: 400, width: 470, opacity: age}}>
                    <CountUp t={t} a={kw('210', '40代', false) - 0.3} to={40} unit="代" size={150} dur={0.8} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 211〜212：顔と勢いが衰えた瞬間、手元に何も残っていない → 昔モテていたのに今くたびれて見える ===== */}
          <Shot t={t} w={win('211', '212', 0.3, 0.4)} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const fall = ramp(t, fallAt - 0.1, fallAt + 1.6);
              const tired = P('212', 0, 1.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ellipse cx={960} cy={910} rx={200} ry={26} fill="rgba(0,0,0,0.45)" />
                    <Fig t={t * (1 - 0.4 * tired)} x={960} y={910} s={2.7} color={mixh(MAN, ASH, cl(fall + tired))} droop={1.1 * tired} lean={0.5 * tired} reach={0.5 * (1 - fall)} ph={0.2} />
                  </svg>
                  <Badge x={760} y={340} text="顔" fall={fall} t={t} />
                  <Badge x={1160} y={340} text="勢い" fall={fall} t={t} ph={1} />
                  <Tag x={960} y={120} o={P('212', 0.2, 0.4)} text="昔モテていたのに" color={ASH} size={48} w={480} />
                  <Tag x={960} y={240} o={P('212', 0.9, 0.4)} text="今くたびれて見える" color={ASH} size={48} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 213〜217：モテなかった男は、相手が何を嫌がるかを考え、話を聞き、顔色を見て、やり方を変えてきた（金の積み重ね） ===== */}
          <Shot t={t} w={win('213', '217', 0.3, 0.4)} enter="whipL" exit="blur" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const at = [kw('214', '何を嫌がるか'), kw('215', '話を聞いて'), kw('215', '顔色を見て'), kw('215', 'やり方を変えて'), kw('216', 'フラれる'), kw('216', '考えてきた')];
              const lis = P('215', 0, 0.5) * (1 - P('216', 0, 0.4));
              const away = P('216', 0.1, 1.2);
              const smooth = ramp(t, S('217'), E('217') + 0.3);
              const warmth = ramp(t, S('213'), E('217'));
              const chips: [string, number][] = [['話を聞く', at[1]], ['顔色を見る', at[2]], ['やり方を変える', at[3]]];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ellipse cx={560} cy={900} rx={170} ry={24} fill="rgba(0,0,0,0.4)" />
                    <Fig t={t} x={560} y={900} s={2.4} color={mixh(MAN, IKE, warmth * 0.7)} lean={0.25 * lis} ph={0.3} />
                    <Fig t={t} x={980 + 160 * away} y={905} s={2.2} color={WOMAN} female dir={away > 0.15 ? 1 : -1} walk={away > 0 && away < 1 ? 1 : 0} ph={2} o={1 - away} />
                    {lis > 0 && <path d="M600,560 L940,560" stroke={WARM} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-t * 40} opacity={lis} />}
                    {at.map((a, i) => {
                      const p = ramp(t, a - 0.2, a + 0.2);
                      const x = 1180 + i * 80, y = 900 - i * 44;
                      return p > 0 ? <rect key={i} x={x} y={y - 44 - (1 - out3(p)) * 160} width={80} height={44} rx={4} fill={C.goldHi} stroke="#8a6a2a" strokeWidth={2} opacity={p} style={{filter: `drop-shadow(0 0 ${8 + 10 * smooth}px ${C.gold})`}} /> : null;
                    })}
                    <g opacity={P('217', 0, 0.5)}>
                      <Kaku t={t} x={1480} y={420} r={80} n={smooth < 1 ? 14 : 40} amp={0.32 * (1 - smooth)} col={mixh('#cfd8ea', WARM, smooth)} seed={4} glow={smooth} />
                    </g>
                  </svg>
                  <Tag x={760} y={100} o={P('213', 0.2, 0.4) * (1 - P('214', 0, 0.3))} text="若い頃にモテなかった男は" color={WARM} size={46} w={620} fg={C.goldHi} />
                  <Say x={600} y={200} p={P('214', 0.1, 0.4) * (1 - P('215', 0, 0.3))} lines={['相手が何を嫌がるか']} size={44} think />
                  {chips.map(([s, a], i) => <Tag key={s} x={330 + i * 400} y={170} o={ramp(t, a - 0.5, a - 0.1) * (1 - P('216', 0, 0.3))} text={s} color={WARM} size={40} w={360} fg={C.goldHi} />)}
                  <Say x={580} y={190} p={P('216', 0.3, 0.4) * (1 - P('217', 0, 0.3))} lines={['自分の何が', 'まずかったのか']} size={40} think />
                  <Tag x={820} y={150} o={P('217', 0.1, 0.4)} text="角を1つずつ取っていく" color={WARM} size={46} w={560} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 218：20年かけて磨いた気づかい（宝石）＝若い男には絶対に真似できない武器 ===== */}
          <Shot t={t} w={win('218', '218', 0.3, 0.45)} enter="blur" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const gp = P('218', 0.3, 0.9), shine = ramp(t, S('218') + 0.8, S('218') + 2.2);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: SERIF, fontSize: 96, color: C.ink, letterSpacing: 4, whiteSpace: 'nowrap', opacity: P('218', 0, 0.4)}}>
                    <span style={{color: C.goldHi}}><Num t={t} a={S('218')} to={20} /></span>年かけて磨いた
                  </div>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <Gem t={t} x={960} y={520} r={150} p={gp} shine={shine} />
                  </svg>
                  <Tag x={960} y={730} o={P('218', 1.0, 0.4)} text="気づかい" color={C.goldHi} size={60} w={340} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 219〜220：若い頃の顔は年とともに落ちる／人に合わせる力は年とともに上がる（交差する2本の線） ===== */}
          <Shot t={t} w={win('219', '220', 0.3, 0.35)} enter="whipL" exit="blur" cam={[1.0, 1.04]}>
            {(() => {
              const a = P('219', 0.1, 1.8), b = P('220', 0.1, 1.8);
              const down = 'M300,330 C700,360 1100,560 1500,740', up = 'M300,740 C700,720 1100,520 1500,380';
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <line x1={260} y1={800} x2={1600} y2={800} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    <text x={1600} y={850} textAnchor="end" fontFamily={SANS} fontSize={30} fill={C.dim}>年とともに →</text>
                    <path d={down} fill="none" stroke="#b8bdcc" strokeWidth={10} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - a)} />
                    <path d={up} fill="none" stroke={C.goldHi} strokeWidth={12} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - b)} style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
                    {a > 0.98 && <path d="M1480,712 L1510,750 L1462,752 Z" fill="#b8bdcc" />}
                    {b > 0.98 && <circle cx={1500} cy={380} r={16 + 5 * Math.sin(t * 6)} fill={C.goldHi} />}
                    {b > 0.5 && <circle cx={1050} cy={550} r={30 + 50 * ((t * 0.8) % 1)} fill="none" stroke={WARM} strokeWidth={3} opacity={1 - ((t * 0.8) % 1)} />}
                  </svg>
                  <Tag x={480} y={220} o={a} text="若い頃の顔" color="#b8bdcc" size={46} w={360} />
                  <Tag x={1330} y={540} o={b} text="人に合わせる力" color={C.goldHi} size={46} w={420} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 221：10年後ミラー（第2章 k=0.35）→ 昔モテなかった男ほど、ズルいくらいイケおじになる ===== */}
          <Shot t={t} w={win('221', '221', 0.3, 0.4)} enter="blur" exit="fade" cam={[1.0, 1.06]}>
            <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
              <MirrorPair t={t} k={0.2 + 0.15 * P('221', 0, 1.2)} x={960} y={860} s={1.8} walk={0.7} />
            </svg>
          </Shot>

          {/* ===== 222〜223：ただし条件がある。「女はわかってない」で片付けた男は何も積み上がっていない ===== */}
          <Shot t={t} w={win('222', '223', 0.3, 0.4)} enter="fade" exit="blur" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const cr = K('223', '何も積み上がって', 0.3, 1.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <ellipse cx={760} cy={900} rx={180} ry={24} fill="rgba(0,0,0,0.45)" />
                    <Fig t={t} x={760} y={900} s={2.5} color={mixh(MAN, ASH2, P('223', 0, 1.5))} lean={-0.25} ph={0.6} />
                    {[0, 1, 2, 3, 4].map((i) => {
                      const x = 1100 + i * 80, y = 900 - i * 44;
                      const f = cl(cr * 1.6 - i * 0.15);
                      return <rect key={i} x={x} y={y - 44 + f * f * 500} width={80} height={44} rx={4} fill={f > 0 ? '#3a3c4c' : 'none'} stroke={f > 0 ? '#6d7387' : 'rgba(255,245,230,0.35)'} strokeWidth={2} strokeDasharray={f > 0 ? undefined : '8 6'}
                        transform={`rotate(${f * (i % 2 ? 30 : -24)},${x + 40},${y - 22})`} opacity={f > 0 ? 1 - f * 0.8 : P('223', 0.3, 0.4)} />;
                    })}
                  </svg>
                  <Stamp x={960} y={240} p={P('222', 0.1, 0.35) * (1 - P('223', 0, 0.3))} text="ただし、条件がある" color={C.goldHi} size={64} rot={-4} />
                  <Say x={760} y={200} p={P('223', 0.2, 0.4)} lines={['「女はわかってない」']} size={44} />
                  <Tag x={1240} y={340} o={cr} text="何も積み上がっていない" color={ASH} size={42} w={540} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 224〜225：経験の数ではなく、経験からどう変わったか → 人生後半の差（10年後ミラー k=0.35） ===== */}
          <Shot t={t} w={[S('224') - 0.3, duration + 1]} enter="blur" exit="fade" cam={[1.0, 1.06]}>
            {(() => {
              const g = P('225', 0, 0.8);
              return (
                <>
                  <Bleed bg={`radial-gradient(ellipse 30% 50% at 38% 60%, rgba(255,190,120,${0.1 + 0.15 * g}) 0%, transparent 70%)`} />
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    <MirrorPair t={t} k={0.35} x={960} y={860} s={1.8} walk={0.7} />
                  </svg>
                  <Tag x={960} y={110} o={P('225', 0.2, 0.4)} text="人生後半の差" color={C.goldHi} size={58} w={460} fg={C.goldHi} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 章カード c2：1本の光の線が2本に分かれる（分岐のチャイムと同時） */}
        <SplitLine t={t} a={S('c2')} b={E('c2') + 0.2} y={820} />

        {/* 123：女が狂ったようにハマるイケおじの5つの共通点（サムネ③の回収。分かれ道マップは全部「？」） */}
        {(() => {
          const o = fadeWin(t, S('123') - 0.15, S('124') + 0.7, 0.35) * (1 - 0.9 * dim);
          if (o <= 0) return null;
          const w1 = ramp(t, S('123'), kw('123', 'ハマる'));
          const p2 = ramp(t, kw('123', 'イケおじ', false) - 0.2, kw('123', 'イケおじ', false) + 0.3);
          return (
            <AbsoluteFill style={{opacity: o}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center'}}>
                <span style={{display: 'inline-block', fontFamily: SERIF, fontSize: 120, letterSpacing: 8, whiteSpace: 'nowrap', clipPath: `inset(0 ${100 - w1 * 100}% 0 0)`,
                  background: `linear-gradient(100deg, ${C.goldHi} 0%, ${C.key} 55%, ${C.crimsonHi} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 30px rgba(255,110,60,0.6))'}}>
                  女が狂ったようにハマる
                </span>
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: C.ink, letterSpacing: 5, whiteSpace: 'nowrap', opacity: p2 * (1 - mv)}}>
                イケおじには<span style={{color: C.goldHi, fontSize: 110, margin: '0 6px'}}><Num t={t} a={k5 - 0.2} to={5} dur={0.6} /></span>つの共通点
              </div>
            </AbsoluteFill>
          );
        })()}

        {/* 分かれ道マップ（015 の新しい工夫）：123 で大きく → 124 で右上へ → 第2章の間ずっと */}
        <ForkMap t={t} o={mapO} cur={mapCur} shown={mapShown} x={mapX} y={mapY} s={mapS} />

        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.3, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) =>
          x.kind === 'slam' ? <Slam key={i} t={t} a={x.a} b={x.b} rows={x.rows!} mode={x.mode} size={x.rows === SL_221 ? 104 : 112} y={330} />
          : x.kind === 'rogai' ? <RogaiTelop key={i} t={t} a={x.a} b={x.b} />
          : x.kind === 'two' ? (
            <React.Fragment key={i}>
              <Telop t={t} a={x.a} b={x.b} parts={[[x.r1!, false]]} size={84} y={330} />
              <Telop t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size} y={460} />
            </React.Fragment>
          ) : <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts!} size={x.size ?? 104} y={420} />,
        )}

        <Subs t={t} subs={subs} telops={[...TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin), {a: S('123') - 0.1, b: E('123') + 0.1, text: '女が狂ったようにハマるイケおじには5つの共通点'}]} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu15A: React.FC<Body15AProps> = (p) => {
  useFonts();
  return <Body15A {...p} />;
};
