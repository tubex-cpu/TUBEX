// 第3章 境界線②：舞台の光が男から女へ移る。矢印の向きが全部を決める
import {Arrow, B, Comic, Def, Fig, Halo, Heart, Mood, Pair, Plate, R, Say, Sp, Stage, Sub, V, Void, mix, out3, rp, sm} from './all';
export const P8: Def = {k: 8, tels: [
  {at: '3:意識の矢印', fx: 'flipself', rows: ['意識の矢印が', '全部*「自分」*'], hold: 2},
  {at: '10:特別扱い', fx: 'handoff', rows: ['*相手*のための', 'サービス精神'], hold: 2.2},
], dom: ({v, a, at}) => <>{Math.abs(a - (at('9') - 0.12)) < 0.01 && <Comic v={v} b={3.2} />}</>, beats: [
  {at: '0', k: 'low', f: [0, 1.75, 0], d: 5.4, el: ({t, v}) => <><Sp t={t} c="#ffb06a" g="#6a4030" /><Sub v={v} no="②" rows={['主役が「俺」ではなく', '「目の前の女」か']} c="#c2500e" y={2.4} /><Fig t={t} who="m" x={-0.5} z={0.5} s={0.72} glow={0.9} /><Fig t={t} who="w" x={0.5} z={0.5} s={0.72} glow={1} /></>},
  {at: '2', k: 'dolly', f: [0, 1.3, 0], d: 5.2, cut: 'black', el: ({t}) => <><Stage t={t} k={0.5} open={1} /></>},
  {at: '3', k: 'push', f: [-0.5, 1.4, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Stage t={t} k={0} m={{aR: 1.5, lean: 0.1}} w={{droop: 0.2}} />{R(3).map((i) => <Arrow key={i} u={((v * 0.6 + i / 3) % 1)} a={[-1.25, 1.5, 0.3]} b={[0, 0, 0]} self c="#ff6a3a" />)}</>},
  {at: '4', k: 'orbitL', f: [-0.6, 1.5, 0.1], d: 4.6, cut: 'fade', el: ({t, at}) => <><Sp t={t} c="#c08aff" g="#4a3a7a" /><B p={[0.7, 1.45, -0.2]} r={[0, -0.5, 0]} s={[1.5, 2.7, 0.1]} c="#ffc83a" /><B p={[0.67, 1.45, -0.13]} r={[0, -0.5, 0]} s={[1.3, 2.5, 0.1]} c="#bfe0ff" ei={0.35} /><Fig t={t} who="b" x={-0.8} r={0.9} aR={1.7} glow={1} /><Say t={t} s="俺、カッコいいだろ" p={[-0.7, 2.5, 0.4]} at={at('4:俺')} h={0.2} w="m" /></>},
  {at: '5', k: 'close', f: [-0.6, 1.5, 0.1], d: 4.1, cut: 'glide', el: ({t, at}) => <><Sp t={t} c="#c08aff" g="#4a3a7a" /><Fig t={t} who="b" x={-0.6} r={0.3} aR={1.2 + 0.4 * Math.sin(t * 4)} lean={-0.1} glow={1} /><Say t={t} s="俺、イケてるだろ" p={[-0.6, 2.42, 0.4]} at={at('5:俺')} h={0.21} w="m" /></>},
  {at: '6', k: 'driftR', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#6aa0ff" g="#34488a" /><Fig t={t} who="b" x={-0.9} r={-0.4} aR={1.6} glow={0.8} /><Fig t={t} who="w" x={1.1} r={mix(-0.8, 0.9, sm(rp(v, 1.2, 2.2)))} droop={0.2 * rp(v, 1.2, 2)} glow={mix(1, 0.6, rp(v, 1.2, 2.2))} /></>},
  {at: '7', k: 'crane', f: [0, 1.4, 0], d: 5.4, cut: 'flash', el: ({t, v}) => <><Stage t={t} k={rp(v, 0.8, 2.2)} m={{r: 1, aR: 0.8 * rp(v, 1.4, 2)}} w={{aL: 0.6}} />{R(3).map((i) => <Arrow key={i} u={((v * 0.5 + i / 3) % 1)} a={[-1.1, 1.5, 0.3]} b={[1.15, 1.5, 0.3]} c="#ff6aa8" />)}</>},
  {at: '8', k: 'push', f: [0, 1.45, 0], d: 4.6, cut: 'fade', el: ({t, at}) => <><Mood t={t} m={1} /><Pair t={t} m={{glow: 0.95, lean: 0.15}} w={{glow: 1}} /><Say t={t} s="ヒロインに|してあげよう" p={[-0.9, 2.5, 0.4]} at={at('8:ヒロイン')} h={0.2} w="m" /></>},
  {at: '9', k: 'close', f: [0.8, 1.5, 0.2], d: 4, cut: 'white', el: ({t}) => <><Void t={t} c="#ff7ab0" /><Fig t={t} who="w" x={0.8} r={-0.3} glow={1} aL={1.4} aR={1.4} /></>},
  {at: '10', k: 'orbitR', f: [0, 1.35, 0], d: 5.2, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff9a6a" g="#6a3a4a" /><Fig t={t} who="m" x={-0.9} r={0.9} lean={0.25} aR={1.1} glow={0.9} /><Fig t={t} who="w" x={0.9} r={-0.9} glow={1} /><Halo p={V(0.9, 1.4, -0.2)} col="#ffd06a" r={1.3 * rp(v, 0.4, 1.4)} o={0.8} /></>},
  {at: '11', k: 'close', f: [0, 1.6, 0], d: 4, cut: 'black', el: ({t}) => <><Void t={t} c="#ff8ac0" /><Fig t={t} who="w" glow={1} /></>},
  {at: '12', k: 'drift', f: [0, 1.4, 0], d: 5.4, cut: 'whip', el: ({t, at}) => { const a = t > at('12:私を'), p = t > at('12:目線一つ'); return <><Sp t={t} c={p ? '#ffb04a' : '#c08aff'} g="#4a3a6a" /><Fig t={t} who="w" z={0.6} s={0.9} glow={1} aR={p ? 1.5 : 0} /><Fig t={t} who="b" x={-1.7} z={-0.2} r={-0.4} aR={1.5} glow={a ? 0.5 : 0.95} /><Fig t={t} who="m" x={1.7} z={-0.2} r={-0.9} glow={a ? 1 : 0.5} aL={0.8} /><Plate s="自分に酔う" p={[-1.7, 2.55, 0.2]} h={0.26} c="#2458c0" />{a && <Plate s="大切にする" p={[1.7, 2.55, 0.2]} h={0.26} c="#b8481a" />}{p && <Heart p={[1.0, 1.7, 0.7]} s={0.3 + 0.03 * Math.sin(t * 6)} />}</>; }},
]};
void out3;
