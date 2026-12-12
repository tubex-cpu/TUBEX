// 恋と欲の化学 rikutsu-006「その脈ありサイン、男だけが読み違えている」前半（冒頭・タイトル・第1章・第2章）。
// 社長 2026-12-06「動画制作をお願いします。動画のアニメーションは毎回同じで見ている人が単調と感じないように最高のエンタメ作品に仕上げて」→ 台本 v4（社長の書き直し）4〜80行。
// 場面ごとに絵の発想・入り方（横に流す・寄る・円で開く・落ちる・めくる）・カメラ（寄り・引き・横移動）を変え、同じ型を続けない。
// 文ごとの時間は episodes/rikutsu-006-misread-signals/video/partA_timeline.json。絵はすべて SVG/HTML の自作。数字は台本にあるものだけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, cl, ramp, fadeWin, rng, useFonts, LabBackground, RecordCard, Telop, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body6AProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const MAN = '#cfd8ea', WOMAN = '#f3c9c2', COLD = '#7fd8ff';

// ---------- 場面の入り方・出方とカメラ ----------
type Enter = 'fade' | 'whipL' | 'whipR' | 'zoom' | 'punch' | 'drop' | 'rise' | 'iris' | 'flip' | 'blur';
type Exit = 'fade' | 'whipL' | 'whipR' | 'zoomOut' | 'drop' | 'blur' | 'shrink' | 'iris' | 'punch' | 'flip' | 'zoom';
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
      <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 小さな部品 ----------
/** 全身の人（呼吸・首・まばたき。walk で歩く） */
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
const Heart: React.FC<{x: number; y: number; s?: number; color?: string; o?: number}> = ({x, y, s = 1, color = C.crimsonHi, o = 1}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
);
const Tag: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number; w?: number; strike?: number}> = ({x, y, o, text, color = C.gold, size = 34, w = 600, strike = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: size, color: C.ink, letterSpacing: 3, padding: '10px 26px', border: `1.5px solid ${color}`, borderRadius: 6, background: 'rgba(8,10,20,0.75)', whiteSpace: 'nowrap'}}>
        {text}
        {strike > 0 && <span style={{position: 'absolute', left: 14, top: '52%', height: 5, width: `calc(${strike * 100}% - 28px)`, background: C.crimsonHi, boxShadow: `0 0 12px ${C.crimsonHi}`}} />}
      </span>
    </div>
  );
/** はんこ（斜めに押される） */
const Stamp: React.FC<{x: number; y: number; p: number; text: string; color?: string; size?: number; rot?: number}> = ({x, y, p, text, color = C.crimsonHi, size = 64, rot = -12}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1 + 1.6 * (1 - p)})`, opacity: cl(p * 1.6), fontFamily: SERIF, fontSize: size, color, letterSpacing: 6,
      border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px', whiteSpace: 'nowrap', textShadow: `0 0 16px ${color}`, boxShadow: `0 0 26px ${color}55`}}>{text}</div>
  );
/** スマホ */
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 460, h = 820, o = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '5px solid rgba(255,245,230,0.8)', background: 'linear-gradient(170deg, #1a2140, #080a14)',
    boxShadow: '0 0 70px rgba(140,170,255,0.3)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w / 2 - 50, top: 16, width: 100, height: 12, borderRadius: 6, background: 'rgba(255,245,230,0.4)'}} />
    {children}
  </div>
);
/** 夜の窓（街の灯り） */
const NightWindow: React.FC<{t: number; x: number; y: number; w: number; h: number}> = ({t, x, y, w, h}) => {
  const lights = useMemo(() => {
    const r = rng(19);
    return Array.from({length: 70}, () => ({x: r() * w, y: h * 0.35 + r() * h * 0.6, s: 2 + r() * 4, ph: r() * 6}));
  }, [w, h]);
  const bld = useMemo(() => {
    const r = rng(23);
    return Array.from({length: 9}, (_, i) => ({x: (i / 9) * w, bw: w / 9 + 6, bh: h * (0.3 + r() * 0.5)}));
  }, [w, h]);
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height={h} fill="#0a1430" />
      {bld.map((b, i) => <rect key={i} x={b.x} y={h - b.bh} width={b.bw} height={b.bh} fill="#060a1a" />)}
      {lights.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.s} height={l.s} fill={i % 3 ? C.goldHi : '#9fc6ff'} opacity={0.35 + 0.35 * Math.sin(t * 1.5 + l.ph)} />)}
      <rect width={w} height={h} fill="none" stroke="rgba(200,210,235,0.35)" strokeWidth={8} />
      <line x1={w / 2} y1={0} x2={w / 2} y2={h} stroke="rgba(200,210,235,0.35)" strokeWidth={6} />
    </g>
  );
};
/** 横顔（頭の中） */
const HEAD = 'M-150,250 L-150,160 Q-230,100 -220,-20 Q-205,-200 -20,-230 Q170,-245 215,-80 Q230,-20 250,40 Q262,62 236,70 L222,74 Q232,110 214,128 Q226,150 204,170 Q186,212 120,206 L96,250 Z';
/** 心電図のような「脈」の線 */
const pulsePath = (w: number, beats: number[], amp = 120) => {
  let d = 'M0,0';
  let x = 0;
  for (const bx of beats) {
    d += ` L${bx - 40},0 L${bx - 25},${-amp * 0.15} L${bx - 12},0 L${bx},${-amp} L${bx + 14},${amp * 0.55} L${bx + 28},0`;
    x = bx + 28;
  }
  return d + ` L${Math.max(x, w)},0`;
};

// ---------- 章の扉（脈打つ線が走る） ----------
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string; size?: number}> = ({t, a, b, no, title, size = 72}) => {
  const o = fadeWin(t, a, b, 0.45);
  if (o <= 0) return null;
  const run = ramp(t, a, a + 1.6), p1 = ramp(t, a + 0.3, a + 0.9), p2 = ramp(t, a + 0.7, a + 1.4);
  const d = pulsePath(1920, [560, 1360], 90);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g transform="translate(0,770)">
          <path d={d} fill="none" stroke={C.crimsonHi} strokeWidth={4} strokeDasharray={`${run * 2600} 4000`} opacity={0.75} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
        </g>
      </svg>
      <div style={{textAlign: 'center', marginTop: -90}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        <div style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 4, marginTop: 30, opacity: p2, transform: `translateY(${(1 - p2) * 24}px)`, textShadow: '0 0 30px rgba(255,190,120,0.3)', whiteSpace: 'nowrap'}}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 本体 ----------
export const Body6A: React.FC<Body6AProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const cnt = (n: number, t0: number, d = 1.4) => Math.round(ramp(t, t0, t0 + d) * n);
  const fmt = (n: number) => n.toLocaleString('en-US');
  const pop = (t0: number, d = 0.45) => ramp(t, t0, t0 + d);

  // ---- 強調テロップ（表示中は背景を暗くぼかす。字幕はテロップ優先で消える） ----
  type TT = {a: number; b: number; parts: [string, boolean][]; size?: number; y?: number; text: string};
  const TEL: TT[] = [
    {a: S('o12') + 0.2, b: E('o12') + 0.7, size: 96, parts: [['脈ありサインの', false], ['9割', true], ['は、当てにならない', false]], text: '脈ありサインの9割は、当てにならない'},
    {a: S('o15') - 0.1, b: E('o15') + 0.5, parts: [['男性は、はるかに', false], ['勘違いしやすい', true]], text: '男性は、はるかに勘違いしやすい'},
    {a: S('o17') + 2.6, b: E('o17') + 0.5, size: 100, parts: [['愛想笑い', false], [' → ', false], ['好意', true], ['　自動変換', false]], text: '愛想笑い→好意 自動変換'},
    {a: S('a06') + 1.8, b: E('a06') + 0.5, size: 128, parts: [['エラー管理理論', true]], text: 'エラー管理理論'},
    {a: S('a14') + 2.8, b: E('a14') + 0.5, size: 92, parts: [['2人の頭の中は、最初から', false], ['正反対', true]], text: '2人の頭の中は、最初から正反対'},
    {a: S('a19') + 1.8, b: E('a19') + 0.5, size: 92, parts: [['ある1つの要素で、男女の差が', false], ['消えた', true]], text: 'ある1つの要素で、男女の差が消えた'},
    {a: S('a20') + 0.7, b: E('a20') + 0.8, size: 170, parts: [['投影', true]], text: '投影'},
    {a: S('a29') - 0.1, b: E('a29') + 0.7, size: 96, parts: [['「', false], ['好かれていたい', true], ['」という気持ち', false]], text: '好かれていたいという気持ち'},
    {a: S('b03') + 3.8, b: E('b03') + 0.5, size: 120, parts: [['3段階の', false], ['減点', true]], text: '3段階の減点'},
    {a: S('b13') - 0.1, b: E('b13') + 0.6, parts: [['温度差の正体は、', false], ['自己防衛', true]], text: '温度差の正体は、自己防衛'},
    {a: S('b18') - 0.1, b: E('b18') + 0.5, parts: [['女性にとって、一番の', false], ['嫌悪感', true]], text: '女性にとって、一番の嫌悪感'},
    {a: S('b19') + 2.6, b: E('b19') + 0.5, size: 92, parts: [['「', false], ['断れない立場', true], ['」での勘違いは致命的', false]], text: '断れない立場での勘違いは致命的'},
    {a: S('b23') + 1.4, b: E('b23') + 0.8, parts: [['失うもののほうが、', false], ['圧倒的に大きい', true]], text: '失うもののほうが、圧倒的に大きい'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // ---- 見せ場の衝撃（白い光と揺れ） ----
  const BEATS = [S('o12') + 0.2, S('o17') + 1.6, S('a16') + 1.2, S('a20') + 0.7, S('b04') + 1.5, E('b21') - 1.4];
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 7) : 0)));
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 6) : 0), 0);
  const shx = Math.sin(t * 90) * 14 * shake, shy = Math.cos(t * 77) * 10 * shake;

  const tA = S('title') - 0.2, tB = E('title');
  const endFade = 1 - ramp(t, duration - 2.2, duration - 0.3);
  const dots199 = useMemo(() => {
    const r = rng(199);
    return Array.from({length: 199}, (_, i) => ({x: 260 + (i % 20) * 34 + (r() - 0.5) * 6, y: 260 + Math.floor(i / 20) * 46 + (r() - 0.5) * 6, f: i >= 96, ph: r() * 6}));
  }, []);
  const ppl1226 = useMemo(() => {
    const r = rng(1226);
    return Array.from({length: 120}, () => ({a: r() * Math.PI * 2, d: 0.2 + r() * 0.8, f: r() < 0.52, ph: r() * 6}));
  }, []);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 300} warm={0.45 + 0.25 * Math.sin(t * 0.05)} />

          {/* ===== 冒頭1：夜9時のオフィス（ゆっくり寄る） ===== */}
          <Shot t={t} w={[0, E('o02') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.16, 0, -120, 0, -30]}>
            <svg width={1920} height={1080}>
              <NightWindow t={t} x={160} y={110} w={1600} h={470} />
              {/* 時計 21:00 */}
              <g transform="translate(1660,190)">
                <circle r={62} fill="#0c1124" stroke={C.gold} strokeWidth={5} />
                <line x1={0} y1={0} x2={0} y2={-44} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
                <line x1={0} y1={0} x2={-34} y2={0} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
                <line x1={0} y1={0} x2={Math.sin(t * 1.0) * 50} y2={-Math.cos(t * 1.0) * 50} stroke={C.crimsonHi} strokeWidth={2} />
              </g>
              {/* 机とモニター */}
              <rect x={260} y={700} width={1400} height={30} rx={6} fill="#2a2f48" />
              <rect x={300} y={730} width={24} height={200} fill="#1c2036" /><rect x={1596} y={730} width={24} height={200} fill="#1c2036" />
              <rect x={760} y={520} width={400} height={240} rx={10} fill="#0f1530" stroke="#5e6a94" strokeWidth={4} />
              <rect x={780} y={540} width={360} height={200} fill={`rgba(120,160,255,${0.25 + 0.05 * Math.sin(t * 3)})`} />
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={800} y={560 + i * 34} width={120 + ((i * 70) % 200)} height={12} rx={6} fill="rgba(240,240,255,0.5)" />)}
              <Fig t={t} x={620} y={880} s={2.05} color={MAN} />
              <Fig t={t} x={1320} y={880} s={1.9} color={WOMAN} female dir={-1} ph={1.3} lean={ramp(t, S('o02') + 1.0, S('o02') + 2.0)} />
              {/* 卓上ライト */}
              <ellipse cx={960} cy={700} rx={520} ry={40} fill="rgba(255,210,140,0.12)" />
            </svg>
            <Tag x={420} y={150} o={fadeWin(t, 0.6, E('o01') + 0.3)} text="21:00" color={C.gold} size={40} w={260} />
          </Shot>

          {/* ===== 冒頭2：彼女の笑顔（手前の男はぼけ、奥の彼女に焦点） ===== */}
          <Shot t={t} w={win('o03', 'o03', 0.3, 0.4)} enter="whipL" exit="zoomOut" cam={[1.05, 1.12]}>
            <AbsoluteFill style={{filter: `blur(${(1 - ramp(t, S('o03'), S('o03') + 0.9)) * 10}px)`}}>
              <svg width={1920} height={1080}>
                <g transform="translate(1080,560)">
                  <circle r={300} fill="rgba(255,200,170,0.07)" />
                  <circle cx={0} cy={-40} r={170} fill={WOMAN} />
                  <path d="M-170,-60 Q-150,-260 30,-250 Q200,-240 190,-40 Q175,130 120,200 L80,90 Q100,-60 0,-150 Q-100,-70 -120,140 L-170,180 Z" fill="#3a2430" />
                  <path d="M-70,10 Q0,70 70,10" stroke="#5a2a30" strokeWidth={10} fill="none" strokeLinecap="round" />
                  <path d={`M-90,-70 Q-60,${-90 + 4 * Math.sin(t * 2)} -30,-70`} stroke="#3a2030" strokeWidth={8} fill="none" strokeLinecap="round" />
                  <path d={`M30,-70 Q60,${-90 + 4 * Math.sin(t * 2)} 90,-70`} stroke="#3a2030" strokeWidth={8} fill="none" strokeLinecap="round" />
                  <ellipse cx={-110} cy={-10} rx={26} ry={12} fill="rgba(255,120,120,0.35)" /><ellipse cx={110} cy={-10} rx={26} ry={12} fill="rgba(255,120,120,0.35)" />
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const a = i * 1.05 + t * 0.4;
                    return <circle key={i} cx={Math.cos(a) * 280} cy={Math.sin(a) * 240 - 40} r={6 + 3 * Math.sin(t * 3 + i)} fill={C.goldHi} opacity={0.6} />;
                  })}
                </g>
              </svg>
            </AbsoluteFill>
            {/* 手前の男の肩（ぼけ） */}
            <svg width={1920} height={1080} style={{position: 'absolute', filter: 'blur(14px)'}}>
              <path d="M0,1080 L0,700 Q120,560 330,600 Q480,640 540,1080 Z" fill="#3c4868" opacity={0.85} />
              <circle cx={250} cy={520} r={150} fill="#3c4868" opacity={0.85} />
            </svg>
          </Shot>

          {/* ===== 冒頭3：缶コーヒーと付箋（真上から、ハートが描かれる） ===== */}
          <Shot t={t} w={win('o04', 'o04', 0.3, 0.45)} enter="punch" exit="whipR" cam={[1.0, 1.3, 0, 120, 0, 40]}>
            <svg width={1920} height={1080}>
              <rect x={0} y={0} width={1920} height={1080} fill="#241a16" />
              {Array.from({length: 14}, (_, i) => <line key={i} x1={0} y1={i * 80 + 20} x2={1920} y2={i * 80 + 40} stroke="rgba(255,220,180,0.05)" strokeWidth={14} />)}
              {/* 缶コーヒー（上から） */}
              <g transform={`translate(560,${520 - 40 * (1 - pop(S('o04') + 0.2))})`} opacity={pop(S('o04') + 0.2)}>
                <ellipse rx={130} ry={130} fill="#1a1a2a" stroke="#8a8fa8" strokeWidth={8} />
                <ellipse rx={100} ry={100} fill="#2b2e44" />
                <ellipse cx={30} cy={-20} rx={34} ry={16} fill="#555a74" />
                <circle cx={-30} cy={30} r={12} fill="#555a74" />
                <ellipse rx={150} ry={150} fill="none" stroke="rgba(255,210,140,0.25)" strokeWidth={10} />
              </g>
              {/* 付箋 */}
              <g transform={`translate(1150,${480 + 400 * (1 - pop(S('o04') + 1.6, 0.6))}) rotate(${-6 + Math.sin(t * 0.8) * 1.5})`} opacity={pop(S('o04') + 1.6, 0.4)}>
                <rect x={-260} y={-230} width={520} height={460} fill="#f6e27a" style={{filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.6))'}} />
                <rect x={-260} y={-230} width={520} height={60} fill="#eed465" />
                <text x={-210} y={-60} fontFamily={SERIFB} fontSize={46} fill="#3b2a12">いつも</text>
                <text x={-210} y={20} fontFamily={SERIFB} fontSize={46} fill="#3b2a12">ありがとう</text>
                <text x={-210} y={100} fontFamily={SERIFB} fontSize={46} fill="#3b2a12">ございます</text>
                <path d="M150,110 C130,70 80,90 90,130 C98,160 140,180 150,200 C160,180 202,160 210,130 C220,90 170,70 150,110 Z" fill="none" stroke={C.crimson} strokeWidth={8}
                  strokeDasharray={`${ramp(t, S('o04') + 3.0, S('o04') + 4.4) * 420} 500`} strokeLinecap="round" />
              </g>
            </svg>
          </Shot>

          {/* ===== 冒頭4：夜の電車（揺れ、窓の外を光が流れる。付箋が何度も浮かぶ） ===== */}
          <Shot t={t} w={win('o05', 'o07', 0.35, 0.4)} enter="whipR" exit="iris" cam={[1.02, 1.1, 0, 0, 0, 0]}>
            <svg width={1920} height={1080}>
              <rect width={1920} height={1080} fill="#0d1226" />
              {/* 窓 */}
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${120 + i * 600},150)`}>
                  <rect width={520} height={380} rx={30} fill="#050817" />
                  {Array.from({length: 8}, (_, k) => {
                    const x = ((k * 140 - t * 900 + i * 333) % 900 + 900) % 900 - 150;
                    return <rect key={k} x={x} y={120 + (k % 3) * 60} width={160} height={6} rx={3} fill={k % 2 ? C.goldHi : '#9fc6ff'} opacity={0.6} />;
                  })}
                  <rect width={520} height={380} rx={30} fill="none" stroke="#3b4466" strokeWidth={10} />
                </g>
              ))}
              {/* つり革 */}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const sw = Math.sin(t * 2.1 + i * 0.4) * 6;
                return (
                  <g key={i} transform={`translate(${220 + i * 300},40) rotate(${sw})`}>
                    <line x1={0} y1={0} x2={0} y2={70} stroke="#6b7397" strokeWidth={5} />
                    <circle cy={92} r={22} fill="none" stroke="#9aa2c4" strokeWidth={7} />
                  </g>
                );
              })}
              <rect y={560} width={1920} height={520} fill="#121832" />
              <g transform={`rotate(${Math.sin(t * 2.1) * 1.2},900,980)`}>
                <Fig t={t} x={900} y={890} s={1.95} color={MAN} droop={0.4} />
              </g>
              {/* 思い出す付箋（何度も浮かぶ） */}
              {[0, 1, 2].map((k) => {
                const t0 = S('o05') + 0.8 + k * 1.1;
                const p = ramp(t, t0, t0 + 0.8);
                return p > 0 ? (
                  <g key={k} transform={`translate(${1260 + k * 120},${470 - k * 90 - p * 30}) rotate(${-8 + k * 7}) scale(${0.6 + 0.15 * k})`} opacity={p * (k === 2 ? 1 : 0.45)}>
                    <rect x={-110} y={-100} width={220} height={200} fill="#f6e27a" />
                    <Heart x={40} y={30} s={1.1} color={C.crimson} />
                  </g>
                ) : null;
              })}
              {/* 頭の中の問い */}
              <g opacity={fadeWin(t, S('o06'), E('o07') + 0.3)}>
                <text x={560} y={420} fontFamily={SERIF} fontSize={150} fill={C.goldHi} opacity={0.85} textAnchor="middle" transform={`rotate(${Math.sin(t * 3) * 6},560,380)`}>？</text>
                <Heart x={640} y={330} s={pop(S('o07')) * 1.4} color={C.crimsonHi} />
              </g>
            </svg>
          </Shot>

          {/* ===== 冒頭5：スマホで検索（入力 → 一覧が流れ続ける） ===== */}
          <Shot t={t} w={win('o08', 'o11', 0.4, -1.8)} enter="iris" exit="punch" cam={[1.0, 1.08]}>
            {(() => {
              const q = '女性　脈ありサイン';
              const typed = q.slice(0, Math.floor(ramp(t, S('o08') + 1.2, S('o08') + 2.6) * q.length));
              const items = ['笑顔が多い', '距離が近い', '差し入れをくれる', 'ボディタッチ', 'LINEの返信が速い', '目がよく合う', '名前で呼ぶ', '髪を触る', '話を覚えている', '2人きりになる'];
              const scroll = Math.max(0, t - S('o09')) * 120 + Math.max(0, t - S('o10')) * 360;
              const hit = (i: number) => ramp(t, S('o09') + i * 0.6, S('o09') + i * 0.6 + 0.3);
              return (
                <>
                  <Phone x={960} y={70}>
                    <div style={{position: 'absolute', left: 30, right: 30, top: 60, height: 70, borderRadius: 35, background: 'rgba(255,255,255,0.92)', fontFamily: SANS, fontSize: 30, color: '#222', lineHeight: '70px', paddingLeft: 30}}>
                      {typed}<span style={{opacity: Math.floor(t * 2) % 2 ? 1 : 0}}>｜</span>
                    </div>
                    <div style={{position: 'absolute', left: 24, right: 24, top: 160, bottom: 0, overflow: 'hidden'}}>
                      <div style={{transform: `translateY(${-scroll}px)`}}>
                        {Array.from({length: 40}, (_, i) => {
                          const it = items[i % items.length];
                          const o = i < 4 ? hit(i) : ramp(t, S('o10') - 0.6, S('o10'));
                          return (
                            <div key={i} style={{height: 96, marginBottom: 14, borderRadius: 18, background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,255,255,0.15)', opacity: o, display: 'flex', alignItems: 'center', paddingLeft: 22, gap: 18}}>
                              <svg width={40} height={40}><rect x={2} y={2} width={36} height={36} rx={8} fill="none" stroke={C.gold} strokeWidth={3} /><path d="M9,20 L17,28 L32,11" stroke={C.goldHi} strokeWidth={5} fill="none" strokeLinecap="round" /></svg>
                              <span style={{fontFamily: SANS, fontSize: 32, color: C.ink}}>{it}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </Phone>
                  <Tag x={420} y={420} o={fadeWin(t, S('o10'), E('o10') + 0.6)} text="いくらでも出てくる" color={C.gold} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 冒頭6：一覧に「当てにならない」のはんこ（衝撃） ===== */}
          <Shot t={t} w={[S('o11') + 1.6, E('o12') + 0.5]} enter="punch" exit="whipL" cam={[1.12, 1.0]}>
            <svg width={1920} height={1080}>
              {['笑顔', '距離の近さ', '差し入れ', 'ボディタッチ', 'LINEの速さ', '目が合う'].map((s, i) => {
                const x = 400 + (i % 3) * 560, y = 300 + Math.floor(i / 3) * 300;
                const crack = ramp(t, S('o12') + 0.2 + i * 0.12, S('o12') + 0.6 + i * 0.12);
                return (
                  <g key={i} transform={`translate(${x},${y + crack * 30}) rotate(${crack * (i % 2 ? 6 : -6)})`} opacity={1 - 0.55 * crack}>
                    <rect x={-240} y={-90} width={480} height={180} rx={20} fill="rgba(20,26,48,0.9)" stroke={C.gold} strokeWidth={3} />
                    <text textAnchor="middle" y={18} fontFamily={SERIFB} fontSize={54} fill={C.ink}>{s}</text>
                    <path d="M-240,-90 L-60,10 L-120,90 M240,-90 L80,-10 L140,90" stroke={C.crimsonHi} strokeWidth={4} fill="none" opacity={crack} />
                  </g>
                );
              })}
            </svg>
            <Stamp x={960} y={460} p={pop(S('o12') + 0.2, 0.25)} text="当てにならない" size={96} />
          </Shot>

          {/* ===== 冒頭7：199人の実験（点が並び、ペアで会話 → 男性側だけ「好かれた」の光） ===== */}
          <Shot t={t} w={win('o13', 'o15', 0.4, 0.4)} enter="drop" exit="blur" cam={[1.0, 1.06, 0, -40]}>
            <svg width={1920} height={1080}>
              {dots199.map((d, i) => {
                const a = ramp(t, S('o13') + 0.2 + i * 0.008, S('o13') + 0.6 + i * 0.008);
                const pair = ramp(t, S('o13') + 3.4, S('o13') + 4.6);
                const px = d.x + (i % 2 ? -8 : 8) * pair;
                const glow = d.f ? 0 : ramp(t, S('o15') - 0.4 + (i % 9) * 0.05, S('o15') + 0.4 + (i % 9) * 0.05);
                return (
                  <g key={i} opacity={a}>
                    <circle cx={px} cy={d.y + Math.sin(t * 2 + d.ph) * 2} r={11} fill={d.f ? WOMAN : MAN} />
                    {glow > 0 && <Heart x={px} y={d.y - 22} s={0.32 * glow} color={C.crimsonHi} o={glow} />}
                  </g>
                );
              })}
              {/* 会話の時計 */}
              <g transform="translate(560,820)" opacity={fadeWin(t, S('o13') + 3.6, E('o14'))}>
                <circle r={46} fill="none" stroke={C.gold} strokeWidth={5} />
                <path d={`M0,0 L0,-46 A46,46 0 ${ramp(t, S('o13') + 3.6, E('o14')) > 0.5 ? 1 : 0} 1 ${46 * Math.sin(ramp(t, S('o13') + 3.6, E('o14')) * 6.28)},${-46 * Math.cos(ramp(t, S('o13') + 3.6, E('o14')) * 6.28)} Z`} fill={C.gold} opacity={0.5} />
                <text x={70} y={14} fontFamily={SANS} fontSize={34} fill={C.ink}>短い会話</text>
              </g>
            </svg>
            <RecordCard t={t} t0={S('o13') + 0.8} no="No.1" rows={[['国', 'アメリカ'], ['人数', `${cnt(199, S('o13') + 1.4, 1.6)}人`], ['方法', '短い会話のあと']]} x={1110} y={250} width={600} />
          </Shot>

          {/* ===== 冒頭8：自動変換のバグ（ベルトコンベア → 機械 → 「好意」。画面が乱れる） ===== */}
          <Shot t={t} w={win('o16', 'o17', 0.4, 0.45)} enter="flip" exit="zoomOut" cam={[1.0, 1.05]}>
            {(() => {
              const g = fadeWin(t, S('o17') + 1.4, E('o17') + 0.4, 0.2);
              const jit = g * (Math.floor(t * 24) % 3 - 1) * 10;
              return (
                <AbsoluteFill>
                  <svg width={1920} height={1080}>
                    {/* コンベア */}
                    <rect x={100} y={640} width={1720} height={40} rx={20} fill="#262c48" />
                    {Array.from({length: 30}, (_, i) => <circle key={i} cx={((i * 60 + t * 140) % 1800) + 100} cy={660} r={9} fill="#4a5378" />)}
                    {/* 入る：愛想笑い */}
                    {[0, 1, 2].map((k) => {
                      const x = ((t * 140 + k * 300) % 900) + 120;
                      return x < 760 ? (
                        <g key={k} transform={`translate(${x},590)`}>
                          <circle r={44} fill="#f6e0c8" />
                          <path d="M-20,8 Q0,26 20,8" stroke="#5a2a30" strokeWidth={6} fill="none" />
                          <circle cx={-14} cy={-10} r={4} fill="#3a2030" /><circle cx={14} cy={-10} r={4} fill="#3a2030" />
                        </g>
                      ) : null;
                    })}
                    {/* 出る：好意 */}
                    {[0, 1, 2].map((k) => {
                      const x = ((t * 140 + k * 300) % 900) + 1120;
                      return x < 1800 ? <Heart key={k} x={x} y={580} s={1.5} color={C.crimsonHi} /> : null;
                    })}
                    {/* 機械 */}
                    <g transform={`translate(${960 + jit},540)`}>
                      <rect x={-210} y={-260} width={420} height={400} rx={24} fill="#1a2040" stroke={g > 0 ? C.crimsonHi : C.gold} strokeWidth={5} />
                      <rect x={-160} y={-210} width={320} height={130} rx={10} fill="#060a18" />
                      <text textAnchor="middle" y={-130} fontFamily={SANS} fontSize={36} fill={g > 0 ? C.crimsonHi : '#7fffb0'}>{g > 0.5 ? 'ERROR: BUG' : '自動変換中…'}</text>
                      {[0, 1, 2].map((i) => <circle key={i} cx={-80 + i * 80} cy={-20} r={20} fill={i === Math.floor(t * 4) % 3 ? C.goldHi : '#333a5a'} />)}
                      <rect x={-160} y={40} width={320} height={50} rx={8} fill="#0d1124" />
                      <text textAnchor="middle" y={76} fontFamily={SANS} fontSize={28} fill={C.dim}>男性の脳</text>
                    </g>
                    <text x={420} y={790} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.ink}>愛想笑い</text>
                    <text x={1480} y={790} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.crimsonHi}>好意</text>
                  </svg>
                  {/* 乱れ（走査線と色ずれ） */}
                  {g > 0 && (
                    <AbsoluteFill style={{opacity: g}}>
                      {Array.from({length: 6}, (_, i) => {
                        const y = (i * 173 + Math.floor(t * 30) * 97) % 1000;
                        return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 10 + (i % 3) * 14, background: i % 2 ? 'rgba(255,59,85,0.35)' : 'rgba(127,216,255,0.3)', transform: `translateX(${((i * 37 + Math.floor(t * 20) * 13) % 80) - 40}px)`}} />;
                      })}
                    </AbsoluteFill>
                  )}
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* ===== 冒頭9：これから解く3つの問い（ファイルが机に滑り込む） ===== */}
          <Shot t={t} w={win('o18', 'o21', 0.4, 0.6)} enter="rise" exit="fade" cam={[1.0, 1.1, 0, 0, 0, 20]}>
            {(() => {
              const files = [['01', 'なぜ男性は勘違いするのか', 'o18'], ['02', '女性はどう見ているのか', 'o19'], ['03', '本物の脈ありを見抜く3つの基準', 'o20']];
              const mag = ramp(t, S('o21'), E('o21') + 0.4);
              return (
                <>
                  {files.map(([n, s, id], i) => {
                    const p = ramp(t, S(id) - 0.1, S(id) + 0.6);
                    const on = fadeWin(t, S(id) - 0.1, E(id) + 0.1, 0.3);
                    return (
                      <div key={i} style={{position: 'absolute', left: 180 + i * 540, top: 300, width: 480, height: 400, transform: `translateY(${(1 - p) * 500}px) rotate(${(i - 1) * 3}deg) scale(${1 + 0.06 * on})`, opacity: p,
                        background: 'linear-gradient(170deg, #3b2f22, #1f1810)', border: `2px solid ${on > 0.5 ? C.goldHi : C.gold}`, borderRadius: 10, boxShadow: on > 0.5 ? `0 0 40px rgba(255,200,120,0.35)` : '0 20px 40px rgba(0,0,0,0.6)'}}>
                        <div style={{position: 'absolute', left: 30, top: -36, width: 170, height: 46, background: '#3b2f22', border: `2px solid ${C.gold}`, borderBottom: 'none', borderRadius: '10px 10px 0 0', fontFamily: SANS, fontSize: 26, color: C.gold, textAlign: 'center', lineHeight: '46px', letterSpacing: 4}}>FILE {n}</div>
                        <div style={{padding: '90px 36px', fontFamily: SERIF, fontSize: 46, color: C.ink, lineHeight: 1.45}}>{s}</div>
                      </div>
                    );
                  })}
                  {mag > 0 && (
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <g transform={`translate(${300 + mag * 1300},${520 + Math.sin(mag * 6) * 60})`} opacity={fadeWin(t, S('o21'), E('o21') + 0.5)}>
                        <circle r={110} fill="rgba(180,220,255,0.12)" stroke={C.goldHi} strokeWidth={10} />
                        <rect x={70} y={70} width={30} height={150} rx={12} fill={C.gold} transform="rotate(-45,85,85)" />
                      </g>
                    </svg>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== タイトル：脈打つ線が走り、題名になる ===== */}
          <Shot t={t} w={[tA, tB]} enter="fade" exit="fade" cam={[1.0, 1.03]}>
            {(() => {
              const run = ramp(t, tA + 0.1, tA + 1.6);
              const p4 = ramp(t, tA + 1.3, tA + 2.2);
              const beat = Math.max(0, Math.sin((t - tA) * 6.3)) ** 8;
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform="translate(0,330)">
                      <path d={pulsePath(1920, [420, 960, 1500], 150)} fill="none" stroke={C.crimsonHi} strokeWidth={5} strokeDasharray={`${run * 3400} 5000`} style={{filter: `drop-shadow(0 0 14px ${C.crimsonHi})`}} />
                    </g>
                    <Heart x={960} y={250} s={1.6 + 0.25 * beat} color={C.crimsonHi} o={ramp(t, tA + 1.0, tA + 1.5) * 0.9} />
                  </svg>
                  <div style={{textAlign: 'center', marginTop: 160, opacity: p4, transform: `translateY(${(1 - p4) * 26}px)`}}>
                    <div style={{fontFamily: SANS, fontSize: 30, letterSpacing: 14, color: C.gold, marginBottom: 34}}>恋と欲の化学</div>
                    <div style={{height: 2, width: 1500 * p4, margin: '0 auto 30px', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
                    <div style={{fontFamily: SERIF, fontSize: 84, color: '#fff', letterSpacing: 4, whiteSpace: 'nowrap', textShadow: '0 0 28px rgba(255,214,150,0.55), 0 0 70px rgba(255,120,60,0.35)'}}>
                      その<span style={{color: C.key, textShadow: '0 0 36px rgba(255,90,30,0.85)'}}>脈ありサイン</span>、男だけが<span style={{color: C.crimsonHi, textShadow: '0 0 36px rgba(255,59,85,0.85)'}}>読み違えている</span>
                    </div>
                    <div style={{height: 2, width: 1500 * p4, margin: '30px auto 0', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* ===== 第1章 ===== */}
          <ChapterCard t={t} a={S('c1')} b={E('c1') + 0.2} no="第1章" title="なぜ男性は、女性の笑顔を「好意」と勘違いするのか" size={70} />

          {/* 第1章1：飲み会の帰り道。男2人の頭の中に、同じ女性・同じ笑顔 */}
          <Shot t={t} w={win('a01', 'a02', 0.35, 0.3)} enter="whipL" exit="whipL" cam={[1.0, 1.06, 60, -60]}>
            <svg width={1920} height={1080}>
              {/* 街灯と道 */}
              <rect y={860} width={1920} height={220} fill="#151a30" />
              {[300, 1000, 1700].map((x, i) => (
                <g key={i}>
                  <rect x={x} y={360} width={12} height={500} fill="#2c3352" />
                  <ellipse cx={x + 6} cy={360} rx={40} ry={14} fill={C.goldHi} opacity={0.8} />
                  <path d={`M${x - 160},860 L${x + 6},370 L${x + 172},860 Z`} fill="rgba(255,217,138,0.06)" />
                </g>
              ))}
              <Fig t={t} x={700 + (t - S('a01')) * 30} y={860} s={1.5} color={MAN} walk={1} />
              <Fig t={t} x={880 + (t - S('a01')) * 30} y={860} s={1.45} color="#b7c4dd" walk={1} ph={1.6} />
              {/* 2人の吹き出し：同じ女性 */}
              {[[600, 300, S('a01') + 0.8], [1180, 260, S('a02') + 0.4]].map(([x, y, t0], i) => {
                const p = pop(t0 as number);
                return (
                  <g key={i} transform={`translate(${(x as number) + (t - S('a01')) * 30},${y}) scale(${p})`} opacity={p}>
                    <ellipse rx={190} ry={130} fill="rgba(255,245,230,0.12)" stroke={C.ink} strokeWidth={3} />
                    <circle cx={-10} cy={150} r={14} fill="rgba(255,245,230,0.3)" /><circle cx={-30} cy={190} r={8} fill="rgba(255,245,230,0.3)" />
                    <Fig t={t} x={-40} y={90} s={0.7} color={WOMAN} female ph={2} />
                    <Heart x={70} y={-30} s={1.2} color={C.crimsonHi} />
                  </g>
                );
              })}
              <text x={960} y={160} textAnchor="middle" fontFamily={SERIFB} fontSize={48} fill={C.goldHi} opacity={fadeWin(t, S('a02') + 2.2, E('a02') + 0.3)}>同じ女性、同じ笑顔</text>
            </svg>
          </Shot>

          {/* 第1章2：同じ会話、正反対の受け取り方（左右の頭の中で針が振れる） */}
          <Shot t={t} w={win('a03', 'a03', 0.3, 0.4)} enter="whipL" exit="flip" cam={[1.06, 1.0]}>
            {(() => {
              const p = ramp(t, S('a03') + 0.6, S('a03') + 2.4);
              const gauge = (x: number, v: number, col: string, lab: string, dir: 1 | -1) => (
                <g transform={`translate(${x},560)`}>
                  <g transform={`scale(${0.9 * dir},0.9)`}><path d={HEAD} fill="rgba(20,26,48,0.85)" stroke="rgba(255,245,230,0.55)" strokeWidth={3} /></g>
                  <path d="M-130,40 A130,130 0 0 1 130,40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={22} />
                  <path d="M-130,40 A130,130 0 0 1 130,40" fill="none" stroke={col} strokeWidth={22} strokeDasharray={`${v * 410} 500`} />
                  <line x1={0} y1={40} x2={-120 * Math.cos(v * Math.PI)} y2={40 - 120 * Math.sin(v * Math.PI)} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
                  <text textAnchor="middle" y={140} fontFamily={SERIFB} fontSize={40} fill={C.ink}>{lab}</text>
                </g>
              );
              return (
                <svg width={1920} height={1080}>
                  <line x1={960} y1={140} x2={960} y2={900} stroke="rgba(255,245,230,0.25)" strokeWidth={3} strokeDasharray="12 10" />
                  {gauge(520, 0.12 + 0.83 * p + Math.sin(t * 9) * 0.02 * p, C.crimsonHi, '手応えがあった', 1)}
                  {gauge(1400, 0.12 + 0.28 * p, COLD, '感じよく振る舞えた', -1)}
                  <text x={520} y={200} textAnchor="middle" fontFamily={SANS} fontSize={38} fill={MAN} letterSpacing={6}>男性</text>
                  <text x={1400} y={200} textAnchor="middle" fontFamily={SANS} fontSize={38} fill={WOMAN} letterSpacing={6}>女性</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第1章3：正体は2つ（大きな数字がめくれ、1つ目＝損得の計算＝そろばん） */}
          <Shot t={t} w={win('a04', 'a05', 0.3, 0.3)} enter="flip" exit="drop" cam={[1.0, 1.08]}>
            <svg width={1920} height={1080}>
              {[0, 1].map((i) => {
                const p = pop(S('a04') + 0.6 + i * 0.4);
                const focus = i === 0 ? ramp(t, S('a05'), S('a05') + 0.6) : 0;
                const fade = i === 1 ? 1 - 0.7 * ramp(t, S('a05'), S('a05') + 0.6) : 1;
                return (
                  <g key={i} transform={`translate(${720 + i * 480 - focus * 160},440) scale(${p * (1 + focus * 0.15)},1)`} opacity={fade}>
                    <rect x={-190} y={-230} width={380} height={460} rx={22} fill="#141a32" stroke={C.gold} strokeWidth={4} />
                    <line x1={-190} y1={0} x2={190} y2={0} stroke="#05070f" strokeWidth={6} />
                    <text textAnchor="middle" y={110} fontFamily={SERIF} fontSize={330} fill={i === 0 ? C.goldHi : C.dim}>{i + 1}</text>
                  </g>
                );
              })}
              {/* そろばん */}
              <g transform="translate(1260,460)" opacity={ramp(t, S('a05') + 0.6, S('a05') + 1.2)}>
                <rect x={-260} y={-150} width={520} height={300} rx={16} fill="#2b1c12" stroke="#8a6a3a" strokeWidth={8} />
                <line x1={-250} y1={-60} x2={250} y2={-60} stroke="#8a6a3a" strokeWidth={8} />
                {Array.from({length: 7}, (_, i) => {
                  const x = -210 + i * 70;
                  const mv = Math.sin(t * 3 + i) > 0.3 ? 1 : 0;
                  return (
                    <g key={i}>
                      <line x1={x} y1={-140} x2={x} y2={140} stroke="#6a5030" strokeWidth={5} />
                      <ellipse cx={x} cy={-110 + mv * 30} rx={28} ry={16} fill={C.gold} />
                      {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x} cy={0 + k * 34 - mv * 20} rx={28} ry={16} fill={k === 0 ? C.crimson : '#c8a46a'} />)}
                    </g>
                  );
                })}
              </g>
              <text x={1260} y={720} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill={C.ink} opacity={ramp(t, S('a05') + 1.4, S('a05') + 2.0)}>損得の計算</text>
            </svg>
          </Shot>

          {/* 第1章4：エラー管理理論（2人の研究者の名札と、2種類の誤り） */}
          <Shot t={t} w={win('a06', 'a06', 0.3, 0.3)} enter="drop" exit="fade" cam={[1.1, 1.0, 0, 0, -30, 0]}>
            <svg width={1920} height={1080}>
              {[0, 1].map((i) => {
                const p = pop(S('a06') + 0.2 + i * 0.5);
                return (
                  <g key={i} transform={`translate(${620 + i * 680},${430 - (1 - p) * 120})`} opacity={p}>
                    <circle r={120} fill="#1a2040" stroke={C.gold} strokeWidth={4} />
                    <circle cy={-28} r={44} fill="#3c4868" />
                    <path d="M-72,80 Q-72,10 0,10 Q72,10 72,80 Z" fill="#3c4868" />
                    <rect x={-200} y={150} width={400} height={80} rx={10} fill="rgba(8,10,20,0.85)" stroke={C.gold} strokeWidth={2} />
                    <text textAnchor="middle" y={204} fontFamily={SERIFB} fontSize={38} fill={C.ink}>{i ? 'マーティ・ハゼルトン' : 'デヴィッド・バス'}</text>
                  </g>
                );
              })}
              <text x={960} y={190} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.gold} letterSpacing={10} opacity={pop(S('a06'))}>心理学者</text>
            </svg>
          </Shot>

          {/* 第1章5：天秤（見逃す損 ＞ 勘違いの損）。天秤が傾き、脳のスイッチが入る */}
          <Shot t={t} w={win('a07', 'a09', 0.3, 0.4)} enter="zoom" exit="whipR" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const heavy = ramp(t, S('a07') + 1.0, S('a07') + 2.4), light = ramp(t, S('a08') + 0.2, S('a08') + 1.2);
              const ang = -16 * heavy + 4 * light * (1 - heavy) + Math.sin(t * 2) * 0.8;
              const sw = ramp(t, S('a09') + 0.6, S('a09') + 1.0);
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(860,300)">
                    <rect x={-14} y={0} width={28} height={520} fill="#6a5a3a" />
                    <path d="M-140,540 L140,540 L90,500 L-90,500 Z" fill="#6a5a3a" />
                    <g transform={`rotate(${ang})`}>
                      <rect x={-520} y={-10} width={1040} height={20} rx={10} fill={C.gold} />
                      <circle r={26} fill={C.goldHi} />
                      {[-1, 1].map((s) => {
                        const x = s * 480;
                        const isL = s < 0;
                        return (
                          <g key={s} transform={`translate(${x},0) rotate(${-ang})`}>
                            <line x1={-120} y1={160} x2={0} y2={0} stroke={C.gold} strokeWidth={3} /><line x1={120} y1={160} x2={0} y2={0} stroke={C.gold} strokeWidth={3} />
                            <path d="M-160,160 L160,160 Q140,220 0,220 Q-140,220 -160,160 Z" fill="#3a3020" stroke={C.gold} strokeWidth={4} />
                            {isL ? (
                              <g opacity={heavy} transform={`translate(0,${160 - 90 * heavy})`}>
                                <rect x={-110} y={-80} width={220} height={90} rx={12} fill={C.crimson} />
                                <text textAnchor="middle" y={-22} fontFamily={SERIFB} fontSize={44} fill="#fff">大きな損</text>
                              </g>
                            ) : (
                              <g opacity={light} transform="translate(0,130)">
                                <rect x={-90} y={-44} width={180} height={58} rx={10} fill="#5a6a8a" />
                                <text textAnchor="middle" y={-4} fontFamily={SERIFB} fontSize={36} fill="#fff">小さな損</text>
                              </g>
                            )}
                            <text textAnchor="middle" y={290} fontFamily={SERIFB} fontSize={38} fill={C.ink} opacity={isL ? pop(S('a07') + 0.3) : pop(S('a08'))}>{isL ? '好意を見逃す' : '勘違いして断られる'}</text>
                          </g>
                        );
                      })}
                    </g>
                  </g>
                  {/* 脳のスイッチ */}
                  <g transform="translate(1660,300)" opacity={ramp(t, S('a09') - 0.2, S('a09') + 0.4)}>
                    <rect x={-120} y={-60} width={240} height={420} rx={30} fill="#141a32" stroke={C.gold} strokeWidth={4} />
                    <text textAnchor="middle" y={-10} fontFamily={SANS} fontSize={28} fill={C.gold}>男性の脳</text>
                    <rect x={-50} y={30} width={100} height={240} rx={50} fill="#05070f" />
                    <circle cy={230 - 160 * sw} cx={0} r={44} fill={sw > 0.5 ? C.crimsonHi : '#555'} style={{filter: sw > 0.5 ? `drop-shadow(0 0 20px ${C.crimsonHi})` : undefined}} />
                    <text textAnchor="middle" y={330} fontFamily={SERIFB} fontSize={30} fill={sw > 0.5 ? C.crimsonHi : C.dim}>思い込む</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* 第1章6：見た目の魅力のつまみ → ふるいの目が広がり、好意の粒が通り抜ける */}
          <Shot t={t} w={win('a10', 'a10', 0.3, 0.3)} enter="whipR" exit="iris" cam={[1.04, 1.0]}>
            {(() => {
              const v = ramp(t, S('a10') + 1.2, E('a10') - 0.4);
              return (
                <svg width={1920} height={1080}>
                  {/* つまみ */}
                  <g transform="translate(300,200)">
                    <text x={0} y={0} fontFamily={SERIFB} fontSize={40} fill={C.ink}>相手の見た目の魅力</text>
                    <rect x={0} y={40} width={560} height={16} rx={8} fill="#2a3050" />
                    <rect x={0} y={40} width={560 * v} height={16} rx={8} fill={C.key} />
                    <circle cx={560 * v} cy={48} r={26} fill={C.goldHi} />
                  </g>
                  {/* ふるい */}
                  <g transform="translate(1180,520)">
                    <ellipse rx={420} ry={110} fill="#1a2040" stroke={C.gold} strokeWidth={5} />
                    {Array.from({length: 33}, (_, i) => {
                      const x = ((i % 11) - 5) * 64, y = (Math.floor(i / 11) - 1) * 54;
                      return <ellipse key={i} cx={x} cy={y} rx={6 + 20 * v} ry={4 + 12 * v} fill="#05070f" />;
                    })}
                    <text textAnchor="middle" y={-150} fontFamily={SANS} fontSize={32} fill={C.gold} letterSpacing={6}>脳のフィルター</text>
                  </g>
                  {/* 粒 */}
                  {Array.from({length: 26}, (_, i) => {
                    const ph = (t * 0.6 + ((i * 0.37) % 1)) % 1;
                    const pass = (i % 4) / 4 < v;
                    const y = 260 + ph * 620;
                    const stop = !pass && y > 480;
                    return <Heart key={i} x={860 + (i % 11) * 64} y={stop ? 470 : y} s={0.55} color={C.crimsonHi} o={stop ? 0.25 : 0.9} />;
                  })}
                  <text x={580} y={340} textAnchor="middle" fontFamily={SERIFB} fontSize={48} fill={C.crimsonHi} opacity={ramp(t, S('a10') + 3, S('a10') + 3.6)}>判定が甘くなる</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第1章7：職場で一番目を引く女性が冗談に笑う → 男の目が輝く（寄り） */}
          <Shot t={t} w={win('a11', 'a11', 0.3, 0.4)} enter="iris" exit="whipL" cam={[1.0, 1.25, 0, -160, 0, 40]}>
            <svg width={1920} height={1080}>
              <rect y={760} width={1920} height={320} fill="#161b33" />
              {[300, 520, 1500, 1700].map((x, i) => <Fig key={i} t={t} x={x} y={820} s={1.1} color="#4a5272" female={i % 2 === 1} ph={i} />)}
              <Fig t={t} x={760} y={820} s={1.5} color={MAN} />
              <g>
                <ellipse cx={1180} cy={560} rx={150} ry={300} fill="rgba(255,217,138,0.08)" />
                <Fig t={t} x={1180} y={820} s={1.55} color={WOMAN} female dir={-1} ph={0.5} lean={Math.max(0, Math.sin((t - S('a11')) * 9)) * ramp(t, S('a11') + 1.0, S('a11') + 1.4) * 0.6} />
              </g>
              {/* 笑い声 */}
              {[0, 1, 2].map((i) => {
                const p = ((t - S('a11') - 1.0) * 1.2 + i / 3) % 1;
                return t > S('a11') + 1.0 ? <text key={i} x={1250 + p * 120} y={480 - p * 160} fontFamily={SERIFB} fontSize={44} fill={C.goldHi} opacity={1 - p}>♪</text> : null;
              })}
              {/* 男の目の輝き */}
              {[0, 1, 2, 3].map((i) => {
                const a = t * 3 + i * 1.57;
                return <path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5 Z" transform={`translate(${790 + Math.cos(a) * 40},${560 + Math.sin(a) * 40}) scale(${ramp(t, S('a11') + 2.0, S('a11') + 2.6)})`} fill={C.goldHi} />;
              })}
              <g opacity={ramp(t, S('a11') + 3.4, S('a11') + 4.0)}>
                <ellipse cx={560} cy={330} rx={260} ry={110} fill="rgba(255,245,230,0.1)" stroke={C.ink} strokeWidth={3} />
                <text x={560} y={346} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink}>他の人のときと違う？</text>
              </g>
            </svg>
          </Shot>

          {/* 第1章8：女性の側。裏切られる損 → 盾と虫めがね */}
          <Shot t={t} w={win('a12', 'a13', 0.3, 0.2)} enter="whipL" exit="fade" cam={[1.0, 1.05, -40, 40]}>
            <svg width={1920} height={1080}>
              <Fig t={t} x={760} y={860} s={2.2} color={WOMAN} female />
              {/* 盾 */}
              <g transform={`translate(1140,${520 - (1 - pop(S('a13'))) * 60})`} opacity={pop(S('a13'))}>
                <path d="M0,-200 L170,-140 Q170,90 0,200 Q-170,90 -170,-140 Z" fill="#1a2a48" stroke={COLD} strokeWidth={8} style={{filter: `drop-shadow(0 0 20px ${COLD})`}} />
                <text textAnchor="middle" y={20} fontFamily={SERIF} fontSize={64} fill={COLD}>慎重</text>
              </g>
              {/* 裏切られる：割れるハート */}
              <g transform="translate(1440,340)" opacity={fadeWin(t, S('a12') + 0.8, E('a12') + 0.6)}>
                <g transform={`translate(${-ramp(t, S('a12') + 2.6, S('a12') + 3.2) * 20},0) rotate(${-ramp(t, S('a12') + 2.6, S('a12') + 3.2) * 12})`}>
                  <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 L-6,16 L4,6 Z" transform="scale(3.4)" fill={C.crimsonHi} />
                </g>
                <g transform={`translate(${ramp(t, S('a12') + 2.6, S('a12') + 3.2) * 20},0) rotate(${ramp(t, S('a12') + 2.6, S('a12') + 3.2) * 12})`}>
                  <path d="M0,-6 C10,-22 34,-14 30,4 C27,18 8,28 0,38 L-6,16 L4,6 Z" transform="scale(3.4)" fill={C.crimsonHi} />
                </g>
                <text textAnchor="middle" y={230} fontFamily={SERIFB} fontSize={48} fill={C.ink}>本気を信じて裏切られる</text>
              </g>
            </svg>
          </Shot>

          {/* 第1章9：左右分割。男の頭の中は花火、女の頭の中は確認表 */}
          <Shot t={t} w={win('a14', 'a14', 0.3, 0.4)} enter="iris" exit="zoomOut" cam={[1.0, 1.04]}>
            {(() => {
              const sp = ramp(t, S('a14') - 0.2, S('a14') + 0.6);
              return (
                <AbsoluteFill>
                  <div style={{position: 'absolute', left: 0, top: 0, width: 960 * sp, height: 1080, overflow: 'hidden', background: 'linear-gradient(160deg, #3a0f1e, #12060c)'}}>
                    <svg width={960} height={1080}>
                      {Array.from({length: 5}, (_, k) => {
                        const ph = (t * 0.5 + k / 5) % 1;
                        const cx = 200 + (k * 157) % 600, cy = 260 + (k * 97) % 300;
                        return (
                          <g key={k} opacity={1 - ph}>
                            {Array.from({length: 12}, (_, j) => {
                              const a = (j / 12) * 6.28;
                              return <line key={j} x1={cx + Math.cos(a) * ph * 40} y1={cy + Math.sin(a) * ph * 40} x2={cx + Math.cos(a) * ph * 140} y2={cy + Math.sin(a) * ph * 140} stroke={j % 2 ? C.goldHi : C.crimsonHi} strokeWidth={5} />;
                            })}
                          </g>
                        );
                      })}
                      {[0, 1, 2, 3, 4].map((i) => <Heart key={i} x={120 + i * 180} y={760 - ((t * 80 + i * 70) % 300)} s={0.9} color={C.crimsonHi} o={0.8} />)}
                      <text x={480} y={140} textAnchor="middle" fontFamily={SANS} fontSize={44} fill={C.ink} letterSpacing={8}>男の頭の中</text>
                      <text x={480} y={880} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill={C.crimsonHi}>勝手に盛り上がる</text>
                    </svg>
                  </div>
                  <div style={{position: 'absolute', right: 0, top: 0, width: 960 * sp, height: 1080, overflow: 'hidden', background: 'linear-gradient(200deg, #0c2236, #050c14)'}}>
                    <svg width={960} height={1080} style={{position: 'absolute', right: 0}}>
                      <rect x={250} y={250} width={460} height={480} rx={20} fill="rgba(127,216,255,0.06)" stroke={COLD} strokeWidth={3} />
                      {['本気？', '誰にでも？', 'まだ分からない'].map((s, i) => (
                        <g key={i} opacity={ramp(t, S('a14') + 0.8 + i * 0.6, S('a14') + 1.2 + i * 0.6)}>
                          <rect x={290} y={300 + i * 130} width={50} height={50} rx={8} fill="none" stroke={COLD} strokeWidth={4} />
                          <text x={370} y={340 + i * 130} fontFamily={SERIFB} fontSize={44} fill={C.ink}>{s}</text>
                        </g>
                      ))}
                      <text x={480} y={140} textAnchor="middle" fontFamily={SANS} fontSize={44} fill={C.ink} letterSpacing={8}>女の頭の中</text>
                      <text x={480} y={880} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill={COLD}>冷静に疑う</text>
                    </svg>
                  </div>
                  <div style={{position: 'absolute', left: 957, top: 0, width: 6, height: 1080, background: C.goldHi, opacity: sp, boxShadow: `0 0 20px ${C.goldHi}`}} />
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* 第1章10：「自分は大丈夫」→ 確認の印のあと、2つ目の札が赤く光る */}
          <Shot t={t} w={win('a15', 'a16', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.0, 1.12]}>
            <svg width={1920} height={1080}>
              <Fig t={t} x={560} y={880} s={2.3} color={MAN} lean={-0.15} />
              <g transform="translate(760,320)" opacity={fadeWin(t, S('a15') + 0.3, E('a15') + 0.2)}>
                <ellipse cx={120} rx={330} ry={120} fill="rgba(255,245,230,0.1)" stroke={C.ink} strokeWidth={3} />
                <text x={120} y={16} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.ink}>自分は慎重だから大丈夫</text>
                <path d="M420,-20 L440,10 L490,-50" stroke="#7fffb0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={pop(S('a15') + 2.2)} />
              </g>
              {/* 2つ目のカード（衝撃で現れる） */}
              <g transform={`translate(1360,520) scale(${0.4 + 0.6 * pop(S('a16') + 1.0, 0.3)}) rotate(${(1 - pop(S('a16') + 1.0, 0.3)) * 30})`} opacity={pop(S('a16') + 1.0, 0.2)}>
                <rect x={-200} y={-250} width={400} height={500} rx={24} fill="#2a0a14" stroke={C.crimsonHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 30px ${C.crimsonHi})`}} />
                <text textAnchor="middle" y={110} fontFamily={SERIF} fontSize={340} fill={C.crimsonHi}>2</text>
              </g>
            </svg>
          </Shot>

          {/* 第1章11：2020年・イギリスとオーストラリア・1,226人（回る地球と、席が入れ替わるスピードデート） */}
          <Shot t={t} w={win('a17', 'a18', 0.3, 0.3)} enter="whipL" exit="flip" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const rot = 12 * Math.sin(t * 0.5);
              const pin = (lon: number, lat: number, lab: string, t0: number) => {
                const a = ((lon + rot) % 360) * Math.PI / 180;
                const x = Math.sin(a) * 260 * Math.cos(lat * Math.PI / 180), y = -Math.sin(lat * Math.PI / 180) * 260;
                const front = Math.cos(a) > -0.2;
                const p = pop(t0);
                return front ? (
                  <g transform={`translate(${x},${y})`} opacity={p}>
                    <circle r={14 + 6 * Math.sin(t * 5)} fill={C.crimsonHi} opacity={0.5} /><circle r={9} fill={C.crimsonHi} />
                    <text x={20} y={-16} fontFamily={SERIFB} fontSize={34} fill={C.ink}>{lab}</text>
                  </g>
                ) : null;
              };
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(560,480)">
                    <circle r={260} fill="#0d1b38" stroke={COLD} strokeWidth={3} />
                    {[-60, -30, 0, 30, 60].map((la) => <ellipse key={la} cy={-Math.sin(la * Math.PI / 180) * 260} rx={260 * Math.cos(la * Math.PI / 180)} ry={18} fill="none" stroke="rgba(127,216,255,0.25)" strokeWidth={2} />)}
                    {Array.from({length: 6}, (_, i) => <ellipse key={i} rx={Math.abs(Math.cos(((i * 30 + rot) % 180) * Math.PI / 180)) * 260} ry={260} fill="none" stroke="rgba(127,216,255,0.25)" strokeWidth={2} />)}
                    {pin(-40, 52, 'イギリス', S('a17') + 1.0)}
                    {pin(50, -28, 'オーストラリア', S('a17') + 1.5)}
                  </g>
                  {/* スピードデートの席 */}
                  <g transform="translate(1330,450)" opacity={ramp(t, S('a17') + 2.2, S('a17') + 2.8)}>
                    {Array.from({length: 6}, (_, i) => {
                      const slide = ((t - S('a17')) * 0.6) % 1;
                      const y = (i - 2.5) * 100;
                      return (
                        <g key={i}>
                          <rect x={-60} y={y - 14} width={120} height={28} rx={6} fill="#3a3020" />
                          <circle cx={-110} cy={y} r={26} fill={WOMAN} />
                          <circle cx={110} cy={y + 100 * slide} r={26} fill={MAN} opacity={y + 100 * slide > 260 ? 0 : 1} />
                        </g>
                      );
                    })}
                  </g>
                  <text x={1330} y={130} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.gold} letterSpacing={6} opacity={ramp(t, S('a17') + 2.2, S('a17') + 2.8)}>スピードデート</text>
                  <text x={560} y={130} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill={C.goldHi} opacity={pop(S('a17') + 0.1)}>{cnt(2020, S('a17'), 0.8)}年</text>
                  <text x={1330} y={860} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill={C.crimsonHi} opacity={pop(S('a17') + 3.0)} style={{textShadow: `0 0 30px ${C.crimsonHi}`}}>{fmt(cnt(1226, S('a17') + 3.0, 1.6))}人</text>
                  <text x={560} y={830} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.ink} opacity={fadeWin(t, S('a18'), E('a18') + 0.3)}>やはり男性のほうが勘違い</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第1章12：パズルの1ピースを抜くと、男女の差の棒がそろう */}
          <Shot t={t} w={win('a19', 'a19', 0.3, 0.3)} enter="flip" exit="punch" cam={[1.05, 1.0]}>
            {(() => {
              const pull = ramp(t, S('a19') + 1.0, S('a19') + 2.0);
              const hM = 420 - 210 * pull, hF = 200;
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(560,820)">
                    <rect x={-170} y={-hM} width={140} height={hM} rx={10} fill={MAN} />
                    <rect x={30} y={-hF} width={140} height={hF} rx={10} fill={WOMAN} />
                    <line x1={-240} y1={0} x2={240} y2={0} stroke={C.ink} strokeWidth={3} />
                    <text x={-100} y={60} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>男性</text>
                    <text x={100} y={60} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>女性</text>
                    <text x={0} y={-500} textAnchor="middle" fontFamily={SERIFB} fontSize={36} fill={C.dim}>勘違いの大きさ</text>
                  </g>
                  {/* パズル */}
                  <g transform="translate(1340,480)">
                    {[0, 1, 2, 3].map((i) => {
                      const x = (i % 2) * 220 - 110, y = Math.floor(i / 2) * 220 - 110;
                      const out = i === 3 ? pull : 0;
                      return (
                        <g key={i} transform={`translate(${x + out * 220},${y + out * 160}) rotate(${out * 25})`}>
                          <rect x={-105} y={-105} width={210} height={210} rx={14} fill={i === 3 ? C.key : '#2a3050'} stroke={i === 3 ? C.goldHi : C.gold} strokeWidth={4} />
                          {i === 3 && <text textAnchor="middle" y={40} fontFamily={SERIF} fontSize={120} fill="#fff">？</text>}
                        </g>
                      );
                    })}
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* 第1章13：投影（男の頭から光が出て、女性の顔にハートを映す） */}
          <Shot t={t} w={win('a20', 'a23', 0.3, 0.4)} enter="punch" exit="whipR" cam={[1.0, 1.1, 0, -60]}>
            {(() => {
              const beam = ramp(t, S('a20') + 0.7, S('a20') + 1.2);
              const love = 0.3 + 0.7 * ramp(t, S('a23') + 0.4, E('a23'));
              return (
                <svg width={1920} height={1080}>
                  <defs>
                    <linearGradient id="beam6" x1="0" x2="1">
                      <stop offset="0" stopColor="#ffd98a" stopOpacity={0.55 * love} />
                      <stop offset="1" stopColor="#ff7a2e" stopOpacity={0.12 * love} />
                    </linearGradient>
                  </defs>
                  <Fig t={t} x={400} y={900} s={2.4} color={MAN} />
                  {beam > 0 && <path d={`M440,470 L${440 + 1000 * beam},300 L${440 + 1000 * beam},720 Z`} fill="url(#beam6)" />}
                  {/* 女性：顔はスクリーン */}
                  <Fig t={t} x={1520} y={900} s={2.4} color={WOMAN} female dir={-1} ph={1} />
                  <circle cx={1510} cy={498} r={56} fill="#f7ead8" opacity={0.9 * beam} />
                  <Heart x={1510} y={486} s={1.3 * beam * (0.9 + 0.1 * Math.sin(t * 6))} color={C.crimsonHi} o={beam} />
                  {/* 自信：関係ない */}
                  <g opacity={fadeWin(t, S('a22'), E('a22') + 0.4)}>
                    <rect x={760} y={180} width={400} height={90} rx={12} fill="rgba(8,10,20,0.8)" stroke={C.gold} strokeWidth={2} />
                    <text x={960} y={240} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.ink}>自信がある・ない</text>
                    <line x1={780} y1={226} x2={780 + 360 * ramp(t, S('a22') + 0.6, S('a22') + 1.2)} y2={226} stroke={C.crimsonHi} strokeWidth={7} />
                  </g>
                  {/* 好きになるほど光が強まる */}
                  <g transform="translate(240,240)" opacity={fadeWin(t, S('a23'), E('a23') + 0.4)}>
                    <text x={0} y={-20} fontFamily={SANS} fontSize={30} fill={C.gold}>好き</text>
                    <rect x={0} y={0} width={30} height={260} rx={15} fill="#2a3050" />
                    <rect x={0} y={260 - 260 * love} width={30} height={260 * love} rx={15} fill={C.crimsonHi} />
                  </g>
                  <text x={940} y={860} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.goldHi} opacity={fadeWin(t, S('a21') + 0.4, E('a21') + 0.4)}>自分の気持ち → 相手の気持ちに見える</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第1章14：食事の帰り道（横に歩く2人） */}
          <Shot t={t} w={win('a24', 'a25', 0.3, -2.0)} enter="whipR" exit="zoom" cam={[1.0, 1.0, 120, -120]}>
            <svg width={1920} height={1080}>
              <rect y={820} width={1920} height={260} fill="#141a30" />
              {Array.from({length: 8}, (_, i) => (
                <g key={i}>
                  <rect x={i * 260 + 40} y={420} width={200} height={400} fill="#0b1024" />
                  {[0, 1, 2, 3].map((k) => <rect key={k} x={i * 260 + 70 + (k % 2) * 80} y={460 + Math.floor(k / 2) * 120} width={50} height={70} fill={(i + k) % 3 ? 'rgba(255,217,138,0.5)' : 'rgba(255,217,138,0.12)'} />)}
                </g>
              ))}
              <Fig t={t} x={760} y={830} s={1.6} color={MAN} walk={1} />
              <Fig t={t} x={940} y={830} s={1.5} color={WOMAN} female walk={1} ph={0.8} />
              {[0, 1, 2].map((i) => {
                const p = ((t * 0.8 + i / 3) % 1);
                return <text key={i} x={860 + (i - 1) * 60} y={520 - p * 120} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.goldHi} opacity={(1 - p) * 0.9}>♪</text>;
              })}
            </svg>
          </Shot>

          {/* 第1章15：LINE。送信 → 時計が早回し → 翌日の昼すぎ、一行とスタンプ */}
          <Shot t={t} w={[E('a25') - 2.4, E('a27') + 0.4]} enter="zoom" exit="blur" cam={[1.0, 1.06]}>
            {(() => {
              const sent = pop(E('a25') - 1.8);
              const ff = ramp(t, S('a26'), S('a26') + 1.6);
              const reply = pop(S('a26') + 1.8), stamp = pop(S('a26') + 3.4);
              const hours = 23 + ff * 13.6;
              const hh = Math.floor(hours % 24), mm = Math.floor((hours % 1) * 60);
              const doubt = fadeWin(t, S('a27'), E('a27') + 0.4);
              return (
                <>
                  <Phone x={760} y={70} w={520} h={830}>
                    <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim}}>{ff > 0.98 ? '翌日' : ''}</div>
                    <div style={{position: 'absolute', right: 26, top: 120, opacity: sent, transform: `translateY(${(1 - sent) * 20}px)`, background: '#6fd36a', borderRadius: 26, padding: '18px 24px', fontFamily: SANS, fontSize: 30, whiteSpace: 'nowrap', color: '#102010'}}>今日は本当に楽しかった</div>
                    <div style={{position: 'absolute', right: 30, top: 210, fontFamily: SANS, fontSize: 22, color: C.dim, opacity: sent}}>既読</div>
                    <div style={{position: 'absolute', left: 22, top: 300, opacity: reply, transform: `translateY(${(1 - reply) * 20}px)`, background: '#f2f2f2', borderRadius: 26, padding: '18px 20px', fontFamily: SANS, fontSize: 27, whiteSpace: 'nowrap', color: '#222'}}>昨日はありがとうございました！</div>
                    <div style={{position: 'absolute', left: 40, top: 420, opacity: stamp, transform: `scale(${0.6 + 0.4 * stamp}) rotate(${(1 - stamp) * -20}deg)`}}>
                      <svg width={180} height={180}><rect x={10} y={10} width={160} height={160} rx={30} fill="#fff6d8" /><circle cx={90} cy={86} r={50} fill="#ffd36a" /><circle cx={72} cy={78} r={6} fill="#333" /><circle cx={108} cy={78} r={6} fill="#333" /><path d="M70,100 Q90,118 110,100" stroke="#333" strokeWidth={5} fill="none" /></svg>
                    </div>
                  </Phone>
                  {/* 時計（早回し） */}
                  <div style={{position: 'absolute', left: 1240, top: 200, opacity: fadeWin(t, S('a26') - 0.2, S('a26') + 3.4), fontFamily: SERIF, fontSize: 110, color: C.goldHi, textShadow: `0 0 26px ${C.gold}`}}>
                    {String(hh).padStart(2, '0')}:{String(mm).padStart(2, '0')}
                  </div>
                  <Tag x={1450} y={400} o={fadeWin(t, S('a26') + 1.6, S('a26') + 3.4)} text="翌日の昼すぎ" color={C.gold} w={420} />
                  {/* 違和感を打ち消す */}
                  <svg width={1920} height={1080} style={{position: 'absolute', opacity: doubt}}>
                    <g transform="translate(1460,560)">
                      <path d="M0,-80 L80,60 L-80,60 Z" fill="none" stroke={C.key} strokeWidth={8} opacity={1 - ramp(t, S('a27') + 2.2, S('a27') + 3.0)} />
                      <text textAnchor="middle" y={44} fontFamily={SERIF} fontSize={80} fill={C.key} opacity={1 - ramp(t, S('a27') + 2.2, S('a27') + 3.0)}>!</text>
                      <rect x={-200} y={100} width={400} height={80} rx={14} fill="rgba(8,10,20,0.85)" stroke={C.ink} strokeWidth={2} opacity={pop(S('a27') + 2.0)} />
                      <text textAnchor="middle" y={154} fontFamily={SERIFB} fontSize={36} fill={C.ink} opacity={pop(S('a27') + 2.0)}>忙しいだけだろう</text>
                    </g>
                  </svg>
                </>
              );
            })()}
          </Shot>

          {/* 第1章16：鏡。彼女を見ていたつもりが、映っていたのは自分（焦点が移る） */}
          <Shot t={t} w={win('a28', 'a29', 0.3, 0.9)} enter="blur" exit="fade" cam={[1.0, 1.15]}>
            {(() => {
              const rf = ramp(t, S('a28') + 1.0, S('a28') + 2.2);
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(960,500)">
                    <ellipse rx={300} ry={400} fill="#0e1428" stroke={C.gold} strokeWidth={12} />
                    <ellipse rx={280} ry={380} fill="rgba(160,190,230,0.08)" />
                    <g style={{filter: `blur(${rf * 10}px)`}} opacity={1 - 0.8 * rf}>
                      <Fig t={t} x={0} y={330} s={2.2} color={WOMAN} female />
                    </g>
                    <g style={{filter: `blur(${(1 - rf) * 10}px)`}} opacity={rf}>
                      <Fig t={t} x={0} y={330} s={2.2} color={MAN} />
                      <Heart x={80} y={-160} s={1.4} color={C.crimsonHi} />
                    </g>
                    <path d="M-200,-300 L-120,-360" stroke="rgba(255,255,255,0.35)" strokeWidth={10} strokeLinecap="round" />
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* ===== 第2章 ===== */}
          <ChapterCard t={t} a={S('c2')} b={E('c2') + 0.2} no="第2章" title="勘違いしている男性を、女性はどう見ているか" />

          {/* 第2章1：「大したことない」と肩をすくめる男 → 3つの減点スロット */}
          <Shot t={t} w={win('b01', 'b03', 0.3, 0.4)} enter="rise" exit="whipL" cam={[1.0, 1.06, 0, 0, 30, 0]}>
            {(() => {
              const sh = fadeWin(t, S('b01') - 0.4, S('b03') + 0.4);
              return (
                <svg width={1920} height={1080}>
                  <g opacity={sh}>
                    <Fig t={t} x={480} y={880} s={2.2} color={MAN} lean={Math.sin(t * 3) * 0.1} />
                    <ellipse cx={640} cy={400} rx={300} ry={100} fill="rgba(255,245,230,0.1)" stroke={C.ink} strokeWidth={3} />
                    <text x={640} y={418} textAnchor="middle" fontFamily={SERIFB} fontSize={54} fill={C.ink}>大したことはない</text>
                  </g>
                  <g transform={`translate(${1340 - 300 * ramp(t, S('b03'), S('b03') + 0.8)},500)`}>
                    {[0, 1, 2].map((i) => {
                      const p = pop(S('b03') + 0.6 + i * 0.4);
                      return (
                        <g key={i} transform={`translate(${(1 - p) * 300},${(i - 1) * 190})`} opacity={p}>
                          <rect x={-380} y={-75} width={760} height={150} rx={18} fill="rgba(20,26,48,0.9)" stroke={C.crimson} strokeWidth={4} />
                          <text x={-330} y={22} fontFamily={SANS} fontSize={56} fill={C.gold}>{i + 1}段階目</text>
                          <text x={320} y={28} textAnchor="end" fontFamily={SERIF} fontSize={80} fill={C.crimsonHi}>－</text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章2：パタパタ表示が「恋愛対象」→「リスク人物」にめくれる */}
          <Shot t={t} w={win('b04', 'b04', 0.3, 0.3)} enter="whipL" exit="drop" cam={[1.08, 1.0]}>
            {(() => {
              const from = '恋愛対象', to = 'リスク人物';
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{fontFamily: SANS, fontSize: 40, color: C.gold, letterSpacing: 10, marginBottom: 40}}>1段階目</div>
                  <div style={{display: 'flex', gap: 14}}>
                    {Array.from({length: 5}, (_, i) => {
                      const t0 = S('b04') + 1.3 + i * 0.08;
                      const p = ramp(t, t0, t0 + 0.35);
                      const ch = p < 0.5 ? from[i] ?? '' : to[i] ?? '';
                      const flipping = p > 0 && p < 1;
                      return (
                        <div key={i} style={{width: 190, height: 250, borderRadius: 14, background: '#111628', border: `3px solid ${p >= 1 ? C.crimsonHi : '#3a4266'}`, position: 'relative', overflow: 'hidden',
                          transform: `perspective(800px) rotateX(${flipping ? Math.sin(p * Math.PI) * 70 : 0}deg)`, boxShadow: p >= 1 ? `0 0 30px rgba(255,59,85,0.4)` : undefined}}>
                          <div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 4, background: '#05070f'}} />
                          <div style={{fontFamily: SERIF, fontSize: 150, lineHeight: '250px', textAlign: 'center', color: p >= 0.5 ? C.crimsonHi : C.ink}}>{ch}</div>
                        </div>
                      );
                    })}
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* 第2章3：笑顔・LINE・付箋は「潤滑油」（油さしに吸い込まれる） */}
          <Shot t={t} w={win('b05', 'b05', 0.3, 0.3)} enter="drop" exit="whipR" cam={[1.0, 1.06, 0, 60]}>
            <svg width={1920} height={1080}>
              {/* 歯車 */}
              {[[1200, 480, 170, 1], [1480, 650, 120, -1.4], [1060, 760, 100, -1.7]].map(([x, y, r, sp], i) => (
                <g key={i} transform={`translate(${x},${y}) rotate(${t * 40 * (sp as number)})`}>
                  {Array.from({length: 12}, (_, k) => <rect key={k} x={-14} y={-(r as number) - 26} width={28} height={40} rx={6} fill="#4a5378" transform={`rotate(${k * 30})`} />)}
                  <circle r={r as number} fill="#2a3050" stroke="#5a6488" strokeWidth={6} />
                  <circle r={(r as number) * 0.3} fill="#141a32" />
                </g>
              ))}
              {/* 油さし */}
              <g transform="translate(680,420) rotate(18)">
                <path d="M-120,0 Q-120,-120 0,-120 Q120,-120 120,0 L120,120 L-120,120 Z" fill={C.gold} />
                <path d="M110,-40 L360,-130 L366,-112 L120,-10 Z" fill={C.gold} />
              </g>
              {[0, 1, 2].map((i) => {
                const ph = (t * 1.2 + i / 3) % 1;
                return <ellipse key={i} cx={1010 + ph * 30} cy={330 + ph * 120} rx={8} ry={12} fill={C.goldHi} opacity={1 - ph} />;
              })}
              {['笑顔', '丁寧なLINE', '付箋のハート'].map((s, i) => {
                const p = pop(S('b05') + 0.8 + i * 0.9);
                return <text key={i} x={300} y={220 + i * 90} fontFamily={SERIFB} fontSize={44} fill={C.ink} opacity={p} transform={`translate(${(1 - p) * -60},0)`}>{s}</text>;
              })}
              <text x={680} y={680} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.goldHi} opacity={pop(S('b05') + 3.8)}>礼儀＝潤滑油</text>
            </svg>
          </Shot>

          {/* 第2章4：急な食事の誘い → 女性の警戒レーダー */}
          <Shot t={t} w={win('b06', 'b07', 0.3, 0.4)} enter="whipR" exit="zoomOut" cam={[1.0, 1.08, 0, -40]}>
            {(() => {
              const approach = ramp(t, S('b06') + 1.4, S('b06') + 4.2);
              const alert = ramp(t, S('b06') + 4.4, S('b06') + 5.0);
              return (
                <svg width={1920} height={1080}>
                  <rect y={860} width={1920} height={220} fill="#141a30" />
                  <Fig t={t} x={300 + approach * 760} y={880} s={1.8} color={MAN} walk={approach > 0 && approach < 1 ? 1 : 0} />
                  <Fig t={t} x={1500} y={880} s={1.8} color={WOMAN} female dir={-1} lean={-0.2 * alert} />
                  {[0, 1, 2].map((i) => {
                    const ph = (t * 0.9 + i / 3) % 1;
                    return <circle key={i} cx={1500} cy={560} r={60 + ph * 420} fill="none" stroke={C.crimsonHi} strokeWidth={4} opacity={alert * (1 - ph) * 0.8} />;
                  })}
                  <g transform="translate(1500,330)" opacity={alert}>
                    <path d="M0,-70 L70,50 L-70,50 Z" fill={C.crimson} stroke={C.crimsonHi} strokeWidth={5} />
                    <text textAnchor="middle" y={36} fontFamily={SERIF} fontSize={70} fill="#fff">!</text>
                  </g>
                  <g opacity={fadeWin(t, S('b06') + 1.0, S('b06') + 4.2)} transform={`translate(${380 + approach * 760},560)`}>
                    <rect x={-120} y={-50} width={240} height={80} rx={14} fill="rgba(255,245,230,0.12)" stroke={C.ink} strokeWidth={2} />
                    <text textAnchor="middle" y={4} fontFamily={SERIFB} fontSize={32} fill={C.ink}>2人で食事に</text>
                  </g>
                  {/* 判定のはんこ（2つ） */}
                  <foreignObject x={0} y={0} width={1920} height={1080}>
                    <div style={{position: 'relative', width: 1920, height: 1080}}>
                      <Stamp x={760} y={300} p={pop(S('b07') + 0.4, 0.25)} text="礼儀と好意の区別がつかない" size={46} rot={-8} />
                      <Stamp x={860} y={460} p={pop(S('b07') + 2.4, 0.25)} text="距離感を無視する" size={46} rot={6} />
                    </div>
                  </foreignObject>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章5：2段階目。笑顔の仮面にひびが入る */}
          <Shot t={t} w={win('b08', 'b09', 0.3, 0.3)} enter="punch" exit="iris" cam={[1.12, 1.0]}>
            {(() => {
              const cr = ramp(t, S('b08') + 1.2, S('b08') + 2.4);
              return (
                <svg width={1920} height={1080}>
                  <text x={960} y={170} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.gold} letterSpacing={10}>2段階目</text>
                  <g transform="translate(960,560)">
                    <ellipse rx={230} ry={290} fill="#efe4d6" />
                    <path d="M-110,-40 Q-70,-80 -30,-40" stroke="#3a2030" strokeWidth={10} fill="none" strokeLinecap="round" />
                    <path d="M30,-40 Q70,-80 110,-40" stroke="#3a2030" strokeWidth={10} fill="none" strokeLinecap="round" />
                    <path d="M-100,90 Q0,170 100,90" stroke="#5a2a30" strokeWidth={12} fill="none" strokeLinecap="round" />
                    <path d={`M20,-290 L-10,-180 L40,-90 L-20,20 L30,110 L-10,${110 + 180 * cr}`} stroke="#1a1020" strokeWidth={6} fill="none" strokeDasharray={`${cr * 700} 800`} />
                    <path d="M40,-90 L120,-60 M-20,20 L-110,40" stroke="#1a1020" strokeWidth={4} fill="none" opacity={cr} />
                  </g>
                  <text x={960} y={960} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill={C.crimsonHi} opacity={pop(S('b08') + 2.0)}>普通に笑えなくなる</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章6：温度計が「昨日」から「今日」へ急降下 */}
          <Shot t={t} w={win('b10', 'b11', 0.3, 0.3)} enter="iris" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const drop = ramp(t, S('b10') + 1.6, S('b10') + 2.8);
              const lv = 0.85 - 0.7 * drop;
              const col = drop > 0.5 ? COLD : C.key;
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(960,120)">
                    <rect x={-50} y={0} width={100} height={640} rx={50} fill="#141a32" stroke="rgba(255,245,230,0.6)" strokeWidth={4} />
                    <rect x={-28} y={20 + 600 * (1 - lv)} width={56} height={600 * lv} rx={28} fill={col} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
                    <circle cy={700} r={90} fill={col} stroke="rgba(255,245,230,0.6)" strokeWidth={4} />
                    {Array.from({length: 9}, (_, i) => <line key={i} x1={54} y1={60 + i * 64} x2={84} y2={60 + i * 64} stroke={C.dim} strokeWidth={3} />)}
                  </g>
                  <text x={640} y={290} textAnchor="end" fontFamily={SERIFB} fontSize={52} fill={C.key} opacity={1 - 0.6 * drop}>昨日まで</text>
                  <text x={1280} y={700} fontFamily={SERIFB} fontSize={52} fill={COLD} opacity={drop}>急にそっけない</text>
                  {/* 落ちる矢印 */}
                  <path d="M720,300 Q1000,440 1240,640" stroke={C.ink} strokeWidth={5} fill="none" strokeDasharray={`${drop * 700} 800`} opacity={0.7} />
                  <text x={960} y={1000} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.dim} opacity={fadeWin(t, S('b11'), E('b11') + 0.3)}>気まぐれではない</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章7：女性が床に線を引く（防衛線）。男側から見た「壁」 */}
          <Shot t={t} w={win('b12', 'b13', 0.3, 0.4)} enter="whipL" exit="flip" cam={[1.0, 1.1, -60, 60]}>
            {(() => {
              const line = ramp(t, S('b12') + 3.4, S('b12') + 5.4);
              return (
                <svg width={1920} height={1080}>
                  <rect y={820} width={1920} height={260} fill="#141a30" />
                  <Fig t={t} x={520} y={840} s={1.9} color={MAN} />
                  <Fig t={t} x={1380} y={840} s={1.9} color={WOMAN} female dir={-1} ph={0.4} />
                  {/* 防衛線（床から立ち上がる光の壁） */}
                  <rect x={950} y={840 - 620 * line} width={14} height={620 * line} fill={COLD} style={{filter: `drop-shadow(0 0 20px ${COLD})`}} />
                  <rect x={890} y={840 - 620 * line} width={134} height={620 * line} fill="rgba(127,216,255,0.08)" />
                  <ellipse cx={957} cy={840} rx={80 * line} ry={14} fill={COLD} opacity={0.6} />
                  {[['普通に接しただけなのに', 300], ['冷たくするしかない', 400]].map(([s, y], i) => (
                    <text key={i} x={1380} y={y as number} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink} opacity={pop(S('b12') + 1.0 + i * 1.6)}>{s}</text>
                  ))}
                  <text x={957} y={160} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={COLD} letterSpacing={8} opacity={line}>防衛線</text>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章8：3段階目。男は頭の中の映画に話しかけ、本人は横に立っている */}
          <Shot t={t} w={win('b14', 'b17', 0.3, 0.3)} enter="zoom" exit="whipR" cam={[1.0, 1.1, 0, -40]}>
            {(() => {
              const film = ramp(t, S('b15') + 0.2, S('b15') + 1.2);
              return (
                <svg width={1920} height={1080}>
                  <text x={960} y={140} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={C.gold} letterSpacing={10} opacity={fadeWin(t, S('b14') - 0.2, E('b15'))}>3段階目</text>
                  <Fig t={t} x={460} y={900} s={2.1} color={MAN} lean={0.1 * Math.sin(t * 4)} />
                  {/* 頭の中の映画（フィルム） */}
                  <g transform={`translate(${820},${320}) scale(${0.3 + 0.7 * film})`} opacity={film}>
                    <rect x={-60} y={-160} width={620} height={320} rx={16} fill="#1a1020" stroke={C.gold} strokeWidth={5} />
                    {Array.from({length: 9}, (_, i) => <rect key={i} x={-40 + i * 66} y={-150} width={30} height={20} rx={4} fill={C.gold} opacity={0.6} />)}
                    {Array.from({length: 9}, (_, i) => <rect key={i} x={-40 + i * 66} y={130} width={30} height={20} rx={4} fill={C.gold} opacity={0.6} />)}
                    <Heart x={140} y={-20} s={2.0 + 0.2 * Math.sin(t * 5)} color={C.crimsonHi} />
                    <Heart x={360} y={0} s={1.4} color={C.key} />
                    <text x={250} y={110} textAnchor="middle" fontFamily={SERIFB} fontSize={34} fill={C.ink}>脈ありストーリー</text>
                  </g>
                  {/* 話しかける線は映画へ */}
                  {[0, 1, 2].map((i) => {
                    const ph = (t * 1.4 + i / 3) % 1;
                    return <path key={i} d={`M${560 + ph * 60},${520 - ph * 80} q20,-20 0,-40`} stroke={C.ink} strokeWidth={4} fill="none" opacity={(1 - ph) * film} />;
                  })}
                  {/* 本人は横で引き気味 */}
                  <Fig t={t} x={1560} y={900} s={2.1} color={WOMAN} female dir={-1} lean={-0.25} ph={1.1} />
                  <text x={1560} y={380} textAnchor="middle" fontFamily={SERIFB} fontSize={38} fill={C.dim} opacity={fadeWin(t, S('b15'), E('b15') + 0.3)}>引き気味の間</text>
                  <text x={1560} y={380} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={COLD} opacity={fadeWin(t, S('b14') + 0.6, E('b14') + 0.3)}>目の前の私を見ていない</text>
                  <text x={1560} y={380} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={COLD} opacity={fadeWin(t, S('b17') + 0.4, E('b17') + 0.3)}>妄想に話しかけている</text>
                  <path d="M520,520 Q1000,420 1400,180" stroke={C.ink} strokeWidth={4} strokeDasharray="14 12" fill="none" opacity={0.6 * fadeWin(t, S('b14') + 0.8, E('b15'))} />
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章9：嫌悪感のメーターが振り切れる */}
          <Shot t={t} w={win('b18', 'b18', 0.3, 0.3)} enter="blur" exit="whipL" cam={[1.06, 1.0]}>
            {(() => {
              const v = ramp(t, S('b18') + 0.2, E('b18'));
              return (
                <svg width={1920} height={1080}>
                  <g transform="translate(960,640)">
                    {Array.from({length: 10}, (_, i) => (
                      <rect key={i} x={-460 + i * 94} y={-60} width={80} height={120} rx={10} fill={i / 10 < v ? `hsl(${30 - i * 3},90%,${55 - i * 2}%)` : '#1e2440'} />
                    ))}
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章10：断れない立場（組織図。部下と取引先の上に鍵） */}
          <Shot t={t} w={win('b19', 'b20', 0.3, 0.3)} enter="drop" exit="fade" cam={[1.0, 1.08, 0, 0, -20, 20]}>
            {(() => {
              const box = (x: number, y: number, s: string, col: string, p: number) => (
                <g transform={`translate(${x},${y})`} opacity={p}>
                  <rect x={-170} y={-60} width={340} height={120} rx={14} fill="#141a32" stroke={col} strokeWidth={4} />
                  <text textAnchor="middle" y={16} fontFamily={SERIFB} fontSize={44} fill={C.ink}>{s}</text>
                </g>
              );
              const lock = (x: number, y: number, p: number) => (
                <g transform={`translate(${x},${y}) scale(${p})`} opacity={p}>
                  <path d="M-26,0 L-26,-26 Q-26,-56 0,-56 Q26,-56 26,-26 L26,0" fill="none" stroke={C.crimsonHi} strokeWidth={9} />
                  <rect x={-40} y={-4} width={80} height={64} rx={10} fill={C.crimsonHi} />
                </g>
              );
              const smile = fadeWin(t, S('b20'), E('b20') + 0.4);
              return (
                <svg width={1920} height={1080}>
                  {box(960, 230, '上司', C.gold, pop(S('b19')))}
                  <path d="M960,290 L960,380 M560,380 L1360,380 M560,380 L560,470 M1360,380 L1360,470" stroke={C.gold} strokeWidth={4} fill="none" opacity={pop(S('b19') + 0.6)} />
                  {box(560, 530, '部下', WOMAN, pop(S('b19') + 0.8))}
                  {box(1360, 530, '取引先の担当者', WOMAN, pop(S('b19') + 1.4))}
                  {lock(560, 690, pop(S('b19') + 2.6, 0.3))}
                  {lock(1360, 690, pop(S('b19') + 2.8, 0.3))}
                  <g opacity={smile}>
                    {[560, 1360].map((x) => (
                      <g key={x} transform={`translate(${x},860)`}>
                        <circle r={60} fill="#efe4d6" />
                        <path d="M-28,10 Q0,34 28,10" stroke="#5a2a30" strokeWidth={6} fill="none" />
                        <circle cx={-20} cy={-14} r={5} fill="#3a2030" /><circle cx={20} cy={-14} r={5} fill="#3a2030" />
                        <path d="M50,-40 q12,20 0,34" stroke={COLD} strokeWidth={5} fill="none" />
                      </g>
                    ))}
                  </g>
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章11：積み上げた「信頼」の塔が崩れる */}
          <Shot t={t} w={win('b21', 'b21', 0.3, 0.3)} enter="whipR" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const fall = ramp(t, E('b21') - 1.4, E('b21') - 0.2);
              return (
                <svg width={1920} height={1080}>
                  <rect y={880} width={1920} height={200} fill="#141a30" />
                  {Array.from({length: 8}, (_, i) => {
                    const p = pop(S('b21') + i * 0.18, 0.3);
                    const dir = i % 2 ? 1 : -1;
                    const fx = fall * dir * (80 + i * 40), fy = fall * fall * (i * 20), fr = fall * dir * (20 + i * 8);
                    return (
                      <g key={i} transform={`translate(${960 + fx},${820 - i * 86 + fy - (1 - p) * 200}) rotate(${fr})`} opacity={p}>
                        <rect x={-150 + (i % 2) * 20} y={-40} width={300} height={80} rx={8} fill={i % 2 ? '#3a4266' : '#2a3050'} stroke={C.gold} strokeWidth={3} />
                        <text textAnchor="middle" x={(i % 2) * 20} y={14} fontFamily={SERIFB} fontSize={38} fill={C.ink}>信頼</text>
                      </g>
                    );
                  })}
                </svg>
              );
            })()}
          </Shot>

          {/* 第2章12：遠い昔（たき火）→ 現代の職場。天秤は逆に傾く */}
          <Shot t={t} w={win('b22', 'b23', 0.3, 2.0)} enter="whipR" exit="fade" cam={[1.0, 1.1, 120, -120]}>
            {(() => {
              const now = ramp(t, S('b23') - 0.2, S('b23') + 1.0);
              return (
                <svg width={1920} height={1080}>
                  {/* 昔 */}
                  <g transform="translate(420,640)" opacity={1 - 0.6 * now}>
                    {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40},60 Q${-60 + i * 40 + Math.sin(t * 8 + i) * 12},-40 ${-20 + i * 40},${-110 - 20 * Math.sin(t * 6 + i)} Q${20 + i * 40},-20 ${i * 40},60 Z`} fill={i === 1 ? C.goldHi : C.key} opacity={0.85} />)}
                    <rect x={-90} y={60} width={180} height={20} rx={8} fill="#5a3a20" />
                    <Fig t={t} x={-200} y={80} s={1.2} color="#8a7a6a" />
                    <text textAnchor="middle" y={200} fontFamily={SERIFB} fontSize={44} fill={C.ink}>遠い昔</text>
                  </g>
                  <path d="M700,620 L1180,620" stroke={C.gold} strokeWidth={5} strokeDasharray="16 12" />
                  <path d="M1180,600 L1220,620 L1180,640 Z" fill={C.gold} />
                  {/* 現代 */}
                  <g transform="translate(1500,640)" opacity={0.4 + 0.6 * now}>
                    <rect x={-160} y={-360} width={320} height={420} fill="#141a32" stroke="#3a4266" strokeWidth={4} />
                    {Array.from({length: 12}, (_, i) => <rect key={i} x={-130 + (i % 3) * 95} y={-330 + Math.floor(i / 3) * 95} width={60} height={60} fill={(i + Math.floor(t)) % 4 ? 'rgba(255,217,138,0.5)' : 'rgba(255,217,138,0.1)'} />)}
                    <text textAnchor="middle" y={200} fontFamily={SERIFB} fontSize={44} fill={C.ink}>現代の職場</text>
                  </g>
                  <g transform="translate(1500,170)" opacity={now}>
                    <text textAnchor="middle" fontFamily={SERIFB} fontSize={48} fill={C.crimsonHi}>本能のまま動けば</text>
                  </g>
                </svg>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 衝撃の光 */}
        {flash > 0.01 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.55, mixBlendMode: 'screen'}} />}

        {/* 強調テロップ */}
        {TEL.map((x, i) => (
          <Telop key={i} t={t} a={x.a} b={x.b} parts={x.parts} size={x.size ?? 100} y={x.y ?? 440} />
        ))}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu6A: React.FC<Body6AProps> = (p) => {
  useFonts();
  return <Body6A {...p} />;
};
