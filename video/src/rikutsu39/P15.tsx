// 第5章：整理 → 最初の10分の実験（主人公の目線）→ 矢印がこちらを向く瞬間 → 定型の締め
import {Arrow, B, Card3, Crack, Def, Dining, End39, Fig, Halo, Heart, Lock, Mark, Pair, Plate, R, Say, Sp, Street, Timer10, V, Void, Words, back, mix, rp, sm} from './all';
export const P15: Def = {k: 15, judge: [['12', 0], ['14', 0.8], ['15', -0.4], ['17', -0.9]], hide: [['0', '12'], ['19', 'end0']], tels: [
  {at: '1:結論', fx: 'sumup', rows: ['今日の *結論*'], hold: 1.6},
  {at: '7:チャンス', fx: 'widepath', rows: ['*チャンス* は', 'とてつもなく大きい'], hold: 2},
  {at: '11:最初の10分', fx: 'tenmin', rows: ['*最初の10分*', 'だけ'], hold: 2},
  {at: '18:矢印を', fx: 'turnto', rows: ['*矢印* が', 'あなたに向く'], hold: 1.9},
  {at: '19:最短ルート', fx: 'daybreak', rows: ['*最短ルート*', 'が見える'], hold: 2},
], dom: ({t, at, end}) => <End39 t={t} o={at('end0') - 0.1} s1={at('end1')} s2={at('end3')} d={end('end3') + 4} />, beats: [
  {at: '0', k: 'pull', f: [0, 1.55, 0], d: 5.2, el: ({t, v}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Mark t={t} v={v} no="5" tag="第5章" rows={['最初の10分で', '試してほしいこと']} h={0.44} c="#c2500e" /></>},
  {at: '1', k: 'low', f: [0, 1.4, 0], d: 4.7, cut: 'black', el: ({t}) => <><Sp t={t} c="#ffb06a" g="#5a3426" /><Fig t={t} who="m" glow={0.95} /></>},
  {at: '2', k: 'drift', f: [0, 1.5, 0], d: 5.2, cut: 'whip', el: ({t, at}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Card3 p={[-1.5, 1.5, 0]} w={2.6} h={1.5} rows={['承認欲求で', '喋っている']} k={back(rp(t, at('2:承認欲求'), at('2:承認欲求') + 0.45))} /><Card3 p={[1.5, 1.5, 0]} w={2.6} h={1.5} rows={['あなたを', '好きになった']} on={1} k={back(rp(t, at('2:あなた個人'), at('2:あなた個人') + 0.45))} /></>},
  {at: '3', k: 'orbitR', f: [0, 1.4, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Street t={t} k="night" /><Fig t={t} who="m" x={-1.4 + 1.6 * sm(rp(v, 1.5, 3))} z={0.6} r={1.2} walk={v > 1.5 && v < 3 ? 2 : 0} glow={0.95} aR={1.6} aL={1.6} /><Fig t={t} who="w" x={1.0 + 0.8 * sm(rp(v, 2.6, 4))} z={0.4} r={-1} lean={-0.3} glow={0.7} /></>},
  {at: '4', k: 'close', f: [0, 1.45, 0], d: 4.2, cut: 'whip', el: ({t, v}) => <><Sp t={t} c="#8ab4ff" g="#2c3a66" /><Fig t={t} who="m" glow={mix(0.55, 1, rp(v, 2.4, 3.6))} droop={0.5 * (1 - rp(v, 2.4, 3.6))} /></>},
  {at: '5', k: 'dolly', f: [0, 1.35, 0], d: 5, cut: 'fade', el: ({t, v}) => <><Sp t={t} c="#ff9ac4" g="#5a2c50" /><Lock t={t} k={rp(v, 1, 5)} p={[1.15, 0, -0.3]} /><Fig t={t} who="w" x={-1.5} z={0.5} glow={0.95} talk={1.6} /></>},
  {at: '6', k: 'low', f: [0, 1.65, 0], d: 5.6, cut: 'whip', el: ({t}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.6} />{[-2.4, 2.4].map((x) => <Fig key={x} t={t} who="g" x={x} z={0.9} r={3} glow={0.4} droop={0.4} />)}<Fig t={t} who="m" z={1.3} r={3.1} glow={1} /></>},
  {at: '7', k: 'push', f: [0, 1.6, 0], d: 5.8, cut: 'glide', el: ({t}) => <><Void t={t} c="#ffcf7a" /><Crack t={t} k={0.95} /><Fig t={t} who="w" x={0.4} z={0.2} glow={1} /><Fig t={t} who="m" x={-0.5} z={0.9} r={2.4} glow={1} /></>},
  {at: '8', k: 'drift', f: [0, 1.5, 0], d: 5.2, cut: 'fade', el: ({t, at}) => <><Sp t={t} c="#ffb06a" g="#5a3426" />{([['3つの癖を封印', '8'], ['頑張ってきた過去を肯定', '8:今まで頑張って'], ['興味を持って質問', '8:興味を持って']] as const).map(([s, q], i) => <Card3 key={s} p={[0, 2.35 - i * 0.85, 0]} w={3.8} h={0.7} rows={[s]} on={1} k={back(rp(t, at(q), at(q) + 0.45))} />)}</>},
  {at: '9', k: 'orbitL', f: [0, 1.4, 0], d: 4.9, cut: 'whip', el: ({t}) => <><Street t={t} k="dusk" /><Fig t={t} who="m" x={-0.5} z={0.7} r={1.1} walk={1} glow={1} /><Fig t={t} who="w" x={0.4} z={0.5} r={1.1} walk={1} glow={0.95} /></>},
  {at: '10', k: 'low', f: [0, 1.4, 0], d: 4.8, cut: 'flash', el: ({t}) => <><Sp t={t} c="#ffb04a" g="#6a3a1a" /><Fig t={t} who="m" glow={1} /><Halo p={V(0, 1.4, -0.5)} col="#ffd08a" r={2} o={0.75} /></>},
  {at: '11', k: 'pull', f: [0, 1.4, 0], d: 5, cut: 'black', el: ({t}) => <><Dining t={t} /><Pair t={t} w={{glow: 0.9}} m={{glow: 0.95}} /></>},
  {at: '12', k: 'push', f: [0.3, 1.55, 0], d: 4.6, cut: 'whip', el: ({t, v}) => <><Dining t={t} tbl={false} /><Fig t={t} who="w" x={0} z={0.1} glow={0.95} talk={1.4} /><Timer10 t={t} k={rp(v, 0.3, 7)} p={[1.5, 2.05, 0]} /></>},
  {at: '13', k: 'close', f: [0, 1.5, 0.1], d: 4, cut: 'fade', el: ({t}) => <><Dining t={t} tbl={false} /><Fig t={t} who="w" x={0} z={0.1} glow={0.95} /><Halo p={V(0, 1.5, -0.4)} col="#ffc8a0" r={1.5} o={0.5} /></>},
  {at: '14', k: 'drift', f: [0, 1.55, 0], d: 4.7, cut: 'whip', el: ({t}) => <><Dining t={t} tbl={false} /><Fig t={t} who="w" x={0} z={0.1} glow={1} talk={2} aR={1} aL={0.7} /><Words t={t} from={[0, 1.6, 0.4]} to={[-2.8, 2.1, 1.2]} n={8} v={0.35} /><Arrow u={(t * 0.5) % 1} a={[0.35, 1.5, 0.3]} b={[0.35, 1.5, 0.3]} self c="#4ab0ff" s={1.1} /></>},
  {at: '15', k: 'close', f: [0, 1.5, 0.1], d: 3.9, cut: 'black', el: ({t, at}) => <><Dining t={t} tbl={false} /><Fig t={t} who="w" x={0} z={0.1} glow={0.95} talk={t > at('16') ? 0.7 : 0} /></>},
  {at: '17', k: 'push', f: [0, 1.5, 0.2], d: 4.2, cut: 'glide', el: ({t, v}) => { const e = sm(rp(v, 0.3, 1.6)); return <><Dining t={t} tbl={false} /><Fig t={t} who="w" x={0} z={0.1} glow={1} talk={0.8} lean={0.2} />{e > 0 && e < 1 && <group position={[0.2 * e, 1.6, 0.6 + 2.6 * e]} rotation={[Math.PI / 2, 0, 0]} scale={0.8 + 0.6 * e}><mesh><coneGeometry args={[0.2, 0.42, 4]} /><meshBasicMaterial color="#ff6aa8" toneMapped={false} /></mesh></group>}</>; }},
  {at: '18', k: 'orbitL', f: [0, 1.45, 0], d: 4.8, cut: 'flash', el: ({t, v}) => <><Dining t={t} /><Pair t={t} w={{glow: 1, lean: 0.2}} m={{glow: 1}} /><Arrow u={rp(v % 2, 0.2, 1.6)} a={[0.85, 1.75, 0.6]} b={[-0.85, 1.75, 0.6]} s={1.3} /></>},
  {at: '19', k: 'dolly', f: [0, 1.35, 0], d: 5.4, cut: 'fade', el: ({t}) => <><Street t={t} k="day" /><Fig t={t} who="m" z={0.6} r={3.1} walk={1} glow={1} /></>},
  {at: '20', k: 'drift', f: [0, 1.4, 0], d: 5, cut: 'whip', el: ({t}) => <><Sp t={t} c="#c08aff" g="#3a2a66" /><Fig t={t} who="w" x={-1.3} glow={1} /><Plate s="アゲマン" p={[-1.3, 2.45, 0.1]} h={0.28} c="#c2500e" /><Fig t={t} who="vi" x={1.3} glow={0.9} /><Plate s="依存するタイプ" p={[1.3, 2.45, 0.1]} h={0.26} c="#7a2ae0" /></>},
  {at: 'end0', k: 'pull', f: [0, 1.4, 0], d: 5, cut: 'black', el: ({t}) => <><Sp t={t} c="#ff9ab0" g="#5a2c46" /><Fig t={t} who="m" x={-0.55} r={0.4} glow={1} /><Fig t={t} who="w" x={0.55} r={-0.4} glow={1} /></>},
]};
void [B, Heart, R, Say];
