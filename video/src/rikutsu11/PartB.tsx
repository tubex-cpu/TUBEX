// 恋と欲の化学 rikutsu-011「色気が出る男と、ただのおじさん」パートB（第2章「写真1枚で、女性に選ばれる男と捨てられる男」・第3章「色気の正体は『脱力』」）。
// 文ごとの時間は episodes/rikutsu-011-sex-appeal/video/partB_timeline.json。台本は 03_script_narration.txt（v1.3）。
// 011 の工夫（このパート）：
//   ①「同じ人影の左右比較」：顔・服・髪型が同じ男を左右に並べ、姿勢だけを変える（開いた写真／縮こまった写真、ふんぞり返る上司／力の抜けた男、浅く座る／深く座る）
//   ②「力みメーター」：画面右端の縦のゲージ。力んだ場面で赤く上がり、脱力で下がって金色に落ち着く
//   ③「いいね」の30個のハートが、1つずつ開いた写真と縮こまった写真に振り分けられて飛ぶ
// 絵はすべて SVG/HTML の自作（外部の画像・実在アプリの画面なし。プロフィール画面は架空の汎用画面でアプリ名なし）。
// 画面の数字は台本にあるものだけ（2枚・30回・26回・144回・1段階・2倍・3つ・ゼロ）。研究の場面は実験写真を装わない図にする。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, rng, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Bust, Heart, Tag, Stamp, Say, ChapterCard, Slam, slamLands, SW, Telop2, TType, BigPhone, CountUp, useBokeh,
  APP, NG, MAN, WOMAN,
} from '../rikutsu10/Kit10';

export type Body11BProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const AMBER = '#ffb062';
const JACKET = '#2f3b5e', JACKET2 = '#25304e', SHIRT = '#e9e2d2', HAIR = '#16141c', SKIN = MAN, PANTS = '#1b2136', SHOE = '#0d0f18';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(lerp(v, b[i], cl(k))).toString(16).padStart(2, '0')).join('');
};

// =====================================================================
// 同じ男（顔なし）。髪の分け目・紺のジャケット・白いシャツ・深紅のネクタイは、どの姿勢でも同じ
// =====================================================================
type Pose = {open?: number; shrink?: number; puff?: number; cross?: number; flip?: number; tense?: number};
const Head: React.FC<{t: number; ph: number; tilt?: number; bow?: number}> = ({t, ph, tilt = 0, bow = 0}) => (
  <g transform={`rotate(${Math.sin(t * 0.9 + ph) * 3 + tilt}) scale(1,${1 - 0.1 * bow})`}>
    <ellipse cx={-35} cy={-36} rx={6} ry={11} fill={SKIN} />
    <ellipse cx={35} cy={-36} rx={6} ry={11} fill={SKIN} />
    <ellipse cx={0} cy={-40} rx={34} ry={41} fill={SKIN} />
    {/* 横分けの髪（同じ人物の目印） */}
    <path d="M-36,-34 Q-40,-86 2,-84 Q40,-84 37,-36 Q33,-62 12,-64 Q-6,-70 -14,-60 Q-24,-52 -36,-34 Z" fill={HAIR} />
    <path d="M-14,-62 Q-4,-74 14,-66" stroke="rgba(255,255,255,0.18)" strokeWidth={2} fill="none" />
    {/* うつむくと頭頂の髪が多く見える */}
    {bow > 0 && <path d={`M-35,-40 Q-36,-84 0,-84 Q36,-84 35,-40 Q18,${-40 + 22 * bow} 0,${-36 + 26 * bow} Q-18,${-40 + 22 * bow} -35,-40 Z`} fill={HAIR} opacity={cl(bow * 1.4)} />}
  </g>
);
/** 立った男（正面）。x,y は足元。高さ約 480 */
const StandFig: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; o?: number; gray?: number; aura?: number; auraColor?: string} & Pose> = ({t, x, y, s = 1, ph = 0, o = 1, gray = 0, aura = 0, auraColor = C.goldHi, open = 0, shrink = 0, puff = 0, cross = 0, flip = 0, tense = 0}) => {
  const br = Math.sin(t * 1.6 + ph) * 2.2;
  const trem = tense * Math.sin(t * 31 + ph) * 1.2;
  const hipY = -215;
  const sy = -380 - 12 * puff - 12 * tense + 30 * shrink + br;
  const sw = 62 + 12 * open - 22 * shrink + 14 * puff;
  const leg = 22 + 40 * open - 12 * shrink + 34 * puff;
  const a1 = lerp(6 + 46 * open - 12 * shrink + 30 * puff + Math.sin(t * 1.3 + ph) * 3, 8, cross);
  const a2 = lerp(12 * open - 72 * shrink - 100 * puff, -96, cross);
  const a1R = lerp(a1, 160, flip), a2R = lerp(a2, 72, flip);
  const arm = (u: number, f: number, front?: boolean) => (
    <g transform={`rotate(${u})`}>
      <line x1={0} y1={0} x2={0} y2={92} stroke={front ? JACKET2 : JACKET} strokeWidth={30} strokeLinecap="round" />
      <g transform={`translate(0,92) rotate(${f})`}>
        <line x1={0} y1={0} x2={0} y2={80} stroke={front ? JACKET2 : JACKET} strokeWidth={26} strokeLinecap="round" />
        <rect x={-14} y={74} width={28} height={10} rx={3} fill={SHIRT} />
        <circle cx={0} cy={96} r={14} fill={SKIN} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x + trem},${y}) scale(${s})`} opacity={o} style={gray ? {filter: `grayscale(${gray}) brightness(${1 - 0.3 * gray})`} : undefined}>
      {aura > 0 && <ellipse cx={0} cy={-250} rx={230} ry={300} fill={auraColor} opacity={0.22 * aura} style={{filter: 'blur(40px)'}} />}
      <ellipse cx={0} cy={4} rx={90 + leg} ry={14} fill="#000" opacity={0.35} />
      {/* 脚 */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <line x1={d * 16} y1={hipY} x2={d * leg} y2={-14} stroke={PANTS} strokeWidth={36} strokeLinecap="round" />
          <ellipse cx={d * (leg + 10)} cy={-6} rx={26} ry={12} fill={SHOE} />
        </g>
      ))}
      {/* 胴（ジャケット・シャツ・ネクタイ） */}
      <path d={`M-44,${hipY + 10} L44,${hipY + 10} L${sw},${sy + 22} Q${sw},${sy} ${sw - 22},${sy} L${-sw + 22},${sy} Q${-sw},${sy} ${-sw},${sy + 22} Z`} fill={JACKET} />
      <path d={`M-18,${sy} L18,${sy} L0,${sy + 84} Z`} fill={SHIRT} />
      <path d={`M-6,${sy + 10} L6,${sy + 10} L5,${sy + 86} L0,${sy + 98} L-5,${sy + 86} Z`} fill={C.crimson} />
      <path d={`M-18,${sy} L-2,${sy + 110} M18,${sy} L2,${sy + 110}`} stroke="rgba(255,255,255,0.22)" strokeWidth={3} fill="none" />
      <circle cx={0} cy={sy + 136} r={4} fill="rgba(255,255,255,0.35)" />
      {/* 首と頭 */}
      <rect x={-12} y={sy - 30} width={24} height={36} rx={6} fill={SKIN} />
      <g transform={`translate(0,${sy - 18 + 36 * shrink - 8 * puff}) scale(${1 - 0.06 * shrink})`}><Head t={t} ph={ph} bow={shrink} /></g>
      {/* 腕（組んだ腕は胸の前） */}
      <g transform={`translate(${-sw + 12},${sy + 16})`}>{arm(a1, a2, cross > 0.5)}</g>
      <g transform={`translate(${sw - 12},${sy + 16}) scale(-1,1)`}>{arm(a1R, a2R, cross > 0.5)}</g>
    </g>
  );
};

/** 肘掛け椅子に座った男（正面）。puff：ふんぞり返る上司 / relax：力の抜けた男。hl：光らせる場所 */
const SeatFront: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; o?: number; puff?: number; relax?: number; hl?: 'back' | 'elbow' | 'shoulder' | 'none'; hlP?: number; leak?: number}> = ({t, x, y, s = 1, ph = 0, o = 1, puff = 0, relax = 0, hl = 'none', hlP = 0, leak = 0}) => {
  const br = Math.sin(t * 1.5 + ph) * 2;
  const hipY = -230;
  const sy = -430 - 16 * puff + 16 * relax + br;
  const sw = 64 + 16 * puff;
  const kx = 46 + 96 * puff + 26 * relax, fx = kx + 26 * puff + 8 * relax;
  const a1 = lerp(lerp(8, 10, puff), 62, relax), a2 = lerp(lerp(-10, -98, puff), -32, relax);
  const neck = 30 + 10 * relax - 14 * puff;
  const ua = 92 - 30 * puff;  // 腕を組むと肘が上がり、前腕が胸の前に来る
  const arm = (u: number, f: number) => (
    <g transform={`rotate(${u})`}>
      <line x1={0} y1={0} x2={0} y2={ua} stroke={puff > 0.5 ? JACKET2 : JACKET} strokeWidth={30} strokeLinecap="round" />
      <g transform={`translate(0,${ua}) rotate(${f})`}>
        <line x1={0} y1={0} x2={0} y2={78} stroke={puff > 0.5 ? JACKET2 : JACKET} strokeWidth={puff > 0.5 ? 30 : 26} strokeLinecap="round" />
        <circle cx={0} cy={92} r={14} fill={SKIN} />
      </g>
    </g>
  );
  const ring = (cx: number, cy: number, rx: number, ry: number) => <ellipse cx={cx} cy={cy} rx={rx * (1 + 0.04 * Math.sin(t * 5))} ry={ry} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={hlP} strokeDasharray="12 8" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {/* 椅子 */}
      <rect x={-150} y={-600} width={300} height={400} rx={40} fill="#3a2230" stroke="rgba(217,179,106,0.45)" strokeWidth={3} />
      {hl === 'back' && <rect x={-150} y={-600} width={300} height={400} rx={40} fill={C.goldHi} opacity={0.16 * hlP} />}
      <rect x={-160} y={-236} width={320} height={44} rx={14} fill="#4a2c3c" />
      {[-1, 1].map((d) => <rect key={d} x={d > 0 ? 150 : -206} y={-330} width={56} height={30} rx={12} fill="#4a2c3c" stroke="rgba(217,179,106,0.4)" strokeWidth={2} />)}
      {[-1, 1].map((d) => <rect key={d} x={d > 0 ? 160 : -196} y={-300} width={36} height={110} fill="#2a1822" />)}
      {[-1, 1].map((d) => <line key={d} x1={d * 130} y1={-192} x2={d * 140} y2={-10} stroke="#2a1822" strokeWidth={14} />)}
      <ellipse cx={0} cy={4} rx={200 + kx} ry={14} fill="#000" opacity={0.35} />
      {/* 脚（ももは手前に向くので短く見える） */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <line x1={d * 24} y1={hipY} x2={d * kx} y2={-190} stroke={PANTS} strokeWidth={44} strokeLinecap="round" />
          <line x1={d * kx} y1={-190} x2={d * fx} y2={-18} stroke={PANTS} strokeWidth={36} strokeLinecap="round" />
          <ellipse cx={d * (fx + 12)} cy={-8} rx={28} ry={12} fill={SHOE} />
        </g>
      ))}
      {/* 胴 */}
      <path d={`M-50,${hipY + 6} L50,${hipY + 6} L${sw},${sy + 22} Q${sw},${sy} ${sw - 22},${sy} L${-sw + 22},${sy} Q${-sw},${sy} ${-sw},${sy + 22} Z`} fill={JACKET} />
      <path d={`M-18,${sy} L18,${sy} L0,${sy + 84} Z`} fill={SHIRT} />
      <path d={`M-6,${sy + 10} L6,${sy + 10} L5,${sy + 86} L0,${sy + 98} L-5,${sy + 86} Z`} fill={C.crimson} />
      <rect x={-12} y={sy - neck} width={24} height={neck + 6} rx={6} fill={SKIN} />
      <g transform={`translate(0,${sy - neck + 12})`}><Head t={t} ph={ph} tilt={relax * 7 * Math.sin(t * 0.5 + 1)} /></g>
      {puff > 0.5 && <path d={`M${-sw},${sy + 10} Q${-sw - 14},${sy - 20} ${-sw + 8},${sy - 30} M${sw},${sy + 10} Q${sw + 14},${sy - 20} ${sw - 8},${sy - 30}`} stroke={NG} strokeWidth={4} fill="none" opacity={0.7 * (puff - 0.5) * 2} />}
      <g transform={`translate(${-sw + 12},${sy + 16})`}>{arm(a1, a2)}</g>
      <g transform={`translate(${sw - 12},${sy + 16}) scale(-1,1)`}>{arm(a1, a2)}</g>
      {hl === 'elbow' && <>{ring(-170, -322, 60, 40)}{ring(170, -322, 60, 40)}</>}
      {hl === 'shoulder' && ring(0, sy - 10, sw + 40, 60)}
      {leak > 0 && Array.from({length: 14}, (_, i) => {
        const q = ((t * 0.35 + i / 14) % 1);
        return <circle key={i} cx={Math.sin(i * 2.3 + t * 0.8) * (60 + q * 120)} cy={sy + 120 - q * 380} r={4 + (i % 3) * 3} fill={C.goldHi} opacity={leak * Math.sin(Math.PI * q) * 0.9} style={{filter: `drop-shadow(0 0 8px ${C.goldHi})`}} />;
      })}
    </g>
  );
};

/** 椅子に座った男（横から。右向き）。depth：0＝端に浅く 1＝深く。hunch：背中が丸まる。clench：膝の上で手を握る。phone：スマホを見る。pocket：スマホをしまう 0〜1 */
const SeatSide: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; o?: number; depth?: number; hunch?: number; clench?: number; phone?: number; pocket?: number; gray?: number; aura?: number; hlHand?: number}> = ({t, x, y, s = 1, ph = 0, o = 1, depth = 0, hunch = 0, clench = 0, phone = 0, pocket = 0, gray = 0, aura = 0, hlHand = 0}) => {
  const br = Math.sin(t * 1.5 + ph) * 1.6;
  const hx = lerp(70, -64, depth), hipY = -200;
  const lean = lerp(0, -14, depth) + 20 * hunch;
  // 腕：ひじ掛け（脱力）/ 膝の上で握る / スマホ
  const base1 = lerp(-6, 8, depth), base2 = lerp(-40, -84, depth);
  let u = lerp(base1, -38, clench), f = lerp(base2, -36, clench);
  u = lerp(u, -30, phone); f = lerp(f, -118, phone);
  const peek = phone * (0.75 + 0.25 * Math.sin(t * 2.2));
  const fist = clench * (1 + 0.08 * Math.sin(t * 20));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} style={gray ? {filter: `grayscale(${gray}) brightness(${1 - 0.3 * gray})`} : undefined}>
      {aura > 0 && <ellipse cx={0} cy={-260} rx={240} ry={260} fill={C.goldHi} opacity={0.13 * aura} style={{filter: 'blur(50px)'}} />}
      <ellipse cx={20} cy={4} rx={230} ry={14} fill="#000" opacity={0.35} />
      {/* 椅子（横から） */}
      <path d="M-124,-206 L-150,-520" stroke="#4a2c3c" strokeWidth={26} strokeLinecap="round" />
      <rect x={-130} y={-212} width={250} height={34} rx={10} fill="#4a2c3c" stroke="rgba(217,179,106,0.4)" strokeWidth={2} />
      <line x1={-110} y1={-180} x2={-116} y2={-6} stroke="#2a1822" strokeWidth={14} />
      <line x1={100} y1={-180} x2={106} y2={-6} stroke="#2a1822" strokeWidth={14} />
      <rect x={-120} y={-310} width={190} height={20} rx={8} fill="#4a2c3c" opacity={0.95} />
      <line x1={50} y1={-292} x2={56} y2={-212} stroke="#2a1822" strokeWidth={10} />
      {/* 脚 */}
      <line x1={hx} y1={hipY} x2={hx + 150} y2={hipY + 4} stroke={PANTS} strokeWidth={44} strokeLinecap="round" />
      <line x1={hx + 150} y1={hipY + 4} x2={hx + 150 - 10 * hunch} y2={-20} stroke={PANTS} strokeWidth={36} strokeLinecap="round" />
      <ellipse cx={hx + 172 - 10 * hunch} cy={-10} rx={34} ry={12} fill={SHOE} />
      {/* 胴（腰から上が傾く） */}
      <g transform={`translate(${hx},${hipY}) rotate(${lean})`}>
        <path d={`M-30,10 L30,10 L${30 + 6 * hunch},-150 Q${28 - 30 * hunch},${-200 + br} ${0 - 10 * hunch},${-200 + br} L-14,${-200 + br} Q${-36 - 44 * hunch},${-190 + 30 * hunch} ${-34 - 20 * hunch},-110 Z`} fill={JACKET} />
        <path d={`M18,${-196 + br} L34,${-196 + br} L30,-120 Z`} fill={SHIRT} />
        <g transform={`translate(${6 + 16 * hunch},${-206 + br + 14 * hunch}) rotate(${22 * hunch + 30 * phone - 6 * depth})`}>
          <rect x={-12} y={-26} width={24} height={34} rx={6} fill={SKIN} />
          <g transform="translate(4,-14)"><Head t={t} ph={ph} /></g>
        </g>
        {/* スマホがポケットの位置に入る */}
        {pocket > 0 && pocket < 1 && <rect x={-6} y={-40 + 60 * pocket} width={20} height={36} rx={4} fill="#11151f" stroke="rgba(255,255,255,0.5)" strokeWidth={2} opacity={1 - pocket} />}
        <g transform={`translate(0,${-176 + br})`}>
          <g transform={`rotate(${u})`}>
            <line x1={0} y1={0} x2={0} y2={96} stroke={JACKET2} strokeWidth={30} strokeLinecap="round" />
            <g transform={`translate(0,96) rotate(${f})`}>
              <line x1={0} y1={0} x2={0} y2={80} stroke={JACKET2} strokeWidth={26} strokeLinecap="round" />
              <circle cx={0} cy={94} r={14 * (1 + 0.15 * fist)} fill={SKIN} />
              {fist > 0.05 && <path d="M-10,88 L10,88 M-10,96 L10,96" stroke="#8a93a8" strokeWidth={2.5} opacity={clench} />}
              {hlHand > 0 && <circle cx={0} cy={94} r={40 + 4 * Math.sin(t * 6)} fill="none" stroke={NG} strokeWidth={4} strokeDasharray="10 7" opacity={hlHand} />}
              {phone > 0.05 && (
                <g transform="translate(0,104) rotate(90)" opacity={cl(phone * 2)}>
                  <rect x={-34} y={-18} width={68} height={36} rx={6} fill="#11151f" stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
                  <rect x={-28} y={-12} width={56} height={24} rx={3} fill="#7fb8ff" opacity={0.35 + 0.5 * peek} />
                </g>
              )}
            </g>
          </g>
        </g>
      </g>
    </g>
  );
};

// =====================================================================
// 011 の新しい工夫：力みメーター（画面右端）。v：0＝脱力（金）〜1＝力み（赤）
// =====================================================================
const TenseMeter: React.FC<{t: number; v: number; o: number}> = ({t, v, o}) => {
  if (o <= 0) return null;
  const Hh = 420, top = 170, x = 1812;
  const col = v < 0.35 ? C.goldHi : v < 0.6 ? mix(C.goldHi, C.key, (v - 0.35) / 0.25) : mix(C.key, C.crimsonHi, (v - 0.6) / 0.4);
  const jit = v > 0.6 ? Math.sin(t * 37) * 3 * (v - 0.6) / 0.4 : 0;
  const fillH = Hh * cl(v + jit / Hh);
  const state = v > 0.6 ? '力んでいる' : v < 0.3 ? '脱力' : '';
  return (
    <div style={{position: 'absolute', left: x - 50, top: top - 70, width: 100, opacity: o, textAlign: 'center'}}>
      <div style={{fontFamily: SANS, fontSize: 26, color: C.ink, letterSpacing: 4}}>力み</div>
      <div style={{position: 'relative', margin: '14px auto 0', width: 44, height: Hh, borderRadius: 22, background: 'rgba(8,10,20,0.65)', border: '2px solid rgba(243,236,224,0.4)', overflow: 'hidden'}}>
        {[0.25, 0.5, 0.75].map((k) => <div key={k} style={{position: 'absolute', left: 6, right: 6, top: Hh * k, height: 2, background: 'rgba(243,236,224,0.2)'}} />)}
        <div style={{position: 'absolute', left: 4, right: 4, bottom: 4, height: Math.max(0, fillH - 8), borderRadius: 18, background: `linear-gradient(0deg, ${col}, ${col}cc)`, boxShadow: `0 0 ${18 + (v > 0.6 ? 10 * Math.abs(Math.sin(t * 6)) : 0)}px ${col}`}} />
      </div>
      <div style={{height: 40, marginTop: 12, fontFamily: SANS, fontSize: 24, color: col, letterSpacing: 2, whiteSpace: 'nowrap', marginLeft: -40, marginRight: -40}}>{state}</div>
    </div>
  );
};
/** キーフレーム（秒, 値）を滑らかにつなぐ */
const keyed = (t: number, ks: [number, number][]) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    const [a, va] = ks[i - 1], [b, vb] = ks[i];
    if (t <= b) return lerp(va, vb, ramp(t, a, b));
  }
  return ks[ks.length - 1][1];
};

// =====================================================================
// 写真・プロフィール画面（架空の汎用画面。アプリ名なし）
// =====================================================================
/** 写真の枠（壁の前に立つ同じ男）。pose で姿勢だけを変える */
const Photo: React.FC<{t: number; x: number; y: number; w?: number; h?: number; o?: number; open?: number; shrink?: number; ph?: number; gray?: number; glow?: number; label?: string; labelColor?: string; tilt?: number; dx?: number}> = ({t, x, y, w = 420, h = 540, o = 1, open = 0, shrink = 0, ph = 0, gray = 0, glow = 0, label, labelColor = C.goldHi, tilt = 0, dx = 0}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2 + dx, top: y, width: w, opacity: o, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'relative', width: w, height: h, borderRadius: 14, overflow: 'hidden', background: 'linear-gradient(170deg, #5b5363 0%, #3a3444 60%, #2a2532 100%)', border: `6px solid ${glow ? mix('#f3ece0', C.goldHi, glow) : '#f3ece0'}`,
        boxShadow: glow ? `0 0 ${30 + 40 * glow}px rgba(255,217,138,${0.55 * glow})` : '0 18px 40px rgba(0,0,0,0.55)', filter: gray ? `grayscale(${gray}) brightness(${1 - 0.35 * gray})` : undefined}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h * 0.16, background: 'rgba(0,0,0,0.25)'}} />
        <div style={{position: 'absolute', left: w * 0.6, top: h * 0.04, width: 160, height: 160, borderRadius: 80, background: 'rgba(255,214,160,0.35)', filter: 'blur(30px)'}} />
        <svg width={w} height={h} style={{position: 'absolute'}}>
          <StandFig t={t} x={w / 2} y={h * 0.95} s={h / 620} open={open} shrink={shrink} ph={ph} />
        </svg>
      </div>
      {label && <div style={{marginTop: 16, textAlign: 'center', fontFamily: SANS, fontSize: 34, color: labelColor, letterSpacing: 4, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
/** プロフィール画面（BigPhone の中、390×780）。名前や文は灰色の行にして中身を作らない */
const ProfileScreen: React.FC<{t: number; open?: number; shrink?: number; ph?: number; like?: number; gray?: number; swipe?: number}> = ({t, open = 0, shrink = 0, ph = 0, like = 0, gray = 0, swipe = 0}) => (
  <div style={{position: 'absolute', inset: 0, transform: `translateX(${swipe * 460}px) rotate(${swipe * 18}deg)`, transformOrigin: '50% 120%'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: i === 1 ? 46 : 10, height: 10, borderRadius: 5, background: i === 1 ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.3)'}} />)}
    </div>
    <div style={{position: 'absolute', left: 20, top: 72, width: 350, height: 470, borderRadius: 22, overflow: 'hidden', filter: gray ? `grayscale(${gray}) brightness(${1 - 0.35 * gray})` : undefined}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg, #5b5363 0%, #3a3444 60%, #2a2532 100%)'}} />
      <svg width={350} height={470} style={{position: 'absolute'}}><StandFig t={t} x={175} y={452} s={0.78} open={open} shrink={shrink} ph={ph} /></svg>
    </div>
    <div style={{position: 'absolute', left: 32, top: 562, width: 170, height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.7)'}} />
    <div style={{position: 'absolute', left: 32, top: 600, width: 300, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.25)'}} />
    <div style={{position: 'absolute', left: 32, top: 624, width: 240, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.25)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 664, display: 'flex', justifyContent: 'center', gap: 60}}>
      <div style={{width: 84, height: 84, borderRadius: 42, border: '3px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={34} height={34} viewBox="-17 -17 34 34"><path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke="rgba(255,255,255,0.6)" strokeWidth={5} strokeLinecap="round" /></svg>
      </div>
      <div style={{width: 84, height: 84, borderRadius: 42, border: `3px solid ${APP}`, background: like ? `rgba(255,90,122,${0.85 * like})` : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.18 * like * Math.sin(Math.PI * cl(like))})`, boxShadow: like ? `0 0 ${30 * like}px ${APP}` : undefined}}>
        <svg width={40} height={40} viewBox="-20 -20 40 40"><path d="M0,-5 C-6,-15 -19,-10 -17,1 C-16,8 -5,13 0,18 C5,13 16,8 17,1 C19,-10 6,-15 0,-5 Z" fill={like > 0.3 ? '#fff' : APP} /></svg>
      </div>
    </div>
  </div>
);

// ---------- 30個の「いいね」が左右に振り分けられる ----------
const RIGHT_IDX = new Set([6, 14, 22, 28]);  // 縮こまった写真へ行く4つ（30−26）
const heartArrived = (t: number, a0: number, gap: number, flight: number) => {
  let L = 0, R = 0;
  for (let i = 0; i < 30; i++) if (t >= a0 + i * gap + flight) (RIGHT_IDX.has(i) ? R++ : L++);
  return [L, R] as const;
};

// ---------- 144回のデート（小さなテーブルが並ぶ） ----------
const DateGrid: React.FC<{t: number; a: number; dur: number; x: number; y: number}> = ({t, a, dur, x, y}) => {
  const n = Math.floor(144 * out3(cl((t - a) / dur)));
  return (
    <g transform={`translate(${x},${y})`}>
      {Array.from({length: 144}, (_, i) => {
        const c = i % 16, r0 = Math.floor(i / 16);
        const on = i < n;
        return (
          <g key={i} transform={`translate(${c * 52},${r0 * 52})`} opacity={on ? 1 : 0.12}>
            <circle cx={0} cy={0} r={9} fill={on ? AMBER : 'rgba(255,255,255,0.4)'} />
            <circle cx={-15} cy={0} r={5} fill={on ? MAN : 'rgba(255,255,255,0.4)'} />
            <circle cx={15} cy={0} r={5} fill={on ? WOMAN : 'rgba(255,255,255,0.4)'} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- 今夜から変える3つ（チェックリスト） ----------
const List3: React.FC<{t: number; x: number; y: number; items: string[]; at: number[]; w?: number}> = ({t, x, y, items, at, w = 820}) => {
  const cur = at.reduce((k, a, i) => (t >= a ? i : k), -1);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: '30px 36px 22px', borderRadius: 14, background: 'linear-gradient(160deg, rgba(36,26,22,0.92), rgba(10,8,12,0.92))', border: `1.5px solid ${C.gold}`, boxShadow: '0 0 50px rgba(255,176,98,0.18)'}}>
      <div style={{fontFamily: SANS, fontSize: 32, color: AMBER, letterSpacing: 8}}>今夜から変える3つ</div>
      <div style={{height: 1, background: `linear-gradient(90deg, ${C.gold}, transparent)`, margin: '16px 0 10px'}} />
      {items.map((s2, i) => {
        const ap = ramp(t, at[i] - 0.5, at[i] - 0.1), ck = ramp(t, at[i] + 0.4, at[i] + 0.8);
        const on = i === cur;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, height: 92, opacity: 0.25 + 0.75 * ap, borderRadius: 10, padding: '0 12px', background: on ? 'rgba(255,190,120,0.12)' : 'transparent'}}>
            <svg width={52} height={52} style={{flexShrink: 0}}>
              <rect x={3} y={3} width={46} height={46} rx={8} fill="none" stroke={on ? C.goldHi : 'rgba(255,245,230,0.6)'} strokeWidth={3} />
              <path d="M11,27 L22,38 L42,12" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={56} strokeDashoffset={56 * (1 - ck)} />
            </svg>
            <span style={{fontFamily: SANS, fontSize: 30, color: C.gold, width: 30, flexShrink: 0}}>{i + 1}</span>
            <span style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{s2}</span>
          </div>
        );
      })}
    </div>
  );
};

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number};

// ---------- 本体 ----------
export const Body11B: React.FC<Body11BProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;

  // ---- 強調テロップ（約3分15秒で8個。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '223', a: S('223') + 0.05, b: E('223') + 0.45, parts: [['色気を消す', false], ['最悪の一手', true]], type: 'stamp', size: 100},
    {id: '313', a: S('313') + 0.05, b: E('313') + 0.3, parts: [['開いているのに、', false], ['力んでいない', true]], type: 'title', size: 92},
    {id: '319', a: S('319') + 0.0, b: E('319') + 0.3, parts: [['この人、今、', false], ['頑張ってるな', true]], type: 'chat', size: 96},
    {id: '330', a: S('330') + 0.05, b: E('330') + 0.3, parts: [['今夜から変えるのは、', false], ['たった3つ', true]], type: 'serif', size: 100},
  ];
  const SL: SlamT[] = [
    {id: '216', a: S('216') - 0.05, b: E('216') + 0.45, rows: [[['いちばん効いていたのは', false]], [['体の開き方', true]]], size: 112},
    {id: '218', a: S('218') + 0.05, b: E('219') + 0.4, rows: [[['女性が見ているのは、', false], ['顔ではなく', false]], [['体の開き方', true]]], size: 104},
    {id: '301', a: S('301') - 0.05, b: E('301') + 0.45, rows: [[['色気の正体は、', false]], [['脱力', true]]], size: 120, mode: 'zoom'},
    {id: '321', a: S('321') + 0.0, b: E('321') + 0.4, rows: [[['色気を出そうとする男に、', false]], [['色気は', false], ['ありません', true]]], size: 104},
  ];
  const winAll = [...TT.map((x) => ({a: x.a, b: x.b})), ...SL.map((x) => ({a: x.a, b: x.b}))];
  const dim = Math.max(0, ...winAll.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
  ];

  // ---- いいねの振り分け（209）と山場の揺れ ----
  const HA = S('209') + 0.3, HGAP = 0.085, HFLY = 0.55;
  const [nL, nR] = heartArrived(t, HA, HGAP, HFLY);
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [at('209', 0.92), S('306') + 0.15, at('320', 0.4), at('328', 0.55)];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.5 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.8 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 9) : 0)));
  const bokeh = useBokeh(1102, 22);

  // ---- 力みメーター（221 から第3章の終わりまで） ----
  const tense = keyed(t, [
    [S('221'), 0.3], [S('222') + 0.3, 0.45], [E('222'), 0.85], [E('223'), 0.9],
    [S('301'), 0.5], [S('302') + 0.6, 0.9], [S('303') + 0.2, 0.9], [E('303'), 0.12],
    [S('305') + 0.3, 0.2], [E('305'), 0.95], [E('307'), 0.95],
    [S('308') + 0.2, 0.95], [E('308'), 0.15], [E('311'), 0.08], [E('313'), 0.08],
    [S('314') + 0.4, 0.3], [E('315'), 0.6], [E('316'), 0.75], [E('317'), 0.92], [E('320'), 0.95],
    [S('322') + 0.3, 0.95], [E('322'), 0.1],
    [S('323') + 0.3, 0.35], [E('325'), 0.7], [E('326'), 0.92], [E('329'), 0.9],
    [S('331') + 0.4, 0.9], [E('331'), 0.6], [E('332'), 0.35], [E('333'), 0.15], [E('334'), 0.06],
  ]);
  const meterO = fadeWin(t, S('221') - 0.3, E('223') + 0.4, 0.4) + fadeWin(t, S('301') - 0.2, duration - 0.6, 0.4);

  const g = {
    A1: win('201', '201', 0.3, 0.35),
    A2: win('202', '202'),
    B1: win('203', '205'),
    B2: win('206', '206', 0.3, 0.4),
    C1: win('207', '208'),
    C2: win('209', '210', 0.3, 0.4),
    D1: win('211', '212'),
    E1: win('213', '214'),
    E2: win('215', '216', 0.35, 0.2),
    E3: win('217', '219', 0.4, 0.2),
    F1: win('220', '220', 0.3, 0.35),
    G1: win('221', '223'),
    I1: win('301', '303', 0.2, 0.35),
    J1: win('304', '307'),
    K1: win('308', '313', 0.35, 0.3),
    L1: win('314', '317'),
    L2: win('318', '319'),
    L3: win('320', '320', 0.3, 0.5),
    M1: win('321', '322', 0.2, 0.35),
    N1: win('323', '327'),
    N2: win('328', '329'),
    O1: win('330', '334', 0.3, 0.6),
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 400} warm={0.45 + 0.25 * Math.sin(t * 0.07)} />
          {/* 夜のバーの琥珀色の差し色 */}
          <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${50 + 20 * Math.sin(t * 0.05)}% 40%, ${AMBER}14 0%, transparent 70%)`}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={i % 3 ? AMBER : b.c} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          <ChapterCard t={t} a={0} b={E('c2') + 0.25} no="第2章" num="02" title={['写真1枚で、女性に', '選ばれる男と捨てられる男']} size={76} color={AMBER} />
          <ChapterCard t={t} a={S('c3') - 0.2} b={E('c3') + 0.2} no="第3章" num="03" title={['色気の正体は「脱力」', '力む男ほど、色気が消える']} size={76} color={C.goldHi} />

          {/* ===== 201：色気＝容姿？ に線が引かれ、写真1枚が浮かぶ ===== */}
          <Shot t={t} w={g.A1} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const a = S('201');
              return (
                <>
                  <Photo t={t} x={1300} y={170} w={430} h={560} o={r(a + 0.9, 0.6)} open={0.5} ph={1} tilt={4 + Math.sin(t * 0.8) * 1.5} glow={0.4} />
                  <Tag x={600} y={300} o={r(a + 0.1)} text="色気 ＝ 容姿？" color={C.goldHi} size={72} w={760} strike={r(a + 1.0, 0.5)} />
                  <Label o={r(a + 1.8)} x={600} y={470} text={<>写真<span style={{color: C.goldHi}}>1枚</span>の実験</>} size={64} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 202：アメリカの研究チームが、実際の出会い系アプリで実験 ===== */}
          <Shot t={t} w={g.A2} enter="whipL" exit="fade" cam={[1.02, 1.08, 20, -20]}>
            {(() => {
              const a = S('202');
              return (
                <>
                  <BigPhone x={1250} y={470} s={0.9} glow={0.35}><ProfileScreen t={t} open={0.3} ph={2} like={0} /></BigPhone>
                  <Label o={r(a + 0.1)} x={600} y={300} text="アメリカの研究チーム" size={64} />
                  <Tag x={600} y={430} o={r(a + 0.9)} text="実際の出会い系アプリで実験" color={APP} size={46} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 203〜205：同じ人物の写真2枚。開いた写真／縮こまった写真 ===== */}
          <Shot t={t} w={g.B1} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('203'), b = S('204'), c = S('205');
              const op = ramp(t, b + 0.3, b + 2.0), sh = ramp(t, c + 0.3, c + 1.8);
              return (
                <>
                  <Label o={r(a + 0.1)} x={960} y={60} text={<>同じ人物の写真<span style={{color: C.goldHi}}>2枚</span></>} size={60} />
                  <Photo t={t} x={620} y={180} o={r(a + 0.3)} open={op} ph={1} glow={0.6 * fadeWin(t, b, c, 0.4)} label={t > b + 0.4 ? '体を広げた写真' : undefined} labelColor={C.goldHi} />
                  <Photo t={t} x={1300} y={180} o={r(a + 0.5)} shrink={sh} ph={1} glow={0.6 * fadeWin(t, c, E('205') + 0.4, 0.4)} label={t > c + 0.4 ? '縮こまった写真' : undefined} labelColor="#9fb0d0" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 206：顔も・服も・髪型も同じ。違うのは姿勢だけ ===== */}
          <Shot t={t} w={g.B2} enter="fade" exit="zoom" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('206');
              const rows: [string, number][] = [['顔', a + 0.2], ['服', a + 0.75], ['髪型', a + 1.3]];
              const diff = r(at('206', 0.5), 0.5);
              return (
                <>
                  <Photo t={t} x={560} y={150} o={1} open={1} ph={1} glow={0.5 * diff} />
                  <Photo t={t} x={1360} y={150} o={1} shrink={1} ph={1} />
                  {rows.map(([s, k], i) => (
                    <div key={s} style={{position: 'absolute', left: 960 - 150, top: 220 + i * 100, width: 300, textAlign: 'center', opacity: r(k, 0.35) * (1 - 0.6 * diff), fontFamily: SANS, fontSize: 44, color: C.ink, letterSpacing: 4}}>
                      {s}<span style={{color: C.goldHi, marginLeft: 14}}>＝</span><span style={{fontSize: 34, color: C.dim, marginLeft: 10}}>同じ</span>
                    </div>
                  ))}
                  <div style={{position: 'absolute', left: 960 - 170, top: 560, width: 340, textAlign: 'center', opacity: diff, transform: `scale(${0.8 + 0.2 * out3(diff)})`}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 4}}>違うのは</div>
                    <div style={{fontFamily: SERIF, fontSize: 64, color: C.key, letterSpacing: 4, textShadow: '0 0 30px rgba(255,90,30,0.6)'}}>姿勢だけ</div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 207〜208：2枚をアプリの利用者にランダムに見せる ===== */}
          <Shot t={t} w={g.C1} enter="zoom" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('207');
              const phones = [300, 740, 1180, 1620];
              return (
                <>
                  {phones.map((px, i) => {
                    const sw = Math.floor((t - a) * 2.2 + i * 1.3);
                    const isOpen = (sw + i) % 2 === 0;
                    return (
                      <BigPhone key={i} x={px} y={470} s={0.62} o={r(a + i * 0.15)} glow={0.2}>
                        <ProfileScreen t={t} open={isOpen ? 1 : 0} shrink={isOpen ? 0 : 1} ph={1} />
                      </BigPhone>
                    );
                  })}
                  <Label o={r(a + 0.2) * (1 - r(S('208') - 0.1))} x={960} y={46} text={<>利用者に<span style={{color: C.goldHi}}>ランダム</span>に見せる</>} size={54} />
                  <Label o={r(S('208') + 0.1)} x={960} y={46} text={<>結果は、<span style={{color: C.key}}>残酷なほど</span>はっきり</>} size={54} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 209〜210：30個のいいねが振り分けられる → 26回は開いた写真。縮こまった写真はスルー ===== */}
          <Shot t={t} w={g.C2} enter="whipL" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const c = S('210');
              const thru = r(c + 0.2, 0.7);
              const done = r(HA + 29 * HGAP + HFLY, 0.4);
              return (
                <>
                  <Photo t={t} x={420} y={250} w={360} h={470} open={1} ph={1} glow={cl(nL / 26)} />
                  <Photo t={t} x={1500} y={250} w={360} h={470} shrink={1} ph={1} gray={thru} />
                  <Svg>
                    {/* いいねの出どころ（中央上） */}
                    <circle cx={960} cy={140} r={44} fill="none" stroke={APP} strokeWidth={3} opacity={0.6} />
                    <Heart x={960} y={130} s={1} color={APP} o={0.9} />
                    {Array.from({length: 30}, (_, i) => {
                      const t0 = HA + i * HGAP, p = cl((t - t0) / HFLY);
                      if (p <= 0 || p >= 1) return null;
                      const right = RIGHT_IDX.has(i);
                      const tx = right ? 1500 : 420, ty = 360;
                      const k = out3(p);
                      const hx = lerp(960, tx, k), hy = lerp(150, ty, k) - Math.sin(Math.PI * p) * 120;
                      return <Heart key={i} x={hx} y={hy} s={0.7} color={APP} o={1} />;
                    })}
                  </Svg>
                  {/* 中央：30回のうち */}
                  <div style={{position: 'absolute', left: 960 - 260, top: 260, width: 520, textAlign: 'center'}}>
                    <div style={{fontFamily: SANS, fontSize: 34, color: C.dim, letterSpacing: 6}}>「いいね」</div>
                    <div style={{fontFamily: SERIF, fontSize: 96, color: C.ink}}>{nL + nR}<span style={{fontSize: 44, marginLeft: 8}}>回</span></div>
                    <div style={{marginTop: 30, opacity: done, transform: `scale(${0.8 + 0.2 * out3(done)})`}}>
                      <div style={{fontFamily: SANS, fontSize: 32, color: C.ink, letterSpacing: 4}}>30回のうち</div>
                      <div style={{fontFamily: SERIF, fontSize: 84, color: C.goldHi, textShadow: `0 0 30px ${C.gold}`}}>← 26回</div>
                      <div style={{fontFamily: SANS, fontSize: 30, color: C.goldHi, letterSpacing: 2}}>体を開いた写真</div>
                    </div>
                  </div>
                  {/* 各写真の下の数 */}
                  <div style={{position: 'absolute', left: 420 - 200, top: 790, width: 400, textAlign: 'center', fontFamily: SERIF, fontSize: 80, color: C.goldHi, textShadow: `0 0 30px ${C.gold}`}}>{nL}<span style={{fontSize: 38, marginLeft: 8, color: C.ink}}>回</span></div>
                  <div style={{position: 'absolute', left: 1500 - 200, top: 790, width: 400, textAlign: 'center', fontFamily: SERIF, fontSize: 80, color: '#9fb0d0', opacity: 1 - 0.4 * thru}}>{nR}<span style={{fontSize: 38, marginLeft: 8, color: C.ink}}>回</span></div>
                  <div style={{position: 'absolute', left: 1500 - 200, top: 440, width: 400}}><Stamp x={200} y={0} p={r(c + 0.9, 0.3)} text="スルー" size={70} color="#9fb0d0" rot={-12} /></div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 211〜212：めくるのは一瞬。その一瞬で「開いているか、閉じているか」 ===== */}
          <Shot t={t} w={g.D1} enter="fade" exit="whipL" cam={[1.0, 1.07, -20, 20]}>
            {(() => {
              const a = S('211'), b = S('212');
              const k = Math.floor((t - a) * 2.2);
              const ph = ((t - a) * 2.2) % 1;
              const isOpen = k % 2 === 0;
              const two = r(b + 0.6, 0.5);
              return (
                <>
                  <BigPhone x={560} y={460} s={0.9} glow={0.3}>
                    <ProfileScreen t={t} open={isOpen ? 1 : 0} shrink={isOpen ? 0 : 1} ph={1} swipe={ph > 0.7 ? -(ph - 0.7) / 0.3 : 0} />
                  </BigPhone>
                  <Label o={r(a + 0.2) * (1 - two)} x={1300} y={300} text={<>めくるのは<span style={{color: C.key}}>一瞬</span></>} size={80} />
                  <div style={{position: 'absolute', left: 1300 - 330, top: 250, width: 660, opacity: two, display: 'flex', justifyContent: 'space-between'}}>
                    {[['開いている', C.goldHi, isOpen], ['閉じている', '#9fb0d0', !isOpen]].map(([s, col, on], i) => (
                      <div key={i} style={{width: 300, padding: '26px 0', textAlign: 'center', borderRadius: 16, border: `3px solid ${on ? col : 'rgba(255,255,255,0.2)'}`, background: on ? 'rgba(255,214,150,0.1)' : 'rgba(8,10,20,0.6)', fontFamily: SERIF, fontSize: 52, color: on ? (col as string) : C.dim, boxShadow: on ? `0 0 30px ${col}66` : undefined}}>{s as string}</div>
                    ))}
                  </div>
                  <Label o={two} x={1300} y={460} text="女性はその一瞬で感じ取る" size={46} color={C.ink} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 213〜214：スピードデート。144回を録画 ===== */}
          <Shot t={t} w={g.E1} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('213'), b = S('214');
              return (
                <>
                  <Label o={r(a + 0.1)} x={960} y={60} text={<>実際に会う<span style={{color: AMBER}}>スピードデート</span></>} size={60} />
                  <Svg>
                    <g opacity={1 - r(b - 0.2, 0.5)}>
                      <ellipse cx={960} cy={700} rx={260} ry={40} fill="#2a1e1a" stroke="rgba(255,176,98,0.5)" strokeWidth={2} />
                      <Bust t={t} x={700} y={560} s={1.5} color={MAN} />
                      <Bust t={t} x={1220} y={560} s={1.5} color={WOMAN} female ph={2} />
                      <circle cx={960} cy={690} r={60} fill={AMBER} opacity={0.15 + 0.05 * Math.sin(t * 3)} style={{filter: 'blur(16px)'}} />
                    </g>
                    <g opacity={r(b - 0.2, 0.5)}><DateGrid t={t} a={b} dur={2.2} x={150} y={300} /></g>
                  </Svg>
                  {/* 録画中の印 */}
                  <div style={{position: 'absolute', left: 120, top: 220, display: 'flex', alignItems: 'center', gap: 12, opacity: r(b) * (0.6 + 0.4 * Math.sin(t * 6)), fontFamily: SANS, fontSize: 30, color: '#fff', letterSpacing: 4}}>
                    <div style={{width: 22, height: 22, borderRadius: 11, background: NG}} />録画
                  </div>
                  <div style={{position: 'absolute', left: 1020, top: 330, width: 760, opacity: r(b)}}>
                    <CountUp t={t} a={b} to={144} unit="回のデート" size={170} dur={2.2} />
                  </div>
                  <Tag x={1400} y={620} o={r(at('214', 0.5))} text="「また会いたい」につながる仕草は？" color={AMBER} size={38} w={740} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 215〜216：いくつもの仕草のカード → いちばん効いていたのは、たった1つ ===== */}
          <Shot t={t} w={g.E2} enter="fade" exit="zoom" cam={[1.0, 1.06]}>
            {(() => {
              const a = S('215');
              const cards = [['好意を示す', '仕草'], ['強さを見せる', '仕草'], ['？'], ['？'], ['？']];
              const pick = r(at('215', 0.62), 0.6);
              return (
                <>
                  {cards.map((s, i) => {
                    const cx = 260 + i * 350, p = r(a + i * 0.25, 0.4);
                    const isPick = i === 2;
                    const fade = isPick ? 0 : pick;
                    return (
                      <div key={i} style={{position: 'absolute', left: cx - 150, top: 300 + Math.sin(t * 1.3 + i) * 6 - (isPick ? 40 * pick : 0), width: 300, height: 380, borderRadius: 20, opacity: p * (1 - 0.75 * fade),
                        transform: `scale(${isPick ? 1 + 0.12 * pick : 1 - 0.06 * fade})`, background: isPick ? `linear-gradient(160deg, rgba(70,50,20,${0.6 + 0.3 * pick}), rgba(20,14,8,0.95))` : 'linear-gradient(160deg, #1d2440, #0c1020)',
                        border: `3px solid ${isPick ? mix('#6d7387', C.goldHi, pick) : 'rgba(255,255,255,0.25)'}`, boxShadow: isPick ? `0 0 ${60 * pick}px rgba(255,217,138,0.6)` : '0 12px 30px rgba(0,0,0,0.5)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
                        <div style={{fontFamily: SERIF, fontSize: s.length > 1 ? 40 : 110, color: isPick ? C.goldHi : C.ink, lineHeight: 1.5, whiteSpace: 'nowrap'}}>{isPick && pick > 0.5 ? '1つ' : s.map((x, j) => <div key={j}>{x}</div>)}</div>
                      </div>
                    );
                  })}
                  <Label o={pick} x={960} y={150} text={<>いちばん効いていたのは、<span style={{color: C.goldHi}}>たった1つ</span></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 217：体の開きが1段階大きくなるごとに、また会いたいのチャンスがほぼ2倍 ===== */}
          <Shot t={t} w={g.E3} enter="rise" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const a = S('217');
              const b1 = r(a + 0.3, 0.7), b2 = r(at('217', 0.55), 0.9);
              const base = 180;
              return (
                <>
                  <Svg>
                    <line x1={340} y1={800} x2={1560} y2={800} stroke="rgba(255,245,230,0.5)" strokeWidth={3} />
                    {/* 段：小さな開き → 1段階大きな開き */}
                    <rect x={560} y={800 - base * b1} width={260} height={base * b1} rx={10} fill="rgba(255,176,98,0.35)" stroke={AMBER} strokeWidth={3} />
                    <rect x={1100} y={800 - 2 * base * b2} width={260} height={2 * base * b2} rx={10} fill="rgba(255,217,138,0.55)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${20 * b2}px ${C.gold})`}} />
                    <StandFig t={t} x={690} y={800 - base * b1 - 8} s={0.42} open={0.25} ph={1} o={b1} />
                    <StandFig t={t} x={1230} y={800 - 2 * base * b2 - 8} s={0.42} open={0.9} ph={1} o={b2} aura={b2} />
                    {/* 1段階 の矢印 */}
                    <path d={`M840,${560} Q960,${470} 1080,${520}`} fill="none" stroke={C.goldHi} strokeWidth={5} strokeDasharray="14 10" opacity={b2} />
                    <path d="M1062,505 L1084,522 L1058,532" fill="none" stroke={C.goldHi} strokeWidth={5} opacity={b2} />
                  </Svg>
                  <Label o={b2} x={960} y={420} text={<>開き <span style={{color: C.goldHi}}>＋1段階</span></>} size={40} />
                  <Label o={b1} x={690} y={830} text="小さな開き" size={34} color={C.dim} font={SANS} />
                  <Label o={b2} x={1230} y={830} text="1段階大きな開き" size={34} color={C.goldHi} font={SANS} />
                  <div style={{position: 'absolute', left: 1400, top: 300, width: 440, opacity: b2}}>
                    <div style={{fontFamily: SANS, fontSize: 30, color: C.dim, letterSpacing: 2, textAlign: 'center'}}>「また会いたい」のチャンス</div>
                    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline'}}>
                      <span style={{fontFamily: SANS, fontSize: 44, color: C.ink, marginRight: 6}}>ほぼ</span>
                      <CountUp t={t} a={at('217', 0.62)} to={2} unit="倍" size={150} dur={0.9} />
                    </div>
                  </div>
                  <Label o={r(a + 0.1)} x={960} y={70} text={<>体の開きが<span style={{color: C.goldHi}}>1段階</span>大きくなるごとに</>} size={54} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 220：顔と違って、体の開き方は今日から変えられる ===== */}
          <Shot t={t} w={g.F1} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('220');
              const turn = r(at('220', 0.45), 1.4);
              return (
                <>
                  <Svg>
                    <StandFig t={t} x={560} y={900} s={1.25} open={turn} shrink={1 - turn} ph={1} aura={turn} />
                  </Svg>
                  <Tag x={1240} y={260} o={r(a + 0.2)} text="顔は、そのまま" color="rgba(255,255,255,0.4)" size={46} w={560} fg={C.dim} />
                  <Tag x={1240} y={420} o={r(at('220', 0.45))} text="体の開き方は、今日から変えられる" color={C.goldHi} size={48} w={900} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 221〜222：「よし、胸を張って堂々と」→ 力みメーターが上がる ===== */}
          <Shot t={t} w={g.G1} enter="whipL" exit="zoom" cam={[1.0, 1.07, 0, -30]}>
            {(() => {
              const a = S('221'), b = S('222');
              const pf = r(b + 0.2, 1.6);
              return (
                <>
                  <Svg><StandFig t={t} x={700} y={900} s={1.25} puff={pf} tense={pf} ph={1} /></Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.2))} x={1250} y={300} text={<>多くの男がやる<span style={{color: C.key}}>勘違い</span></>} size={66} />
                  <Say x={1250} y={250} p={r(b + 0.05, 0.4)} lines={['「よし、胸を張って、', '堂々とすればいいんだな」']} size={46} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== 302〜303：胸を張って威張る（×）→ 力を抜いて、ゆったり場所を取る ===== */}
          <Shot t={t} w={g.I1} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('302'), b = S('303');
              const pf = r(a + 0.4, 1.2) * (1 - r(b - 0.1, 1.0));
              const rl = r(b, 1.2);
              return (
                <>
                  <Svg><StandFig t={t} x={760} y={900} s={1.25} puff={pf} tense={pf} open={rl} ph={1} aura={rl} /></Svg>
                  <Tag x={1320} y={260} o={r(a + 0.2)} text="胸を張って、肩をいからせる" color={NG} size={44} w={760} strike={r(at('302', 0.75), 0.5)} />
                  <Tag x={1320} y={420} o={r(b + 0.1)} text="力を抜いて、ゆったり場所を取る" color={C.goldHi} size={44} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 304〜307：ふんぞり返る上司 → ただの威圧 →「偉そうなおじさん」の完成 ===== */}
          <Shot t={t} w={g.J1} enter="whipL" exit="fade" cam={[1.0, 1.06, 30, -30]}>
            {(() => {
              const a = S('304'), b = S('305');
              const pf = r(b + 0.2, 1.4);
              return (
                <>
                  <Svg>
                    <ellipse cx={760} cy={880} rx={520} ry={60} fill={NG} opacity={0.08 * pf} />
                    <SeatFront t={t} x={760} y={900} s={1.08} puff={pf} ph={1} />
                  </Svg>
                  <Label o={r(a + 0.05) * (1 - r(b + 0.4))} x={760} y={60} text="思い出してください" size={56} />
                  <Label o={r(b + 0.4)} x={760} y={60} text={<>ふんぞり返る<span style={{color: NG}}>上司</span></>} size={60} />
                  <div style={{position: 'absolute', left: 1380 - 200, top: 330, width: 400}}><Stamp x={200} y={0} p={r(S('306') + 0.1, 0.3)} text="威圧" size={96} color={NG} rot={-10} /></div>
                  <Tag x={1380} y={500} o={r(S('307') + 0.1)} text="「偉そうなおじさん」の完成" color={NG} size={42} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 308〜312：同じ男を左右に。ふんぞり返る上司（赤）／力の抜けた男（金） ===== */}
          <Shot t={t} w={g.K1} enter="fade" exit="fade" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const a = S('308');
              const hl: ['back' | 'elbow' | 'shoulder' | 'none', number] =
                t >= S('311') - 0.1 ? ['shoulder', r(S('311'))] : t >= S('310') - 0.1 ? ['elbow', r(S('310'))] : t >= S('309') - 0.1 ? ['back', r(S('309'))] : ['none', 0];
              const all = r(S('312'), 0.6);
              return (
                <>
                  <Svg>
                    <SeatFront t={t} x={480} y={940} s={1.0} puff={1} ph={1} o={1 - 0.45 * r(a + 0.6)} />
                    <SeatFront t={t} x={1260} y={940} s={1.0} relax={r(a + 0.3, 1.2)} ph={1} hl={all > 0 ? 'none' : hl[0]} hlP={hl[1]} leak={all} />
                  </Svg>
                  <Label o={r(a)} x={480} y={70} text={<span style={{color: NG}}>力んだ男</span>} size={52} />
                  <Label o={r(a + 0.3)} x={1260} y={70} text={<span style={{color: C.goldHi}}>力の抜けた男</span>} size={52} />
                  <Tag x={1260} y={150} o={fadeWin(t, S('309'), E('309') + 0.3, 0.3)} text="背もたれに体を預ける" color={C.goldHi} size={38} w={600} />
                  <Tag x={1260} y={150} o={fadeWin(t, S('310'), E('310') + 0.3, 0.3)} text="肘掛けにそっと置く" color={C.goldHi} size={38} w={600} />
                  <Tag x={1260} y={150} o={fadeWin(t, S('311'), E('311') + 0.3, 0.3)} text="肩が落ち、首に力が入らない" color={C.goldHi} size={38} w={640} />
                  <Tag x={1260} y={150} o={fadeWin(t, S('312'), E('312') + 0.6, 0.3)} text="体は開いているのに、力みがない" color={C.goldHi} size={38} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 314〜317：色気を出そうとする男（背筋を伸ばす・声を作る・キメ顔で髪をかき上げる） ===== */}
          <Shot t={t} w={g.L1} enter="whipL" exit="fade" cam={[1.0, 1.06, -20, 10]}>
            {(() => {
              const a = S('314'), b = S('315'), c = S('316'), d = S('317');
              const st = r(b + 0.1, 0.6), fl = r(d + 0.3, 0.9) * (1 - 0.3 * Math.max(0, Math.sin((t - d) * 2)));
              const step = t >= d - 0.1 ? 2 : t >= c - 0.1 ? 1 : t >= b - 0.1 ? 0 : -1;
              const steps = ['背筋を伸ばす', '声を低く作る', 'キメ顔で髪をかき上げる'];
              return (
                <>
                  <Svg>
                    <StandFig t={t} x={620} y={900} s={1.2} tense={st} puff={0.4 * st} flip={fl} ph={1} />
                    <Bust t={t} x={1480} y={640} s={1.2} color={WOMAN} female ph={2} o={r(a + 0.3)} />
                    {/* 低く作った声（波） */}
                    {step === 1 && Array.from({length: 3}, (_, i) => {
                      const q = ((t - c) * 1.2 + i / 3) % 1;
                      return <path key={i} d={`M${760 + q * 300},${430 - 40} q30,40 0,80`} fill="none" stroke={C.key} strokeWidth={5} opacity={(1 - q) * 0.8} />;
                    })}
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.2))} x={1100} y={110} text={<>色気を<span style={{color: C.key}}>出そうとする男</span></>} size={60} />
                  <div style={{position: 'absolute', left: 980, top: 120, width: 640}}>
                    {steps.map((s, i) => (
                      <div key={s} style={{marginBottom: 16, opacity: step >= i ? (step === i ? 1 : 0.45) : 0, transform: `translateX(${step >= i ? 0 : 30}px)`, fontFamily: SERIFB, fontSize: 44, color: step === i ? C.key : C.ink, letterSpacing: 2, whiteSpace: 'nowrap'}}>
                        <span style={{fontFamily: SANS, fontSize: 30, color: C.dim, marginRight: 16}}>{i + 1}</span>{s}
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 318：本人はつもりでも、女性には全部バレている ===== */}
          <Shot t={t} w={g.L2} enter="fade" exit="fade" cam={[1.02, 1.08, 30, 0]}>
            {(() => {
              const a = S('318');
              return (
                <>
                  <Svg>
                    <StandFig t={t} x={620} y={900} s={1.2} tense={1} puff={0.4} flip={0.85} ph={1} />
                    <Bust t={t} x={1450} y={640} s={1.3} color={WOMAN} female ph={2} />
                    <line x1={1380} y1={560} x2={760} y2={420} stroke={WOMAN} strokeWidth={3} strokeDasharray="10 12" opacity={r(a + 0.4) * 0.7} strokeDashoffset={-t * 40} />
                  </Svg>
                  <Tag x={620} y={120} o={r(a + 0.1)} text="本人は、色気を出しているつもり" color={C.key} size={40} w={720} />
                  <Tag x={1450} y={300} o={r(at('318', 0.55))} text="全部バレている" color={WOMAN} size={48} w={500} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 320：その瞬間、色気はゼロ ===== */}
          <Shot t={t} w={g.L3} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('320');
              const drop = r(a + 0.3, 0.8);
              return (
                <>
                  <Svg><StandFig t={t} x={560} y={900} s={1.1} tense={1} puff={0.4} flip={0.85} ph={1} gray={drop} /></Svg>
                  <div style={{position: 'absolute', left: 1000, top: 300, width: 640}}>
                    <div style={{fontFamily: SANS, fontSize: 38, color: C.ink, letterSpacing: 6, marginBottom: 14}}>色気</div>
                    <div style={{width: 640, height: 50, borderRadius: 25, background: 'rgba(8,10,20,0.6)', border: '2px solid rgba(243,236,224,0.4)', overflow: 'hidden'}}>
                      <div style={{width: `${(1 - drop) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.gold}, ${C.goldHi})`, boxShadow: `0 0 20px ${C.goldHi}`}} />
                    </div>
                    <div style={{marginTop: 20, fontFamily: SERIF, fontSize: 120, color: C.key, opacity: drop, textShadow: '0 0 40px rgba(255,90,30,0.7)', letterSpacing: 8}}>ゼロ</div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 322：色気は、出すものではなく、力を抜いたときに勝手に漏れ出る ===== */}
          <Shot t={t} w={g.M1} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('322');
              const rl = r(a + 0.1, 1.0);
              return (
                <>
                  <Svg><SeatFront t={t} x={700} y={890} s={0.95} relax={rl} ph={1} leak={r(at('322', 0.4), 0.8)} /></Svg>
                  <Tag x={1350} y={260} o={r(a + 0.2)} text="出すもの" color="rgba(255,255,255,0.4)" size={52} w={420} fg={C.dim} strike={r(a + 0.9, 0.4)} />
                  <Label o={r(at('322', 0.45))} x={1350} y={420} text={<>力を抜くと、<br /><span style={{color: C.goldHi}}>勝手に漏れ出る</span></>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 323〜327：どこでバレる？ 座り方。浅く腰かけ、背中が丸まり、手を握り、スマホを何度も見る ===== */}
          <Shot t={t} w={g.N1} enter="whipL" exit="fade" cam={[1.0, 1.06, 20, -10]}>
            {(() => {
              const a = S('323'), b = S('324'), c = S('325'), d = S('326'), e = S('327');
              const hu = r(c + 0.2, 1.0);
              const cn = r(d + 0.1, 0.6) * (1 - r(e, 0.4));
              const phn = e <= t ? (Math.sin((t - e) * 3.2 - 1.2) > -0.2 ? 1 : 0.2) * r(e, 0.4) : 0;
              const tags: [string, number, number][] = [['椅子の端に浅く、背中が丸まる', c, d], ['膝の上で手を握りしめる', d, e], ['スマホを何度も見る', e, E('327') + 0.4]];
              return (
                <>
                  <Svg><SeatSide t={t} x={470} y={920} s={1.2} depth={0} hunch={hu} clench={cn} phone={phn} hlHand={cn * fadeWin(t, d, e + 0.2, 0.3)} ph={1} /></Svg>
                  <Label o={r(a + 0.1) * (1 - r(b - 0.1))} x={1280} y={260} text={<>力が抜けていない男は、<br /><span style={{color: C.key}}>どこでバレる？</span></>} size={60} />
                  <Label o={r(b + 0.1) * (1 - r(c - 0.1))} x={1280} y={300} text={<>いちばん分かりやすいのは<span style={{color: C.goldHi}}>座り方</span></>} size={54} />
                  {tags.map(([s, a0, b0], i) => <Tag key={i} x={1280} y={260 + i * 120} o={r(a0 + 0.1) * (t < b0 ? 1 : 0.5)} text={s} color={t < b0 ? NG : 'rgba(255,255,255,0.3)'} size={40} w={720} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 328〜329：第2章の「縮こまった写真」と同じ姿 →「この人、自信がないんだな」 ===== */}
          <Shot t={t} w={g.N2} enter="fade" exit="zoom" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('328'), b = S('329');
              const pin = r(a + 0.4, 0.7);
              return (
                <>
                  <Svg><SeatSide t={t} x={520} y={900} s={1.15} depth={0} hunch={1} clench={0.6} ph={1} /></Svg>
                  <Photo t={t} x={1080} y={200} w={360} h={470} shrink={1} ph={1} o={pin} dx={(1 - out3(pin)) * 400} tilt={5} label="第2章の「縮こまった写真」" labelColor="#9fb0d0" />
                  <Label o={r(at('328', 0.55))} x={800} y={80} text={<span style={{color: C.key}}>同じ姿</span>} size={70} />
                  <Svg><Bust t={t} x={1580} y={640} s={1.1} color={WOMAN} female ph={2} o={r(b)} /></Svg>
                  <Say x={1440} y={260} p={r(b + 0.2, 0.4)} lines={['「この人、', '自信がないんだな」']} size={40} think />
                </>
              );
            })()}
          </Shot>

          {/* ===== 331〜334：今夜から変える3つ。座り直すたびにメーターが下がる ===== */}
          <Shot t={t} w={g.O1} enter="rise" exit="fade" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const a = S('331'), b = S('332'), c = S('333'), d = S('334');
              const dp = r(a + 0.3, 1.0), pk = r(c + 0.4, 0.9);
              return (
                <>
                  <Svg>
                    <SeatSide t={t} x={430} y={930} s={1.25} depth={dp} hunch={1 - dp} clench={0} pocket={pk > 0 && pk < 1 ? pk : 0} aura={r(d, 0.8)} ph={1} />
                  </Svg>
                  <List3 t={t} x={840} y={220} items={['深く座って、背もたれに預ける', '腕は組まず、肘掛けに置く', 'スマホは、テーブルに出さない']} at={[a, b, c]} w={820} />
                  <Label o={r(d + 0.2)} x={1250} y={690} text={<><span style={{color: C.goldHi}}>開いているのに、</span>力んでいない</>} size={52} />
                </>
              );
            })()}
          </Shot>

          <TenseMeter t={t} v={tense} o={cl(meterO)} />
        </AbsoluteFill>

        {/* 山場の光 */}
        <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.14 * flash, pointerEvents: 'none'}} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} />
      {/* パートの頭は黒から、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.0, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu11B: React.FC<Body11BProps> = (p) => {
  useFonts();
  return <Body11B {...p} />;
};
