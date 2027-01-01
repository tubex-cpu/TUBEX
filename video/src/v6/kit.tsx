// v6 の自作イラスト（社長指示 2026-11-30「AI生成の画像待ち →これは画像生成ではなく、Remotionで制作したイラストやアニメーションで対応してみてください」）。
// 平らな少ない色の絵。外部の画像・素材は使わない。人は常に動かす（歩く・揺れる）。けが人・遺体・燃える建物・実在のロゴは描かない。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// 夜の映画的な配色（3D の絵に合わせて暗め・青み）と、絵巻風（和紙・墨・金）の配色
export const NIGHT = {
  sky0: '#0b1320', sky1: '#22344a', far: '#1a2738', mid: '#121c29', near: '#070b11', amber: '#ffb24a',
  water: '#163049', foam: '#cfe3f0', lamp: '#ffd27a', cream: '#efe4c8',
};
export const DAY = {
  sky0: '#6d8aa1', sky1: '#b5c3cc', far: '#4f6a7d', mid: '#33495a', near: '#1b2630', sea: '#2e5674', foam: '#dbe7ee', sun: '#f4e3b5',
};
export const ASH = {sky0: '#3b3a38', sky1: '#6d6a64', far: '#57544f', mid: '#2e2d2b', near: '#141414', ash: '#b9b4aa', dark: '#1d1c1b'};
export const PAPER = {paper: '#e6d7b8', paper2: '#d8c49c', ink: '#3a2a1e', ink2: '#6e5640', gold: '#c9a24a', red: '#c8462b', sea: '#58787a'};

export type Cam = {z0?: number; z1?: number; x0?: number; x1?: number; y0?: number; y1?: number; shake?: number};

// 1場面の枠：カメラのゆっくりした寄り・横移動、周辺減光、うすい粒子（フィルムの粒）
export const Scene: React.FC<{cam?: Cam; bg?: string; vig?: number; grain?: number; paper?: boolean; children: (t: number, u: number) => React.ReactNode}> = ({
  cam = {}, bg = '#000', vig = 0.55, grain = 0.06, paper = false, children,
}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = f / fps;
  const u = f / Math.max(1, durationInFrames - 1);
  const z = lerp(cam.z0 ?? 1.04, cam.z1 ?? 1.12, ease(u));
  const x = lerp(cam.x0 ?? -20, cam.x1 ?? 20, ease(u));
  const y = lerp(cam.y0 ?? 0, cam.y1 ?? 0, ease(u));
  const sh = cam.shake ?? 0;
  const sx = sh * (Math.sin(t * 37) + Math.sin(t * 23.3) * 0.6);
  const sy = sh * (Math.cos(t * 31) * 0.7 + Math.sin(t * 19.1) * 0.5);
  return (
    <AbsoluteFill style={{backgroundColor: bg}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="vig" cx="50%" cy="50%" r="75%">
            <stop offset="55%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000" stopOpacity={vig} />
          </radialGradient>
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={Math.floor(f / 2) % 50} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <filter id="paperTex" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves={3} seed={7} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <g transform={`translate(${960 + x + sx} ${540 + y + sy}) scale(${z}) translate(-960 -540)`}>{children(t, u)}</g>
        {paper ? <rect width={1920} height={1080} filter="url(#paperTex)" opacity={0.16} style={{mixBlendMode: 'multiply'}} /> : null}
        <rect width={1920} height={1080} fill="url(#vig)" />
        {grain > 0 ? <rect width={1920} height={1080} filter="url(#grain)" opacity={grain} style={{mixBlendMode: 'overlay'}} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

export const Sky: React.FC<{c0: string; c1: string; id: string; y1?: number}> = ({c0, c1, id, y1 = 1080}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c0} />
        <stop offset="1" stopColor={c1} />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={y1 + 200} fill={`url(#${id})`} />
  </>
);

// なだらかな山並み（seed で形が変わる）
export const Ridge: React.FC<{y: number; amp: number; color: string; seed: number; n?: number; op?: number}> = ({y, amp, color, seed, n = 9, op = 1}) => {
  const pts: string[] = [`-200,1300`, `-200,${y}`];
  for (let i = 0; i <= n; i++) {
    const x = -200 + (2320 * i) / n;
    pts.push(`${x},${y - amp * (0.3 + 0.7 * rnd(seed + i))}`);
  }
  pts.push(`2120,${y}`, `2120,1300`);
  return <polygon points={pts.join(' ')} fill={color} opacity={op} strokeLinejoin="round" />;
};

// 海：面と、ゆっくり動く波の線
export const Sea: React.FC<{y: number; color: string; line: string; t: number; rows?: number; speed?: number; op?: number}> = ({y, color, line, t, rows = 7, speed = 1, op = 0.5}) => (
  <g>
    <rect x={-200} y={y} width={2320} height={1300 - y} fill={color} />
    {Array.from({length: rows}).map((_, r) => {
      const yy = y + 12 + r * r * 9 + r * 10;
      const len = 40 + r * 18;
      return Array.from({length: 14}).map((__, i) => {
        const x0 = ((i * 157 + r * 71 + t * (14 + r * 6) * speed) % 2300) - 200;
        return <line key={`${r}-${i}`} x1={x0} y1={yy} x2={x0 + len} y2={yy} stroke={line} strokeWidth={1.5 + r * 0.5} opacity={op * (0.4 + 0.6 * rnd(i + r * 20))} strokeLinecap="round" />;
      });
    })}
  </g>
);

// 人（影絵）。足元 (x, y)、高さ h。walk＝歩く速さ（0 なら立って揺れる）
export type PersonP = {
  x: number; y: number; h: number; t: number; walk?: number; ph?: number; dir?: number; c?: string;
  umb?: string; mask?: string; light?: string; sit?: boolean; bag?: boolean; crouch?: boolean; arm?: 'up' | 'down' | 'rail' | 'carry'; child?: boolean;
};
export const Person: React.FC<PersonP> = ({x, y, h, t, walk = 0, ph = 0, dir = 1, c = '#05070b', umb, mask, light, sit, bag, crouch, arm, child}) => {
  const w = Math.PI * 2 * walk * t + ph;
  const a = walk ? Math.sin(w) * 0.42 : 0;
  const bob = walk ? -Math.abs(Math.sin(w)) * h * 0.022 : Math.sin(t * 1.6 + ph) * h * 0.006;
  const sway = walk ? 0 : Math.sin(t * 1.1 + ph * 1.7) * 2.2;
  const r = h * (child ? 0.11 : 0.085);
  const sw = h * 0.075;
  const hipY = sit ? -h * 0.22 : crouch ? -h * 0.3 : -h * 0.46;
  const shY = sit ? -h * 0.55 : crouch ? -h * 0.58 : -h * 0.8;
  const headY = shY - r * 1.25;
  const leg = h * 0.46;
  const L = (ang: number, len: number, ox = 0, oy = hipY) => [ox, oy, ox + Math.sin(ang) * len, oy + Math.cos(ang) * len];
  const arms: number[][] = [];
  const armLen = h * 0.34;
  if (arm === 'up') {
    arms.push(L(Math.PI - 0.35 + Math.sin(t * 3 + ph) * 0.1, armLen, 0, shY + 4), L(Math.PI + 0.5, armLen * 0.8, 0, shY + 4));
  } else if (arm === 'rail') {
    arms.push(L(2.1 + Math.sin(w) * 0.1, armLen, 0, shY + 4), L(-0.3, armLen, 0, shY + 4));
  } else if (arm === 'carry') {
    arms.push(L(0.9, armLen * 0.8, 0, shY + 6), L(1.1, armLen * 0.8, 0, shY + 6));
  } else {
    arms.push(L(-a * 0.8, armLen, 0, shY + 4), L(a * 0.8, armLen, 0, shY + 4));
  }
  let legs: number[][];
  if (sit) legs = [[0, hipY, h * 0.3, hipY + 2], [h * 0.3, hipY + 2, h * 0.32, 0]];
  else if (crouch) legs = [[0, hipY, h * 0.18, hipY + h * 0.12], [h * 0.18, hipY + h * 0.12, h * 0.05, 0], [0, hipY, -h * 0.1, 0]];
  else legs = [L(a, leg), L(-a, leg)];
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${sway}) scale(${dir} 1)`}>
      {light ? (
        <polygon points={`${h * 0.22},${shY + armLen * 0.7} ${h * 2.4},${shY - h * 0.5 + Math.sin(w) * 20} ${h * 2.4},${shY + h * 0.55 + Math.sin(w) * 20}`} fill={light} opacity={0.22} />
      ) : null}
      {legs.map((p, i) => <line key={`l${i}`} x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke={c} strokeWidth={sw} strokeLinecap="round" />)}
      <rect x={-h * 0.11} y={shY - 2} width={h * 0.22} height={hipY - shY + h * 0.06} rx={h * 0.07} fill={c} />
      {arms.map((p, i) => <line key={`a${i}`} x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke={c} strokeWidth={sw * 0.8} strokeLinecap="round" />)}
      <circle cx={0} cy={headY} r={r} fill={c} />
      {mask ? <rect x={r * 0.1} y={headY + r * 0.05} width={r * 0.85} height={r * 0.6} rx={r * 0.2} fill={mask} /> : null}
      {bag ? <rect x={arms[1][2] - h * 0.06} y={arms[1][3] - 2} width={h * 0.13} height={h * 0.15} rx={3} fill={c} /> : null}
      {light ? <circle cx={h * 0.22} cy={shY + armLen * 0.7} r={h * 0.03} fill="#fff6d0" /> : null}
      {umb ? (
        <g transform={`rotate(${Math.sin(t * 1.3 + ph) * 4} 0 ${headY})`}>
          <line x1={0} y1={headY - r * 1.2} x2={0} y2={shY + h * 0.1} stroke={c} strokeWidth={sw * 0.45} />
          <path d={`M ${-h * 0.3} ${headY - r * 1.1} Q 0 ${headY - h * 0.38} ${h * 0.3} ${headY - r * 1.1} Z`} fill={umb} />
        </g>
      ) : null}
    </g>
  );
};

// 人の群れ：範囲の中に、奥ほど小さく
export const Crowd: React.FC<{n: number; x0: number; x1: number; y0: number; y1: number; h0: number; h1: number; t: number; seed: number; c?: string | ((i: number) => string); walk?: number; dir?: number; extra?: (i: number) => Partial<PersonP>}> = ({
  n, x0, x1, y0, y1, h0, h1, t, seed, c = '#05070b', walk = 0, dir, extra,
}) => {
  const list = Array.from({length: n}).map((_, i) => {
    const v = rnd(seed + i * 3.1);
    return {i, x: lerp(x0, x1, rnd(seed + i * 7.7)), y: lerp(y0, y1, v)};
  });
  list.sort((p, q) => p.y - q.y);
  return (
    <g>
      {list.map(({i, x, y}) => {
        const u = (y - y0) / Math.max(1, y1 - y0);
        const wk = walk ? walk * (0.8 + 0.4 * rnd(seed + i)) : 0;
        const d = dir ?? (rnd(seed + i * 5.3) > 0.5 ? 1 : -1);
        const xx = x + (walk ? d * t * wk * 40 * lerp(0.5, 1, u) : 0);
        return <Person key={i} x={xx} y={y} h={lerp(h0, h1, u)} t={t} walk={wk} ph={rnd(seed + i * 2) * 6} dir={d} c={typeof c === 'function' ? c(i) : c} {...(extra ? extra(i) : {})} />;
      })}
    </g>
  );
};

// 落ちてくる粒（灰・雨・軽石）
export const Fall: React.FC<{n: number; t: number; seed: number; color: string; size?: number; speed?: number; wind?: number; kind?: 'dot' | 'rain' | 'stone'; op?: number; y0?: number; y1?: number}> = ({
  n, t, seed, color, size = 3, speed = 120, wind = 20, kind = 'dot', op = 0.8, y0 = -50, y1 = 1130,
}) => (
  <g opacity={op}>
    {Array.from({length: n}).map((_, i) => {
      const sp = speed * (0.6 + 0.8 * rnd(seed + i));
      const span = y1 - y0;
      const yy = y0 + ((rnd(seed + i * 9.1) * span + t * sp) % span);
      const xx = ((rnd(seed + i * 4.7) * 2400 + (yy - y0) * wind / 100 + Math.sin(t * 1.5 + i) * 6) % 2400) - 240;
      const s = size * (0.5 + rnd(seed + i * 1.3));
      if (kind === 'rain') return <line key={i} x1={xx} y1={yy} x2={xx + wind * 0.25} y2={yy + s * 10} stroke={color} strokeWidth={1.4} />;
      if (kind === 'stone')
        return <polygon key={i} points={`${xx - s},${yy} ${xx},${yy - s * 0.8} ${xx + s},${yy - s * 0.2} ${xx + s * 0.6},${yy + s * 0.8} ${xx - s * 0.7},${yy + s * 0.6}`} fill={color} />;
      return <circle key={i} cx={xx} cy={yy} r={s} fill={color} />;
    })}
  </g>
);

// 家並み（屋根つき）。lit＝窓に明かりのある割合
export const Houses: React.FC<{y: number; n: number; seed: number; c: string; win?: string; lit?: number; h?: number; x0?: number; x1?: number; t?: number; off?: (i: number) => number}> = ({
  y, n, seed, c, win, lit = 0, h = 110, x0 = -200, x1 = 2120, t = 0, off,
}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const w = (x1 - x0) / n;
      const x = x0 + i * w + rnd(seed + i) * w * 0.15;
      const hh = h * (0.7 + 0.5 * rnd(seed + i * 2.3));
      const ww = w * (0.8 + 0.2 * rnd(seed + i * 3.3));
      const roof = rnd(seed + i * 5.1) > 0.35;
      const on = win && rnd(seed + i * 6.7) < lit;
      const flick = off ? off(i) : 1;
      return (
        <g key={i}>
          <rect x={x} y={y - hh} width={ww} height={hh} fill={c} />
          {roof ? <polygon points={`${x - 8},${y - hh} ${x + ww / 2},${y - hh - hh * 0.38} ${x + ww + 8},${y - hh}`} fill={c} /> : null}
          {on ? <rect x={x + ww * 0.3} y={y - hh * 0.65} width={ww * 0.24} height={hh * 0.24} fill={win} opacity={flick * (0.85 + 0.15 * Math.sin(t * 2 + i))} /> : null}
          {on && rnd(seed + i * 8.8) > 0.5 ? <rect x={x + ww * 0.62} y={y - hh * 0.65} width={ww * 0.2} height={hh * 0.24} fill={win} opacity={flick * 0.8} /> : null}
        </g>
      );
    })}
  </g>
);

// 高いビル群
export const Towers: React.FC<{y: number; n: number; seed: number; c: string; win?: string; lit?: number; h0?: number; h1?: number; x0?: number; x1?: number; sway?: number; t?: number}> = ({
  y, n, seed, c, win, lit = 0, h0 = 200, h1 = 520, x0 = -200, x1 = 2120, sway = 0, t = 0,
}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const w = (x1 - x0) / n;
      const x = x0 + i * w;
      const hh = lerp(h0, h1, rnd(seed + i * 2.1));
      const ww = w * (0.6 + 0.35 * rnd(seed + i * 3.7));
      const sk = sway ? Math.sin(t * 1.4 + i) * sway * (hh / 500) : 0;
      return (
        <g key={i} transform={`translate(${x} ${y}) skewX(${sk})`}>
          <rect x={0} y={-hh} width={ww} height={hh} fill={c} />
          {win
            ? Array.from({length: Math.floor(hh / 26)}).map((_, r) =>
                Array.from({length: Math.max(1, Math.floor(ww / 22))}).map((__, k) =>
                  rnd(seed + i * 100 + r * 7 + k) < lit ? <rect key={`${r}-${k}`} x={6 + k * 22} y={-hh + 10 + r * 26} width={10} height={12} fill={win} opacity={0.75} /> : null,
                ),
              )
            : null}
        </g>
      );
    })}
  </g>
);

export const Car: React.FC<{x: number; y: number; w: number; c: string; lights?: string; rot?: number; wheel?: number; dir?: number}> = ({x, y, w, c, lights, rot = 0, wheel = 0, dir = 1}) => {
  const h = w * 0.32;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${dir} 1)`}>
      <path d={`M ${-w / 2} ${-h * 0.25} L ${-w / 2} ${-h * 0.75} L ${-w * 0.28} ${-h * 0.8} L ${-w * 0.15} ${-h * 1.3} L ${w * 0.22} ${-h * 1.3} L ${w * 0.36} ${-h * 0.8} L ${w / 2} ${-h * 0.7} L ${w / 2} ${-h * 0.25} Z`} fill={c} />
      {[-w * 0.3, w * 0.3].map((wx, i) => (
        <g key={i} transform={`translate(${wx} ${-h * 0.25}) rotate(${wheel})`}>
          <circle r={h * 0.3} fill="#050505" />
          <line x1={-h * 0.2} y1={0} x2={h * 0.2} y2={0} stroke="#444" strokeWidth={3} />
        </g>
      ))}
      {lights ? <polygon points={`${w / 2},${-h * 0.55} ${w * 2.2},${-h * 1.2} ${w * 2.2},${h * 0.4}`} fill={lights} opacity={0.18} /> : null}
      {lights ? <circle cx={w / 2 - 4} cy={-h * 0.55} r={5} fill="#fff4cc" /> : null}
    </g>
  );
};

export const Truck: React.FC<{x: number; y: number; w: number; c: string; tank?: string; bed?: string; lights?: string; wheel?: number}> = ({x, y, w, c, tank, bed, lights, wheel = 0}) => {
  const h = w * 0.36;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h * 1.05} width={w * 0.68} height={h * 0.8} rx={tank ? h * 0.4 : 4} fill={tank ?? bed ?? c} />
      {bed ? <polygon points={`${-w / 2},${-h * 1.05} ${-w * 0.35},${-h * 1.35} ${w * 0.05},${-h * 1.35} ${w * 0.18},${-h * 1.05}`} fill={bed} opacity={0.9} /> : null}
      <path d={`M ${w * 0.2} ${-h * 0.25} L ${w * 0.2} ${-h * 1.1} L ${w * 0.38} ${-h * 1.1} L ${w / 2} ${-h * 0.7} L ${w / 2} ${-h * 0.25} Z`} fill={c} />
      <rect x={-w / 2} y={-h * 0.3} width={w} height={h * 0.1} fill={c} />
      {[-w * 0.35, -w * 0.15, w * 0.35].map((wx, i) => (
        <g key={i} transform={`translate(${wx} ${-h * 0.2}) rotate(${wheel})`}>
          <circle r={h * 0.2} fill="#050505" />
          <line x1={-h * 0.13} y1={0} x2={h * 0.13} y2={0} stroke="#444" strokeWidth={3} />
        </g>
      ))}
      {lights ? <polygon points={`${w / 2},${-h * 0.5} ${w * 1.8},${-h * 1.1} ${w * 1.8},${h * 0.2}`} fill={lights} opacity={0.16} /> : null}
    </g>
  );
};

export const Boat: React.FC<{x: number; y: number; w: number; c: string; cab: string; t: number; ph?: number}> = ({x, y, w, c, cab, t, ph = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.4 + ph) * 4}) rotate(${Math.sin(t * 1.1 + ph) * 1.8})`}>
    <path d={`M ${-w / 2} ${-w * 0.08} L ${w / 2} ${-w * 0.12} L ${w * 0.4} ${w * 0.06} L ${-w * 0.42} ${w * 0.06} Z`} fill={c} />
    <rect x={-w * 0.05} y={-w * 0.3} width={w * 0.22} height={w * 0.2} fill={cab} />
    <line x1={w * 0.06} y1={-w * 0.3} x2={w * 0.06} y2={-w * 0.62} stroke={c} strokeWidth={4} />
    <line x1={w * 0.06} y1={-w * 0.5} x2={-w * 0.3} y2={-w * 0.12} stroke={c} strokeWidth={2} />
  </g>
);

export const Plane: React.FC<{x: number; y: number; w: number; c: string; dir?: number}> = ({x, y, w, c, dir = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
    <path d={`M ${-w / 2} ${-w * 0.05} Q ${-w * 0.5} ${-w * 0.12} ${-w * 0.38} ${-w * 0.12} L ${w * 0.4} ${-w * 0.12} Q ${w * 0.52} ${-w * 0.1} ${w * 0.5} ${-w * 0.04} L ${-w * 0.45} ${-w * 0.02} Z`} fill={c} />
    <polygon points={`${-w * 0.38},${-w * 0.11} ${-w * 0.47},${-w * 0.3} ${-w * 0.4},${-w * 0.3} ${-w * 0.28},${-w * 0.12}`} fill={c} />
    <polygon points={`${-w * 0.05},${-w * 0.06} ${-w * 0.2},${w * 0.05} ${-w * 0.12},${w * 0.05} ${w * 0.12},${-w * 0.06}`} fill={c} opacity={0.85} />
    {Array.from({length: 10}).map((_, i) => <rect key={i} x={-w * 0.25 + i * w * 0.06} y={-w * 0.095} width={w * 0.025} height={w * 0.02} fill="#2b3440" />)}
    <ellipse cx={-w * 0.02} cy={w * 0.0} rx={w * 0.05} ry={w * 0.02} fill="#3a3f46" />
  </g>
);

export const Lamp: React.FC<{x: number; y: number; h: number; c: string; on: number; glow: string}> = ({x, y, h, c, on, glow}) => (
  <g>
    <line x1={x} y1={y} x2={x} y2={y - h} stroke={c} strokeWidth={6} />
    <line x1={x} y1={y - h} x2={x + h * 0.18} y2={y - h} stroke={c} strokeWidth={6} />
    {on > 0 ? (
      <>
        <polygon points={`${x + h * 0.18},${y - h} ${x + h * 0.18 - h * 0.35},${y} ${x + h * 0.18 + h * 0.35},${y}`} fill={glow} opacity={0.14 * on} />
        <circle cx={x + h * 0.18} cy={y - h + 6} r={14} fill={glow} opacity={0.35 * on} />
        <circle cx={x + h * 0.18} cy={y - h + 6} r={6} fill="#fff6d8" opacity={on} />
      </>
    ) : null}
  </g>
);

// 噴煙：いくつもの丸がふくらみながら上がる
export const Plume: React.FC<{x: number; y: number; t: number; scale: number; c0: string; c1: string; grow?: number; seed?: number; lean?: number}> = ({x, y, t, scale, c0, c1, grow = 1, seed = 3, lean = 0.5}) => (
  <g>
    {Array.from({length: 26}).map((_, i) => {
      const k = i / 25;
      const age = clamp(grow * 0.3 + t * 0.12 - k * 0.5 + 0.5);
      if (age <= 0) return null;
      const hh = k * 620 * scale * (0.7 + 0.3 * grow);
      const r = (40 + k * 170) * scale * (0.6 + 0.4 * age) * (0.8 + 0.4 * rnd(seed + i));
      const xx = x + (rnd(seed + i * 3) - 0.5) * 80 * scale * k + hh * lean * k + Math.sin(t * 0.6 + i) * 6;
      return <circle key={i} cx={xx} cy={y - hh - Math.sin(t * 0.4 + i) * 6} r={r} fill={i % 3 ? c0 : c1} opacity={0.92} />;
    })}
  </g>
);

export const Ground: React.FC<{y: number; c: string}> = ({y, c}) => <rect x={-200} y={y} width={2320} height={1300 - y} fill={c} />;

// 電柱（がいし付き）
export const Pole: React.FC<{x: number; y: number; h: number; c: string; spark?: number}> = ({x, y, h, c, spark = 0}) => (
  <g>
    <line x1={x} y1={y} x2={x} y2={y - h} stroke={c} strokeWidth={10} />
    <line x1={x - 50} y1={y - h * 0.9} x2={x + 50} y2={y - h * 0.9} stroke={c} strokeWidth={8} />
    {[-40, 0, 40].map((d, i) => <rect key={i} x={x + d - 5} y={y - h * 0.9 - 16} width={10} height={14} rx={3} fill="#8e9aa6" />)}
    {spark > 0 ? (
      <g opacity={spark}>
        <circle cx={x + 40} cy={y - h * 0.9 - 16} r={34} fill="#bfe4ff" opacity={0.35} />
        <polyline points={`${x + 40},${y - h * 0.9 - 16} ${x + 58},${y - h * 0.9 - 34} ${x + 50},${y - h * 0.9 - 40} ${x + 72},${y - h * 0.9 - 62}`} fill="none" stroke="#ffffff" strokeWidth={3} />
        <polyline points={`${x + 40},${y - h * 0.9 - 16} ${x + 22},${y - h * 0.9 - 30} ${x + 28},${y - h * 0.9 - 44}`} fill="none" stroke="#d6f0ff" strokeWidth={2} />
      </g>
    ) : null}
  </g>
);
