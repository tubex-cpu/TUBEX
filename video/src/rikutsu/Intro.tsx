// 恋と欲の化学 rikutsu-003 冒頭の試作（社長 2026-12-02「今あなたが持っている最高の力で冒頭30秒の試作を進めて」）。
// 差別化の方針 channels/new-romance/05_video_style.md：暗い実験室の世界観・数字は液体で・脳は物質で・調査記録カード・反応式。
// すべて SVG/HTML の自作（外部の画像・素材なし）。書体は Noto CJK（OFL、V6_FONTS のフォルダから読む）。
import React, {useMemo} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

// ---------- 型・時間 ----------
export type Line = {id: string; text: string; start: number; end: number};
export type Sub = {text: string; start: number; end: number};
export type IntroProps = {duration: number; title_at: number; lines: Line[]; subs: Sub[]; audio?: string};

export const W = 1920, H = 1080;
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x: number) => Easing.bezier(0.33, 0, 0.2, 1)(cl(x));
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(0.001, b - a));
export const fadeWin = (t: number, a: number, b: number, f = 0.45) => Math.min(ramp(t, a, a + f), 1 - ramp(t, b - f, b));

// ---------- 色 ----------
export const C = {
  bg0: '#0b1122', bg1: '#03050b', gold: '#d9b36a', goldHi: '#ffd98a', crimson: '#c4162e', crimsonHi: '#ff3b55',
  ink: '#f3ece0', dim: 'rgba(243,236,224,0.55)', key: '#ff7a2e',
};
export const SERIF = 'RSerif, serif';
export const SANS = 'RSans, sans-serif';

// ---------- 書体 ----------
let fontsStarted = false;
export const useFonts = () => {
  if (fontsStarted || typeof document === 'undefined') return;
  fontsStarted = true;
  const h = delayRender('rikutsu fonts');
  Promise.all(
    [
      ['RSerif', 'NotoSerifCJKjp-Black.otf'],
      ['RSerifB', 'NotoSerifCJKjp-Bold.otf'],
      ['RSans', 'NotoSansCJKjp-Black.otf'],
    ].map(([f, file]) => new FontFace(f, `url(${staticFile(file)})`).load().then((ff) => document.fonts.add(ff))),
  )
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
};

// ---------- 乱数（決まった種） ----------
export const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// ---------- 背景：暗い実験室（分子の線・光の粒・ビネット） ----------
export const hexPath = (cx: number, cy: number, r: number) =>
  Array.from({length: 6}, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${i ? 'L' : 'M'}${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(' ') + 'Z';

export const LabBackground: React.FC<{t: number; warm: number}> = ({t, warm}) => {
  const nets = useMemo(() => {
    const r = rng(7);
    return Array.from({length: 9}, () => {
      const x = r() * W, y = r() * H, s = 26 + r() * 30, n = 1 + Math.floor(r() * 3);
      const hexes = Array.from({length: n}, (_, k) => hexPath(x + k * s * 1.732, y + (k % 2) * s * 0.0, s));
      const tail = `M${x + n * s * 1.732 - s * 0.866},${y - s * 0.5} l${s},${-s * 0.6} l${s},${s * 0.6}`;
      return {hexes, tail, dx: (r() - 0.5) * 18, dy: -6 - r() * 10, o: 0.05 + r() * 0.07};
    });
  }, []);
  const dust = useMemo(() => {
    const r = rng(11);
    return Array.from({length: 46}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 7, v: 8 + r() * 26, c: r() < 0.5 ? C.crimsonHi : C.goldHi, o: 0.12 + r() * 0.35, ph: r() * 6.28}));
  }, []);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 45%, ${C.bg0} 0%, ${C.bg1} 78%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 50% at 12% 70%, rgba(196,22,46,${0.10 + 0.08 * warm}) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 88% 30%, rgba(217,179,106,${0.08 + 0.07 * warm}) 0%, transparent 70%)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {nets.map((n, i) => (
          <g key={i} transform={`translate(${n.dx * t * 0.25},${n.dy * t * 0.25})`} opacity={n.o} stroke={C.gold} strokeWidth={1.4} fill="none">
            {n.hexes.map((d, k) => (
              <path key={k} d={d} />
            ))}
            <path d={n.tail} />
          </g>
        ))}
        {dust.map((p, i) => {
          const y = ((p.y - p.v * t) % H + H) % H;
          return <circle key={i} cx={p.x + Math.sin(t * 0.6 + p.ph) * 12} cy={y} r={p.s} fill={p.c} opacity={p.o * (0.6 + 0.4 * Math.sin(t * 1.3 + p.ph))} style={{filter: `blur(${p.s * 0.6}px)`}} />;
        })}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 55%, rgba(0,0,0,0.75) 100%)'}} />
    </AbsoluteFill>
  );
};

// ---------- 光るフラスコ（深紅と金の液体が渦を巻く） ----------
export const Flask: React.FC<{t: number; fill: number; swirl: number; scale?: number; ribbons?: number}> = ({t, fill, swirl, scale = 1, ribbons = 1}) => {
  const R = 210, cx = 0, cy = 120;
  const body = `M-58,-300 L-58,${cy - R * 0.93} A${R},${R} 0 1 0 58,${cy - R * 0.93} L58,-300 Z`;
  const level = cy + R - fill * 2 * R * 0.86;
  const wave = (ph: number, amp: number) => {
    let d = `M${-R - 10},${level}`;
    for (let x = -R - 10; x <= R + 10; x += 20) d += ` L${x},${level + Math.sin(x / 38 + t * 2.2 + ph) * amp}`;
    return d + ` L${R + 10},${cy + R + 20} L${-R - 10},${cy + R + 20} Z`;
  };
  const bubbles = useMemo(() => {
    const r = rng(23);
    return Array.from({length: 22}, () => ({x: (r() - 0.5) * R * 1.4, s: 3 + r() * 8, v: 40 + r() * 70, ph: r() * 400}));
  }, []);
  return (
    <svg width={900} height={900} viewBox="-450 -420 900 900" style={{position: 'absolute', overflow: 'visible', transform: `scale(${scale})`}}>
      <defs>
        <clipPath id="fl">
          <path d={body} />
        </clipPath>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.crimsonHi} stopOpacity={0.55} />
          <stop offset="55%" stopColor={C.gold} stopOpacity={0.18} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="liqBase" cx="45%" cy="70%" r="70%">
          <stop offset="0" stopColor={C.crimsonHi} />
          <stop offset="0.45" stopColor={C.crimson} />
          <stop offset="1" stopColor="#3a020b" />
        </radialGradient>
        <linearGradient id="liqR" x1="0" x2="1">
          <stop offset="0" stopColor="#6d0614" />
          <stop offset="0.5" stopColor={C.crimson} />
          <stop offset="1" stopColor={C.crimsonHi} />
        </linearGradient>
        <linearGradient id="liqG" x1="0" x2="1">
          <stop offset="0" stopColor="#7a4a10" />
          <stop offset="0.6" stopColor={C.gold} />
          <stop offset="1" stopColor={C.goldHi} />
        </linearGradient>
        <filter id="swirl" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency={`${0.008 + 0.0015 * Math.sin(t * 0.7)} ${0.015 + 0.002 * Math.cos(t * 0.5)}`} numOctaves={2} seed={3} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={60 + 90 * swirl} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation={1.2} />
        </filter>
        <linearGradient id="glass" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.35} />
          <stop offset="0.25" stopColor="#fff" stopOpacity={0.04} />
          <stop offset="0.8" stopColor="#fff" stopOpacity={0.02} />
          <stop offset="1" stopColor="#fff" stopOpacity={0.22} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={cy} rx={R * 1.9} ry={R * 1.7} fill="url(#glow)" opacity={0.5 + 0.5 * fill} />
      <g clipPath="url(#fl)">
        <rect x={-R} y={-300} width={2 * R} height={700} fill="rgba(10,14,28,0.35)" />
        <path d={wave(0, 6)} fill="url(#liqBase)" />
        <g style={{mixBlendMode: 'screen'}} opacity={ribbons < 1 ? ribbons : undefined}>
          {[0, 1, 2, 3, 4].map((k) => {
            const ph = t * (0.55 + k * 0.12) + k * 1.7;
            const y0 = level + 40 + k * 46;
            const d = `M${-R},${y0 + Math.sin(ph) * 30} C${-R * 0.4},${y0 - 70 + Math.cos(ph * 1.3) * 50} ${R * 0.2},${y0 + 80 + Math.sin(ph * 0.9) * 50} ${R},${y0 - 10 + Math.cos(ph) * 30}`;
            return <path key={k} d={d} stroke={k % 2 ? C.goldHi : C.gold} strokeWidth={26 - k * 3} fill="none" opacity={0.5 - k * 0.06} style={{filter: `blur(${5 + k * 2}px)`}} />;
          })}
          {[0, 1].map((k) => {
            const ph = t * 0.7 + k * 3;
            const d = `M${-R * 0.8},${cy + 40 + k * 60} C${-R * 0.2},${cy - 40 + Math.sin(ph) * 60} ${R * 0.3},${cy + 120 + Math.cos(ph) * 50} ${R * 0.85},${cy + 20 + k * 40}`;
            return <path key={'r' + k} d={d} stroke={C.crimsonHi} strokeWidth={30} fill="none" opacity={0.45} style={{filter: 'blur(10px)'}} />;
          })}
          <ellipse cx={Math.sin(t * 0.9) * 40} cy={cy + 40} rx={R * 0.45} ry={R * 0.3} fill={C.goldHi} opacity={0.22 + 0.15 * swirl} style={{filter: 'blur(30px)'}} />
        </g>
        {bubbles.map((b, i) => {
          const y = cy + R - ((t * b.v + b.ph) % (2 * R * 0.9));
          return y > level ? <circle key={i} cx={b.x} cy={y} r={b.s} fill="none" stroke="rgba(255,230,190,0.55)" strokeWidth={1.4} /> : null;
        })}
        <ellipse cx={-R * 0.2} cy={cy + R * 0.55} rx={R * 0.7} ry={R * 0.35} fill={C.goldHi} opacity={0.18} style={{filter: 'blur(24px)'}} />
      </g>
      <path d={body} fill="url(#glass)" stroke="rgba(255,245,230,0.65)" strokeWidth={3} />
      <path d={`M-150,${cy - 40} A160,160 0 0 1 -60,${cy - 160}`} stroke="rgba(255,255,255,0.55)" strokeWidth={10} strokeLinecap="round" fill="none" style={{filter: 'blur(2px)'}} />
      <ellipse cx={0} cy={-300} rx={66} ry={10} fill="none" stroke="rgba(255,245,230,0.7)" strokeWidth={4} />
      <ellipse cx={0} cy={cy + R + 26} rx={R * 0.9} ry={14} fill={C.gold} opacity={0.25 + 0.25 * fill} style={{filter: 'blur(14px)'}} />
    </svg>
  );
};

// ---------- 分子：ドーパミン（構造式を線で描く） ----------
export const Dopamine: React.FC<{p: number; x: number; y: number; s?: number}> = ({p, x, y, s = 1}) => {
  const r = 70;
  const v = Array.from({length: 6}, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [r * Math.cos(a), r * Math.sin(a)] as [number, number];
  });
  const ring = v.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ') + 'Z';
  const inner = [0, 2, 4].map((i) => {
    const a = v[i], b = v[(i + 1) % 6];
    const k = 0.78;
    return `M${a[0] * k},${a[1] * k} L${b[0] * k},${b[1] * k}`;
  });
  // 置換基：上の2つの炭素に OH（カテコール）、左下の炭素からエチルアミン（CH2-CH2-NH2）
  const oh1 = [v[0][0], v[0][1] - 60], oh2 = [v[1][0] + 52, v[1][1] - 30];
  const c1 = [v[4][0] - 52, v[4][1] + 30], c2 = [c1[0] - 52, c1[1] - 30], n = [c2[0] - 52, c2[1] + 30];
  const bonds = `M${v[0][0]},${v[0][1]} L${oh1[0]},${oh1[1]} M${v[1][0]},${v[1][1]} L${oh2[0]},${oh2[1]} M${v[4][0]},${v[4][1]} L${c1[0]},${c1[1]} L${c2[0]},${c2[1]} L${n[0]},${n[1]}`;
  const len = 1400;
  return (
    <svg width={700} height={500} viewBox="-350 -250 700 500" style={{position: 'absolute', left: x - 350 * s, top: y - 250 * s, transform: `scale(${s})`, transformOrigin: '0 0', overflow: 'visible'}}>
      <g stroke={C.goldHi} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} strokeDasharray={len} strokeDashoffset={len * (1 - p)}>
        <path d={ring} />
        {inner.map((d, i) => (
          <path key={i} d={d} />
        ))}
        <path d={bonds} />
      </g>
      <g fontFamily={SANS} fontSize={30} fill={C.goldHi} opacity={cl((p - 0.7) / 0.3)}>
        <text x={oh1[0] - 22} y={oh1[1] - 10}>HO</text>
        <text x={oh2[0] + 6} y={oh2[1] + 2}>OH</text>
        <text x={n[0] - 64} y={n[1] + 12}>H₂N</text>
      </g>
    </svg>
  );
};

// ---------- 調査記録カード ----------
export const RecordCard: React.FC<{t: number; t0: number; no: string; rows: [string, string][]; x: number; y: number; out?: number; title?: string; width?: number}> = ({t, t0, no, rows, x, y, out = 1e9, title = '調査記録', width = 600}) => {
  const a = ramp(t, t0, t0 + 0.6) * (1 - ramp(t, out, out + 0.5));
  return (
    <div style={{position: 'absolute', left: x, top: y, width, opacity: a, transform: `translateX(${(1 - ramp(t, t0, t0 + 0.6)) * -60}px)`,
      background: 'linear-gradient(160deg, rgba(20,26,48,0.88), rgba(8,10,20,0.88))', border: `1.5px solid ${C.gold}`, borderRadius: 6, padding: '34px 40px',
      boxShadow: `0 0 40px rgba(217,179,106,0.18), inset 0 0 30px rgba(217,179,106,0.06)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, color: C.gold, fontSize: 26, letterSpacing: 6}}>
        <svg width={30} height={34} viewBox="-15 -17 30 34">
          <path d="M-5,-15 L5,-15 M-3,-15 L-3,-5 L-12,12 Q-13,15 -9,15 L9,15 Q13,15 12,12 L3,-5 L3,-15" stroke={C.gold} strokeWidth={2.2} fill="none" />
          <path d="M-9,7 L9,7 L11,12 L-11,12 Z" fill={C.crimson} />
        </svg>
        {title} {no}
      </div>
      <div style={{height: 1, background: `linear-gradient(90deg, ${C.gold}, transparent)`, margin: '18px 0 10px'}} />
      {rows.map(([k, v], i) => {
        const r = ramp(t, t0 + 0.35 + i * 0.28, t0 + 0.75 + i * 0.28);
        return (
          <div key={i} style={{display: 'flex', fontFamily: SERIF, fontSize: 40, lineHeight: '74px', opacity: r, transform: `translateY(${(1 - r) * 14}px)`}}>
            <span style={{width: 130, color: C.dim, fontFamily: SANS, fontSize: 28, letterSpacing: 4}}>{k}</span>
            <span style={{color: C.ink}}>{v}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 目盛りの筒（割合を液体で見せる） ----------
export const Cylinder: React.FC<{t: number; t0: number; pct: number; color: 'r' | 'g'; label: string; x: number; y: number; dimmed?: number}> = ({t, t0, pct, color, label, x, y, dimmed = 0}) => {
  const Hh = 560, Ww = 150;
  const appear = ramp(t, t0 - 0.6, t0);
  const f = ramp(t, t0, t0 + 1.8) * pct / 100;
  const shown = Math.round(ramp(t, t0, t0 + 1.8) * pct);
  const top = Hh * (1 - f);
  const c1 = color === 'r' ? C.crimson : C.gold, c2 = color === 'r' ? C.crimsonHi : C.goldHi;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: Ww + 220, opacity: appear * (1 - 0.75 * dimmed), filter: `blur(${dimmed * 6}px)`}}>
      <div style={{position: 'absolute', top: -130, left: -40, width: Ww + 80, textAlign: 'center', fontFamily: SERIF, fontSize: 104, color: c2, textShadow: `0 0 24px ${c1}`, opacity: pct === 0 ? ramp(t, t0, t0 + 0.4) : cl(f * 8)}}>
        {shown}
        <span style={{fontSize: 44}}>%</span>
      </div>
      <svg width={Ww + 40} height={Hh + 60} style={{position: 'absolute', left: -20, top: 0}}>
        <defs>
          <linearGradient id={`cy${color}`} x1="0" x2="1">
            <stop offset="0" stopColor={c1} stopOpacity={0.75} />
            <stop offset="0.5" stopColor={c2} />
            <stop offset="1" stopColor={c1} stopOpacity={0.8} />
          </linearGradient>
        </defs>
        <rect x={20} y={top} width={Ww} height={Hh - top} fill={`url(#cy${color})`} style={{filter: `drop-shadow(0 0 18px ${c1})`}} />
        <ellipse cx={20 + Ww / 2} cy={top} rx={Ww / 2} ry={9} fill={c2} opacity={f > 0 ? 0.9 : 0} />
        {Array.from({length: 11}, (_, i) => (
          <g key={i}>
            <line x1={20 + Ww - (i % 5 === 0 ? 46 : 26)} x2={20 + Ww - 4} y1={Hh - (Hh * i) / 10} y2={Hh - (Hh * i) / 10} stroke="rgba(255,245,230,0.6)" strokeWidth={2} />
          </g>
        ))}
        <rect x={20} y={0} width={Ww} height={Hh} rx={8} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.75)" strokeWidth={3} />
        <rect x={30} y={10} width={14} height={Hh - 30} rx={7} fill="rgba(255,255,255,0.18)" />
        <rect x={0} y={Hh} width={Ww + 40} height={14} rx={4} fill="rgba(255,245,230,0.55)" />
      </svg>
      <div style={{position: 'absolute', top: Hh + 34, left: -40, width: Ww + 80, textAlign: 'center', fontFamily: SANS, fontSize: 34, color: C.ink, letterSpacing: 2}}>{label}</div>
    </div>
  );
};

// ---------- 小さな試験管（人数・割合のグリッド） ----------
export const Tube: React.FC<{x: number; y: number; fill: number; color: string; glow: number; ring: number}> = ({x, y, fill, color, glow, ring}) => (
  <g transform={`translate(${x},${y}) scale(0.85)`}>
    <path d="M-11,0 L-11,52 A11,11 0 0 0 11,52 L11,0" fill="rgba(255,255,255,0.03)" stroke="rgba(255,245,230,0.45)" strokeWidth={1.6} />
    <path d={`M-9,${62 - 58 * fill} L-9,52 A9,9 0 0 0 9,52 L9,${62 - 58 * fill} Z`} fill={color} opacity={fill > 0 ? 1 : 0} style={{filter: glow ? `drop-shadow(0 0 ${6 * glow}px ${color})` : undefined}} />
    <rect x={-14} y={-6} width={28} height={6} rx={2} fill={ring ? C.goldHi : 'rgba(255,245,230,0.35)'} opacity={0.5 + 0.5 * ring} />
  </g>
);

// ---------- 強調テロップ（暗い帯なし・要の語は赤〜オレンジ） ----------
export const Telop: React.FC<{t: number; a: number; b: number; parts: [string, boolean][]; size?: number; y?: number; type?: 'serif' | 'num'}> = ({t, a, b, parts, size = 104, y = 440, type = 'serif'}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const pop = 1;  // 社長 2026-12-02「テロップの文字が揺れる動きは不要」→ 拡大・縮小の動きをやめ、表示は濃淡だけにする
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o, transform: `scale(${pop})`, fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink,
      textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
      {parts.map(([s, k], i) => (
        <span key={i} style={k ? {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.65)'} : undefined}>
          {s}
        </span>
      ))}
    </div>
  );
};

// ---------- 字幕（下に1行・白文字のみ） ----------
// 社長 2026-12-02「強調テロップとナレーションの内容が重なる場合は、字幕を消して強調テロップを際立たせて」：
// 強調テロップの表示時間と重なり、かつ文言が重なる（同じ3文字以上を含む）字幕は出さない
export type TelopWin = {a: number; b: number; text: string};
const norm = (x: string) => x.replace(/パーセント/g, '%').replace(/[\s、。，．「」『』！？　]/g, '');
const sharesText = (sub: string, tel: string, n = 3) => {
  const a = norm(sub), b = norm(tel);
  for (let i = 0; i + n <= b.length; i++) if (a.includes(b.slice(i, i + n))) return true;
  return false;
};
// 社長 2026-12-13（012）「「」を無くすなら台本上の「」内の文字は字幕の文字の色を強調させて」：
// quoteColor を渡した動画だけ、字幕のかぎ括弧を消し、括弧の中の文字をその色にする（渡さない過去の動画は今までどおり）
const quoteSpans = (text: string, col: string) =>
  text.split(/(「[^「」]*」)/).filter(Boolean).map((p, i, arr) =>
    p.startsWith('「') && p.endsWith('」') ? <span key={i} style={{color: col, fontWeight: 900, marginLeft: i > 0 && arr[i - 1].endsWith('」') ? '0.6em' : 0}}>{p.slice(1, -1)}</span> : <React.Fragment key={i}>{p}</React.Fragment>);
export const Subs: React.FC<{t: number; subs: Sub[]; telops?: TelopWin[]; quoteColor?: string}> = ({t, subs, telops = [], quoteColor}) => {
  const s = subs.find((x) => t >= x.start && t < x.end + 0.12);
  if (!s) return null;
  // 社長 2026-12-02「テロップと字幕の内容が重複する箇所は他にもあるのでテロップ優先にして」→ 強調テロップの表示と重なる字幕は、文言に関係なく出さない
  if (telops.some((w) => w.a < s.end && w.b > s.start)) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 74, textAlign: 'center', fontFamily: SANS, fontSize: 54, color: '#fff', letterSpacing: 3}}>{quoteColor ? quoteSpans(s.text, quoteColor) : s.text}</div>
  );
};

// ---------- 本体 ----------
export const RikutsuIntro: React.FC<IntroProps> = ({lines, subs, title_at, duration, audio}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const q1 = L('q1'), q2 = L('q2'), d1 = L('d1'), d2 = L('d2'), d3 = L('d3'), e1 = L('e1'), e2 = L('e2');
  const sA = [0, d1.start - 0.2], sB = [d1.start - 0.5, e1.start - 0.1], sC = [e1.start - 0.4, title_at + 0.2], sD = [title_at - 0.2, duration];
  const oA = fadeWin(t, sA[0] - 1, sA[1], 0.6), oB = fadeWin(t, sB[0], sB[1], 0.6), oC = fadeWin(t, sC[0], sC[1], 0.6), oD = ramp(t, sD[0], sD[0] + 0.8) * (1 - ramp(t, duration - 1.2, duration - 0.3));  // タイトルは BGM と一緒に消えてから本編へ

  // A：問いかけ → フラスコとドーパミン
  const flaskIn = ramp(t, q1.end - 0.4, q2.start + 1.2);
  const fillA = ramp(t, q2.start, q2.end + 0.5) * 0.62;
  const camA = 1 + 0.08 * ramp(t, 0, sA[1]);

  // C：試験管 100本（約半数が深紅 → そのうち64%が金の札＝既婚）
  const tubes = useMemo(() => {
    const r = rng(41);
    const idx = Array.from({length: 100}, (_, i) => i).sort(() => r() - 0.5);
    const lit = new Set(idx.slice(0, 48));
    const married = new Set(idx.slice(0, 31));
    const order = new Map(idx.map((v, k) => [v, k]));
    return {lit, married, order};
  }, []);
  const halfAt = e1.start + (e1.end - e1.start) * 0.62;
  const marriedAt = e2.start + 0.6;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t} warm={ramp(t, 0, 4)} />

      {/* A */}
      {oA > 0 && (
        <AbsoluteFill style={{opacity: oA, transform: `scale(${camA})`}}>
          <div style={{position: 'absolute', left: 960 - 450, top: 500 - 450 + (1 - flaskIn) * 260, opacity: flaskIn}}>
            <Flask t={t} fill={0.15 + fillA} swirl={ramp(t, q2.start, q2.end)} scale={1.12} />
          </div>
          <Dopamine p={ramp(t, q2.start + 1.0, q2.end + 0.3)} x={1430} y={340} s={0.85} />
          <div style={{position: 'absolute', left: 1250, top: 560, fontFamily: SANS, fontSize: 30, color: C.goldHi, letterSpacing: 4, opacity: ramp(t, q2.end - 0.6, q2.end + 0.2)}}>
            ドーパミン
            <div style={{fontFamily: SERIF, fontSize: 24, color: C.dim, letterSpacing: 2, marginTop: 6}}>快感と意欲を生む物質</div>
          </div>
          <Telop t={t} a={q1.start - 0.1} b={q1.end + 0.5} y={420} parts={[['あなたは今、', false], ['浮気', true], ['をしていますか', false]]} />
        </AbsoluteFill>
      )}

      {/* B：2023年 民間調査 */}
      {oB > 0 && (
        <AbsoluteFill style={{opacity: oB}}>
          {(() => {
            const dim = ramp(t, d3.end - 0.9, d3.end - 0.5);
            return (
              <div style={{opacity: 1 - 0.75 * dim, filter: `blur(${dim * 6}px)`}}>
                <RecordCard t={t} t0={d1.start - 0.2} no="01" x={150} y={250}
                  rows={[['年', '2023'], ['種類', '民間調査'], ['対象', '30〜59歳の既婚者'], ['人数', '2,000人']]} />
                {/* 3人に1人 */}
                {(() => {
                  const a = fadeWin(t, d1.start + 2.6, d2.start + 0.2, 0.4);
                  const lit = ramp(t, d1.end - 1.4, d1.end - 0.6);
                  return a > 0 ? (
                    <svg width={700} height={400} style={{position: 'absolute', left: 1000, top: 330, opacity: a, overflow: 'visible'}}>
                      {[0, 1, 2].map((i) => (
                        <g key={i} transform={`translate(${120 + i * 200},60) scale(3)`}>
                          <Tube x={0} y={0} fill={i === 1 ? lit : 0} color={C.crimsonHi} glow={i === 1 ? lit : 0} ring={0} />
                        </g>
                      ))}
                      <text x={320} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={C.ink} opacity={lit}>
                        3人に<tspan fill={C.crimsonHi}>1</tspan>人
                      </text>
                    </svg>
                  ) : null;
                })()}
                <Cylinder t={t} t0={d2.start + 0.3} pct={33} color="r" label="既婚男性" x={1060} y={250} />
                <Cylinder t={t} t0={d3.start + 0.5} pct={16} color="g" label="既婚女性" x={1460} y={250} />
              </div>
            );
          })()}
          <Telop t={t} a={d3.end - 0.5} b={d3.end + 1.3} type="num" size={130} y={400} parts={[['既婚男性は、', false], ['2倍以上', true]]} />
        </AbsoluteFill>
      )}

      {/* C：2022年 全国調査 4,000人 */}
      {oC > 0 && (
        <AbsoluteFill style={{opacity: oC}}>
          <RecordCard t={t} t0={e1.start} no="02" x={150} y={250}
            rows={[['年', '2022'], ['種類', '全国の性行動調査'], ['対象', '20〜49歳の男性'], ['人数', '4,000人']]} />
          <svg width={900} height={700} style={{position: 'absolute', left: 930, top: 110, overflow: 'visible'}}>
            {Array.from({length: 100}, (_, i) => {
              const cx = 60 + (i % 10) * 76, cy = 30 + Math.floor(i / 10) * 64;
              const k = tubes.order.get(i)!;
              const appear = ramp(t, e1.start + 0.6 + i * 0.012, e1.start + 1.0 + i * 0.012);
              const lit = tubes.lit.has(i) ? ramp(t, halfAt + k * 0.03, halfAt + 0.4 + k * 0.03) : 0;
              const mar = tubes.married.has(i) ? ramp(t, marriedAt + k * 0.03, marriedAt + 0.35 + k * 0.03) : 0;
              const col = mar > 0.5 ? C.goldHi : C.crimsonHi;
              return (
                <g key={i} opacity={appear * (tubes.lit.has(i) || t < halfAt ? 1 : 1 - 0.55 * ramp(t, halfAt + 1.2, halfAt + 2))}>
                  <Tube x={cx} y={cy} fill={lit} color={col} glow={lit} ring={mar} />
                </g>
              );
            })}
          </svg>
          {(() => {
            const a1 = ramp(t, halfAt + 1.0, halfAt + 1.6) * (1 - ramp(t, marriedAt - 0.3, marriedAt));
            const a2 = ramp(t, marriedAt + 0.2, marriedAt + 0.8);
            const n = Math.round(ramp(t, marriedAt + 0.2, marriedAt + 1.8) * 64);
            return (
              <>
                <div style={{position: 'absolute', left: 930, width: 860, top: 790, textAlign: 'center', fontFamily: SERIF, fontSize: 46, color: C.ink, opacity: a1}}>
                  使ったことがある男性 <span style={{color: C.crimsonHi}}>約半数</span>
                </div>
                <div style={{position: 'absolute', left: 930, width: 860, top: 770, textAlign: 'center', fontFamily: SERIF, fontSize: 46, color: C.ink, opacity: a2}}>
                  そのうち結婚している男性 <span style={{color: C.goldHi, fontSize: 76, textShadow: `0 0 24px ${C.gold}`}}>{n}%</span>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* D：反応式のタイトル */}
      {oD > 0 && (
        <AbsoluteFill style={{opacity: oD, alignItems: 'center', justifyContent: 'center'}}>
          {(() => {
            const p1 = ramp(t, sD[0] + 0.1, sD[0] + 0.7), p2 = ramp(t, sD[0] + 0.5, sD[0] + 1.1), p3 = ramp(t, sD[0] + 0.9, sD[0] + 1.6), p4 = ramp(t, sD[0] + 1.6, sD[0] + 2.4);
            const glyph = (s: string, p: number, col: string, size = 124) => (
              <span style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: col, fontFamily: SERIF, fontSize: size, margin: '0 26px', textShadow: `0 0 40px ${col}`}}>{s}</span>
            );
            return (
              <div style={{textAlign: 'center', marginTop: -40}}>
                <div style={{fontFamily: SANS, fontSize: 30, letterSpacing: 14, color: C.gold, opacity: p1, marginBottom: 30}}>恋と欲の化学</div>
                <div>
                  {glyph('恋', p1, C.crimsonHi)}
                  {glyph('＋', p2, C.ink, 84)}
                  {glyph('欲', p2, C.goldHi)}
                  <svg width={240} height={60} viewBox="0 0 240 60" style={{display: 'inline-block', verticalAlign: 'middle', margin: '0 20px', position: 'relative', top: -28, overflow: 'visible'}}>
                    <defs>
                      <linearGradient id="arr" x1="0" x2="1">
                        <stop offset="0" stopColor={C.crimsonHi} />
                        <stop offset="1" stopColor={C.goldHi} />
                      </linearGradient>
                    </defs>
                    <g style={{filter: `drop-shadow(0 0 12px ${C.gold})`}}>
                      <rect x={0} y={26} width={200 * p3} height={8} rx={4} fill="url(#arr)" />
                      <path d="M196,12 L234,30 L196,48 Z" fill={C.goldHi} opacity={p3} />
                    </g>
                  </svg>
                  {glyph('？', p3, C.ink)}
                </div>
                {/* 動画タイトル（社長 2026-12-02「動画タイトルなのでもう少し目立たせたい」）：大きく・光らせ・金の線で囲む */}
                <div style={{marginTop: 46, opacity: p4, transform: `translateY(${(1 - p4) * 24}px) scale(${0.96 + 0.04 * p4})`}}>
                  <div style={{height: 2, width: 1100 * p4, margin: '0 auto 30px', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
                  <div style={{fontFamily: SERIF, fontSize: 100, color: '#fff', letterSpacing: 8, lineHeight: 1.2,
                    textShadow: '0 0 28px rgba(255,214,150,0.55), 0 0 70px rgba(255,120,60,0.35)'}}>
                    なぜ男は、<span style={{color: C.key, textShadow: '0 0 36px rgba(255,90,30,0.85), 0 0 80px rgba(255,90,30,0.45)'}}>浮気</span>をしたくなるのか
                  </div>
                  <div style={{height: 2, width: 1100 * p4, margin: '30px auto 0', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
                </div>
              </div>
            );
          })()}
        </AbsoluteFill>
      )}

      <Subs t={t} subs={subs} telops={[{a: q1.start - 0.1, b: q1.end + 0.5, text: 'あなたは今、浮気をしていますか'}, {a: d3.end - 0.5, b: d3.end + 1.3, text: '既婚男性は、2倍以上'}]} />
    </AbsoluteFill>
  );
};
