// 強調テロップの3D演出（022 冒頭3分の試作。社長 2026-12-17「強調テロップのところにそれぞれ異なる3D演出」）
// 4種：fly＝文字が奥から飛んでくる／flip＝金属の板がめくれる／dust＝光の粒が集まって文字になる／glass＝ガラスを割って判子が刺さる
// 026 で5種を追加（社長 2026-12-19「強調テロップの演出がいつも同じ」）：drop＝上から落ちて弾む／slice＝行が左右から滑り込み光の線が走る／
// zoom＝画面いっぱいから叩きつけられ衝撃の輪が広がる／spin＝1文字ずつカードが裏返る／rise＝光の水面から浮かび上がる
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {cl, out3} from '../rikutsu10/Kit10';
import {KEY19, KEY19B} from '../rikutsu19/Kit19';
import {RED21} from '../rikutsu21/Kit21';
import type {T21} from '../rikutsu21/Kit21';

export type FX3 = 'fly' | 'flip' | 'dust' | 'glass' | 'drop' | 'slice' | 'zoom' | 'spin' | 'rise';

const W = 1920, H = 1080, FOV = 35, CZ = 20;
const PX = 1 / (H / (2 * CZ * Math.tan((FOV / 2) * Math.PI / 180))); // 1px を世界の長さへ
const FONT = '"Noto Sans CJK JP", sans-serif';
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const backOut = (x: number) => { const s = 1.9; const p = cl(x) - 1; return 1 + (s + 1) * p * p * p + s * p * p; };
const ramp = (t: number, a: number, b: number) => cl((t - a) / (b - a));

// ---- 1文字ずつのテクスチャ ----
const texCache = new Map<string, {tex: THREE.CanvasTexture; adv: number}>();
const glyph = (ch: string, key: boolean) => {
  const id = `${ch}|${key ? 1 : 0}`;
  const hit = texCache.get(id);
  if (hit) return hit;
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 256;
  const g = cv.getContext('2d')!;
  g.font = `900 200px ${FONT}`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (key) {
    const gr = g.createLinearGradient(0, 28, 0, 228);
    gr.addColorStop(0, KEY19B); gr.addColorStop(1, KEY19);
    g.fillStyle = gr;
  } else g.fillStyle = '#ffffff';
  g.fillText(ch, 128, 136);
  const adv = Math.min(1, Math.max(0.42, g.measureText(ch).width / 200));
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const v = {tex, adv};
  texCache.set(id, v);
  return v;
};

type Ch = {ch: string; key: boolean; x: number; y: number; row: number; i: number; cell: number};
const layout = (x: T21): {chars: Ch[]; rowW: number[]; cell: number; rowY: number[]} => {
  const size = x.size ?? 104;
  const cell = size * PX * 1.08;
  const rows = x.rows.map((r) => r.flatMap(([s, key]) => [...s].map((ch) => ({ch, key}))));
  const lineH = cell * 1.32;
  const rowY = rows.map((_, ri) => ((rows.length - 1) / 2 - ri) * lineH + 0.35);
  const chars: Ch[] = [];
  const rowW: number[] = [];
  let i = 0;
  rows.forEach((r, ri) => {
    const advs = r.map((c) => glyph(c.ch, c.key).adv * cell);
    const w = advs.reduce((s, a) => s + a, 0);
    rowW.push(w);
    let cx = -w / 2;
    r.forEach((c, ci) => {
      chars.push({ch: c.ch, key: c.key, x: cx + advs[ci] / 2, y: rowY[ri], row: ri, i: i++, cell});
      cx += advs[ci];
    });
  });
  return {chars, rowW, cell, rowY};
};

// ---- 厚みのある文字（前面＋暗い層を重ねて押し出しに見せる） ----
const Glyph: React.FC<{c: Ch; pos: [number, number, number]; rot?: [number, number, number]; s?: number; o?: number; depth?: number; sheen?: number}> = ({c, pos, rot = [0, 0, 0], s = 1, o = 1, depth = 9, sheen = 0}) => {
  const {tex} = glyph(c.ch, c.key);
  const side = c.key ? '#5a1606' : '#3a3f4c';
  return (
    <group position={pos} rotation={rot} scale={s}>
      {Array.from({length: depth}, (_, k) => (
        <mesh key={k} position={[0, 0, -(k + 1) * 0.028]}>
          <planeGeometry args={[c.cell, c.cell]} />
          <meshBasicMaterial map={tex} color={side} transparent opacity={o} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
      <mesh>
        <planeGeometry args={[c.cell, c.cell]} />
        <meshBasicMaterial map={tex} transparent opacity={o} depthWrite={false} toneMapped={false} />
      </mesh>
      {sheen > 0.01 && (
        <mesh position={[0, 0, 0.004]}>
          <planeGeometry args={[c.cell, c.cell]} />
          <meshBasicMaterial alphaMap={tex} color="#ffffff" transparent opacity={sheen * o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
};

const Cam: React.FC<{pos: THREE.Vector3; look?: THREE.Vector3}> = ({pos, look = new THREE.Vector3(0, 0, 0)}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.copy(pos);
  camera.fov = FOV; camera.near = 0.1; camera.far = 300;
  camera.lookAt(look);
  camera.updateProjectionMatrix();
  return null;
};

// 光が文字の上を左から右へ流れる量
const sweep = (t: number, at: number, x: number, d = 0.7) => { const p = (t - at) / d * 26 - 13; return Math.exp(-Math.pow((x - p) / 1.4, 2)); };

// ---------- 1. 奥から飛んでくる ----------
const Fly: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const n = L.chars.length;
  return (
    <>
      <Cam pos={new THREE.Vector3(Math.sin((t - a) * 0.6) * 1.6, 0.3 + Math.cos((t - a) * 0.5) * 0.3, CZ - 1.5 * out3(ramp(t, a, b)))} />
      {L.chars.map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.45 + c.row * 0.08;
        const q = out3(ramp(t, a + s0, a + s0 + 0.62));
        const pout = ramp(t, b - 0.45 + c.i * 0.012, b + 0.05);
        const sx = (rnd(c.i * 3 + 1) - 0.5) * 18, sy = (rnd(c.i * 3 + 2) - 0.5) * 10;
        const p: [number, number, number] = [
          c.x + sx * (1 - q) + (c.x * 0.6) * pout * pout,
          c.y + sy * (1 - q) + (rnd(c.i + 9) - 0.5) * 4 * pout * pout,
          -48 * (1 - q) + 24 * pout * pout,
        ];
        const r: [number, number, number] = [(rnd(c.i + 5) - 0.5) * 6 * (1 - q), (rnd(c.i + 7) - 0.5) * 9 * (1 - q), (rnd(c.i + 11) - 0.5) * 2 * (1 - q)];
        return <Glyph key={c.i} c={c} pos={p} rot={r} o={cl(q * 2.5) * (1 - pout)} depth={12} sheen={0.55 * sweep(t, a + 0.75, c.x)} />;
      })}
      {/* 飛んでくる軌跡の光の筋 */}
      {L.chars.filter((c) => c.key).map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.45 + c.row * 0.08;
        const q = ramp(t, a + s0, a + s0 + 0.62);
        if (q <= 0 || q >= 1) return null;
        return (
          <mesh key={`s${c.i}`} position={[c.x, c.y, -24 * (1 - out3(q))]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.0, 22 * (1 - q), 6]} />
            <meshBasicMaterial color={KEY19B} transparent opacity={0.5 * (1 - q)} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        );
      })}
    </>
  );
};

// ---------- 2. 金属の板がめくれる ----------
const Flip: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const plateH = L.cell * 1.22;
  const lx = -14 + 28 * ramp(t, a + 0.35, a + 1.6);
  return (
    <>
      <Cam pos={new THREE.Vector3(-2.2 + 2.2 * out3(ramp(t, a, a + 1.4)), 1.2 - 0.9 * out3(ramp(t, a, a + 1.4)), CZ - 1.0)} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 6, 10]} intensity={1.2} />
      <pointLight position={[lx, 2.5, 5]} intensity={60} distance={30} color="#ffd2a6" />
      {L.rowW.map((w, ri) => {
        const at = a + ri * 0.28;
        const q = ramp(t, at, at + 0.75);
        const pout = ramp(t, b - 0.4 + ri * 0.06, b + 0.05);
        const rx = -Math.PI * (1 - backOut(q)) - (Math.PI / 2) * out3(pout);
        const y = L.rowY[ri];
        const pw = w + L.cell * 0.9;
        return (
          <group key={ri} position={[0, y + plateH / 2, 0]} rotation={[rx, 0, 0]}>
            <group position={[0, -plateH / 2, 0]}>
              <mesh position={[0, 0, -0.18]}>
                <boxGeometry args={[pw, plateH, 0.3]} />
                <meshStandardMaterial color={ri === L.rowW.length - 1 ? '#2a1712' : '#171b24'} metalness={0.85} roughness={0.28} transparent opacity={0.92 * (1 - pout)} />
              </mesh>
              {/* 板の縁の光 */}
              <mesh position={[0, plateH / 2 - 0.02, 0.0]}>
                <planeGeometry args={[pw, 0.03]} />
                <meshBasicMaterial color={ri === L.rowW.length - 1 ? KEY19B : '#cfd6e4'} transparent opacity={0.8 * q * (1 - pout)} toneMapped={false} />
              </mesh>
              {L.chars.filter((c) => c.row === ri).map((c) => (
                <Glyph key={c.i} c={c} pos={[c.x, 0, 0.02]} depth={0} o={1 - pout} sheen={0.7 * Math.exp(-Math.pow((c.x - lx) / 1.2, 2)) * q} />
              ))}
            </group>
          </group>
        );
      })}
    </>
  );
};

// ---------- 3. 光の粒が集まって文字になる ----------
const useDust = (x: T21, L: ReturnType<typeof layout>) => useMemo(() => {
  const S = 1 / PX / 8; // 1単位あたりのサンプル画素数（8px に1点）
  const wMax = Math.max(...L.rowW) + L.cell;
  const cw = Math.ceil(wMax * S * 8), ch = Math.ceil((L.rowY.length * L.cell * 1.4 + L.cell) * S * 8);
  const cv = document.createElement('canvas');
  cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d')!;
  const k = S * 8; // 1単位 → 画素
  L.chars.forEach((c) => {
    const {tex} = glyph(c.ch, c.key);
    const img = tex.image as HTMLCanvasElement;
    const sz = c.cell * k;
    g.drawImage(img, cw / 2 + c.x * k - sz / 2, ch / 2 - c.y * k - sz / 2, sz, sz);
  });
  const data = g.getImageData(0, 0, cw, ch).data;
  const pts: number[] = [], cols: number[] = [];
  const step = 4;
  for (let yy = 0; yy < ch; yy += step) for (let xx = 0; xx < cw; xx += step) {
    const o = (yy * cw + xx) * 4;
    if (data[o + 3] > 140) {
      pts.push((xx - cw / 2) / k, -(yy - ch / 2) / k);
      const white = data[o + 1] > 200;
      cols.push(white ? 1 : 1, white ? 1 : 0.62, white ? 1 : 0.3);
    }
  }
  const n = pts.length / 2;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cols), 3));
  const dot = document.createElement('canvas');
  dot.width = dot.height = 64;
  const dg = dot.getContext('2d')!;
  const rg = dg.createRadialGradient(32, 32, 0, 32, 32, 32);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.35, 'rgba(255,255,255,0.6)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  dg.fillStyle = rg; dg.fillRect(0, 0, 64, 64);
  const sprite = new THREE.CanvasTexture(dot);
  return {pts, n, geo, sprite};
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [x.a]);

const Dust: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const D = useDust(x, L);
  const arr = D.geo.getAttribute('position') as THREE.BufferAttribute;
  const pout = ramp(t, b - 0.5, b + 0.05);
  for (let i = 0; i < D.n; i++) {
    const tx = D.pts[i * 2], ty = D.pts[i * 2 + 1];
    const d0 = (tx + 8) / 16 * 0.4 + rnd(i) * 0.25;
    const q = out3(ramp(t, a + d0, a + d0 + 0.95));
    const ang = rnd(i + 1) * Math.PI * 2, rad = 6 + rnd(i + 2) * 10;
    const sw = (1 - q) * 2.4; // 渦を巻いて集まる
    const sx = Math.cos(ang + sw) * rad, sy = Math.sin(ang + sw) * rad * 0.6, sz = (rnd(i + 3) - 0.5) * 20;
    const up = pout * pout;
    arr.setXYZ(i,
      tx * q + sx * (1 - q) + (rnd(i + 4) - 0.5) * 3 * up,
      ty * q + sy * (1 - q) + 5 * up * (0.5 + rnd(i + 5)),
      sz * (1 - q) + Math.sin(t * 3 + i) * 0.03 + 4 * up * rnd(i + 6));
  }
  arr.needsUpdate = true;
  const solid = ramp(t, a + 1.15, a + 1.5) * (1 - pout);
  return (
    <>
      <Cam pos={new THREE.Vector3(Math.sin((t - a) * 0.7) * 1.0, 0.2, CZ + 2 - 2.5 * out3(ramp(t, a, b)))} />
      <points geometry={D.geo}>
        <pointsMaterial size={0.2} map={D.sprite} vertexColors transparent opacity={(1 - 0.75 * solid) * (1 - pout)} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
      </points>
      {L.chars.map((c) => <Glyph key={c.i} c={c} pos={[c.x, c.y, 0]} depth={8} o={solid} sheen={0.6 * sweep(t, a + 1.3, c.x, 0.8)} />)}
    </>
  );
};

// ---------- 4. ガラスを割って判子が刺さる ----------
const useShards = () => useMemo(() => {
  const rings = [0, 0.7, 1.7, 3.0, 4.8, 7.2, 10.5, 15];
  const sec = 11;
  const P = rings.map((r, ri) => Array.from({length: sec}, (_, si) => {
    const a = (si + (ri % 2) * 0.5 + (rnd(ri * 31 + si) - 0.5) * 0.5) / sec * Math.PI * 2;
    const rr = r * (1 + (rnd(ri * 17 + si) - 0.5) * (ri ? 0.25 : 0));
    return new THREE.Vector2(Math.cos(a) * rr, Math.sin(a) * rr * 0.62);
  }));
  const tris: THREE.Vector2[][] = [];
  for (let ri = 0; ri < rings.length - 1; ri++) for (let si = 0; si < sec; si++) {
    const a0 = P[ri][si], a1 = P[ri][(si + 1) % sec], b0 = P[ri + 1][si], b1 = P[ri + 1][(si + 1) % sec];
    if (ri > 0) tris.push([a0, a1, b1]);
    tris.push([a0, b1, b0]);
  }
  return tris.map((tr, i) => {
    const cx = (tr[0].x + tr[1].x + tr[2].x) / 3, cy = (tr[0].y + tr[1].y + tr[2].y) / 3;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tr.flatMap((v) => [v.x - cx, v.y - cy, 0])), 3));
    geo.computeVertexNormals();
    const edge = new THREE.EdgesGeometry(geo);
    return {geo, edge, cx, cy, i, d: Math.hypot(cx, cy)};
  });
}, []);

const stampTex = (text: string, size: number) => {
  const id = `stamp|${text}`;
  const hit = texCache.get(id);
  if (hit) return hit;
  const fs = 200;
  const cv = document.createElement('canvas');
  const g0 = cv.getContext('2d')!;
  g0.font = `900 ${fs}px "Noto Serif CJK JP", serif`;
  const tw = g0.measureText(text).width + fs * text.length * 0.08;
  cv.width = Math.ceil(tw + fs * 0.9); cv.height = Math.ceil(fs * 1.6);
  const g = cv.getContext('2d')!;
  g.strokeStyle = RED21; g.lineWidth = fs * 0.075;
  const r = fs * 0.14, pad = g.lineWidth;
  g.beginPath();
  g.roundRect(pad, pad, cv.width - pad * 2, cv.height - pad * 2, r);
  g.stroke();
  g.fillStyle = RED21;
  g.font = `900 ${fs}px "Noto Serif CJK JP", serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  (g as unknown as {letterSpacing: string}).letterSpacing = `${fs * 0.08}px`;
  g.fillText(text, cv.width / 2 + fs * 0.04, cv.height / 2 + fs * 0.06);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const v = {tex, adv: cv.width / cv.height};
  texCache.set(id, v);
  void size;
  return v;
};

const Glass: React.FC<{t: number; x: T21}> = ({t, x}) => {
  const {a, b} = x;
  const sh = useShards();
  const text = x.rows.map((r) => r.map((p) => p[0]).join('')).join('');
  const {tex, adv} = stampTex(text, x.size ?? 150);
  const hgt = (x.size ?? 150) * PX * 1.55;
  const hit = a + 0.24;
  const q = ramp(t, a, hit);
  const ti = Math.max(0, t - hit);
  const shake = t > hit ? Math.sin(ti * 70) * Math.exp(-ti * 9) * 0.35 : 0;
  const pout = ramp(t, b - 0.35, b + 0.05);
  const flash = t > hit ? Math.exp(-ti * 12) : 0;
  const z = -40 * Math.pow(1 - q, 2) + 0.0;
  return (
    <>
      <Cam pos={new THREE.Vector3(shake, shake * 0.6, CZ + 0.8 * Math.exp(-ti * 6) * (t > hit ? 1 : 0))} />
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 5, 12]} intensity={120} distance={40} color="#ffffff" />
      <pointLight position={[-6, -3, 8]} intensity={50} distance={40} color="#ff8a7a" />
      {/* 判子 */}
      <group position={[0, 0.35, z]} rotation={[0, 0, -8 * Math.PI / 180 + (1 - q) * 0.4]} scale={1 + 0.06 * Math.exp(-ti * 14) * (t > hit ? 1 : 0)}>
        {Array.from({length: 10}, (_, k) => (
          <mesh key={k} position={[0, 0, -(k + 1) * 0.03]}>
            <planeGeometry args={[hgt * adv, hgt]} />
            <meshBasicMaterial map={tex} color="#4a0a10" transparent opacity={cl(q * 3) * (1 - pout)} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
        <mesh>
          <planeGeometry args={[hgt * adv, hgt]} />
          <meshBasicMaterial map={tex} transparent opacity={cl(q * 3) * (1 - pout)} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
      {/* ガラス（判子が当たった点から放射状に割れる） */}
      <group position={[0, 0.35, 2.5]}>
        {sh.map((s) => {
          const go = t > hit ? ti - s.d * 0.012 : 0;
          const g2 = Math.max(0, go);
          const dir = new THREE.Vector2(s.cx, s.cy).normalize();
          const sp = 3 + rnd(s.i) * 5 + 6 / (1 + s.d);
          const px = s.cx + dir.x * sp * g2 + (s.d < 0.01 ? 0 : 0);
          const py = s.cy + dir.y * sp * g2 - 4 * g2 * g2;
          const pz = g2 * (5 + rnd(s.i + 3) * 12);
          const rx = g2 * (rnd(s.i + 1) - 0.5) * 14, ry = g2 * (rnd(s.i + 2) - 0.5) * 14;
          const o = (t < hit ? 0.55 * ramp(t, a - 0.05, a + 0.1) : 1) * (1 - ramp(g2, 0.5, 1.3));
          if (o <= 0.001) return null;
          return (
            <group key={s.i} position={[px, py, pz]} rotation={[rx, ry, 0]}>
              <mesh geometry={s.geo}>
                <meshStandardMaterial color="#d9ecff" metalness={0.1} roughness={0.05} transparent opacity={0.16 * o} side={THREE.DoubleSide} depthWrite={false} />
              </mesh>
              <lineSegments geometry={s.edge}>
                <lineBasicMaterial color="#eaf6ff" transparent opacity={(t < hit ? 0.06 : 0.75) * o} blending={THREE.AdditiveBlending} />
              </lineSegments>
            </group>
          );
        })}
      </group>
      {/* 衝撃の閃光 */}
      <mesh position={[0, 0.35, 3]}>
        <planeGeometry args={[40, 24]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.45 * flash} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </>
  );
};

// ---------- 5. 上から落ちて弾む ----------
const Drop: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const n = L.chars.length;
  return (
    <>
      <Cam pos={new THREE.Vector3(0, 2.2 - 1.9 * out3(ramp(t, a, a + 1.3)), CZ - 0.8 * ramp(t, a, b))} look={new THREE.Vector3(0, 0.35, 0)} />
      {L.chars.map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.5;
        const u = ramp(t, a + s0, a + s0 + 0.55);
        // 落ちて2回弾む
        const fall = u < 0.6 ? 1 - Math.pow(u / 0.6, 2) : Math.abs(Math.sin((u - 0.6) / 0.4 * Math.PI * 1.5)) * 0.14 * (1 - (u - 0.6) / 0.4);
        const pout = ramp(t, b - 0.4 + c.i * 0.01, b + 0.05);
        const sq = u > 0.55 && u < 0.7 ? 1 - 0.18 * Math.sin((u - 0.55) / 0.15 * Math.PI) : 1;
        return <Glyph key={c.i} c={c} pos={[c.x, c.y + 9 * fall - 6 * pout * pout, 0]} rot={[0, 0, (rnd(c.i + 3) - 0.5) * 0.5 * fall]} s={sq} o={cl(u * 4) * (1 - pout)} depth={10} sheen={0.5 * sweep(t, a + 0.95, c.x)} />;
      })}
      {/* 着地の砂ぼこり */}
      {L.chars.map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.5;
        const g = t - (a + s0 + 0.33);
        if (g < 0 || g > 0.6) return null;
        return <mesh key={`d${c.i}`} position={[c.x, c.y - c.cell * 0.5, 0.1]} rotation={[-1.35, 0, 0]}><ringGeometry args={[c.cell * 0.15 + g * 1.4, c.cell * 0.18 + g * 1.5, 24]} /><meshBasicMaterial color="#ffe2b8" transparent opacity={0.3 * (1 - g / 0.6)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>;
      })}
    </>
  );
};

// ---------- 6. 行が左右から滑り込み、光の線が走る ----------
const Slice: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const cutAt = a + 0.75;
  const lineX = -16 + 32 * ramp(t, cutAt - 0.1, cutAt + 0.25);
  return (
    <>
      <Cam pos={new THREE.Vector3(0.8 * Math.sin((t - a) * 0.8), 0.25, CZ - 1.2 * out3(ramp(t, a, b)))} />
      {L.chars.map((c) => {
        const dir = c.row % 2 ? 1 : -1;
        const q = out3(ramp(t, a + c.row * 0.12, a + c.row * 0.12 + 0.6));
        const pout = ramp(t, b - 0.4, b + 0.05);
        const dx = dir * 22 * (1 - q) - dir * 18 * pout * pout;
        return (
          <React.Fragment key={c.i}>
            <Glyph c={c} pos={[c.x + dx, c.y, 0]} o={cl(q * 3) * (1 - pout)} depth={8} sheen={0.9 * Math.exp(-Math.pow((c.x - lineX) / 0.9, 2)) * q} />
            {/* 残像 */}
            {q < 0.98 && [1, 2, 3].map((k) => <Glyph key={k} c={c} pos={[c.x + dx + dir * k * 1.1 * (1 - q) * 3, c.y, -0.05 * k]} o={0.18 * (1 - q) / k} depth={0} />)}
          </React.Fragment>
        );
      })}
      {/* 走る光の線 */}
      {t > cutAt - 0.1 && t < cutAt + 0.45 && L.rowY.map((y, ri) => (
        <mesh key={ri} position={[lineX - 3, y - L.cell * 0.62, 0.2]}><planeGeometry args={[8, 0.035]} /><meshBasicMaterial color={KEY19B} transparent opacity={0.9 * (1 - ramp(t, cutAt + 0.2, cutAt + 0.45))} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
      ))}
    </>
  );
};

// ---------- 7. 画面いっぱいから叩きつけられる ----------
const Zoom: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const hit = a + 0.32;
  const q = ramp(t, a, hit);
  const ti = Math.max(0, t - hit);
  const s = 1 + 5 * Math.pow(1 - q, 2.2);
  const shake = t > hit ? Math.sin(ti * 80) * Math.exp(-ti * 10) * 0.3 : 0;
  const pout = ramp(t, b - 0.35, b + 0.05);
  return (
    <>
      <Cam pos={new THREE.Vector3(shake, shake * 0.5, CZ - 0.6 * out3(ramp(t, hit, b)))} />
      <group scale={s * (1 + 0.6 * pout * pout)}>
        {L.chars.map((c) => <Glyph key={c.i} c={c} pos={[c.x, c.y, 0]} o={cl(q * 2.2) * (1 - pout)} depth={14} sheen={0.7 * Math.exp(-ti * 5) * (t > hit ? 1 : 0)} />)}
      </group>
      {/* 衝撃の輪 */}
      {t > hit && ti < 0.8 && [0, 0.12].map((d, k) => {
        const g = Math.max(0, ti - d);
        return <mesh key={k} position={[0, 0.35, -0.5]}><ringGeometry args={[1 + g * 18, 1.15 + g * 18.5, 64]} /><meshBasicMaterial color={k ? KEY19B : '#ffffff'} transparent opacity={0.5 * (1 - g / 0.8)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>;
      })}
    </>
  );
};

// ---------- 8. 1文字ずつカードが裏返る ----------
const Spin: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const n = L.chars.length;
  return (
    <>
      <Cam pos={new THREE.Vector3(2.4 - 2.4 * out3(ramp(t, a, a + 1.6)), 0.4, CZ - 0.5)} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[-4, 5, 10]} intensity={1.1} />
      {L.chars.map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.6;
        const q = backOut(ramp(t, a + s0, a + s0 + 0.5));
        const pout = ramp(t, b - 0.45 + c.i * 0.015, b + 0.05);
        const ry = Math.PI * (1 - q) + Math.PI / 2 * pout;
        return (
          <group key={c.i} position={[c.x, c.y, 0]} rotation={[0, ry, 0]}>
            <mesh position={[0, 0, -0.06]}><boxGeometry args={[c.cell * 0.98, c.cell * 1.12, 0.08]} /><meshStandardMaterial color={c.key ? '#3a120a' : '#1a1e28'} metalness={0.6} roughness={0.35} transparent opacity={0.85 * cl(q * 3) * (1 - pout)} /></mesh>
            <Glyph c={{...c, x: 0, y: 0}} pos={[0, 0, 0.0]} depth={0} o={(Math.cos(ry) > 0 ? 1 : 0) * (1 - pout)} />
          </group>
        );
      })}
    </>
  );
};

// ---------- 9. 光の水面から浮かび上がる ----------
const Rise: React.FC<{t: number; x: T21; L: ReturnType<typeof layout>}> = ({t, x, L}) => {
  const {a, b} = x;
  const n = L.chars.length;
  const base = Math.min(...L.rowY) - L.cell * 0.62;
  const pout = ramp(t, b - 0.45, b + 0.05);
  const w = Math.max(...L.rowW) + L.cell * 2;
  return (
    <>
      <Cam pos={new THREE.Vector3(Math.sin((t - a) * 0.5) * 1.2, -0.6 + 0.9 * out3(ramp(t, a, b)), CZ - 1)} look={new THREE.Vector3(0, 0.2, 0)} />
      {L.chars.map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.55 + (L.rowY.length - 1 - c.row) * 0.1;
        const q = out3(ramp(t, a + s0, a + s0 + 0.8));
        const y = c.y - (1 - q) * (c.y - base + L.cell * 1.1);
        return <Glyph key={c.i} c={c} pos={[c.x, y + Math.sin(t * 2 + c.i) * 0.02, 0]} o={cl(q * 1.6) * (1 - pout)} depth={6} sheen={0.6 * (1 - q)} />;
      })}
      {/* 水面の光の線と波紋 */}
      <mesh position={[0, base, 0.05]}><planeGeometry args={[w, 0.03]} /><meshBasicMaterial color={KEY19B} transparent opacity={0.8 * ramp(t, a, a + 0.3) * (1 - ramp(t, a + 1.4, a + 2.2)) * (1 - pout)} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
      {L.chars.filter((_, k) => k % 3 === 0).map((c) => {
        const s0 = (c.i / Math.max(1, n - 1)) * 0.55;
        const g = t - (a + s0);
        if (g < 0 || g > 1.0) return null;
        return <mesh key={`r${c.i}`} position={[c.x, base, 0]} rotation={[-Math.PI / 2.4, 0, 0]}><ringGeometry args={[0.1 + g * 1.4, 0.13 + g * 1.45, 32]} /><meshBasicMaterial color="#ffe6c4" transparent opacity={0.4 * (1 - g)} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>;
      })}
    </>
  );
};

export const Telop3D: React.FC<{t: number; x: T21; fx: FX3}> = ({t, x, fx}) => {
  const L = useMemo(() => layout(x), [x.a]); // eslint-disable-line react-hooks/exhaustive-deps
  if (t < x.a - 0.05 || t > x.b + 0.05) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', filter: 'drop-shadow(0 8px 26px rgba(0,0,0,0.7))'}}>
      <ThreeCanvas width={W} height={H} gl={{antialias: true, preserveDrawingBuffer: true, alpha: true}}>
        {fx === 'fly' && <Fly t={t} x={x} L={L} />}
        {fx === 'flip' && <Flip t={t} x={x} L={L} />}
        {fx === 'dust' && <Dust t={t} x={x} L={L} />}
        {fx === 'glass' && <Glass t={t} x={x} />}
        {fx === 'drop' && <Drop t={t} x={x} L={L} />}
        {fx === 'slice' && <Slice t={t} x={x} L={L} />}
        {fx === 'zoom' && <Zoom t={t} x={x} L={L} />}
        {fx === 'spin' && <Spin t={t} x={x} L={L} />}
        {fx === 'rise' && <Rise t={t} x={x} L={L} />}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
