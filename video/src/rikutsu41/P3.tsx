// 第1章 おわり：地獄の2択 → 谷 → 色恋スイッチで飛び越える
import {B, Comic, Def, Dining, Fig, Halo, Heart, Mood, Night, Office, Pair, Plate, Plush, R, Sp, Stage, Switch1, V, Valley, Void, back, mix, out3, rp, sm} from './all';
export const P3: Def = {k: 3, tels: [
  {at: '1:地獄の', fx: 'forkhell', rows: ['地獄の', '*2択*'], hold: 1.7},
  {at: '10:別人のように', fx: 'rewrite', rows: ['空気を', '*塗り替える*'], hold: 2},
  {at: '11:色恋スイッチ', fx: 'bridgeup', rows: ['谷を一気に', '*飛び越える*'], hold: 2.4},
], dom: ({v, a, at}) => <>{Math.abs(a - (at('8:少女漫画') - 0.12)) < 0.01 && <Comic v={v} b={4.6} />}</>, beats: [
  {at: '0', k: 'high', f: [0, 1, 0], d: 5.4, el: ({t}) => <><Sp t={t} c="#ff6a5a" g="#6a2c40" /><Fig t={t} who="m" glow={0.95} nod={0.5} /><B p={[-1.5, 0.03, -1.2]} r={[0, 0.7, 0]} s={[0.7, 0.05, 3]} c="#4a86e0" /><B p={[1.5, 0.03, -1.2]} r={[0, -0.7, 0]} s={[0.7, 0.05, 3]} c="#e04a5a" /></>},
  {at: '2', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#7aa8ff" g="#34488a" /><Plush t={t} k={rp(v, 0.2, 1.1)} s={0.95} /><Fig t={t} who="w" x={1.7} z={-0.5} r={2.4} walk={0.6} glow={0.8} /><Plate s="無害な いい人" p={[0, 2.8, 0.3]} h={0.31} c="#2458c0" /></>},
  {at: '3', k: 'driftR', f: [0, 1.4, 0], d: 5, cut: 'glide', el: ({t}) => <><Sp t={t} c="#ff5a4a" g="#6a2438" /><Fig t={t} who="b" x={-0.3} r={1.1} aR={1.6} aL={1.3} lean={0.45} glow={0.8} /><Fig t={t} who="w" x={1.6} r={0.8} walk={1} lean={-0.2} glow={0.9} /><Plate s="キモいおじさん" p={[0, 2.8, 0.3]} h={0.31} c="#b01e3a" /></>},
  {at: '4', k: 'dolly', f: [0, 1.3, 0], d: 5.4, cut: 'flash', el: ({t, v}) => { const k = out3(rp(v, 0.7, 1.4)); return <><Void t={t} c="#ffa04a" />{[-1, 1].map((d) => R(8).map((i) => <B key={`${d}${i}`} p={[d * (1.4 + 0.5 * (i % 2)) + d * k * (1 + (i % 3)), 0.5 + Math.floor(i / 2) * 0.6 + k * Math.sin(i * 2), 0.3 * (i % 2)]} r={[k * i, k * i, k * d]} s={[0.5, 0.56, 0.4]} c={d < 0 ? '#4a86e0' : '#e04a5a'} />))}<Fig t={t} who="m" z={0.6} aL={1.6 * k} aR={1.6 * k} glow={1} /></>; }},
  {at: '5', k: 'push', f: [0, 1.4, 0], d: 5.2, cut: 'whip', el: ({t, v}) => <><Stage t={t} k={0} open={out3(rp(v, 0.3, 1.8))} m={{x: 0, r: 0, glow: 1}} w={{o: 0}} /></>},
  {at: '6', k: 'close', f: [0, 1.45, 0], d: 4, cut: 'black', el: ({t}) => <><Void t={t} c="#ff8a4a" /><Fig t={t} who="m" glow={1} /></>},
  {at: '7', k: 'low', f: [0, 1.4, 0], d: 4.8, cut: 'fade', el: ({t, v}) => <><Void t={t} c="#ffb04a" /><Fig t={t} who="m" aR={2.3 * out3(rp(v, 0.3, 1))} glow={1} /><Halo p={V(0.45, 2.3, 0.2)} col="#ffe08a" r={0.9 * rp(v, 0.8, 1.4)} o={0.9} /></>},
  {at: '8', k: 'push', f: [0, 1.45, 0], d: 4.9, cut: 'whip', el: ({t, v}) => <><Mood t={t} m={sm(rp(v, 0.8, 2.4))} /><Pair t={t} m={{glow: mix(0.7, 1, rp(v, 0.8, 2)), lean: 0.2 * rp(v, 1.4, 2.4)}} w={{glow: 0.9}} /></>},
  {at: '8:少女漫画', k: 'orbitL', f: [0, 1.5, 0], d: 4.7, cut: 'white', el: ({t}) => <><Void t={t} c="#ff7ab0" /><Fig t={t} who="m" x={-0.7} r={0.9} aR={1.2} lean={0.15} glow={1} /><Fig t={t} who="w" x={0.75} r={-0.9} aL={1.6} aR={1.6} glow={1} /></>},
  {at: '9', k: 'drift', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t}) => <><Office t={t} /><Fig t={t} who="m" x={-0.8} z={0.4} r={0.8} talk={0.8} glow={0.8} /><Fig t={t} who="w" x={0.9} z={0.4} r={-0.8} nod={0.8} glow={0.85} /><Plate s="普段はフラット" p={[0, 2.6, 0.5]} h={0.28} c="#2458c0" /></>},
  {at: '10', k: 'crane', f: [0, 1.4, 0], d: 5.2, cut: 'glide', el: ({t, v}) => <><Mood t={t} m={sm(rp(v, 0.8, 3.4))} /><Pair t={t} m={{glow: 1, lean: 0.25}} w={{glow: 0.95}} /></>},
  {at: '11', k: 'wide', f: [0, 0.5, 0], d: 7.4, cut: 'whip', el: ({t}) => <Valley t={t} x={-0.6} her />},
  {at: '11:この色恋', k: 'crane', f: [0, 1.0, 0], d: 6.6, cut: 'fade', el: ({t, v}) => { const k = back(rp(v, 0.6, 1.4)); return <><Valley t={t} lab={false} x={-0.6} her />{k > 0.02 && <group position={[-3.1, 0.75, 0.8]} scale={0.32 * k}><Switch1 t={t} k={rp(v, 1.6, 1.9)} /></group>}{R(9).map((i) => { const u = rp(v, 1.8 + i * 0.09, 2.4 + i * 0.09); return u <= 0 ? null : <Heart key={i} p={[mix(-2.2, 2.4, i / 8), 0.5 + 1.1 * Math.sin((3.14 * i) / 8), 0.2]} s={0.24 * back(u)} />; })}</>; }},
]};
void [Dining, Night];
