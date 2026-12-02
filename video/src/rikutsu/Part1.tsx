// 恋と欲の化学 rikutsu-003 全編・前半（冒頭〜第2章、約5分）。社長 2026-12-02「動画冒頭部分OK、全編制作に進んでください ただし冒頭から５分を制作した段階で一度確認させてください」。
// 承認済みの冒頭（Intro.tsx）をそのまま流し、続きを part1_timeline.json の文ごとの時間で動かす。
// 差別化の方針 channels/new-romance/05_video_style.md（実験室の世界観・数字は液体で・調査記録カード・試薬びん）と docs/動画の演出ルール.md に従う。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。数字は台本と 01_research.md の出典付きのものだけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Flask, RecordCard, Cylinder, Telop, Subs, RikutsuIntro, IntroProps, Line, Sub,
} from './Intro';

export type BodyProps = {intro_duration: number; duration: number; lines: Line[]; subs: Sub[]; endFade?: boolean};
export type Part1Props = {intro: IntroProps; body: BodyProps};

const SERIFB = 'RSerifB, serif';

// ---------- 小さな部品 ----------
/** ゆっくり寄る・流れるカメラ（画面を止めない） */
const Drift: React.FC<{t: number; a: number; b: number; dx?: number; z?: number; children: React.ReactNode; dim?: number}> = ({t, a, b, dx = 30, z = 0.05, children, dim = 0}) => {
  const p = cl((t - a) / Math.max(1, b - a));
  return (
    <AbsoluteFill style={{transform: `scale(${1 + z * p}) translateX(${dx * (0.5 - p)}px)`, opacity: 1 - 0.78 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>{children}</AbsoluteFill>
  );
};

/** 数字（カウントアップ） */
const Num: React.FC<{v: string; size?: number; color?: string; unit?: string; unitSize?: number; glow?: string}> = ({v, size = 150, color = C.crimsonHi, unit, unitSize, glow}) => (
  <span style={{fontFamily: SERIF, fontSize: size, color, textShadow: `0 0 30px ${glow ?? color}`, letterSpacing: 2}}>
    {v}
    {unit && <span style={{fontSize: unitSize ?? size * 0.42, marginLeft: 6}}>{unit}</span>}
  </span>
);

/** 人の形（呼吸のように上下に揺れる） */
const Pict: React.FC<{x: number; y: number; s?: number; color: string; o?: number; t: number; ph?: number; dashed?: boolean}> = ({x, y, s = 1, color, o = 1, t, ph = 0, dashed}) => {
  const bob = Math.sin(t * 2.2 + ph) * 3;
  const st = dashed ? {fill: 'none', stroke: color, strokeWidth: 3, strokeDasharray: '8 7'} : {fill: color};
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-92} r={24} {...st} />
      <path d="M-38,0 L-38,-34 Q-38,-62 -10,-62 L10,-62 Q38,-62 38,-34 L38,0 Z" {...st} />
    </g>
  );
};

/** 歩く人（横向き・足と腕が動く） */
const Walker: React.FC<{t: number; x: number; y: number; s?: number; color: string; ph?: number; female?: boolean; pushing?: boolean; o?: number; dir?: 1 | -1}> = ({t, x, y, s = 1, color, ph = 0, female, pushing, o = 1, dir = 1}) => {
  const a = Math.sin(t * 4.2 + ph);
  const bob = Math.abs(Math.cos(t * 4.2 + ph)) * 4;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <g transform={`rotate(${a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} />
      </g>
      <g transform={`rotate(${-a * 22},0,-60)`}>
        <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} />
      </g>
      {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
      <circle cx={4} cy={-168} r={22} fill={color} />
      {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
      {pushing ? (
        <rect x={0} y={-128} width={70} height={14} rx={7} fill={color} transform="rotate(18,0,-128)" />
      ) : (
        <g transform={`rotate(${-a * 18},0,-130)`}>
          <rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} />
        </g>
      )}
    </g>
  );
};

/** 試薬びん */
const Bottle: React.FC<{t: number; x: number; y: number; s?: number; fill: number; color: string; label: string; icon?: string; o?: number; glow?: number; num?: string}> = ({t, x, y, s = 1, fill, color, label, icon, o = 1, glow = 1, num}) => {
  const top = -10, bot = 230, w = 150;
  const lv = bot - (bot - top - 10) * fill;
  const wave = (ph: number) => {
    let d = `M${-w / 2},${lv}`;
    for (let xx = -w / 2; xx <= w / 2; xx += 10) d += ` L${xx},${lv + Math.sin(xx / 18 + t * 2.4 + ph) * 4}`;
    return d + ` L${w / 2},${bot + 10} L${-w / 2},${bot + 10} Z`;
  };
  const id = `bt${Math.round(x)}${Math.round(y)}`;
  return (
    <div style={{position: 'absolute', left: x - 130 * s, top: y, width: 260 * s, opacity: o}}>
      <svg width={260 * s} height={330 * s} viewBox="-130 -100 260 330" style={{overflow: 'visible'}}>
        <defs>
          <clipPath id={id}>
            <path d={`M-30,-60 L-30,-20 Q-75,-10 -75,30 L-75,215 Q-75,230 -60,230 L60,230 Q75,230 75,215 L75,30 Q75,-10 30,-20 L30,-60 Z`} />
          </clipPath>
        </defs>
        <ellipse cx={0} cy={110} rx={140} ry={150} fill={color} opacity={0.16 * fill * glow} style={{filter: 'blur(30px)'}} />
        <g clipPath={`url(#${id})`}>
          <rect x={-80} y={-70} width={160} height={310} fill="rgba(10,14,28,0.45)" />
          {fill > 0.001 && <path d={wave(0)} fill={color} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${color})`}} />}
          {fill > 0.001 && <path d={wave(1.7)} fill="#fff" opacity={0.08} />}
        </g>
        <path d={`M-30,-60 L-30,-20 Q-75,-10 -75,30 L-75,215 Q-75,230 -60,230 L60,230 Q75,230 75,215 L75,30 Q75,-10 30,-20 L30,-60 Z`} fill="rgba(255,255,255,0.04)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
        <rect x={-36} y={-92} width={72} height={34} rx={6} fill={C.gold} opacity={0.85} />
        <rect x={-60} y={10} width={10} height={180} rx={5} fill="rgba(255,255,255,0.16)" />
        {(icon || num) && (
          <g transform="translate(0,95)">
            <rect x={-44} y={-40} width={88} height={80} rx={6} fill="rgba(243,236,224,0.9)" />
            {num ? (
              <text x={0} y={18} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill="#2a0a10">{num}</text>
            ) : (
              <path d={icon} stroke="#2a0a10" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        )}
      </svg>
      <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 36 * Math.max(0.8, s), lineHeight: 1.25, color: C.ink, marginTop: -4, letterSpacing: 2, whiteSpace: 'pre-line', textShadow: '0 0 14px rgba(0,0,0,0.8)'}}>{label}</div>
    </div>
  );
};
const ICON = {
  glass: 'M-22,-26 L22,-26 L0,2 Z M0,2 L0,24 M-14,26 L14,26',
  clock: 'M0,-26 A26,26 0 1 1 -0.1,-26 Z M0,-14 L0,0 L12,8',
  envelope: 'M-28,-18 L28,-18 L28,20 L-28,20 Z M-28,-18 L0,4 L28,-18',
  door: 'M-18,28 L-18,-28 L18,-28 L18,28 M-28,28 L28,28 M8,2 L10,2',
};

/** 章の扉 */
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string; sub?: string}> = ({t, a, b, no, title, sub}) => {
  const o = fadeWin(t, a, b, 0.5);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.7), p2 = ramp(t, a + 0.4, a + 1.2), ln = ramp(t, a + 0.2, a + 1.4);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.03 * ramp(t, a, b)})`}}>
      <div style={{textAlign: 'center', marginTop: -40}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        <div style={{width: 520 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
        <div style={{fontFamily: SERIF, fontSize: 92, color: C.ink, letterSpacing: 8, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`, textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>{title}</div>
        {sub && <div style={{fontFamily: SERIFB, fontSize: 44, color: C.goldHi, marginTop: 24, letterSpacing: 4, opacity: p2}}>{sub}</div>}
        <div style={{width: 520 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
      </div>
    </AbsoluteFill>
  );
};

/** 横棒（割合） */
const HBar: React.FC<{t: number; t0: number; label: string; pct: number; max?: number; color: string; y: number; x?: number; w?: number; dec?: number; rank?: string}> = ({t, t0, label, pct, max = 100, color, y, x = 260, w = 900, dec = 0, rank}) => {
  const p = ramp(t, t0, t0 + 1.4);
  const a = ramp(t, t0 - 0.4, t0);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: a, width: w + 520}}>
      <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink, marginBottom: 12, letterSpacing: 2}}>
        {rank && <span style={{fontFamily: SANS, fontSize: 30, color: C.gold, marginRight: 18, letterSpacing: 4}}>{rank}</span>}
        {label}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <div style={{width: w, height: 46, borderRadius: 23, background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,245,230,0.35)', overflow: 'hidden'}}>
          <div style={{width: `${(p * pct * 100) / max}%`, height: '100%', borderRadius: 23, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 24px ${color}`}} />
        </div>
        <Num v={(p * pct).toFixed(dec)} unit="%" size={78} color={color} />
      </div>
    </div>
  );
};

/** 夜の街（ビルの影と窓の明かり、看板の光。文字なし） */
const Skyline: React.FC<{t: number; o: number}> = ({t, o}) => {
  const b = useMemo(() => {
    const r = rng(77);
    let x = -60;
    const out: {x: number; w: number; h: number; win: {x: number; y: number; ph: number; c: string}[]; neon?: {x: number; y: number; h: number; c: string}}[] = [];
    while (x < W + 200) {
      const w = 110 + r() * 170, h = 260 + r() * 420;
      const win = [] as {x: number; y: number; ph: number; c: string}[];
      for (let yy = 30; yy < h - 40; yy += 42) for (let xx = 18; xx < w - 26; xx += 34) if (r() < 0.42) win.push({x: xx, y: yy, ph: r() * 9, c: r() < 0.7 ? '#ffcf8a' : '#ff6a7a'});
      out.push({x, w, h, win, neon: r() < 0.45 ? {x: x + w * (0.2 + r() * 0.5), y: 900 - h + 40 + r() * 80, h: 90 + r() * 120, c: r() < 0.5 ? C.crimsonHi : C.goldHi} : undefined});
      x += w + 8 + r() * 30;
    }
    return out;
  }, []);
  return (
    <svg width={W} height={H} style={{position: 'absolute', opacity: o, transform: `translateX(${-t * 6}px)`}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05070f" stopOpacity={0} />
          <stop offset="1" stopColor="#3a0a18" stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <rect x={0} y={300} width={W + 300} height={700} fill="url(#sky)" />
      {b.map((bd, i) => (
        <g key={i}>
          <rect x={bd.x} y={900 - bd.h} width={bd.w} height={bd.h + 200} fill="#070a14" stroke="rgba(217,179,106,0.18)" strokeWidth={1.2} />
          {bd.win.map((w, k) => (
            <rect key={k} x={bd.x + w.x} y={900 - bd.h + w.y} width={16} height={20} fill={w.c} opacity={0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.8 + w.ph))} />
          ))}
          {bd.neon && <rect x={bd.neon.x} y={bd.neon.y} width={16} height={bd.neon.h} rx={8} fill={bd.neon.c} opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} style={{filter: `drop-shadow(0 0 16px ${bd.neon.c})`}} />}
        </g>
      ))}
      <rect x={0} y={900} width={W + 400} height={200} fill="#04060c" />
      <rect x={0} y={898} width={W + 400} height={3} fill={C.crimsonHi} opacity={0.35} style={{filter: 'blur(3px)'}} />
    </svg>
  );
};

/** 吹き出し */
const Bubble: React.FC<{x: number; y: number; w: number; left: boolean; o: number; color?: string}> = ({x, y, w, left, o, color}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={0} y={0} width={w} height={56} rx={26} fill={color ?? (left ? 'rgba(243,236,224,0.92)' : 'rgba(196,22,46,0.9)')} />
    <path d={left ? 'M14,44 L-6,64 L34,52 Z' : `M${w - 14},44 L${w + 6},64 L${w - 34},52 Z`} fill={color ?? (left ? 'rgba(243,236,224,0.92)' : 'rgba(196,22,46,0.9)')} />
    {[0, 1, 2].map((k) => (
      <rect key={k} x={22 + k * ((w - 50) / 3)} y={24} width={(w - 70) / 3} height={8} rx={4} fill={left ? 'rgba(40,10,20,0.35)' : 'rgba(255,255,255,0.5)'} />
    ))}
  </g>
);

/** 顔のない人物アイコン（丸の中）。bot で線だけの網目になる */
const Avatar: React.FC<{x: number; y: number; r: number; bot: number; t: number; female?: boolean}> = ({x, y, r, bot, t, female}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="rgba(196,22,46,0.25)" stroke={C.gold} strokeWidth={2} opacity={1 - bot * 0.6} />
    <g opacity={1 - bot}>
      <circle cy={-r * 0.22} r={r * 0.32} fill={C.goldHi} />
      <path d={`M${-r * 0.55},${r * 0.62} Q0,${r * 0.05} ${r * 0.55},${r * 0.62}`} fill={C.goldHi} />
      {female && <path d={`M${-r * 0.38},${-r * 0.2} Q0,${-r * 0.85} ${r * 0.38},${-r * 0.2} L${r * 0.42},${r * 0.25} L${-r * 0.42},${r * 0.25} Z`} fill={C.goldHi} opacity={0.8} />}
    </g>
    <g opacity={bot} stroke="#7fd8ff" strokeWidth={1.6} fill="none">
      <circle r={r} strokeDasharray="6 5" transform={`rotate(${t * 30})`} />
      <circle cy={-r * 0.22} r={r * 0.32} />
      <path d={`M${-r * 0.55},${r * 0.62} Q0,${r * 0.05} ${r * 0.55},${r * 0.62}`} />
      {[-0.5, -0.25, 0, 0.25, 0.5].map((k) => (
        <line key={k} x1={-r * 0.8} x2={r * 0.8} y1={k * r * 1.6} y2={k * r * 1.6} opacity={0.35} />
      ))}
    </g>
  </g>
);

// ---------- 本編 ----------
export const Body: React.FC<BodyProps> = ({lines, subs, duration, endFade = true}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const shelf = useMemo(() => {
    const r = rng(91);
    return Array.from({length: 4}, () => Array.from({length: 40}, () => ({w: 40 + r() * 50, h: 50 + r() * 50, c: ['#5a1a24', '#6b5426', '#2c3a52', '#4a2f3a'][Math.floor(r() * 4)]})));
  }, []);
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const show = (w: readonly [number, number]) => fadeWin(t, w[0], w[1], 0.5);

  const gF = win('f1', 'f1'), gM = win('m0', 'm4'), gA1 = win('a0', 'a1'), gA2 = win('a2', 'a4'), gA3 = win('a5', 'a7'), gP = win('p1', 'p3');
  const gH = win('h0', 'h2'), gS = win('h3', 's3'), gX = win('x1', 'x3'), gK = win('k1', 'k4'), gN = win('n1', 'n2', 0.45, 0.2);
  const gB = win('b0', 'b8'), gT = win('t1', 't8'), gU = win('u1', 'u4'), gW = win('w0', 'w5'), gW2 = win('w6', 'wb', 0.45, 1.5);

  // 強調テロップの時間（表示中は背景を暗くぼかす＝要素を重ねない）
  const tel = (a: number, b: number) => fadeWin(t, a, b, 0.3);
  const T1: [number, number] = [E('f1') - 1.6, E('f1') + 1.0];
  const T2: [number, number] = [S('a5') + 1.4, E('a5') + 0.4];
  const T3: [number, number] = [S('a6') + 1.6, E('a6') + 0.5];
  const T4: [number, number] = [S('a7') - 0.1, E('a7') + 0.8];
  const T5: [number, number] = [S('h2') + 0.2, E('h2') + 0.5];
  const T6: [number, number] = [S('k1') - 0.1, E('k2') + 0.2];
  const T7: [number, number] = [E('b5') - 0.4, E('b6') + 0.4];
  const T8: [number, number] = [S('w6') - 0.1, E('w7') + 0.3];
  const T9: [number, number] = [S('t5') - 0.1, E('t6') + 0.4];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t + 40} warm={0.6} />

      {/* f1：2026年の研究 */}
      {show(gF) > 0 && (
        <AbsoluteFill style={{opacity: show(gF)}}>
          <Drift t={t} a={gF[0]} b={gF[1]} dim={tel(...T1)}>
            <RecordCard t={t} t0={S('f1') - 0.2} no="03" x={150} y={250} rows={[['発表', '2026'], ['種類', '研究論文'], ['対象', '日本の男性'], ['人数', '5,735人']]} />
            <svg width={900} height={600} style={{position: 'absolute', left: 900, top: 230, overflow: 'visible'}}>
              {[0, 1, 2, 3].map((i) => {
                const a = ramp(t, S('f1') + 0.6 + i * 0.25, S('f1') + 1.0 + i * 0.25);
                const lit = i === 2 ? ramp(t, S('f1') + 3.2, S('f1') + 3.8) : 0;
                return <Pict key={i} t={t} ph={i} x={140 + i * 200} y={330} s={1.6} color={lit ? C.crimsonHi : 'rgba(243,236,224,0.35)'} o={a} />;
              })}
              <text x={440} y={470} textAnchor="middle" fontFamily={SERIF} fontSize={70} fill={C.ink} opacity={ramp(t, S('f1') + 3.4, S('f1') + 4)}>
                4人に<tspan fill={C.crimsonHi}>1</tspan>人
              </text>
            </svg>
          </Drift>
          <Telop t={t} a={T1[0]} b={T1[1]} size={96} y={420} parts={[['性欲は高いのに、', false], ['性交がない', true]]} />
        </AbsoluteFill>
      )}

      {/* m0〜m4：夜の街のメニュー＝試薬びん */}
      {show(gM) > 0 && (
        <AbsoluteFill style={{opacity: show(gM)}}>
          <Drift t={t} a={gM[0]} b={gM[1]} dx={40}>
            {(() => {
              const back = ramp(t, S('m1') - 0.3, S('m1') + 0.5);
              return (
                <>
                  <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.65 * back, filter: `blur(${back * 5}px)`}}>
                    <Skyline t={t} o={1} />
                  </div>
                  <div style={{position: 'absolute', left: 140, right: 140, top: 630, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)', opacity: back}} />
                  {([['m1', 'キャバクラ\nラウンジ', ICON.glass, C.crimsonHi], ['m2', 'レンタル彼女', ICON.clock, '#ff7aa8'], ['m3', 'パパ活', ICON.envelope, C.goldHi], ['m4', '性風俗', ICON.door, C.crimson]] as const).map(([id, label, icon, col], i) => {
                    const a = ramp(t, S(id) - 0.2, S(id) + 0.5);
                    return <Bottle key={id} t={t} x={330 + i * 420} y={250 + (1 - a) * 60} s={1.15} fill={0.25 + 0.45 * a} color={col} label={label} icon={icon} o={a} />;
                  })}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* a0〜a1：2015年の事件 */}
      {show(gA1) > 0 && (
        <AbsoluteFill style={{opacity: show(gA1)}}>
          <Drift t={t} a={gA1[0]} b={gA1[1]}>
            <RecordCard t={t} t0={S('a0') + 0.2} title="事件記録" no="" x={130} y={240} width={640}
              rows={[['年', '2015'], ['場所', '不倫サイト'], ['出来事', 'ハッカーの侵入'], ['流出', '会員 約3600万人分']]} />
            {(() => {
              const a = ramp(t, S('a1') + 0.2, S('a1') + 0.8);
              const n = Math.round(ramp(t, S('a1') + 3.0, S('a1') + 5.6) * 3600);
              const cards = Array.from({length: 18}, (_, i) => i);
              return (
                <div style={{position: 'absolute', left: 860, top: 150, width: 960, height: 700, opacity: a}}>
                  <div style={{position: 'absolute', left: 0, top: 0, fontFamily: SANS, fontSize: 30, letterSpacing: 6, color: C.gold}}>アシュレイ・マディソン</div>
                  <svg width={960} height={520} style={{position: 'absolute', top: 60, overflow: 'visible'}}>
                    {[0, 1, 2, 3].map((k) => (
                      <g key={k}>
                        <ellipse cx={140} cy={100 + k * 70} rx={110} ry={28} fill="rgba(20,26,48,0.95)" stroke={C.gold} strokeWidth={2} />
                        <rect x={30} y={100 + k * 70} width={220} height={70} fill="rgba(20,26,48,0.95)" />
                        <line x1={30} x2={30} y1={100 + k * 70} y2={170 + k * 70} stroke={C.gold} strokeWidth={2} />
                        <line x1={250} x2={250} y1={100 + k * 70} y2={170 + k * 70} stroke={C.gold} strokeWidth={2} />
                      </g>
                    ))}
                    <ellipse cx={140} cy={380} rx={110} ry={28} fill="rgba(20,26,48,0.95)" stroke={C.gold} strokeWidth={2} />
                    <path d="M235,190 L290,170" stroke={C.crimsonHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} opacity={ramp(t, S('a1') + 1.0, S('a1') + 1.4)} />
                    {cards.map((i) => {
                      const st = S('a1') + 1.4 + i * 0.32;
                      const p = cl((t - st) / 3.2);
                      if (p <= 0) return null;
                      const yy = 180 + Math.sin(i * 1.7) * 150 * p - 20 * p;
                      return (
                        <g key={i} transform={`translate(${290 + p * 620},${yy}) rotate(${(i % 5 - 2) * 8 * p})`} opacity={1 - p * 0.85}>
                          <rect x={-46} y={-30} width={92} height={60} rx={6} fill="rgba(243,236,224,0.9)" />
                          <circle cx={-24} cy={-4} r={12} fill={C.crimson} />
                          <rect x={-6} y={-14} width={40} height={7} rx={3} fill="rgba(40,10,20,0.5)" />
                          <rect x={-6} y={2} width={30} height={7} rx={3} fill="rgba(40,10,20,0.35)" />
                        </g>
                      );
                    })}
                  </svg>
                  <div style={{position: 'absolute', left: 300, top: 440, opacity: ramp(t, S('a1') + 3.0, S('a1') + 3.4)}}>
                    <Num v={`約${n}`} unit="万人分" size={130} unitSize={56} />
                  </div>
                </div>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* a2〜a4：話しかけていた女性はボットだった */}
      {show(gA2) > 0 && (
        <AbsoluteFill style={{opacity: show(gA2)}}>
          <Drift t={t} a={gA2[0]} b={gA2[1]}>
            {(() => {
              const chatO = 1 - ramp(t, S('a3') + 1.2, S('a3') + 1.8);
              const bot = ramp(t, E('a2') - 1.8, E('a2') - 0.8);
              const botsO = ramp(t, S('a3') + 1.4, S('a3') + 2.0) * (1 - ramp(t, S('a4') - 0.4, S('a4')));
              const n = Math.round(ramp(t, S('a3') + 1.6, S('a3') + 3.6) * 70000);
              const flood = ramp(t, S('a3') + 4.2, E('a3'));
              const payO = ramp(t, S('a4') - 0.3, S('a4') + 0.4);
              return (
                <>
                  {/* スマートフォンの会話 */}
                  <div style={{position: 'absolute', left: 560, top: 110, width: 800, height: 740, opacity: chatO}}>
                    <svg width={800} height={740} style={{overflow: 'visible'}}>
                      <rect x={200} y={0} width={400} height={740} rx={48} fill="rgba(8,10,20,0.92)" stroke="rgba(255,245,230,0.55)" strokeWidth={3} />
                      <rect x={330} y={20} width={140} height={16} rx={8} fill="rgba(255,245,230,0.25)" />
                      <Avatar x={290} y={110} r={44} bot={bot} t={t} female />
                      <text x={350} y={104} fontFamily={SANS} fontSize={26} fill={bot > 0.5 ? '#7fd8ff' : C.ink}>{bot > 0.5 ? '自動返信プログラム' : '女性会員'}</text>
                      {[0, 1, 2, 3, 4].map((i) => {
                        const st = S('a2') + 0.4 + i * 0.7;
                        const left = i % 2 === 0;
                        return <Bubble key={i} x={left ? 240 : 360} y={190 + i * 100} w={200} left={left} o={ramp(t, st, st + 0.3)} color={left && bot > 0.5 ? 'rgba(127,216,255,0.75)' : undefined} />;
                      })}
                    </svg>
                    <div style={{position: 'absolute', left: 620, top: 80, width: 300, fontFamily: SERIF, fontSize: 44, color: '#7fd8ff', opacity: bot, textShadow: '0 0 20px rgba(127,216,255,0.6)'}}>本物ではない<br />女性</div>
                  </div>
                  {/* 7万を超えるボットと、何百万通ものメッセージ */}
                  {botsO > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: botsO}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {Array.from({length: 84}, (_, i) => {
                          const cx = 860 + (i % 14) * 68, cy = 170 + Math.floor(i / 14) * 78;
                          const a = ramp(t, S('a3') + 1.5 + i * 0.02, S('a3') + 1.8 + i * 0.02);
                          return <g key={i} opacity={a}><Avatar x={cx} y={cy} r={24} bot={1} t={t + i} /></g>;
                        })}
                        {Array.from({length: 40}, (_, i) => {
                          const r = rng(300 + i)();
                          const p = cl((t - (S('a3') + 4.2 + r * 2.2)) / 1.6);
                          if (p <= 0 || p >= 1) return null;
                          return <g key={'m' + i} transform={`translate(${1500 - p * 1300},${200 + r * 420 + Math.sin(p * 6 + i) * 30}) scale(0.55)`} opacity={(1 - p) * flood}><Bubble x={0} y={0} w={120} left={false} o={1} color="rgba(127,216,255,0.8)" /></g>;
                        })}
                      </svg>
                      <div style={{position: 'absolute', left: 150, top: 300}}>
                        <div style={{fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 6, marginBottom: 10}}>女性のボット</div>
                        <Num v={n >= 70000 ? '7' : (n / 10000).toFixed(1)} unit="万を超える" size={150} unitSize={50} color="#7fd8ff" />
                        <div style={{fontFamily: SERIF, fontSize: 44, color: C.ink, marginTop: 30, opacity: flood}}>何百万通ものメッセージ</div>
                      </div>
                    </div>
                  )}
                  {/* お金を払った相手は、そこにいない */}
                  {payO > 0 && (
                    <svg width={W} height={H} style={{position: 'absolute', opacity: payO}}>
                      <Pict t={t} x={520} y={700} s={3} color="rgba(243,236,224,0.82)" />
                      <rect x={600} y={460} width={70} height={120} rx={12} fill="rgba(127,216,255,0.25)" stroke="#7fd8ff" strokeWidth={2} style={{filter: 'drop-shadow(0 0 16px rgba(127,216,255,0.8))'}} />
                      <Pict t={t} ph={2} x={1420} y={700} s={3} color="#7fd8ff" dashed o={0.5 + 0.25 * Math.sin(t * 3)} />
                      {Array.from({length: 10}, (_, i) => {
                        const p = (((t - S('a4')) * 0.55 + i / 10) % 1 + 1) % 1;
                        const x = 680 + p * 700, y = 470 - Math.sin(p * Math.PI) * 160;
                        return <g key={i} opacity={Math.sin(p * Math.PI)}><circle cx={x} cy={y} r={22} fill={C.gold} stroke={C.goldHi} strokeWidth={3} /><circle cx={x} cy={y} r={11} fill="none" stroke="#7a4a10" strokeWidth={3} /></g>;
                      })}
                      <text x={1420} y={800} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill="#7fd8ff">そこにいない女性</text>
                    </svg>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* a5〜a7：問い */}
      {show(gA3) > 0 && (
        <AbsoluteFill style={{opacity: show(gA3)}}>
          <Drift t={t} a={gA3[0]} b={gA3[1]} dim={Math.max(tel(...T2), tel(...T3), tel(...T4))}>
            <svg width={W} height={H} style={{position: 'absolute'}}>
              <Pict t={t} x={700} y={760} s={3.4} color="rgba(243,236,224,0.8)" />
              <Pict t={t} ph={2} x={1220} y={760} s={3.4} color="#7fd8ff" dashed o={0.6} />
            </svg>
          </Drift>
          <Telop t={t} a={T2[0]} b={T2[1]} size={104} y={420} parts={[['存在すらしない', true], ['女性', false]]} />
          <Telop t={t} a={T3[0]} b={T3[1]} size={104} y={420} parts={[['本当に', false], ['体だけ', true], ['なのか', false]]} />
          <Telop t={t} a={T4[0]} b={T4[1]} size={100} y={420} parts={[['なぜ男性は、', false], ['浮気', true], ['をしたくなるのか', false]]} />
        </AbsoluteFill>
      )}

      {/* p1〜p3：研究で解き明かす・脳の設計図・妻の見方 */}
      {show(gP) > 0 && (
        <AbsoluteFill style={{opacity: show(gP)}}>
          <Drift t={t} a={gP[0]} b={gP[1]}>
            {(() => {
              const bp = ramp(t, S('p2') - 0.2, S('p2') + 0.6);
              const badgesO = ramp(t, S('p1') + 0.3, S('p1') + 0.9) * (1 - bp);
              const tz = ramp(t, S('p3') - 0.2, S('p3') + 0.5);
              return (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center', gap: 120, opacity: badgesO}}>
                    {[['心理学', 'M-26,10 Q-30,-30 0,-34 Q34,-34 30,4 Q28,20 14,22 L14,36 L-14,36 L-14,24 Q-24,20 -26,10 Z'], ['脳科学', 'M-30,0 L-15,-26 L15,-26 L30,0 L15,26 L-15,26 Z M15,-26 L40,-40 M-30,0 L-50,0'], ['生物学', 'M-14,0 A22,22 0 1 1 -14,0.1 Z M18,0 A22,22 0 1 1 18,0.1 Z']].map(([name, d], i) => {
                      const a = ramp(t, S('p1') + 2.6 + i * 0.5, S('p1') + 3.1 + i * 0.5);
                      return (
                        <div key={name} style={{textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
                          <svg width={240} height={240} viewBox="-120 -120 240 240">
                            <circle r={108} fill="rgba(20,26,48,0.8)" stroke={C.gold} strokeWidth={2.5} />
                            <circle r={96} fill="none" stroke={C.gold} strokeWidth={1} opacity={0.4} strokeDasharray="4 6" transform={`rotate(${t * 12})`} />
                            <path d={d} stroke={C.goldHi} strokeWidth={4} fill="none" transform="scale(1.5)" strokeLinejoin="round" />
                          </svg>
                          <div style={{fontFamily: SERIF, fontSize: 48, color: C.ink, marginTop: 18, letterSpacing: 4}}>{name}</div>
                        </div>
                      );
                    })}
                  </div>
                  {bp > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: bp * (1 - tz)}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {Array.from({length: 40}, (_, i) => <line key={'v' + i} x1={i * 50} x2={i * 50} y1={0} y2={H} stroke={C.gold} strokeWidth={0.6} opacity={0.12} />)}
                        {Array.from({length: 24}, (_, i) => <line key={'h' + i} x1={0} x2={W} y1={i * 50} y2={i * 50} stroke={C.gold} strokeWidth={0.6} opacity={0.12} />)}
                        <rect x={1060} y={170} width={700} height={560} fill="none" stroke={C.goldHi} strokeWidth={2.5} />
                        <rect x={1060} y={650} width={700} height={80} fill="rgba(217,179,106,0.12)" stroke={C.goldHi} strokeWidth={2} />
                        {[0, 1, 2, 3].map((i) => {
                          const p = ramp(t, S('p2') + 0.6 + i * 0.3, S('p2') + 1.6 + i * 0.3);
                          const yy = 293 + i * 120, x1 = 1610 - i * 140, ny = 540;
                          return (
                            <g key={i}>
                              <path d={`M640,${yy} L${x1},${yy} L${x1},${ny}`} fill="none" stroke={C.goldHi} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{filter: `drop-shadow(0 0 6px ${C.gold})`}} />
                              <circle cx={x1} cy={ny} r={18} fill="rgba(20,26,48,0.9)" stroke={C.goldHi} strokeWidth={3} opacity={p} />
                            </g>
                          );
                        })}
                        <path d="M1150,600 Q1180,420 1330,450 Q1420,330 1540,420 Q1700,400 1680,600" fill="none" stroke={C.gold} strokeWidth={2} strokeDasharray="10 8" opacity={ramp(t, S('p2') + 1.6, S('p2') + 2.4)} />
                      </svg>
                      {([['キャバクラ・ラウンジ', C.crimsonHi], ['レンタル彼女', '#ff7aa8'], ['パパ活', C.goldHi], ['性風俗', C.crimson]] as const).map(([label, col], i) => (
                        <div key={label} style={{position: 'absolute', left: 140, top: 270 + i * 120, display: 'flex', alignItems: 'center', gap: 20}}>
                          <div style={{width: 30, height: 46, borderRadius: '4px 4px 12px 12px', background: col, boxShadow: `0 0 18px ${col}`}} />
                          <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink, width: 400}}>{label}</div>
                        </div>
                      ))}
                      <div style={{position: 'absolute', left: 1060, width: 700, top: 668, textAlign: 'center', fontFamily: SERIF, fontSize: 44, color: C.goldHi, letterSpacing: 6}}>設計図　男性の脳</div>
                    </div>
                  )}
                  {tz > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: tz}}>
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        <Pict t={t} x={760} y={780} s={3.6} color="rgba(243,236,224,0.78)" />
                        <circle cx={760} cy={430} r={10} fill={C.goldHi} opacity={0} />
                      </svg>
                      <div style={{position: 'absolute', left: 1000, top: 330, fontFamily: SERIF, fontSize: 84, color: C.ink, letterSpacing: 4, textShadow: '0 0 24px rgba(255,190,120,0.3)'}}>
                        「<span style={{color: C.key}}>浮気じゃない</span>」
                        <div style={{fontFamily: SERIF, fontSize: 46, color: C.dim, marginTop: 30, letterSpacing: 2}}>妻は、どう見ているか</div>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      <ChapterCard t={t} a={S('c1') - 0.3} b={E('c1') + 0.2} no="第1章" title="家庭で起きていること" />

      {/* h0〜h2：アメリカの社会調査と、日本との比較 */}
      {show(gH) > 0 && (
        <AbsoluteFill style={{opacity: show(gH)}}>
          <Drift t={t} a={gH[0]} b={gH[1]} dim={tel(...T5)}>
            {(() => {
              const cmp = ramp(t, S('h2') - 0.6, S('h2') + 0.2);
              return (
                <>
                  <div style={{opacity: 1 - cmp}}>
                    <RecordCard t={t} t0={S('h0') + 0.3} no="04" x={150} y={260} rows={[['国', 'アメリカ'], ['種類', '総合社会調査'], ['対象', '結婚中の浮気']]} />
                    <Cylinder t={t} t0={S('h1') + 6.0} pct={20} color="r" label="男性" x={1060} y={250} />
                    <Cylinder t={t} t0={S('h1') + 7.6} pct={13} color="g" label="女性" x={1460} y={250} />
                  </div>
                  {cmp > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: cmp}}>
                      {([['日本', 33, 16, 280], ['アメリカ', 20, 13, 1060]] as const).map(([name, m, w, x]) => (
                        <div key={name}>
                          <div style={{position: 'absolute', left: x, width: 600, top: 110, textAlign: 'center', fontFamily: SERIF, fontSize: 52, color: C.gold, letterSpacing: 8}}>{name}</div>
                          <div style={{position: 'absolute', left: x + 30, top: 330, transform: 'scale(0.82)', transformOrigin: '0 0'}}>
                            <Cylinder t={t} t0={S('h2') - 0.4} pct={m} color="r" label="男性" x={0} y={0} />
                            <Cylinder t={t} t0={S('h2') - 0.2} pct={w} color="g" label="女性" x={320} y={0} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T5[0]} b={T5[1]} size={96} y={420} parts={[['浮気をする男性は、', false], ['女性より多い', true]]} />
        </AbsoluteFill>
      )}

      {/* h3・s1〜s3：休日のスーパーの夫婦と、消えた緊張感 */}
      {show(gS) > 0 && (
        <AbsoluteFill style={{opacity: show(gS)}}>
          <Drift t={t} a={gS[0]} b={gS[1]} dx={20}>
            {(() => {
              const tension = 0.88 - 0.7 * ramp(t, S('s3') + 0.4, E('s3') - 0.4);
              const ga = ramp(t, S('s2') - 0.2, S('s2') + 0.5);
              return (
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  <g transform={`translate(${((t * 60) % 2000) - 2000},0)`} opacity={0.55}>
                    {[0, 1].map((rep) => (
                      <g key={rep} transform={`translate(${rep * 2000},0)`}>
                        {shelf.map((row, ri) => {
                          let x = 0;
                          return (
                            <g key={ri}>
                              <rect x={0} y={170 + ri * 150 + 110} width={2000} height={10} fill="rgba(217,179,106,0.35)" />
                              {row.map((b, k) => {
                                const el = <rect key={k} x={x} y={170 + ri * 150 + 110 - b.h} width={b.w} height={b.h} rx={4} fill={b.c} />;
                                x += b.w + 8;
                                return x < 2000 ? el : null;
                              })}
                            </g>
                          );
                        })}
                      </g>
                    ))}
                  </g>
                  <rect x={0} y={800} width={W} height={280} fill="#05070e" />
                  <rect x={0} y={798} width={W} height={3} fill={C.gold} opacity={0.3} />
                  {/* カート */}
                  <g transform="translate(560,0)">
                    <path d="M0,620 L190,620 L170,740 L22,740 Z" fill="rgba(243,236,224,0.08)" stroke="rgba(243,236,224,0.7)" strokeWidth={4} />
                    {[0, 1, 2, 3].map((k) => <line key={k} x1={10 + k * 45} x2={30 + k * 38} y1={620} y2={740} stroke="rgba(243,236,224,0.35)" strokeWidth={2} />)}
                    <line x1={190} x2={225} y1={620} y2={585} stroke="rgba(243,236,224,0.7)" strokeWidth={5} />
                    {[40, 160].map((cx) => (
                      <g key={cx} transform={`translate(${cx},780) rotate(${t * 240})`}>
                        <circle r={18} fill="none" stroke="rgba(243,236,224,0.7)" strokeWidth={4} />
                        <line x1={-18} x2={18} y1={0} y2={0} stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
                      </g>
                    ))}
                  </g>
                  <Walker t={t} x={830} y={795} s={1.75} color="rgba(243,236,224,0.85)" pushing dir={-1} />
                  <Walker t={t} ph={1.6} x={1080} y={795} s={1.6} color="rgba(255,190,160,0.8)" female dir={-1} />
                  {/* 緊張感のメーター */}
                  <g opacity={ga} transform="translate(1380,250)">
                    <rect x={-30} y={-30} width={500} height={480} rx={18} fill="rgba(5,7,14,0.82)" stroke="rgba(217,179,106,0.4)" strokeWidth={1.5} />
                    <rect x={0} y={0} width={60} height={420} rx={30} fill="rgba(255,255,255,0.05)" stroke="rgba(255,245,230,0.7)" strokeWidth={3} />
                    <rect x={8} y={8 + 404 * (1 - tension)} width={44} height={404 * tension} rx={22} fill={tension > 0.5 ? C.crimsonHi : '#8a7a7a'} style={{filter: `drop-shadow(0 0 ${14 * tension}px ${C.crimsonHi})`}} />
                    <text x={100} y={60} fontFamily={SERIF} fontSize={44} fill={C.ink}>緊張感</text>
                    <text x={100} y={115} fontFamily={SERIF} fontSize={36} fill={C.dim}>相手を意識する空気</text>
                    <text x={100} y={400} fontFamily={SANS} fontSize={34} fill={C.gold} opacity={ramp(t, S('s2'), S('s2') + 0.6)}>穏やか・信頼</text>
                  </g>
                </svg>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* x1〜x3：2016年の調査 */}
      {show(gX) > 0 && (
        <AbsoluteFill style={{opacity: show(gX)}}>
          <Drift t={t} a={gX[0]} b={gX[1]}>
            {(() => {
              const rk = ramp(t, S('x2') - 0.3, S('x2') + 0.3);
              return (
                <>
                  <div style={{opacity: 1 - rk}}>
                    <RecordCard t={t} t0={S('x1') - 0.2} no="05" x={150} y={250} rows={[['年', '2016'], ['種類', '全国の意識調査'], ['対象', '既婚者']]} />
                    <Cylinder t={t} t0={S('x1') + 3.2} pct={47} color="r" label="性生活がない" x={1260} y={250} />
                  </div>
                  {rk > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: rk}}>
                      <div style={{position: 'absolute', left: 260, top: 150, fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 6}}>性生活がない理由（男性）</div>
                      <HBar t={t} t0={S('x2') + 0.8} rank="1位" label="仕事で疲れている" pct={35.2} max={50} dec={1} color={C.crimsonHi} y={260} />
                      <HBar t={t} t0={S('x3') + 0.4} rank="2位" label="家族のように思えるから" pct={12.8} max={50} dec={1} color={C.goldHi} y={480} />
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* k1〜k4：家族のように思える → 何かが消えた */}
      {show(gK) > 0 && (
        <AbsoluteFill style={{opacity: show(gK)}}>
          <Drift t={t} a={gK[0]} b={gK[1]} dim={tel(...T6)}>
            {(() => {
              const fade = ramp(t, S('k4') + 0.4, E('k4') + 0.4);
              return (
                <div style={{position: 'absolute', left: 960 - 450, top: 40, filter: `saturate(${1 - 0.85 * fade}) brightness(${1 - 0.3 * fade})`}}>
                  <Flask t={t} fill={0.6} swirl={0.4} scale={1.05} ribbons={1 - fade} />
                </div>
              );
            })()}
          </Drift>
          <Telop t={t} a={T6[0]} b={T6[1]} size={120} y={410} parts={[['家族のように', true], ['思える', false]]} />
        </AbsoluteFill>
      )}

      {/* n1〜n2・第2章の始まり：5つの欲求の試薬びん */}
      {(() => {
        const a = fadeWin(t, gN[0], gN[1] + 0.3, 0.5);
        if (a <= 0) return null;
        return (
          <AbsoluteFill style={{opacity: a}}>
            <Drift t={t} a={gN[0]} b={gN[1]}>
              <div style={{position: 'absolute', left: 140, right: 140, top: 700, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
              {[0, 1, 2, 3, 4].map((i) => {
                const ap = ramp(t, S('n1') + 1.2 + i * 0.25, S('n1') + 1.7 + i * 0.25);
                return <Bottle key={i} t={t} x={360 + i * 300} y={330 + (1 - ap) * 50} s={0.95} fill={0} color={C.crimsonHi} label={`${i + 1}つ目`} num="？" o={ap} />;
              })}
            </Drift>
          </AbsoluteFill>
        );
      })()}

      <ChapterCard t={t} a={S('c2') - 0.3} b={E('c2') + 0.2} no="第2章" title="1つ目の欲求「体」" sub="性風俗" />

      {/* b0〜b8：キャンパスの実験 */}
      {show(gB) > 0 && (
        <AbsoluteFill style={{opacity: show(gB)}}>
          <Drift t={t} a={gB[0]} b={gB[1]} dim={tel(...T7)}>
            {(() => {
              const b0 = 1 - ramp(t, S('b1') - 0.4, S('b1') + 0.2);
              const scene = ramp(t, S('b1') - 0.2, S('b1') + 0.6) * (1 - ramp(t, S('b4') - 0.5, S('b4')));
              const bars = ramp(t, S('b4') - 0.4, S('b4') + 0.2);
              const dk = ramp(t, S('b7') - 0.4, S('b7') + 0.2);
              const approach = ramp(t, S('b2'), E('b2') + 0.5);
              return (
                <>
                  {b0 > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: b0}}>
                      <Bottle t={t} x={960} y={300} s={1.25} fill={0.08} color={C.crimson} label="1つ目の欲求" num="体" />
                    </div>
                  )}
                  {scene > 0 && (
                    <svg width={W} height={H} style={{position: 'absolute', opacity: scene}}>
                      {/* 夜のキャンパス：校舎と時計台の影、街灯 */}
                      <path d="M120,800 L120,430 L420,430 L420,800 Z M460,800 L460,380 L560,320 L660,380 L660,800 Z M700,800 L700,460 L1080,460 L1080,800 Z M1400,800 L1400,420 L1820,420 L1820,800 Z" fill="#0a0e1c" stroke="rgba(217,179,106,0.25)" strokeWidth={1.5} />
                      <circle cx={560} cy={400} r={26} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={0.6} />
                      {Array.from({length: 14}, (_, i) => <rect key={i} x={150 + (i % 7) * 38 + (i > 6 ? 0 : 0)} y={470 + Math.floor(i / 7) * 60} width={18} height={26} fill="#ffcf8a" opacity={0.3 + 0.3 * Math.sin(t + i)} />)}
                      <line x1={1250} x2={1250} y1={800} y2={520} stroke="rgba(243,236,224,0.5)" strokeWidth={6} />
                      <ellipse cx={1250} cy={525} rx={30} ry={12} fill={C.goldHi} style={{filter: 'drop-shadow(0 0 30px #ffd98a)'}} />
                      <ellipse cx={1250} cy={800} rx={220} ry={30} fill={C.goldHi} opacity={0.12} />
                      <rect x={0} y={800} width={W} height={280} fill="#05070e" />
                      <Walker t={t} x={900 + approach * 230} y={800} s={1.6} color="rgba(255,190,160,0.85)" female ph={0.5} />
                      <Walker t={t * 0.15} x={1330} y={800} s={1.7} color="rgba(243,236,224,0.85)" dir={-1} />
                      <g opacity={ramp(t, S('b3') - 0.2, S('b3') + 0.3) * (1 - ramp(t, E('b3') + 0.2, E('b3') + 0.6))}>
                        <rect x={980} y={430} width={300} height={90} rx={40} fill="rgba(243,236,224,0.92)" />
                        <path d="M1150,515 L1170,560 L1190,515 Z" fill="rgba(243,236,224,0.92)" />
                        <text x={1130} y={488} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill="#2a0a10">今夜、私と…</text>
                      </g>
                    </svg>
                  )}
                  {bars > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: bars}}>
                      <div style={{opacity: 1 - dk}}>
                        <div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 6}}>1989年　アメリカの大学　誘いに応じた割合</div>
                        <Cylinder t={t} t0={S('b4') + 1.6} pct={75} color="r" label="男子学生" x={620} y={250} />
                        <Cylinder t={t} t0={S('b5')} pct={0} color="g" label="女子学生" x={1120} y={250} />
                      </div>
                      {dk > 0 && (
                        <div style={{opacity: dk}}>
                          <div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 6}}>のちの実験　デンマーク　誘いに応じた割合</div>
                          <Cylinder t={t} t0={S('b7') + 2.2} pct={59} color="r" label="独身の男性" x={620} y={250} />
                          <Cylinder t={t} t0={S('b7') + 4.6} pct={0} color="g" label="独身の女性" x={1120} y={250} />
                        </div>
                      )}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T7[0]} b={T7[1]} type="num" size={120} y={400} parts={[['男 ', false], ['75%', true], ['　女 ', false], ['0%', true]]} />
        </AbsoluteFill>
      )}

      {/* t1〜t8：トリヴァースの理論（負担の差のてんびん） */}
      {show(gT) > 0 && (
        <AbsoluteFill style={{opacity: show(gT)}}>
          <Drift t={t} a={gT[0]} b={gT[1]} dim={tel(...T9)}>
            {(() => {
              const w1 = ramp(t, S('t2') + 1.6, S('t2') + 2.4), w2 = ramp(t, S('t3') + 0.2, S('t3') + 0.8), w3 = ramp(t, S('t4') + 1.8, S('t4') + 2.4);
              const tilt = 14 * (w1 * 0.6 + w2 * 0.4) - 2 * w3 + Math.sin(t * 1.6) * 0.8;
              const card = ramp(t, S('t1') + 0.2, S('t1') + 0.8);
              const rule = ramp(t, S('t7'), S('t7') + 0.6);
              const rad = (tilt * Math.PI) / 180;
              const lx = 960 - 380 * Math.cos(rad), ly = 360 + 380 * Math.sin(rad), rx = 960 + 380 * Math.cos(rad), ry = 360 - 380 * Math.sin(rad);
              return (
                <>
                  <div style={{position: 'absolute', left: 120, top: 110, opacity: card, fontFamily: SERIF, color: C.ink}}>
                    <div style={{fontFamily: SANS, fontSize: 28, color: C.gold, letterSpacing: 6}}>生物学者</div>
                    <div style={{fontSize: 52, letterSpacing: 4}}>ロバート・トリヴァース</div>
                  </div>
                  <svg width={W} height={H} style={{position: 'absolute', opacity: ramp(t, S('t1') + 1.0, S('t1') + 1.8)}}>
                    <path d="M960,360 L900,780 L1020,780 Z" fill="rgba(217,179,106,0.15)" stroke={C.gold} strokeWidth={3} />
                    <rect x={840} y={780} width={240} height={16} rx={6} fill={C.gold} opacity={0.6} />
                    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.goldHi} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                    <circle cx={960} cy={360} r={14} fill={C.goldHi} />
                    {[[lx, ly, '女性'], [rx, ry, '男性']].map(([x, y, name], i) => (
                      <g key={i} transform={`translate(${x},${y})`}>
                        <line x1={-110} x2={0} y1={150} y2={0} stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
                        <line x1={110} x2={0} y1={150} y2={0} stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
                        <path d="M-130,150 L130,150 Q110,190 0,190 Q-110,190 -130,150 Z" fill="rgba(217,179,106,0.25)" stroke={C.gold} strokeWidth={3} />
                        <text x={0} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={i ? C.ink : C.crimsonHi}>{name}</text>
                      </g>
                    ))}
                    {/* 女性の皿：妊娠10か月近く・授乳 */}
                    <g transform={`translate(${lx},${ly})`}>
                      <g opacity={w1} transform={`translate(0,${(1 - w1) * -80})`}>
                        <rect x={-120} y={58} width={240} height={90} rx={8} fill="rgba(196,22,46,0.85)" />
                        <text x={0} y={116} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill="#fff">妊娠 10か月近く</text>
                      </g>
                      <g opacity={w2} transform={`translate(0,${(1 - w2) * -80})`}>
                        <rect x={-100} y={-12} width={200} height={68} rx={8} fill="rgba(255,122,168,0.85)" />
                        <text x={0} y={34} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill="#fff">授乳</text>
                      </g>
                    </g>
                    {/* 男性の皿：ほんのわずか */}
                    <g transform={`translate(${rx},${ry})`} opacity={w3}>
                      <rect x={-22} y={124} width={44} height={24} rx={4} fill={C.goldHi} />
                      <text x={0} y={104} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill={C.goldHi}>ほんのわずか</text>
                    </g>
                  </svg>
                  <div style={{position: 'absolute', right: 120, top: 130, fontFamily: SERIF, fontSize: 44, color: C.goldHi, opacity: rule, letterSpacing: 2}}>動物の世界で広く見られる差</div>
                </>
              );
            })()}
          </Drift>
          {(() => {
            const o = tel(...T9);
            if (o <= 0) return null;
            const p2 = ramp(t, S('t6') - 0.1, S('t6') + 0.4);
            return (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: C.ink, letterSpacing: 4, textShadow: '0 0 30px rgba(255,190,120,0.35)'}}>
                  <div>女性は、相手を<span style={{color: C.key}}>慎重に選ぶ</span></div>
                  <div style={{opacity: p2, marginTop: 30}}>男性は、<span style={{color: C.key}}>数を求めて競う</span></div>
                </div>
              </AbsoluteFill>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* u1〜u4：バスの2つの戦略 */}
      {show(gU) > 0 && (
        <AbsoluteFill style={{opacity: show(gU)}}>
          <Drift t={t} a={gU[0]} b={gU[1]}>
            {(() => {
              const card = ramp(t, S('u1') + 0.2, S('u1') + 0.8);
              const s1 = ramp(t, S('u2') + 0.3, S('u2') + 1.6), s2 = ramp(t, S('u2') + 2.2, S('u2') + 3.6);
              const men = ramp(t, S('u3') + 0.3, S('u3') + 0.9);
              const ring = ramp(t, S('u4') + 0.2, S('u4') + 0.9);
              const glow = 0.55 + 0.45 * Math.sin(t * 2.4);
              const len = 1400;
              return (
                <>
                  <div style={{position: 'absolute', left: 120, top: 110, opacity: card, fontFamily: SERIF, color: C.ink}}>
                    <div style={{fontFamily: SANS, fontSize: 28, color: C.gold, letterSpacing: 6}}>心理学者</div>
                    <div style={{fontSize: 52, letterSpacing: 4}}>デヴィッド・バス</div>
                  </div>
                  <svg width={W} height={H} style={{position: 'absolute'}}>
                    {/* 長期の戦略：1人の相手と長く */}
                    <g opacity={ramp(t, S('u1') + 1.0, S('u1') + 1.6)}>
                      <circle cx={420} cy={420} r={34} fill={C.ink} />
                      <path d="M454,420 L1500,420" stroke={C.goldHi} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - s1} style={{filter: `drop-shadow(0 0 8px ${C.gold})`}} />
                      <circle cx={1540} cy={420} r={34} fill={C.goldHi} opacity={s1} />
                      <text x={960} y={390} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={C.goldHi} opacity={s1}>1人の相手と長く続ける戦略</text>
                      <g opacity={ring} transform="translate(1260,420)">
                        <circle r={34} fill="none" stroke={C.goldHi} strokeWidth={8} />
                        <path d="M-12,-34 L0,-50 L12,-34" fill={C.goldHi} />
                      </g>
                    </g>
                    {/* 短期の戦略：短い関係を、多くの相手と */}
                    <g opacity={ramp(t, S('u1') + 1.2, S('u1') + 1.8) * (1 - 0.6 * ring + 0.6 * ring * glow)}>
                      <circle cx={420} cy={680} r={34} fill={C.ink} />
                      {[0, 1, 2, 3, 4].map((i) => {
                        const ex = 700 + i * 200, ey = 610 + (i % 2) * 140;
                        const p = cl(s2 * 5 - i);
                        return (
                          <g key={i}>
                            <path d={`M454,680 Q${(454 + ex) / 2},${ey - 60} ${ex},${ey}`} stroke={C.crimsonHi} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                            <circle cx={ex} cy={ey} r={22} fill={C.crimsonHi} opacity={p} style={{filter: `drop-shadow(0 0 10px ${C.crimsonHi})`}} />
                          </g>
                        );
                      })}
                      <text x={1700} y={700} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={C.crimsonHi} opacity={s2}>短い関係を</text>
                      <text x={1700} y={752} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={C.crimsonHi} opacity={s2}>求める戦略</text>
                    </g>
                    <g opacity={men * (1 - ring)}>
                      <rect x={1550} y={790} width={300} height={72} rx={36} fill="rgba(196,22,46,0.25)" stroke={C.crimsonHi} strokeWidth={2} />
                      <text x={1700} y={838} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={C.ink}>男性 ＞ 女性</text>
                    </g>
                    <text x={960} y={250} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={C.goldHi} opacity={ring}>結婚しても、もう1つの戦略は残る</text>
                  </svg>
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* w0〜w5：オーストラリアの調査 */}
      {show(gW) > 0 && (
        <AbsoluteFill style={{opacity: show(gW)}}>
          <Drift t={t} a={gW[0]} b={gW[1]}>
            {(() => {
              const fac = ramp(t, S('w4') - 0.3, S('w4') + 0.3);
              return (
                <>
                  <div style={{opacity: 1 - fac}}>
                    <RecordCard t={t} t0={S('w0') + 0.4} no="06" x={110} y={250} width={520} rows={[['国', 'オーストラリア'], ['対象', '男性612人'], ['内容', '性を買った理由']]} />
                    <div style={{position: 'absolute', left: 700, top: 0}}>
                      <HBar t={t} t0={S('w1') + 4.6} label="性的な欲求を満たすため" pct={44} max={60} color={C.crimsonHi} y={200} x={0} w={760} />
                      <HBar t={t} t0={S('w2') + 1.2} label="そのほうが面倒がないから" pct={36} max={60} color={C.goldHi} y={410} x={0} w={760} />
                      <HBar t={t} t0={S('w3') + 0.6} label="楽しいから" pct={36} max={60} color="#ff7aa8" y={620} x={0} w={760} />
                    </div>
                  </div>
                  {fac > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: fac}}>
                      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: SANS, fontSize: 34, color: C.gold, letterSpacing: 6}}>研究者がまとめた3つの理由</div>
                      {['手軽さ', '誰かとの関わり', '欲求の解消'].map((s, i) => {
                        const a = ramp(t, S('w4') + 0.9 + i * 0.6, S('w4') + 1.4 + i * 0.6);
                        return (
                          <div key={s} style={{position: 'absolute', left: 260 + i * 500, top: 300, width: 400, textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
                            <svg width={300} height={300} viewBox="-150 -150 300 300">
                              <path d="M0,-120 L104,-60 L104,60 L0,120 L-104,60 L-104,-60 Z" fill="rgba(20,26,48,0.85)" stroke={i === 0 ? C.key : C.gold} strokeWidth={i === 0 ? 5 : 3} transform={`rotate(${Math.sin(t + i) * 4})`} style={{filter: i === 0 ? 'drop-shadow(0 0 16px rgba(255,122,46,0.7))' : undefined}} />
                            </svg>
                            <div style={{position: 'absolute', left: 0, right: 0, top: 122, fontFamily: SERIF, fontSize: i === 1 ? 40 : 50, color: C.ink}}>{s}</div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
        </AbsoluteFill>
      )}

      {/* w6〜wb：面倒がない → 手間を飛ばす → 1つ目のびんが満ちる */}
      {show(gW2) > 0 && (
        <AbsoluteFill style={{opacity: show(gW2)}}>
          <Drift t={t} a={gW2[0]} b={gW2[1]} dim={tel(...T8)}>
            {(() => {
              const chain = ramp(t, S('w8') - 0.3, S('w8') + 0.3) * (1 - ramp(t, S('wa') - 0.4, S('wa')));
              const skip = ramp(t, S('w9') + 0.3, S('w9') + 1.6);
              const shelf = ramp(t, S('wa') - 0.3, S('wa') + 0.4);
              const fill1 = ramp(t, S('wa') + 0.8, E('wa') + 0.6);
              return (
                <>
                  {chain > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: chain}}>
                      {['誘う', '断られる', '機嫌をとる', '関係を続ける'].map((s, i) => {
                        const a = ramp(t, S('w8') + 0.4 + i * 0.6, S('w8') + 0.9 + i * 0.6);
                        return (
                          <div key={s} style={{position: 'absolute', left: 180 + i * 400, top: 300, width: 300, height: 130, borderRadius: 16, border: `2px solid ${C.gold}`, background: 'rgba(20,26,48,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 44, color: C.ink, opacity: a * (1 - 0.6 * skip)}}>
                            {s}
                          </div>
                        );
                      })}
                      <svg width={W} height={H} style={{position: 'absolute'}}>
                        {[0, 1, 2].map((i) => <path key={i} d={`M${490 + i * 400},365 L${570 + i * 400},365 M${555 + i * 400},350 L${572 + i * 400},365 L${555 + i * 400},380`} stroke={C.gold} strokeWidth={4} fill="none" opacity={ramp(t, S('w8') + 0.8 + i * 0.6, S('w8') + 1.2 + i * 0.6) * (1 - 0.6 * skip)} />)}
                        <path d="M180,540 Q960,780 1740,540" stroke={C.goldHi} strokeWidth={8} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - skip} style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
                        {skip > 0.05 && (
                          <g transform={`translate(${180 + 1560 * skip},${540 + Math.sin(skip * Math.PI) * 180})`}>
                            <circle r={30} fill={C.gold} stroke={C.goldHi} strokeWidth={4} />
                            <circle r={15} fill="none" stroke="#7a4a10" strokeWidth={4} />
                          </g>
                        )}
                      </svg>
                      <div style={{position: 'absolute', left: 1320, top: 640, width: 460, textAlign: 'center', fontFamily: SERIF, fontSize: 56, color: C.crimsonHi, opacity: skip, textShadow: `0 0 20px ${C.crimson}`}}>体の欲求だけ</div>
                    </div>
                  )}
                  {shelf > 0 && (
                    <div style={{position: 'absolute', inset: 0, opacity: shelf}}>
                      <div style={{position: 'absolute', left: 140, right: 140, top: 700, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, transparent, rgba(255,245,230,0.5), transparent)'}} />
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Bottle key={i} t={t} x={360 + i * 300} y={330} s={0.95} fill={i === 0 ? 0.08 + 0.8 * fill1 : 0} color={C.crimsonHi} label={i === 0 ? '1つ目' : `${i + 1}つ目`} num={i === 0 ? '体' : '？'} glow={i === 0 ? 1.6 : 1} o={i === 0 ? 1 : 0.55 + 0.45 * ramp(t, S('wb'), E('wb'))} />
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </Drift>
          <Telop t={t} a={T8[0]} b={T8[1]} size={130} y={400} parts={[['面倒が', false], ['ない', true]]} />
        </AbsoluteFill>
      )}

      <Subs t={t} subs={subs} telops={[
        {a: T1[0], b: T1[1], text: '性欲は高いのに、性交がない'}, {a: T2[0], b: T2[1], text: '存在すらしない女性'},
        {a: T3[0], b: T3[1], text: '本当に体だけなのか'}, {a: T4[0], b: T4[1], text: 'なぜ男性は、浮気をしたくなるのか'},
        {a: T5[0], b: T5[1], text: '浮気をする男性は、女性より多い'}, {a: T6[0], b: T6[1], text: '家族のように思える'},
        {a: T7[0], b: T7[1], text: '男75%女0%'}, {a: T8[0], b: T8[1], text: '面倒がない'},
        {a: T9[0], b: T9[1], text: '女性は、相手を慎重に選ぶ男性は、数を求めて競う'},
      ]} />
      {/* 最後は暗転 */}
      {endFade && <AbsoluteFill style={{background: '#000', opacity: ramp(t, duration - 1.0, duration)}} />}
    </AbsoluteFill>
  );
};

export const RikutsuPart1: React.FC<Part1Props> = ({intro, body}) => {
  useFonts();
  const {fps} = useVideoConfig();
  const introFrames = Math.round(intro.duration * fps);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence durationInFrames={introFrames}>
        <RikutsuIntro {...intro} />
      </Sequence>
      <Sequence from={introFrames}>
        <Body {...body} />
      </Sequence>
    </AbsoluteFill>
  );
};
