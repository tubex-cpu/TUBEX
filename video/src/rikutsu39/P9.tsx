// 第3章 前置き：頑張るほど遠ざかる → 3人のライバル → 9割ができていないこと
import {B, Def, Dining, Fig, Halo, Heart, Mark, Pair, Plate, R, Rivals, Sp, Street, V, Void, Words, back, mix, rp, sm} from './all';
export const P9: Def = {k: 9, tels: [
  {at: '3:空回り', fx: 'spinout', rows: ['その頑張りは', '*空回り*'], hold: 1.8},
  {at: '10:ライバル', fx: 'ninety', rows: ['*9割* の男が', 'できていない'], hold: 2},
], beats: [
  {at: '0', k: 'pull', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Mark t={t} v={v} no="3" tag="第3章" rows={['女の心を掴む', '3つのステップ']} h={0.44} c="#c2500e" /></>},
  {at: '1', k: 'low', f: [0, 1.4, 0], d: 4.8, cut: 'black', el: ({t}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="m" glow={0.95} /></>},
  {at: '2', k: 'orbitL', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.7}} m={{glow: 0.95, talk: 2.4, aR: 1.8 + 0.4 * Math.sin(t * 8), aL: 1.2}} /></>},
  {at: '2:頼りになる', k: 'drift', f: [0, 1.45, 0], d: 4.9, cut: 'fade', el: ({t}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Fig t={t} who="m" x={-0.7} r={0.7} glow={0.9} talk={2} aR={1.9} /><Fig t={t} who="w" x={1.0} r={-0.7} glow={0.6} droop={0.3} /><Plate s="アドバイスしなければ" p={[-0.4, 2.5, 0.3]} h={0.24} c="#2458c0" /></>},
  {at: '3', k: 'high', f: [0, 1.0, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="m" r={t * 5} glow={0.8} walk={1.6} aR={1.4} aL={1.4} />{R(10).map((i) => <B key={i} p={[1.1 * Math.cos(t * 4 + i * 0.63), 0.1, 1.1 * Math.sin(t * 4 + i * 0.63)]} s={[0.16, 0.05, 0.05]} c="#8ad0ff" lit />)}</>},
  {at: '4', k: 'pull', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t, u}) => <><Void t={t} c="#5a8aff" /><Fig t={t} who="m" x={-1.2} r={0.9} talk={2.2} aR={1.2} glow={0.9} /><Fig t={t} who="w" x={0.4 + 1.6 * u} z={-0.8 * u} r={-0.8} glow={0.6} /></>},
  {at: '5', k: 'close', f: [0, 1.45, 0], d: 4.2, cut: 'black', el: ({t}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Fig t={t} who="w" glow={0.8} /></>},
  {at: '6', k: 'drift', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t}) => <><Street t={t} k="dusk" /><Fig t={t} who="w" z={0.8} glow={0.8} droop={0.3} />{[-2, -1.2, 1.3, 2.1].map((x, i) => <Fig key={x} t={t} who={i % 2 ? 'g' : 'b'} x={x} z={-0.4} r={i} walk={1} glow={0.4} />)}</>},
  {at: '7', k: 'push', f: [0, 1.5, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ff7a6a" g="#5a2c30" /><Rivals t={t} on={(t > at('7') ? Math.min(1, t - at('7')) : 0) + Math.min(1, Math.max(0, t - at('8'))) + Math.min(1, Math.max(0, t - at('9')))} /></>},
  {at: '8', k: 'orbitR', f: [0.3, 1.5, 0], d: 5, cut: 'glide', el: ({t, at}) => <><Sp t={t} c="#ff7a6a" g="#5a2c30" /><Rivals t={t} on={1 + Math.min(1, Math.max(0, t - at('8'))) + Math.min(1, Math.max(0, t - at('9')))} /></>},
  {at: '9', k: 'low', f: [0.6, 1.5, 0], d: 5, cut: 'glide', el: ({t, at}) => <><Sp t={t} c="#ff7a6a" g="#5a2c30" /><Rivals t={t} on={2 + Math.min(1, Math.max(0, t - at('9')))} /></>},
  {at: '10', k: 'wide', f: [0, 1.4, 0], d: 5.2, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" />{R(9).map((i) => <Fig key={i} t={t} who="g" s={0.75} x={(i - 4) * 0.6} z={-0.9} glow={0.35} talk={1.4} ph={i} />)}<Fig t={t} who="m" z={0.6} glow={1} /></>},
  {at: '11', k: 'orbitL', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 1.4}} m={{glow: 1, nod: 1}} /></>},
  {at: '11:人生で初めて', k: 'push', f: [0, 1.5, 0], d: 4.8, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ff9ab0" g="#5a2c46" /><Fig t={t} who="w" x={0.6} r={-0.9} glow={1} /><Fig t={t} who="m" x={-0.6} r={0.9} glow={1} /><Halo p={V(0, 1.5, -0.4)} col="#ffc0d8" r={2} o={0.8} />{R(9).map((i) => { const u = (t * 0.3 + i / 9) % 1; return <Heart key={i} p={[1.7 * Math.sin(i * 2.4), 0.5 + u * 2.3, -0.5]} s={0.17 * Math.sin(3.14 * u)} />; })}</>},
]};
void [Words, back, mix, rp, sm];
