// 恋と欲の化学 rikutsu-011「色気が出る男と、ただのおじさん」パートD（第6章「責任。腹をくくった男の体からしか、色気は出ない」・結び・エンドカード）。
// 文ごとの時間は episodes/rikutsu-011-sex-appeal/video/partD_timeline.json。台本は 03_script_narration.txt（第6章・結び）。
// 011 の工夫（このパート）：
//   ①「力みメーター」：右上の小さなゲージ（肩・首・手）。縮こまる男の場面で赤く上がり、腹をくくる場面・今夜変える3つのチェックで下がって金色に落ち着く。
//     最後（915）は大きなメーターが金色に落ち着いて終わる
//   ②同じ人影を左右に並べた比較（力の抜けた体／縮こまった体、本物の脱力／座り方だけの真似）。顔・服は同じで、姿勢と力みだけが違う
//   ③「ここで、すべてがつながる」を、真ん中の「腹をくくる」から4つ（体・態度・声・一言）へ線が伸びて金のしずくが漏れ出る図で見せる
// 絵はすべて SVG/HTML の自作（外部の画像・実在のロゴなし。顔なしの人影）。画面の数字は台本にあるものだけ（40代・50代・2つ・1枚・3つ）。
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  C, SERIF, SANS, SERIFB, cl, ramp, fadeWin, out3, useFonts, LabBackground, Subs, Line, Sub, TelopWin,
  Shot, Fig, Bust, Heart, Tag, Stamp, Say, Dinner, ChapterCard, Slam, slamLands, SW, Telop2, TType, EndCard, useBokeh,
  MAN, WOMAN, GRAY,
} from '../rikutsu10/Kit10';

export type Body11DProps = {duration: number; lines: Line[]; subs: Sub[]};

const W = 1920, H = 1080;
const AMBER = '#ffb15a';
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textAlign: 'center', lineHeight: 1.35}}>{text}</div>
  );

// ---------- 色の補間（力みメーターの色：金 → 橙 → 赤） ----------
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(',')})`;
};
const mcol = (v: number) => (v < 0.5 ? mix(C.goldHi, C.key, v / 0.5) : mix(C.key, C.crimsonHi, (v - 0.5) / 0.5));
/** 時刻のキーフレームを直線でつなぐ */
const kf = (t: number, pts: [number, number][]) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [a, va] = pts[i - 1], [b, vb] = pts[i];
    if (t <= b) return va + (vb - va) * out3((t - a) / Math.max(0.01, b - a));
  }
  return pts[pts.length - 1][1];
};

// ---------- 011 の新しい工夫：力みメーター（肩・首・手） ----------
const Meter: React.FC<{t: number; v: number; o?: number; x: number; y: number; s?: number}> = ({t, v, o = 1, x, y, s = 1}) => {
  if (o <= 0) return null;
  const jit = v > 0.5 ? Math.sin(t * 23) * 0.03 * (v - 0.5) * 2 : 0;
  const vv = cl(v + jit);
  const col = mcol(vv);
  const relaxed = vv < 0.25, tense = vv > 0.6;
  const rows: [string, number][] = [['肩', vv + 0.04 * Math.sin(t * 3.1)], ['首', vv - 0.05 + 0.03 * Math.sin(t * 2.3 + 1)], ['手', vv + 0.06 * Math.sin(t * 2.7 + 2)]];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 330, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o, padding: '12px 20px 14px', borderRadius: 14,
      background: 'rgba(8,10,20,0.74)', border: `1.5px solid ${col}`, boxShadow: `0 0 ${relaxed ? 22 + 10 * Math.sin(t * 2.4) : 12}px ${col}77`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontFamily: SANS, fontSize: 22, color: C.gold, letterSpacing: 4}}>力みメーター</span>
        <span style={{fontFamily: SERIFB, fontSize: 28, color: col, letterSpacing: 4, textShadow: `0 0 14px ${col}`}}>{relaxed ? '脱力' : tense ? '力み' : '　'}</span>
      </div>
      {rows.map(([lb, pv]) => (
        <div key={lb} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 7}}>
          <span style={{fontFamily: SANS, fontSize: 20, color: C.dim, width: 22}}>{lb}</span>
          <div style={{position: 'relative', flex: 1, height: 10, borderRadius: 5, background: 'rgba(255,245,230,0.12)'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.max(4, cl(pv) * 100)}%`, borderRadius: 5, background: col, boxShadow: `0 0 10px ${col}`}} />
          </div>
        </div>
      ))}
    </div>
  );
};

// ---------- 立ち姿の人影（k：力み 0＝体が開いて力が抜けている／1＝縮こまる。顔・服は同じで姿勢だけが変わる） ----------
const Man: React.FC<{t: number; x: number; y: number; s?: number; k?: number; o?: number; ph?: number; color?: string; dir?: 1 | -1; glow?: number; red?: number; marks?: number}> =
  ({t, x, y, s = 1, k = 0, o = 1, ph = 0, color = MAN, dir = 1, glow = 0, red, marks = 0}) => {
    const rd = red ?? (k > 0.4 ? (k - 0.4) / 0.6 : 0);
    const tr = Math.sin(t * 41 + ph) * k * 1.4;
    const br = Math.sin(t * 1.6 + ph) * (2.2 - 1.2 * k);
    const blink = ((t + ph) % 3.3) < 0.12 ? 0.1 : 1;
    const sw = 32 - 9 * k, sh = 12 * k, hip = -64, top = -146 + 6 * k;
    const legx = 15 - 7 * k, hunch = 9 * k;
    const armOut = 9 - 32 * k;
    const headY = -172 + 16 * k;
    const nod = Math.sin(t * 0.9 + ph * 2) * 3 * (1 - k) + 12 * k;
    const Lh = 64 - 8 * k;
    const hand = (side: number) => {
      const px = side * (sw - 7), py = top - sh + 8, th = (-side * armOut * Math.PI) / 180;
      return [px - Lh * Math.sin(th), py + Lh * Math.cos(th)] as const;
    };
    const pulse = 0.55 + 0.45 * Math.sin(t * 8 + ph);
    const pts: [number, number, string][] = [[sw - 6, top - sh, '肩'], [0, top - sh - 10, '首'], [hand(1)[0], hand(1)[1], '手']];
    return (
      <g transform={`translate(${x + tr},${y}) scale(${s * dir},${s})`} opacity={o}>
        {glow > 0 && <ellipse cx={0} cy={-100} rx={130} ry={150} fill={C.goldHi} opacity={0.2 * glow} style={{filter: 'blur(26px)'}} />}
        <rect x={-legx - 9} y={hip + 2} width={18} height={-hip - 2} rx={9} fill={color} transform={`rotate(${4 * (1 - k)},${-legx},${hip})`} />
        <rect x={legx - 9} y={hip + 2} width={18} height={-hip - 2} rx={9} fill={color} opacity={0.85} transform={`rotate(${-4 * (1 - k)},${legx},${hip})`} />
        <g transform={`translate(0,${-br * 0.4}) rotate(${hunch},0,${hip})`}>
          <path d={`M-20,${hip + 4} L20,${hip + 4} L${sw},${top + 10} Q${sw},${top - sh} ${sw - 14},${top - sh} L${-sw + 14},${top - sh} Q${-sw},${top - sh} ${-sw},${top + 10} Z`} fill={color} />
          {[-1, 1].map((side) => (
            <g key={side} transform={`rotate(${-side * armOut},${side * (sw - 7)},${top - sh + 8})`}>
              <rect x={side * (sw - 7) - 7} y={top - sh + 4} width={14} height={Lh} rx={7} fill={color} opacity={0.9} />
              <circle cx={side * (sw - 7)} cy={top - sh + 4 + Lh} r={8 + 2 * k} fill={color} />
            </g>
          ))}
          <g transform={`rotate(${nod},0,${top - sh})`}>
            <rect x={-8} y={headY + 14} width={16} height={Math.max(4, top - sh - headY - 12)} fill={color} />
            <circle cx={0} cy={headY} r={22} fill={color} />
            <ellipse cx={11} cy={headY - 2} rx={2.6} ry={3.6 * blink} fill="#1a1426" />
          </g>
          {rd > 0.02 && pts.map(([px, py, lb], i) => (
            <g key={i}>
              <circle cx={px} cy={py} r={13 + 4 * pulse} fill={C.crimsonHi} opacity={0.45 * rd * pulse} style={{filter: 'blur(5px)'}} />
              {[0, 1, 2].map((j) => {
                const an = (-60 + j * 60 + (i === 2 ? 90 : 0)) * Math.PI / 180;
                return <line key={j} x1={px + Math.cos(an) * 16} y1={py - Math.sin(an) * 16} x2={px + Math.cos(an) * (24 + 4 * pulse)} y2={py - Math.sin(an) * (24 + 4 * pulse)} stroke={C.crimsonHi} strokeWidth={2.5} opacity={rd} strokeLinecap="round" />;
              })}
              {marks > 0 && <text x={px + (i === 1 ? -36 : 34)} y={py + 6} textAnchor="middle" fontFamily={SANS} fontSize={17} fill={C.crimsonHi} opacity={marks * rd}>{lb}</text>}
            </g>
          ))}
        </g>
      </g>
    );
  };

// ---------- 座った人影（deep：1＝椅子に深く座り背もたれに体を預ける／0＝浅く腰かけて前のめり。横向き） ----------
const Sitter: React.FC<{t: number; x: number; y: number; s?: number; deep: number; o?: number; ph?: number; color?: string; glow?: number; red?: number; shake?: number}> =
  ({t, x, y, s = 1, deep, o = 1, ph = 0, color = MAN, glow = 0, red = 0, shake = 0}) => {
    const k = 1 - deep;
    const tr = Math.sin(t * 39 + ph) * (k * 1.2 + shake * 1.6);
    const br = Math.sin(t * 1.5 + ph) * 2;
    const hx = 30 - 60 * deep, hy = -122;
    const lean = -18 * deep + 14 * k;
    const th = (lean * Math.PI) / 180;
    const sx = hx + 80 * Math.sin(th), sy = hy - 80 * Math.cos(th) + 8 * k;
    const handX = deep > 0.5 ? hx + 58 : 94, handY = deep > 0.5 ? hy - 10 : hy - 8;
    const blink = ((t + ph) % 3.5) < 0.12 ? 0.1 : 1;
    const pulse = 0.55 + 0.45 * Math.sin(t * 8 + ph);
    return (
      <g transform={`translate(${x + tr},${y}) scale(${s})`} opacity={o}>
        {glow > 0 && <ellipse cx={0} cy={-150} rx={150} ry={160} fill={C.goldHi} opacity={0.2 * glow} style={{filter: 'blur(26px)'}} />}
        <g stroke="rgba(217,179,106,0.75)" strokeWidth={6} fill="none" strokeLinecap="round">
          <line x1={-74} y1={-108} x2={74} y2={-108} />
          <line x1={-74} y1={-108} x2={-86} y2={-290} />
          <line x1={-64} y1={-108} x2={-64} y2={0} />
          <line x1={64} y1={-108} x2={64} y2={0} />
        </g>
        <line x1={hx} y1={hy} x2={100} y2={hy} stroke={color} strokeWidth={30} strokeLinecap="round" />
        <line x1={100} y1={hy} x2={104 - 10 * k} y2={-4} stroke={color} strokeWidth={22} strokeLinecap="round" opacity={0.9} />
        <g transform={`translate(0,${-br * 0.4}) rotate(${lean},${hx},${hy})`}>
          <rect x={hx - 22} y={hy - 92} width={44} height={100} rx={18} fill={color} />
          <g transform={`rotate(${Math.sin(t * 0.8 + ph) * 3 * deep + 10 * k},${hx},${hy - 92})`}>
            <circle cx={hx + 4} cy={hy - 118 + 10 * k} r={22} fill={color} />
            <ellipse cx={hx + 16} cy={hy - 120 + 10 * k} rx={2.6} ry={3.6 * blink} fill="#1a1426" />
          </g>
        </g>
        <line x1={sx} y1={sy} x2={handX} y2={handY} stroke={color} strokeWidth={14} strokeLinecap="round" opacity={0.92} />
        <circle cx={handX} cy={handY} r={9 + 2 * k} fill={color} />
        {red > 0.02 && [[sx, sy - 4], [handX, handY]].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r={14 + 5 * pulse} fill={C.crimsonHi} opacity={0.5 * red * pulse} style={{filter: 'blur(5px)'}} />
        ))}
      </g>
    );
  };

// ---------- オオカミ（群れの先頭を歩く親） ----------
const Wolf: React.FC<{t: number; x: number; y: number; s?: number; color?: string; ph?: number; o?: number; lead?: number}> = ({t, x, y, s = 1, color = '#9aa3b8', ph = 0, o = 1, lead = 0}) => {
  const a = Math.sin(t * 5 + ph);
  const bob = Math.abs(Math.cos(t * 5 + ph)) * 3;
  const tail = Math.sin(t * 2.4 + ph) * 6;
  const blink = ((t + ph) % 3.0) < 0.12 ? 0.2 : 1;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s})`} opacity={o}>
      {lead > 0 && <ellipse cx={20} cy={-80} rx={190} ry={110} fill={C.goldHi} opacity={0.16 * lead} style={{filter: 'blur(22px)'}} />}
      {([[-62, 1], [-46, -1], [44, -1], [60, 1]] as const).map(([lx, sg], i) => (
        <g key={i} transform={`rotate(${a * 22 * sg},${lx},-62)`}><rect x={lx - 6} y={-64} width={12} height={64} rx={6} fill={color} opacity={i % 2 ? 0.75 : 1} /></g>
      ))}
      <path d="M-82,-72 Q-86,-110 -40,-114 L40,-116 Q72,-118 80,-98 L82,-66 Q40,-56 -40,-58 Q-78,-56 -82,-72 Z" fill={color} />
      <path d={`M-78,-96 Q-118,${-88 + tail} -140,${-54 + tail} Q-114,-66 -80,-76 Z`} fill={color} />
      <g transform={`rotate(${Math.sin(t * 1.2 + ph) * 3},72,-100)`}>
        <path d="M60,-112 L92,-140 L102,-166 L112,-144 L120,-164 L126,-138 Q154,-130 166,-116 L164,-106 Q134,-100 114,-96 L82,-72 Z" fill={color} />
        <ellipse cx={128} cy={-127} rx={3} ry={3.6 * blink} fill="#14101c" />
      </g>
      {lead > 0 && <path d="M-82,-72 Q-86,-110 -40,-114 L40,-116 Q72,-118 80,-98" fill="none" stroke={C.goldHi} strokeWidth={3} opacity={0.8 * lead} />}
    </g>
  );
};

// ---------- 「すべてがつながる」図：真ん中の「腹をくくる」から4つへ ----------
const CX = 960, CY = 505;
const NODES: [number, number][] = [[480, 320], [1440, 320], [480, 700], [1440, 700]];
type NodeT = {text: string; p: number; q?: boolean};
const Hub: React.FC<{t: number; center: number; nodes: NodeT[]; lit: number; flow: number}> = ({t, center, nodes, lit, flow}) => {
  const flip = Math.cos(Math.PI * cl(center));
  const showAns = center > 0.5;
  return (
    <>
      <Svg>
        {NODES.map(([nx, ny], i) => {
          const p = nodes[i]?.p ?? 0;
          const d = `M${CX},${CY} L${nx},${ny}`;
          return (
            <g key={i}>
              <path d={d} stroke="rgba(255,245,230,0.22)" strokeWidth={4} strokeDasharray="10 12" opacity={0.4 + 0.6 * p} />
              <path d={d} stroke={C.goldHi} strokeWidth={7} strokeDasharray={1200} strokeDashoffset={1200 * (1 - lit)} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
              {flow > 0 && [0, 1, 2, 3].map((j) => {
                const q = ((t * 0.45 + j / 4 + i * 0.13) % 1);
                return <circle key={j} cx={CX + (nx - CX) * q} cy={CY + (ny - CY) * q} r={8 + 4 * (1 - q)} fill={C.goldHi} opacity={flow * Math.sin(Math.PI * q)} style={{filter: `drop-shadow(0 0 10px ${C.goldHi})`}} />;
              })}
            </g>
          );
        })}
        <circle cx={CX} cy={CY} r={170 + 8 * Math.sin(t * 2)} fill={showAns ? C.goldHi : C.crimson} opacity={0.12 + 0.12 * lit} style={{filter: 'blur(30px)'}} />
        <g transform={`translate(${CX},${CY}) scale(${Math.max(0.02, Math.abs(flip))},1)`}>
          <circle r={150} fill="#14101c" stroke={showAns ? C.goldHi : 'rgba(255,245,230,0.6)'} strokeWidth={showAns ? 6 : 3} />
          {showAns ? (
            <>
              <text x={0} y={-6} textAnchor="middle" fontFamily={SERIF} fontSize={66} fill={C.key} letterSpacing={4} style={{filter: 'drop-shadow(0 0 14px rgba(255,90,30,0.7))'}}>腹を</text>
              <text x={0} y={70} textAnchor="middle" fontFamily={SERIF} fontSize={66} fill={C.key} letterSpacing={4} style={{filter: 'drop-shadow(0 0 14px rgba(255,90,30,0.7))'}}>くくる</text>
            </>
          ) : (
            <text x={0} y={52} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill={C.ink} opacity={0.85 + 0.15 * Math.sin(t * 3)}>？</text>
          )}
        </g>
      </Svg>
      {NODES.map(([nx, ny], i) => {
        const n = nodes[i];
        const p = n?.p ?? 0;
        const empty = !n || p <= 0;
        return (
          <div key={i} style={{position: 'absolute', left: nx - 290, top: ny - 62, width: 580, height: 124, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: empty ? 'rgba(8,10,20,0.35)' : 'rgba(14,16,30,0.9)', border: `2px ${empty ? 'dashed' : 'solid'} ${empty ? 'rgba(255,245,230,0.25)' : n.q ? 'rgba(255,245,230,0.65)' : C.goldHi}`,
            boxShadow: !empty && !n.q ? `0 0 ${20 + 14 * lit}px rgba(255,217,138,${0.25 + 0.3 * lit})` : undefined, transform: `translateY(${Math.sin(t * 1.3 + i) * 4}px)`}}>
            {!empty && (
              <span style={{fontFamily: SERIFB, fontSize: 46, color: n.q ? C.ink : C.goldHi, letterSpacing: 3, whiteSpace: 'nowrap', opacity: cl(p * 1.5), transform: `scale(${0.85 + 0.15 * out3(p)})`}}>{n.text}</span>
            )}
          </div>
        );
      })}
    </>
  );
};

// ---------- チェックの行（今夜変える3つ・腹のくくり方） ----------
const CheckRow: React.FC<{p: number; ck: number; text: string; size?: number; on?: boolean; w?: number}> = ({p, ck, text, size = 42, on, w}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, height: size * 2.1, width: w, opacity: 0.2 + 0.8 * p, transform: `translateX(${(1 - p) * -30}px)`, borderRadius: 10, padding: '0 16px', background: on ? 'rgba(255,190,120,0.12)' : 'transparent'}}>
    <svg width={size * 1.15} height={size * 1.15} viewBox="0 0 46 46" style={{flex: 'none'}}>
      <rect x={3} y={3} width={40} height={40} rx={6} fill="none" stroke={on ? C.goldHi : 'rgba(255,245,230,0.6)'} strokeWidth={3} />
      <path d="M10,24 L20,34 L38,10" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - ck)} />
    </svg>
    <span style={{fontFamily: SERIFB, fontSize: size, color: C.ink, whiteSpace: 'nowrap', letterSpacing: 2}}>{text}</span>
  </div>
);

// ---------- 小物（顔・時計・香水・作った低い声） ----------
const Item: React.FC<{x: number; y: number; kind: 'face' | 'watch' | 'perfume' | 'voice'; t: number; o: number; x2: number; label: string}> = ({x, y, kind, t, o, x2, label}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 1.4 + x) * 5})`} opacity={o}>
    <circle r={150} fill="rgba(14,16,30,0.85)" stroke="rgba(217,179,106,0.55)" strokeWidth={3} />
    <g opacity={1 - 0.45 * x2}>
      {kind === 'face' && (
        <g>
          <circle cx={0} cy={-20} r={56} fill={MAN} />
          <path d="M-90,110 Q-90,40 -40,30 L40,30 Q90,40 90,110 Z" fill={MAN} />
        </g>
      )}
      {kind === 'watch' && (
        <g>
          <rect x={-26} y={-110} width={52} height={220} rx={14} fill="#5a4630" />
          <circle r={62} fill="#20180f" stroke={C.goldHi} strokeWidth={8} />
          <line x1={0} y1={0} x2={0} y2={-40} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 30})`} />
          <line x1={0} y1={0} x2={28} y2={0} stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      {kind === 'perfume' && (
        <g>
          <rect x={-18} y={-104} width={36} height={30} rx={6} fill={C.gold} />
          <rect x={-10} y={-76} width={20} height={16} fill="#cfd8ea" opacity={0.7} />
          <path d="M-62,-60 L62,-60 Q72,-60 72,-48 L72,70 Q72,88 54,88 L-54,88 Q-72,88 -72,70 L-72,-48 Q-72,-60 -62,-60 Z" fill="rgba(255,177,90,0.35)" stroke="rgba(255,245,230,0.75)" strokeWidth={4} />
          <rect x={-40} y={0} width={80} height={40} rx={6} fill="rgba(255,245,230,0.25)" />
        </g>
      )}
      {kind === 'voice' && (
        <g>
          {Array.from({length: 13}, (_, i) => {
            const h = 20 + 70 * Math.abs(Math.sin(i * 1.3 + t * 5));
            return <rect key={i} x={-104 + i * 16} y={-h / 2 + 10} width={10} height={h} rx={5} fill={C.ink} opacity={0.8} />;
          })}
          <path d="M-30,-82 L0,-52 L30,-82" fill="none" stroke={C.key} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" transform="translate(0,-14)" />
        </g>
      )}
    </g>
    {x2 > 0 && (
      <g stroke={C.crimsonHi} strokeWidth={16} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.crimsonHi})`}}>
        <line x1={-100} y1={-100} x2={-100 + 200 * cl(x2 * 2)} y2={-100 + 200 * cl(x2 * 2)} />
        <line x1={100} y1={-100} x2={100 - 200 * cl(x2 * 2 - 1)} y2={-100 + 200 * cl(x2 * 2 - 1)} />
      </g>
    )}
    <text x={0} y={210} textAnchor="middle" fontFamily={SERIFB} fontSize={44} fill={C.ink} letterSpacing={3}>{label}</text>
  </g>
);

/** 店（暖かい灯りの窓と日よけ）。x,y は入口の下 */
const Shop: React.FC<{x: number; y: number; s?: number; t: number; glow?: number}> = ({x, y, s = 1, t, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-180} rx={330} ry={240} fill={C.goldHi} opacity={0.1 + 0.12 * glow + 0.03 * Math.sin(t * 2)} style={{filter: 'blur(30px)'}} />
    <rect x={-230} y={-380} width={460} height={380} fill="#241a22" stroke={C.gold} strokeWidth={3} />
    <path d="M-250,-380 L250,-380 L230,-320 L-230,-320 Z" fill={C.crimson} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-230 + i * 57.5},-320 q28.75,26 57.5,0`} fill={i % 2 ? C.crimson : '#f3ece0'} />)}
    <rect x={-200} y={-270} width={170} height={150} rx={6} fill={AMBER} opacity={0.55 + 0.1 * Math.sin(t * 2.4)} />
    <rect x={30} y={-270} width={170} height={150} rx={6} fill={AMBER} opacity={0.5 + 0.1 * Math.sin(t * 2.1 + 1)} />
    <rect x={-50} y={-150} width={100} height={150} rx={4} fill="#3a2a1c" stroke={C.goldHi} strokeWidth={3} />
    <circle cx={30} cy={-75} r={5} fill={C.goldHi} />
  </g>
);

/** 写真1枚（白い縁の写真。中に同じ男の立ち姿） */
const Photo: React.FC<{t: number; x: number; y: number; k: number; p: number; mark: number; ok: boolean; rot?: number}> = ({t, x, y, k, p, mark, ok, rot = 0}) =>
  p <= 0 ? null : (
    <div style={{position: 'absolute', left: x - 200, top: y, width: 400, height: 500, opacity: cl(p * 1.5), transform: `rotate(${rot}deg) translateY(${(1 - out3(p)) * 60 + Math.sin(t * 1.3 + x) * 5}px)`,
      background: '#efe7d8', borderRadius: 8, padding: 18, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', filter: !ok && mark > 0 ? `grayscale(${0.6 * mark})` : undefined}}>
      <div style={{position: 'relative', width: 364, height: 400, overflow: 'hidden', background: ok ? 'linear-gradient(160deg,#ffcf9a 0%,#c0705a 50%,#3a4470 100%)' : 'linear-gradient(160deg,#4a4f63 0%,#23263a 100%)'}}>
        <svg width={364} height={400} style={{position: 'absolute'}}><Man t={t} x={182} y={392} s={1.65} k={k} color={ok ? '#2a2f46' : '#8e97ad'} ph={x} red={0} /></svg>
      </div>
      {mark > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', opacity: cl(mark * 2), transform: `scale(${1.6 - 0.6 * out3(mark)}) rotate(-12deg)`}}>
          <span style={{fontFamily: SERIF, fontSize: 52, letterSpacing: 4, whiteSpace: 'nowrap', color: ok ? C.goldHi : C.crimsonHi, border: `6px solid ${ok ? C.goldHi : C.crimsonHi}`, borderRadius: 12, padding: '4px 22px', background: 'rgba(10,10,20,0.45)'}}>{ok ? '選ばれる' : '捨てられる'}</span>
        </div>
      )}
    </div>
  );

type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
type SlamT = {id: string; a: number; b: number; rows: SW[][]; size?: number; mode?: 'drop' | 'zoom'; y?: number};

// ---------- 本体 ----------
export const Body11D: React.FC<Body11DProps> = ({lines, subs, duration}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  // エンドカードはチャンネル登録の案内（917）の声と同時に出す。917 がなければ end から
  const END_ID = lines.some((l) => l.id === '917') ? '917' : 'end';
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.35, post = 0.35) => [S(a) - pre, E(b) + post] as const;
  const r = (a: number, d = 0.45) => ramp(t, a, a + d);
  const at = (id: string, k: number) => S(id) + (E(id) - S(id)) * k;
  // 字幕の切れ目（行の中の後半が始まる時刻）
  const subAt = (id: string, n: number) => {
    const ss = subs.filter((s) => s.start >= S(id) - 0.01 && s.start < E(id) - 0.05);
    return ss[n] ? ss[n].start : S(id);
  };

  // ---- 強調テロップ（約2分半で5個＋結びの言葉。型を続けて同じにしない） ----
  const TT: TTx[] = [
    {id: '613', a: S('613') - 0.1, b: E('613') + 0.4, parts: [['ここで、', false], ['すべてがつながる', true]], type: 'title', size: 96},
    {id: '907', a: S('907') - 0.05, b: subAt('907', 1) + 0.6, parts: [['違いは、', false], ['この2つだけ', true]], type: 'serif', size: 112},
  ];
  const SL: SlamT[] = [
    {id: '602', a: S('602') - 0.05, b: subAt('602', 1) + 0.9, rows: [[['色気がある男は、', false]], [['リスクを取れる男', true]]], size: 108},
    {id: '622', a: S('622') - 0.05, b: E('622') + 0.4, rows: [[['だから、', false], ['色気は', false]], [['真似できない', true]]], size: 116, mode: 'zoom'},
    {id: '914', a: S('914') - 0.05, b: E('914') + 0.35, rows: [[['色気を出そうとするのを、', false]], [['今日でやめる', true]]], size: 104},
  ];
  const winAll = [...TT.map((x) => ({a: x.a, b: x.b})), ...SL.map((x) => ({a: x.a, b: x.b}))];
  const dim = Math.max(0, ...winAll.map((x) => fadeWin(t, x.a, x.b, 0.3)));

  // 画面に語りと同じ言葉を大きく出している間は字幕を出さない
  const BIG: TelopWin[] = [{a: S('916') - 0.1, b: E('916') + 0.3, text: '恋にも欲にも、理屈があります'}];
  const telops: TelopWin[] = [
    ...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})),
    ...SL.map((x) => ({a: x.a, b: x.b, text: x.rows.flat().map((p) => p[0]).join('')})),
    ...BIG,
  ];

  // ---- 山場の揺れと光（腹をくくる の答えが出る瞬間・メーターが金に落ち着く瞬間） ----
  const REVEAL = S('617') + 0.15;
  const SETTLE = subAt('915', 1);
  const LANDS = SL.flatMap((x) => slamLands(x.a, x.rows));
  const BEATS = [REVEAL, SETTLE];
  const shake = LANDS.reduce((s, b) => s + (t >= b ? 0.5 * Math.exp(-(t - b) * 9) : 0), 0) + BEATS.reduce((s, b) => s + (t >= b ? 0.7 * Math.exp(-(t - b) * 7) : 0), 0);
  const shx = Math.sin(t * 90) * 12 * shake, shy = Math.cos(t * 77) * 9 * shake;
  const flash = Math.max(0, ...BEATS.map((b) => (t >= b ? Math.exp(-(t - b) * 8) : 0)));

  const bokeh = useBokeh(1110, 22);
  const tint = t < S('c9') - 0.5 ? AMBER : C.goldHi;

  const g = {
    D1: win('601', '601', 0.3, 0.35),
    D2: [S('602') - 0.3, E('602') + 0.35] as const,
    D3: win('603', '604'),
    D4: win('605', '606'),
    D5: win('607', '610'),
    D6: win('611', '612'),
    H1: [S('613') - 0.35, subAt('617', 1) + 0.3] as const,
    WF: [subAt('617', 1) - 0.25, E('617') + 0.35] as const,
    D8: win('618', '619'),
    H2: [S('620') - 0.35, E('622') + 0.35] as const,
    D10: win('623', '624', 0.35, 0.5),
    Z1: win('901', '902', 0.4, 0.35),
    Z2: win('903', '904'),
    Z3: win('905', '906'),
    Z4: [S('907') - 0.3, E('907') + 0.35] as const,
    Z5a: win('908', '908'),
    Z5b: win('909', '909'),
    Z6: win('910', '910'),
    Z7: win('911', '913'),
    Z8: win('914', '914'),
    Z9: win('915', '915', 0.35, 0.35),
    Z10: win('916', '916', 0.3, 0.3),
  };
  const gEnd = [S(END_ID) - 0.3, duration] as const;

  // ---- 力みメーター（右上）。台本の「力み」「脱力」と動きを合わせる ----
  const ck1 = S('911') + 1.2, ck2 = S('912') + 1.2, ck3 = S('913') + 1.4;
  const hudO = Math.max(fadeWin(t, S('601') - 0.2, E('612') + 0.35, 0.35), fadeWin(t, S('618') - 0.3, E('621') + 0.3, 0.35), fadeWin(t, S('911') - 0.3, E('913') + 0.35, 0.35)) * (1 - dim);
  const hudV = kf(t, [
    [S('601'), 0.18], [S('607'), 0.15], [E('607'), 0.45], [E('608'), 0.6], [E('609'), 0.72], [E('610'), 0.86], [E('611'), 0.96],
    [S('618'), 0.62], [subAt('618', 1), 0.42], [E('618'), 0.26], [E('619'), 0.06],
    [S('911') - 0.3, 0.8], [ck1, 0.56], [ck2, 0.3], [ck3, 0.05],
  ]);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
        <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 7}px)` : undefined}}>
          <LabBackground t={t + 1500} warm={0.5 + 0.25 * Math.sin(t * 0.07)} />
          <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${50 + 20 * Math.sin(t * 0.05)}% 40%, ${tint}14 0%, transparent 70%)`}} />
          <Svg>
            {bokeh.map((b, i) => <circle key={i} cx={b.x + Math.sin(t * 0.2 + b.ph) * 30} cy={b.y + Math.cos(t * 0.17 + b.ph) * 20} r={b.s * 0.5} fill={i % 2 ? AMBER : C.goldHi} opacity={0.05 + 0.04 * Math.sin(t * 0.8 + b.ph)} style={{filter: 'blur(6px)'}} />)}
          </Svg>

          <ChapterCard t={t} a={0} b={E('c6') + 0.25} no="第6章　責任" num="06" title={['腹をくくった男の体からしか、', '色気は出ない']} size={80} color={AMBER} />
          <ChapterCard t={t} a={S('c9') - 0.2} b={E('c9') + 0.2} no="結び" num="終" title={['顔は変えられない。', 'でも、力の抜き方は今夜から変えられる']} size={76} color={C.goldHi} />

          {/* ===== 601：ここまでの全部を支える土台。いちばん大事な話は伏せたまま ===== */}
          <Shot t={t} w={g.D1} enter="rise" exit="whipL" cam={[1.0, 1.06, 0, -20, 10, -10]}>
            {(() => {
              const a = S('601');
              const words = ['強さと優しさ', '写真1枚', '脱力', '落ち着き', '声'];
              const slab = r(subAt('601', 1), 0.6);
              return (
                <>
                  <Svg>
                    {words.map((_, i) => {
                      const x = 400 + i * 280;
                      return <line key={i} x1={x} y1={520} x2={x + (960 - x) * 0.25} y2={650} stroke={C.gold} strokeWidth={3} opacity={0.6 * r(a + 0.4 + i * 0.25)} strokeDasharray="8 8" />;
                    })}
                    <ellipse cx={960} cy={720} rx={560} ry={90} fill={C.goldHi} opacity={0.08 + 0.12 * slab} style={{filter: 'blur(24px)'}} />
                    <path d="M520,650 L1400,650 L1460,790 L460,790 Z" fill="#1a1420" stroke={C.goldHi} strokeWidth={3} opacity={0.5 + 0.5 * slab} />
                    <text x={960} y={752} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill={C.goldHi} opacity={0.4 + 0.6 * slab * (0.8 + 0.2 * Math.sin(t * 3))}>？</text>
                  </Svg>
                  {words.map((w, i) => (
                    <Tag key={w} x={400 + i * 280} y={440} o={r(a + 0.4 + i * 0.25)} text={w} color={C.gold} size={34} w={270} />
                  ))}
                  <Label o={r(a + 0.1)} x={960} y={190} text="ここまでの全部を支えている" size={56} color={C.dim} />
                  <Label o={slab} x={960} y={280} text={<>いちばん<span style={{color: C.goldHi}}>大事な話</span></>} size={68} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 602：リスクを取れる男（強調テロップ）→ 失敗を怖がらずに動き、責任を自分で持つ ===== */}
          <Shot t={t} w={g.D2} enter="fade" exit="whipR" cam={[1.0, 1.06, 0, -40]}>
            {(() => {
              const b = subAt('602', 1), c = subAt('602', 2);
              const step = ramp(t, S('602'), E('602') + 0.3);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Fig t={t} x={360 + step * 380} y={860} s={2.0} color={MAN} walk={1} />
                    <ellipse cx={360 + step * 380} cy={700} rx={150} ry={200} fill={C.goldHi} opacity={0.12} style={{filter: 'blur(26px)'}} />
                  </Svg>
                  <Tag x={1300} y={330} o={r(b + 0.1)} text="失敗を怖がらずに動ける" color={C.goldHi} size={48} w={800} />
                  <Tag x={1300} y={470} o={r(c + 0.1)} text="その責任を、自分で持てる" color={C.goldHi} size={48} w={800} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 603〜604：店がハズレでも、笑って言い訳しない ===== */}
          <Shot t={t} w={g.D3} enter="whipR" exit="zoom" cam={[1.0, 1.07, 30, -30, 0, -10]}>
            {(() => {
              const a = S('603'), b = S('604');
              return (
                <>
                  <Svg>
                    <Dinner t={t} x={960} y={760} s={0.85} />
                    <Heart x={1185} y={430 - 30 * r(E('604') - 0.6, 0.8)} s={0.9} o={r(E('604') - 0.6, 0.5)} color={WOMAN} />
                  </Svg>
                  <Tag x={960} y={70} o={r(a + 0.1)} text="自分で決めた店が、ハズレ" color={AMBER} size={44} w={800} />
                  <Say x={760} y={190} p={r(b + 0.05, 0.4)} lines={['ごめん、ここはハズレだったね。', '次は俺のとっておきに連れていくよ']} size={40} gold tail="l" />
                  <Stamp x={1560} y={350} p={r(subAt('603', 1) + 0.3, 0.3) * (1 - r(b - 0.1, 0.3))} text="言い訳しない" size={46} color={C.goldHi} rot={-8} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 605〜606：断られても根に持たない → 女性にとって、これほど安心できる男はいない ===== */}
          <Shot t={t} w={g.D4} enter="whipL" exit="fade" cam={[1.02, 1.07, 0, -30]}>
            {(() => {
              const a = S('605'), b = S('606');
              const no = r(a + 0.9, 0.4);
              const calm = r(b, 0.8);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Man t={t} x={700} y={860} s={2.0} k={0} glow={0.5 + 0.5 * calm} />
                    <Fig t={t} x={1260} y={860} s={2.0} color={WOMAN} female dir={-1} ph={2} />
                    <ellipse cx={1260} cy={680} rx={190} ry={230} fill={C.goldHi} opacity={0.16 * calm} style={{filter: 'blur(30px)'}} />
                    {calm > 0 && [0, 1, 2].map((i) => <Heart key={i} x={1220 + i * 40} y={420 - ((t * 50 + i * 40) % 120)} s={0.55} color={WOMAN} o={calm * (1 - ((t * 50 + i * 40) % 120) / 120)} />)}
                  </Svg>
                  <Say x={640} y={250} p={r(a + 0.1, 0.4) * (1 - r(b - 0.2, 0.3))} lines={['自分から誘う']} size={40} tail="r" />
                  <Say x={1330} y={260} p={no * (1 - r(b - 0.2, 0.3))} lines={['断られても、根に持たない']} size={40} tail="l" />
                  <Tag x={700} y={120} o={r(a + 1.3) * (1 - r(b - 0.2, 0.3))} text="断られても、根に持たない" color={C.goldHi} size={44} w={760} />
                  <Label o={calm} x={960} y={150} text={<>女性にとって、これほど<span style={{color: C.goldHi}}>安心できる男</span>はいない</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 607〜610：失敗が怖くて動けない男。誘わない・決めない・責任を押しつける（体が縮こまる） ===== */}
          <Shot t={t} w={g.D5} enter="iris" exit="whipL" cam={[1.0, 1.06, 0, 30, 0, -10]}>
            {(() => {
              const a = S('607'), b = S('608'), c = S('609'), d = S('610');
              const k = kf(t, [[a, 0.1], [E('607'), 0.45], [E('608'), 0.62], [E('609'), 0.75], [E('610'), 0.9]]);
              const push = ramp(t, subAt('610', 1) - 0.2, E('610'));
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Man t={t} x={520} y={860} s={2.0} k={k} color={GRAY} ph={1} />
                    <Fig t={t} x={1560} y={860} s={2.0} color={WOMAN} female dir={-1} ph={2} o={r(d - 0.1)} />
                  </Svg>
                  <Label o={r(a + 0.1) * (1 - r(d - 0.2))} x={470} y={130} text={<>失敗が怖くて、<span style={{color: C.crimsonHi}}>動けない</span></>} size={54} />
                  <Tag x={1260} y={250} o={r(b + 0.1)} text="断られるのが怖い → 誘わない" color={C.crimsonHi} size={42} w={820} />
                  <Tag x={1260} y={370} o={r(c + 0.1)} text="外したくない → 決めない" color={C.crimsonHi} size={42} w={820} />
                  <Say x={540} y={250} p={r(d + 0.6, 0.4)} lines={['君が選んだからね']} size={44} tail="l" />
                  {push > 0 && (
                    <div style={{position: 'absolute', left: 640 + push * 640, top: 560, transform: `rotate(${push * 8}deg)`, opacity: cl(push * 4), padding: '14px 34px', borderRadius: 10, border: `3px solid ${C.crimsonHi}`, background: 'rgba(40,8,16,0.9)',
                      fontFamily: SERIFB, fontSize: 48, color: C.ink, letterSpacing: 6, boxShadow: `0 0 26px ${C.crimsonHi}77`}}>責任</div>
                  )}
                </>
              );
            })()}
          </Shot>

          {/* ===== 611〜612：同じ男を左右に。力の抜けた体／縮こまった体（いつ責められるか、断られるかに怯える） ===== */}
          <Shot t={t} w={g.D6} enter="whipL" exit="zoomOut" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('611'), b = S('612'), b2 = subAt('612', 1);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <line x1={960} y1={260} x2={960} y2={850} stroke="rgba(255,245,230,0.2)" strokeWidth={2} strokeDasharray="8 10" />
                    <Man t={t} x={560} y={860} s={2.1} k={0} glow={0.6} o={0.55 + 0.45 * (1 - r(b, 0.6) * 0.4)} />
                    <Man t={t} x={1360} y={860} s={2.1} k={1} color={GRAY} ph={2} marks={1} />
                  </Svg>
                  <Label o={r(a - 0.2)} x={560} y={240} text="力の抜けた体" size={48} color={C.goldHi} />
                  <Label o={r(a + 0.2)} x={1360} y={240} text={<>いつも<span style={{color: C.crimsonHi}}>縮こまった体</span></>} size={48} />
                  <Say x={1130} y={330} p={r(b + 0.1, 0.4)} lines={['責められる？']} size={34} think tail="r" />
                  <Say x={1640} y={350} p={r(b2 + 0.1, 0.4)} lines={['断られる？']} size={34} think tail="l" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 613〜617前半：ここで、すべてがつながる → 3つの「なぜ」→ 真ん中が「腹をくくる」に返る ===== */}
          <Shot t={t} w={g.H1} enter="zoom" exit="whipL" cam={[1.0, 1.05]}>
            <Hub t={t} center={ramp(t, S('617') - 0.15, S('617') + 0.3)} lit={r(REVEAL + 0.1, 0.8)} flow={0}
              nodes={[
                {text: 'なぜ、力が抜けている？', p: r(S('614') + 0.1, 0.4), q: true},
                {text: 'なぜ、慌てない？', p: r(S('615') + 0.05, 0.4), q: true},
                {text: 'なぜ、声に力みがない？', p: r(S('616') + 0.05, 0.4), q: true},
              ]} />
          </Shot>

          {/* ===== 617後半：群れの先頭を歩く、オオカミの親（第1章の振り返り） ===== */}
          <Shot t={t} w={g.WF} enter="whipL" exit="fade" cam={[1.0, 1.06, 40, -40]}>
            {(() => {
              const a = g.WF[0];
              const mv = (t - a) * 60;
              return (
                <>
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 60% 75%, rgba(255,177,90,0.10), transparent 70%)'}} />
                  <Svg>
                    <path d="M0,842 Q960,812 1920,842" stroke="rgba(255,245,230,0.25)" strokeWidth={3} fill="none" />
                    <Wolf t={t} x={1180 + mv} y={840} s={1.7} color="#c9b48a" lead={1} />
                    <Wolf t={t} x={820 + mv} y={840} s={1.25} ph={1.1} />
                    <Wolf t={t} x={560 + mv} y={840} s={1.05} ph={2.3} color="#8a93a8" />
                    <Wolf t={t} x={330 + mv} y={840} s={0.95} ph={3.1} color="#7d869c" />
                  </Svg>
                  <Label o={r(a + 0.2)} x={960} y={150} text={<>群れの先頭を歩く、<span style={{color: C.goldHi}}>オオカミの親</span></>} size={64} />
                  <Tag x={1180 + mv + 20} y={470} o={r(a + 0.8)} text="行き先を決めて、責任を引き受ける" color={C.goldHi} size={36} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 618〜619：断られてもいい・外してもいい・責任は自分が取る → 心から力を抜ける ===== */}
          <Shot t={t} w={g.D8} enter="fade" exit="whipR" cam={[1.0, 1.06, -20, 20]}>
            {(() => {
              const a = S('618'), a2 = subAt('618', 1), b = S('619');
              const mid = a + (a2 - a) * 0.5;
              const k = kf(t, [[a, 0.62], [a2, 0.42], [E('618'), 0.26], [E('619'), 0]]);
              const items: [string, number][] = [['断られてもいい', a], ['外してもいい', mid], ['そのときは、自分が責任を取る', a2]];
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Man t={t} x={1400} y={860} s={2.1} k={k} glow={r(b, 1.0)} color={mix(GRAY, MAN, 1 - k)} />
                  </Svg>
                  <div style={{position: 'absolute', left: 170, top: 240}}>
                    {items.map(([s, ta]) => <CheckRow key={s} p={r(ta)} ck={r(ta + 0.5, 0.4)} text={s} size={46} />)}
                  </div>
                  <Label o={r(b + 0.1)} x={620} y={590} text={<>そう決めた男だけが、<span style={{color: C.goldHi}}>心から力を抜ける</span></>} size={52} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 620〜622：体・態度・声・一言の4つが、真ん中の「腹をくくる」から漏れ出る（622 は強調テロップ） ===== */}
          <Shot t={t} w={g.H2} enter="zoom" exit="zoomOut" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('620'), m = subAt('620', 1);
              const n2 = a + (m - a) * 0.5, n4 = m + (E('620') - m) * 0.45;
              const flow = r(S('621') + 0.2, 0.8);
              return (
                <>
                  <Hub t={t} center={1} lit={r(a - 0.3, 0.6)} flow={flow}
                    nodes={[
                      {text: '力の抜けた体', p: r(a + 0.05, 0.4)},
                      {text: '慌てない態度', p: r(n2, 0.4)},
                      {text: '力まない声', p: r(m + 0.05, 0.4)},
                      {text: 'はっきり決める一言', p: r(n4, 0.4)},
                    ]} />
                  <Label o={r(subAt('621', 1))} x={960} y={110} text={<>全部、<span style={{color: C.goldHi}}>勝手に漏れ出てくる</span>もの</>} size={56} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 623〜624：同じ座り方を左右に。腹をくくった男／座り方だけ真似した男（どこかで必ず力む → 女性は一瞬で見抜く） ===== */}
          <Shot t={t} w={g.D10} enter="whipL" exit="fade" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const a = S('623'), a3 = subAt('623', 2), b = S('624');
              const leak = r(a3 - 0.1, 0.5);
              const scan = ramp(t, b + 0.4, b + 1.4);
              const caught = r(b + 1.4, 0.3);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <line x1={960} y1={300} x2={960} y2={850} stroke="rgba(255,245,230,0.2)" strokeWidth={2} strokeDasharray="8 10" />
                    <Sitter t={t} x={560} y={860} s={1.6} deep={1} glow={0.6} />
                    <Sitter t={t} x={1360} y={860} s={1.6} deep={1} ph={2} red={leak} shake={leak} />
                    {scan > 0 && scan < 1 && <rect x={1100} y={320 + scan * 520} width={520} height={6} fill={C.crimsonHi} opacity={0.8} style={{filter: `drop-shadow(0 0 14px ${C.crimsonHi})`}} />}
                  </Svg>
                  <Meter t={t} v={0.06} x={420} y={250} s={0.82} />
                  <Meter t={t} v={0.12 + 0.78 * leak} x={1220} y={250} s={0.82} />
                  <Label o={r(a + 0.1) * (1 - r(b - 0.2))} x={960} y={110} text={<>座り方は<span style={{color: C.goldHi}}>同じ</span>でも……</>} size={56} />
                  <Label o={r(b + 0.1)} x={960} y={110} text={<>女性は、その力みを<span style={{color: C.crimsonHi}}>一瞬で見抜く</span></>} size={56} />
                  <Label o={r(a + 0.3)} x={560} y={200} text="腹をくくった男" size={36} color={C.goldHi} font={SANS} />
                  <Label o={r(a + 0.5)} x={1360} y={200} text="座り方だけ真似した男" size={36} color={C.dim} font={SANS} />
                  <Stamp x={1360} y={560} p={caught} text="バレる" size={70} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 901〜902：同じ男を左右に。色気が出る40代・50代／ただのおじさん → 決定的な違い ===== */}
          <Shot t={t} w={g.Z1} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, 0, 0, -10]}>
            {(() => {
              const a = S('901'), b = S('902');
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Man t={t} x={560} y={860} s={2.1} k={0} glow={0.8} />
                    <Man t={t} x={1360} y={860} s={2.1} k={0.85} color={GRAY} ph={2} red={0} />
                    <line x1={960} y1={280} x2={960} y2={280 + 570 * r(b, 0.8)} stroke={C.goldHi} strokeWidth={3} strokeDasharray="10 10" />
                  </Svg>
                  <Label o={r(a + 0.1)} x={560} y={250} text="色気が出る40代・50代" size={48} color={C.goldHi} />
                  <Label o={r(a + 1.2)} x={1360} y={250} text="ただのおじさん" size={48} color={C.dim} />
                  <Tag x={960} y={110} o={r(b + 0.1)} text="決定的な違いは？" color={C.goldHi} size={48} w={700} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 903〜904：顔・時計・香水・作った低い声 → すべて × ===== */}
          <Shot t={t} w={g.Z2} enter="whipL" exit="whipR" cam={[1.02, 1.06, 0, -30]}>
            {(() => {
              const a = S('903'), b = S('904'), b2 = subAt('904', 1);
              const xs: [number, number][] = [[a + 0.3, a], [b + 0.4, b], [b + 1.0, b + 0.5], [b2 + 0.3, b2 - 0.2]];
              return (
                <Svg>
                  {(['face', 'watch', 'perfume', 'voice'] as const).map((kind, i) => (
                    <Item key={kind} kind={kind} x={330 + i * 420} y={460} t={t} o={r(xs[i][1] - 0.2)} x2={ramp(t, xs[i][0], xs[i][0] + 0.4)}
                      label={['顔', '時計', '香水', '作った低い声'][i]} />
                  ))}
                </Svg>
              );
            })()}
          </Shot>

          {/* ===== 905〜906：違いは2つ。①力を抜けるか ②自分で決めて、リスクを取り、責任を引き受けられるか ===== */}
          <Shot t={t} w={g.Z3} enter="flip" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('905'), b = S('906');
              const card = (y: number, no: string, ls: string[], p: number, k: number) => (
                <div style={{position: 'absolute', left: 260, top: y, width: 1400, padding: '28px 40px', borderRadius: 18, display: 'flex', alignItems: 'center', gap: 40, opacity: cl(p * 1.5), transform: `translateX(${(1 - out3(p)) * -80}px)`,
                  background: 'rgba(14,16,30,0.9)', border: `2px solid ${C.goldHi}`, boxShadow: `0 0 30px rgba(255,217,138,0.25)`}}>
                  <span style={{fontFamily: SERIF, fontSize: 120, color: C.goldHi, lineHeight: 1, textShadow: `0 0 30px ${C.gold}`}}>{no}</span>
                  <svg width={130} height={180} style={{flex: 'none'}}>
                    {k === 0 ? <Man t={t} x={65} y={176} s={0.85} k={0} glow={0.6} /> : <Fig t={t} x={65} y={176} s={0.85} color={MAN} walk={1} />}
                  </svg>
                  <div>{ls.map((s) => <div key={s} style={{fontFamily: SERIFB, fontSize: 56, color: C.ink, letterSpacing: 3, whiteSpace: 'nowrap', lineHeight: 1.35}}>{s}</div>)}</div>
                </div>
              );
              return (
                <>
                  {card(150, '1', ['力を抜けるかどうか'], r(a), 0)}
                  {card(440, '2', ['自分で決めて、リスクを取り、', 'その責任を引き受けられるかどうか'], r(b), 1)}
                </>
              );
            })()}
          </Shot>

          {/* ===== 907：（強調テロップ）この2つだけ → 優しさに、自分で決めて引き受ける強さを足す ===== */}
          <Shot t={t} w={g.Z4} enter="fade" exit="whipL" cam={[1.0, 1.05, 0, -20]}>
            {(() => {
              const b = subAt('907', 1);
              const p1 = r(b - 0.1), p2 = r(b + 0.9), p3 = r(b + 1.7, 0.6);
              return (
                <>
                  <Tag x={560} y={330} o={p1} text="優しさ" color={WOMAN} size={60} w={400} />
                  <Label o={p2} x={790} y={320} text="＋" size={90} color={C.goldHi} />
                  <Tag x={1260} y={330} o={p2} text="自分で決めて引き受ける強さ" color={C.goldHi} size={52} w={860} />
                  <Svg>
                    <Man t={t} x={960} y={860} s={1.6} k={0} glow={p3} o={p3} />
                  </Svg>
                  <Label o={r(b - 0.1)} x={960} y={150} text={<>優しいだけの男で<span style={{color: C.goldHi}}>終わらない</span></>} size={58} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 908：女性が目で追う男は、体が開いていて、力が抜けている ===== */}
          <Shot t={t} w={g.Z5a} enter="whipL" exit="fade" cam={[1.0, 1.06, -30, 20]}>
            {(() => {
              const a = S('908'), b = subAt('908', 1);
              const gaze = r(a + 0.3, 1.0);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Fig t={t} x={480} y={860} s={2.0} color={WOMAN} female ph={1.4} />
                    <path d={`M520,560 Q960,${450 + 10 * Math.sin(t * 2)} ${520 + 820 * gaze},560`} fill="none" stroke={C.goldHi} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={0.8} />
                    <Man t={t} x={1400} y={860} s={2.1} k={0} glow={0.5 + 0.5 * r(b)} />
                  </Svg>
                  <Label o={r(a + 0.1)} x={960} y={140} text={<>女性が<span style={{color: C.goldHi}}>目で追う男</span></>} size={60} />
                  <Tag x={1400} y={250} o={r(a + 1.0)} text="体が開いている" color={C.goldHi} size={40} w={560} />
                  <Tag x={1400} y={350} o={r(b + 0.1)} text="力が抜けている" color={C.goldHi} size={40} w={560} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 909：写真1枚で、同じ男が選ばれたり捨てられたり（第2章の振り返り） ===== */}
          <Shot t={t} w={g.Z5b} enter="fade" exit="whipL" cam={[1.0, 1.05]}>
            {(() => {
              const a = S('909'), b = subAt('909', 1), c = subAt('909', 2);
              return (
                <>
                  <Photo t={t} x={640} y={250} k={0} ok p={r(a + 0.1, 0.5)} mark={r(b + 0.2, 0.3)} rot={-3} />
                  <Photo t={t} x={1280} y={250} k={0.9} ok={false} p={r(a + 0.4, 0.5)} mark={r(b + 0.9, 0.3)} rot={3} />
                  <Label o={r(a + 0.1)} x={960} y={110} text={<>写真<span style={{color: C.goldHi}}>1枚</span>で、同じ男が</>} size={58} />
                  <Label o={r(c + 0.1)} x={960} y={790} text="女性は、そこを見ている" size={44} color={C.dim} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 910：今夜変えるのは、顔ではない ===== */}
          <Shot t={t} w={g.Z6} enter="fade" exit="whipL" cam={[1.0, 1.06, 0, -30]}>
            {(() => {
              const a = S('910');
              return (
                <>
                  <Svg>
                    <Item kind="face" x={600} y={480} t={t} o={r(a - 0.2)} x2={ramp(t, a + 1.0, a + 1.4)} label="顔" />
                    <path d="M840,480 L1080,480 M1050,450 L1084,480 L1050,510" fill="none" stroke={C.goldHi} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={r(a + 1.2)} />
                    <Sitter t={t} x={1340} y={720} s={1.3} deep={1} glow={r(a + 1.3)} o={r(a + 1.2)} />
                  </Svg>
                  <Label o={r(a + 0.1)} x={960} y={140} text={<>今夜変えるのは、<span style={{color: C.goldHi}}>顔ではない</span></>} size={64} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 911〜913：今夜変える3つ（チェックごとに力みメーターが下がる） ===== */}
          <Shot t={t} w={g.Z7} enter="whipL" exit="fade" cam={[1.0, 1.04, 0, -10]}>
            {(() => {
              const a = S('911'), b = S('912'), c = S('913');
              const cur = t < b - 0.2 ? 0 : t < c - 0.2 ? 1 : 2;
              const ill = (i: number) => fadeWin(t, [a, b, c][i] - 0.3, [b, c, E('913') + 1][i] - 0.2, 0.3);
              return (
                <>
                  <div style={{position: 'absolute', left: 130, top: 200, width: 980, padding: '30px 36px 22px', borderRadius: 14, background: 'linear-gradient(160deg, rgba(20,26,48,0.92), rgba(8,10,20,0.92))', border: `1.5px solid ${C.gold}`, boxShadow: '0 0 40px rgba(217,179,106,0.15)'}}>
                    <div style={{fontFamily: SANS, fontSize: 32, color: C.gold, letterSpacing: 8}}>今夜変える3つ</div>
                    <div style={{height: 1, background: `linear-gradient(90deg, ${C.gold}, transparent)`, margin: '14px 0 8px'}} />
                    <CheckRow p={r(a - 0.2)} ck={r(ck1 - 0.4, 0.4)} text="椅子に深く座り、背もたれに体を預ける" size={40} on={cur === 0} />
                    <CheckRow p={r(b - 0.2)} ck={r(ck2 - 0.4, 0.4)} text="喉に力を入れず、息を吐くように話す" size={40} on={cur === 1} />
                    <CheckRow p={r(c - 0.2)} ck={r(ck3 - 0.4, 0.4)} text="次の店を、自分で決めて誘う" size={40} on={cur === 2} />
                  </div>
                  <Svg>
                    <g opacity={ill(0)}><Sitter t={t} x={1480} y={840} s={1.5} deep={ramp(t, a + 0.4, a + 1.6)} glow={r(ck1, 0.6)} /></g>
                    <g opacity={ill(1)}>
                      <Man t={t} x={1460} y={840} s={2.0} k={0.5 * (1 - ramp(t, b + 0.3, ck2))} glow={r(ck2, 0.6)} />
                      {[0, 1, 2].map((i) => {
                        const q = ((t * 0.6 + i / 3) % 1);
                        return <path key={i} d={`M${1510 + q * 140},${500 - q * 20} q20,-18 40,0 q20,18 40,0`} fill="none" stroke={C.goldHi} strokeWidth={4} strokeLinecap="round" opacity={r(b + 0.6) * Math.sin(Math.PI * q) * 0.8} />;
                      })}
                    </g>
                    <g opacity={ill(2)}>
                      <path d="M1150,842 L1920,842" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                      <Shop x={1700} y={840} s={0.7} t={t} glow={r(ck3)} />
                      <Fig t={t} x={1260 + 160 * ramp(t, c + 0.6, E('913') + 0.4)} y={840} s={1.6} color={MAN} walk={ramp(t, c + 0.5, c + 0.8)} />
                      <Fig t={t} x={1150 + 160 * ramp(t, c + 0.6, E('913') + 0.4)} y={840} s={1.5} color={WOMAN} female walk={ramp(t, c + 0.5, c + 0.8)} ph={1.3} />
                    </g>
                  </Svg>
                  <Say x={1400} y={300} p={r(c + 0.3, 0.4) * ill(2)} lines={['この店にしよう']} size={38} gold tail="l" />
                </>
              );
            })()}
          </Shot>

          {/* ===== 914：（強調テロップ）色気を出そうとするのを、今日でやめる。背景は力んで頑張る男 ===== */}
          <Shot t={t} w={g.Z8} enter="fade" exit="fade" cam={[1.0, 1.05]}>
            <Svg>
              <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
              <Man t={t} x={960} y={860} s={2.1} k={0.7} color={GRAY} />
            </Svg>
          </Shot>

          {/* ===== 915：力を抜いて、腹をくくった瞬間から → メーターが金色に落ち着き、色気が勝手に漏れ出す ===== */}
          <Shot t={t} w={g.Z9} enter="fade" exit="fade" cam={[1.0, 1.06, 0, -20]}>
            {(() => {
              const a = S('915');
              const v = kf(t, [[a, 0.72], [SETTLE - 0.2, 0.3], [SETTLE + 0.3, 0.04]]);
              const k = kf(t, [[a, 0.7], [SETTLE, 0]]);
              const leak = r(SETTLE, 0.8);
              return (
                <>
                  <Svg>
                    <path d="M0,862 L1920,862" stroke="rgba(255,245,230,0.25)" strokeWidth={3} />
                    <Man t={t} x={1340} y={860} s={2.2} k={k} glow={leak} color={mix(GRAY, MAN, 1 - k)} />
                    {leak > 0 && Array.from({length: 10}, (_, i) => {
                      const q = ((t * 0.35 + i / 10) % 1);
                      return <circle key={i} cx={1340 + Math.sin(i * 2.1 + t) * (60 + 120 * q)} cy={760 - q * 480} r={6 + 5 * (1 - q)} fill={C.goldHi} opacity={leak * Math.sin(Math.PI * q) * 0.85} style={{filter: `drop-shadow(0 0 10px ${C.goldHi})`}} />;
                    })}
                  </Svg>
                  <Meter t={t} v={v} x={240} y={330} s={1.75} />
                  <Label o={r(a + 0.1)} x={960} y={120} text="力を抜いて、腹をくくった瞬間から" size={52} color={C.dim} />
                  <Label o={leak} x={960} y={200} text={<>あなたの色気は、<span style={{color: C.goldHi}}>勝手に漏れ出す</span></>} size={60} />
                </>
              );
            })()}
          </Shot>

          {/* ===== 916：恋にも欲にも、理屈があります ===== */}
          <Shot t={t} w={g.Z10} enter="fade" exit="fade" cam={[1.0, 1.04]}>
            {(() => {
              const a = S('916');
              const ch = Array.from('恋にも欲にも、理屈があります。');
              return (
                <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{marginTop: -60, fontFamily: SERIF, fontSize: 112, letterSpacing: 8, whiteSpace: 'nowrap'}}>
                    {ch.map((s, i) => {
                      const p = r(a + i * 0.07, 0.35);
                      const key = s === '理' || s === '屈';
                      return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, color: key ? C.key : s === '恋' ? C.crimsonHi : s === '欲' ? C.goldHi : '#fff', textShadow: key ? '0 0 30px rgba(255,90,30,0.6)' : '0 0 24px rgba(255,214,150,0.35)'}}>{s}</span>;
                    })}
                  </div>
                </AbsoluteFill>
              );
            })()}
          </Shot>

          {/* エンドカード（チャンネル登録の案内の声と同時に出す） */}
          <EndCard t={t} from={gEnd[0]} endAt={S(END_ID)} duration={duration} />

          {/* 011 の工夫：力みメーター（右上） */}
          <Meter t={t} v={hudV} o={hudO} x={1550} y={26} />
        </AbsoluteFill>

        {/* 山場の光 */}
        <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.16 * flash, pointerEvents: 'none'}} />

        {/* 強調テロップ */}
        {TT.map((x) => <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />)}
        {SL.map((x) => <Slam key={x.id} t={t} a={x.a} b={x.b} rows={x.rows} size={x.size} mode={x.mode} y={x.y} />)}
      </AbsoluteFill>

      <Subs t={t} subs={subs} telops={telops} />
      {/* パートの頭は黒から、最後は 'end' 枠の終わりで暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.5), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu11D: React.FC<Body11DProps> = (p) => {
  useFonts();
  return <Body11D {...p} />;
};
