// 長い場面を、同じ出来事のまま別の角度に切り替える（画の動きは止めずに続ける）
import type {Beat, Def} from './film';
type Cut = Partial<Omit<Beat, 'el' | 'at'>>;
/** [元の場面の at, 切り替える at, 新しいカメラ] */
const LIST: Record<number, [string, string, Cut][]> = {
  1: [['8', '9', {k: 'low', f: [0.5, 1.4, 0.2], d: 4.6, cut: 'glide'}], ['14:5つの', '14:3つの', {k: 'driftR', f: [0, 1.55, 0], d: 5.8, cut: 'whip'}]],
  2: [['7', '7:ずっと日本', {k: 'orbitL', f: [0, 1.35, 0], d: 4.7, cut: 'whip'}]],
  3: [['8', '8:世界標準の', {k: 'close', f: [0, 1.4, 0], d: 4.6, cut: 'glide'}], ['10', '10:オスとしての', {k: 'pull', f: [0, 1.3, 0], d: 4.6, cut: 'flash'}], ['14', '15', {k: 'driftR', f: [0, 1.55, 0], d: 5.8, cut: 'whip'}]],
  4: [['4', '5:低い声で', {k: 'driftR', f: [0, 1.3, 0.2], d: 4.7, cut: 'glide'}]],
  5: [['5', '5:待たせちゃい', {k: 'orbitL', f: [0, 1.3, 0.2], d: 4.6, cut: 'glide'}]],
  7: [['5', '5:表面的な', {k: 'low', f: [0, 1.55, 0], d: 5.8, cut: 'whip'}]],
  8: [['12', '13', {k: 'driftR', f: [0.6, 1.4, 0.2], d: 4.9, cut: 'glide'}]],
  9: [['8', '9', {k: 'orbitR', f: [0, 1.4, 0], d: 5, cut: 'glide'}], ['7', '8', {k: 'low', f: [0, 1.4, 0], d: 5.2, cut: 'glide'}]],
  12: [['10', '12', {k: 'driftR', f: [0, 1.45, 0], d: 5, cut: 'whip'}]],
  13: [['9', '11', {k: 'driftR', f: [-0.1, 1.45, 0], d: 5, cut: 'glide'}]],
};
export const recut = (d: Def): Def => {
  const beats = d.beats.flatMap((b): Beat[] => {
    const qs = LIST[d.k]?.filter((x) => x[0] === b.at) ?? [];
    return [b, ...qs.map((q): Beat => ({bg: b.bg, fog: b.fog, ...q[2], k: q[2].k ?? b.k, at: q[1], el: (c) => { const a = Math.max(0, c.at(b.at) - 0.12); return b.el({...c, a, v: c.t - a}); }}))];
  });
  for (const x of LIST[d.k] ?? []) if (!d.beats.some((b) => b.at === x[0])) throw new Error(`recut ${d.k} ${x[0]}`);
  return {...d, beats};
};
