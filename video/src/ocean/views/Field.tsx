// Field views: beach, deep-sea dive, vents. All original illustrations (no photographs), deterministic from the frame.
import React from 'react';
import {Img} from 'remotion';
import {ASSET, BoundMark, C, Callout, ColdDot, Fill, H, HotArrow, Plate, Pt, Question, Stage, T, Tag, W, bezierPath, clamp, easeInOut, easeOut, fadeIn, lerp, polyPath, prog, ramp, rnd, useShot} from '../kit';
import {RidgeSection} from '../sections';

// ------------------------------------------------------------------ helpers
const n1 = (v: number) => Math.round(v * 10) / 10;
const TAU = Math.PI * 2;
const smoothClosed = (pts: Pt[]) => {
  const n = pts.length;
  let d = `M ${n1(pts[0].x)} ${n1(pts[0].y)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C ${n1(p1.x + (p2.x - p0.x) / 6)} ${n1(p1.y + (p2.y - p0.y) / 6)} ${n1(p2.x - (p3.x - p1.x) / 6)} ${n1(p2.y - (p3.y - p1.y) / 6)} ${n1(p2.x)} ${n1(p2.y)}`;
  }
  return d + ' Z';
};
const smoothOpen = (pts: Pt[]) => {
  const n = pts.length;
  let d = `M ${n1(pts[0].x)} ${n1(pts[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    d += ` C ${n1(p1.x + (p2.x - p0.x) / 6)} ${n1(p1.y + (p2.y - p0.y) / 6)} ${n1(p2.x - (p3.x - p1.x) / 6)} ${n1(p2.y - (p3.y - p1.y) / 6)} ${n1(p2.x)} ${n1(p2.y)}`;
  }
  return d;
};
const blob = (cx: number, cy: number, rx: number, ry: number, seed: number, n = 14, jit = 0.1) =>
  smoothClosed(Array.from({length: n}, (_, i) => {
    const a = (i / n) * TAU, k = 1 + (rnd(i, seed) - 0.5) * 2 * jit;
    return {x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k};
  }));
/** jagged polyline from a to b (end points exact) */
const jagged = (a: Pt, b: Pt, n: number, amp: number, seed: number): Pt[] => {
  const len = Math.hypot(b.x - a.x, b.y - a.y), nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
  return Array.from({length: n + 1}, (_, i) => {
    const t = i / n, j = i === 0 || i === n ? 0 : (rnd(i, seed) - 0.5) * 2 * amp, s = i === 0 || i === n ? 0 : (rnd(i, seed + 0.5) - 0.5) * (len / n) * 0.5;
    return {x: lerp(a.x, b.x, t) + nx * j + ((b.x - a.x) / len) * s, y: lerp(a.y, b.y, t) + ny * j + ((b.y - a.y) / len) * s};
  });
};
const lineD = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${n1(p.x)} ${n1(p.y)}`).join(' ');
/** a crack as a filled tapering polygon around a polyline */
const crackPoly = (pts: Pt[], wOf: (t: number) => number, seed: number) => {
  const L: Pt[] = [], R: Pt[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
    const w = wOf(i / (pts.length - 1)) * (0.55 + 0.9 * rnd(i, seed)) * 0.5;
    L.push({x: p.x + nx * w, y: p.y + ny * w});
    R.push({x: p.x - nx * w * 0.8, y: p.y - ny * w * 0.8});
  });
  return lineD([...L, ...R.reverse()]) + ' Z';
};
const hexRgb = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a: string, b: string, t: number) => {
  const A = hexRgb(a), B = hexRgb(b);
  return `rgb(${Math.round(lerp(A[0], B[0], t))},${Math.round(lerp(A[1], B[1], t))},${Math.round(lerp(A[2], B[2], t))})`;
};
const comma = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/** Makes Remotion wait for a texture that is then used inside SVG patterns. */
const Tex: React.FC<{name: string}> = ({name}) => <Img src={ASSET(name)} style={{position: 'absolute', left: 0, top: 0, width: 4, height: 4, opacity: 0.01}} />;
const TexPattern: React.FC<{id: string; name: string}> = ({id, name}) => (
  <pattern id={id} patternUnits="userSpaceOnUse" width={W} height={H}>
    <image href={ASSET(name)} x={0} y={0} width={W} height={H} preserveAspectRatio="none" />
  </pattern>
);
/** fake soft edge: the same path stroked several times with growing width */
const Soft: React.FC<{d: string; color: string; w?: number; o?: number; fill?: boolean}> = ({d, color, w = 40, o = 0.12, fill = true}) => (
  <g>
    {[1, 0.72, 0.46, 0.22].map((k) => <path key={k} d={d} fill="none" stroke={color} strokeWidth={w * k} strokeOpacity={o} strokeLinejoin="round" />)}
    {fill ? <path d={d} fill={color} fillOpacity={Math.min(1, o * 4)} /> : null}
  </g>
);

// ------------------------------------------------------------------ the sand hole seen from above (opening + ending)
// The long axis of the hole is the diagonal (430,900)→(1500,260); SeabedCrack runs along the same line.
const AX_A: Pt = {x: 430, y: 900}, AX_B: Pt = {x: 1500, y: 260};
const MX = 965, MY = 580;
const ANG = (Math.atan2(AX_B.y - AX_A.y, AX_B.x - AX_A.x) * 180) / Math.PI; // ≈ -30.9°
const HOLE = {
  pile: blob(0, 12, 612, 352, 3, 26, 0.06),
  pileShadow: blob(30, 64, 600, 340, 3, 26, 0.06),
  pileLit: smoothOpen(Array.from({length: 13}, (_, i) => { const a = Math.PI * (1.02 + (i / 12) * 0.96); return {x: Math.cos(a) * 560 * (1 + (rnd(i, 9) - 0.5) * 0.06), y: Math.sin(a) * 312 * (1 + (rnd(i, 9) - 0.5) * 0.06)}; })),
  wall: blob(0, 0, 470, 235, 7, 22, 0.045),
  floor: blob(-6, 22, 350, 150, 11, 16, 0.06),
  clumps: Array.from({length: 64}, (_, i) => {
    const a = (i / 64) * TAU + rnd(i, 20) * 0.1, k = 1.06 + rnd(i, 21) * 0.26, r = 5 + Math.pow(rnd(i, 22), 2.2) * 24;
    const x = Math.cos(a) * 470 * k, y = Math.sin(a) * 235 * k * 1.06;
    return {x, y, r, d: blob(x, y, r, r * 0.74, 30 + i, 8, 0.22), sh: blob(x + 5, y + 9, r * 1.04, r * 0.8, 30 + i, 8, 0.22)};
  }),
  grains: Array.from({length: 11}, (_, i) => ({x: 120 + rnd(i, 40) * 150, y0: 226 + rnd(i, 41) * 12, y1: 118 + rnd(i, 42) * 40, r: i === 0 ? 19 : 5 + rnd(i, 43) * 8, t0: 6 + rnd(i, 44) * 26, dx: -30 - rnd(i, 45) * 40})),
};
const inHoleLocal = (x: number, y: number) => {
  const a = (-ANG * Math.PI) / 180, dx = x - MX, dy = y - MY;
  return {x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a)};
};
const HoleTop: React.FC<{water: number; glint?: number; crumble?: number; f: number; children?: React.ReactNode}> = ({water, glint = 0, crumble, f, children}) => {
  const wrx = 300 * water, wry = 130 * water;
  return (
    <g>
      <defs>
        <TexPattern id="htSand" name="tex_sand.jpg" />
        <linearGradient id="htWet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,238,205,0.10)" /><stop offset="1" stopColor="rgba(38,24,10,0.46)" />
        </linearGradient>
        <linearGradient id="htPile" gradientUnits="userSpaceOnUse" x1="0" y1="-360" x2="0" y2="370">
          <stop offset="0" stopColor="rgba(255,236,196,0.30)" /><stop offset="0.45" stopColor="rgba(255,236,196,0.06)" /><stop offset="1" stopColor="rgba(40,24,8,0.42)" />
        </linearGradient>
        <linearGradient id="htWall" gradientUnits="userSpaceOnUse" x1="0" y1="-240" x2="0" y2="240">
          <stop offset="0" stopColor="rgba(16,9,4,0.96)" /><stop offset="0.5" stopColor="rgba(30,19,9,0.86)" /><stop offset="1" stopColor="rgba(74,50,24,0.5)" />
        </linearGradient>
        <linearGradient id="htClump" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,240,205,0.24)" /><stop offset="1" stopColor="rgba(40,24,8,0.3)" />
        </linearGradient>
        <linearGradient id="htWater" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="190">
          <stop offset="0" stopColor="#6b8f9e" /><stop offset="0.35" stopColor="#2c566b" /><stop offset="1" stopColor="#0c2433" />
        </linearGradient>
        <radialGradient id="htGlint"><stop offset="0" stopColor="rgba(255,255,255,0.95)" /><stop offset="1" stopColor="rgba(255,255,255,0)" /></radialGradient>
        <clipPath id="htWaterClip"><ellipse cx={-6} cy={22} rx={Math.max(1, wrx)} ry={Math.max(1, wry)} /></clipPath>
      </defs>
      <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="url(#htSand)" />
      <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="rgba(74,52,30,0.26)" />
      <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="url(#htWet)" />
      <g transform={`translate(${MX} ${MY}) rotate(${ANG})`}>
        <Soft d={HOLE.pileShadow} color="#23160a" w={120} o={0.06} />
        <Soft d={HOLE.pile} color="#dcc08c" w={110} o={0.055} />
        <Soft d={HOLE.pileLit} color="#f3e2bb" w={60} o={0.05} fill={false} />
        <Soft d={HOLE.wall} color="#2a1a0b" w={56} o={0.07} fill={false} />
        {HOLE.clumps.map((c, i) => (
          <g key={i}>
            <path d={c.sh} fill="rgba(34,20,8,0.26)" />
            <path d={c.d} fill="url(#htSand)" />
            <path d={c.d} fill="url(#htClump)" />
          </g>
        ))}
        <path d={HOLE.wall} fill="url(#htSand)" />
        <path d={HOLE.wall} fill="url(#htWall)" />
        <Soft d={HOLE.floor} color="#0b0603" w={70} o={0.16} />
        {/* damp sand sliding down the lit wall */}
        {crumble !== undefined ? (
          <g>
            {HOLE.grains.map((g, i) => {
              const t = ramp(crumble, g.t0, g.t0 + 24), e = t * t * (3 - 2 * t);
              return (
                <g key={i} transform={`translate(${n1(g.x + g.dx * e * 0.5)} ${n1(lerp(g.y0, g.y1, e))})`}>
                  <ellipse cx={1.5} cy={2.5} rx={g.r} ry={g.r * 0.72} fill="rgba(20,12,5,0.5)" />
                  <ellipse rx={g.r} ry={g.r * 0.72} fill="#a98a5c" />
                  <ellipse cx={-g.r * 0.2} cy={-g.r * 0.22} rx={g.r * 0.55} ry={g.r * 0.32} fill="rgba(240,220,178,0.55)" />
                </g>
              );
            })}
          </g>
        ) : null}
        {water > 0.01 ? (
          <g>
            <ellipse cx={-6} cy={22} rx={wrx + 16} ry={wry + 10} fill="rgba(8,5,2,0.28)" />
            <ellipse cx={-6} cy={22} rx={wrx + 7} ry={wry + 4.5} fill="rgba(8,5,2,0.4)" />
            <ellipse cx={-6} cy={22} rx={wrx} ry={wry} fill="url(#htWater)" />
            <ellipse cx={-6} cy={22} rx={wrx} ry={wry} fill="url(#htSand)" opacity={0.16} />
            <g clipPath="url(#htWaterClip)">
              <ellipse cx={-6 - wrx * 0.1} cy={22 - wry * 0.42} rx={wrx * 0.78} ry={wry * 0.3} fill="rgba(190,225,240,0.16)" />
              {/* slow moving highlight along the long axis */}
              <ellipse cx={lerp(-wrx * 0.45, wrx * 0.2, (Math.sin(f / 38) + 1) / 2)} cy={14} rx={wrx * 0.42 + glint * 70} ry={2.5 + water * 2 + glint * 6} fill="#FFFFFF" opacity={0.26 + 0.64 * glint} />
              <ellipse cx={lerp(wrx * 0.5, wrx * 0.1, (Math.sin(f / 52 + 1) + 1) / 2)} cy={40} rx={wrx * 0.2} ry={3} fill="#FFFFFF" opacity={0.22} />
              {children}
            </g>
            <ellipse cx={-6} cy={22} rx={wrx} ry={wry} fill="none" stroke="rgba(200,232,245,0.3)" strokeWidth={2} />
            {glint > 0 ? <ellipse cx={40} cy={12} rx={60 + 170 * glint} ry={14 + 40 * glint} fill="url(#htGlint)" opacity={glint} /> : null}
          </g>
        ) : null}
      </g>
    </g>
  );
};

const BeachHole: React.FC = () => {
  const {f, dur, cue} = useShot();
  const cw = cue('water', 55);
  const z = 1 + 0.045 * ramp(f, 0, dur);
  return (
    <Fill color="#6b563a">
      <Tex name="tex_sand.jpg" />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${MX}px ${MY}px`}}>
        <Stage>
          <HoleTop f={f} water={0.92 * easeOut(ramp(f, cw, dur - 8))} glint={ramp(f, dur - 12, dur - 3)} crumble={f} />
        </Stage>
      </div>
    </Fill>
  );
};

// ------------------------------------------------------------------ seabed crack (same diagonal as the hole)
const CRACK = (() => {
  const dir = {x: AX_B.x - AX_A.x, y: AX_B.y - AX_A.y}, len = Math.hypot(dir.x, dir.y), ux = dir.x / len, uy = dir.y / len;
  const ext = 330; // the crack continues, fading, beyond the traced part
  const main = jagged(AX_A, AX_B, 30, 17, 61);
  const pre = jagged({x: AX_A.x - ux * ext, y: AX_A.y - uy * ext}, AX_A, 8, 15, 62), post = jagged(AX_B, {x: AX_B.x + ux * ext, y: AX_B.y + uy * ext}, 8, 15, 63);
  const all = [...pre.slice(0, -1), ...main, ...post.slice(1)];
  const branches = Array.from({length: 9}, (_, i) => {
    const p = main[3 + i * 3], side = i % 2 ? 1 : -1, ang = Math.atan2(uy, ux) + side * (0.55 + rnd(i, 64) * 0.75), l = 170 + rnd(i, 65) * 260;
    const pts = jagged(p, {x: p.x + Math.cos(ang) * l, y: p.y + Math.sin(ang) * l}, 7, 13, 70 + i);
    const twig = jagged(pts[4], {x: pts[4].x + Math.cos(ang - side * 0.9) * l * 0.4, y: pts[4].y + Math.sin(ang - side * 0.9) * l * 0.4}, 4, 8, 90 + i);
    return {d: crackPoly(pts, (t) => 15 * (1 - t) + 1.5, 80 + i), twig: lineD(twig)};
  });
  const hair = Array.from({length: 16}, (_, i) => {
    const a: Pt = {x: rnd(i, 100) * W, y: rnd(i, 101) * H}, ang = rnd(i, 102) * Math.PI, l = 130 + rnd(i, 103) * 260;
    return lineD(jagged(a, {x: a.x + Math.cos(ang) * l, y: a.y + Math.sin(ang) * l}, 6, 12, 110 + i));
  });
  return {
    body: crackPoly(all, (t) => 7 + 38 * Math.pow(Math.sin(Math.PI * t), 0.7), 66),
    core: crackPoly(all, (t) => 2 + 20 * Math.pow(Math.sin(Math.PI * t), 0.7), 66),
    lip: lineD(all.map((p) => ({x: p.x + uy * 12, y: p.y - ux * 12}))), centre: lineD(all), trace: polyPath(main), branches, hair,
  };
})();
const SeabedCrack: React.FC = () => {
  const {f, dur, cue} = useShot();
  const ct = cue('trace', 30);
  const z = 1.0 + 0.03 * ramp(f, 0, dur);
  const u = easeInOut(ramp(f, ct, ct + 46));
  return (
    <Fill color="#02070d">
      <Tex name="tex_rock.jpg" />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${MX}px ${MY}px`}}>
        <Stage>
          <defs>
            <TexPattern id="scRock" name="tex_rock.jpg" />
            <radialGradient id="scLamp" gradientUnits="userSpaceOnUse" cx={1010} cy={560} r={1050}>
              <stop offset="0" stopColor="rgba(120,175,205,0.16)" /><stop offset="0.32" stopColor="rgba(20,50,75,0.12)" /><stop offset="0.7" stopColor="rgba(2,8,16,0.72)" /><stop offset="1" stopColor="rgba(1,5,10,0.95)" />
            </radialGradient>
          </defs>
          <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="url(#scRock)" />
          <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="rgba(3,18,36,0.5)" />
          {CRACK.hair.map((d, i) => <path key={i} d={d} fill="none" stroke="#02060b" strokeWidth={2 + rnd(i, 5) * 2.5} strokeOpacity={0.75} strokeLinejoin="round" />)}
          <Soft d={CRACK.centre} color="#01040a" w={90} o={0.1} fill={false} />
          <path d={CRACK.lip} fill="none" stroke="rgba(150,185,208,0.3)" strokeWidth={5} strokeLinejoin="round" />
          {CRACK.branches.map((b, i) => (
            <g key={i}>
              <path d={b.twig} fill="none" stroke="#02060b" strokeWidth={3} strokeLinejoin="round" />
              <path d={b.d} fill="#01050a" />
            </g>
          ))}
          <path d={CRACK.body} fill="#050d16" />
          <path d={CRACK.core} fill="#000204" />
          <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="url(#scLamp)" />
          {u > 0 ? (
            <g>
              <path d={CRACK.trace.d} fill="none" stroke={C.cold} strokeOpacity={0.22} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" {...CRACK.trace.dash(u)} />
              <path d={CRACK.trace.d} fill="none" stroke={C.cold} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" {...CRACK.trace.dash(u)} />
            </g>
          ) : null}
        </Stage>
      </div>
    </Fill>
  );
};

// ------------------------------------------------------------------ beach cross-section
const BS = (() => {
  const prof: Pt[] = [{x: -40, y: 716}, {x: 150, y: 652}, {x: 300, y: 588}, {x: 420, y: 530}, {x: 520, y: 452}, {x: 620, y: 372}, {x: 720, y: 334}, {x: 900, y: 318}, {x: 1200, y: 306}, {x: 1600, y: 296}, {x: 1980, y: 288}];
  const top = smoothOpen(prof);
  const wt = (x: number) => lerp(530, 505, clamp((x - 420) / 1500));
  const grains = Array.from({length: 30}, (_, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    return blob(-105 + col * 42 + (row % 2) * 20 + (rnd(i, 200) - 0.5) * 8, -92 + row * 44 + (rnd(i, 201) - 0.5) * 8, 17 + rnd(i, 202) * 5, 15 + rnd(i, 203) * 5, 210 + i, 7, 0.16);
  });
  return {top, ground: `${top} L 1980 1500 L -40 1500 Z`, wt, grains, SEA: 530, HX: 910, SURF: 318};
})();
const BeachSection: React.FC = () => {
  const {f, cue, L} = useShot();
  const cCut = cue('cut', 98), cTable = cue('table', 264), cDig = cue('dig', 380), cIn = cue('inflow', 477), cLevel = cue('level', 612), l4 = L(4);
  const cutP = prog(f, cCut, 26);
  const dy = lerp(230, 0, cutP);
  const satP = fadeIn(f, cCut + 52, 24);
  const insetP = prog(f, cCut + 66, 18);
  const tableP = ramp(f, cTable, cTable + 36);
  // hole bottom (deepens step by step)
  const {HX, SURF, SEA} = BS, WT = BS.wt(HX);
  const hb = lerp(lerp(lerp(lerp(352, 410, prog(f, cDig, 12)), 468, prog(f, cDig + 26, 12)), 578, prog(f, cIn - 16, 14)), 640, prog(f, cIn + 24, 14));
  const dug = clamp((hb - 352) / (640 - 352));
  const half = (y: number) => lerp(116, 84, clamp((y - SURF) / (640 - SURF)));
  const holeD = `M ${HX - 122} ${SURF - 8} L ${HX - half(hb)} ${n1(hb)} Q ${HX} ${n1(hb + 10)} ${HX + half(hb)} ${n1(hb)} L ${HX + 122} ${SURF - 10} Z`;
  // water level in the hole
  const wl = f < cLevel ? lerp(640, 566, ramp(f, cIn + 6, cLevel)) : lerp(566, WT, prog(f, cLevel, 34));
  const hasWater = f >= cIn + 6 && wl < hb - 2;
  const dry = fadeIn(f, cDig + 36, 8) * (1 - fadeIn(f, cIn - 18, 8));
  const flowO = fadeIn(f, cIn, 8) * (1 - ramp(f, cLevel + 28, cLevel + 58));
  const guideP = prog(f, cLevel, 22);
  const endP = fadeIn(f, l4 + 40, 12);
  const dots: React.ReactNode[] = [];
  if (flowO > 0) {
    for (let i = 0; i < 18; i++) {
      const ph = (((f - cIn) / 46 + i / 6 + rnd(i, 3) * 0.1) % 1 + 1) % 1, side = i % 3;
      const yy = 548 + ((i * 37) % 74);
      const p = side === 0 ? {x: lerp(690, HX - 96, ph), y: yy} : side === 1 ? {x: lerp(1135, HX + 96, ph), y: yy} : {x: HX - 60 + ((i * 53) % 120), y: lerp(770, 648, ph)};
      dots.push(<ColdDot key={i} x={p.x} y={p.y} r={10} opacity={flowO * Math.min(1, ph * 5) * Math.min(1, (1 - ph) * 4)} />);
    }
  }
  return (
    <Fill color="#cfdde4">
      <Tex name="tex_sand.jpg" />
      <Stage>
        <defs>
          <TexPattern id="bsSand" name="tex_sand.jpg" />
          <linearGradient id="bsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f9dbf" /><stop offset="0.6" stopColor="#b9d2df" /><stop offset="1" stopColor="#e6eef0" /></linearGradient>
          <linearGradient id="bsSea" gradientUnits="userSpaceOnUse" x1="0" y1={SEA} x2="0" y2={760}><stop offset="0" stopColor="#2e93cc" /><stop offset="1" stopColor="#0d4f7d" /></linearGradient>
          <linearGradient id="bsFace" gradientUnits="userSpaceOnUse" x1="0" y1={280} x2="0" y2={1100}><stop offset="0" stopColor="rgba(40,26,10,0.0)" /><stop offset="1" stopColor="rgba(40,26,10,0.5)" /></linearGradient>
          <pattern id="bsPores" patternUnits="userSpaceOnUse" width={44} height={40}>
            <circle cx={10} cy={10} r={4.5} fill={C.cold} fillOpacity={0.5} /><circle cx={32} cy={30} r={4.5} fill={C.cold} fillOpacity={0.5} />
          </pattern>
          <clipPath id="bsGround"><path d={BS.ground} /></clipPath>
          <clipPath id="bsInset"><circle r={110} /></clipPath>
          <clipPath id="bsHole"><path d={holeD} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bsSky)" />
        <g transform={`translate(0 ${n1(dy)})`}>
          {/* sea */}
          <path d={`M -40 ${SEA} L 430 ${SEA} L 430 800 L -40 800 Z`} fill="url(#bsSea)" />
          <line x1={-40} y1={SEA} x2={424} y2={SEA} stroke="rgba(235,248,255,0.8)" strokeWidth={4} />
          {/* ground */}
          <path d={BS.ground} fill="url(#bsSand)" />
          <path d={BS.ground} fill="rgba(214,182,124,0.22)" />
          <path d={BS.ground} fill="url(#bsFace)" opacity={0.4 + 0.6 * cutP} />
          {/* saturated zone */}
          {satP > 0 ? (
            <g clipPath="url(#bsGround)" opacity={satP}>
              <path d={`M -40 ${SEA} L 420 ${SEA} L 1980 ${BS.wt(1980)} L 1980 1500 L -40 1500 Z`} fill="rgba(20,112,176,0.62)" />
              <path d={`M -40 ${SEA} L 420 ${SEA} L 1980 ${BS.wt(1980)} L 1980 1500 L -40 1500 Z`} fill="url(#bsPores)" />
            </g>
          ) : null}
          {/* cut edge */}
          <path d={BS.top} fill="none" stroke="rgba(255,244,214,0.9)" strokeWidth={5} opacity={cutP} strokeDasharray="2600 2600" strokeDashoffset={2600 * (1 - cutP)} />
          {/* spoil heap */}
          <path d={`M ${HX + 118} ${SURF - 8} C ${HX + 170} ${n1(SURF - 30 - 64 * dug)} ${HX + 250} ${n1(SURF - 34 - 70 * dug)} ${HX + 330 + 50 * dug} ${SURF - 13} Z`} fill="url(#bsSand)" />
          <path d={`M ${HX + 118} ${SURF - 8} C ${HX + 170} ${n1(SURF - 30 - 64 * dug)} ${HX + 250} ${n1(SURF - 34 - 70 * dug)} ${HX + 330 + 50 * dug} ${SURF - 13} Z`} fill="rgba(70,46,20,0.2)" />
          {/* hole */}
          <path d={holeD} fill="#d9e6ea" />
          <path d={holeD} fill="url(#bsSand)" opacity={0.55} />
          <path d={holeD} fill="rgba(46,30,14,0.5)" />
          {hasWater ? (
            <g clipPath="url(#bsHole)">
              <rect x={HX - 140} y={n1(wl)} width={280} height={400} fill="#2a8fc8" />
              <rect x={HX - 140} y={n1(wl)} width={280} height={400} fill="url(#bsSea)" opacity={0.5} />
              <line x1={HX - 140} y1={n1(wl)} x2={HX + 140} y2={n1(wl)} stroke="rgba(240,250,255,0.95)" strokeWidth={4} />
            </g>
          ) : null}
          <path d={`M ${HX - 122} ${SURF - 8} L ${HX - half(hb)} ${n1(hb)} Q ${HX} ${n1(hb + 10)} ${HX + half(hb)} ${n1(hb)} L ${HX + 122} ${SURF - 10}`} fill="none" stroke="rgba(255,244,214,0.75)" strokeWidth={4} opacity={cutP} />
          {/* water table */}
          {tableP > 0 ? (
            <g>
              <line x1={420} y1={SEA} x2={lerp(420, 1920, tableP)} y2={BS.wt(lerp(420, 1920, tableP))} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="22 14" />
              <T x={1300} y={478} size={50} weight={900} opacity={fadeIn(f, cTable + 14, 10)}>地下水面</T>
              <polygon points="1258,452 1290,452 1274,478" fill="#FFFFFF" stroke="rgba(3,9,18,0.8)" strokeWidth={2} opacity={fadeIn(f, cTable + 14, 10)} />
            </g>
          ) : null}
          {dry > 0 ? <T x={HX - 20} y={SURF - 52} size={44} anchor="middle" opacity={dry}>まだ乾いている</T> : null}
          {dots}
          {/* same-level guide */}
          {guideP > 0 ? (
            <g opacity={guideP}>
              <line x1={lerp(HX, 560, guideP)} y1={BS.wt(560)} x2={lerp(HX, 1260, guideP)} y2={BS.wt(1260)} stroke={C.cold} strokeWidth={6} />
              <polygon points={`${HX - 186},${WT - 34} ${HX - 150},${WT - 34} ${HX - 168},${WT - 5}`} fill={C.cold} stroke="rgba(3,9,18,0.8)" strokeWidth={2} />
              <polygon points={`${HX - 18},${WT - 34} ${HX + 18},${WT - 34} ${HX},${WT - 5}`} fill={C.cold} stroke="rgba(3,9,18,0.8)" strokeWidth={2} opacity={ramp(f, cLevel + 30, cLevel + 40)} />
              <T x={HX} y={WT - 52} size={42} weight={900} anchor="middle" fill={C.cold} opacity={ramp(f, cLevel + 34, cLevel + 46)}>同じ高さ</T>
            </g>
          ) : null}
          {/* magnified pores */}
          {insetP > 0 ? (
            <g opacity={insetP}>
              <circle cx={1452} cy={596} r={17} fill="none" stroke="#FFFFFF" strokeWidth={4} />
              <line x1={1464} y1={608} x2={1545} y2={612} stroke="#FFFFFF" strokeWidth={3} />
              <g transform="translate(1640 652)">
                <circle r={110} fill="#1a7cbb" />
                <g clipPath="url(#bsInset)">
                  {BS.grains.map((d, i) => <g key={i}><path d={d} fill="url(#bsSand)" transform="translate(0 0)" /><path d={d} fill="rgba(226,190,128,0.35)" /></g>)}
                  {[[-62, -70], [-20, -26], [24, -70], [2, 18], [-42, 62], [46, 62], [66, -24], [-84, -24]].map(([x, y], i) => <ColdDot key={i} x={x} y={y} r={6.5} />)}
                </g>
                <circle r={110} fill="none" stroke="#FFFFFF" strokeWidth={5} />
              </g>
              <T x={1504} y={692} size={38} anchor="end">砂粒のすき間は</T>
              <T x={1504} y={742} size={38} anchor="end">水で満たされている</T>
            </g>
          ) : null}
          {endP > 0 ? (
            <g opacity={endP}>
              <T x={610} y={668} size={62} weight={900} anchor="middle">地下はもう</T>
              <T x={610} y={746} size={62} weight={900} anchor="middle" fill={C.cold}>水でいっぱい</T>
            </g>
          ) : null}
        </g>
      </Stage>
      <Tag text="模式図・縮尺不同" opacity={cutP} />
    </Fill>
  );
};

// ------------------------------------------------------------------ rain (ending)
type Land = 'sand' | 'water' | 'none';
const Rain: React.FC<{f: number; where?: (x: number, y: number) => Land; n?: number}> = ({f, where = () => 'sand', n = 40}) => {
  const spots: React.ReactNode[] = [], streaks: React.ReactNode[] = [], rings: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const P = 20 + Math.floor(rnd(i, 1) * 18), t = f + Math.floor(rnd(i, 2) * P) + 400, k = Math.floor(t / P), ph = t - k * P;
    for (let b = 0; b < 6; b++) {
      const kk = k - b, age = t - (kk * P + 5);
      if (age < 0) continue;
      const s = i * 977 + kk, lx = rnd(s, 3) * W, ly = rnd(s, 4) * H, kind = where(lx, ly);
      if (kind === 'sand') {
        const o = 0.36 * clamp(1 - age / (5.6 * P)), r = (8 + rnd(s, 5) * 7) * Math.min(1, 0.5 + age / 6);
        spots.push(<ellipse key={`s${i}_${b}`} cx={n1(lx)} cy={n1(ly)} rx={n1(r)} ry={n1(r * 0.62)} fill="#2f2012" opacity={n1(o * 100) / 100} />);
        if (age < 6) {
          const a = age / 6;
          rings.push(<ellipse key={`c${i}_${b}`} cx={n1(lx)} cy={n1(ly - 2)} rx={n1(5 + a * 17)} ry={n1(3 + a * 8)} fill="none" stroke="rgba(240,246,250,0.9)" strokeWidth={2.2} opacity={1 - a} />);
          for (let j = 0; j < 4; j++) {
            const an = -Math.PI / 2 + (j - 1.5) * 0.55, d0 = 5 + a * 20, hgt = Math.sin(a * Math.PI) * 15;
            rings.push(<circle key={`d${i}_${b}_${j}`} cx={n1(lx + Math.cos(an) * d0 * 1.5)} cy={n1(ly + Math.sin(an) * d0 * 0.4 - hgt)} r={2.2} fill="rgba(240,246,250,0.85)" opacity={1 - a} />);
          }
        }
      } else if (kind === 'water' && age < 26) {
        const a = age / 26;
        rings.push(<ellipse key={`w${i}_${b}`} cx={n1(lx)} cy={n1(ly)} rx={n1(6 + a * 62)} ry={n1(3 + a * 34)} fill="none" stroke="rgba(225,240,248,0.9)" strokeWidth={3} opacity={(1 - a) * 0.75} />);
      }
    }
    if (ph < 5) {
      const s = i * 977 + k, lx = rnd(s, 3) * W, ly = rnd(s, 4) * H, head = ly - (5 - ph) * 210;
      streaks.push(<line key={`r${i}`} x1={n1(lx + (ly - head + 170) * 0.1)} y1={n1(head - 170)} x2={n1(lx + (ly - head) * 0.1)} y2={n1(head)} stroke="rgba(236,244,250,0.5)" strokeWidth={2.4} strokeLinecap="round" />);
    }
  }
  return <g>{spots}{rings}{streaks}</g>;
};
const PUDDLE = {d: blob(0, 0, 300, 150, 301, 18, 0.05), margin: blob(0, 4, 338, 176, 302, 18, 0.06)};
const RainEnding: React.FC = () => {
  const {f, dur, cue} = useShot();
  const cRing = cue('ring', 86), cHole = cue('hole', 382), cQ = cue('q', 627), cA = cue('qa', 709), cB = cue('qb', 774);
  const holeP = fadeIn(f, cHole, 12);
  const qP = fadeIn(f, cQ, 14), aP = prog(f, cA, 14), bP = prog(f, cB, 14);
  const creditP = fadeIn(f, dur - 92, 14);
  // rings from the drop that lands in the puddle
  const ringNodes: React.ReactNode[] = [];
  const lastStart = cHole - 46;
  for (let t0 = cRing; t0 < lastStart - 40; t0 += 54) {
    const a = (f - t0) / 64;
    if (a < 0 || a > 1) continue;
    for (const lag of [0, 0.16]) {
      const b = a - lag;
      if (b <= 0) continue;
      ringNodes.push(<ellipse key={`${t0}_${lag}`} rx={n1(8 + 286 * easeOut(b))} ry={n1(4 + 143 * easeOut(b))} fill="none" stroke="rgba(236,246,252,0.95)" strokeWidth={lag ? 2.5 : 4} opacity={(1 - b) * (lag ? 0.5 : 0.8)} />);
    }
  }
  const lastA = ramp(f, lastStart, cHole + 12), lastRx = lerp(8, 470, lastA * (2 - lastA));
  const lastO = Math.min(1, (f - lastStart) / 6) * (1 - ramp(f, cHole + 12, cHole + 34)) * 0.85;
  const centreDrops = [...Array.from({length: 12}, (_, i) => cRing + i * 54).filter((t) => t < lastStart - 40), lastStart];
  const where = (x: number, y: number): Land => {
    if (holeP < 0.5) return 'sand';
    const p = inHoleLocal(x, y);
    if (((p.x + 6) / 380) ** 2 + ((p.y - 22) / 165) ** 2 < 1) return 'water';
    if ((p.x / 640) ** 2 + (p.y / 380) ** 2 < 1) return 'none';
    return 'sand';
  };
  const Icon: React.FC<{cx: number; cy: number; kind: 'ridge' | 'trench'}> = ({cx, cy, kind}) => (
    <g transform={`translate(${cx} ${cy})`}>
      <rect x={-150} y={-120} width={300} height={210} rx={14} fill="rgba(6,41,69,0.85)" stroke="rgba(213,226,238,0.55)" strokeWidth={2} />
      {kind === 'ridge' ? (
        <g>
          <path d="M -135 75 L -52 14 L -18 14 L -18 -18 L 18 -18 L 18 14 L 52 14 L 135 75 Z" fill={C.rockLight} stroke="#9fb2c4" strokeWidth={3} strokeLinejoin="round" />
          <HotArrow x={0} y={-42} angle={-Math.PI / 2} s={15} />
          <HotArrow x={0} y={-84} angle={-Math.PI / 2} s={15} />
        </g>
      ) : (
        <g>
          <path d="M -20 -40 L 135 -40 L 135 0 L 40 0 Z" fill={C.rock} stroke="#9fb2c4" strokeWidth={3} strokeLinejoin="round" />
          <path d="M -135 -22 L -30 -22 C 20 -22 52 6 84 72" fill="none" stroke="#9fb2c4" strokeWidth={40} />
          <path d="M -135 -22 L -30 -22 C 20 -22 52 6 84 72" fill="none" stroke={C.rockLight} strokeWidth={34} />
          <BoundMark x={-78} y={-22} s={11} />
          <BoundMark x={44} y={12} s={11} rot={-35} />
          <path d="M 96 40 L 112 74 M 112 74 L 96 66 M 112 74 L 116 56" fill="none" stroke={C.text} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
  return (
    <Fill color="#5d4a32">
      <Tex name="tex_sand.jpg" />
      <Stage>
        <defs>
          <TexPattern id="reSand" name="tex_sand.jpg" />
          <linearGradient id="rePud" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="150"><stop offset="0" stopColor="#9aa8ad" /><stop offset="0.55" stopColor="#5b6a70" /><stop offset="1" stopColor="#38444a" /></linearGradient>
          <linearGradient id="reWet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="rgba(225,235,240,0.08)" /><stop offset="1" stopColor="rgba(30,20,10,0.5)" /></linearGradient>
        </defs>
        {holeP < 1 ? (
          <g>
            <rect width={W} height={H} fill="url(#reSand)" />
            <rect width={W} height={H} fill="rgba(58,42,26,0.42)" />
            <rect width={W} height={H} fill="url(#reWet)" />
            <g transform={`translate(${MX} ${MY}) rotate(${ANG})`}>
              <path d={PUDDLE.margin} fill="rgba(34,22,10,0.5)" />
              <path d={PUDDLE.d} fill="url(#rePud)" opacity={0.7} />
              <ellipse cx={-40} cy={-56} rx={190} ry={36} fill="rgba(235,244,248,0.16)" />
              {ringNodes}
            </g>
          </g>
        ) : null}
        {holeP > 0 ? (
          <g opacity={holeP}>
            <HoleTop f={f} water={1.27} />
          </g>
        ) : null}
        <rect width={W} height={H} fill="rgba(40,52,62,0.16)" />
        <g transform={`translate(${MX} ${MY}) rotate(${ANG})`}>
          {lastO > 0 ? <ellipse rx={n1(lastRx)} ry={n1(lastRx / 2)} fill="none" stroke="rgba(240,248,252,0.95)" strokeWidth={5} opacity={lastO} /> : null}
        </g>
        <Rain f={f} where={where} />
        {centreDrops.map((t0) => (f >= t0 - 5 && f < t0 ? <line key={t0} x1={MX + 17 + (t0 - f) * 21} y1={MY - 170 - (t0 - f) * 210} x2={MX + (t0 - f) * 21} y2={MY - (t0 - f) * 210} stroke="rgba(240,246,250,0.75)" strokeWidth={3} strokeLinecap="round" /> : null))}
        {/* final question */}
        {qP > 0 ? (
          <g>
            <rect width={W} height={H} fill="rgba(3,9,18,0.62)" opacity={qP} />
            <g opacity={aP} transform={`translate(0 ${n1((1 - aP) * 14)})`}>
              <Icon cx={480} cy={420} kind="ridge" />
              <T x={480} y={610} size={88} weight={900} anchor="middle">海嶺</T>
              <T x={480} y={676} size={42} weight={700} anchor="middle" fill="#D5E2EE">（熱水が噴き出す）</T>
            </g>
            <g opacity={bP} transform={`translate(0 ${n1((1 - bP) * 14)})`}>
              <Icon cx={1440} cy={420} kind="trench" />
              <T x={1440} y={610} size={88} weight={900} anchor="middle">海溝</T>
              <T x={1440} y={676} size={42} weight={700} anchor="middle" fill="#D5E2EE">（プレートが沈み込む）</T>
            </g>
          </g>
        ) : null}
        {creditP > 0 ? (
          <g opacity={creditP * 0.9}>
            <T x={110} y={750} size={29} weight={500} fill={C.dim}>音声：Open JTalk／HTS voice “NIT ATR503 M001”（CC BY 3.0）</T>
            <T x={110} y={792} size={29} weight={500} fill={C.dim}>地図：Natural Earth　写真：NOAA Ocean Exploration　火星：NASA/JPL/USGS, NASA/JPL-Caltech/MSSS/JHU-APL</T>
          </g>
        ) : null}
      </Stage>
      {qP > 0 ? <Question text={'海底を一か所だけ\n見られるなら？'} size={72} y={44} opacity={qP} /> : null}
    </Fill>
  );
};

// ------------------------------------------------------------------ pillow-lava world (shared by dive close-up and vent colony)
type Lobe = {cx: number; cy: number; rx: number; ry: number; seed: number; n: number};
const LOBES: Lobe[] = (() => {
  const out: Lobe[] = [];
  let s = 400;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      const cx = -900 + col * 410 + (row % 2) * 190 + (rnd(s, 1) - 0.5) * 120, cy = 330 + row * 290 + (rnd(s, 2) - 0.5) * 90;
      s++;
      if (cx > 60 && cx < 1860 && cy > 120 && cy < 1060) continue;
      out.push({cx, cy, rx: 250 + rnd(s, 3) * 90, ry: 170 + rnd(s, 4) * 60, seed: s, n: 1});
    }
  }
  out.sort((a, b) => a.cy - b.cy);
  const central: Lobe[] = [
    {cx: 985, cy: 150, rx: 300, ry: 135, seed: 501, n: 2}, {cx: 130, cy: 390, rx: 320, ry: 235, seed: 502, n: 3}, {cx: 1810, cy: 340, rx: 320, ry: 240, seed: 503, n: 3},
    {cx: 720, cy: 262, rx: 300, ry: 170, seed: 504, n: 3}, {cx: 1250, cy: 250, rx: 310, ry: 176, seed: 505, n: 3},
    {cx: 545, cy: 575, rx: 356, ry: 250, seed: 506, n: 5}, {cx: 1392, cy: 610, rx: 372, ry: 262, seed: 507, n: 5},
    {cx: 480, cy: 945, rx: 420, ry: 225, seed: 508, n: 4}, {cx: 1540, cy: 975, rx: 410, ry: 230, seed: 509, n: 4}, {cx: 1005, cy: 1010, rx: 300, ry: 172, seed: 510, n: 3},
  ];
  return [...out, ...central];
})();
const LOBE_ART = LOBES.map((l) => ({
  body: blob(l.cx, l.cy, l.rx, l.ry, l.seed, 14, 0.07),
  shadow: blob(l.cx + 4, l.cy + 22, l.rx * 1.02, l.ry * 1.02, l.seed, 14, 0.07),
  cracks: Array.from({length: l.n}, (_, k) => {
    const a = rnd(k, l.seed) * TAU, b = a + 1.3 + rnd(k, l.seed + 1) * 1.6;
    const p0 = {x: l.cx + Math.cos(a) * l.rx * 0.8, y: l.cy + Math.sin(a) * l.ry * 0.8}, p1 = {x: l.cx + Math.cos(b) * l.rx * 0.74, y: l.cy + Math.sin(b) * l.ry * 0.74};
    const pts = jagged(p0, p1, 7, 16, l.seed + 7 + k);
    return {d: lineD(pts), hl: lineD(pts.map((p) => ({x: p.x - 2.5, y: p.y - 3}))), w: 3 + rnd(k, l.seed + 2) * 3.5};
  }),
  gloss: {cx: l.cx - l.rx * 0.28, cy: l.cy - l.ry * 0.45, rx: l.rx * 0.34, ry: l.ry * 0.16, rot: -14 + rnd(1, l.seed) * 20},
  gloss2: {cx: l.cx + l.rx * 0.2, cy: l.cy - l.ry * 0.62, rx: l.rx * 0.13, ry: l.ry * 0.06},
}));
const PillowDefs: React.FC = () => (
  <defs>
    <TexPattern id="pwRock" name="tex_rock.jpg" />
    <radialGradient id="pwBody" cx="0.4" cy="0.24" r="0.86">
      <stop offset="0" stopColor="#6c7a86" /><stop offset="0.38" stopColor="#3a444e" /><stop offset="0.78" stopColor="#161c22" /><stop offset="1" stopColor="#080b0f" />
    </radialGradient>
    <radialGradient id="pwGloss"><stop offset="0" stopColor="rgba(228,240,248,0.5)" /><stop offset="0.5" stopColor="rgba(228,240,248,0.14)" /><stop offset="1" stopColor="rgba(228,240,248,0)" /></radialGradient>
  </defs>
);
/** all lobes; wrap in <g id> to reuse with <use>. */
const PillowWorld: React.FC = () => (
  <g>
    {LOBE_ART.map((a, i) => (
      <g key={i}>
        <path d={a.shadow} fill="#010305" fillOpacity={0.75} />
        <path d={a.body} fill="url(#pwBody)" />
        <path d={a.body} fill="url(#pwRock)" fillOpacity={0.3} />
        {a.cracks.map((c, k) => (
          <g key={k}>
            <path d={c.hl} fill="none" stroke="rgba(170,190,205,0.22)" strokeWidth={2} strokeLinejoin="round" />
            <path d={c.d} fill="none" stroke="#04070a" strokeWidth={c.w} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        ))}
        <ellipse cx={a.gloss.cx} cy={a.gloss.cy} rx={a.gloss.rx} ry={a.gloss.ry} fill="url(#pwGloss)" transform={`rotate(${a.gloss.rot} ${a.gloss.cx} ${a.gloss.cy})`} />
        <ellipse cx={a.gloss2.cx} cy={a.gloss2.cy} rx={a.gloss2.rx} ry={a.gloss2.ry} fill="url(#pwGloss)" />
      </g>
    ))}
  </g>
);
/** warm, wavering bands of rising water */
const WarmBands: React.FC<{f: number; x: number; y0: number; y1: number; w: number; o: number; n?: number}> = ({f, x, y0, y1, w, o, n = 5}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const bx = x + (i - (n - 1) / 2) * (w / n) * 1.1;
      const pts = Array.from({length: 9}, (_, k) => {
        const t = k / 8, y = lerp(y1, y0, t);
        return {x: bx + Math.sin(y / 70 + f / 13 + i * 1.7) * (w * 0.09) * (0.4 + t) + Math.sin(y / 31 - f / 9 + i) * w * 0.03, y};
      });
      return <path key={i} d={smoothOpen(pts)} fill="none" stroke={i % 2 ? 'rgba(255,206,160,1)' : 'rgba(255,240,222,1)'} strokeOpacity={o * (0.7 + 0.3 * Math.sin(f / 17 + i * 2))} strokeWidth={(w / n) * 1.5} strokeLinecap="round" />;
    })}
  </g>
);

const PillowShimmer: React.FC = () => {
  const {f, dur, cue, L} = useShot();
  const cS = cue('shimmer', 41), cT = cue('thermo', 126), l2 = L(2);
  const z = 1 + 0.035 * ramp(f, 0, dur);
  const amp = prog(f, cS - 4, 30);
  const probeP = prog(f, cT, 26);
  const fillP = easeOut(ramp(f, cT + 28, cT + 62));
  const readP = fadeIn(f, cT + 46, 10);
  const panelP = fadeIn(f, cT + 6, 12);
  const upP = fadeIn(f, l2 + 6, 14);
  const NB = 6, bandW = 34;
  const bandD = (i: number) => {
    const x0 = 868 + i * bandW, Lp: Pt[] = [], Rp: Pt[] = [];
    for (let k = 0; k <= 10; k++) {
      const y = 70 + k * 74, wob = Math.sin(y / 90 - f / 11 + i * 0.9) * 16 + Math.sin(y / 37 - f / 6.5 + i * 2.1) * 6;
      Lp.push({x: x0 + wob, y}); Rp.push({x: x0 + bandW * 0.72 + wob, y});
    }
    return `${smoothOpen(Lp)} L ${lineD(Rp.reverse()).slice(2)} Z`;
  };
  const slices: React.ReactNode[] = amp > 0 ? Array.from({length: NB}, (_, i) => (
    <g key={i} clipPath={`url(#psBand${i})`} opacity={0.62 * amp}>
      <use href="#psWorld" transform={`translate(${n1(9 * Math.sin(f / 6.3 + i * 1.4))} ${n1(-7 + 6 * Math.sin(f / 8.1 + i * 2.2))})`} />
    </g>
  )) : [];
  return (
    <Fill color="#02060b">
      <Tex name="tex_rock.jpg" />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '960px 540px'}}>
        <Stage>
          <PillowDefs />
          <defs>
            <radialGradient id="psLamp" gradientUnits="userSpaceOnUse" cx={940} cy={500} r={1120}>
              <stop offset="0" stopColor="rgba(255,244,220,0.07)" /><stop offset="0.45" stopColor="rgba(2,7,13,0.2)" /><stop offset="0.8" stopColor="rgba(2,7,13,0.74)" /><stop offset="1" stopColor="rgba(1,4,8,0.95)" />
            </radialGradient>
          </defs>
          <defs>{amp > 0 ? Array.from({length: NB}, (_, i) => <clipPath key={i} id={`psBand${i}`}><path d={bandD(i)} /></clipPath>) : null}</defs>
          <g id="psWorld">
            <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="#02060b" />
            <PillowWorld />
          </g>
          {slices}
          {amp > 0 ? <WarmBands f={f} x={962} y0={760} y1={90} w={170} o={0.034 * amp} n={8} /> : null}
          {upP > 0 ? (
            <g opacity={upP}>
              {Array.from({length: 7}, (_, i) => {
                const ph = (((f - l2) / 110 + i / 7) % 1 + 1) % 1, y = lerp(690, 150, ph);
                return <HotArrow key={i} x={962 + (i % 3 - 1) * 42 + Math.sin(y / 60 + i) * 10} y={y} angle={-Math.PI / 2} s={15} opacity={Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 5)} />;
              })}
            </g>
          ) : null}
          <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="url(#psLamp)" />
          {/* temperature probe */}
          {probeP > 0 ? (
            <g transform={`translate(${n1((1 - probeP) * 520)} ${n1(-(1 - probeP) * 500)})`}>
              <line x1={1640} y1={-150} x2={1050} y2={430} stroke="#1c232a" strokeWidth={24} strokeLinecap="round" />
              <line x1={1640} y1={-150} x2={1050} y2={430} stroke="#8c98a2" strokeWidth={16} strokeLinecap="round" />
              <line x1={1634} y1={-154} x2={1046} y2={424} stroke="rgba(235,242,246,0.5)" strokeWidth={4} strokeLinecap="round" />
              <line x1={1050} y1={430} x2={985} y2={494} stroke="#c9d2d8" strokeWidth={8} strokeLinecap="round" />
              <circle cx={983} cy={496} r={8} fill={C.hot} opacity={fillP} />
            </g>
          ) : null}
          {/* readout */}
          {panelP > 0 ? (
            <g opacity={panelP}>
              <rect x={1378} y={236} width={492} height={500} rx={14} fill="rgba(3,9,18,0.72)" stroke="rgba(213,226,238,0.35)" strokeWidth={2} />
              <rect x={1424} y={290} width={30} height={396} rx={15} fill="rgba(255,255,255,0.1)" stroke="rgba(235,242,246,0.7)" strokeWidth={3} />
              <rect x={1429} y={n1(lerp(622, 404, fillP))} width={20} height={n1(681 - lerp(622, 404, fillP))} rx={10} fill={fillP > 0.02 ? C.hot : C.cold} />
              <line x1={1412} y1={622} x2={1486} y2={622} stroke={C.cold} strokeWidth={4} />
              <T x={1500} y={612} size={37} weight={700} fill={C.cold}>まわりの海水：</T>
              <T x={1500} y={662} size={37} weight={700} fill={C.cold}>ほぼ凍る寸前</T>
              <g opacity={readP}>
                <line x1={1412} y1={404} x2={1486} y2={404} stroke={C.hot} strokeWidth={5} />
                <T x={1500} y={436} size={92} weight={900} fill={C.hot}>約8℃</T>
              </g>
            </g>
          ) : null}
          {upP > 0 ? <Callout x={900} y={330} tx={760} ty={226} text="温かい水が湧き出す" p={upP} size={46} color={C.text} anchor="end" /> : null}
        </Stage>
      </div>
      <Tag text="イラスト" />
    </Fill>
  );
};

// ------------------------------------------------------------------ research submersible (original drawing, side view, facing right)
const Sub: React.FC<{lamp: number}> = ({lamp}) => (
  <g>
    <defs>
      <linearGradient id="sbHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f8f8" /><stop offset="0.45" stopColor="#d3dade" /><stop offset="1" stopColor="#6f7c86" /></linearGradient>
      <linearGradient id="sbSail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2603c" /><stop offset="1" stopColor="#8f2f1c" /></linearGradient>
      <radialGradient id="sbSphere" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="rgba(255,255,255,0.55)" /><stop offset="1" stopColor="rgba(120,135,146,0.1)" /></radialGradient>
      <linearGradient id="sbMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa6af" /><stop offset="1" stopColor="#3f4a53" /></linearGradient>
    </defs>
    {/* skids + frame */}
    <path d="M -215 118 L 255 118" stroke="#4a555e" strokeWidth={12} strokeLinecap="round" fill="none" />
    <path d="M -170 96 L -185 118 M -40 100 L -40 118 M 110 100 L 120 118" stroke="#4a555e" strokeWidth={9} fill="none" />
    {/* stern thruster */}
    <path d="M -282 -4 L -318 -4" stroke="#56616a" strokeWidth={14} />
    <rect x={-358} y={-40} width={52} height={76} rx={9} fill="url(#sbMetal)" />
    <rect x={-346} y={-30} width={10} height={56} rx={4} fill="#1d252c" />
    {/* hull */}
    <path d="M -290 -8 C -290 -70 -205 -96 -80 -98 L 150 -98 C 250 -98 302 -50 302 8 C 302 66 252 100 170 102 L -150 102 C -240 100 -290 52 -290 -8 Z" fill="url(#sbHull)" />
    <path d="M -286 14 C -270 70 -220 98 -150 102 L 170 102 C 240 100 288 72 300 30 C 250 62 180 74 100 74 L -120 74 C -200 72 -256 52 -286 14 Z" fill="rgba(40,52,62,0.28)" />
    <path d="M -236 -60 C -180 -84 -110 -90 -40 -90 L 120 -90" stroke="rgba(255,255,255,0.75)" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M -110 -98 L -110 102 M 60 -98 L 60 102" stroke="rgba(60,72,82,0.28)" strokeWidth={3} />
    {/* sail */}
    <path d="M -52 -96 L -34 -176 C -30 -192 58 -192 68 -176 L 96 -96 Z" fill="url(#sbSail)" />
    <path d="M -30 -172 C -26 -184 54 -184 62 -172" stroke="rgba(255,220,200,0.5)" strokeWidth={4} fill="none" />
    <line x1={20} y1={-188} x2={20} y2={-226} stroke="#7d8992" strokeWidth={5} />
    {/* personnel sphere + viewports */}
    <circle cx={186} cy={4} r={90} fill="url(#sbSphere)" stroke="rgba(70,84,94,0.35)" strokeWidth={3} />
    <circle cx={258} cy={28} r={23} fill="#2d3942" stroke="#55626c" strokeWidth={7} />
    <circle cx={258} cy={28} r={13} fill={mix('#0b141b', '#ffd9a0', 0.25 + 0.2 * lamp)} />
    <circle cx={206} cy={66} r={15} fill="#2d3942" stroke="#55626c" strokeWidth={5} />
    <circle cx={206} cy={66} r={8} fill="#0b141b" />
    {/* side lift thruster */}
    <circle cx={-150} cy={6} r={40} fill="#27313a" stroke="url(#sbMetal)" strokeWidth={10} />
    <path d="M -150 -26 L -150 38 M -182 6 L -118 6" stroke="#6d7983" strokeWidth={7} strokeLinecap="round" />
    <circle cx={-150} cy={6} r={9} fill="#8e9aa3" />
    {/* basket, arm, lamp */}
    <path d="M 240 110 L 372 110 L 372 132 L 250 132 Z" fill="none" stroke="#7a8690" strokeWidth={6} strokeLinejoin="round" />
    <path d="M 276 110 L 276 132 M 312 110 L 312 132 M 344 110 L 344 132" stroke="#7a8690" strokeWidth={4} />
    <path d="M 262 72 L 340 50 L 398 84" fill="none" stroke="#1f272e" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 262 72 L 340 50 L 398 84" fill="none" stroke="#98a4ad" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 398 84 L 420 78 M 398 84 L 416 102" stroke="#98a4ad" strokeWidth={7} strokeLinecap="round" />
    <circle cx={340} cy={50} r={8} fill="#56616a" />
    <path d="M 240 96 L 292 94" stroke="#56616a" strokeWidth={8} />
    <rect x={284} y={80} width={30} height={26} rx={6} fill="#3a454e" transform="rotate(28 300 92)" />
    <circle cx={300} cy={92} r={lerp(7, 11, lamp)} fill={mix('#ffd9a0', '#fffbea', lamp)} />
  </g>
);
const FLOOR = Array.from({length: 24}, (_, i) => {
  const row = Math.floor(i / 8), col = i % 8;
  const cx = 60 + col * 262 + (row % 2) * 130 + (rnd(i, 601) - 0.5) * 70, cy = 742 + row * 112 + (rnd(i, 602) - 0.5) * 34, rx = 170 + rnd(i, 603) * 50, ry = 92 + rnd(i, 604) * 28;
  return {d: blob(cx, cy, rx, ry, 610 + i, 12, 0.07), cx, cy, rx, ry};
});
const AlvinDive: React.FC = () => {
  const {f, cue, L} = useShot();
  const cLights = cue('lights', 332), l1 = L(1);
  const arrive = l1 + 44;
  const dp = ramp(f, 6, arrive), depth = 300 + 2200 * (dp < 0.5 ? 2 * dp * dp : 1 - Math.pow(-2 * dp + 2, 2) / 2);
  const dn = clamp((depth - 300) / 2200);
  const reveal = fadeIn(f, 6, 14);
  const lamp = fadeIn(f, cLights, 7);
  const floorP = easeOut(ramp(f, arrive + 36, cLights - 22));
  const floorY = lerp(470, 0, floorP);
  const plateO = fadeIn(f, 24, 12) * (1 - fadeIn(f, cLights - 40, 14));
  const PX = 0.9, GY = 448, GX = 1760;
  const ticks: React.ReactNode[] = [];
  for (let d = 0; d <= 2900; d += 100) {
    const y = GY + (d - depth) * PX;
    if (y < 150 || y > 770) continue;
    const major = d % 500 === 0, o = Math.min(1, (y - 150) / 50, (770 - y) / 50);
    ticks.push(<line key={d} x1={GX} y1={n1(y)} x2={GX + (major ? 34 : 18)} y2={n1(y)} stroke={C.text} strokeWidth={major ? 4 : 2.5} opacity={o * 0.9} />);
    if (major && d > 0) ticks.push(<T key={`t${d}`} x={GX + 44} y={n1(y + 13)} size={36} weight={500} fill="#D5E2EE" opacity={o}>{comma(d)}</T>);
  }
  const darkY = GY + (1000 - depth) * PX;
  const darkO = Math.min(1, (darkY - 130) / 60, (800 - darkY) / 60);
  const LX = 960, LY = 540;
  return (
    <Fill color="#01050b">
      <Tex name="tex_rock.jpg" />
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to bottom, ${mix('#0e4a78', '#030d18', Math.pow(dn, 0.6))} 0%, ${mix('#062945', '#01060c', Math.pow(dn, 0.6))} 100%)`, opacity: reveal}} />
      <Stage>
        <defs>
          <TexPattern id="adRock" name="tex_rock.jpg" />
          <radialGradient id="adGlow"><stop offset="0" stopColor="rgba(255,236,190,0.95)" /><stop offset="0.25" stopColor="rgba(255,210,140,0.4)" /><stop offset="1" stopColor="rgba(255,200,120,0)" /></radialGradient>
          <linearGradient id="adCone" gradientUnits="userSpaceOnUse" x1={LX} y1={LY} x2={1330} y2={840}><stop offset="0" stopColor="rgba(255,244,214,0.5)" /><stop offset="1" stopColor="rgba(255,244,214,0.04)" /></linearGradient>
          <radialGradient id="adFoot" gradientUnits="userSpaceOnUse" cx={1270} cy={800} r={600} gradientTransform="translate(0 440) scale(1 0.45)"><stop offset="0" stopColor="#fff" /><stop offset="0.55" stopColor="#999" /><stop offset="1" stopColor="#000" /></radialGradient>
          <mask id="adMask" maskUnits="userSpaceOnUse" x={0} y={500} width={W} height={600}><rect x={0} y={500} width={W} height={600} fill="url(#adFoot)" /></mask>
          <radialGradient id="adLobe" cx="0.45" cy="0.12" r="0.9"><stop offset="0" stopColor="#8b99a5" /><stop offset="0.4" stopColor="#414c57" /><stop offset="1" stopColor="#0c1116" /></radialGradient>
          <linearGradient id="adShaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(150,210,240,0.22)" /><stop offset="1" stopColor="rgba(150,210,240,0)" /></linearGradient>
        </defs>
        {/* fading daylight from above */}
        {dn < 0.3 ? (
          <g opacity={(1 - dn / 0.3) * reveal}>
            <polygon points="300,0 520,0 300,760 40,760" fill="url(#adShaft)" />
            <polygon points="760,0 900,0 820,620 640,620" fill="url(#adShaft)" />
            <polygon points="1180,0 1400,0 1480,700 1240,700" fill="url(#adShaft)" />
          </g>
        ) : null}
        {/* "no sunlight below here" line, scrolling with the depth tape */}
        {darkO > 0 && reveal > 0 ? (
          <g opacity={darkO * reveal}>
            <line x1={1020} y1={n1(darkY)} x2={GX} y2={n1(darkY)} stroke="#D5E2EE" strokeWidth={3} strokeDasharray="14 12" />
            <T x={1690} y={n1(darkY - 18)} size={42} anchor="end">光の届かない深さ</T>
          </g>
        ) : null}
        {/* seafloor of pillow lava */}
        {floorP > 0 ? (
          <g transform={`translate(0 ${n1(floorY)})`}>
            {FLOOR.map((l, i) => <path key={i} d={l.d} fill="#050a10" stroke="#0b141d" strokeWidth={3} />)}
            {lamp > 0 ? (
              <g mask="url(#adMask)" opacity={lamp}>
                {FLOOR.map((l, i) => (
                  <g key={i}>
                    <path d={l.d} fill="url(#adLobe)" />
                    <path d={l.d} fill="url(#adRock)" fillOpacity={0.28} />
                    <ellipse cx={l.cx - l.rx * 0.1} cy={l.cy - l.ry * 0.62} rx={l.rx * 0.36} ry={l.ry * 0.13} fill="rgba(236,244,250,0.3)" />
                    <path d={`M ${n1(l.cx - l.rx * 0.5)} ${n1(l.cy - l.ry * 0.1)} l ${n1(l.rx * 0.3)} ${n1(l.ry * 0.25)} l ${n1(l.rx * 0.25)} ${n1(-l.ry * 0.12)} l ${n1(l.rx * 0.3)} ${n1(l.ry * 0.3)}`} fill="none" stroke="#05080b" strokeWidth={4} strokeLinejoin="round" />
                  </g>
                ))}
              </g>
            ) : null}
          </g>
        ) : null}
        {/* lamp cones */}
        {lamp > 0 ? (
          <g opacity={lamp}>
            <polygon points={`${LX},${LY} 930,900 1760,900`} fill="url(#adCone)" opacity={0.42} />
            <polygon points={`${LX},${LY} 1060,900 1560,900`} fill="url(#adCone)" opacity={0.4} />
          </g>
        ) : null}
        {/* submersible */}
        <g transform="translate(660 448)" opacity={reveal} style={{filter: `brightness(${n1(lerp(lerp(1, 0.62, Math.pow(dn, 0.7)), 0.8, lamp) * 100) / 100})`}}>
          <Sub lamp={lamp} />
        </g>
        <circle cx={LX} cy={LY} r={lerp(lerp(34, 70, reveal), 150, lamp)} fill="url(#adGlow)" opacity={lerp(0.9, 1, lamp)} />
        {/* depth tape */}
        <g opacity={reveal}>
          <line x1={GX} y1={150} x2={GX} y2={770} stroke="rgba(247,250,252,0.55)" strokeWidth={3} />
          {ticks}
          <polygon points={`${GX - 8},${GY} ${GX - 40},${GY - 17} ${GX - 40},${GY + 17}`} fill={C.text} />
          <rect x={1250} y={GY - 42} width={462} height={84} rx={10} fill="rgba(3,9,18,0.72)" stroke="rgba(213,226,238,0.4)" strokeWidth={2} />
          <T x={1694} y={GY + 19} size={54} weight={900} anchor="end">{depth >= 2499 ? '水深 約2,500 m' : `水深 ${comma(Math.round(depth / 10) * 10)} m`}</T>
        </g>
      </Stage>
      <Plate note="潜水艇" name="アルビン号" opacity={plateO} />
      <Tag text="イラスト" opacity={reveal} />
    </Fill>
  );
};

// ------------------------------------------------------------------ vent community
const VX = 960, VY = 560; // vent position in the wide view
const WORMS = (() => {
  const a = Array.from({length: 88}, (_, i) => {
    let x = 30 + rnd(i, 701) * 1860;
    const y = 590 + rnd(i, 702) * 330;
    if (Math.abs(x - VX) < 270) x = VX + (rnd(i, 703) < 0.5 ? -1 : 1) * (280 + rnd(i, 704) * 420);
    const dep = clamp((y - 590) / 330), h = (130 + rnd(i, 705) * 200) * (0.75 + 0.5 * dep), lean = (rnd(i, 706) - 0.5) * 70, w = 17 + 12 * dep + rnd(i, 707) * 5;
    const tx = x + lean, ty = y - h, mx = x + lean * 0.2 + (rnd(i, 708) - 0.5) * 30, my = y - h * 0.55;
    const ang = (Math.atan2(ty - my, tx - mx) * 180) / Math.PI + 90;
    return {x, y, w, tx, ty, d: `M ${n1(x)} ${n1(y)} Q ${n1(mx)} ${n1(my)} ${n1(tx)} ${n1(ty)}`, ang, dep, ph: rnd(i, 709) * TAU, pl: w * (1.5 + rnd(i, 710) * 0.8)};
  });
  return a.sort((p, q) => p.y - q.y);
})();
const CLAMS = Array.from({length: 46}, (_, i) => {
  const near = i < 26;
  const x = near ? VX + (rnd(i, 721) - 0.5) * 520 : 60 + rnd(i, 721) * 1800, y = near ? 668 + rnd(i, 722) * 125 : 640 + rnd(i, 722) * 330;
  return {x, y, rx: 17 + rnd(i, 723) * 12, rot: (rnd(i, 724) - 0.5) * 70};
}).sort((p, q) => p.y - q.y);
const CHEM_PATHS = [
  bezierPath([[{x: VX - 10, y: VY - 30}, {x: VX - 60, y: VY - 220}, {x: 700, y: 250}, {x: 520, y: 330}]]),
  bezierPath([[{x: VX - 20, y: VY - 20}, {x: VX - 90, y: VY - 150}, {x: 800, y: 330}, {x: 690, y: 440}]]),
  bezierPath([[{x: VX + 10, y: VY - 30}, {x: VX + 60, y: VY - 230}, {x: 1230, y: 250}, {x: 1410, y: 320}]]),
  bezierPath([[{x: VX + 20, y: VY - 20}, {x: VX + 100, y: VY - 150}, {x: 1140, y: 340}, {x: 1250, y: 450}]]),
];
const Molecule: React.FC<{x: number; y: number; rot: number; opacity?: number}> = ({x, y, rot, opacity = 1}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(rot)}) scale(1.5)`} opacity={opacity}>
    <circle cx={-11} cy={7} r={6} fill="#F7FAFC" stroke="rgba(3,9,18,0.7)" strokeWidth={1.5} />
    <circle cx={11} cy={7} r={6} fill="#F7FAFC" stroke="rgba(3,9,18,0.7)" strokeWidth={1.5} />
    <circle r={10.5} fill="#F1D85E" stroke="rgba(3,9,18,0.7)" strokeWidth={1.5} />
  </g>
);
const VentLife: React.FC = () => {
  const {f, cue, L} = useShot();
  const cLife = cue('life', 100), cChem = cue('chem', 426), cWord = cue('word', 623), l2 = L(2), l3 = L(3);
  const wide = prog(f, 4, cLife - 8);
  const z = lerp(2.15, 1, wide);
  const lampR = lerp(560, 1500, wide);
  const lab1 = prog(f, cLife + 44, 16), lab2 = prog(f, cLife + 6, 16);
  const sunP = fadeIn(f, l2 + 8, 12), chemP = fadeIn(f, cChem, 10), microP = fadeIn(f, l3 + 6, 10), eneP = fadeIn(f, l3 + 46, 10), wordP = prog(f, cWord, 10);
  return (
    <Fill color="#02070d">
      <Tex name="tex_rock.jpg" />
      <Stage>
        <PillowDefs />
        <defs>
          <radialGradient id="vlLamp" gradientUnits="userSpaceOnUse" cx={960} cy={560} r={lampR}>
            <stop offset="0" stopColor="rgba(255,244,220,0.05)" /><stop offset="0.5" stopColor="rgba(2,7,13,0.16)" /><stop offset="0.82" stopColor="rgba(2,7,13,0.72)" /><stop offset="1" stopColor="rgba(1,4,8,0.96)" />
          </radialGradient>
          <linearGradient id="vlTube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3f1e6" /><stop offset="1" stopColor="#8f948c" /></linearGradient>
          <radialGradient id="vlPlume" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#f0564a" /><stop offset="0.6" stopColor="#c0231f" /><stop offset="1" stopColor="#6e0f10" /></radialGradient>
          <radialGradient id="vlClam" cx="0.4" cy="0.25" r="0.85"><stop offset="0" stopColor="#fbfaf2" /><stop offset="0.65" stopColor="#d3d2c6" /><stop offset="1" stopColor="#8a8b82" /></radialGradient>
          <radialGradient id="vlVeil" gradientUnits="userSpaceOnUse" cx={150} cy={120} r={980}><stop offset="0" stopColor="rgba(3,9,18,0.9)" /><stop offset="0.6" stopColor="rgba(3,9,18,0.62)" /><stop offset="1" stopColor="rgba(3,9,18,0)" /></radialGradient>
        </defs>
        <g transform={`translate(${VX} ${VY}) scale(${n1(z * 1000) / 1000}) translate(${-VX} ${-VY})`}>
          <g transform={`translate(${VX} ${VY}) scale(-0.5 0.5) translate(-960 -540)`}>
            <PillowWorld />
          </g>
          <WarmBands f={f} x={VX} y0={VY + 100} y1={VY - 300} w={100} o={0.05} n={6} />
          {CLAMS.map((c, i) => (
            <g key={i} transform={`translate(${n1(c.x)} ${n1(c.y)}) rotate(${n1(c.rot)})`}>
              <ellipse cx={2} cy={5} rx={c.rx} ry={c.rx * 0.56} fill="rgba(0,0,0,0.55)" />
              <ellipse rx={c.rx} ry={c.rx * 0.56} fill="url(#vlClam)" />
              <path d={`M ${n1(-c.rx * 0.8)} ${n1(c.rx * 0.12)} Q 0 ${n1(c.rx * 0.34)} ${n1(c.rx * 0.8)} ${n1(c.rx * 0.12)}`} fill="none" stroke="rgba(90,92,84,0.6)" strokeWidth={1.6} />
            </g>
          ))}
          {WORMS.map((w, i) => {
            const sway = 2.6 * Math.sin(f / 34 + w.ph);
            return (
              <g key={i} transform={`rotate(${n1(sway)} ${n1(w.x)} ${n1(w.y)})`}>
                <ellipse cx={n1(w.tx)} cy={n1(w.ty)} rx={n1(w.w * 0.5)} ry={n1(w.pl)} fill="url(#vlPlume)" transform={`rotate(${n1(w.ang)} ${n1(w.tx)} ${n1(w.ty)}) translate(0 ${n1(-w.pl * 0.55)})`} />
                <path d={w.d} fill="none" stroke={mix('#7d837c', '#b9bdb2', w.dep)} strokeWidth={n1(w.w)} strokeLinecap="round" />
                <path d={w.d} fill="none" stroke={mix('#c9cbc0', '#fbfaf0', w.dep)} strokeWidth={n1(w.w * 0.42)} strokeLinecap="round" transform={`translate(${n1(-w.w * 0.16)} 0)`} />
              </g>
            );
          })}
        </g>
        <rect width={W} height={H} fill="url(#vlLamp)" />
        {/* chemicals carried by the vent water */}
        {chemP > 0 ? (
          <g opacity={chemP}>
            {Array.from({length: 16}, (_, i) => {
              const path = CHEM_PATHS[i % 4], u = (((f - cChem) / 150 + i / 16 + (i % 4) * 0.07) % 1 + 1) % 1;
              if ((f - cChem) / 150 < u - 0.02 && f - cChem < 150) return null;
              const p = path.at(u);
              return <Molecule key={i} x={p.x} y={p.y} rot={i * 47 + f * 0.6} opacity={Math.min(1, u * 8) * Math.min(1, (1 - u) * 5)} />;
            })}
            <Callout x={1000} y={438} tx={1080} ty={200} text="硫化水素など" p={prog(f, cChem + 14, 16)} size={42} color="#F1D85E" />
          </g>
        ) : null}
        <Callout x={1578} y={438} tx={1500} ty={286} text="チューブワーム" p={lab1} size={42} anchor="end" />
        <Callout x={806} y={694} tx={850} ty={606} text="二枚貝" p={lab2} size={42} anchor="end" />
        {/* top-left: what feeds them */}
        {sunP > 0 ? (
          <g>
            <rect width={W} height={H} fill="url(#vlVeil)" opacity={sunP} />
            <g opacity={sunP} transform="translate(142 300)">
              <circle r={17} fill="none" stroke="#FFD56A" strokeWidth={5} />
              {Array.from({length: 8}, (_, i) => <line key={i} x1={Math.cos((i * Math.PI) / 4) * 25} y1={Math.sin((i * Math.PI) / 4) * 25} x2={Math.cos((i * Math.PI) / 4) * 35} y2={Math.sin((i * Math.PI) / 4) * 35} stroke="#FFD56A" strokeWidth={5} strokeLinecap="round" />)}
              <line x1={-36} y1={36} x2={36} y2={-36} stroke="#03060b" strokeWidth={12} strokeLinecap="round" />
              <line x1={-36} y1={36} x2={36} y2={-36} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
            </g>
            <T x={196} y={315} size={42} opacity={sunP}>太陽の光なし</T>
            <T x={110} y={222} size={46} fill="#F1D85E" opacity={chemP}>化学物質</T>
            <g opacity={microP}>
              <path d="M 312 206 L 362 206 M 348 192 L 364 206 L 348 220" fill="none" stroke={C.text} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <T x={384} y={222} size={46}>微生物</T>
            </g>
            <g opacity={eneP}>
              <path d="M 540 206 L 590 206 M 576 192 L 592 206 L 576 220" fill="none" stroke={C.text} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <T x={612} y={222} size={46}>エネルギー</T>
            </g>
            <T x={106} y={140} size={92} weight={900} opacity={wordP}>化学合成</T>
          </g>
        ) : null}
      </Stage>
      <Tag text="イラスト" />
    </Fill>
  );
};

// ------------------------------------------------------------------ black smoker
const OX = 820, OY = 418; // orifice
const CHIM = (() => {
  const Lp: Pt[] = [], Rp: Pt[] = [];
  for (let i = 0; i <= 17; i++) {
    const y = OY + i * 25, t = i / 17, cx = OX - t * 14 + Math.sin(i * 1.3) * 7, hw = lerp(32, 150, Math.pow(t, 1.5));
    Lp.push({x: cx - hw * (1 + (rnd(i, 801) - 0.4) * 0.34), y: y + (rnd(i, 802) - 0.5) * 10});
    Rp.push({x: cx + hw * (1 + (rnd(i, 803) - 0.4) * 0.34), y: y + (rnd(i, 804) - 0.5) * 10});
  }
  const side: Pt[] = [], sideR: Pt[] = [];
  for (let i = 0; i <= 8; i++) {
    const y = 640 + i * 25, t = i / 8, hw = lerp(20, 78, Math.pow(t, 1.3));
    side.push({x: 1040 - hw * (1 + (rnd(i, 811) - 0.4) * 0.3), y});
    sideR.push({x: 1040 + hw * (1 + (rnd(i, 812) - 0.4) * 0.3), y});
  }
  const crust = Array.from({length: 20}, (_, i) => {
    const t = 0.06 + rnd(i, 821) * 0.9, y = OY + t * 420, hw = lerp(30, 140, Math.pow(t, 1.5));
    return {d: blob(OX - t * 14 + (rnd(i, 822) - 0.5) * 1.5 * hw, y, 12 + rnd(i, 823) * 26, 8 + rnd(i, 824) * 14, 830 + i, 8, 0.3), c: i % 3};
  });
  const floor = `M -20 838 ${Array.from({length: 17}, (_, i) => `L ${i * 122} ${n1(806 + (rnd(i, 841) - 0.5) * 26 - 30 * Math.exp(-(((i * 122 - 860) / 330) ** 2)))}`).join(' ')} L 1960 1100 L -20 1100 Z`;
  return {main: lineD([...Lp, ...Rp.reverse()]) + ' Z', side: lineD([...side, ...sideR.reverse()]) + ' Z', crust, floor};
})();
const GRAINS = Array.from({length: 22}, (_, i) => {
  const n = 4 + Math.floor(rnd(i, 851) * 3);
  const pts = Array.from({length: n}, (_, k) => { const a = (k / n) * TAU + rnd(k, 852 + i) * 0.7, r = 0.55 + rnd(k, 853 + i) * 0.55; return `${n1(Math.cos(a) * r * 10)},${n1(Math.sin(a) * r * 10)}`; }).join(' ');
  return {pts, x0: -22 + (rnd(i, 854) - 0.5) * 70, y0: 170 - rnd(i, 855) * 300, off: rnd(i, 856), s: 0.8 + rnd(i, 857) * 0.9, rot: rnd(i, 858) * 360};
});
const BlackSmoker: React.FC = () => {
  const {f, cue} = useShot();
  const cName = cue('name', 253), cTemp = cue('temp', 314), cZoom = cue('zoom', 508), cSec = cue('section', 763), cLoop = cue('loop', 998);
  const sp = fadeIn(f, cSec, 10);
  const nameP = fadeIn(f, cName, 10), tempP = prog(f, cTemp, 12), zoomP = prog(f, cZoom, 18);
  const push = 1 + 0.03 * ramp(f, 0, cSec);
  const puffs: React.ReactNode[] = [];
  for (let i = 0; i < 76; i++) {
    const u = ((f / 170 + i / 76 + rnd(i, 861) * 0.01) % 1 + 1) % 1;
    const y = OY - 8 - Math.pow(u, 0.85) * 620, x = OX + Math.pow(u, 1.4) * 170 + Math.sin(u * 9 + i * 2.1) * (8 + 60 * u) * (rnd(i, 862) - 0.3), r = 26 + Math.pow(u, 0.8) * 210 * (0.7 + rnd(i, 863) * 0.5);
    puffs.push(<circle key={i} cx={n1(x)} cy={n1(y)} r={n1(r)} fill="url(#bkPuff)" opacity={n1((0.95 - 0.62 * u) * Math.min(1, u * 30) * 100) / 100} />);
  }
  for (let i = 0; i < 16; i++) {
    const u = ((f / 120 + i / 16) % 1 + 1) % 1;
    puffs.push(<circle key={`s${i}`} cx={n1(1040 + u * 60 + Math.sin(u * 8 + i) * 10)} cy={n1(636 - u * 300)} r={n1(12 + u * 80)} fill="url(#bkPuff)" opacity={n1((0.7 - 0.6 * u) * Math.min(1, u * 20) * 100) / 100} />);
  }
  const IX = 1420, IY = 430, IR = 252;
  const loopP = prog(f, cLoop, 40);
  return (
    <Fill color="#020a13">
      <Tex name="tex_rock.jpg" />
      {sp < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - sp}}>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: `${OX}px 520px`}}>
            <Stage>
              <defs>
                <TexPattern id="bkRock" name="tex_rock.jpg" />
                <radialGradient id="bkLight" gradientUnits="userSpaceOnUse" cx={860} cy={470} r={980}><stop offset="0" stopColor="#2c6f96" /><stop offset="0.45" stopColor="#0f3b58" /><stop offset="1" stopColor="#020a13" /></radialGradient>
                <radialGradient id="bkPuff"><stop offset="0" stopColor="rgba(4,6,9,0.98)" /><stop offset="0.55" stopColor="rgba(6,9,13,0.8)" /><stop offset="1" stopColor="rgba(8,12,17,0)" /></radialGradient>
                <linearGradient id="bkChim" gradientUnits="userSpaceOnUse" x1={650} y1={0} x2={990} y2={0}><stop offset="0" stopColor="rgba(2,5,9,0.78)" /><stop offset="0.6" stopColor="rgba(20,22,22,0.25)" /><stop offset="1" stopColor="rgba(196,180,150,0.2)" /></linearGradient>
                <linearGradient id="bkFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(2,8,14,0.3)" /><stop offset="1" stopColor="rgba(2,8,14,0.9)" /></linearGradient>
                <clipPath id="bkInset"><circle cx={IX} cy={IY} r={IR} /></clipPath>
                <linearGradient id="bkMixL" gradientUnits="userSpaceOnUse" x1={IX - IR} y1={0} x2={IX + IR} y2={0}><stop offset="0" stopColor="#5a2c12" /><stop offset="0.42" stopColor="#3a2a22" /><stop offset="0.56" stopColor="#123650" /><stop offset="1" stopColor="#0a3a5c" /></linearGradient>
              </defs>
              <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="url(#bkLight)" />
              <path d={CHIM.floor} fill="url(#bkRock)" /><path d={CHIM.floor} fill="url(#bkFloor)" />
              <path d={CHIM.side} fill="url(#bkRock)" /><path d={CHIM.side} fill="rgba(4,8,12,0.5)" />
              <path d={CHIM.main} fill="url(#bkRock)" />
              <path d={CHIM.main} fill="rgba(86,70,48,0.35)" />
              {CHIM.crust.map((c, i) => <path key={i} d={c.d} fill={c.c === 0 ? 'rgba(168,112,52,0.42)' : c.c === 1 ? 'rgba(214,208,186,0.26)' : 'rgba(12,14,16,0.5)'} />)}
              <path d={CHIM.main} fill="url(#bkChim)" />
              <ellipse cx={OX} cy={OY + 3} rx={30} ry={9} fill="#020305" />
              {puffs}
              {tempP > 0 ? (
                <g opacity={tempP}>
                  {Array.from({length: 5}, (_, i) => {
                    const u = ((f / 44 + i / 5) % 1 + 1) % 1;
                    return <HotArrow key={i} x={OX + (i % 2 ? 9 : -9) + u * 8} y={OY - 6 - u * 150} angle={-Math.PI / 2} s={14} opacity={Math.min(1, u * 6) * Math.min(1, (1 - u) * 4)} />;
                  })}
                  <line x1={OX - 44} y1={OY - 20} x2={700} y2={OY - 60} stroke={C.hot} strokeWidth={3} />
                  <T x={692} y={OY - 44} size={64} weight={900} fill={C.hot} anchor="end">熱水 約350℃</T>
                </g>
              ) : null}
              {/* magnified mixing front */}
              {zoomP > 0 ? (
                <g opacity={zoomP}>
                  <circle cx={908} cy={318} r={30} fill="none" stroke={C.text} strokeWidth={4} />
                  <line x1={936} y1={306} x2={IX - IR * 0.86} y2={IY - IR * 0.5} stroke={C.text} strokeWidth={2.5} opacity={0.8} />
                  <line x1={930} y1={338} x2={IX - IR * 0.9} y2={IY + IR * 0.42} stroke={C.text} strokeWidth={2.5} opacity={0.8} />
                  <circle cx={IX} cy={IY} r={IR} fill="url(#bkMixL)" />
                  <g clipPath="url(#bkInset)">
                    <path d={smoothOpen(Array.from({length: 9}, (_, k) => ({x: IX - 20 + Math.sin(k * 1.1 + f / 26) * 22, y: IY - IR + k * (IR / 4)})))} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={46} />
                    {Array.from({length: 9}, (_, i) => {
                      const u = ((f / 90 + i / 9) % 1 + 1) % 1, x = IX - 215 + (i % 3) * 62 + u * 46, y = IY + 240 - u * 480 - (i % 3) * 30;
                      return <HotArrow key={i} x={x} y={y} angle={-Math.PI / 2 + 0.28} s={15} opacity={Math.min(1, u * 6) * Math.min(1, (1 - u) * 6)} />;
                    })}
                    {Array.from({length: 9}, (_, i) => {
                      const u = ((f / 110 + i / 9) % 1 + 1) % 1, x = IX + 236 - u * 170 - (i % 3) * 14, y = IY - 190 + (i % 5) * 88 + Math.sin(u * 5 + i) * 10;
                      return <ColdDot key={i} x={x} y={y} r={10} opacity={Math.min(1, u * 6) * Math.min(1, (1 - u) * 5)} />;
                    })}
                    {GRAINS.map((g, i) => {
                      const u = (((f - cZoom) / 130 + g.off) % 1 + 1) % 1, grow = Math.min(1, u * 3.2) * g.s * 1.5;
                      return <polygon key={i} points={g.pts} transform={`translate(${n1(IX + g.x0 + u * 46)} ${n1(IY + g.y0 - u * 150)}) rotate(${n1(g.rot + u * 50)}) scale(${n1(grow * 100) / 100})`} fill="#07090c" stroke="rgba(214,210,196,0.75)" strokeWidth={1.4} opacity={Math.min(1, u * 10) * Math.min(1, (1 - u) * 5)} />;
                    })}
                  </g>
                  <circle cx={IX} cy={IY} r={IR} fill="none" stroke={C.text} strokeWidth={5} />
                  <T x={IX - 138} y={IY + 128} size={42} weight={900} fill={C.hot} anchor="middle" opacity={fadeIn(f, cZoom + 20, 10)}>熱水</T>
                  <T x={IX + 104} y={IY + 128} size={42} weight={900} fill={C.cold} anchor="middle" opacity={fadeIn(f, cZoom + 66, 10)}>冷たい海水</T>
                  <g opacity={fadeIn(f, cZoom + 150, 12)}>
                    <line x1={IX - 8} y1={IY + 30} x2={IX - 8} y2={IY + IR + 20} stroke={C.text} strokeWidth={3} strokeDasharray="6 7" />
                    <T x={IX} y={IY + IR + 68} size={44} weight={900} anchor="middle">金属の硫化鉱物の粒</T>
                  </g>
                </g>
              ) : null}
            </Stage>
          </div>
          <Plate note="1979年 東太平洋海膨" name="ブラックスモーカー" opacity={nameP} />
          <Tag text={f >= cZoom ? 'イラスト・模式図' : 'イラスト'} />
        </div>
      ) : null}
      {sp > 0 ? (
        <Fill color={C.deep} style={{opacity: sp}}>
          <Stage>
            <RidgeSection progress={lerp(0.2, 1, ramp(f, cSec, cLoop - 18))} flow={f / 240} closed={loopP} labels />
          </Stage>
          <Question text="ひとつめの経路" pos="tl" size={62} y={14} />
          <div style={{position: 'absolute', right: 56, top: 116, fontFamily: '"Noto Sans JP", sans-serif', fontWeight: 900, fontSize: 48, color: C.text, textShadow: '0 3px 18px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.9)', opacity: loopP}}>入口と出口がつながった 短い経路</div>
        </Fill>
      ) : null}
    </Fill>
  );
};

export const views: Record<string, React.FC> = {BeachHole, SeabedCrack, BeachSection, RainEnding, AlvinDive, PillowShimmer, VentLife, BlackSmoker};
