// 第5章 おわり：別れた後の彼女の頭の中 → 橋が架かりきる
import {B, Bust, Comic, Def, Fig, Halo, Heart, Home, Night, Phone, Plate, R, Say, Sp, Train, V, Valley, Void, mix, out3, rp, sm} from './all';
export const P17: Def = {k: 17, tels: [
  {at: '6:何倍にも', fx: 'crossed', rows: ['頭の中で', '*何倍にも*'], hold: 1.8},
], dom: ({v, a, at}) => <>{Math.abs(a - (at('4') - 0.12)) < 0.01 && <Comic v={v} b={8} />}</>, beats: [
  {at: '0', k: 'push', f: [0, 1.5, 0], d: 4.8, el: ({t}) => <><Night t={t} g="#4a2c6a" /><Fig t={t} who="w" z={0.3} r={-0.6} aL={0.7} glow={1} /></>},
  {at: '2', k: 'orbitL', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t, v}) => <><Void t={t} c="#ff6a9a" /><Fig t={t} who="w" x={0.4} glow={1} aL={1.1 * rp(v, 2, 2.6)} /><Plate s="求められている" p={[0, 2.6, 0.3]} h={0.29} c="#c81e64" o={rp(v, 2, 2.3)} /><Halo p={V(0.4, 1.4, -0.2)} col="#ffb0c8" r={1.3 * rp(v, 1.6, 2.4)} o={0.7} /></>},
  {at: '3', k: 'orbitR', f: [0, 1.4, 0], d: 5, cut: 'glide', el: ({t, v}) => <><Void t={t} c="#ffb04a" /><Fig t={t} who="m" x={-0.9} r={0.8} aR={1.9 * (1 - rp(v, 2, 2.6))} glow={1} /><Fig t={t} who="w" x={0.8} r={-0.8} glow={1} /><Plate s="大切にされている" p={[0, 2.65, 0.3]} h={0.28} c="#b8481a" o={rp(v, 2.2, 2.5)} /></>},
  {at: '4', k: 'close', f: [0, 1.6, 0], d: 5, cut: 'white', el: ({t, at}) => <><Void t={t} c="#ff7ab0" /><Fig t={t} who="w" glow={1} aL={1.3} droop={0.1} /><Say t={t} s="手を|出されなかった" p={[0, 2.5, 0.3]} at={at('4:無理に')} to={at('5')} h={0.2} w="w" /><Say t={t} s="綺麗に|帰されちゃった" p={[0, 2.5, 0.3]} at={at('5:綺麗に')} h={0.2} w="w" /></>},
  {at: '6', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'black', el: ({t}) => <><Train t={t} /><Fig t={t} who="w" z={0.2} r={0.3} glow={1} /><Halo p={V(0, 1.6, -0.1)} col="#ffb0c8" r={0.9 + 0.05 * Math.sin(t * 3)} o={0.6} /></>},
  {at: '6:自宅の', k: 'high', f: [0, 0.8, 0], d: 5.2, cut: 'fade', el: ({t, v}) => <><Home t={t} a="night" b="night" bed /><Fig t={t} who="w" x={0.66} y={0.76} z={-1.15} r={-1.57} lie={1} glow={0.95} s={0.72} />{R(5).map((i) => <Fig key={i} t={t} who="m" x={-1.6 + i * 0.7} y={1.35 + 0.15 * Math.sin(t * 1.5 + i)} z={0.1} s={0.34 * out3(rp(v, 0.5 + i * 0.35, 1 + i * 0.35))} glow={1} ph={i} />)}</>},
  {at: '7', k: 'close', f: [0.1, 1.6, 0.1], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Fig t={t} who="w" phone={1} glow={1} nod={0.4} /><Say t={t} s="次はいつ|会えますか？" p={[0, 2.5, 0.3]} at={at('8')} h={0.23} w="w" /></>},
  {at: '9', k: 'push', f: [0, 1.7, 0], d: 4.7, cut: 'fade', el: ({t, a}) => <><Void t={t} c="#ff8ab0" /><Phone t={t} p={[0, 1.7, 0]} h={3.0} name="〇〇ちゃん" msgs={[{s: '今日は楽しかったです', at: a - 0.2}, {s: '次はいつ会えますか？', at: a + 0.7}]} clock="23:12" /></>},
  {at: '10', k: 'crane', f: [0, 0.8, 0], d: 6.4, cut: 'whip', el: ({t, v}) => <><Valley t={t} lab={false} n={4 + rp(v, 0.4, 1.2)} names={['1', '2', '3', '4', '5']} x={3.1 + 1.9 * sm(rp(v, 1.4, 4))} her />{R(10).map((i) => { const u = (t * 0.4 + i / 10) % 1; return <Heart key={i} p={[2.6 + 0.8 * Math.sin(i * 2.4), 1.2 + 1.7 * u, 0.3]} s={0.2 * Math.sin(3.14 * u) * rp(v, 3.6, 4.4)} />; })}</>},
]};
void [B, Bust, mix];
