// 第4章：恋愛対象外フォルダ → 別の男へ流れる → 自分の時間と軸は安売りしない → 手放したくない異性へ
import {B, Card3, Def, Dining, Fig, Folder1, Halo, Heart, Mark, Pair, Phone, Plate, Say, Sp, Splitter, Street, V, Void, back, mix, rp, sm, Heap} from './all';
export const P13: Def = {k: 13, hide: [], tels: [
  {at: '8:ストレス発散', fx: 'leakout', rows: ['*ストレス発散* の', 'はけ口'], hold: 1.8},
  {at: '9:恋愛対象外', fx: 'dumpbin', rows: ['*恋愛対象外*', 'フォルダ'], hold: 1.8},
  {at: '14:安売りしない', fx: 'notcheap', rows: ['*安売りしない*'], hold: 1.8},
  {at: '19:男としての軸', fx: 'axis', rows: ['男としての *軸*'], hold: 1.8},
], beats: [
  {at: '0', k: 'pull', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#ff5a4a" g="#5a2020" /><Mark t={t} v={v} no="4" tag="第4章" rows={['知らないと痛い目を見る', '2つの落とし穴']} h={0.36} c="#b01e3a" /></>},
  {at: '1', k: 'high', f: [0, 0.7, 0], d: 5, cut: 'whip', el: ({t}) => <><Sp t={t} c="#ff5a4a" g="#5a2020" />{[-0.95, 0.95].map((x) => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.012, -0.2]}><circleGeometry args={[0.7, 40]} /><meshBasicMaterial color="#e0301e" /></mesh>)}<Fig t={t} who="m" z={1.0} r={3.1 + 0.3 * Math.sin(t)} glow={0.85} /></>},
  {at: '2', k: 'push', f: [0, 1.55, 0], d: 5.2, cut: 'black', el: ({t, v}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Mark t={t} v={v} no="1" tag="落とし穴" rows={['「恋愛対象外」', 'に入るリスク']} h={0.42} c="#2a62c8" /></>},
  {at: '3', k: 'drift', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9, talk: 1}} m={{glow: 0.8}} /></>},
  {at: '4', k: 'orbitR', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t, at}) => <><Street t={t} k="night" /><Fig t={t} who="w" x={0.6} z={0.7} r={-0.6} glow={0.95} talk={t > at('5') ? 1.2 : 0} /><Fig t={t} who="m" x={-0.7} z={0.7} r={0.8} glow={0.7} /></>},
  {at: '6', k: 'close', f: [0.5, 1.5, 0.5], d: 4, cut: 'glide', el: ({t, at}) => <><Street t={t} k="night" /><Fig t={t} who="w" x={0.6} z={0.7} r={-0.3} glow={0.95} talk={1} /><Say t={t} s="ただ楽しく話したい" p={[0.6, 2.4, 0.8]} at={at('6')} h={0.19} w="w" /></>},
  {at: '8', k: 'low', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="w" x={1.4} r={-0.9} talk={2.4} glow={0.95} aR={1} /><Fig t={t} who="m" x={-1.3} r={0.9} nod={2} glow={mix(0.8, 0.45, rp(v, 1, 6))} droop={0.5 * rp(v, 1, 6)} /><Heap t={t} k={rp(v, 0.3, 6)} z={0.4} /></>},
  {at: '9', k: 'push', f: [0, 1.35, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Folder1 t={t} v={v} /></>},
  {at: '10', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t}) => <><Void t={t} c="#5a8aff" /><Fig t={t} who="w" x={1.0} r={-0.7} glow={0.85} talk={1.4} /><Fig t={t} who="m" x={-0.9} r={0.8} glow={0.5} /><Plate s="価値＝聞く役割だけ" p={[-0.6, 2.5, 0.2]} h={0.24} c="#2458c0" /></>},
  {at: '11', k: 'orbitL', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t, v}) => { const k = sm(rp(v, 2, 4)); return <><Street t={t} k="dusk" /><Fig t={t} who="m" x={-1.7} z={0.6} r={0.9} phone={0.8} glow={0.5} /><Fig t={t} who="b" x={1.8} z={0.4} r={-0.9} glow={0.9} nod={1} /><Fig t={t} who="w" x={mix(-0.6, 1.0, k)} z={0.5} r={k > 0 ? 1.1 : -0.8} walk={k > 0 && k < 1 ? 1 : 0} glow={0.95} /></>; }},
  {at: '12', k: 'close', f: [0, 1.45, 0], d: 4.3, cut: 'black', el: ({t}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="m" glow={0.8} /></>},
  {at: '14', k: 'low', f: [0, 1.5, 0], d: 5, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" /><Card3 p={[-1.45, 1.5, 0]} w={2.5} h={1.5} rows={['話は', '100%受け止める']} on={1} k={1} r={[0, 0.1 * Math.sin(t), 0]} /><Card3 p={[1.45, 1.5, 0]} w={2.5} h={1.5} rows={['時間と基準は', '譲らない']} on={1} k={1} r={[0, -0.1 * Math.sin(t), 0]} /></>},
  {at: '15', k: 'drift', f: [0, 1.6, 0], d: 5, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Phone t={t} p={[0.9, 1.65, 0]} h={2.6} name="彼女" clock="21:08" fs={1.5} msgs={[{s: '今日ちょっと|話聞いてほしい', at: at('16')}, {s: '今日は無理。|土曜なら空いてる', me: true, at: at('17')}]} /><Fig t={t} who="m" x={-1.0} z={0.3} r={0.7} glow={0.95} /></>},
  {at: '18', k: 'orbitR', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Dining t={t} tbl={false} /><Fig t={t} who="w" x={0.9} z={0.2} r={-0.8} glow={0.95} /><Fig t={t} who="m" x={-0.7 - 0.8 * sm(rp(v, 1.6, 3.4))} z={0.3} r={v < 1.6 ? 0.8 : -1.2} walk={v > 1.6 ? 1 : 0} aR={v < 1.6 ? 1.8 : 0.2} glow={1} /></>},
  {at: '19', k: 'push', f: [-0.2, 1.45, 0.1], d: 4.7, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9, nod: 0.6}} m={{glow: 1, talk: 0.9}} /></>},
  {at: '20', k: 'drift', f: [0, 1.45, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="m" x={-1.3} glow={mix(0.8, 0.45, rp(v, 3.4, 4.4))} nod={2} droop={0.3} /><Plate s="何でも聞くおじさん" p={[-1.35, 2.45, 0.1]} h={0.22} c="#2458c0" /><Fig t={t} who="m" x={1.3} glow={mix(0.4, 1, rp(v, 3.4, 4.4))} /><Plate s="軸のある大人の男" p={[1.35, 2.45, 0.1]} h={0.22} c="#c2500e" /></>},
  {at: '21', k: 'orbitL', f: [0, 1.4, 0], d: 4.8, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ff9ab0" g="#5a2c46" /><Fig t={t} who="w" x={0.45} r={-1.1} glow={1} aR={1.3} /><Fig t={t} who="m" x={-0.5} r={0.6} glow={1} /><Halo p={V(0, 1.4, -0.4)} col="#ffc0d8" r={2} o={0.8} /><Heart p={[0, 2.35, 0]} s={0.4 + 0.04 * Math.sin(t * 6)} /></>},
]};
void [B, Splitter, back];
