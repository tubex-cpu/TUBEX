// 恋と欲の化学 rikutsu-026「承認欲求の最終解答」（社長作の長尺台本 2026-12-18）冒頭約1分20秒の試作。
// 社長 2026-12-18「チャンネルの命運を左右する超大作」「大型テレビで視聴することを前提として、Netflixオリジナルやハリウッド映画にも
// 負けない圧倒的なクオリティ」「まずは冒頭1分から制作して」。
// 作り：1本の 3D の世界をカメラが渡り歩く。画面は 2.39:1 のシネスコ（上下の黒帯）で、字幕は下の黒帯の中に白で1行。
// 人はチャンネルの案内役と同じ「ガラスの頭の中で液体が渦を巻く2頭身」を 3D にした（主人公＝深紅と金、彼女＝薔薇色、
// 選ばれる男＝琥珀、その他大勢＝灰色）。顔は描かない。数字・文言は台本にあるものだけ。アプリ名・ロゴは描かない。
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {cl, ramp, out3, useFonts, Subs, Line, Sub} from '../rikutsu10/Kit10';
import {KEY19, KEY19B, win, Letterbox, FilmLook, t19win} from '../rikutsu19/Kit19';
import {T21} from '../rikutsu21/Kit21';
import {Telop3D, FX3} from '../rikutsu22/Telop3D';

export type Body26Props = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
const W = 1920, H = 1080;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const SERIF_C = '"Noto Serif CJK JP", serif', SANS_C = '"Noto Sans CJK JP", sans-serif';

// 液体の色（チャンネルのフラスコの液体）
export type Liq = {deep: string; mid: string; hi: string; glass: string; body: string};
export const LQ: Record<'hero' | 'her' | 'rival' | 'grey' | 'phone', Liq> = {
  hero: {deep: '#5e0a18', mid: '#e0283c', hi: '#ffb347', glass: '#ffe7c4', body: '#c4162e'},
  her: {deep: '#6a1838', mid: '#ff6f98', hi: '#ffd1de', glass: '#ffe9f0', body: '#e8557f'},
  rival: {deep: '#7a3a08', mid: '#ff9a2e', hi: '#ffe2a0', glass: '#fff1d6', body: '#e0811e'},
  grey: {deep: '#3a414f', mid: '#8a93a6', hi: '#c3cad8', glass: '#dde3ee', body: '#7f8797'},
  phone: {deep: '#06203a', mid: '#2f7fd0', hi: '#9fe0ff', glass: '#d6f2ff', body: '#2a5f95'},
};

// ---------------------------------------------------------------- 舞台
const O = {phone: V(0, 0, 0), voidS: V(100, 0, 0), crowd: V(200, 0, 0), trio: V(300, 0, 0), tabs: V(400, 0, 0), rules: V(500, 0, 0), folder: V(600, 0, 0), title: V(700, 0, 0)};
export type Cam = {pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll?: number};
export type Ctx = {t: number; S: (id: string) => number; E: (id: string) => number; kw: (id: string, w: string) => number; amp: (t: number) => number};
type Shot = {from: string; stage: keyof typeof O; cam: (c: Ctx, u: number, a: number, b: number) => Cam; html?: (c: Ctx, cam: Cam) => React.ReactNode; cut?: 'black' | 'flash' | 'whip'};

export const project = (c: Cam, p: THREE.Vector3): [number, number, number] => {
  const cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.1, 600);
  cam.position.copy(c.pos); cam.lookAt(c.look); cam.updateMatrixWorld();
  const v = p.clone().project(cam);
  return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H, v.z];
};
export const CamRig: React.FC<{c: Cam}> = ({c}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.copy(c.pos); camera.fov = c.fov; camera.near = 0.1; camera.far = 600;
  camera.up.set(Math.sin(c.roll ?? 0), Math.cos(c.roll ?? 0), 0);
  camera.lookAt(c.look); camera.updateProjectionMatrix();
  return null;
};
/** 舞台 o を基準に p0→p1 へ動くカメラ（e＝緩急）。手持ちの揺れを少しだけ足す */
export const mv = (o: THREE.Vector3, p0: [number, number, number], l0: [number, number, number], p1: [number, number, number], l1: [number, number, number], f0 = 35, f1?: number, shake = 0.012, ease = Easing.inOut(Easing.cubic)) => (c: Ctx, u: number): Cam => {
  const e = ease(cl(u));
  const sx = (Math.sin(c.t * 0.9) + Math.sin(c.t * 2.3) * 0.4) * shake, sy = (Math.sin(c.t * 1.3 + 1) + Math.sin(c.t * 2.9) * 0.3) * shake;
  return {pos: V(...p0).lerp(V(...p1), e).add(o).add(V(sx, sy, 0)), look: V(...l0).lerp(V(...l1), e).add(o), fov: mix(f0, f1 ?? f0, e)};
};

// ---------------------------------------------------------------- テクスチャ
const texCache = new Map<string, THREE.CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const hit = texCache.get(key);
  if (hit) return hit;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  texCache.set(key, tx);
  return tx;
};
export const dotTex = () => canvasTex('dot', 64, 64, (g) => {
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
});
/** 頭の中の液体：深紅と金が渦を巻く（球に巻く） */
export const liqTex = (q: Liq) => canvasTex('liq' + q.mid, 512, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, q.hi); gr.addColorStop(0.45, q.mid); gr.addColorStop(1, q.deep);
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = i % 3 === 0 ? q.hi : i % 3 === 1 ? q.deep : q.mid; g.globalAlpha = 0.35 + 0.4 * rnd(i);
    g.lineWidth = 6 + 22 * rnd(i + 9);
    g.beginPath();
    const y0 = 256 * rnd(i + 3);
    for (let x = 0; x <= 512; x += 16) g.lineTo(x, y0 + Math.sin(x / 512 * Math.PI * 4 + i) * 34 * rnd(i + 5));
    g.stroke();
  }
  g.globalAlpha = 1;
});
/** 文字の板（canvas） */
export type TextOpt = {size: number; font?: string; col?: string; grad?: [string, string]; weight?: number; glow?: string; pad?: number; spacing?: number; stroke?: string};
export const textTex = (s: string, o: TextOpt) => {
  const key = `t|${s}|${JSON.stringify(o)}`;
  const font = `${o.weight ?? 900} ${o.size}px ${o.font ?? SERIF_C}`;
  const cv0 = document.createElement('canvas').getContext('2d')!; cv0.font = font;
  const sp = o.spacing ?? 0;
  const tw = Math.ceil([...s].reduce((a, ch) => a + cv0.measureText(ch).width + sp, -sp));
  const pad = o.pad ?? Math.round(o.size * 0.5);
  const w = tw + pad * 2, h = Math.round(o.size * 1.5) + pad * 2;
  const tex = canvasTex(key, w, h, (g) => {
    g.font = font; g.textBaseline = 'middle';
    if (o.grad) { const gr = g.createLinearGradient(0, pad, 0, h - pad); gr.addColorStop(0, o.grad[0]); gr.addColorStop(1, o.grad[1]); g.fillStyle = gr; } else g.fillStyle = o.col ?? '#fff';
    if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = o.size * 0.35; }
    let x = pad;
    for (const ch of s) {
      if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = o.size * 0.06; g.strokeText(ch, x, h / 2); }
      g.fillText(ch, x, h / 2); x += g.measureText(ch).width + sp;
    }
  });
  return {tex, aspect: w / h, w, h};
};
/** 文字を 3D の板として置く（高さ hgt の世界単位） */
export const TextBoard: React.FC<{s: string; o: TextOpt; p: THREE.Vector3; hgt: number; op?: number; rot?: [number, number, number]; add?: boolean; sweep?: number; maxW?: number}> = ({s, o, p, hgt: h0, op = 1, rot = [0, 0, 0], add, sweep, maxW = 9}) => {
  const {tex, aspect} = useMemo(() => textTex(s, o), [s, JSON.stringify(o)]);
  // 横に長い文字は画面の外へはみ出さないよう、幅 maxW に収まるまで縮める（社長 2026-12-18「テロップが見切れているところは全て修正」）
  const hgt = Math.min(h0, maxW / aspect);
  if (op <= 0.005) return null;
  return (
    <group position={p} rotation={rot}>
      <mesh><planeGeometry args={[hgt * aspect, hgt]} /><meshBasicMaterial map={tex} transparent opacity={op} depthWrite={false} toneMapped={false} fog={false} blending={add ? THREE.AdditiveBlending : THREE.NormalBlending} /></mesh>
      {sweep !== undefined && sweep > 0 && sweep < 1 && (
        <mesh position={[(sweep - 0.5) * hgt * aspect * 1.3, 0, 0.01]} rotation={[0, 0, -0.35]}>
          <planeGeometry args={[hgt * 0.35, hgt * 2.2]} />
          <meshBasicMaterial color="#fff6e0" transparent opacity={0.22 * op * Math.sin(Math.PI * sweep)} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

// ---------------------------------------------------------------- 光
export const Halo: React.FC<{p: THREE.Vector3; col: string; r?: number; o?: number}> = ({p, col, r = 0.3, o = 1}) => {
  if (o <= 0.01) return null;
  const tx = dotTex();
  return (
    <sprite position={p} scale={[r * 8, r * 8, 1]}>
      <spriteMaterial map={tx} color={col} transparent opacity={0.55 * o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </sprite>
  );
};
/** 上から落ちる光の柱（ボリュームライトの見せかけ） */
export const Shaft: React.FC<{p: THREE.Vector3; h?: number; r?: number; col?: string; o?: number}> = ({p, h = 9, r = 2.2, col = '#ffd9a8', o = 1}) => {
  const tx = useMemo(() => canvasTex('shaft', 64, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  }), []);
  if (o <= 0.01) return null;
  return (
    <group position={p}>
      <mesh position={[0, -h / 2, 0]}><cylinderGeometry args={[r * 0.18, r, h, 48, 1, true]} /><meshBasicMaterial map={tx} color={col} transparent opacity={0.11 * o} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
      <mesh position={[0, -h + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r * 1.1, 48]} /><meshBasicMaterial map={dotTex()} color={col} transparent opacity={0.3 * o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
    </group>
  );
};
/** 空気中のちり（光の中で漂う） */
export const Dust: React.FC<{t: number; c: THREE.Vector3; n?: number; spread?: [number, number, number]; col?: string; size?: number; o?: number; seed?: number}> = ({t, c, n = 400, spread = [16, 8, 12], col = '#ffe3b8', size = 0.05, o = 1, seed = 1}) => {
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const pos = useMemo(() => new Float32Array(n * 3), [n]);
  for (let i = 0; i < n; i++) {
    const a = rnd(i * 3 + seed), b = rnd(i * 5 + seed + 1), d = rnd(i * 7 + seed + 2);
    pos[i * 3] = c.x + (a - 0.5) * spread[0] + Math.sin(t * 0.21 + i) * 0.25;
    pos[i * 3 + 1] = c.y + ((b + t * 0.012 * (0.5 + d)) % 1) * spread[1];
    pos[i * 3 + 2] = c.z + (d - 0.5) * spread[2] + Math.cos(t * 0.17 + i) * 0.25;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3));
  if (o <= 0.01) return null;
  return <points geometry={geo}><pointsMaterial map={dotTex()} color={col} size={size} transparent opacity={0.8 * o} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation toneMapped={false} /></points>;
};
/** 床：黒い艶のある床と、光だまり */
export const Floor: React.FC<{c: THREE.Vector3; r?: number; col?: string; pool?: number}> = ({c, r = 40, col = '#0a0b12', pool = 1}) => (
  <group position={c}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r, 64]} /><meshStandardMaterial color={col} roughness={0.32} metalness={0.55} /></mesh>
    {pool > 0 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[6, 48]} /><meshBasicMaterial map={dotTex()} color="#ffcf9a" transparent opacity={0.12 * pool} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
  </group>
);

// ---------------------------------------------------------------- 人：ガラスの頭の2頭身（3D）
export const Flasky3D: React.FC<{t: number; p: THREE.Vector3; q: Liq; rot?: number; s?: number; o?: number; glow?: number; walk?: number; talk?: number; droop?: number; ph?: number; lean?: number; phone?: number}> = ({t, p, q, rot = 0, s = 1, o = 1, glow = 0.4, walk = 0, talk = 0, droop = 0, ph = 0, lean = 0, phone = 0}) => {
  const lt = useMemo(() => liqTex(q), [q]);
  if (o <= 0.01) return null;
  const sw = Math.sin(t * 6 + ph) * 0.5 * walk;
  const bob = Math.abs(Math.cos(t * 6 + ph)) * 0.05 * walk + Math.sin(t * 1.7 + ph) * 0.015 + talk * 0.02;
  const swirl = t * 0.6 + ph;
  const hy = 1.42;
  return (
    <group position={[p.x, p.y + bob * s, p.z]} rotation={[0, rot, 0]} scale={s}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[0.5, 32]} /><meshBasicMaterial color="#000" transparent opacity={0.5 * o} depthWrite={false} /></mesh>
      <group rotation={[0.1 * droop + lean, 0, 0]}>
        {/* 脚 */}
        {[-1, 1].map((k) => (
          <group key={k} position={[0.12 * k, 0.55, 0]} rotation={[sw * k, 0, 0]}>
            <mesh position={[0, -0.26, 0]}><capsuleGeometry args={[0.075, 0.38, 6, 12]} /><meshStandardMaterial color={q.body} roughness={0.25} metalness={0.2} emissive={q.mid} emissiveIntensity={0.15 + glow * 0.4} transparent={o < 1} opacity={o} /></mesh>
          </group>
        ))}
        {/* 胴 */}
        <mesh position={[0, 0.78, 0]}><capsuleGeometry args={[0.2, 0.34, 8, 18]} /><meshStandardMaterial color={q.body} roughness={0.22} metalness={0.25} emissive={q.mid} emissiveIntensity={0.18 + glow * 0.45} transparent={o < 1} opacity={o} /></mesh>
        {/* 腕（スマホを持つと片腕が上がる） */}
        {[-1, 1].map((k) => (
          <group key={k} position={[0.25 * k, 0.95, 0]} rotation={[k > 0 ? -1.15 * phone - sw * 0.6 : sw * 0.6, 0, (0.18 + talk * 0.15 * Math.sin(t * 3 + k)) * k]}>
            <mesh position={[0, -0.2, 0]}><capsuleGeometry args={[0.06, 0.3, 6, 12]} /><meshStandardMaterial color={q.body} roughness={0.25} metalness={0.2} emissive={q.mid} emissiveIntensity={0.15 + glow * 0.4} transparent={o < 1} opacity={o} /></mesh>
            {k > 0 && phone > 0.01 && (
              <group position={[0, -0.4, 0.02]} rotation={[0.6, 0, 0]}>
                <mesh><boxGeometry args={[0.13, 0.24, 0.02]} /><meshStandardMaterial color="#0b0d14" roughness={0.3} /></mesh>
                <mesh position={[0, 0, 0.012]}><planeGeometry args={[0.115, 0.215]} /><meshBasicMaterial color="#bfe6ff" toneMapped={false} transparent opacity={phone * o} /></mesh>
              </group>
            )}
          </group>
        ))}
        {/* 頭：ガラスの球の中で液体が渦を巻く。外側の殻は艶のあるガラス */}
        <group position={[0, hy, 0]} rotation={[0.2 * droop, 0, 0]}>
          <mesh rotation={[0.3, swirl, 0.2]}><sphereGeometry args={[0.37, 48, 32]} /><meshStandardMaterial map={lt} emissiveMap={lt} emissive="#ffffff" emissiveIntensity={0.22 + Math.min(glow, 0.9) * 0.55} roughness={0.35} transparent={o < 1} opacity={o} /></mesh>
          <mesh><sphereGeometry args={[0.43, 48, 32]} /><meshStandardMaterial color={q.glass} roughness={0.04} metalness={0.1} transparent opacity={0.16 * o} depthWrite={false} /></mesh>
          {/* 泡 */}
          {Array.from({length: 5}, (_, i) => {
            const u = (t * (0.3 + i * 0.05) + i * 0.29) % 1;
            return <mesh key={i} position={[-0.15 + i * 0.07, -0.25 + u * 0.5, 0.18 + (i % 2) * 0.06]}><sphereGeometry args={[0.018 + (i % 3) * 0.006, 10, 8]} /><meshBasicMaterial color={q.hi} transparent opacity={Math.sin(Math.PI * u) * 0.8 * o} toneMapped={false} /></mesh>;
          })}
          <Halo p={V(0, 0, 0)} col={q.mid} r={0.2 + Math.min(glow, 0.7) * 0.12} o={Math.min(0.45, 0.2 + glow * 0.25) * o} />
        </group>
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- 群衆（InstancedMesh：数百人を1回で描く）
export const Crowd: React.FC<{t: number; c: THREE.Vector3; n?: number; rows?: number; gap?: number; q: Liq; burn?: number; o?: number; seed?: number; phone?: number; face?: number; dim?: number}> = ({t, c, n = 260, rows = 13, gap = 1.25, q, burn = 0, o = 1, seed = 3, phone = 1, face = 0, dim = 0}) => {
  const lt = useMemo(() => liqTex(q), [q]);
  const heads = useMemo(() => new THREE.InstancedMesh(new THREE.SphereGeometry(0.4, 24, 16), new THREE.MeshStandardMaterial({map: lt, color: new THREE.Color('#8c8c90'), emissiveMap: lt, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, roughness: 0.55}), n), [n, lt]);
  const bodies = useMemo(() => new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.2, 0.55, 6, 12), new THREE.MeshStandardMaterial({color: q.body, roughness: 0.3, metalness: 0.2, emissive: new THREE.Color(q.mid), emissiveIntensity: 0.1}), n), [n, q]);
  const screens = useMemo(() => new THREE.InstancedMesh(new THREE.PlaneGeometry(0.13, 0.22), new THREE.MeshBasicMaterial({color: '#cdeeff', toneMapped: false}), n), [n]);
  const m = new THREE.Matrix4(), qq = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1);
  const cols = Math.ceil(n / rows);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), k = i % cols;
    const x = c.x + (k - cols / 2) * gap + (r % 2) * gap * 0.5 + (rnd(i + seed) - 0.5) * 0.5;
    const z = c.z - r * gap + (rnd(i * 2 + seed) - 0.5) * 0.5;
    const ry = (rnd(i * 3 + seed) - 0.5) * 0.9 + face;
    const by = Math.sin(t * 1.4 + i) * 0.012;
    e.set(0, ry, 0); qq.setFromEuler(e);
    m.compose(V(x, c.y + 0.8 + by, z), qq, sc); bodies.setMatrixAt(i, m);
    e.set(0.35 + 0.1 * Math.sin(t * 0.5 + i), ry + t * 0.3, 0); qq.setFromEuler(e);
    m.compose(V(x, c.y + 1.52 + by, z), qq, sc); heads.setMatrixAt(i, m);
    // スマホ：顔の前、少し下
    e.set(-0.5, ry, 0); qq.setFromEuler(e);
    const fx = Math.sin(ry) * 0.34, fz = Math.cos(ry) * 0.34;
    m.compose(V(x + fx, c.y + 1.12 + by, z + fz), qq, sc.clone().multiplyScalar(phone > 0.05 ? 1 : 0.0001)); screens.setMatrixAt(i, m);
  }
  heads.instanceMatrix.needsUpdate = true; bodies.instanceMatrix.needsUpdate = true; screens.instanceMatrix.needsUpdate = true;
  const hm = heads.material as THREE.MeshStandardMaterial;
  hm.emissiveIntensity = (0.12 + 0.9 * burn) * (1 - dim); hm.transparent = o < 1; hm.opacity = o;
  (bodies.material as THREE.MeshStandardMaterial).opacity = o; (bodies.material as THREE.MeshStandardMaterial).transparent = o < 1;
  (screens.material as THREE.MeshBasicMaterial).color.set('#6f9fc0').multiplyScalar(0.25 + 0.35 * phone);
  if (o <= 0.01) return null;
  return (
    <group>
      <primitive object={bodies} />
      <primitive object={heads} />
      <primitive object={screens} />
    </group>
  );
};

// ---------------------------------------------------------------- スマホ（コールドオープン）
const NOTIFS = ['可愛い！', '素敵ですね！', 'いいね', 'タイプです', '笑顔が素敵ですね', '可愛い！', 'いいね', '素敵ですね！'];
export const notifTex = (s: string, i: number, heart = true) => canvasTex('nf' + s + i + (heart ? 'h' : 'm'), 640, 150, (g) => {
  g.fillStyle = 'rgba(22,26,38,0.92)';
  const r = 34; g.beginPath(); g.moveTo(r, 0); g.arcTo(640, 0, 640, 150, r); g.arcTo(640, 150, 0, 150, r); g.arcTo(0, 150, 0, 0, r); g.arcTo(0, 0, 640, 0, r); g.fill();
  g.fillStyle = heart ? '#ff5a7a' : '#06c755'; g.beginPath(); g.arc(78, 75, 38, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff'; g.font = `900 ${heart ? 46 : 30}px ${SANS_C}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(heart ? '♥' : 'LINE', 78, heart ? 78 : 77);
  const fs = s.length > 11 ? Math.floor(44 * 11 / s.length) : 44;
  g.textAlign = 'left'; g.font = `700 ${fs}px ${SANS_C}`; g.fillText(s, 140, 80);
});
export const Phone: React.FC<{t: number; p: THREE.Vector3; rot: number; glow: number; n: number; msgs?: string[]}> = ({t, p, rot, glow, n, msgs}) => {
  const L = msgs ?? NOTIFS;
  const scr = useMemo(() => canvasTex('scr', 360, 760, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, '#1b2a4a'); gr.addColorStop(1, '#3a1430');
    g.fillStyle = gr; g.fillRect(0, 0, 360, 760);
  }), []);
  return (
    <group position={p} rotation={[0.08, rot, 0.04]}>
      <mesh><boxGeometry args={[1.5, 3.1, 0.12]} /><meshStandardMaterial color="#0b0c10" roughness={0.18} metalness={0.8} /></mesh>
      <mesh position={[0, 0, 0.062]}><planeGeometry args={[1.38, 2.96]} /><meshBasicMaterial map={scr} toneMapped={false} /></mesh>
      {/* 画面の上を流れる通知（n 件） */}
      {Array.from({length: Math.min(n, 9)}, (_, i) => {
        const y = 1.15 - i * 0.3;
        return <mesh key={i} position={[0, y, 0.07]}><planeGeometry args={[1.28, 0.3]} /><meshBasicMaterial map={notifTex(L[(n - i) % L.length], (n - i) % 8, !msgs)} transparent toneMapped={false} /></mesh>;
      })}
      <Halo p={V(0, 0, 0.5)} col="#8fd0ff" r={0.9} o={glow} />
    </group>
  );
};
/** 画面から飛び出してくる通知とハート */
export const Burst: React.FC<{t: number; a: number; p: THREE.Vector3; rate: (x: number) => number; o?: number; msgs?: string[]}> = ({t, a, p, rate, o = 1, msgs}) => {
  const L = msgs ?? NOTIFS;
  const items = [];
  // 発射時刻の列（だんだん間隔が詰まる）
  let at = a, gap = 0.55, i = 0;
  while (at < t && i < 160) {
    const age = t - at;
    if (age < 2.4) {
      const dx = (rnd(i) - 0.5) * 9, dy = (rnd(i + 50) - 0.3) * 5, dz = 6 + rnd(i + 90) * 5;
      const u = out3(age / 2.4);
      items.push({i, x: p.x + dx * u, y: p.y + dy * u, z: p.z + dz * u, rot: (rnd(i + 7) - 0.5) * 0.8 * u, op: Math.min(1, age * 4) * (1 - ramp(age, 1.6, 2.4)), s: L[i % L.length]});
    }
    at += gap; gap = Math.max(0.05, gap * rate(at)); i++;
  }
  return (
    <>
      {items.map((x) => (
        <mesh key={x.i} position={[x.x, x.y, x.z]} rotation={[0, 0, x.rot]}>
          <planeGeometry args={[1.6, 0.375]} />
          <meshBasicMaterial map={notifTex(x.s, x.i % 8, !msgs)} transparent opacity={x.op * o} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 浮かぶ言葉の板（ガラスの札）
/** 台詞の札が長いときは2段に折る（社長 2026-12-18「テロップが見切れているところは全て修正して」）。読点の近くで切る */
export const PLAQUE_WRAP = 12;
const WRAP_FIX: Record<string, string> = {"外ではしっかりして見られるけど": "外ではしっかりして|見られるけど", "帰り道にひとりで反省会しちゃうタイプでしょ": "帰り道にひとりで|反省会しちゃうタイプでしょ", "10分喋らなくても気まずくない": "10分喋らなくても|気まずくない", "人から影響受けることって滅多にないんだけどな": "人から影響受けることって|滅多にないんだけどな", "あの距離感の絶妙さは〇〇さんだけ": "あの距離感の絶妙さは|〇〇さんだけ", "自分の芯に合うものを選ぶところが〇〇さんらしい": "自分の芯に合うものを|選ぶところが〇〇さんらしい", "こう動いたほうが絶対にいいよ": "こう動いたほうが|絶対にいいよ", "俺なんかただのおじさんだからさ": "俺なんか|ただのおじさんだからさ", "どうせ若い男のほうがいいんでしょ？": "どうせ若い男のほうが|いいんでしょ？", "本当に仕事できてすごいね！": "本当に仕事できて|すごいね！", "〇〇さんの選ぶものっていつも外れない": "〇〇さんの選ぶものって|いつも外れない", "その視点は俺には1ミリもなかったわ": "その視点は俺には|1ミリもなかったわ", "〇〇さんに聞いて正解だった": "〇〇さんに聞いて|正解だった", "また進展があったら聞いてくださいね": "また進展があったら|聞いてくださいね"};
export const wrapSay = (s: string): string[] => {
  if (WRAP_FIX[s]) return WRAP_FIX[s].split('|');
  const ch = [...s];
  if (ch.length <= PLAQUE_WRAP) return [s];
  const mid = ch.length / 2;
  let best = -1, bd = 1e9;
  // 折る場所の優先：句読点の後 → 助詞の後（次がひらがなの語尾でない所）。単語の途中では折らない
  const isHira = (c?: string) => !!c && c >= 'ぁ' && c <= 'ゖ';
  const score = (i: number) => {
    const a = ch[i - 1], b = ch[i];
    if ('、，,！？!?…'.includes(a)) return 0;
    if ('はがをにでともへや'.includes(a) && !isHira(ch[i - 2]) === false ? false : 'はがをにでともへや'.includes(a)) return isHira(b) && 'るたてだよねなすい'.includes(b) ? 9 : 1;
    return 9;
  };
  for (let i = 2; i < ch.length - 1; i++) { const sc = score(i); if (sc > 1) continue; const d = Math.abs(i - mid) + sc * 1.5; if (d < bd && Math.abs(i - mid) <= ch.length * 0.32) { bd = d; best = i; } }
  const cut = best > 0 ? best : Math.ceil(mid);
  return [ch.slice(0, cut).join(''), ch.slice(cut).join('')];
};
export const plaqueRows = (s: string) => wrapSay(s).length;
export const Plaque: React.FC<{s: string; p: THREE.Vector3; hgt?: number; o?: number; col?: string; rot?: [number, number, number]; glow?: string}> = ({s, p, hgt = 0.42, o = 1, col = '#fff5e6', rot = [0, 0, 0], glow = '#ff9a5a'}) => {
  const {tex, aspect, rows} = useMemo(() => {
    const L = wrapSay(s);
    if (L.length === 1) return {...textTex(s, {size: 96, font: SANS_C, col, glow, pad: 40}), rows: 1};
    const size = 96, pad = 40, lh = Math.round(size * 1.5);
    const font = `900 ${size}px ${SANS_C}`;
    const g0 = document.createElement('canvas').getContext('2d')!; g0.font = font;
    const tw = Math.ceil(Math.max(...L.map((l) => g0.measureText(l).width)));
    const w = tw + pad * 2, h = lh * L.length + pad * 2;
    const t2 = canvasTex(`p2|${s}|${col}|${glow}`, w, h, (g) => {
      g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = col;
      g.shadowColor = glow; g.shadowBlur = size * 0.35;
      L.forEach((l, i) => g.fillText(l, w / 2, pad + lh * (i + 0.5)));
    });
    return {tex: t2, aspect: w / h, rows: L.length};
  }, [s, col, glow]);
  if (o <= 0.01) return null;
  const hh = hgt * (rows === 1 ? 1 : (144 * rows + 80) / 224);
  const w = hh * aspect;
  return (
    <group position={p} rotation={rot}>
      <mesh><boxGeometry args={[w * 0.96, hh * 0.9, 0.03]} /><meshStandardMaterial color="#1a1420" roughness={0.08} metalness={0.3} transparent opacity={0.55 * o} /></mesh>
      <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, hh]} /><meshBasicMaterial map={tex} transparent opacity={o} depthWrite={false} toneMapped={false} /></mesh>
    </group>
  );
};

/** 割れて落ちる板：同じ文字のテクスチャを格子に切って、破片ごとに落とす */
export const Tablet: React.FC<{t: number; s: string; p: THREE.Vector3; hgt: number; rot?: number; rotAt: number; o?: number; seed?: number}> = ({t, s, p, hgt, rot = 0, rotAt, o = 1, seed = 0}) => {
  const {tex, aspect} = useMemo(() => textTex(s, {size: 110, font: SERIF_C, grad: ['#f8efe0', '#c9b79a'], pad: 60}), [s]);
  const stone = useMemo(() => canvasTex('stone', 256, 256, (g) => {
    g.fillStyle = '#2b2a2e'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${200 * rnd(i)},${190 * rnd(i)},${180 * rnd(i)},0.06)`; g.fillRect(256 * rnd(i + 1), 256 * rnd(i + 2), 2 + 6 * rnd(i + 3), 2); }
  }), []);
  const NX = 10, NY = 3;
  const w = hgt * aspect;
  const geos = useMemo(() => {
    const out: THREE.PlaneGeometry[] = [];
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const g = new THREE.PlaneGeometry(w / NX, hgt / NY);
      const uv = g.attributes.uv as THREE.BufferAttribute;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, (x + uv.getX(k)) / NX, (y + uv.getY(k)) / NY);
      out.push(g);
    }
    return out;
  }, [w, hgt]);
  if (o <= 0.01) return null;
  const rotT = t - rotAt; // 腐り始めてからの秒
  const decay = ramp(rotT, 0, 0.9);
  return (
    <group position={p} rotation={[0, rot, 0]}>
      {geos.map((g, i) => {
        const x = i % NX, y = Math.floor(i / NX);
        const delay = 0.25 + rnd(i + seed) * 0.6 + (NY - y) * 0.05;
        const fall = Math.max(0, rotT - delay);
        const px = (x + 0.5) * w / NX - w / 2 + (rnd(i * 3 + seed) - 0.5) * fall * 0.8;
        const py = (y + 0.5) * hgt / NY - hgt / 2 - 4.9 * fall * fall;
        const pz = (rnd(i * 5 + seed) - 0.3) * fall * 1.2;
        const op = o * (1 - ramp(fall, 0.6, 1.1));
        if (op <= 0.01) return null;
        return (
          <group key={i} position={[px, py, pz]} rotation={[fall * (rnd(i + 2) - 0.5) * 5, fall * (rnd(i + 3) - 0.5) * 5, fall * (rnd(i + 4) - 0.5) * 3]}>
            <mesh position={[0, 0, -0.06]}><boxGeometry args={[w / NX, hgt / NY, 0.1]} /><meshStandardMaterial map={stone} color={new THREE.Color('#ffffff').lerp(new THREE.Color('#5a6b3a'), decay * 0.6)} roughness={0.8} transparent opacity={op} /></mesh>
            <mesh geometry={g} position={[0, 0, 0.0]}><meshBasicMaterial map={tex} color={new THREE.Color('#ffffff').lerp(new THREE.Color('#8a9a6a'), decay)} transparent opacity={op} depthWrite={false} toneMapped={false} /></mesh>
          </group>
        );
      })}
    </group>
  );
};

/** ルールの書（文字が書き換わっていく） */
const RULES = ['恋愛のルール', '一、女性はとにかく褒めろ', '二、マメに連絡を取れ', '三、優しくすれば選ばれる', '四、可愛いと言い続けろ', '五、気遣いは多いほどいい'];
const GLYPHS = '承認欲求脳誤差修正固有席低燃費記憶観察危険選消費輪郭鏡映報酬予測現実同期外部感知器';
export const RuleBook: React.FC<{t: number; p: THREE.Vector3; scramble: number; o?: number}> = ({t, p, scramble, o = 1}) => {
  const step = Math.floor(t * 12);
  const tex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 900;
    const g = cv.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, '#efe3c8'); gr.addColorStop(1, '#d4c19c');
    g.fillStyle = gr; g.fillRect(0, 0, 1200, 900);
    g.strokeStyle = 'rgba(90,60,30,0.35)'; g.lineWidth = 6; g.strokeRect(40, 40, 1120, 820);
    RULES.forEach((line, li) => {
      const y = 140 + li * 125;
      g.font = li === 0 ? `900 80px ${SERIF_C}` : `700 62px ${SERIF_C}`;
      g.textBaseline = 'middle';
      let x = li === 0 ? 600 - g.measureText(line).width / 2 : 110;
      [...line].forEach((ch, ci) => {
        const flip = rnd(li * 40 + ci * 3) < scramble;
        const c2 = flip ? GLYPHS[(step + li * 7 + ci * 13) % GLYPHS.length] : ch;
        g.fillStyle = flip ? '#b0122a' : '#3a2412';
        g.fillText(c2, x, y);
        x += g.measureText(ch).width;
      });
      if (li > 0 && scramble > 0.15) {
        g.strokeStyle = `rgba(176,18,42,${Math.min(1, (scramble - 0.15) * 2)})`; g.lineWidth = 7;
        g.beginPath(); g.moveTo(100, y + 4); g.lineTo(100 + (1000) * Math.min(1, (scramble - 0.15) * 1.8 - li * 0.05), y + 4); g.stroke();
      }
    });
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    return tx;
  }, [step, Math.round(scramble * 40)]);
  if (o <= 0.01) return null;
  return (
    <group position={p}>
      <mesh rotation={[-0.15, 0, 0]}><boxGeometry args={[6.4, 4.8, 0.12]} /><meshStandardMaterial color="#3a2614" roughness={0.6} /></mesh>
      <mesh position={[0, 0, 0.07]} rotation={[-0.15, 0, 0]}><planeGeometry args={[6.2, 4.65]} /><meshStandardMaterial map={tex} roughness={0.85} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.18} transparent opacity={o} /></mesh>
    </group>
  );
};

/** 周回する3つの光（スマホ・SNS・AI） */
export const Orbiters: React.FC<{t: number; c: THREE.Vector3; o: number; speed: number}> = ({t, c, o, speed}) => {
  if (o <= 0.01) return null;
  const items: [string, string][] = [['スマホ', '#8fd0ff'], ['SNS', '#ff7aa0'], ['AI', '#9dffcf']];
  return (
    <>
      {items.map(([s, col], i) => {
        const a = t * speed + (i * Math.PI * 2) / 3;
        const p = V(c.x + Math.cos(a) * 5.2, c.y + Math.sin(a * 0.7) * 0.8, c.z + Math.sin(a) * 2.6);
        return (
          <group key={s}>
            <mesh position={p}><icosahedronGeometry args={[0.42, 2]} /><meshStandardMaterial color={col} emissive={col} emissiveIntensity={1.4} roughness={0.2} transparent opacity={o} toneMapped={false} /></mesh>
            <Halo p={p} col={col} r={0.6} o={o} />
            <TextBoard s={s} o={{size: 90, font: SANS_C, col: '#ffffff', glow: col}} p={p.clone().add(V(0, 0.85, 0))} hgt={0.55} op={o} />
          </group>
        );
      })}
      {/* 軌跡のリング */}
      <mesh position={c} rotation={[Math.PI / 2 - 0.08, 0, 0]} scale={[1, 0.5, 1]}><torusGeometry args={[5.2, 0.012, 8, 160]} /><meshBasicMaterial color="#ffd9a8" transparent opacity={0.35 * o} toneMapped={false} /></mesh>
    </>
  );
};

/** 「その他大勢」の引き出し（巨大な書類棚） */
export const Archive: React.FC<{t: number; c: THREE.Vector3; open: number; o?: number}> = ({c, open, o = 1}) => {
  if (o <= 0.01) return null;
  return (
    <group position={c}>
      {/* 奥へ続く棚 */}
      {Array.from({length: 7}, (_, r) => Array.from({length: 5}, (_, k) => (
        <mesh key={`${r}-${k}`} position={[(k - 2) * 4.4, 1.6 + r * 0 + (k % 2) * 0, -6 - r * 5]}><boxGeometry args={[4, 3.2, 3]} /><meshStandardMaterial color="#14161c" roughness={0.5} metalness={0.4} /></mesh>
      )))}
      {/* 手前の大きな引き出し */}
      <group position={[0, 0, -1.5 + open * 2.6]}>
        <mesh position={[0, 0.9, 0]}><boxGeometry args={[5.6, 1.8, 4.4]} /><meshStandardMaterial color="#1d2028" roughness={0.45} metalness={0.5} /></mesh>
        <mesh position={[0, 0.95, 2.21]}><planeGeometry args={[2.6, 0.7]} /><meshStandardMaterial color="#d9d3c3" roughness={0.9} /></mesh>
        <TextBoard s="その他大勢" o={{size: 110, font: SERIF_C, col: '#e9dfd0', weight: 900, pad: 20}} p={V(0, 0.95, 2.22)} hgt={0.55} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- 世界
const World: React.FC<{c: Ctx; cam: Cam; stage: keyof typeof O}> = ({c, cam, stage}) => {
  const {t, S, E, kw} = c;
  const o = O[stage];
  return (
    <>
      <CamRig c={cam} />
      <color attach="background" args={['#030308']} />
      <fog attach="fog" args={['#05060c', 14, 60]} />
      <ambientLight intensity={0.16} color="#8fa0c8" />
      {stage === 'phone' && (() => {
        const n = Math.floor(ramp(t, 0.6, 5.6) ** 1.6 * 60);
        return (
          <>
            <pointLight position={[0, 1, 4]} intensity={30} distance={14} color="#9fd0ff" />
            <spotLight position={[3, 6, 3]} angle={0.5} penumbra={1} intensity={40} color="#ffd2a0" />
            <Phone t={t} p={V(0, 0, 0)} rot={Math.sin(t * 0.4) * 0.25 - 0.15} glow={0.4 + 0.6 * ramp(t, 0.5, 5.5)} n={n} />
            <Burst t={t} a={1.2} p={V(0, 0.4, 0.3)} rate={(x) => (x < 3 ? 0.9 : 0.8)} />
            <Dust t={t} c={V(0, -4, -2)} n={300} spread={[14, 9, 10]} col="#9fd0ff" size={0.04} />
          </>
        );
      })()}
      {stage === 'voidS' && (() => {
        const a = S('o01');
        const rise = out3(ramp(t, a - 0.1, a + 1.2));
        const melt = ramp(t, S('o01b') - 0.1, S('o01b') + 1.6);
        return (
          <group position={o}>
            <spotLight position={[0, 9, 4]} angle={0.45} penumbra={1} intensity={60} color="#ffcfa0" />
            <Shaft p={V(0, 9, 0)} h={9} r={3.2} o={0.9} />
            <Floor c={V(0, 0, 0)} pool={1} />
            <TextBoard s="承認欲求" o={{size: 220, font: SERIF_C, grad: ['#ffe3a6', '#e0283c'], glow: '#ff7a3a', spacing: 30}} p={V(0, 2.6 + 0.3 * (1 - rise), 0)} hgt={2.2} op={rise * (1 - 0.6 * melt)} sweep={ramp(t, a + 0.2, a + 1.6)} />
            {/* 文字が溶けて粒になり、男の頭へ流れ込む */}
            <Dust t={t} c={V(0, 0.2, -1)} n={500} spread={[12, 6, 6]} col="#ffb070" size={0.06} o={0.6 + 0.4 * melt} />
            {melt > 0 && Array.from({length: 120}, (_, i) => {
              const u = cl((melt * 1.4 - rnd(i) * 0.4));
              const sx = (rnd(i + 3) - 0.5) * 7, sy = 2.6 + (rnd(i + 5) - 0.5) * 1.6;
              const p = V(mix(sx, 0, sm(u)), mix(sy, 1.95, sm(u)) + Math.sin(u * Math.PI) * 0.8, mix(0, 1.6, sm(u)));
              return <Halo key={i} p={p} col={i % 2 ? '#ffb347' : '#ff3b55'} r={0.05} o={u > 0 && u < 1 ? Math.sin(u * Math.PI) * 0.9 : 0} />;
            })}
            <Flasky3D t={t} p={V(0, 0, 1.6)} q={LQ.hero} s={1.05} o={ramp(t, S('o01b') - 0.2, S('o01b') + 0.6)} glow={0.3 + 1.2 * melt} rot={0} />
          </group>
        );
      })()}
      {stage === 'crowd' && (() => {
        const burn = ramp(t, kw('o02', '飢えきって'), kw('o02', '飢えきって') + 1.4);
        const focus = ramp(t, S('o03') - 0.2, S('o03') + 2.5);
        return (
          <group position={o}>
            <spotLight position={[0, 14, 6]} angle={0.6} penumbra={1} intensity={30} color="#a8c8ff" />
            <pointLight position={[0, 3, 4]} intensity={18 * focus} distance={10} color="#ffcf9a" />
            <Floor c={V(0, 0, 0)} r={80} pool={0} />
            <Crowd t={t} c={V(0, 0, 0)} n={330} rows={15} q={LQ.grey} burn={burn} seed={5} dim={focus * 0.6} />
            {/* 承認に飢える：群衆の上にゆらぐ橙の光 */}
            <Dust t={t} c={V(0, 1.4, -8)} n={700} spread={[34, 4, 20]} col="#ff8a3a" size={0.08} o={burn} seed={9} />
            <Shaft p={V(0, 12, 2.2)} h={12} r={1.6} col="#ffd9a8" o={focus} />
            <Flasky3D t={t} p={V(0, 0, 2.2)} q={LQ.hero} o={1} glow={0.2 + 0.6 * focus} rot={0.2} />
          </group>
        );
      })()}
      {stage === 'trio' && (() => {
        const a4 = S('o04'), a5 = S('o05'), a6 = S('o06');
        const praise = ['「可愛いね」', '「頑張ってるね」', '「可愛いね」', '「すごいね」'];
        const cut = kw('o04', '切り捨て');
        const fallHero = ramp(t, cut, cut + 1.2);
        const turn = ramp(t, kw('o05', '女性が'), kw('o05', '女性が') + 1.4);
        const dark = ramp(t, a6 - 0.3, a6 + 0.2);
        return (
          <group position={o}>
            <spotLight position={[-2.2, 8, 3]} angle={0.4} penumbra={1} intensity={(1 - turn * 0.8) * 45 * (1 - dark)} color="#ffd2a8" />
            <spotLight position={[3.2, 8, 2]} angle={0.4} penumbra={1} intensity={turn * 55 * (1 - dark)} color="#ffc070" />
            <spotLight position={[0, 9, -2]} angle={0.5} penumbra={1} intensity={30 * (1 - dark * 0.7)} color="#ffb6c8" />
            <Floor c={V(0, 0, 0)} pool={0.6} />
            <Shaft p={V(-2.4, 9, 0.5)} h={9} r={1.8} o={(1 - turn) * (1 - dark)} />
            <Shaft p={V(3.2, 9, 0)} h={9} r={1.8} col="#ffc070" o={turn * (1 - dark)} />
            <Dust t={t} c={V(0, 0, -1)} n={360} spread={[14, 7, 8]} o={1 - dark} />
            {/* 主人公：褒め言葉を送り続ける → 切り捨てられて灰色に沈む */}
            <Flasky3D t={t} p={V(-2.4, 0, 0.5)} q={fallHero > 0.5 ? LQ.grey : LQ.hero} o={1 - dark * 0.9} glow={0.5 * (1 - fallHero)} talk={win(t, a4, cut, 0.3)} droop={fallHero * 1.8} rot={0.9 - fallHero * 0.4} />
            {/* 彼女 */}
            <Flasky3D t={t} p={V(0.4, 0, -0.6)} q={LQ.her} s={0.94} o={1 - dark * 0.4} glow={0.25 + 0.9 * turn} rot={mix(-0.9, 0.9, sm(turn))} ph={1.3} />
            {/* 選ばれる男：何も言わない */}
            <Flasky3D t={t} p={V(3.2, 0, 0)} q={LQ.rival} o={ramp(t, a5 - 0.3, a5 + 1.0) * (1 - dark * 0.9)} glow={0.3 + 0.5 * turn} rot={-0.9} ph={2.1} />
            {/* 褒め言葉の札：主人公から彼女へ流れ、届く前に割れる */}
            {praise.map((s, i) => {
              const st = a4 + 0.6 + i * 1.2, u = ramp(t, st, st + 1.4);
              const broke = ramp(t, st + 1.4, st + 2.0);
              if (t < st || broke >= 1) return null;
              const p = V(mix(-2.2, -0.2, out3(u)) + broke * (i % 2 ? 0.3 : -0.3), 2.3 + i * 0.18 + Math.sin(u * 3) * 0.08 - broke * 1.5, mix(0.6, -0.1, u));
              return <Plaque key={i} s={s} p={p} hgt={0.36} o={(1 - broke) * ramp(t, st, st + 0.3)} rot={[0, 0.3, broke * (i % 2 ? 1 : -1)]} />;
            })}
            {/* 彼女の心の声 */}
            <TextBoard s="この人にだけは認められたい" o={{size: 80, font: SERIF_C, grad: ['#fff2e0', '#ffc070'], glow: '#ff9a3a'}} p={V(1.6, 2.95, -0.4)} hgt={0.42} op={ramp(t, kw('o05', 'この人'), kw('o05', 'この人') + 0.8) * (1 - dark)} sweep={ramp(t, kw('o05', 'この人'), kw('o05', 'この人') + 1.6)} />
          </group>
        );
      })()}
      {stage === 'tabs' && (() => {
        const rotAt = kw('o08', '腐って');
        const lines = ['女性はとにかく褒めろ', '駆け引きで不安にさせろ', 'そもそも承認欲求を捨てろ'];
        const keys = ['女性は', '駆け引き', 'そもそも'];
        return (
          <group position={o}>
            <spotLight position={[0, 10, 6]} angle={0.55} penumbra={1} intensity={55} color="#ffe0b8" />
            <pointLight position={[0, -1, 3]} intensity={10 * ramp(t, rotAt, rotAt + 1)} distance={10} color="#7fae4a" />
            <Floor c={V(0, -3.2, 0)} pool={1} />
            <Dust t={t} c={V(0, -3, -2)} n={400} spread={[16, 9, 8]} />
            {lines.map((s, i) => (
              <Tablet key={s} t={t} s={s} p={V((i - 1) * 0.4, 1.6 - i * 1.6, -i * 0.6)} hgt={1.15} rot={(i - 1) * -0.08} rotAt={rotAt + i * 0.18} o={ramp(t, kw('o08', keys[i]) - 0.2, kw('o08', keys[i]) + 0.4)} seed={i * 17} />
            ))}
          </group>
        );
      })()}
      {stage === 'rules' && (() => {
        const a = S('o09');
        const scr = ramp(t, kw('o09', '根底から'), E('o09') - 0.2);
        return (
          <group position={o}>
            <spotLight position={[0, 9, 7]} angle={0.5} penumbra={1} intensity={55} color="#ffe2b8" />
            <Floor c={V(0, -2.6, 0)} pool={0.5} />
            <RuleBook t={t} p={V(0, 0.4, 0)} scramble={scr} />
            <Orbiters t={t} c={V(0, 0.4, 0)} o={ramp(t, a - 0.2, a + 0.8)} speed={0.6 + 1.6 * ramp(t, kw('o09', '24時間'), E('o09'))} />
            <TextBoard s="24時間" o={{size: 120, font: SANS_C, col: '#9dffcf', glow: '#3aff9a'}} p={V(4.8, 3.2, 0.5)} hgt={0.6} op={win(t, kw('o09', '24時間'), kw('o09', '溶け込んだ'), 0.3)} />
            <Dust t={t} c={V(0, -2.6, -2)} n={420} spread={[18, 9, 10]} col="#cfe6ff" />
          </group>
        );
      })()}
      {stage === 'folder' && (() => {
        const a = S('o10');
        const walkIn = ramp(t, kw('o10', '静かに'), kw('o10', '押し込まれ') + 0.4);
        const shut = ramp(t, kw('o10', '押し込まれ') + 0.3, kw('o10', '押し込まれ') + 1.2);
        return (
          <group position={o}>
            <spotLight position={[0, 10, 8]} angle={0.5} penumbra={1} intensity={45} color="#cfd8ff" />
            <Floor c={V(0, 0, 0)} r={80} pool={0.3} />
            <Archive t={t} c={V(0, 0, 0)} open={1 - shut} />
            {/* 引き出しの中：同じ灰色の男が並ぶ */}
            <group position={[0, 1.8, -1.5 + (1 - shut) * 2.6]}>
              <Crowd t={t} c={V(0, 0, 1.4)} n={24} rows={4} gap={0.85} q={LQ.grey} seed={11} phone={0} />
            </group>
            {/* 主人公：灰色に変わりながら引き出しへ歩いていく */}
            <Flasky3D t={t} p={V(mix(3.2, 0.2, sm(walkIn)), mix(0, 1.8, ramp(walkIn, 0.75, 1)), mix(4.6, 1.7, sm(walkIn)) + (1 - shut) * 0)} q={walkIn > 0.55 ? LQ.grey : LQ.hero} glow={0.4 * (1 - walkIn)} walk={win(t, kw('o10', '静かに'), kw('o10', '押し込まれ'), 0.3)} rot={-Math.PI / 2 - 0.5} o={1 - ramp(shut, 0.2, 0.6)} />
            <Dust t={t} c={V(0, 0, 0)} n={300} spread={[16, 8, 12]} col="#c8d2ff" o={0.6} />
            <TextBoard s="褒めれば褒めるほど" o={{size: 110, font: SERIF_C, col: '#f0e8da', glow: '#ffb070'}} p={V(-3.2, 3.9, 1.0)} hgt={0.9} op={win(t, kw('o10', '褒めれば'), kw('o10', '気遣えば') + 0.4, 0.3) * ramp(t, a, a + 0.2)} />
            <TextBoard s="気遣えば気遣うほど" o={{size: 110, font: SERIF_C, col: '#f0e8da', glow: '#ffb070'}} p={V(3.2, 3.9, 1.0)} hgt={0.9} op={win(t, kw('o10', '気遣えば'), kw('o10', '女性の') + 0.6, 0.3)} />
          </group>
        );
      })()}
      {stage === 'title' && (() => {
        const a = S('title');
        return (
          <group position={o}>
            <pointLight position={[0, 0, 4]} intensity={20 * ramp(t, a, a + 1)} distance={14} color="#ff9a5a" />
            <Dust t={t} c={V(0, -4, -4)} n={900} spread={[26, 10, 14]} col="#ffb070" size={0.06} o={ramp(t, a, a + 1.5)} seed={21} />
            <Dust t={t} c={V(0, -4, -2)} n={300} spread={[18, 10, 6]} col="#ff3b55" size={0.09} o={ramp(t, a + 0.3, a + 2)} seed={33} />
          </group>
        );
      })()}
    </>
  );
};

// ---------------------------------------------------------------- 場面（ショット）の並び
const SHOTS: Shot[] = [
  {from: '#0', stage: 'phone', cam: (c, u) => mv(O.phone, [0.6, 0.2, 9.5], [0, 0.1, 0], [0.1, 0.1, 2.6], [0, 0.2, 0], 32, 40, 0.008, Easing.in(Easing.cubic))(c, u)},
  {from: 'o01', stage: 'voidS', cam: mv(O.voidS, [0, 2.4, 13], [0, 2.4, 0], [0, 2.3, 10.5], [0, 2.3, 0], 34, 32, 0.006), cut: 'black'},
  {from: 'o01b', stage: 'voidS', cam: mv(O.voidS, [2.8, 1.7, 7.5], [0, 1.6, 1.2], [1.4, 1.9, 5.6], [0, 1.8, 1.4], 32, 30)},
  {from: 'o02', stage: 'crowd', cam: mv(O.crowd, [-9, 9, 16], [0, 0.5, -4], [7, 6.5, 13], [0, 0.8, -3], 40, 36), cut: 'whip'},
  {from: 'o03', stage: 'crowd', cam: mv(O.crowd, [0, 2.4, 9.5], [0, 1.5, 2.2], [0, 1.8, 5.4], [0, 1.4, 2.2], 34, 30)},
  {from: 'o04', stage: 'trio', cam: mv(O.trio, [-6.2, 2.2, 6.8], [-1.0, 1.7, 0], [-4.6, 2.0, 5.6], [-0.8, 1.8, 0], 34, 32)},
  {from: 'o05', stage: 'trio', cam: mv(O.trio, [6.4, 2.3, 7.2], [1.2, 1.7, -0.2], [4.6, 2.1, 6.0], [1.4, 1.9, -0.3], 34, 31), cut: 'whip'},
  {from: 'o06', stage: 'trio', cam: mv(O.trio, [0.2, 1.7, 3.6], [0.4, 1.4, -0.6], [0.3, 1.6, 3.2], [0.4, 1.4, -0.6], 30, 29, 0.004), cut: 'black'},
  {from: 'o08', stage: 'tabs', cam: mv(O.tabs, [0, 0.4, 10], [0, 0.1, 0], [0.4, -0.4, 8.2], [0, -0.3, 0], 38, 36), cut: 'black'},
  {from: 'o09', stage: 'rules', cam: mv(O.rules, [-6, 3.2, 11], [0, 0.4, 0], [5, 2.4, 10], [0, 0.5, 0], 38, 34), cut: 'whip'},
  {from: 'o10', stage: 'folder', cam: mv(O.folder, [8.5, 4.2, 12], [0.5, 1.5, 0], [3.5, 5.8, 15.5], [0, 1.4, -2], 36, 40)},
  {from: 'title', stage: 'title', cam: mv(O.title, [0, 0, 10], [0, 0, 0], [0, 0, 8.8], [0, 0, 0], 40, 40, 0.003), cut: 'black'},
];

// ---------------------------------------------------------------- 強調テロップ（3D演出・1分に2つ）
const TELS = (c: Ctx): {x: T21; fx: FX3}[] => [
  {x: {a: c.kw('o04', 'いい人止まり') - 0.1, b: c.E('o04') + 0.5, rows: [[['いい人止まり', true]]], fx: 'cine', size: 150, text: 'いい人止まり'}, fx: 'glass'},
  {x: {a: c.kw('o08', 'もう完全に') - 0.1, b: c.E('o08') + 0.45, rows: [[['常識は', false]], [['完全に腐っている', true]]], fx: 'cine', size: 116, text: 'もう完全に腐っているからです'}, fx: 'flip'},
];

// ---------------------------------------------------------------- タイトル（HTML：映画の題字）
export const TitleCard: React.FC<{t: number; a: number; b: number; main?: string; sub?: string}> = ({t, a, b, main, sub}) => {
  const mainSz = main ? Math.min(150, Math.floor(1560 / main.length) - 20) : 150;
  const subSz = sub ? Math.min(40, Math.floor(1500 / sub.length)) : 40;
  const u = t - a;
  if (u < -0.1) return null;
  const o = ramp(u, 0, 0.5) * (1 - ramp(t, b - 1.4, b - 0.2));
  const sweep = ramp(u, 0.5, 2.6);
  const track = mix(46, 18, out3(ramp(u, 0, 3.5)));
  const sc = mix(1.08, 1.0, out3(ramp(u, 0, 4)));
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${sc})`, textAlign: 'center'}}>
        <div style={{fontFamily: SANS_C, fontWeight: 700, fontSize: 30, letterSpacing: 18, color: 'rgba(255,226,190,0.75)', opacity: ramp(u, 0.6, 1.4), marginBottom: 26}}>恋と欲の化学</div>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <div style={{fontFamily: SERIF_C, fontWeight: 900, fontSize: mainSz, letterSpacing: main ? Math.min(track, 20) : track, lineHeight: 1.1, whiteSpace: 'nowrap',
            background: 'linear-gradient(180deg, #fff3d6 0%, #ffc06a 38%, #e0283c 78%, #6a0a1a 100%)', WebkitBackgroundClip: 'text', color: 'transparent',
            filter: 'drop-shadow(0 0 28px rgba(255,90,40,0.45)) drop-shadow(0 6px 14px rgba(0,0,0,0.8))'}}>{main ?? '承認欲求の最終解答'}</div>
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${sweep * 140 - 40}%, rgba(255,250,235,0.55) ${sweep * 140 - 25}%, rgba(255,255,255,0) ${sweep * 140 - 10}%)`,
            WebkitMaskImage: 'linear-gradient(#000,#000)', mixBlendMode: 'overlay', pointerEvents: 'none'}} />
        </div>
        <div style={{width: mix(0, 980, out3(ramp(u, 0.8, 2.2))), height: 2, margin: '30px auto 26px', background: 'linear-gradient(90deg, rgba(255,180,90,0), rgba(255,200,120,0.9), rgba(255,180,90,0))'}} />
        <div style={{fontFamily: SERIF_C, fontWeight: 700, fontSize: subSz, letterSpacing: 6, color: '#efe4d2', opacity: ramp(u, 1.4, 2.4), whiteSpace: 'nowrap'}}>
          {sub ? sub : <>AI時代の恋愛で<span style={{color: KEY19B}}>「選ばれる男」</span>と<span style={{color: '#9aa3b8'}}>「消費される男」</span>を分ける脳の設計図</>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ======================================================================
const Body: React.FC<Body26Props> = ({lines, subs, duration, amp}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => { const l = lines.find((x) => x.id === id); if (!l) throw new Error(`line ${id} not found`); return l; };
  const S = (id: string) => (id === '#0' ? 0 : L(id).start), E = (id: string) => L(id).end;
  const kw = (id: string, w: string) => { const l = L(id), j = l.text.indexOf(w); if (j < 0) throw new Error(`${id}: ${w}`); return l.start + ((l.end - l.start) * j) / l.text.length; };
  const ampF = (tt: number) => { const i = Math.floor((tt - amp.start) * amp.fps); return i < 0 || i >= amp.v.length ? 0 : amp.v[i]; };
  const c: Ctx = {t, S, E, kw, amp: ampF};
  const starts = SHOTS.map((s, i) => (i === 0 ? 0 : S(s.from) - 0.3));
  let k = 0;
  while (k + 1 < SHOTS.length && t >= starts[k + 1]) k++;
  const a = starts[k], b = k + 1 < SHOTS.length ? starts[k + 1] : duration;
  const sh = SHOTS[k];
  const cam = sh.cam(c, (t - a) / Math.max(0.1, b - a), a, b);
  // カット：black＝短い暗転、whip＝横に流れるぼかし、flash＝白
  const nextCut = k + 1 < SHOTS.length ? SHOTS[k + 1].cut : undefined;
  const dIn = t - a, dOut = b - t;
  const black = Math.max(sh.cut === 'black' ? 1 - ramp(dIn, 0.05, 0.45) : 0, nextCut === 'black' ? 1 - ramp(dOut, 0, 0.25) : 0);
  const whip = Math.max(sh.cut === 'whip' ? 1 - ramp(dIn, 0, 0.35) : 0, nextCut === 'whip' ? 1 - ramp(dOut, 0, 0.25) : 0);
  // コールドオープンの最後：画面に吸い込まれて白く飛ぶ
  const white = k === 0 ? ramp(t, starts[1] - 0.7, starts[1] - 0.05) : 0;
  const TEL = TELS(c);
  const telOn = Math.max(0, ...TEL.map((x) => win(t, x.x.a - 0.15, x.x.b + 0.1, 0.3)));
  const tA = S('title');
  const fade = (1 - ramp(t, 0, 0.6)) + ramp(t, duration - 1.2, duration);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: 1 - 0.72 * telOn, filter: `${telOn > 0.01 ? `blur(${7 * telOn}px) ` : ''}${whip > 0.01 ? `blur(${18 * whip}px)` : ''}` || undefined,
        transform: whip > 0.01 ? `translateX(${(dIn < dOut ? 1 : -1) * 90 * whip}px) scale(${1 + 0.04 * whip})` : undefined}}>
        <ThreeCanvas width={W} height={H} gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15}}>
          <World c={c} cam={cam} stage={sh.stage} />
        </ThreeCanvas>
        <AbsoluteFill>{sh.html?.(c, cam)}</AbsoluteFill>
      </AbsoluteFill>
      {/* 光のにじみ（ブルームの見せかけ）：明るい所を少しだけ広げる */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 45% at 50% 48%, rgba(255,170,110,0.06), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <FilmLook f={f} warm={0.4} grain={0.06} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,0,0,0.7), rgba(0,0,0,0.3))', opacity: telOn}} />
      {TEL.map((x, i) => <Telop3D key={i} t={t} x={x.x} fx={x.fx} />)}
      <TitleCard t={t} a={tA} b={duration} />
      <AbsoluteFill style={{background: '#fff', opacity: white * 0.95}} />
      <AbsoluteFill style={{background: '#000', opacity: Math.min(1, black + fade)}} />
      <Letterbox k={1} />
      <AbsoluteFill style={{transform: 'translateY(16px)'}}><Subs t={t} subs={subs} telops={[]} quoteColor={KEY19B} /></AbsoluteFill>
    </AbsoluteFill>
  );
};
export const Rikutsu26O: React.FC<Body26Props> = (p) => {
  useFonts();
  return <Body {...p} />;
};
