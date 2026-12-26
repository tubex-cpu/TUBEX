// 恋と欲の化学 rikutsu-021「「ご飯行こう」より女が食いつく誘い方」の部品。
// 社長 2026-12-15「019の動画を元に、編集スタイルに視聴者が飽きないように今持てる最高の力で021の動画編集を始めて」。
// 019 の映画の質感（粒・色の階調・レンズの光・シネスコ）と案内役（フラスコの液体の色の2頭身）を引き継ぎ、021 で初めて使う演出を足す：
//  ①加点・減点のスコア表示（ScoreHUD・ScorePop）：本編の「誘い方は減点回避、普段の振る舞いが加点」を画面の点数で見せる
//  ②客観カメラ（MetaCam）：「メタ視点」を、ファインダーの枠・REC の赤丸・カメラのオン／オフで見せる
//  ③判子テロップ（Stamp・Telop21 の stamp）：「論外」「アウト」などを赤い判子で押す
// 絵はすべて SVG/HTML の自作。人影は顔なし。アプリ名・ロゴは描かない。数字は台本にあるものだけ。
// 社長 2026-12-14「画面下段字幕とイラストは被せないように」：絵と文字は y≦880（字幕は y≒950〜1010）。
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SANS, SERIF, SERIFB, cl, ramp, out3, rng, Fig, MAN, WOMAN} from '../rikutsu10/Kit10';
import {AMBER, TEAL, KEY19, KEY19B, SILVER, LIQ, win, Telop19, T19, Bokeh} from '../rikutsu19/Kit19';
import {FLOOR, Txt} from '../rikutsu19/Scenes19';

export const RED21 = '#ff3b4e', GOOD21 = '#ffcf6a', COOL21 = '#7fb4ff';
const svgWrap = (children: React.ReactNode, o = 1) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>{children}</svg>;

// ---------- 背景 ----------
/** 夜のオフィス：窓の外の街の灯り、机の列、天井の蛍光灯 */
export const Office: React.FC<{t: number; dim?: number; warm?: number}> = ({t, dim = 0, warm = 0}) => {
  const lights = useMemo(() => {
    const r = rng(21);
    return Array.from({length: 90}, () => ({x: r() * 1920, y: 140 + r() * 320, w: 6 + r() * 14, h: 4 + r() * 10, ph: r() * 6, c: r() > 0.7 ? AMBER : '#cfe3ff'}));
  }, []);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #0a1020 0%, #121a2c 55%, #1a1f2b 100%)`}}>
      {svgWrap(
        <>
          {/* 窓 */}
          <rect x={80} y={110} width={1760} height={400} fill="#060a16" />
          {lights.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.w} height={l.h} fill={l.c} opacity={0.25 + 0.25 * Math.sin(t * 0.6 + l.ph)} />)}
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={80 + i * 440} y={110} width={10} height={400} fill="#1d2437" />)}
          <rect x={80} y={500} width={1760} height={14} fill="#1d2437" />
          {/* 天井の灯り */}
          {[360, 960, 1560].map((x, i) => <rect key={i} x={x - 160} y={60} width={320} height={10} rx={5} fill="#e8f0ff" opacity={0.55} style={{filter: 'blur(1px)'}} />)}
          {/* 机の列 */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={120 + i * 600} y={690} width={480} height={22} rx={6} fill="#2a3246" />
              <rect x={150 + i * 600} y={712} width={16} height={150} fill="#222838" />
              <rect x={570 + i * 600} y={712} width={16} height={150} fill="#222838" />
              <rect x={260 + i * 600} y={600} width={170} height={96} rx={8} fill="#0d1322" stroke="#3a4560" strokeWidth={4} />
              <rect x={268 + i * 600} y={608} width={154} height={80} rx={4} fill={TEAL} opacity={0.12 + 0.04 * Math.sin(t * 2 + i)} />
            </g>
          ))}
          <rect x={0} y={860} width={1920} height={220} fill="#0c1019" />
        </>,
      )}
      <AbsoluteFill style={{background: `rgba(${warm > 0 ? '40,20,5' : '2,4,10'},${0.25 + 0.45 * dim})`}} />
    </AbsoluteFill>
  );
};

/** 夜の飲食店：提灯の灯り、カウンター */
export const Izakaya: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #1c0f08 0%, #2a160b 60%, #120a06 100%)'}}>
    <Bokeh t={t} seed={33} o={0.9} y0={60} y1={420} col={[AMBER, '#ffd9a0', '#ff8a40']} />
    {svgWrap(
      <>
        {[260, 700, 1220, 1660].map((x, i) => (
          <g key={i} transform={`translate(${x},${150 + Math.sin(t * 1.2 + i) * 4})`}>
            <line x1={0} y1={-150} x2={0} y2={-40} stroke="#3b2414" strokeWidth={4} />
            <ellipse cx={0} cy={0} rx={52} ry={68} fill="#d2462c" opacity={0.9} />
            <ellipse cx={0} cy={0} rx={52} ry={68} fill={AMBER} opacity={0.25 + 0.1 * Math.sin(t * 3 + i)} style={{filter: 'blur(14px)'}} />
            {[-40, -14, 14, 40].map((y) => <line key={y} x1={-48} y1={y} x2={48} y2={y} stroke="#7a1f12" strokeWidth={3} opacity={0.6} />)}
          </g>
        ))}
        <rect x={0} y={700} width={1920} height={36} fill="#5a3418" />
        <rect x={0} y={736} width={1920} height={130} fill="#2b170b" />
        <rect x={0} y={860} width={1920} height={220} fill="#120a06" />
      </>,
    )}
    <AbsoluteFill style={{background: `rgba(10,4,0,${0.15 + 0.5 * dim})`}} />
  </AbsoluteFill>
);

// ---------- ①加点・減点のスコア ----------
/** 右上の点数板。plus（加点）・minus（減点）は 0〜1 の棒の長さ。label で状態の一言 */
export const ScoreHUD: React.FC<{t: number; plus: number; minus: number; o?: number; label?: string; x?: number; y?: number}> = ({t, plus, minus, o = 1, label, x = 1390, y = 70}) => {
  if (o <= 0) return null;
  const bar = (v: number, col: string, yy: number, name: string, sign: string) => (
    <div style={{position: 'absolute', left: 0, top: yy, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 92, fontFamily: SANS, fontSize: 28, letterSpacing: 4, color: col}}>{name}</div>
      <div style={{width: 300, height: 22, borderRadius: 12, background: 'rgba(216,221,232,0.14)', overflow: 'hidden'}}>
        <div style={{width: `${cl(v) * 100}%`, height: '100%', borderRadius: 12, background: col, boxShadow: `0 0 18px ${col}`}} />
      </div>
      <div style={{fontFamily: SERIF, fontSize: 34, color: col, width: 40}}>{sign}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 470, height: label ? 170 : 128, opacity: o, borderRadius: 20, background: 'rgba(8,12,24,0.78)', border: '2px solid rgba(255,236,200,0.22)', padding: '18px 22px', boxSizing: 'border-box', transform: `translateY(${(1 - o) * -20}px)`}}>
      <div style={{position: 'relative', height: 100}}>
        {bar(plus, GOOD21, 0, '加点', '+')}
        {bar(minus, RED21, 50, '減点', '−')}
      </div>
      {label && <div style={{fontFamily: SANS, fontSize: 26, color: SILVER, letterSpacing: 3, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
};
/** 点数が飛び出す（「＋加点」「−減点」） */
export const ScorePop: React.FC<{t: number; at: number; x: number; y: number; text: string; good?: boolean; size?: number}> = ({t, at, x, y, text, good = true, size = 64}) => {
  const q = cl((t - at) / 1.4);
  if (q <= 0 || q >= 1) return null;
  const o = Math.min(1, q * 6) * (1 - ramp(q, 0.7, 1));
  const col = good ? GOOD21 : RED21;
  return <Txt x={x} y={y - out3(q) * 90} size={size * (0.8 + 0.2 * out3(cl(q * 4)))} col={col} font={SERIF} o={o}>{text}</Txt>;
};
/** 加点がたまる瓶。fill：0〜1、burst：吹き飛ぶ（0〜1） */
export const Jar: React.FC<{t: number; x: number; y: number; fill: number; burst?: number; label?: string; s?: number}> = ({t, x, y, fill, burst = 0, label = '加点', s = 1}) => {
  const coins = useMemo(() => {
    const r = rng(7);
    return Array.from({length: 26}, (_, i) => ({cx: -70 + r() * 140, cy: -20 - r() * 260, vx: (r() - 0.5) * 900, vy: -300 - r() * 500, rot: r() * 360, i}));
  }, []);
  const lvl = 280 * cl(fill) * (1 - out3(burst));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-110,-300 L110,-300 L110,-20 Q110,10 80,10 L-80,10 Q-110,10 -110,-20 Z" fill="rgba(216,221,232,0.08)" stroke="rgba(216,221,232,0.55)" strokeWidth={5} />
      <rect x={-104} y={4 - lvl} width={208} height={lvl} rx={14} fill={GOOD21} opacity={0.75} />
      {coins.map((c) => {
        const inside = c.cy > -lvl;
        if (!inside && burst <= 0) return null;
        const b = out3(burst);
        const px = c.cx + c.vx * b, py = c.cy + c.vy * b + 900 * b * b;
        return <circle key={c.i} cx={px} cy={py} r={14} fill={GOOD21} stroke="#a8781e" strokeWidth={3} opacity={burst > 0 ? 1 - ramp(burst, 0.6, 1) : 0.95} />;
      })}
      <text x={0} y={70} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={36} fill={GOOD21} letterSpacing={6}>{label}</text>
      {burst > 0 && burst < 0.6 && <circle cx={0} cy={-150} r={60 + 500 * burst} fill="none" stroke={RED21} strokeWidth={10 * (1 - burst)} opacity={1 - burst * 1.6} />}
    </g>
  );
};

// ---------- ②客観カメラ（メタ視点） ----------
/** ファインダーの枠。on：1＝録画中（REC）、0＝オフ（砂嵐と「CAMERA OFF」） */
export const MetaCam: React.FC<{t: number; f: number; on: number; o?: number; label?: string}> = ({t, f, on, o = 1, label = '客観カメラ'}) => {
  if (o <= 0) return null;
  const corner = (x: number, y: number, sx: number, sy: number) => <path d={`M${x},${y + sy * 70} L${x},${y} L${x + sx * 70},${y}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.85} />;
  const blink = Math.floor(t * 2) % 2 === 0;
  const off = 1 - on;
  return (
    <AbsoluteFill style={{opacity: o, pointerEvents: 'none'}}>
      {off > 0 && (
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: off * 0.9}}>
          <filter id={`snow${f % 5}`}><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={f % 5} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width={1920} height={1080} filter={`url(#snow${f % 5})`} opacity={0.55} />
          <rect width={1920} height={1080} fill="#000" opacity={0.45} />
        </svg>
      )}
      {svgWrap(
        <>
          {corner(140, 120, 1, 1)}{corner(1780, 120, -1, 1)}{corner(140, 860, 1, -1)}{corner(1780, 860, -1, -1)}
          <line x1={940} y1={490} x2={980} y2={490} stroke="#fff" strokeWidth={3} opacity={0.6 * on} />
          <line x1={960} y1={470} x2={960} y2={510} stroke="#fff" strokeWidth={3} opacity={0.6 * on} />
          <circle cx={200} cy={180} r={14} fill={RED21} opacity={on * (blink ? 1 : 0.25)} />
        </>,
      )}
      <div style={{position: 'absolute', left: 226, top: 160, fontFamily: SANS, fontSize: 34, letterSpacing: 6, color: on > 0.5 ? '#fff' : SILVER}}>{on > 0.5 ? 'REC' : 'CAMERA OFF'}</div>
      <div style={{position: 'absolute', right: 200, top: 160, fontFamily: SANS, fontSize: 30, letterSpacing: 6, color: SILVER}}>{label}</div>
    </AbsoluteFill>
  );
};

// ---------- ③判子 ----------
/** 赤い判子：at で押される（大きく→縮む＋少し揺れる） */
export const Stamp: React.FC<{t: number; at: number; x: number; y: number; text: string; size?: number; rot?: number; to?: number; col?: string}> = ({t, at, x, y, text, size = 110, rot = -12, to = 1e9, col = RED21}) => {
  const q = cl((t - at) / 0.28);
  if (q <= 0 || t > to) return null;
  const sc = 2.2 - 1.2 * out3(q);
  const shake = q >= 1 ? Math.sin((t - at) * 60) * Math.exp(-(t - at - 0.28) * 10) * 6 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translate(${shake}px,0) rotate(${rot}deg) scale(${sc})`, opacity: cl(q * 3) * (1 - ramp(t, to - 0.3, to)),
      border: `${size * 0.07}px solid ${col}`, borderRadius: size * 0.12, padding: `${size * 0.06}px ${size * 0.2}px`, fontFamily: SERIFB, fontSize: size, color: col, letterSpacing: size * 0.08, whiteSpace: 'nowrap', lineHeight: 1.1,
      boxShadow: `0 0 30px ${col}55`, mixBlendMode: 'screen'}}>
      {text}
    </div>
  );
};

// ---------- 答案用紙（名前の欄と点数） ----------
export const Exam: React.FC<{t: number; a: number; name: number; score?: string; x?: number; y?: number}> = ({t, a, name, score = '0点', x = 960, y = 470}) => {
  const p = out3(ramp(t, a, a + 0.6));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 760, height: 640, transform: `translate(-50%,-50%) rotate(${-3 + (1 - p) * 8}deg) translateY(${(1 - p) * 120}px)`, opacity: p,
      background: '#f4efe4', borderRadius: 8, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', padding: '36px 46px', boxSizing: 'border-box'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, borderBottom: '3px solid #b9b0a0', paddingBottom: 18}}>
        <div style={{fontFamily: SANS, fontSize: 32, color: '#4a4033', letterSpacing: 6}}>名前</div>
        <div style={{flex: 1, height: 54, border: '3px solid #8f8576', borderRadius: 6, position: 'relative'}}>
          <div style={{position: 'absolute', left: 14, top: 4, fontFamily: SERIFB, fontSize: 40, color: '#1b2a6b', clipPath: `inset(0 ${(1 - cl(name)) * 100}% 0 0)`}}>おとな の おとこ</div>
        </div>
      </div>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{height: 3, background: '#d6cfc1', margin: '58px 0 0'}} />)}
      <div style={{position: 'absolute', right: 40, bottom: 34, fontFamily: SERIF, fontSize: 120, color: RED21, transform: 'rotate(-8deg)', opacity: ramp(t, a + 1.2, a + 1.6)}}>{score}</div>
    </div>
  );
};

// ---------- 恋愛対象外フォルダ ----------
export const Folder: React.FC<{t: number; at: number; x?: number; y?: number; label?: string; card?: string}> = ({t, at, x = 960, y = 560, label = '恋愛対象外', card = 'あなた'}) => {
  const q = cl((t - at) / 1.2);
  const cy = -420 + out3(q) * 380;
  return (
    <>
      {svgWrap(
        <g transform={`translate(${x},${y})`}>
          <path d="M-260,-120 L-120,-120 L-90,-160 L260,-160 L260,200 L-260,200 Z" fill="#3a3f52" />
          <g opacity={q > 0.75 ? 0 : 1}>
            <rect x={-150} y={cy - 70} width={300} height={140} rx={14} fill="#f4efe4" />
            <text x={0} y={cy + 14} textAnchor="middle" fontFamily="RSerifB, serif" fontSize={48} fill="#1a1426">{card}</text>
          </g>
          <path d="M-280,-90 L280,-90 L250,220 L-250,220 Z" fill="#555c74" />
          <text x={0} y={90} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={56} fill="#e6e9f2" letterSpacing={8}>{label}</text>
        </g>,
      )}
    </>
  );
};

// ---------- 時計（終わりの時間） ----------
export const Clock21: React.FC<{t: number; x: number; y: number; r?: number; mins: number; p: number; label?: string; o?: number}> = ({t, x, y, r = 210, mins, p, label, o = 1}) => {
  const ang = (mins / 60) * 360 * cl(p);
  const a2 = (ang - 90) * (Math.PI / 180);
  const ex = Math.cos(a2) * r * 0.92, ey = Math.sin(a2) * r * 0.92;
  const big = ang > 180 ? 1 : 0;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r} fill="rgba(12,16,30,0.85)" stroke="rgba(255,236,200,0.6)" strokeWidth={8} />
      {ang > 0.5 && <path d={`M0,0 L0,${-r * 0.92} A${r * 0.92},${r * 0.92} 0 ${big} 1 ${ex},${ey} Z`} fill={GOOD21} opacity={0.4} />}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * 0.94} y2={-Math.cos(a) * r * 0.94} stroke={SILVER} strokeWidth={i % 3 ? 4 : 8} />;
      })}
      <line x1={0} y1={0} x2={ex * 0.95} y2={ey * 0.95} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.55} stroke={AMBER} strokeWidth={14} strokeLinecap="round" transform={`rotate(${Math.sin(t * 0.1) * 2})`} />
      <circle r={14} fill="#fff" />
      {label && <text x={0} y={r + 70} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={44} fill={GOOD21} letterSpacing={6}>{label}</text>}
    </g>
  );
};

// ---------- 横目で見ている目 ----------
export const SideEye: React.FC<{t: number; x: number; y: number; s?: number; look?: number; o?: number}> = ({t, x, y, s = 1, look = 1, o = 1}) => {
  const blinkPh = (t + 0.4) % 4.1;
  const lid = blinkPh < 0.16 ? Math.sin((blinkPh / 0.16) * Math.PI) : 0;
  const ix = 60 * look + Math.sin(t * 0.7) * 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><clipPath id="eyeclip"><path d="M-200,0 Q0,-130 200,0 Q0,130 -200,0 Z" /></clipPath></defs>
      <path d="M-200,0 Q0,-130 200,0 Q0,130 -200,0 Z" fill="#e9e4da" />
      <g clipPath="url(#eyeclip)">
        <circle cx={ix} cy={0} r={70} fill="#4b3424" />
        <circle cx={ix} cy={0} r={34} fill="#0b0806" />
        <circle cx={ix + 20} cy={-22} r={12} fill="#fff" opacity={0.9} />
        <rect x={-210} y={-140} width={420} height={140 * lid + 40} fill="#c9a58a" transform={`translate(0,${-40 + 0})`} />
      </g>
      <path d="M-200,0 Q0,-130 200,0" stroke="#2a1a12" strokeWidth={10} fill="none" />
      {[-150, -90, -30, 30, 90, 150].map((xx, i) => <line key={i} x1={xx} y1={-80 + Math.abs(xx) * 0.35} x2={xx * 1.12} y2={-118 + Math.abs(xx) * 0.35} stroke="#2a1a12" strokeWidth={6} />)}
    </g>
  );
};

// ---------- 機嫌の波形 ----------
export const MoodLine: React.FC<{t: number; x: number; y: number; w: number; jag: number; p: number; col: string; label: string}> = ({t, x, y, w, jag, p, col, label}) => {
  const n = 80;
  const pts = Array.from({length: n}, (_, i) => {
    const u = i / (n - 1);
    const v = Math.sin(u * 9 + t * 1.5) * 10 + jag * (Math.sin(u * 37 + t * 4) * 60 + Math.sin(u * 13) * 50 + ((i * 7919) % 13 - 6) * 9);
    return `${x + u * w * cl(p)},${y + v}`;
  });
  return (
    <g>
      <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={6} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${col})`}} />
      <text x={x} y={y - 120} fontFamily="RSans, sans-serif" fontSize={40} fill={col} letterSpacing={6}>{label}</text>
    </g>
  );
};

// ---------- 人の小さな吹き出し（SVG 内の短い台詞） ----------
export const Say: React.FC<{t: number; at: number; to?: number; x: number; y: number; text: string; col?: string; size?: number; bg?: string}> = ({t, at, to = 1e9, x, y, text, col = C.ink, size = 34, bg = 'rgba(26,32,58,0.92)'}) => {
  const q = Math.min(out3(cl((t - at) / 0.3)), 1 - ramp(t, to - 0.3, to));
  if (q <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) scale(${0.8 + 0.2 * q})`, opacity: q, padding: '12px 24px', borderRadius: 22, background: bg, border: '2px solid rgba(255,245,230,0.6)', fontFamily: SERIFB, fontSize: size, color: col, whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</div>
  );
};

// ---------- 人の上の採点（○・×の小さな札） ----------
export const Mark: React.FC<{t: number; at: number; x: number; y: number; good: boolean; s?: number}> = ({t, at, x, y, good, s = 1}) => {
  const q = cl((t - at) / 0.3);
  if (q <= 0) return null;
  return <Txt x={x} y={y - (1 - out3(q)) * 40} size={96 * s} col={good ? GOOD21 : RED21} font={SANS} o={q}>{good ? '○' : '×'}</Txt>;
};

// ---------- 021 の強調テロップ：019 の6種に「判子（stamp）」を足す ----------
export type T21 = T19 & {stamp?: boolean};
export const Telop21: React.FC<{t: number; x: T21}> = ({t, x}) => {
  if (!x.stamp) return <Telop19 t={t} x={x} />;
  const {a, b} = x;
  if (t < a - 0.05 || t > b + 0.05) return null;
  const text = x.rows.map((r) => r.map((p) => p[0]).join('')).join('\n');
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - ramp(t, b - 0.35, b)}}>
      <Stamp t={t} at={a} x={960} y={500} text={text} size={x.size ?? 150} rot={-8} />
    </AbsoluteFill>
  );
};

export {Fig, MAN, WOMAN, FLOOR, Txt, AMBER, TEAL, KEY19, KEY19B, SILVER, LIQ, win};
