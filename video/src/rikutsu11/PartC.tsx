// 恋と欲の化学 rikutsu-011「色気が出る男と、ただのおじさん」パートC（第4章〈落ち着き。急ぐ男はおじさんに見える〉・第5章〈声。低く作った声は見抜かれる〉）。
// 社長 2026-12-10「011を動画化」（台本 v1.3）。文ごとの時間は episodes/rikutsu-011-sex-appeal/video/partC_timeline.json。
// この章の工夫（011 の新工夫）：画面右端の「力みメーター」。急ぐ・声を作る場面で赤く上がり、落ち着き・脱力の場面で下がって金色に落ち着く。
// 同じ人影を左右に並べた比較（急がない男／急ぐおじさん、固まる／落ち着く）。第5章は声の高さの「つまみ」と山型の線（目盛りの数値なし）、
// 喉の力み、音の波形がギザギザから なめらかに変わる表現。絵はすべて SVG/HTML の自作。数字は台本にあるもの（第3章）だけ。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  MAN, WOMAN, GRAY, COLD, GREEN, out3, Shot, Fig, Bust, Heart, Tag, Stamp, Say, ChapterCard, Dinner, Glass, useBokeh,
} from '../rikutsu10/Kit10';

export type Body11CProps = {duration: number; lines: Line[]; subs: Sub[]};

const AMBER = '#ffb45a';
const RED = C.crimsonHi;

// ---------- 色の補間 ----------
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b), q = cl(k);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * q)).join(',')})`;
};
/** 力みの値（0 脱力〜1 力み）を色に：金 → 橙 → 赤 */
const tenseColor = (v: number) => (v < 0.5 ? mix(C.goldHi, C.key, v * 2) : mix(C.key, RED, (v - 0.5) * 2));
/** キーフレーム補間 */
const keyed = (t: number, ks: [number, number][]) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (t <= ks[i][0]) {
      const [a, va] = ks[i - 1], [b, vb] = ks[i];
      return va + (vb - va) * ramp(t, a, b);
    }
  }
  return ks[ks.length - 1][1];
};
/** そわそわの小刻みな揺れ */
const jit = (t: number, amp: number, ph = 0) => [Math.sin(t * 47 + ph) * amp + Math.sin(t * 31 + ph * 2) * amp * 0.6, Math.cos(t * 41 + ph) * amp * 0.5] as const;

// ---------- 011 の新工夫：力みメーター（画面右端。Shot の外に置く） ----------
const RikimiMeter: React.FC<{t: number; v: number; o: number}> = ({t, v, o}) => {
  if (o <= 0) return null;
  const col = tenseColor(v);
  const H = 470, top = 200;
  const fillH = 40 + (H - 40) * v;
  const hot = cl((v - 0.6) / 0.4), calm = cl((0.35 - v) / 0.35);
  const shake = hot * Math.sin(t * 50) * 3;
  return (
    <div style={{position: 'absolute', right: 40, top, width: 110, opacity: o, transform: `translateX(${shake}px)`}}>
      <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 26, letterSpacing: 4, color: C.ink, marginBottom: 14, whiteSpace: 'nowrap'}}>力み</div>
      <div style={{position: 'relative', margin: '0 auto', width: 46, height: H, borderRadius: 23, background: 'rgba(8,10,20,0.75)', border: `2px solid ${col}`,
        boxShadow: `0 0 ${16 + 22 * hot + 18 * calm}px ${col}`, overflow: 'hidden'}}>
        {[0.25, 0.5, 0.75].map((k) => <div key={k} style={{position: 'absolute', left: 8, right: 8, top: H * k, height: 2, background: 'rgba(243,236,224,0.18)'}} />)}
        <div style={{position: 'absolute', left: 6, right: 6, bottom: 6, height: fillH - 12, borderRadius: 17,
          background: `linear-gradient(0deg, ${C.goldHi}, ${col})`, boxShadow: `0 0 20px ${col}`}} />
        {/* 赤いときは泡が上がる、金のときは静かな光の帯 */}
        {hot > 0 && [0, 1, 2].map((i) => {
          const q = ((t * 1.8 + i * 0.33) % 1);
          return <div key={i} style={{position: 'absolute', left: 14 + i * 6, bottom: 10 + (fillH - 30) * q, width: 8, height: 8, borderRadius: 4, background: '#fff', opacity: hot * (1 - q) * 0.7}} />;
        })}
        {calm > 0 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 6 + ((t * 0.4) % 1) * (fillH - 12), height: 10, background: 'rgba(255,255,255,0.5)', filter: 'blur(4px)', opacity: calm * 0.6}} />}
      </div>
      <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 24, letterSpacing: 3, color: col, marginTop: 14, whiteSpace: 'nowrap', textShadow: `0 0 14px ${col}`}}>{v > 0.5 ? '力んでいる' : '脱力'}</div>
    </div>
  );
};

// ---------- 小さな部品 ----------
/** 汗のしずく（頭の横で落ちる） */
const Sweat: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {[0, 1].map((i) => {
        const q = (t * 1.3 + i * 0.5) % 1;
        return <path key={i} transform={`translate(${x + i * 26 * s},${y + q * 60 * s}) scale(${s})`} d="M0,-12 Q8,0 6,6 Q0,12 -6,6 Q-8,0 0,-12 Z" fill={COLD} opacity={(1 - q) * 0.85} />;
      })}
    </g>
  );
/** 人影のうしろの光（金＝余裕／赤＝そわそわ） */
const Aura: React.FC<{x: number; y: number; r: number; color: string; o?: number; t: number; ph?: number}> = ({x, y, r, color, o = 1, t, ph = 0}) => (
  <ellipse cx={x} cy={y} rx={r} ry={r * 1.25} fill={color} opacity={o * (0.16 + 0.04 * Math.sin(t * 1.4 + ph))} style={{filter: 'blur(40px)'}} />
);
/** そわそわした男の影（小刻みに揺れ、汗、つま先で床を鳴らす） */
const Fidget: React.FC<{t: number; x: number; y: number; s?: number; color?: string; dir?: 1 | -1; o?: number; amp?: number}> = ({t, x, y, s = 1, color = MAN, dir = 1, o = 1, amp = 5}) => {
  const [jx, jy] = jit(t, amp);
  return (
    <g opacity={o}>
      <Fig t={t * 2.6} x={x + jx} y={y + jy} s={s} color={color} dir={dir} walk={0.18} lean={0.25} droop={0.3} ph={1} />
      <Sweat t={t} x={x + 34 * s * dir} y={y - 200 * s} s={s} />
    </g>
  );
};
/** ゆったりした男の影（ゆっくり揺れる） */
const Calm: React.FC<{t: number; x: number; y: number; s?: number; color?: string; dir?: 1 | -1; o?: number; lean?: number}> = ({t, x, y, s = 1, color = MAN, dir = 1, o = 1, lean = -0.08}) => (
  <Fig t={t * 0.7} x={x + Math.sin(t * 0.6) * 4} y={y} s={s} color={color} dir={dir} lean={lean} ph={0.4} o={o} />
);
/** 胸を張って腕を組む「頑張っているおじさん」（第3章の姿） */
const Puffed: React.FC<{t: number; x: number; y: number; s?: number; color?: string; o?: number}> = ({t, x, y, s = 1, color = MAN, o = 1}) => {
  const br = Math.sin(t * 3) * 2;
  const blink = (t % 3.2) < 0.12 ? 0.1 : 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-40} y={-64} width={20} height={68} rx={9} fill={color} transform="rotate(14,-30,-60)" />
      <rect x={20} y={-64} width={20} height={68} rx={9} fill={color} opacity={0.8} transform="rotate(-14,30,-60)" />
      <g transform="rotate(-8,0,-60)">
        <path d={`M-34,-60 Q-40,-120 -30,-150 L34,-150 Q${52 + br},-120 30,-60 Z`} fill={color} />
        <g transform={`rotate(-12,0,-150)`}>
          <circle cx={4} cy={-176} r={22} fill={color} />
          <ellipse cx={15} cy={-180} rx={3} ry={4 * blink} fill="#1a1426" />
        </g>
        <rect x={-42} y={-124} width={88} height={18} rx={9} fill={color} style={{filter: 'brightness(0.82)'}} />
      </g>
    </g>
  );
};
/** 音の波形。rough：0 なめらか〜1 ギザギザ。tail：語尾の長さ（0 でぷつっと切れる） */
const Wave: React.FC<{t: number; x: number; y: number; w: number; h: number; freq?: number; rough?: number; color: string; tail?: number; o?: number; sw?: number; p?: number}> =
  ({t, x, y, w, h, freq = 6, rough = 0, color, tail = 1, o = 1, sw = 6, p = 1}) => {
    const n = 140;
    const pts: string[] = [];
    const last = Math.max(2, Math.round(n * p));
    for (let i = 0; i <= last; i++) {
      const u = i / n;
      const env = Math.sin(Math.PI * Math.min(1, u / 0.25)) * 0 + Math.min(1, u / 0.12) * (tail > 0 ? Math.min(1, (1 - u) / (0.05 + 0.4 * tail)) : 1);
      const base = Math.sin(u * Math.PI * 2 * freq - t * 5);
      const noise = Math.sin(u * 151 + t * 31) * 0.55 + Math.sin(u * 73 - t * 23) * 0.45;
      const v = (base * (1 - 0.5 * rough) + noise * rough) * env;
      pts.push(`${i ? 'L' : 'M'}${(x + u * w).toFixed(1)},${(y + v * h * 0.5).toFixed(1)}`);
    }
    return <path d={pts.join(' ')} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" opacity={o} style={{filter: `drop-shadow(0 0 8px ${color})`}} />;
  };
/** 声の高さのつまみ。ang：-130（高い）〜 +130（低い） */
const Knob: React.FC<{x: number; y: number; r?: number; ang: number; color?: string; o?: number; label?: boolean}> = ({x, y, r = 120, ang, color = C.goldHi, o = 1, label = true}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {Array.from({length: 13}, (_, i) => {
      const a = (-130 + i * (260 / 12) - 90) * (Math.PI / 180);
      return <line key={i} x1={Math.cos(a) * (r + 14)} y1={Math.sin(a) * (r + 14)} x2={Math.cos(a) * (r + 30)} y2={Math.sin(a) * (r + 30)} stroke="rgba(243,236,224,0.55)" strokeWidth={i % 6 === 0 ? 5 : 3} />;
    })}
    <circle r={r} fill="#1a1828" stroke={color} strokeWidth={5} />
    <circle r={r * 0.78} fill="#24223a" />
    <g transform={`rotate(${ang})`}>
      <rect x={-7} y={-r * 0.92} width={14} height={r * 0.5} rx={7} fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
    </g>
    {label && (
      <>
        <text x={Math.cos((-220 * Math.PI) / 180) * (r + 70)} y={Math.sin((-220 * Math.PI) / 180) * (r + 70) + 50} textAnchor="middle" fontFamily={SANS} fontSize={32} fill={C.ink}>高い</text>
        <text x={Math.cos((40 * Math.PI) / 180) * (r + 70)} y={Math.sin((40 * Math.PI) / 180) * (r + 70) + 50} textAnchor="middle" fontFamily={SANS} fontSize={32} fill={C.ink}>低い</text>
      </>
    )}
  </g>
);
/** 山型の線（概念。目盛りの数値なし）。u：0 高い声 → 1 低い声 */
const PEAK = 0.6;
const mtn = (u: number) => 0.12 + 0.78 * Math.exp(-(((u - PEAK) / 0.26) ** 2));
const Mountain: React.FC<{t: number; x: number; y: number; w: number; h: number; p: number; zone?: number; peak?: number; dot?: number; dotO?: number; dotColor?: string; o?: number; axis?: number; small?: boolean}> =
  ({t, x, y, w, h, p, zone = 0, peak = 0, dot = 0, dotO = 0, dotColor = RED, o = 1, axis = 1, small}) => {
    const X = (u: number) => x + u * w, Y = (v: number) => y + h - v * h;
    const n = 100;
    const pts = Array.from({length: n + 1}, (_, i) => i / n).filter((u) => u <= p + 1e-6).map((u, i) => `${i ? 'L' : 'M'}${X(u).toFixed(1)},${Y(mtn(u)).toFixed(1)}`).join(' ');
    const fs = small ? 26 : 34;
    const zu = 0.82;
    return (
      <g opacity={o}>
        {zone > 0 && (
          <g opacity={zone}>
            <rect x={X(zu)} y={y - 10} width={X(1.02) - X(zu)} height={h + 10} fill="rgba(255,59,85,0.14)" stroke="rgba(255,59,85,0.6)" strokeDasharray="10 8" strokeWidth={2} />
            <text x={(X(zu) + X(1.02)) / 2} y={y + 34} textAnchor="middle" fontFamily={SANS} fontSize={fs} fill={RED}>低くしすぎ</text>
          </g>
        )}
        <g opacity={axis}>
          <line x1={x} y1={y + h} x2={x + w + 40} y2={y + h} stroke="rgba(255,245,230,0.55)" strokeWidth={3} />
          <path d={`M${x + w + 40},${y + h} l-18,-10 l0,20 Z`} fill="rgba(255,245,230,0.55)" />
          <line x1={x} y1={y + h} x2={x} y2={y - 20} stroke="rgba(255,245,230,0.55)" strokeWidth={3} />
          <text x={x + 14} y={y - 30} fontFamily={SANS} fontSize={fs} fill={C.dim}>好まれ方</text>
          <text x={x} y={y + h + 46} textAnchor="middle" fontFamily={SANS} fontSize={fs} fill={C.ink}>高い声</text>
          <text x={x + w} y={y + h + 46} textAnchor="middle" fontFamily={SANS} fontSize={fs} fill={C.ink}>低い声</text>
        </g>
        {peak > 0 && (
          <g opacity={peak}>
            <line x1={X(PEAK)} y1={Y(mtn(PEAK))} x2={X(PEAK)} y2={y + h} stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" />
            <circle cx={X(PEAK)} cy={Y(mtn(PEAK))} r={18 + 5 * Math.sin(t * 4)} fill={C.goldHi} style={{filter: `drop-shadow(0 0 18px ${C.goldHi})`}} />
          </g>
        )}
        <path d={pts} fill="none" stroke={C.goldHi} strokeWidth={small ? 7 : 10} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
        {dotO > 0 && <circle cx={X(dot)} cy={Y(mtn(dot))} r={small ? 16 : 22} fill={dotColor} opacity={dotO} style={{filter: `drop-shadow(0 0 16px ${dotColor})`}} />}
      </g>
    );
  };
/** 喉の力み（赤い輪と、上から押し下げる矢印） */
const Throat: React.FC<{t: number; x: number; y: number; s?: number; v: number; o?: number}> = ({t, x, y, s = 1, v, o = 1}) => {
  const col = tenseColor(v);
  const pulse = 1 + 0.08 * v * Math.sin(t * 16);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse rx={34 * pulse} ry={14 * pulse} fill="none" stroke={col} strokeWidth={6} style={{filter: `drop-shadow(0 0 ${10 + 14 * v}px ${col})`}} />
      {v > 0.5 && [-1, 1].map((d) => (
        <path key={d} d={`M${d * 70},${-60 + Math.sin(t * 10) * 6} L${d * 46},${-24} M${d * 46},-24 L${d * 46 + d * 4},-46 M${d * 46},-24 L${d * 66},-32`} stroke={col} strokeWidth={6} fill="none" strokeLinecap="round" opacity={(v - 0.5) * 2} />
      ))}
    </g>
  );
};
/** エレベーターのボタン */
const ElevatorPanel: React.FC<{t: number; x: number; y: number; s?: number; mash: number; calm: number}> = ({t, x, y, s = 1, mash, calm}) => {
  const blink = mash > 0 ? (Math.sin(t * 40) > 0 ? 1 : 0.3) : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-90} y={-170} width={180} height={340} rx={16} fill="#2a2a38" stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
      {[-1, 1].map((d, i) => {
        const lit = i === 1 ? Math.max(mash * blink, calm) : 0;
        const col = mash * blink > calm ? RED : C.goldHi;
        return (
          <g key={d} transform={`translate(0,${d * 60})`}>
            <circle r={42} fill={lit ? col : '#3a3a4c'} opacity={0.25 + 0.75 * (lit ? 1 : 0)} style={lit ? {filter: `drop-shadow(0 0 20px ${col})`} : undefined} />
            <circle r={42} fill="none" stroke="rgba(243,236,224,0.7)" strokeWidth={3} />
            <path d={d < 0 ? 'M-16,8 L0,-12 L16,8 Z' : 'M-16,-8 L0,12 L16,-8 Z'} fill={C.ink} />
          </g>
        );
      })}
    </g>
  );
};
/** 指（連打の残像） */
const Finger: React.FC<{x: number; y: number; s?: number; color: string; o?: number}> = ({x, y, s = 1, color, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-16} y={-4} width={32} height={120} rx={16} fill={color} />
    <rect x={-36} y={80} width={80} height={90} rx={30} fill={color} />
  </g>
);
/** 歩行者用の信号 */
const Signal: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-8} y={0} width={16} height={420} fill="#3a3a48" />
    <rect x={-70} y={-280} width={140} height={280} rx={14} fill="#1c1c26" stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
    <g transform="translate(0,-210)" style={{filter: `drop-shadow(0 0 ${18 + 4 * Math.sin(t * 3)}px ${RED})`}}>
      <circle r={56} fill="#3a0d16" />
      <circle cx={0} cy={-26} r={10} fill={RED} />
      <rect x={-12} y={-14} width={24} height={34} rx={8} fill={RED} />
      <rect x={-12} y={18} width={9} height={26} rx={4} fill={RED} />
      <rect x={3} y={18} width={9} height={26} rx={4} fill={RED} />
    </g>
    <g transform="translate(0,-72)">
      <circle r={56} fill="#132018" />
      <circle cx={0} cy={-26} r={10} fill="#28402e" />
    </g>
  </g>
);
/** メニュー（閉じたまま） */
const Menu: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={-160} width={240} height={320} rx={10} fill="#3a2418" stroke={C.gold} strokeWidth={4} />
    <rect x={-100} y={-140} width={200} height={280} rx={6} fill="none" stroke="rgba(217,179,106,0.5)" strokeWidth={2} />
    <text x={0} y={10} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.goldHi} letterSpacing={6}>メニュー</text>
    {open > 0 && <rect x={-120} y={-160} width={240 * open} height={320} rx={10} fill="#e9dcc0" />}
  </g>
);
/** 女性の目に映る枠（アーモンド形のレンズ） */
const EyeLens: React.FC<{cx: number; cy: number; w: number; h: number; o?: number; color: string; children?: React.ReactNode}> = ({cx, cy, w, h, o = 1, color, children}) => {
  const d = `M${cx - w / 2},${cy} Q${cx},${cy - h} ${cx + w / 2},${cy} Q${cx},${cy + h} ${cx - w / 2},${cy} Z`;
  return (
    <g opacity={o}>
      <defs><clipPath id="r11c-eye"><path d={d} /></clipPath></defs>
      <path d={d} fill="rgba(20,18,34,0.85)" />
      <g clipPath="url(#r11c-eye)">{children}</g>
      <path d={d} fill="none" stroke={color} strokeWidth={6} style={{filter: `drop-shadow(0 0 18px ${color})`}} />
    </g>
  );
};
/** 行動カード（第4章の3つ・第5章の3つ） */
const StepCard: React.FC<{x: number; y: number; w: number; p: number; on: number; text: string; icon: React.ReactNode; color?: string}> = ({x, y, w, p, on, text, icon, color = C.goldHi}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 128, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', borderRadius: 14, opacity: cl(p * 1.5),
      transform: `translateX(${(1 - out3(p)) * 120}px)`, background: `linear-gradient(90deg, rgba(40,30,20,${0.55 + 0.3 * on}), rgba(8,10,20,0.75))`,
      border: `2px solid ${on ? color : 'rgba(217,179,106,0.4)'}`, boxShadow: on ? `0 0 ${30 * on}px rgba(255,190,90,0.35)` : undefined}}>
      <svg width={90} height={90} viewBox="-45 -45 90 90" style={{flex: '0 0 auto'}}>{icon}</svg>
      <span style={{fontFamily: SERIFB, fontSize: 44, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</span>
    </div>
  );

// ---------- 強調テロップ（型を使い分ける。暗い帯・黒枠なし） ----------
type Tok = [string, boolean];
type TK = 'plain' | 'line' | 'stamp' | 'title' | 'slamA' | 'chat';
type TT = {a: number; b: number; kind: TK; rows: Tok[][]; size?: number; text: string};
const keyStyle: React.CSSProperties = {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.7)'};
const SLAM_STEP = 0.2;
const slamLands = (x: TT) => x.rows.flat().map((_, i) => x.a + 0.15 + i * SLAM_STEP);
const TelopX: React.FC<{t: number; x: TT}> = ({t, x}) => {
  const o = fadeWin(t, x.a, x.b, 0.3);
  if (o <= 0) return null;
  const size = x.size ?? 100;
  const pop = ramp(t, x.a, x.a + 0.35);
  const base: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: o, paddingBottom: 90};
  const rows = (font: string, ls = 6) =>
    x.rows.map((r, i) => (
      <div key={i} style={{fontFamily: font, fontSize: size, letterSpacing: ls, color: C.ink, lineHeight: 1.28, whiteSpace: 'nowrap', textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
        {r.map(([s, k], j) => <span key={j} style={k ? keyStyle : undefined}>{s}</span>)}
      </div>
    ));
  if (x.kind === 'plain') return <div style={base}><div style={{transform: `translateY(${(1 - pop) * 24}px)`}}>{rows(SERIF)}</div></div>;
  if (x.kind === 'line') {
    const u = ramp(t, x.a + 0.1, x.a + 0.8);
    return (
      <div style={base}>
        {rows(SERIF, 5)}
        <div style={{marginTop: 26, height: 6, width: 1000 * u, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.goldHi}, transparent)`, boxShadow: `0 0 20px ${C.gold}`}} />
      </div>
    );
  }
  if (x.kind === 'stamp')
    return (
      <div style={base}>
        <div style={{padding: '18px 56px', border: `8px solid ${RED}`, borderRadius: 18, transform: `rotate(-4deg) scale(${1 + 0.8 * (1 - pop)})`, opacity: cl(pop * 2), boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{rows(SERIF)}</div>
      </div>
    );
  if (x.kind === 'title')
    return (
      <div style={base}>
        <div style={{padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)', transform: `scale(${0.9 + 0.1 * pop})`}}>{rows(SERIF)}</div>
      </div>
    );
  if (x.kind === 'chat')
    return (
      <div style={base}>
        <div style={{position: 'relative', padding: '30px 64px', borderRadius: 60, border: `4px solid ${GREEN}`, boxShadow: `0 0 40px ${GREEN}55`, transform: `scale(${0.8 + 0.2 * pop})`}}>
          {rows(SERIF, 5)}
          <div style={{position: 'absolute', bottom: -22, left: '18%', width: 40, height: 40, borderRight: `4px solid ${GREEN}`, borderBottom: `4px solid ${GREEN}`, transform: 'rotate(45deg)', background: 'rgb(6,10,20)'}} />
        </div>
      </div>
    );
  // slamA：語ごとに上から叩きつける
  let gi = 0;
  return (
    <div style={base}>
      {x.rows.map((r, i) => (
        <div key={i} style={{fontFamily: SERIF, fontSize: size, letterSpacing: 4, lineHeight: 1.3, whiteSpace: 'nowrap', color: C.ink}}>
          {r.map(([s, k], j) => {
            const land = x.a + 0.15 + gi++ * SLAM_STEP;
            const p = ramp(t, land - 0.2, land);
            const flash = t > land ? Math.exp(-(t - land) * 6) : 0;
            return (
              <span key={j} style={{display: 'inline-block', opacity: cl(p * 2.5), transform: `translateY(${-(1 - p) * 110}px) scale(${1 + 1.3 * (1 - p)})`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined,
                ...(k ? keyStyle : {textShadow: `0 0 ${30 + 40 * flash}px rgba(255,220,180,${0.35 + 0.5 * flash})`})}}>{s}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- 本体 ----------
const Body11C: React.FC<Body11CProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const bokeh = useBokeh(1104, 22);

  const TEL: TT[] = [
    {a: S('402') - 0.05, b: E('402') + 0.35, kind: 'plain', size: 116, rows: [[['色気がある男は', false]], [['急ぎません', true]]], text: '色気がある男は、急ぎません'},
    {a: S('412') - 0.05, b: E('412') + 0.4, kind: 'slamA', size: 108, rows: [[['力んだ男に、', false]], [['女は', false], ['身を預けない', true]]], text: '力んだ男に、女は身を預けない'},
    {a: S('503') - 0.05, b: E('503') + 0.35, kind: 'stamp', size: 104, rows: [[['半分は正解', false]], [['半分は', false], ['大間違い', true]]], text: '半分は正解で、半分は大間違い'},
    {a: S('513') - 0.05, b: E('513') + 0.35, kind: 'chat', size: 100, rows: [[['「この人、今、', false]], [['声作ってるな', true], ['」', false]]], text: 'この人、今、声作ってるな'},
    {a: S('521') - 0.05, b: Math.min(E('521') + 0.9, duration - 0.4), kind: 'title', size: 116, rows: [[['声の正解も、', false], ['脱力', true]]], text: '声の正解も、脱力'},
  ];
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const BEATS = [...TEL.filter((x) => x.kind === 'slamA').flatMap(slamLands), S('503') + 0.3];
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const endFade = 1 - ramp(t, duration - 0.6, duration);

  // 力みメーターの値（台本の「急ぐ」「力み」「作り声」で上がり、「落ち着き」「脱力」で下がる）
  const rk = keyed(t, [
    [S('401'), 0.12], [S('406') + 0.3, 0.15], [S('406') + 1.6, 0.82], [S('407'), 0.85], [S('408'), 0.9], [S('409') + 1.0, 0.95], [S('410'), 1.0],
    [E('412'), 1.0], [S('413'), 0.72], [S('414') + 0.3, 0.3], [S('415') + 1.5, 0.14], [S('417'), 0.1], [S('418') + 0.3, 0.88], [S('418') + 3.4, 0.88], [S('418') + 4.4, 0.1],
    [E('420'), 0.15],
    [S('502'), 0.18], [S('502') + 1.4, 0.88], [E('502'), 0.9],
    [S('509'), 0.45], [S('510') + 0.6, 0.85], [S('511') + 0.4, 1.0], [E('514'), 1.0], [S('515') + 0.6, 0.75], [S('516') + 1.2, 0.25], [S('517') + 0.6, 0.15], [S('520') + 1.0, 0.05],
  ]);
  const hudO = Math.max(fadeWin(t, S('401') - 0.2, E('420') + 0.3, 0.4), fadeWin(t, S('502') - 0.2, S('504') - 0.2, 0.4), fadeWin(t, S('509') - 0.2, duration - 0.8, 0.4)) * (1 - dim);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 3300} warm={0.55 + 0.25 * Math.sin(t * 0.05)} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.5}}>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.3 + b.ph) * 30} cy={b.y + Math.cos(t * 0.25 + b.ph) * 20} r={b.s} fill={i % 3 ? AMBER : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t + b.ph)} style={{filter: 'blur(8px)'}} />)}
          </svg>

          {/* ===== c4：第4章の扉 ===== */}
          <ChapterCard t={t} a={0} b={E('c4') + 0.3} no="第4章" num="4" title={['落ち着き。急ぐ男は、', 'それだけで「おじさん」に見える']} color={AMBER} />

          {/* ===== 401〜402：夜のバー。急がない男が、ゆっくりグラスを揺らす ===== */}
          <Shot t={t} w={[S('401') - 0.3, S('403') - 0.1]} enter="blur" exit="whipL" cam={[1.0, 1.08, 30, -30]}>
            {(() => {
              const tg = P('401', 1.6, 0.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 吊りランプ */}
                    {[620, 960, 1300].map((lx, i) => (
                      <g key={i}>
                        <line x1={lx} y1={0} x2={lx} y2={170} stroke="rgba(255,245,230,0.25)" strokeWidth={2} />
                        <path d={`M${lx - 40},200 L${lx + 40},200 L${lx + 20},168 L${lx - 20},168 Z`} fill="#2a2234" stroke={C.gold} strokeWidth={2} />
                        <path d={`M${lx - 40},200 L${lx - 220},760 L${lx + 220},760 L${lx + 40},200 Z`} fill={AMBER} opacity={0.08 + 0.02 * Math.sin(t * 2 + i)} />
                      </g>
                    ))}
                    {/* カウンター */}
                    <rect x={200} y={760} width={1520} height={40} rx={8} fill="#3a2418" stroke="rgba(255,180,90,0.5)" strokeWidth={2} />
                    <rect x={230} y={800} width={1460} height={160} fill="#1c120d" />
                    <Aura x={960} y={560} r={260} color={C.goldHi} t={t} o={0.6 + 0.4 * tg} />
                    <Calm t={t} x={960} y={760} s={2.6} />
                    <Glass x={1200} y={758} s={1.2} tilt={Math.sin(t * 0.8) * 6} />
                  </svg>
                  <Tag x={960} y={60} o={tg} text="落ち着き" color={C.goldHi} size={52} w={500} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 403〜405：急がない3つ（話す速さ・返事・沈黙） ===== */}
          <Shot t={t} w={[S('403') - 0.3, E('405') + 0.45]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const on = (id: string, nx?: string) => (t >= S(id) - 0.1 && (!nx || t < S(nx) - 0.1) ? 1 : 0.0);
              const slowNeedle = -60 + Math.sin(t * 0.8) * 6;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Dinner t={t} x={520} y={600} s={0.9} />
                    <Aura x={304} y={480} r={130} color={C.goldHi} t={t} o={0.8} />
                  </svg>
                  <StepCard x={980} y={250} w={760} p={P('403', -0.2, 0.5)} on={on('403', '404')} text="話すスピードが速くない"
                    icon={<g><path d="M-36,18 A38,38 0 0 1 36,18" fill="none" stroke={C.goldHi} strokeWidth={5} /><line x1={0} y1={16} x2={0} y2={-20} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" transform={`rotate(${slowNeedle},0,16)`} /><circle cy={16} r={6} fill={C.goldHi} /></g>} />
                  <StepCard x={980} y={410} w={760} p={P('404', -0.2, 0.5)} on={on('404', '405')} text="返事を急がない"
                    icon={<g stroke={C.goldHi} strokeWidth={5} fill="none"><path d="M-22,-34 L22,-34 L0,0 L22,34 L-22,34 L0,0 Z" /><path d={`M-12,${-26 + 10 * ((t * 0.5) % 1)} L12,${-26 + 10 * ((t * 0.5) % 1)}`} /><circle cx={0} cy={24} r={6} fill={C.goldHi} /></g>} />
                  <StepCard x={980} y={570} w={760} p={P('405', -0.2, 0.5)} on={on('405')} text="沈黙を怖がらない"
                    icon={<g>{[-22, 0, 22].map((dx, i) => <circle key={i} cx={dx} cy={0} r={7} fill={C.goldHi} opacity={0.4 + 0.6 * (Math.sin(t * 2 - i) > 0 ? 1 : 0.3)} />)}<rect x={-40} y={-30} width={80} height={60} rx={26} fill="none" stroke={C.goldHi} strokeWidth={4} /></g>} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 406：同じ男を左右に。急がない男／とにかく急ぐおじさん ===== */}
          <Shot t={t} w={[S('406') - 0.3, E('406') + 0.4]} enter="flip" exit="whipL" cam={[1.0, 1.04]}>
            {(() => {
              const r = P('406', 0.9, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={140} x2={960} y2={860} stroke="rgba(243,236,224,0.25)" strokeWidth={2} strokeDasharray="10 10" />
                    <Aura x={560} y={560} r={220} color={C.goldHi} t={t} />
                    <Calm t={t} x={560} y={820} s={2.4} />
                    <g opacity={0.35 + 0.65 * r}>
                      <Aura x={1340} y={560} r={220} color={RED} t={t * 3} o={r} />
                      <Fidget t={t} x={1340} y={820} s={2.4} amp={4 + 5 * r} />
                      {/* 腕時計を何度も見る記号 */}
                      {[0, 1, 2].map((i) => <path key={i} d={`M${1480 + i * 22},${380 - i * 16} q10,-14 20,0`} fill="none" stroke={RED} strokeWidth={4} opacity={r * (Math.sin(t * 10 + i) > 0 ? 1 : 0.3)} />)}
                    </g>
                  </svg>
                  <Tag x={560} y={110} o={P('406', -0.2)} text="急がない男" color={C.goldHi} size={46} w={480} />
                  <Tag x={1340} y={110} o={r} text="急ぐおじさん" color={RED} size={46} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 407：女性が話し終わる前に、かぶせて話し出す ===== */}
          <Shot t={t} w={[S('407') - 0.3, S('408') - 0.1]} enter="whipR" exit="whipL" cam={[1.02, 1.08, 0, -10]}>
            {(() => {
              const wq = P('407', 0.1, 0.4), cut = P('407', 1.1, 0.25);
              const [jx] = jit(t, 3);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Dinner t={t} x={960 + jx * 0.3} y={640} s={1.05} lamp={0.7} />
                    <Aura x={708} y={520} r={150} color={RED} t={t * 3} o={cut} />
                  </svg>
                  {/* 女性の話（途中で切られて色が抜ける） */}
                  <div style={{position: 'absolute', left: 1060, top: 220, opacity: wq * (1 - 0.55 * cut), filter: cut ? `grayscale(${cut})` : undefined}}>
                    <div style={{position: 'relative', overflow: 'hidden', width: 560 - 230 * cut, padding: '20px 30px', borderRadius: 28, background: 'rgba(243,201,194,0.2)', border: `2px solid ${WOMAN}`, whiteSpace: 'nowrap', fontFamily: SERIFB, fontSize: 40, color: C.ink}}>
                      それでね、この前ね…
                    </div>
                  </div>
                  <div style={{position: 'absolute', left: 560 + jx, top: 300, opacity: cl(cut * 2), transform: `scale(${0.7 + 0.3 * out3(cut)})`, transformOrigin: '0% 100%'}}>
                    <div style={{padding: '22px 36px', borderRadius: 28, background: 'rgba(80,12,24,0.92)', border: `3px solid ${RED}`, whiteSpace: 'nowrap', fontFamily: SERIFB, fontSize: 48, color: '#fff', boxShadow: `0 0 30px ${RED}88`}}>
                      あ、それ俺も！
                    </div>
                  </div>
                  <Tag x={960} y={40} o={P('407', 1.4)} text="話し終わる前に、かぶせる" color={RED} size={40} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 408：会話が途切れると、慌てて次の話題を探す ===== */}
          <Shot t={t} w={[S('408') - 0.1, S('409') - 0.1]} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const sil = P('408', 0, 0.3), hunt = P('408', 0.8, 0.3);
              const TOP = ['天気', '仕事', '週末', '最近', 'ニュース'];
              const k = Math.floor(t * 9) % TOP.length;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Dinner t={t} x={960} y={660} s={1.0} lamp={0.6} />
                    <Sweat t={t} x={770} y={420} s={1.4} o={hunt} />
                    {/* 頭の上で話題のカードがめくれ続ける */}
                    <g opacity={hunt} transform={`translate(${720 + jit(t, 4)[0]},250)`}>
                      {[2, 1, 0].map((i) => (
                        <g key={i} transform={`translate(${i * 16},${-i * 12}) rotate(${(i - 1) * 6 + Math.sin(t * 18 + i) * 6})`}>
                          <rect x={-110} y={-60} width={220} height={120} rx={12} fill={i ? '#2c3458' : '#3a1820'} stroke={i ? 'rgba(243,236,224,0.4)' : RED} strokeWidth={3} />
                          {i === 0 && <text x={0} y={16} textAnchor="middle" fontFamily={SERIFB} fontSize={46} fill="#fff">{TOP[k]}？</text>}
                        </g>
                      ))}
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 960, top: 300, transform: 'translateX(-50%)', opacity: sil * (1 - 0.6 * hunt), fontFamily: SERIF, fontSize: 80, color: C.dim, letterSpacing: 12}}>……</div>
                  <Tag x={1200} y={120} o={hunt} text="慌てて次の話題" color={RED} size={40} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 409：メニューを開く前に「何にする？　何にする？」 ===== */}
          <Shot t={t} w={[S('409') - 0.1, E('409') + 0.35]} enter="whipR" exit="fade" cam={[1.0, 1.06, 20, -10]}>
            {(() => {
              const q1 = P('409', 1.8, 0.3), q2 = P('409', 2.75, 0.3);
              const [jx, jy] = jit(t, 3);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={960} cy={800} rx={760} ry={110} fill="#221a2a" stroke="rgba(217,179,106,0.45)" strokeWidth={2} />
                    <Bust t={t * 2.2} x={480 + jx} y={560 + jy} s={1.9} color={MAN} />
                    <Bust t={t} x={1440} y={560} s={1.9} color={WOMAN} female ph={2} />
                    <Menu x={960} y={640} s={0.95} />
                    <Glass x={760} y={800} />
                    <Glass x={1160} y={800} />
                  </svg>
                  <Say x={720} y={150} p={q1} lines={['何にする？']} size={50} tail="l" />
                  <Say x={860} y={290} p={q2} lines={['何にする？']} size={50} tail="l" />
                  <Tag x={960} y={830} o={P('409', 0.5)} text="まだ開いていない" color={C.gold} size={34} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 410〜412：そわそわが伝わり、女性は力を抜けない ===== */}
          <Shot t={t} w={[S('410') - 0.3, E('412') + 0.3]} enter="iris" exit="fade" cam={[1.0, 1.08, 0, -20]}>
            {(() => {
              const w1 = P('410', 0.2, 0.5), stiff = P('411', 0.3, 0.6), noRest = P('411', 2.0, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={620} y={560} r={200} color={RED} t={t * 3} o={w1} />
                    <Fidget t={t} x={620} y={830} s={2.3} amp={6} />
                    {/* そわそわの波が女性へ届く */}
                    {Array.from({length: 5}, (_, i) => {
                      const q = ((t - S('410')) * 0.9 + i * 0.2) % 1;
                      if (t < S('410')) return null;
                      const r = 60 + q * 520;
                      const wob = Array.from({length: 25}, (_, k) => {
                        const a = (-40 + k * (80 / 24)) * (Math.PI / 180);
                        const rr = r + Math.sin(k * 2.3 + t * 30) * 8;
                        return `${k ? 'L' : 'M'}${720 + Math.cos(a) * rr},${520 + Math.sin(a) * rr}`;
                      }).join(' ');
                      return <path key={i} d={wob} fill="none" stroke={RED} strokeWidth={5} opacity={w1 * (1 - q) * 0.9} />;
                    })}
                    {/* 女性：肩が上がり、体を少し引く */}
                    <g transform={`translate(${1330 + stiff * 30},830)`}>
                      <Fig t={t * 0.5} x={0} y={0} s={2.3} color={WOMAN} female dir={-1} lean={-0.35 * stiff} />
                      {stiff > 0 && [-1, 1].map((d) => <path key={d} d={`M${d * 50 - 10},-340 l${d * 18},-22 M${d * 50},-326 l${d * 22},-16`} stroke={COLD} strokeWidth={4} opacity={stiff} />)}
                    </g>
                    <Heart x={1330} y={300} s={2.2} color={WOMAN} outline o={noRest * (0.6 + 0.4 * Math.sin(t * 6))} />
                  </svg>
                  <Tag x={620} y={90} o={P('410', 0.6)} text="そわそわ" color={RED} size={50} w={420} />
                  <Tag x={1330} y={90} o={noRest} text="安心して力を抜けない" color={WOMAN} size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 413：落ち着く＝黙って固まることではない（左右の比較） ===== */}
          <Shot t={t} w={[S('413') - 0.3, E('413') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const x1 = P('413', 1.2, 0.3), right = P('413', 1.6, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={960} y1={140} x2={960} y2={860} stroke="rgba(243,236,224,0.25)" strokeWidth={2} strokeDasharray="10 10" />
                    {/* 固まる：動きが止まり、冷たい色。輪郭が凍る */}
                    <g style={{filter: 'saturate(0.3)'}}>
                      <Fig t={0} x={560} y={820} s={2.4} color={GRAY} />
                      <rect x={490} y={360} width={140} height={470} rx={40} fill="none" stroke={COLD} strokeWidth={3} strokeDasharray="6 10" opacity={0.7} />
                    </g>
                    <Aura x={1340} y={560} r={220} color={C.goldHi} t={t} o={right} />
                    <Calm t={t} x={1340} y={820} s={2.4} o={0.3 + 0.7 * right} />
                  </svg>
                  <Tag x={560} y={110} o={P('413', 0.3)} text="黙って固まる" color={COLD} size={46} w={480} />
                  <Stamp x={560} y={560} p={x1} text="✕" size={120} color={RED} rot={0} />
                  <Tag x={1340} y={110} o={right} text="落ち着く" color={C.goldHi} size={46} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 414：最後まで聞いて、一拍おいて話す ===== */}
          <Shot t={t} w={[S('414') - 0.3, S('415') - 0.05]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const sp = S('414');
              const her = ramp(t, sp, sp + 1.3), gap = ramp(t, sp + 1.3, sp + 1.9), me = ramp(t, sp + 1.9, sp + 2.8);
              const X0 = 260, W1 = 620, G = 220, W2 = 560, Y = 520;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={160} y={300} s={0.9} color={WOMAN} female ph={2} />
                    <Bust t={t} x={160} y={620} s={0.9} color={MAN} />
                    <line x1={X0} y1={700} x2={X0 + W1 + G + W2 + 60} y2={700} stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
                    <rect x={X0} y={260} width={W1 * her} height={80} rx={40} fill={WOMAN} opacity={0.85} />
                    <rect x={X0 + W1 + G} y={580} width={W2 * me} height={80} rx={40} fill={C.goldHi} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                    {/* 一拍 */}
                    <g opacity={gap} transform={`translate(${X0 + W1 + G / 2},${Y - 60})`}>
                      <line x1={-G / 2 + 10} y1={0} x2={G / 2 - 10} y2={0} stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" />
                      <circle r={22 + 6 * Math.sin(t * 5)} fill={C.goldHi} style={{filter: `drop-shadow(0 0 18px ${C.goldHi})`}} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: X0 + 40, top: 278, fontFamily: SERIFB, fontSize: 36, color: '#2a1a16', opacity: cl(her * 3), whiteSpace: 'nowrap'}}>最後まで聞く</div>
                  <div style={{position: 'absolute', left: X0 + W1 + G / 2 - 100, top: 380, width: 200, textAlign: 'center', fontFamily: SERIF, fontSize: 52, color: C.goldHi, opacity: gap, textShadow: `0 0 20px ${C.gold}`}}>一拍</div>
                  <div style={{position: 'absolute', left: X0 + W1 + G + 40, top: 598, fontFamily: SERIFB, fontSize: 36, color: '#2a1a16', opacity: cl(me * 3), whiteSpace: 'nowrap'}}>話す</div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 415：沈黙が来たら、グラスを手に取ってゆっくり飲む ===== */}
          <Shot t={t} w={[S('415') - 0.05, S('416') - 0.05]} enter="fade" exit="whipL" cam={[1.04, 1.12, 0, -20]}>
            {(() => {
              const sp = S('415');
              const lift = ramp(t, sp + 1.2, sp + 3.0);
              const gx = 1060 - 120 * lift, gy = 780 - 300 * lift;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={200} y={780} width={1520} height={40} rx={8} fill="#3a2418" stroke="rgba(255,180,90,0.5)" strokeWidth={2} />
                    <Aura x={800} y={520} r={230} color={C.goldHi} t={t} />
                    <Bust t={t * 0.6} x={800} y={540} s={2.4} color={MAN} />
                    {/* ゆっくり持ち上がる軌跡 */}
                    <path d={`M1060,780 Q1060,560 ${940},480`} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="6 12" opacity={0.5 * lift} />
                    <g transform={`translate(${gx},${gy})`}>
                      <Glass x={0} y={0} s={1.4} tilt={-25 * lift} />
                      <rect x={-26} y={-60} width={52} height={40} rx={18} fill={MAN} opacity={lift > 0.02 ? 0.9 : 0} />
                    </g>
                  </svg>
                  <div style={{position: 'absolute', left: 1240, top: 240, fontFamily: SERIF, fontSize: 80, color: C.dim, letterSpacing: 12, opacity: P('415', 0, 0.4)}}>……</div>
                  <Tag x={1400} y={420} o={P('415', 1.4)} text="焦らず、ゆっくり" color={C.goldHi} size={44} w={520} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 416：エレベーターのボタンを連打しない ===== */}
          <Shot t={t} w={[S('416') - 0.05, S('417') - 0.05]} enter="whipR" exit="whipL" cam={[1.0, 1.06]}>
            {(() => {
              const sp = S('416');
              const mash = 1 - ramp(t, sp + 0.7, sp + 0.9), cross = ramp(t, sp + 0.8, sp + 1.0), calm = ramp(t, sp + 1.1, sp + 1.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={300} y={160} width={520} height={700} fill="#1c1c26" stroke="rgba(243,236,224,0.3)" strokeWidth={3} />
                    <line x1={560} y1={160} x2={560} y2={860} stroke="rgba(243,236,224,0.3)" strokeWidth={3} />
                    <ElevatorPanel t={t} x={1000} y={480} s={1.3} mash={mash} calm={calm} />
                    {/* 連打の指の残像 */}
                    {[0, 1, 2].map((i) => {
                      const ph = ((t * 6 + i / 3) % 1);
                      return <Finger key={i} x={1000 + (i - 1) * 16} y={560 + ph * 26} s={0.9} color={RED} o={mash * (0.25 + 0.3 * (1 - ph))} />;
                    })}
                    <Calm t={t} x={1450} y={830} s={2.2} o={0.4 + 0.6 * calm} />
                  </svg>
                  <Stamp x={1000} y={540} p={cross} text="連打" size={70} color={RED} rot={-10} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 417：信号が変わる前に走り出さない ===== */}
          <Shot t={t} w={[S('417') - 0.05, S('418') - 0.1]} enter="whipR" exit="blur" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const sp = S('417');
              const run = ramp(t, sp, sp + 0.9), cross = ramp(t, sp + 0.7, sp + 0.9);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 横断歩道 */}
                    {Array.from({length: 7}, (_, i) => <rect key={i} x={760 + i * 120} y={820} width={70} height={60} fill="rgba(243,236,224,0.25)" transform={`skewX(-20)`} />)}
                    <Signal x={1500} y={480} s={1.0} t={t} />
                    <Aura x={560} y={560} r={200} color={C.goldHi} t={t} />
                    <Calm t={t} x={560} y={830} s={2.3} />
                    <g opacity={(1 - cross * 0.6) * 0.6}>
                      <Fig t={t * 2} x={760 + 360 * run} y={830} s={2.3} color={RED} walk={1} lean={0.3} />
                    </g>
                  </svg>
                  <Stamp x={1060} y={480} p={cross} text="✕" size={110} color={RED} rot={0} />
                  <Tag x={560} y={110} o={P('417', 0.4)} text="待てる男" color={C.goldHi} size={44} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 418：女性の目に映るあなた。「焦っているおじさん」→「余裕のある大人の男」 ===== */}
          <Shot t={t} w={[S('418') - 0.1, E('418') + 0.4]} enter="iris" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const eye = P('418', 0, 0.6);
              const ch = ramp(t, S('418') + 3.5, S('418') + 4.4);
              const a1 = P('418', 2.3, 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <EyeLens cx={960} cy={520} w={1200} h={520} o={eye} color={tenseColor(1 - ch)}>
                      <Aura x={960} y={520} r={200} color={tenseColor(1 - ch)} t={t} />
                      <g opacity={1 - ch}><Fidget t={t} x={960} y={800} s={2.2} amp={5} /></g>
                      <g opacity={ch}><Calm t={t} x={960} y={800} s={2.2} /></g>
                    </EyeLens>
                  </svg>
                  <Tag x={960} y={70} o={eye * (1 - a1)} text="女性の目に映るあなた" color={WOMAN} size={40} w={560} />
                  <Tag x={960} y={70} o={a1 * (1 - ch)} text="焦っているおじさん" color={RED} size={48} w={560} strike={ramp(t, S('418') + 3.2, S('418') + 3.6)} />
                  <Tag x={960} y={70} o={ch} text="余裕のある大人の男" color={C.goldHi} size={52} w={620} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 419〜420：いちばんバレるところ → 声 ===== */}
          <Shot t={t} w={[S('419') - 0.3, E('420') + 0.6]} enter="fade" exit="zoom" cam={[1.0, 1.1, 0, -30]}>
            {(() => {
              const sp = S('419');
              const scan = ramp(t, sp + 0.4, sp + 2.8);
              const sy = 760 - 520 * scan + (scan >= 1 ? 0 : Math.sin(t * 6) * 10);
              const stop = Math.min(sy, 760);
              const hit = P('420', 0, 0.3);
              const throatY = 540;
              const beamY = hit > 0 ? throatY : stop;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={960} y={500} s={3.2} color={MAN} />
                    <rect x={560} y={beamY - 18} width={800} height={36} fill={C.goldHi} opacity={0.18 + 0.2 * hit} style={{filter: 'blur(6px)'}} />
                    <line x1={560} y1={beamY} x2={1360} y2={beamY} stroke={C.goldHi} strokeWidth={3} opacity={0.8} />
                    <Throat t={t} x={960} y={throatY} s={1.6} v={0.2} o={hit} />
                    {hit > 0 && [0, 1, 2].map((i) => {
                      const q = ((t - S('420')) * 0.8 + i / 3) % 1;
                      return <path key={i} d={`M${1050 + q * 260},${throatY - 70 - q * 40} q30,${70 + q * 40} 0,${140 + q * 80}`} fill="none" stroke={C.goldHi} strokeWidth={6} opacity={hit * (1 - q)} />;
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: 1360, top: 260, fontFamily: SERIF, fontSize: 220, color: C.goldHi, opacity: hit, transform: `scale(${0.6 + 0.4 * out3(hit)})`, textShadow: `0 0 50px ${C.gold}`}}>声</div>
                  <Tag x={500} y={80} o={P('419', 1.0)} text="いちばんバレるところ" color={C.gold} size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== c5：第5章の扉 ===== */}
          <ChapterCard t={t} a={E('420') + 0.4} b={E('c5') + 0.3} no="第5章" num="5" title={['声。低く作った声は、', '女性に見抜かれる']} color={AMBER} />

          {/* ===== 501〜503：「色気のある男は、声が低い」を信じて、急に声を低くする ===== */}
          <Shot t={t} w={[S('501') - 0.3, E('503') + 0.3]} enter="zoom" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const myth = P('501', 0, 0.5) * (1 - P('502', 0, 0.4));
              const push = P('502', 1.0, 0.8);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 常識の札：「低い声＝色気」 */}
                    <g opacity={myth} transform="translate(960,420)">
                      <rect x={-460} y={-170} width={920} height={340} rx={18} fill="rgba(20,18,34,0.85)" stroke={C.gold} strokeWidth={3} />
                      <Wave t={t} x={-380} y={-30} w={760} h={110} freq={3.2} color={C.goldHi} />
                      <path d="M-380,90 L380,90 M330,60 L380,90 L330,120" fill="none" stroke={C.gold} strokeWidth={4} />
                    </g>
                    <g opacity={1 - myth}>
                      <Bust t={t * (1 + push)} x={560} y={560} s={2.3} color={MAN} />
                      <Bust t={t} x={1360} y={560} s={2.3} color={WOMAN} female ph={2} />
                      <Throat t={t} x={560} y={570} s={1.3} v={0.25 + 0.75 * push} />
                      {/* ぐっと押し下げた太く低い波 */}
                      <Wave t={t} x={700} y={460} w={440} h={60 + 40 * push} freq={4 - 2.4 * push} rough={0.35 * push} color={tenseColor(0.2 + 0.8 * push)} sw={6 + 6 * push} p={P('502', 0.6, 0.8)} />
                    </g>
                  </svg>
                  <Tag x={960} y={680} o={myth} text="低い声＝色気？" color={C.goldHi} size={48} w={500} />
                  <Tag x={560} y={80} o={push} text="急に声を低くする" color={RED} size={42} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 504：カナダの大学の実験。声の高さのつまみを少しずつ変えて、女性に聞かせる ===== */}
          <Shot t={t} w={[S('504') - 0.3, S('505') - 0.05]} enter="whipR" exit="fade" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const sp = S('504');
              const step = Math.floor(cl((t - sp - 1.5) / 2.8) * 6);
              const ang = -100 + step * 36;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 機械（つまみ） */}
                    <rect x={260} y={300} width={480} height={460} rx={24} fill="rgba(20,18,34,0.9)" stroke={C.gold} strokeWidth={3} />
                    <Knob x={500} y={510} r={120} ang={ang} />
                    {/* つまみに合わせて波の細かさが変わる */}
                    <Wave t={t} x={790} y={530} w={500} h={110} freq={9 - step * 1.1} color={C.goldHi} />
                    <Bust t={t} x={1480} y={560} s={2.0} color={WOMAN} female ph={2} />
                    {[0, 1].map((i) => <path key={i} d={`M${1350 - i * 30},${470 - i * 14} q-26,${50 + i * 14} 0,${100 + i * 28}`} fill="none" stroke={WOMAN} strokeWidth={5} opacity={0.4 + 0.4 * Math.sin(t * 4 + i)} />)}
                  </svg>
                  <Tag x={960} y={70} o={P('504', 0, 0.5)} text="カナダの大学の実験" color={C.gold} size={44} w={560} />
                  <Tag x={500} y={790} o={P('504', 1.2)} text="声の高さを少しずつ変える" color={C.gold} size={34} w={540} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 505〜508：山型の線。下げると好まれ、下げすぎると好まれない ===== */}
          <Shot t={t} w={[S('505') - 0.05, E('508') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const up = ramp(t, S('505'), E('505')), down = ramp(t, S('506') + 0.6, E('506'));
              const p = PEAK * up + (1 - PEAK) * down;
              const zone = P('506', 1.2, 0.5);
              const myth = P('507', 0, 0.6), strike = P('507', 1.0, 0.4), mythO = 1 - P('508', 0, 0.4);
              const pk = P('508', 0.2, 0.5);
              const X0 = 300, Y0 = 220, Wd = 1200, Hd = 520;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Mountain t={t} x={X0} y={Y0} w={Wd} h={Hd} p={p} zone={zone} peak={pk} dot={p} dotO={p > 0.02 && pk < 0.5 ? 1 : 0} dotColor={p > 0.82 ? RED : C.goldHi} />
                    {/* 「低ければ低いほどいい」の真っすぐな線 → 消される */}
                    <g opacity={myth * mythO}>
                      <line x1={X0} y1={Y0 + Hd - 30} x2={X0 + Wd} y2={Y0 + 10} stroke={C.dim} strokeWidth={5} strokeDasharray="14 12" />
                      <line x1={X0 + Wd * 0.62} y1={Y0 + 120} x2={X0 + Wd * 0.62 + 300 * strike} y2={Y0 + 120 + 200 * strike} stroke={RED} strokeWidth={10} strokeLinecap="round" />
                      <line x1={X0 + Wd * 0.62 + 300} y1={Y0 + 120} x2={X0 + Wd * 0.62 + 300 - 300 * strike} y2={Y0 + 120 + 200 * strike} stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={strike > 0 ? 1 : 0} />
                    </g>
                  </svg>
                  <Tag x={X0 + Wd * 0.42} y={60} o={myth * mythO} text="低ければ低いほどいい" color={C.dim} size={38} w={560} strike={strike} />
                  <Tag x={X0 + Wd * PEAK * 0.88 + 60} y={60} o={pk} text="ちょうどいい低さ" color={C.goldHi} size={44} w={500} />
                  <Tag x={X0 + Wd * 0.3} y={Y0 + 200} o={P('505', 0.6)} text="低くすると好まれる" color={C.goldHi} size={34} w={440} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 509〜510：女性の前で作った低音は、まず「低くしすぎ」 ===== */}
          <Shot t={t} w={[S('509') - 0.3, E('510') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const make = P('509', 0.8, 0.6);
              const slide = ramp(t, S('510') + 0.6, S('510') + 2.4);
              const dot = 0.35 + 0.6 * slide;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t * (1 + make)} x={420} y={560} s={2.1} color={MAN} />
                    <Knob x={420} y={300} r={56} ang={-40 + 160 * make} label={false} color={tenseColor(make)} />
                    <Throat t={t} x={420} y={570} s={1.2} v={0.3 + 0.6 * slide} />
                    <rect x={760} y={180} width={960} height={620} rx={20} fill="rgba(20,18,34,0.7)" stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                    <Mountain t={t} x={860} y={300} w={740} h={380} p={1} zone={1} peak={0.6} dot={dot} dotO={P('510', 0.3, 0.3)} dotColor={tenseColor(cl((dot - 0.6) / 0.25))} small />
                  </svg>
                  <Tag x={420} y={80} o={make} text="女性の前で声を作る" color={C.key} size={38} w={500} />
                  <Tag x={1240} y={110} o={P('510', 0.3)} text="わざと作った低音" color={RED} size={38} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 511：喉に力を入れて押し下げた声＝ただの「作り声」 ===== */}
          <Shot t={t} w={[S('511') - 0.3, E('511') + 0.4]} enter="zoom" exit="whipL" cam={[1.02, 1.12, 0, -40]}>
            {(() => {
              const th = P('511', 0.3, 0.8), fake = P('511', 2.7, 0.3);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={620} y={500} r={240} color={RED} t={t * 3} o={th} />
                    <Bust t={t * 2} x={620 + jit(t, 2 * th)[0]} y={520} s={3.0} color={MAN} />
                    <Throat t={t} x={620} y={540} s={2.0} v={0.4 + 0.6 * th} />
                    <Wave t={t} x={900} y={500} w={720} h={200} freq={2} rough={0.85 * th} color={tenseColor(0.4 + 0.6 * th)} sw={10} tail={0} />
                  </svg>
                  <Tag x={620} y={60} o={th} text="喉に力を入れて、押し下げる" color={RED} size={40} w={640} />
                  <Stamp x={1260} y={760} p={fake} text="作り声" size={84} color={RED} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 512〜513：女性は一瞬で見抜く ===== */}
          <Shot t={t} w={[S('512') - 0.3, E('513') + 0.3]} enter="whipR" exit="fade" cam={[1.0, 1.06, 0, -10]}>
            {(() => {
              const beam = P('512', 0.4, 0.4);
              const flash = t > S('512') + 0.8 ? Math.exp(-(t - S('512') - 0.8) * 5) : 0;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Bust t={t} x={1380} y={540} s={2.4} color={WOMAN} female ph={2} />
                    <Bust t={t * 2} x={520} y={540} s={2.4} color={MAN} />
                    <Throat t={t} x={520} y={550} s={1.4} v={1} />
                    <path d={`M1300,440 L${1300 - 700 * beam},${510} L${1300 - 700 * beam},${590} Z`} fill={C.goldHi} opacity={0.22} />
                    <line x1={1300} y1={440} x2={1300 - 700 * beam} y2={550} stroke={C.goldHi} strokeWidth={4} opacity={0.8} />
                    {beam >= 1 && <circle cx={520} cy={550} r={80 + 40 * flash} fill="none" stroke={C.goldHi} strokeWidth={6} opacity={0.4 + 0.6 * flash} />}
                    <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={flash * 0.18} />
                  </svg>
                  <Tag x={960} y={80} o={P('512', 0.8)} text="一瞬で見抜く" color={C.goldHi} size={48} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 514：そう思われた瞬間、第3章の「頑張っているおじさん」と同じ ===== */}
          <Shot t={t} w={[S('514') - 0.3, E('514') + 0.4]} enter="whipR" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const eq = P('514', 1.4, 0.4), r = P('514', 1.8, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={520} y={560} r={200} color={RED} t={t * 3} />
                    <Bust t={t * 2} x={520} y={560} s={2.2} color={MAN} />
                    <Throat t={t} x={520} y={570} s={1.3} v={1} />
                    <Wave t={t} x={330} y={800} w={380} h={60} freq={2} rough={0.8} color={RED} tail={0} />
                    <text x={960} y={600} textAnchor="middle" fontFamily={SERIF} fontSize={140} fill={C.ink} opacity={eq}>＝</text>
                    <g opacity={r}>
                      <Aura x={1400} y={560} r={220} color={RED} t={t * 3} />
                      <Puffed t={t} x={1400} y={840} s={2.3} />
                    </g>
                  </svg>
                  <Tag x={520} y={90} o={P('514', 0.2)} text="作り声" color={RED} size={44} w={360} />
                  <Tag x={1400} y={90} o={r} text="第3章の「頑張っているおじさん」" color={RED} size={40} w={720} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 515〜516：作るものではない。力を抜いた体から自然に出てくる ===== */}
          <Shot t={t} w={[S('515') - 0.3, E('516') + 0.4]} enter="fade" exit="whipL" cam={[1.0, 1.07, 0, -20]}>
            {(() => {
              const knobX = P('515', 0.9, 0.3), relax = ramp(t, S('516'), S('516') + 1.6);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g opacity={1 - relax * 0.8}>
                      <Knob x={520} y={480} r={130} ang={110} color={RED} />
                    </g>
                    <Aura x={1240} y={520} r={260} color={C.goldHi} t={t} o={relax} />
                    <Calm t={t} x={1240} y={840} s={2.6} o={0.4 + 0.6 * relax} />
                    {/* 胸から自然に広がる波 */}
                    {[0, 1, 2].map((i) => {
                      const q = ((t * 0.35 + i / 3) % 1);
                      return <ellipse key={i} cx={1250} cy={500} rx={60 + q * 340} ry={40 + q * 220} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={relax * (1 - q) * 0.8} />;
                    })}
                  </svg>
                  <Tag x={520} y={130} o={P('515', 0.2)} text="作る" color={RED} size={46} w={300} strike={knobX} />
                  <Stamp x={520} y={480} p={knobX} text="✕" size={120} color={RED} rot={0} />
                  <Tag x={1240} y={90} o={P('516', 0.4)} text="力を抜いた体から、自然に" color={C.goldHi} size={42} w={620} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 517〜519：喉に力を入れない／息を吐くようにゆっくり／語尾を急がず言い切る（波形がなめらかになる） ===== */}
          <Shot t={t} w={[S('517') - 0.3, E('519') + 0.4]} enter="whipR" exit="fade" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const st = t < S('518') - 0.1 ? 0 : t < S('519') - 0.1 ? 1 : 2;
              const rough = keyed(t, [[S('517'), 0.8], [S('517') + 0.8, 0.45], [S('518') + 0.8, 0.15], [S('519'), 0.05]]);
              const tail = keyed(t, [[S('519'), 0], [S('519') + 1.2, 1]]);
              const freq = keyed(t, [[S('518'), 5], [S('518') + 1.2, 3]]);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={980} y={300} width={720} height={340} rx={20} fill="rgba(20,18,34,0.7)" stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                    <Wave t={t * 0.6} x={1020} y={470} w={640} h={180} freq={freq} rough={rough} color={tenseColor(rough)} sw={8} tail={tail} />
                  </svg>
                  <StepCard x={140} y={220} w={780} p={P('517', -0.2, 0.5)} on={st === 0 ? 1 : 0} text="喉に力を入れない"
                    icon={<ellipse rx={30} ry={13} fill="none" stroke={st === 0 ? C.goldHi : 'rgba(255,217,138,0.6)'} strokeWidth={5} strokeDasharray="8 6" />} />
                  <StepCard x={140} y={380} w={780} p={P('518', -0.2, 0.5)} on={st === 1 ? 1 : 0} text="息を吐くように、ゆっくり"
                    icon={<g stroke={C.goldHi} strokeWidth={5} fill="none" strokeLinecap="round">{[-16, 0, 16].map((dy, i) => <path key={i} d={`M-34,${dy} q${17},${-12} 34,0 t34,0`} transform={`translate(${((t * 20 + i * 8) % 16) - 8},0)`} />)}</g>} />
                  <StepCard x={140} y={540} w={780} p={P('519', -0.2, 0.5)} on={st === 2 ? 1 : 0} text="語尾を急がず、言い切る"
                    icon={<path d="M-38,0 q10,-24 20,0 t20,0 q10,-10 18,0 q8,6 18,0" fill="none" stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" />} />
                  <Tag x={1340} y={220} o={P('517', 0.2)} text="あなたの声" color={tenseColor(rough)} size={36} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 520〜521：声は勝手に、体に合った低さに落ち着く ===== */}
          <Shot t={t} w={[S('520') - 0.3, duration + 1]} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const slide = ramp(t, S('520') + 1.4, S('520') + 3.2);
              const dot = 0.95 - (0.95 - PEAK) * slide;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Aura x={430} y={520} r={240} color={C.goldHi} t={t} />
                    <Calm t={t} x={430} y={820} s={2.3} />
                    <Wave t={t * 0.6} x={250} y={260} w={360} h={70} freq={2.4} color={C.goldHi} sw={5} />
                    <rect x={760} y={180} width={960} height={620} rx={20} fill="rgba(20,18,34,0.7)" stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                    <Mountain t={t} x={860} y={300} w={740} h={380} p={1} zone={1 - slide * 0.6} peak={slide} dot={dot} dotO={1} dotColor={tenseColor(cl((dot - PEAK) / 0.3))} small />
                  </svg>
                  <Tag x={1240} y={110} o={P('520', 2.6)} text="体に合った低さ" color={C.goldHi} size={42} w={480} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 011 の新工夫：力みメーター（右端） */}
        <RikimiMeter t={t} v={rk} o={hudO} />

        {/* 強調テロップ */}
        {TEL.map((x, i) => <TelopX key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={TEL.map((x) => ({a: x.a, b: x.b, text: x.text}) as TelopWin)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu11C: React.FC<Body11CProps> = (p) => {
  useFonts();
  return <Body11C {...p} />;
};
