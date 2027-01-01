// 長い場面を、同じ出来事のまま別の角度に切り替える（画の動きは止めずに続ける）
import type {Beat, Def} from './film';
type Cut = Partial<Omit<Beat, 'el' | 'at'>>;
/** [元の場面の at, 切り替える at, 新しいカメラ] */
export const LIST: Record<number, [string, string, Cut][]> = {
  3: [['4', '4:30代で', {k: 'low', f: [0, 1.75, 0], d: 6.8, cut: 'glide'}]],
  7: [['2', '4', {k: 'orbitL', f: [0, 1.4, 0], d: 4.7, cut: 'whip'}]],
  8: [['16', '16:魚、', {k: 'low', f: [0, 1.4, 0], d: 4.9, cut: 'glide'}]],
  12: [['16', '18', {k: 'driftR', f: [0, 1.4, 0], d: 4.7, cut: 'whip'}]],
  17: [['3', '3:なんと', {k: 'low', f: [0, 1.25, 0], d: 4.5, cut: 'glide'}], ['7', '7:食欲や', {k: 'orbitL', f: [0, 1.55, 0], d: 4.4, cut: 'glide'}]],
};
export const recut = (d: Def): Def => {
  const beats = d.beats.flatMap((b): Beat[] => {
    const q = LIST[d.k]?.find((x) => x[0] === b.at); if (!q) return [b];
    return [b, {bg: b.bg, fog: b.fog, ...q[2], k: q[2].k ?? b.k, at: q[1], el: (c) => { const a = Math.max(0, c.at(b.at) - 0.12); return b.el({...c, a, v: c.t - a}); }}];
  });
  for (const x of LIST[d.k] ?? []) if (!d.beats.some((b) => b.at === x[0])) throw new Error(`recut ${d.k} ${x[0]}`);
  return {...d, beats};
};
