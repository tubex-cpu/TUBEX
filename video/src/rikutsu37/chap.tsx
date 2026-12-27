// 章の扉と小見出しの文字（立体）、場面でよく使う組み合わせ
import React from 'react';
import {B, GOLD, HOTG, Halo, Tx, V, V3, cl, out3, rp} from './kit';
/** 章の扉：舞台の手前に題字が起き上がる。k は v（場面に入ってからの秒） */
export const Chap: React.FC<{v: number; no: string; rows: string[]; p?: V3; h?: number}> = ({v, no, rows, p = [0, 1.55, 1.2], h = 0.44}) => <group position={p}>
  <Tx s={no} p={[0, 0.72, 0]} h={0.24} c="#ffd9a0" o={rp(v, 0.3, 0.8)} serif /><B p={[0, 0.5, 0]} s={[2.6 * out3(rp(v, 0.4, 1.2)), 0.012, 0.012]} c="#ffb35a" lit />
  {rows.map((s, i) => { const k = out3(rp(v, 0.6 + i * 0.35, 1.4 + i * 0.35)); return <group key={i} position={[(1 - k) * (i % 2 ? 0.9 : -0.9), 0.12 - i * h * 1.35, 0]}><Tx s={s} p={[0, 0, 0]} h={h} grad={i === rows.length - 1 ? HOTG : GOLD} g="#000" o={k} serif w={12} /></group>; })}<Halo p={V(0, 0, -0.6)} col="#ff9a4a" r={1.1} o={0.28 * cl(v)} /></group>;
/** 小見出し：左上から降りる板（読み上げと同時に出す） */
export const Head: React.FC<{v: number; no: string; rows: string[]; p?: V3; w?: number; h?: number; c?: string; r?: V3}> = ({v, no, rows, p = [0, 1.5, 0.6], w = 4.6, h = 0.34, c = '#ff8a4a', r = [0, 0, 0]}) => { const k = out3(rp(v, 0.15, 0.8)), H = 0.75 + rows.length * h * 1.5; return <group position={[p[0], p[1] + (1 - k) * 2.2, p[2]]} rotation={[r[0] + (1 - k) * 0.9, r[1] + 0.05 * Math.sin(v * 0.7), r[2]]}><B s={[w, H, 0.12]} c="#1c1a26" ei={0.2} ro={0.35} m={0.3} /><B s={[w, 0.05, 0.14]} p={[0, H / 2, 0]} c={c} lit /><B s={[1.35, 0.4, 0.1]} p={[-w / 2 + 0.85, H / 2, 0.08]} c={c} ei={0.4} /><Tx s={no} p={[-w / 2 + 0.85, H / 2, 0.15]} h={0.22} />{rows.map((s, i) => <Tx key={i} s={s} p={[0, H / 2 - 0.58 - i * h * 1.45, 0.08]} h={h} grad={i === rows.length - 1 ? HOTG : GOLD} o={rp(v, 0.5 + i * 0.3, 0.9 + i * 0.3)} serif w={w * 1.12} />)}</group>; };

/** 場面の上に出す小さな札（段・項目の名前）。背景に負けないよう暗い板に載せる */
export const Tag: React.FC<{s: string; p: V3; h?: number; c?: string; o?: number}> = ({s, p, h = 0.22, c = '#ffb35a', o = 1}) => { const w = [...s].reduce((a, q) => a + (q.charCodeAt(0) < 256 ? 0.62 : 1.04), 0) * h + 0.42; return o <= 0.01 ? null : <group position={[p[0], p[1] + (1 - o) * 0.5, p[2]]}><B s={[w, h * 1.75, 0.06]} c="#15131d" ei={0.3} o={o} /><B s={[0.09, h * 1.75, 0.08]} p={[-w / 2, 0, 0]} c={c} lit o={o} /><Tx s={s} p={[0.04, 0, 0.05]} h={h} w={w * 1.3} o={o} /></group>; };
