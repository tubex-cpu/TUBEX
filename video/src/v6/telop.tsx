// v6 の強調テロップ（社長指示 2026-11-30「強調テロップのパターンが全て同じなので変えたい →添付画像のようにイラストで強調するのもありです」）。
// 型：title（金の二重枠の札＋数字のカウント）／warn（赤黒の警告帯と点滅する警告マーク）／question（「？」の札）／stamp（判子）／icon（自作アイコン）／map（場所のピン）。
// 共通：画面の中央、要の語は赤→オレンジ、ほかは白（札はクリーム）、後ろに暗い下地、ポンと出て約3秒で消える。最大2行。透明の背景で書き出し、overlay.py が重ねる。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadV6Fonts} from './fonts';

export type TelopProps = {
  tpl: 'title' | 'warn' | 'question' | 'stamp' | 'icon' | 'map';
  text: string;
  keyw: string;
  num?: {from?: number; to: number; fmt: string; dec?: number} | null;
  icon?: string | null;
  frames: number;
};

const RED = 'rgb(238,52,40)';
const ORANGE = 'rgb(255,150,30)';
const GOLD = '#c9a24a';
const CREAM = '#f6ead0';
const SANS = 'V6Sans, sans-serif';
const SERIF = 'V6Serif, serif';
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eo = (x: number) => 1 - Math.pow(1 - cl(x), 3);

const textWidth = (s: string) => {
  let w = 0;
  for (const ch of s) w += /[\x20-\x7e]/.test(ch) ? 0.6 : 1;
  return w;
};

// ぽんと出る：0.7 → 1.08 → 1.0
const pop = (t: number) => (t < 0.14 ? 0.7 + 0.38 * (t / 0.14) : t < 0.26 ? 1.08 - 0.08 * ((t - 0.14) / 0.12) : 1);

const Lines: React.FC<{
  lines: string[]; keyw: string; size: number; font: string; color: string; stroke: number; align?: 'center' | 'left'; lh?: number; stamp?: number; spacing?: number;
}> = ({lines, keyw, size, font, color, stroke, align = 'center', lh = 1.24, stamp, spacing = 0.04}) => {
  const layer = (fill: boolean) => (
    <div
      style={{
        position: fill ? 'absolute' : 'relative', left: 0, top: 0, width: '100%', fontFamily: font, fontSize: size, lineHeight: lh, textAlign: align,
        letterSpacing: `${spacing}em`, whiteSpace: 'nowrap', color: fill ? color : '#000',
        WebkitTextStroke: fill ? undefined : `${stroke * 2}px #000`,
        textShadow: fill ? undefined : `0 ${size * 0.06}px ${size * 0.12}px rgba(0,0,0,0.6)`,
      }}
    >
      {lines.map((l, i) => {
        const j = keyw ? l.indexOf(keyw) : -1;
        const parts = j >= 0 ? [l.slice(0, j), keyw, l.slice(j + keyw.length)] : [l, '', ''];
        const keySpan = parts[1] ? (
          <span
            style={
              fill
                ? {background: `linear-gradient(180deg, ${RED} 22%, ${ORANGE} 88%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}
                : {}
            }
          >
            {parts[1]}
          </span>
        ) : null;
        return (
          <div key={i}>
            {parts[0]}
            {stamp !== undefined && parts[1] ? (
              <span
                style={{
                  display: 'inline-block', padding: '0 0.12em', margin: '0 0.06em', border: `${size * 0.07}px solid ${fill ? `rgba(216,49,42,${cl(stamp * 3)})` : 'transparent'}`,
                  outline: `${size * 0.025}px solid ${fill ? `rgba(216,49,42,${cl(stamp * 3)})` : 'transparent'}`, outlineOffset: size * 0.05, borderRadius: size * 0.08,
                  transform: `rotate(-4deg) scale(${1 + 0.6 * (1 - eo(stamp))})`, background: fill ? 'transparent' : `rgba(0,0,0,${0.35 * cl(stamp * 3)})`,
                }}
              >
                {keySpan}
              </span>
            ) : (
              keySpan
            )}
            {parts[2]}
          </div>
        );
      })}
    </div>
  );
  return (
    <div style={{position: 'relative', display: 'inline-block'}}>
      {layer(false)}
      {layer(true)}
    </div>
  );
};

const fit = (lines: string[], maxW: number, maxSize: number, minSize = 60) => {
  const w = Math.max(...lines.map(textWidth)) * 1.05;
  return Math.max(minSize, Math.min(maxSize, Math.floor(maxW / w)));
};

// ---------------------------------------------------------------- アイコン（自作、viewBox 100）
export const Icon: React.FC<{name: string; t: number; size: number}> = ({name, t, size}) => {
  const s = Math.sin;
  const W = '#f4efe4';
  const O = ORANGE;
  let body: React.ReactNode = null;
  switch (name) {
    case 'wave': {
      const x = (t * 30) % 20;
      body = (
        <g>
          <path d={`M 2 70 Q 20 ${40 + s(t * 4) * 4} 40 34 Q 66 26 72 46 Q 60 40 54 52 Q 70 64 98 58 L 98 98 L 2 98 Z`} fill="#3d7fc4" />
          <path d={`M 40 34 Q 66 26 72 46 Q 60 40 54 52`} stroke={W} strokeWidth={5} fill="none" strokeLinecap="round" />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${k * 30 - x} 84 q 10 -8 20 0`} stroke={W} strokeWidth={4} fill="none" opacity={0.7} />)}
        </g>
      );
      break;
    }
    case 'drop': {
      const y = ((t * 50) % 50) - 10;
      const r = ((t * 50) % 50) / 50;
      body = (
        <g>
          <rect x={30} y={4} width={40} height={14} rx={4} fill={W} />
          <rect x={46} y={16} width={8} height={10} fill={W} />
          <path d={`M 50 ${30 + y} q -9 14 -9 20 a 9 9 0 0 0 18 0 q 0 -6 -9 -20 Z`} fill="#4aa0e6" opacity={1 - r * 0.5} />
          <ellipse cx={50} cy={90} rx={10 + r * 30} ry={3 + r * 6} fill="none" stroke="#4aa0e6" strokeWidth={3} opacity={1 - r} />
        </g>
      );
      break;
    }
    case 'train': {
      const dx = s(t * 2) * 3;
      body = (
        <g transform={`translate(${dx} 0)`}>
          <path d="M 14 30 Q 14 16 30 16 L 78 16 Q 94 18 94 46 L 94 72 L 14 72 Z" fill={W} />
          <rect x={22} y={26} width={18} height={16} rx={3} fill="#2b3440" />
          <rect x={46} y={26} width={18} height={16} rx={3} fill="#2b3440" />
          <rect x={70} y={26} width={16} height={16} rx={3} fill="#2b3440" />
          <rect x={14} y={56} width={80} height={6} fill={O} />
          <circle cx={30} cy={78} r={6} fill={W} />
          <circle cx={78} cy={78} r={6} fill={W} />
          <line x1={2} y1={90} x2={98} y2={90} stroke={W} strokeWidth={4} />
        </g>
      );
      break;
    }
    case 'house': {
      const r = s(t * 18) * 3 * (s(t * 2) > 0 ? 1 : 0.2);
      body = (
        <g transform={`rotate(${r} 50 92)`}>
          <polygon points="10,48 50,12 90,48" fill={O} />
          <rect x={20} y={46} width={60} height={46} fill={W} />
          <rect x={42} y={64} width={16} height={28} fill="#2b3440" />
          <line x1={30} y1={56} x2={46} y2={80} stroke="#2b3440" strokeWidth={3} opacity={0.6} />
        </g>
      );
      break;
    }
    case 'bolt': {
      const on = s(t * 9) > -0.2 ? 1 : 0.35;
      body = (
        <g>
          <circle cx={50} cy={50} r={44} fill={O} opacity={0.18 * on} />
          <polygon points="58,4 22,56 46,56 38,96 80,40 54,40" fill="#ffd23a" opacity={on} />
        </g>
      );
      break;
    }
    case 'clock': {
      const a = t * 240;
      body = (
        <g>
          <circle cx={50} cy={50} r={42} fill="none" stroke={W} strokeWidth={7} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={50} y1={13} x2={50} y2={20} stroke={W} strokeWidth={3} transform={`rotate(${i * 30} 50 50)`} />)}
          <line x1={50} y1={50} x2={50} y2={22} stroke={O} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
          <line x1={50} y1={50} x2={50} y2={32} stroke={W} strokeWidth={7} strokeLinecap="round" transform={`rotate(${a / 12} 50 50)`} />
        </g>
      );
      break;
    }
    case 'plane': {
      body = (
        <g transform={`rotate(${-20 + s(t * 3) * 5} 50 50)`}>
          <path d="M 50 6 Q 56 6 56 20 L 56 40 L 94 60 L 94 68 L 56 58 L 56 80 L 68 90 L 68 95 L 50 90 L 32 95 L 32 90 L 44 80 L 44 58 L 6 68 L 6 60 L 44 40 L 44 20 Q 44 6 50 6 Z" fill={W} />
        </g>
      );
      break;
    }
    case 'ash': {
      body = (
        <g>
          <circle cx={34} cy={34} r={18} fill="#8d8a84" />
          <circle cx={56} cy={28} r={22} fill="#a9a59d" />
          <circle cx={74} cy={38} r={16} fill="#8d8a84" />
          <rect x={20} y={36} width={66} height={16} fill="#8d8a84" />
          {Array.from({length: 9}).map((_, i) => <circle key={i} cx={24 + (i % 5) * 14 + (i > 4 ? 7 : 0)} cy={58 + ((t * 30 + i * 9) % 40)} r={2.6} fill={W} opacity={0.85} />)}
        </g>
      );
      break;
    }
    case 'volcano': {
      body = (
        <g>
          {[0, 1, 2].map((k) => {
            const p = (t * 0.8 + k / 3) % 1;
            return <circle key={k} cx={50 + s(k * 2) * 8} cy={30 - p * 28} r={8 + p * 14} fill="#9b968c" opacity={1 - p * 0.6} />;
          })}
          <polygon points="4,96 40,34 60,34 96,96" fill={W} />
          <polygon points="40,34 60,34 66,46 34,46" fill={O} />
        </g>
      );
      break;
    }
    case 'building': {
      body = (
        <g transform={`skewX(${s(t * 2.4) * 5}) translate(${-s(t * 2.4) * 4} 0)`}>
          <rect x={28} y={6} width={44} height={90} fill={W} />
          {Array.from({length: 6}).map((_, r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={34 + c * 18} y={12 + r * 13} width={12} height={8} fill="#2b3440" />))}
          <rect x={44} y={86 - ((t * 40) % 70)} width={12} height={10} fill={O} />
        </g>
      );
      break;
    }
    case 'phone': {
      const v = s(t * 40) * 2;
      body = (
        <g>
          <g transform={`translate(${v} 0) rotate(${v} 50 50)`}>
            <rect x={30} y={10} width={40} height={78} rx={8} fill={W} />
            <rect x={35} y={18} width={30} height={56} rx={2} fill="#d8312a" opacity={0.6 + 0.4 * s(t * 8)} />
          </g>
          {[0, 1].map((k) => <path key={k} d={`M ${80 + k * 8} 34 q 8 16 0 32`} stroke={O} strokeWidth={4} fill="none" opacity={0.5 + 0.5 * s(t * 8 + k)} />)}
          {[0, 1].map((k) => <path key={`l${k}`} d={`M ${20 - k * 8} 34 q -8 16 0 32`} stroke={O} strokeWidth={4} fill="none" opacity={0.5 + 0.5 * s(t * 8 + k)} />)}
        </g>
      );
      break;
    }
    case 'shelf': {
      body = (
        <g>
          <rect x={10} y={10} width={80} height={84} fill="none" stroke={W} strokeWidth={6} />
          {[36, 62].map((y) => <line key={y} x1={10} y1={y} x2={90} y2={y} stroke={W} strokeWidth={5} />)}
          <rect x={20} y={18} width={12} height={16} fill={O} opacity={0.5 + 0.5 * s(t * 3)} />
        </g>
      );
      break;
    }
    case 'flame': {
      body = (
        <g>
          <path d={`M 50 ${8 + s(t * 9) * 3} Q 82 40 70 70 Q 62 92 50 92 Q 38 92 30 70 Q 22 46 42 30 Q 44 46 50 50 Q 52 30 50 8 Z`} fill={RED} />
          <path d={`M 50 ${44 + s(t * 11) * 3} Q 66 62 58 80 Q 52 90 46 84 Q 38 72 50 44 Z`} fill="#ffc23a" />
        </g>
      );
      break;
    }
    default:
      body = <circle cx={50} cy={50} r={30} fill={O} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
      {body}
    </svg>
  );
};

// ---------------------------------------------------------------- 本体
export const Telop: React.FC<TelopProps> = ({tpl, text, keyw, num, icon}) => {
  loadV6Fonts();
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = f / fps;
  const dur = durationInFrames / fps;
  const a = cl(Math.min(t / 0.12, (dur - t) / 0.35));
  const sc = pop(t);
  const lines = text.split('\n').slice(0, 2);
  const wrap = (child: React.ReactNode, extra: React.CSSProperties = {}) => (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: a, ...extra}}>{child}</AbsoluteFill>
  );

  if (tpl === 'title') {
    const size = fit(lines, 1180, 132, 70);
    const rot = -2.5 - 4 * (1 - eo(t / 0.3));
    const sheen = cl((t - 0.35) / 0.7);
    let numTxt = '';
    if (num) {
      const v = (num.from ?? 0) + (num.to - (num.from ?? 0)) * eo((t - 0.3) / 1.2);
      numTxt = num.fmt.replace('{}', v.toFixed(num.dec ?? 0));
    }
    return wrap(
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${sc})`}}>
        <div style={{position: 'relative', transform: `rotate(${rot}deg)`, padding: '30px 70px 36px', background: 'rgba(18,13,8,0.9)', border: `5px solid ${GOLD}`, boxShadow: '0 18px 50px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 12, border: `2px solid ${GOLD}`}} />
          {[[6, 6], [6, -1], [-1, 6], [-1, -1]].map(([x, y], i) => (
            <div key={i} style={{position: 'absolute', width: 16, height: 16, background: GOLD, transform: 'rotate(45deg)', left: x >= 0 ? x : undefined, right: x < 0 ? 6 : undefined, top: y >= 0 ? y : undefined, bottom: y < 0 ? 6 : undefined}} />
          ))}
          <Lines lines={lines} keyw={keyw} size={size} font={SERIF} color={CREAM} stroke={4} spacing={0.08} />
          <div style={{position: 'absolute', top: -40, bottom: -40, width: 160, left: `${-20 + sheen * 120}%`, background: 'linear-gradient(90deg, transparent, rgba(255,240,200,0.22), transparent)', transform: 'skewX(-20deg)', opacity: sheen > 0 && sheen < 1 ? 1 : 0}} />
        </div>
        {num ? (
          <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 26, padding: '6px 34px 10px', background: 'rgba(18,13,8,0.82)', borderRadius: 8, opacity: cl((t - 0.25) / 0.2), transform: `rotate(-1deg)`}}>
            <div style={{width: 90, height: 3, background: GOLD}} />
            <div style={{fontFamily: SERIF, fontSize: 84, color: CREAM, letterSpacing: '0.04em', textShadow: '0 4px 14px rgba(0,0,0,0.8), 0 0 3px #000', WebkitTextStroke: '1px rgba(0,0,0,0.4)'}}>{numTxt}</div>
            <div style={{width: 90, height: 3, background: GOLD}} />
          </div>
        ) : null}
      </div>,
    );
  }

  if (tpl === 'warn') {
    const size = fit(lines, 1350, 120, 66);
    const wipe = eo(t / 0.2);
    const pulse = 1 + 0.08 * Math.sin(t * 9);
    const bh = size * 1.24 * lines.length + 70;
    return wrap(
      <div style={{position: 'relative', width: 1920, height: bh + 40, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 20, height: bh, background: 'rgba(10,10,12,0.88)'}} />
        {[6, bh + 20].map((y, i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 16, backgroundImage: `repeating-linear-gradient(45deg, #d8312a 0 22px, #111 22px 44px)`, backgroundPosition: `${t * 60}px 0`}} />
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: 20, height: bh, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40}}>
          <div style={{position: 'relative', width: 150, height: 150, transform: `scale(${pulse * sc})`}}>
            {[0, 1].map((k) => {
              const p = (t * 1.4 + k * 0.5) % 1;
              return <div key={k} style={{position: 'absolute', inset: -p * 50, borderRadius: '50%', border: `4px solid rgba(238,52,40,${0.8 * (1 - p)})`}} />;
            })}
            <svg width={150} height={150} viewBox="0 0 100 100">
              <polygon points="50,6 96,90 4,90" fill={RED} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
              <rect x={45} y={34} width={10} height={32} rx={4} fill="#fff" />
              <circle cx={50} cy={77} r={6} fill="#fff" />
            </svg>
          </div>
          <div style={{transform: `scale(${sc})`}}>
            <Lines lines={lines} keyw={keyw} size={size} font={SANS} color="#fff" stroke={9} />
          </div>
        </div>
      </div>,
    );
  }

  if (tpl === 'question') {
    const size = fit(lines, 1400, 112, 64);
    return wrap(
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <div style={{display: 'flex', gap: 44}}>
          {[-8, 5, -3].map((r, i) => {
            const tt = t - i * 0.09;
            const p = tt <= 0 ? 0 : pop(tt);
            return (
              <div key={i} style={{width: 160, height: 200, background: 'rgba(16,16,20,0.92)', border: `6px solid #d8312a`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                transform: `translateY(${Math.sin(t * 3 + i) * 5}px) rotate(${r + Math.sin(t * 2 + i) * 2}deg) scale(${p})`, boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}}>
                <span style={{fontFamily: SERIF, fontSize: 140, color: i === 1 ? ORANGE : '#fff', lineHeight: 1}}>?</span>
              </div>
            );
          })}
        </div>
        <div style={{padding: '18px 54px 22px', background: 'rgba(0,0,0,0.72)', borderRadius: 18, transform: `scale(${sc})`}}>
          <Lines lines={lines} keyw={keyw} size={size} font={SANS} color="#fff" stroke={8} />
        </div>
      </div>,
    );
  }

  if (tpl === 'stamp') {
    const size = fit(lines, 1400, 118, 66);
    const st = cl((t - 0.28) / 0.16);
    const dots = st >= 1 ? cl((t - 0.44) / 0.2) : 0;
    return wrap(
      <div style={{position: 'relative', padding: '40px 120px', transform: `scale(${sc})`}}>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.78) 45%, rgba(0,0,0,0) 72%)'}} />
        {Array.from({length: 8}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: `${50 + Math.cos(i * 0.8) * (30 + dots * 18)}%`, top: `${50 + Math.sin(i * 0.8) * (28 + dots * 20)}%`, width: 10 + (i % 3) * 6, height: 10 + (i % 3) * 6, borderRadius: '50%', background: '#d8312a', opacity: dots * (1 - dots * 0.5)}} />
        ))}
        <div style={{position: 'relative'}}>
          <Lines lines={lines} keyw={keyw} size={size} font={SANS} color="#fff" stroke={8} stamp={st} />
        </div>
      </div>,
    );
  }

  if (tpl === 'icon') {
    const size = fit(lines, 1200, 112, 62);
    const isz = Math.max(200, size * 2.1);
    const ip = cl((t - 0.08) / 0.2);
    return wrap(
      <div style={{display: 'flex', alignItems: 'center', gap: 44, padding: '30px 64px 30px 40px', background: 'rgba(12,14,18,0.84)', borderRadius: 24, borderLeft: `14px solid ${ORANGE}`, transform: `scale(${sc})`, boxShadow: '0 14px 40px rgba(0,0,0,0.55)'}}>
        <div style={{width: isz, height: isz, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(Math.max(0, t - 0.08)) * ip})`}}>
          <Icon name={icon ?? 'clock'} t={t} size={isz * 0.86} />
        </div>
        <Lines lines={lines} keyw={keyw} size={size} font={SANS} color="#fff" stroke={8} align="left" />
      </div>,
    );
  }

  // map：場所のピンが落ちて、波紋が広がる。うすい方眼で地図らしく
  const size = fit(lines, 1350, 112, 62);
  const drop = eo(t / 0.32);
  const bounce = t > 0.32 && t < 0.5 ? Math.sin(((t - 0.32) / 0.18) * Math.PI) * 14 : 0;
  return wrap(
    <div style={{position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative', width: 260, height: 190}}>
        <svg width={260} height={190} viewBox="0 0 260 190" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[0, 1, 2].map((k) => {
            const p = ((t - 0.3) * 0.9 + k / 3) % 1;
            return t > 0.3 ? <ellipse key={k} cx={130} cy={170} rx={20 + p * 120} ry={6 + p * 30} fill="none" stroke={ORANGE} strokeWidth={4} opacity={0.9 * (1 - p)} /> : null;
          })}
          <g transform={`translate(130 ${170 - (1 - drop) * 220 - bounce})`}>
            <path d="M 0 0 C -10 -30 -46 -56 -46 -96 A 46 46 0 1 1 46 -96 C 46 -56 10 -30 0 0 Z" fill={RED} stroke="#fff" strokeWidth={5} />
            <circle cx={0} cy={-96} r={17} fill="#fff" />
          </g>
        </svg>
      </div>
      <div style={{position: 'relative', marginTop: 10, padding: '18px 60px 22px', borderRadius: 16, overflow: 'hidden', background: 'rgba(8,16,26,0.84)', border: '2px solid rgba(255,255,255,0.18)', transform: `scale(${sc})`}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(120,170,220,0.13) 2px, transparent 2px), linear-gradient(90deg, rgba(120,170,220,0.13) 2px, transparent 2px)', backgroundSize: '48px 48px', backgroundPosition: `${t * 8}px 0`}} />
        <div style={{position: 'relative'}}>
          <Lines lines={lines} keyw={keyw} size={size} font={SANS} color="#fff" stroke={8} />
        </div>
      </div>
    </div>,
  );
};
