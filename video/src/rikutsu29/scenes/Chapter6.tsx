// 第6章 C6-00〜C6-21：視覚の最終関門「毛髪と育毛」の最新科学
// 動きのきっかけは台本の行（L/E）と、行の中の言葉の位置（K）から取る。どの場面も2〜4秒ごとに何かが変わる。
// 医療の話は台本の言葉だけを出す（薬・商品・医院の名前は出さない）。頭は実在の人の写真を使わず、線画で描く。
import React from 'react';
import {AbsoluteFill} from 'remotion';
import tl6 from '../../../../episodes/rikutsu-029-body-science/video/part6_timeline.json';
import {C, F} from '../theme';
import {Icon, lin, useSec} from '../components/core';
import {ChapterTitle, CountUp, Silhouette} from '../components/parts';
import {FemaleSil} from '../components/face';
import {Label} from './Prologue';

type P = {o: number};
const LINES: Record<string, {start: number; end: number; text: string}> = Object.fromEntries((tl6 as {lines: {id: string; start: number; end: number; text: string}[]}).lines.map((l) => [l.id, l]));
const ln = (n: number) => LINES[String(6000 + n)];
const L = (n: number) => ln(n).start;
const E = (n: number) => ln(n).end;
// 行 n の中で言葉 w が読まれるおおよその時刻
const K = (n: number, w: string) => {
  const l = ln(n);
  const i = l.text.indexOf(w);
  return l.start + (i < 0 ? 0 : i / l.text.length) * (l.end - l.start);
};
const useT = (o: number) => useSec() + o;
const ease = (u: number) => 1 - Math.pow(1 - u, 3);
const fr = (x: number) => x - Math.floor(x);

// ── 強調テロップ（場面ごとに出し方を変える） ──────────────────────
type Seg = {s: string; c?: string};
const segText = (segs: Seg[] | string): Seg[] => (typeof segs === 'string' ? [{s: segs}] : segs);

// 1文字ずつ打ち出す
const TypeOn: React.FC<{t: number; at: number; dur?: number; segs: Seg[] | string; y: number; size?: number; x?: number; w?: number; serif?: boolean; until?: number}> = ({t, at, dur = 1.6, segs, y, size = 60, x = 0, w = 1920, serif = true, until}) => {
  const all = segText(segs);
  const total = all.reduce((a, b) => a + b.s.length, 0);
  const n = Math.floor(lin(t, at, at + dur) * total + 0.001);
  const out = until ? 1 - lin(t, until, until + 0.5) : 1;
  let used = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: serif ? F.serif : F.sans, fontWeight: 900, fontSize: size, letterSpacing: 3, color: C.white, opacity: out, whiteSpace: 'nowrap'}}>
      {all.map((g, i) => {
        const show = Math.max(0, Math.min(g.s.length, n - used));
        used += g.s.length;
        return (
          <span key={i} style={{color: g.c ?? C.white}}>
            <span>{g.s.slice(0, show)}</span>
            <span style={{opacity: 0}}>{g.s.slice(show)}</span>
          </span>
        );
      })}
    </div>
  );
};

// 判子のように上から押す
const Stamp: React.FC<{t: number; at: number; children: React.ReactNode; x: number; y: number; w: number; color?: string; size?: number; rot?: number}> = ({t, at, children, x, y, w, color = C.rose, size = 56, rot = -4}) => {
  const k = lin(t, at, at + 0.35);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: k, transform: `scale(${1.8 - 0.8 * ease(k)}) rotate(${rot}deg)`}}>
      <span style={{display: 'inline-block', padding: '8px 26px', border: `4px solid ${color}`, borderRadius: 10, fontFamily: F.sans, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</span>
    </div>
  );
};

// 左から右へ光でぬぐうように出す
const Wipe: React.FC<{t: number; at: number; dur?: number; children: React.ReactNode; x?: number; y: number; w?: number; until?: number}> = ({t, at, dur = 0.9, children, x = 0, y, w = 1920, until}) => {
  const k = ease(lin(t, at, at + dur));
  const out = until ? 1 - lin(t, until, until + 0.5) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', clipPath: `inset(0 ${100 - k * 100}% 0 0)`, opacity: out}}>
      {children}
    </div>
  );
};

// 横から滑り込む
const SideIn: React.FC<{t: number; at: number; from?: 'l' | 'r'; children: React.ReactNode; x?: number; y: number; w?: number; until?: number}> = ({t, at, from = 'l', children, x = 0, y, w = 1920, until}) => {
  const k = ease(lin(t, at, at + 0.6));
  const out = until ? 1 - lin(t, until, until + 0.5) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: k * out, transform: `translateX(${(1 - k) * (from === 'l' ? -320 : 320)}px)`}}>
      {children}
    </div>
  );
};

// カードを縦に裏返して出す
const Flip: React.FC<{t: number; at: number; children: React.ReactNode; x: number; y: number; w: number; h: number; color?: string}> = ({t, at, children, x, y, w, h, color = C.cyan}) => {
  const k = ease(lin(t, at, at + 0.7));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 900}}>
      <div style={{width: '100%', height: '100%', transform: `rotateX(${(1 - k) * 90}deg)`, opacity: k > 0.02 ? 1 : 0, border: `2px solid ${color}`, borderRadius: 18, background: 'rgba(14,12,20,0.82)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 36px rgba(255,217,138,${0.18 * k})`}}>
        {children}
      </div>
    </div>
  );
};

// 文字の周りを線で囲む
const BoxDraw: React.FC<{t: number; at: number; children: React.ReactNode; x: number; y: number; w: number; h: number; color?: string}> = ({t, at, children, x, y, w, h, color = C.cyan}) => {
  const k = lin(t, at, at + 1);
  const tk = lin(t, at + 0.3, at + 0.9);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <rect x={2} y={2} width={w - 4} height={h - 4} rx={14} fill="none" stroke={color} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} style={{filter: `drop-shadow(0 0 8px ${color})`}} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: tk}}>{children}</div>
    </div>
  );
};

// 下から持ち上がる（下側をマスク）
const Rise: React.FC<{t: number; at: number; children: React.ReactNode; x?: number; y: number; w?: number; h: number}> = ({t, at, children, x = 0, y, w = 1920, h}) => {
  const k = ease(lin(t, at, at + 0.7));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden'}}>
      <div style={{transform: `translateY(${(1 - k) * h}px)`, textAlign: 'center'}}>{children}</div>
    </div>
  );
};

// 拡大しながら出る
const Zoom: React.FC<{t: number; at: number; children: React.ReactNode; x?: number; y: number; w?: number}> = ({t, at, children, x = 0, y, w = 1920}) => {
  const k = lin(t, at, at + 0.5);
  const s = 0.4 + 0.6 * ease(k) + 0.06 * Math.sin(Math.min(1, lin(t, at + 0.3, at + 0.8)) * Math.PI);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: 'center', opacity: k, transform: `scale(${s})`}}>{children}</div>;
};

const Big: React.FC<{size?: number; color?: string; serif?: boolean; children: React.ReactNode}> = ({size = 64, color = C.white, serif = true, children}) => (
  <span style={{fontFamily: serif ? F.serif : F.sans, fontWeight: 900, fontSize: size, color, letterSpacing: 3, whiteSpace: 'nowrap', textShadow: '0 0 24px rgba(255,214,150,0.25)'}}>{children}</span>
);

// 枠つきの小さな札
const Tag: React.FC<{t: number; at: number; until?: number; x: number; y: number; w?: number; text: string; color?: string; size?: number; cross?: number; icon?: string}> = ({t, at, until, x, y, w, text, color = C.cyan, size = 36, cross, icon}) => {
  const k = lin(t, at, at + 0.5) * (until ? 1 - lin(t, until, until + 0.5) : 1);
  const xk = cross !== undefined ? lin(t, cross, cross + 0.5) : 0;
  const col = xk > 0 ? C.rose : color;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '14px 24px', border: `2px solid ${col}`, borderRadius: 14, background: 'rgba(14,12,20,0.78)', opacity: k, transform: `translateY(${(1 - k) * 12}px)`, boxSizing: 'border-box'}}>
      {icon && <Icon name={icon} size={56} color={xk > 0 ? C.gray : color} draw={k} />}
      <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: xk > 0 ? C.gray : C.white, whiteSpace: 'nowrap'}}>{text}</span>
      {cross !== undefined && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
          <path d="M6 50L94 50" stroke={C.rose} strokeWidth={3} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - xk} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
};

// ── 線画の頭（正面）。hair：top＝頭頂の密度、side＝側頭の密度、bulge＝横の膨らみ、mode：comb＝横から流して隠す、bald＝スキンヘッド
const HeadFront: React.FC<{t: number; x: number; y: number; s?: number; top?: number; side?: number; bulge?: number; lift?: number; mode?: 'hair' | 'comb' | 'bald'; color?: string; hairColor?: string; draw?: number; messy?: number; mood?: number}> = ({t, x, y, s = 1, top = 1, side = 1, bulge = 0, lift = 0, mode = 'hair', color = C.white, hairColor = C.cyan, draw = 1, messy = 0, mood = 0}) => {
  const st = {fill: 'none', stroke: color, strokeWidth: 3.5 / s, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  const strands: React.ReactNode[] = [];
  if (mode !== 'bald') {
    const n = 40;
    for (let i = 0; i < n; i++) {
      const a = Math.PI + 0.12 + (i / (n - 1)) * (Math.PI - 0.24);
      const isTop = Math.abs(a - 1.5 * Math.PI) < 0.8;
      const dens = mode === 'comb' ? (isTop ? 0 : side) : isTop ? top : side;
      if (fr(i * 0.6180339) >= dens) continue;
      const px = 150 + 108 * Math.cos(a), py = 200 + 150 * Math.sin(a);
      const horiz = Math.abs(Math.cos(a));
      const len = 20 + (isTop ? lift * 26 * (1 - horiz) : 0) + bulge * 34 * Math.pow(horiz, 2);
      const sway = Math.sin(t * 1.6 + i) * 1.5;
      const nx = Math.cos(a), ny = Math.sin(a);
      strands.push(<path key={i} d={`M${px} ${py}Q${px + nx * len * 0.6 + 6 + sway} ${py + ny * len * 0.6} ${px + nx * len + 4} ${py + ny * len}`} stroke={hairColor} strokeWidth={4 / s} fill="none" strokeLinecap="round" opacity={draw} />);
    }
  }
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {strands}
      {mode === 'comb' && [0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${52 + i * 3} ${190 - i * 12}Q${120 + i * 4} ${48 - i * 4 + Math.sin(t * 1.2 + i) * 2} ${238 - i * 6} ${118 + i * 6}`} stroke={hairColor} strokeWidth={3 / s} fill="none" strokeLinecap="round" opacity={0.85 * draw} />
      ))}
      <path d="M150 50C60 50 40 130 42 200C44 290 90 360 150 360C210 360 256 290 258 200C260 130 240 50 150 50Z" {...st} style={{filter: `drop-shadow(0 0 8px ${color})`}} />
      {mode === 'bald' && <path d="M104 84q40 -22 86 -6" stroke={C.cyan} strokeWidth={5 / s} fill="none" strokeLinecap="round" opacity={(0.5 + 0.3 * Math.sin(t * 2)) * draw} />}
      <path d="M44 186c-24-6-28 44 2 50M256 186c24-6 28 44-2 50" {...st} />
      <path d="M112 352L106 404M188 352L194 404" {...st} opacity={0.8} />
      <path d={`M92 ${182 + mood * 6}q22 -10 42 0M166 ${182 + mood * 6}q22 -10 42 0`} {...st} strokeWidth={(5 + messy * 4) / s} />
      {messy > 0 && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${96 + i * 7} 176l${-3 + (i % 3) * 3} -10M${170 + i * 7} 176l${-3 + (i % 2) * 6} -11`} stroke={color} strokeWidth={2.5 / s} opacity={messy} />)}
      <path d="M100 210h30M170 210h30" {...st} />
      <path d="M150 218v42l-12 6" {...st} opacity={0.8} />
      <path d={`M122 ${300 + mood * 4}q28 ${12 - mood * 18} 56 0`} {...st} />
    </g>
  );
};

// 毛根の断面図（shrink：0＝元気、1＝萎縮）
const Follicle: React.FC<{t: number; x: number; y: number; s?: number; shrink?: number; vessel?: number; cut?: number; dead?: number}> = ({t, x, y, s = 1, shrink = 0, vessel = 1, cut = 0, dead = 0}) => {
  const r = 46 * (1 - 0.55 * shrink);
  const shaftW = 14 * (1 - 0.6 * shrink);
  const shaftTop = 30 + 120 * shrink;
  const col = dead > 0.5 ? C.gray : shrink > 0.5 ? C.rose : C.cyan;
  const flow = (t * 0.8) % 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={0} y={170} width={360} height={360} fill="rgba(238,196,160,0.06)" />
      <path d="M0 170H360" stroke={C.white} strokeWidth={3} opacity={0.7} />
      <path d="M0 190H360M0 220H360" stroke={C.white} strokeWidth={1.5} opacity={0.2} />
      <path d={`M150 170L146 ${420 - r}M210 170L214 ${420 - r}`} stroke={C.white} strokeWidth={2.5} fill="none" opacity={0.55} />
      <ellipse cx={180} cy={430} rx={r} ry={r * 0.85} fill={dead > 0.5 ? 'none' : 'rgba(255,217,138,0.12)'} stroke={col} strokeWidth={4} style={{filter: `drop-shadow(0 0 10px ${col})`}} />
      <rect x={180 - shaftW / 2} y={shaftTop} width={shaftW} height={430 - shaftTop} rx={shaftW / 2} fill={col} opacity={dead > 0.5 ? 0.25 : 0.85} />
      {vessel > 0 && [-1, 1].map((d) => {
        const sx = 180 + d * 170;
        const path = `M${sx} 520C${180 + d * 120} 500 ${180 + d * 70} 470 ${180 + d * (r + 4)} 440`;
        return (
          <g key={d} opacity={vessel}>
            <path d={path} stroke={C.rose} strokeWidth={6 - 3 * cut} fill="none" strokeDasharray={cut > 0.5 ? '10 14' : undefined} opacity={1 - 0.5 * cut} />
            {cut < 0.5 && [0, 1, 2].map((j) => {
              const u = fr(flow + j / 3);
              const px = sx + (180 + d * (r + 4) - sx) * u;
              const py = 520 - 80 * u;
              return <circle key={j} cx={px} cy={py} r={6} fill={C.rose} opacity={0.8 * (1 - u)} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

// ゆっくり寄るカメラ
const Cam: React.FC<{t: number; a: number; b: number; from?: number; to?: number; ox?: string; children: React.ReactNode}> = ({t, a, b, from = 1, to = 1.05, ox = '50% 45%', children}) => (
  <AbsoluteFill style={{transform: `scale(${from + (to - from) * lin(t, a, b)})`, transformOrigin: ox}}>{children}</AbsoluteFill>
);

// ── 場面 ──────────────────────────────────────────

// C6-00 章の見出し
export const C6Title: React.FC<P> = () => (
  <AbsoluteFill>
    <ChapterTitle no="CHAPTER 06" title={'視覚の最終関門「毛髪と育毛」の最新科学'} at={0.4} />
  </AbsoluteFill>
);

// C6-01 炎症・臭い・体を整えた。それでも残る最後のパーツ＝毛髪
export const C6LastPart: React.FC<P> = ({o}) => {
  const t = useT(o);
  const done = [['炎症を止め', 'fire', K(1, '炎症')], ['臭いを消し', 'nose', K(1, '臭い')], ['体を引き締めた', 'run', K(1, '体を')]] as const;
  const p2 = lin(t, L(2) - 0.2, L(2) + 0.4);
  const hairGlow = lin(t, K(2, '毛髪'), K(2, '毛髪') + 0.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-p2 * 330}px) scale(${1 - p2 * 0.2})`, transformOrigin: '50% 40%', opacity: 1 - p2 * 0.55}}>
        {done.map(([lb, ic, at], i) => {
          const k = lin(t, at, at + 0.5);
          const ck = lin(t, at + 0.4, at + 0.9);
          return (
            <div key={lb} style={{position: 'absolute', left: 300 + i * 460, top: 300, width: 400, height: 300, border: `2px solid ${C.cyan}`, borderRadius: 18, background: 'rgba(14,12,20,0.7)', opacity: k, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, transform: `translateY(${(1 - k) * 30}px)`}}>
              <Icon name={ic} size={110} color={C.cyan} draw={k} />
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{lb}</div>
              <svg width={60} height={60} style={{position: 'absolute', right: 18, top: 18}}>
                <circle cx={30} cy={30} r={24} fill="none" stroke={C.cyan} strokeWidth={3} opacity={ck} />
                <path d="M18 31l8 8 16-18" fill="none" stroke={C.cyan} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} />
              </svg>
            </div>
          );
        })}
      </div>
      <Label t={t} at={K(2, '女性と')} until={K(2, '最後の') - 0.2} y={130} size={42} color={C.gray}>それでも、女性と向かい合ったとき</Label>
      <Label t={t} at={K(2, '最後の')} y={130} size={42} color={C.gray}>視覚的な印象を大きく左右する、最後のパーツ</Label>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: p2}}>
        <HeadFront t={t} x={1220} y={250} s={1.15} draw={lin(t, L(2), L(2) + 1.4)} hairColor={hairGlow > 0 ? C.key : C.cyan} />
        <circle cx={1392} cy={330} r={150 + 8 * Math.sin(t * 3)} fill="none" stroke={C.key} strokeWidth={3} opacity={hairGlow * 0.8} strokeDasharray="12 10" />
      </svg>
      <SideIn t={t} at={K(2, '毛髪')} from="r" x={1530} w={320} y={440}><Big size={110} color={C.key}>毛髪</Big></SideIn>
    </AbsoluteFill>
  );
};

// C6-02 女性1,000人以上の調査：薄毛の印象の第1位「老けて見える」64.6％
export const C6Survey: React.FC<P> = ({o}) => {
  const t = useT(o);
  const at = K(3, '64.6');
  const u = ease(lin(t, at - 0.6, at + 1.4));
  const R = 210, CX = 640, CY = 470, circ = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <Label t={t} at={L(3)} y={120} size={38} color={C.gray}>日本の女性 1,000人以上・2025年の調査</Label>
      <Label t={t} at={K(3, '薄毛の男性')} y={180} size={44} color={C.white}>薄毛の男性に対する印象</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.line} strokeWidth={46} opacity={lin(t, L(3), L(3) + 0.5)} />
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.rose} strokeWidth={46} strokeDasharray={`${circ * 0.646 * u} ${circ}`} transform={`rotate(-90 ${CX} ${CY})`} style={{filter: `drop-shadow(0 0 14px ${C.rose})`}} />
      </svg>
      <div style={{position: 'absolute', left: CX - 220, width: 440, top: CY - 70, textAlign: 'center', opacity: lin(t, at - 0.6, at)}}>
        <CountUp to={64.6} decimals={1} at={at - 0.6 - o} dur={2} suffix="％" size={104} color={C.white} />
      </div>
      <div style={{position: 'absolute', left: 1020, top: 330, opacity: lin(t, K(3, '第1位'), K(3, '第1位') + 0.4)}}>
        <div style={{display: 'inline-block', padding: '6px 22px', borderRadius: 30, background: C.rose, fontFamily: F.sans, fontWeight: 900, fontSize: 34, color: C.white}}>第1位</div>
      </div>
      <TypeOn t={t} at={K(3, '老けて')} dur={1.2} x={1000} w={780} y={420} size={96} segs={[{s: '「'}, {s: '老けて見える', c: C.rose}, {s: '」'}]} />
    </AbsoluteFill>
  );
};

// C6-03 並んで歩くとき「お似合いのカップル」か「おじさんとその連れ」か → 「お父さん枠」へ
export const C6Couple: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(5) - 0.3, L(5) + 0.3);
  const walk = Math.sin(t * 5);
  const tilt = lin(t, K(4, 'おじさん'), K(4, 'おじさん') + 1.2);
  const slide = ease(lin(t, K(5, 'お父さん枠'), K(5, 'お父さん枠') + 1.6));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform={`translate(0,${walk * 4})`}><Silhouette x={330} y={330} h={460} color={C.cyan} glow={0.4} draw={lin(t, L(4), L(4) + 1.2)} /></g>
          <g transform={`translate(0,${-walk * 4})`}><FemaleSil x={540} y={340} h={450} color={C.rose} glow={0.5} draw={lin(t, L(4) + 0.2, L(4) + 1.4)} /></g>
          <path d="M120 800H760" stroke={C.line} strokeWidth={2} strokeDasharray="20 16" strokeDashoffset={-t * 60} />
          {/* 女性の頭から出る思考の泡 */}
          {[0, 1, 2].map((i) => <circle key={i} cx={640 + i * 50} cy={300 - i * 40} r={8 + i * 5} fill="none" stroke={C.gray} strokeWidth={2} opacity={lin(t, K(4, 'この人の隣') + i * 0.15, K(4, 'この人の隣') + i * 0.15 + 0.3)} />)}
          {/* 天びん */}
          <g opacity={lin(t, K(4, 'お似合い') - 0.5, K(4, 'お似合い'))} transform={`translate(1280,330) rotate(${-14 * tilt})`}>
            <line x1={-360} y1={0} x2={360} y2={0} stroke={C.white} strokeWidth={4} />
            <circle cx={0} cy={0} r={10} fill={C.white} />
          </g>
          <path d="M1280 340L1240 520H1320Z" fill="none" stroke={C.white} strokeWidth={3} opacity={lin(t, K(4, 'お似合い') - 0.5, K(4, 'お似合い'))} />
        </svg>
        {(() => {
          const a = -14 * tilt * Math.PI / 180;
          const lx = 1280 - 360 * Math.cos(a), ly = 330 - 360 * Math.sin(a);
          const rx = 1280 + 360 * Math.cos(a), ry = 330 + 360 * Math.sin(a);
          return (
            <>
              <Tag t={t} at={K(4, 'お似合い')} x={lx - 190} y={ly + 30} w={380} text="お似合いのカップル" color={C.cyan} size={34} />
              <Tag t={t} at={K(4, 'おじさん')} x={rx - 210} y={ry + 30} w={420} text="おじさんとその連れ" color={C.rose} size={34} />
            </>
          );
        })()}
        <Label t={t} at={K(4, '無意識')} x={860} w={900} y={660} size={42} color={C.gray}>無意識に気にしている</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Label t={t} at={L(5)} y={150} size={46} serif>実年齢以上に老けて見えた瞬間</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={360} y1={500} x2={1560} y2={500} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
          <line x1={360} y1={500} x2={360 + 1200 * slide} y2={500} stroke={C.rose} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          <circle cx={360 + 1200 * slide} cy={500} r={30} fill={C.bg0} stroke={C.rose} strokeWidth={5} style={{filter: `drop-shadow(0 0 12px ${C.rose})`}} />
        </svg>
        <div style={{position: 'absolute', left: 200, width: 320, top: 570, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: slide > 0.5 ? C.gray : C.cyan}}>恋愛対象</div>
        <div style={{position: 'absolute', left: 1400, width: 320, top: 570, textAlign: 'center', fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: slide > 0.5 ? C.rose : C.gray, transform: `scale(${1 + 0.15 * slide})`}}>お父さん枠</div>
        <Label t={t} at={K(5, '一気に')} y={700} size={44} color={C.white}>一気に引き寄せられる</Label>
      </div>
    </AbsoluteFill>
  );
};

// C6-04 ジョンズ・ホプキンス大学：毛髪が増えただけで平均3.6歳若く、魅力度17％・成功者14％・親しみやすさ18％
export const C6Hopkins: React.FC<P> = ({o}) => {
  const t = useT(o);
  const grow = ease(lin(t, K(6, '毛髪が増え'), K(6, '毛髪が増え') + 1.6));
  const p2 = lin(t, L(7) - 0.3, L(7) + 0.3);
  const bars = [['魅力度', 17, '魅力度'], ['成功者に見える', 14, '成功者'], ['親しみやすさ', 18, '親しみ']] as const;
  return (
    <AbsoluteFill>
      <Label t={t} at={L(6)} y={110} size={38} color={C.cyan}>アメリカ・ジョンズ・ホプキンス大学の実験</Label>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <HeadFront t={t} x={330} y={240} s={1.05} top={0.18} side={0.85} draw={lin(t, K(6, 'ビフォー'), K(6, 'ビフォー') + 1.2)} hairColor={C.gray} />
          <HeadFront t={t} x={1270} y={240} s={1.05} top={0.18 + 0.8 * grow} side={0.85 + 0.15 * grow} draw={lin(t, K(6, 'アフター'), K(6, 'アフター') + 1.2)} hairColor={C.cyan} />
          <path d="M860 450h200M860 490h200" stroke={C.white} strokeWidth={6} opacity={lin(t, K(6, '顔立ち'), K(6, '顔立ち') + 0.4)} />
        </svg>
        <div style={{position: 'absolute', left: 330, width: 315, top: 190, textAlign: 'center', fontFamily: F.sans, fontSize: 32, letterSpacing: 4, color: C.gray, opacity: lin(t, K(6, 'ビフォー'), K(6, 'ビフォー') + 0.4)}}>BEFORE</div>
        <div style={{position: 'absolute', left: 1270, width: 315, top: 190, textAlign: 'center', fontFamily: F.sans, fontSize: 32, letterSpacing: 4, color: C.cyan, opacity: lin(t, K(6, 'アフター'), K(6, 'アフター') + 0.4)}}>AFTER</div>
        <Label t={t} at={K(6, '薄毛治療')} x={660} w={600} y={190} size={30} color={C.gray}>薄毛治療を受けた男性</Label>
        <Label t={t} at={K(6, '顔立ち')} until={K(6, '3.6') - 0.3} x={710} w={500} y={540} size={34} color={C.gray}>顔立ちは一切変わらない</Label>
        <div style={{position: 'absolute', left: 660, width: 600, top: 520, textAlign: 'center', opacity: lin(t, K(6, '3.6') - 0.3, K(6, '3.6'))}}>
          <span style={{fontFamily: F.sans, fontSize: 34, color: C.gray}}>見た目が平均 </span>
          <CountUp to={3.6} decimals={1} at={K(6, '3.6') - 0.3 - o} dur={1.4} suffix="歳" size={100} color={C.cyan} />
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 52, color: C.white}}>若く評価</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <Label t={t} at={L(7)} y={190} size={44} serif>毛髪が増えただけで、さらに</Label>
        {bars.map(([lb, v, key], i) => {
          const at = K(7, key);
          const u = ease(lin(t, at, at + 1.2));
          const y = 320 + i * 150;
          return (
            <div key={lb} style={{position: 'absolute', left: 260, top: y, width: 1400, height: 100, opacity: lin(t, at - 0.2, at + 0.2)}}>
              <div style={{position: 'absolute', left: 0, width: 380, top: 26, fontFamily: F.sans, fontWeight: 700, fontSize: 42, color: C.white, textAlign: 'right', whiteSpace: 'nowrap'}}>{lb}</div>
              <div style={{position: 'absolute', left: 420, top: 22, height: 56, width: 760 * (v / 18) * u, background: C.cyan, borderRadius: 8, boxShadow: `0 0 18px ${C.cyan}`}} />
              <div style={{position: 'absolute', left: 440 + 760 * (v / 18) * u, top: 0}}><CountUp to={v} at={at - o} dur={1.2} prefix="+" suffix="％" size={80} color={C.cyan} /></div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// C6-05 3パターン比較：ふさふさ／中途半端に隠す／スキンヘッド
export const C6ThreeTypes: React.FC<P> = ({o}) => {
  const t = useT(o);
  const low = lin(t, K(9, '最も評価が低く'), K(9, '最も評価が低く') + 1);
  const skin = lin(t, L(10), L(10) + 0.8);
  const types = [
    {lb: 'ふさふさ', mode: 'hair' as const, at: K(9, 'ふさふさ')},
    {lb: '中途半端に隠す', mode: 'comb' as const, at: K(9, '中途半端に薄毛')},
    {lb: '潔くスキンヘッド', mode: 'bald' as const, at: K(9, 'スキンヘッド')},
  ];
  return (
    <AbsoluteFill>
      <Rise t={t} at={L(8)} y={110} h={90}><Big size={54}>心理学の、非常に重要な発見</Big></Rise>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={`M680 198H${680 + 560 * ease(lin(t, K(8, '重要な'), K(8, '重要な') + 0.8))}`} stroke={C.key} strokeWidth={4} style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {types.map((ty, i) => {
          const k = lin(t, ty.at, ty.at + 0.8);
          const isMid = i === 1, isSkin = i === 2;
          const dy = isMid ? 60 * low : isSkin ? -30 * skin : 0;
          const col = isMid && low > 0.5 ? C.rose : isSkin && skin > 0.5 ? C.cyan : C.white;
          return (
            <g key={ty.lb} opacity={k * (isMid ? 1 : 1 - 0.45 * low * (1 - skin * (isSkin ? 1 : 0)))} transform={`translate(0,${dy})`}>
              <HeadFront t={t} x={290 + i * 520} y={250} s={0.82} mode={ty.mode} top={ty.mode === 'hair' ? 1 : 0} side={ty.mode === 'comb' ? 0.7 : 1} color={col} hairColor={isMid && low > 0.5 ? C.rose : C.cyan} draw={k} mood={isMid ? low : 0} />
            </g>
          );
        })}
      </svg>
      {types.map((ty, i) => {
        const isMid = i === 1, isSkin = i === 2;
        const dy = isMid ? 60 * low : isSkin ? -30 * skin : 0;
        return <div key={ty.lb} style={{position: 'absolute', left: 190 + i * 520, width: 450, top: 600 + dy, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, opacity: lin(t, ty.at, ty.at + 0.6), whiteSpace: 'nowrap'}}>{ty.lb}</div>;
      })}
      <Stamp t={t} at={K(9, '魅力も自信も')} x={710} y={215} w={500} size={44}>評価が最も低い</Stamp>
      <Tag t={t} at={K(10, '男らしい')} x={1213} y={650} w={220} text="男らしい" size={32} />
      <Tag t={t} at={K(10, '自信がある')} x={1453} y={650} w={260} text="自信がある" size={32} />
    </AbsoluteFill>
  );
};

// C6-06 女性が冷める本当の原因：髪が少ないことより「中途半端に隠している姿」
export const C6Truth: React.FC<P> = ({o}) => {
  const t = useT(o);
  const cut = lin(t, K(11, 'よりも'), K(11, 'よりも') + 0.6);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(11)} y={170} size={42} color={C.gray}>女性が冷める本当の原因は</Label>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 280, textAlign: 'center', opacity: lin(t, K(11, '髪が少ない'), K(11, '髪が少ない') + 0.5) * (1 - cut * 0.5)}}>
        <span style={{position: 'relative', fontFamily: F.serif, fontWeight: 900, fontSize: 64, color: cut > 0.5 ? C.gray : C.white}}>
          髪が少ないこと自体
          <span style={{position: 'absolute', left: 0, top: '52%', height: 5, width: `${cut * 100}%`, background: C.rose}} />
        </span>
      </div>
      <TypeOn t={t} at={K(11, '現実から')} dur={2.6} y={470} size={70} segs={[{s: '「'}, {s: '現実から目を逸らして', c: C.white}, {s: '中途半端に隠している姿', c: C.rose}, {s: '」'}]} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={`M300 580H${300 + 1320 * lin(t, K(11, '姿'), K(11, '姿') + 0.8)}`} stroke={C.key} strokeWidth={4} style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />
      </svg>
    </AbsoluteFill>
  );
};

// C6-07 10秒セルフチェック：スマホを頭上に掲げて、つむじを真上から撮る
export const C6Crown: React.FC<P> = ({o}) => {
  const t = useT(o);
  const mirror = lin(t, L(13), L(13) + 0.6) * (1 - lin(t, L(14) - 0.3, L(14) + 0.2));
  const phone = lin(t, L(14), L(14) + 1);
  const shot = lin(t, K(14, '撮って'), K(14, '撮って') + 0.4);
  const reveal = ease(lin(t, K(15, '地肌'), K(15, '地肌') + 1.4));
  const flash = lin(t, K(14, '撮って'), K(14, '撮って') + 0.15) * (1 - lin(t, K(14, '撮って') + 0.15, K(14, '撮って') + 0.6));
  const timer = lin(t, L(12), L(12) + 10);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 110, display: 'flex', alignItems: 'center', gap: 20, opacity: lin(t, L(12), L(12) + 0.5)}}>
        <svg width={90} height={90}>
          <circle cx={45} cy={45} r={38} fill="none" stroke={C.line} strokeWidth={6} />
          <circle cx={45} cy={45} r={38} fill="none" stroke={C.rose} strokeWidth={6} strokeDasharray={`${2 * Math.PI * 38 * (1 - timer)} 999`} transform="rotate(-90 45 45)" />
          <text x={45} y={56} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={30}>{Math.max(0, Math.ceil(10 * (1 - timer)))}</text>
        </svg>
        <div>
          <div style={{fontFamily: F.sans, fontSize: 26, color: C.rose, letterSpacing: 4}}>SELF CHECK</div>
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 46, color: C.white}}>現実を直視する10秒チェック</div>
        </div>
      </div>
      {/* 鏡：正面しか映らない */}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: mirror}}>
        <rect x={760} y={240} width={400} height={500} rx={200} fill="rgba(255,217,138,0.05)" stroke={C.cyan} strokeWidth={4} />
        <HeadFront t={t} x={835} y={300} s={0.84} top={0.7} />
      </svg>
      <Label t={t} at={L(13)} until={L(14) - 0.3} y={770} size={40} color={C.gray}>鏡で見ているのは、正面の顔だけ</Label>
      {/* 頭上に掲げたスマホ */}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: phone}}>
        <g transform={`translate(0,${(1 - ease(phone)) * 120})`}>
          <Silhouette x={520} y={420} h={420} color={C.white} glow={0.3} />
          <path d="M600 600C660 520 640 380 560 300" stroke={C.white} strokeWidth={4} fill="none" strokeLinecap="round" />
          <rect x={470} y={230} width={150} height={70} rx={12} fill="none" stroke={C.cyan} strokeWidth={4} transform="rotate(-8 545 265)" />
        </g>
        <path d="M640 260L940 300" stroke={C.cyan} strokeWidth={2} strokeDasharray="8 8" opacity={shot} />
        {/* スマホの画面：つむじを真上から */}
        <g opacity={shot}>
          <rect x={980} y={170} width={400} height={560} rx={40} fill="rgba(14,12,20,0.9)" stroke={C.white} strokeWidth={4} />
          <circle cx={1180} cy={450} r={150} fill="none" stroke={C.white} strokeWidth={3} opacity={0.6} />
          <circle cx={1180} cy={450} r={90 * reveal + 1} fill={`rgba(238,196,160,${0.32 * reveal})`} style={{filter: 'blur(10px)'}} />
          {Array.from({length: 90}, (_, i) => {
            const a = i * 2.39996;
            const rr = 14 + Math.sqrt(i) * 14.5;
            const near = rr < 100 ? 1 - reveal * (1 - rr / 140) * 1.3 : 1;
            const cx = 1180 + rr * Math.cos(a), cy = 450 + rr * Math.sin(a);
            return <path key={i} d={`M${cx} ${cy}l${10 * Math.cos(a + 1.2)} ${10 * Math.sin(a + 1.2)}`} stroke={C.cyan} strokeWidth={3} strokeLinecap="round" opacity={Math.max(0, near)} />;
          })}
          <rect x={980} y={170} width={400} height={560} rx={40} fill="#fff" opacity={flash * 0.8} />
        </g>
      </svg>
      <Label t={t} at={K(14, 'スマホ')} until={L(15) - 0.2} x={1420} w={460} y={360} size={40} color={C.white}>つむじを</Label>
      <Label t={t} at={K(14, '真上から')} until={L(15) - 0.2} x={1420} w={460} y={420} size={40} color={C.cyan}>真上から撮る</Label>
      <Label t={t} at={K(15, 'あれ')} x={1420} w={460} y={330} size={36} color={C.gray}>「あれ、こんなに</Label>
      <Label t={t} at={K(15, '地肌')} x={1420} w={460} y={385} size={36} color={C.gray}>地肌が透けていたのか」</Label>
      <Zoom t={t} at={K(15, 'ドキッ')} x={1420} w={460} y={470}><Big size={72} color={C.rose}>ドキッ</Big></Zoom>
      <Wipe t={t} at={K(15, '今が')} x={760} w={1100} y={765}><Big size={44} color={C.white} serif={false}>今が対策を始める <span style={{color: C.key}}>ギリギリのタイミング</span></Big></Wipe>
    </AbsoluteFill>
  );
};

// C6-08 直接の引き金：男性ホルモン＋頭皮の酵素 → 悪玉ホルモン（DHT）が毛根を攻撃
export const C6DHT: React.FC<P> = ({o}) => {
  const t = useT(o);
  const join = ease(lin(t, K(16, '結びついて'), K(16, '結びついて') + 1.2));
  const attack = lin(t, K(16, '毛根を攻撃'), K(16, '毛根を攻撃') + 1.4);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(16)} y={110} size={40} color={C.gray}>薄毛（AGA）の直接の引き金</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, K(16, '男性ホルモン'), K(16, '男性ホルモン') + 0.5) * (1 - join)}>
          <polygon points={`${300 + join * 160},330 ${340 + join * 160},353 ${340 + join * 160},399 ${300 + join * 160},422 ${260 + join * 160},399 ${260 + join * 160},353`} fill="none" stroke={C.rose} strokeWidth={4} />
          <text x={300} y={480} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>男性ホルモン</text>
        </g>
        <g opacity={lin(t, K(16, '酵素'), K(16, '酵素') + 0.5) * (1 - join)}>
          <circle cx={620 - join * 160} cy={376} r={40} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 6" transform={`rotate(${t * 40} ${620 - join * 160} 376)`} />
          <text x={620} y={480} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={700} fontSize={34}>頭皮の酵素</text>
        </g>
        <text x={460} y={392} textAnchor="middle" fill={C.white} fontFamily={F.sans} fontWeight={900} fontSize={60} opacity={lin(t, K(16, '酵素'), K(16, '酵素') + 0.5) * (1 - join)}>＋</text>
        <Follicle t={t} x={1150} y={150} s={1.05} shrink={0.7 * lin(t, K(16, '攻撃'), K(16, '攻撃') + 2.5)} />
        {[0, 1, 2].map((i) => {
          const u = fr(Math.max(0, t - K(16, '毛根を攻撃')) * 0.7 + i / 3);
          const px = 760 + (1290 - 760) * u, py = 420 + (590 - 420) * u;
          return <rect key={i} x={px - 22} y={py - 11} width={44} height={22} rx={11} fill="none" stroke={C.gray} strokeWidth={3} opacity={attack > 0 ? lin(t, K(16, '毛根を攻撃'), K(16, '毛根を攻撃') + 0.4) * (1 - u * 0.6) : 0} style={{filter: `drop-shadow(0 0 6px ${C.gray})`}} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 330, top: 330, width: 420, opacity: join}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: lin(t, K(16, '悪玉'), K(16, '悪玉') + 0.5)}}>
          <svg width={80} height={80} style={{filter: `drop-shadow(0 0 10px ${C.gray})`}}><rect x={6} y={22} width={68} height={36} rx={18} fill="none" stroke={C.gray} strokeWidth={4} /></svg>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 48, color: C.white}}>DHT</span>
        </div>
        <div style={{position: 'absolute', left: 0, top: 110, fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: C.white, whiteSpace: 'nowrap', opacity: lin(t, K(16, '悪玉'), K(16, '悪玉') + 0.5)}}>悪玉ホルモン</div>
      </div>
      <Label t={t} at={K(16, '毛根を攻撃')} x={1100} w={560} y={760} size={42} color={C.rose}>毛根を攻撃</Label>
    </AbsoluteFill>
  );
};

// C6-09 統合分析：遺伝だけでなく睡眠不足・慢性炎症でリスクが跳ね上がる。酸素・炎症・ニコチンで毛根の栄養が途絶える
export const C6Risk: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(18) - 0.3, L(18) + 0.3);
  const needle = lin(t, K(17, '睡眠不足'), K(17, '睡眠不足') + 0.8) * 0.45 + lin(t, K(17, '慢性炎症'), K(17, '慢性炎症') + 0.8) * 0.35 + 0.15 * lin(t, K(17, '遺伝'), K(17, '遺伝') + 0.6);
  const ang = -90 + 180 * needle;
  const cuts = [K(18, '酸素が不足'), K(18, '慢性炎症が'), K(18, '締め上げ')];
  const shrink = lin(t, K(18, '萎縮'), K(18, '萎縮') + 1.4);
  const cutAll = lin(t, K(18, '途絶え'), K(18, '途絶え') + 0.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(17)} y={110} size={40} color={C.gray}>2025〜2026年の統合分析</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d="M660 640A300 300 0 0 1 1260 640" fill="none" stroke={C.line} strokeWidth={30} />
          <path d="M660 640A300 300 0 0 1 1260 640" fill="none" stroke={C.rose} strokeWidth={30} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - needle} style={{filter: `drop-shadow(0 0 12px ${C.rose})`}} />
          <line x1={960} y1={640} x2={960 + 250 * Math.sin(ang * Math.PI / 180)} y2={640 - 250 * Math.cos(ang * Math.PI / 180)} stroke={C.white} strokeWidth={6} strokeLinecap="round" />
          <circle cx={960} cy={640} r={14} fill={C.white} />
        </svg>
        <Label t={t} at={K(17, '進行リスク')} y={680} size={44} color={C.white}>進行リスクが明確に跳ね上がる</Label>
        <Tag t={t} at={K(17, '遺伝')} x={240} y={300} w={300} text="遺伝" color={C.gray} size={40} />
        <Tag t={t} at={K(17, '睡眠不足')} x={1380} y={250} w={330} text="睡眠不足" color={C.rose} size={40} icon="moon" />
        <Tag t={t} at={K(17, '慢性炎症')} x={1380} y={400} w={330} text="慢性炎症" color={C.rose} size={40} icon="fire" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Follicle t={t} x={780} y={140} s={1.05} shrink={shrink} cut={cutAll} />
          {cuts.map((at, i) => {
            const k = lin(t, at, at + 0.5);
            const y = 300 + i * 170;
            return (
              <g key={i} opacity={k}>
                <path d={`M640 ${y}L${900 - 60 * k} ${y + 40 * (1 - i)}`} stroke={C.rose} strokeWidth={3} strokeDasharray="10 8" />
                <path d={`M${740 - 16} ${y + 20 * (1 - i) - 16}l32 32M${740 + 16} ${y + 20 * (1 - i) - 16}l-32 32`} stroke={C.rose} strokeWidth={5} strokeLinecap="round" opacity={lin(t, at + 0.5, at + 0.9)} />
              </g>
            );
          })}
        </svg>
        {[['寝不足・無呼吸', '酸素が不足', K(18, '寝不足')], ['血糖値の乱高下・内臓脂肪', '慢性炎症', K(18, '血糖値')], ['紙タバコ・電子タバコのニコチン', '細い血管を締め上げる', K(18, '紙タバコ')]].map(([a, b, at], i) => (
          <div key={a as string} style={{position: 'absolute', left: 90, width: 540, top: 250 + i * 170, textAlign: 'right', opacity: lin(t, at as number, (at as number) + 0.5)}}>
            <div style={{fontFamily: F.sans, fontSize: 30, color: C.gray, whiteSpace: 'nowrap'}}>{a as string}</div>
            <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 42, color: C.rose, whiteSpace: 'nowrap'}}>{b as string}</div>
          </div>
        ))}
        <SideIn t={t} at={K(18, '途絶え')} from="r" x={1300} w={560} y={330}><Big size={46} color={C.white}>栄養が途絶え</Big></SideIn>
        <SideIn t={t} at={K(18, '萎縮')} from="r" x={1300} w={560} y={420}><Big size={66} color={C.rose}>萎縮が一気に進む</Big></SideIn>
      </div>
    </AbsoluteFill>
  );
};

// C6-10 「睡眠・食事・週8分の運動」は髪を守る土台そのもの
export const C6Foundation: React.FC<P> = ({o}) => {
  const t = useT(o);
  const blocks = [['睡眠', 'moon', K(19, '睡眠')], ['食事', 'plate', K(19, '食事')], ['週8分の運動', 'dumbbell', K(19, '週8分')]] as const;
  const up = ease(lin(t, K(19, '髪の毛'), K(19, '髪の毛') + 1.2));
  return (
    <AbsoluteFill>
      <Label t={t} at={L(19)} y={110} size={40} color={C.gray}>ここまで整えてきたもの</Label>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <HeadFront t={t} x={810} y={180 - 40 * up} s={0.78} top={0.4 + 0.6 * up} draw={up} />
      </svg>
      {blocks.map(([lb, ic, at], i) => {
        const k = ease(lin(t, at, at + 0.6));
        return (
          <div key={lb} style={{position: 'absolute', left: 390 + i * 390, top: 560 + (1 - k) * -200, width: 370, height: 170, border: `2px solid ${C.cyan}`, borderRadius: 10, background: 'rgba(255,217,138,0.08)', opacity: k, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
            <Icon name={ic} size={70} color={C.cyan} draw={k} />
            <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.white, whiteSpace: 'nowrap'}}>{lb}</span>
          </div>
        );
      })}
      <BoxDraw t={t} at={K(19, '土台そのもの')} x={1360} y={300} w={460} h={140} color={C.key}><Big size={50} color={C.key}>髪を守る土台</Big></BoxDraw>
    </AbsoluteFill>
  );
};

// C6-11 2026年、育毛科学は歴史的な転換期：標準治療の2本柱＋次世代の新薬が最終段階
export const C6NextGen: React.FC<P> = ({o}) => {
  const t = useT(o);
  const prog = ease(lin(t, K(21, '最終段階'), K(21, '最終段階') + 1.6));
  return (
    <AbsoluteFill>
      <Cam t={t} a={L(20)} b={E(21)} to={1.04}>
        <Zoom t={t} at={L(20)} y={110}><Big size={52}>2026年、育毛科学は<span style={{color: C.key}}>歴史的な転換期</span></Big></Zoom>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d={`M940 188H${940 + 540 * ease(lin(t, K(20, '転換期'), K(20, '転換期') + 0.8))}`} stroke={C.key} strokeWidth={4} style={{filter: `drop-shadow(0 0 8px ${C.key})`}} />
        </svg>
        <div style={{position: 'absolute', left: 160, top: 230, width: 720, opacity: lin(t, L(21), L(21) + 0.5)}}>
          <div style={{fontFamily: F.sans, fontSize: 30, color: C.cyan, letterSpacing: 3}}>医学的に効果が証明されている</div>
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 52, color: C.white, marginTop: 6}}>標準治療の2本柱</div>
        </div>
        {[['抜け毛を止める飲み薬', K(21, '抜け毛')], ['発毛を促す薬', K(21, '発毛')]].map(([lb, at], i) => (
          <Flip key={lb as string} t={t} at={at as number} x={160 + i * 370} y={380} w={340} h={240}>
            <div style={{textAlign: 'center'}}>
              <Icon name={i === 0 ? 'shield' : 'hair'} size={90} color={C.cyan} draw={lin(t, at as number, (at as number) + 0.8)} />
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white, whiteSpace: 'nowrap'}}>{lb as string}</div>
            </div>
          </Flip>
        ))}
        <div style={{position: 'absolute', left: 1000, top: 230, width: 760, opacity: lin(t, K(21, '眠った'), K(21, '眠った') + 0.5)}}>
          <div style={{fontFamily: F.sans, fontSize: 30, color: C.key, letterSpacing: 3}}>さらに</div>
          <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 52, color: C.white, marginTop: 6}}>次世代の新薬</div>
        </div>
        <Tag t={t} at={K(21, '眠った')} x={1000} y={390} w={760} text="眠った毛根の幹細胞を目覚めさせる外用ゲル" size={30} color={C.key} />
        <Tag t={t} at={K(21, '頭皮だけで')} x={1000} y={490} w={760} text="頭皮だけで悪玉ホルモンをブロックする塗り薬" size={30} color={C.key} />
        <div style={{position: 'absolute', left: 1000, top: 620, width: 760, opacity: lin(t, K(21, 'もうすぐ'), K(21, 'もうすぐ') + 0.5)}}>
          <div style={{height: 18, borderRadius: 9, background: C.line, position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, top: 0, height: 18, borderRadius: 9, width: `${92 * prog}%`, background: C.key, boxShadow: `0 0 14px ${C.key}`}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, fontFamily: F.sans, fontSize: 28, color: C.gray}}>
            <span>研究</span><span style={{color: prog > 0.8 ? C.key : C.gray, fontWeight: 700}}>実用化の最終段階</span>
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// C6-12 戦略：次世代の治療が届くまで、今ある毛根を死滅させずに守り抜く
export const C6Protect: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(23) - 0.3, L(23) + 0.3);
  const bridge = lin(t, K(22, '届くまで'), K(22, '届くまで') + 2);
  const shield = lin(t, K(22, '守り抜く'), K(22, '守り抜く') + 0.8);
  return (
    <AbsoluteFill>
      <Label t={t} at={L(22)} y={110} size={40} color={C.gray}>だからこそ、今一番重要な戦略</Label>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <line x1={300} y1={640} x2={300 + 1320 * bridge} y2={640} stroke={C.cyan} strokeWidth={4} strokeDasharray="16 10" strokeDashoffset={-t * 40} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${200 + i * 50},300) scale(0.32)`}>
              <Follicle t={t + i} x={0} y={0} s={1} vessel={0} />
            </g>
          ))}
          <path d="M250 290C250 200 520 200 520 290V560C520 640 250 640 250 560Z" fill="none" stroke={C.key} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - shield} style={{filter: `drop-shadow(0 0 14px ${C.key})`}} />
          <g opacity={lin(t, K(22, '次世代'), K(22, '次世代') + 0.6)}>
            <circle cx={1620} cy={640} r={24 + 4 * Math.sin(t * 3)} fill={C.key} opacity={0.8} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 200, width: 400, top: 690, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, opacity: lin(t, K(22, '今ある'), K(22, '今ある') + 0.5)}}>今ある毛根</div>
        <div style={{position: 'absolute', left: 1420, width: 400, top: 690, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.key, opacity: lin(t, K(22, '次世代'), K(22, '次世代') + 0.5)}}>次世代の治療</div>
        <Flip t={t} at={K(22, '絶対に')} x={700} y={330} w={640} h={160} color={C.key}><Big size={54} color={C.white}>死滅させずに<span style={{color: C.key}}>守り抜く</span></Big></Flip>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <Follicle t={t} x={730} y={60} s={1.3} shrink={1} dead={lin(t, K(23, '死滅'), K(23, '死滅') + 0.6)} vessel={1 - lin(t, K(23, '死滅'), K(23, '死滅') + 1)} />
        </svg>
        <Label t={t} at={K(23, 'ツルツル')} x={80} w={680} y={360} size={44} color={C.gray}>一度完全に死滅した毛根</Label>
        <Stamp t={t} at={K(23, '極めて難しい')} x={1200} y={380} w={600} size={52}>蘇らせるのは困難</Stamp>
        <Label t={t} at={K(23, 'どれほど')} x={1200} w={600} y={500} size={34} color={C.gray}>どれほど最新の科学でも</Label>
      </div>
    </AbsoluteFill>
  );
};

// C6-13 「3つのNG習慣」の入口＋28. 洗浄力が強すぎるスカルプシャンプーで洗いすぎる
export const C6NG28: React.FC<P> = ({o}) => {
  const t = useT(o);
  const intro = 1 - lin(t, L(25) - 0.3, L(25) + 0.2);
  const p3 = lin(t, L(27) - 0.3, L(27) + 0.3);
  const p4 = lin(t, L(28) - 0.3, L(28) + 0.3);
  const scrub = Math.sin(t * 14) * 18 * lin(t, K(26, 'ゴシゴシ'), K(26, 'ゴシゴシ') + 0.3);
  const dry = lin(t, K(27, '乾燥'), K(27, '乾燥') + 1);
  const oil = lin(t, K(27, '暴走'), K(27, '暴走') + 1.2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: intro}}>
        <Label t={t} at={L(24)} y={200} size={44} serif>髪を気にするあまり、逆効果</Label>
        {[28, 29, 30].map((n, i) => (
          <div key={n} style={{position: 'absolute', left: 480 + i * 340, top: 330, width: 280, height: 360, borderRadius: 18, border: `2px solid ${C.rose}`, background: 'rgba(255,59,85,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lin(t, K(24, '3つ') + i * 0.3, K(24, '3つ') + i * 0.3 + 0.4), transform: `rotate(${(i - 1) * 4}deg)`}}>
            <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 64, color: C.rose}}>NG</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: (1 - intro) * (1 - p4)}}>
        <div style={{position: 'absolute', left: 140, top: 110, display: 'flex', alignItems: 'baseline', gap: 20, opacity: lin(t, L(25), L(25) + 0.4)}}>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.white, background: C.rose, padding: '4px 16px', borderRadius: 8}}>NG 28</span>
          <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 46, color: C.white}}>洗浄力が強すぎる「スカルプシャンプー」で洗いすぎる</span>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: 1 - p3}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <HeadFront t={t} x={760} y={280} s={0.9} top={0.6} />
            <g transform={`translate(${scrub},0)`} opacity={lin(t, K(26, 'ゴシゴシ'), K(26, 'ゴシゴシ') + 0.3)}>
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M${820 + i * 40} 250v-60`} stroke={C.white} strokeWidth={14} strokeLinecap="round" />)}
            </g>
            {Array.from({length: 10}, (_, i) => <circle key={i} cx={800 + (i * 57) % 200} cy={270 - ((t * 40 + i * 30) % 90)} r={8 + (i % 3) * 4} fill="none" stroke={C.white} strokeWidth={2} opacity={0.6 * lin(t, K(26, 'ゴシゴシ'), K(26, 'ゴシゴシ') + 0.3)} />)}
          </svg>
          <div style={{position: 'absolute', left: 300, top: 300, opacity: lin(t, K(25, 'スカルプ'), K(25, 'スカルプ') + 0.5)}}><Icon name="bottle" size={220} color={C.rose} draw={lin(t, K(25, 'スカルプ'), K(25, 'スカルプ') + 1.2)} /></div>
          <Label t={t} at={L(26)} x={1200} w={600} y={300} size={36} color={C.gray}>「脂が詰まるとハゲる」</Label>
          <div style={{position: 'absolute', left: 1200, width: 600, top: 400, textAlign: 'center', opacity: lin(t, K(26, '1日2回'), K(26, '1日2回') + 0.4)}}>
            <span style={{fontFamily: F.sans, fontSize: 40, color: C.white}}>1日</span>
            <CountUp to={2} at={K(26, '1日2回') - o} dur={0.6} suffix="回" size={110} color={C.rose} />
          </div>
          <Label t={t} at={K(26, 'ゴシゴシ')} x={1200} w={600} y={560} size={48} color={C.rose}>ゴシゴシ</Label>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: p3}}>
          <Label t={t} at={L(27)} y={220} size={38} color={C.gray}>第2章と同じ：必要な皮脂まで奪うと</Label>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <path d={`M300 520${Array.from({length: 14}, (_, i) => `L${300 + (i + 1) * 94} ${520 + (i % 2 ? 1 : -1) * 18 * dry}`).join('')}`} stroke={dry > 0.5 ? C.rose : C.cyan} strokeWidth={5} fill="none" />
            {Array.from({length: 7}, (_, i) => <path key={i} d={`M${360 + i * 190} 530l${10} ${40 * dry}`} stroke={C.rose} strokeWidth={3} opacity={dry} />)}
            {Array.from({length: 12}, (_, i) => {
              const u = fr(t * 0.5 + i / 12);
              return <ellipse key={i} cx={340 + i * 110} cy={500 - u * 140 * oil} rx={14} ry={18} fill="rgba(255,190,90,0.55)" opacity={oil * (1 - u)} />;
            })}
          </svg>
          <Label t={t} at={K(27, '乾燥')} x={200} w={700} y={620} size={42} color={C.white}>乾燥して炎症</Label>
          <Label t={t} at={K(27, '暴走')} x={1000} w={700} y={620} size={52} color={C.rose}>かえって皮脂が暴走</Label>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p4}}>
        <Label t={t} at={L(28)} y={130} size={42} color={C.cyan}>正解</Label>
        {[
          {head: 'ぬるま湯で予洗い', val: <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 90, color: C.cyan}}>1分半</span>, sub: '1分半を徹底', at: K(28, 'ぬるま湯')},
          {head: 'シャンプー', val: <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: C.cyan}}>アミノ酸系</span>, sub: 'マイルドなものを少量', at: K(28, 'アミノ酸')},
          {head: '回数', val: <CountUp to={1} at={K(28, '1日1回') - o} dur={0.5} suffix="日1回" size={90} color={C.cyan} />, sub: 'これで十分', at: K(28, '1日1回')},
        ].map((c, i) => (
          <SideIn key={c.head} t={t} at={c.at} from={i % 2 ? 'r' : 'l'} x={180 + i * 540} w={480} y={280}>
            <div style={{height: 380, border: `2px solid ${C.cyan}`, borderRadius: 18, background: 'rgba(14,12,20,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18}}>
              <div style={{fontFamily: F.sans, fontSize: 34, color: C.gray}}>{c.head}</div>
              <div>{c.val}</div>
              <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.white}}>{c.sub}</div>
            </div>
          </SideIn>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// C6-14 29. 風呂上がりの自然乾燥 → 雑菌の天国・生乾きのミドル脂臭。5分以内にドライヤーで根元だけ
export const C6NG29: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(31) - 0.3, L(31) + 0.3);
  const p3 = lin(t, L(32) - 0.3, L(32) + 0.3);
  const germs = lin(t, K(31, '雑菌'), K(31, '数時間') + 1.5);
  const hours = lin(t, K(31, '数時間'), K(31, '数時間') + 1.6);
  const dryU = lin(t, K(32, 'ドライヤー'), E(33));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 110, display: 'flex', alignItems: 'baseline', gap: 20, opacity: lin(t, L(29), L(29) + 0.4)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.white, background: C.rose, padding: '4px 16px', borderRadius: 8}}>NG 29</span>
        <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 46, color: C.white}}>風呂上がりに「自然乾燥」で放置する</span>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <HeadFront t={t} x={240} y={250} s={1} top={0.7} hairColor={p3 > 0.5 && dryU > 0.4 ? C.cyan : C.white} />
        {/* しずく */}
        {Array.from({length: 8}, (_, i) => {
          const u = fr(t * 0.6 + i / 8);
          return <path key={i} d={`M${290 + (i * 37) % 220} ${260 + u * 140}c-6 10-6 18 0 18s6-8 0-18z`} fill={C.cyan} opacity={(1 - u) * lin(t, L(30), L(30) + 0.5) * (1 - lin(t, K(32, 'ドライヤー'), K(32, 'ドライヤー') + 2))} />;
        })}
        {/* 雑菌が増える */}
        {Array.from({length: 26}, (_, i) => {
          const show = germs * 26 > i;
          const cx = 280 + (i * 71) % 240, cy = 220 + (i * 43) % 110;
          return <circle key={i} cx={cx + Math.sin(t * 2 + i) * 4} cy={cy} r={7} fill="none" stroke={C.rose} strokeWidth={3} opacity={show ? 0.85 * (1 - lin(t, K(33, '一気に'), K(33, '一気に') + 1)) : 0} />;
        })}
        {/* ドライヤー */}
        <g opacity={p3} transform={`translate(${-60 * (1 - p3)},0)`}>
          <path d="M610 180h120a40 40 0 0 1 0 80h-120zM660 260l-20 90h40l10-90" fill="none" stroke={C.white} strokeWidth={4} />
          {[0, 1, 2].map((i) => <path key={i} d={`M600 ${200 + i * 20}h${-40 - 30 * fr(t * 2 + i / 3)}`} stroke={C.cyan} strokeWidth={3} opacity={0.8} />)}
        </g>
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(30)} x={860} w={960} y={300} size={40} color={C.gray}>「短い髪だからタオルで拭けばいいや」</Label>
        <Stamp t={t} at={K(30, '最悪')} x={1060} y={420} w={560} size={64}>最悪</Stamp>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <Label t={t} at={L(31)} x={860} w={960} y={260} size={42} color={C.white}>濡れて蒸れた頭皮は<span style={{color: C.rose}}>雑菌の天国</span></Label>
        <div style={{position: 'absolute', left: 1060, top: 360, display: 'flex', alignItems: 'center', gap: 20, opacity: lin(t, K(31, '数時間'), K(31, '数時間') + 0.4)}}>
          <svg width={100} height={100}>
            <circle cx={50} cy={50} r={42} fill="none" stroke={C.gray} strokeWidth={4} />
            <line x1={50} y1={50} x2={50 + 30 * Math.sin(hours * 6)} y2={50 - 30 * Math.cos(hours * 6)} stroke={C.rose} strokeWidth={5} strokeLinecap="round" />
          </svg>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 52, color: C.white}}>数時間で</span>
        </div>
        <Tag t={t} at={K(31, '炎症')} x={940} y={510} w={340} text="炎症" color={C.rose} size={40} icon="fire" />
        <Tag t={t} at={K(31, '生乾き')} x={1300} y={510} w={500} text="生乾きのミドル脂臭" color={C.rose} size={36} icon="nose" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3}}>
        <div style={{position: 'absolute', left: 940, top: 260, opacity: lin(t, K(32, '5分以内'), K(32, '5分以内') + 0.4)}}>
          <CountUp to={5} at={K(32, '5分以内') - o} dur={0.8} suffix="分以内" size={130} color={C.cyan} />
        </div>
        <Label t={t} at={K(32, '根元だけ')} x={880} w={900} y={470} size={46} color={C.white}>ドライヤーで<span style={{color: C.cyan}}>根元だけ</span>しっかり</Label>
        <Rise t={t} at={L(33)} x={880} w={900} y={580} h={90}><Big size={50} color={C.key}>炎症と臭いが一気に減る</Big></Rise>
      </div>
    </AbsoluteFill>
  );
};

// C6-15 30. 高額サロン・育毛トニック・怪しいサプリへの課金 → 火事に霧吹き。止められるのは医師が処方する標準治療だけ
export const C6NG30: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(35) - 0.3, L(35) + 0.3);
  const p3 = lin(t, L(36) - 0.3, L(36) + 0.3);
  const p4 = lin(t, L(37) - 0.3, L(37) + 0.3);
  const melt = lin(t, K(36, '溶かす'), K(36, '溶かす') + 1.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 110, display: 'flex', alignItems: 'baseline', gap: 20, opacity: lin(t, L(34), L(34) + 0.4) * (1 - p4)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.white, background: C.rose, padding: '4px 16px', borderRadius: 8}}>NG 30</span>
        <span style={{fontFamily: F.serif, fontWeight: 900, fontSize: 40, color: C.white}}>医学的根拠の薄い「高額サロン・育毛トニック・怪しいサプリ」へ課金</span>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        {[['高額サロン', 'clinic', K(34, '高額サロン')], ['育毛トニック', 'bottle', K(34, '育毛トニック')], ['怪しいサプリ', 'dropper', K(34, '怪しい')]].map(([lb, ic, at], i) => (
          <div key={lb as string} style={{position: 'absolute', left: 300 + i * 460, top: 300, width: 400, height: 320, borderRadius: 18, border: `2px solid ${C.rose}`, background: 'rgba(14,12,20,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: lin(t, at as number, (at as number) + 0.5), transform: `translateY(${(1 - lin(t, at as number, (at as number) + 0.5)) * -40}px)`}}>
            <Icon name={ic as string} size={120} color={C.rose} draw={lin(t, at as number, (at as number) + 0.8)} />
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 40, color: C.white}}>{lb as string}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2 * (1 - p3)}}>
        <Label t={t} at={L(35)} y={220} size={38} color={C.gray}>進行する薄毛に、ドラッグストアの育毛トニック</Label>
        <div style={{position: 'absolute', left: 420, top: 330, transform: `scale(${1 + 0.05 * Math.sin(t * 6)})`}}><Icon name="fire" size={340} color={C.rose} draw={lin(t, K(35, '火事'), K(35, '火事') + 0.8)} /></div>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: lin(t, K(35, '霧吹き'), K(35, '霧吹き') + 0.5)}}>
          <path d="M1180 430h70v-30h40v30h20v40h-130zM1190 470h90v140h-90z" fill="none" stroke={C.white} strokeWidth={4} />
          {Array.from({length: 8}, (_, i) => <circle key={i} cx={1160 - 40 * fr(t * 1.5 + i / 8) * 3} cy={440 + (i % 4 - 1.5) * 10} r={4} fill={C.cyan} opacity={1 - fr(t * 1.5 + i / 8)} />)}
        </svg>
        <Label t={t} at={K(35, '霧吹き')} y={720} size={52} color={C.white} serif>火事に、霧吹きで挑むようなもの</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p3 * (1 - p4)}}>
        <Label t={t} at={K(36, '毎月')} x={160} w={760} y={250} size={40} color={C.gray}>毎月何万円ものヘッドスパサロン</Label>
        <Label t={t} at={K(36, 'ネット広告')} x={160} w={760} y={330} size={40} color={C.gray}>ネット広告の怪しい育毛サプリ</Label>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: 6}, (_, i) => {
            const k = lin(t, K(36, '毎月') + i * 0.3, K(36, '毎月') + i * 0.3 + 0.4);
            const drop = melt * (80 + i * 26);
            return (
              <g key={i} opacity={k * (1 - melt * 0.7)} transform={`translate(${1100 + (i % 3) * 200},${300 + Math.floor(i / 3) * 200 + drop})`}>
                <rect x={-80} y={-50} width={160} height={100} rx={10} fill="none" stroke={C.cyan} strokeWidth={3} />
                <text x={0} y={16} textAnchor="middle" fill={C.cyan} fontFamily={F.sans} fontWeight={900} fontSize={48}>¥</text>
              </g>
            );
          })}
        </svg>
        <Wipe t={t} at={K(36, 'やめて')} x={160} w={760} y={480}><Big size={56} color={C.rose}>お金を溶かすのはやめる</Big></Wipe>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p4}}>
        <Label t={t} at={L(37)} y={250} size={44} color={C.gray}>AGAの進行を医学的に止められるのは</Label>
        <BoxDraw t={t} at={K(37, '医師が')} x={360} y={380} w={1200} h={200} color={C.cyan}>
          <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <Icon name="clinic" size={110} color={C.cyan} draw={lin(t, K(37, '医師が'), K(37, '医師が') + 0.8)} />
            <Big size={62}>医師が処方する<span style={{color: C.cyan}}>標準治療</span>だけ</Big>
          </div>
        </BoxDraw>
      </div>
    </AbsoluteFill>
  );
};

// C6-16 迷う必要はない。3ステップ → ステップ1：市販品に逃げず、早めに専門医へ
export const C6Step1: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(40) - 0.3, L(40) + 0.3);
  const go = ease(lin(t, K(41, '1日でも早く'), K(41, '1日でも早く') + 2));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <Label t={t} at={L(38)} y={250} size={60} serif>迷う必要はない</Label>
        {[1, 2, 3].map((n, i) => (
          <Flip key={n} t={t} at={K(39, '3ステップ') + i * 0.35} x={420 + i * 380} y={420} w={320} h={200} color={C.key}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontFamily: F.sans, fontSize: 30, letterSpacing: 6, color: C.key}}>STEP</div>
              <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 90, color: C.white, lineHeight: 1}}>{n}</div>
            </div>
          </Flip>
        ))}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <div style={{position: 'absolute', left: 140, top: 110, opacity: lin(t, L(40), L(40) + 0.4)}}>
          <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.bg0, background: C.key, padding: '4px 16px', borderRadius: 8}}>STEP 1</span>
          <span style={{marginLeft: 20, fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: C.white}}>市販品に逃げず、早めに専門医へ行く</span>
        </div>
        <Tag t={t} at={K(40, '市販品')} x={730} y={260} w={400} text="市販品" color={C.gray} size={36} icon="bottle" cross={K(40, '逃げず')} />
        <Tag t={t} at={K(41, 'つむじの透け')} x={160} y={250} w={460} text="つむじの透け" color={C.rose} size={36} />
        <Tag t={t} at={K(41, '生え際')} x={160} y={350} w={460} text="生え際の後退" color={C.rose} size={36} />
        <Tag t={t} at={K(41, 'お金と時間')} x={160} y={500} w={460} text="お金と時間をドブに捨てない" color={C.gray} size={30} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d="M680 420H1180" stroke={C.cyan} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - go} />
          <path d={`M${680 + 500 * go - 20} 400l20 20-20 20`} stroke={C.cyan} strokeWidth={4} fill="none" opacity={go} />
        </svg>
        <div style={{position: 'absolute', left: 1220, top: 230, width: 520, textAlign: 'center', opacity: lin(t, K(41, '皮膚科'), K(41, '皮膚科') + 0.5)}}>
          <Icon name="clinic" size={180} color={C.cyan} draw={lin(t, K(41, '皮膚科'), K(41, '皮膚科') + 1)} />
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, whiteSpace: 'nowrap'}}>皮膚科・AGA専門クリニック</div>
          <div style={{fontFamily: F.sans, fontSize: 30, color: C.gray, marginTop: 10, opacity: lin(t, K(41, '診察'), K(41, '診察') + 0.4)}}>で診察を受ける</div>
        </div>
        <Wipe t={t} at={K(41, '医学的根拠')} y={680}><Big size={46} serif={false}>医学的根拠のある<span style={{color: C.cyan}}>標準治療</span>を、医師と相談して始める</Big></Wipe>
      </div>
    </AbsoluteFill>
  );
};

// C6-17 ステップ2：毛根の土台（睡眠・血流・栄養・頭皮ケア）
export const C6Step2: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(44) - 0.3, L(44) + 0.3);
  const nutr = ['タンパク質', '亜鉛', '鉄', 'ビタミンB群'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 110, opacity: lin(t, L(42), L(42) + 0.4)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.bg0, background: C.key, padding: '4px 16px', borderRadius: 8}}>STEP 2</span>
        <span style={{marginLeft: 20, fontFamily: F.serif, fontWeight: 900, fontSize: 48, color: C.white}}>毛根の土台を徹底する</span>
      </div>
      {['睡眠', '血流', '栄養', '頭皮ケア'].map((w, i) => (
        <div key={w} style={{position: 'absolute', left: 300 + i * 340, top: 210, width: 300, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: (i < 3 ? p2 < 0.5 : p2 > 0.5) ? C.key : C.gray, opacity: lin(t, K(42, w), K(42, w) + 0.4)}}>{w}</div>
      ))}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform="translate(260,270) scale(0.9)">
            <Follicle t={t} x={0} y={0} s={1} shrink={0.3 * (1 - lin(t, K(43, '血流'), K(43, '血流') + 1.5))} vessel={lin(t, K(43, '血流'), K(43, '血流') + 0.6)} />
          </g>
        </svg>
        <Tag t={t} at={K(43, '睡眠の規則')} x={720} y={300} w={460} text="睡眠の規則正しさ" icon="moon" size={34} />
        <Tag t={t} at={K(43, 'HIIT')} x={1220} y={300} w={460} text="週8分のHIIT" icon="dumbbell" size={34} />
        <Label t={t} at={K(43, '髪の材料')} x={720} w={960} y={430} size={34} color={C.gray}>髪の材料をしっかり摂る</Label>
        {nutr.map((n, i) => {
          const at = K(43, n);
          const k = ease(lin(t, at, at + 0.5));
          return (
            <div key={n} style={{position: 'absolute', left: 740 + i * 235, top: 510, width: 215, height: 120, borderRadius: 60, border: `2px solid ${C.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `scale(${0.6 + 0.4 * k})`, fontFamily: F.sans, fontWeight: 900, fontSize: n.length > 4 ? 28 : 36, color: C.white, whiteSpace: 'nowrap'}}>{n}</div>
          );
        })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <ProtocolRow t={t} items={[{lb: 'ぬるま湯', sub: '1分半予洗い', at: K(44, 'ぬるま湯')}, {lb: '指の腹', sub: 'で洗う', at: K(44, '指の腹')}, {lb: 'ドライヤー', sub: '5分以内', at: K(44, '5分以内')}]} />
        <Rise t={t} at={K(44, '頭皮の炎症')} y={660} h={90}><Big size={50}>頭皮の<span style={{color: C.key}}>炎症</span>を防ぐ</Big></Rise>
      </div>
    </AbsoluteFill>
  );
};

// 「＋」でつながる3つの手順（ステップ2の頭皮ケア）
const ProtocolRow: React.FC<{t: number; items: {lb: string; sub: string; at: number}[]}> = ({t, items}) => (
  <>
    {items.map((it, i) => {
      const k = ease(lin(t, it.at, it.at + 0.6));
      return (
        <React.Fragment key={it.lb}>
          <div style={{position: 'absolute', left: 200 + i * 560, top: 330, width: 400, height: 260, borderRadius: 200, border: `3px solid ${C.cyan}`, background: 'rgba(255,217,138,0.07)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
            <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: 54, color: C.white}}>{it.lb}</div>
            <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.cyan}}>{it.sub}</div>
          </div>
          {i < items.length - 1 && <div style={{position: 'absolute', left: 620 + i * 560, width: 120, top: 410, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, fontSize: 70, color: C.key, opacity: lin(t, items[i + 1].at - 0.3, items[i + 1].at)}}>＋</div>}
        </React.Fragment>
      );
    })}
  </>
);

// C6-18 ステップ3：中途半端な「隠し」を捨て、美容室で清潔感の鉄則を押さえる
export const C6Salon: React.FC<P> = ({o}) => {
  const t = useT(o);
  const p2 = lin(t, L(47) - 0.3, L(47) + 0.3);
  const glow = lin(t, K(46, '垢抜け'), K(46, '垢抜け') + 1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 110, opacity: lin(t, L(45), L(45) + 0.4)}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: 30, color: C.bg0, background: C.key, padding: '4px 16px', borderRadius: 8}}>STEP 3</span>
        <span style={{marginLeft: 20, fontFamily: F.serif, fontWeight: 900, fontSize: 44, color: C.white}}>中途半端な「隠し」を捨て、美容室で清潔感の鉄則</span>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <HeadFront t={t} x={300} y={260} s={0.95} top={0.35} side={0.9} bulge={0.8} hairColor={C.gray} color={C.gray} draw={lin(t, K(45, '隠し'), K(45, '隠し') + 1.2)} />
          <path d="M760 470H1060" stroke={C.key} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(46, '髪型の設計'), K(46, '髪型の設計') + 0.8)} />
          <path d="M1040 450l20 20-20 20" stroke={C.key} strokeWidth={4} fill="none" opacity={lin(t, K(46, '髪型の設計') + 0.6, K(46, '髪型の設計') + 0.9)} />
          <g opacity={0.35 + 0.65 * lin(t, K(46, '髪型の設計'), K(46, '髪型の設計') + 0.8)}>
            <HeadFront t={t} x={1260} y={260 - 10 * glow} s={0.95} top={0.35} side={0.9} lift={0.6} draw={lin(t, K(45, '美容室'), K(45, '美容室') + 1.2)} />
          </g>
          <circle cx={1402} cy={430} r={230} fill="none" stroke={C.key} strokeWidth={3} opacity={glow * (0.5 + 0.3 * Math.sin(t * 3))} />
        </svg>
        <Tag t={t} at={K(46, '薄毛気味')} x={160} y={690} w={260} text="薄毛気味" color={C.gray} size={30} />
        <Tag t={t} at={K(46, '白髪')} x={440} y={690} w={320} text="白髪が混じり始め" color={C.gray} size={30} />
        <Label t={t} at={K(46, '垢抜け')} x={1080} w={640} y={760} size={46} color={C.key}>40代・50代は一気に垢抜ける</Label>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: p2}}>
        <div style={{position: 'absolute', left: 260, top: 250, width: 600, height: 400, borderRadius: 18, border: `2px solid ${C.gray}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: lin(t, K(47, '1,000円'), K(47, '1,000円') + 0.5)}}>
          <Icon name="yen" size={100} color={C.gray} />
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 52, color: C.gray}}>1,000円カット</div>
          <svg width={600} height={400} style={{position: 'absolute', inset: 0}}>
            <path d="M80 80L520 320M520 80L80 320" stroke={C.rose} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, K(47, 'ではなく'), K(47, 'ではなく') + 0.6)} />
          </svg>
        </div>
        <div style={{position: 'absolute', left: 1060, top: 250, width: 600, height: 400, borderRadius: 18, border: `3px solid ${C.cyan}`, background: 'rgba(255,217,138,0.07)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: lin(t, K(47, '4,000'), K(47, '4,000') + 0.5)}}>
          <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 60, color: C.cyan, whiteSpace: 'nowrap'}}>4,000〜5,000円以上</div>
          <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: C.white}}>美容室</div>
          <div style={{fontFamily: F.sans, fontSize: 30, color: C.gray, opacity: lin(t, K(47, '大人向け'), K(47, '大人向け') + 0.4)}}>か 大人向け理容室</div>
        </div>
        <Label t={t} at={K(47, '次の3つ')} y={720} size={48} color={C.white} serif>伝えるのは、次の<span style={{color: C.key}}>3つだけ</span></Label>
      </div>
    </AbsoluteFill>
  );
};

// オーダーの吹き出し（美容室で伝える言葉）
const Order: React.FC<{t: number; at: number; no: number; text: string; x?: number; y?: number; w?: number; size?: number}> = ({t, at, no, text, x = 860, y = 200, w = 920, size = 38}) => {
  const k = ease(lin(t, at, at + 0.6));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: '26px 36px', borderRadius: 24, border: `2px solid ${C.key}`, background: 'rgba(14,12,20,0.85)', opacity: k, transform: `translateY(${(1 - k) * -20}px)`, boxSizing: 'border-box'}}>
      <div style={{fontFamily: F.sans, fontSize: 26, color: C.key, letterSpacing: 4}}>ORDER {no}</div>
      <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: size, color: C.white, lineHeight: 1.45, marginTop: 6}}>{text}</div>
    </div>
  );
};

// C6-19 オーダー1：サイドをタイトに、トップに少し高さ
export const C6Order1: React.FC<P> = ({o}) => {
  const t = useT(o);
  const bulge = 0.9 * (1 - ease(lin(t, L(49), L(49) + 1.4)));
  const sharp = lin(t, K(49, 'シャープ'), K(49, 'シャープ') + 0.6);
  return (
    <AbsoluteFill>
      <Order t={t} at={L(48)} no={1} text="「サイド（耳の上）をタイトに抑えて、トップに少しだけ高さが出るようにしてください」" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <HeadFront t={t} x={240} y={250} s={1.1} top={0.45} side={1} bulge={bulge} lift={lin(t, L(49), L(49) + 1.4) * 0.8} color={bulge > 0.5 ? C.gray : C.white} hairColor={bulge > 0.5 ? C.gray : C.cyan} />
        {[-1, 1].map((d) => <circle key={`s${d}`} cx={405 + d * 150} cy={440} r={58 + 5 * Math.sin(t * 3)} fill="none" stroke={C.key} strokeWidth={3} strokeDasharray="10 8" opacity={lin(t, K(48, 'サイド'), K(48, 'サイド') + 0.4) * (1 - lin(t, K(48, '横が膨らむ'), K(48, '横が膨らむ') + 0.4))} />)}
        <g opacity={lin(t, K(48, 'トップに'), K(48, 'トップに') + 0.4) * (1 - lin(t, K(48, '横が膨らむ'), K(48, '横が膨らむ') + 0.4))}>
          <path d={`M405 ${250 - 30 * ease(lin(t, K(48, 'トップに'), K(48, 'トップに') + 0.8))}V170M390 185l15 -15 15 15`} stroke={C.cyan} strokeWidth={4} fill="none" />
        </g>
        {[-1, 1].map((d) => (
          <g key={d} opacity={lin(t, K(48, '横が膨らむ'), K(48, '横が膨らむ') + 0.4) * (1 - lin(t, L(49), L(49) + 0.8))}>
            <path d={`M${405 + d * 200} 420h${d * 60}`} stroke={C.rose} strokeWidth={4} />
            <path d={`M${405 + d * 260} 405 l${d * 15} 15 l${-d * 15} 15`} stroke={C.rose} strokeWidth={4} fill="none" />
          </g>
        ))}
        {[-1, 1].map((d) => (
          <g key={`in${d}`} opacity={lin(t, L(49), L(49) + 0.4)}>
            <path d={`M${405 + d * 280} 420h${-d * 50}`} stroke={C.cyan} strokeWidth={4} />
            <path d={`M${405 + d * 230} 405 l${-d * 15} 15 l${d * 15} 15`} stroke={C.cyan} strokeWidth={4} fill="none" />
          </g>
        ))}
      </svg>
      <Label t={t} at={K(48, '横が膨らむ')} until={L(49) - 0.2} x={860} w={920} y={490} size={36} color={C.gray}>横が膨らむと、頭頂部の薄さが目立つ</Label>
      <Label t={t} at={K(48, '野暮ったい')} until={L(49) - 0.2} x={860} w={920} y={560} size={44} color={C.rose}>一気に野暮ったいおじさん</Label>
      <SideIn t={t} at={L(49)} from="r" x={860} w={920} y={500}><Big size={46}>横を締めるだけで</Big></SideIn>
      <Zoom t={t} at={K(49, 'シャープ')} x={860} w={920} y={580}><Big size={66} color={C.cyan}>顔全体がシャープに</Big></Zoom>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: sharp}}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${560 + i * 30} ${240 - i * 14}l14 -26`} stroke={C.cyan} strokeWidth={4} strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};

// C6-20 オーダー2：隠さない長さに → ベリーショートか、堂々とスキンヘッド
export const C6Order2: React.FC<P> = ({o}) => {
  const t = useT(o);
  const cross = lin(t, K(50, 'すでに'), K(50, 'すでに') + 0.6);
  const choice = lin(t, K(50, 'ベリーショート'), K(50, 'ベリーショート') + 0.6);
  const skin = lin(t, K(50, 'スキンヘッド'), K(50, 'スキンヘッド') + 0.6);
  const top = ease(lin(t, K(50, '圧倒的'), K(50, '圧倒的') + 1.2));
  return (
    <AbsoluteFill>
      <Order t={t} at={L(50)} no={2} text="「伸びた髪を無理に前や横に流して隠さない長さに」" x={410} y={150} w={1100} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g opacity={lin(t, L(50) + 0.6, L(50) + 1.2) * (1 - choice * 0.5)}>
          <HeadFront t={t} x={260} y={360} s={0.8} mode="comb" side={0.7} color={C.gray} hairColor={C.gray} />
          <path d="M240 370L520 680M520 370L240 680" stroke={C.rose} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cross} />
        </g>
        <g opacity={choice} transform={`translate(0,${-20 * top})`}>
          <HeadFront t={t} x={820} y={360} s={0.8} top={0.5} side={0.9} hairColor={C.cyan} />
        </g>
        <g opacity={skin} transform={`translate(0,${-20 * top})`}>
          <HeadFront t={t} x={1340} y={360} s={0.8} mode="bald" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 200, width: 400, top: 680, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 32, color: C.gray, opacity: lin(t, L(50) + 0.6, L(50) + 1.2)}}>流して隠す</div>
      <div style={{position: 'absolute', left: 740, width: 400, top: 680 - 20 * top, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, opacity: choice}}>潔くベリーショート</div>
      <div style={{position: 'absolute', left: 1260, width: 400, top: 680 - 20 * top, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.white, opacity: skin, whiteSpace: 'nowrap'}}>堂々とスキンヘッド</div>
      <Label t={t} at={K(50, '体を引き締めて')} x={1260} w={400} y={325} size={30} color={C.cyan}>体を引き締めて</Label>
      <Wipe t={t} at={K(50, '女性評価')} x={740} w={920} y={750}><Big size={48} color={C.key} serif={false}>女性評価は圧倒的に高い</Big></Wipe>
    </AbsoluteFill>
  );
};

// 横顔の線画（もみあげ・襟足・眉毛を示す）
const HeadProfile: React.FC<{t: number; x: number; y: number; s?: number; clean?: number; draw?: number}> = ({t, x, y, s = 1, clean = 0, draw = 1}) => {
  const st = {fill: 'none', stroke: C.white, strokeWidth: 3.5 / s, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw};
  const mess = 1 - clean;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* 頭と顔の輪郭（右向き） */}
      <path d="M150 40C70 40 30 110 40 190C46 240 70 270 90 290L96 380M150 40C230 40 290 90 296 160L312 200L298 210L302 238L292 250L296 270C290 300 260 312 228 306L214 380" {...st} style={{filter: `drop-shadow(0 0 8px ${C.white})`}} />
      {/* 耳 */}
      <path d="M150 170c-20 0-26 50 0 56" {...st} />
      {/* 髪（短く整った線） */}
      {Array.from({length: 16}, (_, i) => {
        const a = Math.PI * 1.02 + (i / 15) * Math.PI * 0.75;
        const px = 160 + 128 * Math.cos(a), py = 160 + 118 * Math.sin(a);
        return <path key={i} d={`M${px} ${py}l${10 * Math.cos(a)} ${10 * Math.sin(a)}`} stroke={C.cyan} strokeWidth={4 / s} strokeLinecap="round" opacity={draw} />;
      })}
      {/* 眉毛 */}
      <path d="M232 150q24 -10 48 0" stroke={C.white} strokeWidth={(5 + 3 * mess) / s} fill="none" strokeLinecap="round" />
      {mess > 0.05 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${236 + i * 9} 146l${-2 + (i % 2) * 5} -12`} stroke={C.white} strokeWidth={2.5 / s} opacity={mess} />)}
      {/* もみあげ */}
      <path d="M176 150v52" stroke={C.cyan} strokeWidth={(6 + 4 * mess) / s} strokeLinecap="round" opacity={0.9} />
      {mess > 0.05 && <path d="M172 204l-4 18M182 204l4 16" stroke={C.gray} strokeWidth={2.5 / s} opacity={mess} />}
      {/* 耳にかかる白髪 */}
      {mess > 0.05 && [0, 1, 2].map((i) => <path key={i} d={`M${138 + i * 10} 158q4 ${20 + Math.sin(t * 2 + i) * 2} -2 ${36}`} stroke="#ffffff" strokeWidth={2.5 / s} fill="none" opacity={mess} />)}
      {/* うなじのムダ毛 */}
      {mess > 0.05 && Array.from({length: 7}, (_, i) => <path key={i} d={`M${62 + i * 6} ${276 + i * 5}l-${8 + (i % 3) * 3} 6`} stroke={C.gray} strokeWidth={2.5 / s} opacity={mess} />)}
    </g>
  );
};

// C6-21 オーダー3：もみあげ・襟足・眉毛は絶対に放置しない → 清潔感の偏差値が20上がる → 次章予告
export const C6Order3: React.FC<P> = ({o}) => {
  const t = useT(o);
  const clean = ease(lin(t, K(52, '眉カット'), L(53)));
  const next = lin(t, E(53) + 0.4, E(53) + 1.1);
  const pts: [string, number, number, number][] = [['眉毛', 1040, 525, K(51, 'ボサボサの眉毛')], ['もみあげ', 935, 562, K(51, '耳にかかる')], ['襟足', 808, 702, K(51, 'うなじ')]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - next}}>
        <Order t={t} at={L(51)} no={3} text="「もみあげ・襟足・眉毛の3点だけは絶対に放置しない」" x={140} y={140} w={1000} size={34} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <HeadProfile t={t} x={720} y={340} s={1.25} clean={clean} draw={lin(t, L(51) + 0.4, L(51) + 1.6)} />
          {pts.map(([lb, x, y, at]) => {
            const k = lin(t, at, at + 0.5);
            const col = clean > 0.5 ? C.cyan : C.rose;
            return <circle key={lb} cx={x} cy={y} r={34 + 4 * Math.sin(t * 3)} fill="none" stroke={col} strokeWidth={3} opacity={k} style={{filter: `drop-shadow(0 0 10px ${col})`}} />;
          })}
        </svg>
        <Label t={t} at={K(51, '髪型そのもの')} until={L(52) - 0.2} x={1180} w={640} y={300} size={32} color={C.gray}>女性が一瞬で見切るのは</Label>
        {[['ボサボサの眉毛', K(51, 'ボサボサ')], ['耳にかかる白髪', K(51, '耳にかかる')], ['うなじのムダ毛', K(51, 'うなじ')]].map(([lb, at], i) => (
          <Tag key={lb as string} t={t} at={at as number} until={L(52) - 0.2} x={1260} y={370 + i * 100} w={480} text={lb as string} color={C.rose} size={34} />
        ))}
        <Label t={t} at={K(51, 'おじさんだな')} until={L(52) - 0.2} x={1180} w={640} y={690} size={40} color={C.rose}>「あ、おじさんだな」</Label>
        <Tag t={t} at={K(52, '眉カット')} x={1260} y={380} w={480} text="眉カット" color={C.cyan} size={38} />
        <Tag t={t} at={K(52, '襟足処理')} x={1260} y={490} w={480} text="襟足処理" color={C.cyan} size={38} />
        <Label t={t} at={K(52, 'セット')} until={L(53) - 0.1} x={1180} w={640} y={600} size={36} color={C.white}>美容室でセットで整える</Label>
        <div style={{position: 'absolute', left: 1180, width: 640, top: 590, textAlign: 'center', opacity: lin(t, L(53), L(53) + 0.4)}}>
          <div style={{fontFamily: F.sans, fontSize: 32, color: C.gray}}>清潔感の偏差値</div>
          <CountUp to={20} at={K(53, '20') - o} dur={1.2} prefix="+" size={110} color={C.key} />
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: next}}>
        <ChapterTitle no="NEXT ─ CHAPTER 07" title={'完全統合プロトコル＆継続の燃料'} at={E(53) + 0.4 - o} />
      </div>
    </AbsoluteFill>
  );
};

export const CH6_SCENES: Record<string, React.FC<P>> = {
  C6Title, C6LastPart, C6Survey, C6Couple, C6Hopkins, C6ThreeTypes, C6Truth, C6Crown, C6DHT, C6Risk, C6Foundation,
  C6NextGen, C6Protect, C6NG28, C6NG29, C6NG30, C6Step1, C6Step2, C6Salon, C6Order1, C6Order2, C6Order3,
};
