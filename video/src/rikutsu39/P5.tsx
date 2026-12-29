// 健全な女性の3回のデートと、初回で全部話す女性 → 隙の正体 → 壁の比較 → どっち？
import {B, Crack, Def, Dining, Fig, Gates, Halo, Heap, Heart, Lock, Pair, Plate, Quiz, R, Say, Sp, Steps, Street, V, Void, Words, back, mix, rp, sm, stepXY} from './all';
export const P5: Def = {k: 5, judge: [['1', 0], ['4', -0.8], ['7', 0.85], ['13:あなたに恋', 0.2], ['13:私に興味を', 0.9], ['19:あなたへの本物', -0.8], ['19:承認飢餓', 0.8], ['20', 0]], hide: [['11', '13'], ['16', '18'], ['21', 'tail']], tels: [
  {at: '4:少しずつ', fx: 'stepbystep', rows: ['*少しずつ*', '深い話へ'], hold: 1.7},
  {at: '10:止まらなく', fx: 'spill', rows: ['*止まらない*'], hold: 1.5},
  {at: '12:心のガード', fx: 'unlatch', rows: ['ガードがゆるく', '*隙がある*'], hold: 1.9},
  {at: '19:本物の好意', fx: 'whichone', rows: ['好意か *渇きか*'], hold: 1.9},
], dom: ({t, at, b}) => <Quiz v={t - at('20')} b={Math.min(2.7, b - at('20'))} s="どこを見れば分かる？" />, beats: [
  {at: '0', k: 'drift', f: [0, 1.4, 0], d: 5, el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.8}} m={{glow: 0.8}} /><Plate s="1回目の食事" p={[-1.2, 2.55, 0.4]} h={0.25} c="#0f8a6a" /></>},
  {at: '2', k: 'close', f: [0.8, 1.5, 0.2], d: 4.1, cut: 'whip', el: ({t, at}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9, talk: 0.7}} /><Say t={t} s="兄弟が2人いて……" p={[0.6, 2.35, 0.4]} at={at('2')} h={0.19} w="w" /></>},
  {at: '3', k: 'orbitR', f: [0, 1.4, 0], d: 4.7, cut: 'fade', el: ({t}) => <><Sp t={t} c="#5ad0a0" g="#24504a" /><Lock t={t} k={0.1} p={[0.9, 0, -0.2]} s={0.9} /><Fig t={t} who="w" x={-0.6} z={0.4} glow={0.9} /></>},
  {at: '4', k: 'pull', f: [0, 1.6, 0], d: 6.4, cut: 'whip', el: ({t, u}) => { const i = Math.min(2, u * 3.2), q = stepXY(3, i); return <><Sp t={t} c="#5ad0a0" g="#24504a" /><Steps q={['1回目', '2回目', '3回目']} on={i + 1} c="#0f8a6a" /><Fig t={t} who="w" x={q[0]} y={q[1]} glow={0.95} r={0.5} walk={u < 0.7 ? 1 : 0} /></>; }},
  {at: '5', k: 'dolly', f: [0, 1.4, 0], d: 4.8, cut: 'black', el: ({t}) => <><Void t={t} c="#5a8aff" /><Fig t={t} who="w" glow={0.8} /></>},
  {at: '6', k: 'push', f: [-0.6, 1.5, 0.2], d: 4.3, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.85}} m={{glow: 0.95, nod: 1.4}} /></>},
  {at: '7', k: 'close', f: [0.9, 1.5, 0.3], d: 3.9, cut: 'flash', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 2, droop: 0.2}} /></>},
  {at: '8', k: 'orbitL', f: [0, 1.4, 0], d: 5, cut: 'glide', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 2, aR: 0.8}} /><Words t={t} from={[0.95, 1.6, 0.6]} to={[-2.5, 1.9, 1]} n={9} v={0.35} q={['母親と不仲', '馴染めない', '自分が嫌い']} h={0.2} /></>},
  {at: '9', k: 'high', f: [0, 0.9, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Fig t={t} who="w" x={1.4} r={-0.9} talk={2} glow={0.95} /><Fig t={t} who="m" x={-1.4} r={0.9} glow={0.6} /><Heap t={t} k={rp(v, 0, 3)} z={0.4} /></>},
  {at: '10', k: 'push', f: [0.7, 1.5, 0.2], d: 4.4, cut: 'fade', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: 1, talk: 2.4, aR: 1 + 0.3 * Math.sin(t * 7), aL: 1}} m={{nod: 1}} />{R(10).map((i) => <B key={i} p={[1.05 + 0.75 * Math.sin(i * 2 + t), 1.6 + 0.6 * Math.cos(i * 3 + t * 1.2), 0.5]} r={[0, 0, 0.785]} s={[0.09 * Math.abs(Math.sin(t * 3 + i)), 0.09 * Math.abs(Math.sin(t * 3 + i)), 0.02]} c="#ffe88a" lit o={rp(v, 0.5, 1)} />)}</>},
  {at: '11', k: 'pull', f: [0, 1.4, 0], d: 4.8, cut: 'black', el: ({t}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" /><Fig t={t} who="m" glow={0.95} aR={1.7} /></>},
  {at: '12', k: 'drift', f: [0, 1.4, 0], d: 5.2, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Lock t={t} k={rp(v, 0.8, 4.4)} p={[0.8, 0, -0.3]} /><Fig t={t} who="w" x={-1.0} z={0.3} glow={0.9} talk={1.6} /><Words t={t} from={[-0.9, 1.6, 0.5]} to={[-3.2, 2.2, 1]} n={5} v={0.3} /></>},
  {at: '13', k: 'orbitR', f: [0, 1.4, 0], d: 4.9, cut: 'fade', el: ({t}) => <><Sp t={t} c="#ff8ab4" g="#5a2446" /><Fig t={t} who="w" x={0.6} r={-0.5} glow={0.9} /><Heart p={[-0.9, 1.6, 0]} s={0.7} c="#b0b8d8" /><B p={[-0.9, 1.75, 0.35]} r={[0, 0, 0.6]} s={[1.5, 0.12, 0.06]} c="#ff4a3a" lit /></>},
  {at: '13:私に興味を', k: 'push', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="w" x={0.3} glow={1} aR={1} aL={1} /><Halo p={V(0.3, 1.4, -0.4)} col="#ffd8a0" r={1.8} o={0.8} /><Fig t={t} who="m" x={-1.5} z={0.4} r={1} glow={0.5} nod={1} /></>},
  {at: '14', k: 'low', f: [0, 1.3, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Street t={t} k="dusk" /><Fig t={t} who="m" z={0.6} y={0.5 * Math.abs(Math.sin(v * 3)) * (1 - rp(v, 1.6, 2))} aL={2.4 - 2 * rp(v, 1.7, 2.1)} aR={2.4 - 2 * rp(v, 1.7, 2.1)} droop={0.8 * rp(v, 1.8, 2.4)} glow={mix(1, 0.5, rp(v, 1.8, 2.3))} /></>},
  {at: '15', k: 'close', f: [0, 1.45, 0], d: 4.2, cut: 'black', el: ({t}) => <><Sp t={t} c="#8ab4ff" g="#2c3a66" /><Fig t={t} who="m" glow={0.8} /></>},
  {at: '16', k: 'drift', f: [0, 1.6, 0], d: 6, cut: 'whip', el: ({t}) => <><Void t={t} c="#5a7aff" /><Crack t={t} k={0} lab="ガードが鉄壁の女性" /><Fig t={t} who="m" x={-0.2 + 0.12 * Math.sin(t * 6)} z={1.0} r={3.0} lean={0.35} aR={1.4} aL={1.4} glow={0.6} /></>},
  {at: '17', k: 'dolly', f: [0, 1.6, 0], d: 6, cut: 'flash', el: ({t, v}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.25 + 0.2 * sm(rp(v, 0.6, 4))} lab="話してくれる女性" /><Fig t={t} who="m" x={-1.3} z={1.1} r={2.6} glow={0.95} /></>},
  {at: '17:すでに自分から', k: 'push', f: [0.2, 1.3, 0], d: 4.7, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Lock t={t} k={rp(v, 0, 2.8)} p={[0.1, 0, -0.3]} /><Fig t={t} who="w" x={-1.4} z={0.4} r={0.6} glow={0.95} aR={1.2} /></>},
  {at: '18', k: 'orbitL', f: [0, 1.5, 0], d: 5.4, cut: 'fade', el: ({t}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.45} /><Fig t={t} who="w" x={0.95} z={1.0} r={-0.6} glow={0.95} talk={1.4} /><Fig t={t} who="m" x={-0.95} z={1.0} r={0.8} glow={0.9} /></>},
  {at: '19', k: 'push', f: [0, 1.45, 0], d: 4.8, cut: 'black', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{talk: 1.6, glow: 1}} m={{glow: 0.7}} /></>},
  {at: '20', k: 'close', f: [0, 1.4, 0], d: 4.6, cut: 'fade', el: ({t}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Fig t={t} who="w" glow={0.95} r={0.3 * Math.sin(t)} /></>},
  {at: '21', k: 'drift', f: [0, 1.75, 0], d: 5.5, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Gates t={t} v={v} /></>},
]};
void back;
