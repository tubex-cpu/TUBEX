// 場面を短く書くための小道具
import React from 'react';
import {B, Ball, Cy, Ground, Halo, Key, Sky, T27, Tx, V, V3, Void, mix, rnd, rp} from './base';
/** 色の空間と床 */
export const Sp: React.FC<{t: number; c?: string; g?: string}> = ({t, c = '#ff9ac0', g = '#4a2c48'}) => <><Void t={t} c={c} /><Ground c={g} ro={0.3} /></>;
/** 夜空の下の丘 */
export const Night: React.FC<{t: number; k?: 'night' | 'dusk' | 'dawn' | 'day'; g?: string}> = ({k = 'night', g = '#2a3260'}) => <><Sky k={k} p={[0, 6, -16]} w={56} h={22} /><Ground c={g} ro={0.6} /><hemisphereLight args={[k === 'night' ? '#b4c4ff' : '#ffe8d0', '#2c2440', 1]} /><Key p={[2, 6, 5]} to={[0, 0.8, 0]} i={75} c={k === 'night' ? '#d4deff' : '#ffe2b8'} /></>;
/** 台座 */
export const Ped: React.FC<{h: number; p?: V3; r?: number; c?: string}> = ({h, p = [0, 0, 0], r = 0.75, c = '#8a4a9a'}) => h < 0.03 ? null : <group position={p}><Cy p={[0, h / 2, 0]} r1={r} r2={r * 1.15} h={h} c={c} /><Cy p={[0, h - 0.03, 0]} r1={r * 1.08} h={0.08} c="#ffd06a" ei={0.25} /></group>;
/** 大きな輪の中を歩く */
export const Wheel: React.FC<{t: number; r?: number; v?: number; p?: V3}> = ({t, r = 1.35, v = 1.1, p = [0, 0, 0]}) => <group position={[p[0], p[1] + r + 0.05, p[2]]} rotation={[0, 0, 0]}><group rotation={[0, 0, -t * v]}>{[-0.45, 0.45].map((z) => <mesh key={z} position={[0, 0, z]}><torusGeometry args={[r, 0.07, 12, 70]} /><meshStandardMaterial color="#ffb04a" emissive="#c8701a" emissiveIntensity={0.35} /></mesh>)}{Array.from({length: 24}, (_, i) => <B key={i} p={[r * Math.cos(i * 0.2618), r * Math.sin(i * 0.2618), 0]} r={[0, 0, i * 0.2618]} s={[0.05, 0.14, 0.95]} c="#d8843a" />)}</group></group>;
/** 横に吹く風の筋 */
export const Wind: React.FC<{t: number; o?: number; c?: string; n?: number}> = ({t, o = 1, c = '#cfe0ff', n = 26}) => <>{Array.from({length: n}, (_, i) => { const u = (rnd(i) + t * (0.4 + 0.3 * rnd(i + 2))) % 1; return <B key={i} p={[mix(4.4, -4.4, u), 0.3 + 2.2 * rnd(i + 4), -0.8 + 2 * rnd(i + 6)]} s={[0.7 + 0.6 * rnd(i), 0.018, 0.018]} c={c} lit o={o * Math.sin(3.14 * u)} />; })}</>;
/** 誘いの紙飛行機。k＝減り具合 */
export const Planes: React.FC<{t: number; n: number; to?: V3}> = ({t, n, to = [0, 1.2, 0.3]}) => <>{Array.from({length: Math.round(n)}, (_, i) => { const u = (rnd(i) + t * 0.35) % 1, a = i * 2.4, x = mix(4.2 * Math.cos(a), to[0], u), y = mix(1.4 + 1.3 * Math.sin(a), to[1], u) + 0.4 * Math.sin(u * 3.14); return <group key={i} position={[x, y, 0.4]} rotation={[0.4, Math.cos(a) > 0 ? 0.3 : 2.8, 0.2 * Math.sin(t * 3 + i)]} scale={0.9 * Math.min(1, (1 - u) * 4)}><mesh rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.13, 0.36, 3]} /><meshStandardMaterial color={['#ff8ab8', '#ffd86a', '#8ad0ff'][i % 3]} emissive={['#ff5a98', '#ffb02a', '#4aa8ff'][i % 3]} emissiveIntensity={0.35} /></mesh></group>; })}</>;
/** 小さな店の看板 */
export const Shop: React.FC<{s: string; p: V3; c: string; k: number; on?: number; t: number}> = ({s, p, c, k, on = 0, t}) => k <= 0 ? null : <group position={[p[0], p[1] - (1 - k) * 2, p[2]]} scale={1 + 0.06 * on}><B p={[0, 0.85, 0]} s={[1.9, 1.7, 0.8]} c={c} ei={0.1 + 0.2 * on} /><B p={[0, 0.6, 0.41]} s={[0.6, 1.15, 0.03]} c="#fff0c0" lit /><B p={[0, 1.42, 0.5]} s={[2.1, 0.5, 0.2]} c="#973420" lit /><Tx s={s} p={[0, 1.42, 0.62]} h={0.3} />{Array.from({length: 6}, (_, i) => <B key={i} p={[-0.8 + i * 0.32, 1.08, 0.58]} r={[0.5, 0, 0]} s={[0.32, 0.04, 0.4]} c={i % 2 ? '#ffffff' : '#e0482a'} />)}<Halo p={V(0, 0.9, 0.6)} col="#ffd08a" r={1.5 * on} o={0.6 * on} /><Ball r={0.001 + 0 * t} /></group>;
export const io2 = (t: number, a: number, b: number) => Math.min(rp(t, a, a + 0.3), 1 - rp(t, b - 0.2, b));
void T27;
