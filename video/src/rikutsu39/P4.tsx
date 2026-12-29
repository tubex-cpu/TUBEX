// 静かに聞く男 → たった一言 → 頭の中のスイッチ → 渇いた人と1杯の水
import {B, Cup, Def, Dining, Dry1, Fig, Halo, Heart, Pair, R, Say, Sp, Switch1, Tank, V, Void, Words, Aura, back, mix, rp, sm} from './all';
export const P4: Def = {k: 4, tels: [
  {at: '9:強烈なスイッチ', fx: 'switchon', rows: ['*強烈なスイッチ*'], hold: 1.6},
  {at: '12:強烈な快感', fx: 'sparkle', rows: ['まるごと', '*肯定される快感*'], hold: 1.8},
  {at: '14:一気に', fx: 'gulp', rows: ['*一気に*', '飲み干す'], hold: 1.7},
], beats: [
  {at: '0', k: 'pull', f: [0, 1.4, 0], d: 5, el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.7}} m={{glow: 0.85}} /></>},
  {at: '2', k: 'push', f: [-0.6, 1.5, 0.2], d: 4.3, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.75}} m={{glow: 1}} /><B p={[0, 1.52, 0.25]} s={[1.5, 0.025, 0.025]} c="#ffd86a" lit /></>},
  {at: '3', k: 'orbitL', f: [0, 1.45, 0], d: 5, cut: 'fade', el: ({t, at}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.8}} m={{glow: 0.95, talk: 1}} /><Say t={t} s="休みの日は何してるの？" p={[-0.6, 2.5, 0.4]} at={at('3:普段休み')} h={0.24} /></>},
  {at: '4', k: 'close', f: [0.8, 1.5, 0.2], d: 4, cut: 'whip', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: mix(0.8, 1, rp(v, 0.3, 1.4)), nod: 1}} m={{talk: 1}} /></>},
  {at: '5', k: 'driftR', f: [0, 1.45, 0], d: 4.8, cut: 'glide', el: ({t, at}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95}} m={{glow: 0.95, talk: 1, lean: 0.2}} /><Say t={t} s="もっと聞かせてよ" p={[-0.5, 2.5, 0.4]} at={at('6')} h={0.27} /></>},
  {at: '7', k: 'wide', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.95, talk: 0.8}} m={{nod: 1}} /></>},
  {at: '9', k: 'low', f: [0, 1.6, 0], d: 5.6, cut: 'black', el: ({t, v}) => <><Sp t={t} c="#8a9aff" g="#2c3060" /><Tank t={t} v={0.06} lab="話を聞いてもらった経験" ly={3.05} p={[-1.35, 0, -0.3]} s={0.85} /><Tank t={t} v={0.05} lab="認められた経験" ly={3.05} p={[1.35, 0, -0.3]} s={0.85} /><Fig t={t} who="w" z={1.0} glow={0.6} droop={0.3 * rp(v, 0, 1)} /></>},
  {at: '9:彼女の頭の中', k: 'dolly', f: [0, 1.6, 0], d: 4.6, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff9a5a" g="#5a2c2c" /><Switch1 t={t} k={rp(v, 1.1, 1.4)} /></>},
  {at: '10', k: 'close', f: [0, 1.5, 0.2], d: 4, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Fig t={t} who="w" glow={1} /><Halo p={V(0, 1.6, -0.4)} col="#ffd0e4" r={1.9} o={0.85} /></>},
  {at: '11', k: 'orbitR', f: [0, 1.45, 0], d: 4.6, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 1, talk: 1.2, aR: 0.8}} m={{glow: 0.95, nod: 1}} /><Aura t={t} x={1.15} k={1} /></>},
  {at: '12', k: 'drift', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t}) => <><Sp t={t} c="#7f9cff" g="#2c3866" /><Fig t={t} who="w" glow={0.5} droop={0.7} hug={0.8} /></>},
  {at: '12:大人の男性', k: 'push', f: [0, 1.6, 0], d: 5.4, cut: 'flash', el: ({t, v}) => <><Sp t={t} c="#ff9ab0" g="#5a2c46" /><Tank t={t} v={0.06 + 0.7 * sm(rp(v, 0.4, 4))} pour={1} p={[0.9, 0, -0.3]} /><Fig t={t} who="w" x={-0.95} z={0.4} r={0.5} glow={mix(0.6, 1, rp(v, 0.5, 3))} /></>},
  {at: '13', k: 'high', f: [0, 0.8, 0], d: 5.4, cut: 'black', el: ({t, v}) => <><Dry1 t={t} /><Fig t={t} who="w" x={-0.5} glow={0.6} droop={0.6} walk={0.4} r={0.8} /><Cup t={t} v={0.95} p={[mix(3, 0.7, sm(rp(v, 1.2, 2.8))), 0.2, 0.4]} s={0.8} /></>},
  {at: '14', k: 'close', f: [0.1, 1.35, 0.2], d: 4.3, cut: 'whip', el: ({t, v}) => <><Dry1 t={t} /><Fig t={t} who="w" x={-0.35} r={0.7} glow={mix(0.6, 1, rp(v, 1.5, 3))} aR={2.0} lean={-0.15} /><Cup t={t} v={0.95 * (1 - rp(v, 1.4, 3))} p={[0.42, 1.15, 0.42]} s={0.55} /></>},
  {at: '15', k: 'orbitL', f: [0, 1.4, 0], d: 0.3 + 5, cut: 'flash', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 1, talk: 2, aR: 0.9, aL: 0.6}} m={{nod: 0.3 + 1}} /><Words t={t} from={[0.95, 1.6, 0.6]} to={[-2.5, 2.1, 1]} n={13} v={0.4} /></>},
]};
void [Heart, R, Void, back];
