// 恋と欲の化学 rikutsu-006「その脈ありサイン、男だけが読み違えている」後半（第3章・第4章・結び・エンドカード）。
// 社長 2026-12-06「動画制作をお願いします。動画のアニメーションは毎回同じで見ている人が単調と感じないように最高のエンタメ作品に仕上げて」。
// 台本 v4（03_script_narration.txt 82〜147行目）。文ごとの時間は episodes/rikutsu-006-misread-signals/video/partB_timeline.json。
// 単調さを避ける作り：場面ごとに絵の発想（レーダー・バー・会議・レシート・天秤・LINE 2画面・俯瞰・心電図・扉・盾…）とカメラ（寄る・引く・流す・
// 振り込み・ピント送り・傾け）を変え、山場では画面を一瞬揺らし光らせる。強調テロップは型（明朝・判子・警告・札・問い）を続けて同じにしない。
// 絵はすべて SVG/HTML の自作（外部の画像・素材なし）。画面の事実は 01_research.md（S01〜S09）の出典付きのものと台本の語だけ。
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SERIF, SANS, W, H, cl, ramp, fadeWin, rng, useFonts, LabBackground, Flask, Subs, Line, Sub, TelopWin} from '../rikutsu/Intro';

export type Body6BProps = {duration: number; lines: Line[]; subs: Sub[]};

const SERIFB = 'RSerifB, serif';
const PINK = '#ff7aa8';
const BLUE = '#7fd8ff';
const GREEN = '#7dffb0';
const MAN = 'rgba(217,179,106,0.92)';
const WOMAN = 'rgba(255,122,168,0.9)';
const OTHER = 'rgba(127,216,255,0.75)';
const GRAY = 'rgba(150,160,185,0.8)';

// ハート（中心が原点、s は幅のおよそ）
const heartD = (s: number) =>
  `M0,${s * 0.42} C${-s * 0.66},${s * 0.02} ${-s * 0.58},${-s * 0.56} 0,${-s * 0.2} C${s * 0.58},${-s * 0.56} ${s * 0.66},${s * 0.02} 0,${s * 0.42} Z`;

// 心電図の1拍（ph は 0〜220 の位置）
const beat = (ph: number) => (ph > 88 && ph < 98 ? -0.22 : ph >= 98 && ph < 106 ? 1 : ph >= 106 && ph < 114 ? -0.55 : ph >= 114 && ph < 126 ? 0.12 : 0);
const ecgPath = (x0: number, x1: number, y: number, amp: (x: number) => number, off: number, period = 220) => {
  let d = '';
  for (let x = x0; x <= x1; x += 5) {
    const u = (((x + off) % period) + period) % period;
    d += `${x === x0 ? 'M' : 'L'}${x},${(y - beat((u * 220) / period) * amp(x)).toFixed(1)} `;
  }
  return d;
};

// ---------- 人と小物 ----------
const Person: React.FC<{t: number; x: number; y: number; s?: number; color: string; female?: boolean; ph?: number; nod?: number; laugh?: number; dir?: 1 | -1; o?: number; walk?: boolean; seated?: boolean; tilt?: number; wave?: number; lean?: number}> = ({
  t, x, y, s = 1, color, female, ph = 0, nod = 0, laugh = 0, dir = 1, o = 1, walk, seated, tilt = 0, wave = 0, lean = 0,
}) => {
  const sw = walk ? Math.sin(t * 4.2 + ph) : Math.sin(t * 1.3 + ph) * 0.14;
  const bob = walk ? Math.abs(Math.cos(t * 4.2 + ph)) * 4 : Math.sin(t * 2 + ph) * 2.5;
  const lj = laugh * Math.abs(Math.sin(t * 13 + ph)) * 5;
  const head = nod * Math.sin(t * 5.5 + ph) * 9 + tilt + laugh * Math.sin(t * 13 + ph) * 5 + Math.sin(t * 0.9 + ph) * 2;
  const arm = wave > 0 ? -150 + 22 * wave * Math.sin(t * 8 + ph) : -sw * 18 + Math.sin(t * 1.7 + ph) * 5;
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
      <g transform={`rotate(${lean},0,-58)`}>
        {female ? <path d="M-30,-58 L-16,-140 L16,-140 L30,-58 Z" fill={color} /> : <rect x={-22} y={-142} width={44} height={86} rx={16} fill={color} />}
        <g transform={`rotate(${arm},0,-130)`}>
          <rect x={-7} y={-132} width={14} height={62} rx={7} fill={color} opacity={0.85} />
        </g>
        <g transform={`rotate(${head},0,-146)`}>
          <circle cx={4} cy={-168} r={22} fill={color} />
          {female && <path d="M-20,-176 Q-6,-200 22,-182 Q24,-150 -8,-140 Q-24,-150 -20,-176 Z" fill={color} />}
        </g>
      </g>
    </g>
  );
};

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

const Chip: React.FC<{o: number; x: number; y: number; text: React.ReactNode; color?: string; size?: number; mark?: '✓' | '✕' | ''}> = ({o, x, y, text, color = C.gold, size = 38, mark = ''}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', padding: '12px 30px', borderRadius: 40, border: `2px solid ${color}`, background: 'rgba(8,10,20,0.78)', fontFamily: SANS, fontSize: size, color: C.ink, letterSpacing: 2}}>
      {mark && <span style={{color: mark === '✓' ? GREEN : C.crimsonHi, marginRight: 14}}>{mark}</span>}
      {text}
    </div>
  );
};

const Label: React.FC<{o: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; font?: string}> = ({o, x, y, text, size = 40, color = C.ink, font = SERIF}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: o, whiteSpace: 'nowrap', fontFamily: font, fontSize: size, color, letterSpacing: 3, textShadow: '0 0 18px rgba(0,0,0,0.8)'}}>{text}</div>
  );

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {children}
  </svg>
);

// スマホ（x は中心、y は上端）
const Phone: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; title?: string; children: React.ReactNode}> = ({x, y, w = 440, h = 780, o = 1, title, children}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, borderRadius: 54, border: '4px solid rgba(243,236,224,0.55)', background: 'linear-gradient(180deg, #0f1628, #070a14)', boxShadow: '0 0 50px rgba(127,216,255,0.15)', overflow: 'hidden'}}>
      <div style={{width: 130, height: 26, borderRadius: 13, background: '#000', margin: '14px auto 0'}} />
      {title && <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 28, color: C.dim, marginTop: 12, letterSpacing: 2, borderBottom: '1px solid rgba(243,236,224,0.15)', paddingBottom: 14}}>{title}</div>}
      <div style={{padding: '22px 24px'}}>{children}</div>
    </div>
  );

// LINE の吹き出し
const Msg: React.FC<{o: number; side: 'l' | 'r'; text: React.ReactNode; size?: number; color?: string}> = ({o, side, text, size = 32, color}) =>
  o <= 0 ? null : (
    <div style={{display: 'flex', justifyContent: side === 'l' ? 'flex-start' : 'flex-end', marginBottom: 18, opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
      <div style={{maxWidth: '86%', padding: '16px 22px', borderRadius: 26, borderTopLeftRadius: side === 'l' ? 6 : 26, borderTopRightRadius: side === 'r' ? 6 : 26,
        background: color ?? (side === 'l' ? 'rgba(243,236,224,0.92)' : 'rgba(125,255,176,0.9)'), color: '#10131c', fontFamily: SANS, fontSize: size, lineHeight: 1.45}}>
        {text}
      </div>
    </div>
  );

// 章の扉（下で脈が打つ）
const ChapterCard: React.FC<{t: number; a: number; b: number; no: string; title: string[]; size?: number; color?: string}> = ({t, a, b, no, title, size = 80, color = C.crimsonHi}) => {
  const o = fadeWin(t, a, b, 0.5);
  if (o <= 0) return null;
  const p1 = ramp(t, a, a + 0.7), p2 = ramp(t, a + 0.4, a + 1.2), ln = ramp(t, a + 0.1, a + 1.6);
  const x0 = 360, x1 = 360 + 1200 * ln;
  return (
    <AbsoluteFill style={{opacity: o, alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.03 * ramp(t, a, b)})`}}>
      <div style={{textAlign: 'center', marginTop: -90}}>
        <div style={{fontFamily: SANS, fontSize: 34, letterSpacing: 16, color: C.gold, opacity: p1}}>{no}</div>
        {title.map((s, i) => (
          <div key={i} style={{marginTop: i ? 0 : 30, fontFamily: SERIF, fontSize: size, color: C.ink, letterSpacing: 6, lineHeight: 1.35, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`, textShadow: '0 0 30px rgba(255,190,120,0.3)'}}>{s}</div>
        ))}
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={ecgPath(x0, Math.max(x0 + 5, x1), 760, () => 70, -t * 300)} stroke={color} strokeWidth={4} fill="none" style={{filter: `drop-shadow(0 0 10px ${color})`}} />
        <circle cx={x1} cy={760} r={8} fill={color} opacity={ln < 1 ? 1 : 0.5 + 0.5 * Math.sin(t * 6)} />
      </svg>
    </AbsoluteFill>
  );
};

// 強調テロップ（型を変える。暗い帯・黒枠なし、要の語は赤〜オレンジ、動かさない）
type TType = 'serif' | 'stamp' | 'warn' | 'title' | 'question';
const Telop2: React.FC<{t: number; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number}> = ({t, a, b, parts, type, size = 104}) => {
  const o = fadeWin(t, a, b, 0.3);
  if (o <= 0) return null;
  const text = (
    <span>
      {parts.map(([s, k], i) => (
        <span key={i} style={k ? {color: C.key, textShadow: '0 0 34px rgba(255,90,30,0.65)'} : undefined}>{s}</span>
      ))}
    </span>
  );
  const base: React.CSSProperties = {fontFamily: SERIF, fontSize: size, letterSpacing: 6, color: C.ink, textShadow: '0 0 30px rgba(255,190,120,0.35)', whiteSpace: 'nowrap'};
  const stripes = <div style={{width: 980, height: 18, margin: '0 auto', background: `repeating-linear-gradient(45deg, ${C.crimsonHi} 0 22px, transparent 22px 44px)`, opacity: 0.85}} />;
  let inner: React.ReactNode;
  if (type === 'stamp')
    inner = <div style={{...base, display: 'inline-block', padding: '18px 56px', border: `8px solid ${C.crimsonHi}`, borderRadius: 18, transform: 'rotate(-4deg)', boxShadow: '0 0 40px rgba(255,59,85,0.45), inset 0 0 30px rgba(255,59,85,0.25)'}}>{text}</div>;
  else if (type === 'title')
    inner = <div style={{...base, display: 'inline-block', padding: '26px 70px', border: `3px solid ${C.goldHi}`, outline: `2px solid ${C.gold}`, outlineOffset: 12, borderRadius: 6, boxShadow: '0 0 40px rgba(255,217,138,0.3)'}}>{text}</div>;
  else if (type === 'warn')
    inner = (
      <div style={{display: 'inline-block'}}>
        {stripes}
        <div style={{...base, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, margin: '30px 0'}}>
          <svg width={110} height={100} viewBox="-55 -50 110 100" style={{opacity: 0.55 + 0.45 * Math.abs(Math.sin(t * 5))}}>
            <path d="M0,-44 L50,44 L-50,44 Z" fill="none" stroke={C.crimsonHi} strokeWidth={8} strokeLinejoin="round" />
            <rect x={-5} y={-14} width={10} height={34} rx={4} fill={C.crimsonHi} />
            <circle cx={0} cy={32} r={6} fill={C.crimsonHi} />
          </svg>
          {text}
        </div>
        {stripes}
      </div>
    );
  else if (type === 'question')
    inner = (
      <div style={{display: 'inline-block', textAlign: 'center'}}>
        <div style={{width: 150, height: 150, margin: '0 auto 26px', borderRadius: '50%', border: `5px solid ${C.goldHi}`, fontFamily: SERIF, fontSize: 104, lineHeight: '146px', color: C.goldHi, textShadow: '0 0 30px rgba(255,217,138,0.6)'}}>？</div>
        <div style={base}>{text}</div>
      </div>
    );
  else inner = <div style={base}>{text}</div>;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
      <div style={{marginTop: -90, textAlign: 'center'}}>{inner}</div>
    </AbsoluteFill>
  );
};

// カメラの動き（場面ごとに変える）
type Cam = 'push' | 'pull' | 'panL' | 'panR' | 'rise' | 'whip' | 'rack' | 'tilt';
const camStyle = (cam: Cam, t: number, a: number, b: number): React.CSSProperties => {
  const p = cl((t - a) / Math.max(1, b - a));
  const e = ramp(t, a, a + 0.6);
  switch (cam) {
    case 'push':
      return {transform: `scale(${1 + 0.08 * p})`};
    case 'pull':
      return {transform: `scale(${1.1 - 0.09 * p})`};
    case 'panL':
      return {transform: `scale(1.06) translateX(${50 - 100 * p}px)`};
    case 'panR':
      return {transform: `scale(1.06) translateX(${-50 + 100 * p}px)`};
    case 'rise':
      return {transform: `scale(1.05) translateY(${36 - 60 * p}px)`};
    case 'whip':
      return {transform: `translateX(${(1 - e) * 760}px) scale(${1 + 0.05 * p})`, filter: e < 0.99 ? `blur(${(1 - e) * 22}px)` : undefined};
    case 'rack': {
      const f = ramp(t, a + 0.2, a + 1.5);
      return {transform: `scale(${1.02 + 0.05 * p})`, filter: f < 0.99 ? `blur(${(1 - f) * 14}px)` : undefined};
    }
    case 'tilt':
      return {transform: `scale(1.07) rotate(${-1.2 + 2.4 * p}deg)`};
  }
};

// ---------- 本体 ----------
export const Body6B: React.FC<Body6BProps> = ({lines, subs, duration}) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const L = (id: string) => lines.find((l) => l.id === id)!;
  const S = (id: string) => L(id).start, E = (id: string) => L(id).end;
  const win = (a: string, b: string, pre = 0.45, post = 0.5) => [S(a) - pre, E(b) + post] as const;
  const ap = (a: number, b: number, fd = 0.3) => fadeWin(t, a, b, fd);
  const r = (a: number, d = 0.5) => ramp(t, a, a + d);
  const cnt = (a: number, b: number, v: number, from = 0) => Math.round(from + (v - from) * ramp(t, a, b));

  // 強調テロップ（1分に2回前後、型を続けて同じにしない）
  type TTx = {id: string; a: number; b: number; parts: [string, boolean][]; type: TType; size?: number};
  const TT: TTx[] = [
    {id: 'm6', a: S('m6') + 0.4, b: E('m6') + 0.6, parts: [['見抜く力が', false], ['低い', true]], type: 'stamp', size: 110},
    {id: 'm16', a: S('m16') + 2.8, b: E('m16') + 0.5, parts: [['サイン一覧は', false], ['役に立たない', true]], type: 'warn', size: 96},
    {id: 'k12', a: S('k12') - 0.1, b: E('k12') + 0.5, parts: [['相手が何を', false], ['差し出したか', true]], type: 'serif', size: 110},
    {id: 'k16', a: S('k16') + 3.4, b: E('k16') + 0.8, parts: [['脈あり度', false], ['ゼロ', true]], type: 'stamp', size: 124},
    {id: 'k20', a: S('k20') - 0.1, b: E('k20') + 1.0, parts: [['引き算', true], ['テスト', false]], type: 'title', size: 130},
    {id: 'k30', a: S('k30') + 0.3, b: E('k30') + 0.9, parts: [['本音は、引いたあとの', false], ['余白', true], ['に現れる', false]], type: 'serif', size: 92},
    {id: 'z4', a: S('z4') + 2.3, b: E('z4') + 0.5, parts: [['自分が', false], ['そう思いたいだけ', true], ['？', false]], type: 'question', size: 96},
    {id: 'z12', a: S('z12') + 2.8, b: E('z12') + 0.5, parts: [['もう、笑顔に', false], ['振り回されない', true]], type: 'serif', size: 100},
  ];
  const tel = (x: TTx) => fadeWin(t, x.a, x.b, 0.3);
  const dim = Math.max(0, ...TT.map(tel));

  // 山場：画面を一瞬押し込み、光らせる
  const kicks = [S('m14') + 2.5, E('m9') - 0.8, S('m16') + 2.6, S('k16') + 3.4, S('k20') - 0.1, S('k28') + 0.2, S('z4') + 2.2];
  const kick = Math.max(0, ...kicks.map((k) => (t >= k ? Math.exp(-(t - k) * 7) : 0)));
  const flash = Math.max(0, ...kicks.map((k) => (t >= k ? Math.exp(-(t - k) * 12) : 0)));

  const g = {
    M1: win('m1', 'm3'), M2: win('m4', 'm6'), M3: win('m7', 'm8'), M4: win('m9', 'm10'), M5: win('m11', 'm12'), M6: win('m13', 'm14'), M7: win('m15', 'm16', 0.45, 0.3),
    K1: win('k1', 'k3'), K2: win('k4', 'k6'), K3: win('k7', 'k7'), K4: win('k8', 'k10'), K5: win('k11', 'k12'), K6: win('k13', 'k14'), K7: win('k15', 'k16'), K8: win('k17', 'k18'),
    K9: win('k19', 'k22'), K10: win('k23', 'k25'), K11: win('k26', 'k28'), K12: win('k29', 'k30', 0.45, 0.3),
    Z1: win('z1', 'z3'), Z2: win('z4', 'z4'), Z3: win('z5', 'z6'), Z4: win('z7', 'z9'), Z5: win('z10', 'z10'), Z6: win('z11', 'z12'), Z7: win('z13', 'z15', 0.45, 0.3),
  };
  const gEnd = [S('end') - 0.3, duration] as const;

  // 画面に語りと同じ言葉を出している間は字幕を出さない
  const BIG: TelopWin[] = [
    {a: S('m9') + 2.2, b: E('m9') + 0.3, text: '「他の男とはこんなふうに飲まないよ」'},
    {a: S('k9') - 0.1, b: E('k9') + 0.3, text: '「すみません、今週は忙しくて。また今度ぜひ！」'},
    {a: S('k10') - 0.1, b: E('k10') + 0.3, text: '「今週は厳しいんですが、来週の木曜か金曜なら空いてます」'},
    {a: S('k20') - 0.1, b: E('k20') + 0.3, text: '引き算テスト'},
    {a: S('z6') - 0.1, b: E('z6') + 0.3, text: '「今度、部署のみんなであの店に行きませんか」'},
    {a: S('z13') - 0.1, b: E('z13') + 0.4, text: '恋にも欲にも、化学がある'},
  ];
  const telops: TelopWin[] = [...TT.map((x) => ({a: x.a, b: x.b, text: x.parts.map((p) => p[0]).join('')})), ...BIG];

  const Sc: React.FC<{w: readonly [number, number]; cam: Cam; children: React.ReactNode}> = ({w, cam, children}) => {
    const o = fadeWin(t, w[0], w[1], 0.5);
    return o > 0 ? (
      <AbsoluteFill style={{opacity: o}}>
        <AbsoluteFill style={camStyle(cam, t, w[0], w[1])}>{children}</AbsoluteFill>
      </AbsoluteFill>
    ) : null;
  };

  const stars = useMemo(() => {
    const q = rng(11);
    return Array.from({length: 120}, () => ({x: q() * 1920, y: q() * 420, s: 3 + q() * 7, ph: q() * 6, c: q() > 0.7 ? C.goldHi : 'rgba(200,220,255,0.9)'}));
  }, []);
  const crowd = useMemo(() => {
    const q = rng(5);
    return Array.from({length: 26}, () => ({x: 220 + q() * 1480, y: 170 + q() * 600, ph: q() * 6, v: 0.5 + q()}));
  }, []);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <LabBackground t={t + 300} warm={0.5} />

      <AbsoluteFill style={{opacity: 1 - 0.72 * dim, filter: dim > 0.01 ? `blur(${dim * 6}px)` : undefined, transform: `scale(${1 + 0.035 * kick})`}}>
        <ChapterCard t={t} a={S('c3') - 0.1} b={E('c3') + 0.2} no="第3章" title={['男性は「ない好意」を拾い、', '「本物の好意」を見逃している']} size={74} />
        <ChapterCard t={t} a={S('c4') - 0.1} b={E('c4') + 0.2} no="第4章" title={['「本物の脈あり」を見抜く、', '3つの判定基準']} size={80} color={C.goldHi} />
        <ChapterCard t={t} a={S('c9') - 0.1} b={E('c9') + 0.2} no="結び" title={['付箋のハートを、どう扱うか']} size={84} color={PINK} />

        {/* m1〜m3：ない好意を拾い、背中の本物を見逃す（ピント送り） */}
        <Sc w={g.M1} cam="rack">
          <Svg>
            <defs>
              <linearGradient id="cone6" x1="0" x2="1">
                <stop offset="0" stopColor={C.goldHi} stopOpacity={0.32} />
                <stop offset="1" stopColor={C.goldHi} stopOpacity={0} />
              </linearGradient>
            </defs>
            <path d="M880,420 L1760,160 L1760,840 Z" fill="url(#cone6)" opacity={r(S('m1'), 0.8)} />
            <Person t={t} x={800} y={840} s={1.75} color={MAN} />
            {[[1180, 330], [1460, 520], [1250, 720]].map(([x, y], i) => {
              const pa = S('m2') + 0.3 + i * 0.7, got = r(pa, 0.4);
              return (
                <g key={i} transform={`translate(${x},${y + Math.sin(t * 1.6 + i) * 10}) scale(${1 + 0.15 * got * Math.exp(-Math.max(0, t - pa) * 3)})`} opacity={r(S('m1') + 0.3 + i * 0.3, 0.6)}>
                  <circle r={90} fill={C.goldHi} opacity={0.18 * got} />
                  <path d={heartD(150)} fill={`rgba(255,217,138,${0.3 * got})`} stroke={C.goldHi} strokeWidth={4} strokeDasharray="12 9" />
                </g>
              );
            })}
            <g transform={`translate(330,${430 + Math.sin(t * 1.2) * 12}) scale(${1 + 0.07 * Math.sin(t * 6)})`} opacity={r(S('m3') - 0.2, 0.8)}>
              <circle r={160} fill={PINK} opacity={0.12} />
              <path d={heartD(190)} fill={PINK} style={{filter: `drop-shadow(0 0 22px ${PINK})`}} />
            </g>
          </Svg>
          <Label o={r(S('m2'), 0.6)} x={1380} y={110} text="ない好意を「拾う」" color={C.goldHi} size={46} />
          <Label o={r(S('m3') + 0.6, 0.5)} x={330} y={640} text="本物の好意は、スルー" color={PINK} size={44} />
        </Sc>

        {/* m4〜m6：2008年 インディアナ大学。レーダーが空振りし、本物を見逃す（寄る） */}
        <Sc w={g.M2} cam="push">
          {(() => {
            const cx = 560, cy = 500, R = 330, sw = (t * 1.7) % (Math.PI * 2);
            const blips = [
              {a: 0.7, r: 0.55, k: 'kind', i: 0}, {a: 2.2, r: 0.78, k: 'kind', i: 1}, {a: 3.7, r: 0.38, k: 'kind', i: 2},
              {a: 4.8, r: 0.66, k: 'love', i: 0}, {a: 1.5, r: 0.86, k: 'love', i: 1},
            ];
            const pm = ramp(t, S('m6') - 0.2, S('m6') + 1.4);
            return (
              <>
                <Svg>
                  <defs>
                    <radialGradient id="rad6">
                      <stop offset="0" stopColor="rgba(125,255,176,0.12)" />
                      <stop offset="1" stopColor="rgba(125,255,176,0.02)" />
                    </radialGradient>
                  </defs>
                  <g opacity={r(S('m4') - 0.3, 0.7)}>
                    <circle cx={cx} cy={cy} r={R} fill="url(#rad6)" stroke="rgba(125,255,176,0.5)" strokeWidth={3} />
                    {[0.33, 0.66].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="rgba(125,255,176,0.22)" strokeWidth={2} />)}
                    <path d={`M${cx - R},${cy} L${cx + R},${cy} M${cx},${cy - R} L${cx},${cy + R}`} stroke="rgba(125,255,176,0.18)" strokeWidth={2} />
                    {Array.from({length: 14}, (_, i) => {
                      const a0 = sw - i * 0.05;
                      return <path key={i} d={`M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)}`} stroke={GREEN} strokeWidth={4} opacity={0.6 * (1 - i / 14)} />;
                    })}
                    {blips.map((b, j) => {
                      const d = (((sw - b.a) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
                      const glow = Math.exp(-d * 1.4);
                      const x = cx + R * b.r * Math.cos(b.a), y = cy + R * b.r * Math.sin(b.a);
                      const col = b.k === 'kind' ? BLUE : PINK;
                      const missed = b.k === 'love' && t > S('m5') + 3.2;
                      return (
                        <g key={j} opacity={r(S('m4') + 0.8 + j * 0.25, 0.4)}>
                          <circle cx={x} cy={y} r={16 + 10 * glow} fill={col} opacity={missed ? 0.25 : 0.35 + 0.65 * glow} />
                          {b.k === 'kind' && t > S('m5') + 0.4 + b.i * 0.5 && (
                            <circle cx={x} cy={y} r={34} fill="none" stroke={C.crimsonHi} strokeWidth={4} opacity={r(S('m5') + 0.4 + b.i * 0.5, 0.3)} />
                          )}
                        </g>
                      );
                    })}
                  </g>
                </Svg>
                {blips.map((b, j) => {
                  const x = cx + R * b.r * Math.cos(b.a), y = cy + R * b.r * Math.sin(b.a);
                  if (b.k === 'kind') return <Chip key={j} o={r(S('m5') + 0.4 + b.i * 0.5, 0.3)} x={x} y={y + 40} text="好意！" color={C.crimsonHi} size={28} />;
                  return <Chip key={j} o={r(S('m5') + 3.2 + b.i * 0.4, 0.3)} x={x} y={y + 40} text="ただの愛想" color={GRAY} size={28} />;
                })}
                <div style={{position: 'absolute', left: 1080, top: 120, opacity: r(S('m4') - 0.2, 0.6), fontFamily: SERIF, color: C.ink}}>
                  <span style={{fontSize: 120, color: C.goldHi, textShadow: `0 0 26px ${C.gold}`}}>{cnt(S('m4'), S('m4') + 1.2, 2008, 1990)}</span>
                  <span style={{fontSize: 52, marginLeft: 10}}>年</span>
                  <div style={{fontSize: 46, marginTop: 6}}>インディアナ大学</div>
                  <div style={{fontFamily: SANS, fontSize: 32, color: C.dim, marginTop: 10}}>表情・しぐさ → 「ただの親切」？「恋愛感情」？</div>
                </div>
                <div style={{position: 'absolute', left: 1090, top: 470, opacity: r(S('m5'), 0.5), fontFamily: SANS, fontSize: 34, color: C.ink}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                    <span style={{width: 26, height: 26, borderRadius: 13, background: BLUE, display: 'inline-block'}} />親切を、好意と勘違い
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 22, opacity: r(S('m5') + 3.0, 0.5)}}>
                    <span style={{width: 26, height: 26, borderRadius: 13, background: PINK, display: 'inline-block'}} />本物の好意を、見過ごす
                  </div>
                </div>
                <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: r(S('m6') - 0.3, 0.6)}}>
                  <path d="M1220,860 A230,230 0 0 1 1680,860" stroke="rgba(243,236,224,0.25)" strokeWidth={26} fill="none" />
                  <path d="M1220,860 A230,230 0 0 1 1300,690" stroke={C.crimsonHi} strokeWidth={26} fill="none" opacity={0.85} />
                  <g transform={`rotate(${60 - 125 * pm + 3 * Math.sin(t * 9) * (1 - pm)},1450,860)`}>
                    <path d="M1450,860 L1450,660" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
                  </g>
                  <circle cx={1450} cy={860} r={16} fill={C.goldHi} />
                  <text x={1450} y={790} textAnchor="middle" fill={C.ink} fontFamily={SANS} fontSize={30}>見抜く力</text>
                </svg>
              </>
            );
          })()}
        </Sc>

        {/* m7〜m8：ウィスコンシン大学 88組（横に流す） */}
        <Sc w={g.M3} cam="panR">
          {(() => {
            const n = cnt(S('m7'), S('m8') + 1.5, 88);
            const x0 = 1010, y0 = 190, cw = 70, chh = 72;
            return (
              <>
                <div style={{position: 'absolute', left: 120, top: 250, width: 760, textAlign: 'center', opacity: r(S('m7') - 0.3, 0.6)}}>
                  <div style={{fontFamily: SERIF, fontSize: 46, color: C.ink}}>ウィスコンシン大学</div>
                  <div style={{fontFamily: SERIF, fontSize: 200, color: C.goldHi, lineHeight: 1.1, textShadow: `0 0 30px ${C.gold}`}}>
                    {n}
                    <span style={{fontSize: 80, color: C.ink}}>組</span>
                  </div>
                  <div style={{fontFamily: SANS, fontSize: 40, color: C.ink}}>異性の友人どうし</div>
                </div>
                <Svg>
                  {Array.from({length: 88}, (_, i) => {
                    const cx = x0 + (i % 11) * cw + 35, cy = y0 + Math.floor(i / 11) * chh + 30;
                    const on = i < n;
                    const hk = S('m8') + 3.6 + ((i * 37) % 88) * 0.025;
                    const heartOn = (i * 7) % 10 < 6 ? r(hk, 0.3) : 0;
                    return (
                      <g key={i} opacity={on ? 1 : 0}>
                        <circle cx={cx - 11} cy={cy + Math.sin(t * 2 + i) * 2} r={11} fill={MAN} />
                        <circle cx={cx + 11} cy={cy + Math.sin(t * 2 + i + 1) * 2} r={11} fill={WOMAN} />
                        {heartOn > 0 && (
                          <g transform={`translate(${cx - 11},${cy - 26 - 6 * heartOn}) scale(${heartOn})`}>
                            <path d={heartD(22)} fill={C.goldHi} />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </Svg>
                <Label o={r(S('m8') + 4.0, 0.6)} x={1395} y={800} text={<span>男性：女友達に<span style={{color: C.goldHi}}>「好かれている」</span>と思い込む</span>} size={38} font={SERIFB} />
              </>
            );
          })()}
        </Sc>

        {/* m9〜m10：10年来の女友達とバーで。踏み込んだ瞬間、表情が曇る（傾け） */}
        <Sc w={g.M4} cam="tilt">
          {(() => {
            const a = S('m9');
            const lean = ramp(t, a + 4.6, a + 5.4);
            const cloud = ramp(t, a + 5.0, a + 6.0);
            const crack = ramp(t, E('m9') - 0.9, E('m9') - 0.2);
            const mem = ramp(t, S('m10') - 0.2, S('m10') + 0.4);
            return (
              <>
                <Svg>
                  {Array.from({length: 9}, (_, i) => (
                    <g key={i}>
                      <rect x={420 + i * 125} y={250 + (i % 3) * 8} width={34} height={150 - (i % 3) * 16} rx={10} fill={['#ffb35c', '#7fd8ff', '#ff7aa8', '#7dffb0'][i % 4]} opacity={0.18 + 0.08 * Math.sin(t * 1.5 + i)} />
                      <rect x={428 + i * 125} y={222 + (i % 3) * 8} width={18} height={34} rx={4} fill="rgba(243,236,224,0.2)" />
                    </g>
                  ))}
                  <rect x={360} y={415} width={1200} height={8} rx={3} fill="rgba(217,179,106,0.35)" />
                  <Person t={t} x={820 + 50 * lean} y={770} s={1.55} color={MAN} seated lean={14 * lean} />
                  <Person t={t} x={1110 + 20 * cloud} y={770} s={1.5} color={WOMAN} seated female dir={-1} ph={1.2} laugh={a + 1 < t && t < a + 4.6 ? 1 : mem} o={1 - 0.6 * cloud * (1 - mem)} tilt={-10 * cloud * (1 - mem)} />
                  <Person t={t} x={1110 + 20 * cloud} y={770} s={1.5} color={GRAY} seated female dir={-1} ph={1.2} o={0.9 * cloud * (1 - mem)} tilt={-10 * cloud} />
                  <g opacity={cloud * (1 - mem)} transform={`translate(${1120 + Math.sin(t) * 10},420)`}>
                    {[[-60, 0, 60], [0, -26, 72], [62, 4, 56], [10, 20, 60]].map(([x, y, rr], i) => <circle key={i} cx={x} cy={y} r={rr} fill="rgba(90,100,125,0.85)" />)}
                    {[-40, 0, 40].map((x, i) => <path key={i} d={`M${x},70 l-10,${26 + ((t * 120 + i * 30) % 40)}`} stroke={BLUE} strokeWidth={4} opacity={0.6} />)}
                  </g>
                  <path d="M1005,320 L980,400 L1025,470 L985,560 L1030,640 L995,720" stroke={C.crimsonHi} strokeWidth={6} fill="none" strokeDasharray={520} strokeDashoffset={520 * (1 - crack)} style={{filter: `drop-shadow(0 0 10px ${C.crimson})`}} opacity={1 - mem * 0.6} />
                  <rect x={300} y={700} width={1320} height={22} rx={6} fill="rgba(217,179,106,0.55)" />
                  <rect x={330} y={722} width={1260} height={180} fill="rgba(6,8,16,0.94)" />
                  {[880, 1050].map((x, i) => (
                    <g key={i}>
                      <path d={`M${x - 24},640 L${x + 24},640 L${x + 16},700 L${x - 16},700 Z`} fill="rgba(243,236,224,0.25)" stroke="rgba(243,236,224,0.5)" strokeWidth={2} />
                      <rect x={x - 18} y={664 + 3 * Math.sin(t * 2 + i)} width={36} height={30} fill={['#ffb35c', '#ff7aa8'][i]} opacity={0.6} />
                    </g>
                  ))}
                </Svg>
                <div style={{position: 'absolute', left: 960, top: 80, transform: 'translateX(-50%)', opacity: r(a - 0.3, 0.5) * (1 - r(a + 2.0, 0.4)), textAlign: 'center', fontFamily: SERIF, color: C.ink}}>
                  <span style={{fontSize: 130, color: C.goldHi, textShadow: `0 0 26px ${C.gold}`}}>{cnt(a, a + 1.4, 10, 1)}</span>
                  <span style={{fontSize: 56}}>年来の女友達</span>
                </div>
                <Bubble o={ap(a + 2.2, a + 5.0)} x={1240} y={130} text="他の男とは、こんなふうに飲まないよ" size={44} color={PINK} tail="r" />
                <Chip o={mem} x={1110} y={130} text="心を許せる「友人」として" color={PINK} size={40} />
              </>
            );
          })()}
        </Sc>

        {/* m11〜m12：カンザス大学 52組。本人の口説きは高いのに、相手には届かない（引き） */}
        <Sc w={g.M5} cam="pull">
          {(() => {
            const a = S('m11');
            const flirt = ramp(t, a + 1.2, a + 3.6), seen = ramp(t, a + 2.4, a + 3.8);
            const frost = ramp(t, S('m12') + 0.4, S('m12') + 1.4);
            const Meter = ({x, v, col, label}: {x: number; v: number; col: string; label: string}) => (
              <>
                <div style={{position: 'absolute', left: x - 50, top: 330, width: 100, height: 380, borderRadius: 18, border: '2px solid rgba(243,236,224,0.4)', background: 'rgba(255,255,255,0.05)', overflow: 'hidden'}}>
                  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${v * 100}%`, background: `linear-gradient(0deg, ${col}66, ${col})`, boxShadow: `0 0 24px ${col}`}} />
                </div>
                <Label o={r(a - 0.2, 0.5)} x={x} y={262} text={label} size={34} font={SANS} />
              </>
            );
            return (
              <>
                <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: r(a - 0.3, 0.5), fontFamily: SERIF, color: C.ink, fontSize: 46}}>
                  カンザス大学　初対面の男女
                  <span style={{fontSize: 110, color: C.goldHi, margin: '0 10px', textShadow: `0 0 26px ${C.gold}`}}>{cnt(a, a + 1.4, 52)}</span>組
                </div>
                <Svg>
                  <Person t={t} x={800} y={800} s={1.45} color={MAN} seated nod={0.6} />
                  <Person t={t} x={1120} y={800} s={1.4} color={WOMAN} seated female dir={-1} ph={1} nod={0.4 + frost * 0.6} />
                  <rect x={660} y={735} width={600} height={16} rx={6} fill="rgba(217,179,106,0.55)" />
                  <rect x={680} y={751} width={560} height={150} fill="rgba(6,8,16,0.92)" />
                </Svg>
                <Meter x={420} v={0.12 * seen} col={MAN} label="相手：気づいた" />
                <Meter x={1500} v={0.86 * flirt} col={PINK} label="本人：口説いている" />
                <div style={{position: 'absolute', left: 1500 - 80, top: 300, width: 160, height: 440, borderRadius: 22, opacity: frost,
                  background: 'repeating-linear-gradient(135deg, rgba(200,210,230,0.55) 0 14px, rgba(160,170,195,0.45) 14px 28px)', backdropFilter: 'blur(6px)'}} />
                <Chip o={frost} x={1500} y={770} text="外からは見えない" color={GRAY} size={34} />
                <Chip o={r(a + 4.0, 0.5) * (1 - frost)} x={420} y={770} text="気づけない" color={C.crimsonHi} size={34} mark="✕" />
              </>
            );
          })()}
        </Sc>

        {/* m13〜m14：左右に割る。誰にでも笑う人に突っ込み、丁寧な人を「脈なし」と切る（振り込み） */}
        <Sc w={g.M6} cam="whip">
          {(() => {
            const a = S('m13'), b = S('m14');
            const step = ramp(t, a + 2.0, a + 3.0);
            const rIn = ramp(t, b - 0.5, b + 0.3);
            const bow = Math.max(0, Math.sin(t * 2.2)) * 24;
            const stamp = ramp(t, b + 2.5, b + 2.7);
            const reveal = ramp(t, E('m14') - 1.8, E('m14') - 1.0);
            return (
              <>
                <Svg>
                  <Person t={t} x={180} y={820} s={1.2} color={OTHER} ph={0.4} />
                  <Person t={t} x={300} y={830} s={1.15} color={OTHER} ph={2.1} />
                  <Person t={t} x={480 - 30 * step} y={830} s={1.3} color={WOMAN} female dir={1} laugh={1 - step} wave={1 - step} tilt={-12 * step} />
                  <Person t={t} x={760 - 110 * step} y={830} s={1.3} color={MAN} dir={-1} walk={step > 0 && step < 1} />
                  {[0, 1, 2].map((i) => {
                    const p = ((t * 0.7 + i / 3) % 1);
                    return <g key={i} transform={`translate(${740 + 20 * Math.sin(i * 2 + t)},${560 - 140 * p}) scale(${0.8 + 0.3 * p})`} opacity={r(a + 0.6, 0.5) * (1 - p)}><path d={heartD(44)} fill={C.goldHi} /></g>;
                  })}
                </Svg>
                <Chip o={r(a + 0.5, 0.5)} x={480} y={150} text="誰にでも笑顔" color={PINK} size={36} />
                <Chip o={r(a + 3.0, 0.4)} x={480} y={250} text="引かれる" color={C.crimsonHi} size={40} mark="✕" />
                <div style={{position: 'absolute', left: 958, top: 60, width: 4, height: 840, background: `linear-gradient(180deg, transparent, ${C.gold}, transparent)`, opacity: rIn}} />
                <AbsoluteFill style={{opacity: rIn, transform: `translateX(${(1 - rIn) * 420}px)`, filter: rIn < 0.99 ? `blur(${(1 - rIn) * 16}px)` : undefined}}>
                  <Svg>
                    <g transform={`translate(1540,0)`} opacity={reveal}>
                      <circle cx={0} cy={450} r={150} fill={PINK} opacity={0.14} />
                      <g transform={`translate(0,450) scale(${1 + 0.06 * Math.sin(t * 6)})`}>
                        <path d={heartD(180)} fill={PINK} opacity={0.75} style={{filter: `drop-shadow(0 0 24px ${PINK})`}} />
                      </g>
                    </g>
                    <Person t={t} x={1540} y={830} s={1.3} color={WOMAN} female dir={-1} ph={0.7} lean={bow} />
                    <Person t={t} x={1170} y={830} s={1.3} color={MAN} nod={0.3} />
                    <rect x={1250} y={740} width={190} height={12} rx={4} fill="rgba(217,179,106,0.5)" />
                    <rect x={1265} y={752} width={160} height={90} fill="rgba(6,8,16,0.9)" />
                  </Svg>
                  <Chip o={r(b + 0.4, 0.5)} x={1440} y={150} text="打ち合わせのたびに、丁寧に頭を下げる" color={BLUE} size={30} />
                  <div style={{position: 'absolute', left: 1230, top: 240, transform: `translateX(-50%) rotate(-8deg) scale(${1 + 1.2 * (1 - stamp)})`, opacity: stamp, padding: '10px 34px', border: `6px solid ${C.crimsonHi}`, borderRadius: 12,
                    fontFamily: SERIF, fontSize: 64, color: C.crimsonHi, textShadow: '0 0 18px rgba(255,59,85,0.6)'}}>
                    脈なし
                  </div>
                  <Label o={reveal} x={1560} y={250} text="本当は好意" color={PINK} size={44} />
                </AbsoluteFill>
              </>
            );
          })()}
        </Sc>

        {/* m15〜m16：脈ありサイン一覧を消していく（寄る） */}
        <Sc w={g.M7} cam="push">
          {(() => {
            const items: [string, number][] = [
              ['笑顔 ＝ 好意', S('m15') + 0.2], ['よそよそしい ＝ 脈なし', S('m15') + 1.6], ['ボディタッチ ＝ 脈あり', S('m16') + 0.5],
              ['LINEが速い ＝ 脈あり', S('m16') + 0.8], ['よく目が合う ＝ 脈あり', S('m16') + 1.1], ['差し入れ ＝ 脈あり', S('m16') + 1.4],
            ];
            const big = ramp(t, S('m16') + 2.2, S('m16') + 2.6);
            return (
              <>
                <div style={{position: 'absolute', left: 960 - 390, top: 110, width: 780, height: 760, borderRadius: 18, background: 'rgba(243,236,224,0.93)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)', transform: `rotate(-1.5deg) scale(${1 - 0.06 * big})`}}>
                  <div style={{width: 200, height: 40, borderRadius: 10, background: C.gold, margin: '-18px auto 0'}} />
                  <div style={{textAlign: 'center', fontFamily: SERIF, fontSize: 54, color: '#1b1f2c', marginTop: 24}}>脈ありサイン一覧</div>
                  {items.map(([s, at], i) => {
                    const st = ramp(t, at, at + 0.35);
                    return (
                      <div key={i} style={{position: 'relative', margin: '26px 70px 0', fontFamily: SANS, fontSize: 42, color: `rgba(27,31,44,${1 - 0.5 * st})`, opacity: r(S('m15') - 0.3 + i * 0.08, 0.4)}}>
                        ・{s}
                        <div style={{position: 'absolute', left: -10, top: '52%', height: 7, width: `${st * 104}%`, background: C.crimsonHi, borderRadius: 4}} />
                      </div>
                    );
                  })}
                </div>
                <Label o={r(S('m15') + 0.6, 0.4)} x={1600} y={300} text="とは限らない" color={C.goldHi} size={44} />
                <Label o={r(S('m15') + 2.0, 0.4)} x={1600} y={390} text="とは限らない" color={C.goldHi} size={44} />
                <Svg>
                  <g opacity={big} transform={`translate(960,490) scale(${1 + 0.3 * (1 - big)})`}>
                    <path d="M-300,-300 L300,300 M300,-300 L-300,300" stroke={C.crimsonHi} strokeWidth={34} strokeLinecap="round" style={{filter: `drop-shadow(0 0 20px ${C.crimson})`}} />
                  </g>
                </Svg>
              </>
            );
          })()}
        </Sc>

        {/* k1〜k3：検索結果をゴミ箱へ。3つの基準のカード（スマホに寄る） */}
        <Sc w={g.K1} cam="push">
          {(() => {
            const a = S('k2');
            const out = ramp(t, S('k3') - 0.4, S('k3') + 0.3);
            const items = ['笑顔', 'ボディタッチ', 'LINEの速さ'];
            return (
              <>
                <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateX(${-500 * out}px)`}}>
                  <Phone x={960} y={110} h={760} title="検索">
                    <div style={{border: '2px solid rgba(243,236,224,0.35)', borderRadius: 30, padding: '12px 22px', fontFamily: SANS, fontSize: 30, color: C.ink}}>🔍 女性　脈ありサイン</div>
                    {items.map((s, i) => {
                      const fl = ramp(t, a + 0.4 + i * 0.6, a + 1.2 + i * 0.6);
                      return (
                        <div key={i} style={{marginTop: 26, padding: '22px 22px', borderRadius: 18, background: 'rgba(243,236,224,0.08)', border: '1.5px solid rgba(243,236,224,0.2)', fontFamily: SERIFB, fontSize: 40, color: C.ink,
                          opacity: r(S('k1') + 0.3 + i * 0.3, 0.4) * (1 - fl), transform: `translate(${fl * 620}px, ${fl * 260 - Math.sin(fl * Math.PI) * 200}px) rotate(${fl * 140}deg)`}}>
                          <div style={{fontFamily: SANS, fontSize: 24, color: C.dim}}>脈ありサイン {i + 1}</div>
                          {s}
                        </div>
                      );
                    })}
                  </Phone>
                  <Svg>
                    <g transform={`translate(1560,${720 + 4 * Math.sin(t * 3)})`} opacity={r(a, 0.4)}>
                      <path d="M-80,-60 L80,-60 L64,110 L-64,110 Z" fill="rgba(243,236,224,0.12)" stroke="rgba(243,236,224,0.6)" strokeWidth={4} />
                      <g transform={`rotate(${-18 * Math.max(0, Math.sin(t * 6)) * ramp(t, a + 0.4, a + 2.4) * (1 - ramp(t, a + 2.6, a + 3))},-90,-70)`}>
                        <rect x={-92} y={-82} width={184} height={18} rx={6} fill="rgba(243,236,224,0.6)" />
                      </g>
                      {[-36, 0, 36].map((x) => <path key={x} d={`M${x},-30 L${x * 0.8},80`} stroke="rgba(243,236,224,0.35)" strokeWidth={4} />)}
                    </g>
                  </Svg>
                  <Label o={r(a, 0.4)} x={1560} y={870} text="判断材料から外す" color={C.crimsonHi} size={36} font={SANS} />
                </div>
                {[0, 1, 2].map((i) => {
                  const p = ramp(t, S('k3') + 0.1 + i * 0.25, S('k3') + 0.6 + i * 0.25);
                  return (
                    <div key={i} style={{position: 'absolute', left: 560 + i * 400 - 160, top: 250, width: 320, height: 420, borderRadius: 26, border: `3px solid ${C.goldHi}`, background: 'linear-gradient(180deg, rgba(40,32,18,0.9), rgba(10,10,18,0.9))',
                      boxShadow: `0 0 ${30 + 10 * Math.sin(t * 3 + i)}px rgba(255,217,138,0.35)`, opacity: p, transform: `scaleX(${Math.max(0.02, p)}) translateY(${Math.sin(t * 1.5 + i) * 8}px)`, textAlign: 'center'}}>
                      <div style={{fontFamily: SANS, fontSize: 40, color: C.gold, marginTop: 50, letterSpacing: 6}}>基準</div>
                      <div style={{fontFamily: SERIF, fontSize: 170, color: C.goldHi, lineHeight: 1.2, textShadow: `0 0 30px ${C.gold}`}}>{i + 1}</div>
                      <div style={{fontFamily: SERIF, fontSize: 70, color: C.ink, opacity: 0.5 + 0.5 * Math.sin(t * 3 + i)}}>？</div>
                    </div>
                  );
                })}
              </>
            );
          })()}
        </Sc>

        {/* k4〜k6：レシート。笑顔も褒め言葉も 0 円（左へ流す） */}
        <Sc w={g.K2} cam="panL">
          {(() => {
            const rows: [string, string][] = [['笑顔', S('k5')], ['褒め言葉', S('k5') + 0.7], ['ハートのスタンプ', S('k5') + 1.4], ['「今度ぜひ行きましょう」', S('k5') + 2.2]] as unknown as [string, string][];
            const tot = ramp(t, S('k6') - 0.1, S('k6') + 0.6);
            return (
              <>
                <div style={{position: 'absolute', left: 300, top: 110, display: 'flex', gap: 60, opacity: r(S('k4') - 0.2, 0.5)}}>
                  {[['低コスト行動', GRAY, '✕'], ['高コスト行動', C.goldHi, '✓']].map(([s, col, mk], i) => (
                    <div key={i} style={{position: 'relative', padding: '14px 40px 14px 64px', borderRadius: '12px 40px 40px 12px', border: `3px solid ${col}`, fontFamily: SERIFB, fontSize: 40, color: C.ink, background: 'rgba(8,10,20,0.8)', opacity: i ? r(S('k4') + 1.4, 0.4) : 1}}>
                      <span style={{position: 'absolute', left: 22, top: '50%', width: 18, height: 18, marginTop: -9, borderRadius: 9, border: `3px solid ${col}`}} />
                      {s}
                      <span style={{marginLeft: 18, color: mk === '✓' ? GREEN : C.crimsonHi}}>{mk}</span>
                    </div>
                  ))}
                </div>
                <div style={{position: 'absolute', left: 300, top: 240, width: 620, padding: '30px 44px 40px', background: 'rgba(243,236,224,0.94)', color: '#1b1f2c', fontFamily: SANS, opacity: r(S('k4') + 1.6, 0.4),
                  clipPath: 'polygon(0 0,100% 0,100% 100%,95% 97%,90% 100%,85% 97%,80% 100%,75% 97%,70% 100%,65% 97%,60% 100%,55% 97%,50% 100%,45% 97%,40% 100%,35% 97%,30% 100%,25% 97%,20% 100%,15% 97%,10% 100%,5% 97%,0 100%)'}}>
                  <div style={{textAlign: 'center', fontSize: 36, letterSpacing: 10}}>RECEIPT</div>
                  <div style={{borderTop: '2px dashed #1b1f2c', margin: '16px 0 10px'}} />
                  {rows.map(([s, at], i) => (
                    <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, margin: '16px 0', opacity: r(at as unknown as number, 0.25)}}>
                      <span>{s}</span>
                      <span>¥0</span>
                    </div>
                  ))}
                  <div style={{borderTop: '2px dashed #1b1f2c', margin: '20px 0 10px'}} />
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 46, fontWeight: 900, opacity: tot}}>
                    <span>女性のコスト</span>
                    <span style={{color: C.crimson}}>¥0</span>
                  </div>
                </div>
                <Svg>
                  <g transform={`translate(1430,${500 + Math.sin(t * 1.6) * 8})`} opacity={r(S('k6') + 2.6, 0.6)}>
                    <path d="M0,-170 L140,-120 L140,10 Q140,120 0,180 Q-140,120 -140,10 L-140,-120 Z" fill="rgba(127,216,255,0.12)" stroke={BLUE} strokeWidth={5} />
                    <path d="M-50,0 L-12,40 L60,-50" stroke={BLUE} strokeWidth={10} fill="none" strokeLinecap="round" />
                  </g>
                </Svg>
                <Label o={r(S('k6') + 3.0, 0.5)} x={1430} y={710} text="場を収める「防衛手段」" color={BLUE} size={40} font={SERIFB} />
              </>
            );
          })()}
        </Sc>

        {/* k7：天秤。時間・労力・誤解されるリスクを自ら差し出す（下から上がる） */}
        <Sc w={g.K3} cam="rise">
          {(() => {
            const a = S('k7');
            const ws = [['時間', a + 1.4], ['労力', a + 2.1], ['誤解されるリスク', a + 2.8]] as [string, number][];
            const n = ws.filter(([, at]) => t > at + 0.3).length;
            const tilt = (n / 3) * 16 + Math.sin(t * 2) * 0.8;
            const rad = (tilt * Math.PI) / 180;
            const lx = 960 - 380 * Math.cos(rad), ly = 330 - 380 * Math.sin(rad), rx = 960 + 380 * Math.cos(rad), ry = 330 + 380 * Math.sin(rad);
            return (
              <>
                <Svg>
                  <path d="M960,330 L960,820 M860,820 L1060,820" stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
                  <path d={`M${lx},${ly} L${rx},${ry}`} stroke={C.goldHi} strokeWidth={10} strokeLinecap="round" />
                  <circle cx={960} cy={330} r={16} fill={C.goldHi} />
                  {[[lx, ly], [rx, ry]].map(([x, y], i) => (
                    <g key={i}>
                      <path d={`M${x},${y} L${x - 120},${y + 200} M${x},${y} L${x + 120},${y + 200}`} stroke="rgba(243,236,224,0.4)" strokeWidth={3} />
                      <path d={`M${x - 150},${y + 200} Q${x},${y + 270} ${x + 150},${y + 200} Z`} fill="rgba(217,179,106,0.35)" stroke={C.gold} strokeWidth={4} />
                    </g>
                  ))}
                </Svg>
                <div style={{position: 'absolute', left: lx - 160, top: ly + 120, width: 320, textAlign: 'center', fontFamily: SERIFB, fontSize: 40, color: C.dim, opacity: r(a - 0.2, 0.4)}}>言葉の甘さ</div>
                {ws.map(([s, at], i) => {
                  const p = ramp(t, at, at + 0.4);
                  return (
                    <div key={i} style={{position: 'absolute', left: rx - 150, top: ry + 150 - i * 62 - (1 - p) * 300, width: 300, textAlign: 'center', opacity: p,
                      padding: '8px 0', borderRadius: 10, background: `linear-gradient(90deg, ${C.crimson}, ${C.key})`, fontFamily: SERIFB, fontSize: s.length > 4 ? 32 : 40, color: '#fff'}}>
                      {s}
                    </div>
                  );
                })}
                <Label o={r(a + 3.6, 0.5)} x={960} y={110} text={<span>自ら払ったとき＝<span style={{color: C.key}}>本物の脈あり</span></span>} size={56} />
              </>
            );
          })()}
        </Sc>

        {/* k8〜k10：同じ「予定が合わない」の、2つの返事（左右のスマホ・振り込み） */}
        <Sc w={g.K4} cam="whip">
          {(() => {
            const a = S('k8');
            const cal = ramp(t, S('k10') + 3.0, S('k10') + 3.6);
            return (
              <>
                <Chip o={r(a - 0.2, 0.4)} x={960} y={50} text="食事に誘う → 予定が合わない" color={C.gold} size={40} />
                <Phone x={560} y={150} h={720} o={r(S('k9') - 0.5, 0.4)} title="ライン">
                  <Msg o={r(S('k9') - 0.4, 0.3)} side="r" text="今週、ご飯どうですか？" />
                  <Msg o={r(S('k9') + 0.1, 0.3)} side="l" text="すみません、今週は忙しくて。また今度ぜひ！" size={34} />
                  <div style={{textAlign: 'center', marginTop: 30, opacity: r(S('k9') + 2.6, 0.4)}}>
                    <span style={{padding: '10px 30px', borderRadius: 30, border: `3px solid ${GRAY}`, fontFamily: SERIFB, fontSize: 36, color: C.dim}}>コスト0の社交辞令</span>
                  </div>
                </Phone>
                <Phone x={1360} y={150} h={720} o={r(S('k10') - 0.5, 0.4)} title="ライン">
                  <Msg o={r(S('k10') - 0.4, 0.3)} side="r" text="今週、ご飯どうですか？" />
                  <Msg o={r(S('k10') + 0.1, 0.3)} side="l" text="今週は厳しいんですが、来週の木曜か金曜なら空いてます" size={34} />
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginTop: 16, opacity: r(S('k10') + 2.6, 0.4)}}>
                    {['月', '火', '水', '木', '金', '土', '日'].map((d, i) => {
                      const on = (i === 3 || i === 4) ? cal : 0;
                      return (
                        <div key={d} style={{textAlign: 'center', padding: '12px 0', borderRadius: 10, fontFamily: SANS, fontSize: 30, color: on > 0.5 ? '#1b1f2c' : C.ink,
                          background: on > 0 ? `rgba(255,217,138,${0.95 * on})` : 'rgba(243,236,224,0.08)', boxShadow: on > 0 ? `0 0 ${20 * on + 6 * Math.sin(t * 5)}px ${C.goldHi}` : undefined}}>
                          {d}
                        </div>
                      );
                    })}
                  </div>
                  <div style={{textAlign: 'center', marginTop: 28, opacity: r(S('k10') + 4.6, 0.4)}}>
                    <span style={{padding: '10px 30px', borderRadius: 30, border: `3px solid ${C.goldHi}`, fontFamily: SERIFB, fontSize: 36, color: C.goldHi}}>時間を差し出した</span>
                  </div>
                </Phone>
              </>
            );
          })()}
        </Sc>

        {/* k11〜k12：上から見た飲み会。周りの目があるのに、2人きりの方へ寄ってくる（引き） */}
        <Sc w={g.K5} cam="pull">
          {(() => {
            const a = S('k11');
            const p = ramp(t, a + 1.0, a + 5.0);
            const wx = 1500 - 900 * p + 30 * Math.sin(p * 9), wy = 300 + 360 * p;
            const mx = 520, my = 700;
            return (
              <Svg>
                {[[620, 340], [1000, 260], [1380, 360], [880, 620], [1300, 680]].map(([x, y], i) => (
                  <ellipse key={i} cx={x} cy={y} rx={120} ry={80} fill="rgba(217,179,106,0.12)" stroke="rgba(217,179,106,0.4)" strokeWidth={3} />
                ))}
                {crowd.map((c, i) => {
                  const x = c.x + 18 * Math.sin(t * c.v + c.ph), y = c.y + 12 * Math.cos(t * c.v * 0.8 + c.ph);
                  const look = Math.atan2(wy - y, wx - x);
                  const watch = ramp(t, a + 2.0 + (i % 6) * 0.2, a + 2.6 + (i % 6) * 0.2);
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r={22} fill="rgba(243,236,224,0.25)" />
                      <g opacity={watch}>
                        <path d={`M${x},${y} L${x + 70 * Math.cos(look - 0.25)},${y + 70 * Math.sin(look - 0.25)} L${x + 70 * Math.cos(look + 0.25)},${y + 70 * Math.sin(look + 0.25)} Z`} fill="rgba(255,59,85,0.18)" />
                        <circle cx={x + 9 * Math.cos(look)} cy={y + 9 * Math.sin(look)} r={6} fill={C.crimsonHi} />
                      </g>
                    </g>
                  );
                })}
                <circle cx={mx} cy={my} r={34} fill={MAN} style={{filter: `drop-shadow(0 0 14px ${C.gold})`}} />
                <circle cx={wx} cy={wy} r={34} fill={WOMAN} style={{filter: `drop-shadow(0 0 14px ${PINK})`}} />
                <path d={`M1500,300 Q${1100},${330} ${wx},${wy}`} stroke={PINK} strokeWidth={4} strokeDasharray="10 12" fill="none" opacity={0.6 * r(a + 1.0, 0.5)} />
                <text x={mx} y={my + 80} textAnchor="middle" fill={C.goldHi} fontFamily={SANS} fontSize={34}>あなた</text>
                <text x={wx} y={wy - 54} textAnchor="middle" fill={PINK} fontFamily={SANS} fontSize={34}>彼女</text>
                <text x={960} y={100} textAnchor="middle" fill={C.ink} fontFamily={SERIF} fontSize={46} opacity={r(a + 2.2, 0.6)}>周りの目＝「誤解されるリスク」を承知で</text>
              </Svg>
            );
          })()}
        </Sc>

        {/* k13〜k14：基準2。行動そのものでは判断しない（傾け） */}
        <Sc w={g.K6} cam="tilt">
          {(() => {
            const a = S('k13');
            return (
              <>
                <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: r(a - 0.3, 0.5)}}>
                  <div style={{fontFamily: SANS, fontSize: 40, color: C.gold, letterSpacing: 10}}>基準 2</div>
                  <div style={{fontFamily: SERIF, fontSize: 88, color: C.ink, marginTop: 10}}>
                    行動ではなく、<span style={{color: C.key}}>他の人との違い</span>
                  </div>
                </div>
                <Svg>
                  <Person t={t} x={960} y={850} s={1.45} color={WOMAN} female laugh={0.8} wave={0.6} />
                </Svg>
                <Chip o={r(S('k14'), 0.4)} x={520} y={520} text="よく笑う → 脈あり？" color={PINK} size={42} />
                <Chip o={r(S('k14') + 1.5, 0.4)} x={1400} y={520} text="LINEが丁寧 → 脈あり？" color={PINK} size={42} />
                <Svg>
                  {[[520, 548], [1400, 548]].map(([x, y], i) => {
                    const p = ramp(t, S('k14') + 3.0 + i * 0.3, S('k14') + 3.3 + i * 0.3);
                    return <path key={i} d={`M${x - 220},${y - 40} L${x + 220},${y + 40} M${x + 220},${y - 40} L${x - 220},${y + 40}`} stroke={C.crimsonHi} strokeWidth={12} strokeLinecap="round" opacity={p} strokeDasharray={1000} strokeDashoffset={1000 * (1 - p)} />;
                  })}
                </Svg>
              </>
            );
          })()}
        </Sc>

        {/* k15〜k16：落差の棒グラフ。誰にでも同じなら落差ゼロ（寄る） */}
        <Sc w={g.K7} cam="push">
          {(() => {
            const a = S('k15'), b = S('k16');
            const other = ramp(t, a + 0.6, a + 1.8) * (0.35 + 0.5 * ramp(t, b + 0.4, b + 2.2));
            const you = ramp(t, a + 1.2, a + 2.4) * (0.75 + 0.1 * ramp(t, b + 0.4, b + 2.2));
            const gap = Math.abs(you - other);
            const base = 820, hh = 560;
            return (
              <>
                <Svg>
                  <path d={`M520,${base} L1400,${base}`} stroke="rgba(243,236,224,0.5)" strokeWidth={3} />
                  {[[700, other, OTHER, '他の人への態度'], [1180, you, C.goldHi, 'あなたへの態度']].map(([x, v, col, lab], i) => (
                    <g key={i}>
                      <rect x={(x as number) - 110} y={base - hh * (v as number)} width={220} height={hh * (v as number)} rx={10} fill={col as string} opacity={0.85} style={{filter: `drop-shadow(0 0 18px ${col})`}} />
                      <text x={x as number} y={base + 56} textAnchor="middle" fill={C.ink} fontFamily={SANS} fontSize={36}>{lab as string}</text>
                    </g>
                  ))}
                  <g opacity={r(a + 2.2, 0.5)}>
                    <path d={`M940,${base - hh * other} L940,${base - hh * you}`} stroke={C.key} strokeWidth={6} strokeDasharray="12 8" />
                    <path d={`M1180,${base - hh * you} L940,${base - hh * you} M700,${base - hh * other} L940,${base - hh * other}`} stroke="rgba(255,122,46,0.5)" strokeWidth={3} />
                    <text x={980} y={base - hh * (other + you) / 2 + 14} fill={C.key} fontFamily={SERIF} fontSize={48} opacity={cl(gap * 4)}>落差</text>
                  </g>
                </Svg>
                <Label o={r(b - 0.2, 0.5)} x={960} y={100} text="誰にでも笑い、誰にでもハートの付箋" color={PINK} size={46} />
                <div style={{position: 'absolute', left: 1500, top: 280, opacity: r(b + 0.4, 0.5)}}>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 26}}>
                      <div style={{width: 46, height: 46, borderRadius: 23, background: i === 3 ? C.goldHi : 'rgba(243,236,224,0.4)'}} />
                      <div style={{width: 60, height: 60, background: '#ffe066', transform: `rotate(${(i % 2 ? 6 : -6) + 3 * Math.sin(t * 2 + i)}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: C.crimson}}>♥</div>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </Sc>

        {/* k17〜k18：心電図。普段は淡々、あなたの前でだけ脈が跳ねる（横に流す） */}
        <Sc w={g.K8} cam="panR">
          {(() => {
            const a = S('k17');
            const prog = ramp(t, a - 0.2, E('k17') - 0.3);
            const xe = 200 + 1520 * prog;
            const spikes = [633, 1033, 1433];
            const amp = (x: number) => 18 + 150 * Math.max(...spikes.map((s) => Math.exp(-(((x - s) / 70) ** 2))));
            const tags = ['口数が少し増える', '弱音や愚痴を漏らす', '敬語が一瞬だけ崩れる'];
            return (
              <>
                <Svg>
                  <rect x={160} y={200} width={1600} height={560} rx={24} fill="rgba(6,16,12,0.6)" stroke="rgba(125,255,176,0.3)" strokeWidth={3} />
                  {Array.from({length: 16}, (_, i) => <path key={i} d={`M${160 + i * 100},200 L${160 + i * 100},760`} stroke="rgba(125,255,176,0.07)" strokeWidth={2} />)}
                  <defs>
                    <clipPath id="ecg6">
                      <rect x={160} y={180} width={xe - 160} height={600} />
                    </clipPath>
                  </defs>
                  <path d={ecgPath(200, 1720, 560, amp, 60, 200)} stroke={GREEN} strokeWidth={5} fill="none" clipPath="url(#ecg6)" style={{filter: `drop-shadow(0 0 10px ${GREEN})`}} />
                  <circle cx={xe} cy={560} r={10} fill={GREEN} />
                  {spikes.map((s, i) => (
                    <text key={i} x={s} y={720} textAnchor="middle" fill={C.goldHi} fontFamily={SANS} fontSize={28} opacity={xe > s ? 1 : 0}>あなたの前</text>
                  ))}
                  <text x={240} y={250} fill={C.dim} fontFamily={SANS} fontSize={30}>普段：淡々として礼儀正しい</text>
                </Svg>
                {tags.map((s, i) => (
                  <Chip key={i} o={xe > spikes[i] - 40 ? r(a + 0.8 + i * 2.0, 0.3) : 0} x={spikes[i]} y={270} text={s} color={PINK} size={30} />
                ))}
                <Label o={r(S('k18') + 1.2, 0.5)} x={960} y={790} text={<span>落差が大きいほど ＝ <span style={{color: C.key}}>本物の好意</span></span>} size={48} />
              </>
            );
          })()}
        </Sc>

        {/* k19〜k22：押しても、笑顔の仮面が返ってくるだけ（寄る） */}
        <Sc w={g.K9} cam="push">
          {(() => {
            const a = S('k19');
            const push = Math.max(0, Math.sin(t * 3.2)) * ramp(t, S('k21'), S('k21') + 0.5);
            const fog = ramp(t, S('k22') - 0.2, S('k22') + 1.0);
            return (
              <>
                <Svg>
                  <Person t={t} x={620 + 60 * push} y={840} s={1.55} color={MAN} lean={10 * push} />
                  {[0, 1, 2].map((i) => {
                    const p = ((t * 1.1 + i / 3) % 1);
                    return <path key={i} d={`M${760 + 260 * p},${560 + i * 50} l40,-22 l0,44 Z`} fill={C.goldHi} opacity={ramp(t, S('k21'), S('k21') + 0.5) * (1 - p)} />;
                  })}
                  <Person t={t} x={1300} y={840} s={1.55} color={WOMAN} female dir={-1} ph={1} nod={0.3} />
                  <g transform={`translate(1240,${468 + 3 * Math.sin(t * 2)})`} opacity={r(S('k21') + 0.6, 0.5)}>
                    <circle r={58} fill="rgba(243,236,224,0.92)" />
                    <circle cx={-20} cy={-12} r={7} fill="#1b1f2c" />
                    <circle cx={20} cy={-12} r={7} fill="#1b1f2c" />
                    <path d="M-28,14 Q0,40 28,14" stroke="#1b1f2c" strokeWidth={6} fill="none" strokeLinecap="round" />
                    <rect x={52} y={-6} width={60} height={12} rx={6} fill="rgba(243,236,224,0.7)" />
                  </g>
                  <g opacity={fog}>
                    {[[1300, 520, 160], [1380, 620, 140], [1220, 640, 150], [1320, 420, 120]].map(([x, y, rr], i) => (
                      <circle key={i} cx={x + 20 * Math.sin(t + i)} cy={y} r={rr} fill="rgba(180,190,210,0.25)" />
                    ))}
                  </g>
                </Svg>
                <Label o={r(a - 0.2, 0.5)} x={960} y={110} text={<span>基準3　押して測らず、<span style={{color: C.key}}>引いて</span>測る</span>} size={54} />
                <Chip o={r(S('k21') + 1.4, 0.4)} x={1300} y={220} text="感じよく返す＝礼儀" color={BLUE} size={34} />
                <Label o={fog} x={1300} y={300} text="本音は、見えない" color={C.dim} size={40} />
              </>
            );
          })()}
        </Sc>

        {/* k23〜k25：一歩引く。礼儀だったなら、業務連絡に戻る（引き） */}
        <Sc w={g.K10} cam="pull">
          {(() => {
            const a = S('k23');
            const back = ramp(t, a + 0.4, a + 2.2);
            const relief = ramp(t, S('k25') + 1.6, S('k25') + 2.2);
            return (
              <>
                <Svg>
                  <Person t={t} x={760 - 260 * back} y={840} s={1.4} color={MAN} dir={-1} walk={back > 0.02 && back < 0.98} />
                  <path d={`M${780 - 260 * back},700 L1080,700`} stroke={C.goldHi} strokeWidth={4} strokeDasharray="14 10" opacity={r(a + 0.8, 0.4)} />
                  <text x={(780 - 260 * back + 1080) / 2} y={680} textAnchor="middle" fill={C.goldHi} fontFamily={SERIF} fontSize={40} opacity={r(a + 1.2, 0.4)}>一歩引く</text>
                  <Person t={t} x={1180} y={840} s={1.4} color={WOMAN} female dir={-1} ph={0.4} tilt={6 * relief} />
                </Svg>
                <Phone x={430} y={110} w={360} h={430} o={r(S('k24') - 0.3, 0.4) * (1 - relief * 0.3)} title="私的なライン">
                  <div style={{textAlign: 'center', marginTop: 40, fontSize: 90, color: C.goldHi, opacity: 0.6 + 0.4 * Math.sin(t * 3)}}>❚❚</div>
                  <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.ink, marginTop: 16}}>少し止めてみる</div>
                </Phone>
                <Bubble o={relief} x={1260} y={260} text="ホッ" size={60} color={BLUE} tail="r" />
                <div style={{position: 'absolute', left: 1440, top: 420, width: 380, opacity: r(S('k25') + 3.0, 0.5)}}>
                  {['資料を共有します', '承知しました', '明日10時でお願いします'].map((s, i) => (
                    <div key={i} style={{marginBottom: 16, padding: '12px 18px', borderRadius: 14, background: 'rgba(150,160,185,0.2)', border: '1.5px solid rgba(150,160,185,0.5)', fontFamily: SANS, fontSize: 28, color: C.dim, opacity: r(S('k25') + 3.0 + i * 0.4, 0.3)}}>{s}</div>
                  ))}
                  <div style={{fontFamily: SERIFB, fontSize: 34, color: GRAY, textAlign: 'center', opacity: r(S('k25') + 4.2, 0.4)}}>業務連絡だけに戻る</div>
                </div>
              </>
            );
          })()}
        </Sc>

        {/* k26〜k28：脈ありなら、切れかけた線を向こうがつなぎ直す＝延命（上がる） */}
        <Sc w={g.K11} cam="rise">
          {(() => {
            const a = S('k26');
            const flat = ramp(t, a + 0.6, a + 2.4);
            const revive = [S('k27') + 0.4, S('k27') + 1.9, S('k27') + 3.4];
            const kicked = Math.max(0, ...revive.map((k) => (t >= k ? 1 - 0.5 * Math.min(1, (t - k) / 3) : 0)));
            const ampG = 130 * Math.max(1 - flat, kicked);
            const live = kicked > 0;
            const col = live ? GREEN : flat > 0.5 ? GRAY : PINK;
            const bub = ['新しい話題を振ってくる', '質問を返してくる', '次の接点を作ってくる'];
            return (
              <>
                <Svg>
                  <g transform={`translate(300,${470}) scale(${1 + (live ? 0.1 : 0.04) * Math.max(0, Math.sin(t * (live ? 7 : 3)))})`}>
                    <path d={heartD(200)} fill={col} opacity={0.9} style={{filter: `drop-shadow(0 0 24px ${col})`}} />
                  </g>
                  <path d={ecgPath(460, 1600, 480, () => ampG, -t * 320)} stroke={col} strokeWidth={5} fill="none" style={{filter: `drop-shadow(0 0 10px ${col})`}} />
                  <Person t={t} x={1740} y={860} s={1.3} color={WOMAN} female dir={-1} wave={live ? 0.7 : 0} />
                </Svg>
                <Label o={r(a, 0.5) * (1 - (live ? 1 : 0))} x={960} y={150} text="「関係が切れること」を嫌う" color={PINK} size={50} />
                {bub.map((s, i) => (
                  <Chip key={i} o={r(revive[i], 0.3)} x={700 + i * 380} y={170 + (i % 2) * 90} text={s} color={GREEN} size={34} />
                ))}
                <div style={{position: 'absolute', left: 960, top: 640, transform: `translateX(-50%) rotate(-5deg) scale(${1 + 0.8 * (1 - ramp(t, S('k28') + 0.2, S('k28') + 0.4))})`, opacity: r(S('k28') + 0.2, 0.2),
                  padding: '8px 44px', border: `6px solid ${GREEN}`, borderRadius: 14, fontFamily: SERIF, fontSize: 80, color: GREEN, textShadow: `0 0 20px ${GREEN}`}}>
                  延命
                </div>
              </>
            );
          })()}
        </Sc>

        {/* k29〜k30：引いたあとの余白に、本音が灯る（ピント送り） */}
        <Sc w={g.K12} cam="rack">
          {(() => {
            const a = S('k29');
            const glow = ramp(t, S('k30') - 0.4, S('k30') + 1.0);
            return (
              <Svg>
                <Person t={t} x={560 - 230 * ramp(t, a + 0.2, a + 2.2)} y={860} s={1.2} color={MAN} dir={-1} walk={t > a + 0.2 && t < a + 2.2} />
                <Person t={t} x={1600} y={860} s={1.2} color={WOMAN} female dir={-1} ph={1.4} />
                <text x={960} y={130} textAnchor="middle" fill={C.ink} fontFamily={SERIF} fontSize={50} opacity={r(a - 0.2, 0.5) * (1 - glow)}>一歩下がって、待つ</text>
                <rect x={560} y={230} width={800} height={560} rx={12} fill="none" stroke="rgba(243,236,224,0.25)" strokeWidth={3} strokeDasharray="16 14" opacity={r(a, 0.6)} />
                <text x={960} y={210} textAnchor="middle" fill={C.dim} fontFamily={SANS} fontSize={32} opacity={r(a + 0.6, 0.5)}>余白</text>
                <g transform={`translate(960,${510 + Math.sin(t * 1.4) * 10}) scale(${0.4 + 0.6 * glow + 0.04 * Math.sin(t * 5)})`} opacity={glow}>
                  <circle r={200} fill={PINK} opacity={0.12} />
                  <circle r={120} fill={PINK} opacity={0.16} />
                  <path d={heartD(170)} fill={PINK} style={{filter: `drop-shadow(0 0 30px ${PINK})`}} />
                </g>
              </Svg>
            );
          })()}
        </Sc>

        {/* z1〜z3：冒頭の夜のデスク。缶コーヒーと、ハートの付箋（寄る） */}
        <Sc w={g.Z1} cam="push">
          {(() => {
            const a = S('z1');
            const q = S('z3');
            const sw = Math.sin(t * 2.4) > 0;
            return (
              <>
                <Svg>
                  <rect x={160} y={80} width={1600} height={430} rx={10} fill="rgba(10,16,34,0.85)" stroke="rgba(243,236,224,0.2)" strokeWidth={3} />
                  {stars.map((s, i) => (
                    <rect key={i} x={180 + (s.x / 1920) * 1560} y={110 + s.y * 0.9} width={s.s} height={s.s * 1.4} fill={s.c} opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 0.8 + s.ph))} />
                  ))}
                  {[560, 960, 1360].map((x) => <rect key={x} x={x - 4} y={80} width={8} height={430} fill="rgba(243,236,224,0.2)" />)}
                  <path d="M60,600 L1860,600 L1920,900 L0,900 Z" fill="rgba(40,30,22,0.95)" stroke="rgba(217,179,106,0.4)" strokeWidth={3} />
                  <g transform="translate(700,0)">
                    <rect x={-50} y={440} width={100} height={170} rx={14} fill="#b8862f" />
                    <rect x={-50} y={480} width={100} height={70} fill="#3a2a16" />
                    <ellipse cx={0} cy={440} rx={50} ry={12} fill="#d9c08a" />
                    <text x={0} y={525} textAnchor="middle" fill="#ffd98a" fontFamily={SANS} fontSize={24}>COFFEE</text>
                  </g>
                </Svg>
                <div style={{position: 'absolute', left: 1020, top: 470, width: 300, height: 260, background: '#ffe066', transform: `rotate(-5deg) translateY(${Math.sin(t * 1.3) * 3}px)`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', padding: 26,
                  fontFamily: SERIFB, fontSize: 30, color: '#3b2f12', lineHeight: 1.5, opacity: r(S('z2'), 0.5)}}>
                  いつもありがとうございます
                  <div style={{fontSize: 70, color: C.crimson, textAlign: 'right', lineHeight: 1}}>♥</div>
                </div>
                <Chip o={r(q, 0.3)} x={1170} y={380} text={sw ? '好意？' : '礼儀？'} color={sw ? PINK : BLUE} size={44} />
                <div style={{position: 'absolute', left: 1560, top: 600, opacity: r(q + 2.0, 0.4), textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.ink}}>
                  <svg width={120} height={120} viewBox="-60 -60 120 120">
                    <circle r={44} fill="none" stroke="rgba(243,236,224,0.2)" strokeWidth={10} />
                    <path d={`M0,-44 A44,44 0 0 1 44,0`} stroke={C.goldHi} strokeWidth={10} fill="none" transform={`rotate(${t * 300})`} />
                  </svg>
                  <div>検索しても分からない</div>
                </div>
                <Label o={r(a - 0.3, 0.5) * (1 - r(S('z2'), 0.4))} x={960} y={620} text="夜の9時、残業のあと" color={C.goldHi} size={50} />
              </>
            );
          })()}
        </Sc>

        {/* z4：舞い上がる前に、一歩立ち止まる（傾け） */}
        <Sc w={g.Z2} cam="tilt">
          {(() => {
            const a = S('z4');
            const stop = ramp(t, a + 2.0, a + 2.4);
            const jump = (1 - stop) * Math.abs(Math.sin(t * 5)) * 70;
            const bal = 1 - 0.7 * ramp(t, a + 2.2, a + 3.4);
            return (
              <Svg>
                <path d={`M985,${640 - jump} Q${1010 + 20 * Math.sin(t * 2)},${450 - jump} 1040,${300 - 60 * (1 - stop) - jump}`} stroke="rgba(243,236,224,0.5)" strokeWidth={3} fill="none" />
                <g transform={`translate(1040,${240 - 60 * (1 - stop) - jump}) scale(${bal}) rotate(${6 * Math.sin(t * 2)})`}>
                  <path d={heartD(190)} fill={PINK} opacity={0.9} />
                </g>
                <Person t={t} x={960} y={860 - jump} s={1.6} color={MAN} wave={1 - stop} />
                {[0, 1].map((i) => (
                  <g key={i} opacity={ramp(t, a + 2.6 + i * 0.4, a + 3.0 + i * 0.4)} transform={`translate(${830 - i * 110},${900 - (i % 2) * 20})`}>
                    <ellipse rx={30} ry={14} fill="rgba(217,179,106,0.6)" />
                  </g>
                ))}
                <text x={960} y={140} textAnchor="middle" fill={C.ink} fontFamily={SERIF} fontSize={52} opacity={r(a - 0.2, 0.5) * (1 - stop)}>サインを1つ見て、舞い上がる</text>
              </Svg>
            );
          })()}
        </Sc>

        {/* z5〜z6：2人きりの扉ではなく、逃げ道のある扉。部署のみんなを誘う（左へ流す） */}
        <Sc w={g.Z3} cam="panL">
          {(() => {
            const a = S('z5');
            const swap = ramp(t, S('z6') - 0.5, S('z6') + 0.2);
            const go = ramp(t, a + 2.5, a + 4.6);
            return (
              <>
                <div style={{position: 'absolute', inset: 0, opacity: 1 - swap, transform: `translateX(${-300 * swap}px)`}}>
                  <Svg>
                    <rect x={500} y={300} width={140} height={430} rx={8} fill="rgba(120,20,36,0.6)" stroke={C.crimsonHi} strokeWidth={4} />
                    <circle cx={620} cy={520} r={8} fill={C.crimsonHi} />
                    <rect x={1120} y={240} width={400} height={490} rx={10} fill="rgba(255,217,138,0.18)" stroke={C.goldHi} strokeWidth={5} style={{filter: `drop-shadow(0 0 20px ${C.gold})`}} />
                    <path d="M1250,480 L1390,480 M1350,440 L1390,480 L1350,520" stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 4)} />
                    <rect x={300} y={730} width={1400} height={10} fill="rgba(217,179,106,0.4)" />
                    <Person t={t} x={900 + 300 * go} y={850} s={1.3} color={MAN} walk={go > 0.02 && go < 0.98} />
                  </Svg>
                  <Chip o={r(a + 0.6, 0.4)} x={570} y={200} text="いきなり2人きり" color={C.crimsonHi} size={36} mark="✕" />
                  <Chip o={r(a + 2.4, 0.4)} x={1320} y={140} text="断りやすい逃げ道を残す" color={GREEN} size={36} mark="✓" />
                </div>
                <Phone x={960} y={110} w={640} h={640} o={swap} title="部署のグループ">
                  <div style={{display: 'flex', justifyContent: 'center', gap: 18, marginBottom: 30}}>
                    {[MAN, WOMAN, OTHER, OTHER, GRAY, OTHER].map((c, i) => (
                      <div key={i} style={{width: 66, height: 66, borderRadius: 33, background: c, transform: `translateY(${Math.sin(t * 2 + i) * 4}px)`}} />
                    ))}
                  </div>
                  <Msg o={r(S('z6'), 0.3)} side="r" text="今度、部署のみんなであの店に行きませんか" size={40} />
                  <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 30, color: C.dim, marginTop: 30, opacity: r(S('z6') + 1.2, 0.4)}}>相手が断りやすい誘い方</div>
                </Phone>
              </>
            );
          })()}
        </Sc>

        {/* z7〜z9：3つの基準で反応を見る。返ってくれば脈あり、なければ静かに引く（寄る） */}
        <Sc w={g.Z4} cam="push">
          {(() => {
            const a = S('z7');
            const yes = ramp(t, S('z8') + 1.4, S('z8') + 2.0);
            const no = ramp(t, S('z9') - 0.3, S('z9') + 0.4);
            const icons = ['コスト', '落差', '引き算'];
            return (
              <>
                <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', gap: 60}}>
                  {icons.map((s, i) => (
                    <div key={i} style={{width: 230, padding: '24px 0', borderRadius: 24, textAlign: 'center', border: `3px solid ${yes * (1 - no) > 0.5 ? GREEN : C.goldHi}`, background: 'rgba(8,10,20,0.8)',
                      opacity: r(a + i * 0.3, 0.4), boxShadow: `0 0 ${20 + 20 * yes * (1 - no)}px ${yes * (1 - no) > 0.5 ? GREEN : C.gold}66`}}>
                      <div style={{fontFamily: SANS, fontSize: 28, color: C.gold}}>基準 {i + 1}</div>
                      <div style={{fontFamily: SERIF, fontSize: 52, color: C.ink}}>{s}</div>
                    </div>
                  ))}
                </div>
                <div style={{position: 'absolute', inset: 0, opacity: 1 - no}}>
                  <Bubble o={r(S('z8') + 1.2, 0.3)} x={700} y={430} text="2人でも" size={56} color={GREEN} tail="l" />
                  <Bubble o={r(S('z8') + 1.9, 0.3)} x={1220} y={500} text="この日なら" size={56} color={GREEN} tail="r" />
                  <Label o={r(S('z8') + 3.4, 0.4)} x={960} y={720} text="コストを払う動き・関係を延命する動き" color={GREEN} size={44} font={SERIFB} />
                </div>
                <div style={{position: 'absolute', inset: 0, opacity: no}}>
                  <Svg>
                    <Person t={t} x={1100 - 400 * ramp(t, S('z9') + 0.4, E('z9') + 0.5)} y={860} s={1.35} color={MAN} dir={-1} walk nod={0.2} />
                  </Svg>
                  <div style={{position: 'absolute', left: 960, top: 460, transform: 'translateX(-50%)', textAlign: 'center', fontFamily: SERIFB, fontSize: 44, color: C.ink}}>
                    <div style={{color: C.dim, fontSize: 36}}>返ってこない</div>
                    <div style={{marginTop: 10}}>丁寧な礼儀だった　→　<span style={{color: C.goldHi}}>静かに引く</span></div>
                  </div>
                </div>
              </>
            );
          })()}
        </Sc>

        {/* z10：2つの盾。相手の安心と、あなたの信頼と誇り（上がる） */}
        <Sc w={g.Z5} cam="rise">
          {(() => {
            const a = S('z10');
            const sh = (x: number, col: string, at: number, icon: React.ReactNode) => {
              const p = ramp(t, at, at + 0.8);
              return (
                <g transform={`translate(${x},${470 + 160 * (1 - p) + Math.sin(t * 1.5 + x) * 6})`} opacity={p}>
                  <path d="M0,-200 L170,-140 L170,10 Q170,140 0,210 Q-170,140 -170,10 L-170,-140 Z" fill={`${col}22`} stroke={col} strokeWidth={6} style={{filter: `drop-shadow(0 0 20px ${col})`}} />
                  {icon}
                </g>
              );
            };
            return (
              <>
                <Svg>
                  {sh(640, PINK, a - 0.2, <path d={heartD(150)} fill={PINK} />)}
                  {sh(1280, C.goldHi, a + 2.4, <path d="M0,-70 L20,-20 L72,-20 L30,12 L46,64 L0,32 L-46,64 L-30,12 L-72,-20 L-20,-20 Z" fill={C.goldHi} />)}
                </Svg>
                <Label o={r(a + 0.4, 0.5)} x={640} y={720} text="相手の安心" color={PINK} size={48} />
                <Label o={r(a + 2.8, 0.5)} x={1280} y={720} text="あなたの信頼と誇り" color={C.goldHi} size={48} />
              </>
            );
          })()}
        </Sc>

        {/* z11〜z12：クセは消せない。でも基準があれば針はぶれない（右へ流す） */}
        <Sc w={g.Z6} cam="panR">
          {(() => {
            const a = S('z11');
            const steady = ramp(t, S('z12') + 0.8, S('z12') + 2.2);
            const ang = (1 - steady) * 55 * Math.sin(t * 5.3) * Math.sin(t * 1.7);
            const er = Math.sin(t * 7) * 40 * (1 - ramp(t, E('z11'), E('z11') + 0.6));
            return (
              <>
                <Svg>
                  <g transform="translate(560,470)">
                    <ellipse cx={-70} cy={0} rx={170} ry={190} fill="rgba(255,122,168,0.12)" stroke="rgba(255,122,168,0.6)" strokeWidth={4} />
                    <ellipse cx={70} cy={0} rx={170} ry={190} fill="rgba(255,122,168,0.12)" stroke="rgba(255,122,168,0.6)" strokeWidth={4} />
                    <path d="M0,-180 Q-30,-60 0,0 Q30,80 0,180" stroke="rgba(255,122,168,0.5)" strokeWidth={3} fill="none" />
                    <circle cx={60} cy={-30} r={34 + 6 * Math.sin(t * 4)} fill={C.key} opacity={0.85} style={{filter: `drop-shadow(0 0 24px ${C.key})`}} />
                    <g transform={`translate(${60 + er},${-90})`} opacity={1 - ramp(t, E('z11'), E('z11') + 0.6)}>
                      <rect x={-50} y={-26} width={100} height={52} rx={10} fill="rgba(243,236,224,0.85)" />
                      <rect x={-50} y={-26} width={34} height={52} rx={10} fill={BLUE} />
                    </g>
                  </g>
                  <g transform="translate(1360,470)" opacity={r(S('z12') - 0.3, 0.5)}>
                    <circle r={220} fill="rgba(8,10,20,0.8)" stroke={C.goldHi} strokeWidth={6} />
                    {Array.from({length: 12}, (_, i) => <path key={i} d={`M0,-200 L0,-180`} stroke="rgba(243,236,224,0.5)" strokeWidth={4} transform={`rotate(${i * 30})`} />)}
                    <g transform={`rotate(${ang})`}>
                      <path d="M0,-170 L16,0 L0,30 L-16,0 Z" fill={C.crimsonHi} />
                    </g>
                    <circle r={14} fill={C.goldHi} />
                    {[0, 1, 2, 3].map((i) => (
                      <text key={i} x={260 * Math.cos(t * 0.6 + i * 1.6)} y={260 * Math.sin(t * 0.6 + i * 1.6) + 14} textAnchor="middle" fontSize={44} opacity={0.6}>☺</text>
                    ))}
                  </g>
                </Svg>
                <Label o={r(a + 0.3, 0.5)} x={560} y={720} text="脳のクセは、今すぐ消せない" color={C.key} size={40} />
                <Label o={r(S('z12') + 1.0, 0.5)} x={1360} y={760} text="正しい基準" color={C.goldHi} size={44} />
              </>
            );
          })()}
        </Sc>

        {/* z13〜z15：恋にも欲にも、化学がある */}
        <Sc w={g.Z7} cam="push">
          {(() => {
            const p1 = ramp(t, S('z13') - 0.2, S('z13') + 0.4), p2 = ramp(t, S('z13') + 0.4, S('z13') + 1.0), p3 = ramp(t, S('z13') + 1.0, S('z13') + 1.6);
            const fm = 1 - ramp(t, S('z14') - 0.3, S('z14') + 0.3);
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
                <AbsoluteFill style={{opacity: ramp(t, S('z14') - 0.2, S('z14') + 0.6)}}>
                  <div style={{position: 'absolute', left: 960 - 450, top: 120}}>
                    <div style={{position: 'relative'}}>
                      <Flask t={t} fill={0.5 + 0.1 * Math.sin(t)} swirl={0.6} scale={0.9} />
                    </div>
                  </div>
                  <Label o={ramp(t, S('z14') + 2.0, S('z14') + 2.6)} x={380} y={420} text="心理学" size={60} color={PINK} />
                  <Label o={ramp(t, S('z14') + 2.6, S('z14') + 3.2)} x={1540} y={420} text="脳科学" size={60} color={C.goldHi} />
                </AbsoluteFill>
              </>
            );
          })()}
        </Sc>

        {/* エンドカード（チャンネル名・反応式・チャンネル登録） */}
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

      {/* 山場の光 */}
      <AbsoluteFill style={{background: 'rgba(255,235,210,1)', opacity: 0.22 * flash, pointerEvents: 'none'}} />

      {/* 強調テロップ（型を変える。動かさない） */}
      {TT.map((x) => (
        <Telop2 key={x.id} t={t} a={x.a} b={x.b} parts={x.parts} type={x.type} size={x.size} />
      ))}

      <Subs t={t} subs={subs} telops={telops} />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - ramp(t, 0, 0.6), ramp(t, duration - 1.2, duration))}} />
    </AbsoluteFill>
  );
};

export const Rikutsu6B: React.FC<Body6BProps> = (p) => <Body6B {...p} />;
