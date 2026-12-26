// 恋と欲の化学 rikutsu-022「追うのをやめると女が忘れられなくなる手順」の部品。
// 019・021 の映画の質感（粒・色の階調・レンズの光・シネスコ）と案内役（フラスコの液体の色の2頭身）を引き継ぎ、022 で初めて使う演出を足す：
//  ①通知バナー（Notif）：彼女からの「最近どうしたの？」が、ロック画面に上から滑り込む。鳴った瞬間だけ画面が明るむ
//  ②日数のものさし（DayTrack）：1日〜14日の線の上を印が進み、「忙しいのかな」→「あれ、最近来ないな」→「もう終わった人」の帯で色が変わる
//  ③押す・引くのレバー（PushPull）：場面ごとにレバーが「押す」「引く」に倒れる
//  ④規則正しいリズムの「抜け」（Rhythm）：毎回鳴っていた点が1つ抜け、その「穴」だけが光る
//  ⑤「ほしい」と「好き」の2本の棒（WantLike）：そっけなさで片方だけ上がり、もう片方が下がる
// 絵はすべて SVG/HTML の自作。人影は顔なし。アプリ名・ロゴは描かない。数字は台本にあるものだけ。
// 社長 2026-12-14「画面下段字幕とイラストは被せないように」：絵と文字は y≦880（字幕は y≒950〜1010）。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3} from '../rikutsu10/Kit10';
import {AMBER, TEAL, KEY19, KEY19B, SILVER} from '../rikutsu19/Kit19';

export const RED22 = '#ff3b4e', GOOD22 = '#ffcf6a', COOL22 = '#7fb4ff', PINK22 = '#ff9ec0';

// ---------- ①通知バナー ----------
export const Notif: React.FC<{t: number; at: number; to?: number; x?: number; y?: number; name: string; text: string; w?: number}> = ({t, at, to = 1e9, x = 960, y = 150, name, text, w = 760}) => {
  const q = Math.min(out3(cl((t - at) / 0.45)), 1 - ramp(t, to - 0.35, to));
  if (q <= 0) return null;
  const glow = Math.max(0, 1 - (t - at) / 0.9);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(-50%, ${(1 - q) * -160}px)`, opacity: q, padding: '22px 30px', borderRadius: 30, background: 'rgba(36,42,60,0.94)', border: `2px solid rgba(255,236,200,${0.25 + glow * 0.6})`, boxShadow: `0 20px 60px rgba(0,0,0,0.55), 0 0 ${40 * glow}px ${GOOD22}`, display: 'flex', gap: 22, alignItems: 'center'}}>
      <div style={{width: 74, height: 74, borderRadius: 20, background: `linear-gradient(160deg, ${PINK22}, #c2607e)`, flex: 'none'}} />
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 26, color: 'rgba(216,221,232,0.75)', letterSpacing: 2}}><span>{name}</span><span>今</span></div>
        <div style={{fontFamily: SANS, fontSize: 38, color: C.ink, whiteSpace: 'nowrap', marginTop: 6, letterSpacing: 1}}>{text}</div>
      </div>
    </div>
  );
};

// ---------- ②日数のものさし ----------
const zone = (d: number) => (d < 3 ? {col: '#8d97ad', label: '「忙しいのかな」でスルー'} : d <= 5 ? {col: GOOD22, label: '「あれ、最近来ないな」'} : d < 12 ? {col: '#d98b5f', label: ''} : {col: RED22, label: '「もう終わった人」'});
export const DayTrack: React.FC<{t: number; a: number; day: number; x?: number; y?: number; w?: number; o?: number}> = ({t, a, day, x = 210, y = 520, w = 1500, o = 1}) => {
  const p = out3(ramp(t, a, a + 0.6));
  const px = (d: number) => x + ((d - 1) / 13) * w;
  const z = zone(day);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o * p}}>
      <rect x={x} y={y - 8} width={w} height={16} rx={8} fill="rgba(216,221,232,0.15)" />
      <rect x={px(1)} y={y - 8} width={px(2.5) - px(1)} height={16} rx={8} fill="#8d97ad" opacity={0.5} />
      <rect x={px(2.6)} y={y - 12} width={px(5.4) - px(2.6)} height={24} rx={12} fill={GOOD22} opacity={0.85} style={{filter: `drop-shadow(0 0 14px ${GOOD22})`}} />
      <rect x={px(12.5)} y={y - 8} width={px(14) - px(12.5)} height={16} rx={8} fill={RED22} opacity={0.7} />
      {Array.from({length: 14}, (_, i) => (
        <g key={i}>
          <line x1={px(i + 1)} y1={y + 22} x2={px(i + 1)} y2={y + 40} stroke={SILVER} strokeWidth={3} opacity={0.6} />
          {[1, 2, 3, 5, 7, 14].includes(i + 1) && <text x={px(i + 1)} y={y + 86} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={i + 1 >= 3 && i + 1 <= 5 ? GOOD22 : SILVER}>{i + 1}日</text>}
        </g>
      ))}
      <g transform={`translate(${px(day)},${y - 30})`}>
        <path d="M0,0 L-24,-40 L24,-40 Z" fill={z.col} />
        <circle cy={-70} r={34} fill={z.col} opacity={0.25 + 0.1 * Math.sin(t * 5)} />
      </g>
      {z.label && <text x={cl((px(day) - 460) / 1000) * 1000 + 460} y={y - 150} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={54} fill={z.col}>{z.label}</text>}
    </svg>
  );
};

// ---------- ③押す・引くのレバー ----------
export const PushPull: React.FC<{t: number; x: number; y: number; v: number; s?: number; o?: number}> = ({t, x, y, v, s = 1, o = 1}) => {
  const ang = v * 38 + Math.sin(t * 2) * 1.2;
  const L = v < -0.2, R = v > 0.2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-260} y={40} width={520} height={70} rx={35} fill="rgba(14,18,32,0.85)" stroke="rgba(255,236,200,0.35)" strokeWidth={3} />
      <g transform={`rotate(${ang},0,75)`}>
        <rect x={-10} y={-170} width={20} height={245} rx={10} fill={SILVER} />
        <circle cx={0} cy={-180} r={42} fill={L ? COOL22 : R ? AMBER : '#9aa3b8'} style={{filter: `drop-shadow(0 0 18px ${L ? COOL22 : R ? AMBER : 'transparent'})`}} />
      </g>
      <text x={-200} y={180} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={56} fill={L ? COOL22 : 'rgba(216,221,232,0.35)'}>引く</text>
      <text x={200} y={180} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={56} fill={R ? AMBER : 'rgba(216,221,232,0.35)'}>押す</text>
    </g>
  );
};

// ---------- ④規則正しいリズムの「抜け」 ----------
/** 点が左から右へ一定の間隔で流れる。gapAt 以降に来る1つだけが抜け、その場所に光る輪が出る。random=true なら最初から不規則 */
export const Rhythm: React.FC<{t: number; a: number; y: number; gapAt?: number; random?: boolean; label: string; col?: string; o?: number}> = ({t, a, y, gapAt = 1e9, random, label, col = TEAL, o = 1}) => {
  const per = 0.5, el = t - a;
  const n = Math.floor(el / per);
  const dots: React.ReactNode[] = [];
  const gapIdx = Math.floor((gapAt - a) / per);
  for (let i = Math.max(0, n - 22); i <= n; i++) {
    const age = el - i * per;
    const xx = 1700 - age * 140;
    if (xx < 260) continue;
    const skip = random ? (i * 7919) % 5 < 2 : i === gapIdx;
    const dy = random ? ((i * 31) % 7 - 3) * 6 : 0;
    if (skip) {
      if (!random) dots.push(<g key={i}><circle cx={xx} cy={y} r={44 + 6 * Math.sin(t * 8)} fill="none" stroke={KEY19B} strokeWidth={5} /><text x={xx} y={y - 70} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={44} fill={KEY19B}>穴</text></g>);
      continue;
    }
    dots.push(<circle key={i} cx={xx + (random ? ((i * 13) % 9 - 4) * 10 : 0)} cy={y + dy} r={age < 0.15 ? 22 : 16} fill={col} opacity={0.9} />);
  }
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
      <line x1={260} y1={y} x2={1700} y2={y} stroke="rgba(216,221,232,0.15)" strokeWidth={3} />
      <text x={260} y={y - 60} fontFamily="RSans, sans-serif" fontSize={36} fill={SILVER} letterSpacing={4}>{label}</text>
      {dots}
    </svg>
  );
};

// ---------- ⑤「ほしい」と「好き」の2本の棒 ----------
export const WantLike: React.FC<{t: number; x?: number; y?: number; want: number; like: number; o?: number}> = ({x = 1320, y = 760, want, like, o = 1}) => {
  const bar = (v: number, col: string, label: string, dx: number) => {
    const h = 80 + 380 * cl(v);
    return (
      <g transform={`translate(${x + dx},${y})`}>
        <rect x={-70} y={-h} width={140} height={h} rx={14} fill={col} opacity={0.85} />
        <text x={0} y={60} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={50} fill={C.ink}>{label}</text>
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
      <line x1={x - 220} y1={y} x2={x + 220} y2={y} stroke={SILVER} strokeWidth={3} opacity={0.5} />
      {bar(want, AMBER, 'ほしい', -120)}
      {bar(like, PINK22, '好き', 120)}
    </svg>
  );
};

// ---------- 扉と呼び鈴 ----------
export const Door: React.FC<{t: number; x: number; y: number; ring: number; open?: number}> = ({t, x, y, ring, open = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-170} y={-520} width={340} height={520} rx={10} fill="#2a2018" stroke="#8a6a4a" strokeWidth={8} />
    <rect x={-150} y={-500} width={300 * (1 - open * 0.6)} height={480} rx={6} fill="#4a3424" />
    <circle cx={110 - open * 160} cy={-250} r={14} fill={GOOD22} />
    <g transform="translate(250,-300)">
      <rect x={-40} y={-60} width={80} height={120} rx={14} fill="#1c2335" stroke={SILVER} strokeWidth={4} />
      <circle r={22} fill={ring > 0 ? GOOD22 : '#555'} style={{filter: ring > 0 ? `drop-shadow(0 0 16px ${GOOD22})` : undefined}} />
      {ring > 0 && [1, 2, 3].map((k) => <circle key={k} r={30 + k * 26 + ((t * 60) % 26)} fill="none" stroke={GOOD22} strokeWidth={3} opacity={(1 - k / 4) * ring} />)}
    </g>
  </g>
);

// ---------- 箇条書きのカード列（3つの確認ポイントなど） ----------
export const Checks: React.FC<{t: number; items: {at: number; text: string; ok?: boolean}[]; x?: number; y?: number; size?: number; title?: string; ta?: number}> = ({t, items, x = 960, y = 230, size = 50, title, ta = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)'}}>
    {title && <div style={{fontFamily: SANS, fontSize: 34, color: C.goldHi, letterSpacing: 8, marginBottom: 30, textAlign: 'center', opacity: ramp(t, ta, ta + 0.4)}}>{title}</div>}
    {items.map((it, i) => {
      const q = out3(cl((t - it.at) / 0.4));
      return q <= 0 ? null : (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 26, opacity: q, transform: `translateX(${(1 - q) * -40}px)`, padding: '18px 36px', borderRadius: 20, background: 'rgba(18,22,36,0.78)', border: `2px solid ${it.ok ? AMBER : 'rgba(216,221,232,0.25)'}`}}>
          <div style={{width: 46, height: 46, borderRadius: 12, border: `4px solid ${it.ok ? AMBER : SILVER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 34, color: AMBER}}>{it.ok ? '✓' : ''}</div>
          <div style={{fontFamily: SERIFB, fontSize: size, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{it.text}</div>
        </div>
      );
    })}
  </div>
);

export const bigWord = (s: string, col = KEY19) => ({fontFamily: SERIF, color: col, letterSpacing: 8, whiteSpace: 'nowrap' as const});
export {AMBER, TEAL, KEY19, KEY19B, SILVER, SERIF};
export const Glow: React.FC<{col?: string; x?: string; y?: string; o?: number}> = ({col = 'rgba(255,90,140,0.25)', x = '50%', y = '45%', o = 1}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 45% at ${x} ${y}, ${col}, rgba(0,0,0,0))`, opacity: o}} />
);
