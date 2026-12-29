// 境界線3「ごめんね」の2つの顔 → 境界線4 悪口
import {B, Def, Dining, Fig, Halo, Heart, Mark, Office, Pair, Plate, R, Sp, Street, Say, V, Void, Words, back, mix, rp, sm} from './all';
export const P7: Def = {k: 7, judge: [['2', 0], ['5', -0.8], ['9', 0.8], ['18', -0.7], ['21', 0.9]], hide: [['0', '2'], ['16', '17']], tels: [
  {at: '7:感謝', fx: 'thanks', rows: ['*感謝* の裏返し'], hold: 1.7},
  {at: '13:見捨てられ', fx: 'peek', rows: ['*見捨てられ不安*'], hold: 1.7},
  {at: '22:全面的な味方', fx: 'honest', rows: ['求めるのは', '*味方と同情*'], hold: 1.9},
], beats: [
  {at: '0', k: 'push', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#ff8ab4" g="#5a2446" /><Mark t={t} v={v} no="3" tag="境界線" rows={['「ごめんね」の', '本当の意味']} h={0.44} c="#7a2ae0" /></>},
  {at: '2', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t, at}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95}} m={{glow: 0.8}} /><Say t={t} s="私ばっかり話しちゃって" p={[0.5, 2.5, 0.4]} at={at('3')} h={0.22} w="w" /></>},
  {at: '5', k: 'orbitL', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t, at}) => <><Dining t={t} /><Pair t={t} w={{glow: 1, talk: t < at('6') ? 1 : 0}} m={{glow: 0.95, nod: 1}} />{R(7).map((i) => { const u = (t * 0.35 + i / 7) % 1; return <Heart key={i} p={[1.1 * Math.sin(i * 2.4), 1.5 + u * 1.1, 0.2]} s={0.15 * Math.sin(3.14 * u)} />; })}</>},
  {at: '8', k: 'close', f: [0.8, 1.5, 0.2], d: 4, cut: 'flash', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 1}} m={{glow: 0.9}} /><Halo p={V(1, 1.5, -0.1)} col="#ffd0b0" r={1.4} o={0.6} /></>},
  {at: '9', k: 'low', f: [0, 1.4, 0], d: 5, cut: 'black', el: ({t}) => <><Void t={t} c="#5a8aff" /><Fig t={t} who="w" x={0} glow={0.75} droop={0.3} /></>},
  {at: '10', k: 'push', f: [0, 1.6, 0], d: 5, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="w" glow={0.7} droop={0.4} hug={0.6} />{([['うざいって思われた？', '11', -1.5], ['嫌われてない？', '12', 1.5]] as const).map(([s, q, x]) => { const k = back(rp(t, at(q), at(q) + 0.4)); return k <= 0.02 ? null : <group key={s} position={[x, 2.45, 0.2]} scale={k}><Plate s={s} p={[0, 0, 0]} h={0.21} c="#2458c0" /></group>; })}</>},
  {at: '14', k: 'close', f: [0.8, 1.5, 0.3], d: 3.9, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.8, droop: 0.25, lean: 0.35}} /><B p={[0, 1.58, 0.35]} s={[1.5, 0.02, 0.02]} c="#8ad0ff" lit /></>},
  {at: '15', k: 'orbitR', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: mix(0.6, 1, sm(rp(v, 2, 3)))}} m={{glow: 0.95, talk: v < 2.4 ? 1 : 0}} /></>},
  {at: '15:ホッと', k: 'push', f: [0.2, 1.45, 0.2], d: 4.3, cut: 'flash', el: ({t, v}) => <><Dining t={t} tbl={false} /><Fig t={t} who="m" x={-0.8} z={0.3} r={0.9} glow={0.9} lean={-0.15 * rp(v, 1.5, 2.5)} /><Fig t={t} who="w" x={mix(1.4, 0.05, sm(rp(v, 1.2, 3)))} z={0.3} r={-0.9} glow={1} walk={v > 1.2 && v < 3 ? 1 : 0} /></>},
  {at: '16', k: 'push', f: [0, 1.55, 0], d: 5.2, cut: 'black', el: ({t, v}) => <><Sp t={t} c="#8ab4ff" g="#2c3a66" /><Mark t={t} v={v} no="4" tag="境界線" rows={['元カレや周りの', '「悪口」が出るか']} h={0.4} c="#2a62c8" /></>},
  {at: '17', k: 'high', f: [0, 0.9, 0], d: 5, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="m" x={-0.4} glow={0.9} walk={0.8} r={1.2} /><Plate s="本気で心を許した証拠？" p={[0, 2.5, 0.2]} h={0.25} c="#c2500e" /><mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.3, 0.012, 0.2]} scale={rp(t, at('17:落とし穴') - 0.4, at('17:落とし穴'))}><circleGeometry args={[0.75, 40]} /><meshBasicMaterial color="#e0301e" /></mesh></>},
  {at: '18', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, aR: 1.9}} m={{glow: 0.8}} /></>},
  {at: '19', k: 'low', f: [0, 1.45, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff8ab4" g="#5a2446" /><Fig t={t} who="w" x={0} glow={0.9} aR={1.9} />{[-1.7, 1.7].map((x, i) => <group key={x} scale={back(rp(v, i * 1.6 + 0.2, i * 1.6 + 0.6)) || 0.001} position={[x, 1.9, 0]}><Plate s={['印象が悪い', '不安にさせる'][i]} p={[0, 0, 0]} h={0.24} c="#b01e3a" /></group>)}<Plate s="ブレーキ" p={[0, 2.6, 0.2]} h={0.3} c="#d8246c" /></>},
  {at: '20', k: 'close', f: [0.8, 1.5, 0.2], d: 4.1, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9, talk: 0.6, droop: 0.15}} /></>},
  {at: '21', k: 'orbitL', f: [0, 1.45, 0], d: 5, cut: 'black', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 2.4, aR: 1 + 0.4 * Math.sin(t * 7)}} m={{glow: 0.6}} /><Words t={t} from={[0.95, 1.6, 0.6]} to={[-2.5, 2, 1]} n={8} v={0.35} h={0.21} q={['元カレが', '上司が', '親が', '同僚が']} /></>},
  {at: '22', k: 'pull', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Office t={t} /><Fig t={t} who="w" x={0} z={0.7} glow={0.8} droop={0.4} /></>},
  {at: '22:あなたは悪くない', k: 'push', f: [0, 1.4, 0], d: 4.7, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="w" x={0.5} r={-0.9} glow={0.9} droop={0.3} /><Fig t={t} who="m" x={-0.6} r={0.9} glow={1} aR={1.0} /><Halo p={V(0, 1.4, -0.4)} col="#ffd0a0" r={1.8} o={0.7} /></>},
]};
void [Street];
