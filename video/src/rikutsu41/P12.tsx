// 第5章 演出1：笑いの断絶。笑い声を断ち切って、3秒だけ黙って見つめる
import {B, Comic, Def, Dining, Door, Fig, Halo, Heart, Hush, Mood, Pair, Plate, R, Say, Sp, Sub, Trip, V, Valley, Void, mix, out3, rp, sm} from './all';
const Haha: React.FC<{t: number; o: number}> = ({t, o}) => <>{R(8).map((i) => { const u = (t * 0.7 + i / 8) % 1; return o <= 0.02 ? null : <B key={i} p={[(i % 2 ? 1 : -1) * (1.0 + 0.5 * u), 2.0 + 0.8 * u, 0.4 + 0.1 * (i % 3)]} r={[0, 0, 0.5 * Math.sin(i * 3)]} s={[0.2 * Math.sin(3.14 * u) * o, 0.07, 0.03]} c={i % 3 ? '#ffd84a' : '#ff9a3a'} lit />; })}</>;
export const P12: Def = {k: 12, tels: [
  {at: '2:5つの具体', fx: 'fiveplanks', rows: ['*5つの*', '具体演出'], hold: 2.6},
  {at: '10:ふと笑顔', fx: 'smileoff', rows: ['笑顔を', '*スッと消す*'], hold: 1.9},
  {at: '16:トーンの', fx: 'slowlow', rows: ['*低く* そして', '*ゆっくり*'], hold: 2.6},
  {at: '22:二人だけ', fx: 'roomfor2', rows: ['*二人だけ*の', '密室'], hold: 1.9},
], dom: ({t, v, a, at, end}) => <><Trip i={0} o={t > at('5') && t < at('22:二人だけ') - 0.1 ? 1 : 0} /><Hush v={t - end('11') - 0.15} n={3} />{Math.abs(a - (at('19') - 0.12)) < 0.01 && <Comic v={v} b={4} />}</>, beats: [
  {at: '0', k: 'pull', f: [0, 2.0, 0], d: 7.4, el: ({t, v}) => <Door t={t} v={v} no="第5章" rows={['女が頭真っ白になる', '5つの動き']} />},
  {at: '1', k: 'orbitL', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Mood t={t} m={sm(rp(v, 2.5, 5))} /><Pair t={t} m={{glow: 0.95}} w={{glow: 0.95, nod: 0.5}} /></>},
  {at: '2', k: 'wide', f: [0, 0.7, 0], d: 6.4, cut: 'fade', el: ({t, v}) => <Valley t={t} lab={false} n={0} x={-0.6 + 0.2 * rp(v, 1, 3)} her />},
  {at: '2:デートの流れ', k: 'crane', f: [0, 0.8, 0], d: 6.2, cut: 'glide', el: ({t, v}) => <Valley t={t} n={5 * rp(v, 0.2, 2)} names={['1', '2', '3', '4', '5']} x={-0.6} her />},
  {at: '3', k: 'close', f: [0, 1.5, 0], d: 4.3, cut: 'black', el: ({t}) => <><Void t={t} c="#ff9a6a" /><Fig t={t} who="m" glow={1} /></>},
  {at: '4', k: 'low', f: [0, 1.75, 0], d: 5.4, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#ff8ab4" g="#5a2c50" /><Sub v={v} no="1" rows={['空気の切り替え', '3秒だけ目を合わせる']} c="#c81e64" y={2.4} /><Fig t={t} who="m" x={-0.5} r={0.9} z={0.5} s={0.72} glow={1} /><Fig t={t} who="w" x={0.5} r={-0.9} z={0.5} s={0.72} glow={1} /></>},
  {at: '5', k: 'drift', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} m={{nod: 1.6, talk: 0.8, glow: 0.9}} w={{nod: 1.6, glow: 0.95}} /></>},
  {at: '6', k: 'push', f: [0, 1.5, 0], d: 5, cut: 'fade', el: ({t, v}) => { const k = rp(v, 1.6, 1.9); return <><Mood t={t} m={k * 0.8} /><Pair t={t} m={{nod: 1.6 * (1 - k), glow: 1}} w={{nod: 1.6 * (1 - k), glow: 0.95}} /><Haha t={t} o={1 - k} />{k > 0 && v < 2.6 && <B p={[0, 1.7, 0.9]} s={[0.05, 3.4, 0.05]} c="#fff0a0" lit />}</>; }},
  {at: '7', k: 'orbitR', f: [0, 1.5, 0], d: 5, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} m={{nod: 2.6, aR: 0.7, glow: 0.9}} w={{nod: 2.6, aL: 0.9, lean: 0.1, glow: 0.95}} /><Haha t={t} o={1} /></>},
  {at: '8', k: 'driftR', f: [0, 1.5, 0], d: 5, cut: 'fade', el: ({t}) => <><Dining t={t} cold={0.6} /><Pair t={t} m={{nod: 2.2, talk: 2, aR: 1.1 + 0.3 * Math.sin(t * 6), glow: 0.8}} w={{nod: 0.4, glow: 0.8}} /></>},
  {at: '9', k: 'close', f: [-0.8, 1.5, 0.2], d: 4.2, cut: 'flash', el: ({t}) => <><Mood t={t} m={0.7} tbl={false} /><Fig t={t} who="m" x={-0.8} z={0.2} r={0.5} glow={1} /></>},
  {at: '10', k: 'dolly', f: [-0.4, 1.5, 0.2], d: 4.6, cut: 'whip', el: ({t, v}) => { const k = rp(v, 1.2, 1.6); return <><Mood t={t} m={k} /><Pair t={t} m={{nod: 2.4 * (1 - k), glow: 1}} w={{nod: 1.6 * (1 - k), glow: 0.95}} /><Haha t={t} o={1 - k} /></>; }},
  {at: '11', k: 'push', f: [0, 1.6, 0.1], d: 4.4, cut: 'black', el: ({t, v}) => <><Mood t={t} m={1} /><Pair t={t} m={{glow: 1, lean: 0.12}} w={{glow: 1}} />{R(16).map((i) => <B key={i} p={[mix(-0.75, 0.75, i / 15), 1.62, 0.4]} s={[0.05 * rp(v, 2 + i * 0.04, 2.3 + i * 0.04), 0.03, 0.03]} c="#ffd06a" lit />)}</>},
  {at: '12', k: 'orbitL', f: [-0.6, 1.5, 0.2], d: 4.3, cut: 'fade', el: ({t}) => <><Mood t={t} m={1} tbl={false} /><Fig t={t} who="m" x={-0.7} z={0.2} r={0.5} talk={0.5} glow={1} />{R(3).map((i) => { const u = (t * 0.3 + i / 3) % 1; return <mesh key={i} position={[-0.3 + 1.6 * u, 1.45, 0.5]} rotation={[0, 0.9, 0]} scale={0.2 + 0.7 * u}><torusGeometry args={[0.5, 0.03 * (1 - u) + 0.005, 8, 50]} /><meshBasicMaterial color="#ffb04a" toneMapped={false} /></mesh>; })}</>},
  {at: '13', k: 'close', f: [-0.6, 1.5, 0.2], d: 4.1, cut: 'glide', el: ({t, at}) => <><Mood t={t} m={1} tbl={false} /><Fig t={t} who="m" x={-0.7} z={0.2} r={0.4} talk={0.4} glow={1} /><Say t={t} s="笑った時のその顔" p={[-0.6, 2.42, 0.4]} at={at('13:笑った')} to={at('13:ちょっとずるい')} h={0.2} w="m" /><Say t={t} s="ずるいね" p={[-0.6, 2.42, 0.4]} at={at('13:ちょっとずるい')} h={0.3} w="m" /></>},
  {at: '14', k: 'driftR', f: [0, 1.5, 0.1], d: 4.7, cut: 'fade', el: ({t, at}) => <><Mood t={t} m={1} /><Pair t={t} m={{talk: 0.4, glow: 1, lean: 0.12}} w={{glow: 1, aL: 1.2 * rp(t, at('15:見惚れ'), at('15:見惚れ') + 0.4)}} /><Say t={t} s="ちょっと|見惚れてた" p={[-0.9, 2.5, 0.4]} at={at('15:見惚れ') - 0.4} h={0.23} w="m" /></>},
  {at: '16', k: 'orbitR', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t}) => <><Sp t={t} c="#ff9a5a" g="#5a3050" /><Fig t={t} who="m" glow={1} talk={0.4} /></>},
  {at: '17', k: 'crane', f: [0, 1.5, 0], d: 5, cut: 'fade', el: ({t, v}) => { const k = sm(rp(v, 1.2, 2.2)); return <><Mood t={t} m={k} /><Pair t={t} m={{nod: 2.2 * (1 - k), glow: 1, lean: 0.15 * k}} w={{nod: 2 * (1 - k), glow: 0.95}} /><Haha t={t} o={1 - k} /></>; }},
  {at: '18', k: 'dolly', f: [0.6, 1.5, 0.2], d: 4.6, cut: 'black', el: ({t, v}) => <><Void t={t} c="#ff5a8a" /><Fig t={t} who="w" x={0.6} r={-0.3} glow={1} aL={0.9 * rp(v, 1, 1.4)} /></>},
  {at: '19', k: 'push', f: [0, 1.5, 0], d: 4.4, cut: 'white', el: ({t, at}) => <><Void t={t} c="#ff7ab0" /><Fig t={t} who="w" x={0.6} r={-0.6} glow={1} aL={1.4} /><Fig t={t} who="m" x={-0.7} r={0.7} glow={1} /><Say t={t} s="男と女の時間だ" p={[0.4, 2.5, 0.4]} at={at('19:男と女')} h={0.22} w="w" /></>},
  {at: '20', k: 'pull', f: [0, 1.4, 0], d: 4.6, cut: 'fade', el: ({t}) => <><Mood t={t} m={1} /><Pair t={t} m={{glow: 1}} w={{glow: 1}} /><Heart p={[0, 1.9 + 0.05 * Math.sin(t * 3), 0.3]} s={0.36} /></>},
  {at: '21', k: 'close', f: [0, 1.6, 0.1], d: 4.1, cut: 'whip', el: ({t}) => <><Mood t={t} m={1} /><Pair t={t} m={{glow: 1, lean: 0.15}} w={{glow: 1, lean: 0.1}} /></>},
  {at: '22', k: 'crane', f: [0, 1.4, 0], d: 5.4, cut: 'glide', el: ({t, v}) => <><Mood t={t} m={1} /><Pair t={t} m={{glow: 1}} w={{glow: 1}} />{[-1, 1].map((d) => <B key={d} p={[d * mix(6, 2.5, sm(rp(v, 0.8, 2.6))), 1.9, 0.8]} s={[0.5, 4, 0.4]} c="#a8203a" />)}<Halo p={V(0, 1.5, 0)} col="#ffb06a" r={1.8 * rp(v, 1.4, 2.6)} o={0.6} /></>},
]};
void [Plate, out3];
