// 恋と欲の化学 rikutsu-012「女が本気で惚れる男の会話」パートB
// 第2章（地雷①「うなずくだけ、共感だけ。それでは『女友達』と変わらない」）＋第3章（地雷②「武勇伝。『この人、自信ないのかな』と思われている」）。
// 文ごとの時間は episodes/rikutsu-012-conversation/video/partB_timeline.json。台本は 03_script_narration.txt（v5）。
// このパートの工夫（012 共通の HeartMeter・MineHUD・ChatChain に加えて）：
//   ① 章カードの「地雷の警告」：章カードの頭から 0.35 秒で、地雷のアイコンが赤く光って揺れる（音声の警告音と同じ瞬間）
//   ② うなずく男の首がずっと縦に揺れ、その横で「女友達」の影に溶けていく（205〜207）
//   ③「心の錠前」：共感に足すカギ＝「印象深い人の話」（211）で錠前に鍵が入り、打ち明け話（224）で錠前が開く
//   ④ 武勇伝の男は話すほど体がふくらみ金色に光るが、彼女の頭の中は冷たい青の本音で埋まる（303〜312）
//   ⑤ 謙遜・愚痴で包んだ自慢は「包み紙の吹き出し」。321 で包み紙が破れて中の「自慢」が出る
// 絵はすべて SVG/HTML の自作。研究の場面は実験写真を装わない図にする。画面の数字は台本にあるもの（1つ目・2つ目・2人・45分間・9つ）だけ。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Bust, Fig, Tag, Say, ChapterCard, Slam, slamLands, SW, Telop2, TType, CountUp, useBokeh, MAN, WOMAN,
} from '../rikutsu10/Kit10';
import {HeartMeter, MineHUD, ChatChain, ChatItem, keyv, mix12, HOT, HOT2, ICE, ICE2, NG12} from './Kit12';

export type Body12BProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 44, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );
const K: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.key, children}) => <span style={{color: c}}>{children}</span>;
const Bleed: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -300, top: -200, width: 2520, height: 1600, background: bg}} />;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const MANC = MAN, HER = WOMAN;

// =====================================================================
// 小物（すべて自作）
// =====================================================================
/** 地雷のアイコン（MineHUD と同じ形を大きく） */
const MineIcon: React.FC<{x: number; y: number; s?: number; col?: string; glow?: number; rot?: number; o?: number}> = ({x, y, s = 1, col = '#5d6273', glow = 0, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={70} fill={col} opacity={0.35 * glow} style={{filter: 'blur(18px)'}} />}
    <ellipse cx={0} cy={26} rx={40} ry={8} fill="#000" opacity={0.35} />
    <circle r={24} fill={col} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
      const a = (k / 8) * Math.PI * 2;
      return <line key={k} x1={Math.cos(a) * 22} y1={Math.sin(a) * 22} x2={Math.cos(a) * 36} y2={Math.sin(a) * 36} stroke={col} strokeWidth={7} strokeLinecap="round" />;
    })}
    <circle r={8} cx={-7} cy={-7} fill="#fff" opacity={0.3 + 0.6 * glow} />
  </g>
);
/** 章カードの地雷の警告：a+0.35 で赤く光り、小さく揺れる（警告音と同じ瞬間） */
const MineAlarm: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const o = fadeWin(t, a, b, 0.4);
  if (o <= 0) return null;
  const hit = a + 0.35;
  const d = t >= hit ? Math.exp(-(t - hit) * 3.2) : 0;
  const on = t >= hit ? 1 : 0;
  const pulse = on * (0.55 + 0.45 * Math.sin((t - hit) * 7));
  const rot = Math.sin((t - hit) * 42) * 10 * d;
  const col = on ? mix12('#ff9a9a', NG12, cl((t - hit) / 0.3)) : '#5d6273';
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible'}}>
      {on > 0 && <circle cx={960} cy={170} r={60 + 260 * (1 - d)} fill="none" stroke={NG12} strokeWidth={6 * d} opacity={d} />}
      {on > 0 && <circle cx={960} cy={170} r={30 + 160 * (1 - Math.exp(-(t - hit) * 6))} fill="none" stroke="#ffb0b0" strokeWidth={3} opacity={Math.exp(-(t - hit) * 4)} />}
      <MineIcon x={960} y={170} s={1.6 * (1 + 0.18 * d)} col={col} glow={on * (0.4 + 0.6 * pulse)} rot={rot} />
    </svg>
  );
};
/** 吊りランプの光の円錐 */
const Lamp: React.FC<{t: number; x: number; y: number; h?: number; w?: number; col?: string; k?: number}> = ({t, x, y, h = 520, w = 520, col = '#ffd9a0', k = 1}) => (
  <g>
    <line x1={x} y1={-20} x2={x} y2={y - 20} stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
    <path d={`M${x - 40},${y} Q${x},${y - 46} ${x + 40},${y} Z`} fill="#2a2a38" stroke="rgba(243,236,224,0.4)" strokeWidth={2} />
    <path d={`M${x - 34},${y} L${x - w / 2},${y + h} L${x + w / 2},${y + h} L${x + 34},${y} Z`} fill={col} opacity={(0.08 + 0.015 * Math.sin(t * 2.3)) * k} style={{filter: 'blur(10px)'}} />
    <ellipse cx={x} cy={y + 4} rx={18} ry={7} fill={col} opacity={0.9 * k} style={{filter: `drop-shadow(0 0 14px ${col})`}} />
  </g>
);
/** カフェの丸テーブル（横から） */
const CafeTable: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={230} ry={30} fill="#5a3d2c" />
    <ellipse cx={0} cy={-4} rx={230} ry={26} fill="#7a5640" />
    <rect x={-10} y={10} width={20} height={190} fill="#3a2a20" />
    <ellipse cx={0} cy={204} rx={90} ry={14} fill="#3a2a20" />
    {[-120, 110].map((cx, i) => (
      <g key={i} transform={`translate(${cx},-24)`}>
        <path d="M-24,-30 L24,-30 L19,6 Q0,14 -19,6 Z" fill="#efe6d6" />
        <path d="M24,-22 Q42,-18 38,-4 Q34,6 22,2" fill="none" stroke="#efe6d6" strokeWidth={6} />
        {[0, 1].map((k) => <path key={k} d={`M${-8 + k * 14},-38 q6,-14 0,-26 q-6,-12 2,-24`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={3} opacity={0.4 + 0.4 * Math.sin(t * 2 + k + i)} transform={`translate(0,${-((t * 10 + k * 7) % 10)})`} />)}
      </g>
    ))}
  </g>
);
/** バーのカウンター（手前の天板と、奥の棚の光） */
const Counter: React.FC<{t: number; y: number}> = ({t, y}) => (
  <g>
    {/* 奥の棚の瓶 */}
    {Array.from({length: 18}, (_, i) => {
      const x = 380 + i * 72, hh = 70 + ((i * 37) % 40);
      return (
        <g key={i} opacity={0.5}>
          <rect x={x} y={y - 360 - hh} width={34} height={hh} rx={8} fill={i % 3 === 0 ? '#5a2a30' : i % 3 === 1 ? '#2f4a3a' : '#5a4a2a'} />
          <rect x={x + 11} y={y - 380 - hh} width={12} height={24} rx={3} fill="#2a2a32" />
          <rect x={x + 6} y={y - 345 - hh * 0.6} width={8} height={hh * 0.4} rx={3} fill="rgba(255,240,210,0.25)" opacity={0.6 + 0.3 * Math.sin(t + i)} />
        </g>
      );
    })}
    <rect x={300} y={y - 362} width={1320} height={8} fill="rgba(217,179,106,0.35)" />
    <rect x={200} y={y} width={1520} height={30} rx={8} fill="#3d2618" />
    <rect x={200} y={y} width={1520} height={8} rx={4} fill="#8a5a36" />
    <rect x={220} y={y + 30} width={1480} height={200} fill="#22150e" />
  </g>
);
/** 夜の公園のベンチ */
const Bench: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-130} width={660} height={22} rx={6} fill="#4a3424" />
    <rect x={-330} y={-96} width={660} height={22} rx={6} fill="#4a3424" />
    <rect x={-350} y={-20} width={700} height={26} rx={6} fill="#5e432e" />
    {[-290, 290].map((dx) => <rect key={dx} x={dx - 8} y={-140} width={16} height={240} fill="#1f1f28" />)}
  </g>
);
const StreetLamp: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g>
    <circle cx={x} cy={y - 420} r={150} fill="#ffd9a0" opacity={0.1 + 0.02 * Math.sin(t * 2)} style={{filter: 'blur(30px)'}} />
    <rect x={x - 7} y={y - 420} width={14} height={420} fill="#1f1f28" />
    <rect x={x - 26} y={y - 450} width={52} height={36} rx={8} fill="#ffe2ad" style={{filter: 'drop-shadow(0 0 18px #ffd9a0)'}} />
  </g>
);
/** 心の錠前（ハート形の錠）。key：鍵が刺さる進み、open：つるが上がって開く */
const LockHeart: React.FC<{t: number; x: number; y: number; s?: number; key1?: number; open?: number; o?: number; warm?: number}> = ({t, x, y, s = 1, key1 = 0, open = 0, o = 1, warm = 0}) => {
  const col = mix12('#8fa3c0', HOT, warm);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-20} r={240} fill={col} opacity={0.08 + 0.2 * warm + 0.04 * Math.sin(t * 2.4)} style={{filter: 'blur(40px)'}} />
      {/* つる */}
      <path d={`M-70,${-130 - 70 * open} L-70,${-210 - 70 * open} Q-70,${-290 - 70 * open} 0,${-290 - 70 * open} Q70,${-290 - 70 * open} 70,${-210 - 70 * open} L70,${-130 + 50 * (1 - open) * 0 - 70 * open}`}
        fill="none" stroke="#c9ccd6" strokeWidth={26} strokeLinecap="round" transform={open > 0 ? `rotate(${-24 * open},-70,${-130 - 70 * open})` : undefined} />
      {/* ハートの錠 */}
      <path d="M0,170 C-150,60 -200,-40 -150,-110 C-100,-170 -20,-150 0,-90 C20,-150 100,-170 150,-110 C200,-40 150,60 0,170 Z" fill={col}
        stroke="rgba(255,255,255,0.55)" strokeWidth={5} style={{filter: `drop-shadow(0 0 ${14 + 30 * warm}px ${col})`}} />
      <path d="M-110,-100 C-80,-130 -40,-120 -30,-96" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={8} strokeLinecap="round" />
      {/* 鍵穴 */}
      <circle cx={0} cy={-10} r={20} fill="#151826" />
      <path d="M-11,0 L11,0 L16,60 L-16,60 Z" fill="#151826" />
      {/* 鍵（右から刺さる） */}
      {key1 > 0 && (
        <g transform={`translate(${lerp(560, 22, out3(key1))},20) rotate(${open * -20})`} opacity={cl(key1 * 3)}>
          <rect x={0} y={-9} width={230} height={18} rx={6} fill={C.goldHi} />
          <rect x={20} y={9} width={16} height={22} fill={C.goldHi} /><rect x={52} y={9} width={12} height={16} fill={C.goldHi} />
          <circle cx={278} cy={0} r={52} fill="none" stroke={C.goldHi} strokeWidth={18} />
          <circle cx={278} cy={0} r={52} fill="none" stroke="#fff4d0" strokeWidth={3} opacity={0.6} />
        </g>
      )}
    </g>
  );
};
/** 額縁に入った人影（印象深い人の札） */
const Frame: React.FC<{t: number; x: number; y: number; p: number; label: string; col: string; ph?: number; female?: boolean; hi?: number}> = ({t, x, y, p, label, col, ph = 0, female, hi = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y + (1 - out3(p)) * 40}) scale(${0.85 + 0.15 * out3(p)})`} opacity={cl(p * 1.5)}>
      {hi > 0 && <rect x={-150} y={-190} width={300} height={380} rx={20} fill={col} opacity={0.25 * hi} style={{filter: 'blur(24px)'}} />}
      <rect x={-130} y={-170} width={260} height={320} rx={14} fill="rgba(10,12,24,0.8)" stroke={col} strokeWidth={5} />
      <clipPath id={`fr${x}`}><rect x={-120} y={-160} width={240} height={300} rx={10} /></clipPath>
      <g clipPath={`url(#fr${x})`}><Bust t={t} x={0} y={70} s={1.15} color={col} female={female} ph={ph} o={0.85} /></g>
      <rect x={-130} y={150} width={260} height={60} rx={10} fill={col} opacity={0.9} />
      <text x={0} y={192} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill="#10131f" letterSpacing={2}>{label}</text>
    </g>
  );
/** 話の中身を表す線（言葉は出さない「…話している」の吹き出し） */
const TalkBubble: React.FC<{t: number; x: number; y: number; p: number; w?: number; rows?: number; col?: string; tail?: 'l' | 'r'; speed?: number}> = ({t, x, y, p, w = 340, rows = 3, col = 'rgba(243,236,224,0.85)', tail = 'l', speed = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${0.8 + 0.2 * out3(p)})`} opacity={cl(p * 1.5)}>
      <rect x={-w / 2} y={-40 - rows * 22} width={w} height={rows * 44 + 40} rx={34} fill="rgba(26,32,58,0.92)" stroke="rgba(255,245,230,0.6)" strokeWidth={2} />
      <path d={tail === 'l' ? `M${-w / 2 + 40},${rows * 22 - 2} L${-w / 2 + 20},${rows * 22 + 34} L${-w / 2 + 80},${rows * 22 - 2} Z` : `M${w / 2 - 40},${rows * 22 - 2} L${w / 2 - 20},${rows * 22 + 34} L${w / 2 - 80},${rows * 22 - 2} Z`} fill="rgba(26,32,58,0.92)" />
      {Array.from({length: rows}, (_, i) => {
        const ln = (w - 90) * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + Math.floor(t * 1.6 * speed + i))));
        return <rect key={i} x={-w / 2 + 45} y={-22 - rows * 22 + 20 + i * 44} width={ln} height={14} rx={7} fill={col} opacity={0.75} />;
      })}
    </g>
  );
/** 脳の輪郭（ハーバード脳研究の場面だけ）。glow：快感に関わる領域が光る */
const Brain: React.FC<{t: number; x: number; y: number; s?: number; glow: number}> = ({t, x, y, s = 1, glow}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-170,30 C-200,-40 -160,-130 -80,-150 C-40,-190 50,-190 90,-150 C170,-140 210,-60 180,10 C200,70 150,120 90,110 C60,150 -10,150 -40,120 C-110,140 -170,100 -170,30 Z" fill="rgba(30,36,64,0.9)" stroke="rgba(243,236,224,0.6)" strokeWidth={5} />
    {['M-120,-60 Q-80,-100 -30,-80', 'M-20,-140 Q0,-90 40,-110', 'M60,-60 Q110,-90 140,-40', 'M-140,40 Q-90,10 -40,40', 'M10,40 Q60,0 110,40', 'M-60,100 Q-20,70 30,100'].map((d, i) => <path key={i} d={d} fill="none" stroke="rgba(243,236,224,0.35)" strokeWidth={4} strokeLinecap="round" />)}
    <circle cx={10} cy={10} r={44 + 6 * Math.sin(t * 5)} fill={C.goldHi} opacity={0.15 + 0.7 * glow} style={{filter: `blur(${10 + 8 * glow}px)`}} />
    <circle cx={10} cy={10} r={18} fill="#fff1c8" opacity={0.2 + 0.8 * glow} />
    {[0, 1, 2].map((k) => <circle key={k} cx={10} cy={10} r={30 + ((t * 70 + k * 50) % 150)} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={glow * (1 - ((t * 70 + k * 50) % 150) / 150)} />)}
  </g>
);
const Coin: React.FC<{x: number; y: number; o?: number; rot?: number}> = ({x, y, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={34} ry={34} fill="#d9a63a" stroke="#ffe08a" strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={22} ry={22} fill="none" stroke="#a87a1e" strokeWidth={3} />
  </g>
);
/** 書類（研究の数を示す） */
const Doc: React.FC<{x: number; y: number; p: number; hi?: number}> = ({x, y, p, hi = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * out3(p)})`} opacity={cl(p * 2)}>
      <path d="M-46,-60 L26,-60 L46,-40 L46,60 L-46,60 Z" fill="#e9e2d2" stroke={hi ? C.goldHi : 'rgba(255,255,255,0.5)'} strokeWidth={hi ? 4 : 2} />
      <path d="M26,-60 L26,-40 L46,-40" fill="#c9c0ae" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-32} y={-34 + i * 20} width={i === 3 ? 40 : 64} height={7} rx={3} fill="#8a8272" />)}
    </g>
  );
/** トロフィー（武勇伝・過去の手柄） */
const Trophy: React.FC<{t: number; x: number; y: number; s?: number; o?: number; dull?: number}> = ({t, x, y, s = 1, o = 1, dull = 0}) => {
  const g = mix12('#ffd98a', '#7d7a70', dull);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-90} r={140} fill={g} opacity={0.12 * (1 - dull) + 0.04 * Math.sin(t * 3)} style={{filter: 'blur(26px)'}} />
      <path d="M-70,-170 L70,-170 Q66,-80 0,-60 Q-66,-80 -70,-170 Z" fill={g} />
      <path d="M-70,-150 Q-120,-150 -110,-110 Q-100,-80 -56,-84" fill="none" stroke={g} strokeWidth={12} />
      <path d="M70,-150 Q120,-150 110,-110 Q100,-80 56,-84" fill="none" stroke={g} strokeWidth={12} />
      <rect x={-12} y={-62} width={24} height={40} fill={g} />
      <rect x={-56} y={-22} width={112} height={26} rx={4} fill="#5a4320" />
      <path d="M-40,-150 Q-36,-110 -16,-92" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={6} strokeLinecap="round" opacity={1 - dull} />
    </g>
  );
};
/** 包み紙の吹き出し（謙遜・愚痴で包んだ自慢）。tear：破れて中身「自慢」が出る */
const WrapBubble: React.FC<{x: number; y: number; p: number; lines: string[]; wrap: string; size?: number; tear?: number}> = ({x, y, p, lines, wrap, size = 36, tear = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${0.8 + 0.2 * out3(p)})`, opacity: cl(p * 1.6)}}>
      <div style={{position: 'relative', padding: '26px 40px', borderRadius: 26, background: 'repeating-linear-gradient(45deg, #3a3150 0 22px, #463c60 22px 44px)', border: '2px solid rgba(255,245,230,0.6)', boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
        {lines.map((s, i) => <div key={i} style={{fontFamily: SERIFB, fontSize: size, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1.45, letterSpacing: 2}}>{s}</div>)}
        {/* リボン */}
        <div style={{position: 'absolute', left: '50%', top: -6, bottom: -6, width: 16, marginLeft: -8, background: HOT2, opacity: 0.55}} />
        <div style={{position: 'absolute', left: '50%', top: -34, transform: 'translateX(-50%)', fontFamily: SANS, fontWeight: 700, fontSize: 26, color: '#10131f', background: HOT2, padding: '4px 18px', borderRadius: 18, whiteSpace: 'nowrap', letterSpacing: 2}}>{wrap}</div>
        <div style={{position: 'absolute', bottom: -14, left: 44, width: 26, height: 26, background: '#3d3454', borderRight: '2px solid rgba(255,245,230,0.6)', borderBottom: '2px solid rgba(255,245,230,0.6)', transform: 'rotate(45deg)'}} />
        {tear > 0 && (
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `rgba(90,20,24,${tear})`, border: `3px solid ${NG12}`, opacity: tear}}>
            <span style={{fontFamily: SERIF, fontSize: size * 1.5, color: '#ffdede', letterSpacing: 8, transform: `scale(${0.6 + 0.4 * out3(tear)})`}}>中身は<K c={NG12}>自慢</K></span>
          </div>
        )}
      </div>
    </div>
  );
/** 冷えた心の声（彼女の頭の中） */
const IceThought: React.FC<{x: number; y: number; p: number; text: string; size?: number}> = ({x, y, p, text, size = 46}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * out3(p)})`, opacity: cl(p * 1.8), whiteSpace: 'nowrap',
      fontFamily: SERIFB, fontSize: size, color: '#e6f7ff', letterSpacing: 3, padding: '18px 34px', borderRadius: 60, border: `2px dashed ${ICE}`, background: 'rgba(16,40,64,0.78)', boxShadow: `0 0 30px rgba(127,216,255,${0.25 * p})`}}>{text}</div>
  );

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number};

// =====================================================================
export const Body12B: React.FC<Body12BProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const wnd = (a: string, b: string, pre = 0.35, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;

  // ---- 強調テロップ（約3分20秒で8個。台本の言い切りの場面。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '220', a: at('220', 0.42), b: E('220') + 0.35, parts: [['女性が本当に心を動かされるのは', false], ['「人の話」', true]], type: 'title', size: 74},
    {id: '223', a: S('223') - 0.05, b: E('223') + 0.3, parts: [['人は、', false], ['本音を打ち明けた相手', true], ['を好きになる', false]], type: 'serif', size: 86},
    {id: '313', a: S('313') - 0.05, b: E('313') + 0.35, parts: [['自慢話をするほど、', false], ['あなたは小さく見える', true]], type: 'stamp', size: 80},
    {id: '324', a: at('324', 0.5), b: duration - 0.6, parts: [['自分の話を', false], ['聞いてほしい', true], ['のです', false]], type: 'title', size: 92},
  ];
  const SL: SlamT[] = [
    {id: '204', a: S('204') - 0.05, b: E('204') + 0.4, rows: [[['うなずくだけの男は', false]], [['いい人止まり', true]]], size: 112},
    {id: '209', a: S('209') - 0.05, b: E('209') + 0.35, rows: [[['ただ受け止めるだけでは', false]], [['男としての魅力', true], ['は上がらない', false]]], size: 96},
    {id: '302', a: S('302') - 0.1, b: S('303') - 0.15, rows: [[['それが、', false], ['武勇伝', true], ['です', false]]], size: 140, mode: 'zoom'},
    {id: '322', a: S('322') - 0.05, b: E('322') + 0.35, rows: [[['謙遜や愚痴で言い方を変えても', false]], [['中身が自慢なら', false], ['即アウト', true]]], size: 96},
  ];
  const winAll = [...TT.map((x) => ({a: x.a, b: x.b})), ...SL.map((x) => ({a: x.a, b: x.b}))];
  const dim = Math.max(0, ...winAll.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
  ];

  // ---- 揺れと光（地雷を踏む・武勇伝・「完全に逆」・即アウト） ----
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [at('202', 0.62), at('301', 0.72), at('319', 0.55), at('321', 0.3)];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.4 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.75 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 11 * shake, shy = Math.cos(t * 77) * 8 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 8) : 0)));
  const bokeh = useBokeh(1202, 22);

  // ---- 会話の温度：温まる（HOT）と冷める（ICE）の差し色 ----
  const hotK = keyv(t, [[0, 0], [S('211'), 0.35], [S('214'), 0.4], [S('218'), 0.75], [S('219'), 0.2], [S('220'), 0.55], [S('221'), 0.9], [S('222'), 0.45], [S('224'), 0.8], [E('225'), 0.8], [S('c3'), 0], [S('324'), 0.25]], 0.8);
  const iceK = keyv(t, [[0, 0.15], [S('203'), 0.35], [S('208'), 0.15], [S('210'), 0], [S('306'), 0.3], [S('308'), 0.85], [S('313'), 0.5], [S('315'), 0.6], [S('316'), 0.7], [S('323'), 0.4], [S('324'), 0.1]], 0.8);

  // ---- 彼女の気持ちメーター（会話の例のあいだだけ） ----
  const meterV = keyv(t, [
    [0, 0.45], [S('203'), 0.44], [at('203', 0.5), 0.45], [S('205'), 0.44], [at('207', 0.1), 0.52], [at('207', 0.6), 0.42],
    [S('214'), 0.42], [S('215'), 0.5], [S('216'), 0.6], [S('217'), 0.7], [S('218'), 0.8], [at('218', 0.6), 0.88], [S('219'), 0.5], [S('220'), 0.78], [S('221'), 0.92],
    [S('303'), 0.62], [S('304'), 0.5], [S('305'), 0.4], [S('306'), 0.34], [S('309'), 0.26], [S('310'), 0.18], [S('311'), 0.12], [S('312'), 0.06],
    [S('316'), 0.3], [S('317'), 0.22], [S('318'), 0.12], [S('319'), 0.06],
  ], 0.7);
  const meterO = Math.max(fadeWin(t, S('203') - 0.3, E('207') + 0.3, 0.4), fadeWin(t, S('214') - 0.3, E('221') + 0.3, 0.4), fadeWin(t, S('303') - 0.3, E('312') + 0.3, 0.4), fadeWin(t, S('316') - 0.3, E('319') + 0.3, 0.4)) * (1 - dim);

  // ---- 地雷トラッカー（右上）：章カードと強調テロップの間は隠す ----
  const hud2 = ramp(t, E('c2') + 0.3, E('c2') + 0.9) * (1 - ramp(t, E('225') + 0.2, E('225') + 0.7));
  const hud3 = ramp(t, E('c3') + 0.3, E('c3') + 0.9);
  const hudO = Math.max(hud2, hud3) * (1 - dim);
  const hudCur = t < S('c3') ? 1 : 2;

  const g = {
    A1: wnd('201', '201', 0.1, 0.3),
    A2: wnd('202', '202'),
    B1: wnd('203', '204'),
    B2: wnd('205', '207'),
    C1: wnd('208', '209'),
    D1: wnd('210', '211'),
    D2: wnd('212', '213'),
    E1: wnd('214', '217'),
    E2: wnd('218', '218'),
    F1: wnd('219', '220'),
    F2: wnd('221', '221'),
    G1: wnd('222', '223'),
    G2: [S('224') - 0.35, S('c3') + 0.3] as const,
    H1: wnd('301', '301', 0.1, 0.3),
    H2: wnd('302', '302', 0.3, 0.3),
    I1: wnd('303', '306'),
    I2: wnd('307', '307'),
    I3: wnd('308', '312'),
    J1: wnd('313', '314'),
    J2: wnd('315', '315'),
    K1: wnd('316', '318'),
    K2: wnd('319', '319'),
    K3: wnd('320', '320'),
    K4: wnd('321', '322'),
    L1: wnd('323', '323'),
    L2: [S('324') - 0.35, duration + 1] as const,
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 300} warm={0.3 + 0.5 * hotK} />
          {/* 会話の温度：ピンク〜暖色（温まる）と冷たい青（冷める） */}
          <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at ${45 + 12 * Math.sin(t * 0.07)}% 42%, ${HOT}${Math.round(0x30 * hotK).toString(16).padStart(2, '0')} 0%, transparent 72%)`}} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 55% 45%, ${ICE2}${Math.round(0x55 * iceK).toString(16).padStart(2, '0')} 0%, transparent 80%)`}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={mix12(ICE, HOT, cl(0.5 + hotK - iceK))} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          {/* ===== 章カード：第2章 ===== */}
          <ChapterCard t={t} a={0} b={E('c2') + 0.25} no="第2章" num="02" title={['うなずくだけ、共感だけ。', 'それでは「女友達」と変わらない']} size={74} color={ICE} />
          <MineAlarm t={t} a={S('c2')} b={E('c2') + 0.25} />

          {/* ===== 201：連想ゲームで質問を重ね、相づちと共感で受け止める（ここまでの武器） ===== */}
          <Shot t={t} w={g.A1} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('201');
              const items: [string, number][] = [['連想ゲームで質問を重ねる', at('201', 0.05)], ['相づちで受け止める', at('201', 0.45)], ['共感で受け止める', at('201', 0.68)]];
              return (
                <>
                  <Svg>
                    <Bust t={t} x={560} y={700} s={2.1} color={MANC} ph={1} />
                    <Bust t={t} x={1460} y={700} s={2.1} color={HER} female ph={3} />
                    <path d={`M700,540 Q960,${430 + 12 * Math.sin(t * 2)} 1320,540`} stroke={C.goldHi} strokeWidth={5} fill="none" strokeDasharray="14 12" strokeDashoffset={-t * 50} opacity={0.6 * r(a)} />
                  </Svg>
                  <div style={{position: 'absolute', left: 960, top: 130, transform: 'translateX(-50%)', width: 760}}>
                    {items.map(([s, k], i) => {
                      const p = r(k, 0.4);
                      return (
                        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 24, opacity: cl(p * 1.5), transform: `translateX(${(1 - p) * 40}px)`}}>
                          <svg width={54} height={54} viewBox="-27 -27 54 54"><circle r={24} fill="rgba(217,179,106,0.18)" stroke={C.goldHi} strokeWidth={3} /><path d="M-11,0 L-3,9 L12,-10" fill="none" stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" strokeDasharray={40} strokeDashoffset={40 * (1 - r(k + 0.2, 0.3))} /></svg>
                          <span style={{fontFamily: SERIFB, fontSize: 48, color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap'}}>{s}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 202：それで十分だと思った男が踏む、1つ目の地雷 ===== */}
          <Shot t={t} w={g.A2} enter="whipL" exit="zoom" cam={[1.0, 1.1, 0, 0, 0, -30]}>
            {(() => {
              const a = S('202'), hit = at('202', 0.62);
              const walk = 1 - r(hit - 0.3, 0.3);
              const mx = lerp(520, 960, cl((t - a) / (hit - a)));
              const boom = r(hit, 0.3);
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="rgba(10,12,22,0.7)" />
                    <line x1={0} y1={880} x2={W} y2={880} stroke="rgba(217,179,106,0.3)" strokeWidth={2} />
                    <MineIcon x={990} y={892} s={1.1} col={boom > 0 ? NG12 : '#3a3e4c'} glow={boom * (0.6 + 0.4 * Math.sin(t * 9))} />
                    {boom > 0 && <circle cx={990} cy={892} r={60 + 300 * boom} fill="none" stroke={NG12} strokeWidth={6 * (1 - boom) + 1} opacity={1 - boom * 0.7} />}
                    <Fig t={t} x={mx} y={880} s={2.6} color={MANC} walk={walk} ph={1} lean={-0.3 * boom} />
                  </Svg>
                  <Say x={mx + 30} y={170} p={r(a + 0.1, 0.4) * (1 - r(hit, 0.3))} lines={['「これで十分だろう」']} size={44} think />
                  <Label o={boom} x={960} y={200} text={<><K c={NG12}>1つ目</K>の地雷</>} size={96} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 203〜204：カフェ。「うん」「へえ」「そうなんだ」「大変だったね」→ うなずくだけの男は、いい人止まり ===== */}
          <Shot t={t} w={g.B1} enter="zoom" exit="fade" cam={[1.0, 1.05, 30, -10]}>
            {(() => {
              const a = S('203');
              const nod = 0.5 + 0.5 * Math.sin(t * 7);
              const words = ['「うん」', '「へえ」', '「そうなんだ」', '「大変だったね」'];
              return (
                <>
                  <Svg>
                    <rect x={300} y={120} width={560} height={420} rx={10} fill="rgba(255,214,150,0.05)" stroke="rgba(217,179,106,0.25)" strokeWidth={4} />
                    <line x1={580} y1={120} x2={580} y2={540} stroke="rgba(217,179,106,0.25)" strokeWidth={4} />
                    <Lamp t={t} x={1080} y={300} h={460} w={620} />
                    <Bust t={t} x={760} y={690} s={1.9} color={HER} female ph={3} />
                    <Bust t={t} x={1420} y={690} s={1.9} color={MANC} ph={1} bow={0.35 + 0.65 * nod} />
                    <CafeTable x={1090} y={790} s={1.1} t={t} />
                    <TalkBubble t={t} x={640} y={330} p={r(a - 0.3, 0.4)} w={380} rows={3} speed={1.4} />
                  </Svg>
                  {words.map((w, i) => {
                    const k = at('203', i * 0.24);
                    const p = r(k, 0.3);
                    return <Say key={i} x={1430 + (i % 2 ? 150 : -60)} y={130 + i * 0} p={p * (1 - r(at('203', (i + 1) * 0.24), 0.2) * (i < 3 ? 1 : 0))} lines={[w]} size={50} tail={i % 2 ? 'r' : 'l'} />;
                  })}
                  <Say x={1430} y={160} p={r(S('204') - 0.2, 0.3)} lines={['「うん」「うん」']} size={42} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 205〜207：共感だけの会話は、女友達と話しているのと変わらない。楽しくても恋愛感情は生まれない ===== */}
          <Shot t={t} w={g.B2} enter="fade" exit="whipL" cam={[1.02, 1.08, 0, -30]}>
            {(() => {
              const a = S('205'), b = S('206'), c = S('207');
              const morph = r(at('206', 0.35), 1.2);
              const fun = fadeWin(t, c - 0.1, E('207') + 0.4, 0.4);
              const noLove = r(at('207', 0.5), 0.4);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={760} y={720} s={2.1} color={HER} female ph={3} />
                    <Bust t={t} x={1380} y={720} s={2.1} color={MANC} ph={1} o={1 - morph} bow={0.2 * Math.sin(t * 4)} />
                    <Bust t={t} x={1380} y={720} s={2.0} color="#e7c7d6" female ph={1.5} o={morph} />
                    {/* 共感のバッジ */}
                    <g transform={`translate(1380,${470 - 6 * Math.sin(t * 2)})`} opacity={r(a + 0.2) * (1 - morph)}>
                      <circle r={46} fill="rgba(255,179,193,0.2)" stroke={HOT2} strokeWidth={3} />
                      <path d="M0,-4 C-10,-20 -32,-12 -28,4 C-25,16 -8,24 0,32 C8,24 25,16 28,4 C32,-12 10,-20 0,-4 Z" fill={HOT2} transform="translate(0,-8) scale(0.85)" />
                    </g>
                    {/* 楽しい：笑いの粒 */}
                    {Array.from({length: 10}, (_, i) => {
                      const q = (t * 0.45 + i / 10) % 1;
                      return <circle key={i} cx={960 + Math.sin(i * 2.3 + t) * 140} cy={600 - q * 320} r={6 + (i % 3) * 3} fill={C.goldHi} opacity={fun * (1 - q) * 0.8} />;
                    })}
                    {/* 生まれない恋愛感情：空っぽのハート */}
                    <g transform={`translate(1070,${290})`} opacity={noLove * fun}>
                      <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" transform="scale(3.2)" fill="none" stroke="rgba(200,210,230,0.7)" strokeWidth={1.4} strokeDasharray="5 4" />
                    </g>
                  </Svg>
                  <Tag x={1380} y={290} o={r(a + 0.2) * (1 - morph)} text="共感だけ" color={HOT2} size={40} w={360} />
                  <Tag x={1380} y={380} o={morph} text="女友達" color="#e7c7d6" size={54} w={360} />
                  <Label o={morph} x={1070} y={420} text={<K c={C.goldHi}>＝</K>} size={110} />
                  <Label o={fun * (1 - noLove)} x={1070} y={160} text={<K c={C.goldHi}>楽しい</K>} size={64} />
                  <Label o={noLove * fun} x={1070} y={430} text={<span style={{color: 'rgba(200,210,230,0.9)'}}>恋愛感情は<K c={ICE}>生まれない</K></span>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 208〜209：イスラエルとアメリカの研究。受け止めてくれる異性 → 男性は「より魅力的」、女性は感じない ===== */}
          <Shot t={t} w={g.C1} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('208');
              const pL = r(at('208', 0.42), 0.6), pR = r(at('208', 0.68), 0.6);
              const panel = (x: number, p0: number, lead: string, who: string, res: React.ReactNode, good: boolean, glow: number, leftIsHer: boolean) => (
                <g opacity={p0}>
                  <rect x={x - 380} y={240} width={760} height={600} rx={24} fill="rgba(10,14,28,0.72)" stroke={good ? HOT2 : 'rgba(160,190,220,0.5)'} strokeWidth={3} />
                  {/* 優しく受け止める側（聞き手）と、受け止められる側 */}
                  <Bust t={t} x={x - 170} y={600} s={1.25} color={leftIsHer ? HER : MANC} female={leftIsHer} ph={2} />
                  <Bust t={t} x={x + 170} y={600} s={1.25} color={leftIsHer ? MANC : HER} female={!leftIsHer} ph={4} />
                  <path d={`M${x - 90},520 Q${x},${470 + 8 * Math.sin(t * 2)} ${x + 90},520`} stroke={HOT2} strokeWidth={4} fill="none" strokeDasharray="10 10" strokeDashoffset={-t * 30} />
                  {good ? (
                    <g transform={`translate(${x + 170},${420 - 10 * glow}) scale(${1 + 0.1 * glow * Math.sin(t * 6)})`} opacity={glow}>
                      <circle r={70} fill={HOT} opacity={0.3} style={{filter: 'blur(14px)'}} />
                      <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" transform="scale(1.6) translate(0,-14)" fill={HOT} />
                    </g>
                  ) : (
                    <g transform={`translate(${x + 170},420)`} opacity={glow}>
                      <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" transform="scale(1.6) translate(0,-14)" fill="none" stroke="rgba(160,190,220,0.8)" strokeWidth={2} strokeDasharray="5 4" />
                    </g>
                  )}
                  <text x={x} y={300} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.dim} letterSpacing={3}>{lead}</text>
                  <text x={x} y={760} textAnchor="middle" fontFamily={SERIFB} fontSize={40} fill={C.ink} letterSpacing={2}>{who}</text>
                  <foreignObject x={x - 370} y={780} width={740} height={70}><div style={{textAlign: 'center', fontFamily: SERIFB, fontSize: 38, color: good ? HOT2 : '#bcd6ea', whiteSpace: 'nowrap'}}>{res}</div></foreignObject>
                </g>
              );
              return (
                <>
                  <Label o={r(a)} x={960} y={110} text={<>イスラエルとアメリカの研究<span style={{color: C.dim, fontSize: 36}}>　初対面</span></>} size={50} color={C.goldHi} />
                  <Label o={r(at('208', 0.2))} x={960} y={180} text={<>話を<K c={HOT2}>優しく受け止めてくれる</K>異性</>} size={42} />
                  <Svg>
                    {panel(560, r(at('208', 0.3)), '受け止めるのは女性', '男性は', <>相手を「より魅力的」と感じる</>, true, pL, true)}
                    {panel(1360, r(at('208', 0.58)), '受け止めるのは男性', '女性は', <>「より男らしい・魅力的」<K c={ICE}>とは感じない</K></>, false, pR, false)}
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 210〜211：共感に何を足す？ → 大事なカギの1つ「彼女にとって印象深い人の話」 ===== */}
          <Shot t={t} w={g.D1} enter="blur" exit="zoom" cam={[1.0, 1.06, 0, 0, 0, -20]}>
            {(() => {
              const a = S('210'), b = S('211');
              const k1 = r(at('211', 0.2), 1.0);
              const q = 1 - r(at('211', 0.1), 0.4);
              return (
                <>
                  <Svg>
                    <LockHeart t={t} x={1060} y={640} s={1.2} key1={k1} warm={0.2 + 0.4 * k1} />
                  </Svg>
                  <div style={{position: 'absolute', left: 960, top: 120, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 30, opacity: r(a), whiteSpace: 'nowrap'}}>
                    <span style={{fontFamily: SERIFB, fontSize: 64, color: HOT2, padding: '10px 34px', border: `2px solid ${HOT2}`, borderRadius: 14}}>共感</span>
                    <span style={{fontFamily: SERIF, fontSize: 72, color: C.goldHi}}>＋</span>
                    {q > 0.01 ? (
                      <span style={{fontFamily: SERIF, fontSize: 96, color: C.goldHi, opacity: q, display: 'inline-block', transform: `rotate(${Math.sin(t * 3) * 6}deg)`}}>？</span>
                    ) : (
                      <span style={{fontFamily: SERIFB, fontSize: 56, color: '#2a2016', background: C.goldHi, padding: '12px 36px', borderRadius: 14, boxShadow: '0 0 40px rgba(255,217,138,0.5)', opacity: r(at('211', 0.1) + 0.36, 0.4),
                        transform: `scale(${0.85 + 0.15 * out3(r(at('211', 0.1) + 0.36, 0.4))})`, display: 'inline-block'}}>女性にとって印象深い人の話</span>
                    )}
                  </div>
                  <Label o={r(at('211', 0.45), 0.5)} x={1060} y={890} text={<>大事な<K c={C.goldHi}>カギ</K>の1つ</>} size={40} color={C.dim} />
                  
                </>
              );
            })()}
          </Shot>

          {/* ===== 212〜213：嫌いな人、尊敬している人、好きな人 → 思い出した瞬間に場面がよみがえり、感情が動く ===== */}
          <Shot t={t} w={g.D2} enter="zoom" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('212'), b = S('213');
              const sh = r(b, 0.8);
              const fx = (i: number) => lerp(520 + i * 440, 800 + i * 290, sh);
              const fy = lerp(470, 290, sh), fs = lerp(1, 0.78, sh);
              const mem = r(at('213', 0.3), 0.7);
              const emo = r(at('213', 0.62), 0.5);
              return (
                <>
                  <Svg>
                    {[['嫌いな人', '#9fb6d6', 0.05], ['尊敬している人', C.goldHi, 0.28], ['好きな人', HOT2, 0.52]].map(([lb, col, k], i) => (
                      <g key={i} transform={`translate(${fx(i)},${fy}) scale(${fs})`}>
                        <Frame t={t} x={0} y={0} p={r(at('212', k as number), 0.45)} label={lb as string} col={col as string} ph={i * 1.3} female={i === 2 ? false : i === 0} hi={i === 1 ? mem : 0} />
                      </g>
                    ))}
                    {/* 彼女と、よみがえる場面 */}
                    <g opacity={sh}>
                      <Bust t={t} x={560} y={800} s={1.9} color={HER} female ph={3} />
                      {[0, 1, 2].map((k) => {
                        const q = ((t * 0.6 + k / 3) % 1);
                        return <circle key={k} cx={560} cy={700} r={120 + q * 260} fill="none" stroke={mix12(C.goldHi, HOT, (k % 2) * 1)} strokeWidth={4} opacity={emo * (1 - q) * 0.8} />;
                      })}
                    </g>
                    {/* 思い出の場面（オフィスの机と2つの人影） */}
                    <g opacity={mem} transform={`translate(1300,${640}) scale(${0.85 + 0.15 * mem})`}>
                      <ellipse cx={0} cy={0} rx={330} ry={190} fill="rgba(40,36,60,0.85)" stroke={C.goldHi} strokeWidth={3} strokeDasharray="12 10" />
                      {[[-300, 160, 22], [-340, 230, 14]].map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill="rgba(40,36,60,0.85)" stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" />)}
                      <rect x={-200} y={40} width={400} height={20} rx={4} fill="#6a5a48" />
                      <rect x={-150} y={-30} width={110} height={70} rx={6} fill="#26304c" stroke="rgba(255,255,255,0.4)" strokeWidth={2} />
                      <Fig t={t} x={90} y={60} s={0.7} color="#c9b7a0" ph={1} reach={0.4 + 0.3 * Math.sin(t * 2)} />
                      <Fig t={t} x={-60} y={60} s={0.62} color={HER} female ph={2} />
                    </g>
                  </Svg>
                  <Label o={r(at('212', 0.78)) * (1 - sh)} x={960} y={790} text={<K c={C.goldHi}>誰でもかまいません</K>} size={52} />
                  <Label o={mem * (1 - sh * 0)} x={1300} y={880} text={<>場面が<K c={C.goldHi}>よみがえる</K></>} size={46} />
                  <Label o={emo} x={430} y={380} text={<>感情が<K c={HOT}>動く</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 214〜217：職場の先輩の愚痴 → 連想の糸で人の話を広げる ===== */}
          <Shot t={t} w={g.E1} enter="whipL" exit="fade" cam={[1.0, 1.04, 20, 0]}>
            {(() => {
              const a = S('214');
              const items: ChatItem[] = [
                {who: 'her', text: '（職場の先輩の愚痴）', hook: '先輩', at: at('214', 0.12)},
                {who: 'me', text: 'その先輩って、普段どんな人なの？', hook: '先輩', at: S('215')},
                {who: 'me', text: 'ちなみに、職場に味方になってくれる人とかいる？', hook: '味方', at: S('216')},
                {who: 'me', text: 'へえ、その人のどんなところが好きなの？', hook: 'その人', at: S('217')},
              ];
              return (
                <>
                  <Label o={r(a)} x={1020} y={60} text={<>例えば、<K c={C.goldHi}>職場の先輩</K>の愚痴</>} size={46} color={C.ink} />
                  <ChatChain t={t} items={items} x={1030} y={160} w={1160} size={40} gap={26} />
                  <Svg>
                    <Bench x={1030} y={1010} s={0.9} />
                    <Bust t={t} x={760} y={900} s={1.0} color={HER} female ph={3} />
                    <Bust t={t} x={1300} y={900} s={1.0} color={MANC} ph={1} bow={0.2 * Math.sin(t * 2)} />
                  </Svg>
                </>
              );
            })()}
          </Shot>

          {/* ===== 218：場面を思い出しながら、腹を立てたり、目を輝かせたり ===== */}
          <Shot t={t} w={g.E2} enter="fade" exit="whipR" cam={[1.0, 1.07, -20, 10]}>
            {(() => {
              const a = S('218');
              const ang = fadeWin(t, at('218', 0.25), at('218', 0.6), 0.3);
              const shine = r(at('218', 0.58), 0.5);
              return (
                <>
                  <Svg>
                    <Bust t={t} x={1260} y={780} s={2.5} color={HER} female ph={3} />
                    {/* 怒りのとげ */}
                    {Array.from({length: 7}, (_, i) => {
                      const an = -150 + i * 20 + Math.sin(t * 8 + i) * 4;
                      const rr = 210 + 14 * Math.sin(t * 12 + i);
                      const x0 = 1260 + Math.cos((an * Math.PI) / 180) * rr, y0 = 690 + Math.sin((an * Math.PI) / 180) * rr;
                      const x1 = 1260 + Math.cos((an * Math.PI) / 180) * (rr + 70), y1 = 690 + Math.sin((an * Math.PI) / 180) * (rr + 70);
                      return <path key={i} d={`M${x0},${y0} L${(x0 + x1) / 2 + 10},${(y0 + y1) / 2 - 8} L${x1},${y1}`} stroke="#ff6a5a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={ang} />;
                    })}
                    {/* 輝き */}
                    {Array.from({length: 12}, (_, i) => {
                      const q = (t * 0.5 + i / 12) % 1;
                      const an = (i / 12) * Math.PI * 2;
                      const rr = 200 + q * 180;
                      return <path key={i} transform={`translate(${1260 + Math.cos(an) * rr},${690 + Math.sin(an) * rr * 0.7}) scale(${0.6 + 0.6 * Math.sin(q * Math.PI)})`} d="M0,-18 L4,-4 L18,0 L4,4 L0,18 L-4,4 L-18,0 L-4,-4 Z" fill={C.goldHi} opacity={shine * (1 - q)} />;
                    })}
                    {/* 思い出の吹き出し：先輩 → 味方の人 */}
                    <g transform="translate(640,440)" opacity={r(a, 0.5)}>
                      <ellipse cx={0} cy={0} rx={260} ry={190} fill="rgba(40,36,60,0.85)" stroke={mix12('#ff8a7a', C.goldHi, shine)} strokeWidth={4} strokeDasharray="12 10" />
                      {[[230, 160, 26], [300, 230, 16]].map(([cx, cy, rr], i) => <circle key={i} cx={cx + 40} cy={cy} r={rr} fill="rgba(40,36,60,0.85)" stroke={mix12('#ff8a7a', C.goldHi, shine)} strokeWidth={3} strokeDasharray="8 8" />)}
                      <Fig t={t} x={-80} y={120} s={1.0} color="#b8a48e" ph={1} o={1 - 0.6 * shine} reach={0.5 * (1 - shine)} />
                      <Fig t={t} x={90} y={120} s={1.0} color={mix12('#7a7f90', C.goldHi, shine)} ph={2} o={0.3 + 0.7 * shine} />
                      {shine > 0 && <circle cx={90} cy={0} r={90} fill={C.goldHi} opacity={0.18 * shine} style={{filter: 'blur(16px)'}} />}
                    </g>
                  </Svg>
                  <Label o={ang} x={1260} y={170} text={<K c="#ff8a7a">腹を立てたり</K>} size={60} />
                  <Label o={shine} x={1260} y={170} text={<K c={C.goldHi}>目を輝かせたり</K>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 219〜220：天気や趣味の話では動かない／男は事実や物、女性は「人の話」 ===== */}
          <Shot t={t} w={g.F1} enter="whipR" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('219'), b = S('220');
              const sw = r(b, 0.6);
              return (
                <>
                  <Svg>
                    {/* 219：天気・趣味のカード（灰色） */}
                    <g opacity={1 - sw}>
                      {[0, 1].map((i) => {
                        const x = 760 + i * 520, p = r(a + 0.2 + i * 0.4);
                        return (
                          <g key={i} transform={`translate(${x},${520 + (1 - p) * 30})`} opacity={p}>
                            <rect x={-200} y={-200} width={400} height={400} rx={26} fill="rgba(20,24,40,0.8)" stroke="rgba(160,170,190,0.5)" strokeWidth={3} />
                            {i === 0 ? (
                              <g opacity={0.7}>
                                <circle cx={-30} cy={-30} r={60} fill="#a9a48a" />
                                <path d="M-60,60 Q-70,10 -20,10 Q0,-30 50,-10 Q100,-10 90,40 Q100,70 60,70 L-40,70 Q-70,70 -60,60 Z" fill="#8a91a3" />
                              </g>
                            ) : (
                              <g opacity={0.7}>
                                <rect x={-80} y={-50} width={160} height={110} rx={16} fill="#8a91a3" />
                                <circle cx={0} cy={5} r={36} fill="#5a6070" /><circle cx={0} cy={5} r={20} fill="#8a91a3" />
                                <rect x={-50} y={-72} width={50} height={26} rx={6} fill="#8a91a3" />
                              </g>
                            )}
                            <text x={0} y={160} textAnchor="middle" fontFamily={SERIFB} fontSize={52} fill="rgba(220,226,240,0.85)" letterSpacing={4}>{i === 0 ? '天気' : '趣味'}</text>
                          </g>
                        );
                      })}
                      {/* 平らな心電の線 */}
                      <path d={`M300,860 L1620,860`} stroke={ICE} strokeWidth={4} opacity={0.6 * r(a + 0.8)} strokeDasharray={1400} strokeDashoffset={1400 * (1 - r(a + 0.8, 1.2))} />
                    </g>
                    {/* 220：男の頭（事実・物）と、女性の頭（人の話） */}
                    <g opacity={sw}>
                      <Bust t={t} x={640} y={760} s={1.8} color={MANC} ph={1} />
                      <Bust t={t} x={1340} y={760} s={1.8} color={HER} female ph={3} />
                      <g transform="translate(640,420)">
                        <ellipse rx={230} ry={140} fill="rgba(20,24,40,0.85)" stroke="rgba(160,170,190,0.6)" strokeWidth={3} strokeDasharray="10 8" />
                        {/* 歯車・車・時計 */}
                        <g transform={`translate(-110,-10) rotate(${t * 30})`} opacity={0.75}>{Array.from({length: 8}, (_, k) => <rect key={k} x={-8} y={-44} width={16} height={18} fill="#8a91a3" transform={`rotate(${k * 45})`} />)}<circle r={32} fill="#8a91a3" /><circle r={12} fill="#141828" /></g>
                        <g transform="translate(10,10)" opacity={0.75}><rect x={-50} y={-18} width={100} height={30} rx={10} fill="#8a91a3" /><path d="M-30,-18 L-16,-40 L22,-40 L36,-18 Z" fill="#8a91a3" /><circle cx={-28} cy={14} r={12} fill="#5a6070" /><circle cx={28} cy={14} r={12} fill="#5a6070" /></g>
                        <g transform="translate(130,-10)" opacity={0.75}><circle r={36} fill="none" stroke="#8a91a3" strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-22} stroke="#8a91a3" strokeWidth={6} transform={`rotate(${t * 60})`} /><line x1={0} y1={0} x2={16} y2={0} stroke="#8a91a3" strokeWidth={6} /></g>
                      </g>
                      <g transform="translate(1340,420)">
                        <ellipse rx={240} ry={140} fill="rgba(60,30,50,0.85)" stroke={HOT2} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${12 + 6 * Math.sin(t * 3)}px ${HOT})`}} />
                        {[-120, 0, 120].map((dx, k) => <Bust key={k} t={t} x={dx} y={30} s={0.62} color={[C.goldHi, HOT2, '#c9b7a0'][k]} female={k === 1} ph={k * 1.7} />)}
                      </g>
                    </g>
                  </Svg>
                  <Label o={r(a + 0.3) * (1 - sw)} x={1020} y={180} text={<>ここまで感情は<K c={ICE}>動かない</K></>} size={56} />
                  <Label o={sw} x={640} y={210} text={<span style={{color: '#c8cede'}}>男：事実や物の話</span>} size={46} />
                  <Label o={sw} x={1340} y={210} text={<>女性：<K c={HOT2}>人の話</K></>} size={50} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 221：女性が感情を動かしながら話しているとき、その話を受け止めているのは目の前のあなただけ（バーのカウンター） ===== */}
          <Shot t={t} w={g.F2} enter="fade" exit="zoomOut" cam={[1.0, 1.08, 0, -30]}>
            {(() => {
              const a = S('221');
              const flow = r(at('221', 0.3), 1.0);
              const spot = r(at('221', 0.5), 0.6);
              return (
                <>
                  <Svg>
                    <Counter t={t} y={820} />
                    <Bust t={t} x={760} y={720} s={2.0} color={HER} female ph={3} />
                    <Bust t={t} x={1360} y={720} s={2.0} color={MANC} ph={1} />
                    <circle cx={760} cy={620} r={170 + 10 * Math.sin(t * 4)} fill={HOT} opacity={0.22} style={{filter: 'blur(30px)'}} />
                    {/* 感情の光が彼へ流れる */}
                    {Array.from({length: 16}, (_, i) => {
                      const q = (t * 0.6 + i / 16) % 1;
                      const x = lerp(820, 1300, q), y = 560 - Math.sin(q * Math.PI) * 140;
                      return <circle key={i} cx={x} cy={y} r={7 + (i % 3) * 2} fill={i % 2 ? HOT2 : C.goldHi} opacity={flow * Math.min(1, q * 5, (1 - q) * 5)} />;
                    })}
                    <path d="M1260,0 L1460,0 L1600,820 L1120,820 Z" fill="#ffe7c4" opacity={0.12 * spot} style={{filter: 'blur(14px)'}} />
                    <circle cx={1360} cy={620} r={170} fill={C.goldHi} opacity={0.18 * spot} style={{filter: 'blur(26px)'}} />
                    <Glass1 x={980} y={818} />
                    <Glass1 x={1140} y={818} />
                    {/* 話している女性の吹き出し（言葉は出さない） */}
                    <TalkBubble t={t} x={600} y={400} p={r(a + 0.3)} w={300} rows={3} col="rgba(255,179,193,0.85)" speed={1.6} />
                    {/* 受け止める男の胸に光がたまる */}
                    <circle cx={1360} cy={640} r={40 + 50 * spot + 6 * Math.sin(t * 5)} fill={HOT2} opacity={0.35 * spot} style={{filter: 'blur(14px)'}} />
                  </Svg>
                  <Label o={r(a + 0.2)} x={760} y={200} text={<>感情を<K c={HOT}>動かしながら</K>話す</>} size={50} />
                  <Label o={spot} x={1360} y={200} text={<>受け止めるのは<K c={C.goldHi}>あなただけ</K></>} size={54} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 222〜223：ニューヨーク州立大学の実験。雑談の2人より、45分間の深い打ち明け話の2人 ===== */}
          <Shot t={t} w={g.G1} enter="whipL" exit="fade" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const a = S('222');
              const pL = r(at('222', 0.15)), pR = r(at('222', 0.42));
              const cnt = at('222', 0.45), cntEnd = cnt + 2.6;
              const close = out3(cl((t - at('222', 0.62)) / 2.0));
              const clk = cl((t - cnt) / 2.6);
              return (
                <>
                  <Label o={r(a)} x={960} y={110} text="ニューヨーク州立大学の実験" size={50} color={C.goldHi} />
                  <Svg>
                    {/* 左：当たり障りのない雑談の2人（距離はそのまま） */}
                    <g opacity={pL}>
                      <rect x={200} y={210} width={700} height={660} rx={24} fill="rgba(10,14,28,0.7)" stroke="rgba(160,190,220,0.45)" strokeWidth={3} />
                      <Fig t={t} x={410} y={800} s={1.4} color={MANC} ph={1} />
                      <Fig t={t} x={690} y={800} s={1.4} color={HER} female ph={3} dir={-1} />
                      <line x1={440} x2={660} y1={830} y2={830} stroke="rgba(160,190,220,0.6)" strokeWidth={3} />
                      <path d="M440,820 L440,840 M660,820 L660,840" stroke="rgba(160,190,220,0.6)" strokeWidth={3} />
                      <TalkBubble t={t} x={550} y={400} p={pL} w={260} rows={2} col="rgba(200,206,222,0.6)" />
                    </g>
                    {/* 右：45分間かけた深い打ち明け話の2人（距離が一気に縮まる） */}
                    <g opacity={pR}>
                      <rect x={1020} y={210} width={700} height={660} rx={24} fill="rgba(30,14,28,0.7)" stroke={HOT2} strokeWidth={3} />
                      <Fig t={t} x={lerp(1230, 1320, close)} y={800} s={1.4} color={MANC} ph={1} lean={0.2 * close} />
                      <Fig t={t} x={lerp(1510, 1420, close)} y={800} s={1.4} color={HER} female ph={3} dir={-1} lean={0.2 * close} />
                      <circle cx={1370} cy={600} r={60 + 60 * close} fill={HOT} opacity={0.25 * close} style={{filter: 'blur(20px)'}} />
                      <path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" transform={`translate(1370,${540 - 8 * Math.sin(t * 3)}) scale(${1.1 * close})`} fill={HOT} opacity={close} />
                      {/* 時計の輪 */}
                      <circle cx={1370} cy={390} r={100} fill="none" stroke="rgba(255,179,193,0.25)" strokeWidth={12} />
                      <circle cx={1370} cy={390} r={100} fill="none" stroke={HOT2} strokeWidth={12} strokeDasharray={2 * Math.PI * 100} strokeDashoffset={2 * Math.PI * 100 * (1 - clk * 0.75)} transform="rotate(-90,1370,390)" strokeLinecap="round" />
                    </g>
                  </Svg>
                  <Label o={pL} x={550} y={226} text={<span style={{color: '#c8cede'}}>当たり障りのない雑談</span>} size={40} />
                  <Label o={pL} x={550} y={812} text={<span style={{color: C.dim}}>2人</span>} size={34} />
                  <Label o={pR} x={1370} y={226} text={<K c={HOT2}>深い打ち明け話</K>} size={42} />
                  <div style={{position: 'absolute', left: 1370, top: 342, transform: 'translateX(-50%)', opacity: r(cnt - 0.2), whiteSpace: 'nowrap'}}>
                    <CountUp t={t} a={cnt} to={45} unit="分間" size={66} dur={2.2} color={C.goldHi} />
                  </div>
                  <Label o={pR} x={1370} y={812} text={<span style={{color: C.dim}}>2人</span>} size={34} />
                  <Label o={r(at('222', 0.8))} x={1370} y={892} text={<K c={HOT2}>距離が一気に縮まる</K>} size={40} />
                  {cntEnd > 0 && null}
                </>
              );
            })()}
          </Shot>

          {/* ===== 224〜225：打ち明けてもらう → 錠前が開く。「ただのいい人」から「この人には本音を話せる男」へ ===== */}
          <Shot t={t} w={g.G2} enter="iris" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -15]}>
            {(() => {
              const a = S('224'), b = S('225');
              const op = r(at('224', 0.45), 0.9);
              const change = r(at('225', 0.45), 0.6);
              return (
                <>
                  <Svg>
                    <StreetLamp t={t} x={1620} y={900} />
                    <LockHeart t={t} x={960} y={570} s={0.9} key1={1} open={op} warm={0.4 + 0.6 * op} />
                    <Bench x={960} y={1000} s={0.95} />
                    <g transform={`rotate(${4 * change},700,900)`}><Bust t={t} x={700} y={880} s={1.25} color={HER} female ph={3} /></g>
                    <Bust t={t} x={1220} y={880} s={1.25} color={MANC} ph={1} />
                    {op > 0 && Array.from({length: 10}, (_, i) => {
                      const q = (t * 0.4 + i / 10) % 1;
                      return <circle key={i} cx={960 + Math.sin(i * 1.9) * 160 * q} cy={420 - q * 300} r={6} fill={i % 2 ? HOT2 : C.goldHi} opacity={op * (1 - q)} />;
                    })}
                  </Svg>
                  <Label o={r(a + 0.2) * (1 - r(b - 0.3))} x={960} y={120} text={<>印象深い人の話 ＝ <K c={HOT2}>打ち明けてもらうこと</K></>} size={50} />
                  <div style={{position: 'absolute', left: 1330, top: 680, transform: 'translateX(-50%)', opacity: r(b), textAlign: 'center', whiteSpace: 'nowrap'}}>
                    <div style={{position: 'relative', display: 'inline-block', fontFamily: SERIFB, fontSize: 42, color: `rgba(200,206,222,${1 - 0.5 * change})`, letterSpacing: 3}}>
                      ただのいい人
                      <span style={{position: 'absolute', left: -6, top: '52%', height: 5, width: `${change * 106}%`, background: C.crimsonHi}} />
                    </div>
                  </div>
                  <div style={{position: 'absolute', left: 960, top: 110, transform: `translateX(-50%) scale(${0.85 + 0.15 * out3(change)})`, opacity: change, whiteSpace: 'nowrap',
                    fontFamily: SERIFB, fontSize: 58, color: '#2a2016', background: C.goldHi, padding: '12px 42px', borderRadius: 14, boxShadow: '0 0 50px rgba(255,217,138,0.55)'}}>
                    この人には本音を話せる男
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 章カード：第3章 ===== */}
          <ChapterCard t={t} a={S('c3') - 0.4} b={E('c3') + 0.25} no="第3章" num="03" title={['武勇伝。', '「この人、自信ないのかな」と思われている']} size={70} color={NG12} />
          <MineAlarm t={t} a={S('c3')} b={E('c3') + 0.25} />

          {/* ===== 301：連想ゲームで会話が続くようになった男が、次に踏む2つ目の地雷 ===== */}
          <Shot t={t} w={g.H1} enter="blur" exit="zoom" cam={[1.0, 1.08, 0, 0, 0, -20]}>
            {(() => {
              const a = S('301'), hit = at('301', 0.72);
              const mx = lerp(360, 1300, cl((t - a) / (hit - a)));
              const walk = 1 - r(hit - 0.2, 0.3);
              const boom = r(hit, 0.3);
              const stones = [440, 640, 840, 1040, 1240];
              return (
                <>
                  <Svg>
                    <rect x={0} y={880} width={W} height={200} fill="rgba(10,12,22,0.7)" />
                    {stones.map((sx, i) => (
                      <g key={i} opacity={r(a + i * 0.25)}>
                        <ellipse cx={sx} cy={884} rx={80} ry={16} fill="rgba(217,179,106,0.25)" stroke={C.goldHi} strokeWidth={3} />
                        {i > 0 && <path d={`M${stones[i - 1] + 50},878 Q${sx - 100},850 ${sx - 50},878`} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={0.7} />}
                      </g>
                    ))}
                    <MineIcon x={1340} y={890} s={1.1} col={boom > 0 ? NG12 : '#3a3e4c'} glow={boom * (0.6 + 0.4 * Math.sin(t * 9))} />
                    {boom > 0 && <circle cx={1340} cy={890} r={60 + 300 * boom} fill="none" stroke={NG12} strokeWidth={6 * (1 - boom) + 1} opacity={1 - boom * 0.7} />}
                    <Fig t={t} x={mx} y={880} s={2.4} color={MANC} walk={walk} ph={1} lean={-0.3 * boom} />
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - boom)} x={820} y={220} text={<>会話が<K c={C.goldHi}>続くようになった</K>男</>} size={56} />
                  <Label o={boom} x={960} y={200} text={<><K c={NG12}>2つ目</K>の地雷</>} size={96} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 302：それが、武勇伝です（背景はトロフィー） ===== */}
          <Shot t={t} w={g.H2} enter="punch" exit="fade" cam={[1.05, 1.12]}>
            <Svg>
              <Trophy t={t} x={960} y={760} s={2.4} />
            </Svg>
          </Shot>

          {/* ===== 303〜306：バーのカウンター。武勇伝が続くほど男はふくらみ、彼女は冷える ===== */}
          <Shot t={t} w={g.I1} enter="fade" exit="whipL" cam={[1.0, 1.06, 20, -20]}>
            {(() => {
              const puff = keyv(t, [[S('303'), 0], [S('304'), 0.1], [S('305'), 0.2], [S('306'), 0.32]], 0.8);
              const joy = r(S('306'), 0.6);
              const boasts: [string[], string][] = [
                [['「昔、1人ででかい契約を', '取ってきてさ」'], '303'],
                [['「若い頃は、徹夜明けでも', 'そのまま現場に出てたよ」'], '304'],
                [['「部下を何人も育ててきたから、', '人を見る目はあるんだよね」'], '305'],
              ];
              return (
                <>
                  <Svg>
                    <Counter t={t} y={830} />
                    <circle cx={760} cy={600} r={200 + 80 * joy} fill={C.goldHi} opacity={0.08 + 0.2 * joy} style={{filter: 'blur(30px)'}} />
                    <Bust t={t} x={760} y={730} s={2.0 * (1 + puff)} color={mix12(MANC, '#ffe0a0', joy)} ph={1} bow={-0.2 * puff} />
                    <Bust t={t} x={1450} y={730} s={1.9} color={mix12(HER, '#a9c4dc', cl(puff * 2.5))} female ph={3} bow={0.25 * puff * 3} />
                    <Glass1 x={1240} y={828} />
                    {joy > 0 && Array.from({length: 12}, (_, i) => {
                      const q = (t * 0.5 + i / 12) % 1;
                      const an = (i / 12) * Math.PI * 2;
                      return <path key={i} transform={`translate(${760 + Math.cos(an) * (220 + q * 120)},${560 + Math.sin(an) * (160 + q * 80)}) scale(${0.5 + 0.5 * Math.sin(q * Math.PI)})`} d="M0,-18 L4,-4 L18,0 L4,4 L0,18 L-4,4 L-18,0 L-4,-4 Z" fill={C.goldHi} opacity={joy * (1 - q)} />;
                    })}
                  </Svg>
                  {boasts.map(([ls, id], i) => {
                    const p = r(S(id) - 0.1, 0.35);
                    const next = i < 2 ? r(S(boasts[i + 1][1]) - 0.1, 0.3) : r(S('306') - 0.1, 0.3);
                    return <Say key={i} x={820} y={140} p={p * (1 - next)} lines={ls} size={44} tail="l" />;
                  })}
                  <Label o={joy} x={820} y={160} text={<>本人は<K c={C.goldHi}>最高に気持ちいい</K></>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 307：ハーバード大学の脳研究。自分のことを話すだけで、お金を手放してでも選びたくなる快感 ===== */}
          <Shot t={t} w={g.I2} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('307');
              const gl = r(at('307', 0.25), 0.8);
              const coin = r(at('307', 0.5), 1.4);
              return (
                <>
                  <Label o={r(a)} x={960} y={110} text="ハーバード大学の脳研究" size={50} color={C.goldHi} />
                  <Svg>
                    <Brain t={t} x={620} y={540} s={1.45} glow={gl} />
                    {/* 選ぶ：お金 か 自分の話 */}
                    <g transform="translate(1340,540)">
                      <rect x={-300} y={-260} width={600} height={180} rx={22} fill="rgba(60,44,20,0.7)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 ${10 + 20 * gl}px rgba(255,217,138,0.6))`}} />
                      <rect x={-300} y={60} width={600} height={180} rx={22} fill="rgba(20,24,40,0.7)" stroke="rgba(160,170,190,0.5)" strokeWidth={3} />
                      {[0, 1, 2, 3, 4].map((k) => {
                        const ph = cl(coin * 1.6 - k * 0.15);
                        return <Coin key={k} x={-160 + k * 80 + ph * 40} y={150 + ph * 220} o={1 - ph} rot={ph * 160} />;
                      })}
                    </g>
                  </Svg>
                  <Label o={r(at('307', 0.15))} x={1340} y={312} text={<K c={C.goldHi}>自分のことを話す</K>} size={52} />
                  <Label o={r(at('307', 0.4))} x={1340} y={640} text={<span style={{color: '#c8cede'}}>お金</span>} size={40} />
                  <Label o={coin} x={1340} y={890} text={<>お金を<K c={C.key}>手放してでも</K></>} size={44} />
                  <Label o={gl} x={620} y={850} text={<>強い<K c={C.goldHi}>快感</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 308〜312：彼女の頭の中（冷たい青の本音） ===== */}
          <Shot t={t} w={g.I3} enter="zoom" exit="zoomOut" cam={[1.0, 1.06, -20, 0]}>
            {(() => {
              const a = S('308');
              const th: [string, string, number, number][] = [['興味ない。', '309', 1060, 300], ['この人、自信ないのかな。', '310', 1300, 450], ['イキってて、ダサいな。', '311', 1080, 600], ['そんなことより、私の話を聞いて。', '312', 1260, 750]];
              return (
                <>
                  <Svg>
                    {/* 大きな彼女の頭の影 */}
                    <g transform={`translate(1220,${600 + 4 * Math.sin(t * 1.4)})`}>
                      <path d="M-420,480 Q-420,240 -200,200 L200,200 Q420,240 420,480 Z" fill="rgba(60,90,120,0.35)" />
                      <circle cx={0} cy={-80} r={330} fill="rgba(40,70,100,0.35)" stroke={ICE} strokeWidth={3} opacity={0.9} />
                      <path d="M-340,-90 Q-330,-440 10,-420 Q350,-410 340,-80 Q340,100 280,180 L250,0 Q0,-200 -230,0 L-280,190 Q-350,80 -340,-90 Z" fill="rgba(40,70,100,0.25)" />
                    </g>
                    {/* 霜 */}
                    {Array.from({length: 14}, (_, i) => {
                      const x = 900 + ((i * 97) % 640), y = 240 + ((i * 53) % 520);
                      return <path key={i} transform={`translate(${x},${y}) rotate(${i * 25 + t * 10})`} d="M-10,0 L10,0 M0,-10 L0,10 M-7,-7 L7,7 M-7,7 L7,-7" stroke="#e8f8ff" strokeWidth={2} opacity={0.35 * r(S('310'))} />;
                    })}
                    <Bust t={t} x={460} y={800} s={1.3} color={MANC} ph={1} />
                    <TalkBubble t={t} x={500} y={540} p={r(a - 0.2)} w={300} rows={3} col="rgba(255,217,138,0.7)" speed={2} />
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(S('309') + 0.2))} x={1220} y={200} text={<>女性の<K c={ICE}>頭の中</K>は</>} size={60} />
                  {th.map(([s, id, x, y]) => <IceThought key={id} x={x} y={y} p={r(S(id) - 0.05, 0.3)} text={s} size={id === '312' ? 44 : 50} />)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 313〜314：自慢話をするほど小さく見える（話すたびに男と影が縮む）／過去の手柄にすがる男を一瞬で見抜く ===== */}
          <Shot t={t} w={g.J1} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('313'), b = S('314');
              const shrink = r(a + 0.4, 1.4);
              const cling = r(b, 0.5);
              const scan = cl((t - at('314', 0.62)) / 0.6);
              return (
                <>
                  <Svg>
                    {/* 313：自慢の吹き出しが増えるほど、男も壁の影も縮む */}
                    <g opacity={1 - cling}>
                      <rect x={300} y={140} width={1320} height={740} fill="rgba(30,34,52,0.6)" />
                      <Fig t={t} x={960} y={880} s={lerp(3.2, 1.0, shrink)} color="rgba(0,0,0,0.55)" ph={1} />
                      <Fig t={t} x={960} y={900} s={lerp(2.2, 0.8, shrink)} color={MANC} ph={1} />
                      {[0, 1, 2].map((k) => (
                        <TalkBubble key={k} t={t} x={[700, 1220, 960][k]} y={[330, 360, 230][k]} p={r(a + 0.2 + k * 0.45, 0.3)} w={lerp(300, 240, shrink)} rows={2} col="rgba(255,217,138,0.7)" tail={k === 0 ? 'r' : 'l'} speed={2} />
                      ))}
                    </g>
                    {/* 314：過去の手柄（トロフィー）にすがる。今の自分は薄い */}
                    <g opacity={cling}>
                      <Trophy t={t} x={840} y={820} s={1.4} dull={0.3} />
                      <Fig t={t} x={680} y={900} s={2.2} color={MANC} ph={1} reach={0.9} lean={0.3} />
                      <Fig t={t} x={440} y={900} s={2.2} color="rgba(207,216,234,0.25)" ph={2} />
                      <Fig t={t} x={1460} y={900} s={2.3} color={HER} female ph={3} dir={-1} />
                      {/* 見抜く視線 */}
                      {scan > 0 && <path d={`M1430,500 L${lerp(1300, 600, scan)},${560} L${lerp(1300, 600, scan)},${880} Z`} fill={ICE} opacity={0.18 * (1 - Math.max(0, scan - 0.8) * 3)} />}
                      {scan > 0 && <line x1={lerp(1300, 600, scan)} y1={500} x2={lerp(1300, 600, scan)} y2={900} stroke={ICE} strokeWidth={4} opacity={1 - scan * 0.6} style={{filter: `drop-shadow(0 0 10px ${ICE})`}} />}
                    </g>
                  </Svg>
                  <Label o={cling} x={840} y={330} text={<span style={{color: C.goldHi}}>過去の手柄</span>} size={44} />
                  <Label o={cling} x={440} y={410} text={<span style={{color: C.dim}}>今の自分</span>} size={36} />
                  <Label o={r(at('314', 0.6))} x={1460} y={260} text={<>女性は<K c={ICE}>一瞬で見抜く</K></>} size={50} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 315：英米の研究。話す人は「一緒に喜んでくれるはず」、実際の聞き手は想像以上にイラッ ===== */}
          <Shot t={t} w={g.J2} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('315');
              const pL = r(at('315', 0.2)), pR = r(at('315', 0.55));
              const irk = r(at('315', 0.65), 0.5);
              return (
                <>
                  <Label o={r(a)} x={960} y={110} text="英米の研究" size={50} color={C.goldHi} />
                  <Svg>
                    <g opacity={pL}>
                      <rect x={200} y={210} width={700} height={640} rx={24} fill="rgba(40,30,18,0.7)" stroke={C.goldHi} strokeWidth={3} />
                      <Bust t={t} x={550} y={730} s={1.6} color={MANC} ph={1} />
                      {[0, 1, 2].map((k) => <path key={k} d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 C8,28 27,18 30,4 C34,-14 10,-22 0,-6 Z" transform={`translate(${470 + k * 80},${460 - 10 * Math.sin(t * 3 + k)}) scale(0.9)`} fill={HOT2} opacity={0.8} />)}
                    </g>
                    <g opacity={pR}>
                      <rect x={1020} y={210} width={700} height={640} rx={24} fill="rgba(14,26,40,0.75)" stroke={ICE} strokeWidth={3} />
                      <Bust t={t} x={1370} y={730} s={1.6} color={HER} female ph={3} />
                      {Array.from({length: 6}, (_, i) => {
                        const an = -160 + i * 28;
                        const rr = 170 + 12 * Math.sin(t * 14 + i);
                        const x0 = 1370 + Math.cos((an * Math.PI) / 180) * rr, y0 = 640 + Math.sin((an * Math.PI) / 180) * rr;
                        const x1 = 1370 + Math.cos((an * Math.PI) / 180) * (rr + 60), y1 = 640 + Math.sin((an * Math.PI) / 180) * (rr + 60);
                        return <path key={i} d={`M${x0},${y0} L${(x0 + x1) / 2 + 8},${(y0 + y1) / 2 - 6} L${x1},${y1}`} stroke="#ff6a5a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={irk} />;
                      })}
                    </g>
                  </Svg>
                  <Label o={pL} x={550} y={240} text={<span style={{color: C.dim}}>自分の手柄を話す人の期待</span>} size={34} />
                  <Say x={550} y={290} p={pL} lines={['「一緒に喜んで', 'くれるはず」']} size={40} think gold />
                  <Label o={pR} x={1370} y={240} text={<span style={{color: C.dim}}>実際の聞き手</span>} size={34} />
                  <Label o={irk} x={1370} y={300} text={<>想像以上に<K c="#ff8a7a">イラッ</K></>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 316〜318：散歩道。謙遜や愚痴で包んだ自慢（包み紙の吹き出し） ===== */}
          <Shot t={t} w={g.K1} enter="fade" exit="whipL" cam={[1.0, 1.04, 0, -20]}>
            {(() => {
              const a = S('316');
              const scroll = (t - a) * 90;
              return (
                <>
                  <Svg>
                    <rect x={-100} y={900} width={2200} height={200} fill="rgba(10,12,22,0.7)" />
                    {[0, 1, 2, 3].map((i) => {
                      const x = ((i * 640 - scroll) % 2560 + 2560) % 2560 - 320;
                      return <StreetLamp key={i} t={t + i} x={x} y={900} />;
                    })}
                    {Array.from({length: 24}, (_, i) => {
                      const x = ((i * 110 - scroll * 1.6) % 2640 + 2640) % 2640 - 360;
                      return <rect key={i} x={x} y={918} width={60} height={6} rx={3} fill="rgba(217,179,106,0.25)" />;
                    })}
                    <Fig t={t} x={880} y={900} s={2.3} color={MANC} walk={0.8} ph={1} />
                    <Fig t={t} x={1180} y={900} s={2.2} color={HER} female walk={0.8} ph={2.4} />
                  </Svg>
                  <Label o={r(a) * (1 - r(S('317') - 0.2))} x={960} y={190} text={<>さらにタチが悪いのが<br /><K c={HOT2}>謙遜や愚痴で包んだ自慢</K></>} size={56} />
                  <WrapBubble x={760} y={170} p={r(S('317') - 0.1, 0.35) * (1 - r(S('318') - 0.2, 0.3))} lines={['「いやあ、役職が上がると、', '休みなんて全然取れなくてさ」']} wrap="愚痴で包む" size={44} />
                  <WrapBubble x={760} y={170} p={r(S('318') - 0.1, 0.35)} lines={['「俺なんて大したことないよ。', 'たまたま会社が大きくなっただけで」']} wrap="謙遜で包む" size={44} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 319：これなら嫌味にならない → 完全に逆 ===== */}
          <Shot t={t} w={g.K2} enter="whipL" exit="punch" cam={[1.0, 1.08]}>
            {(() => {
              const a = S('319'), flip = r(at('319', 0.5), 0.35);
              const rot = flip * 180;
              const back = rot > 90;
              return (
                <>
                  <Svg>
                    <Fig t={t} x={520} y={900} s={2.2} color={MANC} ph={1} />
                  </Svg>
                  <div style={{position: 'absolute', left: 1060, top: 300, transform: `translateX(-50%) perspective(1600px) rotateX(${back ? rot - 180 : rot}deg)`, whiteSpace: 'nowrap', opacity: r(a)}}>
                    {!back ? (
                      <div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: SERIFB, fontSize: 64, color: C.ink, padding: '30px 60px', borderRadius: 60, border: `3px dashed ${C.goldHi}`, background: 'rgba(40,34,20,0.7)'}}>
                        <svg width={70} height={70} viewBox="-35 -35 70 70"><circle r={32} fill="none" stroke={C.goldHi} strokeWidth={5} /><path d="M-15,0 L-4,12 L17,-13" fill="none" stroke={C.goldHi} strokeWidth={7} strokeLinecap="round" /></svg>
                        これなら嫌味にならない
                      </div>
                    ) : (
                      <div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: SERIF, fontSize: 104, color: '#fff', padding: '30px 70px', borderRadius: 20, border: `6px solid ${NG12}`, background: 'rgba(80,16,20,0.75)', boxShadow: `0 0 50px ${NG12}88`}}>
                        <svg width={90} height={90} viewBox="-45 -45 90 90"><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke={NG12} strokeWidth={12} strokeLinecap="round" /></svg>
                        完全に<K c={NG12}>逆</K>
                      </div>
                    )}
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 320：アメリカで行われた9つの研究。包んだ自慢は、素直な自慢よりも、ただの愚痴よりも嫌われる ===== */}
          <Shot t={t} w={g.K3} enter="fade" exit="fade" cam={[1.0, 1.04, 0, 0, 0, -10]}>
            {(() => {
              const a = S('320');
              const cnt = a + 0.4;
              const rank = r(at('320', 0.45), 0.7);
              return (
                <>
                  <Label o={r(a)} x={960} y={100} text="アメリカで行われた研究" size={46} color={C.goldHi} />
                  <Svg>
                    {Array.from({length: 9}, (_, i) => {
                      const col = i % 3, row = Math.floor(i / 3);
                      const x0 = 560 + col * 190, y0 = 360 + row * 170;
                      const x1 = 330 + col * 100, y1 = 330 + row * 120;
                      const k = rank;
                      return (
                        <g key={i} transform={`translate(${lerp(x0, x1, k)},${lerp(y0, y1, k)}) scale(${lerp(1.1, 0.7, k)})`}>
                          <Doc x={0} y={0} p={r(cnt + i * (1.6 / 9), 0.3)} hi={1} />
                        </g>
                      );
                    })}
                    {/* 嫌われる順：包んだ自慢がいちばん上 */}
                    <g opacity={rank}>
                      <line x1={960} y1={250} x2={960} y2={830} stroke="rgba(243,236,224,0.35)" strokeWidth={3} />
                      <path d="M950,262 L960,240 L970,262 Z" fill="rgba(243,236,224,0.5)" />
                    </g>
                  </Svg>
                  <div style={{position: 'absolute', left: 1330, top: 380, transform: `translateX(-50%) scale(${0.9 + 0.1 * rank})`, opacity: r(cnt - 0.1) * (1 - rank), whiteSpace: 'nowrap'}}>
                    <CountUp t={t} a={cnt} to={9} unit="つ" size={170} dur={1.6} />
                  </div>
                  <Label o={rank} x={960} y={190} text={<span style={{color: C.dim, fontSize: 30}}>嫌われる</span>} size={30} />
                  <div style={{position: 'absolute', left: 1280, top: 250, transform: 'translateX(-50%)', opacity: rank, textAlign: 'center', whiteSpace: 'nowrap'}}>
                    <div style={{fontFamily: SERIFB, fontSize: 52, color: '#fff', padding: '18px 44px', borderRadius: 16, border: `4px solid ${NG12}`, background: 'rgba(80,16,20,0.7)', boxShadow: `0 0 34px ${NG12}66`, transform: `translateY(${(1 - r(at('320', 0.62))) * 40}px)`}}>
                      謙遜や愚痴で包んだ自慢
                    </div>
                    <div style={{fontFamily: SERIF, fontSize: 40, color: NG12, margin: '20px 0', opacity: r(at('320', 0.7))}}>▲ より嫌われる</div>
                    <div style={{display: 'flex', gap: 30, justifyContent: 'center', opacity: r(at('320', 0.55))}}>
                      {['素直な自慢', 'ただの愚痴'].map((s) => <div key={s} style={{fontFamily: SERIFB, fontSize: 42, color: '#c8cede', padding: '14px 34px', borderRadius: 14, border: '2px solid rgba(160,170,190,0.6)', background: 'rgba(20,24,40,0.7)'}}>{s}</div>)}
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 321〜322：包みが破れる → 「自慢したい本心を隠している」と一発で見抜かれる／322 は札が「謙遜」「愚痴」と入れ替わっても中身は自慢のまま ===== */}
          <Shot t={t} w={g.K4} enter="zoom" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = S('321');
              const tear = r(at('321', 0.3), 0.5);
              // 322：言い方（札）を変えても、中身は自慢のまま
              const swap = t >= S('322') - 0.1 ? (Math.floor((t - S('322') + 0.1) / 0.55) % 2 === 0 ? '愚痴で言っても' : '謙遜で言っても') : '謙遜で包む';
              return (
                <>
                  <Svg>
                    {/* 破れて飛ぶ包み紙の切れはし */}
                    {tear > 0 && Array.from({length: 10}, (_, i) => {
                      const an = (i / 10) * Math.PI * 2;
                      const d = 120 + 360 * tear;
                      return <rect key={i} x={-30} y={-20} width={60} height={40} fill={i % 2 ? '#463c60' : HOT2} opacity={(1 - tear * 0.7) * 0.9} transform={`translate(${960 + Math.cos(an) * d},${470 + Math.sin(an) * d * 0.6}) rotate(${i * 40 + tear * 200})`} />;
                    })}
                    <Fig t={t} x={1500} y={900} s={2.1} color={HER} female ph={3} dir={-1} />
                    {/* 虫めがね（見抜く） */}
                    <g transform={`translate(${lerp(1500, 1180, r(a, 0.6))},${lerp(700, 560, r(a, 0.6))})`} opacity={r(a)}>
                      <circle r={70} fill="rgba(127,216,255,0.12)" stroke={ICE} strokeWidth={10} />
                      <line x1={50} y1={50} x2={120} y2={120} stroke={ICE} strokeWidth={16} strokeLinecap="round" />
                    </g>
                  </Svg>
                  <WrapBubble x={860} y={330} p={1} lines={['「俺なんて大したことないよ。', 'たまたま会社が大きくなっただけで」']} wrap={swap} size={44} tear={tear} />
                  <Label o={r(at('321', 0.55))} x={860} y={180} text={<>「自慢したい本心を隠している」</>} size={52} color={C.ink} />
                  <Label o={r(at('321', 0.75))} x={860} y={640} text={<>一発で<K c={ICE}>見抜かれる</K></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 323：あなたが武勇伝を語っている間、女性は自分の話をするチャンスを奪われている（時計の女性の色が金色に食われる） ===== */}
          <Shot t={t} w={g.L1} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -15]}>
            {(() => {
              const a = S('323');
              const k = r(a + 0.3, 2.4);
              const R = 230, cx = 1060, cy = 520;
              const ang = k * 300;
              const p0 = [cx, cy - R], rad = ((ang - 90) * Math.PI) / 180;
              const p1 = [cx + Math.cos(rad) * R, cy + Math.sin(rad) * R];
              return (
                <>
                  <Svg>
                    <circle cx={cx} cy={cy} r={R + 20} fill="rgba(10,14,28,0.7)" stroke="rgba(243,236,224,0.4)" strokeWidth={4} />
                    <circle cx={cx} cy={cy} r={R} fill={HOT} opacity={0.35} />
                    {ang > 0.5 && <path d={`M${cx},${cy} L${p0[0]},${p0[1]} A${R},${R} 0 ${ang > 180 ? 1 : 0} 1 ${p1[0]},${p1[1]} Z`} fill={C.goldHi} opacity={0.85} />}
                    {Array.from({length: 12}, (_, i) => <line key={i} x1={cx + Math.cos((i / 12) * Math.PI * 2) * (R + 6)} y1={cy + Math.sin((i / 12) * Math.PI * 2) * (R + 6)} x2={cx + Math.cos((i / 12) * Math.PI * 2) * (R + 18)} y2={cy + Math.sin((i / 12) * Math.PI * 2) * (R + 18)} stroke="rgba(243,236,224,0.6)" strokeWidth={4} />)}
                    <line x1={cx} y1={cy} x2={p1[0]} y2={p1[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
                    <circle cx={cx} cy={cy} r={12} fill="#fff" />
                    <Bust t={t} x={460} y={760} s={1.3} color={HER} female ph={3} o={0.5 + 0.5 * (1 - k)} />
                    {/* 女性が話そうとした吹き出しが、しぼんで消える */}
                    <TalkBubble t={t} x={500} y={470} p={r(a, 0.3) * (1 - r(at('323', 0.5), 1.2))} w={lerp(260, 140, k)} rows={2} col="rgba(255,179,193,0.8)" />
                  </Svg>
                  <Label o={r(a + 0.2)} x={cx} y={130} text={<>あなたが<K c={C.goldHi}>武勇伝</K>を語っている間</>} size={50} />
                  <Label o={r(at('323', 0.55))} x={cx} y={830} text={<>女性が話す<K c={HOT2}>チャンスが奪われる</K></>} size={48} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 324：彼女は、あなたのすごさを知りたいのではない。自分の話を聞いてほしい ===== */}
          <Shot t={t} w={g.L2} enter="fade" exit="fade" cam={[1.0, 1.06, 0, 0, 0, -10]}>
            {(() => {
              const a = S('324');
              const lean = r(at('324', 0.35), 1.0);
              return (
                <>
                  <Svg>
                    <Lamp t={t} x={1000} y={260} h={520} w={720} k={0.7 + 0.3 * lean} />
                    <Trophy t={t} x={1440} y={830} s={0.8} dull={0.6 + 0.4 * lean} o={1 - 0.7 * lean} />
                    <Bust t={t} x={760} y={720} s={2.0} color={HER} female ph={3} />
                    <g transform={`rotate(${-8 * lean},1260,820)`}><Bust t={t} x={1260} y={720} s={2.0} color={MANC} ph={1} /></g>
                    <CafeTable x={1010} y={810} s={1.05} t={t} />
                    <TalkBubble t={t} x={660} y={360} p={r(a + 0.6)} w={340} rows={3} col="rgba(255,179,193,0.8)" />
                  </Svg>
                  <div style={{position: 'absolute', left: 1260, top: 280, transform: 'translateX(-50%)', opacity: r(a + 0.1) * (1 - lean * 0.85), whiteSpace: 'nowrap'}}>
                    <div style={{position: 'relative', fontFamily: SERIFB, fontSize: 44, color: '#c8cede', letterSpacing: 3}}>
                      あなたのすごさ
                      <span style={{position: 'absolute', left: -6, top: '52%', height: 5, width: `${r(a + 1.0, 0.5) * 106}%`, background: C.crimsonHi}} />
                    </div>
                  </div>
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        {/* 光（地雷を踏む・完全に逆・包み紙が破れる） */}
        <AbsoluteFill style={{background: 'rgba(255,200,200,1)', opacity: 0.12 * flash, pointerEvents: 'none'}} />

        {/* 彼女の気持ちメーター（左端）と地雷トラッカー（右上） */}
        <HeartMeter t={t} o={meterO} v={meterV} />
        <MineHUD t={t} o={hudO} cur={hudCur} shown={hudCur} s={0.78} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y ?? 330} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} quoteColor={C.goldHi} />
      {/* パートの頭は黒から、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.4), ramp(t, duration - 0.9, duration))}} />
    </AbsoluteFill>
  );
};

/** カウンターのグラス */
const Glass1: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-22,-96 L22,-96 L18,0 L-18,0 Z" fill="rgba(200,220,240,0.18)" stroke="rgba(255,245,230,0.6)" strokeWidth={2.5} />
    <path d="M-20,-50 L20,-50 L18,0 L-18,0 Z" fill="#c98a3a" opacity={0.7} />
    <rect x={-12} y={-44} width={14} height={14} rx={3} fill="rgba(255,255,255,0.5)" transform="rotate(12)" />
  </g>
);

export const Rikutsu12B: React.FC<Body12BProps> = (p) => {
  useFonts();
  return <Body12B {...p} />;
};
