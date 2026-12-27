// 恋と欲の化学 rikutsu-019 の部品（2026-12-14 社長「今回の動画今までの最高傑作にしたい」）。
// ①映画のような質感：シネスコの黒帯・フィルムの粒・周辺減光・色の階調（影は青緑、光は琥珀）・横に伸びるレンズの光
// ②社長の思想を語るキャラクター「所長」（自作の SVG。白衣・丸眼鏡・白髪まじり。まばたき・呼吸・声の大きさで口が動く）
// ③物質の化学構造式（セロトニン・ドーパミン）を線で描いていく
// ④019 で初めて使う強調テロップの出し方 Telop19（etch/flare/rack/bond/shutter/cine。過去の動画の型は使わない）
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SERIF, SANS, SERIFB, cl, ramp, rng, out3, Enter, Exit} from '../rikutsu10/Kit10';

export const AMBER = '#ffb35c', TEAL = '#5fd0d6', KEY19 = '#ff5a2a', KEY19B = '#ffa040', SILVER = '#d8dde8';
export const win = (t: number, a: number, b: number, d = 0.4) => Math.min(ramp(t, a, a + d), 1 - ramp(t, b - d, b));
export const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * cl(x));

/** 019 用の Shot：SAFE の縮小をかけず、画面いっぱいに描く（映画の画づくり） */
export const Shot19: React.FC<{t: number; w: readonly [number, number]; enter?: Enter; exit?: Exit; cam?: [number, number, number?, number?, number?, number?]; children: React.ReactNode}> = ({t, w, enter = 'fade', exit = 'fade', cam = [1, 1.04], children}) => {
  const [a, b] = w;
  if (t < a || t > b) return null;
  const d = 0.55;
  const pi = ramp(t, a, a + d), eo = ramp(t, b - d, b);
  const q = cl((t - a) / Math.max(0.1, b - a));
  const [z0, z1, x0 = 0, x1 = 0, y0 = 0, y1 = 0] = cam;
  const tr: string[] = [], fl: string[] = [];
  let op = 1, clip: string | undefined;
  const ni = 1 - pi;
  switch (enter) {
    case 'fade': op *= pi; break;
    case 'whipL': tr.push(`translateX(${ni * 1500}px)`); fl.push(`blur(${ni * 26}px)`); op *= cl(pi * 2.5); break;
    case 'whipR': tr.push(`translateX(${-ni * 1500}px)`); fl.push(`blur(${ni * 26}px)`); op *= cl(pi * 2.5); break;
    case 'zoom': tr.push(`scale(${0.55 + 0.45 * pi})`); op *= pi; break;
    case 'punch': tr.push(`scale(${1 + 0.6 * ni})`); fl.push(`blur(${ni * 14}px)`); op *= pi; break;
    case 'drop': tr.push(`translateY(${-ni * 900}px)`); op *= cl(pi * 2); break;
    case 'rise': tr.push(`translateY(${ni * 900}px)`); op *= cl(pi * 2); break;
    case 'iris': clip = `circle(${pi * 120}% at 50% 48%)`; break;
    case 'flip': tr.push(`perspective(1800px) rotateY(${ni * 85}deg)`); op *= pi; break;
    case 'blur': fl.push(`blur(${ni * 24}px)`); op *= pi; break;
  }
  switch (exit) {
    case 'fade': op *= 1 - eo; break;
    case 'whipL': tr.push(`translateX(${-eo * 1500}px)`); fl.push(`blur(${eo * 26}px)`); op *= cl((1 - eo) * 2.5); break;
    case 'whipR': tr.push(`translateX(${eo * 1500}px)`); fl.push(`blur(${eo * 26}px)`); op *= cl((1 - eo) * 2.5); break;
    case 'zoomOut': tr.push(`scale(${1 + eo * 0.7})`); op *= 1 - eo; break;
    case 'drop': tr.push(`translateY(${eo * 900}px)`); op *= cl((1 - eo) * 2); break;
    case 'blur': fl.push(`blur(${eo * 24}px)`); op *= 1 - eo; break;
    case 'shrink': tr.push(`scale(${1 - eo * 0.5})`); op *= 1 - eo; break;
    case 'iris': if (eo > 0) clip = `circle(${(1 - eo) * 120}% at 50% 48%)`; break;
    case 'punch': tr.push(`scale(${1 + eo * 0.9})`); fl.push(`blur(${eo * 16}px)`); op *= 1 - eo; break;
    case 'flip': tr.push(`perspective(1800px) rotateY(${-eo * 85}deg)`); op *= 1 - eo; break;
    case 'zoom': tr.push(`scale(${1 - eo * 0.45})`); op *= 1 - eo; break;
  }
  const z = z0 + (z1 - z0) * q, x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q;
  return (
    <AbsoluteFill style={{opacity: op, transform: tr.join(' ') || undefined, filter: fl.join(' ') || undefined, clipPath: clip}}>
      <AbsoluteFill style={{transform: `translate(${x}px,${y}px) scale(${z})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};


// ---------- 映画の質感 ----------
/** シネスコの黒帯（k=0 で消える、1 で 2.39:1） */
export const Letterbox: React.FC<{k: number}> = ({k}) => {
  const h = 138 * ease(k);
  if (h < 0.5) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#000'}} />
    </>
  );
};
/** フィルムの粒・周辺減光・色の階調 */
export const FilmLook: React.FC<{f: number; warm: number; grain?: number; vig?: number}> = ({f, warm, grain = 0.07, vig = 0.62}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(20,60,70,${0.18 - 0.1 * warm}) 0%, rgba(0,0,0,0) 45%, rgba(255,150,60,${0.05 + 0.12 * warm}) 100%)`, mixBlendMode: 'soft-light'}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,${vig}) 100%)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: grain, mixBlendMode: 'overlay'}}>
      <filter id={`grain${f % 6}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={1920} height={1080} filter={`url(#grain${f % 6})`} />
    </svg>
  </AbsoluteFill>
);
/** 横に伸びるレンズの光（場面の変わり目） */
export const Flare: React.FC<{t: number; at: number; y?: number; col?: string}> = ({t, at, y = 540, col = TEAL}) => {
  const p = cl((t - at + 0.35) / 0.9);
  if (p <= 0 || p >= 1) return null;
  const o = Math.sin(Math.PI * p);
  return (
    <div style={{position: 'absolute', left: -400 + 2700 * p - 900, top: y - 3, width: 1800, height: 6, opacity: o * 0.9,
      background: `linear-gradient(90deg, rgba(0,0,0,0), ${col}, #fff, ${col}, rgba(0,0,0,0))`, filter: 'blur(2px)', boxShadow: `0 0 60px 20px ${col}55`}} />
  );
};
/** 場所と時刻の字幕（映画の冒頭の「金曜 21:00」のような） */
export const Super: React.FC<{t: number; a: number; b: number; rows: string[]; x?: number; y?: number}> = ({t, a, b, rows, x = 210, y = 760}) => {
  const o = win(t, a, b, 0.5);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {rows.map((r, i) => {
        const n = Math.floor(cl((t - a - i * 0.45) / 0.9) * r.length);
        return <div key={i} style={{fontFamily: i ? SANS : SERIFB, fontSize: i ? 34 : 46, color: i ? 'rgba(243,236,224,0.8)' : C.ink, letterSpacing: i ? 6 : 8, whiteSpace: 'nowrap', lineHeight: 1.6}}>{r.slice(0, n)}<span style={{opacity: n < r.length ? 1 : 0}}>▍</span></div>;
      })}
      <div style={{width: 120 * out3((t - a) / 0.8), height: 2, background: AMBER, marginTop: 10, boxShadow: `0 0 12px ${AMBER}`}} />
    </div>
  );
};
/** 被写界深度のぼけ（光の玉） */
export const Bokeh: React.FC<{t: number; seed: number; n?: number; col?: string[]; o?: number; y0?: number; y1?: number}> = ({t, seed, n = 26, col = [AMBER, '#ffd9a0', TEAL], o = 1, y0 = 80, y1 = 760}) => {
  const b = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({x: r() * 1920, y: y0 + r() * (y1 - y0), s: 20 + r() * 70, c: col[Math.floor(r() * col.length)], ph: r() * 6, v: 4 + r() * 10}));
  }, [seed, n]);
  if (o <= 0) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
      {b.map((p, i) => <circle key={i} cx={(p.x + t * p.v) % 2000 - 40} cy={p.y + Math.sin(t * 0.5 + p.ph) * 8} r={p.s} fill={p.c} opacity={0.08 + 0.07 * Math.sin(t * 0.7 + p.ph)} style={{filter: 'blur(10px)'}} />)}
    </svg>
  );
};

// ---------- キャラクター「所長」 ----------
/** amp: 0〜1（声の大きさ）、gesture: 0〜1（右手を上げる）、look: -1〜1（顔の向き） */
export const Director: React.FC<{t: number; x: number; y: number; s?: number; amp: number; gesture?: number; look?: number; o?: number; serious?: number}> = ({t, x, y, s = 1, amp, gesture = 0, look = 0, o = 1, serious = 0}) => {
  if (o <= 0) return null;
  const breath = Math.sin(t * 1.5) * 3;
  const blinkPh = (t + 0.7) % 3.7;
  const blink = blinkPh < 0.09 ? 1 - blinkPh / 0.09 * 0 : 0;
  const lid = blinkPh < 0.14 ? Math.sin((blinkPh / 0.14) * Math.PI) : 0;
  const nod = Math.sin(t * 0.8) * 1.6 + amp * 2.2 + look * 3;
  const mouthH = 3 + amp * 15;
  const brow = serious * 4 + Math.sin(t * 0.6) * 0.8 - amp * 1.5;
  void blink;
  const skin = '#e8c3a2', skinSh = '#c99b7a', hair = '#cfd2d8', hairSh = '#9aa0ab', coat = '#f2f1ec', coatSh = '#c9ccd4', shirt = '#2a2f45';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <radialGradient id="dirRim" cx="0.75" cy="0.3" r="0.9"><stop offset="0" stopColor={AMBER} stopOpacity={0.35} /><stop offset="1" stopColor={AMBER} stopOpacity={0} /></radialGradient>
      </defs>
      {/* 胴（白衣） */}
      <g transform={`translate(0,${breath * 0.6})`}>
        <path d="M-210,420 Q-215,170 -120,128 L-46,108 L46,108 L120,128 Q215,170 210,420 Z" fill={coat} />
        <path d="M-210,420 Q-215,170 -120,128 L-90,120 Q-150,220 -150,420 Z" fill={coatSh} opacity={0.7} />
        <path d="M-46,108 L0,190 L46,108 L30,104 L0,150 L-30,104 Z" fill={shirt} />
        <path d="M-46,108 L-8,240 L-70,420 M46,108 L8,240 L70,420" stroke={coatSh} strokeWidth={5} fill="none" />
        <path d="M-60,108 L-20,230 L-34,236 L-84,118 Z M60,108 L20,230 L34,236 L84,118 Z" fill="#e3e2dc" />
        {/* 胸ポケットのペン */}
        <rect x={86} y={210} width={56} height={6} rx={3} fill={coatSh} />
        <rect x={110} y={182} width={7} height={34} rx={3} fill={KEY19} />
        {/* 左腕（下ろしている） */}
        <path d="M-150,170 Q-196,300 -170,420 L-118,420 Q-130,300 -104,200 Z" fill={coat} />
        {/* 右腕（説明するときに上がる） */}
        <g transform={`rotate(${-gesture * 38 + Math.sin(t * 2.2) * gesture * 3},140,170)`}>
          <path d="M150,170 Q196,280 170,360 L124,350 Q140,270 104,200 Z" fill={coat} />
          <g transform={`translate(${150 - gesture * 12},${360 - gesture * 4})`}>
            <ellipse cx={0} cy={6} rx={26} ry={30} fill={skin} />
            <path d="M-8,-18 L-6,-50 Q0,-58 6,-50 L8,-18 Z" fill={skin} opacity={gesture} />
          </g>
        </g>
      </g>
      {/* 首と頭 */}
      <g transform={`translate(0,${breath}) rotate(${nod},0,90)`}>
        <rect x={-28} y={60} width={56} height={60} rx={16} fill={skinSh} />
        <ellipse cx={0} cy={-8} rx={92} ry={110} fill={skin} />
        <ellipse cx={0} cy={-8} rx={92} ry={110} fill="url(#dirRim)" />
        <ellipse cx={-88} cy={0} rx={14} ry={24} fill={skinSh} />
        <ellipse cx={88} cy={0} rx={14} ry={24} fill={skinSh} />
        {/* 髪（白髪まじり・横分け） */}
        <path d="M-96,-30 Q-104,-120 -20,-128 Q70,-136 98,-64 Q100,-30 92,-20 Q84,-80 30,-92 Q-20,-70 -70,-86 Q-90,-60 -86,-20 Z" fill={hair} />
        <path d="M-20,-128 Q40,-130 80,-96 Q40,-104 0,-96 Z" fill={hairSh} opacity={0.6} />
        {/* 眉 */}
        <path d={`M-62,${-48 + brow} Q-38,${-60 + brow * 0.5} -14,${-50 + brow}`} stroke="#8d8f97" strokeWidth={9} strokeLinecap="round" fill="none" />
        <path d={`M14,${-50 + brow} Q38,${-60 + brow * 0.5} 62,${-48 + brow}`} stroke="#8d8f97" strokeWidth={9} strokeLinecap="round" fill="none" />
        {/* 目（まばたき） */}
        {[-38, 38].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex + look * 4} cy={-18} rx={9} ry={10 * (1 - lid)} fill="#20232e" />
            <circle cx={ex + look * 4 + 3} cy={-21} r={2.5 * (1 - lid)} fill="#fff" />
          </g>
        ))}
        {/* 丸眼鏡 */}
        <g stroke="#3a3f52" strokeWidth={5} fill="rgba(255,255,255,0.06)">
          <circle cx={-38} cy={-18} r={30} />
          <circle cx={38} cy={-18} r={30} />
        </g>
        <path d="M-8,-20 Q0,-26 8,-20" stroke="#3a3f52" strokeWidth={5} fill="none" />
        <path d="M-58,-34 L-46,-40" stroke="#fff" strokeWidth={3} opacity={0.5} />
        {/* 鼻 */}
        <path d="M0,-6 Q10,26 -6,30" stroke={skinSh} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* ひげ（短い口ひげとあごひげ） */}
        <path d="M-42,46 Q0,32 42,46 Q30,56 0,50 Q-30,56 -42,46 Z" fill={hair} />
        <path d="M-60,60 Q-50,104 0,108 Q50,104 60,60 Q40,92 0,94 Q-40,92 -60,60 Z" fill={hair} opacity={0.75} />
        {/* 口（声の大きさで開く） */}
        <ellipse cx={0} cy={62} rx={18 + amp * 4} ry={mouthH / 2} fill="#5a2a2a" />
        <ellipse cx={0} cy={62 - mouthH / 2 + 2} rx={12} ry={Math.min(3, mouthH / 4)} fill="#f5efe6" opacity={amp > 0.2 ? 0.9 : 0} />
      </g>
    </g>
  );
};

// ---------- 化学構造式 ----------
type Seg = [number, number, number, number, boolean?]; // x1,y1,x2,y2,二重結合
type Lab = [string, number, number];
const hexV = (cx: number, cy: number, b: number) => Array.from({length: 6}, (_, i) => [cx + b * Math.cos(((-90 + 60 * i) * Math.PI) / 180), cy + b * Math.sin(((-90 + 60 * i) * Math.PI) / 180)] as const);
const toward = (x1: number, y1: number, x2: number, y2: number, cx: number, cy: number, k = 0.18): Seg => {
  // 環の内側に少し寄せた二重結合の線
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = cx - mx, dy = cy - my, d = Math.hypot(dx, dy) || 1, off = 12;
  const sx = (x2 - x1) * k, sy = (y2 - y1) * k;
  return [x1 + sx + (dx / d) * off, y1 + sy + (dy / d) * off, x2 - sx + (dx / d) * off, y2 - sy + (dy / d) * off];
};
export const MOLS: Record<'serotonin' | 'dopamine', {segs: Seg[]; labs: Lab[]}> = (() => {
  const b = 62;
  // セロトニン：インドール（ベンゼン環＋5員環）、5位に OH、3位にエチルアミン
  const v = hexV(0, 0, b);
  const pc = [0.866 * b + 0.688 * b, 0] as const, R = 0.851 * b;
  const pv = (deg: number) => [pc[0] + R * Math.cos((deg * Math.PI) / 180), pc[1] + R * Math.sin((deg * Math.PI) / 180)] as const;
  const c3 = pv(-72), c2 = pv(0), n1 = pv(72);
  const s: Seg[] = [];
  for (let i = 0; i < 6; i++) s.push([v[i][0], v[i][1], v[(i + 1) % 6][0], v[(i + 1) % 6][1]]);
  s.push(toward(v[5][0], v[5][1], v[0][0], v[0][1], 0, 0), toward(v[3][0], v[3][1], v[4][0], v[4][1], 0, 0), toward(v[1][0], v[1][1], v[2][0], v[2][1], 0, 0));
  s.push([v[1][0], v[1][1], c3[0], c3[1]], [c3[0], c3[1], c2[0], c2[1]], [c2[0], c2[1], n1[0] + 10, n1[1] - 14], [n1[0] - 10, n1[1] - 8, v[2][0], v[2][1]]);
  s.push(toward(c3[0], c3[1], c2[0], c2[1], pc[0], pc[1]));
  const ch1 = [c3[0] + 10, c3[1] - b] as const, ch2 = [ch1[0] + b * 0.866, ch1[1] - b * 0.5] as const, nn = [ch2[0] + b * 0.866, ch2[1] + b * 0.5] as const;
  s.push([c3[0], c3[1], ch1[0], ch1[1]], [ch1[0], ch1[1], ch2[0], ch2[1]], [ch2[0], ch2[1], nn[0] - 14, nn[1] - 8]);
  const oh = [v[5][0] - b * 0.866, v[5][1] - b * 0.5] as const;
  s.push([v[5][0], v[5][1], oh[0] + 18, oh[1] + 8]);
  const sero = {segs: s.map(([a, c, d, e, f]) => [a - 60, c + 20, d - 60, e + 20, f] as Seg), labs: [['HO', oh[0] - 60 - 8, oh[1] + 20], ['NH₂', nn[0] - 60 + 22, nn[1] + 20], ['N', n1[0] - 60, n1[1] + 20 + 4], ['H', n1[0] - 60, n1[1] + 20 + 44]] as Lab[]};
  // ドーパミン：ベンゼン環、3位と4位に OH、エチルアミン
  const w = hexV(0, 0, b);
  const d: Seg[] = [];
  for (let i = 0; i < 6; i++) d.push([w[i][0], w[i][1], w[(i + 1) % 6][0], w[(i + 1) % 6][1]]);
  d.push(toward(w[0][0], w[0][1], w[1][0], w[1][1], 0, 0), toward(w[2][0], w[2][1], w[3][0], w[3][1], 0, 0), toward(w[4][0], w[4][1], w[5][0], w[5][1], 0, 0));
  const a1 = [w[2][0] + b * 0.866, w[2][1] - b * 0.5 + b] as const;
  const k1 = [w[2][0] + b * 0.866, w[2][1] + b * 0.5] as const, k2 = [k1[0] + b * 0.866, k1[1] - b * 0.5] as const, kn = [k2[0] + b * 0.866, k2[1] + b * 0.5] as const;
  void a1;
  d.push([w[2][0], w[2][1], k1[0], k1[1]], [k1[0], k1[1], k2[0], k2[1]], [k2[0], k2[1], kn[0] - 14, kn[1] - 8]);
  const o1 = [w[5][0] - b * 0.866, w[5][1] - b * 0.5] as const, o2 = [w[4][0] - b * 0.866, w[4][1] + b * 0.5] as const;
  d.push([w[5][0], w[5][1], o1[0] + 18, o1[1] + 8], [w[4][0], w[4][1], o2[0] + 18, o2[1] - 8]);
  const dopa = {segs: d.map(([a, c, e, g, f]) => [a - 40, c, e - 40, g, f] as Seg), labs: [['HO', o1[0] - 40 - 8, o1[1]], ['HO', o2[0] - 40 - 8, o2[1]], ['NH₂', kn[0] - 40 + 22, kn[1]]] as Lab[]};
  return {serotonin: sero, dopamine: dopa};
})();
/** 構造式を線で描いていく。p: 0〜1 */
export const Molecule: React.FC<{kind: 'serotonin' | 'dopamine'; x: number; y: number; s?: number; p: number; col?: string; name: string; sub?: string; o?: number; t: number}> = ({kind, x, y, s = 1, p, col = TEAL, name, sub, o = 1, t}) => {
  if (o <= 0 || p <= 0) return null;
  const m = MOLS[kind];
  const n = m.segs.length;
  return (
    <g transform={`translate(${x},${y + Math.sin(t * 0.9) * 4}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={0} r={190} fill={col} opacity={0.06 * cl(p * 2)} style={{filter: 'blur(30px)'}} />
      {m.segs.map(([x1, y1, x2, y2], i) => {
        const q = cl(p * (n + 3) - i);
        if (q <= 0) return null;
        return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * q} y2={y1 + (y2 - y1) * q} stroke={col} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 6px ${col})`}} />;
      })}
      {m.labs.map(([l, lx, ly], i) => (
        <text key={i} x={lx} y={ly + 12} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={34} fill="#f3ece0" opacity={cl(p * 3 - 1.6 - i * 0.2)}>{l}</text>
      ))}
      <text x={0} y={210} textAnchor="middle" fontFamily="RSerif, serif" fontSize={54} fill={col} letterSpacing={6} opacity={cl(p * 2.5 - 1.2)}>{name}</text>
      {sub && <text x={0} y={262} textAnchor="middle" fontFamily="RSans, sans-serif" fontSize={28} fill="rgba(243,236,224,0.75)" letterSpacing={4} opacity={cl(p * 2.5 - 1.5)}>{sub}</text>}
    </g>
  );
};

// ---------- 019 の強調テロップ（過去の動画で使っていない出し方） ----------
export type FX19 = 'etch' | 'flare' | 'rack' | 'bond' | 'shutter' | 'cine';
export type Row19 = [string, boolean][];
export type T19 = {a: number; b: number; rows: Row19[]; fx: FX19; size?: number; text?: string};
export const t19win = (x: T19) => ({a: x.a, b: x.b, text: x.text ?? x.rows.flat().map((p) => p[0]).join('')});
const keyStyle: React.CSSProperties = {background: `linear-gradient(180deg, ${KEY19B} 0%, ${KEY19} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'};
export const Telop19: React.FC<{t: number; x: T19}> = ({t, x}) => {
  const {a, b, rows, fx, size = 104} = x;
  if (t < a - 0.05 || t > b + 0.05) return null;
  const pin = cl((t - a) / 0.55), pout = cl((t - (b - 0.4)) / 0.4);
  const all = rows.flat();
  const total = all.reduce((s, p) => s + p[0].length, 0);
  let k = 0;
  const line = (row: Row19, ri: number) => (
    <div key={ri} style={{whiteSpace: 'nowrap', lineHeight: 1.25}}>
      {row.map(([s, key], pi) => (
        <span key={pi}>
          {[...s].map((ch, ci) => {
            const idx = k++;
            const r = idx / Math.max(1, total - 1);
            let st: React.CSSProperties = {display: 'inline-block'};
            if (fx === 'etch') {
              const q = cl((t - a) / 0.75 * 1.4 - r);
              st = {...st, opacity: q, filter: `blur(${(1 - q) * 6}px)`, textShadow: q < 1 ? `0 0 ${24 * (1 - q)}px #fff` : undefined};
            } else if (fx === 'flare') {
              const q = cl((t - a - r * 0.25) / 0.45);
              st = {...st, opacity: q, transform: `scaleX(${1.6 - 0.6 * out3(q)})`, letterSpacing: `${(1 - q) * 0.4}em`};
            } else if (fx === 'rack') {
              const q = out3(pin);
              st = {...st, filter: `blur(${(1 - q) * 18}px)`, opacity: cl(q * 1.4), transform: `scale(${1.25 - 0.25 * q})`};
            } else if (fx === 'bond') {
              const q = cl((t - a) / 0.7 - (ci % 2 ? 0.12 : 0) - ri * 0.1);
              st = {...st, opacity: q, transform: `translateY(${(ci % 2 ? 1 : -1) * (1 - out3(q)) * 50}px)`};
            } else if (fx === 'shutter') {
              const q = cl((t - a) / 0.3);
              st = {...st, clipPath: `inset(${(1 - q) * 50}% 0 ${(1 - q) * 50}% 0)`};
            } else if (fx === 'cine') {
              const q = cl((t - a - r * 0.4) / 0.6);
              st = {...st, opacity: q, transform: `translateY(${(1 - out3(q)) * 26}px)`};
            }
            return <span key={ci} style={{...st, ...(key ? keyStyle : {color: '#fff'})}}>{ch}</span>;
          })}
        </span>
      ))}
    </div>
  );
  const flareX = fx === 'flare' ? -200 + 2300 * cl((t - a) / 0.9) : -9999;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - pout, transform: `scale(${1 + pout * 0.05})`}}>
      <div style={{position: 'relative', textAlign: 'center', fontFamily: SANS, fontSize: size, letterSpacing: 6, filter: 'drop-shadow(0 6px 22px rgba(0,0,0,0.75))'}}>
        {rows.map(line)}
        {fx === 'cine' && <div style={{margin: '18px auto 0', height: 3, width: `${out3(pin) * 70}%`, background: `linear-gradient(90deg, rgba(0,0,0,0), ${KEY19B}, rgba(0,0,0,0))`}} />}
      </div>
      {fx === 'flare' && <div style={{position: 'absolute', left: flareX - 700, top: 537, width: 1400, height: 6, opacity: Math.sin(Math.PI * cl((t - a) / 0.9)), background: `linear-gradient(90deg, rgba(0,0,0,0), ${AMBER}, #fff, ${AMBER}, rgba(0,0,0,0))`, boxShadow: `0 0 50px 14px ${AMBER}66`}} />}
      {fx === 'shutter' && pin < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: 540 - 2, height: 4, background: '#fff', opacity: 1 - pin, boxShadow: '0 0 30px #fff'}} />}
    </AbsoluteFill>
  );
};
export {SERIF};

// ---------- 案内役の棒人間（2026-12-14 社長「キャラは棒人間で構いません。色はフラスコの中の液体のような色に」） ----------
// 線は深紅→赤→琥珀→金のグラデーションで、ゆっくり渦を巻くように色が流れる。頭はガラスのフラスコのように、
// 中で赤と金の液体が渦を巻き、泡がのぼる。顔は描かない（チャンネルの人影と同じ）。話すときは頭の光が声に合わせて脈打つ。
export const LIQ = ['#5e0a18', '#c4162e', '#ff3b55', '#ff8a1e', '#ffd36a'] as const;
export const FlaskyStick: React.FC<{t: number; x: number; y: number; s?: number; amp?: number; gesture?: number; wave?: number; o?: number; id?: string; walk?: number; dir?: 1 | -1}> = ({t, x, y, s = 1, amp = 0, gesture = 0, wave = 0, o = 1, id = 'fk', walk = 0, dir = 1}) => {
  if (o <= 0) return null;
  const breath = Math.sin(t * 1.6) * 3;
  const bob = Math.sin(t * 1.6) * 2 + amp * 5 + Math.abs(Math.cos(t * 4.2)) * 6 * walk;
  const sw = Math.sin(t * 4.2) * walk;
  const rot = (t * 40) % 360;
  const nod = Math.sin(t * 0.9) * 3 + amp * 3;
  const armR = -20 - gesture * 105 + Math.sin(t * 3) * 8 * wave;
  const armL = 25 + Math.sin(t * 1.3) * 3;
  const glow = 0.55 + 0.45 * amp;
  const lw = 20;
  const bubbles = Array.from({length: 7}, (_, i) => {
    const q = (t * (0.35 + i * 0.05) + i * 0.37) % 1;
    return {x: -30 + ((i * 23) % 60), y: 40 - q * 90, r: 3 + (i % 3) * 2, o: Math.sin(Math.PI * q)};
  });
  const limb = (d: string, k: string) => (
    <g key={k}>
      <path d={d} stroke={`url(#${id}g)`} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke="rgba(255,240,210,0.35)" strokeWidth={lw * 0.28} strokeLinecap="round" fill="none" transform="translate(-4,-3)" />
    </g>
  );
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <defs>
        <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1={-120} y1={-300} x2={120} y2={40} gradientTransform={`rotate(${rot * 0.25},0,-130)`}>
          <stop offset="0" stopColor={LIQ[1]} />
          <stop offset="0.35" stopColor={LIQ[2]} />
          <stop offset="0.6" stopColor={LIQ[3]} />
          <stop offset="1" stopColor={LIQ[4]} />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0.62" cy="0.62" r="0.7">
          <stop offset="0" stopColor="#fff1b8" stopOpacity={1} />
          <stop offset="0.25" stopColor={LIQ[4]} stopOpacity={1} />
          <stop offset="0.6" stopColor={LIQ[3]} stopOpacity={0.95} />
          <stop offset="1" stopColor={LIQ[1]} stopOpacity={1} />
        </radialGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={LIQ[0]} />
          <stop offset="0.5" stopColor={LIQ[1]} />
          <stop offset="1" stopColor={LIQ[2]} />
        </linearGradient>
        <clipPath id={`${id}c`}><circle cx={0} cy={0} r={52} /></clipPath>
        <filter id={`${id}f`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* 足もとの光 */}
      <ellipse cx={0} cy={6} rx={110} ry={16} fill={LIQ[3]} opacity={0.35 * glow} style={{filter: 'blur(12px)'}} />
      <g filter={`url(#${id}f)`}>
        {/* 脚 */}
        {limb(`M0,-110 L${-34 + sw * 24},0`, 'l1')}
        {limb(`M0,-110 L${34 - sw * 24},0`, 'l2')}
        {/* 胴 */}
        <g transform={`translate(0,${breath * 0.4})`}>
          {limb('M0,-110 L0,-235', 'b')}
          {/* 腕 */}
          <g transform={`rotate(${armL},0,-215)`}>{limb('M0,-215 L-8,-130', 'al')}</g>
          <g transform={`rotate(${armR},0,-215)`}>{limb('M0,-215 L8,-130', 'ar')}</g>
          {/* 頭：ガラスの球の中で液体が渦を巻く */}
          <g transform={`translate(0,${-300 + breath * 0.3}) rotate(${nod})`}>
            <circle cx={0} cy={0} r={58} fill={LIQ[3]} opacity={0.25 * glow} style={{filter: 'blur(18px)'}} />
            <g clipPath={`url(#${id}c)`}>
              <circle cx={0} cy={0} r={52} fill={`url(#${id}h)`} />
              <g transform={`rotate(${Math.sin(t * 0.7) * 25},0,0)`}>
                {/* 左は深紅の液体、右は金の液体が渦を巻いて混ざる（フラスコの液体の色） */}
                <path d={`M-60,-60 L-6,-60 C${18 + Math.sin(t * 1.3) * 8},-30 -30,-6 ${4 + Math.sin(t * 1.1) * 6},16 C30,34 ${-8 + Math.sin(t) * 6},50 10,64 L-60,64 Z`} fill={`url(#${id}r)`} opacity={0.92} />
                <path d={`M-60,-18 C-36,-30 -24,4 -2,-6 C18,-16 ${26 + Math.sin(t * 1.7) * 6},10 60,0`} stroke="#ffc35a" strokeWidth={6} fill="none" opacity={0.55} />
                <path d={`M-50,30 C-30,18 -12,44 8,34 C26,24 40,44 60,36`} stroke={LIQ[2]} strokeWidth={8} fill="none" opacity={0.5} />
              </g>
              <ellipse cx={-6} cy={-46} rx={60} ry={14} fill="rgba(10,6,20,0.35)" />
              {bubbles.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="rgba(255,236,190,0.9)" strokeWidth={1.6} opacity={b.o} />)}
            </g>
            <circle cx={0} cy={0} r={52} fill="none" stroke="rgba(255,245,230,0.55)" strokeWidth={3} />
            <path d="M-34,-30 Q-26,-42 -10,-46" stroke="rgba(255,255,255,0.75)" strokeWidth={5} strokeLinecap="round" fill="none" />
            <circle cx={0} cy={0} r={52} fill={LIQ[4]} opacity={0.18 * amp} />
          </g>
        </g>
      </g>
    </g>
  );
};

// ---------- 案内役（2026-12-14 社長「このキャラの形のイメージで色を変えてほしい」：大きな球の頭＋小さな体の2頭身） ----------
// 形は「大きな頭と小さな体」という一般的な2頭身の比率だけを取り入れたオリジナル。頭はガラスの球で、中でフラスコの液体（深紅と金）が
// 渦を巻き、泡がのぼる。体は液体のグラデーションの丸いカプセル。顔は描かない。話すときは頭の光が声に合わせて脈打つ。
// 足もとが y。高さは約 340*s。
export const Flasky: React.FC<{t: number; x: number; y: number; s?: number; amp?: number; gesture?: number; wave?: number; o?: number; id?: string; walk?: number; dir?: 1 | -1}> = ({t, x, y, s = 1, amp = 0, gesture = 0, wave = 0, o = 1, id = 'fk', walk = 0, dir = 1}) => {
  if (o <= 0) return null;
  const breath = Math.sin(t * 1.6);
  const bob = Math.sin(t * 1.6) * 2 + amp * 6 + Math.abs(Math.cos(t * 4.2)) * 8 * walk;
  const sw = Math.sin(t * 4.2) * walk;
  const tilt = Math.sin(t * 0.9) * 4 + amp * 3 + sw * 3;
  const armR = 30 - gesture * 120 + Math.sin(t * 3) * 10 * wave;
  const armL = -30 + Math.sin(t * 1.3) * 4;
  const glow = 0.55 + 0.45 * amp;
  const R = 112;
  const bubbles = Array.from({length: 10}, (_, i) => {
    const q = (t * (0.28 + i * 0.04) + i * 0.29) % 1;
    return {x: -70 + ((i * 37) % 140), y: 80 - q * 170, r: 4 + (i % 3) * 3, o: Math.sin(Math.PI * q)};
  });
  const sw1 = Math.sin(t * 0.8), sw2 = Math.cos(t * 0.6);
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * dir},${s})`} opacity={o}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={LIQ[2]} />
          <stop offset="0.55" stopColor={LIQ[1]} />
          <stop offset="1" stopColor={LIQ[0]} />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={LIQ[1]} />
          <stop offset="1" stopColor={LIQ[0]} />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0.6" cy="0.65" r="0.75">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.22" stopColor={LIQ[4]} />
          <stop offset="0.55" stopColor={LIQ[3]} />
          <stop offset="1" stopColor={LIQ[1]} />
        </radialGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={LIQ[0]} />
          <stop offset="0.5" stopColor={LIQ[1]} />
          <stop offset="1" stopColor={LIQ[2]} />
        </linearGradient>
        <clipPath id={`${id}c`}><circle cx={0} cy={0} r={R} /></clipPath>
        <filter id={`${id}f`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <ellipse cx={0} cy={4} rx={90} ry={14} fill={LIQ[3]} opacity={0.4 * glow} style={{filter: 'blur(10px)'}} />
      {/* 脚：短い丸い足 */}
      <rect x={-34 + sw * 10} y={-46} width={26} height={46} rx={13} fill={`url(#${id}l)`} />
      <rect x={8 - sw * 10} y={-46} width={26} height={46} rx={13} fill={`url(#${id}l)`} />
      {/* 体：丸いカプセル */}
      <g transform={`translate(0,${breath * 1.5})`}>
        <g transform={`rotate(${armL},-44,-118)`}><rect x={-58} y={-122} width={24} height={64} rx={12} fill={`url(#${id}l)`} /></g>
        <g transform={`rotate(${armR},44,-118)`}><rect x={34} y={-122} width={24} height={64} rx={12} fill={`url(#${id}l)`} /></g>
        <rect x={-50} y={-138} width={100} height={102} rx={46} fill={`url(#${id}b)`} />
        <path d="M-30,-120 Q-36,-90 -28,-62" stroke="rgba(255,235,200,0.45)" strokeWidth={6} strokeLinecap="round" fill="none" />
        <rect x={-50} y={-138} width={100} height={102} rx={46} fill="none" stroke="rgba(255,220,180,0.25)" strokeWidth={2} />
      </g>
      {/* 頭：大きなガラスの球の中で、深紅と金の液体が渦を巻く */}
      <g transform={`translate(0,${-138 - R + 14 + breath * 2}) rotate(${tilt})`} filter={`url(#${id}f)`}>
        <circle cx={0} cy={0} r={R + 14} fill={LIQ[3]} opacity={0.22 * glow} style={{filter: 'blur(22px)'}} />
        <g clipPath={`url(#${id}c)`}>
          <circle cx={0} cy={0} r={R} fill={`url(#${id}h)`} />
          <g transform={`rotate(${(t * 12) % 360},0,0)`}>
            <path d={`M${-R},${-R} L-10,${-R} C${40 + sw1 * 16},-60 -60,-10 ${10 + sw2 * 12},30 C60,64 ${-20 + sw1 * 12},96 20,${R} L${-R},${R} Z`} fill={`url(#${id}r)`} opacity={0.9} />
            <path d={`M${-R},-30 C-70,-56 -46,10 -4,-12 C36,-32 ${54 + sw2 * 12},16 ${R},0`} stroke="#ffc35a" strokeWidth={10} fill="none" opacity={0.55} />
            <path d={`M${-R},60 C-60,36 -24,84 16,66 C52,48 80,86 ${R},70`} stroke={LIQ[2]} strokeWidth={14} fill="none" opacity={0.5} />
            <path d={`M-60,-80 C-20,-96 10,-60 50,-84`} stroke="#ffe7a0" strokeWidth={5} fill="none" opacity={0.45} />
          </g>
          {bubbles.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="rgba(255,236,190,0.9)" strokeWidth={2} opacity={b.o} />)}
          <ellipse cx={-10} cy={-R + 18} rx={R + 20} ry={26} fill="rgba(10,6,20,0.3)" />
        </g>
        <circle cx={0} cy={0} r={R} fill="none" stroke="rgba(255,245,230,0.6)" strokeWidth={4} />
        <path d={`M-72,-58 Q-56,-86 -22,-96`} stroke="rgba(255,255,255,0.8)" strokeWidth={9} strokeLinecap="round" fill="none" />
        <circle cx={-80} cy={-30} r={6} fill="rgba(255,255,255,0.7)" />
        <circle cx={0} cy={0} r={R} fill={LIQ[4]} opacity={0.2 * amp} />
      </g>
    </g>
  );
};
