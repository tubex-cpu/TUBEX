// 「もしも微分積分がこの世に存在しなかったら」冒頭60秒：微分積分とは何か・果たしている役割（社長指示 2026-12-01）。
// 3D は three.js（@remotion/three）、数式は KaTeX、グラフ・メーター・字幕は SVG/HTML。外部の画像・素材は使わない。
// 日本列島の輪郭：国土地理院「地球地図日本」を jpn-atlas 経由で加工（japanOutline.json）。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {loadV6Fonts} from './fonts';
import JP from './japanOutline.json';

loadV6Fonts();
const SANS = 'V6Sans, sans-serif';
const W = 1920, H = 1080;
export type CalcLine = {id: string; text: string; start: number; end: number};
export type CalcProps = {lines: CalcLine[]; duration: number};

const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---- 時間割（語りの行の開始・終了）----
const useT = (lines: CalcLine[]) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id) ?? {id, text: '', start: 0, end: 0};
  // 区間の中の進み具合（a 行の開始〜b 行の終了）
  const P = (a: string, b = a, pad = 0) => cl((t - L(a).start + pad) / Math.max(0.01, L(b).end - L(a).start + pad));
  return {t, f, fps, L, P};
};

// ---- カメラの道すじ（3D の中と、文字の位置合わせの両方で使う）----
type Cam = {pos: THREE.Vector3; look: THREE.Vector3; fov: number};
const camAt = (t: number, L: (id: string) => CalcLine): Cam => {
  const keys: [number, Cam][] = [
    [0, {pos: V(0, 2.2, 15), look: V(0, 1.5, 0), fov: 38}],
    [L('s0').end, {pos: V(0, 2.0, 12.5), look: V(0, 1.6, 0), fov: 38}],
    [L('s1a').start + 0.4, {pos: V(-2.6, 3.2, 13), look: V(-2.2, 2.6, 0), fov: 40}],
    [L('s1b').end, {pos: V(-1.6, 3.4, 12.5), look: V(-1.9, 2.9, -1), fov: 40}],
    [L('s1c').start + 1.2, {pos: V(1.6, 4.0, 6.2), look: V(1.4, 3.3, -2), fov: 36}],
    [L('s1c').end, {pos: V(1.8, 4.1, 4.6), look: V(1.5, 3.4, -2), fov: 34}],
    [L('s1d').start + 0.6, {pos: V(-1.4, 3.4, 11.5), look: V(-1.6, 2.8, -1), fov: 40}],
    [L('s1d').end, {pos: V(-1.4, 3.4, 11.5), look: V(-1.6, 2.8, -1), fov: 40}],
    [L('s2a').start + 0.8, {pos: V(28.6, 3.4, 12.5), look: V(28.4, 2.4, -1), fov: 40}],
    [L('s2c').end, {pos: V(29.2, 3.6, 11.5), look: V(28.9, 2.4, -1), fov: 40}],
    [L('s3').start + 0.7, {pos: V(60, 3.0, 14.5), look: V(60, 2.2, -1), fov: 40}],
    [L('s3').end, {pos: V(60, 3.0, 13.5), look: V(60, 2.2, -1), fov: 40}],
    [L('s4a').start + 0.9, {pos: V(88, 6, 18), look: V(96, 2, -6), fov: 42}],
    [L('s4b').start + 0.4, {pos: V(108, 5.5, 15), look: V(108, 5, -6), fov: 50}],
    [L('s4b').end, {pos: V(108, 5.8, 14), look: V(108, 5, -6), fov: 50}],
    [L('s5').end + 2, {pos: V(108, 7, 24), look: V(108, 5, -6), fov: 50}],
  ];
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [t0, a] = keys[i];
  const [t1, b] = keys[i + 1];
  const u = Easing.inOut(Easing.cubic)(cl((t - t0) / Math.max(0.01, t1 - t0)));
  return {pos: a.pos.clone().lerp(b.pos, u), look: a.look.clone().lerp(b.look, u), fov: mix(a.fov, b.fov, u)};
};

const CamRig: React.FC<{c: Cam}> = ({c}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.copy(c.pos);
  camera.fov = c.fov;
  camera.near = 0.1;
  camera.far = 400;
  camera.lookAt(c.look);
  camera.updateProjectionMatrix();
  return null;
};
// 3D の点 → 画面の座標
const project = (c: Cam, p: THREE.Vector3): [number, number, boolean] => {
  const cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.1, 400);
  cam.position.copy(c.pos);
  cam.lookAt(c.look);
  cam.updateMatrixWorld();
  const v = p.clone().project(cam);
  return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H, v.z < 1];
};

// ---- 光る線（チューブ）。q＝描く割合 ----
const Glow: React.FC<{pts: THREE.Vector3[]; q?: number; color: string; r?: number; o?: number; seg?: number}> = ({pts, q = 1, color, r = 0.05, o = 1, seg = 240}) => {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pts), [pts]);
  const g1 = useMemo(() => new THREE.TubeGeometry(curve, seg, r, 10, false), [curve, seg, r]);
  const g2 = useMemo(() => new THREE.TubeGeometry(curve, seg, r * 3.2, 10, false), [curve, seg, r]);
  const n = Math.floor(cl(q) * seg) * 10 * 6;
  g1.setDrawRange(0, n);
  g2.setDrawRange(0, n);
  if (q <= 0.001 || o <= 0.001) return null;
  return (
    <group>
      <mesh geometry={g1}><meshBasicMaterial color={color} transparent opacity={o} toneMapped={false} /></mesh>
      <mesh geometry={g2}><meshBasicMaterial color={color} transparent opacity={0.16 * o} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
    </group>
  );
};

const Line3: React.FC<{a: THREE.Vector3; b: THREE.Vector3; color: string; r?: number; o?: number}> = ({a, b, color, r = 0.035, o = 1}) => {
  const d = b.clone().sub(a);
  const len = d.length();
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
  if (len < 1e-4 || o <= 0.001) return null;
  return (
    <group position={mid} quaternion={q}>
      <mesh><cylinderGeometry args={[r, r, len, 10]} /><meshBasicMaterial color={color} transparent opacity={o} toneMapped={false} /></mesh>
      <mesh><cylinderGeometry args={[r * 3, r * 3, len, 10]} /><meshBasicMaterial color={color} transparent opacity={0.15 * o} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
    </group>
  );
};

// グラフの板（ガラス＋方眼＋軸）。原点 o、幅 w、高さ h（板は z 一定）
const Panel: React.FC<{o: THREE.Vector3; w: number; h: number; op?: number}> = ({o, w, h, op = 1}) => {
  const grid = [];
  for (let i = 1; i < 10; i++) {
    grid.push(<Line3 key={`v${i}`} a={V(o.x + (w * i) / 10, o.y, o.z)} b={V(o.x + (w * i) / 10, o.y + h, o.z)} color="#4b6c8f" r={0.006} o={0.5 * op} />);
    if (i < 7) grid.push(<Line3 key={`h${i}`} a={V(o.x, o.y + (h * i) / 7, o.z)} b={V(o.x + w, o.y + (h * i) / 7, o.z)} color="#4b6c8f" r={0.006} o={0.5 * op} />);
  }
  return (
    <group>
      <mesh position={[o.x + w / 2, o.y + h / 2, o.z - 0.02]}>
        <planeGeometry args={[w + 0.6, h + 0.6]} />
        <meshStandardMaterial color="#0d2238" transparent opacity={0.55 * op} metalness={0.2} roughness={0.15} />
      </mesh>
      {grid}
      <Line3 a={o} b={V(o.x + w + 0.3, o.y, o.z)} color="#cfe3f5" r={0.018} o={op} />
      <Line3 a={o} b={V(o.x, o.y + h + 0.3, o.z)} color="#cfe3f5" r={0.018} o={op} />
    </group>
  );
};

// 床（方眼が遠くで消える）
const Floor: React.FC = () => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#071424';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(90,150,210,0.55)';
    g.lineWidth = 2;
    g.strokeRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(90,150,210,0.18)';
    g.lineWidth = 1;
    for (let k = 1; k < 4; k++) {
      g.beginPath(); g.moveTo(k * 64, 0); g.lineTo(k * 64, 256); g.stroke();
      g.beginPath(); g.moveTo(0, k * 64); g.lineTo(256, k * 64); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(160, 40);
    t.anisotropy = 8;
    return t;
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[60, -0.01, -10]}>
      <planeGeometry args={[320, 80]} />
      <meshStandardMaterial map={tex} roughness={0.35} metalness={0.4} />
    </mesh>
  );
};

// 車（つやのある車体・ライト）
const Car: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 0.42, 0]}><boxGeometry args={[2.1, 0.5, 0.95]} /><meshStandardMaterial color="#d9e2ea" metalness={0.35} roughness={0.3} emissive="#2a3a4a" emissiveIntensity={0.4} /></mesh>
    <mesh position={[-0.15, 0.82, 0]}><boxGeometry args={[1.1, 0.4, 0.86]} /><meshStandardMaterial color="#1b2734" metalness={0.6} roughness={0.1} /></mesh>
    {[[-0.68, 0.48], [0.68, 0.48], [-0.68, -0.48], [0.68, -0.48]].map(([a, b], i) => (
      <mesh key={i} position={[a, 0.2, b]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.14, 18]} /><meshStandardMaterial color="#0b0d10" roughness={0.6} /></mesh>
    ))}
    <mesh position={[1.06, 0.45, 0.3]}><boxGeometry args={[0.02, 0.1, 0.2]} /><meshBasicMaterial color="#fff6d8" toneMapped={false} /></mesh>
    <mesh position={[1.06, 0.45, -0.3]}><boxGeometry args={[0.02, 0.1, 0.2]} /><meshBasicMaterial color="#fff6d8" toneMapped={false} /></mesh>
    <mesh position={[-1.06, 0.48, 0.3]}><boxGeometry args={[0.02, 0.08, 0.2]} /><meshBasicMaterial color="#ff4a3a" toneMapped={false} /></mesh>
    <mesh position={[-1.06, 0.48, -0.3]}><boxGeometry args={[0.02, 0.08, 0.2]} /><meshBasicMaterial color="#ff4a3a" toneMapped={false} /></mesh>
    <pointLight position={[1.6, 0.5, 0]} color="#fff2cc" intensity={6} distance={6} />
  </group>
);

// ---- 微分の場面の関数：x(t)＝ t²（板の上で 0≤t≤1 → 0≤x≤1）----
const P1 = {o: V(-4.2, 0.9, -2.2), w: 9, h: 4.6};
const X = (u: number) => u * u;
const p1 = (u: number) => V(P1.o.x + P1.w * u, P1.o.y + P1.h * X(u), P1.o.z + 0.03);
const U0 = 0.62; // 接線を引く点
// ---- 積分の場面：雨の強さ r(t) ----
const P2 = {o: V(25.2, 0.9, -2.2), w: 8, h: 4.2};
const R = (u: number) => 0.25 + 0.6 * Math.exp(-((u - 0.45) ** 2) / 0.06) + 0.1 * Math.sin(u * 9);
const p2 = (u: number) => V(P2.o.x + P2.w * u, P2.o.y + P2.h * R(u), P2.o.z + 0.03);

const Rain: React.FC<{t: number; x0: number; x1: number; o: number}> = ({t, x0, x1, o}) => {
  const n = 260;
  const drops = [];
  for (let i = 0; i < n; i++) {
    const h = (Math.sin(i * 91.7) * 43758.5) % 1;
    const rx = x0 + Math.abs(h) * (x1 - x0);
    const rz = -5 + Math.abs((Math.sin(i * 12.9) * 9371.3) % 1) * 7;
    const y = 12 - ((t * 9 + Math.abs((Math.sin(i * 3.3) * 1931.1) % 1) * 12) % 12);
    drops.push(<mesh key={i} position={[rx, y, rz]}><boxGeometry args={[0.015, 0.35, 0.015]} /><meshBasicMaterial color="#a9d4ff" transparent opacity={0.55 * o} /></mesh>);
  }
  return <group>{drops}</group>;
};

// 超高層ビル（揺れる）
const Tower: React.FC<{x: number; z: number; t: number; o: number}> = ({x, z, t, o}) => {
  const segs = 11;
  const parts = [];
  for (let i = 0; i < segs; i++) {
    const k = i / segs;
    const sway = 0.7 * k * k * Math.sin(t * 2.6) * o;
    parts.push(
      <mesh key={i} position={[x + sway, 0.42 + i * 0.8, z]} rotation={[0, 0, -0.06 * k * Math.cos(t * 2.6) * o]}>
        <boxGeometry args={[1.6, 0.76, 1.6]} />
        <meshStandardMaterial color="#9fb6cc" metalness={0.8} roughness={0.18} emissive="#1a3550" emissiveIntensity={0.6} transparent opacity={o} />
      </mesh>,
    );
  }
  return <group>{parts}</group>;
};

// 日本列島と風の矢印
const Japan: React.FC<{x: number; z: number; t: number; o: number}> = ({x, z, t, o}) => {
  const shapes = useMemo(() => (JP as number[][][]).map((ring) => {
    const s = new THREE.Shape();
    ring.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b)));
    return s;
  }), []);
  const geo = useMemo(() => new THREE.ExtrudeGeometry(shapes, {depth: 0.12, bevelEnabled: false}), [shapes]);
  const arrows = [];
  for (let i = -5; i <= 5; i++) {
    for (let j = -4; j <= 4; j++) {
      if ((i + j) % 2) continue;
      const ang = 0.6 * Math.sin(i * 0.5 + t * 0.9) + 0.4 * Math.cos(j * 0.6 - t * 0.7);
      arrows.push(
        <group key={`${i},${j}`} position={[x + i * 0.75, 4.6 + j * 0.75 * Math.sin(0.75) + 0.35, z - j * 0.75 * Math.cos(0.75) + 0.5]} rotation={[0, ang, 0]}>
          <mesh rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.09, 0.42, 8]} /><meshBasicMaterial color="#7fd0ff" transparent opacity={0.85 * o} toneMapped={false} /></mesh>
        </group>,
      );
    }
  }
  return (
    <group>
      <mesh geometry={geo} position={[x, 4.6, z]} rotation={[-0.75, 0, 0]} scale={[0.5, 0.5, 1]}>
        <meshStandardMaterial color="#d8d2c4" transparent opacity={o} roughness={0.6} />
      </mesh>
      {arrows}
    </group>
  );
};

// 地球と人工衛星
const Earth: React.FC<{x: number; z: number; t: number; o: number}> = ({x, z, t, o}) => {
  const a = t * 0.9;
  const orbit = useMemo(() => {
    const pts = [];
    for (let k = 0; k <= 128; k++) {
      const q = (k / 128) * Math.PI * 2;
      pts.push(V(Math.cos(q) * 3.9, Math.sin(q) * 3.9 * 0.35, Math.sin(q) * 3.9));
    }
    return pts;
  }, []);
  return (
    <group position={[x, 5, z]}>
      <mesh rotation={[0.4, t * 0.15, 0]}>
        <sphereGeometry args={[2.6, 48, 32]} />
        <meshStandardMaterial color="#1f5f9a" roughness={0.5} metalness={0.1} emissive="#0a2340" emissiveIntensity={0.5} transparent opacity={o} />
      </mesh>
      <mesh rotation={[0.4, t * 0.15, 0]}>
        <sphereGeometry args={[2.63, 24, 16]} />
        <meshBasicMaterial color="#8fd0ff" wireframe transparent opacity={0.18 * o} />
      </mesh>
      <Glow pts={orbit} color="#ffd27a" r={0.02} o={o * 0.8} seg={256} />
      <group position={[Math.cos(a) * 3.9, Math.sin(a) * 3.9 * 0.35, Math.sin(a) * 3.9]}>
        <mesh><boxGeometry args={[0.25, 0.25, 0.35]} /><meshStandardMaterial color="#e8e2d0" metalness={0.8} roughness={0.25} transparent opacity={o} /></mesh>
        <mesh position={[0.5, 0, 0]}><boxGeometry args={[0.7, 0.02, 0.28]} /><meshStandardMaterial color="#2d5fa8" metalness={0.5} roughness={0.3} emissive="#123" transparent opacity={o} /></mesh>
        <mesh position={[-0.5, 0, 0]}><boxGeometry args={[0.7, 0.02, 0.28]} /><meshStandardMaterial color="#2d5fa8" metalness={0.5} roughness={0.3} emissive="#123" transparent opacity={o} /></mesh>
      </group>
    </group>
  );
};

// ---- 3D の場面 ----
const World: React.FC<{lines: CalcLine[]}> = ({lines}) => {
  const {t, L, P} = useT(lines);
  const c = camAt(t, L);
  // 0：最初の光る曲線
  const intro = useMemo(() => Array.from({length: 80}).map((_, i) => V(-7 + (i / 79) * 14, 1.6 + Math.sin(i / 8) * 0.9, -1.5 + Math.cos(i / 11) * 0.6)), []);
  const introQ = sm((t - 0.2) / 3.0);
  const introO = 1 - sm((t - L('s1a').start) / 0.8);
  // 1：微分
  const curve1 = useMemo(() => Array.from({length: 60}).map((_, i) => p1(i / 59)), []);
  const drawQ = sm(P('s1a', 's1b', -1.0) * 1.15);
  const carU = drawQ;
  const panel1 = sm((t - L('s1a').start + 0.3) / 0.8) * (1 - sm((t - L('s2a').start + 0.2) / 0.6));
  const hq = sm((t - L('s1c').start - 1.0) / 3.6); // h が 0 に近づく
  const hU = mix(0.3, 0.0015, hq);
  const A = p1(U0), B = p1(U0 + hU);
  const dir = B.clone().sub(A).normalize();
  const secO = cl((t - L('s1c').start - 0.2) / 0.5) * panel1;
  // 2：積分
  const curve2 = useMemo(() => Array.from({length: 60}).map((_, i) => p2(i / 59)), []);
  const panel2 = sm((t - L('s2a').start + 0.6) / 0.8) * (1 - sm((t - L('s3').start + 0.2) / 0.6));
  const nBars = t < L('s2c').start + 0.6 ? 5 : t < L('s2c').start + 1.6 ? 10 : t < L('s2c').start + 2.6 ? 20 : 40;
  const barQ = sm((t - L('s2b').start - 0.3) / 1.5);
  const bars = [];
  for (let i = 0; i < nBars; i++) {
    const u0 = i / nBars, um = (i + 0.5) / nBars;
    const hh = P2.h * R(um) * barQ;
    const w = (P2.w / nBars) * 0.92;
    bars.push(
      <mesh key={`${nBars}-${i}`} position={[P2.o.x + P2.w * u0 + (P2.w / nBars) / 2, P2.o.y + hh / 2, P2.o.z + 0.25]}>
        <boxGeometry args={[w, Math.max(0.001, hh), 0.4]} />
        <meshStandardMaterial color="#5fb4ff" transparent opacity={0.45 * panel2} metalness={0.3} roughness={0.1} emissive="#14456e" emissiveIntensity={0.8} />
      </mesh>,
    );
  }
  // タンク（たまった水）
  const tankFill = sm((t - L('s2b').start) / (L('s2c').end - L('s2b').start));
  // 3：表と裏（左 r、右 ∫r）
  const P3a = {o: V(53.6, 0.9, -2.2), w: 5.2, h: 3.6};
  const P3b = {o: V(61.4, 0.9, -2.2), w: 5.2, h: 3.6};
  const cumul = (u: number) => { let s = 0; const n = 60; for (let k = 0; k < n; k++) s += R((k + 0.5) / n * u) * (u / n); return s; };
  const c3a = useMemo(() => Array.from({length: 50}).map((_, i) => V(P3a.o.x + P3a.w * (i / 49), P3a.o.y + P3a.h * R(i / 49), P3a.o.z + 0.03)), []);
  const c3b = useMemo(() => Array.from({length: 50}).map((_, i) => V(P3b.o.x + P3b.w * (i / 49), P3b.o.y + P3b.h * cumul(i / 49) / 0.6, P3b.o.z + 0.03)), []);
  const panel3 = sm((t - L('s3').start + 0.5) / 0.7) * (1 - sm((t - L('s4a').start + 0.1) / 0.6));
  const arc1 = useMemo(() => [V(58.9, 3.3, -2), V(60.1, 4.1, -2), V(61.2, 3.3, -2)], []);
  const arc2 = useMemo(() => [V(61.2, 1.9, -2), V(60.1, 1.1, -2), V(58.9, 1.9, -2)], []);
  // 4：役割
  const long = useMemo(() => Array.from({length: 120}).map((_, i) => V(84 + i * 0.32, 1.2 + Math.sin(i / 9) * 0.8, -3 - Math.sin(i / 23) * 2)), []);
  const longQ = sm((t - L('s4a').start) / 3.2);
  const unravel = sm((t - L('s5').start) / 2.6);
  const roleO = (id: number) => {
    const s = L('s4b').start + 0.2 + id * 2.0;
    return sm((t - s) / 0.7) * (1 - unravel);
  };
  return (
    <>
      <CamRig c={c} />
      <color attach="background" args={['#050c16']} />
      <fog attach="fog" args={['#050c16', 18, 70]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[8, 14, 10]} intensity={1.6} color="#e8f1ff" />
      <directionalLight position={[-10, 6, -6]} intensity={0.6} color="#6fa8ff" />
      <Floor />
      {/* 0 */}
      <Glow pts={intro} q={introQ} color="#7fd0ff" r={0.045} o={introO} />
      {/* 1 微分 */}
      {panel1 > 0.001 ? (
        <group>
          <Panel o={P1.o} w={P1.w} h={P1.h} op={panel1} />
          <Glow pts={curve1} q={drawQ} color="#7fd0ff" r={0.05} o={panel1} />
          <mesh position={p1(carU)}><sphereGeometry args={[0.12, 20, 16]} /><meshBasicMaterial color="#ffffff" toneMapped={false} transparent opacity={panel1} /></mesh>
          <Car x={-6 + 9 * X(carU)} z={1.6} />
          <mesh position={[0.3, 0.005, 1.6]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[14, 1.6]} /><meshStandardMaterial color="#1a2330" roughness={0.5} metalness={0.2} transparent opacity={panel1} /></mesh>
          {secO > 0.001 ? (
            <>
              <Line3 a={A.clone().sub(dir.clone().multiplyScalar(2.2))} b={A.clone().add(dir.clone().multiplyScalar(2.6))} color="#ffb24a" r={0.03} o={secO} />
              <mesh position={A}><sphereGeometry args={[0.1, 18, 14]} /><meshBasicMaterial color="#ffb24a" toneMapped={false} transparent opacity={secO} /></mesh>
              <mesh position={B}><sphereGeometry args={[0.08, 18, 14]} /><meshBasicMaterial color="#ffd9a0" toneMapped={false} transparent opacity={secO * (1 - hq * 0.8)} /></mesh>
            </>
          ) : null}
        </group>
      ) : null}
      {/* 2 積分 */}
      {panel2 > 0.001 ? (
        <group>
          <Rain t={t} x0={23} x1={36} o={panel2} />
          <Panel o={P2.o} w={P2.w} h={P2.h} op={panel2} />
          <Glow pts={curve2} q={sm((t - L('s2a').start) / 1.6)} color="#ffd27a" r={0.05} o={panel2} />
          {bars}
          <group position={[34.7, 0, -1.2]}>
            <mesh position={[0, 1.6, 0]}><cylinderGeometry args={[0.9, 0.9, 3.2, 40, 1, true]} /><meshStandardMaterial color="#cfe3f5" transparent opacity={0.22 * panel2} side={THREE.DoubleSide} metalness={0.3} roughness={0.05} /></mesh>
            <mesh position={[0, 0.05 + 1.5 * tankFill, 0]}><cylinderGeometry args={[0.86, 0.86, Math.max(0.01, 3.0 * tankFill), 40]} /><meshStandardMaterial color="#3d8fe0" transparent opacity={0.7 * panel2} emissive="#103a66" emissiveIntensity={0.6} /></mesh>
          </group>
        </group>
      ) : null}
      {/* 3 表と裏 */}
      {panel3 > 0.001 ? (
        <group>
          <Panel o={P3a.o} w={P3a.w} h={P3a.h} op={panel3} />
          <Panel o={P3b.o} w={P3b.w} h={P3b.h} op={panel3} />
          <Glow pts={c3a} color="#ffd27a" r={0.045} o={panel3} />
          <Glow pts={c3b} q={sm((t - L('s3').start) / 1.6)} color="#7fd0ff" r={0.045} o={panel3} />
          <Glow pts={arc1} q={sm((t - L('s3').start - 0.4) / 0.8)} color="#ffd27a" r={0.045} o={panel3} seg={60} />
          <mesh position={[61.2, 3.3, -2]} rotation={[0, 0, Math.PI * 0.8]}><coneGeometry args={[0.13, 0.32, 12]} /><meshBasicMaterial color="#ffd27a" transparent opacity={panel3 * sm((t - L('s3').start - 1.1) / 0.2)} toneMapped={false} /></mesh>
          <Glow pts={arc2} q={sm((t - L('s3').start - 1.4) / 0.8)} color="#7fd0ff" r={0.045} o={panel3} seg={60} />
          <mesh position={[58.9, 1.9, -2]} rotation={[0, 0, Math.PI * 0.2]}><coneGeometry args={[0.13, 0.32, 12]} /><meshBasicMaterial color="#7fd0ff" transparent opacity={panel3 * sm((t - L('s3').start - 2.1) / 0.2)} toneMapped={false} /></mesh>
        </group>
      ) : null}
      {/* 4 役割 */}
      <Glow pts={long} q={longQ * (1 - unravel)} color="#7fd0ff" r={0.05} o={1 - unravel} seg={360} />
      {roleO(0) > 0.001 ? <Tower x={97.5} z={-6} t={t} o={roleO(0)} /> : null}
      {roleO(1) > 0.001 ? <Japan x={108} z={-6} t={t} o={roleO(1)} /> : null}
      {roleO(2) > 0.001 ? <Earth x={118.5} z={-6} t={t} o={roleO(2)} /> : null}
    </>
  );
};

// ---- 数式（KaTeX）----
const TeX: React.FC<{tex: string; x: number; y: number; size?: number; o: number; color?: string; anchor?: 'left' | 'center'}> = ({tex, x, y, size = 64, o, color = '#ffffff', anchor = 'center'}) => {
  const html = useMemo(() => katex.renderToString(tex, {throwOnError: false, displayMode: true}), [tex]);
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'center' ? '-50%' : '0'}, -50%)`, fontSize: size, color, opacity: o,
      textShadow: '0 0 18px rgba(127,208,255,0.55)', whiteSpace: 'nowrap'}}
      dangerouslySetInnerHTML={{__html: html}} />
  );
};

// ラベル（3D の点に付く文字）
const Tag: React.FC<{c: Cam; p: THREE.Vector3; text: string; o: number; size?: number; color?: string; dx?: number; dy?: number}> = ({c, p, text, o, size = 34, color = '#cfe3f5', dx = 0, dy = 0}) => {
  const [x, y, vis] = project(c, p);
  if (!vis || o <= 0.001) return null;
  return <div style={{position: 'absolute', left: x + dx, top: y + dy, transform: 'translate(-50%,-50%)', fontFamily: SANS, fontSize: size, color, opacity: o, whiteSpace: 'nowrap', letterSpacing: '0.04em'}}>{text}</div>;
};

// スピードメーター
const Meter: React.FC<{v: number; o: number}> = ({v, o}) => {
  if (o <= 0.001) return null;
  const ang = -120 + 240 * cl(v / 120);
  return (
    <svg width={360} height={300} style={{position: 'absolute', left: 150, top: 470, opacity: o}} viewBox="0 0 360 300">
      <circle cx={180} cy={170} r={140} fill="rgba(7,20,36,0.75)" stroke="#7fd0ff" strokeWidth={4} />
      {Array.from({length: 13}).map((_, i) => {
        const a = ((-120 + i * 20 - 90) * Math.PI) / 180;
        return (
          <g key={i}>
            <line x1={180 + Math.cos(a) * 112} y1={170 + Math.sin(a) * 112} x2={180 + Math.cos(a) * 130} y2={170 + Math.sin(a) * 130} stroke="#cfe3f5" strokeWidth={i % 2 ? 2 : 5} />
            {i % 2 === 0 ? <text x={180 + Math.cos(a) * 90} y={170 + Math.sin(a) * 90 + 10} fill="#cfe3f5" fontFamily={SANS} fontSize={24} textAnchor="middle">{i * 10}</text> : null}
          </g>
        );
      })}
      <g transform={`rotate(${ang} 180 170)`}>
        <line x1={180} y1={170} x2={180} y2={58} stroke="#ffb24a" strokeWidth={7} strokeLinecap="round" />
      </g>
      <circle cx={180} cy={170} r={12} fill="#ffb24a" />
      <text x={180} y={262} fill="#ffffff" fontFamily={SANS} fontSize={34} textAnchor="middle">{Math.round(v)} km/h</text>
    </svg>
  );
};

// 字幕：下に1行、白文字のみ（フチ・影なし）。22字を超える行は読点で区切って順に出す
const chunks = (text: string) => {
  const parts = text.split(/(?<=[、。])/);
  const out: string[] = [];
  let cur = '';
  for (const p of parts) {
    if ((cur + p).length > 22 && cur) { out.push(cur); cur = p; } else cur += p;
  }
  if (cur) out.push(cur);
  return out;
};
const Subs: React.FC<{lines: CalcLine[]; t: number}> = ({lines, t}) => {
  const l = lines.find((x) => t >= x.start - 0.05 && t <= x.end + 0.25);
  if (!l) return null;
  const cs = chunks(l.text);
  const tot = cs.reduce((a, b) => a + b.length, 0);
  let acc = l.start;
  let show = cs[cs.length - 1];
  for (const c of cs) {
    const d = ((l.end - l.start) * c.length) / tot;
    if (t < acc + d) { show = c; break; }
    acc += d;
  }
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 64, textAlign: 'center', fontFamily: SANS, fontSize: 58, color: '#fff', letterSpacing: '0.06em'}}>
      {show.replace(/。$/, '')}
    </div>
  );
};

export const CalcIntro: React.FC<CalcProps> = ({lines}) => {
  const {t, L} = useT(lines);
  const c = camAt(t, L);
  const fin = (id: string, a = 0.3, b = 0.4) => sm((t - L(id).start - a) / 0.5) * (1 - sm((t - L(id).end - b) / 0.5));
  const span = (a: string, b: string, d0 = 0.3, d1 = 0.4) => sm((t - L(a).start - d0) / 0.5) * (1 - sm((t - L(b).end - d1) / 0.5));
  const hq = sm((t - L('s1c').start - 1.0) / 3.6);
  const hVal = mix(0.3, 0.0015, hq) * 10;
  const nBars = t < L('s2c').start + 0.6 ? 5 : t < L('s2c').start + 1.6 ? 10 : t < L('s2c').start + 2.6 ? 20 : 40;
  const black = sm((t - L('s5').end + 0.2) / 1.2);
  const titleO = sm((t - 0.4) / 0.8) * (1 - sm((t - L('s0').end + 0.2) / 0.6));
  return (
    <AbsoluteFill style={{backgroundColor: '#050c16'}}>
      <ThreeCanvas width={W} height={H} gl={{antialias: true, preserveDrawingBuffer: true}}>
        <World lines={lines} />
      </ThreeCanvas>
      <AbsoluteFill>
        {/* 0：題 */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: 'V6Serif, serif', fontSize: 150, color: '#fff', opacity: titleO, letterSpacing: '0.12em', textShadow: '0 0 30px rgba(127,208,255,0.6)'}}>微分積分</div>
        <TeX tex={'\\frac{d}{dx}'} x={560} y={600} size={90} o={titleO * 0.9} />
        <TeX tex={'\\int'} x={1360} y={600} size={110} o={titleO * 0.9} />
        {/* 1：微分 */}
        <Tag c={c} p={V(P1.o.x + P1.w + 0.5, P1.o.y, P1.o.z)} text="時間 t" o={span('s1a', 's1b', 0.6)} />
        <Tag c={c} p={V(P1.o.x, P1.o.y + P1.h + 0.6, P1.o.z)} text="進んだ距離 x" o={span('s1a', 's1b', 0.6)} dx={120} />
        <TeX tex={'x = f(t)'} x={330} y={230} size={66} o={span('s1b', 's1b', 0.8)} />
        <TeX tex={`v=\\lim_{h\\to 0}\\frac{x(t+h)-x(t)}{h}`} x={420} y={170} size={56} o={fin('s1c', 0.4, 0.2)} />
        <div style={{position: 'absolute', left: 120, top: 280, fontFamily: SANS, fontSize: 44, color: '#ffb24a', opacity: fin('s1c', 1.0, 0.2)}}>h = {hVal.toFixed(hVal < 0.1 ? 3 : 2)}</div>
        <TeX tex={'v=\\frac{dx}{dt}'} x={330} y={240} size={84} o={fin('s1d', 0.2, 0.4)} />
        <Meter v={mix(0, 62, sm((t - L('s1d').start - 0.6) / 1.6))} o={fin('s1d', 0.4, 0.4)} />
        {/* 2：積分 */}
        <Tag c={c} p={V(P2.o.x + P2.w + 0.5, P2.o.y, P2.o.z)} text="時間 t" o={span('s2a', 's2c', 0.8)} />
        <Tag c={c} p={V(P2.o.x, P2.o.y + P2.h + 0.6, P2.o.z)} text="雨の強さ r" o={span('s2a', 's2c', 0.8)} dx={110} />
        <Tag c={c} p={V(34.7, 3.7, -1.2)} text="たまった水" o={span('s2b', 's2c', 0.4)} />
        <TeX tex={'\\sum_{i} r(t_i)\\,\\Delta t'} x={330} y={230} size={70} o={fin('s2b', 0.5, 0.0)} />
        <TeX tex={'\\int_{0}^{T} r(t)\\,dt'} x={330} y={230} size={78} o={fin('s2c', 0.4, 0.4)} />
        <div style={{position: 'absolute', left: 150, top: 340, fontFamily: SANS, fontSize: 44, color: '#ffd27a', opacity: span('s2b', 's2c', 0.5)}}>分ける数 {nBars}</div>
        {/* 3：表と裏 */}
        <TeX tex={'\\frac{d}{dt}\\int_{0}^{t} r(s)\\,ds = r(t)'} x={960} y={150} size={60} o={fin('s3', 0.3, 0.4)} />
        <Tag c={c} p={V(60.1, 4.7, -2)} text="積分" o={fin('s3', 0.6, 0.3)} color="#ffd27a" size={40} />
        <Tag c={c} p={V(60.1, 0.5, -2)} text="微分" o={fin('s3', 1.5, 0.3)} color="#7fd0ff" size={40} />
        {/* 4：役割 */}
        {([[0, 'm\\frac{d^{2}x}{dt^{2}} = F', '超高層ビルの揺れ', 400], [1, '\\frac{\\partial T}{\\partial t}', '天気', 960], [2, '\\frac{d^{2}\\mathbf{r}}{dt^{2}} = -\\frac{GM}{r^{3}}\\mathbf{r}', '人工衛星', 1530]] as [number, string, string, number][]).map(([k, tex, name, x]) => {
          const o = sm((t - L('s4b').start - 0.4 - k * 2.0) / 0.6) * (1 - sm((t - L('s5').start) / 1.2));
          if (o <= 0.001) return null;
          return (
            <div key={k} style={{position: 'absolute', left: x, top: 70, transform: 'translateX(-50%)', textAlign: 'center', opacity: o}}>
              <div style={{fontFamily: SANS, fontSize: 46, color: '#cfe3f5', marginBottom: 4, letterSpacing: '0.06em'}}>{name}</div>
              <div style={{fontSize: 54, color: '#fff', textShadow: '0 0 14px rgba(127,208,255,0.6)'}} dangerouslySetInnerHTML={{__html: katex.renderToString(tex, {throwOnError: false})}} />
            </div>
          );
        })}
        {/* 5：問い */}
        <div style={{position: 'absolute', inset: 0, backgroundColor: '#000', opacity: black}} />
        <Subs lines={lines} t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
