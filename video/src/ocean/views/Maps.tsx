// Map-based views (Pacific relief map) + the "約4倍" chart and the sandstone pore close-up.
// All state derives from the local frame `f`; geography is approximate and labelled as such on screen.
import React from 'react';
import {Img} from 'remotion';
import {
  ASSET, BoundMark, C, ColdDot, Fill, FONT, H, Plate, Question, Stage, T, Tag, W,
  bezierPath, clamp, easeOut, fadeIn, lerp, prog, ramp, rnd, useShot,
} from '../kit';
import type {PathSampler, Pt} from '../kit';

// ---------------------------------------------------------------- map projection
const PPD = 24; // map pixels per degree
const MAP_W = 5760, MAP_H = 2976;
const lon360 = (lon: number) => (lon < 0 ? lon + 360 : lon);
const mx = (lon: number) => (lon360(lon) - 95) * PPD;
const my = (lat: number) => (62 - lat) * PPD;
type LL = [number, number]; // [lat, lon]
const mp = ([lat, lon]: LL): Pt => ({x: mx(lon), y: my(lat)});

/** Catmull-Rom smoothed path through lat/lon points, in map pixels. */
const geo = (pts: LL[]): PathSampler => {
  const p = pts.map(mp);
  const g = (i: number) => p[clamp(i, 0, p.length - 1)];
  const segs = p.slice(1).map((b, i) => {
    const a = p[i], pa = g(i - 1), nb = g(i + 2);
    return [a, {x: a.x + (b.x - pa.x) / 6, y: a.y + (b.y - pa.y) / 6}, {x: b.x - (nb.x - a.x) / 6, y: b.y - (nb.y - a.y) / 6}, b] as [Pt, Pt, Pt, Pt];
  });
  return bezierPath(segs, 14);
};

// ---------------------------------------------------------------- camera
type Cam = {lon: number; lat: number; w: number}; // centre (lon may be negative = west) + visible width in degrees
type CamKey = {at: number; len: number; to: Cam};
const mixCam = (a: Cam, b: Cam, t: number): Cam => {
  const w = Math.exp(lerp(Math.log(a.w), Math.log(b.w), t));
  // pan in proportion to the change of scale so the target holds a steady course on screen
  const k = Math.abs(a.w - b.w) < 1e-6 ? t : (a.w - w) / (a.w - b.w);
  return {lon: lerp(lon360(a.lon), lon360(b.lon), k), lat: lerp(a.lat, b.lat, k), w};
};
const camPath = (f: number, start: Cam, keys: CamKey[]): Cam => keys.reduce((c, k) => mixCam(c, k.to, prog(f, k.at, k.len)), {...start, lon: lon360(start.lon)});

type M = {u: number; cam: Cam}; // u = map pixels per screen pixel (multiply screen sizes by u inside the map group)
/** The Pacific map seen through a camera. Children are drawn in MAP PIXEL coordinates inside the same transform. */
const MapCam: React.FC<{cam: Cam; dim?: number; children?: (m: M) => React.ReactNode}> = ({cam, dim = 0.3, children}) => {
  const w = clamp(cam.w, 22, 220);
  const hw = w / 2, hh = (w * H) / W / 2;
  const lon = clamp(lon360(cam.lon), 95 + hw, 335 - hw);
  const lat = clamp(cam.lat, -62 + hh, 62 - hh);
  const s = W / (w * PPD);
  const tx = W / 2 - mx(lon) * s, ty = H / 2 - my(lat) * s;
  return (
    <>
      <Img src={ASSET('map_pacific.jpg')} style={{position: 'absolute', left: 0, top: 0, width: MAP_W, height: MAP_H, maxWidth: 'none', transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, rgba(3,9,18,${dim * 0.75}) 0%, rgba(3,9,18,${dim}) 55%, rgba(3,9,18,${Math.min(0.85, dim + 0.34)}) 100%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 260, background: 'linear-gradient(to bottom, rgba(3,9,18,0.5), rgba(3,9,18,0))'}} />
      <Stage>
        <g transform={`translate(${tx} ${ty}) scale(${s})`}>{children ? children({u: 1 / s, cam: {lon, lat, w}}) : null}</g>
      </Stage>
    </>
  );
};

// ---------------------------------------------------------------- map overlays (sizes given in SCREEN px)
const INK = 'rgba(3,9,18,0.9)';
/** A line traced along a path. `teeth`: +1/-1 draws subduction teeth on the traveller's right/left (overriding plate). */
const Trace: React.FC<{m: M; path: PathSampler; p: number; color?: string; width?: number; teeth?: 1 | -1 | 0; toothDeg?: number; opacity?: number}> = ({m, path, p, color = C.cold, width = 5, teeth = 0, toothDeg = 2.4, opacity = 1}) => {
  if (p <= 0 || opacity <= 0) return null;
  const n = teeth ? Math.max(1, Math.floor(path.length / (toothDeg * PPD))) : 0;
  const h = 8 * m.u;
  return (
    <g opacity={opacity}>
      <path d={path.d} fill="none" stroke={INK} strokeWidth={(width + 5) * m.u} strokeLinecap="round" strokeLinejoin="round" {...path.dash(p)} />
      <path d={path.d} fill="none" stroke={color} strokeWidth={width * m.u} strokeLinecap="round" strokeLinejoin="round" {...path.dash(p)} />
      {Array.from({length: n}, (_, i) => {
        const uu = (i + 0.5) / n;
        if (uu > p) return null;
        const a = path.at(uu), c = Math.cos(a.angle), sn = Math.sin(a.angle);
        const nx = -sn * teeth, ny = c * teeth;
        return <polygon key={i} points={`${a.x - c * h},${a.y - sn * h} ${a.x + c * h},${a.y + sn * h} ${a.x + nx * h * 1.5},${a.y + ny * h * 1.5}`} fill={color} stroke={INK} strokeWidth={1.5 * m.u} strokeLinejoin="round" />;
      })}
    </g>
  );
};
/** Text anchored at a lat/lon with a screen-pixel offset; constant size on screen. */
const ML: React.FC<{m: M; at: LL; dx?: number; dy?: number; size?: number; weight?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; opacity?: number; children: React.ReactNode}> = ({m, at, dx = 0, dy = 0, size = 40, weight = 700, fill = C.text, anchor = 'start', opacity = 1, children}) =>
  opacity <= 0 ? null : <T x={mx(at[1]) + dx * m.u} y={my(at[0]) + dy * m.u} size={size * m.u} weight={weight} fill={fill} anchor={anchor} opacity={opacity}>{children}</T>;
/** Location ring (a place, not an outline). */
const MRing: React.FC<{m: M; at: LL; r?: number; p: number; color?: string; dot?: boolean}> = ({m, at, r = 26, p, color = C.text, dot = false}) => {
  if (p <= 0) return null;
  const x = mx(at[1]), y = my(at[0]), rr = lerp(r * 2.2, r, easeOut(clamp(p))) * m.u;
  return (
    <g opacity={clamp(p * 1.5)}>
      <circle cx={x} cy={y} r={rr} fill="none" stroke={INK} strokeWidth={9 * m.u} />
      <circle cx={x} cy={y} r={rr} fill="none" stroke={color} strokeWidth={4.5 * m.u} />
      {dot ? <circle cx={x} cy={y} r={5 * m.u} fill={color} stroke={INK} strokeWidth={2 * m.u} /> : null}
    </g>
  );
};
const MDot: React.FC<{m: M; at: LL; p: number; r?: number}> = ({m, at, p, r = 8}) =>
  p <= 0 ? null : <circle cx={mx(at[1])} cy={my(at[0])} r={r * m.u * easeOut(clamp(p))} fill={C.text} stroke={INK} strokeWidth={3 * m.u} />;
/** Straight arrow between two lat/lon points, drawn once (p 0..1). */
const MArrow: React.FC<{m: M; from: LL; to: LL; p: number; color?: string; width?: number; head?: number; opacity?: number}> = ({m, from, to, p, color = C.text, width = 6, head = 16, opacity = 1}) => {
  if (p <= 0 || opacity <= 0) return null;
  const a = mp(from), b = mp(to), e = {x: lerp(a.x, b.x, clamp(p)), y: lerp(a.y, b.y, clamp(p))};
  const ang = Math.atan2(b.y - a.y, b.x - a.x), hs = head * m.u, c = Math.cos(ang), s = Math.sin(ang);
  const base = {x: e.x - c * hs * 1.5, y: e.y - s * hs * 1.5};
  return (
    <g opacity={opacity}>
      <line x1={a.x} y1={a.y} x2={base.x} y2={base.y} stroke={INK} strokeWidth={(width + 5) * m.u} strokeLinecap="round" />
      <polygon points={`${e.x},${e.y} ${base.x - s * hs},${base.y + c * hs} ${base.x + s * hs},${base.y - c * hs}`} fill={color} stroke={INK} strokeWidth={2.5 * m.u} strokeLinejoin="round" />
      <line x1={a.x} y1={a.y} x2={base.x} y2={base.y} stroke={color} strokeWidth={width * m.u} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- approximate geography (traced on the relief of this map)
const MARIANA = geo([[24, 143.3], [20, 147.2], [15, 147.6], [12.4, 145.6], [11.3, 142.2], [11, 139.5]]);
const PERU_CHILE = geo([[-3, -81.8], [-6.3, -81.4], [-8.4, -80.6], [-10.5, -79.3], [-13.4, -77.7], [-15.5, -75.6], [-17.4, -73.5], [-18.8, -71.9], [-20.9, -71.3], [-23.8, -71.4], [-27.2, -71.6], [-30.5, -72], [-33.8, -72.7], [-37.2, -73.5], [-40.1, -74], [-45, -75.6]]);
const EPR = geo([[20, -109], [10, -104], [0, -102.5], [-10, -110], [-20, -113.5], [-32, -112], [-45, -113], [-55, -118]]);
const RIM: {path: PathSampler; side: 1 | -1}[] = [
  {path: geo([[17.6, -103.8], [16, -99.7], [15.3, -96.1], [14.1, -93.6], [12.7, -90.8], [11.2, -88], [9.5, -85.2]]), side: -1}, // Middle America
  {path: geo([[48, -126.5], [44.5, -125.6], [41, -125.5]]), side: -1}, // Cascadia
  {path: geo([[58, -150], [53, -165], [51, -178], [51, 170], [54, 163]]), side: 1}, // Aleutian
  {path: geo([[52, 160], [45, 153], [40, 144.5], [34.5, 142]]), side: 1}, // Kuril–Japan
  {path: geo([[34.5, 142], [29, 143], [24, 143.3], [20, 147.2], [15, 147.6], [12.4, 145.6], [11.3, 142.2], [11, 139.5]]), side: 1}, // Izu–Mariana
  {path: geo([[30.5, 132], [28, 130], [24, 125], [23, 122.5]]), side: 1}, // Ryukyu
  {path: geo([[16, 126.2], [10, 127], [5, 128.5]]), side: 1}, // Philippine
  {path: geo([[-15, -172.5], [-20, -173.4], [-24, -175], [-29, -176.3], [-35, -178.5]]), side: 1}, // Tonga–Kermadec
];

// ---------------------------------------------------------------- small shared pieces
const Panel: React.FC<{x: number; y: number; w: number; h: number; opacity?: number; a?: number}> = ({x, y, w, h, opacity = 1, a = 0.74}) => (
  <rect x={x} y={y} width={w} height={h} rx={16} fill={`rgba(3,9,18,${a})`} stroke="rgba(213,226,238,0.28)" strokeWidth={1.5} opacity={opacity} />
);
/** Text on a dark pill (for labels over busy pictures). x,y = centre of the pill. */
const Pill: React.FC<{x: number; y: number; text: string; size?: number; opacity?: number; fill?: string; w?: number}> = ({x, y, text, size = 40, opacity = 1, fill = C.text, w}) => {
  if (opacity <= 0) return null;
  const ww = w ?? text.length * size * 1.02 + 44;
  return (
    <g opacity={opacity}>
      <rect x={x - ww / 2} y={y - size * 0.82} width={ww} height={size * 1.64} rx={10} fill="rgba(3,9,18,0.8)" stroke="rgba(213,226,238,0.5)" strokeWidth={1.5} />
      <text x={x} y={y + size * 0.35} fontFamily={FONT} fontSize={size} fontWeight={700} fill={fill} textAnchor="middle">{text}</text>
    </g>
  );
};

// ---------------------------------------------------------------- the two-bar "約4倍" chart (shared by teaser and result)
const BASE_COL = '#8FA3B8';
const CH = {unit: 96, ratio: 4.3, bw: 140, x1: 50, x2: 262, axis: 430};
/** Origin (x,y) = left end of the common zero line. pBase / pGrow / pBig: 0..1. Identical geometry everywhere; `k` scales it. */
const FourTimesChart: React.FC<{x: number; y: number; k?: number; pBase: number; pGrow: number; pBig: number; opacity?: number; children?: React.ReactNode}> = ({x, y, k = 1, pBase, pGrow, pBig, opacity = 1, children}) => {
  const {unit, ratio, bw, x1, x2, axis} = CH;
  const h1 = unit * easeOut(clamp(pBase)), h2 = unit * ratio * clamp(pGrow);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={opacity}>
      <text x={0} y={-468} fontFamily={FONT} fontSize={36} fontWeight={500} fill="#D5E2EE">マリアナの研究（2018）</text>
      {/* bars share one zero line */}
      <rect x={x1} y={-h1} width={bw} height={h1} fill={BASE_COL} opacity={pBase > 0 ? 1 : 0} />
      {pGrow > 0 ? <rect x={x2} y={-h2} width={bw} height={h2} fill={C.cold} /> : null}
      {pBase >= 1 ? <line x1={x1} y1={-unit} x2={x2 + bw + 14} y2={-unit} stroke="#D5E2EE" strokeWidth={2.5} strokeDasharray="10 9" opacity={0.85 * clamp(pGrow * 4 + 0.001)} /> : null}
      <line x1={0} y1={0} x2={axis} y2={0} stroke={C.text} strokeWidth={4} />
      <text x={x1 + bw / 2} y={52} fontFamily={FONT} fontSize={36} fontWeight={700} fill="#D5E2EE" textAnchor="middle" opacity={clamp(pBase * 2)}>従来の推定</text>
      <text x={x2 + bw / 2 + 8} y={52} fontFamily={FONT} fontSize={36} fontWeight={700} fill={C.cold} textAnchor="middle" opacity={clamp(pGrow * 3)}>新しい推定</text>
      {pBig > 0 ? (
        <g opacity={clamp(pBig * 1.6)} transform={`translate(${axis + 14} -262) scale(${lerp(0.9, 1, easeOut(clamp(pBig)))})`}>
          <text x={0} y={0} fontFamily={FONT} fontSize={104} fontWeight={900} fill={C.cold} letterSpacing="0.01em">約4倍</text>
          <text x={4} y={58} fontFamily={FONT} fontSize={36} fontWeight={500} fill="#D5E2EE">従来推定比</text>
        </g>
      ) : null}
      {children}
    </g>
  );
};

// ================================================================= s00e MarianaTeaser
const MarianaTeaser: React.FC = () => {
  const {f, dur, cue} = useShot();
  const base = cue('base', 43), grow = cue('grow', 112);
  const cam = camPath(f, {lon: 170, lat: 18, w: 90}, [{at: 0, len: dur, to: {lon: 156.5, lat: 17, w: 45}}]);
  const panel = fadeIn(f, base - 12, 10);
  return (
    <Fill color={C.deep}>
      <MapCam cam={cam}>
        {(m) => (
          <>
            <Trace m={m} path={MARIANA} p={ramp(f, 6, 40)} teeth={1} toothDeg={1.6} />
            <ML m={m} at={[19.5, 146.2]} dx={-36} dy={12} anchor="end" size={46} weight={900} opacity={fadeIn(f, 22, 10)}>マリアナ海溝</ML>
          </>
        )}
      </MapCam>
      <Stage>
        <Panel x={1040} y={100} w={824} h={690} opacity={panel} />
        <FourTimesChart x={1096} y={686} pBase={ramp(f, base, base + 12)} pGrow={easeOut(ramp(f, grow, grow + 30))} pBig={ramp(f, grow + 14, grow + 28)} opacity={panel} />
      </Stage>
    </Fill>
  );
};

// ================================================================= s01 MapGalapagos
const SURVEY: LL = [0.8, -86.1];
const MapGalapagos: React.FC = () => {
  const {f, dur, cue, L} = useShot();
  const zoom = cue('zoom', 55), gal = cue('gal', zoom + 56), dive = cue('dive', zoom + 133), aim = L(1);
  const cam = camPath(f, {lon: -145, lat: 0, w: 150}, [
    {at: zoom, len: 105, to: {lon: -85, lat: -0.8, w: 35}},
    {at: zoom + 105, len: dur - zoom - 105, to: {lon: -85.3, lat: -0.7, w: 33.6}},
  ]);
  const pq = prog(f, aim + 2, 16);
  return (
    <Fill color={C.deep}>
      <MapCam cam={cam}>
        {(m) => (
          <>
            <ML m={m} at={[-1.6, -77.6]} dx={0} dy={0} anchor="middle" size={42} opacity={fadeIn(f, zoom + 60, 12)}>エクアドル</ML>
            <ML m={m} at={[-0.6, -90.6]} dx={-78} dy={16} anchor="end" size={42} opacity={fadeIn(f, gal + 4, 12)}>ガラパゴス諸島</ML>
            <MRing m={m} at={SURVEY} p={ramp(f, dive - 4, dive + 14)} r={30} color={C.text} />
            <ML m={m} at={SURVEY} dx={0} dy={-58} anchor="middle" size={40} opacity={fadeIn(f, dive + 8, 12)}>調査海域（おおよその位置）</ML>
            {pq > 0 ? (
              <g>
                <line x1={mx(SURVEY[1]) + 8 * m.u} y1={my(SURVEY[0]) + 30 * m.u} x2={mx(SURVEY[1]) + lerp(8, 14, pq) * m.u} y2={my(SURVEY[0]) + lerp(30, 158, pq) * m.u} stroke={INK} strokeWidth={7 * m.u} strokeLinecap="round" />
                <line x1={mx(SURVEY[1]) + 8 * m.u} y1={my(SURVEY[0]) + 30 * m.u} x2={mx(SURVEY[1]) + lerp(8, 14, pq) * m.u} y2={my(SURVEY[0]) + lerp(30, 158, pq) * m.u} stroke={C.hot} strokeWidth={3 * m.u} strokeLinecap="round" />
                <ML m={m} at={SURVEY} dx={14} dy={216} anchor="middle" size={50} weight={900} fill="#FFD9B5" opacity={fadeIn(f, aim + 12, 10)}>海底から 温かい水？</ML>
              </g>
            ) : null}
          </>
        )}
      </MapCam>
      <Question text="1977年" pos="tl" size={112} opacity={1 - fadeIn(f, dive + 14, 12)} />
      <Plate name="ガラパゴス沖" note="1977年 潜水調査" opacity={fadeIn(f, dive + 20, 12)} />
    </Fill>
  );
};

// ================================================================= s08 MapGuarani (+ sandstone close-up)
const SP = 168;
type Grain = {x: number; y: number; r: number; d: string; g: number};
const GRAINS: Grain[][] = Array.from({length: 9}, (_, r) => Array.from({length: 13}, (_, c) => {
  const i = r * 13 + c;
  const x = -50 + c * SP + (r % 2) * (SP / 2) + (rnd(i, 1) - 0.5) * 22;
  const y = -30 + r * SP * 0.866 + (rnd(i, 2) - 0.5) * 22;
  const rad = SP * (0.405 + 0.095 * rnd(i, 3));
  const n = 11, pts: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rnd(i, 4) * 6, rr = rad * (1 + (rnd(i * 17 + k, 5) - 0.5) * 0.2);
    pts.push({x: x + Math.cos(a) * rr, y: y + Math.sin(a) * rr * (0.9 + 0.16 * rnd(i, 6))});
  }
  const mid = (a: Pt, b: Pt) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
  const s0 = mid(pts[n - 1], pts[0]);
  const d = `M ${s0.x.toFixed(1)} ${s0.y.toFixed(1)} ` + pts.map((p, k) => { const q = mid(p, pts[(k + 1) % n]); return `Q ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(' ') + ' Z';
  return {x, y, r: rad, d, g: Math.floor(rnd(i, 7) * 4)};
}));
const PORES: Pt[] = (() => {
  const out: Pt[] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 12; c++) {
    const a = GRAINS[r][c], b = GRAINS[r][c + 1], below = GRAINS[r + 1];
    const tri: [Grain, Grain, Grain][] = r % 2 === 0 ? [[a, b, below[c]], [b, below[c], below[c + 1]]] : [[a, b, below[c + 1]], [a, below[c], below[c + 1]]];
    tri.forEach((t, k) => {
      const p = {x: (t[0].x + t[1].x + t[2].x) / 3, y: (t[0].y + t[1].y + t[2].y) / 3};
      const gap = Math.min(...t.map((g) => Math.hypot(g.x - p.x, g.y - p.y) - g.r));
      if (gap > 12 && p.x > 20 && p.x < W - 20 && p.y > 20 && p.y < H - 20) out.push(p);
      void k;
    });
  }
  return out;
})();
const GRAD = [['#EADDC2', '#C4B08C', '#8C7B60'], ['#DAD3C6', '#A9A196', '#77716A'], ['#EFE3CB', '#CDB992', '#917F62'], ['#D6C9AE', '#AD9D7F', '#7A6C55']];

const Sandstone: React.FC<{t: number; grain: number; pore: number; opacity: number}> = ({t, grain, pore, opacity}) => {
  const push = 1 + 0.04 * ramp(t, 0, 175);
  const gi = GRAINS[3][5], pi = PORES.reduce((b, p) => (Math.hypot(p.x - 1180, p.y - 560) < Math.hypot(b.x - 1180, b.y - 560) ? p : b), PORES[0]);
  const lg = prog(t, grain, 12), lp = prog(t, pore + 6, 12);
  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <Stage>
        <defs>
          <linearGradient id="ssWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B5688" /><stop offset="1" stopColor="#06304F" /></linearGradient>
          {GRAD.map((g, i) => (
            <radialGradient key={i} id={`ssG${i}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={g[0]} /><stop offset="0.62" stopColor={g[1]} /><stop offset="1" stopColor={g[2]} /></radialGradient>
          ))}
          <radialGradient id="ssVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#030912" stopOpacity="0" /><stop offset="1" stopColor="#030912" stopOpacity="0.55" /></radialGradient>
        </defs>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${push}) translate(${-W / 2} ${-H / 2})`}>
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="url(#ssWater)" />
          {GRAINS.flat().map((g, i) => <path key={i} d={g.d} fill={`url(#ssG${g.g})`} stroke="#4E4538" strokeWidth={2.5} strokeOpacity={0.75} />)}
          {GRAINS.flat().map((g, i) => (i % 2 ? null : <ellipse key={i} cx={g.x - g.r * 0.28} cy={g.y - g.r * 0.34} rx={g.r * 0.3} ry={g.r * 0.16} fill="#FFFFFF" opacity={0.13} transform={`rotate(-28 ${g.x - g.r * 0.28} ${g.y - g.r * 0.34})`} />))}
          {PORES.map((p, i) => {
            const o = fadeIn(t, pore + rnd(i, 9) * 26, 8);
            return o <= 0 ? null : <ColdDot key={i} x={p.x + Math.sin(t / 19 + i) * 2.5} y={p.y + Math.cos(t / 23 + i * 1.7) * 2.5} r={11} opacity={o} />;
          })}
          {lg > 0 ? <line x1={gi.x} y1={gi.y} x2={lerp(gi.x, 560, lg)} y2={lerp(gi.y, 236, lg)} stroke={C.text} strokeWidth={3.5} /> : null}
          {lg > 0 ? <circle cx={gi.x} cy={gi.y} r={7} fill={C.text} /> : null}
          <Pill x={500} y={200} text="砂粒" size={46} opacity={clamp(lg * 2 - 1)} />
          {lp > 0 ? <line x1={pi.x} y1={pi.y - 14} x2={lerp(pi.x, 1330, lp)} y2={lerp(pi.y - 14, 300, lp)} stroke={C.cold} strokeWidth={3.5} /> : null}
          <Pill x={1400} y={262} text="すき間の水" size={46} fill={C.cold} opacity={clamp(lp * 2 - 1)} />
        </g>
        <rect x={0} y={0} width={W} height={H} fill="url(#ssVig)" />
      </Stage>
      <Tag text="模式図" />
    </div>
  );
};

const COUNTRIES: {name: string; at: LL; cue: string; side: 1 | -1}[] = [
  {name: 'ブラジル', at: [-13, -51], cue: 'c1', side: 1},
  {name: 'アルゼンチン', at: [-33, -65], cue: 'c2', side: -1},
  {name: 'パラグアイ', at: [-23.3, -58.3], cue: 'c3', side: 1},
  {name: 'ウルグアイ', at: [-32.8, -56], cue: 'c4', side: 1},
];
const MapGuarani: React.FC = () => {
  const {f, cue, L} = useShot();
  const name = cue('name', 124), nolake = cue('nolake', 486), grains = cue('grains', 598);
  const cam = camPath(f, {lon: -145, lat: 0, w: 150}, [{at: L(0) + 4, len: 100, to: {lon: -66, lat: -26.2, w: 70}}]);
  const x = fadeIn(f, grains, 10);
  const lake = fadeIn(f, nolake, 10);
  const cross = prog(f, nolake + 24, 12);
  return (
    <Fill color={C.deep}>
      {x < 1 ? (
        <>
          <MapCam cam={cam}>
            {(m) => (
              <>
                {COUNTRIES.map((c) => {
                  const p = fadeIn(f, cue(c.cue, 230), 8);
                  return (
                    <g key={c.name}>
                      <MDot m={m} at={c.at} p={p} />
                      <ML m={m} at={c.at} dx={c.side * 22} dy={15} anchor={c.side > 0 ? 'start' : 'end'} size={46} weight={900} opacity={p}>{c.name}</ML>
                    </g>
                  );
                })}
              </>
            )}
          </MapCam>
          <Question text="グアラニ帯水層" pos="tl" size={84} opacity={fadeIn(f, name, 10)} />
          <div style={{position: 'absolute', left: 112, top: 192, fontFamily: FONT, fontSize: 34, fontWeight: 500, color: '#D5E2EE', lineHeight: 1.45, textShadow: '0 2px 10px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.9)', opacity: fadeIn(f, name + 14, 12)}}>4か国の地下に広がる<br />（範囲の線は描いていません）</div>
          <Stage>
            {lake > 0 ? (
              <g opacity={lake} transform="translate(112 352)">
                <Panel x={0} y={0} w={470} h={300} a={0.8} />
                <clipPath id="lakeClip"><rect x={24} y={24} width={250} height={170} rx={8} /></clipPath>
                <g clipPath="url(#lakeClip)">
                  <rect x={24} y={24} width={250} height={170} fill="#5B5246" />
                  <rect x={24} y={24} width={250} height={26} fill="#6E8F5A" />
                  <ellipse cx={149} cy={126} rx={92} ry={44} fill="#2C8CC9" />
                  <ellipse cx={149} cy={112} rx={92} ry={30} fill="#10202C" />
                  <rect x={57} y={112} width={184} height={16} fill="#2C8CC9" />
                </g>
                <text x={298} y={100} fontFamily={FONT} fontSize={40} fontWeight={900} fill={C.text}>地下</text>
                <text x={298} y={152} fontFamily={FONT} fontSize={40} fontWeight={900} fill={C.text}>の湖</text>
                <text x={24} y={262} fontFamily={FONT} fontSize={36} fontWeight={700} fill="#FF8A7A" opacity={cross}>✕ 湖ではない</text>
                {cross > 0 ? (
                  <g stroke="#FF6B5E" strokeWidth={13} strokeLinecap="round">
                    <line x1={44} y1={40} x2={lerp(44, 254, clamp(cross * 2))} y2={lerp(40, 178, clamp(cross * 2))} />
                    {cross > 0.5 ? <line x1={254} y1={40} x2={lerp(254, 44, clamp(cross * 2 - 1))} y2={lerp(40, 178, clamp(cross * 2 - 1))} /> : null}
                  </g>
                ) : null}
              </g>
            ) : null}
          </Stage>
        </>
      ) : null}
      {x > 0 ? <Sandstone t={f - grains} grain={cue('grain', grains + 64) - grains} pore={cue('pore', grains + 104) - grains} opacity={x} /> : null}
    </Fill>
  );
};

// ================================================================= s16 MapNazca
const SECTION: [LL, LL] = [[-22, -77.5], [-22, -63.5]];
const MapNazca: React.FC = () => {
  const {f, cue} = useShot();
  const ridge = cue('ridge', 0), cm = cue('cm', 65), nazca = cue('nazca', 225), trench = cue('trench', 463), andes = cue('andes', 568), ring = cue('ring', 711), japan = cue('japan', 862);
  const cam = camPath(f, {lon: -95, lat: -18, w: 95}, [{at: ring, len: 84, to: {lon: -145, lat: 0, w: 215}}]);
  const local = 1 - fadeIn(f, ring + 6, 22); // local labels leave as the camera pulls out
  const spread = [3, -14.5, -26];
  const ridgeLon = (lat: number) => { for (let i = 0; i <= 200; i++) { const p = EPR.at(i / 200); if (p.y >= my(lat)) return p.x / PPD + 95 - 360; } return -110; };
  return (
    <Fill color={C.deep}>
      <MapCam cam={cam}>
        {(m) => (
          <>
            {/* ridge */}
            <Trace m={m} path={EPR} p={ramp(f, ridge, ridge + 34)} color={C.hot} width={6} />
            <ML m={m} at={[-8.5, -109.5]} dx={-30} dy={14} anchor="end" size={48} weight={900} fill="#FFD9B5" opacity={fadeIn(f, ridge + 18, 10)}>海嶺</ML>
            {spread.map((lat, i) => {
              const lo = ridgeLon(lat), p = prog(f, cm + i * 6, 26);
              return (
                <g key={i}>
                  <MArrow m={m} from={[lat, lo - 1.6]} to={[lat, lo - 7.2]} p={p} width={5} head={12} opacity={local} />
                  <MArrow m={m} from={[lat, lo + 1.6]} to={[lat, lo + 7.2]} p={p} width={5} head={12} opacity={local} />
                </g>
              );
            })}
            <ML m={m} at={[-26, ridgeLon(-26) - 7.2]} dx={-18} dy={14} anchor="end" size={40} opacity={fadeIn(f, cm + 20, 10) * local}>年に数cm</ML>
            {/* Nazca plate */}
            <ML m={m} at={[-5.2, -89.5]} anchor="middle" size={52} weight={900} opacity={fadeIn(f, nazca, 12) * local}>ナスカプレート</ML>
            <MArrow m={m} from={[-10.5, -100]} to={[-10.5, -82.5]} p={prog(f, nazca + 24, 80)} width={11} head={24} opacity={local} />
            {/* trench */}
            <Trace m={m} path={PERU_CHILE} p={ramp(f, trench, trench + 30)} teeth={-1} toothDeg={3} />
            <ML m={m} at={[-15.5, -75.6]} dx={-34} dy={40} anchor="end" size={48} weight={900} fill={C.cold} opacity={fadeIn(f, trench + 14, 10) * local}>海溝</ML>
            {(() => {
              const p = prog(f, trench + 48, 22) ; if (p <= 0 || local <= 0) return null;
              const a = mp(SECTION[0]), b = mp(SECTION[1]), e = lerp(a.x, b.x, p);
              return (
                <g opacity={local}>
                  <line x1={a.x} y1={a.y} x2={e} y2={a.y} stroke={INK} strokeWidth={9 * m.u} />
                  <line x1={a.x} y1={a.y} x2={e} y2={a.y} stroke={C.text} strokeWidth={4 * m.u} strokeDasharray={`${14 * m.u} ${8 * m.u}`} />
                  <line x1={a.x} y1={a.y - 16 * m.u} x2={a.x} y2={a.y + 16 * m.u} stroke={C.text} strokeWidth={5 * m.u} />
                  {p >= 1 ? <line x1={b.x} y1={b.y - 16 * m.u} x2={b.x} y2={b.y + 16 * m.u} stroke={C.text} strokeWidth={5 * m.u} /> : null}
                </g>
              );
            })()}
            <ML m={m} at={SECTION[0]} dx={-16} dy={58} anchor="end" size={40} opacity={fadeIn(f, trench + 52, 10) * local}>A 海側</ML>
            <ML m={m} at={SECTION[1]} dx={16} dy={58} anchor="start" size={40} opacity={fadeIn(f, trench + 70, 10) * local}>B 陸側</ML>
            <ML m={m} at={[-12.2, -67.5]} dx={0} dy={0} anchor="start" size={46} weight={900} opacity={fadeIn(f, andes, 10) * local}>アンデス山脈</ML>
            {andes <= f && local > 0 ? <line x1={mx(-72.6)} y1={my(-13.4)} x2={mx(-72.6) + lerp(0, 112, prog(f, andes, 12)) * m.u} y2={my(-13.4) - lerp(0, 22, prog(f, andes, 12)) * m.u} stroke={C.text} strokeWidth={3 * m.u} opacity={local} /> : null}
            {/* Pacific rim */}
            {RIM.map((r, i) => <Trace key={i} m={m} path={r.path} p={ramp(f, ring + 44 + i * 13, ring + 44 + i * 13 + 15)} teeth={r.side} toothDeg={3} />)}
            <ML m={m} at={[21, -150]} anchor="middle" size={46} weight={900} fill={C.cold} opacity={fadeIn(f, ring + 70, 12)}>沈み込み帯（おおよその位置）</ML>
            <MRing m={m} at={[36, 138]} p={ramp(f, japan, japan + 14)} r={34} />
            <ML m={m} at={[36, 138]} dx={-46} dy={-30} anchor="end" size={48} weight={900} opacity={fadeIn(f, japan + 6, 10)}>日本列島</ML>
          </>
        )}
      </MapCam>
    </Fill>
  );
};

// ================================================================= s18 MapMariana
const STATIONS: LL[] = Array.from({length: 16}, (_, i) => [17.6 + (i % 2 ? 0.42 : -0.42), lerp(140.6, 153.4, i / 15)] as LL);
const QUAKE: LL = [13.7, 146.1];
const QDIST = STATIONS.map((s) => Math.hypot(mx(s[1]) - mx(QUAKE[1]), my(s[0]) - my(QUAKE[0]))); // map px
const WAVE_V = 200 / 58; // map px per frame
const burst = (x: number, x0: number, len: number, k: number) => { const d = x - x0; return d < 0 || d > len ? 0 : Math.sin(d * k) * Math.sin((Math.PI * d) / len) * Math.exp(-d / (len * 0.55)) * 1.9; };

const MapMariana: React.FC = () => {
  const {f, cue, L} = useShot();
  const mar = cue('mariana', 120), obs = cue('obs', 259), wave = cue('wave', 347), slow = cue('slow', 428), infer = cue('infer', 552);
  const cam = camPath(f, {lon: 165, lat: 13, w: 110}, [{at: mar, len: 96, to: {lon: 152, lat: 16, w: 40}}]);
  const tw = f - wave;
  const R = tw * WAVE_V;
  const panel = fadeIn(f, wave - 6, 12);
  const rec = 1 - fadeIn(f, slow - 4, 10), cmp = fadeIn(f, slow + 2, 10);
  // record section geometry
  const px = 1130, py = 124, pw = 734, ph = 668;
  const rx0 = px + 40, rx1 = px + pw - 40, ry0 = py + 110, rstep = 31.5;
  const now = lerp(rx0, rx1, ramp(tw, 0, 74));
  // dry / wet comparison
  const bx0 = px + 46, bx1 = px + pw - 46;
  const run = (f - slow - 16) % 170, lap = f - slow - 16 < 0 ? -1 : run;
  const dryU = lap < 0 ? 0 : ramp(lap, 0, 62), wetU = lap < 0 ? 0 : ramp(lap, 0, 108);
  const packet = (y: number, u: number, col: string) => {
    const hx = lerp(bx0 + 40, bx1 - 40, u);
    const pts = Array.from({length: 41}, (_, i) => { const xx = hx - 70 + i * 3.5, d = (xx - hx) / 70; return `${xx.toFixed(1)},${(y + Math.sin((xx - hx) * 0.16) * 25 * Math.exp(-d * d * 3.2)).toFixed(1)}`; }).join(' ');
    return <polyline points={pts} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />;
  };
  return (
    <Fill color={C.deep}>
      <MapCam cam={cam}>
        {(m) => (
          <>
            <Trace m={m} path={MARIANA} p={ramp(f, mar + 30, mar + 70)} teeth={1} toothDeg={1.6} />
            <ML m={m} at={[22.3, 145.2]} dx={40} dy={0} size={46} weight={900} fill={C.cold} opacity={fadeIn(f, mar + 56, 10)}>マリアナ海溝</ML>
            {/* wavefronts (once) */}
            {tw >= 0 ? [0, 1, 2].map((i) => {
              const r = R - i * 30;
              if (r <= 4) return null;
              const o = (1 - ramp(r, 170, 330)) * (1 - i * 0.28);
              return o <= 0 ? null : <circle key={i} cx={mx(QUAKE[1])} cy={my(QUAKE[0])} r={r} fill="none" stroke="#FFE7A8" strokeWidth={(5 - i) * m.u} opacity={o} />;
            }) : null}
            {tw >= -2 ? (
              <g opacity={fadeIn(f, wave - 2, 6)}>
                <circle cx={mx(QUAKE[1])} cy={my(QUAKE[0])} r={11 * m.u} fill="#FFE7A8" stroke={INK} strokeWidth={3 * m.u} />
                <ML m={m} at={QUAKE} dx={-22} dy={14} anchor="end" size={42} weight={900} fill="#FFE7A8">地震</ML>
              </g>
            ) : null}
            {/* ocean-bottom seismometers */}
            {STATIONS.map((s, i) => {
              const a = fadeIn(f, obs + i * 2.6, 7);
              if (a <= 0) return null;
              const tArr = QDIST[i] / WAVE_V, hit = tw >= tArr ? 1 - ramp(tw, tArr, tArr + 16) : 0;
              const x = mx(s[1]), y = my(s[0]), u = m.u * (1 + hit * 0.5);
              return (
                <g key={i} opacity={a}>
                  <path d={`M ${x - 12 * u} ${y + 15 * u} L ${x + 12 * u} ${y + 15 * u} L ${x + 7 * u} ${y + 6 * u} L ${x - 7 * u} ${y + 6 * u} Z`} fill={INK} stroke={C.text} strokeWidth={2.2 * m.u} strokeLinejoin="round" />
                  <circle cx={x} cy={y} r={9 * u} fill={hit > 0 ? `rgba(255,231,168,${0.35 + hit * 0.65})` : '#1B2B3A'} stroke={C.text} strokeWidth={2.6 * m.u} />
                </g>
              );
            })}
            <ML m={m} at={[17.6, 147]} dx={0} dy={-52} anchor="middle" size={40} opacity={fadeIn(f, obs + 22, 10)}>海底地震計（模式配置）</ML>
          </>
        )}
      </MapCam>
      <Question text="どれだけの水が沈む？" size={84} opacity={fadeIn(f, L(0) + 2, 10) * (1 - fadeIn(f, obs - 14, 12))} />
      <Stage>
        <Panel x={px} y={py} w={pw} h={ph} opacity={panel} a={0.8} />
        {/* arrival record, station by station */}
        {rec > 0 && panel > 0 ? (
          <g opacity={rec * panel}>
            <text x={px + 40} y={py + 64} fontFamily={FONT} fontSize={38} fontWeight={700} fill={C.text}>地震計ごとの記録</text>
            {STATIONS.map((_, i) => {
              const y = ry0 + i * rstep, xa = lerp(rx0, rx1, (QDIST[i] / WAVE_V) / 74);
              const n = Math.max(2, Math.round((now - rx0) / 4));
              const pts = Array.from({length: n}, (_, k) => { const xx = rx0 + ((now - rx0) * k) / (n - 1); return `${xx.toFixed(1)},${(y - burst(xx, xa, 150, 0.21 + rnd(i, 3) * 0.04) * 13).toFixed(1)}`; }).join(' ');
              return (
                <g key={i}>
                  <line x1={rx0} y1={y} x2={rx1} y2={y} stroke="rgba(213,226,238,0.16)" strokeWidth={1.5} />
                  <polyline points={pts} fill="none" stroke={now >= xa ? '#FFE7A8' : '#D5E2EE'} strokeWidth={2.6} strokeLinejoin="round" />
                </g>
              );
            })}
            <text x={rx1} y={py + ph - 24} fontFamily={FONT} fontSize={36} fontWeight={500} fill="#D5E2EE" textAnchor="end">時間 →</text>
          </g>
        ) : null}
        {/* dry vs water-bearing rock */}
        {cmp > 0 ? (
          <g opacity={cmp}>
            <text x={bx0} y={py + 86} fontFamily={FONT} fontSize={42} fontWeight={900} fill={C.text}>乾いた岩：速い</text>
            <rect x={bx0} y={py + 112} width={bx1 - bx0} height={92} rx={8} fill={C.rock} stroke={C.rockLight} strokeWidth={2} />
            {packet(py + 158, dryU, '#FFE7A8')}
            <text x={bx0} y={py + 306} fontFamily={FONT} fontSize={42} fontWeight={900} fill={C.bound}>水を含んだ岩：遅い</text>
            <rect x={bx0} y={py + 332} width={bx1 - bx0} height={92} rx={8} fill="#2F4A4C" stroke={C.bound} strokeOpacity={0.6} strokeWidth={2} />
            {Array.from({length: 13}, (_, i) => <BoundMark key={i} x={bx0 + 30 + i * 49 + (rnd(i, 4) - 0.5) * 12} y={py + 378 + (i % 2 ? 26 : -26)} s={7} opacity={0.75} />)}
            {packet(py + 378, wetU, '#FFE7A8')}
            <line x1={bx0 + 40} y1={py + 100} x2={bx0 + 40} y2={py + 436} stroke="#D5E2EE" strokeWidth={2.5} strokeDasharray="8 8" />
            <line x1={bx1 - 40} y1={py + 100} x2={bx1 - 40} y2={py + 436} stroke="#D5E2EE" strokeWidth={2.5} strokeDasharray="8 8" />
            <text x={bx0 + 40} y={py + 478} fontFamily={FONT} fontSize={36} fontWeight={500} fill="#D5E2EE" textAnchor="middle">出発</text>
            <text x={bx1 - 40} y={py + 478} fontFamily={FONT} fontSize={36} fontWeight={500} fill="#D5E2EE" textAnchor="middle">到着</text>
            <g opacity={fadeIn(f, infer, 12)}>
              <line x1={bx0} y1={py + 520} x2={bx1} y2={py + 520} stroke="rgba(213,226,238,0.3)" strokeWidth={1.5} />
              <text x={bx0} y={py + 584} fontFamily={FONT} fontSize={42} fontWeight={900} fill={C.text}>波の遅れ → 岩の状態を推定</text>
            </g>
          </g>
        ) : null}
      </Stage>
      <Tag text="模式図" opacity={panel} />
    </Fill>
  );
};

// ================================================================= s19 MarianaResult
const SX0 = 90, SX1 = 930, SY0 = 222, SY1 = 790;
const bend = (x: number) => { const t = clamp((x - 520) / 410); return 190 * t * t; };
const surf = (x: number, off: number) => 322 + off + bend(x);
const band = (o1: number, o2: number) => {
  const xs = Array.from({length: 29}, (_, i) => SX0 + (i * (SX1 - SX0)) / 28);
  return `M ${xs.map((x) => `${x} ${surf(x, o1)}`).join(' L ')} L ${xs.slice().reverse().map((x) => `${x} ${surf(x, o2)}`).join(' L ')} Z`;
};
const edge = (o: number) => `M ${Array.from({length: 29}, (_, i) => { const x = SX0 + (i * (SX1 - SX0)) / 28; return `${x} ${surf(x, o)}`; }).join(' L ')}`;
const CRUST = 62, OLD = 44, HYD = 196; // px below the seafloor / below the Moho (schematic, not to scale)
const MARKS = Array.from({length: 5}, (_, r) => Array.from({length: 15}, (_, c) => ({x: SX0 + 30 + c * 56 + (rnd(r * 15 + c, 1) - 0.5) * 20 + (r % 2) * 26, d: 22 + r * 38 + (rnd(r * 15 + c, 2) - 0.5) * 10, rot: (rnd(r * 15 + c, 3) - 0.5) * 30}))).flat();

const MarianaResult: React.FC = () => {
  const {f, cue, L} = useShot();
  const layer = cue('layer', 127), bar = cue('bar', 359), caveat = cue('caveat', 594);
  const sec = fadeIn(f, layer - 4, 14);
  const deep = prog(f, layer + 78, 70); // the hydrated layer reaches deeper than assumed
  const depth = lerp(OLD, HYD, deep);
  const dim = prog(f, layer + 150, 16);
  const dx = 400;
  const tagBox = (x: number, y: number, w: number, text: string, o: number, col = C.text) => (
    <g opacity={o}>
      <rect x={x} y={y - 35} width={w} height={54} rx={8} fill="rgba(3,9,18,0.7)" stroke="rgba(213,226,238,0.55)" strokeWidth={1.5} />
      <text x={x + w / 2} y={y + 5} fontFamily={FONT} fontSize={36} fontWeight={700} fill={col} textAnchor="middle">{text}</text>
    </g>
  );
  return (
    <Fill color={C.space} style={{background: `radial-gradient(ellipse at 50% 38%, #0B3553 0%, ${C.deep} 45%, ${C.space} 100%)`}}>
      <Question text="2018年 発表" pos="tl" size={84} opacity={fadeIn(f, L(0), 10)} />
      <Stage>
        <defs>
          <clipPath id="mrClip"><rect x={SX0} y={SY0} width={SX1 - SX0} height={SY1 - SY0} rx={14} /></clipPath>
          <linearGradient id="mrSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.sea} /><stop offset="1" stopColor="#0B3A5E" /></linearGradient>
          <linearGradient id="mrMantle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3330" /><stop offset="1" stopColor="#1C1817" /></linearGradient>
        </defs>
        {/* cross-section sketch of the incoming plate */}
        {sec > 0 ? (
          <g opacity={sec}>
            <g clipPath="url(#mrClip)">
              <rect x={SX0} y={SY0} width={SX1 - SX0} height={SY1 - SY0} fill="url(#mrMantle)" />
              <rect x={SX0} y={SY0} width={SX1 - SX0} height={surf(SX1, 0) - SY0 + 4} fill="url(#mrSea)" />
              <path d={`${band(0, 700)}`} fill="url(#mrMantle)" />
              <path d={band(CRUST, CRUST + depth)} fill="#2C5A50" opacity={0.9} />
              <path d={band(0, CRUST)} fill={C.rockLight} />
              <path d={edge(0)} fill="none" stroke="#9FB2C4" strokeWidth={3} />
              <path d={edge(CRUST)} fill="none" stroke="#10161C" strokeWidth={3} />
              {MARKS.map((k, i) => {
                const o = k.d <= OLD ? 1 : fadeIn(depth, k.d + 4, 14);
                return o <= 0 ? null : <BoundMark key={i} x={k.x} y={surf(k.x, CRUST + k.d)} s={8.5} rot={k.rot} opacity={o * 0.95} />;
              })}
              <path d={edge(CRUST + OLD)} fill="none" stroke="#F7FAFC" strokeWidth={3} strokeDasharray="12 9" opacity={0.9} />
              <path d={edge(CRUST + depth)} fill="none" stroke={C.bound} strokeWidth={3} opacity={deep} />
            </g>
            <rect x={SX0} y={SY0} width={SX1 - SX0} height={SY1 - SY0} rx={14} fill="none" stroke="rgba(213,226,238,0.4)" strokeWidth={2} />
            <T x={SX0 + 26} y={292} size={38}>海</T>
            <T x={SX0 + 26} y={surf(SX0, CRUST / 2) + 14} size={38}>地殻</T>
            <T x={SX1 - 22} y={296} size={38} anchor="end">海溝 →</T>
            <g>
              <rect x={SX0 + 16} y={surf(SX0, CRUST + OLD) + 12} width={236} height={52} rx={8} fill="rgba(3,9,18,0.78)" />
              <text x={SX0 + 30} y={surf(SX0, CRUST + OLD) + 51} fontFamily={FONT} fontSize={36} fontWeight={700} fill={C.text}>従来の想定</text>
              <line x1={SX0 + 40} y1={surf(SX0, CRUST + OLD) + 12} x2={SX0 + 40} y2={surf(SX0, CRUST + OLD) + 2} stroke={C.text} strokeWidth={3} />
            </g>
            <T x={SX0 + 26} y={surf(SX0, CRUST + HYD) + 56} size={40} weight={900} fill={C.bound} opacity={clamp(deep * 2 - 1)}>↑ 水を含んだ岩の層</T>
            {/* dimension */}
            {dim > 0 ? (
              <g opacity={dim}>
                <line x1={dx} y1={surf(dx, CRUST) + 4} x2={dx} y2={surf(dx, CRUST + HYD) - 4} stroke={C.text} strokeWidth={4} />
                <polygon points={`${dx},${surf(dx, CRUST)} ${dx - 11},${surf(dx, CRUST) + 20} ${dx + 11},${surf(dx, CRUST) + 20}`} fill={C.text} />
                <polygon points={`${dx},${surf(dx, CRUST + HYD)} ${dx - 11},${surf(dx, CRUST + HYD) - 20} ${dx + 11},${surf(dx, CRUST + HYD) - 20}`} fill={C.text} />
                <rect x={dx + 16} y={surf(dx, CRUST + HYD / 2) + 8} width={432} height={58} rx={8} fill="rgba(3,9,18,0.8)" />
                <text x={dx + 30} y={surf(dx, CRUST + HYD / 2) + 51} fontFamily={FONT} fontSize={40} fontWeight={900} fill={C.text}>地殻の下 約24 km まで</text>
              </g>
            ) : null}
            <T x={SX0 + 26} y={SY1 - 30} size={36} weight={500} fill="#D5E2EE" opacity={fadeIn(f, layer + 170, 12)}>深さの基準：地殻の底（モホ面）から</T>
            <g>
              <rect x={SX1 - 300} y={SY0 - 58} width={300} height={48} rx={6} fill="rgba(3,9,18,0.62)" stroke="rgba(213,226,238,0.55)" strokeWidth={1.5} />
              <text x={SX1 - 150} y={SY0 - 23} fontFamily={FONT} fontSize={30} fontWeight={500} fill="#D5E2EE" textAnchor="middle">模式図・縮尺不同</text>
            </g>
          </g>
        ) : null}
        {/* the same chart as the teaser */}
        <FourTimesChart x={1030} y={596} k={1.1} pBase={ramp(f, 2, 14)} pGrow={easeOut(ramp(f, bar, bar + 34))} pBig={ramp(f, bar + 16, bar + 30)}>
          <g opacity={fadeIn(f, bar + 70, 12)}>
            <text x={448} y={-140} fontFamily={FONT} fontSize={34} fontWeight={500} fill={C.text}>論文では</text>
            <text x={448} y={-96} fontFamily={FONT} fontSize={34} fontWeight={700} fill={C.text}>“少なくとも4.3倍”</text>
          </g>
        </FourTimesChart>
        {tagBox(1030, 708, 784, '対象：マリアナ地域（全地球の実測ではない）', fadeIn(f, caveat, 12))}
        <g opacity={fadeIn(f, caveat + 70, 12)}>
          {tagBox(1030, 774, 350, '観測：地震波の速さ', 1)}
          <text x={1405} y={779} fontFamily={FONT} fontSize={40} fontWeight={900} fill={C.text} textAnchor="middle">→</text>
          {tagBox(1430, 774, 384, '推定：岩が含む水の量', 1, C.bound)}
        </g>
      </Stage>
    </Fill>
  );
};

export const views: Record<string, React.FC> = {MarianaTeaser, MapGalapagos, MapGuarani, MapNazca, MapMariana, MarianaResult};
