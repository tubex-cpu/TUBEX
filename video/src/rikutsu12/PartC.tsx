// 恋と欲の化学 rikutsu-012「女が本気で惚れる男の会話」パートC（第4章〈地雷③ 説教〉・第5章〈地雷④ アドバイス〉）。
// 台本 v4（社長確認済み）。文ごとの時間は episodes/rikutsu-012-conversation/video/partC_timeline.json。
// 012 の工夫：左端の彼女の気持ちメーター（HeartMeter）、右上の地雷トラッカー（MineHUD：第4章 cur=3／第5章 cur=4）、
// 章カードの頭 0.35 秒で地雷のアイコンが赤く光って揺れる（音の警告音と同じ瞬間）。
// このパートで足した工夫：夜の公園のベンチの街灯が彼女の気持ちに合わせて青〜暖色に変わる、男の返しが「パンチ」として当たるたびに彼女が遠ざかる、
// 「先輩の味方」に回る男と、「彼女の味方」に移る男を同じ構図で往復させる、助言のカードが「親切のプレゼント」に包まれて「アウト」で割れる、
// 「こうすればいいよ」が彼女の耳のフィルターを通ると「ダメ出し」に変わる、審査員席と舞台。
// 絵はすべて SVG/HTML の自作。数字は台本にあるものだけ（3つ目・4つ目・257人・朝30分）。メーターに数値は出さない。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  MAN, WOMAN, out3, Shot, Fig, Bust, Heart, Tag, Stamp, ChapterCard, useBokeh, fmtNum, NGFolder, GiftBox,
} from '../rikutsu10/Kit10';
import {HeartMeter, MineHUD, keyv, win, mix12, HOT, HOT2, ICE, ICE2, NG12, Telop12, T12, t12win} from './Kit12';

export type Body12CProps = {duration: number; lines: Line[]; subs: Sub[]};

const RED = C.crimsonHi;
const BOSS = '#8f98b0';
const SENP = '#a7b0c6';

// ---------- 小さな部品 ----------
/** 地雷のアイコン（SVG の g）。col：本体の色、glow：光 */
const MineIcon: React.FC<{x: number; y: number; s?: number; col: string; glow?: number; check?: number; q?: boolean}> = ({x, y, s = 1, col, glow = 0, check = 0, q}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <circle r={70} fill={col} opacity={0.35 * glow} style={{filter: 'blur(18px)'}} />}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
      const a = (k / 8) * Math.PI * 2;
      return <line key={k} x1={Math.cos(a) * 26} y1={Math.sin(a) * 26} x2={Math.cos(a) * 44} y2={Math.sin(a) * 44} stroke={col} strokeWidth={9} strokeLinecap="round" />;
    })}
    <circle r={30} fill={col} />
    <circle cx={-10} cy={-10} r={8} fill="#fff" opacity={0.35 + 0.5 * glow} />
    {check > 0 && <path d="M-15,0 L-4,12 L17,-13" fill="none" stroke="#10131f" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={check} />}
    {q && <text y={12} textAnchor="middle" fontFamily={SANS} fontSize={34} fill="#10131f">？</text>}
  </g>
);

/** 章カードの地雷警告：頭から 0.35 秒（音の警告音と同じ瞬間）に、地雷が赤く光って小さく揺れる */
const MineAlarm: React.FC<{t: number; a: number; b: number; at: number; n: string}> = ({t, a, b, at, n}) => {
  const o = fadeWin(t, a, b, 0.35);
  if (o <= 0) return null;
  const hit = t >= at ? Math.exp(-(t - at) * 3.2) : 0;
  const on = ramp(t, at - 0.05, at + 0.1);
  const shk = t >= at ? Math.sin((t - at) * 46) * 9 * Math.exp(-(t - at) * 3.5) : 0;
  const rings = [0, 0.18, 0.36].map((d) => (t >= at + d ? cl((t - at - d) / 1.1) : 0));
  const col = mix12('#5d6273', NG12, on);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', opacity: o}}>
      {rings.map((r, i) => r > 0 && r < 1 && <circle key={i} cx={960} cy={205} r={50 + 260 * r} fill="none" stroke={NG12} strokeWidth={5 * (1 - r)} opacity={(1 - r) * 0.8} />)}
      <g transform={`translate(${shk},0) rotate(${shk * 0.8},960,205)`}>
        <MineIcon x={960} y={205} s={1.35 + 0.25 * hit} col={col} glow={on * (0.5 + 0.5 * hit + 0.15 * Math.sin(t * 9))} />
        <text x={960} y={217} textAnchor="middle" fontFamily={SANS} fontSize={34} fill="#fff" opacity={on}>{n}</text>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill={NG12} opacity={0.12 * hit} />
    </svg>
  );
};

/** 夜の公園：街灯（光の色が彼女の気持ちに合わせて変わる）・木・月・ベンチの背 */
const Park: React.FC<{t: number; v: number; lampX?: number}> = ({t, v, lampX = 1640}) => {
  const lc = mix12(ICE, '#ffc98a', v);
  return (
    <g>
      <circle cx={1380} cy={190} r={46} fill="#f3ece0" opacity={0.75} style={{filter: 'drop-shadow(0 0 30px rgba(243,236,224,0.6))'}} />
      {[[420, 560, 210], [560, 600, 160], [1840, 580, 170]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${Math.sin(t * 0.6 + i) * 1.2},${x},${y + r})`}>
          <rect x={x - 10} y={y} width={20} height={830 - y} fill="#0a0f1e" />
          <ellipse cx={x} cy={y - r * 0.2} rx={r} ry={r * 0.85} fill="#0d1428" />
        </g>
      ))}
      <rect x={-400} y={820} width={2720} height={600} fill="#070b16" />
      <line x1={-400} y1={820} x2={2320} y2={820} stroke="rgba(243,236,224,0.18)" strokeWidth={2} />
      <path d={`M${lampX - 70},300 L${lampX - 380},830 L${lampX + 300},830 L${lampX + 50},300 Z`} fill={lc} opacity={0.09 + 0.05 * Math.sin(t * 2.1)} style={{filter: 'blur(14px)'}} />
      <ellipse cx={lampX - 40} cy={830} rx={360} ry={40} fill={lc} opacity={0.16} />
      <rect x={lampX - 6} y={300} width={12} height={530} fill="#1d2338" />
      <path d={`M${lampX - 50},300 L${lampX + 30},300 L${lampX + 10},270 L${lampX - 30},270 Z`} fill="#2a3150" />
      <circle cx={lampX - 10} cy={304} r={16} fill={lc} style={{filter: `drop-shadow(0 0 26px ${lc})`}} />
    </g>
  );
};
/** ベンチ（人影を描いたあとに重ねる背もたれ・座面） */
const BenchFront: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 640}) => (
  <g>
    {[-70, -38].map((dy) => <rect key={dy} x={x - w / 2} y={y + dy} width={w} height={20} rx={6} fill="#3a2a22" stroke="rgba(217,179,106,0.3)" strokeWidth={2} />)}
    <rect x={x - w / 2 - 10} y={y} width={w + 20} height={22} rx={6} fill="#4a3428" />
    {[-1, 1].map((k) => <rect key={k} x={x + k * (w / 2 - 30) - 8} y={y + 20} width={16} height={100} fill="#1c1f2c" />)}
  </g>
);
/** ため息のもや */
const Sigh: React.FC<{t: number; x: number; y: number; o: number}> = ({t, x, y, o}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const ph = ((t * 0.55 + i / 3) % 1);
      return <circle key={i} cx={x + ph * 70 + Math.sin(t * 2 + i) * 8} cy={y - ph * 120} r={10 + ph * 24} fill="rgba(200,220,240,0.5)" opacity={(1 - ph) * 0.6} style={{filter: 'blur(3px)'}} />;
    })}
  </g>
);
/** 吹き出し（色つきの枠、チェック・打ち消し線つき）。x は中心 */
const Bub: React.FC<{x: number; y: number; p: number; lines: string[]; size?: number; col?: string; bg?: string; fg?: string; tail?: 'l' | 'r' | 'none'; check?: number; strike?: number; o?: number; who?: string}> =
  ({x, y, p, lines, size = 38, col = 'rgba(255,245,230,0.7)', bg = 'rgba(26,32,58,0.94)', fg = C.ink, tail = 'l', check = 0, strike = 0, o = 1, who}) =>
    p <= 0 ? null : (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${0.82 + 0.18 * out3(p)})`, transformOrigin: tail === 'r' ? '100% 100%' : '0% 100%', opacity: cl(p * 1.6) * o}}>
        <div style={{position: 'relative', padding: '18px 32px', borderRadius: 28, background: bg, border: `3px solid ${col}`, boxShadow: `0 10px 30px rgba(0,0,0,0.45), 0 0 24px ${col}33`}}>
          {who && <div style={{fontFamily: SANS, fontSize: size * 0.55, color: col, letterSpacing: 3, marginBottom: 4}}>{who}</div>}
          {lines.map((s, i) => <div key={i} style={{fontFamily: SERIFB, fontSize: size, color: fg, whiteSpace: 'nowrap', lineHeight: 1.4, letterSpacing: 2}}>{s}</div>)}
          {tail !== 'none' && <div style={{position: 'absolute', width: 26, height: 26, background: bg, borderRight: `3px solid ${col}`, borderBottom: `3px solid ${col}`, bottom: -15, left: tail === 'l' ? 44 : undefined, right: tail === 'r' ? 44 : undefined, transform: 'rotate(45deg)'}} />}
          {strike > 0 && <div style={{position: 'absolute', left: 20, top: '50%', height: 7, width: `calc(${strike * 100}% - 40px)`, background: RED, boxShadow: `0 0 14px ${RED}`, borderRadius: 4}} />}
          {check > 0 && (
            <div style={{position: 'absolute', right: -34, top: -30, width: 64, height: 64, borderRadius: 32, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * out3(check)})`, opacity: cl(check * 2), boxShadow: `0 0 20px ${C.goldHi}`}}>
              <svg width={40} height={40} viewBox="-20 -20 40 40"><path d="M-12,0 L-3,10 L13,-10" fill="none" stroke="#10131f" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          )}
        </div>
      </div>
    );
/** ボクシンググローブ（正論パンチ） */
const Glove: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string}> = ({x, y, s = 1, rot = 0, label}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-190} y={-40} width={90} height={80} rx={10} fill="#e9dcc0" />
    <path d="M-110,-70 Q-110,-110 -40,-110 L40,-110 Q110,-110 110,-20 Q110,90 30,90 L-80,90 Q-110,90 -110,50 Z" fill="#c4162e" stroke="#ff8a99" strokeWidth={4} />
    <path d="M-60,-20 Q-80,40 -10,40 L40,40" fill="none" stroke="#7e0d1e" strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={40} cy={-70} rx={36} ry={14} fill="#fff" opacity={0.25} />
    {label && <text x={10} y={10} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill="#fff" letterSpacing={2}>{label}</text>}
  </g>
);
/** 木づち（ジャッジ） */
const Gavel: React.FC<{x: number; y: number; s?: number; rot?: number; col?: string}> = ({x, y, s = 1, rot = 0, col = C.gold}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-90} y={30} width={180} height={26} rx={6} fill="#3a2418" stroke={col} strokeWidth={2} />
    <g transform={`rotate(${rot},60,0)`}>
      <rect x={-80} y={-34} width={150} height={16} rx={6} fill="#5a3a24" />
      <rect x={-130} y={-70} width={60} height={88} rx={12} fill="#6a4428" stroke={col} strokeWidth={3} />
    </g>
  </g>
);
/** 小さなアイコン（スマホ・時計・洗濯機・ノートPC・鍋・書類） */
const IconPhone: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = C.ink}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-28} y={-48} width={56} height={96} rx={10} fill="rgba(10,14,28,0.8)" stroke={col} strokeWidth={4} />
    <rect x={-20} y={-36} width={40} height={66} rx={3} fill={col} opacity={0.25} />
    <circle cx={0} cy={40} r={3.5} fill={col} />
  </g>
);
const IconClock: React.FC<{x: number; y: number; s?: number; t: number; sweep?: number; col?: string; fast?: number}> = ({x, y, s = 1, t, sweep = 0, col = C.ink, fast = 0}) => {
  const a = sweep * Math.PI; // 30分 = 半周
  const R = 44;
  const ex = Math.sin(a) * R, ey = -Math.cos(a) * R;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={52} fill="rgba(10,14,28,0.8)" stroke={col} strokeWidth={4} />
      {sweep > 0.001 && <path d={`M0,0 L0,${-R} A${R},${R} 0 ${a > Math.PI ? 1 : 0} 1 ${ex},${ey} Z`} fill={C.goldHi} opacity={0.55} />}
      {[0, 1, 2, 3].map((k) => <line key={k} x1={0} y1={-44} x2={0} y2={-36} stroke={col} strokeWidth={4} transform={`rotate(${k * 90})`} />)}
      <line x1={0} y1={0} x2={0} y2={-26} stroke={col} strokeWidth={5} strokeLinecap="round" transform={`rotate(${fast ? t * 200 : sweep * 0 + 0})`} />
      <line x1={0} y1={0} x2={0} y2={-40} stroke={col} strokeWidth={3} strokeLinecap="round" transform={`rotate(${fast ? t * 1400 : sweep * 180})`} />
      <circle r={5} fill={col} />
    </g>
  );
};
const IconWasher: React.FC<{x: number; y: number; s?: number; t: number; col?: string}> = ({x, y, s = 1, t, col = C.ink}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-46} y={-52} width={92} height={104} rx={10} fill="rgba(10,14,28,0.8)" stroke={col} strokeWidth={4} />
    <line x1={-46} y1={-30} x2={46} y2={-30} stroke={col} strokeWidth={3} />
    <circle cx={26} cy={-41} r={4} fill={col} />
    <circle cx={0} cy={12} r={28} fill="none" stroke={col} strokeWidth={4} />
    <path d={`M-18,${14 + Math.sin(t * 6) * 4} Q0,${4 - Math.sin(t * 6) * 6} 18,${14 + Math.sin(t * 6) * 4}`} fill="none" stroke={ICE} strokeWidth={4} />
  </g>
);
const IconLaptop: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = C.ink}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-40} y={-34} width={80} height={52} rx={5} fill="rgba(10,14,28,0.8)" stroke={col} strokeWidth={4} />
    <path d="M-52,22 L52,22 L44,32 L-44,32 Z" fill={col} />
  </g>
);
const IconPot: React.FC<{x: number; y: number; s?: number; t: number; col?: string}> = ({x, y, s = 1, t, col = C.ink}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-10 L40,-10 L34,30 Q32,38 24,38 L-24,38 Q-32,38 -34,30 Z" fill="rgba(10,14,28,0.8)" stroke={col} strokeWidth={4} />
    <line x1={-52} y1={-4} x2={-40} y2={-4} stroke={col} strokeWidth={5} /><line x1={40} y1={-4} x2={52} y2={-4} stroke={col} strokeWidth={5} />
    {[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20},-18 q${6 * Math.sin(t * 4 + i)},-12 0,-24 q${-6 * Math.sin(t * 4 + i)},-12 0,-24`} fill="none" stroke={col} strokeWidth={3} opacity={0.5} />)}
  </g>
);
/** 手（指先が下を向いて差し伸べる）。dashed：影の中の目立たない手 */
const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; dashed?: boolean; o?: number}> = ({x, y, s = 1, rot = 0, dashed, o = 1}) => {
  const st = dashed ? {fill: 'none', stroke: '#e9dcc0', strokeWidth: 4, strokeDasharray: '8 7'} : {fill: '#e9dcc0'};
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-36} y={-190} width={72} height={140} rx={8} {...(dashed ? st : {fill: '#5a6380'})} />
      <path d="M-40,-56 Q-46,10 -36,34 L36,34 Q46,10 40,-56 Z" {...st} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-38 + k * 19.5} y={24} width={16} height={[44, 56, 54, 42][k]} rx={8} {...st} />)}
      <rect x={-12} y={-8} width={16} height={56} rx={8} transform="rotate(48,-40,-10)" {...st} />
    </g>
  );
};
/** 書類の束（膨大な研究分析） */
const Paper: React.FC<{x: number; y: number; rot?: number; s?: number; o?: number}> = ({x, y, rot = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-78} width={120} height={156} rx={6} fill="#e9e1cf" stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-44} y={-58 + i * 20} width={i === 0 ? 60 : 88 - (i % 3) * 14} height={6} rx={3} fill="#6d6555" opacity={i === 0 ? 0.9 : 0.45} />)}
  </g>
);
/** 揺れる波線（動揺の大きさ）。amp：振れ幅、col：色 */
const Wave: React.FC<{x: number; y: number; w: number; amp: number; t: number; col: string; jag?: boolean}> = ({x, y, w, amp, t, col, jag}) => {
  const n = 48;
  const d = Array.from({length: n + 1}, (_, i) => {
    const u = i / n;
    const yy = jag ? Math.sin(u * 30 + t * 9) * amp * (0.6 + 0.4 * Math.sin(u * 7 + t * 3)) : Math.sin(u * 9 + t * 2.5) * amp;
    return `${i ? 'L' : 'M'}${x + u * w},${y + yy}`;
  }).join(' ');
  return <path d={d} fill="none" stroke={col} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${col})`}} />;
};
/** 考えのもくもく雲（SVG） */
const Cloud: React.FC<{x: number; y: number; w: number; h: number; col?: string; o?: number}> = ({x, y, w, h, col = 'rgba(243,236,224,0.75)', o = 1}) => (
  <g opacity={o}>
    {[[-0.32, 0.05, 0.3], [0, -0.12, 0.36], [0.3, 0.02, 0.3], [-0.12, 0.2, 0.3], [0.16, 0.2, 0.3]].map(([dx, dy, r], i) => (
      <ellipse key={i} cx={x + dx * w} cy={y + dy * h} rx={r * w} ry={r * h * 1.3} fill="rgba(20,26,48,0.92)" stroke={col} strokeWidth={3} strokeDasharray="10 8" />
    ))}
    <ellipse cx={x} cy={y + 0.04 * h} rx={w * 0.5} ry={h * 0.34} fill="rgba(20,26,48,0.96)" />
  </g>
);
/** 霜（冷めたときに画面の四隅から広がる青い縁） */
const Frost: React.FC<{k: number}> = ({k}) =>
  k <= 0.01 ? null : <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 45%, transparent 45%, rgba(127,216,255,${0.32 * k}) 100%)`, pointerEvents: 'none'}} />;

// ---------- 強調テロップ（型を使い分ける。暗い帯・黒枠なし） ----------
type Tok = [string, boolean];
type TK = 'plain' | 'line' | 'stamp' | 'slamA' | 'title';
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
  if (x.kind === 'plain') return <div style={base}><div style={{transform: `translateY(${(1 - pop) * 24}px)`, textAlign: 'center'}}>{rows(SERIF)}</div></div>;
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
        <div style={{padding: '18px 56px', border: `8px solid ${RED}`, borderRadius: 18, transform: `rotate(-3deg) scale(${1 + 0.8 * (1 - pop)})`, opacity: cl(pop * 2), boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)', textAlign: 'center'}}>{rows(SERIF)}</div>
      </div>
    );
  if (x.kind === 'title')
    return (
      <div style={base}>
        <div style={{padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)', transform: `scale(${0.9 + 0.1 * pop})`, textAlign: 'center'}}>{rows(SERIF)}</div>
      </div>
    );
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
const Body12C: React.FC<Body12CProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const P = (id: string, off = 0, d = 0.45) => ramp(t, S(id) + off, S(id) + off + d);
  const kw = (id: string, k: string, endOf = true) => {
    const l = L(id), j = Math.max(0, l.text.indexOf(k));
    return l.start + ((l.end - l.start) * (j + (endOf ? k.length : 0))) / l.text.length;
  };
  const K = (id: string, k: string, pre = 0.25, d = 0.4) => ramp(t, kw(id, k, false) - pre, kw(id, k, false) - pre + d);
  const bokeh = useBokeh(1203, 22);

  const TEL: T12[] = [
    {a: S('410') - 0.05, b: S('410') + 2.85, fx: 'glitch', key: 'ring', size: 108, rows: [[['女性は', false], ['正論パンチ', true], ['を', false]], [['求めていません', false]]]},
    {a: S('413') - 0.05, b: E('413') + 0.4, fx: 'wipe', key: 'under', size: 100, rows: [[['女性からすれば', false]], [['これは', false], ['最大級の裏切り', true], ['です', false]]]},
    {a: S('417') - 0.05, b: E('417') + 0.35, fx: 'bar', key: 'marker', size: 74, rows: [[['説教とは', false]], [['話の途中で', false], ['「君が悪い」', true], ['とジャッジすること', false]]]},
    {a: S('510') - 0.05, b: E('510') + 0.35, fx: 'focus', key: 'glow', size: 72, rows: [[['女が本気で惚れる男は', false]], [['頼まれてもいない', true], ['アドバイスをしてきません', false]]]},
    {a: S('513') - 0.05, b: E('513') + 0.35, fx: 'spot', key: 'under', size: 84, rows: [[['手助けが効いたのは', false]], [['相手に気づかれない', false], ['「さりげない形」', true], ['だけ', false]]]},
    {a: S('521') - 0.05, b: E('521') + 0.4, fx: 'stack', key: 'ring', size: 110, rows: [[['審査員', true], ['に', false]], [['本気で惚れる女性は', false], ['いません', false]]]},
  ];
  // 画面の吹き出し・カードに同じ言葉が出ている行は字幕を出さない（社長 2026-12-13「字幕と強調テロップの内容が被っているところは強調テロップのみに」）
  const HIDE: TelopWin[] = ['404', '406', '407', '408', '420', '421', '518', '519'].map((id) => ({a: S(id) + 0.02, b: E(id) - 0.02, text: ''}));
  const dim = Math.max(0, ...TEL.map((x) => fadeWin(t, x.a, x.b, 0.3)));
  const BEATS: number[] = [];
  const shake = BEATS.reduce((s, b) => s + (t >= b ? Math.exp(-(t - b) * 9) * 0.7 : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const endFade = 1 - ramp(t, duration - 0.6, duration);

  // ===== 彼女の気持ち（会話の温度）。メーター・街灯・画面の色に同じ値を使う =====
  const hv = keyv(t, [
    [0, 0.5], [S('403'), 0.46], [S('405'), 0.44], [S('406') + 0.4, 0.36], [S('407') + 0.6, 0.27], [S('408') + 0.5, 0.18], [S('411') + 0.3, 0.04], [S('414'), 0.5],
    [S('419'), 0.1], [kw('421', '悔しいね', false), 0.74], [S('422') + 1, 0.82], [S('c5'), 0.5],
    [S('503'), 0.5], [S('505') + 0.4, 0.42], [S('506') + 0.4, 0.35], [S('507') + 0.4, 0.28], [S('508'), 0.32], [S('509'), 0.14], [S('511'), 0.5],
    [S('514'), 0.2], [kw('514', '「君は', false), 0.12], [S('516') + 0.5, 0.04], [S('518'), 0.03], [S('520'), 0.02],
  ]);
  const meterO = Math.max(win(t, S('403') - 0.3, E('413') + 0.3), win(t, S('419') - 0.3, E('422') + 0.3), win(t, S('503') - 0.3, E('510') + 0.3), win(t, S('514') - 0.3, duration - 0.6)) * (1 - dim);
  const cold = cl((0.3 - hv) / 0.3) * Math.max(win(t, S('403'), E('413')), win(t, S('514'), duration));
  const warmK = cl((hv - 0.6) / 0.3);
  const mineO = Math.max(win(t, S('401') - 0.2, E('422') + 0.3), win(t, S('501') - 0.2, duration - 0.6)) * (1 - dim);
  const ch5 = t >= S('c5') - 0.5;

  // 「先輩の味方」⇄「彼女の味方」の図（412 と 422 で同じ構図。mx：男の位置）
  const sides = (mx: number, walk: number, herWarm: number, manLabel: React.ReactNode) => (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <ellipse cx={640} cy={640} rx={360} ry={300} fill={ICE2} opacity={0.22} style={{filter: 'blur(40px)'}} />
        <ellipse cx={1500} cy={620} rx={300} ry={300} fill={mix12(ICE2, HOT, herWarm)} opacity={0.14 + 0.18 * herWarm} style={{filter: 'blur(40px)'}} />
        <line x1={300} y1={830} x2={1800} y2={830} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
        {/* 職場：先輩と、みんな */}
        <rect x={380} y={690} width={520} height={18} rx={4} fill="#2a2f45" />
        <rect x={420} y={636} width={84} height={54} rx={4} fill="#151a2c" stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
        <rect x={760} y={636} width={84} height={54} rx={4} fill="#151a2c" stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
        <Fig t={t} x={560} y={830} s={1.75} color={SENP} ph={0.3} lean={-0.15} />
        <path d="M556,600 L566,600 L572,668 L561,684 L550,668 Z" fill="#4a1520" />
        <Fig t={t} x={410} y={830} s={1.3} color={BOSS} ph={1.6} />
        <Fig t={t} x={720} y={830} s={1.3} color={BOSS} ph={2.4} dir={-1} />
        {/* 彼女：ひとり */}
        <Fig t={t} x={1500} y={830} s={1.6} color={WOMAN} female dir={-1} ph={0.8} droop={0.7 * (1 - herWarm)} />
        {herWarm > 0.05 && <Heart x={1500} y={430} s={1.3 * herWarm} color={HOT} o={herWarm} />}
        {/* あなた */}
        <Fig t={t} x={mx} y={830} s={1.7} color={MAN} walk={walk} ph={0.5} dir={mx < 1100 ? -1 : 1} />
      </svg>
      <Tag x={640} y={210} o={1} text="職場の先輩・みんな" color={ICE} size={36} w={480} />
      <Tag x={1500} y={210} o={1} text="女性" color={mix12(ICE, HOT, herWarm)} size={36} w={300} />
      {manLabel}
    </>
  );

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined, transform: `translate(${shx}px,${shy}px)`}}>
          <LabBackground t={t + 6100} warm={0.3 + 0.5 * hv} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 60% at 55% 100%, rgba(255,122,154,${0.16 * warmK}) 0%, transparent 70%)`}} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.5}}>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.3 + b.ph) * 30} cy={b.y + Math.cos(t * 0.25 + b.ph) * 20} r={b.s} fill={mix12(ICE, i % 3 ? HOT2 : C.goldHi, hv)} opacity={0.05 + 0.04 * Math.sin(t + b.ph)} style={{filter: 'blur(8px)'}} />)}
          </svg>

          {/* ===== c4：第4章の扉（地雷③が赤く光って揺れる） ===== */}
          <ChapterCard t={t} a={0.05} b={E('c4') + 0.3} no="第4章　地雷③" num="4" title={['説教', '女性は「正論パンチ」を求めていない']} size={70} color={RED} />
          <MineAlarm t={t} a={0.05} b={E('c4') + 0.3} at={S('c4') + 0.35} n="③" />

          {/* ===== 401〜402：3つ目の地雷「説教」／経験を積んだ男ほど、深い穴に落ちる ===== */}
          <Shot t={t} w={[S('401') - 0.3, S('403') - 0.15]} enter="blur" exit="whipL" cam={[1.02, 1.1, 0, -10, 0, -30]}>
            {(() => {
              const m = P('401', 0.2, 0.5);
              const pit = ramp(t, S('402') + 0.3, E('402'));
              const fall = ramp(t, kw('402', '深く', false) - 0.3, E('402'));
              const mx = 760 + 420 * out3(ramp(t, S('402'), S('402') + 1.8));
              const yrs = ramp(t, S('402') + 0.1, S('402') + 1.6);
              const depth = 120 + 200 * pit;
              const manY = 760 + fall * fall * 200;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={-400} y={760} width={2720} height={600} fill="#0a0e1a" />
                    <line x1={-400} y1={760} x2={2320} y2={760} stroke="rgba(243,236,224,0.28)" strokeWidth={2} />
                    {/* 穴（深くなる） */}
                    <path d={`M1180,760 L1220,${760 + depth} L1420,${760 + depth} L1460,760 Z`} fill="#02030a" stroke={RED} strokeWidth={3} opacity={0.4 + 0.6 * Math.max(m, pit)} />
                    <ellipse cx={1320} cy={760} rx={150} ry={20} fill={RED} opacity={0.15 + 0.2 * Math.sin(t * 5)} style={{filter: 'blur(10px)'}} />
                    {/* 地雷のマーク */}
                    <g opacity={m * (1 - fall)}>
                      <MineIcon x={1320} y={660 - 14 * Math.abs(Math.sin(t * 4))} s={1.15} col={NG12} glow={0.6 + 0.4 * Math.sin(t * 6)} />
                    </g>
                    {/* 経験を積んだ男（背中の年輪の帯が増える） */}
                    <g opacity={(1 - 0.5 * fall) * (1 - ramp(t, E('402') - 0.5, E('402')))}>
                      <Fig t={t} x={mx} y={manY} s={1.9} color={MAN} walk={fall > 0 ? 0 : 1} ph={0.3} lean={0.1 + fall * 0.6} />
                      <g opacity={yrs} transform={`translate(${mx - 60},${manY - 250})`}><rect x={-46} y={-60} width={70} height={120} rx={16} fill="#6a4a22" stroke={C.goldHi} strokeWidth={3} /><text x={-11} y={-14} textAnchor="middle" fontFamily={SERIF} fontSize={26} fill={C.goldHi}>経</text><text x={-11} y={20} textAnchor="middle" fontFamily={SERIF} fontSize={26} fill={C.goldHi}>験</text></g>
                    </g>
                  </svg>
                  <Tag x={1320} y={170} o={m} text="地雷③　説教" color={NG12} size={54} w={560} />
                  <Tag x={680} y={380} o={yrs * (1 - fall)} text="経験を積んだ大人の男ほど" color={C.gold} size={38} w={720} />
                  <Tag x={1320} y={290} o={fall} text="深く落ちる" color={RED} size={44} w={400} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 403：夜の公園のベンチ。彼女がため息まじりに ===== */}
          <Shot t={t} w={[S('403') - 0.3, S('404') - 0.1]} enter="whipL" exit="iris" cam={[1.0, 1.08, 0, -30]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>
              <Park t={t} v={hv} />
              <Bust t={t} x={900} y={640} s={1.45} color={MAN} ph={0.4} />
              <Bust t={t} x={1230} y={650} s={1.38} color={WOMAN} female ph={2} bow={-0.6 - 0.2 * Math.sin(t * 0.8)} />
              <BenchFront x={1065} y={760} />
              <Sigh t={t} x={1180} y={520} o={P('403', 0.3, 0.6)} />
            </svg>
            <Tag x={1230} y={300} o={P('403', 0.6)} text="ため息まじりに" color={ICE} size={38} w={420} />
          </Shot>

          {/* ===== 404：彼女の話（職場で、みんなの前で怒られた） ===== */}
          <Shot t={t} w={[S('404') - 0.15, S('405') - 0.1]} enter="iris" exit="whipR" cam={[1.0, 1.07, 0, 20]}>
            {(() => {
              const sh = kw('404', 'みんなの前で', false);
              const yell = ramp(t, sh - 0.4, sh);
              const jig = Math.sin(t * 30) * 3 * yell;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={320} y={380} width={1460} height={480} rx={18} fill="rgba(127,216,255,0.05)" stroke="rgba(127,216,255,0.3)" strokeWidth={3} strokeDasharray="14 10" />
                    <line x1={320} y1={840} x2={1780} y2={840} stroke="rgba(243,236,224,0.2)" strokeWidth={2} />
                    {/* みんな（机の向こうから見ている） */}
                    {[[520, 0.2], [700, 1.1], [1500, 2.2], [1660, 3.1]].map(([x, ph], i) => (
                      <g key={i}>
                        <Bust t={t} x={x} y={720} s={0.8} color={BOSS} ph={ph} bow={(x < 1100 ? 0.5 : -0.5) * yell} />
                        <rect x={x - 80} y={760} width={160} height={14} rx={4} fill="#2a2f45" />
                        <rect x={x - 34} y={712} width={68} height={48} rx={4} fill="#151a2c" stroke="rgba(243,236,224,0.3)" strokeWidth={2} />
                      </g>
                    ))}
                    {/* 先輩（大きく）と彼女（小さく） */}
                    <g transform={`translate(${jig},0)`}>
                      <Fig t={t} x={980} y={840} s={2.0} color={SENP} ph={0.1} lean={-0.25 * yell} reach={0.7 * yell} />
                      <path d="M976,560 L988,560 L995,640 L982,660 L969,640 Z" fill="#4a1520" />
                    </g>
                    {[0, 1, 2].map((i) => <path key={i} d={`M${1080 + i * 18},${480 - i * 30} l30,-14 l-12,24 l30,-10`} fill="none" stroke={RED} strokeWidth={5} opacity={yell * (0.6 + 0.4 * Math.sin(t * 14 + i))} strokeLinecap="round" />)}
                    <Fig t={t} x={1250} y={840} s={1.35} color={WOMAN} female dir={-1} ph={0.7} droop={0.6 + 0.4 * yell} />
                  </svg>
                  <Bub x={1050} y={120} p={P('404', 0, 0.4)} lines={['「最近、職場の先輩がほんとにきつくて。', '私のミスでもないのに、みんなの前で怒られたんです」']} size={38} col={WOMAN} who="女性" tail="r" />
                  <Tag x={560} y={420} o={yell} text="みんなの前で" color={RED} size={38} w={360} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 405〜409：男の返し（3発）が当たるたびに、彼女が冷えて遠ざかる。どれも理屈では正しい ===== */}
          <Shot t={t} w={[S('405') - 0.1, S('410') - 0.15]} enter="whipR" exit="punch" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const hits = [S('406') + 0.35, S('407') + 0.5, S('408') + 0.4];
              const hitK = hits.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * 4) : 0), 0);
              const away = hits.reduce((s, h) => s + ramp(t, h, h + 0.6) * 38, 0);
              const chk = [0, 1, 2].map((i) => ramp(t, S('409') + 0.15 + i * 0.25, S('409') + 0.45 + i * 0.25));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Park t={t} v={hv} />
                    <Bust t={t} x={880} y={720} s={1.45} color={MAN} ph={0.4} bow={0.25 * Math.sin(t * 2)} />
                    <g transform={`translate(${away + Math.sin(t * 40) * 6 * hitK},0)`}>
                      <Bust t={t} x={1230} y={730} s={1.38} color={mix12(WOMAN, ICE, 1 - hv * 1.6)} female ph={2} bow={-0.4 - 0.5 * (1 - hv)} />
                    </g>
                    <BenchFront x={1065} y={840} w={700} />
                    {hitK > 0.02 && <circle cx={1200 + away} cy={640} r={60 + 140 * (1 - Math.min(1, hitK))} fill="none" stroke={ICE} strokeWidth={6} opacity={Math.min(1, hitK) * 0.8} />}
                  </svg>
                  <Tag x={880} y={470} o={P('405', 0.2) * (1 - P('406', 0, 0.3))} text="多くの男がやりがちな返し" color={C.gold} size={40} w={620} />
                  <Bub x={790} y={70} p={P('406', 0, 0.35)} lines={['「でも、先輩にも立場があるからね」']} size={38} col={ICE} who="あなた" check={chk[0]} o={1 - 0.35 * P('407', 0, 0.4)} />
                  <Bub x={890} y={215} p={P('407', 0, 0.35)} lines={['「社会ってそういうものだよ。', '俺も若い頃は理不尽に怒られたけど、それで鍛えられた」']} size={34} col={ICE} who="あなた" check={chk[1]} o={1 - 0.35 * P('408', 0, 0.4)} />
                  <Bub x={830} y={400} p={P('408', 0, 0.35)} lines={['「君にも何か原因があったんじゃない？」']} size={36} col={ICE} who="あなた" check={chk[2]} />
                  <Tag x={1065} y={905} o={P('409', 0.1)} text="どれも、理屈では正しい" color={C.goldHi} size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 410：正論パンチ（グローブが心に当たり、心が凍る） ===== */}
          <Shot t={t} w={[S('410') - 0.15, S('411') - 0.1]} enter="punch" exit="blur" cam={[1.0, 1.08, 0, -20]}>
            {(() => {
              const go = ramp(t, S('410') + 2.7, S('410') + 3.3);
              const hit = S('410') + 3.3;
              const imp = t >= hit ? Math.exp(-(t - hit) * 3) : 0;
              const fz = ramp(t, hit, hit + 1.2);
              const gx = 520 + 560 * out3(go) + Math.sin(t * 3) * 10 * (1 - go);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={gx - 260 - i * 30} y1={470 + (i - 2) * 46} x2={gx - 520 - i * 60} y2={470 + (i - 2) * 46} stroke="rgba(243,236,224,0.5)" strokeWidth={4} opacity={go * (1 - fz)} strokeLinecap="round" />)}
                    <Glove x={gx} y={480} s={1.25} rot={Math.sin(t * 2) * 3} label="正論" />
                    <g transform={`translate(${1340 + imp * 40},${470}) scale(${1 + 0.15 * imp})`}>
                      <Heart x={0} y={0} s={4.2} color={mix12(HOT, ICE, fz)} />
                      {fz > 0 && [0, 1, 2, 3, 4, 5].map((i) => {
                        const a = (i / 6) * Math.PI * 2;
                        return <path key={i} d={`M${Math.cos(a) * 20},${40 + Math.sin(a) * 20} L${Math.cos(a) * 110},${40 + Math.sin(a) * 110}`} stroke="#e8f8ff" strokeWidth={5} opacity={fz * 0.9} />;
                      })}
                    </g>
                    {imp > 0.02 && Array.from({length: 14}, (_, i) => {
                      const a = (i / 14) * Math.PI * 2;
                      return <line key={i} x1={1250 + Math.cos(a) * 140} y1={500 + Math.sin(a) * 140} x2={1250 + Math.cos(a) * (180 + 160 * (1 - imp))} y2={500 + Math.sin(a) * (180 + 160 * (1 - imp))} stroke={ICE} strokeWidth={5} opacity={imp} strokeLinecap="round" />;
                    })}
                  </svg>
                  <Tag x={1340} y={760} o={fz} text="正論で説得されることを、何より嫌う" color={ICE} size={40} w={760} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 411：彼女の頭の中（会社のおじさんと同じだ／全然わかってない）。一気に冷める ===== */}
          <Shot t={t} w={[S('411') - 0.1, S('412') - 0.1]} enter="blur" exit="whipL" cam={[1.06, 1.14, 40, 0, -10, -30]}>
            {(() => {
              const ghost = K('411', '会社のおじさん', 0.2, 0.8);
              const th1 = K('411', '「うわ', 0.1), th2 = K('411', '「この人', 0.1);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Park t={t} v={hv} lampX={1760} />
                    <Bust t={t} x={760} y={660} s={1.5} color={MAN} ph={0.4} o={1 - 0.6 * ghost} />
                    {/* 男の影に、会社のおじさん（先輩）の影が重なる */}
                    <g opacity={ghost * 0.85}>
                      <Bust t={t} x={760} y={660} s={1.62} color={SENP} ph={0.4} />
                      <path d="M752,676 L768,676 L776,770 L760,790 L744,770 Z" fill="#4a1520" />
                    </g>
                    <Bust t={t} x={1260} y={670} s={1.4} color={mix12(WOMAN, ICE, 0.6)} female ph={2} bow={0.5} />
                    <BenchFront x={1010} y={780} w={720} />
                  </svg>
                  <Bub x={1240} y={150} p={th1} lines={['「うわ、会社のおじさんと同じだ」']} size={40} col={ICE} who="女性の頭の中" tail="r" />
                  <Bub x={1300} y={330} p={th2} lines={['「この人、全然わかってない」']} size={40} col={ICE} tail="r" />
                  <Tag x={760} y={300} o={K('411', '一気に', 0.1)} text="一気に冷める" color={ICE} size={44} w={420} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 412：目の前のあなたまで「先輩の味方」に回る ===== */}
          <Shot t={t} w={[S('412') - 0.1, S('414') - 0.15]} enter="whipL" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const mv = ramp(t, kw('412', '目の前の', false), kw('412', '回った', false));
              const mx = 1240 - 400 * out3(mv);
              return sides(mx, mv > 0 && mv < 1 ? 1 : 0, 0, (
                <>
                  <Tag x={1500} y={300} o={P('412', 0.3) * (1 - mv)} text="職場で味方がいない" color={ICE} size={36} w={460} />
                  <Tag x={mx} y={330} o={K('412', '「先輩の味方」', 0.3)} text="先輩の味方" color={RED} size={44} w={360} />
                </>
              ));
            })()}
          </Shot>

          {/* ===== 414：アメリカの膨大な研究分析／解決のためではなく、気持ちを分け合うため ===== */}
          <Shot t={t} w={[S('414') - 0.15, S('415') - 0.1]} enter="rise" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const st = ramp(t, S('414'), S('414') + 2.4);
              const br = ramp(t, kw('414', 'ストレス', false) - 0.2, kw('414', 'ストレス', false) + 0.6);
              const strike = ramp(t, kw('414', 'ではなく') - 0.2, kw('414', 'ではなく') + 0.3);
              const good = K('414', '「気持ち', 0.2, 0.6);
              const papers = Array.from({length: 26}, (_, i) => i);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 膨大な研究の束（左）が積み上がる */}
                    {papers.map((i) => {
                      const p = ramp(t, S('414') + i * 0.08, S('414') + i * 0.08 + 0.4);
                      if (p <= 0) return null;
                      const col = i % 3, row = Math.floor(i / 3);
                      return <Paper key={i} x={470 + col * 70 + (1 - p) * -200} y={760 - row * 22 - (1 - out3(p)) * 300} rot={((i * 37) % 11) - 5} s={0.8} o={cl(p * 2) * (1 - 0.5 * br)} />;
                    })}
                    {/* ストレスを受けた女性 → 2つの行き先 */}
                    <g opacity={br}>
                      <Fig t={t} x={940} y={820} s={1.6} color={WOMAN} female ph={0.6} />
                      {[0, 1, 2].map((i) => <path key={i} d={`M${900 + i * 30},${470 - i * 6} q10,-24 0,-40 q-10,-20 6,-34`} fill="none" stroke="#8a8fa3" strokeWidth={5} opacity={0.6 + 0.3 * Math.sin(t * 5 + i)} />)}
                      <path d="M1010,560 C1150,520 1200,320 1330,300" fill="none" stroke="rgba(243,236,224,0.4)" strokeWidth={5} strokeDasharray="14 10" />
                      <path d="M1010,600 C1150,620 1200,640 1330,660" fill="none" stroke={HOT} strokeWidth={6 + 2 * good} strokeDasharray="16 10" strokeDashoffset={-t * 70} opacity={0.4 + 0.6 * good} />
                      {good > 0 && [0, 1, 2].map((i) => {
                        const ph = (t * 0.6 + i / 3) % 1;
                        return <Heart key={i} x={1010 + ph * 320} y={600 + ph * 60 - Math.sin(ph * Math.PI) * 30} s={0.6} color={HOT} o={good * (1 - Math.abs(ph - 0.5) * 1.4)} />;
                      })}
                      <Fig t={t} x={1700} y={820} s={1.3} color={HOT2} female dir={-1} ph={2} o={good} />
                    </g>
                  </svg>
                  <Tag x={570} y={260} o={st} text="アメリカの膨大な研究分析" color={C.gold} size={38} w={560} />
                  <Tag x={1500} y={260} o={br} strike={strike} text="問題を解決するため" color="rgba(243,236,224,0.5)" size={38} w={460} />
                  <Tag x={1360} y={850} o={good} text="気持ちを誰かと分け合うため" color={HOT} size={40} w={620} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 415：男は「事実」、女性は「気持ちや人間関係」 ===== */}
          <Shot t={t} w={[S('415') - 0.1, S('416') - 0.1]} enter="whipL" exit="flip" cam={[1.0, 1.05, 0, 0]}>
            {(() => {
              const a = P('415', 0.1), b = K('415', '女性は', 0.2, 0.5);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={1050} y1={180} x2={1050} y2={860} stroke="rgba(243,236,224,0.25)" strokeWidth={3} strokeDasharray="10 10" />
                    <g opacity={a}>
                      <Fig t={t} x={720} y={840} s={1.7} color={MAN} ph={0.3} reach={0.3} />
                      <g transform="translate(0,-50)"><rect x={430} y={330} width={500} height={200} rx={24} fill="rgba(20,26,48,0.9)" stroke={ICE} strokeWidth={3} />
                      {[0, 1, 2, 3].map((i) => <rect key={i} x={480 + i * 46} y={480 - (40 + i * 28)} width={30} height={40 + i * 28} fill={ICE} opacity={0.75} />)}
                      <IconClock x={760} y={430} s={0.8} t={t} col={ICE} />
                      <rect x={850} y={386} width={50} height={80} rx={4} fill="none" stroke={ICE} strokeWidth={4} />
                      {[0, 1, 2].map((i) => <line key={i} x1={858} y1={404 + i * 20} x2={892} y2={404 + i * 20} stroke={ICE} strokeWidth={3} />)}
                    </g></g>
                    <g opacity={b}>
                      <Fig t={t} x={1420} y={840} s={1.6} color={WOMAN} female dir={-1} ph={1.2} />
                      <g transform="translate(0,-50)"><rect x={1150} y={330} width={540} height={200} rx={24} fill="rgba(48,20,34,0.9)" stroke={HOT} strokeWidth={3} />
                      <Heart x={1240} y={420} s={1.4} color={HOT} />
                      {[[1400, 400], [1500, 470], [1600, 400], [1500, 380]].map(([x, y], i, arr) => (
                        <g key={i}>
                          <line x1={x} y1={y} x2={arr[(i + 1) % 4][0]} y2={arr[(i + 1) % 4][1]} stroke={HOT2} strokeWidth={3} opacity={0.7} />
                          <circle cx={x} cy={y} r={16 + 3 * Math.sin(t * 3 + i)} fill={HOT2} />
                        </g>
                      ))}
                    </g></g>
                  </svg>
                  <Tag x={680} y={150} o={a} text="男：「事実」" color={ICE} size={48} w={420} />
                  <Tag x={1420} y={150} o={b} text="女性：「気持ちや人間関係」" color={HOT} size={44} w={620} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 416：ジャッジせずに寄り添って聞く相手には、緊張がほどけて心を開く ===== */}
          <Shot t={t} w={[S('416') - 0.1, S('417') - 0.05]} enter="flip" exit="fade" cam={[1.0, 1.07, 0, -20]}>
            {(() => {
              const nj = P('416', 0.4, 0.6);
              const loosen = ramp(t, kw('416', '緊張', false), kw('416', 'ほどけて'));
              const open = ramp(t, kw('416', '心を開く', false) - 0.2, kw('416', '心を開く', false) + 0.9);
              const knot = 'M1220,520 C1100,460 1340,440 1260,560 C1180,660 1100,520 1250,500 C1380,480 1320,640 1200,600 C1120,570 1160,470 1280,520';
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={1240} cy={560} rx={300} ry={320} fill={mix12('#ff4d4d', HOT, loosen)} opacity={0.08 + 0.14 * open} style={{filter: 'blur(40px)'}} />
                    <Fig t={t} x={1240} y={840} s={1.9} color={WOMAN} female dir={-1} ph={0.9} droop={0.5 * (1 - loosen)} />
                    <path d={knot} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={loosen} opacity={1 - 0.4 * loosen} transform={`translate(${Math.sin(t * 20) * 3 * (1 - loosen)},130)`} />
                    {/* 開く心（左右の扉が開いて光が出る） */}
                    <g transform="translate(1240,380)" opacity={0.3 + 0.7 * Math.max(loosen, open)}>
                      <circle r={30 + 70 * open} fill={HOT2} opacity={0.5 * open} style={{filter: 'blur(16px)'}} />
                      <g transform={`translate(${-open * 34},0) rotate(${-open * 18})`}><path d="M0,-6 C-10,-22 -34,-14 -30,4 C-27,18 -8,28 0,38 Z" fill={HOT} transform="scale(1.6)" /></g>
                      <g transform={`translate(${open * 34},0) rotate(${open * 18})`}><path d="M0,-6 C10,-22 34,-14 30,4 C27,18 8,28 0,38 Z" fill={HOT} transform="scale(1.6)" /></g>
                    </g>
                    {/* 寄り添って聞く人（木づちは持たない） */}
                    <Fig t={t} x={800} y={840} s={1.8} color={MAN} ph={0.2} lean={0.25} />
                    <g opacity={nj}>
                      <Gavel x={560} y={440} s={0.9} col="rgba(243,236,224,0.5)" />
                      <line x1={440} y1={340} x2={680} y2={520} stroke={RED} strokeWidth={9} strokeLinecap="round" />
                    </g>
                  </svg>
                  <Tag x={680} y={220} o={nj} text="良い悪いをジャッジせず、寄り添って聞く" color={C.gold} size={38} w={780} />
                  <Tag x={1300} y={150} o={open} text="心を開く" color={HOT} size={44} w={300} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 417：（テロップの後ろ）木づちが打ち下ろされる ===== */}
          <Shot t={t} w={[S('417') - 0.05, S('418') - 0.05]} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>
              <Gavel x={1000} y={560} s={2.2} rot={-30 + 30 * Math.abs(Math.sin(t * 2.2))} col={RED} />
            </svg>
          </Shot>

          {/* ===== 418：ジャッジされた瞬間「恋愛対象外フォルダ」へ ===== */}
          <Shot t={t} w={[S('418') - 0.05, S('419') - 0.1]} enter="zoom" exit="whipR" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const fl = ramp(t, S('418') + 0.3, kw('418', 'フォルダ') + 0.1);
              const lid = ramp(t, kw('418', 'フォルダ') + 0.1, kw('418', 'フォルダ') + 0.6);
              const cx = 560 + (1060 - 560) * out3(fl), cy = 260 + (560 - 260) * fl * fl;
              const thud = t > kw('418', 'フォルダ') + 0.55 ? Math.exp(-(t - kw('418', 'フォルダ') - 0.55) * 6) : 0;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <g transform={`translate(0,${thud * 12})`}>
                      <NGFolder x={1060} y={650} s={1.5} fill={lid} lid={lid} />
                    </g>
                    {lid < 0.6 && (
                      <g transform={`translate(${cx},${cy}) rotate(${fl * 380 - 20}) scale(${1 - 0.4 * fl})`}>
                        <rect x={-110} y={-140} width={220} height={280} rx={16} fill="#1d243d" stroke={C.gold} strokeWidth={4} />
                        <Bust t={t} x={0} y={10} s={0.85} color={MAN} />
                        <text x={0} y={120} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink}>あなた</text>
                      </g>
                    )}
                  </svg>
                  <Tag x={1060} y={180} o={P('418', 0.2)} text="ジャッジされた瞬間" color={RED} size={40} w={460} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 419〜421：同じ場面なら、まずはこの一言 ===== */}
          <Shot t={t} w={[S('419') - 0.1, S('422') - 0.1]} enter="whipR" exit="whipL" cam={[1.0, 1.08, 0, -30]}>
            {(() => {
              const bad = P('420', 0, 0.35), x1 = ramp(t, E('420') - 0.4, E('420') + 0.1);
              const good = P('421', 0, 0.4);
              const lift = ramp(t, kw('421', '悔しいね', false), kw('421', '悔しいね', false) + 1);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Park t={t} v={hv} />
                    <Bust t={t} x={880} y={640} s={1.45} color={MAN} ph={0.4} bow={0.25 * good} />
                    <g transform={`translate(${-40 * lift},0)`}>
                      <Bust t={t} x={1240} y={650} s={1.38} color={mix12(mix12(WOMAN, ICE, 0.4), WOMAN, lift)} female ph={2} bow={-0.6 + 0.9 * lift} />
                    </g>
                    <BenchFront x={1065} y={760} w={700} />
                    {lift > 0 && [0, 1, 2].map((i) => {
                      const ph = (t * 0.35 + i / 3) % 1;
                      return <Heart key={i} x={1180 + Math.sin(ph * 6 + i) * 30} y={520 - ph * 220} s={0.6 + 0.3 * ph} color={HOT} o={lift * (1 - ph)} />;
                    })}
                  </svg>
                  <Tag x={1065} y={330} o={P('419', 0.1) * (1 - P('420', 0, 0.3))} text="同じ場面なら、まずはこの一言" color={C.gold} size={40} w={640} />
                  <Bub x={900} y={110} p={bad} lines={['「でも、先輩にも立場があるからね」']} size={36} col={ICE} who="ではなく" strike={x1} o={1 - 0.5 * good} />
                  <Bub x={1000} y={300} p={good} lines={['「え、みんなの前で？ それは悔しいね」']} size={46} col={C.goldHi} bg="rgba(60,40,20,0.92)" fg={C.goldHi} who="あなた" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 422：彼女の味方に立つ →「面倒なおじさん」から男として見られる側へ ===== */}
          <Shot t={t} w={[S('422') - 0.1, S('c5') + 0.1]} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const mv = ramp(t, S('422') + 0.3, kw('422', '味方に立つ') + 0.4);
              const mx = 860 + 420 * out3(mv);
              const flip = K('422', '魅力的', 0.3, 0.6);
              return sides(mx, mv > 0 && mv < 1 ? 1 : 0, mv, (
                <>
                  <Tag x={mx - 90} y={290} o={P('422', 0.1)} strike={K('422', '「面倒なおじさん」', 0, 0.6)} text="面倒なおじさん" color={ICE} size={40} w={420} />
                  <Tag x={mx - 90} y={370} o={flip} text="魅力的な男として見られる側" color={HOT} size={44} w={640} />
                </>
              ));
            })()}
          </Shot>

          {/* ===== c5：第5章の扉（地雷④が赤く光って揺れる） ===== */}
          <ChapterCard t={t} a={S('c5') - 0.05} b={E('c5') + 0.3} no="第5章　地雷④" num="5" title={['アドバイス', '女が本気で惚れる男は、これをしてこない']} size={68} color={RED} />
          <MineAlarm t={t} a={S('c5') - 0.05} b={E('c5') + 0.3} at={S('c5') + 0.35} n="④" />

          {/* ===== 501〜502：説教の地雷はよけた。その先に4つ目の地雷「アドバイス」 ===== */}
          <Shot t={t} w={[S('501') - 0.3, S('503') - 0.15]} enter="blur" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const xs = [520, 820, 1120, 1480];
              const names = ['共感だけ', '武勇伝', '説教', 'アドバイス'];
              const lit4 = K('501', 'アドバイス', 0.3);
              const pass3 = K('502', '説教', 0.2, 0.5);
              const mx = 380 + (1300 - 380) * out3(ramp(t, S('501'), E('502') - 0.6));
              const stop = t > E('502') - 0.6;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <path d="M300,800 L1800,800" stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                    <path d="M300,800 L1800,800" stroke={C.gold} strokeWidth={4} strokeDasharray="12 18" strokeDashoffset={-t * 40} opacity={0.4} />
                    {xs.map((x, i) => i < 3 ? (
                      <MineIcon key={i} x={x} y={770} s={0.85} col={C.gold} check={1} glow={i === 2 ? pass3 * (0.6 + 0.4 * Math.sin(t * 6)) : 0} />
                    ) : (
                      <g key={i}>
                        <ellipse cx={x} cy={800} rx={80} ry={14} fill="#1a1f30" />
                        <MineIcon x={x} y={770 + 30 * (1 - lit4)} s={1.1} col={mix12('#5d6273', NG12, lit4)} glow={lit4 * (0.6 + 0.4 * Math.sin(t * 8))} q={lit4 < 0.5} />
                      </g>
                    ))}
                    <Fig t={t} x={mx} y={800} s={1.6} color={MAN} walk={stop ? 0 : 1} ph={0.2} lean={stop ? -0.2 : 0.05} />
                  </svg>
                  {names.map((n, i) => <Tag key={i} x={xs[i]} y={860} o={i < 3 ? P('501', 0.1 * i) : lit4} text={n} color={i < 3 ? C.gold : NG12} size={i < 3 ? 30 : 38} w={300} />)}
                  <Tag x={1480} y={350} o={lit4} text="地雷④　アドバイス" color={NG12} size={50} w={560} />
                  <Tag x={820} y={190} o={pass3} text="説教はダメだと分かった男が、次にやりがち" color={C.gold} size={36} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 503：カフェ。彼女「仕事も家のこともバタバタで…」 ===== */}
          <Shot t={t} w={[S('503') - 0.15, S('504') - 0.1]} enter="whipL" exit="whipR" cam={[1.0, 1.07, 0, -20]}>
            {(() => {
              const spin = t * 1.6;
              const icons = [0, 1, 2, 3];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 窓と昼の光 */}
                    <rect x={420} y={330} width={1240} height={380} rx={8} fill="rgba(255,230,190,0.08)" stroke="rgba(243,236,224,0.35)" strokeWidth={4} />
                    <line x1={1040} y1={330} x2={1040} y2={710} stroke="rgba(243,236,224,0.35)" strokeWidth={4} />
                    <path d="M560,330 L760,330 L560,710 L420,710 Z" fill="rgba(255,240,210,0.06)" />
                    <Bust t={t} x={780} y={700} s={1.4} color={MAN} ph={0.4} />
                    <Bust t={t} x={1300} y={710} s={1.32} color={WOMAN} female ph={1.6} bow={-0.3} />
                    <rect x={560} y={790} width={980} height={22} rx={6} fill="#3a2a22" stroke="rgba(217,179,106,0.35)" strokeWidth={2} />
                    <rect x={620} y={812} width={860} height={120} fill="#1a1520" />
                    {[880, 1180].map((x, i) => (
                      <g key={i}>
                        <path d={`M${x - 30},752 L${x + 30},752 L${x + 24},790 L${x - 24},790 Z`} fill="#e9dcc0" />
                        <path d={`M${x + 30},762 q20,4 0,22`} fill="none" stroke="#e9dcc0" strokeWidth={5} />
                        {[0, 1].map((k) => <path key={k} d={`M${x - 8 + k * 16},740 q${6 * Math.sin(t * 3 + k)},-14 0,-28`} fill="none" stroke="rgba(243,236,224,0.4)" strokeWidth={3} />)}
                      </g>
                    ))}
                    {/* 頭のまわりを回る用事（仕事・家事） */}
                    {icons.map((i) => {
                      const a = spin + (i / 4) * Math.PI * 2;
                      const x = 1300 + Math.cos(a) * 240, y = 440 + Math.sin(a) * 60;
                      const o = P('503', 0.6 + i * 0.25);
                      return (
                        <g key={i} opacity={o}>
                          {i === 0 && <IconLaptop x={x} y={y} s={0.8} />}
                          {i === 1 && <IconWasher x={x} y={y} s={0.6} t={t} />}
                          {i === 2 && <IconPot x={x} y={y} s={0.8} t={t} />}
                          {i === 3 && <IconClock x={x} y={y} s={0.6} t={t} fast={1} />}
                        </g>
                      );
                    })}
                  </svg>
                  <Bub x={1180} y={110} p={P('503', 0.2)} lines={['「最近、仕事も家のこともバタバタで、', '全然自分の時間が取れないんです」']} size={38} col={WOMAN} who="女性" tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 504〜507：男の「解決策」カード3枚（朝30分は時計の図とカウントアップ） ===== */}
          <Shot t={t} w={[S('504') - 0.1, S('508') - 0.1]} enter="whipR" exit="zoom" cam={[1.0, 1.05, 0, -10]}>
            {(() => {
              const cards = [
                {at: S('505'), text: '「それなら、スマホを見る時間を減らせばいいよ」'},
                {at: S('506'), text: ''},
                {at: S('507'), text: '「家事は家電に任せて時短すればいいじゃない」'},
              ];
              const sw = ramp(t, S('506') + 0.3, S('506') + 1.6);
              const n30 = fmtNum(30 * out3(sw));
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Fig t={t} x={480} y={840} s={2.0} color={MAN} ph={0.3} reach={0.4 + 0.4 * P('504', 0.4) + 0.2 * Math.sin(t * 2)} />
                  </svg>
                  <Tag x={480} y={280} o={P('504', 0.1) * (1 - P('505', 0, 0.3))} text="男はついこう返す" color={C.gold} size={40} w={460} />
                  {cards.map((c, i) => {
                    const p = ramp(t, c.at - 0.1, c.at + 0.35);
                    if (p <= 0) return null;
                    const y = 150 + i * 230;
                    return (
                      <div key={i} style={{position: 'absolute', left: 700, top: y, width: 1080, height: 190, borderRadius: 22, background: 'rgba(20,26,48,0.94)', border: `3px solid ${ICE}`,
                        boxShadow: `0 12px 30px rgba(0,0,0,0.45), 0 0 24px ${ICE}33`, opacity: cl(p * 1.6), transform: `translateX(${(1 - out3(p)) * 300}px)`, display: 'flex', alignItems: 'center'}}>
                        <svg width={190} height={190} style={{flexShrink: 0}}>
                          {i === 0 && (
                            <g>
                              <IconPhone x={85} y={95} s={1.1} col={ICE} />
                              <path d={`M140,${70 + 8 * Math.sin(t * 4)} l0,50 m-16,-16 l16,16 l16,-16`} fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                            </g>
                          )}
                          {i === 1 && <IconClock x={95} y={95} s={1.25} t={t} sweep={out3(sw)} col={ICE} />}
                          {i === 2 && <IconWasher x={95} y={95} s={1.1} t={t} col={ICE} />}
                        </svg>
                        <div style={{fontFamily: SERIFB, fontSize: 36, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 1}}>
                          {i === 1 ? (
                            <>「朝<span style={{fontFamily: SERIF, fontSize: 64, color: C.goldHi, textShadow: `0 0 20px ${C.gold}`, margin: '0 4px'}}>{n30}</span>分早く起きるだけで変わるよ」</>
                          ) : c.text}
                        </div>
                      </div>
                    );
                  })}
                </>
              );
            })()}
          </Shot>

          {/* ===== 508〜510：親切のプレゼント → 「アウト」で割れる（510 はテロップの後ろ） ===== */}
          <Shot t={t} w={[S('508') - 0.1, S('511') - 0.1]} enter="zoom" exit="blur" cam={[1.0, 1.08, 0, -20]}>
            {(() => {
              const wrap = ramp(t, S('508') + 0.1, S('508') + 1.2);
              const kind = K('508', '親切', 0.3);
              const out = P('509', 0.35, 0.3);
              const crack = ramp(t, S('509') + 0.4, S('509') + 1.0);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={1060} cy={560} rx={360} ry={280} fill={mix12(HOT2, '#5d6273', crack)} opacity={0.14} style={{filter: 'blur(40px)'}} />
                    {[0, 1, 2].map((i) => {
                      const p = out3(wrap);
                      const x = 1240 + (1060 - 1240) * p + (i - 1) * 200 * (1 - p), y = 300 + i * 120 * (1 - p) + 260 * p;
                      return <rect key={i} x={x - 120 * (1 - 0.7 * p)} y={y - 40} width={240 * (1 - 0.7 * p)} height={80 * (1 - 0.6 * p)} rx={10} fill="rgba(20,26,48,0.9)" stroke={ICE} strokeWidth={3} opacity={1 - p} />;
                    })}
                    <g transform={`translate(${Math.sin(t * 40) * 8 * out * (1 - crack)},0)`} opacity={wrap} style={{filter: `grayscale(${crack})`}}>
                      <GiftBox x={1060} y={700} s={2.6 * (0.6 + 0.4 * out3(wrap))} />
                      {crack > 0 && <path d="M1000,520 L1040,580 L1010,620 L1070,690 L1040,720" fill="none" stroke="#fff" strokeWidth={6} opacity={crack} strokeLinecap="round" />}
                    </g>
                  </svg>
                  <Tag x={1060} y={180} o={P('508', 0.1)} text="女性を責めてはいない" color={C.gold} size={38} w={500} />
                  <Tag x={1060} y={790} o={kind} text="女性のためを思った親切な一言" color={HOT2} size={40} w={640} />
                  <Stamp x={1160} y={470} p={out} text="アウト" size={110} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 511：なぜ、親切がアウトなのか ===== */}
          <Shot t={t} w={[S('511') - 0.1, S('512') - 0.15]} enter="zoom" exit="whipL" cam={[1.02, 1.12]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}>
              <GiftBox x={700} y={640} s={1.8} />
              <path d="M860,560 L1180,560" stroke={C.goldHi} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-t * 60} />
              <path d="M1160,536 L1190,560 L1160,584" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinejoin="round" />
              <g transform="translate(1360,560)" stroke={RED} strokeWidth={22} strokeLinecap="round"><line x1={-70} y1={-70} x2={70} y2={70} /><line x1={70} y1={-70} x2={-70} y2={70} /></g>
              <text x={1030} y={380} textAnchor="middle" fontFamily={SERIF} fontSize={220} fill={C.goldHi} opacity={P('511', 0.1)} style={{filter: `drop-shadow(0 0 30px ${C.gold})`}} transform={`rotate(${Math.sin(t * 2) * 4},1030,300)`}>？</text>
            </svg>
            <Tag x={700} y={780} o={1} text="親切" color={HOT2} size={40} w={260} />
            <Tag x={1360} y={780} o={1} text="アウト" color={RED} size={40} w={260} />
          </Shot>

          {/* ===== 512〜513：女性257人の実験（点の格子とカウントアップ）→ はっきり分かる手助けは動揺を強める／さりげない形だけが効く ===== */}
          <Shot t={t} w={[S('512') - 0.15, S('514') - 0.1]} enter="whipL" exit="whipR" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const cnt = ramp(t, S('512') + 0.6, S('512') + 2.6);
              const phB = ramp(t, kw('512', '「助けて', false) - 0.2, kw('512', '「助けて', false) + 0.4);
              const worse = ramp(t, kw('512', 'かえって', false), kw('512', 'かえって', false) + 1.2);
              const right = ramp(t, E('512') - 0.6, E('512'));
              const n = Math.round(257 * out3(cnt));
              const dots = Array.from({length: 257}, (_, i) => i);
              return (
                <>
                  {/* A：257人 */}
                  <div style={{position: 'absolute', inset: 0, opacity: 1 - phB}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      {dots.map((i) => {
                        const c = i % 19, r = Math.floor(i / 19);
                        const on = i < n;
                        return <circle key={i} cx={420 + c * 34} cy={260 + r * 36} r={on ? 11 : 4} fill={on ? WOMAN : 'rgba(243,236,224,0.2)'} opacity={on ? 0.85 + 0.15 * Math.sin(t * 3 + i) : 1} />;
                      })}
                    </svg>
                    <div style={{position: 'absolute', left: 1180, top: 330, width: 600, textAlign: 'center', fontFamily: SERIF, color: C.ink}}>
                      <div style={{fontFamily: SANS, fontSize: 38, letterSpacing: 8, color: C.dim, marginBottom: 6}}>女性</div>
                      <span style={{fontSize: 200, color: C.goldHi, textShadow: `0 0 40px ${C.gold}55`}}>{fmtNum(257 * out3(cnt))}</span>
                      <span style={{fontSize: 80, marginLeft: 10}}>人</span>
                    </div>
                    <Tag x={1480} y={200} o={P('512', 0.1)} text="アメリカの研究チームの実験" color={C.gold} size={36} w={560} />
                  </div>
                  {/* B：2つの手助け */}
                  <div style={{position: 'absolute', inset: 0, opacity: phB}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      <rect x={330} y={180} width={680} height={700} rx={24} fill="rgba(255,77,77,0.05)" stroke="rgba(255,77,77,0.45)" strokeWidth={3} />
                      <rect x={1090} y={180} width={680} height={700} rx={24} fill="rgba(255,122,154,0.05)" stroke={C.goldHi} strokeWidth={3 + 3 * right} opacity={0.3 + 0.7 * right} />
                      {/* 左：はっきり分かる手助け（大きな手とスポットライト） */}
                      <path d="M670,250 L520,840 L820,840 Z" fill="#fff" opacity={0.07} />
                      <Fig t={t} x={670} y={840} s={1.45} color={WOMAN} female ph={0.5} droop={0.4 * worse} />
                      <Hand x={790 + Math.sin(t * 2) * 8} y={430 + Math.sin(t * 1.5) * 6} s={1.15} rot={28} />
                      <Wave x={420} y={330} w={500} amp={10 + 46 * worse} t={t} col={RED} jag />
                      {/* 右：さりげない形（手は影の中） */}
                      <g opacity={right}>
                        <Fig t={t} x={1430} y={840} s={1.45} color={WOMAN} female dir={-1} ph={1.5} />
                        <Hand x={1250} y={740} s={0.7} rot={-150} dashed o={0.45} />
                        <Wave x={1180} y={330} w={500} amp={8} t={t} col={HOT} />
                      </g>
                    </svg>
                    <Tag x={670} y={190} o={phB} text="「助けていますよ」と分かる手助け" color={RED} size={32} w={660} />
                    <Tag x={670} y={900} o={worse} text="動揺が、かえって強くなる" color={RED} size={36} w={560} />
                    <Tag x={1430} y={190} o={right} text="さりげない形" color={C.goldHi} size={36} w={400} />
                    <Tag x={1430} y={900} o={right} text="動揺が和らぐ" color={HOT} size={36} w={400} />
                  </div>
                </>
              );
            })()}
          </Shot>

          {/* ===== 514：「こうすればいいよ」が、彼女の耳には「上から目線のダメ出し」に届く ===== */}
          <Shot t={t} w={[S('514') - 0.1, S('515') - 0.1]} enter="whipR" exit="whipL" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const go = ramp(t, S('514') + 1.2, kw('514', '「君は', false));
              const turned = kw('514', '「君は', false);
              const red = ramp(t, turned - 0.2, turned + 0.3);
              const ue = K('514', '上から目線', 0.2);
              const path = 'M840,300 C1000,260 1120,360 1180,470 C1230,560 1300,560 1360,540';
              const bx = 840 + (1360 - 840) * go, by = 300 + Math.sin(go * Math.PI) * 120 + (540 - 300) * go * go;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 高い台（上から目線） */}
                    <rect x={360} y={480} width={420} height={360} rx={6} fill="#1c2236" stroke="rgba(243,236,224,0.25)" strokeWidth={3} />
                    <Fig t={t} x={570} y={480} s={1.5} color={MAN} ph={0.3} reach={0.5} lean={0.15} />
                    <line x1={300} y1={840} x2={1800} y2={840} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
                    <Fig t={t} x={1460} y={840} s={1.55} color={mix12(WOMAN, ICE, red * 0.5)} female dir={-1} ph={1.2} droop={0.5 * red} />
                    <path d={path} fill="none" stroke="rgba(243,236,224,0.3)" strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-t * 50} />
                    {/* 彼女の耳のフィルター */}
                    <g transform="translate(1180,470)">
                      <ellipse rx={46} ry={70} fill="none" stroke={RED} strokeWidth={6} opacity={0.4 + 0.6 * red} />
                      <ellipse rx={30} ry={50} fill={RED} opacity={0.1 + 0.2 * red} />
                    </g>
                    {go > 0 && go < 1 && <circle cx={bx} cy={by} r={18} fill={mix12(C.goldHi, RED, red)} style={{filter: `drop-shadow(0 0 16px ${mix12(C.goldHi, RED, red)})`}} />}
                  </svg>
                  <Bub x={900} y={110} p={P('514', 0.1)} lines={['「こうすればいいよ」']} size={44} col={C.goldHi} bg="rgba(60,40,20,0.92)" fg={C.goldHi} who="あなた（善意）" o={1 - 0.4 * red} />
                  <Bub x={1430} y={190} p={red} lines={['「君は、そんなことも', '思いつかないんだね」']} size={42} col={RED} bg="rgba(60,14,22,0.94)" fg="#ffd9d9" who="女性の耳に届く言葉" tail="r" />
                  <Tag x={1040} y={660} o={ue} text="上から目線のダメ出し" color={RED} size={40} w={480} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 515：その解決策は、彼女がとっくに考えている ===== */}
          <Shot t={t} w={[S('515') - 0.1, S('516') - 0.1]} enter="whipL" exit="zoom" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const chk = [0, 1, 2].map((i) => ramp(t, S('515') + 0.3 + i * 0.3, S('515') + 0.6 + i * 0.3));
              const late = ramp(t, kw('515', 'とっくに', false) - 0.6, kw('515', 'とっくに', false) + 0.4);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <Cloud x={1200} y={380} w={760} h={320} col={WOMAN} />
                    {[0, 1, 2].map((i) => {
                      const x = 990 + i * 210;
                      return (
                        <g key={i}>
                          {i === 0 && <IconPhone x={x} y={380} s={1} col={WOMAN} />}
                          {i === 1 && <IconClock x={x} y={380} s={0.9} t={t} sweep={1} col={WOMAN} />}
                          {i === 2 && <IconWasher x={x} y={380} s={0.9} t={t} col={WOMAN} />}
                          <g transform={`translate(${x + 50},${330}) scale(${chk[i]})`}>
                            <circle r={24} fill={C.gold} />
                            <path d="M-10,0 L-3,8 L11,-9" fill="none" stroke="#10131f" strokeWidth={5} strokeLinecap="round" />
                          </g>
                        </g>
                      );
                    })}
                    {[0, 1].map((i) => <circle key={i} cx={1300 + i * 40} cy={600 + i * 50} r={22 - i * 8} fill="rgba(20,26,48,0.92)" stroke={WOMAN} strokeWidth={3} />)}
                    <Fig t={t} x={1420} y={850} s={1.4} color={WOMAN} female dir={-1} ph={0.4} />
                    {/* 遅れて届く男のカード */}
                    {[0, 1, 2].map((i) => {
                      const p = ramp(t, S('515') + 1.2 + i * 0.2, S('515') + 2.0 + i * 0.2);
                      const x = 360 + 300 * out3(p), y = 520 + i * 90 + 60 * late;
                      return <rect key={i} x={x} y={y} width={200} height={64} rx={10} fill="rgba(20,26,48,0.9)" stroke={ICE} strokeWidth={3} opacity={p * (1 - 0.6 * late)} transform={`rotate(${late * (8 + i * 6)},${x + 100},${y + 32})`} />;
                    })}
                    <Fig t={t} x={460} y={850} s={1.5} color={MAN} ph={0.3} reach={0.5} />
                  </svg>
                  <Tag x={1200} y={150} o={P('515', 0.2)} text="あなたに言われる前に" color={WOMAN} size={38} w={480} />
                  <Tag x={1120} y={890} o={late} text="女性自身がとっくに考えている" color={C.goldHi} size={40} w={640} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 516：子ども扱い・上から目線（大きな男と小さな彼女） ===== */}
          <Shot t={t} w={[S('516') - 0.1, S('517') - 0.1]} enter="zoom" exit="whipR" cam={[1.04, 1.0, 0, 0, 0, 10]}>
            {(() => {
              const loom = P('516', 0, 1.2);
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <ellipse cx={1250} cy={760} rx={260} ry={120} fill={ICE} opacity={0.08} style={{filter: 'blur(30px)'}} />
                    <line x1={300} y1={880} x2={1800} y2={880} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
                    <Fig t={t} x={720} y={880} s={2.4 + 1.0 * out3(loom)} color={MAN} ph={0.3} lean={0.35 * loom} reach={0.55 * loom} o={0.92} />
                    <Fig t={t} x={1200} y={880} s={1.15} color={mix12(WOMAN, ICE, 0.5)} female dir={-1} ph={1.0} droop={0.8} />
                  </svg>
                  <Bub x={1430} y={170} p={K('516', '「うわ', 0.1)} lines={['「うわ、子ども扱いされてる」']} size={40} col={ICE} who="女性の頭の中" tail="r" />
                  <Bub x={1480} y={370} p={K('516', '「上から', 0.1)} lines={['「上から目線でうざいな」']} size={40} col={ICE} tail="r" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 517〜519：指摘も同じ（赤い矢が彼女に刺さる） ===== */}
          <Shot t={t} w={[S('517') - 0.1, S('520') - 0.1]} enter="whipR" exit="iris" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const hits = [S('518') + 0.5, S('519') + 0.5];
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <line x1={300} y1={850} x2={1800} y2={850} stroke="rgba(243,236,224,0.22)" strokeWidth={2} />
                    <Fig t={t} x={560} y={850} s={1.8} color={MAN} ph={0.3} reach={0.7} lean={0.1} />
                    <Fig t={t} x={1420} y={850} s={1.7} color={mix12(WOMAN, ICE, 0.6)} female dir={-1} ph={1.1} droop={0.6} />
                    {hits.map((h, i) => {
                      const p = ramp(t, h - 0.45, h);
                      if (p <= 0) return null;
                      const y = 560 + i * 90;
                      const x = 700 + (1360 - 700) * out3(p);
                      const imp = t >= h ? Math.exp(-(t - h) * 4) : 0;
                      return (
                        <g key={i}>
                          <line x1={700} y1={y} x2={x} y2={y} stroke={RED} strokeWidth={6} opacity={0.4} />
                          <path d={`M${x - 30},${y - 20} L${x + 6},${y} L${x - 30},${y + 20}`} fill="none" stroke={RED} strokeWidth={8} strokeLinejoin="round" />
                          {imp > 0.02 && <circle cx={1380} cy={y} r={30 + 60 * (1 - imp)} fill="none" stroke={RED} strokeWidth={5} opacity={imp} />}
                          {t >= h && <g transform={`translate(1400,${y - 160}) rotate(${i ? 8 : -6})`}><line x1={-16} y1={-16} x2={16} y2={16} stroke={RED} strokeWidth={7} /><line x1={16} y1={-16} x2={-16} y2={16} stroke={RED} strokeWidth={7} /></g>}
                        </g>
                      );
                    })}
                  </svg>
                  <Tag x={960} y={150} o={P('517', 0.1) * (1 - P('518', 0, 0.3))} text="指摘も同じ" color={RED} size={50} w={400} />
                  <Bub x={860} y={150} p={P('518', 0, 0.35)} lines={['「それ、要領が悪いんじゃない？」']} size={40} col={RED} bg="rgba(60,14,22,0.94)" fg="#ffd9d9" who="あなた" />
                  <Bub x={940} y={340} p={P('519', 0, 0.35)} lines={['「その考え方は、ちょっと甘いよ」']} size={40} col={RED} bg="rgba(60,14,22,0.94)" fg="#ffd9d9" who="あなた" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 520〜521：彼女の中で「審査員」になる（審査員席と舞台）。最後に彼女は舞台を去る ===== */}
          <Shot t={t} w={[S('520') - 0.1, duration + 1]} enter="iris" exit="fade" cam={[1.0, 1.07, 0, -20]}>
            {(() => {
              const paddle = K('520', '「審査員」', 0.4, 0.5);
              const leave = ramp(t, E('521') + 0.3, duration);
              const sx = 1380 + 520 * leave;
              return (
                <>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* 舞台とスポットライト */}
                    <path d="M1300,140 L1110,840 L1650,840 L1460,140 Z" fill="#fff" opacity={0.06 + 0.02 * Math.sin(t * 2)} />
                    <ellipse cx={1380} cy={840} rx={280} ry={34} fill="#fff" opacity={0.1} />
                    <rect x={1000} y={840} width={800} height={40} fill="#1c2236" stroke="rgba(243,236,224,0.25)" strokeWidth={2} />
                    <Fig t={t} x={sx} y={840} s={1.6} color={mix12(WOMAN, ICE, 0.5)} female dir={leave > 0 ? 1 : -1} walk={leave > 0 ? 1 : 0} ph={0.8} droop={0.4} />
                    {/* 審査員席 */}
                    <Bust t={t} x={620} y={640} s={1.3} color={MAN} ph={0.3} bow={0.15} />
                    <rect x={360} y={690} width={540} height={170} rx={8} fill="#2a2234" stroke={C.gold} strokeWidth={3} />
                    <rect x={500} y={730} width={260} height={70} rx={6} fill="#120e18" stroke={C.gold} strokeWidth={2} />
                    <text x={630} y={780} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={C.goldHi} letterSpacing={6}>審査員</text>
                    <g transform={`translate(780,${690 - 220 * paddle}) rotate(${-8 + 4 * Math.sin(t * 2)})`} opacity={paddle}>
                      <rect x={-6} y={0} width={12} height={160} fill="#5a3a24" />
                      <rect x={-80} y={-110} width={160} height={120} rx={12} fill="#f3ece0" stroke={RED} strokeWidth={5} />
                      <g transform="translate(0,-50)" stroke={RED} strokeWidth={14} strokeLinecap="round"><line x1={-34} y1={-34} x2={34} y2={34} /><line x1={34} y1={-34} x2={-34} y2={34} /></g>
                    </g>
                  </svg>
                  <Tag x={1380} y={160} o={P('520', 0.3) * (1 - leave)} text="女性の中で" color={ICE} size={36} w={320} />
                </>
              );
            })()}
          </Shot>
        </AbsoluteFill>

        <Frost k={cold * (1 - dim)} />

        {/* 012：彼女の気持ちメーター（左端）と地雷トラッカー（右上） */}
        <HeartMeter t={t} o={meterO} v={hv} />
        <MineHUD t={t} o={mineO} cur={ch5 ? 4 : 3} shown={ch5 ? 4 : 3} />

        {/* 強調テロップ */}
        {TEL.map((x, i) => <Telop12 key={i} t={t} x={x} />)}

        <Subs t={t} subs={subs} telops={[...TEL.map(t12win), ...HIDE]} quoteColor={C.goldHi} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rikutsu12C: React.FC<Body12CProps> = (p) => {
  useFonts();
  return <Body12C {...p} />;
};
