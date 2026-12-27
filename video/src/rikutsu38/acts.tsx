// 038 の芝居の小道具：台詞の並び・向かい合う2人・言葉の札の列・光の粒の流れ
import React from 'react';
import {TK, B, Ball, FP, Fig, Halo, Tx, V, V3, mix, out3, rnd, rp} from '../rikutsu37/kit';
import {Card3} from '../rikutsu37/sets';
import {Tag as Tag0} from '../rikutsu37/chap';
import {Say, fit} from './fit';
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** [言葉, 出る所, x, 話し手, 高さ] を順に1つずつ出す。次の言葉が出たら前は消える */
export type SQ = [string, string, number?, ('m' | 'w' | 'g' | 'r')?, number?];
export const Says: React.FC<{t: number; at: (s: string) => number; q: SQ[]; to?: string; y?: number; z?: number}> = ({t, at, q, to, y = 2.5, z = 0.5}) => <>{q.map(([s, a, x = 0, w = 'w', h], i) => { const n = Math.max(...s.split('|').map((o) => [...o].length)); return <Say key={i} t={t} s={s} p={[x, y, z]} at={at(a)} to={i + 1 < q.length ? at(q[i + 1][1]) - 0.05 : to ? at(to) : 1e9} w={w} h={h ?? Math.min(0.29, 3.3 / n)} />; })}</>;
/** 卓をはさんで座る／向かい合って立つ2人 */
export const Two: React.FC<{t: number; w?: FP['who']; m?: Partial<FP>; o?: Partial<FP>; sit?: boolean; dx?: number}> = ({t, w = 'w', m = {}, o = {}, sit, dx = sit ? 1.15 : 0.8}) => { const b = sit ? {sit: 0.9, y: -0.05} : {}; return <><Fig t={t} who="m" x={-dx} z={0.25} r={1.05} glow={0.6} {...b} {...m} /><Fig t={t} who={w} x={dx} z={0.25} r={-1.05} glow={0.8} ph={1.6} {...b} {...o} /></>; };
/** 言葉の札が横に並ぶ。[言葉, 出る所] */
export const Tags: React.FC<{t: number; at: (s: string) => number; q: [string, string][]; y?: number; gap?: number; h?: number; c?: string; z?: number}> = ({t, at, q, y = 2.45, gap = 1.5, h = 0.28, c = '#ffd27a', z = 0.4}) => { const w = (gap * (q.length - 1)) / 2 + ([...q[0][0]].length * h) / 2 + 0.25, f = fit([0, y, z], h * 0.9, w); return <group position={f.d} visible={TK.o > 0.03}>{q.map(([s, a], i) => <Tag0 key={s} s={s} p={[(i - (q.length - 1) / 2) * gap, y, z]} h={h} c={c} o={rp(t, at(a), at(a) + 0.25)} />)}</group>; };
/** 板が順に立つ。[言葉, 出る所] */
export const Boards: React.FC<{t: number; at: (s: string) => number; q: [string, string][]; y?: number; gap?: number; w?: number; h?: number; size?: number; c?: string; bad?: string; no?: boolean}> = ({t, at, q, y = 1.6, gap = 1.75, w = 1.6, h = 1.15, size = 0.28, c, bad, no}) => <>{q.map(([s, a], i) => { const x = (i - (q.length - 1) / 2) * gap; return <Card3 key={s} p={[x, y, 0]} r={[0, -x * 0.12, 0]} w={w} h={h} k={out3(rp(t, at(a) - 0.1, at(a) + 0.45))} rows={s.split('|')} size={size} on={1} c={c} no={no ? String(i + 1) : undefined} bad={bad ? rp(t, at(bad) + i * 0.12, at(bad) + 0.4 + i * 0.12) : 0} />; })}</>;
/** a から b へ流れる光の粒 */
export const Flow: React.FC<{t: number; a: V3; b: V3; n?: number; c?: string; r?: number; arc?: number; v?: number; o?: number}> = ({t, a, b, n = 22, c = '#ffe08a', r = 0.07, arc = 0.5, v = 0.6, o = 1}) => <>{N(n).map((i) => { const u = (t * v + i / n) % 1; return <Ball key={i} p={[mix(a[0], b[0], u), mix(a[1], b[1], u) + arc * Math.sin(Math.PI * u) * (0.4 + 0.6 * Math.sin(i * 1.3)), mix(a[2], b[2], u) + 0.22 * Math.cos(i)]} r={r} c={c} ei={1.2} o={o} />; })}</>;
/** 警告灯：回る赤い光 */
export const Alarm: React.FC<{t: number; p: V3; s?: number}> = ({t, p, s = 1}) => { const b = 0.5 + 0.5 * Math.sin(t * 9); return <group position={p} scale={s}><B p={[0, -0.06, 0]} s={[0.5, 0.12, 0.5]} c="#2a2f42" /><Ball p={[0, 0.12, 0]} r={0.22} c="#ff3a2a" ei={0.5 + 1.6 * b} s={[1, 1.1, 1]} /><Halo p={V(0, 0.15, 0.1)} col="#ff3a2a" r={0.9} o={b} />{[0, 1].map((q) => <B key={q} p={[Math.cos(t * 5 + q * Math.PI) * 0.9, 0.15, Math.sin(t * 5 + q * Math.PI) * 0.3]} s={[1.1, 0.03, 0.03]} r={[0, -(t * 5), 0]} c="#ff6a5a" lit o={0.7} />)}</group>; };
export const Big: React.FC<{s: string; p?: V3; h?: number; o?: number; hot?: boolean}> = ({s, p = [0, 2.6, 0.3], h = 0.4, o = 1, hot}) => <Tx s={s} p={p} h={h} grad={hot ? ['#fff0cc', '#ff8a5c'] : ['#fff8e6', '#ffc476']} g="#000" o={o} />;
void rnd;
/** 反応の札。bad=赤、そうでなければ金。左上に出て、その場面が何の反応かを示す */
export const Side: React.FC<{v: number; bad?: boolean; p?: V3}> = ({v, bad, p = [0, 2.75, 0.45]}) => { const k = out3(rp(v, 0.1, 0.5)), c = bad ? '#ff5a4a' : '#ffd05a', f = fit(p, 0.26, 1.72).d; return <group visible={TK.o > 0.03} position={[p[0] + f[0] + (1 - k) * (bad ? -3 : 3), p[1] + f[1], p[2] + f[2]]}><B s={[3.3, 0.46, 0.05]} c={bad ? '#6a1018' : '#6a4808'} ei={0.35} /><B p={[-1.62, 0, 0.03]} s={[0.08, 0.46, 0.04]} c={c} lit /><Tx s={bad ? '地雷サゲマン女の反応' : '本物のアゲマン女の反応'} p={[0.05, 0, 0.05]} h={0.24} grad={bad ? ['#ffe8e0', '#ff9a86'] : ['#fffbe8', '#ffd05a']} g="#000" /></group>; };
