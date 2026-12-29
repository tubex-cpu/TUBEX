// ステップ1：評価・正論・話泥棒を封印 → 受け止める → 壁が音を立てて崩れる
import type React from 'react';
import {B, Card3, Crack, Def, Dining, Fig, Halo, Mark, Pair, Plate, R, Say, Sp, Office, V, Void, Words, back, mix, rp, sm} from './all';
const Seal: React.FC<{v: number}> = ({v}) => { const k = back(rp(v, 0, 0.35)); return k <= 0.02 ? null : <group position={[0, 1.5, 0.75]} scale={k}>{[0.6, -0.6].map((r) => <B key={r} r={[0, 0, r]} s={[2.1, 0.16, 0.06]} c="#e8301e" lit />)}</group>; };
export const P10: Def = {k: 10, hide: [], tels: [
  {at: '2:3つの癖', fx: 'gagthree', rows: ['消すべき', '*3つの癖*'], hold: 1.9},
  {at: '7:話泥棒', fx: 'thief', rows: ['3つ目は', '*話泥棒*'], hold: 1.8},
  {at: '14:真正面', fx: 'catchit', rows: ['そのまま', '*受け止める*'], hold: 1.8},
], beats: [
  {at: '0', k: 'push', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Mark t={t} v={v} no="1" tag="ステップ" rows={['評価・正論・話泥棒', 'を完全に封印する']} h={0.36} c="#c2500e" /></>},
  {at: '2', k: 'close', f: [0, 1.6, 0], d: 4.4, cut: 'whip', el: ({t}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Fig t={t} who="m" glow={0.9} />{['評価', '正論', '話泥棒'].map((s, i) => <Plate key={s} s={s} p={[0.95 * Math.sin(t * 1.2 + i * 2.09), 2.35, 0.7 * Math.cos(t * 1.2 + i * 2.09)]} h={0.2} c="#b01e3a" />)}</>},
  {at: '3', k: 'drift', f: [0, 1.45, 0], d: 4.8, cut: 'fade', el: ({t}) => <><Sp t={t} c="#ff7a6a" g="#5a2c30" /><Card3 p={[0, 1.5, 0]} w={3} h={1.5} rows={['1つ目', '評価']} on={1} k={1} r={[0, 0.15 * Math.sin(t * 1.3), 0]} /></>},
  {at: '4', k: 'orbitL', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: mix(0.95, 0.55, rp(v, 0.5, 2.5)), droop: 0.5 * rp(v, 0.5, 2.5)}} m={{glow: 0.9, talk: 2, aR: 1.5}} /><Seal v={v - 3} /></>},
  {at: '5', k: 'driftR', f: [0, 1.45, 0], d: 4.8, cut: 'fade', el: ({t}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Card3 p={[0, 1.5, 0]} w={3} h={1.5} rows={['2つ目', '正論']} on={1} k={1} r={[0, -0.15 * Math.sin(t * 1.3), 0]} /></>},
  {at: '6', k: 'low', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Office t={t} /><Fig t={t} who="w" x={0.8} z={0.5} r={-0.8} glow={mix(0.9, 0.55, rp(v, 1, 3))} droop={0.5 * rp(v, 1, 3)} /><Fig t={t} who="m" x={-0.8} z={0.5} r={0.8} glow={0.9} talk={2} aR={1.7} /><Plate s="転職すればいいじゃん" p={[-0.5, 2.5, 0.5]} h={0.22} c="#2458c0" /></>},
  {at: '7', k: 'push', f: [0, 1.45, 0], d: 4.8, cut: 'black', el: ({t}) => <><Void t={t} c="#5a7aff" /><Fig t={t} who="m" x={-0.7 + 0.2 * Math.sin(t * 2)} r={0.9} walk={1} glow={0.7} lean={0.2} /><Fig t={t} who="w" x={1.0} r={-0.8} glow={0.8} talk={1} /></>},
  {at: '8', k: 'orbitR', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: mix(0.95, 0.5, rp(v, 1, 3)), droop: 0.55 * rp(v, 1, 3)}} m={{glow: 1, talk: 2.4, aR: 1.4}} /><Words t={t} from={[mix(0.95, -0.95, rp(v, 0.8, 1.6)), 1.6, 0.6]} to={[-2.7, 2.1, 1]} n={8} v={0.35} h={0.2} q={['俺も昔', '俺の方が', '俺なんて']} /></>},
  {at: '9', k: 'close', f: [0.8, 1.5, 0.2], d: 4, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.85, droop: 0.35, talk: 0.8}} /></>},
  {at: '10', k: 'drift', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ff7a6a" g="#5a2c30" /><Fig t={t} who="m" z={-0.2} talk={1.4} glow={0.6} />{([['軽く流す', '10:大したことない', -1.5], ['笑い飛ばす', '10:俺の方が', 1.5]] as const).map(([s, q, x]) => { const k = back(rp(t, at(q), at(q) + 0.4)); return k <= 0.02 ? null : <group key={s} position={[x, 1.7, 0.3]} scale={k}><Plate s={s} p={[0, 0, 0]} h={0.27} c="#a51c2c" /></group>; })}</>},
  {at: '11', k: 'push', f: [0.2, 1.4, 0.1], d: 4.3, cut: 'black', el: ({t, at}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="w" glow={0.7} droop={0.5} hug={0.8} /><Say t={t} s="幻滅されないかな" p={[0.2, 2.4, 0.3]} at={at('12')} h={0.21} w="w" /></>},
  {at: '14', k: 'orbitL', f: [0, 1.4, 0], d: 4.9, cut: 'flash', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: mix(0.7, 1, rp(v, 1, 3)), droop: 0.4 * (1 - rp(v, 1, 3))}} m={{glow: 1, talk: 0.8, lean: 0.2}} /><Halo p={V(0, 1.4, -0.3)} col="#ffc8a0" r={1.9} o={0.6} /></>},
  {at: '15', k: 'dolly', f: [0, 1.6, 0], d: 5.8, cut: 'whip', el: ({t, v}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.2 + 0.7 * sm(rp(v, 1, 3.6))} /><Fig t={t} who="m" x={-0.3} z={1.2} r={3} glow={0.95} /></>},
]};
void [R];
