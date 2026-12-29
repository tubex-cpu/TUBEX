// 長い場面を、同じ出来事のまま別の角度に切り替える（画の動きは止めずに続ける）
import type {Beat, Def} from './film';
type Cut = Partial<Omit<Beat, 'el' | 'at'>>;
/** [元の場面の at, 切り替える at, 新しいカメラ] */
export const LIST: Record<number, [string, string, Cut][]> = {
};
export const recut = (d: Def): Def => {
  const beats = d.beats.flatMap((b): Beat[] => {
    const q = LIST[d.k]?.find((x) => x[0] === b.at); if (!q) return [b];
    return [b, {bg: b.bg, fog: b.fog, ...q[2], k: q[2].k ?? b.k, at: q[1], el: (c) => { const a = Math.max(0, c.at(b.at) - 0.12); return b.el({...c, a, v: c.t - a}); }}];
  });
  for (const x of LIST[d.k] ?? []) if (!d.beats.some((b) => b.at === x[0])) throw new Error(`recut ${d.k} ${x[0]}`);
  return {...d, beats};
};
