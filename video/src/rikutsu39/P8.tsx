// 境界線5 小さな不満 → 5つの判定表 → 突破口は全開
import type React from 'react';
import {Pl, B, Crack, Def, Dining, Fig, Halo, Home, Mark, Pair, Phone, Plate, R, Say, Sp, Street, Table5, V, Void, back, mix, rp, sm} from './all';
export const P8: Def = {k: 8, judge: [['2', -0.7], ['7', 0.8], ['12', 0.9]], hide: [['0', '2'], ['10', '12'], ['13', 'tail']], tels: [
  {at: '9:構ってほしい', fx: 'redthread', rows: ['言葉の代わりに', '*試し行動*'], hold: 1.9},
  {at: '14:突破口', fx: 'allopen', rows: ['突破口は', '*すでに全開*'], hold: 2},
], beats: [
  {at: '0', k: 'push', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#5ad0a0" g="#24504a" /><Mark t={t} v={v} no="5" tag="境界線" rows={['「小さな不満」を', '言葉にできるか']} h={0.42} c="#0f8a6a" /></>},
  {at: '2', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t}) => <><Street t={t} k="dusk" /><Fig t={t} who="w" x={0.6} z={0.6} r={-0.8} glow={0.9} talk={0.7} /><Fig t={t} who="m" x={-0.6} z={0.6} r={0.8} glow={0.8} /></>},
  {at: '3', k: 'orbitR', f: [0, 1.4, 0], d: 4.9, cut: 'fade', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: mix(0.95, 0.65, rp(v, 1.5, 3)), droop: 0.35 * rp(v, 1.5, 3)}} m={{glow: 0.95, talk: 1.8, aR: 1}} /></>},
  {at: '4', k: 'close', f: [0.8, 1.5, 0.2], d: 4, cut: 'whip', el: ({t, at}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9, talk: 0.7}} /><Say t={t} s="ちょっと悲しかったな" p={[0.75, 2.38, 0.4]} at={at('4')} h={0.18} w="w" /></>},
  {at: '5', k: 'pull', f: [0, 1.4, 0], d: 4.8, cut: 'flash', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 1}} m={{glow: 0.95, nod: 1}} /><Halo p={V(0, 1.4, -0.3)} col="#ffb8d0" r={1.8} o={0.6} /></>},
  {at: '6', k: 'low', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Street t={t} k="night" /><Fig t={t} who="w" x={0.8 + 0.4 * v} z={0.3 - 0.2 * v} r={1.6} walk={1} glow={0.6} /><Fig t={t} who="m" x={-0.9} z={0.7} r={0.9} glow={0.8} /></>},
  {at: '7', k: 'drift', f: [0, 1.35, 0], d: 5, cut: 'black', el: ({t}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="w" glow={0.7} droop={0.4} />{[-1.7, 1.7].map((x) => <Fig key={x} t={t} who="g" x={x} z={-0.3} r={-x * 0.5} glow={0.5} />)}</>},
  {at: '8', k: 'push', f: [0, 1.45, 0], d: 4.9, cut: 'whip', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.7, nod: 1}} m={{talk: 1.6}} /><Plate s={`我慢 ${Math.round(100 * rp(v, 0.3, 3.5))}%`} p={[1.1, 2.4, 0.5]} h={0.26} c="#b01e3a" /></>},
  {at: '8:突然LINE', k: 'orbitL', f: [0, 1.6, 0], d: 5, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Phone t={t} p={[0.9, 1.65, 0]} h={2.6} name="彼女" clock="22:40" fs={1.5} msgs={[{s: '今日ありがとう！', me: true, at: 0}, {s: 'また行こうね', me: true, at: t - v + 0.6}, {s: '……', at: t - v + 2.2}]} /><Fig t={t} who="m" x={-1.0} z={0.3} r={0.8} glow={0.7} droop={0.3} /></>},
  {at: '9', k: 'close', f: [0, 1.35, 0.6], d: 4.2, cut: 'fade', el: ({t}) => <><Home t={t} a="night" b="night" lamp={0.6} /><Fig t={t} who="w" x={0} z={0.8} glow={0.8} droop={0.4} phone={1} /></>},
  {at: '10', k: 'low', f: [0, 1.45, 0], d: 4.6, cut: 'black', el: ({t}) => <><Sp t={t} c="#ffd08a" g="#5a4420" /><Fig t={t} who="m" glow={1} aR={1.3} aL={1.3} /></>},
  {at: '11', k: 'drift', f: [0, 1.55, 0], d: 5.6, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Table5 t={t} q={[['1', '少しずつ話す', '初回で全部', t - v + 0.4], ['2', '質問が返る', 'ずっと自分', t - v + 1.2], ['3', '感謝', '不安の確認', t - v + 2.0], ['4', '控えめ', '悪口が多い', t - v + 2.8], ['5', '言葉で伝える', '試し行動', t - v + 3.6]]} /></>},
  {at: '12', k: 'push', f: [0, 1.4, 0], d: 4.9, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 1.6}} m={{glow: 0.8}} /></>},
  {at: '13', k: 'orbitR', f: [0, 1.35, 0], d: 4.8, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="m" glow={mix(0.55, 1, rp(v, 2.6, 3.6))} droop={0.7 * (1 - rp(v, 2.6, 3.6))} /></>},
  {at: '14', k: 'dolly', f: [0, 1.7, 0], d: 6, cut: 'black', el: ({t, v}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.45 + 0.35 * sm(rp(v, 1.5, 4))} /><Fig t={t} who="m" x={-0.2} z={1.3} r={3.1} glow={0.9} /></>},
  {at: '15', k: 'pull', f: [0, 1.75, 0], d: 5.9, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" />{[-1.7, 1.7].map((x) => <Fig key={x} t={t} who="g" x={x} z={-0.3} glow={0.45} droop={0.3} />)}<Cyl v={v} /><Fig t={t} who="m" y={1.0 * sm(rp(v, 0.6, 2))} glow={1} /></>},
  {at: '16', k: 'close', f: [0, 1.45, 0], d: 4.2, cut: 'fade', el: ({t}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Fig t={t} who="w" glow={1} /></>},
  {at: '17', k: 'drift', f: [0, 1.6, 0], d: 5.8, cut: 'whip', el: ({t}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.8} /><Fig t={t} who="m" z={0.8} r={3.1} walk={1} glow={0.95} /></>},
  {at: '18', k: 'push', f: [0, 1.5, 0], d: 5.5, cut: 'fade', el: ({t, v}) => <><Sp t={t} c="#ffb06a" g="#5a3426" />{R(3).map((i) => { const k = back(rp(v, i * 0.3, i * 0.3 + 0.45)); return k <= 0.02 ? null : <group key={i} position={[(i - 1) * 2.0, 1.5 + 0.05 * Math.sin(t * 2 + i), 0]} scale={k}><Pl s={`ステップ${i + 1}`} p={[0, 0, 0.02]} h={0.29} c={['#c2500e', '#d8246c', '#7a2ae0'][i]} /></group>; })}</>},
]};
const Cyl: React.FC<{v: number}> = ({v}) => <B p={[0, 0.5 * sm(rp(v, 0.6, 2)), 0]} s={[1.3, Math.max(0.02, 1.0 * sm(rp(v, 0.6, 2))), 1.1]} c="#ff9a3a" ei={0.3} />;
