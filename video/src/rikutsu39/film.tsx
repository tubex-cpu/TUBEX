// rikutsu-039：仕組みは 038・040・024 と同じ。強調テロップを替え、画面の右上に「好意か、話を聞いてほしいだけか」の判定の針を出す
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Subs, useFonts} from '../rikutsu10/Kit10';
import {KEY19B, FilmLook} from '../rikutsu19/Kit19';
import {CamRig} from '../rikutsu26/Open26';
import {CAM} from '../rikutsu38/fit';
import {Tel39 as Tel38, TelDef} from './telops';
import {Judge} from './sets';
import {TK, V3, cl, mix, rp, sm} from '../rikutsu37/kit';

export type Ln = {id: string; text: string; start: number; end: number; who?: string; kind?: string; head?: string};
export type Body = {lines: Ln[]; subs: {start: number; end: number; text: string}[]; duration: number; amp?: number[]; chapter?: string};
/** t＝その部分の秒、a/b＝この場面の始まりと終わり、u＝0〜1、at('3:語')＝3行目でその語を言い始める時刻、v＝場面に入ってからの秒 */
export type C = {t: number; a: number; b: number; u: number; v: number; at: (s: string) => number; end: (s: string) => number};
export type CamK = 'push' | 'pull' | 'orbitL' | 'orbitR' | 'low' | 'high' | 'drift' | 'driftR' | 'close' | 'wide' | 'crane' | 'dolly' | 'top' | 'tilt';
export type Beat = {at: string; k: CamK; f?: V3; d?: number; cut?: 'black' | 'whip' | 'flash' | 'white' | 'fade' | 'glide'; bg?: string; fog?: [number, number]; el: (c: C) => React.ReactNode; path?: (c: C) => {p: V3; l: V3; fov?: number}};
export type Def = {k: number; beats: Beat[]; tels: TelDef[]; dom?: (c: C) => React.ReactNode; judge?: [string, number][]; hide?: [string, string][]};
const norm = (s: string) => s.replace(/[「」『』、。！？!?…\s（）“”"・]/g, '');
export const timer = (P: Body, k: number) => {
  const pre = String(k).padStart(2, '0');
  const find = (id: string) => { const q = /^\d+$/.test(id) ? pre + id.padStart(3, '0') : id, l = P.lines.find((x) => x.id === q); if (!l) throw new Error(`line ${q} not found`); return l; };
  const at = (s: string) => { const i = s.indexOf(':'); if (i < 0) return find(s).start; const l = find(s.slice(0, i)), w = norm(s.slice(i + 1)); let n = 0; const S = P.subs.filter((x) => x.start >= l.start - 0.06 && x.end <= l.end + 0.3), full = S.map((x) => norm(x.text)).join(''), p = full.indexOf(w); if (p < 0) throw new Error(`「${w}」がない: ${l.id} ${full}`); for (const x of S) { const L = norm(x.text).length; if (p < n + L) return x.start + (x.end - x.start) * (p - n) / L; n += L; } return l.start; };
  return {at, end: (s: string) => find(s).end};
};
const camOf = (b: Beat, c: C) => {
  const f = b.f ?? [0, 1.1, 0], d = (b.d ?? 5) * 1.1, e = sm(cl(c.v / Math.max(4, c.b - c.a))), hx = 0.02 * Math.sin(c.t * 0.9), hy = 0.016 * Math.sin(c.t * 1.23 + 1);
  if (b.path) { const q = b.path(c); return {p: [q.p[0] + hx, q.p[1] + hy, q.p[2]] as V3, l: q.l, fov: q.fov ?? 40}; }
  const o = (x: number, y: number, z: number, lx = 0, ly = 0, fov = 40) => ({p: [f[0] + x * d + hx, Math.max(0.12, f[1] + y * d + hy), f[2] + z * d] as V3, l: [f[0] + lx * d, f[1] + ly * d, f[2]] as V3, fov});
  switch (b.k) {
    case 'push': return o(mix(0.1, 0.02, e), mix(0.12, 0.06, e), mix(1.12, 0.84, e));
    case 'pull': return o(mix(-0.04, 0.08, e), mix(0.05, 0.16, e), mix(0.8, 1.14, e));
    case 'orbitL': { const a = mix(-0.5, 0.3, e); return o(Math.sin(a), 0.14, Math.cos(a)); }
    case 'orbitR': { const a = mix(0.52, -0.26, e); return o(Math.sin(a), 0.1, Math.cos(a)); }
    case 'low': return o(mix(-0.24, 0.12, e), -0.13, mix(0.98, 0.88, e), 0, 0.03, 42);
    case 'high': return o(mix(0.2, -0.12, e), mix(0.62, 0.48, e), mix(0.88, 0.8, e));
    case 'drift': return o(mix(-0.2, 0.16, e), 0.08, 0.96, mix(-0.05, 0.04, e));
    case 'driftR': return o(mix(0.22, -0.15, e), 0.1, 0.96, mix(0.05, -0.04, e));
    case 'close': return o(mix(0.08, -0.05, e), 0.02, mix(0.78, 0.67, e));
    case 'wide': return o(mix(0.16, 0, e), mix(0.24, 0.18, e), mix(1.3, 1.18, e));
    case 'crane': return o(0.06, mix(-0.06, 0.4, e), mix(0.86, 1.05, e));
    case 'dolly': return o(0, mix(0.05, 0.08, e), mix(1.25, 0.72, e), 0, 0, mix(30, 50, e));
    case 'top': return o(0.02, mix(1.05, 0.9, e), mix(0.4, 0.5, e));
    default: return o(mix(-0.1, 0.1, e), mix(0.2, 0.02, e), 0.95, 0, mix(0.12, -0.02, e));
  }
};
export const Film39: React.FC<Body & {def: Def; still?: boolean}> = ({lines, subs, duration, def, ...rest}) => {
  useFonts();
  const f = useCurrentFrame(), {fps, width: W, height: H} = useVideoConfig(), t = f / fps;
  const T = useMemo(() => timer({lines, subs, duration, ...rest}, def.k), [lines]);
  const st = useMemo(() => { const a = def.beats.map((b) => (b.at === '0' ? 0 : Math.max(0, T.at(b.at) - 0.12))); a.forEach((x, i) => { if (i && x <= a[i - 1]) throw new Error(`場面の順番: ${def.k} ${def.beats[i].at}`); }); return a; }, [T]);
  const tl = useMemo(() => def.tels.map((q) => { const a = T.at(q.at) - 0.05; return {q, a, b: q.to ? T.at(q.to) : a + (q.hold ?? 3)}; }), [T]);
  let i = 0; while (i + 1 < st.length && t >= st[i + 1]) i++;
  const b = def.beats[i], a = st[i], z = st[i + 1] ?? duration, c: C = {t, a, b: z, u: cl((t - a) / (z - a)), v: t - a, ...T};
  const cam = camOf(b, c); CAM.p = cam.p; CAM.l = cam.l; CAM.fov = cam.fov; CAM.top = 0.7;   // 札が黒帯に切られない位置を計算するため
  const nx = def.beats[i + 1], ck = b.cut ?? 'fade', nk = nx ? nx.cut ?? 'fade' : 'black';
  const dIn = 1 - rp(t, a, a + (ck === 'black' ? 0.28 : 0.1)), dOut = rp(t, z - (nk === 'black' ? 0.2 : 0.08), z), wIn = ck === 'whip' ? 1 - rp(t, a, a + 0.2) : 0, wOut = nk === 'whip' ? rp(t, z - 0.12, z) : 0;
  const w = tl.find((x) => t >= x.a && t < x.b), tk = w ? Math.min(rp(t, w.a, w.a + 0.35), 1 - rp(t, w.b - 0.3, w.b)) : 0; TK.o = tk > 0.04 || (ck === 'black' && dIn > 0.05) || (nk === 'black' && dOut > 0.05) ? 0 : 1;   // 強調テロップの間は、裏の文字を暗く残さず消す
  const whip = wIn * wIn * 260 - wOut * wOut * 260, bg = b.bg ?? '#05070e', fog = b.fog;
  const black = i === 0 && ck === 'fade' ? dIn : ck === 'black' ? dIn : 0, blackO = nk === 'black' ? dOut : 0, wh = ck === 'white' || ck === 'flash' ? dIn : 0, whO = nk === 'white' ? dOut : 0;
  return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{transform: whip ? `translateX(${whip}px) scale(1.12)` : undefined, filter: [tk > 0.01 ? `brightness(${1 - 0.7 * tk}) saturate(${1 - 0.3 * tk}) blur(${5 * tk}px)` : '', wIn + wOut > 0.02 ? `blur(${10 * Math.max(wIn, wOut)}px)` : ''].filter(Boolean).join(' ') || undefined}}>
      <ThreeCanvas width={W} height={H} shadows gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25}} camera={{fov: 38, near: 0.1, far: 140, position: [0, 1, 6]}} style={{background: bg}}>
        <color attach="background" args={[bg]} />{fog && <fog attach="fog" args={[bg, fog[0], fog[1]]} />}
        <CamRig c={{pos: new THREE.Vector3(...cam.p), look: new THREE.Vector3(...cam.l), fov: cam.fov}} /><group key={i}>{b.el(c)}</group>
      </ThreeCanvas></AbsoluteFill>
    {def.dom?.(c)}
    {def.judge && (() => { let n = def.judge[0][1]; for (const [q, v] of def.judge.slice(1)) n = mix(n, v, sm(rp(t, T.at(q), T.at(q) + 0.9))); const no = lines.some((l) => ['title', 'end', 'chap'].includes(l.id) && t >= l.start - 0.2 && t < l.end + 0.1) || def.hide?.some(([a, b]) => t >= (a === '0' ? 0 : T.at(a) - 0.12) && t < (b === 'tail' ? 1e9 : T.at(b) - 0.12)); return no ? null : <Judge t={t} n={n} />; })()}
    <FilmLook f={f} warm={0.5} grain={0.05} vig={0.14} />
    {black + blackO > 0.01 && <AbsoluteFill style={{background: '#000', opacity: Math.max(black, blackO)}} />}{wh + whO > 0.01 && <AbsoluteFill style={{background: '#fff6ea', opacity: Math.max(wh, whO) * 0.92}} />}
    {w && <Tel38 q={w.q} s={t - w.a} e={w.b - t} />}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 138, background: '#000'}} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 138, background: '#000'}} />
    <div style={{position: 'absolute', inset: 0, transform: 'translateY(36px) scale(1.14)', transformOrigin: '50% 975px'}}><Subs t={t} subs={subs} telops={[]} quoteColor="#ffd84a" /></div>
  </AbsoluteFill>;
};
