// 恋と欲の化学 rikutsu-015「人生後半イケおじになる男」の共通部品（4パートで同じものを使う）。
// 015 の新しい工夫：
//  1) 分かれ道マップ（ForkMap）：画面右上の小さな道の地図。1本の道が5本に分かれ、いま話している分かれ道だけが光る。
//     まだ話していない分かれ道の名前は「？」のまま（冒頭・第1章で答えを出さない）。結びで5本ぜんぶが金色にそろう。
//  2) 10年後ミラー（MirrorPair）：同じ男が2本の道に分かれて歩き、進むほど左（イケおじ）は背すじが伸びて血色が良くなり、
//     右（老けて見えるだけ）は背中が丸まって色が抜けていく。k＝0 で2人は同じ姿、k＝1 で差が最大。
import React from 'react';
import {C, SERIFB, SANS, cl, Fig} from '../rikutsu10/Kit10';

export const FORKS = ['経験', '食事', '挑戦', '仲間', '言葉'] as const;
export const WARM = '#ffcf9a', WARM2 = '#ffb070', ASH = '#7d8499', ASH2 = '#5d6273';

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixc = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(',')})`;
};

/** 分かれ道マップ。cur：いま光らせる分かれ道（1〜5、0＝どれも光らせない）。shown：名前を出してよい数（それより先は「？」）。all：結びで5本ぜんぶ金色 */
export const ForkMap: React.FC<{t: number; o: number; cur: number; shown: number; all?: number; x?: number; y?: number; s?: number}> = ({t, o, cur, shown, all = 0, x = 1500, y = 60, s = 1}) => {
  if (o <= 0) return null;
  const W = 380, H = 230;
  const ends = FORKS.map((_, i) => ({ex: 40 + i * 75, ey: 40}));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W * s, height: (H + 40) * s, opacity: o, transform: `translateY(${(1 - o) * -20}px)`}}>
      <svg width={W * s} height={H * s} viewBox={`0 0 ${W} ${H}`} style={{overflow: 'visible'}}>
        <rect x={-10} y={-10} width={W + 20} height={H + 24} rx={22} fill="rgba(6,9,20,0.62)" stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
        <path d={`M${W / 2},${H} L${W / 2},${H - 70}`} stroke={C.gold} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
        {ends.map((e, i) => {
          const n = i + 1;
          const on = all > 0 ? all : n === cur ? 1 : 0;
          const past = n < cur || all > 0;
          const col = on > 0 ? mixc('#8a7a5a', '#ffd98a', on) : past ? C.gold : 'rgba(160,160,175,0.45)';
          const pulse = n === cur ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
          return (
            <g key={i}>
              <path d={`M${W / 2},${H - 70} Q${W / 2},${H - 120} ${e.ex},${e.ey + 50} L${e.ex},${e.ey + 6}`} fill="none" stroke={col} strokeWidth={n === cur ? 9 : 6} strokeLinecap="round"
                style={{filter: n === cur ? `drop-shadow(0 0 ${8 + 10 * pulse}px rgba(255,217,138,0.9))` : undefined}} />
              <circle cx={e.ex} cy={e.ey} r={n === cur ? 15 + 3 * pulse : 11} fill={col} />
              <text x={e.ex} y={e.ey + 6} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={15} fill="#10131f">{n}</text>
            </g>
          );
        })}
      </svg>
      <div style={{display: 'flex', width: W * s, marginTop: 6 * s, position: 'relative', height: 36 * s}}>
        {FORKS.map((f, i) => {
          const n = i + 1, show = n <= shown || all > 0;
          return (
            <div key={i} style={{position: 'absolute', left: (ends[i].ex - 34) * s, width: 68 * s, textAlign: 'center', fontFamily: SERIFB, fontSize: 24 * s,
              color: n === cur ? C.goldHi : show ? 'rgba(243,236,224,0.8)' : 'rgba(243,236,224,0.35)', whiteSpace: 'nowrap'}}>
              {show ? f : '？'}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 10年後ミラー：同じ男が2本の道に分かれて歩く。k：差の大きさ（0〜1）。label：上に名札を出すか */
export const MirrorPair: React.FC<{t: number; k: number; x?: number; y?: number; s?: number; o?: number; label?: number; walk?: number}> = ({t, k, x = 960, y = 760, s = 1.6, o = 1, label = 1, walk = 0.6}) => {
  const kk = cl(k);
  const gap = 120 + 260 * kk;
  const L = mixc('#cfd8ea', WARM, kk), R = mixc('#cfd8ea', ASH, kk);
  return (
    <g opacity={o}>
      {/* 道：1本から2本へ分かれる */}
      <path d={`M${x - 60},${y + 160} L${x - 20},${y + 20} Q${x},${y - 40} ${x - gap},${y - 300}`} fill="none" stroke={mixc('#5a5f72', WARM2, kk)} strokeWidth={26} strokeLinecap="round" opacity={0.5} />
      <path d={`M${x + 60},${y + 160} L${x + 20},${y + 20} Q${x},${y - 40} ${x + gap},${y - 300}`} fill="none" stroke={mixc('#5a5f72', ASH2, kk)} strokeWidth={26} strokeLinecap="round" opacity={0.5} />
      {/* 左：イケおじ（背すじが伸び、血色が良く、足取りが軽い） */}
      <g style={{filter: kk > 0.3 ? `drop-shadow(0 0 ${18 * kk}px rgba(255,190,120,0.55))` : undefined}}>
        <Fig t={t} x={x - gap * 0.62} y={y} s={s * (1 + 0.06 * kk)} color={L} walk={walk} ph={0.3} lean={-0.15 * kk} />
      </g>
      {/* 右：老けて見えるだけの男（背中が丸まり、色が抜け、足取りが重い） */}
      <Fig t={t * (1 - 0.35 * kk)} x={x + gap * 0.62} y={y} s={s * (1 - 0.05 * kk)} color={R} walk={walk * (1 - 0.6 * kk)} ph={0.3} lean={0.55 * kk} droop={1.1 * kk} />
      {label > 0 && kk > 0.05 && (
        <g opacity={cl(label) * cl(kk * 3)}>
          <text x={x - gap * 0.62} y={y - 330 * s / 1.6} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.goldHi}>イケおじ</text>
          <text x={x + gap * 0.62} y={y - 330 * s / 1.6} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill="rgba(200,204,216,0.85)">老けて見えるだけ</text>
        </g>
      )}
    </g>
  );
};
