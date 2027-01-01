// ステップ3：3つの順番 → もっと詳しく聞かせて → 拍子抜けするほど簡単 → 2つの落とし穴の予告
import type React from 'react';
import {B, Card3, Crack, Def, Dining, Fig, Halo, Heart, Lock, Mark, Pair, Plate, R, Say, Sp, Street, Tx, V, Void, back, mix, rp, sm} from './all';
const Q = ['受け止める', '尋ねる', '提案する'], QC = ['#d8246c', '#c2500e', '#2a62c8'];
const Order: React.FC<{t: number; on: number}> = ({t, on}) => <>{Q.map((s, i) => { const k = back(rp(on, i, i + 0.4)), x = (i - 1) * 1.95; return <group key={s}>{k > 0.02 && <group position={[x, 1.5 + 0.05 * Math.sin(t * 2 + i), 0]} scale={k}><B s={[1.6, 1.5, 0.12]} c={QC[i]} lit /><Tx s={String(i + 1)} p={[0, 0.3, 0.08]} h={0.62} /><Tx s={s} p={[0, -0.42, 0.08]} h={0.26} /></group>}{i < 2 && on > i + 0.6 && <mesh position={[x + 0.98, 1.5, 0.1]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.14, 0.24, 4]} /><meshBasicMaterial color="#ffe08a" toneMapped={false} /></mesh>}</group>; })}</>;
export const P12: Def = {k: 12, hide: [], tels: [
  {at: '3:順番', fx: 'inorder', rows: ['言葉を返す', '*順番*'], hold: 1.8},
  {at: '10:最大の愛情', fx: 'deepen', rows: ['聞くことが', '*最大の愛情表現*'], hold: 2},
  {at: '19:落とし穴', fx: 'trapdoor', rows: ['*2つの落とし穴*'], hold: 1.8},
], beats: [
  {at: '0', k: 'push', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Mark t={t} v={v} no="3" tag="ステップ" rows={['受け止め → 質問', '→ そっと提案']} h={0.42} c="#7a2ae0" /></>},
  {at: '2', k: 'drift', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.7}} m={{glow: 0.7, nod: 2}} /></>},
  {at: '3', k: 'low', f: [0, 1.4, 0], d: 4.8, cut: 'fade', el: ({t}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="m" glow={0.95} aR={1.8} /></>},
  {at: '4', k: 'driftR', f: [0, 1.5, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Order t={t} on={rp(t, at('4'), at('4') + 0.6) + rp(t, at('5'), at('5') + 0.6) + rp(t, at('6'), at('6') + 0.6)} /></>},
  {at: '7', k: 'push', f: [0, 1.5, 0], d: 4.8, cut: 'glide', el: ({t}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Order t={t} on={3} /></>},
  {at: '8', k: 'orbitL', f: [0, 1.4, 0], d: 4.9, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.8, droop: 0.2}} m={{glow: 1, talk: 0.8}} /><Plate s="1 受け止める" p={[0, 2.65, 0.3]} h={0.26} c="#d8246c" /></>},
  {at: '9', k: 'close', f: [-0.6, 1.5, 0.2], d: 4.2, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9}} m={{glow: 1, talk: 0.9, lean: 0.3}} /></>},
  {at: '9:本当は', k: 'drift', f: [0.3, 1.45, 0], d: 4.6, cut: 'glide', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 0.8}} m={{glow: 1, lean: 0.3}} /><Plate s="2 尋ねる" p={[0, 2.6, 0.3]} h={0.26} c="#c2500e" /></>},
  {at: '10', k: 'dolly', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Sp t={t} c="#ff8ab4" g="#5a2446" /><Lock t={t} k={rp(v, 0.5, 4.5)} p={[0.6, 0, -0.3]} /><Fig t={t} who="m" x={-1.1} z={0.4} r={0.9} glow={0.95} talk={0.8} /></>},
  {at: '11', k: 'push', f: [0, 1.45, 0], d: 4.4, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Fig t={t} who="w" glow={mix(0.8, 1, rp(v, 0, 2))} />{R(8).map((i) => { const u = (t * 0.4 + i / 8) % 1; return <Heart key={i} p={[1.3 * Math.sin(i * 2.4), 0.8 + u * 1.8, -0.3]} s={0.17 * Math.sin(3.14 * u)} />; })}</>},
  {at: '13', k: 'orbitR', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 1, nod: 0.8}} m={{glow: 1, talk: 0.9, aR: 0.9}} /><Plate s="3 そっと提案" p={[0, 2.6, 0.3]} h={0.26} c="#2458c0" /></>},
  {at: '14', k: 'low', f: [0, 1.4, 0], d: 4.6, cut: 'black', el: ({t}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" /><Fig t={t} who="m" glow={1} aR={1.1} aL={1.1} /></>},
  {at: '15', k: 'drift', f: [0, 1.5, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ffb06a" g="#5a3426" />{([['否定をなくす', '15'], ['過去を肯定する', '15:ステップ2'], ['順番で深める', '15:ステップ3']] as const).map(([s, q], i) => <Card3 key={s} p={[0, 2.35 - i * 0.85, 0]} w={3.4} h={0.7} rows={[s]} on={1} k={back(rp(t, at(q), at(q) + 0.45))} />)}</>},
  {at: '16', k: 'wide', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t}) => <><Street t={t} k="dusk" /><Fig t={t} who="m" z={0.9} glow={1} />{[-2.2, -1.4, 1.4, 2.2].map((x, i) => <Fig key={x} t={t} who="g" x={x} z={-0.5} r={i} walk={1} glow={0.4} />)}</>},
  {at: '17', k: 'dolly', f: [0, 1.6, 0], d: 5.6, cut: 'flash', el: ({t, v}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.85} /><Fig t={t} who="w" x={0.45} z={0.4} glow={1} /><Fig t={t} who="m" x={-0.5 } z={1.6 - 0.8 * sm(rp(v, 0.5, 3))} r={2.6} walk={v < 3 ? 1 : 0} glow={1} /></>},
  {at: '18', k: 'close', f: [0, 1.45, 0], d: 4.2, cut: 'black', el: ({t}) => <><Sp t={t} c="#8ab4ff" g="#2c3a66" /><Fig t={t} who="m" glow={0.75} /></>},
  {at: '19', k: 'high', f: [0, 0.6, 0], d: 5.2, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff5a4a" g="#5a2020" />{[-0.95, 0.95].map((x, i) => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.012, 0]} scale={Math.max(0.001, back(rp(v, 0.6 + i * 0.35, 1 + i * 0.35)))}><circleGeometry args={[0.7, 40]} /><meshBasicMaterial color="#e0301e" /></mesh>)}<Fig t={t} who="m" z={1.4 - 0.5 * rp(v, 0, 2)} r={3.1} walk={v < 2 ? 1 : 0} glow={0.85} /></>},
  {at: '20', k: 'drift', f: [0, 1.45, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Sp t={t} c="#ff5a4a" g="#5a2020" /><B p={[0, 0.02, 0.6]} s={[4.6 * rp(v, 0.3, 1.4), 0.03, 0.14]} c="#ffd06a" lit /><Fig t={t} who="m" x={0} z={1.0} glow={1} /><Plate s="聞き役で終わる" p={[-1.85, 1.9, -0.6]} h={0.25} c="#b01e3a" /><Plate s="依存トラブル" p={[1.8, 1.9, -0.6]} h={0.25} c="#b01e3a" /></>},
]};
void [Halo, Say, V];
