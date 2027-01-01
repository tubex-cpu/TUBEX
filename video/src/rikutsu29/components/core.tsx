// 共通の土台：夜の実験室の背景・左上の章表示・右下の出典・字幕・線のアイコン
// 動きは useCurrentFrame・interpolate・spring だけで作る（CSS の animation / transition は使わない）
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, SPRING, SUB_HIGHLIGHT} from '../theme';
import type {Sub} from '../data/types';

export const useSec = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

// at 秒から立ち上がる 0→1（spring）
export const useIn = (at: number, damping = SPRING.damping) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - Math.round(at * fps), fps, config: {...SPRING, damping}});
};

export const lin = (t: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// 背景：チャンネル共通の、紺黒の闇に暖色のぼけ（ボケ玉）がゆっくり漂う背景（2026-12-21 既存動画に合わせる）
export const LabBackground: React.FC<{tint?: 'rose' | 'cyan' | 'none'}> = ({tint = 'none'}) => {
  const t = useSec();
  const glow = tint === 'rose' ? 'rgba(255,59,85,0.10)' : 'rgba(255,170,90,0.08)';
  const bokeh = Array.from({length: 18}, (_, i) => {
    const x = (i * 431 + 120) % 1920;
    const y = (i * 677 + 90) % 1080;
    const r = 40 + ((i * 37) % 90);
    const dx = Math.sin(t * 0.07 + i) * 40;
    const dy = Math.cos(t * 0.05 + i * 1.7) * 26;
    const o = 0.05 + 0.07 * (0.5 + 0.5 * Math.sin(t * 0.35 + i * 2.1));
    const col = i % 5 === 0 ? '255,90,60' : i % 3 === 0 ? '120,150,220' : '255,180,110';
    return <div key={i} style={{position: 'absolute', left: x + dx - r, top: y + dy - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(${col},${o * 1.6}) 0%, rgba(${col},${o}) 45%, rgba(${col},0) 72%)`, filter: 'blur(6px)'}} />;
  });
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.bg1} 0%, ${C.bg0} 75%)`}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, ${glow} 0%, transparent 60%)`}} />
      {bokeh}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

// 左上：今どの章かを常に出す（控えめに）
export const ChapterLabel: React.FC<{label: string; hide?: [number, number]}> = ({label, hide}) => {
  const t = useSec();
  const o = hide ? 1 - Math.min(lin(t, hide[0] - 0.3, hide[0] + 0.3), 1 - lin(t, hide[1] - 0.3, hide[1])) : 1;
  return (
  <div style={{position: 'absolute', left: 56, top: 44, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.sans, fontSize: 24, letterSpacing: 3, color: C.gray, opacity: o}}>
    <div style={{width: 10, height: 10, borderRadius: 5, background: C.cyan, boxShadow: `0 0 12px ${C.cyan}`}} />
    {label}
  </div>
  );
};

// 右下：そのシーンの根拠になる研究（根拠のないシーンには出さない）
export const SourceTag: React.FC<{text?: string}> = ({text}) => {
  const k = useIn(0.4);
  if (!text) return null;
  return (
    <div style={{position: 'absolute', right: 56, bottom: 150, fontFamily: F.sans, fontSize: 22, color: C.gray, opacity: k, letterSpacing: 1}}>
      <span style={{color: C.cyan, marginRight: 10}}>SOURCE</span>
      {text}
    </div>
  );
};

// 字幕：下に1行、白文字のみ（フチ・影なし）。数字とホルモン名・物質名だけ色を変える
export const Subtitles: React.FC<{subs: Sub[]}> = ({subs}) => {
  const t = useSec();
  const cur = subs.find((s) => t >= s.start && t < s.end);
  if (!cur) return null;
  const parts = cur.text.split(SUB_HIGHLIGHT);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 58, textAlign: 'center', fontFamily: F.sans, fontWeight: 700, fontSize: 48, letterSpacing: 2, color: C.white}}>
      {parts.map((p, i) => (i % 2 === 1 ? <span key={i} style={{color: C.key, fontWeight: 900}}>{p}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

// 線のアイコン（ストック写真を使わず、線だけで描く）
export const Icon: React.FC<{name: string; size?: number; color?: string; draw?: number}> = ({name, size = 120, color = C.cyan, draw = 1}) => {
  const P: Record<string, string> = {
    clock: 'M60 14a46 46 0 1 0 0.1 0M60 34V62L80 74',
    plate: 'M60 22a38 38 0 1 0 0.1 0M60 40a20 20 0 1 0 0.1 0M14 22V60M104 22V60M104 22c-8 10-8 26 0 38',
    perfume: 'M44 50h32v52H44zM52 36h16v14H52zM56 24h8v12h-8zM76 30l14-8M78 40l16 0',
    run: 'M70 18a8 8 0 1 0 0.1 0M64 34l-14 22 18 10-6 30M64 34l18 16 16-4M50 56l-20 4',
    bottle: 'M48 30h24v10l8 12v52H40V52l8-12zM44 70h32',
    dropper: 'M52 16h16v22H52zM56 38h8l4 50-8 14-8-14z',
    nose: 'M60 18c-6 24-18 46-18 60 0 10 8 14 18 14s18-4 18-14M42 78c-8 0-12 6-8 12M78 78c8 0 12 6 8 12',
    moon: 'M78 18a44 44 0 1 0 22 62 36 36 0 1 1-22-62z',
    dumbbell: 'M20 46v28M30 38v44M90 38v44M100 46v28M30 60h60',
    hair: 'M30 70c0-30 14-48 30-48s30 18 30 48M40 66c2-20 8-30 20-30s18 10 20 30M50 30c4 6 8 10 16 12',
    yen: 'M38 24l22 34 22-34M60 58v40M44 64h32M44 78h32',
    face: 'M60 16c-24 0-38 20-38 44s16 46 38 46 38-22 38-46-14-44-38-44zM44 56h10M66 56h10M50 84c6 4 14 4 20 0',
    radio: 'M30 48h60v44H30zM42 48l30-24M44 70a8 8 0 1 0 0.1 0M66 62h16M66 76h16',
    eye: 'M14 60c14-22 30-32 46-32s32 10 46 32c-14 22-30 32-46 32S28 82 14 60zM60 44a16 16 0 1 0 0.1 0',
    cig: 'M10 66h84v14H10zM94 66h14v14H94zM100 58c0-10 8-12 8-22M90 58c0-8 6-10 6-18',
    heat: 'M30 30h44v64H30zM74 44h14v14H74zM40 30v-12h24v12M44 78h16',
    vape: 'M44 16h20v86H44zM50 102v8M52 30h4M64 40c10-4 14-12 12-22M70 54c12-4 18-14 16-26',
    phone: 'M38 12h44v96H38zM52 22h16M60 96a4 4 0 1 0 0.1 0',
    fire: 'M60 106c-22 0-34-16-34-34 0-20 18-30 22-52 10 10 14 22 12 32 6-4 10-12 10-20 14 12 24 26 24 42 0 18-12 32-34 32z',
    house: 'M18 58L60 22l42 36M28 50v52h64V50M50 102V74h20v28',
    scale: 'M20 30h80v72H20zM60 70l16-22M36 52c8-14 40-14 48 0',
    shield: 'M60 12l40 14v30c0 28-18 46-40 56-22-10-40-28-40-56V26z',
    lamp: 'M60 16a30 30 0 0 0-18 54v14h36V70a30 30 0 0 0-18-54zM46 96h28M50 106h20',
    brush: 'M86 14l20 20-44 44-20-20zM42 58l-24 24c-8 8-6 20 4 22 10 2 18-4 22-12l18-14',
    clinic: 'M26 30h68v68H26zM60 44v40M40 64h40',
    sword: 'M88 14l18 2 2 18-58 58-20-20zM30 72l18 18M22 98l12-12',
    bandage: 'M24 70l46-46a14 14 0 0 1 20 20L44 90a14 14 0 0 1-20-20zM52 52l4 4M60 60l4 4M48 60l4 4',
  };
  const d = P[name] ?? P.face;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{overflow: 'visible'}}>
      <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 6px ${color})`}} />
    </svg>
  );
};

// 文字を光で浮かせる見出し（明朝体）
export const Title: React.FC<{children: React.ReactNode; size?: number; color?: string; k?: number; style?: React.CSSProperties}> = ({children, size = 72, color = C.white, k = 1, style}) => (
  <div style={{fontFamily: F.serif, fontWeight: 900, fontSize: size, color, letterSpacing: 4, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, textShadow: `0 0 24px rgba(255,214,150,0.3)`, ...style}}>{children}</div>
);
