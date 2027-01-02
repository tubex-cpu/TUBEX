// Core cross-section diagrams shared by several views (all original SVG; schematic, not to scale).
import React from 'react';
import {ASSET, BoundMark, C, Callout, ColdDot, FONT, HotArrow, PathSampler, Pt, Stream, T, bezierPath, clamp, easeInOut, lerp, polyPath, ramp, rnd} from './kit';

const TEX = ASSET('tex_rock.jpg');
export const SvgTag: React.FC<{text: string; x?: number; y?: number; opacity?: number; size?: number}> = ({text, x = 1864, y = 44, opacity = 1, size = 30}) => {
  const w = text.length * size * 1.02 + 34;
  return (
    <g opacity={opacity}>
      <rect x={x - w} y={y} width={w} height={size + 22} rx={6} fill="rgba(3,9,18,0.62)" stroke="rgba(213,226,238,0.55)" strokeWidth={1.5} />
      <text x={x - w / 2} y={y + size + 4} textAnchor="middle" fontFamily={FONT} fontSize={size} fontWeight={500} fill="#D5E2EE">{text}</text>
    </g>
  );
};
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; opacity?: number; dashed?: boolean}> = ({x1, y1, x2, y2, color = C.text, w = 6, opacity = 1, dashed}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 3.2;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * h * 0.8} y2={y2 - Math.sin(a) * h * 0.8} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dashed ? `${w * 2} ${w * 2.4}` : undefined} />
      <polygon points={`0,0 ${-h},${-h * 0.55} ${-h},${h * 0.55}`} transform={`translate(${x2} ${y2}) rotate(${(a * 180) / Math.PI})`} fill={color} />
    </g>
  );
};
export {Arrow};

// =====================================================================================
// Mid-ocean ridge
// =====================================================================================
const RIDGE_FLOOR = 'M -10 350 L 820 350 C 980 350 1120 330 1230 280 L 1272 262 L 1290 274 L 1308 262 L 1350 280 C 1460 330 1600 350 1760 350 L 1930 350';
export const RIDGE_PATH = bezierPath([
  [{x: 370, y: 320}, {x: 420, y: 440}, {x: 510, y: 690}, {x: 820, y: 690}],
  [{x: 820, y: 690}, {x: 1130, y: 690}, {x: 1190, y: 550}, {x: 1290, y: 265}],
]);
const RIDGE_PATH2 = bezierPath([
  [{x: 1810, y: 320}, {x: 1790, y: 430}, {x: 1720, y: 600}, {x: 1540, y: 620}],
  [{x: 1540, y: 620}, {x: 1400, y: 635}, {x: 1330, y: 480}, {x: 1292, y: 268}],
]);
const INLET = {x: 383, y: 350};

export type RidgeProps = {
  progress: number; flow?: number; closed?: number; labels?: boolean;
  plates?: number; stripes?: number; stripePhase?: number; magmaLabel?: number; recharge?: number; seaLabel?: number; deeper?: number; tag?: boolean;
  ventOnly?: number; // show only the outlet venting (before the route is explained)
};
/** Mid-ocean-ridge cross-section (full frame). progress 0..1: 0-0.2 seafloor, 0.2-0.45 descent, 0.45-0.65 heating, 0.65-0.85 rise, then full loop. */
export const RidgeSection: React.FC<RidgeProps> = ({progress, flow = 0, closed = 0, labels = true, plates = 0, stripes = 0, stripePhase = 0, magmaLabel = 0, recharge = 0, seaLabel = 0, deeper = 0, tag = true, ventOnly = 0}) => {
  const p = clamp(progress);
  const floorIn = ramp(p, 0, 0.2);
  const head = p < 0.2 ? 0 : p < 0.45 ? lerp(0, 0.45, (p - 0.2) / 0.25) : p < 0.65 ? lerp(0.45, 0.62, (p - 0.45) / 0.2) : p < 0.85 ? lerp(0.62, 1, (p - 0.65) / 0.2) : 1;
  const venting = Math.max(ramp(p, 0.83, 0.9), ventOnly);
  const heatGlow = Math.max(ramp(p, 0.4, 0.6), magmaLabel, 0.35);
  return (
    <g>
      <defs>
        <linearGradient id="rs-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F5E94" /><stop offset="1" stopColor={C.deep} /></linearGradient>
        <linearGradient id="rs-depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(10,14,20,0)" /><stop offset="1" stopColor="rgba(10,14,20,0.72)" /></linearGradient>
        <radialGradient id="rs-heat" cx="1080" cy="850" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FF7A2E" stopOpacity="0.95" /><stop offset="0.35" stopColor="#FF5B2E" stopOpacity="0.5" /><stop offset="1" stopColor="#FF5B2E" stopOpacity="0" /></radialGradient>
        <radialGradient id="rs-magma" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#FFD08A" /><stop offset="0.5" stopColor="#FF8A3A" /><stop offset="1" stopColor="#C23A14" /></radialGradient>
        <linearGradient id="rs-route" x1="700" y1="0" x2="1150" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={C.cold} /><stop offset="1" stopColor={C.hot} /></linearGradient>
        <clipPath id="rs-crust"><path d={`${RIDGE_FLOOR} L 1930 1090 L -10 1090 Z`} /></clipPath>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#rs-sea)" />
      <g clipPath="url(#rs-crust)">
        <image href={TEX} x={0} y={240} width={1920} height={1080} preserveAspectRatio="xMidYMid slice" />
        <rect x={0} y={250} width={1920} height={830} fill="url(#rs-depth)" />
        <rect x={0} y={250} width={1920} height={830} fill="url(#rs-heat)" opacity={heatGlow} />
        {/* young crust bands forming at the axis and carried outward */}
        {stripes > 0 ? Array.from({length: 16}, (_, k) => {
          const off = ((k + stripePhase) % 8) * 58 + 12, side = k < 8 ? -1 : 1, x = 1290 + side * off;
          const yTop = off < 60 ? 262 + (60 - off) * 0.1 : off < 300 ? lerp(280, 345, (off - 60) / 240) : 350;
          return <line key={k} x1={x} y1={yTop + 4} x2={x + side * 26} y2={yTop + 92} stroke="#8FA1B3" strokeWidth={5} opacity={0.5 * stripes * clamp(off / 40) * clamp((480 - off) / 90)} />;
        }) : null}
        <ellipse cx={1090} cy={900} rx={300} ry={120} fill="url(#rs-magma)" opacity={0.55 + 0.45 * heatGlow} />
        <path d="M 1200 800 C 1250 700 1275 560 1288 420 L 1294 420 C 1300 560 1310 700 1330 800 Z" fill="url(#rs-magma)" opacity={0.25 + 0.35 * heatGlow} />
      </g>
      <path d={RIDGE_FLOOR} fill="none" stroke="#A9BACB" strokeWidth={5} opacity={0.35 + 0.65 * floorIn} />
      {/* inlet fissure + vent */}
      <path d={`M ${INLET.x - 9} 350 L ${INLET.x - 3} 392 L ${INLET.x + 2} 430 L ${INLET.x + 6} 392 L ${INLET.x + 10} 350 Z`} fill="#0A1A2A" stroke={C.cold} strokeWidth={2} opacity={ramp(p, 0.15, 0.25) * (1 - ventOnly * (p < 0.15 ? 1 : 0))} />
      <path d="M 1274 262 L 1280 228 L 1300 228 L 1306 262 Z" fill="#5B6570" stroke="#A9BACB" strokeWidth={2} />
      {/* route guide + particles */}
      <path d={RIDGE_PATH.d} fill="none" stroke="url(#rs-route)" strokeWidth={5} strokeLinecap="round" opacity={0.5} {...RIDGE_PATH.dash(head)} />
      {recharge > 0 ? <path d={RIDGE_PATH2.d} fill="none" stroke="url(#rs-route2)" strokeWidth={5} opacity={0.45} {...RIDGE_PATH2.dash(recharge)} /> : null}
      <defs><linearGradient id="rs-route2" x1="1700" y1="0" x2="1350" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={C.cold} /><stop offset="1" stopColor={C.hot} /></linearGradient></defs>
      <Stream path={RIDGE_PATH} count={18} phase={flow} head={head} kind={(u) => (u < 0.5 ? 'cold' : 'hot')} r={10} />
      {recharge > 0 ? <Stream path={RIDGE_PATH2} count={14} phase={flow * 1.1 + 0.3} head={recharge} kind={(u) => (u < 0.55 ? 'cold' : 'hot')} r={10} /> : null}
      {/* venting + mixing in the water above the crest */}
      {venting > 0 ? Array.from({length: 9}, (_, i) => {
        const t = ((flow * 2.2 + i / 9) % 1 + 1) % 1;
        const x = 1290 + (rnd(i, 3) - 0.5) * 130 * t, y = 226 - t * 150, r = 10 + t * 34;
        return <circle key={i} cx={x} cy={y} r={r} fill={t < 0.35 ? '#FFB06A' : '#9FD8F0'} opacity={venting * (1 - t) * 0.5} />;
      }) : null}
      {venting > 0 ? [0, 1, 2].map((i) => { const t = ((flow * 2.2 + i / 3) % 1 + 1) % 1; return <HotArrow key={i} x={1290} y={226 - t * 70} angle={-Math.PI / 2} s={12} opacity={venting * (1 - t)} />; }) : null}
      {/* plates moving apart */}
      {plates > 0 ? (
        <g opacity={plates}>
          <Arrow x1={1010} y1={470} x2={1010 - 170 * plates} y2={470} w={9} />
          <Arrow x1={1570} y1={470} x2={1570 + 170 * plates} y2={470} w={9} />
          <T x={800} y={540} size={40} anchor="middle">プレート</T>
          <T x={1770} y={540} size={40} anchor="middle">プレート</T>
        </g>
      ) : null}
      {labels ? (
        <g>
          <T x={150} y={150} size={54} weight={900} fill="#CFEAF8" opacity={Math.max(seaLabel, floorIn * 0.8)}>海</T>
          {seaLabel > 0 ? <T x={220} y={150} size={40} fill="#CFEAF8" opacity={seaLabel}>出発点は すぐ上の海水</T> : null}
          <Callout x={INLET.x} y={352} tx={470} ty={250} text="入口：海底の割れ目" p={ramp(p, 0.2, 0.3)} color={C.cold} />
          <Callout x={1000} y={790} tx={640} ty={775} text="熱い岩とマグマ" p={Math.max(ramp(p, 0.45, 0.55), magmaLabel)} color={C.hot} anchor="end" />
          <Callout x={1300} y={240} tx={1420} ty={170} text="出口：熱水" p={Math.max(ramp(p, 0.8, 0.9), ventOnly)} color={C.hot} />
        </g>
      ) : null}
      {deeper > 0 ? (
        <g opacity={deeper}>
          <Arrow x1={820} y1={705} x2={820} y2={705 + 75 * deeper} color={C.cold} w={6} dashed />
          <T x={850} y={770} size={44} weight={900} fill={C.cold}>もっと深くへ？</T>
        </g>
      ) : null}
      {closed > 0 ? (
        <g opacity={closed}>
          <path d="M 1270 110 C 1000 40 620 60 420 250" fill="none" stroke="#CFEAF8" strokeWidth={5} strokeDasharray="14 14" {...{}} />
          <polygon points="0,0 -22,-12 -22,12" transform="translate(412 258) rotate(128)" fill="#CFEAF8" />
          <T x={840} y={118} size={40} anchor="middle" fill="#CFEAF8">海水に混ざって 海へ戻る</T>
          <circle cx={INLET.x} cy={350} r={30 + 8 * closed} fill="none" stroke={C.cold} strokeWidth={5} />
          <circle cx={1290} cy={250} r={36 + 8 * closed} fill="none" stroke={C.hot} strokeWidth={5} />
        </g>
      ) : null}
      {tag ? <SvgTag text="模式図・縮尺不同" /> : null}
    </g>
  );
};

// =====================================================================================
// Subduction zone (world coordinates; default camera shows x -240..2160, y -250..1100 at scale 0.8)
// =====================================================================================
export const SLAB_TOP = bezierPath([
  [{x: -1400, y: 350}, {x: -900, y: 350}, {x: -500, y: 350}, {x: 0, y: 350}],
  [{x: 0, y: 350}, {x: 300, y: 350}, {x: 560, y: 372}, {x: 750, y: 405}],
  [{x: 750, y: 405}, {x: 940, y: 438}, {x: 1090, y: 560}, {x: 1230, y: 700}],
  [{x: 1230, y: 700}, {x: 1370, y: 840}, {x: 1490, y: 910}, {x: 1600, y: 980}],
  [{x: 1600, y: 980}, {x: 1720, y: 1056}, {x: 1850, y: 1120}, {x: 2000, y: 1190}],
], 50);
const TH = 150;
/** point in slab-local coordinates: s = arc length along the plate top (px), n = depth below the top (px) */
export const slabPt = (s: number, n: number): Pt & {angle: number} => {
  const q = SLAB_TOP.at(s / SLAB_TOP.length);
  return {x: q.x - Math.sin(q.angle) * n, y: q.y + Math.cos(q.angle) * n, angle: q.angle};
};
const S_ZERO = 1400; // arc length at world x=0
const S_TRENCH = S_ZERO + 755;
const slabPoly = (() => {
  const top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= 90; i++) {
    const s = (i / 90) * SLAB_TOP.length, a = slabPt(s, 0), b = slabPt(s, TH);
    top.push(`${a.x.toFixed(1)},${a.y.toFixed(1)}`); bot.unshift(`${b.x.toFixed(1)},${b.y.toFixed(1)}`);
  }
  return {poly: [...top, ...bot].join(' '), top: top.join(' ')};
})();
// upper plate: from the trench up to the coast, land with a volcano, base at y=520 meeting the slab top
const upperPlate = (() => {
  const along: string[] = [];
  for (let s = S_TRENCH; s < SLAB_TOP.length; s += 12) { const q = slabPt(s, 0); if (q.y > 520) break; along.unshift(`${q.x.toFixed(1)},${q.y.toFixed(1)}`); }
  return `750,405 960,150 1060,128 1220,116 1262,108 1322,34 1358,34 1420,108 1560,112 1800,96 2800,104 2800,520 ${along.join(' ')}`;
})();
const MAGMA_PATH = bezierPath([[{x: 1300, y: 600}, {x: 1305, y: 500}, {x: 1338, y: 330}, {x: 1340, y: 40}]]);
const FLUID_PATHS = [0, 1, 2].map((i) => bezierPath([[{x: 1180 + i * 38, y: 660 + i * 38}, {x: 1215 + i * 34, y: 632 + i * 22}, {x: 1262 + i * 18, y: 612 + i * 8}, {x: 1292 + i * 8, y: 588}]]));
export const SLAB_CAM = {x: -420, y: -200, s: 0.66};

export type SlabState = {
  f: number; shift?: number; cam?: {x: number; y: number; s: number};
  sediment?: number; w1?: number; w2?: number; w3?: number; carry?: number;
  hot?: number; release?: number; deep?: number; wedge?: number; melt?: number;
  magma?: number; offset?: number; gas?: number; clear?: number; white?: number; rain?: number;
  labels?: boolean; tag?: string; leftRight?: number; staticDots?: number; plateLabel?: number;
};
type Mark = {s0: number; n: number; kind: 'sed' | 'crack' | 'bound'};
const MARKS: Mark[] = (() => {
  const m: Mark[] = [];
  for (let i = 0; i < 90; i++) m.push({s0: i * 46 + rnd(i, 1) * 20, n: 9, kind: 'sed'});
  for (let i = 0; i < 46; i++) m.push({s0: i * 90 + rnd(i, 2) * 40, n: 30 + rnd(i, 4) * 26, kind: 'crack'});
  for (let i = 0; i < 80; i++) m.push({s0: i * 52 + rnd(i, 5) * 30, n: 70 + rnd(i, 6) * 64, kind: 'bound'});
  return m;
})();
const SPAN = 4140;

export const SlabSection: React.FC<SlabState> = (st) => {
  const {f, shift = 0, cam = SLAB_CAM, sediment = 1, w1 = 0, w2 = 0, w3 = 0, hot = 0, release = 0, deep = 0, wedge = 0, melt = 0, magma = 0, offset = 0, gas = 0, clear = 0, white = 0, rain = 0, labels = true, tag = '模式図・縮尺不同', leftRight = 0, plateLabel = 1} = st;
  const LS = 38 / cam.s; // label size in world px
  const sOf = (s0: number) => (((s0 + shift) % SPAN) + SPAN) % SPAN;
  const relS0 = S_TRENCH + 560, relS1 = S_TRENCH + 760; // dehydration window along the slab
  return (
    <g>
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B2B44" /><stop offset="1" stopColor="#4D6A8C" /></linearGradient>
        <linearGradient id="ss-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.sea} /><stop offset="1" stopColor={C.deep} /></linearGradient>
        <linearGradient id="ss-mantle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4B3630" /><stop offset="1" stopColor="#24171A" /></linearGradient>
        <linearGradient id="ss-hot" x1="0" y1="350" x2="0" y2="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={C.hot} stopOpacity="0" /><stop offset="1" stopColor={C.hot} stopOpacity="0.55" /></linearGradient>
        <radialGradient id="ss-melt" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFC27A" /><stop offset="0.6" stopColor="#FF8A3A" stopOpacity="0.9" /><stop offset="1" stopColor="#FF5B2E" stopOpacity="0" /></radialGradient>
        <clipPath id="ss-slab"><polygon points={slabPoly.poly} /></clipPath>
        <clipPath id="ss-upper"><polygon points={upperPlate} /></clipPath>
        <pattern id="ss-rock" patternUnits="userSpaceOnUse" width={1920} height={1080}><image href={TEX} width={1920} height={1080} /></pattern>
      </defs>
      <g transform={`scale(${cam.s}) translate(${-cam.x} ${-cam.y})`}>
        <rect x={-1600} y={-700} width={4400} height={850} fill="url(#ss-sky)" />
        <rect x={-1600} y={150} width={2560} height={420} fill="url(#ss-sea)" />
        <rect x={-1600} y={330} width={4400} height={1100} fill="url(#ss-mantle)" />
        <rect x={-1600} y={150} width={2560} height={260} fill="url(#ss-sea)" />
        <line x1={-1600} y1={150} x2={960} y2={150} stroke="#BFE6FA" strokeWidth={4} opacity={0.8} />
        {/* slab */}
        <polygon points={slabPoly.poly} fill="url(#ss-rock)" />
        <polygon points={slabPoly.poly} fill="rgba(20,28,38,0.35)" />
        <polygon points={slabPoly.poly} fill="url(#ss-hot)" opacity={hot} />
        <g clipPath="url(#ss-slab)">
          {sediment > 0 ? <polyline points={slabPoly.top} fill="none" stroke="#B9A27A" strokeWidth={34} opacity={0.85 * sediment} /> : null}
          {MARKS.map((m, i) => {
            const s = sOf(m.s0);
            if (s > SLAB_TOP.length - 40) return null;
            const q = slabPt(s, m.n);
            if (q.x < cam.x - 60 || q.x > cam.x + 1920 / cam.s + 60) return null;
            const deg = (q.angle * 180) / Math.PI;
            if (m.kind === 'sed') return w1 > 0 && s < S_TRENCH + 420 ? <ColdDot key={i} x={q.x} y={q.y} r={8} opacity={w1 * clamp((S_TRENCH + 420 - s) / 200)} /> : null;
            if (m.kind === 'crack') {
              const a = slabPt(s, 18), b = slabPt(s + 14, 18 + 62);
              return (
                <g key={i} opacity={Math.max(0.35, w2) * clamp((S_TRENCH + 900 - s) / 300)}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={w2 > 0 ? C.cold : '#10161D'} strokeWidth={w2 > 0 ? 6 : 4} strokeLinecap="round" />
                  {w2 > 0 ? <ColdDot x={q.x} y={q.y} r={8} opacity={w2} /> : null}
                </g>
              );
            }
            // bound water: released inside the dehydration window unless it is a "deep" carrier (every 3rd)
            const keeps = i % 3 === 0;
            const gone = release > 0 && !keeps ? clamp((s - relS0) / (relS1 - relS0)) * release : 0;
            const vis = w3 * (1 - gone) * (s > relS1 && !keeps ? 1 - release : 1);
            return vis > 0.02 ? <BoundMark key={i} x={q.x} y={q.y} s={12} rot={deg} opacity={vis * (keeps && deep > 0 && s > relS1 ? 1 : 0.95)} /> : null;
          })}
        </g>
        <polyline points={slabPoly.top} fill="none" stroke="#A9BACB" strokeWidth={4} opacity={0.7} />
        {/* partial melt in the mantle wedge (only this region turns orange) */}
        {melt > 0 ? <ellipse cx={1318} cy={585} rx={150 * (0.6 + 0.4 * melt)} ry={86 * (0.6 + 0.4 * melt)} fill="url(#ss-melt)" opacity={melt * 0.95} transform="rotate(-24 1318 585)" /> : null}
        {/* upper plate */}
        <polygon points={upperPlate} fill="url(#ss-rock)" />
        <polygon points={upperPlate} fill="rgba(70,62,50,0.42)" />
        <g clipPath="url(#ss-upper)"><rect x={700} y={90} width={1900} height={46} fill="#5F6B4F" opacity={0.55} /></g>
        <polygon points={upperPlate} fill="none" stroke="#A9BACB" strokeWidth={3} opacity={0.5} />
        {/* released fluid rising into the wedge */}
        {wedge > 0 ? FLUID_PATHS.map((pth, k) => <Stream key={k} path={pth} count={4} phase={f / 110 + k * 0.31} head={wedge} r={9} />) : null}
        {/* magma ascent */}
        {magma > 0 ? (
          <g>
            <path d={MAGMA_PATH.d} fill="none" stroke="#FF8A3A" strokeWidth={16} strokeLinecap="round" opacity={0.75} {...MAGMA_PATH.dash(magma)} />
            <Stream path={MAGMA_PATH} count={7} phase={f / 150} head={magma} kind={() => 'hot'} r={10} />
          </g>
        ) : null}
        {/* gas: transparent vapour first, then visible condensed cloud, then rain */}
        {gas > 0 ? Array.from({length: 7}, (_, i) => {
          const t = ((f / 70 + i / 7) % 1 + 1) % 1;
          return <circle key={i} cx={1340 + (rnd(i, 8) - 0.5) * 50 * t} cy={30 - t * 120} r={12 + t * 16} fill="none" stroke="#E6F2FA" strokeWidth={2.5} strokeDasharray="5 9" opacity={gas * (1 - t) * (clear > 0 ? 0.9 : 0.6)} />;
        }) : null}
        {white > 0 ? Array.from({length: 26}, (_, i) => {
          const spread = rain > 0 ? lerp(0, -1, rain) : 0;
          const bx = 1340 + (rnd(i, 11) - 0.5) * 260 + spread * (400 + rnd(i, 12) * 560), by = -150 - rnd(i, 13) * 120 - (i % 5) * 10;
          return <circle key={i} cx={bx} cy={by} r={(44 + rnd(i, 14) * 40) * (0.5 + 0.5 * white)} fill="#F2F6FA" opacity={white * 0.5} />;
        }) : null}
        {rain > 0.4 ? Array.from({length: 34}, (_, i) => {
          const x = 420 + rnd(i, 21) * 620, t = ((f / 26 + rnd(i, 22)) % 1 + 1) % 1, y = -110 + t * 250;
          return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 34} stroke={C.cold} strokeWidth={4} strokeLinecap="round" opacity={clamp((rain - 0.4) * 3) * 0.85} />;
        }) : null}
        {labels ? (
          <g>
            {leftRight > 0 ? <g opacity={leftRight}><T x={cam.x + 40} y={250} size={LS} fill="#CFEAF8">A 海側</T><T x={cam.x + 1920 / cam.s - 40} y={70} size={LS} anchor="end" fill="#E8E2D2">B 陸側</T></g> : null}
            <T x={380} y={266} size={LS * 1.2} weight={900} fill="#CFEAF8" opacity={0.9}>海</T>
            <T x={1700} y={330} size={LS} fill="#E8E2D2" opacity={0.9}>大陸のプレート</T>
            <T x={-330} y={590} size={LS} fill="#DCE6EF" opacity={0.95 * plateLabel}>沈み込む海のプレート</T>
            <Callout x={752} y={400} tx={640} ty={215} text="海溝" p={1} size={LS} anchor="end" />
            {hot > 0 ? <T x={560} y={880} size={LS} fill={C.hot} opacity={hot}>深いほど 高温・高圧</T> : null}
            {release > 0 ? <Callout x={1210} y={690} tx={770} ty={700} text="鉱物が水を手放す" p={release} size={LS} color={C.cold} anchor="end" /> : null}
            {deep > 0 ? <g opacity={deep}><Arrow x1={1500} y1={900} x2={1590} y2={960} color={C.bound} w={8} /><T x={1650} y={940} size={LS} fill={C.bound}>一部は さらに深くへ</T></g> : null}
            {melt > 0 ? <Callout x={1390} y={560} tx={1560} ty={640} text="水が加わり 溶けはじめる" p={melt} size={LS} color={C.hot} /> : null}
            {offset > 0 ? (
              <g opacity={offset}>
                <line x1={750} y1={-40} x2={750} y2={390} stroke="#F7FAFC" strokeWidth={3} strokeDasharray="10 10" />
                <line x1={1340} y1={-40} x2={1340} y2={20} stroke="#F7FAFC" strokeWidth={3} strokeDasharray="10 10" />
                <Arrow x1={770} y1={-20} x2={1320} y2={-20} w={5} />
                <T x={1045} y={-40} size={LS} anchor="middle">海溝から離れた 陸側に火山</T>
              </g>
            ) : null}
            {gas > 0 && clear <= 0 ? <Callout x={1356} y={-20} tx={1230} ty={-110} text="火山ガス：最も多いのは水蒸気" p={gas} size={LS} anchor="end" /> : null}
            {clear > 0 ? <Callout x={1362} y={-30} tx={1500} ty={-40} text="水蒸気（透明）" p={clear} size={LS} /> : null}
            {white > 0 ? <Callout x={1420} y={-200} tx={1640} ty={-300} text="白い部分＝小さな水の粒" p={white} size={LS} /> : null}
            {rain > 0.5 ? <T x={730} y={90} size={LS} anchor="middle" fill={C.cold} opacity={clamp((rain - 0.5) * 2)}>雨になって 海へ</T> : null}
          </g>
        ) : null}
      </g>
      {tag ? <SvgTag text={tag} /> : null}
    </g>
  );
};

// =====================================================================================
// Both routes in one schematic
// =====================================================================================
const TP_TOP = bezierPath([
  [{x: 330, y: 352}, {x: 560, y: 400}, {x: 820, y: 410}, {x: 1060, y: 440}],
  [{x: 1060, y: 440}, {x: 1200, y: 462}, {x: 1330, y: 600}, {x: 1440, y: 760}],
  [{x: 1440, y: 760}, {x: 1500, y: 850}, {x: 1560, y: 920}, {x: 1640, y: 990}],
], 50);
const tpPt = (s: number, n: number) => { const q = TP_TOP.at(s / TP_TOP.length); return {x: q.x - Math.sin(q.angle) * n, y: q.y + Math.cos(q.angle) * n, angle: q.angle}; };
const tpPoly = (() => { const a: string[] = [], b: string[] = []; for (let i = 0; i <= 60; i++) { const s = (i / 60) * TP_TOP.length, p = tpPt(s, 0), q = tpPt(s, 96); a.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`); b.unshift(`${q.x.toFixed(1)},${q.y.toFixed(1)}`); } return {poly: [...a, ...b].join(' '), top: a.join(' ')}; })();
const TP_SHORT = bezierPath([
  [{x: 120, y: 384}, {x: 135, y: 470}, {x: 170, y: 590}, {x: 250, y: 590}],
  [{x: 250, y: 590}, {x: 330, y: 590}, {x: 322, y: 470}, {x: 330, y: 350}],
]);
const TP_BACK = bezierPath([
  [{x: 1385, y: 700}, {x: 1440, y: 640}, {x: 1500, y: 560}, {x: 1560, y: 470}],
  [{x: 1560, y: 470}, {x: 1570, y: 360}, {x: 1572, y: 240}, {x: 1572, y: 128}],
  [{x: 1572, y: 128}, {x: 1572, y: 20}, {x: 1180, y: 10}, {x: 860, y: 70}],
  [{x: 860, y: 70}, {x: 800, y: 110}, {x: 770, y: 160}, {x: 760, y: 215}],
]);
const TP_UPPER = '1060,440 1235,215 1330,196 1470,186 1508,178 1556,118 1588,118 1640,180 1930,170 1930,545 1262,545 1200,490';
/** Both water routes in one schematic. short/long/back/remain 0..1 reveal each branch; f = local frame. Render inside <Stage>. */
export const TwoPathsDiagram: React.FC<{short: number; long: number; back: number; remain: number; f: number; labels?: boolean; balance?: number; dimShort?: number}> = ({short, long, back, remain, f, labels = true, balance = 0}) => (
  <g>
    <defs>
      <linearGradient id="tp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16243A" /><stop offset="1" stopColor="#456384" /></linearGradient>
      <linearGradient id="tp-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.sea} /><stop offset="1" stopColor={C.deep} /></linearGradient>
      <linearGradient id="tp-mantle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4B3630" /><stop offset="1" stopColor="#24171A" /></linearGradient>
      <radialGradient id="tp-heat" cx="330" cy="800" r="270" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FF7A2E" stopOpacity="0.7" /><stop offset="1" stopColor="#FF5B2E" stopOpacity="0" /></radialGradient>
      <radialGradient id="tp-melt" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFC27A" /><stop offset="1" stopColor="#FF5B2E" stopOpacity="0" /></radialGradient>
      <pattern id="tp-rock" patternUnits="userSpaceOnUse" width={1920} height={1080}><image href={TEX} width={1920} height={1080} /></pattern>
      <clipPath id="tp-slab"><polygon points={tpPoly.poly} /></clipPath>
    </defs>
    <rect x={0} y={0} width={1920} height={216} fill="url(#tp-sky)" />
    <rect x={0} y={214} width={1240} height={330} fill="url(#tp-sea)" />
    <rect x={0} y={360} width={1920} height={720} fill="url(#tp-mantle)" />
    <rect x={0} y={214} width={1240} height={190} fill="url(#tp-sea)" />
    <line x1={0} y1={215} x2={1236} y2={215} stroke="#BFE6FA" strokeWidth={4} opacity={0.8} />
    <rect x={0} y={330} width={700} height={750} fill="url(#tp-heat)" />
    {/* plate left of the ridge + plate to the trench */}
    <polygon points="0,395 200,380 300,356 330,352 330,450 0,492" fill="url(#tp-rock)" />
    <polygon points={tpPoly.poly} fill="url(#tp-rock)" />
    <polygon points={tpPoly.poly} fill="rgba(20,28,38,0.3)" />
    <polyline points={`0,395 200,380 300,356 ${tpPoly.top}`} fill="none" stroke="#A9BACB" strokeWidth={4} opacity={0.75} />
    {back > 0.25 ? <ellipse cx={1500} cy={580} rx={110} ry={62} fill="url(#tp-melt)" opacity={clamp((back - 0.25) * 4)} transform="rotate(-30 1500 580)" /> : null}
    <polygon points={TP_UPPER} fill="url(#tp-rock)" />
    <polygon points={TP_UPPER} fill="rgba(70,62,50,0.42)" />
    <polygon points={TP_UPPER} fill="none" stroke="#A9BACB" strokeWidth={3} opacity={0.5} />
    {/* short route */}
    {short > 0 ? (
      <g>
        <path d={TP_SHORT.d} fill="none" stroke={C.cold} strokeWidth={5} opacity={0.45} {...TP_SHORT.dash(short)} />
        <Stream path={TP_SHORT} count={9} phase={f / 170} head={short} kind={(u) => (u < 0.5 ? 'cold' : 'hot')} r={10} />
        {short > 0.9 ? [0, 1, 2].map((i) => { const t = ((f / 60 + i / 3) % 1 + 1) % 1; return <circle key={i} cx={330 + (rnd(i, 2) - 0.5) * 60 * t} cy={340 - t * 90} r={10 + t * 22} fill="#FFB06A" opacity={(1 - t) * 0.45} />; }) : null}
      </g>
    ) : null}
    {/* long route: bound water carried with the plate */}
    {long > 0 ? (
      <g clipPath="url(#tp-slab)">
        {Array.from({length: 34}, (_, i) => {
          const s = (((i * 52 + (f * 1.1)) % 1768) + 1768) % 1768;
          if (s > TP_TOP.length * long) return null;
          const deepPart = s > 1180;
          if (deepPart && i % 3 !== 0 && back > 0) return null;
          if (deepPart && remain <= 0 && back <= 0) return null;
          const q = tpPt(s, 40 + (i % 3) * 18);
          return <BoundMark key={i} x={q.x} y={q.y} s={11} rot={(q.angle * 180) / Math.PI} />;
        })}
      </g>
    ) : null}
    {back > 0 ? (
      <g>
        <path d={TP_BACK.d} fill="none" stroke="#CFEAF8" strokeWidth={4} strokeDasharray="10 12" opacity={0.55} />
        <Stream path={TP_BACK} count={16} phase={f / 260} head={back} kind={(u) => (u > 0.12 && u < 0.42 ? 'hot' : 'cold')} r={9} />
        {back > 0.55 ? Array.from({length: 12}, (_, i) => <circle key={i} cx={980 + rnd(i, 31) * 560} cy={30 + rnd(i, 32) * 50} r={30 + rnd(i, 33) * 26} fill="#F2F6FA" opacity={0.42 * clamp((back - 0.55) * 4)} />) : null}
        {back > 0.85 ? Array.from({length: 14}, (_, i) => { const x = 700 + rnd(i, 41) * 170, t = ((f / 24 + rnd(i, 42)) % 1 + 1) % 1; return <line key={i} x1={x} y1={90 + t * 110} x2={x - 4} y2={112 + t * 110} stroke={C.cold} strokeWidth={4} strokeLinecap="round" opacity={0.8} />; }) : null}
      </g>
    ) : null}
    {labels ? (
      <g>
        {short > 0 ? <g opacity={clamp(short * 3)}><T x={40} y={150} size={46} weight={900} fill={C.cold}>① 海嶺：短い経路</T><T x={40} y={200} size={36} weight={500}>入る → 温まる → 熱水で戻る</T></g> : null}
        {long > 0 ? <g opacity={clamp(long * 3)}><T x={560} y={640} size={46} weight={900} fill={C.bound}>② 海溝：長い経路</T><T x={560} y={692} size={36} weight={500}>鉱物に組み込まれ 岩と沈む</T></g> : null}
        {back > 0.5 ? <T x={1100} y={150} size={38} anchor="middle" opacity={clamp((back - 0.5) * 3)}>火山 → 大気 → 雨</T> : null}
        {remain > 0 ? <g opacity={remain}><Arrow x1={1470} y1={800} x2={1530} y2={880} color={C.bound} w={8} /><T x={1700} y={720} size={40} fill={C.bound} anchor="middle">一部は さらに深くへ</T><line x1={1600} y1={735} x2={1490} y2={790} stroke={C.bound} strokeWidth={3} /></g> : null}
        {balance > 0 ? (
          <g opacity={balance}>
            <rect x={690} y={236} width={520} height={92} rx={10} fill="rgba(3,9,18,0.7)" stroke="rgba(213,226,238,0.5)" strokeWidth={2} />
            <T x={950} y={298} size={44} weight={900} anchor="middle">入る量 ＝？ 戻る量</T>
          </g>
        ) : null}
      </g>
    ) : null}
    <SvgTag text="模式図・距離と深さは縮尺不同" />
  </g>
);
export {polyPath, easeInOut};
export type {PathSampler};
