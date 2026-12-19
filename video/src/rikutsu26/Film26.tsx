// 恋と欲の化学 rikutsu-026「承認欲求の最終解答」全編の映像エンジン（社長 2026-12-18「全編制作に進んで」）。
// 冒頭（Open26）の世界観・部品をそのまま使い、章ごとに「場面（Beat）」の並びだけを書けば映像になる作り。
// ・場面は舞台（st）＋カメラの動き（cam）＋舞台に出す言葉や人（args）。台本の行 ID と語で時刻を指定する（'a012:語'）。
// ・強調テロップは 3D 演出（fly／flip／dust／glass）を順に使い分ける。
// ・字幕は常に出す（社長 2026-12-19「字幕はテロップと重複しているところに限らず出してください」。2026-12-18 の「被るなら字幕は不要」を置き換え）。
// ・強調テロップの演出は9種（Telop3D）を章ごとにずらして順に使い、同じ演出が続かないようにする（社長 2026-12-19「強調テロップの演出がいつも同じ」）。
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {cl, ramp, out3, useFonts, Subs, EndCard} from '../rikutsu10/Kit10';
import {KEY19B, win, Letterbox, FilmLook, t19win} from '../rikutsu19/Kit19';
import {T21} from '../rikutsu21/Kit21';
import {Telop3D, FX3} from '../rikutsu22/Telop3D';
import {ChatScene, GamesScene, DopaScene, DrainItems} from './Scenes26b';
import {TempoScene} from './Scenes20';
import {Body26Props, V, mix, sm, rnd, SERIF_C, SANS_C, LQ, Liq, Cam, CamRig, canvasTex, dotTex, TextBoard, Halo, Shaft, Dust, Floor, Flasky3D, Crowd, Phone, Burst, Plaque, plaqueRows, Tablet, RuleBook, Orbiters, Archive, TitleCard} from './Open26';

const W = 1920, H = 1080;
type V3 = [number, number, number];
export type C = {t: number; at: (spec: string) => number; end: (id: string) => number; a: number; b: number; u: number};
type Who = 'hero' | 'her' | 'rival' | 'grey' | 'phone';
export type Say = {s: string; at: string; who?: 'L' | 'R' | 'C'; to?: string};
export type Beat = {
  from: string;            // 行 ID（その行の頭の 0.3 秒前で切り替わる）または 'id:語'
  st: Stage;
  cam?: CamK;
  cut?: 'black' | 'whip' | 'flash';
  var?: number;
  args?: Record<string, any>;
};
type CamK = 'push' | 'pull' | 'orbitL' | 'orbitR' | 'low' | 'high' | 'drift' | 'close' | 'wide' | 'crane' | 'still';
export type Stage = 'chap' | 'word' | 'duo' | 'crowd' | 'list' | 'ai' | 'brain' | 'battery' | 'rank' | 'cafe' | 'mirror' | 'bomb' | 'signal' | 'folder' | 'phone' | 'scale' | 'rules' | 'tabs' | 'lab' | 'fan' | 'end' | 'chat' | 'games' | 'dopa' | 'title' | 'tempo';
export type Tel = {at: string; to?: string; rows: [string, boolean][][]; fx?: FX3; size?: number};

// ---------------------------------------------------------------- カメラ
const camOf = (k: CamK, c: C, f: V3, d: number, ph = 0): Cam => {
  const e = Easing.inOut(Easing.cubic)(cl(c.u));
  const sh = 0.01, t = c.t;
  const sx = (Math.sin(t * 0.9 + ph) + Math.sin(t * 2.3) * 0.4) * sh, sy = (Math.sin(t * 1.3 + 1) + Math.sin(t * 2.9) * 0.3) * sh;
  const F = V(...f);
  const P = (p0: V3, p1: V3, l0: V3 = [0, 0, 0], l1: V3 = [0, 0, 0], f0 = 34, f1 = f0): Cam => ({
    pos: V(...p0).lerp(V(...p1), e).multiplyScalar(d / 10).add(F).add(V(sx, sy, 0)),
    look: V(...l0).lerp(V(...l1), e).add(F), fov: mix(f0, f1, e)});
  switch (k) {
    case 'push': return P([0.6, 0.9, 11], [0.2, 0.6, 8.2], [0, 0, 0], [0, 0, 0], 34, 31);
    case 'pull': return P([0.2, 0.5, 7.6], [0.8, 1.6, 11.5], [0, 0, 0], [0, 0.2, 0], 31, 35);
    case 'orbitL': { const a = mix(-0.55, 0.1, e); return {pos: V(Math.sin(a) * d, 1.2 * d / 10, Math.cos(a) * d).add(F).add(V(sx, sy, 0)), look: F.clone(), fov: 33}; }
    case 'orbitR': { const a = mix(0.55, -0.1, e); return {pos: V(Math.sin(a) * d, 1.4 * d / 10, Math.cos(a) * d).add(F).add(V(sx, sy, 0)), look: F.clone(), fov: 33}; }
    case 'low': return P([-1.5, -0.9, 9.5], [1.2, -0.7, 8.6], [0, 0.5, 0], [0, 0.6, 0], 36, 34);
    case 'high': return P([0, 7.5, 8], [1.5, 6.2, 7.2], [0, -0.4, 0], [0, -0.2, 0], 36, 33);
    case 'close': return P([0.5, 0.3, 7.6], [0.15, 0.25, 6.9], [0, 0, 0], [0, 0, 0], 32, 30);
    case 'wide': return P([-2.2, 2.2, 15], [2.2, 1.8, 14], [0, 0, 0], [0, 0, 0], 38, 37);
    case 'still': return P([0.35, 0.15, 10.4], [-0.35, 0.05, 9.7], [0, 0, 0], [0, 0, 0], 33, 33);
    case 'crane': return P([0, -0.3, 9.6], [0, 4.4, 10.5], [0, 0.4, 0], [0, -0.3, 0], 35, 36);
    default: return P([-1.2, 0.8, 10], [1.2, 0.9, 9.6], [0, 0, 0], [0, 0, 0], 34, 34);
  }
};

// ---------------------------------------------------------------- 小物
const norm = (s: string) => s.replace(/[「」『』、。！？…\s（）]/g, '');
const shares = (a: string, b: string, n = 4) => {
  const x = norm(a), y = norm(b);
  if (x.length < n || y.length < n) return x.length >= 2 && y.includes(x) && x.length === y.length;
  for (let i = 0; i + n <= x.length; i++) if (y.includes(x.slice(i, i + n))) return true;
  return false;
};
const textsOf = (o: any): string[] => {
  if (o == null) return [];
  if (typeof o === 'string') return [o];
  if (Array.isArray(o)) return o.flatMap(textsOf);
  if (typeof o === 'object') return Object.entries(o).filter(([k]) => !['at', 'to', 'who', 'col', 'tint', 'q', 'focus'].includes(k)).flatMap(([, v]) => textsOf(v));
  return [];
};
/** 言葉の札：at の時刻に浮かび上がる。 */
// 強調の言葉の出方を毎回変える（社長 2026-12-18「毎回このテロップの演出が同じで飽きる」）。文字と時刻から8種のどれかを決める
const hashS = (x: string) => { let h = 7; for (let i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) >>> 0; return h; };
const Word: React.FC<{c: C; s: string; at: string; p: V3; hgt?: number; col?: string; grad?: [string, string]; glow?: string; font?: string; sweep?: boolean; to?: string}> = ({c, s, at, p, hgt = 0.6, col, grad, glow = '#ff9a3a', font = SERIF_C, to}) => {
  const a = c.at(at); const out = to ? 1 - ramp(c.t, c.at(to), c.at(to) + 0.4) : 1;
  const m = hashS(s + at) % 8;
  const e = out3(ramp(c.t, a - 0.1, a + (m === 3 ? 0.9 : 0.7))); const r = 1 - e;
  let x = p[0], y = p[1], z = p[2], h = hgt, rot: [number, number, number] = [0, 0, 0], o = ramp(c.t, a - 0.1, a + 0.45);
  if (m === 0) y -= 0.25 * r;                                    // 下から浮かぶ
  else if (m === 1) z -= 3.5 * r;                                // 奥から迫る
  else if (m === 2) x -= 2.2 * r;                                // 左から流れ込む
  else if (m === 3) rot = [0, r * 1.5, 0];                       // カードがめくれる
  else if (m === 4) h *= 1 + 0.45 * r;                           // 大きく出て締まる
  else if (m === 5) rot = [-1.1 * r, 0, 0];                     // 手前に倒れて起き上がる（点滅は使わない：社長 2026-12-19「点滅するテロップが使いまわされていて飽きる」）
  else if (m === 6) y += 0.6 * r;                                // 上から降りる
  else rot = [0, 0, -0.28 * r];                                  // 傾いて立ち直る
  return <TextBoard s={s} o={{size: 110, font, col: col ?? '#fff3e0', grad, glow}} p={V(x, y, z)} hgt={h} op={o * out} rot={rot} />;
};
const qOf = (w?: string): Liq => LQ[(w ?? 'hero') as Who] ?? LQ.hero;

// ---------------------------------------------------------------- 舞台
let brainGeo: THREE.BufferGeometry | null = null;
// 脳（横から見た形）：前後に長い楕円体に、しわ（脳回）、左右を分ける溝、小脳と脳幹を足す。社長 2026-12-18「脳の形っぽくして」
const brainMain = () => {
  if (!brainGeo) {
    const g = new THREE.SphereGeometry(1, 160, 110); const P = g.attributes.position as THREE.BufferAttribute; const v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i);
      const {x, y, z} = v;
      // しわ：向きの違う波を重ねて、曲がりくねった溝を作る
      const gy = Math.sin(x * 13.0 + Math.sin(y * 7.0) * 2.2) * Math.sin(y * 12.0 + Math.sin(z * 9.0) * 2.0) + 0.7 * Math.sin(z * 15.0 + Math.sin(x * 6.0) * 2.4);
      let r = 1 + 0.05 * Math.sign(gy) * Math.pow(Math.abs(gy), 0.6);
      r -= 0.16 * Math.exp(-(z * z) / 0.004) * Math.max(0, y + 0.2);       // 左右を分ける深い溝（上側）
      r -= 0.07 * Math.exp(-Math.pow(y + 0.05 - 0.35 * x, 2) / 0.006) * (x > -0.2 ? 1 : 0); // 横の溝（シルビウス裂）
      v.multiplyScalar(r);
      v.set(v.x * 1.32, v.y * (v.y < 0 ? 0.72 : 0.92), v.z * 1.02);       // 前後に長く、底は平たく
      P.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals(); brainGeo = g;
  }
  return brainGeo;
};
let cerebGeo: THREE.BufferGeometry | null = null;
const cereb = () => {
  if (!cerebGeo) {
    const g = new THREE.SphereGeometry(1, 80, 60); const P = g.attributes.position as THREE.BufferAttribute; const v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); v.multiplyScalar(1 + 0.04 * Math.sin(v.y * 28)); P.setXYZ(i, v.x, v.y, v.z); }   // 小脳の細かい横じま
    g.computeVertexNormals(); cerebGeo = g;
  }
  return cerebGeo;
};
const BrainCloud: React.FC<{col: string; xray?: number; glow?: number}> = ({col, xray = 0, glow = 0.35}) => {
  const mat = (k: number) => xray > 0.5
    ? <meshBasicMaterial color="#bfe8ff" wireframe transparent opacity={0.22 * k} toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} />
    : <meshStandardMaterial color="#e8a7b4" roughness={0.55} metalness={0.05} emissive={col} emissiveIntensity={glow * k} />;
  return (
    <group scale={1.45}>
      <mesh geometry={brainMain()}>{mat(1)}</mesh>
      <mesh geometry={cereb()} position={[-0.95, -0.55, 0]} scale={[0.42, 0.3, 0.62]}>{mat(0.8)}</mesh>
      <mesh position={[-0.55, -0.85, 0]} rotation={[0, 0, 0.35]}><cylinderGeometry args={[0.13, 0.1, 0.6, 24]} />{mat(0.7)}</mesh>
    </group>
  );
};
const Stage3D: React.FC<{c: C; bt: Beat}> = ({c, bt}) => {
  const {t} = c;
  const A = bt.args ?? {};
  const tint = A.tint ?? '#ffcf9a';
  const env = (spot = true) => (
    <>
      {spot && <spotLight position={[0, 10, 5]} angle={0.5} penumbra={1} intensity={60} color={tint} />}
      {spot && <Shaft p={V(0, 9, 0)} h={9} r={3.4} col={tint} o={0.8} />}
      <Floor c={V(0, 0, 0)} pool={1} />
      <Dust t={t} c={V(0, 0, -2)} n={420} spread={[18, 8, 12]} col={tint} size={0.05} o={0.7} seed={(c.a * 7) | 0} />
    </>
  );
  switch (bt.st) {
    case 'chap': {
      const a = c.a;
      return (
        <>
          <pointLight position={[0, 1, 4]} intensity={18 * ramp(t, a + 1, a + 2)} distance={16} color={tint} />
          <Dust t={t} c={V(0, -4, -4)} n={900} spread={[26, 10, 14]} col={tint} size={0.06} o={ramp(t, a, a + 1.5)} seed={7} />
          <Dust t={t} c={V(0, -4, -2)} n={260} spread={[18, 10, 6]} col="#ff3b55" size={0.08} o={ramp(t, a + 0.6, a + 2)} seed={9} />
          <mesh position={[0, 0, -3]} rotation={[0, 0, t * 0.08]}><torusGeometry args={[4.2, 0.01, 8, 200]} /><meshBasicMaterial color={tint} transparent opacity={0.35 * ramp(t, a + 1, a + 2)} toneMapped={false} /></mesh>
          <mesh position={[0, 0, -3.2]} rotation={[0, 0, -t * 0.05]}><torusGeometry args={[4.9, 0.006, 8, 200, 4.6]} /><meshBasicMaterial color="#ff6a4a" transparent opacity={0.25 * ramp(t, a + 1.2, a + 2.2)} toneMapped={false} /></mesh>
        </>
      );
    }
    case 'word': {
      // 大きな言葉（行ごとに at で出る）＋任意で主人公
      const words: {s: string; at: string; to?: string; key?: boolean}[] = A.words ?? [];
      const n = words.length;
      return (
        <>
          {env()}
          {words.map((w, i) => (
            <Word key={i} c={c} s={w.s} at={w.at} to={w.to} p={[0, 3.2 + (n - 1) * 0.5 - i * 1.0, -0.5]} hgt={A.hgt ?? (n > 2 ? 0.7 : 0.85)} grad={w.key ? ['#ffe3a6', '#e0283c'] : ['#fff6e8', '#d9c6a6']} glow={w.key ? '#ff7a3a' : '#ffb070'} sweep />
          ))}
          {A.fig && <Flasky3D t={t} p={V(A.figX ?? 0, 0, 2.2)} q={qOf(A.fig)} glow={A.glow ?? 0.4} droop={A.droop ?? 0} rot={A.figRot ?? 0} />}
        </>
      );
    }
    case 'duo': {
      // 主人公（左）・彼女（中）・別の男（右）。台詞の札（says）は話す人の上に出る。
      const says: Say[] = A.says ?? [];
      const turn = A.turnAt ? ramp(t, c.at(A.turnAt), c.at(A.turnAt) + 1.2) : 0;
      const grey = A.greyAt ? ramp(t, c.at(A.greyAt), c.at(A.greyAt) + 0.8) : 0;
      const pos: Record<string, V3> = {L: [-1.8, 0, 0.4], C: [0.2, 0, -0.2], R: [2.4, 0, 0.2]};
      const herGlow = A.herGlowAt ? ramp(t, c.at(A.herGlowAt), c.at(A.herGlowAt) + 1) : 0;
      return (
        <>
          {env()}
          <spotLight position={[-3, 7, 3]} angle={0.35} penumbra={1} intensity={30} color="#ff9a7a" />
          {A.hero !== false && <Flasky3D t={t} p={V(...pos.L)} q={grey > 0.5 ? LQ.grey : qOf(A.heroQ)} glow={(A.heroGlow ?? 0.45) * (1 - grey)} droop={grey * 1.6 + (A.droop ?? 0)} talk={A.talk ?? 0.5} rot={0.75} phone={A.heroPhone ?? 0} />}
          {A.her !== false && <Flasky3D t={t} p={V(...pos.C)} q={LQ.her} s={0.94} glow={0.3 + 0.9 * herGlow} rot={mix(-0.7, 0.8, sm(turn)) * (A.rival ? 1 : -1)} ph={1.3} phone={A.herPhone ?? 0} />}
          {A.rival && <Flasky3D t={t} p={V(...pos.R)} q={qOf(A.rival === true ? 'rival' : A.rival)} glow={0.35 + 0.5 * turn} rot={-0.8} ph={2.1} />}
          {says.map((x, i) => {
            const a = c.at(x.at); const b = x.to ? c.at(x.to) : says[i + 2] ? c.at(says[i + 2].at) - 0.35 : c.b;
            const o = win(t, a - 0.1, b + 0.3, 0.35);
            const p = pos[x.who ?? 'L'];
            return <Plaque key={i} s={x.s} p={V(mix(p[0], 0, 0.45), 2.75 + (i % 2) * (says.some((y) => plaqueRows(y.s) > 1) ? 0.98 : 0.72) + 0.15 * (1 - out3(ramp(t, a - 0.1, a + 0.7))), p[2] + 0.6)} hgt={0.56} o={o} glow={x.who === 'C' ? '#ff6f98' : '#ff9a5a'} />;
          })}
          {A.thought && <Word c={c} s={A.thought.s} at={A.thought.at} to={A.thought.to} p={[0.2, 3.0, -0.4]} hgt={0.6} grad={['#fff2e0', '#ffc070']} sweep />}
        </>
      );
    }
    case 'crowd': {
      const burn = A.burnAt ? ramp(t, c.at(A.burnAt), c.at(A.burnAt) + 1.5) : (A.burn ?? 0.35);
      return (
        <>
          <hemisphereLight args={['#9fb4e0', '#0a0a10', 0.9]} />
          <spotLight position={[0, 14, 6]} angle={0.7} penumbra={1} intensity={260} color="#9fb4e0" />
          <spotLight position={[0, 8, 5]} angle={0.16} penumbra={0.8} intensity={120} color="#ffc28a" />
          <Floor c={V(0, 0, 0)} pool={0.6} />
          <Crowd t={t} c={V(0, 0, -1.5)} n={A.n ?? 280} rows={14} q={LQ.grey} burn={burn} phone={A.phone ?? 1} dim={A.dim ?? 0} />
          {A.hero !== false && <Flasky3D t={t} p={V(0, 0, 2.2)} q={qOf(A.heroQ)} glow={0.5} rot={A.heroRot ?? 0} phone={A.heroPhone ?? 0} />}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 3.9, -1.5]} hgt={0.8} grad={['#fff0dc', '#ffb070']} sweep />}
        </>
      );
    }
    case 'list': {
      // 番号つきの石柱（1つ目〜）。今の項目だけ光る。
      const items: {n: string; s: string; at: string}[] = A.items ?? [];
      const cur = items.reduce((k, it, i) => (t >= c.at(it.at) - 0.2 ? i : k), -1);
      const N = items.length;
      return (
        <>
          {env(false)}
          <spotLight position={[0, 10, 6]} angle={0.7} penumbra={1} intensity={30} color={tint} />
          {items.map((it, i) => {
            const x = (i - (N - 1) / 2) * (N > 4 ? 2.3 : N > 3 ? 3.2 : 3.6);
            const a = c.at(it.at);
            const up = out3(ramp(t, Math.min(a - 0.4, c.a + i * 0.25), Math.min(a - 0.4, c.a + i * 0.25) + 1.1));
            const on = i === cur ? 1 : 0.35;
            const col = i === cur ? '#ffb347' : '#8a8f9c';
            return (
              <group key={i} position={[x, 0, (bt.var ?? 0) % 2 ? -Math.abs(i - (N - 1) / 2) * 0.9 : 0]} rotation={[0, (bt.var ?? 0) % 2 ? -(i - (N - 1) / 2) * 0.2 : 0, 0]}>
                <mesh position={[0, -1.6 + 3.2 * up, 0]}><boxGeometry args={[N > 4 ? 2.1 : N > 3 ? 2.9 : 3.3, 3.2, 0.5]} /><meshStandardMaterial color="#15161c" roughness={0.35} metalness={0.6} emissive={col} emissiveIntensity={0.06 * on} /></mesh>
                <mesh position={[0, 3.25 * up + 0.02, 0.26]}><planeGeometry args={[2.3, 0.02]} /><meshBasicMaterial color={col} toneMapped={false} transparent opacity={up} /></mesh>
                <TextBoard s={it.n} o={{size: 90, font: SANS_C, col: i === cur ? '#ffcf8a' : '#c9cdd6', glow: i === cur ? '#ff8a3a' : undefined}} p={V(0, -1.6 + 3.2 * up + 0.95, 0.27)} hgt={0.5} op={up} />
                <TextBoard s={it.s} o={{size: 110, font: SERIF_C, col: i === cur ? '#fff3e0' : '#a7acb8', glow: i === cur ? '#ff7a3a' : undefined}} p={V(0, -1.6 + 3.2 * up + 0.0, 0.27)} hgt={it.s.length > 6 ? 0.44 : 0.62} op={up} />
                {i === cur && <Halo p={V(0, 3.4, 0.4)} col="#ff9a3a" r={0.5} o={0.4} />}
              </group>
            );
          })}
          {A.title && <Word c={c} s={A.title} at={bt.from} p={[0, 4.1, -1]} hgt={0.6} grad={['#fff6e8', '#d9c6a6']} />}
        </>
      );
    }
    case 'ai': {
      // 24時間しゃべり続ける AI の光の核。褒め言葉の札が流れ出し、角砂糖（人工甘味料）が降る。
      const praise: string[] = A.praise ?? ['すごいですね！', 'あなたは正しい', '素晴らしい！', '共感します', 'その通りです', '頑張ってますね'];
      const sugar = A.sugar ? ramp(t, c.at(A.sugar), c.at(A.sugar) + 1) : 0;
      return (
        <>
          {env(false)}
          <pointLight position={[0, 2.4, 0]} intensity={30} distance={12} color="#7fe8ff" />
          <group position={[0, 2.4, -1.2]} rotation={[t * 0.3, t * 0.5, 0]}>
            <mesh><icosahedronGeometry args={[0.8, 1]} /><meshStandardMaterial color="#7fe8ff" emissive="#7fe8ff" emissiveIntensity={1.4} wireframe toneMapped={false} /></mesh>
            <mesh><icosahedronGeometry args={[0.55, 3]} /><meshStandardMaterial color="#c9fbff" emissive="#9ff3ff" emissiveIntensity={2} toneMapped={false} /></mesh>
            {[0, 1, 2].map((k) => <mesh key={k} rotation={[k * 1.1, k * 0.7, 0]}><torusGeometry args={[1.2 + k * 0.18, 0.012, 8, 120]} /><meshBasicMaterial color="#9ff3ff" transparent opacity={0.6} toneMapped={false} /></mesh>)}
          </group>
          <Halo p={V(0, 2.4, -1.2)} col="#7fe8ff" r={1.0} o={0.8} />
          {Array.from({length: 10}, (_, i) => {
            const ph = ((t * 0.32 + i / 10) % 1);
            const ang = i * 2.39;
            const p = V(Math.cos(ang) * (0.8 + ph * 4.2), 2.4 + Math.sin(ang * 1.3) * ph * 1.4, -1.2 + ph * 4.5);
            return <Plaque key={i} s={praise[i % praise.length]} p={p} hgt={0.3} o={Math.sin(Math.PI * ph) * 0.95} glow="#7fe8ff" col="#eafcff" />;
          })}
          {sugar > 0 && Array.from({length: 40}, (_, i) => {
            const u = ((t * 0.5 + rnd(i)) % 1);
            return <mesh key={i} position={[(rnd(i + 3) - 0.5) * 8, 6 - u * 7, (rnd(i + 5) - 0.5) * 4 + 1]} rotation={[t + i, t * 1.3 + i, 0]}><boxGeometry args={[0.16, 0.16, 0.16]} /><meshStandardMaterial color="#ffffff" roughness={0.9} emissive="#ffffff" emissiveIntensity={0.25} transparent opacity={sugar * Math.min(1, u * 4)} /></mesh>;
          })}
          {A.fig !== false && <Flasky3D t={t} p={V(A.figX ?? 1.8, 0, 1.6)} q={qOf(A.fig ?? 'her')} s={0.95} glow={0.6} rot={-0.9} phone={1} ph={0.7} />}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 4.0, -0.5]} hgt={0.75} grad={['#eafcff', '#7fe8ff']} glow="#3ad0ff" sweep />}
        </>
      );
    }
    case 'brain': {
      // 横から見た脳。l1/l2 があるときだけ、2本の線（例：予測と現実）が sync の時刻で1本に重なる図を出す。
      // beams があるときは、その名前の光の流れが左から脳へ流れ込む。xray は透けて見える（レントゲン）表現。
      const sync = A.sync ? sm(ramp(t, c.at(A.sync), c.at(A.sync) + 1.6)) : (A.synced ? 1 : 0);
      const waves = !!A.l1 && !A.beams && !A.xray;
      const bx = waves ? -4.4 : 0, by = waves ? 1.4 : 2.0, bz = waves ? -0.6 : -1.0;
      const pts = 140, X0 = -2.3, X1 = 4.0;
      const wy = (x: number, ph: number) => 1.3 + Math.sin(x * 1.3 + t * 1.6 + ph) * 0.75 * (1 - sync) + Math.sin(x * 0.7 + t) * 0.1;
      const wave = (ph: number) => Array.from({length: pts}, (_, i) => { const x = X0 + (i / (pts - 1)) * (X1 - X0); return V(x, wy(x, ph), 0); });
      const line = (p: THREE.Vector3[], col: string) => {
        const g = new THREE.BufferGeometry().setFromPoints(p);
        return <line><primitive object={g} attach="geometry" /><lineBasicMaterial color={col} transparent opacity={0.95} toneMapped={false} linewidth={2} /></line>;
      };
      const beams: string[] = A.beams ?? [];
      const bcol = ['#ffc861', '#ff7fa8', '#8fd0ff'];
      return (
        <>
          {env(false)}
          <directionalLight position={[3, 5, 6]} intensity={1.4} color="#ffe8f0" />
          <group position={[bx, by, bz]} rotation={[0.08, -0.35 + Math.sin(t * 0.25) * 0.35, 0]} scale={waves ? 0.62 : 1.15}>
            <BrainCloud col={sync > 0.5 || beams.length ? '#ffb347' : '#ff5a7a'} xray={A.xray ? 1 : 0} glow={0.25 + 0.4 * sync} />
          </group>
          <Halo p={V(bx, by, bz)} col={A.xray ? '#8fd0ff' : sync > 0.5 ? '#ffb347' : '#ff5a7a'} r={2.2} o={0.3 + 0.3 * sync} />
          {waves && <>
            {line(wave(0), '#ffc861')}
            {line(wave(2.4), '#ff6f98')}
            {/* 2本の差（ズレ）を縦の点線で見せる。重なると消える */}
            {Array.from({length: 9}, (_, i) => { const x = X0 + 0.4 + i * 0.68; const y1 = wy(x, 0), y2 = wy(x, 2.4);
              return <mesh key={i} position={[x, (y1 + y2) / 2, -0.01]}><planeGeometry args={[0.03, Math.abs(y1 - y2)]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.35 * (1 - sync)} toneMapped={false} /></mesh>; })}
            <TextBoard s={A.l1} o={{size: 90, font: SANS_C, col: '#ffc861'}} p={V(X1 + 0.85, wy(X1, 0) + 0.18, 0)} hgt={0.5} op={1} />
            <TextBoard s={A.l2} o={{size: 90, font: SANS_C, col: '#ff8aac'}} p={V(X1 + 0.85, wy(X1, 2.4) - 0.18, 0)} hgt={0.5} op={1 - sync} />
            <TextBoard s="ズレ" o={{size: 80, font: SANS_C, col: '#ffffff'}} p={V(0.85, 2.5, 0)} hgt={0.4} op={0.8 * (1 - sync)} />
            <TextBoard s="ぴったり重なる" o={{size: 80, font: SANS_C, col: '#fff0c0', glow: '#ffb347'}} p={V(0.85, 2.0, 0)} hgt={0.42} op={sync} />
          </>}
          {beams.map((b, k) => {
            const y0 = 2.0 + (k - (beams.length - 1) / 2) * 1.5;
            return (
              <group key={k}>
                {Array.from({length: 26}, (_, j) => { const u = ((t * 0.45 + j / 26 + k * 0.13) % 1); const x = mix(-4.6, -1.4, u); const y = mix(y0, by, u * u);
                  return <mesh key={j} position={[x, y, mix(0.5, bz, u)]}><sphereGeometry args={[0.06 * (1 - u * 0.5), 8, 8]} /><meshBasicMaterial color={bcol[k % 3]} transparent opacity={0.9 * Math.sin(Math.PI * u)} toneMapped={false} /></mesh>; })}
                <TextBoard s={b} o={{size: 90, font: SANS_C, col: bcol[k % 3]}} p={V(-4.4, y0 + 0.45, 0.5)} hgt={0.46} op={ramp(t, c.a + k * 0.4, c.a + k * 0.4 + 0.6)} />
              </group>
            );
          })}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[waves ? 0.85 : 0, waves ? 3.6 : -0.3, waves ? 0 : 0.8]} hgt={0.7} grad={['#fff3d6', '#ffb347']} sweep />}
        </>
      );
    }
    case 'battery': {
      const lv = A.from !== undefined ? mix(A.from, A.to ?? A.from, sm(ramp(t, c.at(A.at ?? bt.from), c.at(A.at ?? bt.from) + (A.dur ?? 3)))) : (A.level ?? 0.5);
      const col = lv > 0.55 ? '#7dffb0' : lv > 0.25 ? '#ffc861' : '#ff4a5a';
      return (
        <>
          {env()}
          {A.items && <DrainItems c={c} items={A.items} />}
          <group position={[A.items ? 2.9 : A.figX !== undefined ? 1.4 : 0, 1.55, -0.8]} scale={0.72}>
            <mesh><boxGeometry args={[2.0, 3.6, 1.2]} /><meshStandardMaterial color="#cfe6ff" roughness={0.05} metalness={0.1} transparent opacity={0.12} depthWrite={false} /></mesh>
            <mesh position={[0, 1.95, 0]}><boxGeometry args={[0.8, 0.3, 0.6]} /><meshStandardMaterial color="#8a8f9c" metalness={0.8} roughness={0.3} /></mesh>
            {Array.from({length: 5}, (_, i) => {
              const on = lv * 5 > i + 0.3;
              return <mesh key={i} position={[0, -1.4 + i * 0.7, 0]}><boxGeometry args={[1.7, 0.56, 0.95]} /><meshStandardMaterial color={on ? col : '#1a1c22'} emissive={on ? col : '#000'} emissiveIntensity={on ? 0.9 : 0} toneMapped={!on} /></mesh>;
            })}
            <Halo p={V(0, -1.4 + lv * 3.2, 0.6)} col={col} r={0.8} o={0.4} />
          </group>
          <TextBoard s={A.label ?? '脳のバッテリー'} o={{size: 90, font: SANS_C, col: '#e9eef8'}} p={V(A.items ? 2.9 : A.figX !== undefined ? 1.4 : 0, 3.62, -0.6)} hgt={0.48} />
          {A.figX !== undefined && <Flasky3D t={t} p={V(A.figX, 0, 1.0)} q={qOf(A.fig ?? 'her')} s={0.95} glow={lv} droop={(1 - lv) * 1.2} rot={0.5} />}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 4.3, -0.4]} hgt={0.6} grad={['#fff3e0', col]} sweep />}
        </>
      );
    }
    case 'rank': {
      // 順位の階段（1〜5位）と、階段の外にひとつだけ光る「固有の席」
      const seat = A.seatAt ? ramp(t, c.at(A.seatAt), c.at(A.seatAt) + 1.4) : (A.seat ?? 0);
      const fall = A.fallAt ? ramp(t, c.at(A.fallAt), c.at(A.fallAt) + 1.5) : 0;
      return (
        <>
          {env()}
          {[0, 1, 2, 3, 4].map((i) => (
            <group key={i} position={[-3.6 + i * 1.5, 0, -0.5]}>
              <mesh position={[0, (5 - i) * 0.35, 0]}><boxGeometry args={[1.35, (5 - i) * 0.7, 1.3]} /><meshStandardMaterial color="#20232c" roughness={0.4} metalness={0.5} /></mesh>
              <TextBoard s={`${i + 1}位`} o={{size: 90, font: SANS_C, col: '#c9cdd6'}} p={V(0, (5 - i) * 0.35, 0.67)} hgt={0.34} />
              {i < 4 && <Flasky3D t={t} p={V(0, (5 - i) * 0.7 - (i === A.heroAt ? fall * 2 : 0), 0)} q={i === A.heroAt ? LQ.hero : LQ.grey} s={0.7} glow={0.3} ph={i} />}
            </group>
          ))}
          <group position={[4.4, 0, 0.6]}>
            <mesh position={[0, 0.45, 0]}><boxGeometry args={[0.9, 0.12, 0.9]} /><meshStandardMaterial color="#5a1020" emissive="#ff6a4a" emissiveIntensity={0.6 * seat} roughness={0.3} /></mesh>
            <mesh position={[0, 0.95, -0.42]}><boxGeometry args={[0.9, 1.0, 0.1]} /><meshStandardMaterial color="#5a1020" emissive="#ff6a4a" emissiveIntensity={0.6 * seat} roughness={0.3} /></mesh>
            {[-1, 1].flatMap((k) => [-1, 1].map((j) => <mesh key={`${k}${j}`} position={[0.38 * k, 0.2, 0.38 * j]}><boxGeometry args={[0.08, 0.4, 0.08]} /><meshStandardMaterial color="#2a0a12" /></mesh>))}
            <Shaft p={V(0, 8, 0)} h={8} r={1.3} col="#ffb07a" o={seat} />
            <Halo p={V(0, 0.9, 0)} col="#ff8a5a" r={0.9} o={0.6 * seat} />
            <TextBoard s={A.seatLabel ?? '固有の席'} o={{size: 100, font: SERIF_C, grad: ['#ffe3a6', '#ff6a4a'], glow: '#ff7a3a'}} p={V(0, 2.2, 0)} hgt={0.5} op={seat} />
            {A.herSeat && <Flasky3D t={t} p={V(0, 0.5, 0)} q={LQ.her} s={0.8} glow={0.4 + seat} o={ramp(t, c.at(A.herSeat), c.at(A.herSeat) + 0.6)} rot={-0.6} />}
          </group>
        </>
      );
    }
    case 'cafe': {
      const says: Say[] = A.says ?? [];
      return (
        <>
          <ambientLight intensity={0.25} color="#ffd8b0" />
          <spotLight position={[3, 7, 4]} angle={0.5} penumbra={1} intensity={45} color="#ffcf9a" />
          <pointLight position={[0, 2.4, 0]} intensity={4} distance={6} color="#ffb070" />
          <Floor c={V(0, 0, 0)} col="#1a120c" pool={1} />
          {/* 窓（昼下がりの光） */}
          <mesh position={[0, 3.2, -4.5]}><planeGeometry args={[9, 4.5]} /><meshBasicMaterial color="#ffe3b8" transparent opacity={0.18} toneMapped={false} /></mesh>
          {[-3, -1, 1, 3].map((x) => <mesh key={x} position={[x, 3.2, -4.45]}><boxGeometry args={[0.08, 4.5, 0.05]} /><meshStandardMaterial color="#2a1c12" /></mesh>)}
          <Dust t={t} c={V(0, 0.5, -2)} n={260} spread={[9, 4, 5]} col="#ffe0b0" size={0.04} o={0.8} />
          {/* 丸テーブルとカップ */}
          <mesh position={[0, 0.85, 0]}><cylinderGeometry args={[0.85, 0.85, 0.06, 40]} /><meshStandardMaterial color="#3a2418" roughness={0.4} /></mesh>
          <mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.06, 0.12, 0.84, 12]} /><meshStandardMaterial color="#1a120c" metalness={0.6} /></mesh>
          {[-0.35, 0.35].map((x) => <mesh key={x} position={[x, 0.96, 0.1]}><cylinderGeometry args={[0.09, 0.07, 0.16, 20]} /><meshStandardMaterial color="#f4efe6" roughness={0.3} /></mesh>)}
          <Flasky3D t={t} p={V(-1.25, 0, 0.2)} q={qOf(A.heroQ)} s={0.9} glow={0.4} rot={1.2} talk={A.talk ?? 0.4} />
          <Flasky3D t={t} p={V(1.25, 0, 0.1)} q={LQ.her} s={0.86} glow={A.herGlowAt ? 0.3 + 0.9 * ramp(t, c.at(A.herGlowAt), c.at(A.herGlowAt) + 1) : 0.35} rot={-1.2} ph={1.4} />
          {says.map((x, i) => {
            const a = c.at(x.at); const b = x.to ? c.at(x.to) : says[i + 2] ? c.at(says[i + 2].at) - 0.35 : c.b;
            const o = win(t, a - 0.1, b + 0.3, 0.35);
            const px = x.who === 'C' || x.who === 'R' ? 1.3 : -1.3;
            return <Plaque key={i} s={x.s} p={V(px * 0.6, 2.4 + (i % 2) * (says.some((y) => plaqueRows(y.s) > 1) ? 0.86 : 0.62), 0.8)} hgt={0.48} o={o} glow={x.who === 'C' || x.who === 'R' ? '#ff6f98' : '#ff9a5a'} />;
          })}
        </>
      );
    }
    case 'mirror': {
      // 映す男：主人公が掲げる鏡に、彼女の輪郭が光の線で浮かぶ
      const lit = A.litAt ? ramp(t, c.at(A.litAt), c.at(A.litAt) + 1.5) : 1;
      return (
        <>
          {env()}
          <Flasky3D t={t} p={V(-1.6, 0, 0.6)} q={LQ.hero} glow={0.5} rot={0.6} />
          <group position={[-0.5, 1.7, 0.9]} rotation={[0, 0.6, 0]}>
            <mesh><circleGeometry args={[0.9, 64]} /><meshStandardMaterial color="#c8d6ea" metalness={1} roughness={0.05} emissive="#ffe6c8" emissiveIntensity={0.35 * lit} /></mesh>
            <mesh><torusGeometry args={[0.92, 0.05, 12, 80]} /><meshStandardMaterial color="#c9a25a" metalness={0.9} roughness={0.25} /></mesh>
            <Halo p={V(0, 0, 0.1)} col="#ffe0b0" r={0.8} o={0.6 * lit} />
          </group>
          <Flasky3D t={t} p={V(1.7, 0, 0.1)} q={LQ.her} glow={0.3 + 0.9 * lit} rot={-0.7} ph={1.1} />
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 3.9, -0.8]} hgt={0.62} grad={['#fff3e0', '#ffb070']} sweep />}
        </>
      );
    }
    case 'bomb': {
      // 自爆：主人公の足元からひびが走り、衝撃の輪が広がる
      const a = c.at(A.at ?? bt.from) + 0.2;
      const u = t - a;
      const ring = cl(u / 1.2);
      return (
        <>
          {env()}
          <pointLight position={[0, 1, 1]} intensity={u > 0 ? 40 * Math.exp(-u * 3) : 0} distance={10} color="#ff5a3a" />
          <Flasky3D t={t} p={V(0, 0, 0.6)} q={u > 0.3 ? LQ.grey : LQ.hero} glow={0.4} droop={ramp(u, 0.3, 1.2) * 1.6} rot={0.3} />
          {u > 0 && <mesh position={[0, 0.03, 0.6]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[ring * 4, ring * 4 + 0.08, 80]} /><meshBasicMaterial color="#ff8a5a" transparent opacity={1 - ring} toneMapped={false} /></mesh>}
          {Array.from({length: 9}, (_, i) => {
            const ang = (i / 9) * Math.PI * 2 + rnd(i);
            const len = 3 * cl(u * 1.6) * (0.5 + rnd(i + 2));
            return <mesh key={i} position={[Math.cos(ang) * len / 2, 0.02, 0.6 + Math.sin(ang) * len / 2]} rotation={[-Math.PI / 2, 0, -ang]}><planeGeometry args={[len, 0.03]} /><meshBasicMaterial color="#ff6a3a" transparent opacity={0.9} toneMapped={false} /></mesh>;
          })}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 3.6, -0.8]} hgt={0.62} grad={['#ffe3d0', '#ff4a3a']} glow="#ff3a2a" sweep />}
        </>
      );
    }
    case 'signal': {
      // 撤退サイン：3つの灯（on の番号の灯が赤く点く）
      const on: number = A.on ?? 0;
      const labels: string[] = A.labels ?? ['1', '2', '3'];
      return (
        <>
          {env(false)}
          <spotLight position={[0, 9, 6]} angle={0.6} penumbra={1} intensity={25} color="#ffd0c0" />
          <mesh position={[0, 3, -0.6]}><boxGeometry args={[6.8, 2.0, 0.6]} /><meshStandardMaterial color="#121318" roughness={0.4} metalness={0.6} /></mesh>
          {[0, 1, 2].map((i) => {
            const lit = i + 1 === on ? win(t, c.at(A.at ?? bt.from), c.b + 1, 0.4) : 0;
            return (
              <group key={i} position={[(i - 1) * 2.2, 3, -0.25]}>
                <mesh><circleGeometry args={[0.7, 48]} /><meshStandardMaterial color={lit > 0.1 ? '#ff2a3a' : '#2a1416'} emissive="#ff2a3a" emissiveIntensity={2 * lit} toneMapped={lit < 0.1} /></mesh>
                <Halo p={V(0, 0, 0.2)} col="#ff3a4a" r={1.0} o={lit} />
                <TextBoard s={labels[i]} o={{size: 90, font: SANS_C, col: lit > 0.1 ? '#ffd8d8' : '#8a8f9c'}} p={V(0, -1.35, 0.4)} hgt={0.36} />
              </group>
            );
          })}
          {A.fig !== false && <Flasky3D t={t} p={V(0, 0, 2.4)} q={LQ.hero} glow={0.4} rot={Math.PI} />}
        </>
      );
    }
    case 'folder': {
      const shut = A.shutAt ? ramp(t, c.at(A.shutAt), c.at(A.shutAt) + 1.0) : 0;
      return (
        <>
          <spotLight position={[0, 10, 8]} angle={0.5} penumbra={1} intensity={35} color="#bcc8e0" />
          <Floor c={V(0, 0, 0)} pool={0.5} />
          <Archive t={t} c={V(0, 0, -1)} open={1 - shut} />
          {Array.from({length: 7}, (_, i) => <Flasky3D key={i} t={t} p={V(-2.1 + i * 0.7, 1.8, 0.2 - (i % 2) * 0.5 + (1 - shut) * 2.6 - 1.5)} q={LQ.grey} s={0.55} glow={0.1} ph={i} o={1 - shut} />)}
          {A.hero !== false && <Flasky3D t={t} p={V(2.6, 0, 3.6)} q={qOf(A.heroQ)} glow={0.4} rot={-0.6} />}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 4.0, -1.0]} hgt={0.75} grad={['#e8ecf4', '#8f97a6']} glow="#9aa3b8" sweep />}
        </>
      );
    }
    case 'chat': return <ChatScene c={c} panels={A.panels} word={A.word} />;
    case 'games': return <GamesScene c={c} at={A.at ?? bt.from} dur={A.dur} word={A.word} />;
    case 'dopa': return <DopaScene c={c} word={A.word} q={A.q} />;
    case 'phone': {
      const a = c.at(A.at ?? bt.from);
      return (
        <>
          <ambientLight intensity={0.3} />
          <pointLight position={[0, 0, 4]} intensity={20} distance={12} color="#8fd0ff" />
          <Phone t={t} p={V(0, 0.2, 0)} rot={Math.sin(t * 0.4) * 0.25 - 0.15} glow={0.6} n={6 + Math.floor(ramp(t, c.a, a + 6) * 30)} msgs={A.msgs} />
          <Burst t={t} a={a} p={V(0, 0.2, 0.2)} rate={() => 0.95} o={A.burst ?? 0.7} msgs={A.msgs} />
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 2.4, 1.5]} hgt={0.5} grad={['#eaf6ff', '#8fd0ff']} glow="#3a9aff" sweep />}
        </>
      );
    }
    case 'scale': {
      // 体重計：針が暴れて止まらない → 「当てにならない」
      const crazy = A.crazyAt ? ramp(t, c.at(A.crazyAt), c.at(A.crazyAt) + 0.6) : 1;
      const ang = A.stuck ? 0.35 + Math.sin(t * 30) * 0.004 : Math.sin(t * 9) * 1.2 * crazy + Math.sin(t * 23) * 0.4 * crazy;
      return (
        <>
          {env()}
          <group position={[0, 0.1, 0]} rotation={[0.55, 0, 0]}>
            <mesh><boxGeometry args={[3.2, 0.25, 3.2]} /><meshStandardMaterial color="#e8e6e0" roughness={0.3} /></mesh>
            <mesh position={[0, 0.13, 0.6]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.85, 48]} /><meshStandardMaterial color="#fbfaf6" /></mesh>
            <mesh position={[0, 0.14, 0.6]} rotation={[-Math.PI / 2, 0, ang]}><planeGeometry args={[0.04, 1.4]} /><meshBasicMaterial color="#d01a2a" /></mesh>
          </group>
          {A.stuck && <TextBoard s={A.stuck} o={{size: 140, font: SANS_C, col: '#ff5a4a', glow: '#ff3a2a'}} p={V(0, 1.55, 0.4)} hgt={0.62} />}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 3.0, -0.6]} hgt={0.62} grad={['#fff3e0', '#ffb070']} sweep />}
        </>
      );
    }
    case 'rules': {
      const sc = A.scrambleAt ? ramp(t, c.at(A.scrambleAt), c.at(A.scrambleAt) + 3) : (A.scramble ?? 0.6);
      return (
        <>
          <spotLight position={[0, 9, 7]} angle={0.5} penumbra={1} intensity={40} color="#ffe2b8" />
          <Dust t={t} c={V(0, -2, -3)} n={500} spread={[18, 10, 10]} col="#ffd9a8" size={0.05} />
          <RuleBook t={t} p={V(0, 0.4, 0)} scramble={sc} />
          <Orbiters t={t} c={V(0, 0.4, 0)} o={A.orb ?? 1} speed={0.5} />
        </>
      );
    }
    case 'tabs': {
      const items: string[] = A.items ?? [];
      return (
        <>
          <spotLight position={[0, 9, 6]} angle={0.55} penumbra={1} intensity={40} color="#ffe0b0" />
          <Floor c={V(0, -2.4, 0)} pool={0.5} />
          {items.map((s, i) => <Tablet key={i} t={t} s={s} p={V((i - (items.length - 1) / 2) * 0.25, 1.4 - i * (items.length > 3 ? 1.05 : 1.25), 0)} hgt={0.95} rot={(i - 1) * 0.06} rotAt={A.rotAt ? c.at(A.rotAt) : 1e9} seed={i * 30} />)}
        </>
      );
    }
    case 'lab': {
      // 研究室の机：記録カードとグラフ（数字は台本にあるものだけ）
      const bars: {s: string; v: number; col?: string}[] = A.bars ?? [];
      const g = A.at ? ramp(t, c.at(A.at), c.at(A.at) + 2) : 1;
      return (
        <>
          {env(false)}
          <spotLight position={[0, 9, 6]} angle={0.6} penumbra={1} intensity={35} color="#e8f0ff" />
          {bars.map((b, i) => {
            const h = Math.max(0.05, b.v * 2.6 * out3(g));
            const x = (i - (bars.length - 1) / 2) * 2.4;
            return (
              <group key={i} position={[x, 0, 0]}>
                <mesh position={[0, h / 2, 0]}><boxGeometry args={[1.4, h, 1.4]} /><meshStandardMaterial color={b.col ?? '#ffb347'} emissive={b.col ?? '#ffb347'} emissiveIntensity={0.5} roughness={0.3} /></mesh>
                <TextBoard s={b.s} o={{size: 90, font: SANS_C, col: '#eef2fa'}} p={V(0, h + 0.45, 0.8)} hgt={0.5} />
              </group>
            );
          })}
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 3.9, -0.5]} hgt={0.75} grad={['#fff3e0', '#ffb070']} sweep />}
        </>
      );
    }
    case 'fan': {
      // 重いハンデの飾り羽：扇のように開く羽（目玉模様が光る）
      const op = A.openAt ? sm(ramp(t, c.at(A.openAt), c.at(A.openAt) + 2.2)) : 1;
      const N = 34;
      return (
        <>
          {env()}
          <group position={[0, 0.6, -0.8]}>
            {Array.from({length: N}, (_, i) => {
              const ang = mix(0, (i / (N - 1) - 0.5) * 2.6, op) + Math.sin(t * 1.3 + i) * 0.015;
              const len = 3.6 + 0.5 * Math.sin(i * 1.7);
              return (
                <group key={i} rotation={[0, 0, -ang]}>
                  <mesh position={[0, len / 2, -0.01 * i]}><planeGeometry args={[0.26, len]} /><meshStandardMaterial color={i % 2 ? '#0f6a5a' : '#145c7a'} emissive="#0a4a5a" emissiveIntensity={0.35} side={THREE.DoubleSide} roughness={0.4} metalness={0.3} /></mesh>
                  <mesh position={[0, len - 0.25, 0.02]}><circleGeometry args={[0.2, 24]} /><meshBasicMaterial color="#2a1a6a" toneMapped={false} /></mesh>
                  <mesh position={[0, len - 0.25, 0.03]}><circleGeometry args={[0.11, 24]} /><meshBasicMaterial color="#ffd36a" toneMapped={false} /></mesh>
                  <Halo p={V(0, len - 0.25, 0.05)} col="#5ad0ff" r={0.12} o={0.6 * op} />
                </group>
              );
            })}
          </group>
          <Flasky3D t={t} p={V(0, 0, 0.2)} q={qOf(A.fig ?? 'rival')} glow={0.5} />
          {A.word && <Word c={c} s={A.word.s} at={A.word.at} p={[0, 4.5, 0.6]} hgt={0.7} grad={['#eafff6', '#5ad0b0']} glow="#2ab090" sweep />}
        </>
      );
    }
    case 'tempo':
      return <TempoScene c={c} mode={A.mode ?? 'fast'} at={A.at} word={A.word} label={A.label} delay={A.delay} />;
    case 'title':
    case 'end': {
      return (
        <>
          <Dust t={t} c={V(0, -4, -4)} n={900} spread={[26, 10, 14]} col="#ffb070" size={0.06} o={1} seed={21} />
          <Dust t={t} c={V(0, -4, -2)} n={300} spread={[18, 10, 6]} col="#ff3b55" size={0.09} o={1} seed={33} />
        </>
      );
    }
  }
  return null;
};

/** 章題（HTML）：第◯章（小）・【◯◯編】・題名（大・金から深紅のグラデーション）・光が横切る */
const ChapCard: React.FC<{t: number; a: number; b: number; head: string}> = ({t, a, b, head}) => {
  const u = t - a;
  if (u < -0.1 || t > b + 0.2) return null;
  const m = head.match(/^(序章|第\d章|終章|冒頭|結び)[\s　]*(【[^】]*】)?\s*(.*)$/);
  const num = m?.[1] ?? '', tag = m?.[2] ?? '', title = m?.[3] ?? head;
  const o = ramp(u, 0.9, 1.6) * (1 - ramp(t, b - 0.9, b - 0.1));
  const sweep = ramp(u, 1.4, 3.4);
  // 長い題名は「、」で2行に折る（画面の端で切れないように）
  // 「、」「。」のうち真ん中に近い所で折る。無ければ真ん中で折る
  const cands = [...title].map((ch, i) => ('、。'.includes(ch) ? i : -1)).filter((i) => i > 0 && i < title.length - 1);
  const mid = title.length / 2;
  const best = cands.sort((x, y) => Math.abs(x - mid) - Math.abs(y - mid))[0];
  const cut2 = title.length > 22 ? (best !== undefined && Math.abs(best - mid) < title.length * 0.3 ? best : Math.ceil(mid) - 1) : -1;
  const rows = cut2 > 0 ? [title.slice(0, cut2 + 1).replace(/。$/, ''), title.slice(cut2 + 1)] : [title];
  const longest = Math.max(...rows.map((r) => r.length));
  // 字間が開いた登場の瞬間も含めて、横幅 1600px に収まる大きさにする
  const track0 = longest > 14 ? 14 : 30;
  const track = mix(track0, 8, out3(ramp(u, 1, 4.5)));
  const sz = Math.min(98, Math.floor(1600 / longest) - track0);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', transform: `scale(${mix(1.06, 1, out3(ramp(u, 1, 5)))})`}}>
        <div style={{fontFamily: SERIF_C, fontWeight: 700, fontSize: 44, letterSpacing: 22, color: 'rgba(255,214,170,0.9)', marginBottom: 14}}>{num}</div>
        {tag && <div style={{fontFamily: SANS_C, fontWeight: 700, fontSize: 32, letterSpacing: 10, color: 'rgba(255,226,190,0.7)', marginBottom: 26, opacity: ramp(u, 1.3, 2.0)}}>{tag}</div>}
        <div style={{position: 'relative', display: 'inline-block'}}>
          <div style={{fontFamily: SERIF_C, fontWeight: 900, fontSize: sz, letterSpacing: track, whiteSpace: 'nowrap', lineHeight: 1.35,
            filter: 'drop-shadow(0 0 24px rgba(255,90,40,0.4)) drop-shadow(0 6px 14px rgba(0,0,0,0.8))'}}>{rows.map((r, i) => <div key={i} style={{background: 'linear-gradient(180deg, #fff3d6 0%, #ffc06a 42%, #e0283c 85%, #6a0a1a 100%)', WebkitBackgroundClip: 'text', color: 'transparent'}}>{r}</div>)}</div>
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${sweep * 140 - 40}%, rgba(255,250,235,0.5) ${sweep * 140 - 25}%, rgba(255,255,255,0) ${sweep * 140 - 10}%)`, mixBlendMode: 'overlay'}} />
        </div>
        <div style={{width: mix(0, 900, out3(ramp(u, 1.6, 3.0))), height: 2, margin: '28px auto 0', background: 'linear-gradient(90deg, rgba(255,180,90,0), rgba(255,200,120,0.9), rgba(255,180,90,0))'}} />
      </div>
    </AbsoluteFill>
  );
};

// ======================================================================
export type FilmDef = {beats: Beat[]; tels: Tel[]; head?: string; endCard?: boolean};
// 9種を順に。章ごとに始まりをずらす（同じ並びの繰り返しに見えないように）
const FXS: FX3[] = ['zoom', 'flip', 'drop', 'dust', 'slice', 'spin', 'fly', 'rise', 'glass'];
const chapOff = (h?: string) => { let x = 0; for (const ch of h ?? '') x = (x * 31 + ch.charCodeAt(0)) >>> 0; return x % FXS.length; };
export const Film26: React.FC<Body26Props & {def: FilmDef}> = ({lines, subs, duration, def}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const idx = useMemo(() => new Map(lines.map((l) => [l.id, l])), [lines]);
  const L = (id: string) => { const l = idx.get(id); if (!l) throw new Error(`line ${id} not found`); return l; };
  const at = (spec: string) => {
    if (spec === '#0') return 0;
    const [id, w] = spec.split(':');
    const l = L(id);
    if (!w) return l.start;
    const j = l.text.indexOf(w);
    if (j < 0) throw new Error(`${id}: ${w}`);
    return l.start + ((l.end - l.start) * j) / l.text.length;
  };
  const end = (id: string) => L(id).end;
  const B = def.beats;
  const starts = useMemo(() => B.map((s, i) => (i === 0 ? 0 : Math.max(0, at(s.from) - 0.3))), [B]);
  let k = 0;
  while (k + 1 < B.length && t >= starts[k + 1]) k++;
  const a = starts[k], b = k + 1 < B.length ? starts[k + 1] : duration;
  const bt = B[k];
  const c: C = {t, at, end, a, b, u: (t - a) / Math.max(0.1, b - a)};
  // 図解（LINE・化学式・ゲーム）は文字を読ませるので、正面からゆっくり寄るだけにする
  const camK: CamK = ['chat', 'dopa', 'games', 'tempo'].includes(bt.st) ? 'still' : bt.cam ?? (['push', 'orbitL', 'drift', 'orbitR', 'pull', 'low'] as CamK[])[k % 6];
  const focus: V3 = bt.args?.focus ?? (bt.st === 'chap' || bt.st === 'end' || bt.st === 'title' ? [0, 0, 0] : bt.st === 'list' || bt.st === 'signal' ? [0, 2.2, 0] : bt.st === 'brain' ? [0, 2.4, 0] : bt.st === 'phone' ? [0, 0.9, 0] : bt.st === 'scale' ? [0, 1.3, 0] : bt.st === 'rank' ? [0.6, 2.3, 0] : bt.st === 'tabs' ? [0, 1.4 - ((bt.args?.items?.length ?? 1) - 1) / 2 * ((bt.args?.items?.length ?? 0) > 3 ? 1.05 : 1.25) - 0.15, 0] : bt.st === 'fan' ? [0, 2.5, 0] : bt.st === 'chat' ? [0, ((bt.args?.panels?.length ?? 1) > 1 ? 0.55 : 0.75), 0] : bt.st === 'games' ? [0, 1.0, 0] : bt.st === 'dopa' ? [0, 2.4, 0] : bt.st === 'tempo' ? [0, 2.2, 0] : bt.st === 'battery' && bt.args?.items ? [-0.2, 1.9, 0] : [0, 2.5, 0]);
  const dist = bt.args?.dist ?? (bt.st === 'crowd' ? 11 : bt.st === 'list' ? ((bt.args?.items?.length ?? 0) > 4 ? 19 : 12.5) : bt.st === 'rank' ? 12.5 : bt.st === 'phone' ? 12 : bt.st === 'tabs' ? 13 : bt.st === 'brain' ? 12 : bt.st === 'fan' ? 11 : bt.st === 'chap' || bt.st === 'end' ? 10 : bt.st === 'ai' ? 11 : bt.st === 'chat' ? ((bt.args?.panels?.length ?? 1) > 1 ? 11 : 10) : bt.st === 'games' ? 11.5 : bt.st === 'dopa' ? 11 : bt.st === 'tempo' ? 12 : bt.st === 'battery' && bt.args?.items ? 13 : 10);
  const cam = bt.st === 'chap' || bt.st === 'end' || bt.st === 'title' ? {pos: V(0, 0, mix(10, 8.8, c.u)), look: V(0, 0, 0), fov: 40} : camOf(camK, c, focus, dist, k);
  const nextCut = k + 1 < B.length ? B[k + 1].cut ?? 'whip' : undefined;
  const cut = k === 0 ? undefined : bt.cut ?? 'whip';
  const dIn = t - a, dOut = b - t;
  const black = Math.max(cut === 'black' ? 1 - ramp(dIn, 0.05, 0.45) : 0, nextCut === 'black' ? 1 - ramp(dOut, 0, 0.25) : 0);
  const whip = Math.max(cut === 'whip' ? 1 - ramp(dIn, 0, 0.3) : 0, nextCut === 'whip' ? 1 - ramp(dOut, 0, 0.22) : 0);
  const flash = Math.max(cut === 'flash' ? 1 - ramp(dIn, 0, 0.35) : 0, nextCut === 'flash' ? 1 - ramp(dOut, 0, 0.12) : 0);
  // 強調テロップ
  const TEL = useMemo(() => def.tels.map((x, i) => {
    const ta = at(x.at) - 0.1;
    const tb = x.to ? (x.to.includes(':') ? at(x.to) : end(x.to) + 0.45) : ta + 3.0;
    const text = x.rows.map((r) => r.map((p) => p[0]).join('')).join('');
    const fx = FXS[(chapOff(def.head) + i) % FXS.length];
    // 画面幅に収める：glass は全行を1行に並べるので全体の字数、ほかは一番長い行の字数で大きさを決める
    const longest = Math.max(...x.rows.map((r) => r.map((p) => p[0]).join('').length));
    const auto = fx === 'glass' ? Math.min(140, Math.floor(1350 / text.length)) : Math.min(140, Math.floor(1500 / longest));
    const tx: T21 = {a: ta, b: tb, rows: x.rows, fx: 'cine', size: x.size ?? auto, text};
    return {x: tx, fx};
  }), [def.tels]);
  const telOn = Math.max(0, ...TEL.map((x) => win(t, x.x.a - 0.15, x.x.b + 0.1, 0.3)));
  const fade = (1 - ramp(t, 0, 0.5)) + ramp(t, duration - 0.9, duration);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: 1 - 0.72 * telOn, filter: `${telOn > 0.01 ? `blur(${7 * telOn}px) ` : ''}${whip > 0.01 ? `blur(${16 * whip}px)` : ''}` || undefined,
        transform: whip > 0.01 ? `translateX(${(dIn < dOut ? 1 : -1) * 80 * whip}px) scale(${1 + 0.04 * whip})` : undefined}}>
        <ThreeCanvas width={W} height={H} gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15}}>
          <CamRig c={cam} />
          <color attach="background" args={['#030308']} />
          <fog attach="fog" args={['#05060c', 14, 60]} />
          <ambientLight intensity={0.16} color="#8fa0c8" />
          <Stage3D c={c} bt={bt} />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 45% at 50% 48%, rgba(255,170,110,0.06), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <FilmLook f={f} warm={0.4} grain={0.06} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,0,0,0.7), rgba(0,0,0,0.3))', opacity: telOn}} />
      {TEL.map((x, i) => <Telop3D key={i} t={t} x={x.x} fx={x.fx} />)}
      {bt.st === 'chap' && def.head && <ChapCard t={t} a={a} b={b} head={def.head} />}
      {bt.st === 'title' && <TitleCard t={t} a={a + 0.2} b={b} main={bt.args?.main} sub={bt.args?.sub} />}
      {bt.st === 'end' && <EndCard t={t} from={a} endAt={bt.args?.endAt ? c.at(bt.args.endAt) : a + 4} duration={duration} />}
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.9}} />
      <AbsoluteFill style={{background: '#000', opacity: Math.min(1, black + fade)}} />
      <Letterbox k={1} />
      <AbsoluteFill style={{transform: 'translateY(16px)'}}><Subs t={t} subs={subs} telops={[]} quoteColor={KEY19B} /></AbsoluteFill>
    </AbsoluteFill>
  );
};
