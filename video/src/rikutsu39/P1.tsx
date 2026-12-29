// 世の中の解説との違い → 堰が切れる → 逆転 → ひびが広がる → 要らないもの3つ
import {Ball, Card3, Crack, Cup, Dam, Def, Dining, Fig, Halo, Heart, Pair, Phone, Plate, R, Sp, Street, V, Void, Words, back, mix, out3, rp, sm} from './all';
export const P1: Def = {k: 1, tels: [
  {at: '5:堰を切った', fx: 'flood', rows: ['*堰を切った*', 'ように溢れ出す'], hold: 1.9},
  {at: '8', fx: 'capsize', rows: ['むしろ *逆です*'], hold: 1.3},
  {at: '11:突破口', fx: 'breach', rows: ['強力な', '*突破口*'], hold: 1.8},
  {at: '12:いりません', fx: 'noneed', rows: ['*どれも* いりません'], hold: 1.7},
], beats: [
  {at: '0', k: 'dolly', f: [0, 1.6, 0], d: 5, el: ({t}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Phone t={t} p={[0, 1.7, 0]} h={2.7} name="恋愛解説" clock="21:14" msgs={[{s: '家族の話＝脈あり', at: 0.4}, {s: '欠点の話＝好意', at: 1.3}]} /></>},
  {at: '2', k: 'drift', f: [0, 1.45, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Card3 p={[-1.45, 1.5, 0]} w={2.6} h={1.6} rows={['家族の深い話', '→ 脈あり']} on={1} k={back(rp(t, at('2:家族'), at('2:家族') + 0.5))} /><Card3 p={[1.45, 1.5, 0]} w={2.6} h={1.6} rows={['自分の欠点', '→ 心を開いた']} on={1} k={back(rp(t, at('2:自分の欠点'), at('2:自分の欠点') + 0.5))} /></>},
  {at: '3', k: 'low', f: [0, 1.5, 0], d: 4.9, cut: 'fade', el: ({t}) => <><Void t={t} c="#5a8aff" /><Fig t={t} who="w" x={0.7} r={-0.4} glow={0.8} talk={1.4} /><Fig t={t} who="m" x={-0.9} z={0.3} r={0.7} glow={0.6} /></>},
  {at: '3:特別に選んだ', k: 'push', f: [0, 1.6, 0], d: 5, cut: 'glide', el: ({t, v}) => <><Void t={t} c="#5a8aff" /><Fig t={t} who="w" x={1.3} r={-0.6} glow={0.85} talk={1.6} />{R(3).map((i) => <Fig key={i} t={t} who={i === 1 ? 'm' : 'g'} x={-1.9 + i * 0.95} z={0.2} r={0.7} glow={0.5} />)}<Plate s="特別に選んだ？" p={[-0.95, 2.5, 0.4]} h={0.28} c="#a51c2c" o={rp(v, 0.3, 0.5)} /></>},
  {at: '4', k: 'close', f: [0, 1.5, 0.2], d: 4.2, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Fig t={t} who="w" z={0.2} glow={1} aL={0.8} aR={0.8} /><Halo p={V(0, 1.5, -0.4)} col="#ffc0da" r={1.8} o={0.8} /></>},
  {at: '5', k: 'pull', f: [0, 1.4, 0], d: 5.6, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#ff9ac4" g="#4a3a6a" /><Dam t={t} k={rp(v, 0.6, 3)} /></>},
  {at: '6', k: 'driftR', f: [0, 1.4, 0], d: 4.8, cut: 'black', el: ({t}) => <><Street t={t} k="dusk" /><Fig t={t} who="m" z={0.7} glow={0.7} droop={0.2} /></>},
  {at: '7', k: 'low', f: [0, 1.35, 0], d: 5.2, cut: 'fade', el: ({t, v, u}) => <><Street t={t} k="dusk" /><Fig t={t} who="w" x={1.4} z={-0.6} r={-0.5} glow={0.9} talk={1} /><Fig t={t} who="m" x={-0.6 - 1.1 * Math.min(u, 0.6)} z={0.8} r={u < 0.6 ? -1.5 : 0.9} walk={u < 0.6 ? 1 : 0} glow={0.6 + 0.3 * rp(v, 2.5, 3.2)} /><Plate s="がっかりだ" p={[-1.1, 2.4, 0.8]} h={0.25} c="#2458c0" o={1 - rp(u, 0.6, 0.65)} /></>},
  {at: '8', k: 'dolly', f: [0, 1.4, 0], d: 5, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" /><Fig t={t} who="m" glow={1} /></>},
  {at: '9', k: 'push', f: [0, 1.7, 0], d: 6, cut: 'whip', el: ({t, v}) => <><Void t={t} c="#ffb06a" /><Crack t={t} k={0.12 * rp(v, 1.5, 4)} /><Fig t={t} who="m" x={-1.2} z={1.1} r={2.6} glow={0.7} /></>},
  {at: '9:大きな', k: 'close', f: [0, 1.7, -0.2], d: 4.4, cut: 'fade', el: ({t, v}) => <><Void t={t} c="#ffb06a" /><Crack t={t} k={0.12 + 0.1 * sm(rp(v, 0, 1.6))} /><Plate s="隙" p={[-0.85, 2.2, 0.5]} h={0.5} c="#c2500e" /></>},
  {at: '10', k: 'orbitL', f: [0, 1.35, 0], d: 5, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Card3 p={[-1.45, 1.45, 0]} w={2.4} h={1.6} rows={['認められたくて', '喋っている']} k={back(rp(t, at('10:承認欲求'), at('10:承認欲求') + 0.5))} /><Card3 p={[1.45, 1.45, 0]} w={2.4} h={1.6} rows={['あなたを', '好きになった']} on={1} k={back(rp(t, at('10:あなた個人'), at('10:あなた個人') + 0.5))} /></>},
  {at: '11', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{talk: 2, glow: 0.95, aR: 0.8}} m={{lean: 0.2}} /><Words t={t} from={[0.95, 1.6, 0.6]} to={[-2.4, 2, 1]} n={10} v={0.3} /></>},
  {at: '11:他の男が', k: 'wide', f: [0, 1.5, 0], d: 5.2, cut: 'fade', el: ({t, v}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.22 + 0.2 * rp(v, 0.5, 2)} />{[-2.6, 2.5].map((x, i) => <Fig key={i} t={t} who="g" x={x} z={0.6 + 0.2 * i} r={2.6} glow={0.4} droop={0.5} />)}<Fig t={t} who="m" x={-0.1} z={1.1} r={3.1} glow={0.9} /></>},
  {at: '12', k: 'driftR', f: [0, 1.45, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#8aa4ff" g="#2f3a70" /><Fig t={t} who="m" z={0.2} glow={0.8} />{([['ルックス', '12:モデルの', -1.8, 1.9], ['財力', '12:高級', 1.75, 2.0], ['トーク力', '12:場を爆笑', -1.8, 1.1]] as const).map(([s, a, x, y]) => <Plate key={s} s={s} p={[x, y, 0.3]} h={0.3} c="#2458c0" o={rp(t, at(a), at(a) + 0.25)} />)}</>},
  {at: '13', k: 'push', f: [0, 0.95, 0.3], d: 4.4, cut: 'black', el: ({t, v}) => <><Sp t={t} c="#7ac8ff" g="#2a4a7a" /><Fig t={t} who="w" x={0.95} r={-0.9} glow={0.85} lean={0.3} /><Cup t={t} v={0.95} p={[-0.35 + 0.4 * sm(rp(v, 1, 3)), 0.55, 0.5]} s={0.7} /><Fig t={t} who="m" x={-1.3} r={1} glow={0.7} aR={1.3} /></>},
  {at: '13:満たして', k: 'orbitR', f: [0, 1.35, 0], d: 4.8, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ff9ab0" g="#5a2c46" /><Fig t={t} who="w" x={0.55} r={-1.1} glow={1} /><Fig t={t} who="m" x={-0.55} r={1.1} glow={0.95} />{R(12).map((i) => { const u = (t * 0.3 + i / 12) % 1; return <Heart key={i} p={[1.6 * Math.sin(i * 2.4), 0.3 + u * 2.5, -0.5]} s={0.17 * Math.sin(3.14 * u)} />; })}</>},
]};
void [Ball, mix, out3];
