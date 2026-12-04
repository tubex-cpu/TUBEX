// 恋と欲の化学 rikutsu-005「なぜ「いい人」は恋愛対象にならないのか」後半（第4章〜第8章・結び・エンドカード）。
// 社長 2026-12-04「最新版の台本です。これで動画制作に進んで」→ 同日の改訂 v3（03_script_narration.txt 96〜225行目）。
// partB_timeline.json の文ごとの時間で動かす。見た目は rikutsu-003 と同じ型：暗い実験室の世界観・調査記録カード・数字は図解とカウントアップ。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。画面の事実は 01_research.md（N01〜N17）の出典付きのものだけ。
// 強調テロップ・大きな言葉の表示中は字幕を出さない（Subs の telops）。テロップは動かさず、表示中は背景を暗くぼかす。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Flask, Dopamine, RecordCard, Telop, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type BodyBProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const PINK = '#ff7aa8';
const BLUE = '#7fd8ff';
const MAN = 'rgba(217,179,106,0.9)';
const WOMAN = 'rgba(255,122,168,0.88)';
const OTHER = 'rgba(127,216,255,0.85)';

// ---------- 小さな部品 ----------
const Drift: React.FC<{t: number; a: number; b: number; dx?: number; z?: number; children: React.ReactNode}> = ({t, a, b, dx = 30, z = 0.05, children}) => {
  const p = cl((t - a) / Math.max(1, b - a));
  return <AbsoluteFill style={{transform: `scale(${1 + z * p}) translateX(${dx * (0.5 - p)}px)`}}>{children}</AbsoluteFill>;
};

const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string[]; size?: number}> = ({t, a, b, no, title, size = 84}) => {
  const o = fadeWin(t, a, b, 0.5);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.7), p2 = ramp(t, a + 0.4, a + 1.2), ln = ramp(t, a + 0.2, a + 1.4);
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.03 * ramp(t, a, b)})`}}>
      <div style={{textAlign: 'center', marginTop: -40}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        <div style={{width: 560 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
        {title.map((s, i) => (
          <div key={i} style={{fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 6, lineHeight: 1.35, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`, textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>{s}</div>
        ))}
        <div style={{width: 560 * ln, height: 2, margin: '28px auto', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} />
      </div>
    </AbsoluteFill>
  );
};

// 人のシルエット（常に呼吸・うなずき・笑いで動かす）
const Person: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; ph?: number; nod?: number; laugh?: number; dir?: 1 | -1; o?: number; walk?: boolean; seated?: boolean; tilt?: number; punch?: number}> = ({
  t, x, y, s = 1, color, female, ph = 0, nod = 0, laugh = 0, dir = 1, o = 1, walk, seated, tilt = 0, punch = 0,
}) => {
  const sw = walk ? Math.sin(t * 4.2 + ph) : Math.sin(t * 1.3 + ph) * 0.14;
  const bob = walk ? Math.abs(Math.cos(t * 4.2 + ph)) * 4 : Math.sin(t * 2 + ph) * 2.5;
  const lj = laugh * Math.abs(Math.sin(t * 13 + ph)) * 5;
  const head = nod * Math.sin(t * 5.5 + ph) * 9 + tilt + laugh * Math.sin(t * 13 + ph) * 5 + Math.sin(t * 0.9 + ph) * 2;
  const arm = punch > 0 ? -80 + 25 * punch * Math.sin(t * 9 + ph) : -sw * 18 + Math.sin(t * 1.7 + ph) * 5;
  return (
    <g transform={`translate(${x},${y - bob - lj}) scale(${s * dir},${s})`} opacity={o}>
      {!seated && (
        <>
          <g transform={`rotate(${sw * 22},0,-60)`}>
            <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} />
          </g>
          <g transform={`rotate(${-sw * 22},0,-60)`}>
            <rect x={-9} y={-62} width={18} height={66} rx={9} fill={color} opacity={0.75} />
          </g>
        </>
      )}
      {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
      <g transform={`rotate(${arm},0,-130)`}>
        <rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} />
      </g>
      <g transform={`rotate(${head},0,-146)`}>
        <circle cx={4} cy={-168} r={22} fill={color} />
        {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
      </g>
    </g>
  );
};

// 吹き出し（x は中心、y は上端）
const Bubble: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; w?: number; tail?: 'l' | 'r' | 'c' | 'none'; think?: boolean}> = ({o, x, y, text, size = 46, color = C.gold, w, tail = 'c', think}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 16}px)`, opacity: o, width: w, whiteSpace: w ? 'normal' : 'nowrap', textAlign: 'center', padding: '18px 34px',
      borderRadius: think ? 60 : 22, background: 'rgba(10,14,28,0.9)', border: `2.5px ${think ? 'dashed' : 'solid'} ${color}`, fontFamily: SERIFB, fontSize: size, color: C.ink, lineHeight: 1.4, boxShadow: `0 0 26px ${color}44`}}>
      {text}
      {tail !== 'none' && !think && (
        <div style={{position: 'absolute', bottom: -14, left: tail === 'l' ? '22%' : tail === 'r' ? '78%' : '50%', width: 24, height: 24, marginLeft: -12, background: 'rgb(10,14,28)', borderRight: `2.5px solid ${color}`, borderBottom: `2.5px solid ${color}`, transform: 'rotate(45deg)'}} />
      )}
    </div>
  );
};

// 小さな札（x は中心）
const Chip: React.FC<{o: number; x: number; y: number; text: React.ReactNode; color?: string; size?: number; mark?: '✓' | '✕' | ''}> = ({o, x, y, text, color = C.gold, size = 38, mark = ''}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', padding: '12px 30px', borderRadius: 40, border: `2px solid ${color}`, background: 'rgba(8,10,20,0.75)', fontFamily: SANS, fontSize: size, color: C.ink, letterSpacing: 2}}>
      {mark && <span style={{color: mark === '✓' ? C.goldHi : C.crimsonHi, marginRight: 14}}>{mark}</span>}
      {text}
    </div>
  );
};

const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textShadow: '0 0 18px rgba(0,0,0,0.8)'}}>{text}</div>
  );

// テーブル（人の前に置いて下半身を隠す）
const Table: React.FC<{t: number; x0: number; x1: number; y: number; cups?: boolean}> = ({t, x0, x1, y, cups = true}) => (
  <g>
    {cups &&
      [x0 + 270, x1 - 270].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 22} y={y - 46} width={44} height={46} rx={6} fill="rgba(243,236,224,0.5)" />
          {[0, 1].map((k) => (
            <path key={k} d={`M${cx - 8 + k * 14},${y - 56} q${8 * Math.sin(t * 2 + k + i)},-16 0,-32 q${-8 * Math.sin(t * 2 + k + i)},-16 0,-32`} stroke="rgba(243,236,224,0.25)" strokeWidth={3} fill="none" />
          ))}
        </g>
      ))}
    <rect x={x0} y={y} width={x1 - x0} height={16} rx={6} fill="rgba(217,179,106,0.55)" />
    <rect x={x0 + 20} y={y + 16} width={x1 - x0 - 40} height={140} fill="rgba(6,8,16,0.92)" />
  </g>
);

// 円グラフの扇形
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.sin(a * 2 * Math.PI), cy - r * Math.cos(a * 2 * Math.PI)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${x1},${y1} Z`;
};

// 炎
const Flame: React.FC<{t: number; x: number; y: number; s: number; ph?: number; o?: number}> = ({t, x, y, s, ph = 0, o = 1}) => {
  const d = 'M0,0 C-55,-8 -62,-72 -22,-122 C-16,-92 -2,-84 4,-104 C18,-142 10,-170 0,-200 C62,-160 72,-82 52,-40 C44,-10 30,0 0,0 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + 0.05 * Math.sin(t * 9 + ph))},${s * (1 + 0.09 * Math.sin(t * 7 + ph))})`} opacity={o}>
      <path d={d} fill={C.crimsonHi} style={{filter: `drop-shadow(0 0 24px ${C.crimson})`}} />
      <path d={d} fill={C.key} transform="translate(0,-4) scale(0.66)" />
      <path d={d} fill={C.goldHi} transform="translate(0,-2) scale(0.34)" />
    </g>
  );
};

// 上がっていく線のグラフ（数値なし：N06 の「多いほど好かれる」の向きだけ）
const RiseChart: React.FC<{t: number; t0: number; x: number; y: number; xl: string; yl: string; badge?: string; tb?: number}> = ({t, t0, x, y, xl, yl, badge, tb = 1e9}) => {
  const a = ramp(t, t0 - 0.3, t0 + 0.3), p = ramp(t, t0 + 0.2, t0 + 2.2);
  const w = 760, h = 420;
  const pts = Array.from({length: 21}, (_, i) => [i / 20, 0.08 + 0.8 * Math.pow(i / 20, 1.25)]);
  const n = Math.max(1, Math.round(p * 20));
  const d = pts.slice(0, n + 1).map(([u, v], i) => `${i ? 'L' : 'M'}${u * w},${h - v * h}`).join(' ');
  const [eu, ev] = pts[n];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: a}}>
      <svg width={w + 60} height={h + 40} style={{overflow: 'visible'}}>
        <path d={`M0,0 L0,${h} L${w},${h}`} stroke="rgba(243,236,224,0.6)" strokeWidth={3} fill="none" />
        <path d={`M${w - 14},${h - 10} L${w},${h} L${w - 14},${h + 10} M-10,14 L0,0 L10,14`} stroke="rgba(243,236,224,0.6)" strokeWidth={3} fill="none" />
        <path d={d} stroke={C.goldHi} strokeWidth={6} fill="none" style={{filter: `drop-shadow(0 0 12px ${C.gold})`}} />
        <circle cx={eu * w} cy={h - ev * h} r={10 + 2 * Math.sin(t * 5)} fill={C.goldHi} />
      </svg>
      <div style={{position: 'absolute', left: 0, top: h + 30, width: w, textAlign: 'right', fontFamily: SANS, fontSize: 32, color: C.ink}}>{xl} →</div>
      <div style={{position: 'absolute', left: 24, top: -14, fontFamily: SANS, fontSize: 32, color: C.ink}}>↑ {yl}</div>
      {badge && (
        <div style={{position: 'absolute', left: w - 330, top: h - 130, opacity: ramp(t, tb, tb + 0.5), padding: '12px 28px', borderRadius: 40, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`, fontFamily: SERIFB, fontSize: 38, color: '#fff', boxShadow: `0 0 ${20 + 8 * Math.sin(t * 4)}px ${C.crimsonHi}`}}>
          {badge}
        </div>
      )}
    </div>
  );
};

// 横棒（数値なし）
const Bar: React.FC<{t: number; t0: number; x: number; y: number; label: string; v: number; color: string; note?: string; w?: number}> = ({t, t0, x, y, label, v, color, note, w = 620}) => {
  const a = ramp(t, t0 - 0.3, t0 + 0.2), p = ramp(t, t0, t0 + 1.4);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: a}}>
      <div style={{fontFamily: SERIF, fontSize: 38, color: C.ink, marginBottom: 12}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{width: w, height: 42, borderRadius: 21, background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,245,230,0.35)', overflow: 'hidden'}}>
          <div style={{width: `${p * v * 100}%`, height: '100%', borderRadius: 21, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 22px ${color}`}} />
        </div>
        {note && <span style={{fontFamily: SANS, fontSize: 34, color, opacity: ramp(t, t0 + 1.2, t0 + 1.6)}}>{note}</span>}
      </div>
    </div>
  );
};

// 改札
const Gates: React.FC<{t: number; x0: number; x1: number; y: number}> = ({t, x0, x1, y}) => {
  const n = Math.max(2, Math.round((x1 - x0) / 260));
  const step = (x1 - x0) / n;
  return (
    <g>
      <rect x={x0 - 40} y={y - 420} width={x1 - x0 + 80} height={26} fill="rgba(217,179,106,0.35)" />
      {Array.from({length: n + 1}, (_, i) => {
        const gx = x0 + i * step;
        const on = Math.sin(t * 2.4 + i) > 0;
        return (
          <g key={i}>
            <rect x={gx - 22} y={y - 150} width={44} height={150} rx={8} fill="rgba(60,70,100,0.9)" stroke="rgba(243,236,224,0.4)" strokeWidth={2} />
            <rect x={gx - 14} y={y - 140} width={28} height={10} rx={3} fill={on ? '#5dff9a' : 'rgba(93,255,154,0.35)'} />
            {i < n && <rect x={gx + 22} y={y - 92} width={step * 0.18} height={10} rx={4} fill="rgba(243,236,224,0.4)" />}
          </g>
        );
      })}
    </g>
  );
};

// 背景を歩く人々
const Crowd: React.FC<{t: number; y: number; n?: number; o?: number; seed?: number}> = ({t, y, n = 6, o = 0.16, seed = 3}) => {
  const ps = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({x: r() * 2300, v: 50 + r() * 50, d: r() > 0.5 ? 1 : -1, f: r() > 0.5, s: 0.7 + r() * 0.2}));
  }, [n, seed]);
  return (
    <g>
      {ps.map((p, i) => {
        const xx = (((p.x + p.d * t * p.v) % 2300) + 2300) % 2300 - 200;
        return <Person key={i} t={t} x={xx} y={y} s={p.s} color={`rgba(243,236,224,${o})`} walk dir={p.d as 1 | -1} female={p.f} ph={i * 1.3} />;
      })}
    </g>
  );
};

// ---------- 本体 ----------
export const BodyB: React.FC<BodyBProps> = ({lines, subs, duration}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const show = (w: readonly [number, number]) => fadeWin(t, w[0], w[1], 0.5);
  const ap = (a: number, b: number, fd = 0.3) => fadeWin(t, a, b, fd);
  const line = (id: string, pre = 0.1, post = 0.4) => ap(S(id) - pre, E(id) + post);

  // 強調テロップ（表示中は背景を暗くぼかす）
  type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; size?: number; y?: number};
  const TT: TTx[] = [
    {id: 'd4', a: S('d4') - 0.1, b: E('d4') + 0.4, parts: [['なぜ、完璧な「聞き上手」が', false], ['選ばれない', true], ['のか', false]], size: 80},
    {id: 'd5', a: S('d5') + 3.4, b: E('d5') + 0.4, parts: [['男女で', false], ['真逆', true], ['の結果', false]], size: 110},
    {id: 'd9', a: S('d9') + 1.2, b: E('d9') + 0.3, parts: [['相手を', false], ['見誤るリスク', true], ['が重い', false]], size: 100},
    {id: 'd13', a: S('d13') - 0.1, b: E('d13') + 0.4, parts: [['問題は「', false], ['共感しかない', true], ['」こと', false]], size: 100},
    {id: 'd21', a: S('d21') - 0.1, b: E('d21') + 0.5, parts: [['聞き方の', false], ['構造', true], ['が違う', false]], size: 110},
    {id: 'q8', a: S('q8') + 1.0, b: E('q8') + 0.4, parts: [['事前には、', false], ['予測できていなかった', true]], size: 92},
    {id: 'q16', a: S('q16') - 0.1, b: E('q16') + 0.4, parts: [['お金を手放してでも、', false], ['自分の話', true]], size: 96},
    {id: 'q20', a: S('q20') - 0.1, b: E('q20') + 0.4, parts: [['自分のことを、もっと', false], ['話したくなる質問', true]], size: 86},
    {id: 'q21', a: S('q21') + 0.8, b: E('q21') + 0.4, parts: [['もう1つの、', false], ['致命的な間違い', true]], size: 100},
    {id: 'v5', a: S('v5') + 3.6, b: E('v5') + 0.4, parts: [['ただの', false], ['「都合のいい相談役」', true]], size: 96},
    {id: 'v10', a: S('v10') + 2.0, b: E('v10') + 0.4, parts: [['ネガティブな感情が', false], ['燃え広がる', true]], size: 96},
    {id: 'v17', a: S('v17') - 0.1, b: E('v17') + 0.5, parts: [['打ち明けて、', false], ['打ち明けられる', true]], size: 104},
    {id: 'h9', a: S('h9') + 0.6, b: E('h9') + 0.4, parts: [['笑いは「', false], ['知性と余裕の証明', true], ['」', false]], size: 96},
    {id: 'h12', a: S('h12') - 0.1, b: E('h12') + 0.4, parts: [['女性が求めるのは「', false], ['笑わせる側', true], ['」', false]], size: 96},
    {id: 'h18', a: S('h18') - 0.1, b: E('h18') + 0.4, parts: [['笑いは、もう1つの', false], ['サイン', true]], size: 104},
    {id: 'e4', a: S('e4') - 0.1, b: E('e4') + 0.4, parts: [['自分でも、正しく', false], ['言語化できていない', true]], size: 92},
    {id: 'e15', a: S('e15') + 0.6, b: E('e15') + 0.5, parts: [['進化のミスマッチ', true]], size: 130},
    {id: 'e17', a: S('e17') + 0.4, b: E('e17') + 0.5, parts: [['異性として反応する', false], ['サイン', true], ['が乗っていなかった', false]], size: 80},
    {id: 'z3', a: S('z3') - 0.1, b: E('z3') + 0.5, parts: [['「', false], ['優しさしか', true], ['」見えていなかった', false]], size: 100},
    {id: 'z22', a: S('z22') + 2.4, b: E('z22') + 0.4, parts: [['同じ場所で、', false], ['空回りし続ける', true], ['必要はない', false]], size: 88},
  ];
  const tel = (x: TTx) => fadeWin(t, x.a, x.b, 0.3);
  const dim = Math.max(0, ...TT.map(tel));

  // 場面
  const g = {
    B0: win('b1', 'b1', 0.4, 0.6),
    D1: win('d1', 'd4'), D2: win('d5', 'd7'), D3: win('d8', 'd10'), D4: win('d11', 'd12'), D5: win('d13', 'd14'), D6: win('d15', 'd17'), D7: win('d18', 'd21', 0.45, 0.3),
    Q1: win('q1', 'q5'), Q2: win('q6', 'q8'), Q3: win('q9', 'q11'), Q4: win('q12', 'q16'), Q5: win('q17', 'q21', 0.45, 0.3),
    V1: win('v1', 'v5'), V2: win('v6', 'v9'), V3: win('v10', 'v12'), V4: win('v13', 'v18'), V5: win('v19', 'v19', 0.45, 0.3),
    H1: win('h1', 'h3'), H2: win('h4', 'h7'), H3: win('h8', 'h9'), H4: win('h10', 'h12'), H5: win('h13', 'h16'), H6: win('h17', 'h18'), H7: win('h19', 'h20', 0.45, 0.3),
    E1: win('e1', 'e4'), E2: win('e5', 'e8'), E3: win('e9', 'e11'), E4: win('e12', 'e13'), E5: win('e14', 'e15'), E6: win('e16', 'e17', 0.45, 0.3),
    Z1: win('z1', 'z3'), Z2: win('z4', 'z15'), Z3: win('z16', 'z18'), Z4: win('z19', 'z20'), Z5: win('z21', 'z22'), Z6: win('z23', 'z25', 0.45, 0.3),
  };
  const gEnd = [S('end') - 0.3, duration] as const;

  // 場面の中の大きな言葉（語りと同じ言葉）も、表示中は字幕を出さない
  const BIG: TelopWin[] = [
    {a: S('b1') + 1.2, b: E('b1') + 0.3, text: '自分の武器'},
    {a: S('d1') + 1.2, b: E('d2') + 0.4, text: '「わかる」「大変だったね」「どこでもいいよ」「何でもいいよ」'},
    {a: S('d10') + 2.0, b: E('d10') + 0.4, text: '「何か目的があるのでは」「必死すぎるのでは」'},
    {a: S('d15') - 0.1, b: E('d16') + 0.4, text: '「どこでもいいよ」「何でもいいよ」／好き嫌いを伝え、店を決め、段取りを引き受ける'},
    {a: S('d18') - 0.1, b: E('d18') + 0.3, text: 'もっと自分の話をして、強引に引っ張るべき？'},
    {a: S('q2') - 0.1, b: E('q4') + 0.3, text: '「お仕事は何されてるんですか」「お休みは何してるんですか」「どのへんに住んでるんですか」'},
    {a: S('q9') - 0.1, b: E('q10') + 0.4, text: '浅い質問／深掘りの質問'},
    {a: S('v1') - 0.1, b: E('v1') + 0.3, text: '「相手にたくさん話させればいいんだな」'},
    {a: S('v3') - 0.1, b: E('v4') + 0.3, text: '上司の悪口。友達への不満。「ひどいね」「それはムカつくね」'},
    {a: S('v7') - 0.1, b: E('v7') + 0.4, text: '「ガソリンで火を消すようなものだ」'},
    {a: S('v11') - 0.1, b: E('v12') + 0.4, text: 'その人自身の話：好きなもの、こだわり、子どものころの記憶、これからやってみたいこと'},
    {a: S('v14') + 1.0, b: E('v14') + 0.3, text: '自己開示'},
    {a: S('h1') + 1.6, b: E('h1') + 0.3, text: '「それ面白いね！」'},
    {a: S('h5') + 1.0, b: E('h6') + 0.4, text: '女性：自分を笑わせてくれる相手／男性：自分の冗談で笑ってくれる相手'},
    {a: S('h15') - 0.1, b: E('h15') + 0.4, text: '「その上司、毎回それ言うんですか。もう職場の名物じゃないですか」'},
    {a: S('h20') - 0.1, b: E('h20') + 0.4, text: '「優しい人がいい」'},
    {a: S('e1') - 0.1, b: E('e1') + 0.3, text: '「優しい人がいい」は、建前？嘘？'},
    {a: S('e5') - 0.1, b: E('e5') + 0.3, text: '「優しい人がいい」は、嘘ではない'},
    {a: S('e8') + 2.0, b: E('e8') + 0.4, text: '自信・主導・深掘り・笑い'},
    {a: S('e12') + 1.0, b: E('e12') + 0.3, text: '波風を立てない・相手に合わせる・返信は早く・丁寧に共感'},
    {a: S('e14') - 0.1, b: E('e14') + 0.3, text: '現代の正しいマナー（アプリ）／太古の本能（古いOS）'},
    {a: S('e16') - 0.1, b: E('e16') + 0.3, text: '価値が低いからでも、優しさが間違っているからでもない'},
    {a: S('z1') - 0.1, b: E('z2') + 0.3, text: 'なぜ「いい人」は、恋愛対象にならないのか'},
    {a: S('z4') - 0.1, b: E('z15') + 0.4, text: '恋愛対象から外れる会話／異性として記憶に残る会話'},
    {a: S('z18') - 0.1, b: E('z20') + 0.4, text: '「今日はありがとう。ほんとに、いい人だよね」「こちらこそ、またいつでも誘って」「こちらこそ。さっきの話、まだ続きがあるでしょ。次はそれを聞かせて」'},
    {a: S('z23') - 0.1, b: E('z23') + 0.4, text: '恋にも欲にも、化学がある'},
  ];
  const telops: TelopWin[] = [...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})), ...BIG];

  const Sc: React.FC<{w: readonly [number, number]; dx?: number; z?: number; children: React.ReactNode}> = ({w, dx = 30, z = 0.05, children}) =>
    show(w) > 0 ? (
      <AbsoluteFill style={{opacity: show(w)}}>
        <Drift t={t} a={w[0]} b={w[1]} dx={dx} z={z}>
          {children}
        </Drift>
      </AbsoluteFill>
    ) : null;
  const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {children}
    </svg>
  );

  // 共通のデート席（男性は左、女性は右）
  const DateSeats: React.FC<{nod?: number; laugh?: number; wlaugh?: number; manO?: number; tilt?: number}> = ({nod = 0, laugh = 0, wlaugh = 0, manO = 1, tilt = 0}) => (
    <Svg>
      <Person t={t} x={680} y={830} s={1.5} color={MAN} seated nod={nod} laugh={laugh} o={manO} />
      <Person t={t} x={1240} y={830} s={1.45} color={WOMAN} seated female dir={-1} ph={1.1} laugh={wlaugh} tilt={tilt} />
      <Table t={t} x0={540} x1={1380} y={760} />
    </Svg>
  );

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t + 700} warm={0.55} />

      <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 6}px)` : undefined}}>
        {/* 章の扉 */}
        <ChapterCard t={t} a={S('c4') - 0.1} b={E('c4') + 0.2} no="第4章" title={['聞き上手が恋愛対象から外れる理由']} size={80} />
        <ChapterCard t={t} a={S('c5') - 0.1} b={E('c5') + 0.2} no="第5章" title={['相手の脳を動かす「聞き方」の正体']} size={80} />
        <ChapterCard t={t} a={S('c6') - 0.1} b={E('c6') + 0.2} no="第6章" title={['愚痴の聞き役が', '「相談相手」で終わる仕組み']} size={80} />
        <ChapterCard t={t} a={S('c7') - 0.1} b={E('c7') + 0.2} no="第7章" title={['なぜ「笑う側」ではなく', '「笑わせる側」なのか']} size={80} />
        <ChapterCard t={t} a={S('c8') - 0.1} b={E('c8') + 0.2} no="第8章" title={['「優しい人がいい」という言葉と、', '現代のバグ']} size={76} />
        <ChapterCard t={t} a={S('c9') - 0.1} b={E('c9') + 0.2} no="結び" title={['改札の前で分かれる2つの会話']} size={84} />

        {/* b1：いい人の「武器」が女性を遠ざける */}
        <Sc w={g.B0}>
          <Svg>
            <Person t={t} x={760} y={880} s={1.6} color={MAN} />
            <Person t={t} x={1150 + ramp(t, S('b1') + 2.5, E('b1') + 0.6) * 380} y={880} s={1.5} color={WOMAN} female walk={t > S('b1') + 2.5} ph={0.7} />
            <g transform={`translate(760,${470 + 6 * Math.sin(t * 2)})`} opacity={ramp(t, S('b1') + 0.8, S('b1') + 1.4)}>
              <path d="M0,-70 L60,-48 L56,10 Q50,52 0,78 Q-50,52 -56,10 L-60,-48 Z" fill="rgba(217,179,106,0.18)" stroke={C.goldHi} strokeWidth={4} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
              <text x={0} y={18} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={C.goldHi}>？</text>
            </g>
          </Svg>
          <Label o={ramp(t, S('b1') + 1.2, S('b1') + 1.8)} x={760} y={300} text="自分の武器" size={56} color={C.goldHi} />
        </Sc>

        {/* d1〜d4：完璧な聞き上手のデート */}
        <Sc w={g.D1}>
          <DateSeats nod={t < E('d1') ? 1 : 0.3} />
          <Bubble o={ap(S('d1') + 1.2, S('d1') + 2.7)} x={680} y={300} text="「わかる」" tail="l" />
          <Bubble o={ap(S('d1') + 2.7, E('d1') + 0.3)} x={680} y={300} text="「大変だったね」" tail="l" />
          <Bubble o={ap(S('d1') + 0.2, E('d1'))} x={1240} y={420} text={'・'.repeat(1 + (Math.floor(t * 3) % 3))} color={PINK} size={40} tail="r" />
          <Bubble o={ap(S('d2') + 0.1, S('d2') + 1.4)} x={1240} y={300} text="休日、どこ行く？" color={PINK} size={40} tail="r" />
          <Bubble o={ap(S('d2') + 1.3, S('d2') + 2.8)} x={680} y={300} text="「どこでもいいよ」" tail="l" />
          <Bubble o={ap(S('d2') + 2.7, S('d2') + 3.9)} x={1240} y={300} text="何食べたい？" color={PINK} size={40} tail="r" />
          <Bubble o={ap(S('d2') + 3.8, E('d2') + 0.3)} x={680} y={300} text="「何でもいいよ」" tail="l" />
          <Chip o={ap(S('d3'), E('d4') + 0.4)} x={600} y={170} text="否定しない" mark="✓" />
          <Chip o={ap(S('d3') + 0.9, E('d4') + 0.4)} x={1000} y={170} text="ワガママを言わない" mark="✓" />
          {(() => {
            const o = ap(S('d3') + 2.4, E('d4') + 0.4);
            const p2 = ramp(t, S('d3') + 3.6, S('d3') + 4.2);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 1390, top: 140, opacity: o, display: 'flex', gap: 22}}>
                {['1回目', '2回目'].map((s, i) => (
                  <div key={i} style={{width: 150, height: 170, borderRadius: 12, border: `2px solid ${C.gold}`, background: 'rgba(8,10,20,0.8)', textAlign: 'center', fontFamily: SANS, color: C.ink}}>
                    <div style={{height: 38, background: i ? C.crimson : C.gold, borderRadius: '10px 10px 0 0'}} />
                    <div style={{fontSize: 30, marginTop: 10}}>{s}</div>
                    <div style={{fontSize: 64, color: i ? C.crimsonHi : C.goldHi, opacity: i ? p2 : 1}}>{i ? '✕' : '✓'}</div>
                  </div>
                ))}
              </div>
            ) : null;
          })()}
        </Sc>

        {/* d5〜d7：共感の効き方は男女で真逆（N05） */}
        <Sc w={g.D2}>
          <RecordCard t={t} t0={S('d5') - 0.2} no="" rows={[['年', '2014'], ['国', 'イスラエル・アメリカ'], ['対象', '初対面の会話']]} x={110} y={200} width={620} title="調査記録" />
          <Label o={ap(S('d5') + 0.6, g.D2[1])} x={1320} y={170} text="共感的に反応してくれた相手は…" size={40} color={C.dim} font={SANS} />
          <Bar t={t} t0={S('d6') + 0.3} x={900} y={300} label="男性 → 女性を「魅力的」と感じた" v={0.85} color={C.goldHi} note="↑" />
          <Bar t={t} t0={S('d7') + 0.6} x={900} y={520} label="女性 → 男性を「魅力的」とは感じなかった" v={0.12} color={PINK} note="変わらない" />
          <Svg>
            <Person t={t} x={1700} y={900} s={0.9} color={MAN} o={ramp(t, S('d6'), S('d6') + 0.5)} />
            <Person t={t} x={1790} y={900} s={0.85} color={WOMAN} female dir={-1} ph={1} o={ramp(t, S('d6'), S('d6') + 0.5)} />
          </Svg>
        </Sc>

        {/* d8〜d10：進化の男女差・リスク・警戒センサー */}
        <Sc w={g.D3}>
          <Svg>
            {(() => {
              const p = ramp(t, S('d9') - 0.2, S('d9') + 1.4);
              const ang = -12 * p + Math.sin(t * 1.6) * 1.2;
              const sc = 1 - ap(S('d10') - 0.2, 1e9);
              return (
                <g opacity={ramp(t, S('d8'), S('d8') + 0.6) * (1 - ramp(t, S('d10') - 0.3, S('d10') + 0.2))}>
                  <Person t={t} x={560} y={860} s={1.4} color={MAN} />
                  <Person t={t} x={1360} y={860} s={1.4} color={WOMAN} female dir={-1} ph={0.8} />
                  <g transform={`translate(960,${520 + 4 * sc})`} opacity={p}>
                    <rect x={-10} y={0} width={20} height={300} fill="rgba(243,236,224,0.5)" />
                    <g transform={`rotate(${ang})`}>
                      <rect x={-300} y={-8} width={600} height={16} rx={8} fill={C.gold} />
                      <g transform="translate(-280,0)">
                        <path d="M-80,90 L80,90 L50,10 L-50,10 Z" fill="rgba(217,179,106,0.35)" stroke={C.gold} strokeWidth={3} />
                        <text x={0} y={70} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink}>男性</text>
                      </g>
                      <g transform="translate(280,0)">
                        <path d="M-80,90 L80,90 L50,10 L-50,10 Z" fill="rgba(255,59,85,0.35)" stroke={C.crimsonHi} strokeWidth={3} />
                        <text x={0} y={70} textAnchor="middle" fontFamily={SANS} fontSize={30} fill={C.ink}>女性</text>
                      </g>
                    </g>
                  </g>
                </g>
              );
            })()}
            {/* 警戒センサー */}
            {(() => {
              const o = ramp(t, S('d10') - 0.3, S('d10') + 0.3);
              return (
                <g opacity={o}>
                  <Person t={t} x={1260} y={880} s={1.6} color={WOMAN} female dir={-1} ph={0.8} />
                  <Person t={t} x={560} y={880} s={1.5} color={MAN} nod={0.6} />
                  {[0, 1, 2].map((k) => {
                    const ph = ((t * 0.8 + k / 3) % 1);
                    return <circle key={k} cx={1262} cy={600} r={40 + ph * 220} fill="none" stroke={C.crimsonHi} strokeWidth={3} opacity={(1 - ph) * 0.7} />;
                  })}
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('d8') + 0.4, S('d9') - 0.2)} x={960} y={230} text="進化の過程で刻まれた男女差" size={52} color={C.goldHi} />
          <Label o={ap(S('d9'), S('d10') - 0.3)} x={960} y={300} text="妊娠・出産の負担" size={44} color={C.ink} font={SANS} />
          <Label o={ap(S('d10') + 0.2, E('d10') + 0.4)} x={1262} y={240} text="警戒センサー" size={44} color={C.crimsonHi} font={SANS} />
          <Bubble o={ap(S('d10') + 2.0, E('d10') + 0.4)} x={720} y={200} text="何か目的があるのでは" think color={PINK} size={42} />
          <Bubble o={ap(S('d10') + 3.0, E('d10') + 0.4)} x={720} y={350} text="必死すぎるのでは" think color={PINK} size={42} />
        </Sc>

        {/* d11〜d12：共感が悪いわけではない（N12） */}
        <Sc w={g.D4}>
          <Svg>
            <g transform={`translate(1320,520) scale(${1 + 0.04 * Math.sin(t * 3)})`}>
              <path d="M0,60 C-140,-30 -110,-150 -30,-140 C-10,-136 0,-118 0,-100 C0,-118 10,-136 30,-140 C110,-150 140,-30 0,60 Z" transform="scale(1.6)" fill="rgba(255,122,168,0.3)" stroke={PINK} strokeWidth={3} style={{filter: `drop-shadow(0 0 20px ${PINK})`}} />
              <text x={0} y={-60} textAnchor="middle" fontFamily={SERIF} fontSize={60} fill={C.ink}>共感</text>
            </g>
          </Svg>
          <Label o={ap(S('d11'), E('d11') + 0.4)} x={1320} y={760} text="それ自体は、悪くない" size={48} color={C.goldHi} />
          <RecordCard t={t} t0={S('d12') - 0.1} no="" rows={[['年', '2012'], ['対象', '初対面の会話'], ['結果', '共感的な相手に関心']]} x={110} y={220} width={620} title="調査記録" />
        </Sc>

        {/* d13〜d14：共感しかない男の輪郭 */}
        <Sc w={g.D5}>
          <Svg>
            {(() => {
              const fade = ramp(t, S('d14') + 0.4, S('d14') + 3.6);
              return (
                <g>
                  <g opacity={1 - 0.85 * fade}>
                    <Person t={t} x={820} y={880} s={1.8} color={MAN} nod={1} />
                  </g>
                  <g opacity={fade}>
                    <rect x={740} y={470} width={170} height={430} rx={80} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 14" strokeDashoffset={-t * 30} />
                  </g>
                  <Person t={t} x={1260} y={880} s={1.6} color={WOMAN} female dir={-1} ph={0.6} />
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('d14') + 1.2, E('d14') + 0.4)} x={820} y={330} text="輪郭が見えない" size={52} color={C.goldHi} />
        </Sc>

        {/* d15〜d17：決める責任の押しつけ → 主導性 */}
        <Sc w={g.D6}>
          <Svg>
            <Person t={t} x={560} y={880} s={1.5} color={MAN} />
            <Person t={t} x={1360} y={880 + 18 * ramp(t, S('d15') + 2.6, S('d15') + 4)} s={1.5} color={WOMAN} female dir={-1} ph={0.6} o={1 - ramp(t, S('d16') - 0.3, S('d16'))} />
            {(() => {
              const p = ramp(t, S('d15') + 2.0, S('d15') + 4.0);
              const o = ap(S('d15') + 1.6, S('d16') - 0.1);
              const x = 680 + p * 560;
              return (
                <g opacity={o} transform={`translate(${x},${400 + 10 * Math.sin(t * 3)})`}>
                  <rect x={-120} y={-70} width={240} height={140} rx={12} fill="rgba(196,22,46,0.35)" stroke={C.crimsonHi} strokeWidth={3} />
                  <text x={0} y={14} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={C.ink}>決める責任</text>
                </g>
              );
            })()}
          </Svg>
          <Bubble o={ap(S('d15') - 0.1, S('d15') + 2.0)} x={560} y={260} text="「どこでもいいよ」" tail="l" />
          <Bubble o={ap(S('d15') + 0.9, S('d15') + 2.0)} x={560} y={400} text="「何でもいいよ」" tail="l" />
          {['自分の好き嫌いを伝える', '店を決める', '段取りを引き受ける'].map((s, i) => (
            <Chip key={i} o={ap(S('d16') + i * 1.4, E('d16') + 0.4)} x={1260} y={260 + i * 120} text={s} mark="✓" size={42} />
          ))}
          {(() => {
            const o = ap(S('d17') - 0.1, g.D6[1]);
            const m = ramp(t, S('d17') + 0.6, S('d17') + 2.2);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 0, right: 0, top: 230, opacity: o, textAlign: 'center'}}>
                <span style={{display: 'inline-block', padding: '24px 40px', border: `3px solid ${PINK}`, borderRadius: 20, fontFamily: SERIF, fontSize: 64, color: C.ink, transform: `translateX(${(1 - m) * -80}px)`, background: 'rgba(8,10,20,0.75)'}}>思いやり</span>
                <span style={{fontFamily: SERIF, fontSize: 80, color: C.goldHi, margin: '0 30px'}}>＋</span>
                <span style={{display: 'inline-block', padding: '24px 40px', border: `3px solid ${C.gold}`, borderRadius: 20, fontFamily: SERIF, fontSize: 64, color: C.ink, transform: `translateX(${(1 - m) * 80}px)`, background: 'rgba(8,10,20,0.75)'}}>主導性</span>
              </div>
            ) : null;
          })()}
        </Sc>

        {/* d18〜d21：では強引に？ → ハーバードの会話分析（N06） */}
        <Sc w={g.D7}>
          <Svg>
            <Person t={t} x={560} y={880} s={1.5} color={MAN} o={1 - ramp(t, S('d19') - 0.3, S('d19'))} />
          </Svg>
          <Bubble o={ap(S('d18') + 0.4, E('d18') + 0.2)} x={900} y={260} text={<>もっと自分の話をして、<br />強引に引っ張るべき？</>} think size={48} w={760} />
          <RecordCard t={t} t0={S('d19') - 0.1} no="" rows={[['年', '2017'], ['大学', 'ハーバード大学'], ['対象', '初対面の会話'], ['方法', 'スピードデート']]} x={110} y={200} width={680} title="調査記録" />
          {(() => {
            const o = ap(S('d19') + 1.6, S('d20') - 0.1);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 1320, top: 360, transform: 'translateX(-50%)', opacity: o, padding: '20px 50px', border: `4px solid ${C.crimsonHi}`, borderRadius: 12, fontFamily: SERIF, fontSize: 80, color: C.crimsonHi, letterSpacing: 10}}>まったく逆</div>
            ) : null;
          })()}
          <RiseChart t={t} t0={S('d20')} x={940} y={240} xl="質問・深掘りの質問" yl="好かれる" badge="また会いたい" tb={S('d20') + 2.4} />
        </Sc>

        {/* q1〜q5：面接のような質問 */}
        <Sc w={g.Q1}>
          <Svg>
            <Person t={t} x={680} y={830} s={1.5} color={MAN} seated />
            <Person t={t} x={1240} y={830} s={1.45} color={WOMAN} seated female dir={-1} ph={1.1} nod={0.4} />
            <Table t={t} x0={540} x1={1380} y={760} />
            {(() => {
              const o = ap(S('q5') + 0.2, g.Q1[1]);
              const k = Math.sin(t * 3) * 6;
              return (
                <g opacity={o}>
                  <line x1={760} x2={1160} y1={470} y2={470} stroke={C.gold} strokeWidth={3} />
                  {Array.from({length: 21}, (_, i) => <line key={i} x1={760 + i * 20} x2={760 + i * 20} y1={470} y2={i % 5 ? 458 : 446} stroke={C.gold} strokeWidth={2} />)}
                  <path d={`M${780 + k},470 l20,-14 l0,28 Z M${1140 - k},470 l-20,-14 l0,28 Z`} fill={C.goldHi} />
                </g>
              );
            })()}
          </Svg>
          <Bubble o={ap(S('q2') - 0.1, S('q5') + 0.2)} x={620} y={140} text="「お仕事は何されてるんですか」" size={40} tail="none" />
          <Bubble o={ap(S('q3') - 0.1, S('q5') + 0.2)} x={620} y={250} text="「お休みは何してるんですか」" size={40} tail="none" />
          <Bubble o={ap(S('q4') - 0.1, S('q5') + 0.2)} x={620} y={360} text="「どのへんに住んでるんですか」" size={40} tail="l" />
          <Label o={ap(S('q5') + 0.4, g.Q1[1])} x={960} y={360} text={<>距離は、<span style={{color: C.key}}>1ミリ</span>も縮まらない</>} size={44} font={SANS} />
          {(() => {
            const o = ap(S('q5') + 2.6, g.Q1[1]);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 1560, top: 150, opacity: o, transform: `rotate(-8deg)`, padding: '12px 30px', border: `4px solid ${C.crimsonHi}`, borderRadius: 10, fontFamily: SERIF, fontSize: 64, color: C.crimsonHi}}>面接？</div>
            ) : null;
          })()}
        </Sc>

        {/* q6〜q8：深掘りの質問をする人ほど「また会いたい」（N06） */}
        <Sc w={g.Q2}>
          <RecordCard t={t} t0={S('q6') - 0.1} no="" rows={[['年', '2017'], ['大学', 'ハーバード大学'], ['対象', '初対面の会話'], ['方法', 'スピードデート']]} x={110} y={200} width={680} title="調査記録" />
          <RiseChart t={t} t0={S('q7') + 0.2} x={940} y={240} xl="質問の数" yl="好かれる" badge="また会いたい" tb={S('q7') + 5.2} />
        </Sc>

        {/* q9〜q11：浅い質問と深掘りの質問 */}
        <Sc w={g.Q3}>
          {(() => {
            const dp = ramp(t, S('q10'), E('q11'));
            return (
              <>
                <Label o={ap(S('q9') - 0.2, 1e9)} x={480} y={150} text="浅い質問" size={54} color={C.dim} />
                <Label o={ap(S('q10') - 0.2, 1e9)} x={1380} y={150} text="深掘りの質問" size={54} color={C.goldHi} />
                <Svg>
                  <line x1={120} x2={840} y1={420} y2={420} stroke="rgba(243,236,224,0.35)" strokeWidth={3} strokeDasharray="10 10" />
                  {[0, 1, 2, 3].map((k) => (
                    <rect key={k} x={980} y={330 + k * 150} width={820} height={150} fill={`rgba(217,179,106,${0.05 + k * 0.05})`} />
                  ))}
                  <line x1={1060} x2={1060} y1={330} y2={330 + 560 * dp} stroke={C.goldHi} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />
                  <circle cx={1060} cy={330 + 560 * dp} r={14 + 3 * Math.sin(t * 6)} fill={C.goldHi} />
                </Svg>
                <Bubble o={ap(S('q9') + 0.2, 1e9)} x={480} y={290 + 8 * Math.sin(t * 2)} text="「お仕事は？」" size={40} tail="none" color="rgba(243,236,224,0.5)" />
                <Bubble o={ap(S('q9') + 1.0, 1e9)} x={480} y={460 + 8 * Math.sin(t * 2 + 1)} text="「どこに住んでるの？」" size={40} tail="none" color="rgba(243,236,224,0.5)" />
                {['「それで、どうしたんですか」', '「なんでそう思ったんですか」', '「そのとき、どんな気持ちでした？」'].map((s, i) => (
                  <Bubble key={i} o={ap(S('q10') + i * 1.4, 1e9)} x={1440} y={355 + i * 150} text={s} size={38} tail="none" />
                ))}
                <Label o={ap(S('q11') + 0.4, 1e9)} x={1440} y={800} text="相手の物語に入っていく" size={36} color={C.goldHi} font={SANS} />
              </>
            );
          })()}
        </Sc>

        {/* q12〜q16：会話の3割〜4割は自分の話・報酬系とドーパミン（N07） */}
        <Sc w={g.Q4}>
          <Label o={ap(S('q12') - 0.1, S('q13'))} x={960} y={420} text={<>なぜ、<span style={{color: C.key}}>深掘りの質問</span>が効くのか</>} size={64} />
          <RecordCard t={t} t0={S('q13') - 0.1} no="" rows={[['年', '2012'], ['大学', 'ハーバード大学'], ['方法', '脳の画像と5つの研究']]} x={110} y={200} width={620} title="調査記録" />
          {(() => {
            const o = ap(S('q14') - 0.2, S('q15') + 0.2);
            const p1 = ramp(t, S('q14') + 0.2, S('q14') + 1.4), p2 = ramp(t, S('q14') + 1.6, S('q14') + 2.6);
            const n1 = Math.round(3 * p1), n2 = 3 + Math.round(p2);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 900, top: 170, opacity: o}}>
                <svg width={900} height={560} style={{overflow: 'visible'}}>
                  <g transform={`rotate(${Math.sin(t * 0.8) * 2},330,290)`}>
                    <circle cx={330} cy={290} r={230} fill="rgba(255,255,255,0.05)" stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
                    {p1 > 0 && <path d={arc(330, 290, 230, 0, 0.3 * p1 + 0.0001)} fill={C.crimsonHi} opacity={0.9} style={{filter: `drop-shadow(0 0 18px ${C.crimson})`}} />}
                    {p2 > 0 && <path d={arc(330, 290, 230, 0.3, 0.3 + 0.1 * p2)} fill={C.key} opacity={0.6} />}
                  </g>
                  <text x={330} y={600} textAnchor="middle" fontFamily={SANS} fontSize={34} fill={C.ink}>会話のうち、自分の話</text>
                </svg>
                <div style={{position: 'absolute', left: 630, top: 200, fontFamily: SERIF, fontSize: 120, color: C.crimsonHi, textShadow: `0 0 30px ${C.crimson}`, whiteSpace: 'nowrap'}}>
                  {n1}
                  <span style={{fontSize: 56}}>割</span>
                  {p2 > 0 && (
                    <>
                      <span style={{fontSize: 70, color: C.ink}}>〜</span>
                      {n2}
                      <span style={{fontSize: 56}}>割</span>
                    </>
                  )}
                </div>
              </div>
            ) : null;
          })()}
          {(() => {
            const o = ap(S('q15') + 0.2, g.Q4[1]);
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <Dopamine p={ramp(t, S('q15') + 0.4, S('q15') + 3.2)} x={1300} y={500} s={1.0} />
                <Label o={ramp(t, S('q15') + 2.6, S('q15') + 3.2)} x={1300} y={150} text="報酬系" size={56} color={C.goldHi} />
                <Label o={ramp(t, S('q15') + 3.0, S('q15') + 3.6)} x={1300} y={760} text="ドーパミン" size={44} color={C.ink} font={SANS} />
              </AbsoluteFill>
            ) : null;
          })()}
        </Sc>

        {/* q17〜q21：話す時間を差し出す */}
        <Sc w={g.Q5}>
          <Svg>
            <Person t={t} x={640} y={880} s={1.6} color={MAN} />
            <Person t={t} x={1280} y={880} s={1.55} color={WOMAN} female dir={-1} ph={0.6} tilt={4 * ramp(t, S('q18'), S('q18') + 1)} />
            {(() => {
              const p = ramp(t, S('q17') + 0.8, S('q17') + 2.8);
              const x = 700 + p * 460, y = 640 - Math.sin(p * Math.PI) * 140;
              return (
                <g opacity={ap(S('q17') + 0.4, S('q18') + 0.3)}>
                  <circle cx={x} cy={y} r={34 + 4 * Math.sin(t * 5)} fill={C.goldHi} style={{filter: `drop-shadow(0 0 24px ${C.gold})`}} />
                </g>
              );
            })()}
            {(() => {
              const o = ap(S('q18'), S('q19') - 0.2);
              return (
                <g opacity={o}>
                  {Array.from({length: 8}, (_, i) => {
                    const a = (i / 8) * Math.PI * 2 + t * 0.8;
                    const r = 80 + 14 * Math.sin(t * 4 + i);
                    return <circle key={i} cx={1284 + Math.cos(a) * r} cy={608 + Math.sin(a) * r} r={6} fill={C.goldHi} />;
                  })}
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('q17') + 0.6, S('q19') - 0.2)} x={960} y={300} text="自分のことを話す時間" size={52} color={C.goldHi} />
          <Label o={ap(S('q18') + 0.8, S('q19') - 0.2)} x={1284} y={380} text="快感という報酬" size={42} color={C.key} font={SANS} />
          <Bubble o={ap(S('q19') + 0.2, E('q19') + 0.3)} x={640} y={330} text={<span style={{textDecoration: 'line-through', textDecorationColor: C.crimsonHi}}>気の利いたトークを一方的に披露</span>} size={40} tail="l" color="rgba(243,236,224,0.5)" />
        </Sc>

        {/* v1〜v5：愚痴の聞き役 */}
        <Sc w={g.V1}>
          <Svg>
            <Person t={t} x={680} y={830} s={1.5} color={MAN} seated nod={t > S('v4') ? 1 : 0.2} />
            <Person t={t} x={1240} y={830} s={1.45} color={WOMAN} seated female dir={-1} ph={1.1} />
            <Table t={t} x0={540} x1={1380} y={760} />
            {(() => {
              const o = ap(S('v4'), g.V1[1]);
              const a = t * 160, b = t * 14;
              return (
                <g opacity={o} transform="translate(960,560)">
                  <circle r={62} fill="rgba(8,10,20,0.85)" stroke={C.gold} strokeWidth={3} />
                  <line x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * 48} y2={-Math.cos((a * Math.PI) / 180) * 48} stroke={C.goldHi} strokeWidth={4} />
                  <line x1={0} y1={0} x2={Math.sin((b * Math.PI) / 180) * 32} y2={-Math.cos((b * Math.PI) / 180) * 32} stroke={C.goldHi} strokeWidth={6} />
                </g>
              );
            })()}
          </Svg>
          <Bubble o={ap(S('v1') - 0.1, E('v2') + 0.2)} x={680} y={280} text="相手にたくさん話させればいいんだな" think size={40} />
          <Bubble o={ap(S('v3') - 0.1, g.V1[1])} x={1400} y={170} text="上司の悪口" color={C.crimsonHi} size={42} tail="none" />
          <Bubble o={ap(S('v3') + 0.9, g.V1[1])} x={1400} y={300} text="友達への不満" color={C.crimsonHi} size={42} tail="r" />
          <Bubble o={ap(S('v4') + 0.1, g.V1[1])} x={560} y={170} text="「ひどいね」" size={42} tail="none" />
          <Bubble o={ap(S('v4') + 1.1, g.V1[1])} x={560} y={300} text="「それはムカつくね」" size={42} tail="l" />
        </Sc>

        {/* v6〜v9：サンドバッグの実験（N09） */}
        <Sc w={g.V2}>
          <RecordCard t={t} t0={S('v6') - 0.1} no="" rows={[['年', '2002'], ['国', 'アメリカ'], ['方法', 'サンドバッグを叩く']]} x={110} y={200} width={620} title="調査記録" />
          {(() => {
            const o = ap(S('v7') - 0.2, S('v8') - 0.1);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 1320, top: 360, transform: 'translateX(-50%)', opacity: o, width: 860, textAlign: 'center', padding: '40px 30px', borderTop: `2px solid ${C.gold}`, borderBottom: `2px solid ${C.gold}`}}>
                <div style={{fontFamily: SERIF, fontSize: 60, color: C.ink, lineHeight: 1.4}}>
                  「<span style={{color: C.key}}>ガソリン</span>で火を消す
                  <br />
                  ようなものだ」
                </div>
              </div>
            ) : null;
          })()}
          <Svg>
            {(() => {
              const o = ap(S('v8') - 0.1, S('v9') - 0.1);
              const hit = Math.max(0, Math.sin(t * 9 + 0.5));
              const sw = Math.sin(t * 9 - 1) * 8;
              return (
                <g opacity={o}>
                  <line x1={1420} x2={1420} y1={240} y2={300} stroke="rgba(243,236,224,0.6)" strokeWidth={4} />
                  <g transform={`rotate(${sw},1420,300)`}>
                    <rect x={1350} y={300} width={140} height={360} rx={50} fill="rgba(196,22,46,0.75)" stroke={C.crimsonHi} strokeWidth={3} />
                  </g>
                  <Person t={t} x={1250} y={880} s={1.6} color={MAN} punch={1} ph={0.5} />
                  {hit > 0.9 && <circle cx={1350} cy={560} r={30 + 20 * hit} fill="none" stroke={C.goldHi} strokeWidth={4} opacity={0.6} />}
                </g>
              );
            })()}
            {(() => {
              const o = ap(S('v9') - 0.1, 1e9);
              const p = ramp(t, S('v9') + 1.2, S('v9') + 3.2);
              return (
                <g opacity={o}>
                  <Flame t={t} x={1080} y={700} s={0.8} />
                  <Flame t={t} x={1560} y={700} s={0.8 + 0.9 * p} ph={1.3} />
                  <line x1={900} x2={1760} y1={712} y2={712} stroke="rgba(243,236,224,0.45)" strokeWidth={3} />
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('v9') - 0.1, 1e9)} x={1080} y={740} text="気をそらした" size={38} font={SANS} />
          <Label o={ap(S('v9') - 0.1, 1e9)} x={1560} y={740} text="吐き出した" size={38} font={SANS} color={C.crimsonHi} />
          <Label o={ap(S('v9') + 3.0, 1e9)} x={1560} y={190} text="怒り・攻撃性 ↑" size={42} font={SANS} color={C.key} />
        </Sc>

        {/* v10〜v12：燃え広がる → その人自身の話 */}
        <Sc w={g.V3}>
          <Svg>
            <g opacity={1 - ramp(t, S('v11') - 0.3, S('v11') + 0.2)}>
              {Array.from({length: 7}, (_, i) => {
                const p = ramp(t, S('v10') + i * 0.35, S('v10') + 1.2 + i * 0.35);
                return <Flame key={i} t={t} x={300 + i * 220} y={780} s={0.25 + 0.55 * p * (1 - Math.abs(i - 3) / 6)} ph={i} />;
              })}
            </g>
          </Svg>
          {(() => {
            const o = ap(S('v11') - 0.2, 1e9);
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 260, top: 250}}>
                  <div style={{position: 'relative', left: 0, top: 0}}>
                    <Flask t={t} fill={0.35 + 0.35 * ramp(t, S('v12'), E('v12'))} swirl={0.5} scale={0.75} />
                  </div>
                </div>
                <Label o={1} x={480} y={170} text={<>愚痴ではなく、<span style={{color: C.key}}>その人自身の話</span></>} size={52} />
                {['好きなもの', 'こだわり', '子どものころの記憶', 'これからやってみたいこと'].map((s, i) => (
                  <Chip key={i} o={ap(S('v12') + i * 0.9, 1e9)} x={1340} y={300 + i * 120} text={s} size={42} color={PINK} />
                ))}
              </AbsoluteFill>
            ) : null;
          })()}
        </Sc>

        {/* v13〜v18：自己開示の往復（N08） */}
        <Sc w={g.V4}>
          <Label o={ap(S('v14') + 0.6, 1e9)} x={1320} y={170} text={<span style={{color: C.goldHi}}>自己開示</span>} size={64} />
          <Label o={ap(S('v14') + 1.6, 1e9)} x={1320} y={260} text="自分の内面や考えを、相手に打ち明ける" size={36} font={SANS} color={C.dim} />
          <RecordCard t={t} t0={S('v15') - 0.1} no="" rows={[['年', '1994'], ['方法', '多くの研究のまとめ'], ['対象', '自己開示と好意']]} x={110} y={200} width={620} title="調査記録" />
          <Svg>
            <Person t={t} x={1040} y={880} s={1.4} color={MAN} />
            <Person t={t} x={1600} y={880} s={1.4} color={WOMAN} female dir={-1} ph={0.7} />
            {(() => {
              const o = ap(S('v16') - 0.2, 1e9);
              const p = (t * 0.45) % 1;
              const fw = p < 0.5;
              const u = fw ? p * 2 : (p - 0.5) * 2;
              const x = fw ? 1100 + u * 440 : 1540 - u * 440;
              const y = 600 - Math.sin(u * Math.PI) * 90;
              return (
                <g opacity={o}>
                  <path d="M1100,600 Q1320,480 1540,600" stroke="rgba(217,179,106,0.35)" strokeWidth={3} fill="none" strokeDasharray="10 10" />
                  <circle cx={x} cy={y} r={22 + 3 * Math.sin(t * 6)} fill={fw ? C.goldHi : PINK} style={{filter: `drop-shadow(0 0 18px ${fw ? C.gold : PINK})`}} />
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('v18') - 0.1, 1e9)} x={1320} y={380} text={<>ただの相談役 <span style={{color: C.dim}}>｜</span> <span style={{color: C.key}}>特別な相手</span></>} size={46} />
        </Sc>

        {/* v19：あと1つ欠けている要素 */}
        <Sc w={g.V5}>
          <Svg>
            {[0, 1, 2, 3].map((i) => {
              const x = 660 + (i % 2) * 300, y = 260 + Math.floor(i / 2) * 300;
              const miss = i === 3;
              return (
                <rect key={i} x={x} y={y} width={280} height={280} rx={20} fill={miss ? 'none' : 'rgba(217,179,106,0.25)'} stroke={miss ? C.crimsonHi : C.gold} strokeWidth={4} strokeDasharray={miss ? '16 12' : undefined}
                  strokeDashoffset={miss ? -t * 30 : 0} opacity={miss ? 0.6 + 0.4 * Math.sin(t * 4) : ramp(t, S('v19') + i * 0.4, S('v19') + 0.4 + i * 0.4)} />
              );
            })}
            <text x={1100} y={720} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill={C.crimsonHi} opacity={0.7 + 0.3 * Math.sin(t * 4)}>？</text>
          </Svg>
          <Label o={ap(S('v19') + 0.4, 1e9)} x={960} y={160} text="会話の土台" size={48} color={C.goldHi} />
        </Sc>

        {/* h1〜h3：笑う側の男と、笑わせる別の男 */}
        <Sc w={g.H1}>
          {(() => {
            const sw = ramp(t, S('h3') + 0.2, S('h3') + 1.2);
            return (
              <>
                <AbsoluteFill style={{opacity: 1 - sw}}>
                  <DateSeats laugh={0.6} wlaugh={0} />
                  <Bubble o={ap(S('h1') + 1.4, S('h3') + 0.4)} x={680} y={300} text="「それ面白いね！」" tail="l" />
                  <Label o={ap(S('h2'), S('h3') + 0.4)} x={960} y={170} text="なごやか" size={44} color={C.dim} font={SANS} />
                </AbsoluteFill>
                <AbsoluteFill style={{opacity: sw}}>
                  <Svg>
                    <Person t={t} x={420} y={880} s={1.35} color={MAN} o={0.4} />
                    <Person t={t} x={1000} y={880} s={1.5} color={WOMAN} female ph={0.4} laugh={ramp(t, S('h3') + 2.4, S('h3') + 3)} />
                    <Person t={t} x={1360} y={880} s={1.55} color={OTHER} dir={-1} ph={1.2} />
                    {Array.from({length: 6}, (_, i) => {
                      const a = -Math.PI / 2 + (i - 2.5) * 0.35;
                      const r1 = 70, r2 = 105 + 10 * Math.sin(t * 10 + i);
                      return <line key={i} x1={1006 + Math.cos(a) * r1} y1={628 + Math.sin(a) * r1} x2={1006 + Math.cos(a) * r2} y2={628 + Math.sin(a) * r2} stroke={C.goldHi} strokeWidth={5} strokeLinecap="round" opacity={ramp(t, S('h3') + 2.4, S('h3') + 3)} />;
                    })}
                  </Svg>
                  <Label o={1} x={1360} y={420} text="ちょっとした一言" size={40} color={BLUE} font={SANS} />
                </AbsoluteFill>
              </>
            );
          })()}
        </Sc>

        {/* h4〜h7：ユーモアの男女差（N10） */}
        <Sc w={g.H2}>
          <RecordCard t={t} t0={S('h5') - 0.3} no="" rows={[['年', '2006'], ['国', 'カナダ'], ['対象', 'ユーモアの好み']]} x={110} y={200} width={640} title="調査記録" />
          <Label o={ap(S('h4'), S('h5') - 0.3)} x={960} y={420} text={<>男女の<span style={{color: C.key}}>すれ違い</span></>} size={72} />
          <Chip o={ap(S('h5') + 1.0, 1e9)} x={1320} y={250} text={<><span style={{color: PINK}}>女性</span>が求める：自分を<span style={{color: C.key}}>笑わせてくれる</span>相手</>} size={38} color={PINK} />
          <Chip o={ap(S('h6') + 0.4, 1e9)} x={1320} y={400} text={<><span style={{color: C.goldHi}}>男性</span>が求める：自分の冗談で<span style={{color: C.key}}>笑ってくれる</span>相手</>} size={38} />
          {(() => {
            const o = ap(S('h7') - 0.2, 1e9);
            const p = ramp(t, S('h7'), S('h7') + 1.6);
            return o > 0 ? (
              <div style={{position: 'absolute', left: 930, top: 540, opacity: o}}>
                <svg width={800} height={260}>
                  <path d={`M60,130 L${60 + 680 * p},${130 - 90 * p}`} stroke={PINK} strokeWidth={6} />
                  <path d={`M60,130 L${60 + 680 * p},${130 + 90 * p}`} stroke={C.gold} strokeWidth={6} />
                  <text x={70} y={250} fontFamily={SANS} fontSize={30} fill={C.ink}>出会って間もないほど、差が開く</text>
                </svg>
              </div>
            ) : null;
          })()}
        </Sc>

        {/* h8〜h9：機転とユーモア＝知性と余裕 */}
        <Sc w={g.H3}>
          <Label o={ap(S('h8') - 0.1, 1e9)} x={960} y={160} text="進化心理学の視点" size={44} color={C.dim} font={SANS} />
          <Chip o={ap(S('h8') + 1.6, 1e9)} x={560} y={360} text="頭の回転の速さ" size={44} />
          <Chip o={ap(S('h8') + 2.8, 1e9)} x={560} y={520} text="周囲を観察する余裕" size={44} />
          <Svg>
            <path d={`M${830},480 L${1080 + 10 * Math.sin(t * 4)},480`} stroke={C.goldHi} strokeWidth={6} opacity={ap(S('h8') + 3.6, 1e9)} />
            <path d={`M${1060 + 10 * Math.sin(t * 4)},460 l24,20 l-24,20`} stroke={C.goldHi} strokeWidth={6} fill="none" opacity={ap(S('h8') + 3.6, 1e9)} />
          </Svg>
          <Chip o={ap(S('h8') + 3.8, 1e9)} x={1380} y={440} text="とっさの機転・ユーモア" size={48} color={C.key} />
        </Sc>

        {/* h10〜h12：笑う側から、笑わせる側へ */}
        <Sc w={g.H4}>
          {(() => {
            const p = ramp(t, S('h12') - 0.6, S('h12') + 0.6);
            return (
              <>
                <Chip o={ap(S('h10') - 0.1, 1e9)} x={560} y={230} text="笑う側" size={54} color="rgba(243,236,224,0.5)" />
                <Chip o={ap(S('h11') - 0.1, 1e9)} x={1360} y={230} text="笑わせる側" size={54} color={C.key} />
                <Svg>
                  <Person t={t} x={560 + 800 * p} y={880} s={1.6} color={MAN} walk={p > 0.02 && p < 0.98} laugh={p < 0.1 ? 0.6 : 0} />
                  <Person t={t} x={560} y={880} s={1.5} color={WOMAN} female ph={0.6} o={ramp(t, S('h11') - 0.2, S('h11') + 0.4) * (1 - p)} laugh={0} />
                </Svg>
                <Label o={ap(S('h11') + 0.2, S('h12') - 0.6)} x={560} y={360} text="男性が女性に求める役割" size={36} font={SANS} color={C.dim} />
              </>
            );
          })()}
        </Sc>

        {/* h13〜h16：聞いていたからこそ出る一言 */}
        <Sc w={g.H5}>
          <Svg>
            <Person t={t} x={680} y={880} s={1.5} color={MAN} />
            <Person t={t} x={1240} y={880} s={1.5} color={WOMAN} female dir={-1} ph={0.6} laugh={ramp(t, E('h15') - 0.6, E('h15'))} />
            {(() => {
              const o = ap(S('h14'), S('h15') - 0.1);
              const x = 1080 + Math.sin(t * 1.5) * 90, y = 420 + Math.cos(t * 1.8) * 40;
              return (
                <g opacity={o}>
                  <circle cx={x} cy={y} r={60} fill="rgba(127,216,255,0.08)" stroke={BLUE} strokeWidth={6} />
                  <line x1={x + 42} y1={y + 42} x2={x + 100} y2={y + 100} stroke={BLUE} strokeWidth={12} strokeLinecap="round" />
                  <circle cx={x} cy={y} r={8 + 4 * Math.sin(t * 8)} fill={C.goldHi} />
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('h13') - 0.1, S('h14') - 0.1)} x={960} y={300} text={<><span style={{textDecoration: 'line-through', textDecorationColor: C.crimsonHi}}>芸人のような話</span>　は要らない</>} size={50} />
          <Label o={ap(S('h14') + 0.3, S('h15') - 0.1)} x={1080} y={230} text="おかしみを見つける" size={42} color={BLUE} font={SANS} />
          <Bubble o={ap(S('h15') - 0.1, E('h15') + 0.5)} x={760} y={220} w={900} text={<>「その上司、毎回それ言うんですか。<br />もう職場の名物じゃないですか」</>} size={42} tail="l" />
          <Label o={ap(S('h16') - 0.1, 1e9)} x={960} y={300} text={<>からかいではなく、<span style={{color: C.key}}>聞いていたから</span>出る一言</>} size={48} />
        </Sc>

        {/* h17〜h18：第2章の研究の再確認（N15） */}
        <Sc w={g.H6}>
          <RecordCard t={t} t0={S('h17') - 0.1} no="" rows={[['年', '2010'], ['対象', '初対面の自己紹介'], ['理由', 'ユーモアのある話し方']]} x={110} y={200} width={700} title="第2章の調査記録" />
          <Svg>
            <Person t={t} x={1300} y={880} s={1.6} color={MAN} />
            {[0, 1, 2].map((i) => (
              <Person key={i} t={t} x={1540 + i * 110} y={880} s={1.1} color={i % 2 ? WOMAN : 'rgba(243,236,224,0.5)'} female={i % 2 === 1} dir={-1} ph={i} laugh={0.4} />
            ))}
          </Svg>
        </Sc>

        {/* h19〜h20：「優しい人がいい」の声 */}
        <Sc w={g.H7}>
          <div style={{position: 'absolute', left: 760, top: 160, width: 400, height: 660, borderRadius: 50, border: `4px solid rgba(243,236,224,0.6)`, background: 'rgba(8,10,20,0.85)', transform: `translateY(${Math.sin(t * 1.5) * 8}px)`}}>
            <div style={{margin: '70px 30px 0', height: 200, borderRadius: 20, background: 'rgba(255,122,168,0.18)'}} />
            <div style={{margin: '30px 30px 0', fontFamily: SANS, fontSize: 30, color: C.dim}}>理想のタイプ</div>
            <div style={{margin: '10px 30px 0', fontFamily: SERIFB, fontSize: 44, color: C.ink, opacity: ramp(t, S('h20') + 1.6, S('h20') + 2.2)}}>優しい人</div>
          </div>
          <Bubble o={ap(S('h20') + 0.4, 1e9)} x={420} y={260} text="「優しい人がいい」" color={PINK} size={40} />
          <Bubble o={ap(S('h20') + 1.0, 1e9)} x={1500} y={340} text="「優しい人がいい」" color={PINK} size={40} />
          <Svg>
            <Person t={t} x={420} y={880} s={1.3} color={WOMAN} female ph={0.2} />
            <Person t={t} x={1500} y={880} s={1.3} color={WOMAN} female dir={-1} ph={1.4} />
          </Svg>
        </Sc>

        {/* e1〜e4：理想は予測しない（N11） */}
        <Sc w={g.E1}>
          <Label o={ap(S('e1') - 0.1, E('e1') + 0.3)} x={960} y={380} text={<>「優しい人がいい」は、<span style={{color: C.key}}>建前？嘘？</span></>} size={70} />
          <RecordCard t={t} t0={S('e2') - 0.1} no="" rows={[['年', '2008'], ['方法', 'スピードデート'], ['比較', '事前の理想と実際']]} x={110} y={200} width={660} title="調査記録" />
          {(() => {
            const o = ap(S('e2') + 1.0, 1e9);
            const br = ramp(t, S('e3') + 2.6, S('e3') + 3.4);
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 900, top: 230, width: 380, padding: '26px 30px', border: `2px solid ${C.gold}`, borderRadius: 10, background: 'rgba(8,10,20,0.8)', transform: `rotate(${-2 + Math.sin(t) * 0.6}deg)`}}>
                  <div style={{fontFamily: SANS, fontSize: 30, color: C.dim}}>事前の理想</div>
                  {['見た目', '経済力'].map((s, i) => (
                    <div key={i} style={{fontFamily: SERIF, fontSize: 46, color: C.ink, marginTop: 12, opacity: ramp(t, S('e2') + 3 + i * 0.6, S('e2') + 3.5 + i * 0.6)}}>・{s}</div>
                  ))}
                </div>
                <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
                  <g opacity={ramp(t, S('e3') + 0.4, S('e3') + 1.2)}>
                    <path d={`M1370,400 L${1440 - 12 * br},400`} stroke={C.goldHi} strokeWidth={6} />
                    <path d={`M${1480 + 12 * br},400 L1600,400 M1580,380 L1604,400 L1580,420`} stroke={C.goldHi} strokeWidth={6} fill="none" />
                    <text x={1460} y={420} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill={C.crimsonHi} opacity={br}>✕</text>
                    <Person t={t} x={1670} y={600} s={1.0} color={MAN} ph={0.3} />
                    <Person t={t} x={1750} y={600} s={0.95} color={OTHER} ph={1.3} />
                  </g>
                </svg>
                <Label o={ramp(t, S('e3') + 0.6, S('e3') + 1.2)} x={1700} y={640} text="実際に惹かれた相手" size={32} font={SANS} />
                <Label o={br} x={1460} y={470} text="予測できない" size={40} color={C.crimsonHi} font={SANS} />
              </AbsoluteFill>
            ) : null;
          })()}
        </Sc>

        {/* e5〜e8：嘘ではない・思いやり・足りないピース */}
        <Sc w={g.E2}>
          <Label o={ap(S('e5') - 0.1, E('e5') + 0.3)} x={960} y={380} text={<>「優しい人がいい」は、<span style={{color: C.key}}>嘘ではない</span></>} size={70} />
          {(() => {
            const o = ap(S('e6') - 0.1, S('e8') - 0.1);
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 420, top: 210}}>
                  <div style={{position: 'relative'}}>
                    <Flask t={t} fill={0.3 + 0.4 * ramp(t, S('e6'), E('e6'))} swirl={0.4} scale={0.7} />
                  </div>
                </div>
                <Label o={1} x={640} y={180} text="思いやり → 魅力 ↑" size={46} color={PINK} font={SANS} />
                {(() => {
                  const ob = ramp(t, S('e7') - 0.2, S('e7') + 0.3);
                  const wob = Math.sin(t * 6) * 0.08;
                  return (
                    <div style={{position: 'absolute', left: 1200, top: 330, opacity: ob}}>
                      <div style={{width: 280, height: 140, borderRadius: 70, border: `4px solid rgba(243,236,224,0.6)`, background: 'rgba(8,10,20,0.8)', position: 'relative'}}>
                        <div style={{position: 'absolute', left: 14 + 10 * (0.1 + wob), top: 14, width: 104, height: 104, borderRadius: 52, background: 'rgba(243,236,224,0.5)'}} />
                      </div>
                      <div style={{fontFamily: SANS, fontSize: 38, color: C.ink, marginTop: 24, textAlign: 'center', width: 280}}>恋のスイッチ</div>
                      <div style={{fontFamily: SANS, fontSize: 32, color: C.crimsonHi, textAlign: 'center', width: 280}}>OFF のまま</div>
                    </div>
                  );
                })()}
              </AbsoluteFill>
            ) : null;
          })()}
          {(() => {
            const o = ap(S('e8') - 0.1, 1e9);
            const ps: [string, number, number][] = [['自信', 0, -230], ['主導', 280, 0], ['深掘り', 0, 230], ['笑い', -280, 0]];
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 960 - 120, top: 470 - 120, width: 240, height: 240, borderRadius: 120, border: `3px solid ${PINK}`, background: 'rgba(255,122,168,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 56, color: C.ink}}>優しさ</div>
                {ps.map(([s, dx, dy], i) => {
                  const p = ramp(t, S('e8') + 2.0 + i * 0.7, S('e8') + 2.8 + i * 0.7);
                  return (
                    <div key={i} style={{position: 'absolute', left: 960 + dx * (1 + (1 - p) * 0.8) - 110, top: 470 + dy * (1 + (1 - p) * 0.8) - 50, width: 220, height: 100, borderRadius: 16, border: `3px solid ${C.gold}`, background: 'rgba(217,179,106,0.22)', opacity: p,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 48, color: C.goldHi}}>{s}</div>
                  );
                })}
              </AbsoluteFill>
            ) : null;
          })()}
        </Sc>

        {/* e9〜e11：視点を引く・現代の正しさと、脳の惹かれる仕組みのズレ */}
        <Sc w={g.E3} z={-0.06}>
          <Svg>
            {(() => {
              const o = 1 - ramp(t, S('e11') - 0.3, S('e11') + 0.3);
              const r = rng(11);
              const ps = Array.from({length: 40}, (_, i) => ({x: 180 + (i % 10) * 175 + r() * 40, y: 420 + Math.floor(i / 10) * 140, f: r() > 0.5}));
              return (
                <g opacity={o}>
                  {ps.map((p, i) => (
                    <Person key={i} t={t} x={p.x} y={p.y} s={0.55} color={i === 17 ? MAN : `rgba(243,236,224,0.25)`} female={p.f && i !== 17} ph={i * 0.7} />
                  ))}
                  {(() => {
                    const p = ps[17];
                    return <circle cx={p.x} cy={p.y - 60} r={80 + 6 * Math.sin(t * 3)} fill="none" stroke={C.goldHi} strokeWidth={3} opacity={ramp(t, S('e10'), S('e10') + 0.6)} />;
                  })()}
                </g>
              );
            })()}
            {(() => {
              const o = ap(S('e11') - 0.1, 1e9);
              const p = ramp(t, S('e11') + 0.6, S('e11') + 3.2);
              const x1 = 200 + 1500 * p;
              return (
                <g opacity={o}>
                  <path d={`M200,500 L600,500 Q900,500 ${x1},${500 - 200 * p}`} stroke={BLUE} strokeWidth={8} fill="none" />
                  <path d={`M200,520 L600,520 Q900,520 ${x1},${520 + 200 * p}`} stroke={PINK} strokeWidth={8} fill="none" />
                  <line x1={x1 - 30} x2={x1 - 30} y1={510 - 190 * p} y2={510 + 190 * p} stroke={C.goldHi} strokeWidth={3} strokeDasharray="8 8" opacity={p} />
                </g>
              );
            })()}
          </Svg>
          <Label o={ap(S('e10') + 0.6, S('e11') - 0.2)} x={960} y={200} text="誠実で優しい男性ほど、苦戦する" size={52} />
          <Label o={ap(S('e11') + 0.8, 1e9)} x={1300} y={170} text="現代で「正しい」とされる振る舞い" size={40} color={BLUE} font={SANS} />
          <Label o={ap(S('e11') + 1.6, 1e9)} x={1300} y={800} text="脳が数万年かけて作った「惹かれる仕組み」" size={40} color={PINK} font={SANS} />
        </Sc>

        {/* e12〜e13：評価される振る舞い・数万年前のままの設計図 */}
        <Sc w={g.E4}>
          {['波風を立てない', '相手に合わせる', '返信は早く', '丁寧に共感する'].map((s, i) => (
            <Chip key={i} o={ap(S('e12') + 1.0 + i * 0.9, S('e13') - 0.1)} x={i % 2 ? 1320 : 600} y={260 + Math.floor(i / 2) * 140} text={s} mark="✓" size={46} color={BLUE} />
          ))}
          <Label o={ap(S('e12') + 4.6, S('e13') - 0.1)} x={960} y={600} text="今の職場・人間関係では、評価される" size={44} font={SANS} color={C.dim} />
          {(() => {
            const o = ap(S('e13') - 0.1, 1e9);
            const p = ramp(t, S('e13') + 0.3, S('e13') + 3.0);
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <svg width={W} height={H} style={{position: 'absolute'}}>
                  <line x1={240} x2={1680} y1={560} y2={560} stroke="rgba(243,236,224,0.5)" strokeWidth={4} />
                  {Array.from({length: 37}, (_, i) => {
                    const x = 240 + ((i * 40 + t * 40) % 1440);
                    return <line key={i} x1={x} x2={x} y1={548} y2={572} stroke="rgba(243,236,224,0.35)" strokeWidth={2} />;
                  })}
                  <rect x={240} y={545} width={1440 * p} height={30} rx={15} fill="rgba(217,179,106,0.3)" />
                  <circle cx={240 + 1440 * p} cy={560} r={16} fill={C.goldHi} />
                  <rect x={180} y={300} width={260} height={190} rx={8} fill="rgba(127,216,255,0.08)" stroke={BLUE} strokeWidth={3} strokeDasharray="10 8" />
                  {[0, 1, 2, 3].map((k) => <line key={k} x1={210} x2={410} y1={340 + k * 36} y2={340 + k * 36} stroke={BLUE} strokeWidth={2} opacity={0.6} />)}
                </svg>
                <Label o={1} x={310} y={600} text="数万年前" size={40} font={SANS} />
                <Label o={ramp(t, S('e13') + 2.6, S('e13') + 3.2)} x={1680} y={600} text="今" size={40} font={SANS} />
                <Label o={1} x={310} y={230} text="脳の設計図" size={40} color={BLUE} font={SANS} />
                <Label o={ramp(t, S('e13') + 2.4, S('e13') + 3.0)} x={1000} y={400} text="アップデートされていない" size={52} color={C.key} />
              </AbsoluteFill>
            ) : null;
          })()}
        </Sc>

        {/* e14〜e15：古いOSの上で動く新しいアプリ（進化のミスマッチ） */}
        <Sc w={g.E5}>
          {(() => {
            const gl = Math.sin(t * 11) > 0.6 ? 1 : 0;
            const pa = ramp(t, S('e14') + 0.2, S('e14') + 1.2), po = ramp(t, S('e14') + 1.6, S('e14') + 2.6);
            return (
              <>
                <div style={{position: 'absolute', left: 460, top: 640, width: 1000, height: 170, borderRadius: 14, opacity: po, background: 'linear-gradient(180deg, #4a3a2a, #2a2018)', border: '3px solid #8a6f4e',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 52, color: '#e8d2a8', letterSpacing: 4}}>
                  古いOS：太古の本能
                </div>
                <div style={{position: 'absolute', left: 610, top: 230 + 6 * Math.sin(t * 2), width: 700, height: 360, borderRadius: 24, opacity: pa, background: 'rgba(20,30,52,0.92)', border: `3px solid ${BLUE}`,
                  transform: `translateX(${gl * 10}px)`, boxShadow: `0 0 30px ${BLUE}55`}}>
                  <div style={{height: 54, borderBottom: `2px solid ${BLUE}66`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 24}}>
                    {[0, 1, 2].map((k) => <div key={k} style={{width: 18, height: 18, borderRadius: 9, background: k ? 'rgba(127,216,255,0.4)' : C.crimsonHi}} />)}
                    <span style={{fontFamily: SANS, fontSize: 28, color: C.dim, marginLeft: 14}}>アプリ</span>
                  </div>
                  <div style={{fontFamily: SERIF, fontSize: 52, color: C.ink, textAlign: 'center', marginTop: 70}}>現代の正しいマナー</div>
                  <div style={{fontFamily: SANS, fontSize: 34, color: C.key, textAlign: 'center', marginTop: 40, opacity: 0.5 + 0.5 * Math.sin(t * 5)}}>⚠ 噛み合わない</div>
                  {gl > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 160, height: 10, background: 'rgba(255,122,46,0.5)'}} />}
                </div>
              </>
            );
          })()}
        </Sc>

        {/* e16〜e17：価値が低いのでも、優しさが間違いでもない → サインが乗っていない */}
        <Sc w={g.E6}>
          <Chip o={ap(S('e16') + 0.8, S('e17') - 0.1)} x={960} y={280} text="人間としての価値が低い" mark="✕" size={48} color={C.crimsonHi} />
          <Chip o={ap(S('e16') + 2.6, S('e17') - 0.1)} x={960} y={440} text="優しさが間違っている" mark="✕" size={48} color={C.crimsonHi} />
          {(() => {
            const o = ap(S('e17') - 0.2, 1e9);
            return o > 0 ? (
              <AbsoluteFill style={{opacity: o}}>
                <div style={{position: 'absolute', left: 560, top: 600, width: 800, height: 150, borderRadius: 14, background: 'rgba(255,122,168,0.25)', border: `3px solid ${PINK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontSize: 56, color: C.ink}}>優しさ（土台）</div>
                <div style={{position: 'absolute', left: 560, top: 400, width: 800, height: 150, borderRadius: 14, border: `3px dashed ${C.gold}`, opacity: 0.5 + 0.4 * Math.sin(t * 3), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 40, color: C.goldHi}}>異性として反応するサイン</div>
              </AbsoluteFill>
            ) : null;
          })()}
        </Sc>

        {/* z1〜z3：答え */}
        <Sc w={g.Z1}>
          <Label o={ap(S('z1') - 0.1, E('z2') + 0.3)} x={960} y={330} text="なぜ「いい人」は、恋愛対象にならないのか" size={66} />
          <Label o={ap(S('z2') + 0.2, E('z2') + 0.3)} x={960} y={470} text={<span style={{textDecoration: 'line-through', textDecorationColor: C.crimsonHi}}>優しいから</span>} size={60} color={C.dim} />
        </Sc>

        {/* z4〜z15：2つの会話の比較 */}
        <Sc w={g.Z2} dx={14} z={0.02}>
          {(() => {
            const L5 = ['好意を最初から全部見せる', '共感だけを返す', '決めることを相手に丸投げ', '愚痴を聞き続ける', '相手の話に笑うだけ'];
            const R5 = ['好意は少しずつ見せる', '好き嫌いを伝え、段取りを引き受ける', '相手の話に深く入っていく', 'その人の話を引き出し、打ち明け合う', '相手を笑わせる'];
            const lo = 1 - 0.45 * ramp(t, S('z10'), S('z10') + 0.6);
            const col = (x: number, head: string, items: string[], ids: string[], hid: string, color: string, mark: string, o: number) => (
              <div style={{position: 'absolute', left: x, top: 150, width: 800, opacity: o}}>
                <div style={{fontFamily: SERIF, fontSize: 54, color, textAlign: 'center', paddingBottom: 18, borderBottom: `3px solid ${color}`, opacity: ramp(t, S(hid) - 0.1, S(hid) + 0.5)}}>{head}</div>
                {items.map((s, i) => {
                  const p = ramp(t, S(ids[i]) - 0.1, S(ids[i]) + 0.4);
                  return (
                    <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: SERIFB, fontSize: 40, color: C.ink, marginTop: 34, opacity: p, transform: `translateX(${(1 - p) * -30}px)`}}>
                      <span style={{color, fontFamily: SANS, fontSize: 40}}>{mark}</span>
                      {s}
                    </div>
                  );
                })}
              </div>
            );
            return (
              <>
                {col(110, '恋愛対象から外れる会話', L5, ['z5', 'z6', 'z7', 'z8', 'z9'], 'z4', C.crimsonHi, '✕', lo)}
                {col(1010, '異性として記憶に残る会話', R5, ['z11', 'z12', 'z13', 'z14', 'z15'], 'z10', C.goldHi, '◯', ramp(t, S('z10') - 0.2, S('z10') + 0.3))}
                <div style={{position: 'absolute', left: 959, top: 170, width: 2, height: 620, background: 'linear-gradient(180deg, transparent, rgba(243,236,224,0.4), transparent)'}} />
              </>
            );
          })()}
        </Sc>

        {/* z16〜z18：冒頭の夜の改札 */}
        <Sc w={g.Z3}>
          <Svg>
            <Crowd t={t} y={900} n={6} o={0.12} seed={5} />
            <Gates t={t} x0={300} x1={1620} y={900} />
            <Person t={t} x={696} y={900} s={1.6} color={MAN} />
            <Person t={t} x={960} y={900} s={1.5} color={WOMAN} female dir={-1} ph={0.6} tilt={-5} />
          </Svg>
          <Label o={ap(S('z16'), S('z18') - 0.2)} x={960} y={200} text="冒頭の夜" size={52} color={C.dim} />
          <Bubble o={ap(S('z18') - 0.1, E('z18') + 0.4)} x={960} y={240} text="「今日はありがとう。ほんとに、いい人だよね」" color={PINK} size={42} tail="r" />
        </Sc>

        {/* z19〜z20：2つの別れ方（左右に並べる） */}
        <Sc w={g.Z4} dx={0} z={0.02}>
          {(() => {
            const pa = ramp(t, S('z19') - 0.2, S('z19') + 0.4), pb = ramp(t, S('z20') - 0.2, S('z20') + 0.4);
            const leave = ramp(t, E('z19') - 0.4, E('z19') + 1.6);
            return (
              <>
                <div style={{position: 'absolute', left: 959, top: 120, width: 2, height: 800, background: 'rgba(243,236,224,0.3)', opacity: pb}} />
                <AbsoluteFill style={{opacity: pa * (1 - 0.45 * pb)}}>
                  <Svg>
                    <Gates t={t} x0={120} x1={840} y={900} />
                    <Person t={t} x={240} y={900} s={1.35} color={MAN} />
                    <Person t={t} x={480 + leave * 240} y={900} s={1.3} color={WOMAN} female walk={leave > 0.02 && leave < 0.98} ph={0.6} o={1 - 0.6 * leave} />
                  </Svg>
                  <Label o={1} x={480} y={140} text="すべてを差し出して終わる" size={36} color={C.dim} font={SANS} />
                  <Bubble o={ap(S('z19') + 0.4, 1e9)} x={420} y={240} text="「こちらこそ、またいつでも誘って」" size={36} tail="l" color="rgba(243,236,224,0.5)" />
                </AbsoluteFill>
                <AbsoluteFill style={{opacity: pb}}>
                  <Svg>
                    <Gates t={t} x0={1080} x1={1800} y={900} />
                    <Person t={t} x={1200} y={900} s={1.35} color={MAN} />
                    <Person t={t} x={1440} y={900} s={1.3} color={WOMAN} female dir={-1} ph={0.6} tilt={-8 * ramp(t, E('z20') - 1.4, E('z20'))} laugh={0.25 * ramp(t, E('z20') - 1.4, E('z20'))} />
                    <circle cx={1444} cy={620} r={90 + 8 * Math.sin(t * 3)} fill={C.gold} opacity={0.12 * ramp(t, E('z20') - 1.4, E('z20'))} style={{filter: 'blur(20px)'}} />
                  </Svg>
                  <Label o={1} x={1440} y={140} text="主導と余白を残して別れる" size={36} color={C.goldHi} font={SANS} />
                  <Bubble o={ap(S('z20') + 0.2, 1e9)} x={1440} y={230} w={780} text={<>「こちらこそ。さっきの話、<br />まだ続きがあるでしょ。<br />次はそれを聞かせて」</>} size={38} tail="l" />
                </AbsoluteFill>
              </>
            );
          })()}
        </Sc>

        {/* z21〜z22：本能のプログラムと、仕組みが見えること */}
        <Sc w={g.Z5}>
          {(() => {
            const rows = ['if (出会いの初期) 慎重になる', 'if (深掘りの質問) また会いたい', 'if (笑わせてくれる) 惹かれる', 'if (自分の話をする) 報酬系が働く', 'if (共感だけ) 魅力は上がらない'];
            return (
              <div style={{position: 'absolute', left: 460, top: 200, width: 1000, height: 460, overflow: 'hidden', borderRadius: 16, border: `2px solid ${C.gold}`, background: 'rgba(8,10,20,0.85)'}}>
                <div style={{position: 'relative', zIndex: 2, background: 'rgb(8,10,20)', fontFamily: SANS, fontSize: 30, color: C.gold, padding: '16px 26px', borderBottom: `1px solid ${C.gold}66`}}>本能のプログラム　🔒 書き換え不可</div>
                <div style={{position: 'relative', zIndex: 1, transform: `translateY(${-((t * 30) % 360)}px)`}}>
                  {[...rows, ...rows].map((s, i) => (
                    <div key={i} style={{fontFamily: 'monospace, ' + SANS, fontSize: 34, color: i % 5 === 4 ? C.crimsonHi : C.dim, height: 72, lineHeight: '72px', padding: '0 30px'}}>{s}</div>
                  ))}
                </div>
              </div>
            );
          })()}
          <Label o={ap(S('z22') + 0.2, 1e9)} x={960} y={720} text={<>優しさが、相手の脳に<span style={{color: C.key}}>どう届いているか</span></>} size={50} />
        </Sc>

        {/* z23〜z25：恋にも欲にも、化学がある */}
        <Sc w={g.Z6}>
          {(() => {
            const p1 = ramp(t, S('z23') - 0.2, S('z23') + 0.4), p2 = ramp(t, S('z23') + 0.4, S('z23') + 1.0), p3 = ramp(t, S('z23') + 1.0, S('z23') + 1.6);
            const fm = 1 - ramp(t, S('z24') - 0.3, S('z24') + 0.3);
            const glyph = (s: string, p: number, c: string, sz = 150) => (
              <span style={{display: 'inline-block', fontFamily: SERIF, fontSize: sz, color: c, opacity: p, margin: '0 18px', textShadow: `0 0 30px ${c}`}}>{s}</span>
            );
            return (
              <>
                <AbsoluteFill style={{opacity: fm, alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{textAlign: 'center', marginTop: -60}}>
                    <div>
                      {glyph('恋', p1, C.crimsonHi)}
                      {glyph('＋', p2, C.ink, 100)}
                      {glyph('欲', p2, C.goldHi)}
                      {glyph('→', p3, C.goldHi, 110)}
                      {glyph('？', p3, C.ink)}
                    </div>
                    <div style={{fontFamily: SERIF, fontSize: 84, color: '#fff', letterSpacing: 8, marginTop: 40, opacity: p3, textShadow: '0 0 28px rgba(255,214,150,0.5)'}}>
                      恋にも欲にも、<span style={{color: C.key}}>化学</span>がある
                    </div>
                  </div>
                </AbsoluteFill>
                <AbsoluteFill style={{opacity: ramp(t, S('z24') - 0.2, S('z24') + 0.6)}}>
                  <div style={{position: 'absolute', left: 960 - 450, top: 120}}>
                    <div style={{position: 'relative'}}>
                      <Flask t={t} fill={0.5 + 0.1 * Math.sin(t)} swirl={0.6} scale={0.9} />
                    </div>
                  </div>
                  <Label o={ramp(t, S('z24') + 2.0, S('z24') + 2.6)} x={380} y={420} text="心理学" size={60} color={PINK} />
                  <Label o={ramp(t, S('z24') + 2.6, S('z24') + 3.2)} x={1540} y={420} text="脳科学" size={60} color={C.goldHi} />
                </AbsoluteFill>
              </>
            );
          })()}
        </Sc>

        {/* エンドカード（チャンネル名・反応式・チャンネル登録。クレジットと小さなラベルは出さない） */}
        {t >= gEnd[0] && (
          <AbsoluteFill style={{opacity: ramp(t, gEnd[0], gEnd[0] + 0.8), alignItems: 'center', justifyContent: 'center'}}>
            {(() => {
              const pBtn = ramp(t, S('end') + 0.8, S('end') + 1.6);
              const press = fadeWin(t, S('end') + 2.6, S('end') + 3.4, 0.2);
              return (
                <div style={{textAlign: 'center', marginTop: -40}}>
                  <div style={{fontFamily: SERIF, fontSize: 140, color: '#fff', letterSpacing: 14, marginTop: 20, textShadow: '0 0 40px rgba(255,190,120,0.45)', transform: `scale(${1 + 0.02 * ramp(t, S('end'), duration)})`}}>
                    恋と欲の<span style={{color: C.key}}>化学</span>
                  </div>
                  <div style={{marginTop: 18, fontFamily: SERIF, fontSize: 64, letterSpacing: 6}}>
                    <span style={{color: C.crimsonHi}}>恋</span>
                    <span style={{color: C.ink, margin: '0 20px'}}>＋</span>
                    <span style={{color: C.goldHi}}>欲</span>
                    <span style={{color: C.goldHi, margin: '0 20px'}}>→</span>
                    <span style={{color: C.ink}}>？</span>
                  </div>
                  <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 22, padding: '22px 56px', borderRadius: 60, background: `linear-gradient(90deg, ${C.crimson}, ${C.crimsonHi})`, boxShadow: `0 0 ${30 + 30 * press}px ${C.crimsonHi}`, opacity: pBtn}}>
                    <svg width={44} height={44} viewBox="-22 -22 44 44">
                      <path d="M-10,-14 L14,0 L-10,14 Z" fill="#fff" />
                    </svg>
                    <span style={{fontFamily: SANS, fontSize: 52, color: '#fff', letterSpacing: 8}}>チャンネル登録</span>
                  </div>
                </div>
              );
            })()}
          </AbsoluteFill>
        )}
      </AbsoluteFill>

      {/* 強調テロップ（動かさない） */}
      {TT.map((x) => (
        <Telop key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} size={x.size ?? 100} y={x.y ?? 420} />
      ))}

      <Subs t={t} subs={subs} telops={telops} />
      {/* 冒頭はフェードイン、最後は暗転 */}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.6), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu5B: React.FC<BodyBProps> = (p) => <BodyB {...p} />;
