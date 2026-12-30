// 第4章 前半：表面のサインは当てにならない → 沈黙テストを自分の目で判定する
import {B, Def, Dining, Door, Fig, Go, Halo, Hush, Mood, Pair, Plate, R, Say, Sp, Sub, Switch1, V, Void, mix, out3, rp, sm} from './all';
export const P10: Def = {k: 10, tels: [
  {at: '4:まったく当て', fx: 'notreliable', rows: ['まったく', '*当てにならない*'], hold: 2},
  {at: '6:3つの小さな', fx: 'signal3', rows: ['*3つの*', '小さなテスト'], hold: 2.2},
  {at: '14:沈黙が', fx: 'calmwave', rows: ['沈黙でも', '*慌てない*'], hold: 2.1},
], dom: ({t, end}) => <Hush v={t - end('8') - 0.15} n={3} c="#7ad0ff" />, beats: [
  {at: '0', k: 'pull', f: [0, 2.0, 0], d: 7.4, el: ({t, v}) => <Door t={t} v={v} no="第4章" rows={['空振りゼロで見極める', '3つのGOサイン']} />},
  {at: '1', k: 'push', f: [0, 1.4, 0], d: 4.8, cut: 'whip', el: ({t}) => <><Void t={t} c="#7a8aff" /><Fig t={t} who="m" aR={1.7} nod={0.5} glow={0.9} /></>},
  {at: '2', k: 'driftR', f: [0, 1.6, 0], d: 5.2, cut: 'fade', el: ({t, at}) => <><Sp t={t} c="#ffb06a" g="#5a3a5a" /><group scale={0.8} position={[0.8, 0.2, -0.3]}><Switch1 t={t} k={0} /></group><Fig t={t} who="m" x={-1.1} z={0.5} r={1} aR={1.1 + 0.25 * Math.sin(t * 9)} glow={0.95} /><Say t={t} s="今、押して|大丈夫？" p={[-1.1, 2.6, 0.6]} at={at('3:スイッチ')} h={0.22} w="m" /></>},
  {at: '4', k: 'orbitL', f: [0, 1.5, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ff9ac4" g="#5a3a6a" /><Fig t={t} who="w" z={0.3} glow={0.95} nod={1.2} aL={0.6} />{[['目が合う', '4:よく目が'], ['ボディタッチ', '4:ボディ'], ['笑顔が多い', '4:笑顔が']].map(([s, q], i) => { const k = out3(rp(t, at(q), at(q) + 0.35)), x = rp(t, at('4:ハッキリ'), at('4:ハッキリ') + 0.3 + i * 0.1); return k <= 0 ? null : <group key={s} position={[(i - 1) * 1.8, 2.38, -0.1]} scale={k}><Plate s={s} p={[0, 0, 0]} h={0.22} c="#c81e64" />{x > 0 && <B p={[0, 0, 0.12]} r={[0, 0, 0.16]} s={[1.6 * x, 0.1, 0.03]} c="#ffd84a" lit />}</group>; })}</>},
  {at: '5', k: 'drift', f: [0, 1.4, 0], d: 5.4, cut: 'fade', el: ({t}) => <><Dining t={t} tbl={false} /><Fig t={t} who="w" z={0.3} glow={0.95} nod={1.6} aR={0.6} />{R(4).map((i) => <Fig key={i} t={t} who={(['g', 'b', 'm', 'g'] as const)[i]} x={[-2.2, -1.2, 1.2, 2.2][i]} z={-0.4} r={[0.9, 0.7, -0.7, -0.9][i]} nod={1} ph={i} glow={0.7} />)}<Plate s="誰にでも笑う" p={[0, 2.55, 0.4]} h={0.28} c="#a82060" /></>},
  {at: '6', k: 'dolly', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Void t={t} c="#ff7a3a" /><Fig t={t} who="m" x={-0.7} r={1} aR={1.5 * rp(v, 0.6, 1)} lean={0.3} glow={0.95} /><Fig t={t} who="w" x={1.1} r={0.9} glow={0.7} /></>},
  {at: '6:3つの小さな', k: 'orbitR', f: [0, 1.75, 0], d: 5.2, cut: 'black', el: ({t}) => <><Sp t={t} c="#5affb0" g="#2c4a6a" /><Go t={t} n={0} /><Fig t={t} who="m" x={-2.1} z={0.5} r={0.9} s={0.8} glow={0.9} /></>},
  {at: '7', k: 'low', f: [0, 1.75, 0], d: 5.4, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#7ad0ff" g="#2c4a7a" /><Sub v={v} no="1" rows={['沈黙テスト', '2〜3秒の無言で慌てないか']} c="#1a6ab8" y={2.4} /><Fig t={t} who="w" z={0.5} s={0.72} glow={1} /></>},
  {at: '8', k: 'push', f: [0, 1.5, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Dining t={t} /><Pair t={t} m={{glow: 0.9, talk: 1.2 * (1 - rp(v, 1, 1.4))}} w={{glow: 0.95, talk: 1.2 * (1 - rp(v, 1, 1.4))}} /></>},
  {at: '9', k: 'close', f: [0.8, 1.5, 0.3], d: 4.2, cut: 'fade', el: ({t, at}) => <><Dining t={t} cold={0.7} tbl={false} /><Fig t={t} who="w" x={0.8} z={0.3} r={0.4 * Math.sin(t * 3)} nod={0.8} aL={0.8 + 0.3 * Math.sin(t * 8)} glow={0.95} /><Say t={t} s="早く帰りたい" p={[0.8, 2.42, 0.4]} at={at('10')} to={at('11')} h={0.22} w="w" /></>},
  {at: '11', k: 'orbitL', f: [0.3, 1.5, 0.2], d: 4.5, cut: 'whip', el: ({t, at}) => <><Dining t={t} cold={0.7} /><Pair t={t} m={{glow: 0.7}} w={{glow: 1, talk: 2.4, aL: 1.3, aR: 1.1, lean: 0.2}} /><Say t={t} s="あ、そういえば！" p={[0.9, 2.45, 0.5]} at={at('12')} to={at('13')} h={0.23} w="w" /></>},
  {at: '13:スマホ', k: 'driftR', f: [0.7, 1.45, 0.3], d: 4.3, cut: 'glide', el: ({t}) => <><Dining t={t} cold={0.8} tbl={false} /><Fig t={t} who="w" x={0.8} z={0.3} r={0.7} phone={1} droop={0.25} glow={0.9} /><Plate s="まだ早い" p={[0.8, 2.4, 0.5]} h={0.27} c="#2458c0" /></>},
  {at: '14', k: 'dolly', f: [0, 1.5, 0], d: 5, cut: 'black', el: ({t}) => <><Mood t={t} m={0.8} /><Pair t={t} m={{glow: 0.9}} w={{glow: 1, aL: 1.0 + 0.1 * Math.sin(t)}} /></>},
  {at: '14:ふっと', k: 'close', f: [0.7, 1.5, 0.3], d: 3.9, cut: 'glide', el: ({t, v}) => <><Mood t={t} m={0.9} tbl={false} /><Fig t={t} who="w" x={0.8} z={0.3} r={mix(0.5, -0.5, sm(rp(v, 0.2, 1)))} nod={0.5 * rp(v, 1, 1.4)} glow={1} /><Halo p={V(0.8, 1.6, 0)} col="#ffc08a" r={1.0 * rp(v, 0.8, 1.4)} o={0.7} /></>},
  {at: '15', k: 'push', f: [0, 1.5, 0], d: 4.6, cut: 'fade', el: ({t, at}) => <><Mood t={t} m={1} /><Pair t={t} m={{glow: 1}} w={{glow: 1}} /><Say t={t} s="無言が|心地いい" p={[0.9, 2.5, 0.4]} at={at('15:無言')} h={0.23} w="w" /></>},
  {at: '16', k: 'orbitR', f: [0, 1.75, 0], d: 5, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#5affb0" g="#2c4a6a" /><Go t={t} n={rp(v, 0.4, 0.8)} /><Fig t={t} who="m" x={-2.1} z={0.5} r={0.9} s={0.8} aR={2.2 * rp(v, 0.7, 1)} glow={0.95} /></>},
]};
void [mix, V];
