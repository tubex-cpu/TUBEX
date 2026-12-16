// 恋と欲の化学 rikutsu-022 冒頭約3分（パートA＝冒頭＋タイトル、パートB＝第1章）の 3D 試作。
// 社長 2026-12-16「映像を3Dに、他にもあなたの今の最高の力でグレードアップした版で冒頭3分を見てみたい」。
// 1つの 3D の世界（夜の街・助言カードのトンネル・巨大なスマホ・研究室・3本の光の柱・暗闇のスポット）をカメラが飛び回る。
// 場面の切り替えはカット＋短い暗転、場面の中はドリー・クレーン・回り込みでカメラを止めない。
// 人は顔のない3Dの人形（男＝金、女＝桃色）。字幕・強調テロップ・文字は HTML で 3D の上に重ねる（字幕の帯 y≒950〜1010 に絵と文字を置かない）。
// 数字は台本にあるものだけ。アプリ名・ロゴは描かない。
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {HIDE3} from './hide3';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, useFonts, Subs, Line, Sub} from '../rikutsu10/Kit10';
import {AMBER, TEAL, KEY19, KEY19B, SILVER, win, Letterbox, FilmLook, t19win, FX19} from '../rikutsu19/Kit19';
import {Txt, Bub, StudyTag} from '../rikutsu19/Scenes19';
import {Stamp, Telop21, T21} from '../rikutsu21/Kit21';
import {Notif, Checks, PINK22, GOOD22} from './Kit22';

export type Body3Props = {duration: number; lines: Line[]; subs: Sub[]; amp: {start: number; fps: number; v: number[]}};
const W = 1920, H = 1080;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const GOLD = '#ffd89a', MANC = '#e9dcc6', WOMC = '#f4b8c4', GREY = '#7d8496';

// ---------------------------------------------------------------- 舞台の位置
const ST = {street: V(0, 0, 0), cards: V(80, 0, 0), phone: V(160, 0, 0), lab: V(240, 0, 0), pillars: V(320, 0, 0), voidS: V(400, 0, 0)};

type Ctx3 = {t: number; S: (id: string) => number; E: (id: string) => number; kw: (id: string, w: string) => number; kp: (id: string, w: string) => number};
type Cam = {pos: THREE.Vector3; look: THREE.Vector3; fov: number};
type Shot = {from: string; cam: (c: Ctx3, u: number) => Cam; html?: (c: Ctx3, cam: Cam) => React.ReactNode; dim?: number};
type Cfg = {shots: Shot[]; tel: (c: Ctx3) => T21[]; world: (c: Ctx3) => WorldState; end?: boolean};

const project = (c: Cam, p: THREE.Vector3): [number, number] => {
  const cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.1, 500);
  cam.position.copy(c.pos);
  cam.lookAt(c.look);
  cam.updateMatrixWorld();
  const v = p.clone().project(cam);
  return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H];
};
const CamRig: React.FC<{c: Cam}> = ({c}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.copy(c.pos);
  camera.fov = c.fov;
  camera.near = 0.1;
  camera.far = 500;
  camera.lookAt(c.look);
  camera.updateProjectionMatrix();
  return null;
};
/** 舞台 o を基準に、p0→p1 へ動くカメラ */
const mv = (o: THREE.Vector3, p0: [number, number, number], l0: [number, number, number], p1: [number, number, number], l1: [number, number, number], f0 = 38, f1?: number) => (_c: Ctx3, u: number): Cam => {
  const e = Easing.inOut(Easing.cubic)(cl(u));
  return {pos: V(...p0).lerp(V(...p1), e).add(o), look: V(...l0).lerp(V(...l1), e).add(o), fov: mix(f0, f1 ?? f0, e)};
};

// ---------------------------------------------------------------- 世界の状態（場面ごとに変わる値）
export type WorldState = {
  man: {x: number; z: number; rot: number; walk: number; col: string; glow: number; o: number; droop: number};
  woman: {x: number; z: number; rot: number; walk: number; glow: number; o: number};
  hearts: number; ring: number; orbit: number; lamp: number; warm: number;
  cards: number; phoneMsgs: {text: string; me: boolean; at: number}[]; phoneDim: number; notif: number;
  flask: number; bars: [number, number, number, number]; barsO: number; pairO: number; tests: number; pillars: number; spot: number; dust: number;
};
const W0: WorldState = {
  man: {x: 2.2, z: 0, rot: -0.6, walk: 0, col: MANC, glow: 0, o: 1, droop: 0},
  woman: {x: -2.2, z: 0, rot: 0.6, walk: 0, glow: 0, o: 1},
  hearts: 0, ring: 0, orbit: 0, lamp: 1, warm: 0.5,
  cards: 0, phoneMsgs: [], phoneDim: 0, notif: 0,
  flask: 0.5, bars: [0.4, 0.55, 0.4, 0.4], barsO: 0, pairO: 0, tests: 0, pillars: 0, spot: 0, dust: 1,
};

// ---------------------------------------------------------------- 3D の部品
const mat = (col: string, o = 1, glow = 0, rough = 0.42) => <meshStandardMaterial color={col} roughness={rough} metalness={0.08} emissive={col} emissiveIntensity={0.08 + glow} transparent={o < 1} opacity={o} />;

/** 顔のない人形。walk＝歩きの強さ、droop＝うなだれ */
const Doll: React.FC<{t: number; p: THREE.Vector3; col: string; female?: boolean; walk?: number; rot?: number; o?: number; glow?: number; droop?: number; ph?: number}> = ({t, p, col, female, walk = 0, rot = 0, o = 1, glow = 0, droop = 0, ph = 0}) => {
  if (o <= 0.01) return null;
  const s = Math.sin(t * 6.2 + ph) * 0.55 * walk;
  const bob = Math.abs(Math.cos(t * 6.2 + ph)) * 0.05 * walk + Math.sin(t * 1.6 + ph) * 0.012;
  const breathe = 1 + Math.sin(t * 1.9 + ph) * 0.012;
  return (
    <group position={[p.x, p.y + bob, p.z]} rotation={[0, rot, 0]}>
      {/* 接地の影 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01 - bob, 0]}><circleGeometry args={[0.55, 32]} /><meshBasicMaterial color="#000" transparent opacity={0.45 * o} depthWrite={false} /></mesh>
      {/* 脚 */}
      {[-1, 1].map((k) => (
        <group key={k} position={[0.13 * k, 0.92, 0]} rotation={[s * k, 0, 0]}>
          <mesh position={[0, -0.44, 0]}><capsuleGeometry args={[0.09, 0.72, 6, 12]} />{mat(col, o, glow)}</mesh>
        </group>
      ))}
      {/* 胴 */}
      <group position={[0, 1.35, 0]} rotation={[0.12 * droop, 0, 0]} scale={[1, breathe, 1]}>
        {female
          ? <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.17, 0.42, 0.95, 24]} />{mat(col, o, glow)}</mesh>
          : <mesh><capsuleGeometry args={[0.26, 0.55, 8, 16]} />{mat(col, o, glow)}</mesh>}
        {/* 腕 */}
        {[-1, 1].map((k) => (
          <group key={k} position={[(female ? 0.22 : 0.33) * k, 0.3, 0]} rotation={[-s * k * 0.8, 0, 0.12 * k]}>
            <mesh position={[0, -0.32, 0]}><capsuleGeometry args={[0.07, 0.55, 6, 12]} />{mat(col, o, glow)}</mesh>
          </group>
        ))}
        {/* 頭（顔は描かない） */}
        <group position={[0, female ? 0.6 : 0.68, 0.02]} rotation={[0.35 * droop, 0, 0]}>
          <mesh><sphereGeometry args={[0.23, 32, 24]} />{mat(col, o, glow)}</mesh>
          {female && <mesh position={[0, 0.02, -0.06]}><sphereGeometry args={[0.25, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.62]} />{mat('#5a3a44', o, glow * 0.3)}</mesh>}
        </group>
      </group>
    </group>
  );
};

const heartShape = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, -0.3); s.bezierCurveTo(-0.6, 0.1, -0.35, 0.55, 0, 0.3); s.bezierCurveTo(0.35, 0.55, 0.6, 0.1, 0, -0.3);
  return s;
})();
const Heart: React.FC<{p: THREE.Vector3; s?: number; o?: number; rot?: number}> = ({p, s = 1, o = 1, rot = 0}) => {
  const g = useMemo(() => new THREE.ExtrudeGeometry(heartShape, {depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3}), []);
  if (o <= 0.01) return null;
  return (
    <group position={p} scale={s} rotation={[0, rot, 0]}>
      <mesh geometry={g}><meshStandardMaterial color={PINK22} emissive={PINK22} emissiveIntensity={0.9} transparent opacity={o} toneMapped={false} /></mesh>
      <mesh><sphereGeometry args={[0.6, 16, 12]} /><meshBasicMaterial color={PINK22} transparent opacity={0.08 * o} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
  );
};

/** 光の玉（光源のにじみ） */
const GlowBall: React.FC<{p: THREE.Vector3; col: string; r?: number; o?: number}> = ({p, col, r = 0.2, o = 1}) => (
  <group position={p}>
    <mesh><sphereGeometry args={[r, 16, 12]} /><meshBasicMaterial color={col} transparent opacity={o} toneMapped={false} /></mesh>
    <mesh><sphereGeometry args={[r * 4, 16, 12]} /><meshBasicMaterial color={col} transparent opacity={0.1 * o} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <mesh><sphereGeometry args={[r * 9, 16, 12]} /><meshBasicMaterial color={col} transparent opacity={0.035 * o} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
  </group>
);

const useCanvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, deps: React.DependencyList) => useMemo(() => {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const g = cv.getContext('2d')!;
  draw(g);
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 4;
  return tx;
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, deps);

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---- 夜の街 ----
const Street: React.FC<{t: number; w: WorldState}> = ({t, w}) => {
  const winTex = useCanvasTex(256, 512, (g) => {
    g.fillStyle = '#0a0c14'; g.fillRect(0, 0, 256, 512);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) {
      const r = rnd(x * 31 + y * 7);
      g.fillStyle = r > 0.62 ? (r > 0.85 ? '#ffd9a0' : '#ffb870') : r > 0.5 ? '#5b6a90' : '#141826';
      g.fillRect(14 + x * 40, 12 + y * 31, 26, 18);
    }
  }, []);
  const blds = useMemo(() => Array.from({length: 34}, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const row = Math.floor(i / 2);
    return {x: (row - 8) * 4.2 + rnd(i) * 1.5, z: -7 - rnd(i + 9) * 9 - (side > 0 ? 6 : 0), w: 2.6 + rnd(i + 3) * 2, h: 5 + rnd(i + 5) * 14, d: 2.5 + rnd(i + 7) * 2};
  }), []);
  const lamps = [-6, 0.5, 7];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]}><planeGeometry args={[120, 60]} /><meshStandardMaterial color="#0b0d15" roughness={0.28} metalness={0.75} /></mesh>
      {/* 歩道の線 */}
      {Array.from({length: 18}, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-34 + i * 4, 0.005, 3.2]}><planeGeometry args={[1.8, 0.08]} /><meshBasicMaterial color="#3a3f52" /></mesh>)}
      {blds.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color="#10131d" roughness={0.8} emissive="#ffffff" emissiveMap={winTex} emissiveIntensity={0.55 * w.lamp + 0.15} />
        </mesh>
      ))}
      {lamps.map((x, i) => {
        const fl = w.lamp * (i === 1 ? 1 : 0.85) * (0.96 + 0.04 * Math.sin(t * 13 + i));
        return (
          <group key={i} position={[x, 0, -1.6]}>
            <mesh position={[0, 2.1, 0]}><cylinderGeometry args={[0.05, 0.07, 4.2, 10]} /><meshStandardMaterial color="#2a2e3a" metalness={0.6} roughness={0.4} /></mesh>
            <GlowBall p={V(0, 4.25, 0)} col={GOLD} r={0.16} o={fl} />
            <pointLight position={[0, 4.1, 0]} color={GOLD} intensity={26 * fl} distance={13} decay={2} />
          </group>
        );
      })}
      <Doll t={t} p={V(w.man.x, 0, w.man.z)} col={w.man.col} walk={w.man.walk} rot={w.man.rot} o={w.man.o} glow={w.man.glow} droop={w.man.droop} />
      <Doll t={t} p={V(w.woman.x, 0, w.woman.z)} col={WOMC} female walk={w.woman.walk} rot={w.woman.rot} o={w.woman.o} glow={w.woman.glow} ph={1.3} />
      {/* 女性の頭の上の問いの輪 */}
      {w.ring > 0.01 && (
        <mesh position={[w.woman.x, 2.55, w.woman.z]} rotation={[Math.PI / 2 - 0.25, 0, t * 0.8]}>
          <torusGeometry args={[0.55, 0.025, 8, 64]} /><meshBasicMaterial color={PINK22} transparent opacity={w.ring} toneMapped={false} />
        </mesh>
      )}
      {/* 女性の頭のまわりを回る光（頭から離れない） */}
      {w.orbit > 0.01 && Array.from({length: 7}, (_, i) => { const a = t * 1.6 + (i / 7) * Math.PI * 2; return <GlowBall key={i} p={V(w.woman.x + Math.cos(a) * 0.75, 2.1 + Math.sin(a * 2) * 0.12, w.woman.z + Math.sin(a) * 0.75)} col={GOLD} r={0.045} o={w.orbit} />; })}
      {/* ハート */}
      {w.hearts > 0.01 && Array.from({length: 8}, (_, i) => {
        const q = ((t * 0.18 + i / 8) % 1);
        return <Heart key={i} p={V(mix(-5, w.man.x - 0.3, q), 1.6 + Math.sin(t * 2 + i) * 0.35 + i * 0.08, -0.6 + Math.sin(i * 2.1) * 0.8)} s={0.55 + 0.2 * Math.sin(i)} rot={t + i} o={w.hearts * Math.sin(q * Math.PI)} />;
      })}
    </group>
  );
};

// ---- 助言カードのトンネル ----
const CARD_TEXTS = ['追うのをやめろ', '距離を置けば女は追ってくる', '引けば追われる', '連絡を減らせ', '追うと逃げる', '押してダメなら引け', '既読スルーで焦らせ', '余裕を見せろ', '返信は遅らせろ', '駆け引きが大事', '追われる男になれ', '冷たくしろ'];
const Card: React.FC<{text: string; p: THREE.Vector3; rot: [number, number, number]; o: number}> = ({text, p, rot, o}) => {
  const tex = useCanvasTex(1024, 300, (g) => {
    g.fillStyle = 'rgba(30,24,12,0.92)'; g.fillRect(0, 0, 1024, 300);
    g.strokeStyle = '#ffd27a'; g.lineWidth = 10; g.strokeRect(10, 10, 1004, 280);
    g.fillStyle = '#ffe7a8'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${text.length > 10 ? 78 : 104}px "Noto Serif CJK JP", serif`;
    g.fillText(text, 512, 154);
  }, [text]);
  return (
    <mesh position={p} rotation={rot}>
      <planeGeometry args={[4.2, 1.25]} />
      <meshStandardMaterial map={tex} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.55} transparent opacity={o} side={THREE.DoubleSide} />
    </mesh>
  );
};
const Cards: React.FC<{t: number; w: WorldState}> = ({t, w}) => (
  <group>
    {Array.from({length: 30}, (_, i) => {
      const a = rnd(i) * Math.PI * 2;
      const r = 2.2 + rnd(i + 4) * 2.2;
      const z = -i * 1.6;
      return <Card key={i} text={CARD_TEXTS[i % CARD_TEXTS.length]} p={V(Math.cos(a) * r * 1.25, 2.2 + Math.sin(a) * r * 0.75, z)} rot={[Math.sin(t * 0.6 + i) * 0.15, -Math.cos(a) * 0.5, Math.sin(t * 0.4 + i) * 0.12]} o={w.cards * cl((i * 0.12 + 1) - (1 - w.cards) * 4)} />;
    })}
    <pointLight position={[0, 3, -8]} color="#ffb860" intensity={30} distance={30} />
  </group>
);

// ---- 巨大なスマホ ----
const PhoneS: React.FC<{t: number; w: WorldState}> = ({t, w}) => {
  const body = useMemo(() => {
    const s = new THREE.Shape();
    const ww = 3.2, hh = 6.4, r = 0.45;
    s.moveTo(-ww / 2 + r, -hh / 2); s.lineTo(ww / 2 - r, -hh / 2); s.quadraticCurveTo(ww / 2, -hh / 2, ww / 2, -hh / 2 + r); s.lineTo(ww / 2, hh / 2 - r); s.quadraticCurveTo(ww / 2, hh / 2, ww / 2 - r, hh / 2);
    s.lineTo(-ww / 2 + r, hh / 2); s.quadraticCurveTo(-ww / 2, hh / 2, -ww / 2, hh / 2 - r); s.lineTo(-ww / 2, -hh / 2 + r); s.quadraticCurveTo(-ww / 2, -hh / 2, -ww / 2 + r, -hh / 2);
    return new THREE.ExtrudeGeometry(s, {depth: 0.25, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4});
  }, []);
  const {cv, tex} = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 600; c.height = 1200;
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    return {cv: c, tex: tx};
  }, []);
  // 画面を毎フレーム描き直す
  const g = cv.getContext('2d')!;
  g.fillStyle = '#0c111d'; g.fillRect(0, 0, 600, 1200);
  g.fillStyle = '#151b2a'; g.fillRect(0, 0, 600, 110);
  g.fillStyle = '#d8dde8'; g.font = '700 40px "Noto Sans CJK JP", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('トーク', 300, 60);
  let y = 160;
  for (const m of w.phoneMsgs) {
    const q = cl((t - m.at) / 0.3);
    if (q <= 0) continue;
    g.globalAlpha = q;
    g.font = '500 34px "Noto Sans CJK JP", sans-serif';
    const tw = Math.min(440, g.measureText(m.text).width);
    const bx = m.me ? 560 - tw - 40 : 40;
    g.fillStyle = m.me ? '#e8a440' : '#2b3349';
    g.beginPath(); (g as CanvasRenderingContext2D & {roundRect: (...a: number[]) => void}).roundRect(bx, y, tw + 40, 74, 30); g.fill();
    g.fillStyle = m.me ? '#1a1006' : '#f2efe8'; g.textAlign = 'left'; g.fillText(m.text, bx + 20, y + 38, 440);
    g.globalAlpha = 1;
    y += 100;
  }
  g.fillStyle = `rgba(0,0,0,${w.phoneDim * 0.75})`; g.fillRect(0, 0, 600, 1200);
  tex.needsUpdate = true;
  const float = Math.sin(t * 0.8) * 0.08;
  return (
    <group position={[0, 3.6 + float, 0]} rotation={[0, Math.sin(t * 0.3) * 0.12, 0]}>
      <mesh geometry={body} position={[0, 0, -0.25]}><meshStandardMaterial color="#20242f" metalness={0.85} roughness={0.25} /></mesh>
      <mesh position={[0, 0, 0.07]}><planeGeometry args={[2.95, 6.1]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <pointLight position={[0, 0, 2.5]} color="#9fb6ff" intensity={8 * (1 - w.phoneDim)} distance={8} />
      {w.notif > 0.01 && <GlowBall p={V(0, 3.5, 0.4)} col="#ffcf6a" r={0.12} o={w.notif} />}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.59 - float, 0]}><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#090b12" roughness={0.3} metalness={0.7} /></mesh>
    </group>
  );
};

// ---- 研究室（フラスコ・棒グラフ・5つのテスト） ----
const flaskPts = [[0, 0], [1.05, 0], [1.1, 0.08], [0.95, 0.6], [0.6, 1.25], [0.33, 1.6], [0.3, 2.3], [0.36, 2.36], [0.36, 2.42]].map(([x, y]) => new THREE.Vector2(x, y));
const liquidPts = (lv: number) => {
  const top = 0.05 + lv * 1.45;
  const rAt = (y: number) => y < 0.6 ? mix(1.0, 0.9, y / 0.6) : y < 1.25 ? mix(0.9, 0.56, (y - 0.6) / 0.65) : mix(0.56, 0.3, (y - 1.25) / 0.35);
  const pts = [new THREE.Vector2(0, 0.05)];
  for (let i = 0; i <= 12; i++) { const y = 0.05 + (top - 0.05) * (i / 12); pts.push(new THREE.Vector2(rAt(y) * 0.97, y)); }
  pts.push(new THREE.Vector2(0, top));
  return pts;
};
const Flask3: React.FC<{t: number; p: THREE.Vector3; lv: number; s?: number}> = ({t, p, lv, s = 1}) => {
  const g = useMemo(() => new THREE.LatheGeometry(flaskPts, 64), []);
  const lg = new THREE.LatheGeometry(liquidPts(cl(lv)), 64);
  return (
    <group position={p} scale={s} rotation={[0, t * 0.2, 0]}>
      <mesh geometry={lg}><meshStandardMaterial color="#ff5a3c" emissive="#ff3b2a" emissiveIntensity={0.9} roughness={0.2} transparent opacity={0.92} toneMapped={false} /></mesh>
      <mesh geometry={g}><meshPhysicalMaterial color="#dfefff" roughness={0.05} metalness={0} transparent opacity={0.22} side={THREE.DoubleSide} clearcoat={1} depthWrite={false} /></mesh>
      {Array.from({length: 9}, (_, i) => { const q = (t * (0.25 + i * 0.03) + i * 0.17) % 1; return <mesh key={i} position={[Math.sin(i * 2.3) * 0.45 * (1 - q * 0.5), 0.1 + q * lv * 1.4, Math.cos(i * 1.7) * 0.4 * (1 - q * 0.5)]}><sphereGeometry args={[0.04 + (i % 3) * 0.015, 10, 8]} /><meshBasicMaterial color="#ffe0c0" transparent opacity={0.7 * (1 - q)} /></mesh>; })}
      <pointLight position={[0, 0.8, 0]} color="#ff6a3c" intensity={14 * (0.4 + lv)} distance={9} />
    </group>
  );
};
const Bar3: React.FC<{x: number; z?: number; h: number; col: string; o?: number}> = ({x, z = 0, h, col, o = 1}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 0.12 + h / 2, 0]}><boxGeometry args={[0.9, Math.max(0.02, h), 0.9]} /><meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.55} roughness={0.3} transparent opacity={o} toneMapped={false} /></mesh>
    <mesh position={[0, 0.06, 0]}><boxGeometry args={[1.2, 0.12, 1.2]} /><meshStandardMaterial color="#1a1e2a" roughness={0.5} metalness={0.5} transparent opacity={o} /></mesh>
  </group>
);
const Lab: React.FC<{t: number; w: WorldState}> = ({t, w}) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[80, 60]} /><meshStandardMaterial color="#0a0c14" roughness={0.25} metalness={0.8} /></mesh>
    {/* 奥の棚と光の帯 */}
    {Array.from({length: 7}, (_, i) => <mesh key={i} position={[-9 + i * 3, 2.5, -9]}><boxGeometry args={[2.6, 5, 0.4]} /><meshStandardMaterial color="#121624" roughness={0.6} emissive="#2a3a66" emissiveIntensity={0.15 + 0.1 * Math.sin(t + i)} /></mesh>)}
    <mesh position={[0, 6.2, -8.6]}><boxGeometry args={[22, 0.06, 0.06]} /><meshBasicMaterial color="#ffb860" toneMapped={false} /></mesh>
    <mesh position={[0, 0.5, -3.5]}><boxGeometry args={[9, 1, 2.4]} /><meshStandardMaterial color="#161a26" roughness={0.35} metalness={0.6} /></mesh>
    <Flask3 t={t} p={V(0, 1.0, -3.5)} lv={w.flask} s={1.1} />
    {/* ほしい・好き の棒 */}
    {w.barsO > 0.01 && (
      <group position={[3.4, 0, 0.5]}>
        <Bar3 x={-0.65} h={w.bars[0] * 4} col={AMBER} o={w.barsO} />
        <Bar3 x={0.65} h={w.bars[1] * 4} col={PINK22} o={w.barsO} />
      </group>
    )}
    {w.pairO > 0.01 && (
      <group position={[-3.4, 0, 0.5]}>
        <Bar3 x={-0.65} h={w.bars[2] * 4} col={AMBER} o={w.pairO} />
        <Bar3 x={0.65} h={w.bars[3] * 4} col={PINK22} o={w.pairO} />
      </group>
    )}
    {/* 5つのテスト */}
    {w.tests > 0.01 && Array.from({length: 5}, (_, i) => {
      const q = cl(w.tests * 5 - i);
      return (
        <group key={i} position={[-4 + i * 2, 0, 1.5]}>
          <mesh position={[0, 0.9 * q, 0]}><boxGeometry args={[1.3, 1.8 * q + 0.01, 0.3]} /><meshStandardMaterial color="#1e2436" emissive="#5b6a90" emissiveIntensity={0.25} roughness={0.4} transparent opacity={q} /></mesh>
          <mesh position={[0, 1.8 * q + 0.04, 0]}><boxGeometry args={[1.3, 0.05, 0.32]} /><meshBasicMaterial color={SILVER} transparent opacity={q} /></mesh>
        </group>
      );
    })}
    <pointLight position={[-5, 6, 4]} color="#9fb6ff" intensity={30} distance={25} />
    <pointLight position={[5, 5, 3]} color="#ffb070" intensity={24} distance={22} />
  </group>
);

// ---- 3本の光の柱 ----
const Pillars: React.FC<{t: number; w: WorldState}> = ({t, w}) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#07080e" roughness={0.55} metalness={0.4} /></mesh>
    {[-4.8, 0, 4.8].map((x, i) => {
      const q = cl(w.pillars * 3 - i);
      return (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[1.0, 1.1, 0.3, 48]} /><meshStandardMaterial color="#1a1e2a" metalness={0.7} roughness={0.3} /></mesh>
          <mesh position={[0, 2 * q, 0]}><cylinderGeometry args={[0.32, 0.32, 4 * q + 0.01, 32, 1, true]} /><meshBasicMaterial color={GOLD} transparent opacity={0.35 * q} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
          <mesh position={[0, 2 * q, 0]}><cylinderGeometry args={[0.08, 0.08, 4 * q + 0.01, 16]} /><meshBasicMaterial color="#fff3d6" transparent opacity={q} toneMapped={false} /></mesh>
          <GlowBall p={V(0, 0.6 + Math.sin(t * 2 + i) * 0.1, 0)} col={GOLD} r={0.18} o={q} />
          <pointLight position={[0, 1.5, 0.6]} color={GOLD} intensity={12 * q} distance={7} />
        </group>
      );
    })}
  </group>
);

// ---- 暗闇のスポット ----
const VoidS: React.FC<{t: number; w: WorldState}> = ({w}) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#060609" roughness={0.3} metalness={0.7} /></mesh>
    <mesh position={[0, 4, 0]}><coneGeometry args={[2.2, 8, 48, 1, true]} /><meshBasicMaterial color="#fff1d8" transparent opacity={0.07 * w.spot} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[2.2, 48]} /><meshBasicMaterial color="#fff1d8" transparent opacity={0.16 * w.spot} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <spotLight position={[0, 9, 0]} angle={0.35} penumbra={0.6} intensity={120 * w.spot} distance={20} color="#fff1d8" />
  </group>
);

// ---- 漂うちり（どの舞台にも） ----
const Dust: React.FC<{t: number; o: THREE.Vector3; n?: number; a?: number}> = ({t, o, n = 60, a = 1}) => (
  <group position={o}>
    {Array.from({length: n}, (_, i) => {
      const x = (rnd(i) - 0.5) * 22, y = 0.5 + rnd(i + 1) * 7, z = -rnd(i + 2) * 14 + 4;
      return <mesh key={i} position={[x + Math.sin(t * 0.2 + i) * 0.4, y + Math.sin(t * 0.3 + i * 1.7) * 0.3, z]}><sphereGeometry args={[0.018 + rnd(i + 3) * 0.03, 6, 4]} /><meshBasicMaterial color={i % 3 ? '#ffd9a0' : '#9fc9ff'} transparent opacity={(0.25 + 0.35 * rnd(i + 5)) * a} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>;
    })}
  </group>
);

const World: React.FC<{t: number; w: WorldState; cam: Cam}> = ({t, w, cam}) => (
  <>
    <color attach="background" args={['#05060b']} />
    <fog attach="fog" args={['#06070d', 9, 48]} />
    <ambientLight intensity={0.18 + 0.12 * w.warm} color="#b9c4e8" />
    <hemisphereLight args={['#33405e', '#0a0806', 0.35]} />
    <CamRig c={cam} />
    {Math.abs(cam.look.x - ST.street.x) < 40 && <group position={ST.street}><Street t={t} w={w} /><Dust t={t} o={V(0, 0, 0)} a={w.dust} /></group>}
    {Math.abs(cam.look.x - ST.cards.x) < 40 && <group position={ST.cards}><Cards t={t} w={w} /><Dust t={t} o={V(0, 0, -10)} /></group>}
    {Math.abs(cam.look.x - ST.phone.x) < 40 && <group position={ST.phone}><PhoneS t={t} w={w} /><Dust t={t} o={V(0, 0, 0)} n={40} /></group>}
    {Math.abs(cam.look.x - ST.lab.x) < 40 && <group position={ST.lab}><Lab t={t} w={w} /><Dust t={t} o={V(0, 0, 0)} /></group>}
    {Math.abs(cam.look.x - ST.pillars.x) < 40 && <group position={ST.pillars}><Pillars t={t} w={w} /><Dust t={t} o={V(0, 0, 0)} n={40} /></group>}
    {Math.abs(cam.look.x - ST.voidS.x) < 40 && <group position={ST.voidS}><VoidS t={t} w={w} /></group>}
  </>
);

// ---------------------------------------------------------------- HTML の小物
const FXS: FX19[] = ['etch', 'flare', 'rack', 'bond', 'shutter', 'cine'];
const tl = (a: number, b: number, rows: T21['rows'], i: number, size = 104, text?: string): T21 => ({a, b, rows, fx: FXS[i % FXS.length], size, text});
const st = (a: number, b: number, text: string, size = 150): T21 => ({a, b, rows: [[[text, true]]], fx: 'shutter', size, stamp: true});
const up = (c: Ctx3, id: string, w?: string, d = 0.5) => { const a = w ? c.kw(id, w) : c.S(id); return out3(ramp(c.t, a, a + d)); };
/** 3D の点に付く札 */
const Tag3: React.FC<{cam: Cam; p: THREE.Vector3; o: number; children: React.ReactNode; col?: string; size?: number; dy?: number}> = ({cam, p, o, children, col = C.ink, size = 44, dy = 0}) => {
  if (o <= 0.01) return null;
  const [x, y] = project(cam, p);
  return <div style={{position: 'absolute', left: x, top: Math.max(110, Math.min(860, y + dy)), transform: 'translate(-50%,-50%)', fontFamily: SERIFB, fontSize: size, color: col, whiteSpace: 'nowrap', letterSpacing: 3, opacity: o, textShadow: '0 4px 24px rgba(0,0,0,0.9)'}}>{children}</div>;
};
const Chapter3: React.FC<{c: Ctx3; label: string; title: string[]}> = ({c, label, title}) => {
  const a = c.S('c1');
  return (
    <div style={{position: 'absolute', left: 1060, top: 330}}>
      <div style={{fontFamily: SANS, fontSize: 40, color: C.goldHi, letterSpacing: 14, opacity: ramp(c.t, a + 0.2, a + 0.8)}}>{label}</div>
      {title.map((s, i) => <div key={i} style={{fontFamily: SERIF, fontSize: 72, color: C.ink, letterSpacing: 6, marginTop: 18, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(ramp(c.t, a + 0.5 + i * 0.35, a + 1.4 + i * 0.35))) * 100}% 0 0)`}}>{s}</div>)}
      <div style={{marginTop: 26, height: 3, width: 620 * out3(ramp(c.t, a + 1, a + 2)), background: `linear-gradient(90deg, ${C.goldHi}, rgba(0,0,0,0))`}} />
    </div>
  );
};

// ======================================================================
// パートA：冒頭＋タイトル
// ======================================================================
const O = ST;
const A3: Cfg = {
  world: (c) => {
    const {t, S, kw} = c;
    const w: WorldState = JSON.parse(JSON.stringify(W0));
    // o01：男がひとり、ハートが流れていく
    w.hearts = win(t, S('o01') - 0.5, S('o02') - 0.2, 0.6);
    // o02：女が男へ歩み寄る
    const walk2 = ramp(t, kw('o02', '追いかけ'), kw('o02', '追いかけ') + 3.2);
    w.woman.x = t < S('o03') ? mix(-5, -0.9, walk2) : -2.6;
    w.woman.walk = t < S('o03') ? win(t, kw('o02', '追いかけ'), kw('o02', '追いかけ') + 3.2, 0.3) : 0;
    w.woman.rot = Math.PI / 2;
    w.man.col = t < S('o04') ? GOLD : MANC;
    w.man.glow = t < S('o04') ? 0.25 : 0;
    // o04〜o05：離れた2人、男がうなだれる、街灯が弱まる
    if (t >= S('o04') && t < S('o07')) { w.woman.x = -3.4; w.woman.rot = 0.5; w.man.x = 2.4; w.man.rot = -0.4; w.man.droop = ramp(t, S('o05'), S('o05') + 1.5); w.man.col = t >= S('o05') ? GREY : MANC; }
    w.lamp = t >= S('o05') && t < S('o07') ? 0.45 : 1;
    // o06：スマホ
    w.phoneMsgs = [{text: '今日もお疲れさま！', me: true, at: S('o06') - 0.2}, {text: 'お疲れさまです', me: false, at: S('o06') + 0.3}];
    w.phoneDim = ramp(t, kw('o06', '二度と'), kw('o06', '二度と') + 2.0);
    // o07：一歩引く男、近づく女
    if (t >= S('o07')) {
      const back = ramp(t, kw('o07', '一歩引'), kw('o07', '一歩引') + 1.0);
      const come = ramp(t, kw('o07', '食いつ'), kw('o07', '食いつ') + 2.0);
      w.man.x = mix(1.4, 2.4, back); w.man.col = GOLD; w.man.glow = 0.3; w.man.rot = -Math.PI / 2 * 0.8;
      w.woman.x = mix(-2.8, 0.4, come); w.woman.walk = win(t, kw('o07', '食いつ'), kw('o07', '食いつ') + 2.0, 0.3); w.woman.rot = Math.PI / 2; w.woman.glow = 0.15;
      w.warm = 1;
    }
    w.cards = ramp(t, S('o03') - 0.3, S('o03') + 2.5);
    w.pillars = ramp(t, S('o09') - 0.2, S('o11') + 0.5);
    w.flask = 0.35 + 0.5 * ramp(t, S('title'), S('title') + 3);
    return w;
  },
  shots: [
    {from: 'o01', cam: mv(O.street, [7, 5.5, 13], [0, 1.6, -1], [4.2, 2.2, 7], [1.6, 1.6, -0.5], 34, 30), html: (c) => (
      <>
        <Txt x={560} y={330} size={74} hot o={up(c, 'o01', '追われる', 0.6)}>女性に追われる喜び</Txt>
        <Txt x={560} y={430} size={48} col={SILVER} o={up(c, 'o01', '日本', 0.6)}>知っている男は、どれくらい？</Txt>
      </>
    )},
    {from: 'o02', cam: mv(O.street, [-1.5, 1.1, 6.5], [0, 1.4, 0], [1.2, 1.5, 5.4], [0.6, 1.5, 0], 32, 34), html: (c, cam) => (
      <>
        <Tag3 cam={cam} p={V(c.t < c.S('o03') ? mix(-5, -0.9, ramp(c.t, c.kw('o02', '追いかけ'), c.kw('o02', '追いかけ') + 3.2)) : -2.6, 2.9, 0)} o={up(c, 'o02', '追いかけ')} col="#ffd1e0" size={46}>「この人を追いかけたい」</Tag3>
        <Txt x={960} y={130} size={60} hot o={up(c, 'o02', '本当に', 0.6)}>"本当にモテる男"は、どれくらいいる？</Txt>
      </>
    )},
    {from: 'o03', cam: mv(O.cards, [0, 2.2, 8], [0, 2.1, -4], [0, 2.0, -26], [0, 2.0, -40], 52, 46)},
    {from: 'o04', cam: mv(O.street, [0, 11, 9], [0, 0.5, -0.5], [0, 7.5, 7.5], [0, 0.8, -0.5], 40, 38), html: (c) => (
      <>
        {['40代', '50代', '60代'].map((s, i) => <div key={s} style={{position: 'absolute', left: 520 + i * 440, top: 150, transform: 'translateX(-50%)', padding: '14px 40px', borderRadius: 40, border: `3px solid ${AMBER}`, background: 'rgba(10,10,16,0.6)', fontFamily: SANS, fontSize: 48, color: C.goldHi, letterSpacing: 6, opacity: ramp(c.t, c.kw('o04', '40代') + i * 0.35, c.kw('o04', '40代') + i * 0.35 + 0.4)}}>{s}</div>)}
        <Txt x={960} y={760} size={50} col={SILVER} o={up(c, 'o04', '目の前', 0.6)}>目の前の女性との関係に落とし込むと……</Txt>
      </>
    )},
    {from: 'o05', cam: mv(O.street, [6.2, 2.3, 7.2], [1.6, 1.4, 0], [5.2, 2.0, 5.6], [1.8, 1.4, 0], 36, 32), html: (c) => (
      <>
        <Bub t={c.t} at={c.kw('o05', '自然消滅')} x={560} y={330} text="そのまま自然消滅するんじゃないか" think />
        <Bub t={c.t} at={c.kw('o05', '冷たい')} x={620} y={470} text="ただの冷たい男だと思われる？" think />
      </>
    )},
    {from: 'o06', cam: mv(O.phone, [-3.0, 4.0, 11.5], [1.7, 3.7, 0], [1.6, 3.9, 10], [1.9, 3.7, 0], 38, 36), html: (c) => {
      const days = Math.floor(cl((c.t - c.kw('o06', '二度と')) / 2.4) * 14);
      return (
        <>
          <Txt x={1500} y={330} size={54} col={SILVER} o={up(c, 'o06', 'ピタッ', 0.4)}>LINEをピタッと止める</Txt>
          <Txt x={1500} y={470} size={110} col="#9aa3b8" o={up(c, 'o06', '二度と', 0.4)} font={SANS}>{`${days}日`}</Txt>
          <Txt x={1500} y={610} size={58} hot o={up(c, 'o06', '終わった', 0.4)}>二度と連絡が来ない</Txt>
        </>
      );
    }},
    {from: 'o07', cam: mv(O.street, [-4, 1.6, 7], [0.5, 1.4, 0], [-1.2, 1.9, 5.6], [1.0, 1.5, 0], 34, 32), html: (c) => (
      <>
        <Txt x={500} y={170} size={46} col={SILVER} o={up(c, 'o07', '一歩引', 0.5)}>同じように一歩引いただけ</Txt>
        <Notif t={c.t} at={c.kw('o07', '今度')} x={1340} y={120} w={640} name="彼女" text="今度またごはん行こうよ" />
        <Txt x={1340} y={400} size={56} hot o={up(c, 'o07', '放って', 0.5)}>放っておけなくなる</Txt>
      </>
    )},
    {from: 'o08', cam: mv(O.pillars, [0, 2.2, 15], [0, 2.6, 0], [0, 2.4, 13.5], [0, 2.6, 0], 40, 38), html: (c) => (
      <div style={{position: 'absolute', left: 960, top: 300, transform: 'translate(-50%,-50%)', fontFamily: SERIF, fontSize: 220, color: KEY19B, opacity: up(c, 'o08'), textShadow: `0 0 60px ${KEY19}`}}>3つ</div>
    )},
    {from: 'o09', cam: mv(O.pillars, [0, 2.4, 14], [0, 2.4, 0], [0, 2.6, 12.5], [0, 2.4, 0], 40, 40), html: (c, cam) => {
      const fade = 1 - ramp(c.t, c.kw('o11', 'ある1つ') - 0.4, c.kw('o11', 'ある1つ'));
      return (
        <>
          <Tag3 cam={cam} p={V(O.pillars.x - 4.8, 4.8, 0)} o={up(c, 'o09') * fade} col={C.goldHi} size={40}>引いていい3つの手順</Tag3>
          <Tag3 cam={cam} p={V(O.pillars.x, 4.8, 0)} o={up(c, 'o10') * fade} col={C.goldHi} size={40}>距離の空け方と押し引き</Tag3>
          <Tag3 cam={cam} p={V(O.pillars.x + 4.8, 4.8, 0)} o={up(c, 'o11') * fade} col={KEY19B} size={40}>追うのをやめた"あと"</Tag3>
        </>
      );
    }},
    {from: 'o12', cam: mv(O.lab, [-4, 3.2, 8], [3.2, 2.0, -3], [2, 2.8, 6.5], [3.4, 2.0, -3], 40, 38), html: (c) => (
      <div style={{position: 'absolute', left: 0, top: 0}}>
        <Checks t={c.t} x={1330} y={230} size={44} title="今回お話しすること" ta={c.S('o12')} items={[
          {at: c.kw('o12', '連絡を'), text: '連絡をやめた男を、女性はどう見ているか', ok: true},
          {at: c.kw('o12', '距離の'), text: '女が追いかけたくなる距離の空け方', ok: true},
          {at: c.kw('o12', '決定的'), text: '女性が離れられなくなる、決定的な一手', ok: true},
        ]} />
      </div>
    )},
    {from: 'title', cam: mv(O.lab, [0, 1.6, 3.4], [0, 2.4, -3.5], [0, 3.6, 5.5], [0, 2.6, -3.5], 36, 40), html: (c) => {
      const a = c.S('title'), p = ramp(c.t, a + 0.3, a + 1.6);
      const rows = [['追うのをやめると', false], ['女が忘れられなくなる', true], ['手順と押し引きの基準', false]] as [string, boolean][];
      return (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 80}}>
          <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 18, opacity: ramp(c.t, a + 1.2, a + 2), marginBottom: 30}}>恋と欲の化学</div>
          {rows.map(([s, k], i) => (
            <div key={i} style={{fontFamily: SERIF, fontSize: i === 1 ? 128 : 84, letterSpacing: 10, lineHeight: 1.25, whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - out3(cl(p * 1.6 - i * 0.3))) * 100}% 0 0)`,
              ...(k ? {background: `linear-gradient(180deg, ${KEY19B}, ${KEY19})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'} : {color: C.ink}), filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.9))'}}>{s}</div>
          ))}
        </AbsoluteFill>
      );
    }, dim: 0.35},
  ],
  tel: (c) => [
    tl(c.kw('o11', 'ある1つ') - 0.1, c.E('o11') + 0.3, [[['追うのをやめた"あと"の', false]], [['ある1つの行動', true]]], 3, 100, 'ある1つの行動ができているかどうか'),
  ],
};

// ======================================================================
// パートB：第1章　連絡をやめた男性を、女性はどう思っているのか
// ======================================================================
const B3: Cfg = {
  world: (c) => {
    const {t, S, kw, kp} = c;
    const w: WorldState = JSON.parse(JSON.stringify(W0));
    w.flask = 0.15 + 0.7 * out3(ramp(t, S('c1') - 0.3, S('c1') + 2.2));
    // c1-01：女性の頭の上の問いの輪
    w.woman.x = 1.2; w.woman.rot = -0.5; w.man.x = -2.2; w.man.rot = 0.5;
    w.ring = win(t, S('c1-01'), S('c1-02'), 0.5);
    // c1-02：5つのテスト
    w.tests = t < S('c1-03') - 0.4 ? ramp(t, kw('c1-02', '5回テスト'), kw('c1-02', '5回テスト') + 1.6) : 0;
    // c1-03：ほしい↑ 好き↓
    w.barsO = t >= S('c1-03') - 0.4 ? 1 : 0;
    const wu = ramp(t, kw('c1-03', 'もっと関わりたい'), kw('c1-03', 'もっと関わりたい') + 1.2);
    const lu = ramp(t, kw('c1-03', '好き'), kw('c1-03', '好き') + 1.2);
    w.bars[0] = 0.4 + 0.5 * wu; w.bars[1] = 0.55 - 0.4 * lu;
    // c1-05：割り当てられた相手は両方下がる
    if (t >= S('c1-05') - 0.4) {
      w.bars[0] = 0.85; w.bars[1] = 0.2;
      w.pairO = ramp(t, kw('c1-05', 'たまたま'), kw('c1-05', 'たまたま') + 0.5);
      const d = ramp(t, kw('c1-05', '両方'), kw('c1-05', '両方') + 1.0);
      w.bars[2] = 0.45 - 0.35 * d; w.bars[3] = 0.45 - 0.35 * d;
    }
    // c1-06〜07：接点のない男が消える
    if (t >= S('c1-06')) {
      const gone = ramp(t, kp('c1-07', '即終了'), kp('c1-07', '即終了') + 1.4);
      w.man.col = GREY; w.man.o = 1 - gone; w.man.x = -1.8;
      w.woman.rot = gone > 0.5 ? 0.9 : -0.6;
    }
    // c1-08〜09：条件の揃った男が一歩引く → 女の頭から離れない
    if (t >= S('c1-08')) {
      const back = ramp(t, kw('c1-08', 'スッと'), kw('c1-08', 'スッと') + 1.0);
      w.man = {x: mix(-1.3, -2.6, back), z: 0, rot: back > 0.05 && back < 0.95 ? -Math.PI / 2 : 0.5, walk: win(t, kw('c1-08', 'スッと'), kw('c1-08', 'スッと') + 1.0, 0.2), col: GOLD, glow: 0.3, o: 1, droop: 0};
      w.woman.rot = -0.9; w.woman.glow = 0.1;
      w.orbit = ramp(t, S('c1-09'), S('c1-09') + 0.8);
      w.warm = 1;
    }
    // c1-10：土台のない男が霧の中へ去る
    if (t >= S('c1-10')) {
      const go = ramp(t, S('c1-10'), S('c1-10') + 4.5);
      w.man = {x: mix(-1.5, -9, go), z: mix(0, -4, go), rot: -Math.PI / 2 - 0.4, walk: 1, col: GREY, glow: 0, o: 1 - ramp(t, S('c1-10') + 3.5, S('c1-10') + 4.5), droop: 0.4};
      w.orbit = 0; w.lamp = 0.5; w.warm = 0.2; w.woman.rot = 0.4;
    }
    w.spot = win(t, S('c1-04') - 0.3, S('c1-05'), 0.5);
    w.pillars = ramp(t, S('c1-11') - 0.3, S('c1-11') + 1.5);
    return w;
  },
  shots: [
    {from: 'c1', cam: mv(O.lab, [-2.6, 2.2, 3.2], [0.4, 2.0, -3.5], [-1.8, 2.6, 2.4], [0.8, 2.1, -3.5], 38, 34), html: (c) => <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 70%)'}}><Chapter3 c={c} label="第1章" title={['連絡をやめた男性を', '女性はどう思っているのか']} /></div>},
    {from: 'c1-01', cam: mv(O.street, [5.0, 2.0, 7.5], [0.6, 1.7, 0], [4.2, 2.1, 6.2], [0.8, 1.7, 0], 34, 32), html: (c) => <Txt x={560} y={180} size={56} col={SILVER} o={up(c, 'c1-01', '女性の内側')}>女性の内側で、何が起きているのか</Txt>},
    {from: 'c1-02', cam: mv(O.lab, [0, 4.5, 10], [0, 1.2, 1], [0, 3.4, 8], [0, 1.2, 1], 44, 42), html: (c, cam) => (
      <>
        <StudyTag t={c.t} a={c.S('c1-02')} place="心理学の実験" title="手に入りにくい人ほど、魅力的に見える？" />
        {Array.from({length: 5}, (_, i) => {
          const [x, y] = project(cam, V(O.lab.x - 4 + i * 2, 1.0, 1.7));
          return <Stamp key={i} t={c.t} at={c.kw('c1-02', '外れ') + i * 0.12} x={x} y={y} text="外れ" size={60} rot={-10} />;
        })}
        <Txt x={960} y={790} size={60} hot o={up(c, 'c1-02', '5回とも', 0.4)}>5回やって、5回とも外れ</Txt>
      </>
    )},
    {from: 'c1-03', cam: mv(O.lab, [8.5, 3.4, 9.5], [3.4, 1.8, 0.5], [7, 3.2, 8], [3.4, 1.8, 0.5], 38, 36), html: (c, cam) => (
      <>
        <StudyTag t={c.t} a={c.S('c1-03')} place="別の研究" title="そっけなくされた相手への気持ち" />
        <Tag3 cam={cam} p={V(O.lab.x + 3.4 - 0.65, 0.2, 1.4)} o={1} col={AMBER} size={42} dy={40}>ほしい</Tag3>
        <Tag3 cam={cam} p={V(O.lab.x + 3.4 + 0.65, 0.2, 1.4)} o={1} col={PINK22} size={42} dy={40}>好き</Tag3>
      </>
    )},
    {from: 'c1-04', cam: mv(O.voidS, [0, 3, 9], [0, 1.5, 0], [0, 2.4, 7], [0, 1.6, 0], 40, 36), html: (c) => <Txt x={960} y={420} size={96} o={up(c, 'c1-04')}>一番残酷なのが、ここ</Txt>},
    {from: 'c1-05', cam: mv(O.lab, [0, 4.2, 10.5], [0, 1.6, 0.5], [0, 3.4, 9.2], [0, 1.6, 0.5], 46, 44), html: (c, cam) => (
      <>
        <Tag3 cam={cam} p={V(O.lab.x + 3.4, 4.4, 0.5)} o={up(c, 'c1-05')} col={C.goldHi} size={40}>自分から関わりたかった相手</Tag3>
        <Tag3 cam={cam} p={V(O.lab.x - 3.4, 4.4, 0.5)} o={up(c, 'c1-05', 'たまたま')} col="#9aa3b8" size={40}>たまたま割り当てられた相手</Tag3>
        {[-1, 1].map((k) => [AMBER, PINK22].map((col, j) => <Tag3 key={`${k}${j}`} cam={cam} p={V(O.lab.x + 3.4 * k + (j ? 0.65 : -0.65), 0.2, 1.4)} o={k > 0 ? 1 : up(c, 'c1-05', 'たまたま')} col={col} size={34} dy={36}>{j ? '好き' : 'ほしい'}</Tag3>))}
      </>
    )},
    {from: 'c1-06', cam: mv(O.street, [-0.2, 1.7, 6.5], [-0.3, 1.5, 0], [0.4, 1.6, 5.2], [-0.2, 1.5, 0], 34, 32), html: (c) => (
      <>
        <Txt x={560} y={170} size={44} col={SILVER} o={up(c, 'c1-07', '接点')}>人としての接点がない男</Txt>
        <Bub t={c.t} at={c.kw('c1-07', 'あれ')} to={c.kw('c1-07', 'あ、この')} x={1360} y={300} text="あれ、どうしたんだろう？" think />
        <Bub t={c.t} at={c.kw('c1-07', 'あ、この')} x={1360} y={300} text="あ、この人は私に興味がなかったんだな" />
      </>
    ), dim: 0},
    {from: 'c1-08', cam: mv(O.street, [-5.5, 2.6, 7], [-0.6, 1.5, 0], [-3.2, 2.0, 5], [-0.4, 1.7, 0], 36, 32), html: (c) => (
      <>
        <Txt x={480} y={160} size={44} col={GOOD22} o={up(c, 'c1-08', 'ある条件')}>ある条件が揃っている男</Txt>
        <Bub t={c.t} at={c.kw('c1-09', '急に')} x={1380} y={240} text="急にどうしたんだろう？" think />
        <Bub t={c.t} at={c.kw('c1-09', '私、何か')} x={1380} y={360} text="私、何か気に障ること言ったかな？" think />
      </>
    )},
    {from: 'c1-10', cam: mv(O.street, [0.5, 2.4, 8.5], [-3, 1.3, -1], [0, 2.1, 7], [-4.5, 1.2, -2], 38, 34), html: (c) => <Txt x={1360} y={200} size={52} col={SILVER} o={up(c, 'c1-10')}>土台がないまま引く</Txt>},
    {from: 'c1-11', cam: mv(O.pillars, [0, 2.4, 15], [0, 2.4, 0], [0, 2.6, 12.5], [0, 2.4, 0], 40, 40), html: (c, cam) => (
      <>
        <Txt x={960} y={150} size={48} col={C.goldHi} o={up(c, 'c1-11') * (1 - up(c, 'c1-11', '追うのをやめる前'))}>連絡をやめた途端に、急に好かれる男の共通点</Txt>
        <Txt x={960} y={150} size={48} col={SILVER} o={up(c, 'c1-11', '追うのをやめる前')}>追うのをやめる前に、満たしておくこと</Txt>
        {['条件①', '条件②', '条件③'].map((s, i) => <Tag3 key={s} cam={cam} p={V(O.pillars.x - 4.8 + i * 4.8, 4.8, 0)} o={ramp(c.t, c.kw('c1-11', '3つ') + i * 0.3, c.kw('c1-11', '3つ') + i * 0.3 + 0.4)} col={C.goldHi} size={50}>{s}</Tag3>)}
      </>
    )},
  ],
  tel: (c) => [
    tl(c.kw('c1-01', 'ここを') - 0.1, c.E('c1-01') + 0.4, [[['読み違えた瞬間', false]], [['関係は終わる', true]]], 0, 108, 'ここを読み違えた瞬間、関係は終わります'),
    tl(c.kw('c1-09', 'あなたの') - 0.1, c.E('c1-09') + 0.4, [[['頭から離れなくなる', true]]], 2, 110, 'あなたのことが頭から離れなくなり'),
    st(c.kw('c1-10', 'ただの撤退') - 0.1, c.E('c1-10') + 0.5, 'ただの撤退', 150),
  ],
  end: true,
};

// ======================================================================
const Body: React.FC<Body3Props & {cfg: Cfg; part: string}> = ({lines, subs: subs0, duration, cfg, part}) => {
  const subs = subs0.filter((x) => !(HIDE3[part] ?? []).includes(x.text));
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => { const l = lines.find((x) => x.id === id); if (!l) throw new Error(`line ${id} not found`); return l; };
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const kw = (id: string, w: string) => { const l = L(id), j = l.text.indexOf(w); return j < 0 ? l.start : l.start + ((l.end - l.start) * j) / l.text.length; };
  const kp = (id: string, w: string) => { const l = L(id), j = l.text.indexOf(w); return j < 0 ? l.start : l.start + ((l.end - l.start) * (j + 2)) / l.text.length; };
  const c: Ctx3 = {t, S, E, kw, kp};
  const sh = cfg.shots;
  const starts = sh.map((s, i) => (i === 0 ? 0 : S(s.from) - 0.35));
  let k = 0;
  while (k + 1 < sh.length && t >= starts[k + 1]) k++;
  const a = starts[k], b = k + 1 < sh.length ? starts[k + 1] : duration;
  const cam = sh[k].cam(c, (t - a) / Math.max(0.1, b - a));
  // カットの暗転
  const dip = Math.max(0, ...starts.slice(1).map((s) => 1 - Math.abs(t - s) / 0.16));
  const w = cfg.world(c);
  const TEL = cfg.tel(c);
  const telOn = Math.max(0, ...TEL.map((x) => win(t, x.a - 0.15, x.b + 0.1, 0.3)));
  const lb = 0.55;
  return (
    <AbsoluteFill style={{background: '#05060b'}}>
      <AbsoluteFill style={{opacity: 1 - 0.75 * telOn, filter: telOn > 0.01 ? `blur(${6 * telOn}px)` : undefined}}>
        <ThreeCanvas width={W} height={H} gl={{antialias: true, preserveDrawingBuffer: true}}>
          <World t={t} w={w} cam={cam} />
        </ThreeCanvas>
        <AbsoluteFill style={{background: '#000', opacity: sh[k].dim ?? 0}} />
        <AbsoluteFill>{sh[k].html?.(c, cam)}</AbsoluteFill>
      </AbsoluteFill>
      <FilmLook f={f} warm={0.35} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55))'}} />
      {TEL.map((x, i) => <Telop21 key={i} t={t} x={x} />)}
      <Letterbox k={lb} />
      <Subs t={t} subs={subs} telops={TEL.map(t19win)} quoteColor={KEY19B} />
      <AbsoluteFill style={{background: '#000', opacity: Math.min(1, dip * 0.85 + (1 - ramp(t, 0, 0.5)) * 0.9 + (cfg.end ? ramp(t, duration - 2.0, duration) : 0)), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
const mk = (cfg: Cfg, part: string): React.FC<Body3Props> => (p) => {
  useFonts();
  return <Body {...p} cfg={cfg} part={part} />;
};
export const Rikutsu22A3 = mk(A3, 'A');
export const Rikutsu22B3 = mk(B3, 'B');
export {TEAL};
