// Shared kit for the "ocean" episode: palette, timing helpers, path sampling, labels, markers.
// Everything is deterministic: state derives from the current frame and fixed seeds only.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

export const C = {
  space: '#030912', sea: '#187BBA', deep: '#062945', rock: '#343E49', rockDark: '#1D242C', rockLight: '#4A5663',
  cold: '#58D9FF', hot: '#FF913A', bound: '#87E6BC', text: '#F7FAFC', dim: '#9FB2C4', magma: '#FF5B2E', sand: '#C9A871',
};
export const FONT = '"Noto Sans JP", sans-serif';
export const W = 1920;
export const H = 1080;
export const ASSET = (name: string) => staticFile(`episodes/chikyu-001-ocean/${name}`);

export type Cue = {frame: number; event: string; target: string};
export type Caption = {startFrame: number; endFrame: number; text: string};
export type Shot = {
  id: string; chapter: number; refTime: string; startFrame: number; endFrame: number;
  scene: string; view: string; narration: string; assetIds: string[]; claimIds: string[];
  lines: {startFrame: number; endFrame: number; text: string}[]; cues: Cue[]; captions: Caption[];
};
export type Timeline = {episodeId: string; title: string; fps: number; width: number; height: number; durationInFrames: number; audio: string; shots: Shot[]};

// ---- per-shot context (all frames local to the shot) ----
export type ShotCtx = {shot: Shot; f: number; dur: number; cue: (name: string, fallback?: number) => number; L: (i: number) => number};
const Ctx = createContext<ShotCtx | null>(null);
export const ShotProvider: React.FC<{shot: Shot; frame: number; children: React.ReactNode}> = ({shot, frame, children}) => {
  const value: ShotCtx = {
    shot, f: frame, dur: shot.endFrame - shot.startFrame,
    cue: (name, fallback = 0) => {
      const c = shot.cues.find((x) => x.target === name);
      return c ? c.frame - shot.startFrame : fallback;
    },
    L: (i) => (shot.lines[Math.min(i, shot.lines.length - 1)].startFrame - shot.startFrame),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};
export const useShot = (): ShotCtx => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useShot outside ShotProvider');
  return v;
};

// ---- math ----
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
/** 0→1 linear between frames a and b (clamped). */
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
/** eased 0→1 starting at `start`, lasting `len` frames. */
export const prog = (f: number, start: number, len = 20) => easeInOut(ramp(f, start, start + len));
export const fadeIn = (f: number, start: number, len = 10) => ramp(f, start, start + len);
/** deterministic pseudo-random in [0,1) */
export const rnd = (i: number, salt = 0) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ---- cubic bezier path with arc-length sampling (no DOM needed) ----
export type Pt = {x: number; y: number};
export type PathSampler = {d: string; length: number; at: (u: number) => Pt & {angle: number}; dash: (u: number) => {strokeDasharray: string; strokeDashoffset: number}};
/** segs: array of [p0, c1, c2, p1] cubic segments (continuous). */
export const bezierPath = (segs: [Pt, Pt, Pt, Pt][], samplesPerSeg = 60): PathSampler => {
  const pts: Pt[] = [];
  segs.forEach(([p0, c1, c2, p1], si) => {
    for (let i = si === 0 ? 0 : 1; i <= samplesPerSeg; i++) {
      const t = i / samplesPerSeg, m = 1 - t;
      pts.push({
        x: m * m * m * p0.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * p1.x,
        y: m * m * m * p0.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * p1.y,
      });
    }
  });
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const length = acc[acc.length - 1];
  const d = segs.map(([p0, c1, c2, p1], i) => `${i === 0 ? `M ${p0.x} ${p0.y} ` : ''}C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p1.x} ${p1.y}`).join(' ');
  const at = (u: number) => {
    const s = clamp(u) * length;
    let lo = 0, hi = acc.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (acc[mid] <= s) lo = mid; else hi = mid; }
    const t = (s - acc[lo]) / Math.max(1e-6, acc[hi] - acc[lo]);
    return {x: lerp(pts[lo].x, pts[hi].x, t), y: lerp(pts[lo].y, pts[hi].y, t), angle: Math.atan2(pts[hi].y - pts[lo].y, pts[hi].x - pts[lo].x)};
  };
  const dash = (u: number) => ({strokeDasharray: `${length} ${length}`, strokeDashoffset: length * (1 - clamp(u))});
  return {d, length, at, dash};
};
/** polyline sampler with the same interface (for straight multi-point routes) */
export const polyPath = (p: Pt[]): PathSampler =>
  bezierPath(p.slice(1).map((b, i) => { const a = p[i]; return [a, {x: lerp(a.x, b.x, 1 / 3), y: lerp(a.y, b.y, 1 / 3)}, {x: lerp(a.x, b.x, 2 / 3), y: lerp(a.y, b.y, 2 / 3)}, b] as [Pt, Pt, Pt, Pt]; }), 8);

// ---- layout primitives ----
export const Stage: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0, ...style}}>{children}</svg>
);
export const Fill: React.FC<{color?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({color = C.space, children, style}) => (
  <AbsoluteFill style={{background: color, fontFamily: FONT, color: C.text, overflow: 'hidden', ...style}}>{children}</AbsoluteFill>
);
/** Full-frame image with slow push (max ~5%). `p` = 0..1 progress of the shot. */
export const Backdrop: React.FC<{src: string; p?: number; zoom?: number; opacity?: number; style?: React.CSSProperties}> = ({src, p = 0, zoom = 0.05, opacity = 1, style}) => (
  <Img src={ASSET(src)} style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover', transform: `scale(${1 + zoom * p})`, opacity, ...style}} />
);

const shadow = '0 3px 18px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.9)';
/** Big question / statement. pos: 'top' (upper centre) or 'tl' (upper left). */
export const Question: React.FC<{text: string; pos?: 'top' | 'tl'; size?: number; opacity?: number; y?: number}> = ({text, pos = 'top', size = 88, opacity = 1, y = 70}) => (
  <div style={{position: 'absolute', top: y, left: pos === 'top' ? 0 : 110, right: pos === 'top' ? 0 : undefined, textAlign: pos === 'top' ? 'center' : 'left', fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.25, color: C.text, textShadow: shadow, opacity, whiteSpace: 'pre-line', letterSpacing: '0.02em'}}>{text}</div>
);
/** Source-style plate: small note (32px) above a large subject name (52px), lower-left. */
export const Plate: React.FC<{name: string; note?: string; opacity?: number; bottom?: number}> = ({name, note, opacity = 1, bottom = 260}) => (
  <div style={{position: 'absolute', left: 110, bottom, fontFamily: FONT, color: C.text, textShadow: shadow, opacity}}>
    {note ? <div style={{fontSize: 32, fontWeight: 500, color: '#D5E2EE', marginBottom: 6}}>{note}</div> : null}
    <div style={{fontSize: 52, fontWeight: 900, lineHeight: 1.2}}>{name}</div>
  </div>
);
/** Honest-labelling tag (模式図 / イラスト / 復元イメージ / 縮尺不同 …), upper-right by default. */
export const Tag: React.FC<{text: string; opacity?: number; pos?: 'tr' | 'tl' | 'br'}> = ({text, opacity = 1, pos = 'tr'}) => (
  <div style={{position: 'absolute', top: pos === 'br' ? undefined : 44, bottom: pos === 'br' ? 250 : undefined, right: pos === 'tl' ? undefined : 56, left: pos === 'tl' ? 56 : undefined, fontFamily: FONT, fontSize: 30, fontWeight: 500, color: '#D5E2EE', background: 'rgba(3,9,18,0.62)', border: '1.5px solid rgba(213,226,238,0.55)', borderRadius: 6, padding: '6px 16px', opacity}}>{text}</div>
);

// ---- SVG text + leader ----
export const T: React.FC<{x: number; y: number; children: React.ReactNode; size?: number; weight?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; opacity?: number}> = ({x, y, children, size = 38, weight = 700, fill = C.text, anchor = 'start', opacity = 1}) => (
  <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} opacity={opacity} paintOrder="stroke" stroke="rgba(3,9,18,0.85)" strokeWidth={size * 0.16} strokeLinejoin="round">{children}</text>
);
/** Label with a leader line from (x,y) [the thing] to the text at (tx,ty). `p` 0..1 draws the line then shows text. */
export const Callout: React.FC<{x: number; y: number; tx: number; ty: number; text: string; p?: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, tx, ty, text, p = 1, size = 38, color = C.text, anchor = 'start'}) => {
  if (p <= 0) return null;
  const lp = clamp(p * 2), ex = lerp(x, tx, lp), ey = lerp(y, ty, lp);
  return (
    <g>
      <line x1={x} y1={y} x2={ex} y2={ey} stroke={color} strokeWidth={3} opacity={0.9} />
      <circle cx={x} cy={y} r={6} fill={color} />
      <T x={tx + (anchor === 'start' ? 12 : anchor === 'end' ? -12 : 0)} y={ty + size * 0.35} size={size} fill={color} anchor={anchor} opacity={clamp(p * 2 - 1)}>{text}</T>
    </g>
  );
};

// ---- the three water markers (shape + colour, never colour alone) ----
/** cold seawater: round dot */
export const ColdDot: React.FC<{x: number; y: number; r?: number; opacity?: number}> = ({x, y, r = 9, opacity = 1}) => (
  <circle cx={x} cy={y} r={r} fill={C.cold} stroke="#E9FAFF" strokeWidth={r * 0.22} opacity={opacity} />
);
/** hot fluid: arrow head pointing along `angle` (radians) */
export const HotArrow: React.FC<{x: number; y: number; angle: number; s?: number; opacity?: number}> = ({x, y, angle, s = 13, opacity = 1}) => (
  <polygon points={`${s * 1.3},0 ${-s},${-s * 0.85} ${-s * 0.45},0 ${-s},${s * 0.85}`} transform={`translate(${x} ${y}) rotate(${(angle * 180) / Math.PI})`} fill={C.hot} stroke="#FFE3C7" strokeWidth={s * 0.14} opacity={opacity} />
);
/** water bound inside crystals: diamond (rhombus) */
export const BoundMark: React.FC<{x: number; y: number; s?: number; opacity?: number; rot?: number}> = ({x, y, s = 10, opacity = 1, rot = 0}) => (
  <polygon points={`0,${-s * 1.25} ${s},0 0,${s * 1.25} ${-s},0`} transform={`translate(${x} ${y}) rotate(${rot})`} fill={C.bound} stroke="#EFFFF7" strokeWidth={s * 0.2} opacity={opacity} />
);
/** Legend row(s). items: subset of 'cold' | 'hot' | 'bound'. Same wording everywhere. */
export const Legend: React.FC<{x: number; y: number; items: ('cold' | 'hot' | 'bound')[]; opacity?: number}> = ({x, y, items, opacity = 1}) => (
  <g opacity={opacity}>
    {items.map((it, i) => (
      <g key={it} transform={`translate(${x} ${y + i * 54})`}>
        {it === 'cold' ? <ColdDot x={0} y={0} r={11} /> : it === 'hot' ? <HotArrow x={0} y={0} angle={0} s={12} /> : <BoundMark x={0} y={0} s={11} />}
        <T x={30} y={13} size={36} weight={500}>{it === 'cold' ? '冷たい海水' : it === 'hot' ? '熱水' : '鉱物に組み込まれた水'}</T>
      </g>
    ))}
  </g>
);
/** Particles travelling along a path. count dots spread over the path; `phase` advances them (1 = one full lap). `head` limits how far the stream has reached (0..1). */
export const Stream: React.FC<{path: PathSampler; count: number; phase: number; head?: number; tail?: number; kind?: (u: number) => 'cold' | 'hot'; r?: number; opacity?: number}> = ({path, count, phase, head = 1, tail = 0, kind = () => 'cold', r = 9, opacity = 1}) => (
  <g opacity={opacity}>
    {Array.from({length: count}, (_, i) => {
      const u = ((i / count + phase) % 1 + 1) % 1;
      if (u > head || u < tail) return null;
      const p = path.at(u);
      return kind(u) === 'cold' ? <ColdDot key={i} x={p.x} y={p.y} r={r} /> : <HotArrow key={i} x={p.x} y={p.y} angle={p.angle} s={r * 1.35} />;
    })}
  </g>
);

/** Burned-in subtitle (lower, max 2 lines). */
export const CaptionBar: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 300, background: 'linear-gradient(to top, rgba(3,9,18,0.78) 0%, rgba(3,9,18,0.5) 55%, rgba(3,9,18,0) 100%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 80}}>
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 58, lineHeight: 1.32, color: C.text, textAlign: 'center', whiteSpace: 'pre-line', textShadow: '0 0 6px rgba(0,0,0,0.95), 0 3px 10px rgba(0,0,0,0.9)', letterSpacing: '0.01em'}}>{text}</div>
  </div>
);

/** Fallback for views not implemented yet. */
export const Placeholder: React.FC = () => {
  const {shot, f} = useShot();
  return (
    <Fill color="#101820">
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontSize: 60, fontWeight: 900}}>
        <div>{shot.id} / {shot.view}</div>
        <div style={{fontSize: 36, fontWeight: 500, marginTop: 20}}>PLACEHOLDER f={f}</div>
      </div>
    </Fill>
  );
};
